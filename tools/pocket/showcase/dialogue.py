"""The offline dialogue edition uses the same reel and chapter timings as the first cut."""

import json
import pathlib
import subprocess
import sys
from cut import shots


def lines(root):
    beats = json.loads((root / 'rush/beats.json').read_text())
    # Keep two explanatory cards here. The radio and the first remark about the letters
    # depend on earlier events that aren't in this eight-minute version.
    selected = {s[2] for s in shots} - {'home20', 'home21'}
    return {k + str(i): b for k, roll in beats.items() for i, b in enumerate(roll)
            if b.get('say') and k + str(i) in selected}


def panels(root):
    from PIL import Image
    for clip in lines(root):
        with Image.open(root / 'bands' / (clip + '.png')) as src:
            yield clip, src.convert('RGB').resize((1920, 222))


def frame(image, clip, band, f):
    from PIL import Image
    if clip in ('opening5', 'opening6', 'home22', 'home23', 'home24', 'home25', 'home211', 'echo7',
                'canals8', 'canals9', 'bridgeworks2'):
        # Keep the letters, inscriptions and tall characters in frame.
        scene = Image.new('RGB', (1920, 1080), '#170c22')
        scene.paste(image.resize((1526, 858), Image.Resampling.BICUBIC), (197, 0))
    else:
        # Reframe above the band's top edge.
        bottom = 12 if clip.startswith('opening') else 18
        if clip in ('home11', 'home12', 'home110', 'home39', 'home53'):
            bottom = 2
        if clip in ('papilla9', 'redline7', 'home43'):
            bottom = 38
        y = round(bottom * image.height / 360)
        box = (0, image.height - y - round(image.height * 858 / 1080), image.width, image.height - y)
        scene = image.resize((1920, 858), Image.Resampling.BICUBIC, box=box)
        whole = Image.new('RGB', (1920, 1080))
        whole.paste(scene)
        scene = whole
    scene.paste(band, (0, 858))
    if f < 3:
        r = (90, 870, 1498, 1080)
        txt = scene.crop(r)
        scene.paste(Image.blend(Image.new('RGB', txt.size, '#170c22'), txt, (f + 1) / 4), r)
    # Same stepped nudge as dp-on, about 1.2 seconds per cycle.
    nudge = (4, 0, -4, 0)[int(f / 3.6) % 4]
    if nudge:
        r = (1695, 896, 1832, 1030)
        scene.paste(scene.crop(r), (r[0], r[1] + nudge))
    return scene


if __name__ == '__main__':
    root = pathlib.Path(sys.argv[1]).resolve()
    data = lines(root)
    (root / 'lines.json').write_text(json.dumps(list(data)))
    subprocess.run(['node', pathlib.Path(__file__).with_name('bands.js'), root], check=True)
    print(len(data), 'dialogue panels')
