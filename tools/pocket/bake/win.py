"""The end of a night (win.glsl): the sheet `stands` (hubs/boards/game/stands.webp and -shape.webp, src/boards/pocket/world/stands.json), which the game lights with the arena it's in, and what's lit once, for the page:
sign-<region>.webp, cut in nine there (26 a side), and night-tooth.webp, a night of the story to do and done.
     node win.js && python3 win.py [look dir]"""
import sys
from pack import *
G = ROOT + '/hubs/boards/game'; PL = ['gumwood', 'enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair', 'finale']
def lit(n, f, L, amb, gap=6):
    m, a, b = load(n); c, al = light(*clean(a[f], b[f], True, gap), L, amb=amb, z0=m['z0'], z1=m['z1'], ox=m['ox'], oy=m['oy']); return np.dstack([c * al[..., None], al * 1.])
def save(im, name, **k): f = f'{G}/{name}.webp'; Image.fromarray((np.clip(im, 0, 1) * 255).round().astype('uint8')).save(f, method=6, **k); print(name, im.shape[:2], round(os.path.getsize(f) / 1024, 1), 'KB')
SUN = [(-50, 90, 130, 1e5, .42, (1.1, 1.02, .9)), (80, -40, 90, 1e5, .12, (.8, .9, 1.2))]
if __name__ == '__main__':
    s = pack('stands', [(f'pod{i}', f'w_pod{i}', {}) for i in range(9)] + [(f'st{i}', f'w_st{i}', {}) for i in range(9)], 512, bq=12, Q=72)
    open(ROOT + '/src/boards/pocket/world/stands.json', 'w').write(json.dumps(s, separators=(',', ':')).replace('},"', '},\n"') + '\n')
    signs = []
    for i, n in enumerate(PL):
        im = lit(f'w_fr{i}', 0, SUN, .2); y, x = im.shape[0] // 2, im.shape[1] // 2; im[:24, x - 3:x + 3] = im[:24, x + 10:x + 16]; im[-24:, x - 3:x + 3] = im[-24:, x + 10:x + 16]; im[y - 3:y + 3, :24] = im[y + 10:y + 16, :24]; im[y - 3:y + 3, -24:] = im[y + 10:y + 16, -24:]; im = im[y - 52:y + 52, x - 65:x + 65];   # the two halves meet in the middle: a piece from beside it goes over that
        signs.append(im); save(im, 'sign-' + n, quality=88, alpha_quality=100)
    save(np.hstack([lit('w_tooth', f, SUN, .26) for f in (0, 1)]), 'night-tooth', lossless=True, quality=100)
    if len(sys.argv) > 1:
        W = 3 * 136; o = np.zeros((3 * 220, W * 1, 3)) + [.24, .26, .42]
        def put(s, x, y): h, w = s.shape[:2]; t = o[y:y + h, x:x + w]; t[:] = t * (1 - s[..., 3:]) + s[..., :3]
        for i in range(9): x, y = i % 3 * 136, i // 3 * 220; put(signs[i], x + 2, y + 2); put(lit(f'w_pod{i}', 0, SUN, .2), x, y + 120); put(lit(f'w_st{i}', 0, SUN, .2), x + 88, y + 178)
        Image.fromarray((np.clip(o, 0, 1) * 255).astype('uint8')).resize((W * 3, o.shape[0] * 3), 0).save(sys.argv[1] + '/win.png')
