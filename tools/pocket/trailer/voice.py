#!/usr/bin/env python3
"""The narration: every caption of script.md spoken as its own file, in Timmy Time's voice.

    python3 tools/pocket/trailer/voice.py [only,these]     -> out/voice/cNN.wav and cues.json

The voice, its speed and the script's format are the launch trailer's (tools/trailer/voice.py), so Timmy sounds like himself.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "trailer"))
import numpy as np
import voice as show

SHOWN = [("I-N-B-D-E", "INBDE")]
# how it's said, where the voice ran two things together: every letter of INBDE on its own, and "a miss", not "amiss" (checked by transcribing them)
SAID = [("aɪˈɛnbˈiːdˈiːˈiː", "aɪˌɛn bˌiː dˌiː ˈiː"), ("ɐ mˈɪs stˈɪl", "ɐ mˈɪs, stˈɪl")]


def main():
    out = os.path.join(HERE, "out", "voice"); os.makedirs(out, exist_ok=True)
    from kokoro_ready import ensure
    from kokoro_onnx import Kokoro
    from kokoro_onnx.tokenizer import Tokenizer
    import soundfile as sf
    rp, kdir, tok = show.rp, ensure(), Tokenizer()
    lex, pat = rp.load_lexicon(os.path.join(HERE, "..", "..", "podcast", "lexicon.json"))
    k = Kokoro(os.path.join(kdir, "kokoro-v1.0.onnx"), os.path.join(kdir, "voices-v1.0.bin")); style = rp.voice_style(k, show.VOICE)
    cues, only = [], sys.argv[1].split(",") if len(sys.argv) > 1 else None; was = {c["file"]: c for c in json.load(open(os.path.join(out, "cues.json")))} if only else {}
    for part, items in show.shots(open(os.path.join(HERE, "script.md"), encoding="utf-8").read()):
        for kind, text in items:
            if kind != "text":
                continue
            name = f"c{len(cues) + 1:02d}.wav"
            if only and name[:-4] not in only:
                cues.append(was[name]); continue
            said = rp.to_phonemes(text, tok, lex, pat)
            for a, b in SAID:
                said = said.replace(a, b)
            audio, _ = k.create(said, voice=style, speed=show.SPEED, is_phonemes=True, sentence_pause=0.32, clause_pause=0.1)
            audio = np.trim_zeros(audio.astype(np.float32)); loud = np.where(np.abs(audio) > .01)[0]; audio = audio[max(0, loud[0] - 240):loud[-1] + 1400]
            sf.write(os.path.join(out, name), audio, rp.SR); shown = text
            for a, b in SHOWN:
                shown = shown.replace(a, b)
            cues.append({"part": part, "text": text, "shown": shown, "file": name, "dur": round(len(audio) / rp.SR, 3)})
            print(f"{name} {part:9s} {cues[-1]['dur']:5.2f}s  {text}", flush=True)
    json.dump(cues, open(os.path.join(out, "cues.json"), "w"), indent=1)
    print(f"{len(cues)} captions, {sum(c['dur'] for c in cues):.1f} s of speech")


if __name__ == "__main__":
    main()
