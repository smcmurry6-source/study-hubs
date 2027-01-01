"""Render script.md to per-segment voice stems with kokoro-onnx, using lexicon.json for hard words.

Usage:
  python render_podcast.py script.md stems/ [--voice am_michael:0.6,am_onyx:0.4] [--speed 0.95]
  then: python produce.py stems/ out.mp3 --script script.md   (music, voice processing, loudness, chapters)
  python render_podcast.py script.md --check     # print the phonemes of every paragraph, no audio
  python render_podcast.py script.md --words     # each hard word not in the lexicon once, plus heteronyms in context
  python render_podcast.py script.md stems/ --only 5 --force   # re-render just segment 5

Needs kokoro-onnx, soundfile and the model files in $KOKORO_DIR (default /tmp/kokoro): kokoro-v1.0.onnx, voices-v1.0.bin.
They install themselves the first time they're missing (tools/kokoro-setup.sh, via kokoro_ready.py).
"""
import argparse, json, os, re, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 24000
PARA_GAP = 0.6


def load_lexicon(path):
    raw = json.load(open(path, encoding="utf-8"))
    lex = {k: v for k, v in raw.items() if not k.startswith("_")}
    out = {k.lower(): v for k, v in lex.items()}
    for k, v in list(out.items()):                      # Reichert's: the word and its s, not "Reichert ess"
        if k[-1:].isalpha() and not k.endswith("s"): out.setdefault(k + "'s", v + ("ᵻz" if v[-1] in "szʃʒ" else "s" if v[-1] in "ptkfθ" else "z"))
    keys = sorted(out, key=len, reverse=True)
    # acronyms, in capitals as written: said letter by letter (_letters) or as _exact says
    caps = {w: letters(w) for w in raw.get("_letters", "").split()}
    caps.update(raw.get("_exact", {}))
    for w, ph in list(caps.items()):
        out[w] = ph                                     # its capitals keep it apart from the lower-case words above
        for s in ("s", "'s"): out.setdefault(w + s, ph + ("ᵻz" if w[-1] in "SX" else "s" if w[-1] in "F" else "z"))
    exact = "|".join(re.escape(w) for w in sorted((w for w in out if w != w.lower()), key=len, reverse=True))
    pat = re.compile(r"(?<![\w-])((?i:" + "|".join(re.escape(k) for k in keys) + r"))(?![\w-])" + (r"|(?<![A-Za-z0-9])(" + exact + r")(?![A-Za-z0-9])" if exact else ""))
    return out, pat


LETTER = {"A": "ˈeɪ", "B": "bˈiː", "C": "sˈiː", "D": "dˈiː", "E": "ˈiː", "F": "ˈɛf", "G": "dʒˈiː", "H": "ˈeɪtʃ", "I": "ˈaɪ", "J": "dʒˈeɪ", "K": "kˈeɪ", "L": "ˈɛl", "M": "ˈɛm",
          "N": "ˈɛn", "O": "ˈoʊ", "P": "pˈiː", "Q": "kjˈuː", "R": "ˈɑːɹ", "S": "ˈɛs", "T": "tˈiː", "U": "jˈuː", "V": "vˈiː", "W": "dˈʌbəljˌuː", "X": "ˈɛks", "Y": "wˈaɪ", "Z": "zˈiː"}


def letters(w):
    """AAPD -> ˌeɪˌeɪpˌiːdˈiː: each letter's name, the last one stressed. A plural's s (RCTs) is said as one."""
    s = w[:-1] if w[-1] == "s" else w
    return "".join(LETTER[c].replace("ˈ", "ˌ") for c in s[:-1]) + LETTER[s[-1]] + ("z" if s != w else "")


def parse(script):
    """-> list of segments; each segment is a list of items: ('text', str) or ('pause', seconds)."""
    script = re.sub(r"<!--.*?-->", "", script, flags=re.S)
    segments, cur = [], None
    for block in re.split(r"\n\s*\n", script):
        block = block.strip()
        if not block:
            continue
        if block.startswith("## "):
            cur = []
            segments.append(cur)
            continue
        if block.startswith("#") or cur is None:
            continue
        for part in re.split(r"(\[pause [\d.]+\])", " ".join(block.split())):
            m = re.fullmatch(r"\[pause ([\d.]+)\]", part.strip())
            if m:
                cur.append(("pause", float(m.group(1))))
            elif part.strip():
                cur.append(("text", part.strip()))
        cur.append(("pause", PARA_GAP))
    return segments


def _ph(tok, chunk):
    # Phonemize with a dummy word after the chunk, so a chunk-final word keeps its
    # sentence context (a lone "a" before a lexicon word would otherwise read "AY").
    ph = tok.phonemize(chunk.rstrip() + " cat", "en-us").split(" ")
    return " ".join(ph[:-1]) if ph and "kˈæt" in ph[-1] else " ".join(ph)


def to_phonemes(text, tok, lex, pat):
    out, pos = [], 0
    for m in pat.finditer(text):
        chunk = text[pos:m.start()]
        if chunk.strip():
            out.append(_ph(tok, chunk))
        out.append(lex[m.group(1).lower()] if m.group(1) else lex[m.group(0)])
        pos = m.end()
    if text[pos:].strip():
        out.append(_ph(tok, text[pos:]))
    return " ".join(p for p in out if p).replace(" ,", ",").replace(" .", ".").replace(" ?", "?")


# words espeak can read two ways; --words prints each sentence they appear in, with its phonemes
HETERONYMS = {"close", "closes", "live", "lives", "read", "lead", "leads", "wound", "bow", "tear", "tears", "minute",
              "content", "object", "present", "record", "produce", "separate", "wind", "row", "does", "excuse", "use"}


def word_audit(segments, tok, lex, pat):
    """Print every word worth checking once (7+ letters, capitalized, or letters read as letters) that the lexicon
    doesn't cover, with espeak's phonemes, then each sentence holding a heteronym. Common words print too: skim them."""
    texts = [val for seg in segments for kind, val in seg if kind == "text"]
    seen = {}
    for t in texts:
        for w in re.findall(r"[A-Za-z][A-Za-z'-]*[A-Za-z]", t):
            if pat.fullmatch(w) or w.lower() in seen:
                continue
            if len(w) >= 7 or w[0].isupper() or re.search(r"[A-Z]-[A-Z]", w):
                seen[w.lower()] = w
    for w in sorted(seen.values(), key=str.lower):
        print(f"{w:34s} {_ph(tok, w)}")
    print("\n# heteronyms, in context")
    for t in texts:
        for sent in re.split(r"(?<=[.?!])\s+", t):
            if HETERONYMS & {w.lower() for w in re.findall(r"[A-Za-z']+", sent)}:
                print(f"{sent}\n    {to_phonemes(sent, tok, lex, pat)}")


def voice_style(kokoro, spec):
    style = None
    for part in spec.split(","):
        name, _, w = part.partition(":")
        s = kokoro.get_voice_style(name.strip()) * float(w or 1)
        style = s if style is None else style + s
    return style


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script")
    ap.add_argument("out", nargs="?")
    ap.add_argument("--voice", default="am_michael:0.6,am_onyx:0.4")
    ap.add_argument("--speed", type=float, default=0.95)
    ap.add_argument("--only", type=int, help="render only this segment (1-based)")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--words", action="store_true", help="audit hard words and heteronyms, no audio")
    ap.add_argument("--force", action="store_true", help="re-render segments that already exist")
    ap.add_argument("--lexicon", default=os.path.join(HERE, "lexicon.json"))
    a = ap.parse_args()

    from kokoro_ready import ensure
    kdir = ensure(model=not (a.check or a.words))   # installs Kokoro the first time; --check and --words need no model
    from kokoro_onnx.tokenizer import Tokenizer
    tok = Tokenizer()
    lex, pat = load_lexicon(a.lexicon)
    segments = parse(open(a.script, encoding="utf-8").read())
    if a.only:
        segments = [segments[a.only - 1]]

    if a.words:
        word_audit(segments, tok, lex, pat)
        return

    if a.check:
        for i, seg in enumerate(segments, 1):
            for kind, val in seg:
                if kind == "text":
                    print(f"[{i}] {val}\n    {to_phonemes(val, tok, lex, pat)}")
        return

    from kokoro_onnx import Kokoro
    import soundfile as sf
    k = Kokoro(os.path.join(kdir, "kokoro-v1.0.onnx"), os.path.join(kdir, "voices-v1.0.bin"))
    style = voice_style(k, a.voice)
    stems = a.out or "stems"
    os.makedirs(stems, exist_ok=True)
    first = a.only or 1
    for i, seg in enumerate(segments, first):
        path = os.path.join(stems, f"seg{i:02d}.wav")
        if os.path.exists(path) and not a.force:
            print(f"segment {i}: cached", file=sys.stderr)
            continue
        print(f"segment {i}", file=sys.stderr, flush=True)
        while seg and seg[-1][0] == "pause":
            seg = seg[:-1]  # the gap after a segment is the producer's job
        audio, cues, n = [], [], 0
        for j, (kind, val) in enumerate(seg):
            if kind == "pause":
                # an inline pause followed by more text in the same paragraph = a quiz beat
                if j + 1 < len(seg) and seg[j + 1][0] == "text" and val != PARA_GAP:
                    cues.append(round((n + int(SR * val)) / SR, 3))
                chunk = np.zeros(int(SR * val), dtype=np.float32)
            else:
                ph = to_phonemes(val, tok, lex, pat)
                chunk, _ = k.create(ph, voice=style, speed=a.speed, is_phonemes=True,
                                    sentence_pause=0.35, clause_pause=0.12)
                chunk = chunk.astype(np.float32)
            audio.append(chunk)
            n += len(chunk)
        sf.write(path, np.concatenate(audio), SR)
        json.dump({"cues": cues}, open(path[:-4] + ".json", "w"))
    print(stems)


if __name__ == "__main__":
    main()
