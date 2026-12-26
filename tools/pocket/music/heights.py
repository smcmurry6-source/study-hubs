"""Enamel Heights' two songs: glass bells, a harp and the wind (docs/boards/game/ART_AND_SOUND.md, "A region's music"). Nothing in its band plays Gumwood's.
The first climbs, in E minor and G, straight where Gumwood swings. The second skates: bars of six, two threes to a stride, in F sharp minor and A.
Timmy's five notes begin each of them. What they do about a fight, a stop and a night is in moods.py."""
from songs import *
from others import page

# ================================================================ up the hill
ch, tn = page('enamel', {k: chords(v) for k, v in dict(a='Em | C | G/B | D | Em | C | Am7 | B7sus4 B7', b='G | D/F# | Em7 | Bm | C | G/B | Am7 D7 | G B7', c='Cmaj7 | D | Bm7 | Em | Am7 | Em/G | F | B7sus4 B7', d='Em | Em/D | C | G | Am | Em | F#m7b5 | B7').items()}, {
    'a': line('b4:.5 e5:.5 f#5:1.5 b5:.5! g5:1 | e5:2 r:1 g5:1 | d5:.5 g5:.5 a5:1.5 b5:.5 g5:1 | f#5:3 r:1 | b4:.5 e5:.5 f#5:1.5 b5:.5! g5:1 | c6:1.5! b5:.5 g5:1 e5:1 | a5:1 g5:1 e5:1 c5:1 | e5:2 d#5:1 r:1', .7, 8),
    'b': line('d5:.5 g5:.5 a5:1.5 d6:.5! b5:1 | a5:1.5 f#5:.5 d5:2 | e5:.5 g5:.5 b5:1.5! a5:.5 g5:1 | f#5:2 d5:1 b4:1 | e5:.5 g5:.5 c6:1.5! b5:.5 g5:1 | b5:1 a5:.5 g5:.5 d5:2 | c5:1 e5:1 f#5:1 a5:1 | g5:2 f#5:1 d#5:1', .72, 8),
    'c': line('g4:1.5 b4:.5 e5:2 | d5:1.5 a4:.5 f#4:2 | f#4:1 a4:1 d5:1.5! b4:.5 | b4:3 r:1 | c5:1.5 b4:.5 a4:1 e4:1 | g4:1 b4:1 e5:2! | f4:1 a4:1 c5:1.5 a4:.5 | b4:1 e5:1 d#5:1 r:1', .7, 8),
    'd': line('e5:.5 g5:.5 b5:.5! a5:.5 g5:.5 f#5:.5 e5:1 | g5:.5 f#5:.5 e5:.5 d5:.5 b4:1 r:1 | c5:.5 e5:.5 g5:.5! e5:.5 c6:1 b5:1 | b5:.5 a5:.5 g5:.5 a5:.5 d5:1 r:1 | a5:.5 b5:.5 c6:.5! b5:.5 a5:.5 e5:.5 c5:1 | b5:.5 a5:.5 g5:.5 f#5:.5 e5:1 g5:1 | a5:.5 c6:.5 e6:1! c6:.5 a5:.5 f#5:1 | d#5:.5 f#5:.5 a5:1 b5:1 r:1', .68, 8)})
rise = [0, 1, 2, 3, 4, 3, 2, 3]; step = [(0, 1.8, 'r'), (2, 1.2, '5'), (3.5, .4, 'w')]; crunch = beat({82: 'x.-.o.-.x.-.o.--', 81: '............-...'}, 8, .42)      # boots in snow, and a triangle
def haul(ch, v=.72): return [[at + i * .25, .22, near(r, 43) + (0, 0, 12, 0, 0, 12, 0, 0, 7, 0, 12, 0, 0, 7, 12, 7)[i % 16], v * (1.2 if i % 16 in (0, 5, 10) else .7)] for at, d, _, r, _ in ch for i in range(round(d * 4)) if i % 4 != 3 or i % 16 == 15]      # ropes, on a winch
picks = beat({41: 'x.....x...x.....', 43: '....o.......o.o.'}, 7, .8) + late(beat({41: 'x..x..x.x.x.x.x.', 43: '....o...o.o.oxoo'}, 1, .8), 28)
clink = beat({81: '..o...o...o...o.', 76: 'x.....x...x.....', 82: 'o-o-x-o-o-o-x-o-'}, 8, .55)
def up1(q):
    c = ch[q]; own = {
        'a': {'glass': tn['a'], 'glassFar': soft(late(up(bars(tn['a'], 1, 3, 5), 12), .5), .5), 'harp': arp(c, 50, 71, rise, .5, .5, 2.2), 'low': bass(c, 38, [(0, 3.8, 'r')], .5), 'choir': bars(pad(c, 52, 69, 3, .36), 5, 6, 7, 8), 'boots': crunch},
        'b': {'ocarina': tn['b'], 'harp': arp(c, 50, 74, rise, .5, .5, 2.2), 'dulcimer': comp(c, 55, 72, [(0, .9, 1), (1.5, .5, .7), (2.5, .5, .75), (3, .9, .9)], 3, .5, .02), 'low': bass(c, 38, step, .58), 'choir': pad(c, 52, 71, 4, .42), 'icicles': line('r:4 | r:3 a6:.5, d7:.5, | r:4 | r:3 b6:1, | r:4 | r:3 d7:.5, g6:.5, | r:4 | r:4', .4, 8), 'boots': crunch},
        'c': {'horn': tn['c'], 'harp': arp(c, 48, 67, [0, 2, 1, 3], 1, .46, 1.1), 'wind': pad(c, 52, 69, 3, .4), 'low': bass(c, 38, [(0, 3.8, 'r')], .5), 'icicles': line('r:2 b6:.5, e7:.5, r:1 | r:4 | r:3 d7:.5, a6:.5, | r:4 | r:2 e7:.5, c7:.5, r:1 | r:4 | r:3 a6:.5, f6:.5, | r:4', .42, 8)},
        'd': {'dulcimerTune': tn['d'], 'harp': comp(c, 50, 69, [(0, 1.4, 1), (1.5, .9, .75), (3, .9, .85)], 4, .5, .03), 'low': bass(c, 38, [(0, .9, 'r'), (2, .9, '5')], .62), 'choir': bars(pad(c, 52, 69, 3, .34), 3, 4, 7, 8), 'boots': crunch}}[q]
    return own | {'haul': haul(c), 'winch': haul(c), 'picks': picks, 'clink': clink, 'shiver': pad(c, 52, 69, 3, .5), 'glassSpark': arp(c, 76, 93, [0, 2, 1, 3, 2, 4, 3, 1], .25, .5, 2), 'harpSpark': arp(c, 62, 81, [3, 2, 1, 0], .25, .45, 2)}
BED = {'harp': ('harp', 'bed', -3, -.25, .8, .3, {}), 'dulcimer': ('dulcimer', 'bed', -9, .35, .6, .3, {}), 'low': ('contrabass', 'bed', -7, 0, .3, .2, {'hi': 2200}), 'choir': ('oohs', 'bed', -11, 0, 1, .5, {'lo': 170}), 'wind': ('bowed', 'bed', -13, .1, 1, .5, {'lo': 260}), 'icicles': ('crystal', 'bed', -15, .5, .6, .7, {}), 'boots': ('kit', 'bed', -19, -.35, .5, .3, {})}
SPARK = {'glassSpark': ('crystal', 'spark', -9, 0, .5, .4, {}), 'harpSpark': ('harp', 'spark', -9, 0, .5, .3, {})}
song('enamel', up1, bpm=108, key=2, room='heights', form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'glass': ('crystal', 'tune', 0, .1, .5, .4, {}), 'glassFar': ('celesta', 'tune', -10, -.45, .5, .7, {}), 'ocarina': ('ocarina', 'tune', 0, -.1, .4, .38, {}), 'horn': ('englishhorn', 'tune', 0, -.12, .4, .4, {}), 'dulcimerTune': ('dulcimer', 'tune', 0, .12, .6, .3, {}), **BED,
    'haul': ('contrabass', 'fight', -8, 0, .5, .12, {'lo': 50, 'hi': 5000}), 'winch': ('dulcimer', 'fight', -9, 0, .4, .12, {}), 'picks': ('timpani', 'fight', -5, 0, .5, .2, {}), 'clink': ('kit', 'fight', -10, 0, .6, .2, {}), 'shiver': ('tremolo', 'fight', -10, 0, .6, .3, {}), **SPARK})

# ================================================================ out on the ice
ch2, tn2 = page('enamel2', {k: chords(v, 6) for k, v in dict(a='F#m | D | A | E/G# | F#m | Bm7 | D E | C#7sus4 C#7', b='A | E/G# | F#m7 | D | Bm7 | A/C# | D | E7', c='D | A/C# | Bm7 | F#m | D | E | G | C#7', d='Bm | F#m | E7 | A | Bm | F#m | G#m7b5 | C#7').items()}, {k: line(v, .68, 8, 6) for k, v in dict(
    a='c#5:1 f#5:1 g#5:2 c#6:1! a5:1 | a5:3 f#5:2 d5:1 | e5:1 a5:1 b5:2 c#6:1 b5:1 | b5:3 g#5:2 r:1 | c#5:1 f#5:1 g#5:2 c#6:1! a5:1 | d6:2! c#6:1 b5:2 a5:1 | f#5:1 a5:1 d6:1 b5:2 g#5:1 | f#5:2 g#5:1 f5:2 r:1',
    b='e5:1 a5:1 b5:2 e6:1! c#6:1 | b5:3 g#5:1 b5:1 e5:1 | c#6:2 a5:1 e5:2 a5:1 | f#5:1 a5:1 d6:3! c#6:1 | d6:2 b5:1 f#5:2 a5:1 | c#6:2 a5:1 e5:3 | f#5:1 a5:1 d6:1! c#6:1 b5:1 a5:1 | b5:3 g#5:2 r:1',
    c='f#4:2 a4:1 d5:3 | c#5:2 e5:1 a4:3 | b4:1 d5:1 f#5:2! e5:1 d5:1 | c#5:4 r:2 | f#5:2! d5:1 a4:3 | g#4:1 b4:1 e5:2 b4:2 | b4:2 d5:1 g5:2! f#5:1 | f5:3 c#5:2 r:1',
    d='b4:1 d5:1 f#5:1 b5:2! a5:1 | a5:1 f#5:1 c#5:1 f#5:2 r:1 | g#5:1 b5:1 e6:1! d6:1 b5:1 g#5:1 | a5:2 c#6:1 e5:2 r:1 | d6:1! c#6:1 b5:1 f#5:2 b5:1 | c#6:1 b5:1 a5:1 f#5:2 a5:1 | b5:1 d6:1 f#6:1! d6:1 b5:1 g#5:1 | f5:1 g#5:1 b5:1 c#6:2 r:1').items()})
def six(ch, lo, hi, hits, n=3, vel=.5, roll=0): return [[at + b + i * roll, l, p, vel * k * (1 - .06 * (len(v) - 1 - i))] for at, d, v in voiced(ch, lo, hi, n, True) for b, l, k in hits if b < d for i, p in enumerate(v)]
stride = [0, 1, 2, 3, 2, 1, 0, 2, 3, 4, 3, 2]; glide = [(0, 2.8, 'r'), (3, 2.7, '5')]; blades = beat({82: 'x.....-...-.o.....-...-.', 81: '....................-...'}, 12, .4)
def chase(ch, v=.72): return [[at + i * .5, .4, near(r, 42) + (0, 12, 0, 7, 0, 12, 0, 7, 12, 0, 12, 7)[i % 12], v * (1.2 if i % 12 in (0, 3, 6, 8, 10) else .72)] for at, d, _, r, _ in ch for i in range(round(d * 2))]      # threes, then twos
drum = beat({41: 'x.....x.....x...x...x...', 43: '....o.....o.............'}, 12, .8)
flick = beat({81: '....o.......o...o...o...', 76: 'x.....x.....x...x...x...', 82: 'x.-.o.-.x.-.x.-.o.-.x.-.'}, 12, .52)
def ice(q):
    c = ch2[q]; t = tn2[q]; own = {
        'a': {'bells': t, 'tower': [n for n in up(t, -12) if n[0] % 6 in (0, 3)], 'bellsFar': soft(late(up(bars(t, 1, 3, 5, beats=6), 12), 1), .5), 'harp': arp(c, 49, 71, stride, .5, .48, 2.2), 'low': bass(c, 37, [(0, 5.6, 'r')], .5), 'choir': bars(pad(c, 52, 69, 3, .36), 5, 6, 7, 8, beats=6), 'boots': blades},
        'b': {'pipes': t, 'bells': soft(up(bars(t, 1, 5, beats=6), 0), .6), 'harp': arp(c, 49, 74, stride, .5, .5, 2.2), 'dulcimer': six(c, 55, 72, [(1, .8, .9), (2, .8, .75), (4, .8, .9), (5, .8, .75)], 3, .46), 'low': bass(c, 37, glide, .56), 'choir': pad(c, 52, 71, 4, .42), 'boots': blades},
        'c': {'fiddle': t, 'harp': arp(c, 49, 68, [0, 1, 2, 3, 2, 1], 1, .46, 1.1), 'wind': pad(c, 52, 69, 3, .4), 'low': bass(c, 37, [(0, 5.6, 'r')], .5), 'icicles': line('r:4 a6:1, d7:1, | r:6 | r:4 f#6:1, b6:1, | r:6 | r:4 d7:1, a6:1, | r:6 | r:4 g6:1, d7:1, | r:6', .42, 8, 6)},
        'd': {'dulcimerTune': t, 'harp': six(c, 49, 69, [(0, 1.9, 1), (2, .9, .7), (3, 1.9, .9), (5, .9, .7)], 4, .48, .03), 'low': bass(c, 37, [(0, 1.8, 'r'), (3, 1.8, '5')], .6), 'choir': bars(pad(c, 52, 69, 3, .34), 3, 4, 7, 8, beats=6), 'boots': blades}}[q]
    return own | {'haul': chase(c), 'winch': chase(c), 'picks': drum, 'clink': flick, 'shiver': pad(c, 52, 69, 3, .5), 'glassSpark': arp(c, 76, 93, [0, 1, 2, 3, 4, 3, 2, 1, 2, 3, 2, 1], .5, .5, 2), 'harpSpark': arp(c, 62, 81, [3, 2, 1, 0, 1, 2], .5, .45, 2)}
song('enamel2', ice, bpm=150, beats=6, key=4, room='heights', form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'bells': ('musicbox', 'tune', 0, .1, .5, .32, {}), 'tower': ('tubular', 'tune', -9, -.15, .5, .5, {'hi': 6000}), 'bellsFar': ('crystal', 'tune', -10, -.45, .5, .7, {}), 'pipes': ('panflute', 'tune', 0, -.1, .4, .36, {}), 'fiddle': ('violin', 'tune', 0, -.12, .4, .4, {}), 'dulcimerTune': ('dulcimer', 'tune', 0, .12, .6, .3, {}), **BED,
    'haul': ('contrabass', 'fight', -8, 0, .5, .12, {'lo': 50, 'hi': 5000}), 'winch': ('dulcimer', 'fight', -9, 0, .4, .12, {}), 'picks': ('timpani', 'fight', -5, 0, .5, .2, {}), 'clink': ('kit', 'fight', -10, 0, .6, .2, {}), 'shiver': ('tremolo', 'fight', -10, 0, .6, .3, {}), **SPARK})
