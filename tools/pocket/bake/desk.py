"""What the menus over the practice are made of (desk.glsl), one sheet for the page: menu-desk.webp. Prints where each is in it, for src/boards/pocket/ui/props.json.
     node desk.js && python3 desk.py [look dir]"""
import sys
from win import *
NAMES = 'roll sofa badge jars hammer gear note2 trophy book stamper mug pencil tri weight pin trim jar knob switch bulb'.split()
if __name__ == '__main__':
    at, rows, x, y, tall, W = {}, [], 0, 0, 0, 768
    for n in sorted(NAMES, key=lambda n: -load('d_' + n + '1')[0]['h']):
        m = load('d_' + n + '1')[0]
        for f in range(m['n']):
            im = lit('d_' + n + '1', f, BIG, .16); im[[0, -1]] = 0; im[:, [0, -1]] = 0; im = line(im); h, w = im.shape[:2]
            if x + w > W: x, y, tall = 0, y + tall, 0
            rows.append((im, x, y)); at.setdefault(n, [w, h]).append([x, y]); x += w; tall = max(tall, h)
    o = np.zeros((y + tall, W, 4))
    for im, x, y in rows: o[y:y + im.shape[0], x:x + im.shape[1]] = im
    save(o, 'menu-desk', lossless=True, quality=100)
    open(ROOT + '/src/boards/pocket/ui/props.json', 'w').write(json.dumps(at, separators=(',', ':')).replace(']],"', ']],\n"') + '\n')
    if len(sys.argv) > 1:
        b = np.zeros((*o.shape[:2], 3)) + [.16, .25, .4]; b = b * (1 - o[..., 3:]) + o[..., :3] * o[..., 3:]
        Image.fromarray((np.clip(b, 0, 1) * 255).astype('uint8')).resize((W * 2, o.shape[0] * 2), 0).save(sys.argv[1] + '/desk.png')
