"""The X-ray films on the going-down page's light box, one for each place, on what it teaches, before and after: hubs/boards/game/films.webp, 56 by 42 each, top row still to see to, bottom row finished.     python3 films.py [look.png]"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from pix import D, BAY, os
W, H, K = 56, 42, 8
R = np.random.RandomState(7)
def bg():
    n = np.zeros((H * K, W * K))
    for s, a in ((14, .5), (7, .3), (28, .2)): m = Image.fromarray(R.rand(H * K // s + 3, W * K // s + 3).astype('f')).resize((W * K, H * K), Image.BICUBIC); n += (np.array(m) - .5) * a
    return n
def mask(pts=None, f=None):
    im = Image.new('L', (W * K, H * K), 0); d = ImageDraw.Draw(im)
    if pts: d.polygon([(x * K, y * K) for x, y in pts], fill=255)
    if f: f(d)
    return im.filter(ImageFilter.GaussianBlur(K * .45))
def curve(p, n=10):
    """a smooth closed outline through these"""
    p = np.array(p, float); m = len(p); o = []
    for i in range(m):
        a, b, c, e = p[i - 1], p[i], p[(i + 1) % m], p[(i + 2) % m]
        for t in np.linspace(0, 1, n, endpoint=False): o.append(tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t ** 3)))
    return o
CAP = [(-12, -14), (12, -14), (11, .5), (7.4, -1.4), (6, -4.6), (0, -4.2), (-6, -4.6), (-7.4, -1.4), (-11, .5)]
class Film:
    def __init__(s): s.v = np.full((H * K, W * K), .07); s.n = bg()
    def put(s, m, v, a=1.): q = np.array(m) / 255. * a; s.v = s.v * (1 - q) + v * q
    def bone(s, crest): s.put(mask([(0, H), *[(x, crest(x)) for x in np.linspace(0, W, 60)], (W, H)]), .36 + 0); c = np.array(mask([(0, H), *[(x, crest(x)) for x in np.linspace(0, W, 60)], (W, H)])) / 255.; s.v += c * s.n * .34
    def spot(s, x, y, rx, ry, v, a=1., rim=0): 
        if rim: s.put(mask(f=lambda d: d.ellipse([(x - rx - .9) * K, (y - ry - .9) * K, (x + rx + .9) * K, (y + ry + .9) * K], fill=255)), rim)
        s.put(mask(f=lambda d: d.ellipse([(x - rx) * K, (y - ry) * K, (x + rx) * K, (y + ry) * K], fill=255)), v, a)
    def tooth(s, crown, roots, pulp, xf, socket=True, fill=None, cap=None):
        t = lambda P: [xf(*p) for p in P]; body = mask(t(curve(crown + roots)))
        if socket:
            low = mask(t([(-30, 5.5), (30, 5.5), (30, 60), (-30, 60)]))
            for g, v in ((2.6, .56), (1.3, .13)): q = body.filter(ImageFilter.MaxFilter(int(g * K) // 2 * 2 + 1)); s.put(Image.fromarray((np.array(q) / 255. * np.array(low)).astype('uint8')), v)
        s.put(body, .55); e = Image.fromarray((np.array(body) / 255. * np.array(mask(t(curve(cap or CAP, 4))))).astype('uint8')); s.put(e, .84)
        for P in pulp: s.put(mask(t(curve(P))), fill or .22)
    def out(s):
        v = np.array(Image.fromarray(s.v.astype('f')).resize((W, H), Image.BOX)); q = np.clip(np.floor(v * 11 + BAY[np.arange(H)[:, None] % 4, np.arange(W) % 4] * .55 + .5), 0, 11) / 11
        a, b, c = np.array([.05, .08, .17]), np.array([.36, .55, .74]), np.array([.95, 1., .98]); q = q[..., None]; o = np.where(q < .5, a + (b - a) * q * 2, b + (c - b) * (q * 2 - 1)); o[:1] = o[-1:] = o[:, :1] = o[:, -1:] = [.03, .05, .12]
        for y, x in ((0, 0), (0, -1), (-1, 0), (-1, -1)): o[y, x] = 0
        o[3:5, 3:5] = [.8, .9, 1.]; return o
# a lower molar and a lower premolar, the neck at y 0, crown up, in film pixels
MC, MR = [(-7.6, .5), (-9, -4), (-8, -9), (-4.5, -9.8), (0, -8.8), (4.5, -9.8), (8, -9), (9, -4), (7.6, .5)], [(6.8, 8), (5.6, 17), (3.6, 20), (2.6, 14), (1.6, 7.6), (0, 6), (-1.6, 7.6), (-2.6, 14), (-4.4, 20), (-6.4, 16), (-6.8, 8)]
MP = [[(-3.8, -3.6), (0, -2.8), (3.8, -3.6), (3.4, .6), (0, 2), (-3.4, .6)], [(-4.6, .4), (-3.2, .4), (-3.9, 9), (-4.2, 17.6), (-4.8, 17), (-5., 9)], [(3.2, .4), (4.6, .4), (4.9, 9), (4., 17.6), (3.5, 17), (3.7, 9)]]
PC, PR = [(-4.6, .5), (-5.6, -4), (-4, -8.6), (0, -10.4), (4, -8.6), (5.6, -4), (4.6, .5)], [(4, 9), (2.4, 18), (.2, 20.6), (-2, 18), (-4, 9)]
PP = [[(-1.8, -4), (0, -5.2), (1.8, -4), (1.4, 3), (.7, 12), (.1, 18), (-.6, 12), (-1.4, 3)]]
at = lambda x, y, a=0, k=1: (lambda u, v: (x + k * (u * np.cos(a) - v * np.sin(a)), y + k * (u * np.sin(a) + v * np.cos(a))))
flat = lambda y: lambda x: y + .5 * np.sin(x * .5)
def molar(f, x, y=15, a=0, k=1, **o): f.tooth(MC, MR, MP, at(x, y, a, k), **o)
def pre(f, x, y=15, a=0, k=1, **o): f.tooth(PC, PR, PP, at(x, y, a, k), **o)
def row(f, mid=True): molar(f, 8); mid and molar(f, 28); pre(f, 45.4); 
def gum(done):
    f = Film(); f.bone(flat(17.2) if done else lambda x: 23.5 + .5 * np.sin(x * .6) + 8 * np.exp(-((x - 18) / 3.4) ** 2)); row(f)
    if not done:
        for x, y in ((19.4, 15.6), (36.8, 15.8), (17., 16), (39.8, 16.4)): f.spot(x, y, 1.3, 1.6, .9)
    return f
def ename(done):
    f = Film(); f.bone(flat(17.2)); row(f)
    if done: f.put(mask(curve([(30.6, 4), (38, 4.6), (37.9, 12), (34.4, 12.2), (34, 8.8), (30.6, 8.4)], 5)), 1.)
    else: f.put(mask([(38, 8.6), (38, 12.4), (34.4, 10.9), (31.4, 12.6), (30.6, 10.2), (32, 8), (34.6, 10)]), .13)
    return f
def canal(done):
    f = Film(); f.bone(flat(17.2))
    molar(f, 8); 
    if not done: f.spot(24.2, 34.6, 5, 4.6, .1); f.spot(31.8, 34.4, 3.6, 3.4, .14)
    molar(f, 28, fill=1. if done else None, socket=done); pre(f, 45.4)
    if done: f.put(mask(curve([(19.2, 13), (19.6, 6), (24, 4.8), (28, 5.8), (32, 4.8), (36.4, 6), (36.8, 13), (28, 14.2)], 5)), 1.)
    else: f.put(mask([(24, 4), (33, 4), (31.6, 11.4), (25, 11.4)]), .14)
    return f
def bridge(done):
    f = Film(); f.bone(lambda x: 17.2 + (2.4 if 17 < x < 39 else 0)); row(f, False)
    if done:
        for x, w in ((8, 9.4), (45.4, 6.4)): f.put(mask(curve([(x - w, 13.6), (x - w, 6), (x - w * .5, 4.6), (x + w * .5, 4.6), (x + w, 6), (x + w, 13.6)], 5)), 1.)
        f.put(mask(curve([(16, 7.4), (22, 4.8), (28, 6), (34, 4.8), (40, 7.4), (37.4, 13), (32, 16.8), (24, 16.8), (18.6, 13)], 5)), .98)
    return f
def cyst(done):
    f = Film(); f.bone(flat(17.2)); 
    if not done: f.spot(37.6, 27, 6, 7, .1, rim=.74)
    molar(f, 8); molar(f, 26); pre(f, 47)
    if not done: f.spot(37.4, 27, 4.4, 6, .1, .8)
    return f
def third(done):
    f = Film(); f.bone(lambda x: 17.2 - 6 * np.clip((x - 41) / 14, 0, 1)); molar(f, 6); molar(f, 25.4)
    if not done: f.spot(43.4, 20, 9.4, 9, .12, rim=.62); molar(f, 45.4, 19.4, -1.0, .92, socket=False)
    return f
def chest(done):
    f = Film(); f.v[:] = .5; w = (6.6 if done else 11.)
    for s in (-1, 1): f.put(mask(curve([(28 + s * 4, 6), (28 + s * 11, 5), (28 + s * 19, 15), (28 + s * 22, 28), (28 + s * 21, 34), (28 + s * 12, 31), (28 + s * 5, 33), (28 + s * 4, 18)], 6)), .12)
    for i in range(6):
        for s in (-1, 1): f.put(mask(f=lambda d: d.line([((28 + s * u * 22) * K, (5 + i * 5 + 9 * u * u - 2.6 * u) * K) for u in np.linspace(.1, 1, 14)], fill=255, width=int(1.5 * K), joint='curve')), .42, .75)
    for i in range(12): f.put(mask(f=lambda d: d.rounded_rectangle([25.6 * K, (1 + i * 3.4) * K, 30.4 * K, (3.6 + i * 3.4) * K], K, fill=255)), .74, .8)
    f.put(mask(curve([(26, 13), (29, 12), (31, 15), (30 + w * .7, 20), (30 + w, 28), (28 + w * .6, 33.4), (23, 33), (21.4, 28), (23.4, 20)], 6)), .8)
    for s in (-1, 1): f.put(mask(f=lambda d: d.line([((28 + s * 3) * K, 7 * K), ((28 + s * 12) * K, 4.6 * K), ((28 + s * 22) * K, 6.6 * K)], fill=255, width=2 * K)), .86)
    return f
def child(done):
    f = Film(); f.bone(flat(17.2)); molar(f, 6, 15)
    if done: pre(f, 25, 15.4); pre(f, 38, 15.6); molar(f, 56, 15)
    else:
        for x in (25, 44):
            f.spot(x, 29.4, 6.4, 6.6, .13, rim=.62)
            f.tooth([(-7, .5), (-8.4, -3.4), (-6.6, -7.4), (0, -6.6), (6.6, -7.4), (8.4, -3.4), (7, .5)], [(8.4, 7), (8.4, 14), (7, 16), (5.4, 9), (3, 4), (-3, 4), (-5.4, 9), (-7, 16), (-8.4, 14), (-8.4, 7)], [[(-4, -2.6), (4, -2.6), (3.4, .8), (-3.4, .8)]], at(x, 14), socket=False)
            f.tooth(PC, [(4.2, 3), (2, 3.4), (-2, 3.4), (-4.2, 3)], [[(-2, 0), (0, -3), (2, 0), (1.6, 3), (-1.6, 3)]], at(x, 32.4, 0, .86), socket=False)
    return f
def sound(done): f = Film(); f.bone(flat(17.2)); row(f); return f
ALL = [gum, ename, canal, bridge, cyst, third, chest, child, sound]
if __name__ == '__main__':
    o = np.vstack([np.hstack([f(d).out() for f in ALL]) for d in (0, 1)]); im = Image.fromarray((np.clip(o, 0, 1) * 255).round().astype('uint8')); f = os.path.abspath(D + '/../../../hubs/boards/game/films.webp'); im.save(f, lossless=True, quality=100, method=6); print(im.size, os.path.getsize(f) // 1024, 'KB')
    if len(sys.argv) > 1: im.crop((0, 0, 56 * 5, 84)).resize((56 * 25, 84 * 5), 0).save(sys.argv[1] + '-a.png'); im.crop((56 * 5, 0, 56 * 9, 84)).resize((56 * 20, 84 * 5), 0).save(sys.argv[1] + '-b.png')
