"""The film: picture and sound in one file, and its captions as files beside it.

    python3 tools/pocket/trailer/finish.py [--all]      -> out/crown-harbor-trailer.mp4, .vtt and .srt
--all: the edit, the words, the picture and the sound first. The captions are burned in (most phones play a video in a chat with the sound off);
the files have the same words at the same times, and the game's own lines in brackets, for a player that takes them.
"""
import pathlib, subprocess as sp, sys
HERE = pathlib.Path(__file__).resolve().parent
if "--all" in sys.argv:
    for c in (["python3", "edit.py"], ["node", "words.js"], ["python3", "compose.py"], ["python3", "mix.py"]):
        sp.run([c[0], str(HERE / c[1])], check=True)
from edit import OUT, CAPS, SAYS, LENGTH

NAME = OUT / "crown-harbor-trailer"
# picture.mp4 is the master; the film is about half its size, small enough to send (a minute and a half)
sp.run(["ffmpeg", "-v", "error", "-y", "-i", str(OUT / "picture.mp4"), "-i", str(OUT / "mix.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-tune", "animation", "-pix_fmt", "yuv420p",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart",
        "-metadata", "title=Crown Harbor", f"{NAME}.mp4"], check=True)
lines = [(c["at"], c["end"], c["text"]) for c in CAPS] + [(s["at"], s["end"], f"[{s['who'] + ': ' if s['who'] else ''}{s['text']}]") for s in SAYS if s["kind"] == "say"]
lines.sort(); lines = [(a, min(b, *[n[0] for n in lines if n[0] > a] or [LENGTH], LENGTH), t) for a, b, t in lines]


def clock(t, dot):
    ms = round(t * 1000); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d}{dot}{ms % 1000:03d}"


pathlib.Path(f"{NAME}.vtt").write_text("WEBVTT\n\n" + "\n".join(f"{clock(a, '.')} --> {clock(b, '.')}\n{t}\n" for a, b, t in lines), encoding="utf-8")
pathlib.Path(f"{NAME}.srt").write_text("\n".join(f"{i}\n{clock(a, ',')} --> {clock(b, ',')}\n{t}\n" for i, (a, b, t) in enumerate(lines, 1)), encoding="utf-8")
print(sp.run(["ffprobe", "-v", "error", "-show_entries", "format=duration,size:stream=codec_name,width,height,r_frame_rate,pix_fmt", "-of", "default=nw=1", f"{NAME}.mp4"], capture_output=True, text=True).stdout)
