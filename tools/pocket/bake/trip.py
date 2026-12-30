"""The rides' pictures, packed: hubs/boards/game/trip-<region>.webp, and Timmy's five frames in trip.webp.     node trip.js && python3 trip.py"""
import glob, os
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); G = os.path.abspath(D + '/../../../hubs/boards/game'); O = D + '/out/trip/'
for f in sorted(glob.glob(O + '*.png')):
    n = os.path.basename(f)[:-4]
    if n.startswith('tim-'): continue
    im = Image.open(f).convert('RGB').quantize(112, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGB'); to = f'{G}/trip-{n}.webp'; im.save(to, lossless=True, quality=100, method=6); print(n, im.size, os.path.getsize(to) // 1024, 'KB')
T = [Image.open(f'{O}tim-{i}.png').convert('RGBA') for i in range(5)]; w = max(t.width for t in T); h = max(t.height for t in T); s = Image.new('RGBA', (w * 5, h))
for i, t in enumerate(T): s.paste(t, (i * w, h - t.height))
s.save(G + '/trip.webp', lossless=True, quality=100, method=6); print('timmy', w, h, os.path.getsize(G + '/trip.webp') // 1024, 'KB')
