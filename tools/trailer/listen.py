#!/usr/bin/env python3
"""Listens to a trailer's narration with a speech recognizer: what it heard for each caption, and when each word starts.

    pip install faster-whisper                              (its small model downloads on first use, about 500 MB)
    python3 tools/trailer/listen.py --trailer inbde         (after voice.py)

Two uses. It is the check on the voice: a caption whose words it heard differently is printed with a "?" (a name said
wrong, or letters run together: "INBD Hub" was, until the script spelled it with spaces). Read those, they are leads: it writes
numbers as digits and can't tell "guest's" from "guests". And it writes out/<trailer>/voice/words.json, the start of every
word of a caption, which audio.py puts in the timeline so a picture can land on the word. Without it, compose.mjs, record.mjs
and audio.py guess from where the word sits in the line.
"""
import difflib, hashlib, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import numpy as np
import soundfile as sf
from voice import trailer


def norm(w): return re.sub(r"[^0-9a-z]", "", w.lower())


def starts(shown, heard, dur):
    """When each word of the caption starts: the heard word it matches, or evenly between its neighbors."""
    words = shown.split()
    at = [None] * len(words)
    for b in difflib.SequenceMatcher(None, [norm(w) for w in words], [norm(w) for w, _ in heard], autojunk=False).get_matching_blocks():
        for k in range(b.size):
            at[b.a + k] = heard[b.b + k][1]
    if at and at[0] is None:
        at[0] = 0.0
    i = 0
    while i < len(at):
        if at[i] is None:
            j = next((k for k in range(i, len(at)) if at[k] is not None), len(at))
            a, b = at[i - 1], at[j] if j < len(at) else dur
            size = [len(w) for w in words[i - 1:j]]
            for k in range(i, j):
                at[k] = a + (b - a) * sum(size[: k - i + 1]) / sum(size)
            i = j
        i += 1
    return [round(float(x), 3) for x in at]


def main():
    from faster_whisper import WhisperModel
    here, conf, out = trailer()
    vdir = os.path.join(out, "voice")
    to = os.path.join(vdir, "words.json")
    had = {w.get("of"): w for w in json.load(open(to, encoding="utf-8")).values()} if os.path.exists(to) else {}
    model, words, odd = None, {}, 0
    for c in json.load(open(os.path.join(vdir, "cues.json"), encoding="utf-8")):
        of = hashlib.sha1(open(os.path.join(vdir, c["file"]), "rb").read()).hexdigest()
        if of in had and had[of]["text"] == c["shown"]:              # the same recording as last time: nothing to hear again
            words[c["file"]] = had[of]
            continue
        model = model or WhisperModel("small.en", device="cpu", compute_type="int8", download_root=os.environ.get("WHISPER_DIR"))
        a, sr = sf.read(os.path.join(vdir, c["file"]), dtype="float32")
        n = int(len(a) * 16000 / sr)
        seg, _ = model.transcribe(np.interp(np.arange(n) * sr / 16000, np.arange(len(a)), a).astype(np.float32), word_timestamps=True)
        heard = [(w.word.strip(), float(w.start)) for s in seg for w in s.words]
        words[c["file"]] = {"text": c["shown"], "of": of, "t": starts(c["shown"], heard, c["dur"])}
        same = norm(c["shown"].replace(" ", "")) == norm("".join(w for w, _ in heard))
        odd += not same
        print(("  " if same else "? ") + c["file"] + "  " + " ".join(w for w, _ in heard) + ("" if same else "      <- " + c["shown"]), flush=True)
    json.dump(words, open(to, "w"), indent=1)
    print(f"{len(words)} captions heard, {odd} to read", file=sys.stderr)


if __name__ == "__main__":
    main()
