"""The edit, and nothing but: what's on screen from when to when, what's written over it, when each line is spoken, and which of the game's
music is playing. words.js draws the writing, compose.py puts the picture together, mix.py the sound. Times are in seconds, and every cut
is on a beat of the song that's playing: change one number and everything after it moves along.

    python3 tools/pocket/trailer/edit.py     prints the timeline and writes out/edit.json
"""
import json, os, pathlib

HERE = pathlib.Path(os.path.dirname(os.path.abspath(__file__))); OUT = HERE / "out"; FPS = 30
# seconds to a beat of each song
DESK, THEME, GUM, BOSS, MORN, EVE, ODD = .75, .75, .625, 2.142857 / 4, 18.46154 / 32, 25.26316 / 32, 24.61538 / 32

CUTS, CAPS, SAYS, VOICE, SCORE, CUES, MARKS = [], [], [], [], [], [], {}
now = 0.0
VOICES = {c["file"][:-4]: c for c in json.load(open(OUT / "voice/cues.json"))} if (OUT / "voice/cues.json").exists() else {}


def cut(secs, take, start, **o):
    """secs of a take, from this frame of it. o: right (another take and frame, for the right half), step (frames of it to one of ours),
    white (seconds of going white at the end), black (going black), up (coming out of black), quiet (none of its own sounds)"""
    global now
    CUTS.append(dict(at=now, secs=secs, take=take, start=start, **o)); now += secs


def say(line, at, *parts, where="low"):
    """a line of script.md, spoken at this moment (from the last mark), and its captions: each with when in the line it starts"""
    t = mark + at; VOICE.append((line, t)); d = VOICES[line]["dur"]; parts = parts or ((VOICES[line]["shown"], 0),)
    for i, (text, s) in enumerate(parts):
        end = parts[i + 1][1] if i + 1 < len(parts) else d + .3
        CAPS.append(dict(text=text.replace("'", "’"), at=t + s, end=t + end, said=t + end - (.3 if i + 1 == len(parts) else 0), where=where))


def text(at, secs, words, who=None, kind="say", sound=None, **o):
    SAYS.append(dict(text=words, who=who, kind=kind, at=mark + at, end=mark + at + secs, sound=sound, **o))


def shot(name):
    global mark
    mark = now; MARKS[name] = now


def song(name, part, at, secs, layers, gain=0.0, skip=0, fade=.09, tail=.35):
    """a section of a song: which layers, and how loud. skip: how many seconds into the section it's joined. fade and tail: in and out"""
    SCORE.append(dict(song=name, part=part, at=at, secs=secs, layers=layers, gain=gain, skip=skip, fade=fade, tail=tail))


# ---- 1. the headlamp
shot("lamp"); cut(5.6, "lamp", 0, up=.6, white=.22)
say("c01", .2); say("c02", 3.95)
song("opening_desk", "a", 0, 5.6, {"bed": 1}, -1, tail=.05)

# ---- 2. four blows, and the name
shot("title"); cut(GUM, "boss", 258); cut(GUM, "hit", 193); cut(GUM, "fight", 531); cut(GUM, "boss", 208)
song("gumwood", "b", mark, GUM * 4, {"bed2": 1, "tune": 1, "fight": 1, "spark": 1}, 2.5, tail=.06)
cut(THEME * 4, "splash", 4)
song("theme", "a", mark + GUM * 4, THEME * (4 + 20) + THEME * 3, {"bed": 1, "tune": 1}, 1, tail=.3)

# ---- 3. the letter, the ferry, the door and the wreck
shot("day"); cut(THEME * 6, "letter", 12)
text(.35, THEME * 6 - .75, "Dear Doctor. Our dentist locked his door one winter. We all have toothache now. Please come.")
cut(THEME * 5, "ferry", 84); say("c03", THEME * 6 - .3)
cut(THEME * 2, "door", 78); text(THEME * 11 + .1, THEME * 2 - .15, "It just needs a little love.")
cut(THEME * 2, "door", 168); text(THEME * 13 + .75, THEME * 2 - .8, "And a door handle.")
cut(THEME * 5, "fix", 56); say("c04", THEME * 15 + .08, ("I’m Timmy. I’m their dentist now.", 0), ("The building needs some work.", 2.2))

# ---- 4. down
shot("night"); cut(THEME * 3 + GUM * 8, "night", 110)
say("c05", .15, ("That’s the day job.", 0), ("At night, the headlamp shrinks me,", 1.45), ("and I go down into a patient’s mouth to settle the germs.", 3.5))
G = mark + THEME * 3; song("gumwood", "a", G, 20, {"bed2": 1, "tune": [(0, 1), (4.9, 1), (5.2, .25), (18.7, .25), (18.8, 1)], "fight": [(0, 0), (4.9, 0), (5.1, .35), (18.6, .4), (18.8, 1)], "spark": [(0, 0), (18.6, 0), (18.8, .8)]}, 0, tail=.6)

# ---- 5. one question, one turn
shot("question"); cut(GUM * 22, "fight", 0)
say("c06", .2, where="left"); say("c07", 3.45, ("Get it right, and you get energy.", 0), ("A miss still gets you a little.", 1.95), where="left")
say("c08", 7.3, ("Say you’re sure.", 0), ("If you’re right, your next instrument does double.", 1.1), ("If you’re wrong, the germ’s next hit does.", 3.88), where="left")

# ---- 6. what's in your hand
shot("hand"); cut(GUM * 11, "fight", 421)
say("c09", .15, where="top"); say("c10", 4.75, where="top")
song("gumwood", "b", G + 20, GUM * (51 - 32), {"bed2": 1, "tune": 1, "fight": 1, "spark": .8}, 0, tail=.1)

# ---- 7. won, one more for the bag, and on down
shot("win"); cut(GUM * 3, "fight", 870); cut(GUM * 3, "fight", 1077); cut(GUM * 4, "boss", 2)
say("c11", .1, where="left"); say("c12", 3.2, where="left")

# ---- 8. who's at the bottom
shot("boss"); cut(BOSS * 3, "boss", 236); cut(BOSS * 3, "hit", 42); cut(BOSS * 1, "hit", 108); cut(BOSS * 4, "hit", 193)
cut(BOSS * 2, "sink", 52); cut(BOSS * 1, "sink", 108); cut(BOSS * 3, "sink", 187); cut(BOSS * 3, "sink", 277)
song("boss", "b", mark, BOSS * 20, {"bed": 1, "tune": 1, "fight": 1, "spark": 1, "build": [(0, .6), (8, 1)]}, 4, tail=.12)

# ---- 9. what it's all for
shot("pay"); cut(MORN * 4, "sink", 434); cut(MORN * 2, "build", 72); cut(MORN * 2, "build", 149); cut(MORN * 8, "grow", 30)
say("c13", .15, where="left"); say("c14", 3.75)
song("morning", "a", mark, 32 * MORN, {"bed": 1, "tune": [(0, 1), (9.3, 1), (9.8, .55)], "summer": .8}, 0, tail=.2)
song("morning", "b", mark + 32 * MORN, 1 * MORN, {"bed": 1, "tune": .55, "summer": .8}, 0, tail=.3)

# ---- 10. where the questions come from
shot("bank"); cut(MORN * 6, "bank", 8); cut(MORN * 6, "card", 22, right=("fight", 229)); cut(MORN * 5, "count", 4)
say("c15", -.35); say("c16", 3.2); say("c17", 7.15)

# ---- 11. after the story
shot("stay"); cut(EVE, "enamel", 6); cut(EVE, "canals", 6); cut(EVE, "bridgeworks", 6); cut(EVE * 2, "depth", 12)
cut(EVE, "lantern", 10); cut(EVE, "windy", 10); cut(EVE, "cleaning", 10); cut(EVE * 3, "week", 30); cut(EVE, "snow", 10); cut(EVE * 2, "fall", 10)
say("c18", .02)
say("c19", 2.78, ("Go deeper, where it’s harder.", 0), ("Try a night with a twist.", 1.9), ("Take the weekly challenge.", 3.5)); say("c20", 8.6)
for i, name in enumerate(("Lantern festival", "Windy", "Spring cleaning")):
    text(EVE * (5 + i) + .03, EVE - .06, name, kind="mood")
song("evening", "a", mark, EVE * 14, {"bed": 1, "tune": .9}, 0, tail=.5)

# ---- 12. something's wrong
shot("odd"); cut(ODD * 3, "clock", 6); say("c21", .12)
CUES.append(("Marlo:Someone’s been leaving striped candy on our doorsteps at night.", now + .3)); cut(ODD * 3.5, "candy", 7)
say("c22", now - mark + .15); cut(ODD * 3.75, "raft", 30)
CUES.append(("Marlo:Running? From what?", now + .25)); cut(ODD * 2, "what", 8)
text(now - mark + .1, ODD * 2 - .15, "It smells of bread.", "Rosa", sound="Rosa"); cut(ODD * 2, "rosa", 30)
text(now - mark + .1, ODD * 2.25 - .15, "That one isn’t ours to open.", "Rosa", sound="Rosa"); cut(ODD * 2.25, "ours", 15)
say("c23", now - mark + .15, ("And there are initials in my headlamp.", 0), ("They’re not mine.", 2.15)); cut(ODD * 4.5, "flicker", 20, black=.45)
song("story_uneasy", "a", mark, ODD * 21, {"bed": 1}, -1.5, fade=.3, tail=.9)

# ---- 13. the cat
shot("cat"); cut(2.7, "cat", 4)
say("c24", .2); text(1.55, 1.1, "Mrow.", "A cat", sound="cat")

# ---- 14. where it is
shot("card"); cut(5.5, "splash", 30, up=.25, black=.7)
say("c25", .35, ("Crown Harbor.", 0), ("It’s in the INBDE Hub, on its own tab.", 1.1)); text(1.3, 4.1, "INBDE Hub, Crown Harbor tab", kind="tab")
song("theme", "b", mark, THEME * 6, {"bed": 1, "tune": 1}, 1, skip=24 - THEME * 6, fade=.05, tail=1.4)

LENGTH = now
# a caption stays a moment after its words, but not over the next shot: once they're said, it goes with the cut
for c in CAPS:
    for t in (x["at"] for x in CUTS):
        if c["said"] - .12 <= t < c["end"]:
            c["end"] = t; break
if __name__ == "__main__":
    OUT.mkdir(exist_ok=True); json.dump(dict(length=LENGTH, cuts=CUTS, caps=CAPS, says=SAYS), open(OUT / "edit.json", "w"), indent=1, ensure_ascii=False)
    for name, t in MARKS.items():
        print(f"{name:9s} {int(t // 60)}:{t % 60:05.2f}")
    print(f"{'end':9s} {int(LENGTH // 60)}:{LENGTH % 60:05.2f}   {len(CUTS)} cuts, {len(CAPS)} captions")
    V = sorted((t, t + VOICES[n]["dur"], n) for n, t in VOICE)
    for a, b in zip(V, V[1:]):
        if b[0] < a[1] + .08:
            print("  too close:", a[2], b[2], round(b[0] - a[1], 2))
    for c in CUTS:
        f = OUT / "takes" / c["take"] / "take.json"
        if f.exists() and c["start"] + c["secs"] * FPS * c.get("step", 1) > json.load(open(f))["frames"]:
            print("  runs out:", c["take"], c["start"], round(c["secs"] * FPS))
