"""The captain asleep, at the end of The Canals' film: src/boards/pocket/world/nap.json, small enough to draw a run of squares at a time (canals-film.js), so no sheet has to carry it.
Run it after the render:     node openjobs.js nap && python3 nap.py [look.png]"""
import json, os, sys, numpy as np
from PIL import Image
import pix
INKS = 30
def face(col, breath):
    """two shut eyes and an open mouth, on the head as it lies: up and side are the head's own, and a unit of it is .83 of a square"""
    mid, up, side = np.array([20., 29.6 - breath * .3]), np.array([-.703, -.711]), np.array([.711, -.703])
    put = lambda h, v, c: col.__setitem__((int(round((mid + side * h + up * v)[1])), int(round((mid + side * h + up * v)[0]))), c)
    for e in (-4.3, 4.1):
        for t in np.linspace(-2.6, 2.6, 27): put(e + t, .9 + .2 * t * t, INK)
    for h in np.linspace(-1.1, 1.1, 9):
        for v in np.linspace(-6.3 - breath * .7, -5.1, 7): put(h, v, MOUTH)
INK, MOUTH = (.16, .07, .17), (.42, .11, .2)
m, a, b = pix.load('nap'); out = []
for i in range(m['n']):
    x, y = pix.clean(a[i], b[i]); col, al = pix.light(x, y, [(-50, 60, 80, 240, .62, (1.12, 1, .86)), (60, 60, 60, 200, .16, (.8, .9, 1.25))], amb=.27, ox=m['ox'], oy=m['oy'])
    face(col, i)
    out.append(((col * 255).astype('uint8'), al))
H, W, _ = out[0][0].shape; both = Image.fromarray(np.vstack([o[0] * o[1][..., None] for o in out])).quantize(INKS + 1, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE); idx = np.array(both); pal = both.getpalette()
ABC = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJ'; used = {}; frames = []
for f, (_, on) in enumerate(out):
    rows = []
    for r in range(H):
        s, x = '', 0; line = [used.setdefault(int(v), ABC[len(used)]) if o else '.' for v, o in zip(idx[f * H + r], on[r])]
        while line and line[-1] == '.': line.pop()
        while x < len(line):
            n = x
            while n < len(line) and line[n] == line[x]: n += 1
            s += (str(n - x) if n - x > 1 else '') + line[x]; x = n
        rows.append(s)
    frames.append('|'.join(rows))
inks = {c: '#%02x%02x%02x' % tuple(pal[v * 3:v * 3 + 3]) for v, c in used.items()}
to = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../src/boards/pocket/world/nap.json'); json.dump({'inks': inks, 'frames': frames}, open(to, 'w'), separators=(',', ':')); print(W, H, len(inks), os.path.getsize(to))
if len(sys.argv) > 1:
    im = Image.new('RGB', (W, H * 2), '#3a2c50')
    for f, (_, on) in enumerate(out):
        for y in range(H):
            for x in range(W):
                if on[y, x]: im.putpixel((x, f * H + y), tuple(int(v) for v in bytes.fromhex(inks[used[int(idx[f * H + y, x])]][1:])))
    im.resize((W * 12, H * 24), Image.NEAREST).save(sys.argv[1])
