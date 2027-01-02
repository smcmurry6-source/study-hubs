"""The redesign trailer's layout and score (tools/trailer/audio.py runs it: lay_out() says when everything is, score() what it
sounds like).

The music is new (Sam, 2026-11-14: "New music"): the show's instruments (FM electric piano, sine bass, kick, brush, hats,
bell) in the show's key, D, but faster and straight instead of the theme's lazy swing: keys alone in the studio, a riser
into the first feature shot where the drums come in, a break for the sign-off, and a last D chord that rings out. The
tempo is set so the drums land on the cut to the dashboard.
"""
import numpy as np
import audio as au
import produce as pp

SR = pp.SR
clap, whoosh, impact, switch, buzz = au.clap, au.whoosh, au.impact, au.switch, au.buzz

LEAD = 2.4          # the cold open: black, the on-air lamp buzzes on, the lights come up, then he speaks
GAP = 0.3           # between two captions of a shot
SHOT_GAP = 1.0      # between shots: a chapter card wipes across in this gap
TITLE = (0.3, 1.45, 0.5)   # after the studio: a breath, the "Rebuilt." title card, then the first chapter's lead-in
LAMP_OFF = 0.45     # after his last word the lamp goes off...
END_CARD = 1.15     # ...and the end card cuts in on the last chord
TAIL = END_CARD + 3.4


def lay_out(cues):
    """-> the timeline: cue times, shot windows, the title card's window, the length."""
    t, out, shots, title = LEAD, [], [], None
    for i, c in enumerate(cues):
        new = i == 0 or c["shot"] != cues[i - 1]["shot"]
        cut = None
        if i and new and len(shots) == 1:                 # studio -> the title card -> the first feature shot
            title = {"t0": round(t + TITLE[0], 3), "t1": round(t + TITLE[0] + TITLE[1], 3)}
            cut = title["t1"]
            t = cut + TITLE[2]
        elif i:
            if new:
                cut = t + SHOT_GAP / 2
            t += SHOT_GAP if new else GAP
        t += c["pause"]
        if new:
            shots.append({"id": c["shot"], "t0": 0.0 if i == 0 else round(cut, 3)})
        out.append({"shot": c["shot"], "shown": c["shown"], "file": c["file"], "t0": round(t, 3), "t1": round(t + c["dur"], 3)})
        t += c["dur"]
    dur = round(t + TAIL, 3)
    for i, s in enumerate(shots):
        s["t1"] = shots[i + 1]["t0"] if i + 1 < len(shots) else dur
    # the music starts as the lamp comes on, and the drums come in on the title card: pick the tempo (near 106)
    # that puts a bar line there
    lamp_on, drop, last = 0.5, title["t0"], out[-1]["t1"]
    bars = max(1, round((drop - lamp_on) / (240 / 106)))
    return {"dur": dur, "bpm": 240 * bars / (drop - lamp_on), "drop": drop, "lampOn": lamp_on, "title": title,
            "lampOff": round(last + LAMP_OFF, 3), "endCard": round(last + END_CARD, 3), "cues": out, "shots": shots}


# ---------- the cue ----------

# I - vi - IV - V in D, voiced above the bass: (bass note, chord notes)
CHORDS = [(38, [57, 62, 66, 69]), (35, [57, 59, 62, 66]), (43, [59, 62, 66, 71]), (45, [57, 61, 64, 69])]
LAST = (38, [57, 62, 66, 69, 73, 78])
# the hook, on bells: (bar of four, beat, note, beats). It answers itself every four bars.
HOOK = [(0, 0, 81, 1), (0, 1, 78, .5), (0, 1.5, 81, .5), (0, 2.5, 83, 1.5),
        (1, 0, 78, 1), (1, 1.5, 74, .5), (1, 2, 78, 2),
        (2, 0, 83, 1), (2, 1, 81, .5), (2, 1.5, 78, .5), (2, 2.5, 74, 1.5),
        (3, 0, 76, 1.5), (3, 1.5, 78, .5), (3, 2, 81, 1), (3, 3, 85, 1)]


def music(dur, start, drop, close, end, bpm):
    """start: the first bar (the lamp comes on); drop: the drums come in; close: they stop; end: the last chord."""
    beat = 60 / bpm
    bar = 4 * beat
    buf = np.zeros((int((dur + 4) * SR), 2))
    nbars = int((end - start) / bar) + 1
    for b in range(nbars):
        t0 = start + b * bar
        if t0 >= end - bar * 0.45:                       # a rest before the last chord
            break
        root, voicing = CHORDS[b % 4]
        full = drop - 0.01 <= t0 < close - 0.01
        soft = 0.75 if not full else 1.0
        # keys: held chord on one in the studio and the sign-off, pushed off-beat stabs once the drums are in
        if full:
            for at, length, vel in ((0, .9, .15), (1.5, .4, .1), (2.5, .4, .12), (3.5, .3, .08)):
                for k, note in enumerate(voicing):
                    pp.place(buf, pp.epiano(note, length * beat, vel), t0 + at * beat + k * 0.006, pan=-0.4 + 0.27 * k)
        else:
            for k, note in enumerate(voicing):
                pp.place(buf, pp.epiano(note, bar * 0.8, 0.15 * soft), t0 + k * 0.03, pan=-0.4 + 0.27 * k)
            for k, note in enumerate(voicing):   # a rising arpeggio through the second half of the bar
                pp.place(buf, pp.bell(note + 12, 0.045), t0 + (2 + k * .5) * beat, pan=0.5 - 0.3 * k)
        # bass: whole notes before the drums, eighths after
        if full:
            for e in range(8):
                n = root + (12 if e in (3, 6) else 7 if e == 7 else 0)
                pp.place(buf, pp.bass(n, beat * 0.42, 0.55 if e % 2 == 0 else 0.42), t0 + e * beat / 2, gain=0.5)
        else:
            pp.place(buf, pp.bass(root, beat * 3.2), t0, gain=0.42)
        if full:
            for at in (0, 2, 2.5):
                pp.place(buf, pp.kick(0.8 if at != 2.5 else 0.55), t0 + at * beat, gain=0.5)
            for at in (1, 3):
                pp.place(buf, clap(), t0 + at * beat, pan=0.08)
                pp.place(buf, pp.brush(0.2), t0 + at * beat, pan=-0.1)
            for e in range(8):
                pp.place(buf, pp.hat(0.13 if e % 2 == 0 else 0.09), t0 + e * beat / 2, pan=0.35)
            for hb, at, note, length in HOOK:
                if hb == b % 4:
                    pp.place(buf, pp.bell(note, 0.05), t0 + at * beat, pan=-0.2)
    # the riser into the drums, and a fill of claps on the last beat before them
    pp.place(buf, pp.swell(bar * 0.9, 0.2), drop - bar * 0.9)
    for k in range(4):
        pp.place(buf, clap(0.12 + 0.05 * k), drop - beat + k * beat / 4, pan=-0.3 + 0.2 * k)
    # into the sign-off: one more swell, then the last chord rings
    pp.place(buf, pp.swell(beat * 2, 0.12), end - beat * 2)
    root, voicing = LAST
    for k, note in enumerate(voicing):
        pp.place(buf, pp.epiano(note, 3.0, 0.17), end + k * 0.05, pan=-0.45 + 0.18 * k)
    pp.place(buf, pp.bass(root, 2.6), end, gain=0.55)
    pp.place(buf, pp.kick(0.7), end, gain=0.45)
    pp.place(buf, pp.bell(86, 0.07), end + 0.3, pan=0.3)
    pp.place(buf, pp.bell(93, 0.05), end + 0.45, pan=-0.3)
    buf = pp.lp(buf, 9000)
    return buf[: int(dur * SR)]


def score(tl, n):
    """-> the music and the sound effects, stereo, n samples."""
    lamp_on, drop, bpm, end = tl["lampOn"], tl["drop"], tl["bpm"], tl["endCard"]
    bar = 240 / bpm
    close = next(s["t0"] for s in tl["shots"] if s["id"] == "close")
    close = lamp_on + round((close - lamp_on) / bar) * bar   # the break starts on a bar line
    m = music(tl["dur"], lamp_on, drop, close, end, bpm)     # the last chord, on the cut to the end card

    # sound effects, in the gaps between his lines: the lamp, the title's hit, a pass of air under each chapter card
    fx = np.zeros((n, 2))
    pp.place(fx, switch(), lamp_on - 0.02)
    pp.place(fx, buzz(), lamp_on)
    pp.place(fx, impact(0.42), drop)
    for i, s in enumerate(tl["shots"][1:]):
        pp.place(fx, whoosh(), s["t0"] - 0.3, pan=-0.25 if i % 2 else 0.25)
    pp.place(fx, switch(0.18), tl["lampOff"])
    pp.place(fx, impact(0.36), end)
    return m, fx
