"""The pictures of the places on the going-down page (src/boards/pocket/ui/cards.js): the best 240 by 176 of each ride's picture, in the regions' order with the last night's at the end, three to a row: hubs/boards/game/places.webp.
Run it after trip.py.     python3 places.py [look.png]"""
import os, sys, numpy as np
from PIL import Image
G = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../../hubs/boards/game'); W, H = 240, 176
# the middle of each: what you'd know it by
AT = dict(gumwood=(594, 124), enamel=(522, 122), canals=(524, 124), bridgeworks=(482, 112), papilla=(410, 116), echo=(322, 106), redline=(450, 106), fair=(420, 114), finale=(594, 124))
s = Image.new('RGB', (W * 3, H * 3))
for i, (n, (x, y)) in enumerate(AT.items()):
    a = np.asarray(Image.open(f'{G}/trip-{n}.webp').convert('RGB').crop((x - W // 2, y - H // 2, x + W // 2, y + H // 2))) / 255.
    a = np.clip(a ** .82 * 1.06, 0, 1)      # it's night in there, and these are small
    s.paste(Image.fromarray((a * 255 + .5).astype('uint8')), (i % 3 * W, i // 3 * H))
s = s.quantize(255, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGB')
s.save(G + '/places.webp', lossless=True, quality=100, method=6); print('places', s.size, os.path.getsize(G + '/places.webp') // 1024, 'KB')
if len(sys.argv) > 1 and sys.argv[-1].endswith('.png'): s.resize((W * 6, H * 6), 0).save(sys.argv[-1])
