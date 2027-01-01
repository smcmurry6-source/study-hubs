"""The going-down page's operatory (oper.glsl), lit once: hubs/boards/game/oper.webp (the room), oper-bits.webp (the lamp, the tray), oper-tim.webp (Timmy finding the switch), chair-<region>.webp (that place's patient, four pictures in a row).
     node oper.js && python3 oper.py [look.png]"""
import os, sys, numpy as np
from PIL import Image
from pix import *
G = os.path.abspath(D + '/../../../hubs/boards/game')
WARM, COOL = (1.12, 1.02, .86), (.72, .82, 1.25)
def lit(n, f, L, amb, **k):
    m, a, b = load(n); return light(*clean(a[f], b[f], **k), L, amb=amb, z0=m['z0'], z1=m['z1'], ox=m['ox'], oy=m['oy'])
def rgba(c, al): return np.dstack([c * al[..., None], al * 1.])
def save(im, name, q=86):
    f = f'{G}/{name}.webp'; Image.fromarray((np.clip(im, 0, 1) * 255).round().astype('uint8')).save(f, quality=q, alpha_quality=100, method=6, exact=False); print(name, im.shape[:2], os.path.getsize(f) // 1024, 'KB')
# out of the window: the harbor at night, a moon, the lighthouse and its light on the water
def harbor(w=98, h=94):
    Y, X = np.mgrid[0:h, 0:w]; sea = 60; o = np.zeros((h, w, 3)); k = np.clip(Y / sea, 0, 1)[..., None]; k = np.floor(k * 9 + (BAY[Y % 4, X % 4][..., None])) / 9
    o[:] = np.array([.09, .10, .27]) * (1 - k) + np.array([.36, .30, .56]) * k; r = np.random.RandomState(4)
    for _ in range(46): x, y = r.randint(w), r.randint(44); o[y, x] = [.75, .8, 1] if r.rand() < .5 else [.45, .5, .75]
    d = np.hypot(X - 24, Y - 18); o[d < 13] = o[d < 13] * .7 + np.array([.5, .5, .5]) * .3; o[d < 8.5] = [1, .95, .8]; o[np.hypot(X - 21, Y - 16) < 2] = [.88, .82, .7]; o[np.hypot(X - 26, Y - 21) < 1.5] = [.88, .82, .7]
    for x in range(w):
        t = int(sea - 5 - 3 * np.sin(x * .09 + 1) - 2 * np.sin(x * .23)); o[t:sea, x] = [.13, .12, .28]
    w_ = Y >= sea; q = np.clip((Y - sea) / (h - sea), 0, 1)[..., None]; o = np.where(w_[..., None], np.array([.20, .24, .48]) * (1 - q) + np.array([.08, .10, .26]) * q, o)
    for y in range(sea, h):
        for cx, c, s in ((24, (1, .93, .75), 1), (76, (1, .8, .45), .8)):
            n = int((2 + (y - sea) * .28) * (1 + .6 * np.sin(y * 2.3)) * s); x = cx + int(2 * np.sin(y * 1.1))
            if n > 0 and y % 2: o[y, max(0, x - n):x + n] = o[y, max(0, x - n):x + n] * .45 + np.array(c) * .55
        if y % 5 == 0: a = (y * 37) % w; o[y, a:a + 9] = [.36, .42, .68]
    for y in range(30, 58):
        n = 2 + (y - 30) // 9; o[y, 76 - n:76 + n + 1] = [.93, .88, .86] if (y // 6) % 2 else [.80, .33, .33]
    o[24:30, 74:79] = [1, .86, .5]; o[22:24, 73:80] = [.30, .18, .30]; o[20:22, 75:78] = [.30, .18, .30]; o[56:60, 70:84] = [.12, .10, .22]
    for i in range(22):
        y0 = 27 - i * .22; o[int(y0 - i * .16):int(y0 + i * .16) + 1, 73 - i * 3:73 - i * 3 + 3] += np.array([.30, .25, .12]) * (1 - i / 22)
    for x, y in ((8, 54), (12, 55), (40, 54), (46, 53), (52, 55), (90, 55)): o[y, x] = [1, .82, .42]
    return np.clip(o, 0, 1)
def room():
    m, a, b = load('o_room'); L = [(20, 130, 90, 330, .62, WARM), (-66, 120, 60, 210, .30, COOL), (-240, 160, 90, 250, .42, WARM), (250, 180, 90, 260, .34, WARM), (92, 116, 30, 110, .3, (.6, 1, 1.2))]; c, al = lit('o_room', 0, L, .27); H, W = al.shape
    x, y = m['ox'] - 66 - 49, m['oy'] - 112 - 47 + 5; win = harbor(); hole = np.zeros((H, W), bool); hole[y:y + 94, x:x + 98] = True; put = np.zeros((H, W, 3)); put[y:y + 94, x:x + 98] = win; bg = ~al; c = np.where((bg & hole)[..., None], put, c); c = np.where((bg & ~hole)[..., None], np.array([.09, .07, .19]), c)
    return c
SEAT = [(-60, 130, 120, 330, .95, WARM), (90, 40, 100, 260, .34, COOL), (0, -60, 110, 170, .16, (1.1, .9, 1))]
if __name__ == '__main__':
    R = room(); save(R, 'oper', 84)
    lamps = [rgba(*lit('o_lamp', f, [(-80, 60, 120, 320, .7, WARM), (90, -30, 90, 240, .3, COOL)] + ([(0, -24, 34, 90, .7, (1.3, 1.1, .7))] if f == 1 else []), .3)) for f in range(7)]
    tray = rgba(*lit('o_tray', 0, [(20, 120, 90, 300, .85, WARM), (-120, 40, 60, 220, .3, COOL)], .3))
    m, a, b = load('o_tim'); tim = np.hstack([rgba(*light(*clean(x, y), [(-60, 90, 110, 1e5, .8, (1, 1, 1))], amb=.27, z0=m['z0'], z1=m['z1'], ox=m['ox'], oy=m['oy'])) for x, y in zip(a, b)]); f = f'{G}/oper-tim.webp'; Image.fromarray((tim * 255).round().astype('uint8')).save(f, lossless=True, quality=100, method=6, exact=True); print('oper-tim', tim.shape[:2], os.path.getsize(f) // 1024, 'KB')
    names = [n[2:-5] for n in sorted(os.listdir(D + '/out')) if n.startswith('o_') and n.endswith('.json') and n[2:-5] not in ('room', 'lamp', 'tray', 'tim')]
    row1 = np.hstack(lamps); W = 176 * 7; sheet = np.zeros((212, W, 4)); sheet[:150] = row1; sheet[150:212, :256] = tray; save(sheet, 'oper-bits', 90)
    for n in names: save(np.hstack([rgba(*lit('o_' + n, f, SEAT, .3)) for f in range(4)]), 'chair-' + n, 86)
    if len(sys.argv) > 1:
        def over(o, s, x, y): h, w = s.shape[:2]; o[y:y + h, x:x + w] = o[y:y + h, x:x + w] * (1 - s[..., 3:]) + s[..., :3]
        o = R.copy(); C = lambda n, f: rgba(*lit('o_' + n, f, SEAT, .3)); over(o, C('gumwood', 0), 342 - 76, 280 - 48 - 78); over(o, tray, 320 - 128, 280 - 30); over(o, lamps[1], 342 - 82, 280 - 142 - 116); im = Image.fromarray((np.clip(o, 0, 1) * 255).astype('uint8')); im.resize((1280, 680), 0).save(sys.argv[1] + '/scene.png')
        def grid(l, c, f): h, w = l[0].shape[:2]; g = np.zeros((h * -(-len(l) // c), w * c, 3)) + .2; [over(g, s, (i % c) * w, i // c * h) for i, s in enumerate(l)]; Image.fromarray((np.clip(g, 0, 1) * 255).astype('uint8')).resize((g.shape[1] * 2, g.shape[0] * 2), 0).save(f)
        grid([C(n, f) for n in names for f in (0, 3)], 6, sys.argv[1] + '/people.png'); grid([C('gumwood', f) for f in range(4)], 4, sys.argv[1] + '/poses.png'); grid([tim], 1, sys.argv[1] + '/tim.png'); grid(lamps, 4, sys.argv[1] + '/bits.png')
