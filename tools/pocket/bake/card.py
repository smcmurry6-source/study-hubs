"""The moving card on the boards hub's Home, packed from card.js's and cardhome.js's pictures: hubs/boards/game/card-<place>.webp, and where everything is in them in hubs/boards/card.json.
     node card.js && node cardhome.js && python3 card.py"""
import base64, io, json, os
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); G = os.path.abspath(D + '/../../../hubs/boards/game'); O = D + '/out/card/'
PLACES = ['gumwood', 'enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair']
KEY = (177, 0, 169); TOP, LOW, FAR, NEAR = 24, 256, 216, 206     # the rows of the 280 that are ever seen: all of it, the sky's last, the front's first

def cut(im):      # what's drawn over the key color, and nothing else
    a = np.asarray(im.convert('RGB')).astype(int); gone = np.abs(a - KEY).max(2) < 26; out = np.dstack([a, np.where(gone, 0, 255)]).astype('uint8'); out[gone] = 0; return Image.fromarray(out)
def few(im, n):   # n colors, and see-through stays see-through
    a = np.asarray(im.convert('RGBA')); q = np.asarray(im.convert('RGB').quantize(n, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGB')); s = a[..., 3:] > 127; return Image.fromarray(np.concatenate([np.where(s, q, 0), s * 255], 2).astype('uint8'))
def still(s): return Image.open(io.BytesIO(base64.b64decode(s['src'].split(',')[1]))).convert('RGBA')
def pack(parts, wide):      # rows of them, tallest first. Answers the sheet and where each one went
    at, x, y, h = {}, 0, 0, 0
    for k in sorted(parts, key=lambda k: -parts[k].height):
        w, t = parts[k].size
        if x + w > wide: x, y, h = 0, y + h, 0
        at[k] = (x, y); x += w; h = max(h, t)
    sheet = Image.new('RGBA', (wide, y + h))
    for k, p in at.items(): sheet.paste(parts[k], p)
    return sheet, at
def strips(groups, wide=900):  # { name: [stills] } as one sheet, and { name: [[x, y, w, h, foot x, foot y]...] }
    parts = {(n, i): still(s) for n, l in groups.items() for i, s in enumerate(l)}; sheet, at = pack(parts, wide)
    return sheet, {n: [[*at[n, i], s['w'], s['h'], s['x'], s['y']] for i, s in enumerate(l)] for n, l in groups.items()}
def save(im, name):
    f = f'{G}/card-{name}.webp'; im.save(f, lossless=True, quality=100, method=6, exact=False); return os.path.getsize(f)

def place(r):
    j, cast = json.load(open(f'{O}{r}.json')), json.load(open(f'{O}{r}-cast.json')); open_ = lambda n: Image.open(f'{O}{r}-{n}.png')
    far = few(open_('far-0').convert('RGB').crop((0, TOP, 900, FAR)), 72); mid = few(cut(open_('mid-0')).crop((0, TOP, 900, LOW)), 128); near = few(cut(open_('fore')).crop((0, NEAR, 900, LOW)), 40)
    groups = {k: cast[k] for k in ('folkA', 'folkB', 'germ', 'ow', 'small', 'cell', 'bat') if k in cast}
    for n, p in j['props'].items(): groups['garland' if n.endswith('garland') else n] = p['f']
    sheet, at = strips(groups); sheet = few(sheet, 200); out = Image.new('RGBA', (900, far.height + mid.height + near.height + sheet.height)); y = 0
    for p in (far, mid, near, sheet): out.paste(p, (0, y)); y += p.height
    y0 = far.height + mid.height + near.height; at = {n: [[a, b + y0, *q] for a, b, *q in l] for n, l in at.items()}
    lamps = [[x, y, l, round(k, 2), [round(min(1, v / 1.5) * 255) for v in c]] for x, y, l, k, c, _ in j['lamps'] if k > .15 and TOP < y < LOW and 0 < x < 900 and l <= 180]
    return r, {'far': [0, far.height], 'mid': [far.height, mid.height], 'near': [far.height + mid.height, near.height], 'at': at, 'lamps': lamps, 'props': {('garland' if n.endswith('garland') else n): [q[:2] for q in p['at']] for n, p in j['props'].items()}}, save(out, r)

SEEN = (0, 140, 760, 520)   # the part of the practice the card ever shows
def home(frames=72, T=10):  # the practice, and the squares of it that are different in each of its frames
    f = [np.asarray(Image.open(f'{O}home-{i}.png').convert('RGB').crop(SEEN)) for i in range(frames)]; base = Image.fromarray(f[0]).quantize(128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE); pal = base; b = f[0].astype(int); H, W = b.shape[:2]; tiles, order, film = {}, [], []
    q = [np.asarray(Image.fromarray(a).quantize(palette=pal, dither=Image.Dither.NONE).convert('RGB')) for a in f]; q0 = np.asarray(base.convert('RGB'))
    for a, c in zip(f, q):
        d = (np.abs(a.astype(int) - b).max(2) > 44).reshape(H // T, T, W // T, T).sum((1, 3)); now = []
        for y, x in zip(*np.nonzero(d > 6)):
            t = c[y * T:y * T + T, x * T:x * T + T]; k = t.tobytes()
            if k not in tiles: tiles[k] = len(order); order.append(t)
            now += [int(y * (W // T) + x), tiles[k]]
        film.append(now)
    per = W // T; rows = -(-len(order) // per); s = np.zeros((rows * T, W, 3), 'uint8')
    for i, t in enumerate(order): s[i // per * T:i // per * T + T, i % per * T:i % per * T + T] = t
    out = Image.fromarray(np.concatenate([q0, s])).convert('RGB'); lamps = [[x - SEEN[0], y - SEEN[1], l, k, [round(min(1, v / 1.5) * 255) for v in c]] for x, y, l, k, c, _ in json.load(open(O + 'home.json'))['lamps'] if k > .15 and l <= 180 and x < SEEN[2] and y > SEEN[1]]
    return 'home', {'size': [W, H], 'tile': T, 'film': film, 'lamps': lamps}, save(out, 'home')
def timmy():
    c = json.load(open(O + 'gumwood-cast.json')); lamp = json.load(open(O + 'gumwood.json'))['props']['lamp']['f']; sheet, at = strips({**{k: c[k] for k in ('idle', 'blink', 'run', 'scaler', 'cheer')}, 'lamp': lamp}, 480); return 'timmy', {'at': at}, save(few(sheet, 128), 'timmy')

if __name__ == '__main__':
    with ProcessPoolExecutor() as ex:
        jobs = [ex.submit(home), ex.submit(timmy), *[ex.submit(place, r) for r in PLACES]]; out = {}
        for j in jobs: n, d, size = j.result(); out[n] = d; print(n, size // 1024, 'KB')
    json.dump(out, open(G + '/../card.json', 'w'), separators=(',', ':')); print('card.json', os.path.getsize(G + '/../card.json') // 1024, 'KB')
