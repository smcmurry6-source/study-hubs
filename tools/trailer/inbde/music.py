"""The INBDE Hub trailer's layout and score (tools/trailer/audio.py runs it).

lay_out() sets every cut on a beat of one grid (108 a minute), so the picture changes with the music. score() plays:
  asleep    a music box winds down through "Auld Lang Syne" (traditional) while he sleeps with a party horn in his mouth.
            His own horn wakes him. The tune starts when he says it is time to get back to it
  title     one hit, and the cue proper starts
  balance, topics, sources, writing    the same four chords, a layer more at each: pulse, arpeggio, drums, claps
  checks    the drums drop out, low and minor: three stamps, then it turns to major as the question passes
  answer    a clock's tick while you think, then the full groove through the hub
  harbor    the hook on a game console
  close     the last line of "Auld Lang Syne" in the trailer's own time, its last note on the end card
The hook is new; the instruments are the show's (tools/podcast/produce.py) and the few below. It also writes the moments the
picture needs (timeline.json's "at"), from the words they belong to.
"""
import numpy as np
import audio as au
import produce as pp

SR = pp.SR
BEAT = 60 / 108
LEAD = 2.75                      # asleep, before he mumbles
GAP = 0.26                       # between two captions of a shot
AFTER = 0.27                     # the least quiet between a shot's last word and the cut
HOLD = {"page": 1.0, "topics": 1.3, "cases": 0.55, "harbor": 1.5}               # longer, where there is something left to see
IN = {"title": 0.34, "page": 0.34, "answer": 0.5, "checks": 0.3, "close": 0.5}   # from a cut to its first word
WAIT = {("answer", 1): 1.5, ("checks", 2): 0.5, ("close", 1): 0.45, ("sources", 1): 0.34, ("cases", 1): 0.6, ("hub", 2): 0.75, ("hub", 3): 0.4}   # a longer gap before this line
WHOLE = {"title": 2, "hub": 2, "close": 2}                       # cuts that wait for an even beat
TONE = {("asleep", 0): {"gain": 0.8, "low": 1900}}               # mumbled around a party horn
END = 1.5                        # from his last word to the end card: the confetti cannon goes off in it
TAIL = 4.2


def beat_after(t, every=1):
    return float(np.ceil(t / (BEAT * every) - 1e-6) * BEAT * every)


def lay_out(cues):
    t, out, shots, line = LEAD, [], [], 0
    for i, c in enumerate(cues):
        if i == 0 or c["shot"] != cues[i - 1]["shot"]:
            line = 0
            cut = 0.0 if i == 0 else beat_after(t + HOLD.get(cues[i - 1]["shot"], AFTER), WHOLE.get(c["shot"], 1))
            shots.append({"id": c["shot"], "t0": round(cut, 3)})
            if i:
                t = cut + IN.get(c["shot"], 0.2)
        else:
            line += 1
            t += WAIT.get((c["shot"], line), GAP) + c["pause"]
        out.append({"shot": c["shot"], "shown": c["shown"], "file": c["file"], "t0": round(t, 3), "t1": round(t + c["dur"], 3)})
        if (c["shot"], line) in TONE:
            out[-1]["tone"] = TONE[c["shot"], line]
        t += c["dur"]
    end = beat_after(t + END)
    dur = round(end + TAIL, 3)
    for i, s in enumerate(shots):
        s["t1"] = shots[i + 1]["t0"] if i + 1 < len(shots) else dur
    return {"dur": dur, "bpm": 60 / BEAT, "endCard": round(end, 3), "cues": out, "shots": shots}


# ---------- a few more instruments ----------

def snap(vel=0.3):
    t = np.arange(int(0.16 * SR)) / SR
    return (pp.bp(pp.RNG.standard_normal(len(t)), 1700, 3600) * np.exp(-t * 60) + 0.5 * np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 90)) * np.minimum(t / 0.001, 1) * vel


def pluck(note, vel=0.2):
    """A short wooden mallet: the building's arpeggio."""
    f = pp.midi(note)
    t = np.arange(int(0.5 * SR)) / SR
    return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 3.98 * t) * np.exp(-t * 30)) * np.minimum(t / 0.002, 1) * np.exp(-t * 11) * vel


def stamp(vel=0.6):
    """A rubber stamp on a desk: a thud with a slap of paper."""
    t = np.arange(int(0.4 * SR)) / SR
    thud = np.sin(2 * np.pi * np.cumsum(62 + 90 * np.exp(-t * 45)) / SR) * np.exp(-t * 13)
    slap = pp.bp(pp.RNG.standard_normal(len(t)), 700, 5200) * np.exp(-t * 48) * 0.7
    return (thud + slap) * np.minimum(t / 0.001, 1) * vel


def key_tap(vel=0.05):
    t = np.arange(int(0.05 * SR)) / SR
    return pp.bp(pp.RNG.standard_normal(len(t)), 1800, 5200) * np.exp(-t * 130) * vel


def flick(vel=0.09):
    """A card dealt on a table."""
    t = np.arange(int(0.12 * SR)) / SR
    return pp.bp(pp.RNG.standard_normal(len(t)), 2400, 8000) * np.sin(np.pi * np.clip(t / 0.1, 0, 1)) ** 3 * vel


def chip(note, dur, vel=0.05, duty=0.25):
    """A game console's square wave."""
    f = pp.midi(note)
    t = np.arange(int(dur * SR)) / SR
    k = np.arange(1, 14)
    sig = sum(np.sin(np.pi * n * duty) / n * np.cos(2 * np.pi * f * n * t) for n in k if f * n < 12000)
    return sig * np.minimum(t / 0.002, 1) * np.clip((dur - t) / 0.02, 0, 1) * np.exp(-t * 2.2) * vel


def pad(notes, dur, vel=0.03):
    """A soft held chord with a slow rise, under the quiet parts."""
    t = np.arange(int((dur + 0.5) * SR)) / SR
    env = np.clip(t / (dur * 0.35), 0, 1) ** 1.4 * np.clip((dur + 0.5 - t) / 0.5, 0, 1)
    return pp.lp(sum(np.sin(2 * np.pi * pp.midi(n) * (1 + d) * t) + 0.4 * np.sin(2 * np.pi * pp.midi(n) * 2 * (1 - d) * t) for n in notes for d in (0.0017, -0.0017)), 1800) * env * vel


def music_box(note, vel=0.1, flat=0.0):
    """A comb's tooth plucked by a pin: a clear note, two bright partials that die at once, the pin's tick. flat: semitones under pitch."""
    f = pp.midi(note - flat)
    t = np.arange(int(1.8 * SR)) / SR
    tone = np.sin(2 * np.pi * f * t) * np.exp(-t * 2.6) + 0.3 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 6) + 0.22 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 22)
    return (tone + pp.bp(pp.RNG.standard_normal(len(t)), 3000, 8000) * np.exp(-t * 260) * 0.25) * np.minimum(t / 0.001, 1) * vel


def horn(dur, vel=0.1, lo=310, hi=392):
    """A party horn: a paper reed that buzzes, slides up as the paper unrolls and droops as it comes back."""
    t = np.arange(int(dur * SR)) / SR
    k = t / dur
    f = lo + (hi - lo) * np.minimum(k / 0.25, 1) ** 0.6 - (hi - lo) * 0.55 * np.clip((k - 0.72) / 0.28, 0, 1)
    f = f * (1 + 0.012 * np.sin(2 * np.pi * 27 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    reed = np.tanh(2.6 * np.sin(ph) + 1.1 * np.sin(2 * ph + 0.6)) + 0.35 * np.sin(5 * ph)
    air = pp.bp(pp.RNG.standard_normal(len(t)), 900, 4200) * 0.5
    env = np.minimum(t / 0.03, 1) * np.clip((dur - t) / 0.08, 0, 1) * (0.82 + 0.18 * np.sin(2 * np.pi * 27 * t))
    return pp.bp(reed + air, 260, 3600) * env * vel


def snore(dur=0.9, vel=0.06):
    """A breath in through a stuffed-up nose."""
    t = np.arange(int(dur * SR)) / SR
    rattle = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * np.cumsum(24 + 9 * t / dur) / SR))
    return pp.bp(pp.RNG.standard_normal(len(t)), 160, 1100) * (0.25 + 0.75 * pp.lp(rattle, 120)) * np.sin(np.pi * t / dur) ** 1.3 * vel


def cannon(vel=0.5):
    """A confetti cannon: a pop, its thump, and the paper coming down."""
    t = np.arange(int(2.2 * SR)) / SR
    pop = pp.bp(pp.RNG.standard_normal(len(t)), 500, 6500) * np.exp(-t * 34) * 1.1 + np.sin(2 * np.pi * np.cumsum(70 + 190 * np.exp(-t * 40)) / SR) * np.exp(-t * 12)
    paper = np.zeros(len(t))
    for i in range(90):
        a = int((0.08 + 1.7 * pp.RNG.random() ** 1.4) * SR)
        m = int(0.018 * SR)
        paper[a:a + m] += pp.RNG.standard_normal(len(paper[a:a + m])) * np.exp(-np.arange(len(paper[a:a + m])) / SR * 220) * (1 - a / len(t))
    return (pop + pp.bp(paper, 2600, 9000) * 0.22) * np.minimum(t / 0.001, 1) * vel


# ---------- the notes ----------

# the cue: I - V - vi - IV in D. (bass, chord)
CHORDS = [(38, [57, 62, 66, 69]), (45, [57, 61, 64, 69]), (35, [62, 66, 69, 73]), (43, [59, 62, 66, 69])]
CLIMB = [(43, [59, 62, 66, 69]), (45, [57, 61, 64, 69])]                                           # into the title
DARK = [(35, [59, 62, 66]), (34, [58, 62, 65]), (35, [59, 62, 66]), (42, [58, 61, 66])]           # the checks
LAST = (38, [57, 61, 64, 66, 69, 76])
# "Auld Lang Syne" in D, traditional. (beat, note): its first line, for the music box, and its last, for the goodbye
AULD = [(0, 69), (1, 74), (2.5, 74), (3, 74), (4, 78), (5, 76), (6.5, 74), (7, 76), (8, 78), (9, 74), (10.5, 74), (11, 78), (12, 81)]
SYNE = [(0, 81), (1.5, 78), (2, 78), (3, 74), (4, 76), (5.5, 74), (6, 76), (7, 78), (8, 74), (9.5, 71), (10, 71), (11, 69), (12, 74)]
SYNE_CHORDS = [(38, [57, 62, 66]), (45, [57, 61, 64]), (43, [59, 62, 66]), (45, [57, 61, 64])]      # a bar each; the last two beats turn to V
# the hook: (beat of eight, note, beats)
HOOK = [(0, 78, .5), (.5, 81, .5), (1.5, 83, 1), (3, 81, .5), (3.5, 78, .5), (4, 76, 1), (5.5, 78, .5), (6, 74, 1.5)]
HOOK2 = [(0, 78, .5), (.5, 81, .5), (1.5, 83, 1), (3, 85, .5), (3.5, 86, .5), (4, 88, 1.5), (6, 85, .5), (6.5, 81, 1)]


def goodbye(buf, t0, end):
    """The last line of "Auld Lang Syne", its last note on the end card: twelve beats, walked in from the cut."""
    first = end - 12 * BEAT
    t = first
    while t > t0 + 0.05:
        t -= 4 * BEAT
    while t < end - 0.05:
        bar = int(round((t - first) / BEAT)) // 4
        root, chord = SYNE_CHORDS[bar % 4 if bar >= 0 else 3]
        for b in range(4):
            x = t + b * BEAT
            if x < t0 - 0.02 or x > end - 0.05:
                continue
            r, c = (root, chord) if bar != 2 or b < 2 else SYNE_CHORDS[3]
            pp.place(buf, pp.bass(r if b % 2 == 0 else r + 7, BEAT * 0.8, 0.6), x, gain=0.6)
            pp.place(buf, pp.hat(0.06), x, pan=-0.3)
            pp.place(buf, pp.hat(0.045), x + BEAT * 0.66, pan=-0.3)
            if b % 2:
                pp.place(buf, snap(0.28), x, pan=0.22)
                for i, n in enumerate(c):
                    pp.place(buf, pp.epiano(n, BEAT * 0.6, 0.095), x + i * 0.008, pan=-0.35 + 0.3 * i)
        t += 4 * BEAT
    for b, n in SYNE[:-1]:
        if first + b * BEAT > t0 - 0.02:
            pp.place(buf, music_box(n + 12, 0.085), first + b * BEAT, pan=0.12)
            pp.place(buf, pp.epiano(n, BEAT * 0.9, 0.12), first + b * BEAT, pan=-0.12)


def cue(buf, t0, t1, layer, chords=CHORDS, hook=None):
    """The cue from t0 to t1, its bars counted from t0; layer(t) -> the set of parts playing at t."""
    k, t = 0, t0
    while t < t1 - 0.05:
        on, root, chord, b = layer(t), chords[(k // 4) % 4][0], chords[(k // 4) % 4][1], k % 4
        left = (t1 - t) / BEAT
        if "pad" in on and b == 0:
            pp.place(buf, pad(chord, min(4, left) * BEAT, 0.03), t)
        if "keys" in on and b == 0:
            for at, length, v in ((0, .9, .12), (1.5, .4, .085), (2.5, .5, .1)):
                if at < left:
                    for i, n in enumerate(chord):
                        pp.place(buf, pp.epiano(n, length * BEAT, v), t + at * BEAT + i * 0.006, pan=-0.4 + 0.27 * i)
        if "pulse" in on:
            for e in (0, .5):
                pp.place(buf, pp.bass(root + (12 if (b, e) in ((1, .5), (3, 0)) else 0), BEAT * 0.4, 0.5 if e == 0 else 0.38), t + e * BEAT, gain=0.5)
        if "drone" in on and b == 0:
            pp.place(buf, pp.bass(root, min(4, left) * BEAT * 0.95, 0.6), t, gain=0.5)
        if "arp" in on:
            up = [chord[0], chord[1], chord[2], chord[3 % len(chord)], chord[2], chord[1]]
            for e in range(4):
                n = up[(b * 4 + e) % 6] + 12
                pp.place(buf, pluck(n, 0.075 if e else 0.11), t + e * BEAT / 4, pan=0.45 * np.sin((b * 4 + e) * 0.9))
        if "hat" in on:
            for e in range(4 if "busy" in on else 2):
                pp.place(buf, pp.hat(0.1 if e == 0 else 0.07), t + e * BEAT / (4 if "busy" in on else 2), pan=0.3)
        if "kick" in on and ("four" in on or b in (0, 2)):
            pp.place(buf, pp.kick(0.75), t, gain=0.5)
            if b == 2 and "four" not in on:
                pp.place(buf, pp.kick(0.5), t + BEAT / 2, gain=0.45)
        if "clap" in on and b in (1, 3):
            pp.place(buf, au.clap(0.24), t, pan=0.06)
            pp.place(buf, pp.brush(0.16), t, pan=-0.1)
        if "tick" in on:
            pp.place(buf, snap(0.11 if b % 2 == 0 else 0.07), t, pan=-0.15 if b % 2 else 0.15)
        if "hook" in on:
            for at, n, length in (HOOK2 if (k // 8) % 2 else HOOK):
                if k % 8 <= at < k % 8 + 1:
                    pp.place(buf, pp.bell(n, 0.052), t + (at - k % 8) * BEAT, pan=-0.2)
        k += 1
        t = t0 + k * BEAT


def console(buf, t0, t1):
    """Crown Harbor's beat: the hook, its bass and its drums on a game console."""
    k, t = 0, t0
    while t < t1 - 0.05:
        root, chord = CHORDS[(k // 4) % 4]
        for e in range(4):
            pp.place(buf, chip(chord[e % len(chord)] + 12, BEAT / 4 * 0.9, 0.028, 0.5), t + e * BEAT / 4, pan=0.4 if e % 2 else -0.4)
        for e in (0, .5):
            pp.place(buf, chip(root + 12, BEAT * 0.42, 0.11, 0.5), t + e * BEAT)
        for at, n, length in HOOK:
            if k % 8 <= at < k % 8 + 1:
                pp.place(buf, chip(n, length * BEAT * 0.95, 0.085, 0.25), t + (at - k % 8) * BEAT, pan=-0.1)
        pp.place(buf, pp.kick(0.6), t, gain=0.45)
        if k % 2:
            pp.place(buf, pp.bp(pp.RNG.standard_normal(int(0.09 * SR)), 2500, 9000) * np.exp(-np.arange(int(0.09 * SR)) / SR * 45) * 0.13, t)
        k += 1
        t = t0 + k * BEAT


def score(tl, n):
    at = {s["id"]: s["t0"] for s in tl["shots"]}
    said = lambda shot, line, word, nth=0: au.said(tl, shot, line, word, nth)
    end = tl["endCard"]
    buf, fx = np.zeros((int((tl["dur"] + 4) * SR), 2)), np.zeros((n, 2))

    # ---- the moments the picture is drawn to ----
    sleep = [c for c in tl["cues"] if c["shot"] == "asleep"]
    lamp = sleep[0]["t1"] + 0.3
    bye = [c for c in tl["cues"] if c["shot"] == "close"]
    M = {
        # when he breathes in, and when he breathes out and the horn unrolls: [start, seconds, how far]
        "in": [[0.0, 0.58], [1.2, 0.62]], "out": [[0.6, 0.58, 0.8], [1.86, 0.64, 1]] + [[said("asleep", 0, w) + 0.02, 0.4, 0.45] for w in ("Four...", "three...", "two...")],
        "lamp": lamp, "wake": lamp + 0.42, "hat": lamp + 1.6, "look": said("asleep", 2, "We"), "fix": said("asleep", 3, "New"),
        "up": beat_after(said("asleep", 3, "back") - 0.1),
        "hub": said("title", 0, "INBDE"), "work": said("title", 0, "every"),
        "flip": [c for c in tl["cues"] if c["shot"] == "page"][0]["t1"] + 0.12,
        "cannon": bye[1]["t1"] + 0.42,
        "bars": [said("balance", 0, "official"), said("balance", 0, "steer"), said("balance", 1, "practice"), said("balance", 1, "same")],
        "map": said("topics", 0, "map:"), "docs": [said("topics", 1, "exam's"), said("topics", 1, "outlines"), said("topics", 1, "ADA's")],
        "dive": said("topics", 2, "Each"), "one": said("topics", 2, "one."),
        "facts": [said("sources", 0, "cites"), said("sources", 0, "facts,")], "names": [said("sources", 0, "names"), said("sources", 0, "source.")],
        "wall": said("sources", 1, "About"),
        "written": at["writing"] + 0.15, "forms": said("writing", 0, "own"), "no": [said("writing", 1, "exam"), said("writing", 1, "company's")],
        "lenses": [said("checks", 0, "Separate"), said("checks", 0, "reviewers"), said("checks", 0, "try"), said("checks", 0, "break")],
        "back": [said("checks", 1, "sent"), said("checks", 1, "back"), said("checks", 1, "times:")], "guess": said("checks", 1, "too"),
        "again": said("checks", 2, "rewritten"), "passed": said("checks", 2, "passed."),
        "tap": said("answer", 1, "Every") - 0.12, "source": said("answer", 2, "Tap") + 0.1,
        "xray": said("cases", 1, "Some"), "harbor": at["harbor"]
    }
    tl["at"] = {k: np.round(v, 3).tolist() if not (isinstance(v, list) and isinstance(v[0], list)) else [np.round(x, 3).tolist() for x in v] for k, v in M.items()}
    # the shots cut from several pages, each clip recorded by itself (record.mjs, shots.mjs)
    span = {s["id"]: (s["t0"], s["t1"]) for s in tl["shots"]}
    cuts = {"cases": [("box", 0), ("xray", M["xray"] - 0.14)],
            "hub": [("home", 0), ("notes", said("hub", 1, "Notes") - 0.16), ("twelve", said("hub", 2, "Twelve") - 0.16), ("full", said("hub", 3, "A") - 0.16)],
            "harbor": [("title", 0), ("fight", said("harbor", 0, "a") - 0.1)]}
    tl["clips"] = {}
    for shot, parts in cuts.items():
        t = [max(span[shot][0], x[1]) for x in parts] + [span[shot][1]]
        for (name, _), a, b in zip(parts, t, t[1:]):
            tl["clips"][f"{shot}-{name}"] = {"of": shot, "t0": round(a, 3), "t1": round(b, 3)}

    # ---- the music ----
    # the music box: one line of the song, each beat longer than the last, a little flatter, and it stops a note short
    box, beat = 0.15, 0.3
    for i, (b, note) in enumerate(AULD[:-1]):
        for tooth, v in [(note + 12, 0.15)] + ([(note - 5 if b != 5 else note - 7, 0.06)] if b in (1, 5, 9) else []):
            pp.place(buf, music_box(tooth, v, flat=0.5 * (i / 11) ** 3), box, pan=-0.25)
        box += (AULD[i + 1][0] - b) * beat * (1 + 0.95 * (b / 12) ** 2)
    up, lift = M["up"], {"pulse", "hat"}
    cue(buf, up, at["title"] - 0.02, lambda t: lift | ({"keys", "kick"} if t > up + 2 * BEAT - 0.01 else set()), chords=CLIMB)
    pp.place(buf, pp.swell(BEAT * 2, 0.17), at["title"] - BEAT * 2)

    def building(t):
        on = {"pad"}
        if t < at["page"] - 0.01: return on | {"keys", "drone", "hook", "kick", "hat"}
        if t < at["balance"] - 0.01: return on | {"drone", "tick"}
        on |= {"pulse", "hat"}
        if t >= at["topics"] - 0.01: on |= {"arp"}
        if t >= at["sources"] - 0.01: on |= {"kick", "keys"}
        if t >= at["writing"] - 0.01: on |= {"clap", "busy"}
        return on
    cue(buf, at["title"], at["checks"], building)
    turn = M["passed"]
    cue(buf, at["checks"], turn - 0.1, lambda t: {"drone", "pad", "tick"}, chords=DARK)
    for i, note in enumerate((62, 66, 69, 74, 78)):                                       # it passes: D major
        pp.place(buf, pp.epiano(note, 1.3, 0.13), turn + 0.03 + i * 0.035, pan=-0.4 + 0.2 * i)
    pp.place(buf, pp.bass(38, BEAT * 2), turn + 0.03, gain=0.5)
    pp.place(buf, pp.swell(at["answer"] - turn, 0.1), turn)
    tap = beat_after(M["tap"] + 0.1)
    cue(buf, at["answer"], tap, lambda t: {"drone", "tick", "pad"})
    cue(buf, tap, at["harbor"], lambda t: {"keys", "pulse", "hat", "kick", "clap"} | ({"hook", "busy", "arp"} if t >= at["cases"] - 0.01 else set()) | ({"four"} if t >= at["hub"] - 0.01 else set()))
    console(buf, at["harbor"], at["close"])
    goodbye(buf, at["close"], end)
    root, chord = LAST
    for i, note in enumerate(chord):
        pp.place(buf, pp.epiano(note, 3.2, 0.15), end + i * 0.05, pan=-0.45 + 0.18 * i)
    pp.place(buf, pp.bass(root, 2.8), end, gain=0.6)
    pp.place(buf, pp.kick(0.7), end, gain=0.45)
    for i, note in enumerate((81, 86, 90)):
        pp.place(buf, pp.bell(note, 0.055), end + 0.3 + i * BEAT / 2, pan=0.3 - 0.3 * i)
    for i in (1, 2):
        pp.place(buf, snap(0.26), end + BEAT * (1.5 + i), pan=0.2)

    # ---- the sound effects ----
    for t, d in M["in"]:
        pp.place(fx, snore(d, 0.11), t, pan=0.05)
    for t, d, far in M["out"]:
        pp.place(fx, horn(d, 0.03 + 0.05 * far, 262, 262 + 60 * far), t, pan=0.1)
    pp.place(fx, au.switch(0.24), lamp); pp.place(fx, au.buzz(1.0, 0.02), lamp)                 # on air
    pp.place(fx, horn(0.62, 0.3), M["wake"], pan=0.1)
    pp.place(fx, flick(0.14), M["hat"], pan=0.25); pp.place(fx, key_tap(0.2), M["hat"] + 0.05, pan=0.25)
    pp.place(fx, au.switch(0.1), M["fix"] + 0.1, pan=-0.1)                                      # his headphones, straight again
    pp.place(fx, au.impact(0.46), at["title"])
    pp.place(fx, au.whoosh(0.5, 0.13), at["page"] - 0.2); pp.place(fx, flick(0.2), M["flip"]); pp.place(fx, au.whoosh(0.9, 0.17), M["flip"] + 0.1)
    for i, s in enumerate(("balance", "topics", "sources", "writing", "checks", "cases", "hub", "close")):
        pp.place(fx, au.whoosh(0.5, 0.15), at[s] - 0.28, pan=-0.3 if i % 2 else 0.3)
    for i, t in enumerate(M["bars"][:3]):
        pp.place(fx, flick(), t, pan=-0.2 + 0.2 * i)
    pp.place(fx, pluck(86, 0.12), M["bars"][3]); pp.place(fx, pluck(93, 0.1), M["bars"][3] + 0.09)
    for i in range(26):                                                                     # the decisions land
        pp.place(fx, pluck(74 + [0, 2, 4, 7, 9, 12][(i * 5) % 6] + 12 * (i % 2), 0.02), M["map"] + 0.1 + i * 0.05, pan=0.8 * np.sin(i * 1.7))
    for i, t in enumerate(M["docs"]):
        pp.place(fx, flick(0.11), t - 0.05, pan=-0.5)
    pp.place(fx, au.whoosh(0.9, 0.16), M["dive"] - 0.25)
    pp.place(fx, pp.bell(86, 0.07), M["one"])
    for i, t in enumerate(M["facts"] + M["names"]):
        pp.place(fx, flick(0.11), t, pan=-0.3 + 0.2 * i)
    pp.place(fx, au.whoosh(1.2, 0.17), M["wall"] - 0.1)
    for i in range(30):
        pp.place(fx, key_tap(0.05 + 0.02 * (i % 3)), M["written"] + i * 0.062 + 0.012 * np.sin(i * 2.3), pan=0.2 * np.sin(i))
    for t in M["no"]:
        pp.place(fx, stamp(0.42), t)
    for i, t in enumerate(M["lenses"]):
        pp.place(fx, flick(0.08), t, pan=-0.4 + 0.27 * i)
    for i, t in enumerate(M["back"]):
        pp.place(fx, stamp(0.42 + 0.06 * i), t, pan=-0.35 + 0.35 * i)
    pp.place(fx, flick(0.12), M["again"])
    pp.place(fx, stamp(0.5), turn)
    pp.place(fx, pp.bell(86, 0.09), turn + 0.05); pp.place(fx, pp.bell(93, 0.07), turn + 0.16)
    pp.place(fx, au.switch(0.14), M["tap"]); pp.place(fx, pp.bell(86, 0.08), M["tap"] + 0.07); pp.place(fx, pp.bell(90, 0.07), M["tap"] + 0.17)
    pp.place(fx, au.switch(0.14), M["source"])
    for i, note in enumerate((83, 88)):                                                     # a coin, for the game
        pp.place(fx, chip(note, 0.08 if i == 0 else 0.4, 0.12), at["harbor"] + i * 0.08)
    pp.place(fx, cannon(0.5), M["cannon"])
    pp.place(fx, au.impact(0.3), end)
    return pp.lp(buf, 10000)[:n], fx
