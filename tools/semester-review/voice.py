#!/usr/bin/env python3
"""The Semester in Review's narration: every caption of script.md spoken as its own file, in Timmy Time's voice.

    python3 tools/semester-review/voice.py          -> tools/semester-review/out/voice/cNN.wav and items.json

Same voice, speed and pronunciation lexicon as the launch trailer (tools/trailer/voice.py, which imports the show's
tools/podcast/render_podcast.py), so it sounds like the show. The script's "{key}"s are filled from names.local.json's
"say" (never committed), or names.example.json's made-up names without it.

items.json is the script in order: [{ sec, kind: "cue" | "pause" | "mark", ... }]; a cue has its text as spoken, as
shown (SHOWN below) and its length. audio.py lays them on the timeline.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "podcast"))
import numpy as np
import render_podcast as rp

VOICE, SPEED = "am_michael:0.6,am_onyx:0.4", 1.08     # the show's blend; brisker than an episode (0.95) or the trailer (0.98), to fit two minutes
# spoken -> shown (the caption shows figures where he says words)
SHOWN = [
    ("two hundred forty-six thousand, five hundred ninety-four", "246,594"),
    ("eighty-two percent", "82 percent"),
    ("Three thousand, eight hundred twenty-two", "3,822"),
    ("a hundred fifty-nine", "159"),
    ("a hundred fifty-seven", "157"),
    ("G-I Exam Two", "GI Exam 2"),
    ("A hundred seventy-five", "175"),
    ("two hundred fifty-two", "252"),
    ("sixty-one", "61"),
    ("six hundred fifty-nine", "659"),
    ("X-P", "XP"),
]


def names():
    for f in ("names.local.json", "names.example.json"):
        p = os.path.join(HERE, f)
        if os.path.exists(p):
            return json.load(open(p, encoding="utf-8")), f
    sys.exit("no names file")


def parse(script, say):
    """-> [(section, kind, value)]: kind "text" (a caption), "pause" (seconds) or "mark" (an id)."""
    script = re.sub(r"<!--.*?-->", "", script, flags=re.S)
    out, sec = [], None
    for block in re.split(r"\n\s*\n", script):
        block = " ".join(block.split())
        if not block:
            continue
        m = re.match(r"^## *\d+\. *(\S+)", block)
        if m:
            sec = m.group(1)
            continue
        if block.startswith("#") or sec is None:
            continue
        m = re.fullmatch(r"\[pause ([\d.]+)\]", block)
        if m:
            out.append((sec, "pause", float(m.group(1))))
            continue
        m = re.fullmatch(r"\[mark (\S+)\]", block)
        if m:
            out.append((sec, "mark", m.group(1)))
            continue
        missing = [k for k in re.findall(r"\{(\w+)\}", block) if k not in say]
        if missing:
            sys.exit("voice.py: the names file has no " + ", ".join(missing))
        out.append((sec, "text", re.sub(r"\{(\w+)\}", lambda k: say[k.group(1)], block)))
    return out


def main():
    out = os.path.join(HERE, "out", "voice")
    os.makedirs(out, exist_ok=True)
    data, which = names()
    items = parse(open(os.path.join(HERE, "script.md"), encoding="utf-8").read(), data["say"])
    if "--check" in sys.argv:
        for sec, kind, val in items:
            print(sec, kind, val)
        return
    from kokoro_ready import ensure
    kdir = ensure()
    from kokoro_onnx import Kokoro
    from kokoro_onnx.tokenizer import Tokenizer
    import soundfile as sf
    tok = Tokenizer()
    lex, pat = rp.load_lexicon(os.path.join(HERE, "..", "podcast", "lexicon.json"))
    k = Kokoro(os.path.join(kdir, "kokoro-v1.0.onnx"), os.path.join(kdir, "voices-v1.0.bin"))
    style = rp.voice_style(k, VOICE)
    res, n = [], 0
    for sec, kind, val in items:
        if kind != "text":
            res.append({"sec": sec, "kind": kind, "value": val})
            continue
        n += 1
        name = f"c{n:02d}.wav"
        audio, _ = k.create(rp.to_phonemes(val, tok, lex, pat), voice=style, speed=SPEED, is_phonemes=True,
                            sentence_pause=0.35, clause_pause=0.12)
        audio = np.trim_zeros(audio.astype(np.float32))
        sf.write(os.path.join(out, name), audio, rp.SR)
        shown = val
        for a, b in SHOWN:
            shown = shown.replace(a, b)
        res.append({"sec": sec, "kind": "cue", "text": val, "shown": shown, "file": name, "dur": round(len(audio) / rp.SR, 3)})
        print(f"{name} {res[-1]['dur']:5.2f}s  {shown}", file=sys.stderr, flush=True)
    json.dump(res, open(os.path.join(out, "items.json"), "w"), indent=1)
    speech = sum(r.get("dur", 0) for r in res)
    print(f"{n} captions, {speech:.1f} s of speech ({which}) -> {out}", file=sys.stderr)


if __name__ == "__main__":
    main()
