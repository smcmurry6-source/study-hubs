#!/usr/bin/env python3
"""The cram video's narration: every line Timmy says, in Timmy Time's voice, with when each word is spoken.

    python3 tools/cram-video/voice.py              every line of show.json and chapters/*.json (only new or changed ones)
    python3 tools/cram-video/voice.py hn rd        only these chapters (and the intro and outro)

Same voice blend and pronunciation lexicon as an episode (tools/podcast/render_podcast.py, its phonemes and voice
blend), so the video sounds like the show; Kokoro's own timings (create_timed, matched to the words the way
tools/narration_words.py does for Follow along) put each [>] and [*] marker on the word it stands before.

Writes out/voice/<hash>.wav (24 kHz mono, one per line, kept while the line's words are the same) and
out/voice/lines.json: { "<hash>": { "file", "text", "dur", "words": [[word, start, end]], "marks": [s...], "star": s } }.
audio.py lays them out on the timeline.
"""
import hashlib, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools", "podcast"))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import numpy as np

VOICE, SPEED = "am_michael:0.6,am_onyx:0.4", 1.0     # the show reads at 0.95; a cram session a touch brisker
SR = 24000
OUT = os.path.join(HERE, "out", "voice")


def order():
    core = json.load(open(os.path.join(ROOT, "hubs", "review-of-systems", "content", "core.json")))
    return [g["id"] for g in core["groups"]]


def chapter(cid):
    p = os.path.join(HERE, "chapters", cid + ".json")
    return json.load(open(p)) if os.path.exists(p) else None


def all_lines(only=None):
    """Every spoken line in video order, as (text with markers)."""
    show = json.load(open(os.path.join(HERE, "show.json")))
    out = list(show["intro"]) + list(show["outro"])
    for cid in order():
        if only and cid not in only:
            continue
        ch = chapter(cid)
        if not ch:
            continue
        out.append(ch["intro"])
        for sc in ch["scenes"]:
            out += sc["say"]
        if ch.get("outro"):
            out.append(ch["outro"])
    return out


def key(line):
    return hashlib.sha1((VOICE + "|" + str(SPEED) + "|" + line).encode()).hexdigest()[:16]


def split_markers(line):
    """'a [>] b c [*] d' -> ('a b c d', [1], 3): the words' indexes each marker stands before."""
    words, marks, star = [], [], None
    for tok in line.split():
        if tok == "[>]":
            marks.append(len(words))
        elif tok == "[*]":
            star = len(words)
        else:
            words.append(tok)
    return " ".join(words), marks, star


def lexicon():
    import render_podcast as rp
    return rp.load_lexicon(os.path.join(ROOT, "tools", "podcast", "lexicon.json"))


def lexhits(line, lex, pat):
    """The lexicon's entries a line uses: a line is spoken again when one of them changes (or a new one matches)."""
    hits = (m.group(1).lower() if m.group(1) else m.group(0) for m in pat.finditer(split_markers(line)[0]))      # group 1: a word; else an acronym
    return {w: lex[w] for w in hits}


def stale(line, index, lex, pat):
    e = index.get(key(line))
    if not e or not os.path.exists(os.path.join(OUT, e["file"])):
        return True
    return "lex" in e and e["lex"] != lexhits(line, lex, pat)


def main():
    only = set(sys.argv[1:]) or None
    os.makedirs(OUT, exist_ok=True)
    idx_path = os.path.join(OUT, "lines.json")
    index = json.load(open(idx_path)) if os.path.exists(idx_path) else {}
    LEX, PAT = lexicon()
    todo = [l for l in dict.fromkeys(all_lines(only)) if stale(l, index, LEX, PAT)]
    print(f"{len(todo)} lines to speak", file=sys.stderr, flush=True)
    if not todo:
        return
    from kokoro_ready import ensure
    kdir = ensure()
    from kokoro_onnx import Kokoro
    import soundfile as sf
    import render_podcast as rp
    import narrate
    import narration_words as nw
    k = Kokoro(os.path.join(kdir, "kokoro-v1.0.onnx"), os.path.join(kdir, "voices-v1.0.bin"))
    ph = nw.Phonemes(k)
    style = rp.voice_style(k, VOICE)
    for n, line in enumerate(todo):
        text, marks, star = split_markers(line)
        chars, audio, total = [], [], 0
        for chunk in narrate.split_ph(ph.phonemes(text)):
            a, _, spoken = k.create_timed(chunk, voice=style, speed=SPEED, is_phonemes=True, sentence_pause=0.32, clause_pause=0.1)
            t0 = total / SR
            chars += [(x.phoneme, t0 + x.start, t0 + x.end) for x in spoken]
            audio.append(a.astype(np.float32)); total += len(a)
        audio = np.concatenate(audio)
        lead = 0
        nz = np.flatnonzero(np.abs(audio) > 1e-4)
        if len(nz):
            lead = max(0, nz[0] - int(0.01 * SR))
            audio = audio[lead: nz[-1] + int(0.04 * SR)]
        shift = lead / SR
        words = text.split()
        times = nw.spoken_times(ph, words, chars, 0.0)
        times = [(max(0.0, s - shift), max(0.0, e - shift)) for s, e in times]
        h = key(line)
        sf.write(os.path.join(OUT, h + ".wav"), audio, SR)
        dur = len(audio) / SR
        at = lambda i: round(times[i][0] if i < len(times) else dur, 3)
        index[h] = {"file": h + ".wav", "text": text, "dur": round(dur, 3),
                    "words": [[w, round(s, 3), round(e, 3)] for w, (s, e) in zip(words, times)],
                    "marks": [at(i) for i in marks], "star": None if star is None else at(star), "lex": lexhits(line, LEX, PAT)}
        print(f"[{n + 1}/{len(todo)}] {dur:5.1f}s  {text[:90]}", file=sys.stderr, flush=True)
        if n % 10 == 9:
            json.dump(index, open(idx_path, "w"))
    json.dump(index, open(idx_path, "w"))


if __name__ == "__main__":
    main()
