"""The sound: Timmy, the game's own score cut to the edit, and the game's own sounds where they were heard while each take was played.

    python3 tools/pocket/trailer/mix.py      -> out/mix.wav, out/stems/*.wav, and what was measured
The score is the game's files (tools/pocket/music/out, made by tools/pocket/music): sections of eight bars, a file to a layer, each beginning .16 s before its first beat.
"""
import functools, json, pathlib, re, subprocess as sp, sys
import numpy as np
import edit
from edit import OUT, FPS, CUTS, SAYS, VOICE, VOICES, SCORE, CUES, LENGTH, MARKS

ROOT = pathlib.Path(__file__).resolve().parents[3]; MUSIC = ROOT / "tools/pocket/music/out"; LIB = json.load(open(ROOT / "src/boards/pocket/sound/list.json")); SR = 48000; N = round(LENGTH * SR)
sys.path.insert(0, str(ROOT / "tools/pocket/showcase"))
at = lambda t: round(t * SR); db = lambda x: 10 ** (x / 20); rms = lambda w: max(1e-6, float(np.sqrt((w * w).mean())))
score, fx, voice = (np.zeros((N, 2), np.float32) for _ in range(3))


@functools.lru_cache(64)
def read(name):
    return np.frombuffer(sp.check_output(["ffmpeg", "-v", "error", "-i", str(MUSIC / f"{name}.mp3" if not str(name).endswith(".wav") else name), "-ar", str(SR), "-ac", "2", "-f", "f32le", "-"]), "<f4").reshape(-1, 2)


def put(bus, w, t, gain=1.0, fade=.004, tail=.02):
    w = w.copy(); a = at(t)
    for d, s in ((w, fade), (w[::-1], tail)):
        k = min(len(d), at(s)); d[:k] *= np.linspace(0, 1, k)[:, None]
    if a < 0:
        w, a = w[-a:], 0
    w = w[:max(0, N - a)]; bus[a:a + len(w)] += w * gain


# ---------- the score
LEAD = LIB["lead"]
for s in SCORE:
    want = at(s["secs"] + s["tail"]); mix = np.zeros((want + at(LEAD), 2), np.float32)
    for layer, g in s["layers"].items():
        name = f"{s['song']}-{layer}-{s['part']}"; name = name if (MUSIC / f"{name}.mp3").exists() else f"{s['song']}-{layer}"
        w = read(name)[at(s["skip"]):][:len(mix)]; t = np.arange(len(w)) / SR - LEAD
        mix[:len(w)] += w * (np.interp(t, *zip(*g))[:, None] if isinstance(g, list) else g)
    body = mix[at(LEAD):at(LEAD + s["secs"])]
    # joined partway (skip), what's before its first beat belongs to the bar before
    if s["skip"]:
        mix = mix[at(LEAD) - at(.02):]; t0 = s["at"] - .02
    else:
        t0 = s["at"] - LEAD
    put(score, mix, t0, db(-20 + s["gain"]) / rms(body), s["fade"] + (0 if s["skip"] else LEAD * .4), s["tail"])

# ---------- the game's sounds
WHERE = {k: (b, v) for b, c in LIB["cues"].items() for k, v in c.items()}; turn = {}
STEPS, BIG = [0, 2, 4, 7, 9, 12, 14, 16, 19], {"crit", "slam", "beam", "friend", "cat", "pay", "built", "bosscleared", "cleared", "bite", "light", "splash", "clang"}; dips = []


def cue(t, name, step=0, soft=0.0, pan=0.0):
    if name not in WHERE:
        return
    bank, v = WHERE[name]; n = (len(v) - 1) // 2; k = turn.get(name, 0) % n; turn[name] = k + 1; start, secs = v[1 + 2 * k], v[2 + 2 * k]
    w = read(bank)[at(start):at(start + secs)]
    if name == "coin" and step:
        w = w[np.arange(0, len(w) - 1, 2 ** (STEPS[int(step) % 9] / 12)).astype(int)]
    big = name in BIG or name.endswith("roar"); level = -17 if big else -27 if name in ("step", "tap", "hammer", "deal") else -21.5
    w = w * np.array([min(1, 1 - pan * .5), min(1, 1 + pan * .5)], np.float32); put(fx, w, t, min(db(level + soft) / rms(w), .6 / np.abs(w).max()))
    if big:
        dips.append((t, min(1.2, secs), .62))


SOFT = {"bank": -6, "count": -6, "card": -6}      # the hub's own page makes no game's sounds; what's under the card is the fight's
for c in CUTS:
    for src, first in ((c["take"], c["start"]), *([c["right"]] if c.get("right") else [])):
        last, seen = first + c["secs"] * FPS, {}
        for f, kind, a in json.load(open(OUT / "takes" / src / "take.json"))["heard"]:
            if kind != "play" or not a or not first - 1 <= f < last - 2:
                continue
            k = (round(f), a[0]); seen[k] = seen.get(k, 0) + 1
            if a[0] in ("step", "crit", "scaler", "drill") and seen[k] > 1:
                continue                                                # the same sound twice at once is only louder
            late = a[2] if len(a) > 2 and a[2] and a[2] < 1 else 0; pan = a[3] if len(a) > 3 and a[3] else 0
            cue(c["at"] + max(0, f - first) / FPS + late, a[0], a[1] if len(a) > 1 and a[1] else 0, SOFT.get(c["take"], 0), float(np.clip(pan, -1, 1)))
# a repair to a beat, and a thing built to a beat: the takes put them up without the game's own hammer
for take, name in (("grow", "set"),):
    for c in CUTS:
        if c["take"] == take:
            for f, m in json.load(open(OUT / "takes" / take / "take.json"))["marks"]:
                if m.startswith("grow") and c["start"] <= f < c["start"] + c["secs"] * FPS - 2:
                    cue(c["at"] + (f - c["start"]) / FPS, name, soft=1)
import chatter
for what, t in CUES + [(f"{s['sound']}:{s['text']}", s["at"] + .1) for s in SAYS if s.get("sound")]:
    who, _, words = what.partition(":")
    if who not in chatter.cast:
        cue(t, who); continue
    w = np.repeat(chatter.reply(who, words, int(t), SR), 2, 1); put(fx, w, t, min(db(-20) / rms(w), .5 / np.abs(w).max())); dips.append((t, len(w) / SR, .6))

# ---------- Timmy
spoken = np.concatenate([read(str(OUT / "voice" / f"{n}.wav")) for n, _ in VOICE]); level = db(-18.5) / rms(spoken[np.abs(spoken[:, 0]) > .01])
for n, t in VOICE:
    put(voice, read(str(OUT / "voice" / f"{n}.wav")), t, level)

# ---------- the music stands back for him, and for the big ones: eased down ahead of it and back up after
duck = np.ones(N, np.float32)
def room(bus, n, t, over, most, least):                                    # how far down a bus goes for a line, for the voice to stand `over` dB above it
    a, b = at(t), at(t + VOICES[n]["dur"]); return db(float(np.clip(20 * np.log10(rms(voice[a:b]) / rms(bus[a:b])) - over, most, least)))
def dip(a, b, to, down=.18, up=.4):
    i, j = max(0, at(a - down)), min(N, at(b + up)); x = np.arange(i, j) / SR; np.minimum(duck[i:j], np.interp(x, [a - down, a, b, b + up], [1, to, to, 1]), out=duck[i:j])
for n, t in VOICE:
    dip(t, t + VOICES[n]["dur"] - .06, room(score, n, t, 13, -19, -6))
for t, d, to in dips:
    dip(t, t + d, to, .03, .3)
loud = np.ones(N, np.float32)
for n, t in VOICE:                                                          # and the game's own sounds, less
    to = room(fx, n, t, 11, -14, 0); i, j = at(max(0, t - .1)), min(N, at(t + VOICES[n]["dur"] + .2)); loud[i:j] = np.minimum(loud[i:j], np.interp(np.arange(i, j) / SR, [t - .1, t, t + VOICES[n]["dur"], t + VOICES[n]["dur"] + .2], [1, to, to, 1]))
# dead stop at the cat
i = at(MARKS["cat"]); k = at(.02); j = at(MARKS["card"] - .2); score[i - k:i] *= np.linspace(1, 0, k)[:, None]; score[i:j] = 0
score *= duck[:, None]; fx *= loud[:, None]; all_ = score + fx + voice
(OUT / "stems").mkdir(exist_ok=True)


def write(w, to, chain=None):
    sp.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", *(["-af", chain] if chain else []), "-ar", str(SR), "-c:a", "pcm_s24le", str(to)], input=w.tobytes(), check=True)


def measure(f):
    r = sp.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(f), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr; r = r[r.rindex("Summary"):]
    return tuple(float(re.search(p, r).group(1)) for p in (r"I:\s+(-?[\d.]+)", r"LRA:\s+(-?[\d.]+)", r"Peak:\s+(-?[\d.]+)"))


for name, w in (("score", score), ("fx", fx), ("voice", voice)):
    write(w, OUT / "stems" / f"{name}.wav")
write(all_, OUT / "stems/raw.wav"); g = -15.5 - measure(OUT / "stems/raw.wav")[0]
write(all_, OUT / "mix.wav", f"volume={g:.2f}dB,alimiter=limit=0.8:level=0:attack=4:release=60:latency=1"); print("loudness %.1f LUFS, range %.1f LU, peak %.1f dB" % measure(OUT / "mix.wav"))
m = 10 * np.log10(np.array([[(w[at(t):at(t + VOICES[n]["dur"])] ** 2).mean() + 1e-12 for w in (voice, score, fx)] for n, t in VOICE])); print("voice over music, a line at a time (dB):", " ".join(f"{n}:{a - b:.0f}/{a - c:.0f}" for (n, _), (a, b, c) in zip(VOICE, m)))
for k, (name, t) in enumerate(MARKS.items()):
    e = [*MARKS.values(), LENGTH][k + 1]; print(f"{name:9s}", "  ".join(f"{q} {20 * np.log10(rms(w[at(t):at(e)])):.0f}" for q, w in (("music", score), ("game", fx), ("voice", voice))))
