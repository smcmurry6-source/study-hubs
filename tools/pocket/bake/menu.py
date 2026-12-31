"""What the menu for going down is made of (menu.glsl): menu-chart.webp and menu-tray.webp, cut in nine by the page like a sign, and menu-bits.webp, a row: the clip (104 by 52), and a square of 64 each for tonight, how deep and his headlamp.
     node menu.js && python3 menu.py [look dir]"""
import sys
from win import *
if __name__ == '__main__':
    chart, tray = frame('m_chart', .3), frame('m_tray', .26); save(chart, 'menu-chart', lossless=True, quality=100); save(tray, 'menu-tray', lossless=True, quality=100)
    bits = [line(lit(n, 0, BIG, .3)) for n in ('m_clip', 'm_note', 'm_probe', 'm_lamp')]; row = np.zeros((64, 104 + 192, 4)); x = 0
    for b in bits: row[:b.shape[0], x:x + b.shape[1]] = b; x += b.shape[1]
    save(row, 'menu-bits', lossless=True, quality=100)
    if len(sys.argv) > 1:
        o = np.zeros((290, 560, 3)) + [.16, .4, .4]
        for s, x, y in ((chart, 8, 8), (tray, 284, 8), (row, 8, 222)): h, w = s.shape[:2]; t = o[y:y + h, x:x + w]; t[:] = t * (1 - s[..., 3:]) + s[..., :3] * s[..., 3:]
        Image.fromarray((np.clip(o, 0, 1) * 255).astype('uint8')).resize((1680, 870), 0).save(sys.argv[1] + '/menu.png')
