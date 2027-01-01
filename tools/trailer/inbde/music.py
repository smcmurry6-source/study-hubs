"""The INBDE Hub trailer's layout and score (tools/trailer/audio.py runs it).

lay_out() sets every cut on a beat of one grid (108 a minute), so the picture changes with the music. score() plays:
  guest     a talk show: walking bass and finger snaps, swung. It stops dead while the guest doesn't answer.
  title     one hit, and the cue proper starts
  balance, topics, sources, writing    the same four chords, a layer more at each: pulse, arpeggio, drums, claps
  checks    the drums drop out, low and minor: three stamps, then it turns to major as the question passes
  answer    a clock's tick while you think, then the full groove through the hub
  harbor    the hook on a game console
  close     the talk show again, and the last chord under the end card
The hook is new; the instruments are the show's (tools/podcast/produce.py) and the few below. It also writes the moments the
picture needs (timeline.json's "at"), from the words they belong to.
"""
import numpy as np
import audio as au
import produce as pp

SR = pp.SR
BEAT = 60 / 108
LEAD = 1.25                      # the guest alone at the microphone, before he speaks
GAP = 0.26                       # between two captions of a shot
AFTER = 0.27                     # the least quiet between a shot's last word and the cut
IN = {"title": 0.62, "answer": 0.5, "checks": 0.3, "close": 0.5}   # from a cut to its first word
WAIT = {("answer", 1): 1.5, ("checks", 2): 0.5, ("close", 1): 0.45, ("sources", 1): 0.34, ("cases", 0): 0.0}   # a longer gap before this line
WHOLE = {"title": 2, "hub": 2, "close": 2}                       # cuts that wait for an even beat
END = 0.5                        # from his last word to the end card
TAIL = 3.8


def beat_after(t, every=1):
    return float(np.ceil(t / (BEAT * every) - 1e-6) * BEAT * every)


def lay_out(cues):
    t, out, shots, line = LEAD, [], [], 0
    for i, c in enumerate(cues):
        if i == 0 or c["shot"] != cues[i - 1]["shot"]:
            line = 0
            cut = 0.0 if i == 0 else beat_after(t + AFTER, WHOLE.get(c["shot"], 1))
            shots.append({"id": c["shot"], "t0": round(cut, 3)})
            if i:
                t = cut + IN.get(c["shot"], 0.2)
        else:
            line += 1
            t += WAIT.get((c["shot"], line), GAP) + c["pause"]
        out.append({"shot": c["shot"], "shown": c["shown"], "file": c["file"], "t0": round(t, 3), "t1": round(t + c["dur"], 3)})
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


# ---------- the notes ----------

# the cue: vi - IV - I - V in D. (bass, chord)
CHORDS = [(35, [62, 66, 69, 73]), (43, [59, 62, 66, 69]), (38, [57, 62, 66, 69]), (45, [57, 61, 64, 69])]
DARK = [(35, [59, 62, 66]), (34, [58, 62, 65]), (35, [59, 62, 66]), (42, [58, 61, 66])]           # the checks
# the talk show: Em9 - A13 - Dmaj9 - B7, two beats each, over a bass that walks
LOUNGE = [([55, 59, 62, 66], [40, 43]), ([55, 61, 66, 71], [45, 49]), ([54, 57, 61, 64], [50, 45]), ([51, 57, 59, 62], [47, 42])]
LAST = (38, [57, 61, 64, 66, 69, 76])
# the hook: (beat of eight, note, beats)
HOOK = [(0, 78, .5), (.5, 81, .5), (1.5, 83, 1), (3, 81, .5), (3.5, 78, .5), (4, 76, 1), (5.5, 78, .5), (6, 74, 1.5)]
HOOK2 = [(0, 78, .5), (.5, 81, .5), (1.5, 83, 1), (3, 85, .5), (3.5, 86, .5), (4, 88, 1.5), (6, 85, .5), (6.5, 81, 1)]


def lounge(buf, t0, t1, tacet=(0, 0), vel=1.0):
    k, t = 0, t0
    while t < t1 - 0.05:
        chord, walk = LOUNGE[(k // 2) % 4]
        if not (tacet[0] <= t < tacet[1]):
            pp.place(buf, pp.bass(walk[k % 2], BEAT * 0.8, 0.62 * vel), t, gain=0.62)
            if k % 4 == 3:
                pp.place(buf, pp.bass(walk[1] + 12, BEAT * 0.25, 0.4 * vel), t + BEAT * 0.66, gain=0.5)
            if k % 2:
                pp.place(buf, snap(0.3 * vel), t, pan=0.22)
            pp.place(buf, pp.hat(0.07 * vel), t, pan=-0.3)
            pp.place(buf, pp.hat(0.05 * vel), t + BEAT * 0.66, pan=-0.3)
            if k % 2 == 0:
                for i, n in enumerate(chord):
                    pp.place(buf, pp.epiano(n, BEAT * (0.5 if k % 4 else 1.3), 0.085 * vel), t + (BEAT * 0.66 if k % 4 else 0) + i * 0.008, pan=-0.35 + 0.23 * i)
        k += 1
        t = t0 + k * BEAT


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
    guest = [c for c in tl["cues"] if c["shot"] == "guest"]
    M = {
        "asked": guest[1]["t1"], "shy": guest[2]["t0"],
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
        "xray": said("cases", 0, "Some", 1), "harbor": at["harbor"]
    }
    tl["at"] = {k: [round(x, 3) for x in v] if isinstance(v, list) else round(v, 3) for k, v in M.items()}

    # ---- the music ----
    lounge(buf, BEAT * 0, at["title"] - BEAT * 0.9, tacet=(M["asked"] + 0.02, M["shy"] + 0.75))
    pp.place(buf, pp.bell(62, 0.06), M["asked"] + BEAT * 0.9, pan=0.5)                     # nobody answers
    pp.place(buf, pp.swell(BEAT * 1.6, 0.16), at["title"] - BEAT * 1.6)

    def building(t):
        on = {"pad"}
        if t < at["balance"] - 0.01: return on | {"keys", "drone", "hook"}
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
    lounge(buf, at["close"], end - BEAT * 1.5, vel=0.95)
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
    pp.place(fx, au.switch(0.2), 0.12)                                                      # the spotlight
    pp.place(fx, au.impact(0.46), at["title"])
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
        pp.place(fx, stamp(0.5 + 0.08 * i), t, pan=-0.35 + 0.35 * i)
    pp.place(fx, flick(0.12), M["again"])
    pp.place(fx, stamp(0.5), turn)
    pp.place(fx, pp.bell(86, 0.09), turn + 0.05); pp.place(fx, pp.bell(93, 0.07), turn + 0.16)
    pp.place(fx, au.switch(0.14), M["tap"]); pp.place(fx, pp.bell(86, 0.08), M["tap"] + 0.07); pp.place(fx, pp.bell(90, 0.07), M["tap"] + 0.17)
    pp.place(fx, au.switch(0.14), M["source"])
    for i, note in enumerate((83, 88)):                                                     # a coin, for the game
        pp.place(fx, chip(note, 0.08 if i == 0 else 0.4, 0.12), at["harbor"] + i * 0.08)
    pp.place(fx, au.impact(0.34), end)
    return pp.lp(buf, 10000)[:n], fx
