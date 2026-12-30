"""The lamp page's lanterns, hubs/boards/game/lamps.webp: a column for each place in the order of data/regions.js, with that place in the glass (cut from the ride's picture of it), then a plain one with only its light in it.
Top row lit, middle row out, bottom row out and chained up. Run it after trip.py:     node lamps.js && python3 lamps.py [look.png]"""
import os, sys, numpy as np
from PIL import Image
import pix, json, subprocess
G = os.path.join(pix.D, '../../../hubs/boards/game')
AT = dict(gumwood=(228, 48), enamel=(700, 60), canals=(596, 52), bridgeworks=(330, 60), papilla=(300, 60), echo=(250, 60), redline=(290, 60), fair=(330, 60))      # where in each picture to look
GLASS = int(subprocess.check_output(['node', '-e', f'console.log(require("{pix.D}/mats.js").GLASS)']))
m, a, b = pix.load('lamps'); W, H = m['w'], m['h']; rows = [[], [], []]
def glass(col, on, x0, y0, x1, y1, pic, lit):
    Y, X = np.mgrid[0:H, 0:W]; u = (X - (x0 + x1) / 2) / ((x1 - x0) / 2 + .5); v = (Y - y0) / (y1 - y0)
    if pic is None: pic = np.zeros((y1 - y0 + 1, x1 - x0 + 1, 3)) + np.array([.30, .17, .16])
    full = np.zeros((H, W, 3)); full[y0:y1 + 1, x0:x1 + 1] = pic; edge = np.sqrt(np.clip(1 - u * u, 0, 1))[..., None]
    if lit:
        warm = np.exp(-((u * 1.25) ** 2 + ((v - 1.02) * 1.5) ** 2) * 1.7)[..., None]; out = full ** 1.15 * (.5 + .55 * edge) + warm * np.array([1, .6, .2]) * .42
        for (h, w, c) in ((13, 4.4, (1, .55, .16)), (10, 3.2, (1, .8, .32)), (6.4, 2., (1, .98, .82))):      # the flame
            t = np.clip((y1 - 1 - Y) / h, 0, 1); half = w * np.sin(np.clip(t * .82 + .18, 0, 1) * np.pi) ** .8 * (1 - t * .45); f = (Y <= y1 - 1) & (y1 - 1 - Y < h) & (np.abs(X - (x0 + x1) / 2 - .6 * np.sin(t * 3)) <= half); out[f] = c
    else:
        g = full.mean(2, keepdims=True); out = (g * .55 + full * .45) * np.array([.42, .44, .72]) * (.35 + .6 * edge)
    shine = ((np.abs(u + .62) < .1) & (v > .1) & (v < .72)) | ((np.abs(u + .4) < .05) & (v > .12) & (v < .4)); out = np.where(shine[..., None], out * .55 + (.45 if lit else .16), out); col[on] = np.clip(out, 0, 1)[on]
for r in list(AT) + [None]:
    for row, (f, lit) in enumerate(((0, 1), (0, 0), (1, 0))):
        x, y = pix.clean(a[f], b[f]); g = a[f][..., 0] == GLASS; ys, xs = np.where(g)
        lamp = [(0, 0, 60, 90, .5, (1.3, 1, .6))] if lit else []
        col, al = pix.light(x, y, [(-60, 80, 110, 280, .72 if lit else .34, (1.1, 1, .9) if lit else (.8, .9, 1.3)), (70, 10, 60, 200, .16, (.7, .8, 1.3))] + lamp, amb=.26 if lit else .14, ox=m['ox'], oy=m['oy'], z0=m['z0'], z1=m['z1'])
        x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); pic = None
        if r:
            px, py = AT[r]; w, h = (x1 - x0 + 1), (y1 - y0 + 1); pic = np.array(Image.open(f'{G}/trip-{r}.webp').convert('RGB').crop((px, py, px + w * 4, py + h * 4)).resize((w, h), Image.LANCZOS)) / 255.
        glass(col, g, x0, y0, x1, y1, pic, lit); rows[row].append(np.dstack([col, al]))
out = (np.vstack([np.hstack(r) for r in rows]) * 255).round().astype('uint8'); im = Image.fromarray(out, 'RGBA'); to = f'{G}/lamps.webp'; im.save(to, lossless=False, quality=88, alpha_quality=100, method=6, exact=False); print(im.size, os.path.getsize(to))
if len(sys.argv) > 1: k = Image.new('RGBA', im.size, (30, 26, 60, 255)); k.alpha_composite(Image.open(to).convert('RGBA')); k.resize((im.width * 3, im.height * 3), 0).convert('RGB').save(sys.argv[1])
