"""Cut the user's game library into the edit. No audio is downloaded."""

import pathlib, json
from cut import shots, songs, library
import sys, subprocess as sp, numpy as np, functools, hashlib

root = pathlib.Path(sys.argv[1])
music = pathlib.Path(sys.argv[2])
talk = "--dialogue" in sys.argv
if talk:
    import dialogue, chatter
    lines = dialogue.lines(root)
sr = 32000
samples = lambda t: round(sr * t)
total = samples(shots[-1][1] / 12)
master = np.zeros((total, 2), dtype=np.float32)


def db(x):
    return 10 ** (x / 20)


def rms(w):
    return max(0.00001, float(np.sqrt((w * w).mean())))


@functools.lru_cache(16)
def read(key):
    digest, size = library["files"][key]
    file = music / f"{key}.{digest}.mp3"
    if file.stat().st_size != size or not hashlib.sha1(file.read_bytes()).hexdigest().startswith(digest):
        raise IOError(file)
    data = sp.check_output(
        ["ffmpeg", "-v", "error", "-threads", "1", "-i", str(file), "-ar", str(sr), "-ac", "2", "-f", "f32le", "-"]
    )
    return np.frombuffer(data, dtype="<f4").reshape((-1, 2))


def put(w, t, gain, attack=0.006, release=0.04):
    start = samples(t)
    if start < 0:
        w = w[-start:]
        start = 0
    v = w[: total - start] * gain
    if not len(v):
        return
    for data, sec in [(v, attack), (v[::-1], release)]:
        n = min(len(v), samples(sec))
        data[:n] *= np.linspace(0, 1, n)[:, None]
    master[start : start + len(v)] += v


for i, (a, b, song, part, air) in enumerate(songs):
    info = library["songs"][song]
    layers = info["layers"]
    n = samples(b - a + 0.16 + 0.65)
    bed = "bed2" if info.get("grow") else "bed"
    track = read(f"{song}-{bed}-{part}")[:n].copy()
    if "tune" in layers:
        track += read(f"{song}-tune-{part}")[: len(track)] * 0.96
    if song.startswith("morning"):
        track += read(f"{song}-summer-{part}")[: len(track)] * 0.65
    if "fight" in layers and song not in ["linwood", "fair2"]:
        length = len(track)
        amp = np.interp(np.arange(length) / sr, [0, 0.45, 7, 9.5, 18], [0.35, 0.85, 0.85, 0.0, 0])
        track += read(f"{song}-fight-{part}")[:length] * amp[:, None]
    level = -23 if song.startswith("homeward") or song.startswith("story") else -20.8
    put(track, a - 0.16, db(level) / rms(track), 0.14, 0.83)
    if air:
        k = "air-" + air
        w = read(k)[samples(library["airs"][k]["at"]) :][: samples(b - a)]
        put(w, a, db(-35) / rms(w), 0.8, 0.8)
    print(song, part, round(a, 2), flush=True)
banks = {key: (bank, val) for bank, cues in library["cues"].items() for key, val in cues.items()}
counts = {}


# Apply the game's music dips to the score alone, even for overlapping attacks.
if talk:
    score, master = master, np.zeros_like(master)
    envelope = np.ones(total, dtype=np.float32)


def dip(t, duration, level):
    i = max(0, samples(t - .065))
    j = min(total, samples(t + duration + .36))
    curve = np.interp(np.arange(i, j) / sr - t, [-.065, .025, duration, duration + .36], [1, level, level, 1])
    np.minimum(envelope[i:j], curve, out=envelope[i:j])


def cue(t, key, step=0):
    if key not in banks:
        print("Missing", key)
        return
    bank, values = banks[key]
    j = counts.get(key, 0) % ((len(values) - 1) // 2)
    counts[key] = counts.get(key, 0) + 1
    start, length = values[1 + 2 * j : 3 + 2 * j]
    wave = read(bank)[samples(start) : samples(start + length)]
    strong = key in ("homehum", "ticked", "blinked", "shopbell")
    if talk:
        if key == "coin" and step:
            rate = 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19][step % 9] / 12)
            wave = wave[(np.arange(0, len(wave), rate)).astype(int)]
        special = strong or key in ("gapped", "hummed", "answered", "uphill", "sweet", "darkened", "readout")
        big = special or key.endswith("roar") or key in ("crit", "beam", "slam", "friend", "cat", "pay", "built")
        if big:
            dip(t, len(wave) / sr, .23 if special else .46)
        volume = -18.7 if big else -24 if key in ("step", "tap", "pick", "page", "coin") else -21
        put(wave, t, min(db(volume) / rms(wave), .57 / np.max(np.abs(wave))), .002, .015)
        return
    if strong:
        i = samples(t)
        n = min(len(wave), total - i)
        master[i : i + n] *= np.interp(np.arange(n) / n, [0, 0.045, 0.8, 1], [1, 0.34, 0.34, 1])[:, None]
    volume = -19 if strong else -32 if key in ["step", "tap"] else -24.5
    put(wave, t, min(0.64, db(volume) / rms(wave), 0.51 / np.max(np.abs(wave))), 0.002, 0.018)


events = {
    k + str(i): beat.get("fx", [])
    for k, bs in json.loads((root / "rush/beats.json").read_text()).items()
    for i, beat in enumerate(bs)
}
dur = {
    k + str(i): beat["ms"] / 1000
    for k, bs in json.loads((root / "rush/beats.json").read_text()).items()
    for i, beat in enumerate(bs)
}
effects = {
    "@day-1-practice": "tap",
    "@day-2-meet": "page",
    "@day-7-bye": "coin",
    "@pack-map": "pick",
    "@pack-pay": "pay",
    "@boss-1-cards": "deal",
    "@pack-camp": "kettle",
    "day1": "built",
}
if talk:
    effects.update({"@boss-1-question": "card", "day2": "door", "day4": "kettle"})
    cue(5.85, "tap")
    cue(70.76, "right")
    cue(73.15, "page")
    cue(79.47, "light")
    cue(101.92, "right")
    cue(105.6, "card")
    cue(112.95, "coin", 2)
    cue(113.14, "coin", 4)
    cue(113.33, "coin", 6)
    cue(141.02, "hammer")
    cue(145.55, "door")
    cue(326.55, "page")
    replies = 0
for a, b, clip, *_ in shots:
    start = a / 12
    fx = events.get(clip, [])
    length = dur.get(clip, 8)
    for folder in ("rush", "pick"):
        f = root / folder / (clip + ".json")
        if f.exists():
            fx = json.loads(f.read_text())
            if clip == "finale":
                length = 10
            elif clip in ("gingi", "bruxa", "cavity", "storm"):
                fx += [[5.64, "drill"], [5.9, "crit"]]
            else:
                fx += [[5.38, "beam"]]
    for t, s, *step in fx:
        if t is not None:
            cue(start + t * (b - a) / 12 / length, s, *step)
    if talk and clip in lines:
        line = lines[clip]
        who = line.get("who")
        t = start + {"opening1": 1.0, "opening2": .7, "fair5": .72, "echo7": .78}.get(clip, .28)
        if who in chatter.cast:
            wave = chatter.reply(who, line["say"], a, sr)
            dip(t, len(wave) / sr, .54)
            put(wave, t, min(db(-21) / rms(wave), .52 / np.max(np.abs(wave))))
            replies += 1
        elif who in chatter.calls:
            dip(t, .96, .5)
            for j, name in enumerate(chatter.calls[who]):
                cue(t + .21 * j, name)
        elif who and who not in ("A cat", "The dark", "Somebody small"):
            raise ValueError(who)
    if clip in effects:
        cue(start + 0.3, effects[clip])
if talk:
    print("Chatter", replies, len(counts), "distinct sounds")
    master += score * envelope[:, None] * .89
master[: samples(0.36)] *= np.linspace(0, 1, samples(0.36))[:, None]
master[-samples(1.45) :] *= np.linspace(1, 0, samples(1.45))[:, None]
print("Cues", sum(counts.values()), "peak", np.max(np.abs(master)), "rms", rms(master))
assert np.isfinite(master).all()
sp.run(
    [
        "ffmpeg",
        "-v",
        "error",
        "-y",
        "-f",
        "f32le",
        "-ar",
        str(sr),
        "-ac",
        "2",
        "-i",
        "-",
        "-af",
        "aresample=48000,volume=2.4dB,alimiter=limit=0.82:level=0:latency=1",
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        str(root / "mix.m4a"),
    ],
    input=master.tobytes(),
    check=True,
)
