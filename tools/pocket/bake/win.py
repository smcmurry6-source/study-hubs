"""The end of a night (win.glsl): the sheet `stands` (hubs/boards/game/stands.webp and -shape.webp, src/boards/pocket/world/stands.json), which the game lights with the arena it's in, and what's lit once, for the page:
sign-<region>.webp, two pixels to a unit, cut in nine there (26 units a side), and night-tooth.webp, a night of the story to do and done.
     node win.js && python3 win.py [look dir]"""
import sys
from pack import *
G = ROOT + '/hubs/boards/game'; PL = ['gumwood', 'enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair', 'finale']
def lit(n, f, L, amb, gap=6):
    m, a, b = load(n); c, al = light(*clean(a[f], b[f], True, gap), L, amb=amb, z0=m['z0'], z1=m['z1'], ox=m['ox'], oy=m['oy']); return np.dstack([c * al[..., None], al * 1.])
def save(im, name, **k): f = f'{G}/{name}.webp'; Image.fromarray((np.clip(im, 0, 1) * 255).round().astype('uint8')).save(f, method=6, **k); print(name, im.shape[:2], round(os.path.getsize(f) / 1024, 1), 'KB')
SUN = [(-50, 90, 130, 1e5, .42, (1.1, 1.02, .9)), (80, -40, 90, 1e5, .12, (.8, .9, 1.2))]
BIG = [(x * 2, y * 2, z * 2, r, k, c) for x, y, z, r, k, c in SUN]
def frame(n, amb=.2):
    """a frame at two pixels to a unit, 130 by 104 of them, to be cut in nine 26 in (ui/frame.js). Its two halves meet in the middle, so a piece from beside it, one whole repeat along, goes over that. Every pixel is there or it isn't,
    and there's a dark line round it all, so nothing about it is soft"""
    im = lit(n, 0, BIG, amb); y, x = im.shape[0] // 2, im.shape[1] // 2
    im[:48, x - 6:x + 6] = im[:48, x + 20:x + 32]; im[-48:, x - 6:x + 6] = im[-48:, x + 20:x + 32]; im[y - 6:y + 6, :48] = im[y + 20:y + 32, :48]; im[y - 6:y + 6, -48:] = im[y + 20:y + 32, -48:]
    return line(im)[y - 104:y + 104, x - 130:x + 130]
def line(im, c=(.09, .082, .227)):
    h = im[..., 3] > .5; o = h.copy()
    for d in ((0, 1), (0, -1), (1, 0), (-1, 0)): o |= np.roll(h, d, (0, 1))
    im = im.copy(); im[~o] = 0; im[o & ~h] = (*c, 1); im[h, 3] = 1; return im
if __name__ == '__main__':
    s = pack('stands', [(f'pod{i}', f'w_pod{i}', {}) for i in range(9)] + [(f'st{i}', f'w_st{i}', {}) for i in range(9)], 512, bq=12, Q=72)
    open(ROOT + '/src/boards/pocket/world/stands.json', 'w').write(json.dumps(s, separators=(',', ':')).replace('},"', '},\n"') + '\n')
    signs = []
    for i, n in enumerate(PL):
        im = frame(f'w_fr{i}')
        signs.append(im); save(im, 'sign-' + n, lossless=True, quality=100)
    save(np.hstack([lit('w_tooth', f, SUN, .26) for f in (0, 1)]), 'night-tooth', lossless=True, quality=100)
    if len(sys.argv) > 1:
        W = 3 * 136; o = np.zeros((3 * 220, W * 1, 3)) + [.24, .26, .42]
        def put(s, x, y): h, w = s.shape[:2]; t = o[y:y + h, x:x + w]; t[:] = t * (1 - s[..., 3:]) + s[..., :3]
        for i in range(9): x, y = i % 3 * 136, i // 3 * 220; put(signs[i][::2, ::2], x + 2, y + 2); put(lit(f'w_pod{i}', 0, SUN, .2), x, y + 120); put(lit(f'w_st{i}', 0, SUN, .2), x + 88, y + 178)
        Image.fromarray((np.clip(o, 0, 1) * 255).astype('uint8')).resize((W * 3, o.shape[0] * 3), 0).save(sys.argv[1] + '/win.png')
