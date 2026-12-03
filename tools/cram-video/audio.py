#!/usr/bin/env python3
"""The cram video's timeline and sound: where every line, scene, step and card falls, and the finished soundtrack.

    python3 tools/cram-video/audio.py              after voice.py: writes out/timeline.json, out/audio.wav,
                                                   out/captions.srt and .vtt, out/chapters.txt (ffmpeg metadata)
    python3 tools/cram-video/audio.py --plan       only the timeline and captions (seconds), no sound
    python3 tools/cram-video/audio.py --only et,eb only these chapters (a test cut)

Everything else is cut to out/timeline.json. Lines are laid end to end in the show's order (show.json's intro, the
chapters in core.json's group order, the sign-off); a scene starts with a short transition, its lines follow with a
breath between them, and each [>] marker's word sets when its step shows. A quiz scene asks, a four-second countdown
ticks, the answer lands on a bell, then Timmy says why.

The music is synthesized here with Timmy Time's own instruments (tools/podcast/produce.py: FM electric piano, sine bass,
brushed drums, vinyl), a new lo-fi bed for every course in its own key and progression, under a soft pad, ducked under
his voice. The sound effects are synthesized too (nothing to license): a pass of air for each scene, a soft pop for each
step, a wood tile for each letter of a mnemonic, a sparkle for a memory trick, a clock and a bell for the lightning
round, a riser and a hit for each chapter card, the on-air lamp's switch and hum in the studio. Mastered to -16 LUFS.
"""
import json, os, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools", "podcast"))
import produce as pp

SR = pp.SR = 48000
FPS = 30
OUT = os.path.join(HERE, "out")
VOICE_DIR = os.path.join(OUT, "voice")

# the layout, in seconds
INTRO_LEAD = 1.9      # black, the lamp's click and hum, the lights come up, then he speaks
LINE_GAP = 0.34       # a breath between two lines of a scene
INTRO_GAP = 0.5
TITLE_GAP = 0.5       # after his last intro line, then the title card
TITLE_LEN = 4.2
CARD_LEAD = 1.05      # a chapter card wipes in, then he says the course
CARD_TAIL = 0.75
SCENE_LEAD = 0.42     # a scene slides in, then his first line
SCENE_TAIL = 0.6
COUNT = 4.0           # the lightning round's countdown
QUIZ_GAP = 0.45       # after the question, before the countdown
QUIZ_AFTER = 0.5      # after the bell, before he says why
QUIZ_TAIL = 1.0
STEP_LEAD = 0.06      # a step shows this much before its word
OUTRO_LEAD = 1.1      # back to the studio
LAMP_OFF = 0.6
END_AFTER = 1.0
END_LEN = 6.0


def load():
    show = json.load(open(os.path.join(HERE, "show.json")))
    core = json.load(open(os.path.join(ROOT, "hubs", "review-of-systems", "content", "core.json")))
    lines = json.load(open(os.path.join(VOICE_DIR, "lines.json")))
    import voice
    chs = []
    only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else None
    for g in core["groups"]:
        p = os.path.join(HERE, "chapters", g["id"] + ".json")
        if os.path.exists(p) and (not only or g["id"] in only):
            ch = json.load(open(p))
            ch["code"] = g["code"]
            ch["parts"] = [l["title"] for l in core["lectures"] if l["group"] == g["id"]]
            ch["labels"] = {l["id"]: l["label"] for l in core["lectures"] if l["group"] == g["id"]}
            chs.append(ch)
    return show, chs, lines, voice


def plan():
    show, chs, lines, voice = load()
    tl = {"fps": FPS, "title": show, "blocks": [], "scenes": [], "cards": [], "lines": [], "sfx": []}
    t = 0.0

    def say(line, at, scene=None):
        v = lines.get(voice.key(line))
        if not v:
            raise SystemExit("not spoken yet (run voice.py): " + line[:80])
        rec = {"t0": round(at, 3), "t1": round(at + v["dur"], 3), "file": v["file"], "text": v["text"],
               "words": [[w, round(at + s, 3), round(at + e, 3)] for w, s, e in v["words"]], "scene": scene}
        tl["lines"].append(rec)
        return rec, [at + m for m in v["marks"]], (None if v["star"] is None else at + v["star"])

    def sfx(kind, at, **kw):
        tl["sfx"].append(dict(kind=kind, t=round(at, 3), **kw))

    # ---- the cold open in the studio ----
    b = {"kind": "intro", "t0": 0.0}
    sfx("lamp_on", 0.45)
    t = INTRO_LEAD
    for i, line in enumerate(show["intro"]):
        r, _, _ = say(line, t)
        t = r["t1"] + INTRO_GAP
    b["t1"] = round(t - INTRO_GAP + TITLE_GAP, 3); tl["blocks"].append(b); t = b["t1"]
    tl["blocks"].append({"kind": "title", "t0": round(t, 3), "t1": round(t + TITLE_LEN, 3)}); sfx("title", t)
    t += TITLE_LEN

    # ---- the chapters ----
    for n, ch in enumerate(chs):
        blk = {"kind": "chapter", "id": ch["id"], "n": n + 1, "title": ch["title"], "code": ch["code"], "t0": round(t, 3)}
        card = {"ch": ch["id"], "n": n + 1, "title": ch["title"], "code": ch["code"], "parts": ch["parts"], "t0": round(t, 3)}
        sfx("card", t, n=n)
        r, _, _ = say(ch["intro"], t + CARD_LEAD)
        card["t1"] = round(r["t1"] + CARD_TAIL, 3); tl["cards"].append(card)
        t = card["t1"]
        for i, sc in enumerate(ch["scenes"]):
            sid = f"{ch['id']}-{i + 1}"
            s = {"id": sid, "ch": ch["id"], "n": n + 1, "i": i, "of": len(ch["scenes"]), "type": sc["type"], "t0": round(t, 3), "data": sc, "steps": [], "star": None}
            sfx("scene", t, type=sc["type"])
            at = t + SCENE_LEAD
            if sc["type"] == "quiz":
                r, _, _ = say(sc["say"][0], at, sid)
                ask = r["t1"] + QUIZ_GAP
                s["quiz"] = {"count": round(ask, 3), "reveal": round(ask + COUNT, 3)}
                sfx("count", ask, dur=COUNT); sfx("ding", ask + COUNT)
                r, _, _ = say(sc["say"][1], ask + COUNT + QUIZ_AFTER, sid)
                end = r["t1"] + QUIZ_TAIL
            else:
                star = None
                for j, line in enumerate(sc["say"]):
                    r, marks, st = say(line, at, sid)
                    s["steps"] += [round(max(s["t0"] + 0.3, m - STEP_LEAD), 3) for m in marks]
                    if st is not None:
                        star = st
                    at = r["t1"] + LINE_GAP
                if sc.get("trick") or sc.get("phrase"):
                    s["star"] = round((star if star is not None else tl["lines"][-1]["t0"]) - STEP_LEAD, 3)
                    sfx("sparkle", s["star"])
                for k, st in enumerate(s["steps"]):
                    sfx("tile" if sc["type"] == "mnemonic" else "pop", st, k=k)
                end = tl["lines"][-1]["t1"] + SCENE_TAIL
            if i == len(ch["scenes"]) - 1 and ch.get("outro"):
                r, _, _ = say(ch["outro"], end - (QUIZ_TAIL if sc["type"] == "quiz" else SCENE_TAIL) + 0.55, sid)
                end = r["t1"] + 0.9
            s["t1"] = round(end, 3)
            tl["scenes"].append(s)
            t = end
        blk["t1"] = round(t, 3); tl["blocks"].append(blk)

    # ---- the sign-off ----
    b = {"kind": "outro", "t0": round(t, 3)}
    sfx("outro", t)
    t += OUTRO_LEAD
    for line in show["outro"]:
        r, _, _ = say(line, t)
        t = r["t1"] + INTRO_GAP
    last = tl["lines"][-1]["t1"]
    b["lampOff"] = round(last + LAMP_OFF, 3); sfx("lamp_off", b["lampOff"])
    b["t1"] = round(last + LAMP_OFF + END_AFTER, 3); tl["blocks"].append(b)
    tl["blocks"].append({"kind": "end", "t0": b["t1"], "t1": round(b["t1"] + END_LEN, 3)}); sfx("end", b["t1"])
    tl["dur"] = round(b["t1"] + END_LEN, 3)
    return tl


# ---------- captions and chapters ----------

def stamp(t, sep=","):
    h, m, s = int(t // 3600), int(t % 3600 // 60), t % 60
    return f"{h:02d}:{m:02d}:{int(s):02d}{sep}{int(round((s - int(s)) * 1000)) % 1000:03d}"


def captions(tl):
    cues = []
    for ln in tl["lines"]:
        words = ln["words"]
        # a long line is cut in two at the sentence or clause end nearest its middle
        chunks, cur = [], []
        for w in words:
            cur.append(w)
            if len(" ".join(x[0] for x in cur)) > 70 and w[0][-1] in ".,;:?!":
                chunks.append(cur); cur = []
        if cur:
            if chunks and len(" ".join(x[0] for x in cur)) < 18:
                chunks[-1] += cur
            else:
                chunks.append(cur)
        for c in chunks:
            cues.append((c[0][1], max(c[-1][2], c[0][1] + 0.6), " ".join(x[0] for x in c)))
    srt = "".join(f"{i + 1}\n{stamp(a)} --> {stamp(b)}\n{txt}\n\n" for i, (a, b, txt) in enumerate(cues))
    vtt = "WEBVTT\n\n" + "".join(f"{stamp(a, '.')} --> {stamp(b, '.')}\n{txt}\n\n" for a, b, txt in cues)
    open(os.path.join(OUT, "captions.srt"), "w").write(srt)
    open(os.path.join(OUT, "captions.vtt"), "w").write(vtt)
    meta = ";FFMETADATA1\ntitle=Cram Session: Review of Systems\nartist=Timmy Tooth\n"
    marks = [(0.0, "Intro")] + [(c["t0"], f"{c['n']}. {c['title']}") for c in tl["cards"]] + [(next(b for b in tl["blocks"] if b["kind"] == "outro")["t0"], "Sign-off")]
    for i, (a, name) in enumerate(marks):
        b = marks[i + 1][0] if i + 1 < len(marks) else tl["dur"]
        meta += f"\n[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(a * 1000)}\nEND={int(b * 1000)}\ntitle={name}\n"
    open(os.path.join(OUT, "chapters.txt"), "w").write(meta)
    # the video as the hub plays it: one file per chapter (render.mjs cuts them at these frames), each with its captions
    outro = next(b for b in tl["blocks"] if b["kind"] == "outro")
    parts = [{"id": "intro", "title": "Start here", "code": "Go", "t0": 0.0, "t1": tl["cards"][0]["t0"]}]
    for i, c in enumerate(tl["cards"]):
        parts.append({"id": c["ch"], "title": c["title"], "code": c["code"], "t0": c["t0"], "t1": tl["cards"][i + 1]["t0"] if i + 1 < len(tl["cards"]) else outro["t0"]})
    parts.append({"id": "signoff", "title": "Sign-off", "code": "End", "t0": outro["t0"], "t1": tl["dur"]})
    pdir = os.path.join(OUT, "parts")
    os.makedirs(pdir, exist_ok=True)
    for p in parts:
        p["f0"], p["f1"] = int(round(p["t0"] * FPS)), int(round(p["t1"] * FPS))
        a0 = p["f0"] / FPS
        mine = [(x - a0, y - a0, t) for x, y, t in cues if p["t0"] <= x < p["t1"]]
        open(os.path.join(pdir, p["id"] + ".vtt"), "w").write("WEBVTT\n\n" + "".join(f"{stamp(x, '.')} --> {stamp(min(y, p['t1'] - a0), '.')}\n{t}\n\n" for x, y, t in mine))
    json.dump(parts, open(os.path.join(pdir, "parts.json"), "w"), indent=1)
    tl["parts"] = parts
    return marks


# ---------- the instruments (Timmy Time's, from produce.py) and the sound effects ----------

R = np.random.default_rng(31)


def pad(notes, dur, vel=0.05):
    """A soft, slow pad under the chord: three detuned triangle-ish voices a note, low-passed."""
    n = int((dur + 1.5) * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for note in notes:
        f = pp.midi(note)
        for d in (-0.07, 0.0, 0.07):
            ph = 2 * np.pi * f * (1 + d / 100) * t
            out += (np.sin(ph) + 0.18 * np.sin(3 * ph) / 3)
    env = np.minimum(t / 0.9, 1) * np.clip((dur + 1.2 - t) / 1.2, 0, 1)
    return pp.lp(out * env * vel / len(notes), 1800)


def pop(k=0, vel=0.09):
    """A step shows: a soft round blip, its pitch stepping up through the scene."""
    f = 520 * 2 ** ((k % 6) * 2 / 12)
    t = np.arange(int(0.16 * SR)) / SR
    fr = f * (1 + 0.6 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 28) * np.minimum(t / 0.002, 1) * vel


def tile(k=0, vel=0.16):
    """A mnemonic's letter turns over: a wood block, rising a step a letter (a pentatonic run)."""
    scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]
    f = pp.midi(72 + scale[k % len(scale)])
    t = np.arange(int(0.22 * SR)) / SR
    body = np.sin(2 * np.pi * f * t) * np.exp(-t * 30) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 55)
    click = pp.bp(R.standard_normal(len(t)), 2000, 7000) * np.exp(-t * 300) * 0.4
    return (body + click) * np.minimum(t / 0.001, 1) * vel


def sparkle(vel=0.07):
    """A memory trick lands: a quick run of bells up a major chord, with a shimmer of noise."""
    n = int(1.6 * SR)
    out = np.zeros(n)
    for i, note in enumerate([84, 88, 91, 96, 100]):
        b = pp.bell(note, vel * (1 - i * 0.1))
        k = int(i * 0.055 * SR)
        out[k:k + len(b)] += b[: n - k]
    t = np.arange(n) / SR
    out += pp.hp(R.standard_normal(n), 8000) * np.exp(-t * 5) * np.minimum(t / 0.05, 1) * vel * 0.25
    return out


def air(dur=0.42, vel=0.05):
    """A scene slides in: a short, soft pass of air."""
    n = int(dur * SR)
    k = np.arange(n) / n
    noise = R.standard_normal(n)
    sig = pp.bp(noise, 400, 1600) * np.clip(1 - 2 * k, 0, 1) + pp.bp(noise, 1600, 6000) * np.clip(2 * k, 0, 1) * np.clip(2 - 2 * k, 0, 1)
    return sig * np.sin(np.pi * k) ** 2 * vel


def whoosh(dur=0.7, vel=0.16):
    n = int(dur * SR)
    k = np.arange(n) / n
    noise = R.standard_normal(n)
    sig = pp.bp(noise, 250, 1100) * np.clip(1 - 2 * k, 0, 1) + pp.bp(noise, 1100, 3800) * (1 - np.abs(2 * k - 1)) + pp.bp(noise, 3800, 9000) * np.clip(2 * k - 1, 0, 1)
    return sig * np.sin(np.pi * k) ** 2 * vel


def impact(vel=0.4):
    t = np.arange(int(1.4 * SR)) / SR
    sub = np.sin(2 * np.pi * np.cumsum(42 + 80 * np.exp(-t * 16)) / SR) * np.exp(-t * 2.8)
    crack = pp.lp(R.standard_normal(len(t)), 2200) * np.exp(-t * 26) * 0.45
    return (sub + crack) * np.minimum(t / 0.003, 1) * vel


def riser(dur=0.9, vel=0.08):
    t = np.arange(int(dur * SR)) / SR
    return pp.hp(R.standard_normal(len(t)), 2500) * (t / dur) ** 3 * vel


def tick(hi=False, vel=0.12):
    t = np.arange(int(0.05 * SR)) / SR
    f = 2600 if hi else 1900
    return (np.sin(2 * np.pi * f * t) * 0.6 + pp.bp(R.standard_normal(len(t)), 3000, 8000) * 0.5) * np.exp(-t * 140) * vel


def ding(vel=0.13):
    """The answer: two bright bells a major third apart, then the octave."""
    n = int(2.4 * SR)
    out = np.zeros(n)
    for i, (note, v) in enumerate([(84, 1.0), (88, 0.9), (96, 0.6)]):
        b = pp.bell(note, vel * v)
        k = int(i * 0.09 * SR)
        out[k:k + len(b)] += b[: n - k]
    return out


def switch(vel=0.22):
    t = np.arange(int(0.06 * SR)) / SR
    return pp.bp(R.standard_normal(len(t)), 1500, 6000) * np.exp(-t * 110) * vel


def buzz(dur=1.3, vel=0.012):
    t = np.arange(int(dur * SR)) / SR
    hum = sum(np.sin(2 * np.pi * 120 * h * t) / h for h in (1, 2, 3, 5))
    flick = np.where((t < 0.42) & (np.sin(t * 70) < -0.2), 0.15, 1.0)
    return pp.lp(hum, 1800) * flick * np.minimum(t / 0.02, 1) * np.clip((dur - t) / 0.6, 0, 1) * vel


# ---------- the music: a bed for every course ----------

# (bass, chord) progressions, four bars each; each course takes one, moved to its own key
PROGS = [
    [(38, [57, 62, 66, 69]), (35, [57, 59, 62, 66]), (43, [59, 62, 66, 71]), (45, [57, 61, 64, 69])],   # I vi IV V in D
    [(43, [59, 62, 66, 69]), (42, [57, 61, 64, 69]), (40, [55, 59, 62, 66]), (45, [55, 59, 61, 64])],   # IV iii ii V
    [(36, [55, 59, 62, 64]), (33, [55, 60, 64, 67]), (41, [57, 60, 64, 67]), (43, [55, 59, 62, 65])],   # Cmaj9 Am9 Fmaj7 G9
    [(33, [55, 60, 64, 67]), (41, [57, 60, 64, 69]), (36, [55, 59, 64, 67]), (43, [55, 59, 62, 67])],   # vi IV I V in C
    [(40, [55, 59, 62, 66]), (45, [55, 59, 61, 64]), (38, [54, 57, 61, 64]), (35, [54, 57, 62, 66])],   # ii V I vi in D
    [(41, [57, 60, 64, 67]), (43, [58, 62, 65, 69]), (45, [57, 60, 64, 67]), (38, [57, 60, 65, 69])],   # F G Am Dm, minor-ish
    [(36, [52, 55, 59, 62]), (41, [53, 57, 60, 64]), (38, [53, 57, 60, 64]), (43, [53, 55, 59, 62])],   # Cmaj7 Fmaj7 Dm9 G7
]
SHIFT = [0, 2, -2, 3, -3, 1, 5, -1, 4, -4, 2, 0, -2, 3, 1, -3]


def groove(dur, prog, bpm, shift=0, drums=True, quiet=()):
    """A lo-fi bed of `dur` seconds: e-piano chords with a push on the and of two, a pad, sine bass, brushed drums,
    vinyl. `quiet`: [(t0, t1)] stretches where the drums drop out (the lightning round's countdown)."""
    beat = 60 / bpm
    bar = 4 * beat
    sw = lambda p: (int(p) + (0.6 if abs(p % 1 - 0.5) < 1e-6 else p % 1)) * beat
    n = int((dur + 3) * SR)
    buf = np.zeros((n, 2))
    hush = lambda at: any(a - 0.2 <= at <= b for a, b in quiet)
    bars = int(dur / bar) + 2
    for b in range(bars):
        t0 = b * bar
        root, voicing = prog[b % 4]
        root += shift; voicing = [v + shift for v in voicing]
        for k, note in enumerate(voicing):
            pp.place(buf, pp.epiano(note, bar * 0.62, 0.13), t0 + k * 0.012, pan=-0.35 + 0.23 * k)
            pp.place(buf, pp.epiano(note, bar * 0.3, 0.055), t0 + sw(1.5) + k * 0.01, pan=0.3 - 0.2 * k)
        pp.place(buf, pad(voicing[:3], bar, 0.05), t0, pan=0)
        pp.place(buf, pp.bass(root, beat * 1.8), t0, gain=0.5)
        pp.place(buf, pp.bass(root + 7, beat * 0.9), t0 + sw(2.5), gain=0.36)
        if drums:
            for at, g, kind in [(0, 0.5, "k"), (sw(1.5), 0.4, "k"), (sw(2.5), 0.26, "k"), (beat, 1, "s"), (3 * beat, 1, "s")] + [(sw(e / 2), 0.1 if e % 2 else 0.13, "h") for e in range(8)]:
                if hush(t0 + at):
                    continue
                if kind == "k": pp.place(buf, pp.kick(), t0 + at, gain=g)
                elif kind == "s": pp.place(buf, pp.brush(0.3), t0 + at, pan=0.1)
                else: pp.place(buf, pp.hat(g), t0 + at, pan=0.35)
    t = np.arange(len(buf)) / SR
    trem = 0.1 * np.sin(2 * np.pi * 3.2 * t)
    buf[:, 0] *= 1 + trem
    buf[:, 1] *= 1 - trem
    buf = pp.lp(buf, 6200)
    buf += pp.vinyl(len(buf) / SR)[: len(buf)] * 0.8
    return buf[: int(dur * SR)]


# ---------- mixing ----------

def read_line(f):
    import soundfile as sf
    a, sr = sf.read(os.path.join(VOICE_DIR, f), dtype="float32")
    return a, sr


def voice_track(tl, t0, t1):
    """The voice of [t0, t1) at SR, processed with the show's chain."""
    import soundfile as sf
    n = int((t1 - t0) * SR) + SR
    raw = np.zeros(n, dtype=np.float32)
    for ln in tl["lines"]:
        if ln["t1"] <= t0 or ln["t0"] >= t1:
            continue
        a, sr = read_line(ln["file"])
        a = np.interp(np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a).astype(np.float32)
        i = int((ln["t0"] - t0) * SR)
        raw[i:i + len(a)] += a[: n - i]
    tmp_in, tmp_out = os.path.join(OUT, "_v_in.wav"), os.path.join(OUT, "_v_out.wav")
    sf.write(tmp_in, raw, SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp_in, "-af", pp.VOICE_CHAIN.replace("aresample=44100", f"aresample={SR}"), "-ac", "1", "-ar", str(SR), tmp_out], check=True)
    v, _ = sf.read(tmp_out, dtype="float64")
    os.remove(tmp_in); os.remove(tmp_out)
    return raw, v[:n] if len(v) >= n else np.pad(v, (0, n - len(v)))


def mouth(tl):
    """How open his mouth is on every frame (0-1), from the voice's loudness, quick to open and a little slower to close."""
    import soundfile as sf
    nf = int(tl["dur"] * FPS) + 2
    env = np.zeros(nf)
    for ln in tl["lines"]:
        a, sr = read_line(ln["file"])
        hop = sr / FPS
        for k in range(int(len(a) / hop)):
            f = int(round(ln["t0"] * FPS)) + k
            if f < nf:
                seg = a[int(k * hop): int((k + 1) * hop)]
                env[f] = max(env[f], float(np.sqrt(np.mean(seg ** 2))) if len(seg) else 0)
    ref = np.percentile(env[env > 0.005], 92) if (env > 0.005).any() else 1
    env = np.clip(env / ref, 0, 1)
    out, y = np.zeros(nf), 0.0
    for i, v in enumerate(env):
        y = y + (v - y) * (0.75 if v > y else 0.45)
        out[i] = y
    return [round(float(x), 2) for x in out]


def block_audio(tl, blk, idx):
    """One block's sound (the intro and title card, a chapter, the sign-off and end card)."""
    t0, t1 = blk["t0"], blk["t1"]
    dur = t1 - t0
    n = int(dur * SR) + SR
    raw, voice = voice_track(tl, t0, t1)
    music = np.zeros((n, 2))
    fx = np.zeros((n, 2))
    if blk["kind"] in ("chapter",):
        k = blk["n"]
        prog, shift, bpm = PROGS[k % len(PROGS)], SHIFT[k % len(SHIFT)], 82 + (k % 3) * 2
        quiet = [(s["quiz"]["count"] - t0, s["quiz"]["reveal"] - t0) for s in tl["scenes"] if s["ch"] == blk["id"] and s["type"] == "quiz"]
        start = CARD_LEAD - 0.25
        g = groove(dur - start + 0.5, prog, bpm, shift, quiet=quiet)
        music[int(start * SR): int(start * SR) + len(g)] += g[: n - int(start * SR)]
        # the card's downbeat: the course's first chord, struck harder, with the kick
        root, voicing = prog[0]
        for j, note in enumerate(voicing):
            pp.place(fx, pp.epiano(note + shift, 2.2, 0.2), start + j * 0.02, pan=-0.3 + 0.2 * j)
        pp.place(fx, pp.bass(root + shift, 2.0, 0.7), start, gain=0.6)
        pp.place(fx, impact(0.22), start - 0.02)
    elif blk["kind"] == "intro":
        g = groove(dur + 0.2, PROGS[0], 78, 0)
        k0 = int(0.9 * SR)
        music[k0:k0 + len(g)] += g[: n - k0] * np.minimum(np.arange(min(len(g), n - k0)) / (1.2 * SR), 1)[:, None]
    elif blk["kind"] == "title":
        root, voicing = (38, [57, 62, 66, 69, 73, 78])
        for j, note in enumerate(voicing):
            pp.place(fx, pp.epiano(note, 3.2, 0.2), j * 0.025, pan=-0.4 + 0.16 * j)
        pp.place(fx, pp.bass(root, 3.0, 0.8), 0, gain=0.7)
        pp.place(fx, impact(0.5), 0)
        pp.place(fx, pp.kick(0.9), 0, gain=0.6)
        g = groove(dur - 1.4, PROGS[0], 84, 0)
        k0 = int(1.4 * SR)
        music[k0:k0 + len(g)] += g[: n - k0] * np.minimum(np.arange(min(len(g), n - k0)) / (0.8 * SR), 1)[:, None]
    elif blk["kind"] == "outro":
        g = groove(dur + 0.2, PROGS[0], 78, 0, drums=True)
        music[: len(g)] += g[:n]
    elif blk["kind"] == "end":
        root, voicing = (38, [57, 62, 66, 69, 73, 78])
        for j, note in enumerate(voicing):
            pp.place(fx, pp.epiano(note, 5.0, 0.18), j * 0.05, pan=-0.4 + 0.16 * j)
        pp.place(fx, pp.bass(root, 4.5, 0.7), 0, gain=0.6)
        pp.place(fx, pp.bell(90, 0.06), 0.4, pan=0.3)
    # the sound effects that fall in this block
    for e in tl["sfx"]:
        if not (t0 - 1.0 <= e["t"] < t1):
            continue
        at = e["t"] - t0
        kind = e["kind"]
        if kind == "pop": pp.place(fx, pop(e.get("k", 0)), at, pan=0.12)
        elif kind == "tile": pp.place(fx, tile(e.get("k", 0)), at, pan=-0.1 + 0.03 * e.get("k", 0))
        elif kind == "sparkle": pp.place(fx, sparkle(), at - 0.02, pan=0.2)
        elif kind == "scene": pp.place(fx, air(), max(0, at - 0.05), pan=-0.2)
        elif kind == "count":
            for i in range(int(e["dur"] * 2)):
                pp.place(fx, tick(i % 2 == 0, 0.09 + 0.012 * i), at + i * 0.5, pan=0.15)
            pp.place(fx, riser(e["dur"] * 0.6, 0.05), at + e["dur"] * 0.4)
        elif kind == "ding": pp.place(fx, ding(), at, pan=0.1)
        elif kind == "card":
            pp.place(fx, riser(0.8, 0.07), max(0, at - 0.55))
            pp.place(fx, whoosh(0.8, 0.15), at)
        elif kind == "title": pass
        elif kind == "lamp_on":
            pp.place(fx, switch(), at); pp.place(fx, buzz(), at + 0.02)
        elif kind == "lamp_off": pp.place(fx, switch(0.2), at)
        elif kind == "outro": pp.place(fx, whoosh(0.9, 0.12), at)
    # ducking under his voice, and fade the bed's ends
    duck = pp.duck_curve(np.abs(raw).astype(np.float64), under=0.2, alone=0.62, attack=0.06, release=0.7)
    duck = np.pad(duck, (0, max(0, n - len(duck))))[:n]
    music *= duck[:, None]
    music = pp.fade(music, 0.05, 0.6)
    mixd = music * 0.55 + fx + np.stack([voice, voice], axis=1) * 1.0
    return mixd[: int(dur * SR)]


def main():
    tl = plan()
    marks = captions(tl)
    words = sum(len(l["words"]) for l in tl["lines"])
    print(f"timeline: {tl['dur'] / 60:.1f} min, {len(tl['scenes'])} scenes, {len(tl['cards'])} chapters, {len(tl['lines'])} lines, {words} words", file=sys.stderr)
    for a, name in marks:
        print(f"  {stamp(a)[:8]}  {name}", file=sys.stderr)
    tl["mouth"] = mouth(tl)
    if "--plan" in sys.argv:
        json.dump(tl, open(os.path.join(OUT, "timeline.json"), "w"))
        return
    import soundfile as sf
    json.dump(tl, open(os.path.join(OUT, "timeline.json"), "w"))
    parts = []
    os.makedirs(os.path.join(OUT, "blocks"), exist_ok=True)
    for i, blk in enumerate(tl["blocks"]):
        a = block_audio(tl, blk, i).astype(np.float32)
        p = os.path.join(OUT, "blocks", f"b{i:02d}.wav")
        sf.write(p, a, SR, subtype="FLOAT")
        parts.append(p)
        print(f"  block {i} {blk['kind']} {blk.get('id', '')}: {len(a) / SR:.1f}s", file=sys.stderr, flush=True)
    lst = os.path.join(OUT, "blocks", "list.txt")
    open(lst, "w").write("".join(f"file '{os.path.basename(p)}'\n" for p in parts))
    mix = os.path.join(OUT, "mix.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c:a", "pcm_f32le", mix], check=True)
    target = "I=-16:TP=-1.5:LRA=11"
    probe = subprocess.run(["ffmpeg", "-hide_banner", "-i", mix, "-af", f"loudnorm={target}:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = json.loads(probe[probe.rindex("{"):probe.rindex("}") + 1])
    ln = (f"loudnorm={target}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
          f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mix, "-af", f"{ln},alimiter=limit=0.84:level=false,aresample={SR}",
                    "-c:a", "pcm_s16le", os.path.join(OUT, "audio.wav")], check=True)
    os.remove(mix)
    print(f"out/audio.wav: {tl['dur'] / 60:.1f} min", file=sys.stderr)


if __name__ == "__main__":
    main()
