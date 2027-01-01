"""Join all chapters and inspect decoded frames and samples."""

import sys, subprocess as sp, numpy as np
from PIL import Image, ImageDraw
import pathlib, json
from cut import shots

base = pathlib.Path(sys.argv[1]).resolve()
dest = pathlib.Path(sys.argv[2]).resolve()
dest.mkdir(exist_ok=True)
edit = base / "edit"
chapters = [(a, title) for a, b, clip, text, label, title in shots if title]
frames = shots[-1][1]
meta = ";FFMETADATA1\ntitle=Crown Harbor\n"
for (a, title), (b, _) in zip(chapters, chapters[1:] + [(frames, "")]):
    meta += f"[CHAPTER]\nTIMEBASE=1/12\nSTART={a}\nEND={b}\ntitle={title}\n"
(edit / "chapters").write_text(meta)
movie = dest / "Crown-Harbor.mp4"
sp.run(
    [
        "ffmpeg",
        "-v",
        "error",
        "-y",
        "-f",
        "concat",
        "-safe",
        "0",
        "-i",
        str(edit / "list"),
        "-i",
        str(base / "mix.m4a"),
        "-i",
        str(edit / "chapters"),
        "-map",
        "0:v",
        "-map",
        "1:a",
        "-map_metadata",
        "2",
        "-map_chapters",
        "2",
        "-c",
        "copy",
        "-movflags",
        "+faststart",
        str(movie),
    ],
    check=True,
)
report = json.loads(
    sp.check_output(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(movie)])
)
v, a = report["streams"][:2]
assert (v["width"], v["height"], int(v["nb_frames"])) == (1920, 1080, frames * 2)
assert abs(float(v["duration"]) - float(a["duration"])) < 0.1
print(v["duration"], v["codec_name"], a["duration"], a["codec_name"])


def decode(*args):
    return sp.check_output(["ffmpeg", "-v", "error", "-xerror", "-threads", "2", "-i", str(movie), *args, "-"])


sound = np.frombuffer(decode("-vn", "-f", "f32le"), "<f4").reshape((-1, 2))
print("peak dBFS", 20 * np.log10(abs(sound).max()))
assert np.max(abs(sound)) < 1
print("largest step", np.max(abs(np.diff(sound, axis=0))))
bits = sound[: len(sound) // 24000 * 24000].reshape((-1, 48000))
print("lowest half-second RMS dB", 20 * np.log10(np.sqrt((bits**2).mean(axis=1)).min()))
del sound, bits
# Inspect the whole decoded stream for black or stuck frames. Save a visual pass every second.
with sp.Popen(
    [
        "ffmpeg",
        "-v",
        "error",
        "-xerror",
        "-threads",
        "2",
        "-i",
        str(movie),
        "-an",
        "-vf",
        "fps=12,scale=224:126:flags=fast_bilinear",
        "-pix_fmt",
        "rgb24",
        "-f",
        "rawvideo",
        "-",
    ],
    stdout=sp.PIPE,
) as proc:
    prior = None
    repeat = 0
    for j in range(frames):
        raw = proc.stdout.read(224 * 126 * 3)
        if len(raw) != 224 * 126 * 3:
            raise ValueError(j)
        if np.frombuffer(raw, np.uint8).max() < 20:
            print("black", j / 12)
        repeat = repeat + 1 if prior == raw else 0
        if repeat == 24:
            print("still at", j / 12)
        prior = raw
        if j % 12 == 5:
            n = j // 12
            if n % 60 == 0:
                sheet = Image.new("RGB", (224 * 6, 126 * 10))
            im = Image.frombytes("RGB", (224, 126), raw)
            ImageDraw.Draw(im).text((3, 2), str(n), fill="white", stroke_width=1, stroke_fill="black")
            sheet.paste(im, ((n % 6) * 224, (n % 60 // 6) * 126))
            if n % 60 == 59 or j + 12 >= frames:
                sheet.save(edit / f"pass{n//60}.jpg", quality=88)
    proc.stdout.read()
assert proc.returncode == 0
