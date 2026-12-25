"""Bridgeworks' two songs: a clarinet, a brass band and a great many things that tick (docs/boards/game/ART_AND_SOUND.md, "A region's music"). No region before
it has its band. The first is clockwork, and the only one so far in a major key: C, at 126, with a banjo for its gears. The second is the night shift: a slow hymn in B
minor and D over the cable's own clatter, which a fight sets galloping. Timmy's five notes begin each of them. What they do about a fight, a stop and a night is in moods.py."""
from songs import *
from others import page

# ================================================================ wound up
ch, tn = page('bridgeworks', {k: chords(v) for k, v in dict(a='C | Am | F | G7 | C | A7/C# | Dm7 G7 | C C7', b='F | C/E | Dm7 | G7 | Em7 | Am | D7 | G7sus4 G7', c='Am | E7/G# | Am/G | D/F# | F | C/E | Dm7 | C7sus4 C7', d='Dm | Am | E7 | Am | Dm | Am | D7 | G7 C7').items()}, {
    'a': line('g4:.5 c5:.5 d5:1.5 g5:.5! e5:1 | c5:.5 c5:.5 c5:.5 a4:.5 e5:1 r:1 | a4:.5 c5:.5 f5:1! f5:.5 e5:.5 c5:1 | d5:.5 d5:.5 d5:.5 b4:.5 g4:1 r:1 | g4:.5 c5:.5 d5:1.5 g5:.5! e5:1 | e5:.5 e5:.5 g5:.5 a5:1! g5:.5 e5:1 | f5:1 d5:1 b4:.5 d5:.5 f5:1 | e5:1.5 d5:.5 c5:1 r:1', .7, 8),
    'b': line('c5:.5 f5:.5 a5:1.5! g5:.5 f5:1 | g5:2 e5:1 c5:1 | d5:.5 f5:.5 a5:1.5 c6:.5! a5:1 | g5:2 d5:1 b4:1 | b4:.5 e5:.5 g5:1.5 b5:.5! g5:1 | a5:1.5 g5:.5 e5:1 c5:1 | d5:.5 f#5:.5 a5:1! c6:.5 a5:.5 f#5:1 | g5:2 f5:1 d5:1', .72, 8),
    'c': line('e4:1.5 a4:.5 c5:2 | b4:1.5 a4:.5 g#4:2 | a4:1 c5:1 e5:1.5! d5:.5 | a4:3 r:1 | f4:1 a4:1 c5:1.5! a4:.5 | g4:1 c5:1 e5:2 | d5:1 c5:.5 a4:.5 f4:1 a4:1 | f4:1 g4:1 bb4:1 r:1', .68, 8),
    'd': line('d5:.5 a4:.5 d5:.5 f5:1! e5:.5 d5:1 | c5:.5 e5:1 a4:.5 c5:1 r:1 | b4:.5 g#4:.5 b4:.5 e5:1! d5:.5 b4:1 | c5:.5 a4:1 e5:.5 c5:1 r:1 | f5:.5 d5:.5 f5:.5 a5:1! g5:.5 f5:1 | e5:.5 c5:1 a4:.5 e5:1 r:1 | f#5:.5 d5:.5 f#5:.5 a5:1! c6:.5 a5:1 | g5:.5 f5:1 d5:.5 e5:1 bb4:1', .7, 8)})
gears = [0, 2, 1, 2, 3, 2, 1, 2]; oompah = [(0, .8, 'r'), (2, .8, '5')]; marching = oompah + [(3.5, .4, 'w')]; offbeat = [(1, .35, 1), (3, .35, .9)]
ticking = beat({76: 'x.......o.......', 77: '....o.......o...', 75: '..-...-...-...-.'}, 7, .5) + late(beat({76: 'x.......o.......', 77: '....o.......o...', 75: '--------'}, 1, .5), 28)      # tick, tock, and once in eight bars somebody winds it
def engine(ch, v=.76): return [[at + i * .5, .4, near(r, 38) + (0, 0, 12, 0, 0, 12, 0, 10)[i % 8] if i % 8 != 4 else near(pcs[2], 40), v * (1.2 if i % 8 in (0, 3, 5) else .8)] for at, d, pcs, r, _ in ch for i in range(round(d * 2))]
press = beat({36: 'x.....x.x.....o.', 38: '....x..-....x.-o', 42: 'o.x.o.x.o.x.o.x.'}, 7, .8) + late(beat({36: 'x.....x.x...x.x.', 38: '....x..-x.x.xxxx', 42: 'o.x.o.x.'}, 1, .8), 28)
anvil = beat({56: '......x.......x.', 81: '....x.......o...', 37: 'x..x..x.x..x..x.'}, 8, .55)      # hammer, steel, and the next one along
def works(q):
    c = ch[q]; own = {
        'a': {'clarinet': tn['a'], 'far': soft(late(up(bars(tn['a'], 1, 5), 12), 1), .5), 'gears': arp(c, 52, 70, gears, .5, .46, 1.2), 'tuba': bass(c, 36, oompah, .66), 'horns': bars(pad(c, 50, 66, 3, .38), 5, 6, 7, 8), 'ticks': ticking},
        'b': {'cornet': tn['b'], 'clarinetUnder': soft(up(bars(tn['b'], 1, 2, 5, 6), -12), .8), 'gears': arp(c, 52, 71, gears, .5, .46, 1.2), 'chuff': comp(c, 52, 67, offbeat, 3, .5), 'tuba': bass(c, 36, marching, .7), 'horns': pad(c, 50, 67, 3, .42), 'ticks': ticking},
        'c': {'trombone': tn['c'], 'steel': arp(c, 60, 77, [0, 2, 1, 3], 1, .42, 1.8), 'horns': pad(c, 50, 64, 3, .38), 'tuba': bass(c, 36, [(0, 3.4, 'r')], .54), 'ticks': beat({76: 'o...............', 77: '........-.......'}, 8, .5)},
        'd': {'banjo': tn['d'], 'answer': line('r:4 | r:3 e4:.5 a4:.5 | r:4 | r:3 a4:.5 c5:.5 | r:4 | r:3 c5:.5 a4:.5 | r:4 | r:4', .55, 8), 'chuff': comp(c, 50, 66, [(1, .35, 1), (2.5, .3, .7), (3, .35, .9)], 3, .5), 'tuba': bass(c, 36, oompah, .7), 'horns': bars(pad(c, 50, 66, 3, .34), 3, 4, 7, 8), 'ticks': ticking}}[q]
    return own | {'engine': engine(c), 'engineLow': engine(c), 'stabs': comp(c, 55, 72, [(0, .3, .9), (1.5, .3, 1), (3, .25, .8)], 3, .62), 'press': press, 'anvil': anvil, 'under': pad(c, 43, 58, 2, .5), 'xyloSpark': arp(c, 72, 89, [0, 1, 2, 3, 2, 3, 1, 2], .25, .5, 1), 'steelSpark': arp(c, 67, 84, [3, 1, 2, 0], .5, .45, 1.6)}
BED = {'gears': ('banjo', 'bed', -9, -.35, .6, .2, {'lo': 160}), 'tuba': ('tuba', 'bed', -5, 0, .3, .16, {'short': True, 'hi': 3200}), 'horns': ('horn', 'bed', -11, .2, .9, .42, {'lo': 150}), 'chuff': ('trombone', 'bed', -11, .3, .5, .24, {'short': True, 'hi': 5000}), 'steel': ('vibes', 'bed', -9, .3, .8, .5, {}), 'ticks': ('kit', 'bed', -17, .35, .5, .3, {})}
FIGHT = {'engine': ('barisax', 'fight', -9, -.1, .5, .14, {'lo': 45, 'hi': 5000}), 'engineLow': ('contrabass', 'fight', -8, .1, .4, .1, {'lo': 45, 'hi': 3000}), 'stabs': ('brass', 'fight', -9, .2, .6, .22, {'short': True}), 'press': ('kit', 'fight', -5, 0, .6, .18, {'lo': 40}), 'anvil': ('kit', 'fight', -13, -.2, .6, .35, {}), 'under': ('trombone', 'fight', -12, 0, .6, .3, {'hi': 4000}),
    'xyloSpark': ('xylo', 'spark', -10, 0, .5, .3, {}), 'steelSpark': ('vibes', 'spark', -9, 0, .6, .45, {})}
song('bridgeworks', works, bpm=126, key=-5, room='bridgeworks', air=2.5, form=['a', 'b', 'cd', 'b'], mix={
    'clarinet': ('clarinet', 'tune', 0, .1, .4, .28, {}), 'far': ('steelbell', 'tune', -13, -.45, .5, .8, {}), 'cornet': ('trumpet', 'tune', 0, -.1, .4, .34, {'hi': 6500}), 'clarinetUnder': ('clarinet', 'tune', -6, .3, .4, .3, {}), 'trombone': ('trombone', 'tune', 0, -.1, .4, .42, {'hi': 6000}), 'banjo': ('banjo', 'tune', 0, .1, .5, .22, {}), 'answer': ('clarinet', 'tune', -4, -.3, .4, .34, {}), **BED, **FIGHT})

# ================================================================ the night shift
ch2, tn2 = page('bridgeworks2', {k: chords(v) for k, v in dict(a='Bm | G | D/F# | A | Bm | Em7 | C | F#7sus4 F#7', b='D | G/D | D | A | Bm | G | D/A A7 | D F#7', c='G | D/F# | Em7 | Bm | G | Gm6/Bb | D/A | A7sus4 A7', d='Bm | E7 | A | D | G | C#m7b5 | F#7 | A7').items()}, {
    'a': line('f#4:.5 b4:.5 c#5:1.5 f#5:.5! d5:1 | d5:1 b4:3 | a4:.5 d5:.5 e5:1.5 f#5:.5 d5:1 | c#5:3 r:1 | f#4:.5 b4:.5 c#5:1.5 f#5:.5! d5:1 | g5:1.5! f#5:.5 e5:1 b4:1 | c5:1 e5:1 g5:1.5 e5:.5 | c#5:1 b4:1 bb4:1 r:1', .66, 8),
    'b': line('d5:1 f#5:1 a5:1.5! g5:.5 | g5:2 d5:1 b4:1 | a4:1 d5:1 f#5:1.5 e5:.5 | e5:3 c#5:1 | d5:1 f#5:1 b5:1.5! a5:.5 | g5:1 b5:1 a5:1 g5:1 | f#5:1 d5:1 e5:1 c#5:1 | d5:2 c#5:1 bb4:1', .7, 8),
    'c': line('b3:2 d4:1 g4:1 | a4:2! f#4:1 d4:1 | g4:1 b4:1 d5:1.5! b4:.5 | f#4:3 r:1 | b4:1 a4:1 g4:1 d4:1 | bb4:2! g4:1 e4:1 | f#4:1 a4:1 d5:2 | d5:1 e5:1 c#5:1 r:1', .66, 8),
    'd': line('b4:.5 d5:.5 f#5:.5! d5:.5 b4:1 f#4:1 | g#4:.5 b4:.5 d5:1! e5:.5 d5:.5 b4:1 | a4:.5 c#5:.5 e5:.5! c#5:.5 a4:1 e5:1 | f#5:1.5 e5:.5 d5:1 r:1 | g4:.5 b4:.5 d5:.5! b4:.5 g5:1 f#5:1 | e5:.5 c#5:.5 g5:1! e5:.5 c#5:.5 b4:1 | bb4:.5 c#5:.5 e5:1! f#5:1 e5:1 | c#5:.5 e5:.5 g5:1 e5:1 r:1', .66, 8)})
clatter = beat({75: 'x.-x..-.o.-o..-.', 77: '........o.......', 37: '......-.......-.'}, 8, .42); sleeps = [(0, 1.9, 'r'), (2, 1.4, '5'), (3.5, .4, 'w')]      # wheels over a join, and over the next
def gallop(ch, v=.74): return [[at + b + k, .22, near(r, 38) + j, v * g] for at, d, _, r, _ in ch for b in range(round(d)) for k, j, g in ((0, 0, 1.2), (.5, 0, .7), (.75, 12 if b % 2 else 0, .9))]
hooves = beat({36: 'x...o...x...o.x.', 38: '--o-x-o---o-x-oo', 42: 'x.oox.oox.oox.oo'}, 7, .76) + late(beat({36: 'x...o...x.x.x.x.', 38: '--o-x-o-x.xxxxxx', 42: 'x.oox.oo'}, 1, .76), 28)
rivets = beat({56: '....x.......x.o.', 81: 'o.......x.......', 37: 'x.xxx.xxx.xxx.xx'}, 8, .5)
def shift(q):
    c = ch2[q]; t = tn2[q]; own = {
        'a': {'clarinet': t, 'far': soft(late(up(bars(t, 1, 5), 12), 1), .5), 'steel': arp(c, 57, 76, [0, 2, 3, 1], 1, .44, 2.2), 'low': bass(c, 35, [(0, 3.7, 'r')], .56), 'horns': bars(pad(c, 50, 66, 3, .4), 5, 6, 7, 8), 'ticks': clatter},
        'b': {'cornet': t, 'clarinetUnder': soft(up(t, -12), .8), 'choir': pad(c, 47, 64, 3, .5), 'horns': pad(c, 50, 67, 3, .4), 'gears': arp(c, 54, 71, [0, 1, 2, 3, 2, 1, 2, 1], .5, .44, 1.3), 'low': bass(c, 35, sleeps, .62), 'ticks': clatter},
        'c': {'trombone': t, 'steel': arp(c, 60, 78, [3, 2, 1, 0], 1, .42, 2.2), 'horns': pad(c, 50, 64, 3, .4), 'low': bass(c, 35, [(0, 3.7, 'r')], .54), 'drops': line('r:3 f#6:1, | r:4 | r:2 b5:1, g5:1, | r:4 | r:3 d6:1, | r:4 | r:2 a5:1, f#5:1, | r:4', .42, 8)},
        'd': {'mute': t, 'gears': arp(c, 54, 71, [0, 1, 2, 3, 2, 1, 2, 1], .5, .42, 1.3), 'chuff': comp(c, 50, 66, [(1, .4, 1), (2.5, .3, .6), (3, .4, .9)], 3, .46), 'low': bass(c, 35, sleeps, .62), 'horns': bars(pad(c, 50, 66, 3, .34), 3, 4, 7, 8), 'ticks': clatter}}[q]
    return own | {'engine': gallop(c), 'engineLow': gallop(c), 'stabs': comp(c, 55, 72, [(0, .35, 1), (1.75, .2, .7), (2, .35, .9), (3.5, .3, .8)], 3, .6), 'press': hooves, 'anvil': rivets, 'under': pad(c, 43, 58, 2, .5), 'xyloSpark': arp(c, 72, 89, [0, 2, 1, 3, 2, 1, 3, 2], .25, .5, 1), 'steelSpark': arp(c, 67, 84, [3, 1, 2, 0], .5, .45, 1.6)}
song('bridgeworks2', shift, bpm=88, key=-3, room='bridgeworks', air=2.5, form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'clarinet': ('clarinet', 'tune', 0, .1, .4, .36, {}), 'far': ('steelbell', 'tune', -13, -.45, .5, .8, {}), 'cornet': ('trumpet', 'tune', 0, -.1, .4, .42, {'hi': 6000}), 'clarinetUnder': ('clarinet', 'tune', -7, .3, .4, .34, {}), 'trombone': ('trombone', 'tune', 0, -.1, .4, .46, {'hi': 6000}), 'mute': ('mute', 'tune', 0, .12, .4, .36, {}),
    **BED, 'low': ('tuba', 'bed', -6, 0, .3, .22, {'hi': 2600}), 'choir': ('trombone', 'bed', -12, -.2, .8, .4, {'hi': 4500}), 'drops': ('vibes', 'bed', -13, .5, .6, .8, {}), **FIGHT})
