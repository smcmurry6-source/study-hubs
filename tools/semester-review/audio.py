#!/usr/bin/env python3
"""The Semester in Review's sound and its timeline: Timmy's lines laid out, a new Christmas cue, the fire, the nukes.

    python3 tools/semester-review/audio.py          (after voice.py) -> out/audio.wav and out/timeline.json

out/audio.wav: 48 kHz stereo at -14 LUFS (the level phones and group chats play video at), the trailer's master.
out/timeline.json: everything the picture is cut to, so it can't drift from the voice:
  { fps, dur, secs: [{ id, t0, t1 }], cues: [{ sec, k, text, shown, t0, t1 }], marks: { id: t },
    ev: { the picture's moments, worked out here once: the camera's moves between sections, when each hub's ornament
          lights, each strike on the calendar, each name card... }, mouth: [0..1 per frame] }

Nothing here is a recording or licensed: the voice is Kokoro (voice.py); the music is new, from the show's own
synthesized instruments (tools/podcast/produce.py: FM electric piano, sine bass, kick, brush, bells) with a celesta and
sleigh bells made here; the fire crackle and every effect are synthesized too (Sam, 2026-12-10: "Countdown and blast.
Create new audio too": nothing from the site's own nuke sounds). The cue is in D, the show's key, a cozy lilt at 104 bpm:
quiet under the fire at the start, sleigh bells in on the title's hit, a tense pulse for the nukes, and the last chord
under "Happy holidays".
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "podcast"))
import numpy as np
import soundfile as sf
import produce as pp

SR = pp.SR
FPS = 30
GAP = 0.22          # between two captions with nothing between them
SEC_GAP = 0.3       # after a section's last line, before the next section starts
END_CARD = 0.75     # after his last word, the end card
TAIL = 3.9          # the end card's length
BPM = 104
BEAT = 60 / BPM
BAR = 4 * BEAT
R = np.random.default_rng(12)


def lay_out(items):
    t, secs, cues, marks, cur, prev = 0.0, [], [], {}, None, None
    for it in items:
        if it["sec"] != cur:
            if cur is not None:
                t += SEC_GAP
            cur = it["sec"]
            secs.append({"id": cur, "t0": round(t, 3)})
            prev = None
        if it["kind"] == "pause":
            t += it["value"]
        elif it["kind"] == "mark":
            marks[it["value"]] = round(t, 3)
        else:
            if prev == "cue":
                t += GAP
            k = sum(1 for c in cues if c["sec"] == cur)
            cues.append({"sec": cur, "k": k, "text": it["text"], "shown": it["shown"], "file": it["file"],
                         "t0": round(t, 3), "t1": round(t + it["dur"], 3)})
            t += it["dur"]
        prev = it["kind"]
    end_card = round(cues[-1]["t1"] + END_CARD, 3)
    dur = round(end_card + TAIL, 3)
    for i, s in enumerate(secs):
        s["t1"] = secs[i + 1]["t0"] if i + 1 < len(secs) else dur
    return secs, cues, marks, end_card, dur


def events(secs, cues, marks, end_card, names):
    """The picture's moments, from the voice's times. compose.mjs reads these and nothing else for timing."""
    S = {s["id"]: s for s in secs}
    C = lambda sec, k: [c for c in cues if c["sec"] == sec][k]
    last = lambda sec: [c for c in cues if c["sec"] == sec][-1]
    def said(c, word):
        """about when a word in a line is spoken: its place among the line's letters"""
        i = c["text"].find(word)
        return round(c["t0"] + (c["t1"] - c["t0"]) * max(0, i) / max(1, len(c["text"])) * 0.96, 3)
    ev = {}
    ev["starIn"] = [round(last("open")["t1"] + 0.1, 3), round(S["title"]["t0"] + 0.9, 3)]
    ev["hit"] = ev["starIn"][1]
    ev["starOut"] = [round(S["hubs"]["t0"] - 0.35, 3), round(S["hubs"]["t0"] + 0.85, 3)]
    ev["lights"] = [round(S["hubs"]["t0"] + 0.95 + i * 0.36, 3) for i in range(11)]
    ev["answers"] = [C("hubs", 1)["t0"], C("hubs", 1)["t1"]]
    ev["right"] = [C("hubs", 2)["t0"], C("hubs", 2)["t1"]]
    # the camera's moves between sections: into an ornament ("in"), out of one and into the next ("swap"), out ("out")
    ev["moves"] = [
        {"kind": "in", "to": "time", "t0": round(S["time"]["t0"] - 0.45, 3), "t1": round(C("time", 0)["t0"] + 0.25, 3)},
        {"kind": "swap", "from": "time", "to": "nukes", "t0": round(S["nukes"]["t0"] - 0.7, 3), "t1": marks["dark"]},
        {"kind": "swap", "from": "nukes", "to": "hall", "t0": round(S["hall"]["t0"] - 0.7, 3), "t1": round(C("hall", 0)["t0"] + 0.15, 3)},
        {"kind": "out", "from": "hall", "t0": round(S["close"]["t0"] - 0.7, 3), "t1": round(C("close", 0)["t0"] + 0.1, 3)},
    ]
    ev["hours"] = [C("time", 0)["t0"], C("time", 0)["t1"]]
    ev["days"] = [C("time", 1)["t0"], C("time", 1)["t1"]]
    ev["vig"] = [round(C("time", k)["t0"] - 0.5, 3) for k in range(2, 7)]      # the camera reaches each comparison
    ev["vigEnd"] = [C("time", k)["t1"] for k in range(2, 7)]
    # the nukes
    n = lambda k: C("nukes", k)
    ev["streak"] = [n(1)["t0"], round(n(1)["t0"] + 1.7, 3)]               # "A hundred right in a row": the run counts up
    ev["launch"] = marks["launch"]
    first, multi = n(2), n(3)
    strikes = [round(first["t0"] + 0.55, 3)]
    span = (multi["t0"] + 0.15, multi["t1"] - 0.25)
    strikes += [round(span[0] + (span[1] - span[0]) * i / 7, 3) for i in range(8)]
    strikes += [round(marks["roll"] + 0.05, 3), round(marks["roll"] + 0.3, 3)]
    ev["strikes"] = strikes
    ev["perioEve"] = [marks["roll"], round(marks["roll"] + 1.05, 3)]
    ev["roll"] = [round(marks["roll"] + 1.05 + i * 0.19, 3) for i in range(len(rollcall(names)))]
    ev["hush"], ev["countdown"], ev["blast"], ev["white"] = marks["hush"], marks["countdown"], marks["blast"], marks["white"]
    ev["beeps"] = [round(marks["countdown"] + i, 3) for i in range(3)]
    u = n(4)
    ev["unlocks"] = [said(u, w["name"]) if w["name"] in u["text"] else u["t0"] for w in names["unlocks"]]
    if len(ev["unlocks"]) == 3 and ev["unlocks"][2] < ev["unlocks"][1]:               # one name twice in a line: the last
        ev["unlocks"][2] = said({"text": u["text"][u["text"].rfind(names["unlocks"][2]["name"]) - 1:], "t0": u["t0"] + (u["t1"] - u["t0"]) * (u["text"].rfind(names["unlocks"][2]["name"]) - 1) / len(u["text"]), "t1": u["t1"]}, names["unlocks"][2]["name"])
    r = n(5)
    ev["run"] = [said(r, names["run"]["name"]), r["t1"]]
    h = C("hall", 0)
    ev["podium"] = [said(h, x["name"]) for x in names["top"]]
    ev["hits"] = [C("hall", k)["t0"] for k in range(1, 5)]
    ev["wave"] = C("close", 0)["t0"]
    ev["dim"] = round(end_card - 0.5, 3)
    ev["endCard"] = end_card
    return ev


def rollcall(names):
    """the launchers, most launches first: [(name, count)]"""
    seen = {}
    for l in names["launches"]:
        seen[l["name"]] = seen.get(l["name"], 0) + 1
    return sorted(seen.items(), key=lambda x: (-x[1], x[0]))


# ---------------------------------------------------------------- instruments made here
def celesta(note, vel=0.3, dur=1.6):
    f = pp.midi(note)
    t = np.arange(int(dur * SR)) / SR
    sig = np.sin(2 * np.pi * f * t) + 0.32 * np.sin(2 * np.pi * f * 4.0 * t) * np.exp(-t * 9) + 0.12 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 4)
    return sig * np.minimum(t / 0.002, 1) * np.exp(-t * 2.4) * vel


def jingle(vel=0.25, bells=9, spread=0.035):
    """one shake of sleigh bells: a cluster of tiny bells, each with a few inharmonic partials, all within a few ms"""
    n = int(0.22 * SR)
    out = np.zeros(n)
    for _ in range(bells):
        f0 = R.uniform(2600, 6200)
        t = np.arange(int(R.uniform(0.07, 0.16) * SR)) / SR
        b = sum(a * np.sin(2 * np.pi * f0 * m * t + R.uniform(0, 6)) for m, a in ((1, 1), (1.47, .6), (2.09, .4), (2.76, .25)))
        b *= np.exp(-t * R.uniform(28, 55)) * np.minimum(t / 0.0008, 1) * R.uniform(0.5, 1)
        i = int(R.uniform(0, spread) * SR)
        out[i:i + len(b)] += b[: n - i]
    click = pp.bp(R.standard_normal(n), 4000, 11000) * np.exp(-np.arange(n) / SR * 90) * 0.6
    return (out / bells * 2.4 + click) * vel


def roll_of_jingles(dur, vel=0.3, rate=22):
    """a held shake: jingles that thin out"""
    n = int((dur + 0.3) * SR)
    out = np.zeros(n)
    k = 0
    for i in range(int(dur * rate)):
        t = i / rate + R.uniform(0, 0.01)
        g = (1 - t / dur) ** 1.5
        j = jingle(vel * g, bells=6)
        a = int(t * SR)
        out[a:a + len(j)] += j[: n - a]
    return out


def noise(dur):
    return R.standard_normal(int(dur * SR))


def env(dur, a, d):
    t = np.arange(int(dur * SR)) / SR
    return np.minimum(t / max(a, 1e-4), 1) * np.exp(-t * d)


def sweep(f0, f1, dur, shape="sin"):
    t = np.arange(int(dur * SR)) / SR
    f = f0 * (f1 / f0) ** (t / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) if shape == "sin" else (2 * ((ph / (2 * np.pi)) % 1) - 1)


def fire(dur):
    """a log fire: a soft low roar, a hiss, and crackles and pops scattered at random"""
    n = int(dur * SR)
    brown = np.cumsum(R.standard_normal(n)) * 0.02
    brown -= pp.lp(brown, 3)
    roar = pp.lp(brown, 260) * (0.75 + 0.25 * pp.lp(R.standard_normal(n), 0.7) * 8)
    hiss = pp.bp(R.standard_normal(n), 2500, 7000) * 0.006
    cr = np.zeros((n, 2))
    t = 0.0
    while t < dur - 0.1:
        t += R.exponential(1 / 11)
        a = R.lognormal(-3.1, 0.8)
        m = int(R.uniform(0.0008, 0.004) * SR)
        burst = pp.bp(R.standard_normal(m + 64), R.uniform(1200, 3500), R.uniform(5000, 10000))[:m] * np.exp(-np.arange(m) / m * 4)
        pan = R.uniform(-0.6, 0.6)
        pp.place(cr, burst * a, t, pan=pan)
        if R.random() < 0.18:                                     # some come in little clusters
            for q in range(R.integers(2, 6)):
                pp.place(cr, burst * a * R.uniform(0.3, 0.9), t + R.uniform(0.01, 0.09), pan=pan + R.uniform(-.1, .1))
        if R.random() < 0.07:                                     # now and then a bigger pop
            m2 = int(0.012 * SR)
            pop = pp.bp(R.standard_normal(m2 + 64), 500, 2600)[:m2] * np.exp(-np.arange(m2) / m2 * 5) * a * 3
            pp.place(cr, pop, t + 0.02, pan=pan)
    mono = roar * 0.5 + hiss
    return np.stack([mono, np.roll(mono, 331)], axis=1) + cr


def thud(vel=0.6, f0=110, f1=38, d=7):
    t = np.arange(int(0.7 * SR)) / SR
    return np.sin(2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t * 22)) / SR) * np.exp(-t * d) * vel


def shimmer(up=True, dur=0.75, vel=0.13):
    """the ornament push: a quick run of celesta notes and a breath of air"""
    notes = [74, 76, 78, 81, 83, 86, 88, 90, 93, 95]
    if not up:
        notes = notes[::-1]
    n = int((dur + 1.8) * SR)
    out = np.zeros(n)
    for i, nt in enumerate(notes):
        c = celesta(nt, vel * (0.6 + 0.4 * i / len(notes)))
        a = int(i / len(notes) * dur * SR)
        out[a:a + len(c)] += c[: n - a]
    k = np.arange(int(dur * SR)) / (dur * SR)
    air = pp.bp(noise(dur), 1500, 9000) * (k ** 2 if up else (1 - k) ** 2) * vel * 0.5
    out[: len(air)] += air
    return out


# ---------------------------------------------------------------- the music
# I - vi - ii - V in D: Dmaj (add 9 on top), Bm7, Em7, A7; (bass, voicing)
CHORDS = [(38, [57, 62, 66, 69, 76]), (35, [57, 62, 66, 69]), (40, [59, 62, 67, 71]), (33, [55, 61, 64, 67])]
HOOK = [(0, 0, 78, .5), (0, .5, 81, .5), (0, 1, 86, 1), (0, 2, 85, .5), (0, 2.5, 83, .5), (0, 3, 81, 1),
        (1, 0, 83, .5), (1, .5, 81, .5), (1, 1, 78, 1), (1, 2, 74, 1.5), (1, 3.5, 76, .5),
        (2, 0, 79, .5), (2, .5, 83, .5), (2, 1, 86, 1), (2, 2, 88, .5), (2, 2.5, 86, .5), (2, 3, 83, 1),
        (3, 0, 85, 1), (3, 1, 81, .5), (3, 1.5, 79, .5), (3, 2, 76, 1), (3, 3, 73, .5), (3, 3.5, 76, .5)]


def groove(buf, t0, t1, mode):
    """mode: "soft" (keys and celesta, no drums), "mid" (bells and brushes), "full" (everything)"""
    b = 0
    while t0 + b * BAR < t1 - 0.05:
        s = t0 + b * BAR
        root, voicing = CHORDS[b % 4]
        if mode == "soft":
            for k, nt in enumerate(voicing):
                pp.place(buf, pp.epiano(nt, BAR * 0.95, 0.09), s + k * 0.035, pan=-0.4 + 0.2 * k)
            for e in range(8):                                     # a rising and falling celesta arpeggio
                nt = (voicing + [voicing[1] + 12, voicing[2] + 12])[[0, 1, 2, 3, 5, 3, 2, 1][e]] + 12
                pp.place(buf, celesta(nt, 0.05), s + e * BEAT / 2, pan=0.4 - 0.1 * e)
            pp.place(buf, pp.bass(root, BAR * 0.9, 0.5), s, gain=0.32)
        else:
            full = mode == "full"
            for at, ln, v in ((0, .9, .1), (1.5, .45, .07), (2.5, .4, .08), (3.5, .3, .05)):
                for k, nt in enumerate(voicing):
                    pp.place(buf, pp.epiano(nt, ln * BEAT, v), s + at * BEAT + k * 0.005, pan=-0.35 + 0.18 * k)
            walk = [root, root + 7, root + 12, root + 7, root, root + 4 if b % 4 in (0,) else root + 3, root + 7, root + 10]
            for e in range(4):
                pp.place(buf, pp.bass(walk[e * 2], BEAT * 0.8, 0.5), s + e * BEAT, gain=0.42)
            for e in range(8):                                     # sleigh bells on every eighth, the backbeat strongest
                v = 0.13 if e % 2 else (0.2 if e in (2, 6) else 0.16)
                pp.place(buf, jingle(v * (1 if full else 0.75)), s + e * BEAT / 2 + 0.004 * (e % 2), pan=0.3)
            for at in (1, 3):
                pp.place(buf, pp.brush(0.22), s + at * BEAT, pan=-0.15)
            if full:
                for at in (0, 2):
                    pp.place(buf, pp.kick(0.6), s + at * BEAT, gain=0.42)
            if full or b % 8 < 4:
                for hb, at, nt, ln in HOOK:
                    if hb == b % 4:
                        pp.place(buf, pp.bell(nt, 0.045), s + at * BEAT, pan=-0.2)
                        pp.place(buf, celesta(nt + 12, 0.035), s + at * BEAT, pan=0.25)
        b += 1
    return t0 + b * BAR


def final_chord(buf, t, vel=0.15):
    for k, nt in enumerate([50, 57, 62, 66, 69, 76]):
        pp.place(buf, pp.epiano(nt, 3.2, vel), t + k * 0.04, pan=-0.4 + 0.16 * k)
    pp.place(buf, pp.bass(38, 2.8, 0.6), t, gain=0.5)
    for k, nt in enumerate([86, 90, 93, 98]):
        pp.place(buf, celesta(nt, 0.08), t + 0.25 + k * 0.09, pan=0.3 - 0.2 * k)


# ---------------------------------------------------------------- the nukes' own sounds (new)
def klaxon(vel=0.11):
    d = 0.78
    s = sweep(330, 860, d, "saw") * 0.6 + sweep(333, 866, d, "saw") * 0.4
    s = pp.bp(s, 300, 3000) * np.minimum(np.arange(len(s)) / SR / 0.03, 1) * np.clip((d - np.arange(len(s)) / SR) / 0.12, 0, 1)
    return s * vel


def power_down(vel=0.35):
    d = 0.9
    tone = sweep(240, 30, d, "saw") * env(d, 0.002, 3.5)
    clunk = pp.lp(noise(0.12), 900) * env(0.12, 0.001, 30) * 1.4
    out = pp.lp(tone, 1200) * 0.6
    out[: len(clunk)] += clunk
    return out * vel


def strike(vel=0.5):
    out = thud(vel, 140, 42, 6)
    crunch = pp.bp(noise(0.35), 180, 2400) * env(0.35, 0.002, 11) * vel * 0.8
    out[: len(crunch)] += crunch
    ping = np.sin(2 * np.pi * 1760 * np.arange(int(0.25 * SR)) / SR) * env(0.25, 0.001, 18) * vel * 0.08
    out[: len(ping)] += ping
    return out


def stamp(vel=0.35):
    out = thud(vel, 180, 60, 14)
    clack = pp.bp(noise(0.06), 1500, 7000) * env(0.06, 0.0005, 60) * vel * 1.2
    out[: len(clack)] += clack
    return out


def launch_sound(vel=0.3):
    d = 1.6
    whine = pp.bp(sweep(180, 1400, d, "saw"), 200, 4000) * np.minimum(np.arange(int(d * SR)) / SR / 0.05, 1) * np.clip((d - np.arange(int(d * SR)) / SR) / 0.5, 0, 1) * 0.35
    roar = pp.lp(noise(d), 700) * np.sin(np.pi * np.arange(int(d * SR)) / (d * SR)) * 0.7
    out = whine + roar
    clunk = thud(1.0, 220, 70, 18)
    out[: len(clunk)] += clunk[: len(out)] * 0.8
    return out * vel


def beep(vel=0.22):
    d = 0.2
    t = np.arange(int(d * SR)) / SR
    s = (np.sign(np.sin(2 * np.pi * 988 * t)) * 0.3 + np.sin(2 * np.pi * 1976 * t) * 0.5) * np.minimum(t / 0.003, 1) * np.clip((d - t) / 0.04, 0, 1)
    out = np.zeros(int(0.7 * SR))
    out[: len(s)] += pp.lp(s, 6000) * vel
    th = thud(vel * 1.6, 120, 45, 9)
    out[: len(th)] += th[: len(out)]
    return out


def riser(d, vel=0.25):
    t = np.arange(int(d * SR)) / SR
    k = t / d
    s = pp.hp(noise(d), 800) * k ** 2.5 * 0.5 + sweep(55, 420, d) * k ** 1.5 * 0.6 + sweep(110, 840, d) * k ** 2 * 0.25
    return s * vel


def blast(vel=1.0):
    d = 5.0
    t = np.arange(int(d * SR)) / SR
    boom = np.sin(2 * np.pi * np.cumsum(26 + 60 * np.exp(-t * 3.5)) / SR) * np.exp(-t * 0.9) * 1.1
    crack = pp.hp(noise(d), 1500) * np.exp(-t * 18) * 0.9
    brown = np.cumsum(R.standard_normal(len(t))) * 0.02
    brown -= pp.lp(brown, 2)
    rumble = pp.lp(brown, 160) * np.exp(-t * 0.75) * 6
    mid = pp.bp(noise(d), 120, 1500) * np.exp(-t * 1.6) * 0.9
    s = boom + crack + rumble + mid
    deb = np.zeros(len(t))
    for _ in range(260):                                          # debris raining down
        a = R.uniform(0.15, 3.6)
        m = int(R.uniform(0.002, 0.012) * SR)
        bb = pp.bp(R.standard_normal(m + 64), 700, 6000)[:m] * np.exp(-np.arange(m) / m * 4) * np.exp(-a * 0.9) * 0.35
        i = int(a * SR)
        deb[i:i + m] += bb[: len(deb) - i]
    s = np.tanh((s + deb) * 1.4) * vel
    return s * np.minimum(t / 0.002, 1)


def ring(d=3.2, vel=0.03):
    t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * 3150 * t) + 0.4 * np.sin(2 * np.pi * 3190 * t)) * np.exp(-t * 1.1) * np.minimum(t / 0.3, 1) * vel


def tension(buf, t0, t1, peak):
    """the war room: a low drone and a pulse in D minor, building to the roll call, then double time"""
    bt = 60 / 120
    n = int((t1 - t0) / (bt / 2))
    for i in range(n):
        t = t0 + i * bt / 2
        k = (t - t0) / max(0.1, peak - t0)
        fast = t >= peak
        if fast or i % 2 == 0 or k > 0.5:
            nt = 26 if (i // 8) % 4 != 3 else 29
            pp.place(buf, pp.lp(pp.bass(nt, bt * 0.4, 0.55), 500), t, gain=0.5 + 0.25 * min(k, 1))
            pp.place(buf, pp.lp(pp.bass(nt + 12, bt * 0.3, 0.2), 700), t, gain=0.5 + 0.25 * min(k, 1))
        if i % 4 == 0:
            pp.place(buf, thud(0.4 + 0.25 * min(k, 1), 95, 50, 8), t, gain=0.6)
        if fast:
            pp.place(buf, pp.bp(noise(0.08), 1500, 6000) * env(0.08, 0.001, 40) * 0.12, t, pan=0.2)
    d = t1 - t0
    tt = np.arange(int(d * SR)) / SR
    drone = pp.lp(sweep(36.7, 36.7, d, "saw") + 0.7 * sweep(55, 55, d, "saw") + 0.4 * sweep(73.4, 73.4, d, "saw"), 260)
    drone *= np.minimum(tt / 0.8, 1) * (0.06 + 0.06 * np.clip((tt) / (peak - t0), 0, 1)) * np.clip((d - tt) / 0.05, 0, 1)
    pp.place(buf, drone, t0)


def heartbeat(buf, t):
    pp.place(buf, thud(0.5, 70, 40, 12), t)
    pp.place(buf, thud(0.35, 70, 40, 12), t + 0.22)


def pad(buf, t0, t1, vel=0.05):
    """after the whiteout: a soft, airy D chord that swells in"""
    d = t1 - t0
    tt = np.arange(int(d * SR)) / SR
    g = np.minimum(tt / 1.0, 1) * np.clip((d - tt) / 0.6, 0, 1)
    for k, nt in enumerate([62, 69, 74, 76, 81]):
        f = pp.midi(nt)
        s = np.sin(2 * np.pi * f * tt + 0.3 * np.sin(2 * np.pi * 0.2 * tt + k)) * g * vel * (1 - 0.1 * k)
        pp.place(buf, s, t0, pan=-0.5 + 0.25 * k)


def main():
    out = os.path.join(HERE, "out")
    vdir = os.path.join(out, "voice")
    items = json.load(open(os.path.join(vdir, "items.json")))
    names = None
    for f in ("names.local.json", "names.example.json"):
        if os.path.exists(os.path.join(HERE, f)):
            names = json.load(open(os.path.join(HERE, f), encoding="utf-8"))
            break
    secs, cues, marks, end_card, dur = lay_out(items)
    ev = events(secs, cues, marks, end_card, names)
    S = {s["id"]: s for s in secs}
    n = int(dur * SR)
    voice = np.zeros(n)
    for c in cues:
        v = pp.process_voice(os.path.join(vdir, c["file"]))
        i = int(c["t0"] * SR)
        voice[i:i + len(v)] += v[: n - i]

    mus = np.zeros((n + SR * 4, 2))     # music: ducked under him
    fx = np.zeros((n + SR * 6, 2))      # effects: not ducked

    # --- the fire: up at the start, low while the camera is on the tree, out inside the ornaments, back for the close
    fr = fire(dur)
    gain = np.zeros(n)
    tt = np.arange(n) / SR
    m0 = ev["moves"][0]
    gain = np.where(tt < ev["starIn"][1], 1.0, 0.0)
    gain = np.maximum(gain, np.where((tt >= ev["starOut"][0]) & (tt < m0["t1"]), 0.35 * np.clip((m0["t1"] - tt) / (m0["t1"] - m0["t0"]), 0, 1), 0))
    mo = ev["moves"][3]
    gain = np.maximum(gain, np.clip((tt - mo["t0"]) / (mo["t1"] - mo["t0"]), 0, 1) * 0.85)
    gain = pp.lp(gain, 3)
    fx[:n] += fr[:n] * gain[:, None] * 0.9

    # --- the open: keys and celesta, quiet under the fire
    groove(mus, 0.6, ev["starIn"][0] + 0.2, "soft")
    # --- the star: a run up into it, then the title's hit on sleigh bells
    pp.place(fx, shimmer(True, ev["starIn"][1] - ev["starIn"][0], 0.12), ev["starIn"][0])
    pp.place(fx, roll_of_jingles(1.6, 0.32), ev["hit"])
    pp.place(fx, thud(0.45, 90, 36, 3), ev["hit"])
    final_chord(mus, ev["hit"], 0.12)
    # --- the groove: through the hubs and the time, until the nukes' ornament
    g_end = groove(mus, ev["hit"] + BAR, ev["moves"][1]["t0"] + 0.6, "full")
    for i, t in enumerate(ev["lights"]):                                # each hub's ornament lights on a celesta note
        pp.place(fx, celesta([74, 76, 78, 81, 83, 86, 88, 90, 93, 95, 98][i], 0.09), t, pan=0.5)
    pp.place(fx, shimmer(False, 0.8, 0.09), ev["starOut"][0])
    for mv in ev["moves"]:
        if mv["kind"] in ("in", "swap"):
            pp.place(fx, shimmer(True, 0.9, 0.13), mv["t1"] - 0.95)
        if mv["kind"] in ("swap", "out"):
            pp.place(fx, shimmer(False, 0.7, 0.1), mv["t0"])
    # the comparisons' own small sounds
    v = ev["vig"]
    for i in range(7):                                                  # the calendar's pages
        pp.place(fx, pp.bp(noise(0.06), 1800, 7000) * env(0.06, 0.003, 50) * 0.05, v[0] + 0.7 + i * 0.32, pan=-0.3)
    for i in range(10):                                                 # brushing
        pp.place(fx, pp.bp(noise(0.16), 2500, 8000) * np.sin(np.pi * np.arange(int(0.16 * SR)) / (0.16 * SR)) * 0.035, v[1] + 0.5 + i * 0.28, pan=0.1)
    for i in range(9):                                                  # boots in snow
        pp.place(fx, pp.bp(noise(0.12), 300, 3000) * env(0.12, 0.004, 25) * 0.07, v[2] + 0.5 + i * 0.5, pan=-0.2 + 0.4 * (i % 2))
    pp.place(fx, pp.lp(pp.hp(noise(5.0), 200), 900) * np.sin(np.pi * np.arange(int(5 * SR)) / (5 * SR)) * 0.025, v[2])   # wind
    for i in range(4):                                                  # the sleigh past the Moon
        pp.place(fx, shimmer(True, 0.4, 0.05), v[3] + 0.4 + i * 0.75, pan=-0.6 + 0.4 * i)
    for i in range(8):                                                  # the clock
        pp.place(fx, pp.bp(noise(0.02), 2500, 6000) * env(0.02, 0.0005, 200) * 0.06, v[4] + 0.4 + i * 0.5, pan=0.3)

    # --- the nukes (Sam, 2026-12-10: "make that section super epic"; then "Create new audio too")
    pp.place(fx, power_down(0.45), ev["moves"][1]["t1"])
    for i in range(2):
        pp.place(fx, klaxon(0.12), marks["alarm"] + i * 0.85, pan=-0.3 + 0.6 * i)
    tension(mus, marks["alarm"], ev["hush"] - 0.02, ev["perioEve"][0])
    pp.place(fx, launch_sound(0.32), ev["launch"])
    for i, t in enumerate(ev["strikes"]):
        pp.place(fx, strike(0.32 + 0.02 * i), t, pan=-0.5 + i * 0.1)
    for i, t in enumerate(ev["roll"]):
        pp.place(fx, stamp(0.3 + 0.03 * i), t, pan=0.4 - 0.12 * i)
    heartbeat(fx, ev["hush"] + 0.05)
    pp.place(fx, riser(ev["blast"] - ev["countdown"] - 0.12, 0.2), ev["countdown"])
    for t in ev["beeps"]:
        pp.place(fx, beep(0.26), t)
    pp.place(fx, blast(0.95), ev["blast"])
    pp.place(fx, ring(3.4, 0.025), ev["white"] - 0.3)
    pad(mus, ev["white"], ev["moves"][2]["t0"] + 0.6, 0.05)
    for t in ev["unlocks"]:
        pp.place(fx, stamp(0.16), t)
        pp.place(fx, celesta(86, 0.08), t + 0.04)
    r0, r1 = ev["run"]
    steps = 14
    for i in range(steps):                                              # the run climbs to 175
        pp.place(fx, celesta([62, 66, 69, 74, 78, 81, 86, 90, 93, 98, 102, 105, 110, 114][i] - 12, 0.06), r0 + (r1 - r0 - 0.3) * (i / steps) ** 0.8)
    pp.place(fx, roll_of_jingles(0.9, 0.18), r1 - 0.2)

    # --- the hall: the groove again, brighter
    h0 = ev["moves"][2]["t1"] - 0.2
    groove(mus, h0, ev["moves"][3]["t0"] + 0.4, "full")
    for i, t in enumerate(ev["podium"]):
        pp.place(fx, roll_of_jingles(0.5, 0.15), t)
        pp.place(fx, celesta([86, 90, 93][i], 0.1), t)
    for t in ev["hits"]:
        pp.place(fx, thud(0.18, 300, 160, 20), t - 0.05)
        pp.place(fx, celesta(93, 0.07), t)

    # --- the close: quiet keys under the fire; the last chord on the end card
    groove(mus, ev["moves"][3]["t1"] - 0.3, ev["endCard"] - 0.1, "soft")
    final_chord(mus, ev["endCard"], 0.14)
    pp.place(fx, roll_of_jingles(1.8, 0.2), ev["endCard"])

    mus = mus[:n]
    duck = pp.duck_curve(voice, under=0.2, alone=0.95, attack=0.06, release=0.5)
    mus = pp.fade(mus * duck[:, None] * pp.MUSIC_LEVEL, fin=0.4, fout=2.2)
    fxm = pp.fade(fx[:n], fin=0.6, fout=1.6)
    mix = np.stack([voice, voice], axis=1) * 0.92 + mus + fxm

    tmp = os.path.join(out, "audio.mix.wav")
    sf.write(tmp, mix.astype(np.float32), SR, subtype="FLOAT")
    target = "I=-14:TP=-1.5:LRA=11"
    probe = subprocess.run(["ffmpeg", "-hide_banner", "-i", tmp, "-af", f"loudnorm={target}:print_format=json", "-f", "null", "-"],
                           capture_output=True, text=True).stderr
    j = json.loads(probe[probe.rindex("{"):probe.rindex("}") + 1])
    ln = (f"loudnorm={target}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:"
          f"measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", f"{ln},alimiter=limit=0.84:level=false,aresample=48000",
                    "-c:a", "pcm_s16le", os.path.join(out, "audio.wav")], check=True)
    os.remove(tmp)

    # how open his mouth is, per frame (the trailer's way)
    hop = SR // FPS
    frames = int(np.ceil(dur * FPS))
    pad_ = np.concatenate([np.abs(voice), np.zeros(max(0, frames * hop - n))])
    rms = np.sqrt((pad_[: frames * hop].reshape(frames, hop) ** 2).mean(axis=1))
    lvl = np.clip(rms / (np.percentile(rms[rms > 0.01], 90) if (rms > 0.01).any() else 1), 0, 1) ** 0.7
    mouth, y = [], 0.0
    for x in lvl:
        y = x if x > y else y * 0.55 + x * 0.45
        mouth.append(round(float(y), 3))

    for c in cues:
        del c["file"]
    json.dump({"fps": FPS, "dur": dur, "bpm": BPM, "secs": secs, "cues": cues, "marks": marks, "ev": ev, "mouth": mouth},
              open(os.path.join(out, "timeline.json"), "w"), indent=1)
    print(f"{dur:.1f} s ({int(dur // 60)}:{dur % 60:04.1f}); end card at {end_card:.2f} s; loudness in {j['input_i']} LUFS", file=sys.stderr)
    for s in secs:
        print(f"  {s['t0']:6.2f} - {s['t1']:6.2f}  {s['id']}", file=sys.stderr)


if __name__ == "__main__":
    main()
