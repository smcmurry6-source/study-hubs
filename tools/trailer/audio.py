#!/usr/bin/env python3
"""A trailer's sound and its timeline: Timmy's lines laid end to end, its own music under them, one mastered wav.

    python3 tools/trailer/audio.py --trailer inbde        (after voice.py)

Writes out/<trailer>/audio.wav (48 kHz stereo, -14 LUFS, the level phones and group chats play video at) and
out/<trailer>/timeline.json:
  { fps, dur, bpm,
    cues:  [{ shot, shown, t0, t1, words? }]   each caption and when it is spoken (words: listen.py's times),
    shots: [{ id, t0, t1 }]                    when each shot is on screen,
    mouth: [0..1 per frame],                   how loud Timmy is, which opens his mouth and moves the studio's meters
    ... }                                      and whatever else the trailer's own music.py times
Everything on screen is cut to this file (compose.mjs, record.mjs, cut.mjs), so the picture can't drift from the voice.

The voice goes through the show's own chain (tools/podcast/produce.py), so it is the Timmy Time voice. Each trailer's
music.py has the rest: lay_out(cues) -> the timeline without the mouth, and score(timeline, n) -> the music and the sound
effects, two stereo arrays. The music is made from the show's instruments (all synthesized in produce.py, nothing to
license) and the sounds below. It ducks under his voice here, so a trailer writes it at one level.
"""
import importlib.util, json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "podcast"))
import numpy as np
import soundfile as sf
import produce as pp

SR = pp.SR
FPS = 30


def clap(vel=0.3):
    t = np.arange(int(0.22 * SR)) / SR
    env = np.exp(-t * 26) + 0.6 * np.exp(-np.maximum(t - 0.012, 0) * 30) * (t > 0.012) + 0.5 * np.exp(-np.maximum(t - 0.026, 0) * 22) * (t > 0.026)
    return pp.bp(pp.RNG.standard_normal(len(t)), 900, 4200) * env * vel


def whoosh(dur=0.55, vel=0.2):
    """A pass of air: noise swept from low to high, swelling and dying. Under a chapter card's wipe."""
    n = int(dur * SR)
    k = np.arange(n) / n
    noise = pp.RNG.standard_normal(n)
    sig = pp.bp(noise, 250, 1100) * np.clip(1 - 2 * k, 0, 1) + pp.bp(noise, 1100, 3800) * (1 - np.abs(2 * k - 1)) + pp.bp(noise, 3800, 9000) * np.clip(2 * k - 1, 0, 1)
    return sig * np.sin(np.pi * k) ** 2 * vel


def impact(vel=0.55):
    """A title's hit: a low drop with a soft crack on top."""
    t = np.arange(int(1.4 * SR)) / SR
    sub = np.sin(2 * np.pi * np.cumsum(42 + 80 * np.exp(-t * 16)) / SR) * np.exp(-t * 2.8)
    crack = pp.lp(pp.RNG.standard_normal(len(t)), 2200) * np.exp(-t * 26) * 0.45
    return (sub + crack) * np.minimum(t / 0.003, 1) * vel


def switch(vel=0.22):
    """The lamp's switch: a short click."""
    t = np.arange(int(0.06 * SR)) / SR
    return pp.bp(pp.RNG.standard_normal(len(t)), 1500, 6000) * np.exp(-t * 110) * vel


def buzz(dur=1.1, vel=0.013):
    """The on-air lamp warming up: mains hum that flickers, then settles and fades."""
    t = np.arange(int(dur * SR)) / SR
    hum = sum(np.sin(2 * np.pi * 120 * h * t) / h for h in (1, 2, 3, 5))
    flick = np.where((t < 0.42) & (np.sin(t * 70) < -0.2), 0.15, 1.0)
    return pp.lp(hum, 1800) * flick * np.minimum(t / 0.02, 1) * np.clip((dur - t) / 0.6, 0, 1) * vel


def said(tl, shot, line, word, nth=0):
    """When a word of a shot's line starts: listen.py's time for it, or a guess from where it sits in the line."""
    c = [c for c in tl["cues"] if c["shot"] == shot][line]
    w = c["shown"].split()
    at = [i for i, x in enumerate(w) if x == word]
    if len(at) <= nth:
        raise ValueError(f'"{word}" is not in "{c["shown"]}"')
    if "words" in c:
        return c["words"][at[nth]]
    return c["t0"] + (c["t1"] - c["t0"]) * len(" ".join(w[: at[nth]])) / len(c["shown"])


def own(here, name="music"):
    """The trailer's own music.py."""
    spec = importlib.util.spec_from_file_location("trailer_" + name, os.path.join(here, name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    from voice import trailer
    here, conf, out = trailer()
    vdir = os.path.join(out, "voice")
    score = own(here)
    cues = json.load(open(os.path.join(vdir, "cues.json"), encoding="utf-8"))
    tl = score.lay_out(cues)
    cues, dur = tl["cues"], tl["dur"]
    n = int(dur * SR)
    voice = np.zeros(n)
    for c in cues:
        v = pp.process_voice(os.path.join(vdir, c["file"]))
        tone = c.pop("tone", None)                       # a line said another way: {"gain", "low"}, quieter and with the top cut off
        if tone:
            v = pp.lp(v, tone.get("low", 8000)) * tone.get("gain", 1)
        i = int(c["t0"] * SR)
        voice[i:i + len(v)] += v[: n - i]
    words = os.path.join(vdir, "words.json")             # listen.py's times of each word, when they are this voice's
    words = json.load(open(words, encoding="utf-8")) if os.path.exists(words) else {}
    for c in cues:
        w = words.get(c["file"])
        if w and w["text"] == c["shown"]:
            c["words"] = [round(c["t0"] + t, 3) for t in w["t"]]

    m, fx = score.score(tl, n)
    duck = pp.duck_curve(voice, under=conf.get("under", 0.16), alone=0.95, attack=0.06, release=0.5)
    m = pp.fade(m * duck[:, None] * pp.MUSIC_LEVEL, fin=0.05, fout=1.8)
    mix = np.stack([voice, voice], axis=1) * 0.92 + m + fx
    for name, x in (("voice", voice), ("music", m), ("fx", fx)):   # the stems, to measure and to listen to apart
        sf.write(os.path.join(out, f"stem-{name}.wav"), x.astype(np.float32), SR, subtype="FLOAT")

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

    # how open his mouth is, per frame: the voice's loudness over the frame, eased so it doesn't flicker
    hop = SR // FPS
    frames = int(np.ceil(dur * FPS))
    pad = np.concatenate([np.abs(voice), np.zeros(frames * hop - n if frames * hop > n else 0)])
    rms = np.sqrt((pad[: frames * hop].reshape(frames, hop) ** 2).mean(axis=1))
    lvl = np.clip(rms / (np.percentile(rms[rms > 0.01], 90) if (rms > 0.01).any() else 1), 0, 1) ** 0.7
    mouth, y = [], 0.0
    for v in lvl:
        y = v if v > y else y * 0.55 + v * 0.45
        mouth.append(round(float(y), 3))

    for c in cues:
        del c["file"]
    json.dump({"fps": FPS, **tl, "bpm": round(tl["bpm"], 2), "mouth": mouth}, open(os.path.join(out, "timeline.json"), "w"), indent=1)
    print(f"{dur:.1f} s, {tl['bpm']:.1f} bpm", file=sys.stderr)
    for s in tl["shots"]:
        print(f"  {s['t0']:6.2f} - {s['t1']:6.2f}  {s['id']}", file=sys.stderr)


if __name__ == "__main__":
    main()
