"""Make one clip per musical section, then join them without another encode."""

import pathlib, json
from cut import shots
import dialogue
import sys, subprocess as sp, time, math
from PIL import Image, ImageDraw

base = pathlib.Path(sys.argv[1]).resolve()
bands = dict(dialogue.panels(base)) if "--dialogue" in sys.argv else {}
rush = base / "rush"
out = base / "edit"
out.mkdir(exist_ok=True)
beats = json.loads((rush / "beats.json").read_text())
info = {name + str(i): b for name, bs in beats.items() for i, b in enumerate(bs)}


def footage(clip):
    if clip == "title":
        return [base / "title" / f"title_{i}.jpg" for i in range(72)]
    if clip.startswith("@"):
        return [base / "ui" / (clip[1:] + "-laptop.png")]
    count = (
        math.ceil(info[clip]["ms"] * 0.012)
        if clip in info
        else (72 if clip.startswith("day") else 120 if clip == "finale" else 96)
    )
    folder = base / "pick" if (base / "pick" / (clip + "_0.jpg")).exists() else rush
    pics = [folder / f"{clip}_{i}.jpg" for i in range(count)]
    # The first pullback frame uses the clock lens on the whole waiting room.
    if clip == "home47":
        pics[55] = pics[56]
    if clip == "home510":
        pics[38], pics[83] = pics[39], pics[84]
    return pics


def stamp(t):
    h = round(t * 100)
    return f"0:{h//6000:02}:{h//100%60:02}.{h%100:02}"


def encode(i, group):
    target = out / f"{i:02}.mp4"
    if target.exists():
        return
    offset = group[0][0]
    sub = """[Script Info]
PlayResX: 1920
PlayResY: 1080
WrapStyle: 2
ScaledBorderAndShadow: yes
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Text,Open Sans,61,&H00F5FCFF,&H00FFFFFF,&H321A1020,&H601A1020,1,0,0,0,100,100,0,0,3,10,0,2,60,60,62,1
Style: Sign,Jersey 10,112,&H00B3EDFF,&H00FFFFFF,&H00301B37,&H00231230,0,0,0,0,100,100,1,0,1,6,5,8,50,50,56,1
Style: Title,Jersey 10,220,&H00B3EDFF,&H00FFFFFF,&H00301B37,&H00231230,0,0,0,0,100,100,2,0,1,10,8,8,40,40,44,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    files = []
    overlays = []
    use_rgb = any(shot[2] in bands for shot in group)
    for a, b, clip, text, label, title in group:
        pics = footage(clip)
        until = time.time() + 1800
        while not pics[-1].exists():
            if time.time() > until:
                raise IOError(pics[-1])
            time.sleep(2)
        begin = (a - offset) / 12
        end = (b - offset) / 12

        def line(t, u, style, txt):
            return (
                f"Dialogue: 0,{stamp(t)},{stamp(u)},{style},,0,0,0,,"
                + r"{\fad(160,180)}"
                + txt.replace("\n", r"\N")
                + "\n"
            )

        overlays.extend((clip, f) for f in range(b - a))
        if bands and clip == "@pack-map":
            text = "At night, the lamp shrinks Timmy.\nChoose a path through the gums."
        if bands and clip == "home115":
            text = "Abe Linwood, the dentist who locked the door,\nrecognizes the smell of Maggie’s bakery."
        if text and clip not in bands:
            sub += line(begin + 0.05, end - 0.05, "Text", text)
        if clip == "home510":
            sub += line(end - 3.55, end - 0.32, "Title", "Crown Harbor")
        elif label and clip != "title":
            sub += line(begin + 0.18, min(begin + 3.8, end - 0.1), "Sign", label)
        if clip.startswith("@"):
            # Keep each entire game panel in frame, with a separate caption margin.
            src = Image.open(pics[0]).convert("RGB")
            for f in range(b - a):
                sc = 0.79 + 0.045 * (0.5 - 0.5 * math.cos(math.pi * f / (b - a)))
                w, h = round(1280 * sc), round(720 * sc)
                img = Image.new("RGB", (1280, 720), "#1c142b")
                x, y = (1280 - w) // 2, (628 - h) // 2
                ImageDraw.Draw(img).rectangle((x - 2, y - 2, x + w + 1, y + h + 1), fill="#d4a867")
                img.paste(src.resize((w, h), Image.Resampling.BILINEAR), (x, y))
                file = out / f"{clip}{f}.jpg"
                img.save(file, quality=96, subsampling=0)
                files.append(file)
        else:
            for f in range(b - a):
                files.append(pics[min(len(pics) - 1, math.floor((f + 0.5) * len(pics) / (b - a)))])
    print(i, group[0][-1], len(files), flush=True)
    ass = out / f"{i}.ass"
    ass.write_text(sub)
    filters = f"scale=1920:1080:flags=bicubic:out_range=tv,setsar=1,format=yuv420p,ass={ass}:fontsdir={base}/fonts"
    if not i:
        filters += ",fade=in:d=0.6"
    if group[-1][2] == "home510":
        filters += f",fade=out:st={len(files)/12-1.1}:d=1.1"
    cmd = [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        "-threads",
        "1",
        "-filter_threads",
        "1",
        *(["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1920x1080", "-framerate", "12"] if use_rgb
          else ["-f", "image2pipe", "-framerate", "12", "-c:v", "mjpeg"]),
        "-i",
        "-",
        "-vf",
        filters,
        "-r",
        "24",
        "-c:v",
        "libx264",
        "-threads",
        "2",
        "-preset",
        "veryfast",
        "-crf",
        "17",
        "-pix_fmt",
        "yuv420p",
        str(out / "tmp.mp4"),
    ]
    with sp.Popen(cmd, stdin=sp.PIPE) as proc:
        for path, (clip, f) in zip(files, overlays):
            if not use_rgb:
                proc.stdin.write(path.read_bytes())
                continue
            with Image.open(path) as src:
                pic = (dialogue.frame(src, clip, bands[clip], f) if clip in bands
                       else src.resize((1920, 1080), Image.Resampling.BICUBIC))
                proc.stdin.write(pic.tobytes())
    if proc.returncode:
        raise RuntimeError("encoder")
    (out / "tmp.mp4").rename(target)


if __name__ == "__main__":
    groups = []
    for shot in shots:
        if shot[-1]:
            groups.append([])
        groups[-1].append(shot)
    for i, group in enumerate(groups):
        encode(i, group)
    (out / "list").write_text("".join(f"file '{i:02}.mp4'\n" for i in range(len(groups))))
