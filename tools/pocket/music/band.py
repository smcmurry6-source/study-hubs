"""The band that plays Deep Pocket's music (docs/boards/game/ART_AND_SOUND.md, "Music"). songs.py says what is played; this file has
the notation, the players (recordings of real instruments, through FluidSynth), their timing and touch, the rooms and the mix.

A note is [start, length, pitch, loudness]: beats from the start of its section, a MIDI number, 0 to 1."""
import ctypes, ctypes.util, functools, math, os, re, zlib
import numpy as np
from scipy import signal
import pyloudnorm

SR = 44100
FONTS = {'m': '/usr/share/sounds/sf3/MuseScore_General_Full.sf3', 'f': '/usr/share/sounds/sf2/FluidR3_GM.sf2'}
STEP = {'c': 0, 'd': 2, 'e': 4, 'f': 5, 'g': 7, 'a': 9, 'b': 11}


# ---------- notation ----------
def pitch(name):
    m = re.fullmatch(r'([a-g])(#|b)?(\d)', name)
    if not m: raise ValueError('not a note: ' + name)
    return STEP[m[1]] + {'#': 1, 'b': -1, None: 0}[m[2]] + 12 * (int(m[3]) + 1)

def line(text, vel=.7, bars=None, beats=4):
    """'c5:.5 f5:.5 g5:1.5 | r:1 ...' one note after another. ! is louder, , softer. | is checked to be a bar line."""
    out, at, bar = [], 0, 0
    for t in text.split():
        if t == '|':
            bar += 1
            if abs(at - bar * beats) > 1e-6: raise ValueError(f'bar {bar} is {at - (bar - 1) * beats} beats: {text}')
            continue
        n, d = t.rstrip('!,').split(':'); d = float(d)
        if n != 'r': out.append([at, d, pitch(n), min(1, vel * (1.2 if t[-1] == '!' else .75 if t[-1] == ',' else 1))])
        at += d
    if bars and abs(at - bars * beats) > 1e-6: raise ValueError(f'{at} beats, not {bars * beats}: {text}')
    return out

KINDS = {'': [0, 4, 7], 'm': [0, 3, 7], '7': [0, 4, 7, 10], 'm7': [0, 3, 7, 10], 'maj7': [0, 4, 7, 11], '6': [0, 4, 7, 9], 'm6': [0, 3, 7, 9], 'sus4': [0, 5, 7],
         '7sus4': [0, 5, 7, 10], 'add9': [0, 2, 4, 7], 'm9': [0, 2, 3, 7, 10], 'dim7': [0, 3, 6, 9], 'm7b5': [0, 3, 6, 10], '9': [0, 2, 4, 7, 10]}
def chord(name):
    """'Dm7/F' as (its notes, 0 to 11 with the root first; its bass)."""
    m = re.fullmatch(r'([A-G])(#|b)?([a-z0-9]*)(?:/([A-G])(#|b)?)?', name); root = (STEP[m[1].lower()] + {'#': 1, 'b': -1, None: 0}[m[2]]) % 12
    return [(root + k) % 12 for k in KINDS[m[3]]], root if not m[4] else (STEP[m[4].lower()] + {'#': 1, 'b': -1, None: 0}[m[5]]) % 12
def chords(text, beats=4):
    """'F | Dm7 | Gm7 C7' as [start, length, notes, bass, name]. Two in a bar share it."""
    out = []
    for i, bar in enumerate(text.split('|')):
        names = bar.split()
        for k, n in enumerate(names): out.append([i * beats + k * beats / len(names), beats / len(names), *chord(n), n])
    return out
def voiced(ch, lo, hi, n=4, skip_root=False):
    """The chords in n voices between lo and hi, each voice moving as little as it can."""
    import itertools
    out, was = [], None
    for at, d, pcs, bass, name in ch:
        want = pcs[1:] if skip_root and len(pcs) > 3 else pcs; pool = [p for p in range(lo, hi + 1) if p % 12 in want]; best = None
        for v in itertools.combinations(pool, min(n, len(pool))):
            if len({p % 12 for p in v}) < min(len(set(want)), n): continue
            gaps = [b - a for a, b in zip(v, v[1:])]
            cost = sum(abs(a - b) for a, b in zip(v, was)) if was and len(was) == len(v) else abs(sum(v) / len(v) - (lo + hi) / 2) * 2
            cost += sum(6 for g in gaps if g < 2) + sum(3 for g in gaps if g == 2 and v[0] < 55) + sum(2 for g in gaps if g > 9)
            if best is None or cost < best[0]: best = (cost, v)
        was = best[1]; out.append([at, d, list(was)])
    return out
def near(pc, about): return min((p for p in range(about - 6, about + 7) if p % 12 == pc % 12), key=lambda p: abs(p - about))


# ---------- the players ----------
_fl = None
def fl():
    global _fl
    if _fl: return _fl
    L = ctypes.CDLL(ctypes.util.find_library('fluidsynth'))
    for n in ('new_fluid_settings', 'new_fluid_synth'): getattr(L, n).restype = ctypes.c_void_p
    L.new_fluid_synth.argtypes = [ctypes.c_void_p]; L.fluid_settings_setnum.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_double]; L.fluid_settings_setint.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_int]
    L.fluid_synth_sfload.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_int]; L.fluid_synth_program_select.argtypes = [ctypes.c_void_p] + [ctypes.c_int] * 4
    L.fluid_synth_noteon.argtypes = [ctypes.c_void_p] + [ctypes.c_int] * 3; L.fluid_synth_noteoff.argtypes = [ctypes.c_void_p] + [ctypes.c_int] * 2; L.fluid_synth_cc.argtypes = [ctypes.c_void_p] + [ctypes.c_int] * 3
    L.fluid_synth_pitch_bend.argtypes = [ctypes.c_void_p] + [ctypes.c_int] * 2; L.fluid_synth_write_float.argtypes = [ctypes.c_void_p, ctypes.c_int, ctypes.c_void_p, ctypes.c_int, ctypes.c_int, ctypes.c_void_p, ctypes.c_int, ctypes.c_int]
    L.fluid_synth_system_reset.argtypes = [ctypes.c_void_p]; _fl = L; return L
@functools.lru_cache(None)
def synth(font):
    L = fl(); s = L.new_fluid_settings()
    for k, v in ((b'synth.sample-rate', float(SR)), (b'synth.gain', .5)): L.fluid_settings_setnum(s, k, v)
    for k, v in ((b'synth.reverb.active', 0), (b'synth.chorus.active', 0), (b'synth.polyphony', 512), (b'synth.dynamic-sample-loading', 1)): L.fluid_settings_setint(s, k, v)
    y = L.new_fluid_synth(s); return y, L.fluid_synth_sfload(y, FONTS[font].encode(), 1)

def sound(font, bank, prog, notes, seconds, cc=(), bend=()):
    """notes: [second, seconds, pitch, 0 to 1]. cc: [second, controller, value]. bend: [second, semitones, at most 2]. Stereo, dry."""
    L, (y, sf) = fl(), synth(font); L.fluid_synth_system_reset(y); ch = 9 if bank == 128 else 0; L.fluid_synth_program_select(y, ch, sf, bank, prog)
    ev = [(0, 0, 'cc', 91, 0), (0, 0, 'cc', 93, 0)] + [(t, 0, 'cc', c, v) for t, c, v in cc] + [(t, 0, 'bend', v, 0) for t, v in bend]
    for t, d, p, v in notes: t = max(0, t); ev += [(t, 2, 'on', p, max(1, min(127, round(v * 127)))), (t + max(.03, d), 1, 'off', p, 0)]
    ev.sort(key=lambda e: (e[0], e[1])); N = int(seconds * SR); buf = np.zeros(N * 2, np.float32); at = 0
    def run(to):
        nonlocal at
        if to > at: q = buf[at * 2:].ctypes.data; L.fluid_synth_write_float(y, to - at, q, 0, 2, q, 1, 2); at = to
    for t, _, k, a, b in ev:
        run(min(N, int(t * SR)))
        if at >= N: break
        if k == 'on': L.fluid_synth_noteon(y, ch, int(a), b)
        elif k == 'off': L.fluid_synth_noteoff(y, ch, int(a))
        elif k == 'cc': L.fluid_synth_cc(y, ch, int(a), int(max(0, min(127, b))))
        else: L.fluid_synth_pitch_bend(y, ch, int(max(0, min(16383, 8192 + a * 4096))))
    run(N); return buf.reshape(-1, 2).T.astype(np.float64)

# who can play: font, bank, program
BAND = {
    'piano': ('m', 0, 0), 'epiano': ('m', 0, 4), 'celesta': ('m', 0, 8), 'glock': ('m', 0, 9), 'musicbox': ('m', 0, 10), 'vibes': ('m', 0, 11), 'marimba': ('m', 0, 12), 'xylo': ('m', 0, 13), 'accordion': ('m', 0, 21), 'bandoneon': ('m', 0, 23), 'harmonium': ('m', 0, 20), 'mandolin': ('m', 16, 25),
    'guitar': ('m', 0, 24), 'bass': ('m', 0, 32), 'violin': ('m', 0, 40), 'viola': ('m', 0, 41), 'cello': ('m', 0, 42), 'contrabass': ('m', 0, 43), 'pizz': ('m', 0, 45), 'harp': ('m', 0, 46), 'timpani': ('m', 0, 47),
    'strings': ('m', 0, 48), 'slowstrings': ('m', 0, 49), 'trumpet': ('m', 0, 56), 'trombone': ('m', 0, 57), 'tuba': ('m', 0, 58), 'mute': ('m', 0, 59), 'horn': ('m', 0, 60), 'oboe': ('m', 0, 68), 'bassoon': ('m', 0, 70),
    'clarinet': ('m', 0, 71), 'piccolo': ('m', 0, 72), 'flute': ('m', 0, 73), 'recorder': ('m', 0, 74), 'whistle': ('m', 0, 78), 'tubular': ('m', 0, 14), 'dulcimer': ('m', 0, 15), 'tremolo': ('m', 0, 44), 'oohs': ('m', 0, 53), 'englishhorn': ('m', 0, 69), 'panflute': ('m', 0, 75), 'ocarina': ('m', 0, 79), 'bowed': ('m', 0, 92), 'crystal': ('m', 0, 98), 'kalimba': ('m', 0, 108), 'taiko': ('m', 0, 116), 'banjo': ('m', 0, 105), 'barisax': ('m', 0, 67), 'brass': ('m', 0, 61), 'steelbell': ('m', 0, 112), 'koto': ('m', 0, 107), 'bottle': ('m', 0, 76), 'shakuhachi': ('m', 0, 77), 'ahhs': ('m', 0, 52), 'organ': ('m', 0, 19), 'harmonica': ('m', 0, 22), 'jazz': ('m', 0, 26), 'slapbass': ('m', 0, 36), 'tenor': ('m', 0, 66), 'calliope': ('m', 0, 82), 'clapping': ('m', 0, 126),
    'kit': ('m', 128, 0), 'brushes': ('m', 128, 40), 'orch': ('m', 128, 48),
}
LEGATO = {'violin', 'viola', 'cello', 'strings', 'slowstrings', 'trumpet', 'trombone', 'tuba', 'mute', 'horn', 'oboe', 'bassoon', 'clarinet', 'piccolo', 'flute', 'recorder', 'accordion', 'whistle', 'tremolo', 'oohs', 'englishhorn', 'panflute', 'ocarina', 'bandoneon', 'barisax', 'brass', 'bottle', 'shakuhachi', 'ahhs', 'harmonica', 'tenor', 'calliope', 'harmonium'}

EARLY = {'strings': .045, 'slowstrings': .12, 'violin': .04, 'viola': .04, 'cello': .045, 'contrabass': .02, 'flute': .025, 'piccolo': .04, 'accordion': .02, 'trombone': .02, 'whistle': .03, 'horn': .016, 'tuba': .014, 'clarinet': .012, 'recorder': .015, 'tremolo': .09, 'oohs': .05, 'englishhorn': .03, 'panflute': .045, 'ocarina': .013, 'bowed': .15, 'bandoneon': .02, 'harmonium': .03, 'barisax': .012, 'brass': .015, 'bottle': .04, 'shakuhachi': .04, 'ahhs': .06, 'organ': .02, 'harmonica': .02, 'tenor': .015, 'calliope': .015}      # a bow or a breath takes a moment to speak, so they start before the beat

def rng(*key): return np.random.default_rng(zlib.crc32('/'.join(map(str, key)).encode()))
def perform(notes, inst, bpm, beats, seed, loose=1., swing=0., lead=.16, short=False):
    """From the page to a performance: nobody is exactly on the beat, the bar has a shape, and a phrase leans toward its top."""
    r, beat = rng(seed, inst), 60 / bpm; out = []; tops = sorted(n[2] for n in notes); mid = tops[len(tops) // 2] if tops else 60; drift = r.normal(0, .004, 64).cumsum() * .35; drift -= np.linspace(drift[0], drift[-1], 64); last = {}
    for at, d, p, v in sorted(notes, key=lambda n: (n[0], n[2])):
        a = at
        if swing and abs((at % 1) - .5) < .01: a = at + swing / 6
        t = a * beat + (r.normal(0, .0055) + drift[int(at) % 64]) * loose
        accent = 1.06 if at % beats < .01 else 1.0 if at % 1 < .01 else .92
        lean = 1 + max(-.12, min(.12, (p - mid) * .008)) if inst not in ('kit', 'brushes', 'orch') else 1
        v = max(.05, min(1, v * accent * lean * (1 + r.normal(0, .045) * loose)))
        if last.get(p) and abs(last[p] - v) < .015: v *= .955      # the same key twice is never the same sound twice
        last[p] = v; n = d * beat * (.8 if short else 1.02 if inst in LEGATO else .96); out.append([max(0, lead + max(0, t) - EARLY.get(inst, 0)), n + EARLY.get(inst, 0) * .6, p, v])
    return out
def breath(notes, inst):
    """Long bowed and blown notes swell and fall."""
    cc = []
    if inst not in LEGATO: return cc
    for t, d, p, v in notes:
        if d < .5: cc.append([max(0, t - .005), 11, 112]); continue
        for k in range(9): x = k / 8; cc.append([max(0, t - .005) + d * x, 11, 84 + 38 * math.sin(math.pi * min(1, x * .8 + .12)) ** 1.2])
    return cc


# ---------- rooms and the mix ----------
@functools.lru_cache(None)
def room(name):
    """A real place's echo, made of its first reflections and a tail whose top goes first."""
    rt, size, dark = {'burrow': (1.5, .018, 3200), 'parlor': (.8, .010, 5200), 'hall': (2.2, .026, 5600), 'pit': (1.9, .030, 3600), 'heights': (2.0, .036, 6800), 'canals': (1.8, .024, 4200), 'bridgeworks': (1.7, .032, 5200), 'papilla': (1.3, .042, 4600), 'echo': (2.9, .058, 4400), 'redline': (1.2, .013, 4000), 'fair': (1.5, .050, 5400)}[name]; r = rng('room', name); n = int(rt * 1.15 * SR); t = np.arange(n) / SR; out = np.zeros((2, n))
    for c in range(2):
        w = r.normal(0, 1, n); tail = np.zeros(n)
        for lo, hi, k in ((120, 500, 1.1), (500, 2000, 1), (2000, dark, .7), (dark, 12000, .38)): tail += signal.sosfilt(signal.butter(2, [lo, hi], 'band', fs=SR, output='sos'), w) * np.exp(-6.9 * t / (rt * k)) * (1 if hi < 12000 else .5)
        tail *= np.clip((t - size) / .02, 0, 1); out[c] = tail / np.sqrt((tail ** 2).sum())
        for i in range(9): a = size * (.5 + i * .42) * (1 + r.uniform(-.12, .12)); out[c, int(a * SR)] += .3 * .8 ** i * (1 if r.random() < .5 else -1)
    return out / np.sqrt((out ** 2).sum() / 2)
def reverb(x, name):
    h = room(name); return np.stack([signal.fftconvolve(x[c], h[c])[:x.shape[1]] for c in range(2)])
def cut(x, lo=None, hi=None, order=2):
    if lo: x = signal.sosfilt(signal.butter(order, lo, 'high', fs=SR, output='sos'), x)
    if hi: x = signal.sosfilt(signal.butter(order, min(hi, SR * .47), 'low', fs=SR, output='sos'), x)
    return x
def bell(x, f, db, q=.8):
    a, w = 10 ** (db / 40), 2 * math.pi * f / SR; al = math.sin(w) / (2 * q); b = [1 + al * a, -2 * math.cos(w), 1 - al * a]; c = [1 + al / a, -2 * math.cos(w), 1 - al / a]; return signal.lfilter(np.array(b) / c[0], np.array(c) / c[0], x)
def shelf(x, f, db):
    """Everything over f up or down by db."""
    return x + (10 ** (db / 20) - 1) * signal.sosfilt(signal.butter(1, f, 'high', fs=SR, output='sos'), x) if db else x
def place(x, pan, width):
    """pan -1 to 1; width 0 is a point, 1 as wide as it was recorded."""
    m, s = (x[0] + x[1]) / 2, (x[0] - x[1]) / 2 * width; a = (pan + 1) * math.pi / 4; return np.stack([(m + s) * math.cos(a) * math.sqrt(2), (m - s) * math.sin(a) * math.sqrt(2)])
_meter = pyloudnorm.Meter(SR, block_size=.4)
def loud(x):
    """LUFS, stereo or mono (played from both sides)."""
    x = np.atleast_2d(x); x = np.repeat(x, 2, 0) if len(x) == 1 else x
    if x.shape[1] < .45 * SR: x = np.pad(x, ((0, 0), (0, int(.45 * SR) - x.shape[1])))
    return _meter.integrated_loudness(x.T)
def peak(x):
    """dB, between the samples too."""
    x = np.atleast_2d(x); return 20 * math.log10(max(1e-9, max(np.abs(signal.resample_poly(c, 4, 1)).max() for c in x)))
def tame(x, top_db):
    """A limiter: 4 ms of looking ahead, and slow to let go. Every channel turns down together."""
    x = np.atleast_2d(x); top = 10 ** (top_db / 20); need = np.minimum(1, top / np.maximum(np.abs(x).max(0), 1e-9))
    if need.min() >= 1: return x
    from scipy.ndimage import minimum_filter1d, uniform_filter1d
    k = int(.004 * SR); g = minimum_filter1d(need, 2 * k + 1); rel = math.exp(-1 / (.12 * SR)); out = np.empty_like(g); s = 1.
    for i in range(len(g)): s = g[i] if g[i] < s else 1 - (1 - s) * rel if g[i] > 1 - (1 - s) * rel else g[i]; out[i] = s
    return x * uniform_filter1d(out, k)
