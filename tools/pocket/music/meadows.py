"""Papilla Meadows' two songs: a flute, a marimba and frogs (docs/boards/game/ART_AND_SOUND.md, "A region's music"). Blown bottles hum under both of them, because
the mushrooms do. The first strolls, in E major at 102, with a long step and a short one. The second is a waltz by the moon, in D flat, in six, which a fight turns into
the frogs' own dance. Timmy's five notes begin each of them. What they do about a fight, a stop and a night is in moods.py."""
from songs import *
from others import page
from heights import six

# ================================================================ soft underfoot
ch, tn = page('papilla', {k: chords(v) for k, v in dict(a='E | C#m7 | A | B7sus4 B7 | E | G#m | F#m7 B7 | E B7', b='A | E/G# | F#m7 | B | C#m | A | F#m7 B7 | E', c='C#m | G#m | A | E | F#m | C#m/E | D | B7sus4 B7', d='A | B | G#m7 | C#m | A | B | E | F#m7 B7').items()}, {
    'a': line('b4:.5 e5:.5 f#5:1.5 b5:.5! g#5:1 | e5:1 g#5:.5 e5:.5 c#5:2 | c#5:.5 e5:.5 a5:1.5! g#5:.5 e5:1 | f#5:3 r:1 | b4:.5 e5:.5 f#5:1.5 b5:.5! g#5:1 | d#5:1 g#5:.5 a#5:.5 b5:1! g#5:1 | a5:1 f#5:1 d#5:.5 f#5:.5 a5:1 | g#5:1.5 f#5:.5 d#5:1 r:1', .7, 8),
    'b': line('c#5:.5 e5:.5 a5:1! b5:.5 a5:.5 e5:1 | g#5:1.5 e5:.5 b4:2 | a4:.5 c#5:.5 f#5:1! g#5:.5 a5:.5 e5:1 | d#5:2 f#5:1 b5:1 | c#6:1.5! b5:.5 g#5:1 e5:1 | c#5:.5 e5:.5 a5:1 c#6:1 a5:1 | a5:1 g#5:.5 f#5:.5 d#5:1 f#5:1 | e5:3 r:1', .72, 8),
    'c': line('e4:1.5 g#4:.5 c#5:2 | b4:1.5 g#4:.5 d#4:2 | c#4:1 e4:1 a4:1.5! b4:.5 | g#4:3 r:1 | f#4:1 a4:1 c#5:1.5! a4:.5 | g#4:1.5 e4:.5 c#4:2 | d4:1 f#4:1 a4:1.5 f#4:.5 | e4:1 f#4:1 d#4:1 r:1', .68, 8),
    'd': line('e5:.5 c#5:.5 a4:.5 c#5:.5 e5:1! a5:1 | f#5:.5 d#5:.5 b4:.5 d#5:.5 f#5:1 r:1 | g#5:.5 f#5:.5 d#5:.5 b4:.5 d#5:1! g#5:1 | e5:.5 c#5:.5 g#4:1 c#5:1 r:1 | a5:.5 e5:.5 c#5:.5 e5:.5 a5:1! c#6:1 | b5:.5 f#5:.5 d#5:.5 f#5:.5 b5:1 r:1 | g#5:.5 b5:.5 e5:.5 g#5:.5 b5:1! e5:1 | a5:.5 f#5:.5 c#5:1 d#5:1 r:1', .7, 8)})
hop = [0, 2, 1, 3, 2, 1, 3, 1]; stroll = [(0, 1.4, 'r'), (1.5, .4, '5'), (2, 1.4, '5'), (3.5, .4, 'w')]; soles = [(0, 1.6, 'r'), (2.5, 1.2, '5')]
grass = beat({70: '--o---o---o---o-', 76: '................'}, 8, .36)
frogs = beat({73: '..........o.o...', 74: '................'}, 8, .5) + [[at, .5, k, v] for at, k, v in ((3, 74, .5), (7.5, 78, .42), (11, 74, .42), (15, 79, .5), (15.5, 78, .4), (19, 74, .5), (23.5, 78, .42), (27, 74, .42), (30.5, 78, .4), (31, 79, .52))]      # one asks, another says yes, and they have done this before
def roots(ch, v=.74): return [[at + i * .5, .36, near(r, 40) + (0, 0, 12, 7, 0, 12, 0, 7)[i % 8], v * (1.2 if i % 8 in (0, 3, 6) else .76)] for at, d, _, r, _ in ch for i in range(round(d * 2))]      # something growing along under the ground
hands = beat({36: 'x.......x.....x.', 64: 'x.....x...x.....', 63: '..o.x...o.....x.', 60: '....o.o.....o.oo', 70: 'o-x-o-x-o-x-o-x-'}, 7, .78) + late(beat({36: 'x.....x.x.x.....', 64: 'x..x..x...x.x.x.', 63: '..o.x...x.x.....', 60: '....oooo..oo.xxx'}, 1, .78), 28)
chorus = beat({73: 'x.oox.oox.oox.oo', 78: '......x.......x.', 79: '............x...'}, 8, .5)
def stroller(q):
    c = ch[q]; own = {
        'a': {'flute': tn['a'], 'far': soft(late(bars(tn['a'], 1, 5), 4), .5), 'marimba': arp(c, 52, 71, hop, .5, .5, 1.1), 'low': bass(c, 38, soles, .6), 'bottles': bars(pad(c, 50, 66, 3, .4), 5, 6, 7, 8), 'grass': grass, 'frogs': frogs},
        'b': {'recorder': tn['b'], 'fluteUnder': soft(up(bars(tn['b'], 1, 3, 5, 6), -12), .8), 'marimba': arp(c, 52, 73, hop, .5, .52, 1.1), 'low': bass(c, 38, stroll, .66), 'bottles': pad(c, 50, 67, 3, .44), 'dew': line('r:4 | r:3 b6:.5, e6:.5, | r:4 | r:3 f#6:.5, b6:.5, | r:4 | r:3 a6:1, | r:4 | r:4', .4, 8), 'grass': grass, 'frogs': frogs},
        'c': {'viola': tn['c'], 'koto': arp(c, 57, 76, [0, 2, 3, 1], 1, .46, 1.05), 'bottles': pad(c, 50, 64, 3, .42), 'low': bass(c, 38, [(0, 3.6, 'r')], .54), 'dew': line('r:3 g#6:.5, e6:.5, | r:4 | r:3 c#7:1, | r:4 | r:3 a6:.5, f#6:.5, | r:4 | r:3 d7:1, | r:4', .4, 8), 'frogs': bars(frogs, 1, 4, 8)},
        'd': {'marimbaTune': tn['d'], 'reply': line('r:4 | r:3 b4:.5 f#5:.5 | r:4 | r:3 e5:.5 g#5:.5 | r:4 | r:3 d#5:.5 b5:.5 | r:4 | r:4', .55, 8), 'pluck': comp(c, 52, 68, [(0, .6, 1), (1.5, .4, .7), (2.5, .4, .8)], 3, .5, .02), 'low': bass(c, 38, stroll, .66), 'bottles': bars(pad(c, 50, 66, 3, .36), 3, 4, 7, 8), 'grass': grass, 'frogs': frogs}}[q]
    return own | {'roots': roots(c), 'rootsHigh': up(roots(c), 12), 'nips': comp(c, 55, 72, [(0, .3, 1), (1.5, .3, .85), (3.5, .3, .9)], 3, .62), 'hands': hands, 'chorus': chorus, 'swell': pad(c, 45, 60, 2, .5), 'thumbs': arp(c, 72, 89, [0, 2, 1, 3, 2, 4, 1, 3], .25, .5, 1), 'kotoSpark': arp(c, 64, 83, [3, 1, 2, 0], .5, .48, 1.6)}
BED = {'marimba': ('marimba', 'bed', -5, -.3, .8, .24, {}), 'low': ('bass', 'bed', -6, 0, .3, .14, {'hi': 3000}), 'bottles': ('bottle', 'bed', -11, .15, 1, .45, {'lo': 150}), 'koto': ('koto', 'bed', -7, .3, .6, .4, {}), 'pluck': ('koto', 'bed', -8, .3, .6, .3, {}), 'dew': ('glock', 'bed', -17, .5, .6, .7, {}), 'grass': ('kit', 'bed', -20, .35, .5, .3, {}), 'frogs': ('kit', 'bed', -17, -.45, .6, .45, {})}
FIGHT = {'roots': ('contrabass', 'fight', -7, 0, .4, .1, {'lo': 45, 'hi': 3200, 'short': True}), 'rootsHigh': ('marimba', 'fight', -8, -.15, .5, .14, {}), 'nips': ('pizz', 'fight', -8, .25, .6, .2, {}), 'hands': ('kit', 'fight', -5, 0, .7, .18, {'lo': 40}), 'chorus': ('kit', 'fight', -13, -.4, .6, .3, {}), 'swell': ('bassoon', 'fight', -12, .1, .6, .3, {'hi': 4000}),
    'thumbs': ('kalimba', 'spark', -9, 0, .5, .3, {}), 'kotoSpark': ('koto', 'spark', -10, 0, .6, .35, {})}
song('papilla', stroller, bpm=102, key=-1, room='papilla', swing=.5, air=3, form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'flute': ('flute', 'tune', 0, .1, .4, .32, {}), 'far': ('panflute', 'tune', -11, -.5, .5, .8, {}), 'recorder': ('recorder', 'tune', 0, -.1, .4, .34, {}), 'fluteUnder': ('flute', 'tune', -6, .3, .4, .32, {}), 'viola': ('viola', 'tune', 0, -.12, .4, .4, {}), 'marimbaTune': ('marimba', 'tune', 0, .1, .5, .24, {}), 'reply': ('flute', 'tune', -4, -.35, .4, .4, {}), **BED, **FIGHT})

# ================================================================ the moon's out
ch2, tn2 = page('papilla2', {k: chords(v, 6) for k, v in dict(a='Db | Bbm | Gb | Ab7 | Db | Fm | Ebm7 | Ab7sus4 Ab7', b='Gb | Db/F | Ebm7 | Bbm | Gb | Ab | Db/F Gb | Ab7', c='Bbm | Fm | Gb | Db | Ebm | Bbm/Db | B | Ab7sus4 Ab7', d='Db | Ab/C | Bbm | Gb | Db/F | Ebm7 | Ab7 | Db Ab7').items()}, {k: line(v, .68, 8, 6) for k, v in dict(
    a='ab4:1 db5:1 eb5:1 ab5:2! f5:1 | db5:3 f5:2 db5:1 | bb4:1 db5:1 gb5:1 bb5:2! ab5:1 | eb5:4 r:2 | ab4:1 db5:1 eb5:1 ab5:2! f5:1 | c5:2 f5:1 ab5:2 f5:1 | gb5:2 eb5:1 bb4:2 eb5:1 | db5:3 c5:2 r:1',
    b='bb4:1 db5:1 gb5:2! f5:1 db5:1 | ab5:3 f5:2 db5:1 | eb5:1 gb5:1 bb5:2! ab5:1 gb5:1 | f5:4 db5:2 | bb5:2! ab5:1 gb5:2 db5:1 | c5:1 eb5:1 ab5:2 c6:1! ab5:1 | f5:2 ab5:1 bb5:2 gb5:1 | ab5:3 gb5:2 eb5:1',
    c='f4:2 bb4:1 db5:3 | c5:2 ab4:1 f4:3 | gb4:1 bb4:1 db5:2! bb4:1 gb4:1 | ab4:4 r:2 | eb4:1 gb4:1 bb4:2! gb4:2 | db5:2 bb4:1 f4:3 | eb4:1 gb4:1 b4:2! eb5:2 | db5:3 c5:2 r:1',
    d='f5:1 ab5:1 db6:1! ab5:1 f5:1 db5:1 | eb5:2 ab5:1 c5:2 r:1 | db5:1 f5:1 bb5:1! f5:1 db5:1 bb4:1 | gb5:2 bb5:1 db5:2 r:1 | ab5:1 f5:1 db5:1 ab4:2! db5:1 | gb5:1 bb5:1 eb5:2 gb5:2 | c5:1 eb5:1 gb5:1 ab5:2! gb5:1 | f5:3 eb5:2 r:1').items()})
turn = [0, 2, 3, 1, 2, 3]; sway = [(0, 2.6, 'r'), (3, 2.4, '5')]; pahs = [(1, .7, .9), (2, .7, .7), (4, .7, .85), (5, .7, .65)]
pond = [[at, .5, k, v] for at, k, v in ((5, 74, .5), (10.5, 78, .4), (11, 78, .4), (17, 74, .42), (22, 79, .5), (23, 78, .4), (29, 74, .5), (34.5, 78, .4), (35, 78, .4), (41, 74, .42), (46, 78, .4), (47, 79, .5))]
stars = beat({81: '........................' '........o...............', 70: '....-...-.......-...-...' '....-...-.......-...-...'}, 12, .4)
def jig(ch, v=.72): return [[at + i * .5, .34, near(r, 40) + (0, 12, 7, 0, 12, 7, 0, 7, 12, 0, 12, 7)[i % 12], v * (1.22 if i % 3 == 0 else .74)] for at, d, _, r, _ in ch for i in range(round(d * 2))]      # four quick threes where the waltz has two slow ones
dance = beat({36: 'x.....x.....x.....x.....', 64: 'x.......x...x.......x.x.', 63: '....o.x.........o.x.....', 60: '..o.....o.o...o.....o.oo', 70: 'x.o.o.x.o.o.x.o.o.x.o.o.'}, 12, .74)
jumps = beat({73: 'x.o.o.x.o.o.x.o.o.x.o.o.', 78: '..........x...........x.', 79: '......x.................'}, 12, .5)
def waltz(q):
    c = ch2[q]; t = tn2[q]; own = {
        'a': {'panflute': t, 'far': soft(late(up(bars(t, 1, 5, beats=6), 12), 3), .5), 'marimba': arp(c, 51, 70, turn, 1, .48, 1.4), 'low': bass(c, 37, [(0, 5.4, 'r')], .56), 'bottles': bars(pad(c, 49, 65, 3, .4), 5, 6, 7, 8, beats=6), 'stars': stars, 'frogs': pond},
        'b': {'flute': t, 'violaUnder': soft(up(bars(t, 1, 2, 3, 5, 6, beats=6), -12), .8), 'pahs': six(c, 54, 70, pahs, 3, .5), 'marimba': arp(c, 51, 72, turn, 1, .42, 1.4), 'low': bass(c, 37, sway, .64), 'bottles': pad(c, 49, 66, 3, .44), 'stars': stars, 'frogs': pond},
        'c': {'viola': t, 'koto': arp(c, 56, 75, [3, 2, 1], 2, .46, 1), 'bottles': pad(c, 49, 63, 3, .44), 'low': bass(c, 37, [(0, 5.4, 'r')], .54), 'dew': line('r:6 | r:4 c7:1, ab6:1, | r:6 | r:4 f6:1, ab6:1, | r:6 | r:4 bb6:1, f6:1, | r:6 | r:6', .4, 8, 6), 'frogs': bars(pond, 2, 4, 8, beats=6)},
        'd': {'marimbaTune': t, 'pahs': six(c, 54, 69, pahs, 3, .46), 'low': bass(c, 37, sway, .64), 'bottles': bars(pad(c, 49, 65, 3, .38), 3, 4, 7, 8, beats=6), 'reply': line('r:6 | r:5 ab4:1 | db5:2 r:4 | r:5 db5:1 | f5:2 r:4 | r:6 | r:6 | r:6', .5, 8, 6), 'stars': stars, 'frogs': pond}}[q]
    return own | {'roots': jig(c), 'rootsHigh': up(jig(c), 12), 'nips': six(c, 55, 72, [(0, .3, 1), (1.5, .3, .8), (3, .3, .95), (4.5, .3, .8)], 3, .6), 'hands': dance, 'chorus': jumps, 'swell': pad(c, 44, 59, 2, .5), 'thumbs': arp(c, 72, 89, [0, 2, 1, 3, 2, 4], .5, .5, 1), 'kotoSpark': arp(c, 64, 83, [3, 1, 2, 0, 2, 1], .5, .46, 1.4)}
song('papilla2', waltz, bpm=136, beats=6, key=-4, room='papilla', air=3, form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'panflute': ('panflute', 'tune', 0, .1, .4, .38, {}), 'far': ('glock', 'tune', -14, -.5, .5, .8, {}), 'flute': ('flute', 'tune', 0, -.1, .4, .36, {}), 'violaUnder': ('viola', 'tune', -7, .3, .4, .36, {}), 'viola': ('viola', 'tune', 0, -.12, .4, .42, {}), 'marimbaTune': ('marimba', 'tune', 0, .1, .5, .3, {}), 'reply': ('panflute', 'tune', -5, -.35, .4, .5, {}),
    **BED, 'pahs': ('koto', 'bed', -8, .3, .6, .3, {}), 'stars': ('kit', 'bed', -21, .4, .5, .5, {}), **FIGHT})
