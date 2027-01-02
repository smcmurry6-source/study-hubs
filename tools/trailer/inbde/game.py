"""Crown Harbor's part of the INBDE Hub trailer (Sam, 2027-01-02): which stretch of each take is on screen and when, and its sound, all of it
the game's own. Nobody talks over it.

plan(takes) -> where each cut falls, counted from the moment the title screen comes up on Timmy's computer.
sound(tl, n) -> the game's music, its effects and its people, laid where the takes say they were heard (game/takes.js films them), coming
out of his computer's small speaker until the camera is through the screen, and again once it is back out.
The score is the game's files (tools/pocket/music/out, made by node tools/pocket/sounds.mjs): a file to a layer of eight bars, each beginning
.16 s before its first beat. The game shows what people say and doesn't speak it; the voices here are short murmurs made with the game's own
creature voice (tools/pocket/showcase/chatter.py), as its film has.
"""
import functools, json, os, re, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
TAKES, MUSIC = os.path.join(HERE, "..", "out", "inbde", "game"), os.path.join(ROOT, "tools", "pocket", "music", "out")
LIB = json.load(open(os.path.join(ROOT, "src", "boards", "pocket", "sound", "list.json")))
sys.path[:0] = [os.path.join(ROOT, "tools", "pocket", "showcase")]
SR, FPS = 44100, 30                                                       # produce.py's rate

PUSH = (0.75, 2.45)              # the camera goes into the screen: from, to
PULL = 1.7                       # and comes back out of it in so many seconds
# a take, from one of its marks to another (the mark's name and so many frames), and how long it takes to dissolve in from the one before
CUTS = [("title", 0, 142, 0), ("film", "new-36", "end", .5), ("fix", "fix0-24", "fixed+48", .6), ("night", "tonight+50", "down+7", .6), ("night", "down+1", "asked-2", .2),
        ("fight", "question+18", "drill+72", .35), ("win", "drill-20", "won+130", .4), ("after", 34, "after1-6", .6), ("after", "after1-2", "after1+112", 0), ("after", "after2-2", "end", 0)]
# as the night begins the game's camera is too far back for its own room, and the picture ends before the screen does: drawn larger, from the top, until it's close
# enough. (frames after the mark, how much larger); the cut above, from a take to itself at the same moment, is where it starts
CLOSER = {("night", "down+1"): ("down", [(0, 1.285), (6, 1.285), (10, 1.26), (16, 1.205), (20, 1.13), (24, 1.075), (32, 1.05), (48, 1.05), (62, 1)])}
OUT = 2.5                        # the last line has been up this long when the camera leaves


@functools.lru_cache(None)
def take(name):
    d = json.load(open(os.path.join(TAKES, name, "take.json")))
    return {**d, "at": {m: f for f, m in d["marks"]}}


def frame(name, x):
    if not isinstance(x, str):
        return x
    d, (m, k) = take(name), re.fullmatch(r"(\w+?)([+-]\d+)?", x).groups()
    return (d["frames"] if m == "end" else d["at"][m]) + int(k or 0)


def plan():
    t, out = 0.0, []
    for name, a, b, mix in CUTS:
        near = CLOSER.get((name, a))
        a, b = frame(name, a), frame(name, b)
        t -= mix
        out.append({"take": name, "f0": a, "f1": b, "at": round(t, 3), "mix": mix, "frames": take(name)["frames"],
                    "taps": [[round(t + (f - a) / FPS, 3), *q] for f, *q in take(name)["taps"] if a <= f < b],
                    "closer": [[round(t + (frame(name, near[0]) + f - a) / FPS, 3), z] for f, z in near[1]] if near else []})
        t += (b - a) / FPS
    return {"cuts": out, "push": PUSH, "pull": PULL, "out": round(out[-1]["at"] + OUT, 3), "end": round(t, 3)}


# ---------- the sound ----------
STEPS = [0, 2, 4, 7, 9, 12, 14, 16, 19]                                    # a coin's tune, as the game climbs it
BIG = {"crit", "pay", "built", "bosscleared", "light", "clang", "cat", "friend"}
QUIET = {"step", "tap", "hammer", "deal"}
# who says what, and where: a mark and so many seconds after it
SAYS = [("film", "beat1", .35, "The dean", "Doctor Timothy Tooth!"), ("film", "beat2", .45, "Timmy", "I'm fine! I meant to do that."), ("film", "beat12", .3, "Timmy", "Hello?"),
        ("film", "beat14", .25, "Timmy", "Mason. You look like a Mason."), ("after", "start", .25, "Marlo", "It's quieter in there. I can count my teeth."), ("after", "after2", .2, "Marlo", "Running? From what?")]
db = lambda x: 10 ** (x / 20)
rms = lambda w: max(1e-6, float(np.sqrt((w * w).mean())))


@functools.lru_cache(64)
def read(name):
    return np.frombuffer(subprocess.check_output(["ffmpeg", "-v", "error", "-i", os.path.join(MUSIC, name + ".mp3"), "-ar", str(SR), "-ac", "2", "-f", "f32le", "-"]), "<f4").reshape(-1, 2)


class Desk:
    """Two buses in the trailer's own seconds: the score, and everything else. A big sound pushes the score down for as long as it lasts."""
    def __init__(self, n):
        self.score, self.fx, self.duck, self.turn = np.zeros((n, 2), np.float32), np.zeros((n, 2), np.float32), np.ones(n, np.float32), {}

    def put(self, bus, w, t, gain=1.0):
        a = int(round(t * SR))
        if a < 0:
            w, a = w[-a:], 0
        w = w[:max(0, len(bus) - a)]
        bus[a:a + len(w)] += w * gain

    def song(self, name, t0, t1, parts="ab", skip=0.0, gain=0.0, fin=.06, fout=.5, layers=("bed", "tune"), under=()):
        """A song from its first beat (or `skip` seconds in) at t0 until it has faded at t1. under: [(layer, [(t, gain)...])], a layer that comes and goes."""
        L, secs, lead = int((t1 - t0) * SR), LIB["songs"][name]["seconds"], LIB["lead"]
        mix, t, x = np.zeros((L + int(lead * SR), 2), np.float32), -skip, np.arange(L + int(lead * SR)) / SR + t0 - lead
        loud = np.zeros((int(secs * SR), 2), np.float32)                     # one section of it, without what comes and goes: how loud the song is
        for k in range(99):
            if t >= t1 - t0:
                break
            p = parts[k % len(parts)]
            for layer, g in [(y, None) for y in layers if y.rstrip("0123") in LIB["songs"][name]["layers"]] + list(under):
                f = f"{name}-{layer}-{p}" if os.path.exists(os.path.join(MUSIC, f"{name}-{layer}-{p}.mp3")) else f"{name}-{layer}"
                w, a = read(f), int(round(t * SR))
                w, a = (w[-a:], 0) if a < 0 else (w, a)
                w = w[:len(mix) - a]
                if g is None and not k:
                    y = read(f)[:len(loud)]
                    loud[:len(y)] += y
                mix[a:a + len(w)] += w if g is None else w * np.interp(x[a:a + len(w)], *zip(*g))[:, None].astype(np.float32)
            t += secs
        mix *= (np.clip((x - t0 + lead) / (lead * .5 if not skip and fin < .1 else fin), 0, 1) * np.clip((t1 - x) / fout, 0, 1))[:, None].astype(np.float32)
        self.put(self.score, mix, t0 - lead, db(-20 + gain) / rms(loud[int(lead * SR):]))

    def cue(self, t, name, step=0, late=0, pan=0.0, soft=0.0):
        where = next(((b, c[name]) for b, c in LIB["cues"].items() if name in c), None)
        if not where:
            return
        bank, v = where
        k = self.turn.get(name, 0) % ((len(v) - 1) // 2)
        self.turn[name] = k + 1
        w = read(bank)[int(v[1 + 2 * k] * SR):int((v[1 + 2 * k] + v[2 + 2 * k]) * SR)]
        if name == "coin" and step:
            w = w[np.arange(0, len(w) - 1, 2 ** (STEPS[int(step) % 9] / 12)).astype(int)]
        big = name in BIG or name.endswith("roar")
        w = w * np.array([min(1, 1 - pan * .5), min(1, 1 + pan * .5)], np.float32)
        t += late if late and late < 1 else 0
        self.put(self.fx, w, t, min(db((-20.5 if big else -28 if name in QUIET else -22.5) + soft) / rms(w), .5 / np.abs(w).max()))
        if big:
            self.dip(t, t + min(1.2, len(w) / SR), .62)

    def dip(self, a, b, to, down=.05, up=.35):
        i, j = max(0, int((a - down) * SR)), min(len(self.duck), int((b + up) * SR))
        self.duck[i:j] = np.minimum(self.duck[i:j], np.interp(np.arange(i, j) / SR, [a - down, a, b, b + up], [1, to, to, 1]))

    def heard(self, name, f0, f1, at, soft=0.0):
        """Every sound the game played while these frames of a take were filmed."""
        seen = set()
        for f, kind, a in take(name)["heard"]:
            if kind != "play" or not a or not f0 - 1 <= f < f1 - 2 or (round(f), a[0]) in seen and a[0] in ("step", "crit", "scaler", "drill"):
                continue                                                     # the same sound twice at once is only louder
            seen.add((round(f), a[0]))
            a = list(a) + [0] * (4 - len(a))
            self.cue(at + max(0, f - f0) / FPS, a[0], a[1] or 0, a[2] or 0, float(np.clip(a[3] or 0, -1, 1)), soft)

    def says(self, t, who, words, seed):
        import chatter
        w = np.repeat(chatter.reply(who, words, seed, SR), 2, 1).astype(np.float32)
        self.put(self.fx, w, t, min(db(-21) / rms(w), .5 / np.abs(w).max()))
        self.dip(t, t + len(w) / SR, .6)


def sound(tl, n, lp, hp):
    """-> the game's sound over the whole trailer, a stereo array. lp, hp: a low-pass and a high-pass (produce.py's)."""
    g, d = tl["game"], Desk(n)
    C, t0 = g["cuts"], g["t0"]
    def at(name, mark, more=0.0):
        f = frame(name, mark)
        c = next((c for c in C if c["take"] == name and c["f0"] <= f < c["f1"]), None) or next(c for c in C if c["take"] == name)
        return t0 + c["at"] + (f - c["f0"]) / FPS + more
    start = lambda name: t0 + next(c for c in C if c["take"] == name)["at"]
    # on his computer before anyone is shown anything: another question, in the same place
    d.song("gumwood", g["caught"]["t0"] - 3, t0 + .15, skip=4.0, fin=.2, fout=.3, layers=("bed0", "tune"))
    d.heard("caught", g["caught"]["f0"], g["caught"]["f0"] + (t0 - g["caught"]["t0"]) * FPS, g["caught"]["t0"])
    # the score, as the game picks it
    new = at("film", "beat0", .1)
    d.song("theme", t0 + .1, new + .5, parts="a", fout=.6)
    film = [("opening", "beat0", .1), ("opening_mail", "beat4", 0), ("opening_ferry", "beat7", 0), ("opening_door", "beat10", 0), ("opening_desk", "beat15", 0)]
    for (name, mark, late), nxt in zip(film, [*(at("film", m, e) for _, m, e in film[1:]), start("fix") + .6]):
        d.song(name, at("film", mark, late), nxt + .12, parts="a", fin=.03, fout=.3)
    d.song("morning", start("fix") + .25, start("night") + .5, fout=.7, layers=("bed", "tune", "winter"))
    down, land, done = at("night", "down", .1), at("night", "down", 6.2), at("win", "drill", 2.9)
    d.song("night", start("night") + .2, down + .35, fout=.5, layers=("bed", "tune", "winter"))
    d.song("gumwood", down, done + .9, gain=-1, fout=.9, layers=("bed0", "tune"), under=[("fight", [(land, 0), (land + .6, .55)])])
    d.song("theme", at("win", "won", .1), start("after") + .5, parts="b", gain=-4.5, fout=.7)
    say = at("after", "after2")
    d.song("story", start("after") + .2, say + .4, parts="a", fout=.5)
    d.song("story_uneasy", say, g["quiet"] + .8, parts="a", skip=say - start("after") - .2, fin=.3, fout=.8)
    for c, nxt in zip(C, C[1:] + [None]):
        same = nxt and nxt["take"] == c["take"] and nxt["f0"] < c["f1"]      # the next cut goes on with this take: it has what is heard from there
        d.heard(c["take"], c["f0"], nxt["f0"] + 1 if same else c["f1"], t0 + c["at"], {"fight": -1, "win": -3.5}.get(c["take"], 0))
    for i, (name, mark, late, who, words) in enumerate(SAYS):
        d.says(start(name) + late if mark == "start" else at(name, mark, late), who, words, 7 + i)
    full = d.score * d.duck[:, None] + d.fx
    # the small speaker, and the screen opening up around it
    x = np.arange(n) / SR
    k = np.interp(x, [t0 + PUSH[0], t0 + PUSH[1] - .1, t0 + g["out"] + .1, t0 + g["out"] + PULL * .8], [0, 1, 1, 0])
    k = k * k * (3 - 2 * k)
    small = np.tanh(hp(lp(full.mean(axis=1), 3400), 420) * 2.4) * .5
    return full * k[:, None] + np.stack([small, small], 1) * ((1 - k) * np.interp(x, [t0 - .2, t0 + .3], [.8, 1]))[:, None]
