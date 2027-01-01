#!/usr/bin/env python3
"""Plays the score and makes the files the game downloads (README.md): python3 render.py [songs] [fx] [<song>...] [--jobs 4], or `list` to write the list alone
Everything is worked out from the code and fixed seeds, so a render can always be made again: nothing it writes is committed."""
import sys, os, json, hashlib, subprocess, multiprocessing as mp
import numpy as np
from band import *
from songs import SONGS
import moods      # what reacts: it adds to SONGS
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'out'); LEAD, TAIL, REST = .16, 2.4, 1.2; LIST = os.path.join(HERE, '../../../src/boards/pocket/sound/files.js'); BASE = 'https://smcmurry6-source.github.io/study-hubs-audio/hubs/boards/game/'
UNDER = 2.5      # how much the bed comes up to meet the tune
LAYERS = ('bed', 'tune', 'fight', 'spark'); COLORS = ('winter', 'spring', 'summer', 'fall'); DRUMS = {'kit', 'brushes', 'orch', 'taiko'}

def seconds(s): return s['beats'] * 8 * 60 / s['bpm']
def play_part(song, sec, part):
    s = SONGS[song]; inst, layer, level, pan, width, echo, more = s['mix'][part]; notes = s['parts'][sec][part]
    if more.get('keys'): notes = [[a, d, more['keys'].get(p, p), v] for a, d, p, v in notes]
    back = round(seconds(s) * SR) if more.get('flip') else 0      # backward, as a tape is: every note swells up out of nothing and stops dead. It's heard where it's written
    if back: notes = [[s['beats'] * 8 - a - d, d, p, v] for a, d, p, v in notes]
    n = perform(notes, inst, s['bpm'], s['beats'], f'{song}/{sec}/{part}', .7 if inst in DRUMS else 1, s['swing'], LEAD, more.get('short'))
    x = sound(*BAND[inst], n, LEAD + seconds(s) + TAIL, breath(n, inst))
    if back: a = int(LEAD * SR); y = np.zeros_like(x); k = int(.02 * SR); y[:, a:a + back] = x[:, a:a + back][:, ::-1]; y[:, a:a + k] *= np.linspace(0, 1, k); x = y
    return x
def song_layers(song):
    """{layer: {section: stereo}}, each part at its loudness against the tune, in its place in the room, before mastering."""
    s = SONGS[song]; out = {}
    for part, (inst, layer, level, pan, width, echo, more) in s['mix'].items():
        secs = [q for q in s['parts'] if part in s['parts'][q] and s['parts'][q][part]]
        if not secs: continue      # it's written for another section
        raw = {q: play_part(song, q, part) for q in secs}
        lo = more.get('lo') or (35 if inst in ('bass', 'contrabass', 'tuba', 'timpani', 'orch', 'taiko', 'pizz') else 90); raw = {q: cut(x, lo, more.get('hi') or 15500) for q, x in raw.items()}
        gain = 10 ** ((-20 + level + (UNDER if layer == 'bed' and 'tune' in {m[1] for m in s['mix'].values()} else 0) - loud(np.concatenate([raw[q] for q in secs], 1))) / 20)
        for q in secs:
            x = place(raw[q] * gain, pan, width); wet = reverb(cut(x, 180), s['room']) * echo; total = x + wet; to = out.setdefault(layer, {}); to[q] = to[q] + total if q in to else total
    fade = np.ones(int((LEAD + seconds(s) + TAIL) * SR)); k = int(.7 * SR); fade[-k:] = np.cos(np.linspace(0, math.pi / 2, k)) ** 2
    return {l: {q: x * fade for q, x in v.items()} for l, v in out.items()}
def laid(song, layers, which, form):
    """The sections one after another, tails over the next, as the player does it. which: the layers."""
    s = SONGS[song]; T = seconds(s); out = np.zeros((2, int((T * len(form) + LEAD + TAIL) * SR) + 2))
    for i, q in enumerate(form):
        for l in which:
            if q in layers.get(l, {}): x = layers[l][q]; a = round(i * T * SR); out[:, a:a + x.shape[1]] += x
    return out
def master(song, layers):
    """One loudness for the whole song: bed and tune together at -16 LUFS, never over -1.5 dB, and every layer on at once under that too."""
    s = SONGS[song]; form = [f[0] for f in s['form']] + [f[-1] for f in s['form'] if len(f) > 1]
    layers = {l: {q: bell(bell(x, 320, -1.5, .7), 3200, 1.2, .6) for q, x in v.items()} for l, v in layers.items()}
    layers = {l: {q: shelf(x, 4500, s.get('air', 4)) for q, x in v.items()} for l, v in layers.items()}
    g = 10 ** ((-16 + s.get('loud', 0) - loud(laid(song, layers, ('bed', 'tune'), form))) / 20); lid = {'bed': -5, 'tune': -5, 'fight': -7, 'five': -6, 'build': -7}; layers = {l: {q: x * g for q, x in v.items()} for l, v in layers.items()}
    for k in range(1, s.get('grow', 0) + 1): layers[f'bed{k}'] = {q: x + sum(layers[f'grow{i}'][q] for i in range(1, k + 1)) * 10 ** (-.35 * k / 20) for q, x in layers['bed'].items()}      # an instrument more for each night of its story
    if s.get('grow'): layers['bed0'] = layers.pop('bed'); layers['bed0'] = {q: x + layers.get('sore', {}).get(q, 0) for q, x in layers['bed0'].items()}; layers.pop('sore', None); [layers.pop(f'grow{k}') for k in range(1, s['grow'] + 1)]
    if 'five' in layers: n = int((LEAD + seconds(s) / 4 + 1.6) * SR); x = layers['five']['a'][:, :n].copy(); x[:, -SR:] *= np.cos(np.linspace(0, math.pi / 2, SR)) ** 2; layers['five'] = {'a': x}
    return {l: {q: tame(x, lid.get('bed' if l[:3] == 'bed' else l, -12)) for q, x in v.items()} for l, v in layers.items()}
ONCE = ('build', 'five')      # one file, whichever section it's over
def mp3(x, name, q, rate=None):
    f = os.path.join(OUT, name + '.mp3'); x = np.atleast_2d(x); pcm = (np.clip(x.T, -1, 1) * 32767).astype('<i2').tobytes()
    cmd = ['lame', '-r', '-s', str(SR / 1000), '--bitwidth', '16', '--signed', '--little-endian', '-m', 'm' if len(x) == 1 else 'j', '--quiet', '-q', '0', '-V', str(q)] + (['--resample', str(rate)] if rate else []) + ['-', f]
    subprocess.run(cmd, input=pcm, check=True, stderr=subprocess.DEVNULL); return f
def kind(s, l, wide):
    """The quality (lame's, 0 the best) and the rate. What a night on the way down may have to fetch is kept small (docs/boards/game/TECH.md, "Budgets"):
    up to 12 kHz is all a drum or a low string needs. `small`: a song that stands in for a region's. `tight`: one with a lot of shimmer in its bed. `dusty`: one with nothing that high in any of it."""
    if s.get('small') or l in ('spark', *ONCE): return 9.9, 24
    if wide and s.get('tight') or s.get('dusty'): return 8 if wide else 8.5, 24
    if 'fight' in {m[1] for m in s['mix'].values()}: return (8, 24) if l == 'fight' else (7.5 if wide else 8, 32)
    return (6.5 if wide else 7), 32
def make(song):
    layers = master(song, song_layers(song)); s = SONGS[song]; np.savez(os.path.join(OUT, song + '.npz'), **{f'{l}-{q}': x.astype(np.float32) for l, v in layers.items() for q, x in v.items()}); size = {}
    for l, v in layers.items():
        for q, x in v.items(): wide = l[:3] == 'bed' and not s.get('mono'); name = f'{song}-{l}' if l in ONCE else f'{song}-{l}-{q}'; size[name] = os.path.getsize(mp3(x if wide else x.mean(0, keepdims=True), name, *kind(s, l, wide)))
    return song, size

def make_fx(name):
    import fx
    if name in fx.AIRS: x, about = fx.airs(name); mp3(x, name, 7, 32)
    else: x, cues, click = fx.pack(name); about = {'cues': cues, 'click': click}; mp3(x, name, 4.5, 32)
    np.save(os.path.join(OUT, name + '.npy'), x.astype(np.float32)); json.dump(about, open(os.path.join(OUT, name + '.json'), 'w')); return name, {'bed': os.path.getsize(os.path.join(OUT, name + '.mp3'))}
def about_song(n, s, files):
    """What the player has to know of one: `modes` are the songs that stand in for it, `five` the bars Timmy's five notes fit over, `lite` one that is kept in memory at 32 kHz: it's long, or has nothing that high in it."""
    secs = ''.join(s['parts']); there = {l: ''.join(q for q in secs if f'{n}-{"bed0" if l == "bed" and s.get("grow") else l}-{q}' in files) for l in (*LAYERS, *COLORS)}; o = {'key': s['key'], 'seconds': round(seconds(s), 5), 'form': s['form'], 'layers': {l: q for l, q in there.items() if q}}
    if f'{n}-build' in files: o['layers']['build'] = '*'
    return {**o, **({'colors': True} if any(c in o['layers'] for c in COLORS) else {}), **({'lite': True} if s.get('small') or s.get('tight') or seconds(s) > 24.5 else {}), **{k: s[k] for k in ('modes', 'grow', 'late', 'once', 'snap', 'five') if s.get(k)}}
def listing():
    """What the game's player reads: src/boards/pocket/sound/list.json (what there is, and what is where in it: the game fetches it with its first
    sound) and files.js (where it all is). Each file is named by what's in it, so a new take is a new file."""
    import fx
    files, line = {}, lambda o: json.dumps(o, separators=(',', ':')); told = os.path.join(os.path.dirname(LIST), 'list.json')
    for f in sorted(os.listdir(OUT)):
        if f.endswith('.mp3'): b = open(os.path.join(OUT, f), 'rb').read(); files[f[:-4]] = [hashlib.sha1(b).hexdigest()[:10], len(b)]
    was, now = [open(f).read() if os.path.exists(f) else '' for f in (LIST, told)]; had = json.loads(now or '{"cues":{},"airs":{}}')
    def of(n):      # a pack fetched by sounds.mjs, and not made here, is as the list already has it
        f = os.path.join(OUT, n + '.json'); return json.load(open(f)) if os.path.exists(f) else had['airs'][n] if n in had['airs'] else {'cues': had['cues'][n], 'click': had['click']}
    about = {n: of(n) for n in (*fx.PACKS, *fx.AIRS)}
    each = lambda o: '{\n' + ',\n'.join(f'{line(k)}:{line(v)}' for k, v in o.items()) + '\n}'
    text = '{"lead":%s,"click":%s,"rest":%s,\n"files":%s,\n"cycles":%s,"day":%s,\n"songs":%s,\n"airs":%s,\n"cues":{\n%s\n}}\n' % (LEAD, about['fx']['click'], REST, each(files), line(moods.CYCLES), line(moods.DAY), each({n: about_song(n, s, files) for n, s in SONGS.items()}), line({n: about[n] for n in fx.AIRS}), ',\n'.join(f'{line(p)}:{each(about[p]["cues"])}' for p in fx.PACKS))
    open(told, 'w').write(text); same = 'up: true' in was and now == text
    open(LIST, 'w').write(f"""/* Generated by tools/pocket/music/render.py (its README.md): where the game's sound is. What there is of it is list.json, beside this.
   up: it's all on the audio site. Until then the game is silent, and doesn't ask about sound. tools/pocket/push.mjs sets it. */
module.exports = {{ up: {'true' if same else 'false'}, base: '{BASE}' }};
"""); print(f"{len(files)} files, {sum(b for _, b in files.values()) / 1024:.0f} KB; {sum(len(about[p]['cues']) for p in fx.PACKS)} effects")

def main(a):
    import fx
    if a == ['list']: return listing()
    os.makedirs(OUT, exist_ok=True); jobs = int(a[a.index('--jobs') + 1]) if '--jobs' in a else 4; named = [n for n in SONGS for x in a if n == x or x.endswith('*') and n.startswith(x[:-1])]
    some = [n for n in (*fx.PACKS, *fx.AIRS) if n in a]; every = not (named or some or 'songs' in a or 'fx' in a)      # `fx-enamel` alone, `fx` for them all
    todo = [(make, s) for s in named or (SONGS if 'songs' in a or every else [])] + [(make_fx, n) for n in some or ((*fx.PACKS, *fx.AIRS) if 'fx' in a or every else [])]
    with mp.Pool(jobs) as pool:
        for name, size in pool.imap_unordered(one, todo): print(name, f'{sum(size.values()) / 1024:.0f} KB', {l: round(sum(v for k, v in size.items() if f'-{l}-' in k) / 1024) for l in LAYERS if any(f'-{l}-' in k for k in size)}, flush=True)
    listing()
def one(job): return job[0](job[1])
if __name__ == '__main__': main(sys.argv[1:])
