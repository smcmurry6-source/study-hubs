"""The picture: every frame of the edit, out of the takes, with what's written over it. Made in pieces, several at once, and joined up.

    python3 tools/pocket/trailer/compose.py [--jobs 3] [--sheet]      -> out/picture.mp4, and out/sheet/*.jpg: a picture of every half second
    python3 tools/pocket/trailer/compose.py --at 12.5,40              -> out/look/<seconds>.png: single frames, full size
"""
import sys, subprocess as sp, functools, json
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
import edit
from edit import OUT, FPS, CUTS, CAPS, SAYS, LENGTH

TAKES, N = OUT / "takes", round(LENGTH * FPS)
WORDS = [(round(c["at"] * FPS), round(c["end"] * FPS), i, 3) for i, c in enumerate(CAPS + SAYS)]
# a caption is gone when the next one in its place comes up
for i, (a, b, n, f) in enumerate(WORDS[: len(CAPS)]):
    later = [w[0] for w in WORDS[: len(CAPS)] if w[0] > a]; WORDS[i] = (a, min([b, *later]), n, f)


@functools.lru_cache(4)
def frame(take, i):
    return np.asarray(Image.open(TAKES / take / f"{i:05d}.png").convert("RGB"))


@functools.lru_cache(6)
def words(i):
    im = Image.open(OUT / "words" / f"{i}.png"); box = im.getbbox(); a = np.asarray(im.crop(box)).astype(np.float32)
    return box, a[:, :, :3], a[:, :, 3:] / 255


def where(n):
    k = next(k for k in range(len(CUTS) - 1, -1, -1) if round(CUTS[k]["at"] * FPS) <= n); return CUTS[k], n - round(CUTS[k]["at"] * FPS)


def draw(n):
    c, i = where(n); s = i * c.get("step", 1); im = frame(c["take"], c["start"] + s)
    if c.get("right"):
        t, f = c["right"]; r = frame(t, f + s); im = np.concatenate([im, r[:, 960:]], 1); im[:, 956:964] = (24, 14, 34)
    assert im.shape == (1080, 1920, 3), (c["take"], im.shape); im = im.astype(np.float32); left = c["secs"] * FPS - i
    if c.get("up"):
        im = im * min(1, (i + 1) / (c["up"] * FPS))
    if c.get("white"):
        im = im + (255 - im) * max(0, 1 - (left - 1) / (c["white"] * FPS)) ** 1.5
    dark = c.get("black") and min(1, max(0, (left - 1) / (c["black"] * FPS)))
    if dark is not None and dark is not False:
        im = im * dark
    for a, b, w, fade in WORDS:
        if a <= n < b:
            box, rgb, al = words(w); al = al * min(1, (n - a + 1) / fade, (b - n) / fade) * (1 if not c.get("black") or left > c["black"] * FPS else dark)
            x0, y0, x1, y1 = box; im[y0:y1, x0:x1] = im[y0:y1, x0:x1] * (1 - al) + rgb * al
    return np.clip(im + .5, 0, 255).astype(np.uint8)


def piece(job):
    k, a, b = job; to = OUT / "pieces" / f"{k:03d}.mp4"
    p = sp.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1920x1080", "-r", str(FPS), "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-threads", "2", "-preset", "medium", "-crf", "17",
                  "-pix_fmt", "yuv420p", "-profile:v", "high", "-g", "60", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", str(to)], stdin=sp.PIPE)
    for n in range(a, b):
        im = draw(n); p.stdin.write(im.tobytes())
        if n % 15 == 0:
            Image.fromarray(im).resize((480, 270), Image.BOX).save(OUT / "sheet" / f"{n:05d}.png")
    p.stdin.close()
    if p.wait():
        raise SystemExit("ffmpeg")
    return k


def sheets():
    fs = sorted((OUT / "sheet").glob("*.png")); per = 30
    from PIL import ImageDraw
    for s in range(0, len(fs), per):
        g = Image.new("RGB", (480 * 5, 292 * 6), (20, 20, 24)); d = ImageDraw.Draw(g)
        for i, f in enumerate(fs[s:s + per]):
            g.paste(Image.open(f), (i % 5 * 480, i // 5 * 292 + 22)); d.text((i % 5 * 480 + 6, i // 5 * 292 + 4), f"{int(f.stem) / FPS:.1f} s  {where(int(f.stem))[0]['take']}", fill=(255, 255, 255))
        g.save(OUT / "sheet" / f"sheet{s // per}.jpg", quality=88)


if __name__ == "__main__":
    a = sys.argv[1:]
    if "--at" in a:
        (OUT / "look").mkdir(exist_ok=True)
        for t in a[a.index("--at") + 1].split(","):
            Image.fromarray(draw(round(float(t) * FPS))).save(OUT / "look" / f"{t}.png")
        sys.exit()
    for d in ("pieces", "sheet"):
        (OUT / d).mkdir(exist_ok=True); [f.unlink() for f in (OUT / d).iterdir()]
    jobs = [(k, n, min(N, n + 300)) for k, n in enumerate(range(0, N, 300))]
    with ProcessPoolExecutor(int(a[a.index("--jobs") + 1]) if "--jobs" in a else 3) as ex:
        for k in ex.map(piece, jobs):
            print("piece", k + 1, "of", len(jobs), flush=True)
    (OUT / "pieces/all.txt").write_text("".join(f"file '{k:03d}.mp4'\n" for k, *_ in jobs))
    sp.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-i", str(OUT / "pieces/all.txt"), "-c", "copy", str(OUT / "picture.mp4")], check=True); sheets(); print(N, "frames")
