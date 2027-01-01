"""The Canals' two songs: a bandoneon, a plucked bass and water (docs/boards/game/ART_AND_SOUND.md, "A region's music"). Neither region before it has its band.
The first is a tango that walks, in C minor and E flat, and Juno whistles in the middle of it. The second is rowed: a boat song in bars of six, in F minor
and A flat, which a fight turns into a tarantella. Timmy's five notes begin each of them. What they do about a fight, a stop and a night is in moods.py."""
from songs import *
from others import page
from heights import six

# ================================================================ along the quay
ch, tn = page('canals', {k: chords(v) for k, v in dict(a='Cm | Ab | Fm | G7 | Cm | Ab | Dm7b5 | G7sus4 G7', b='Eb | Eb/G | Ab | Bb7 | Cm | Fm | Bb7sus4 Bb7 | Eb G7', c='Abmaj7 | Gm7 | Fm7 | Eb | Db | Ab/C | Dm7b5 | G7', d='Fm | Cm | G7 | Cm | Fm | Cm | D7 | G7').items()}, {
    'a': line('r:.5 g4:.5 c5:.5 d5:1 g5:.5! eb5:1 | c5:2 r:.5 eb5:.5 d5:.5 c5:.5 | r:.5 c5:.5 f5:.5 ab5:1! g5:.5 f5:1 | d5:2.5 b4:.5 g4:1 | r:.5 g4:.5 c5:.5 d5:1 g5:.5! eb5:1 | ab5:1.5! g5:.5 eb5:1 c5:1 | ab4:.5 c5:.5 d5:.5 f5:1 ab5:.5 f5:1 | g5:1 f5:.5 d5:.5 b4:1 r:1', .7, 8),
    'b': line('bb4:.5 eb5:.5 f5:1.5 bb5:.5! g5:1 | g5:.5 f5:.5 eb5:1 bb4:1 eb5:1 | c5:.5 eb5:.5 ab5:1.5! g5:.5 f5:1 | f5:2 d5:1 bb4:1 | c5:.5 eb5:.5 g5:1.5 c6:.5! bb5:1 | ab5:1 f5:.5 ab5:.5 c6:1! ab5:1 | bb5:1 ab5:.5 f5:.5 d5:1 f5:1 | eb5:2 d5:1 b4:1', .72, 8),
    'c': line('c5:1.5 ab4:.5 eb4:2 | d5:1.5 bb4:.5 g4:2 | ab4:1 c5:1 eb5:1.5! c5:.5 | bb4:3 r:1 | f4:1 ab4:1 db5:1.5! c5:.5 | eb5:2 c5:1 ab4:1 | d5:1 c5:.5 ab4:.5 f4:1 ab4:1 | g4:1 b4:1 d5:1 r:1', .7, 8),
    'd': line('c5:.5 f5:.5 ab5:.5! g5:.5 f5:.5 c5:.5 ab4:1 | g4:.5 c5:.5 eb5:.5 d5:.5 c5:1 r:1 | b4:.5 d5:.5 f5:.5! d5:.5 g5:1 f5:1 | eb5:.5 d5:.5 c5:.5 d5:.5 eb5:1 r:1 | f5:.5 g5:.5 ab5:.5! g5:.5 f5:.5 ab5:.5 c6:1 | g5:.5 f5:.5 eb5:.5 d5:.5 c5:1 g5:1 | f#5:.5 a5:.5 c6:1! a5:.5 f#5:.5 d5:1 | b4:.5 d5:.5 g5:1! f5:1 r:1', .68, 8)})
habanera = [(0, 1.3, 'r'), (1.5, .4, '5'), (2, .9, '8'), (3, .9, '5')]; lap = [0, None, 2, 1, None, 3, 2, None]
soles = beat({85: '......o.o.......', 70: '-...o...-...o.-.'}, 8, .4)
def tango(ch, about, v=.8): return [[at + b, l, near(r, about) + k, v * g] for at, d, _, r, _ in ch for b, l, g in ((0, .9, 1), (1.5, .4, .85), (2, .4, .6), (3, .45, .95), (3.5, .4, .7)) if b < d for k in (0, 12)]      # three, three and two, and a push into the next bar
thud = beat({36: 'x.....o.....x...', 43: '....-.......-.oo'}, 8, .8); clack = beat({85: 'x..xo.x.x..xo.xo', 76: '....x.......x...', 54: '..o...o...o...o.'}, 8, .5)
def quay(q):
    c = ch[q]; own = {
        'a': {'squeeze': tn['a'], 'far': soft(late(up(bars(tn['a'], 1, 3, 5), 12), .5), .5), 'ripples': arp(c, 60, 79, lap, .5, .44, 2.4), 'low': bass(c, 38, habanera, .6), 'reeds': bars(pad(c, 51, 67, 3, .36), 5, 6, 7, 8), 'soles': soles},
        'b': {'squeeze': tn['b'], 'strings': soft(up(tn['b'], -12), .8), 'ripples': arp(c, 60, 80, lap, .5, .46, 2.4), 'strum': comp(c, 53, 69, [(1, .5, .8), (1.5, .4, .55), (3, .5, .85), (3.5, .4, .5)], 3, .5, .025), 'low': bass(c, 38, habanera, .64), 'reeds': pad(c, 51, 69, 4, .4), 'soles': soles},
        'c': {'whistle': up(tn['c'], 12), 'ripples': arp(c, 55, 74, [0, 2, 1, 3], 1, .44, 1.6), 'reeds': pad(c, 51, 66, 3, .4), 'low': bass(c, 38, [(0, 3.7, 'r')], .54), 'drops': line('r:2 eb6:.5, bb6:.5, r:1 | r:4 | r:3 g6:.5, f6:.5, | r:4 | r:2 ab6:.5, f6:.5, r:1 | r:4 | r:3 f6:.5, d6:.5, | r:4', .42, 8)},
        'd': {'mandolin': tn['d'], 'ripples': arp(c, 60, 77, lap, .5, .32, 2), 'strum': comp(c, 50, 67, [(0, 1.3, 1), (1.5, .4, .7), (2, .9, .8), (3, .9, .9)], 3, .34, .03), 'low': bass(c, 38, habanera, .66), 'reeds': bars(pad(c, 51, 67, 3, .34), 3, 4, 7, 8), 'soles': soles}}[q]
    return own | {'stomp': tango(c, 34), 'stabs': comp(c, 55, 70, [(0, .3, .9), (1.5, .3, 1), (3, .3, .95), (3.5, .25, .6)], 3, .6), 'thud': thud, 'clack': clack, 'under': pad(c, 43, 58, 2, .5), 'mandoSpark': arp(c, 67, 86, [0, 1, 2, 3, 2, 1, 3, 2], .25, .5, 1.2), 'rippleSpark': arp(c, 74, 91, [3, 2, 1, 0], .25, .45, 2)}
BED = {'ripples': ('epiano', 'bed', -6, .28, .9, .45, {'lo': 200}), 'strum': ('mandolin', 'bed', -9, -.4, .6, .25, {}), 'low': ('bass', 'bed', -4, 0, .3, .14, {'hi': 3200}), 'reeds': ('harmonium', 'bed', -12, 0, 1, .45, {'lo': 170, 'hi': 5200}), 'strings': ('viola', 'bed', -10, -.2, .7, .4, {'lo': 170}), 'drops': ('epiano', 'bed', -14, .5, .6, .8, {}), 'soles': ('kit', 'bed', -18, -.3, .5, .35, {})}
FIGHT = {'stomp': ('piano', 'fight', -5, -.1, .6, .14, {'lo': 45, 'hi': 5500}), 'stabs': ('bandoneon', 'fight', -9, .2, .5, .16, {'short': True}), 'thud': ('taiko', 'fight', -6, 0, .5, .2, {'keys': {36: 38, 43: 45}}), 'clack': ('kit', 'fight', -11, .1, .6, .25, {}), 'under': ('cello', 'fight', -10, 0, .6, .3, {}), 'mandoSpark': ('mandolin', 'spark', -9, 0, .5, .3, {}), 'rippleSpark': ('epiano', 'spark', -9, 0, .5, .45, {})}
song('canals', quay, bpm=116, key=-2, room='canals', form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'squeeze': ('bandoneon', 'tune', 0, .1, .5, .3, {'hi': 9000}), 'far': ('mandolin', 'tune', -12, -.45, .5, .8, {}), 'whistle': ('whistle', 'tune', 0, -.1, .4, .5, {}), 'mandolin': ('mandolin', 'tune', 0, .12, .5, .28, {}), **BED, **FIGHT})

# ================================================================ rowed
ch2, tn2 = page('canals2', {k: chords(v, 6) for k, v in dict(a='Fm | Fm/Ab | Bbm6 | Fm | Db | Ab/C | Bbm7 | C7', b='Ab | Db/Ab | Ab | Eb7 | Fm | Db | Bbm7 Eb7 | Ab C7', c='Dbmaj7 | Cm7 | Bbm7 | Ab | Gb | Db/F | Gm7b5 | C7', d='Bbm | Fm | C7 | Fm | Bbm | Fm | G7 | C7').items()}, {k: line(v, .68, 8, 6) for k, v in dict(
    a='c5:1 f5:1 g5:1 c6:2! ab5:1 | ab5:3 f5:2 c5:1 | db5:2 f5:1 bb5:2! g5:1 | ab5:2 g5:1 f5:2 r:1 | f5:2 ab5:1 db6:2! c6:1 | c6:2 ab5:1 eb5:3 | db5:1 f5:1 ab5:1 bb5:2 ab5:1 | g5:2 e5:1 c5:2 r:1',
    b='eb5:1 ab5:1 bb5:1 eb6:2! c6:1 | db6:2 ab5:1 f5:2 ab5:1 | c6:2 bb5:1 ab5:2 eb5:1 | bb5:3 g5:2 r:1 | c5:1 f5:1 ab5:1 c6:2! ab5:1 | ab5:2 f5:1 db5:2 f5:1 | bb5:2 ab5:1 g5:2 bb5:1 | ab5:3 g5:2 e5:1',
    c='f4:2 ab4:1 c5:3 | eb5:2 c5:1 g4:3 | f4:1 bb4:1 db5:1 f5:2! db5:1 | c5:4 r:2 | bb4:2 db5:1 gb5:2! f5:1 | ab4:1 db5:1 f5:1 ab5:3 | g5:2 f5:1 db5:2 bb4:1 | c5:2 e5:1 g5:2 r:1',
    d='f5:1 bb5:1 db6:1! c6:1 bb5:1 f5:1 | ab5:1 g5:1 f5:1 c5:2 r:1 | e5:1 g5:1 bb5:1! g5:1 c6:1 bb5:1 | ab5:2 c6:1 f5:2 r:1 | db6:1! c6:1 bb5:1 f5:2 bb5:1 | c6:1 ab5:1 f5:1 ab5:2 c5:1 | b4:1 d5:1 g5:1 b5:2! g5:1 | g5:1 e5:1 c5:1 bb4:2 r:1').items()})
swell = [0, 1, 2, 3, 2, 1]; oars = [(0, 2.8, 'r'), (3, 1.8, '5'), (5, .9, '8')]; pull = beat({70: '-...o.......-...o.......', 82: '............o...........'}, 12, .42)      # a pull, and the water off the blade
def stamp(ch, v=.8): return [[at + i, .8 if i % 3 == 0 else .4, near(r if i < 3 else pcs[2], 36) + k, v * (1 if i == 0 else .86 if i == 3 else .55)] for at, d, pcs, r, _ in ch for i in (0, 2, 3, 5) if i < d for k in (0, 12)]
skin = beat({36: 'x.......o...x.........o.', 43: '....o.........o...o...o.'}, 12, .78); tamb = beat({54: 'x.-.o.x.-.o.x.-.o.x.-.oo', 85: 'x.....x.....x...x...x...'}, 12, .5)
def rowed(q):
    c = ch2[q]; t = tn2[q]; own = {
        'a': {'oboe': t, 'ripples': arp(c, 58, 77, swell, 1, .46, 1.5), 'low': bass(c, 37, [(0, 4.6, 'r'), (5, .9, '5')], .54), 'reeds': bars(pad(c, 51, 67, 3, .36), 5, 6, 7, 8, beats=6), 'soles': pull},
        'b': {'squeeze': t, 'strings': soft(up(t, -12), .8), 'ripples': arp(c, 58, 79, swell, 1, .46, 1.5), 'strum': six(c, 53, 69, [(1, .8, .8), (2, .8, .65), (4, .8, .85), (5, .8, .65)], 3, .46, .03), 'low': bass(c, 37, oars, .6), 'reeds': pad(c, 51, 69, 4, .4), 'soles': pull},
        'c': {'mute': t, 'ripples': arp(c, 55, 74, [0, None, 2, 1, None, 3], 1, .44, 1.3), 'reeds': pad(c, 51, 66, 3, .4), 'low': bass(c, 37, [(0, 5.6, 'r')], .54), 'drops': line('r:4 ab6:1, eb6:1, | r:6 | r:4 f6:1, db6:1, | r:6 | r:4 db6:1, bb6:1, | r:6 | r:4 bb6:1, f6:1, | r:6', .42, 8, 6)},
        'd': {'mandolin': t, 'ripples': arp(c, 58, 77, swell, 1, .34, 1.4), 'strum': six(c, 50, 67, [(0, 1.9, 1), (2, .9, .65), (3, 1.9, .9), (5, .9, .65)], 3, .34, .03), 'low': bass(c, 37, oars, .62), 'reeds': bars(pad(c, 51, 67, 3, .34), 3, 4, 7, 8, beats=6), 'soles': pull}}[q]
    return own | {'stomp': stamp(c), 'stabs': six(c, 55, 70, [(1, .3, .8), (2, .3, .65), (4, .3, .9), (5, .3, .7)], 3, .6), 'thud': skin, 'clack': tamb, 'under': pad(c, 43, 58, 2, .5), 'mandoSpark': arp(c, 67, 86, [0, 1, 2, 3, 2, 1], .5, .5, 1.2), 'rippleSpark': arp(c, 74, 91, [3, 2, 1, 0, 1, 2], .5, .45, 2)}
song('canals2', rowed, bpm=138, beats=6, key=3, room='canals', form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'oboe': ('oboe', 'tune', 0, .1, .4, .4, {}), 'squeeze': ('bandoneon', 'tune', 0, -.1, .5, .3, {'hi': 9000}), 'mute': ('mute', 'tune', 0, -.12, .4, .42, {}), 'mandolin': ('mandolin', 'tune', 0, .12, .5, .28, {}), **BED, **FIGHT})
