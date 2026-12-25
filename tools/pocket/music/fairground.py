"""The Night Fair's two songs: a calliope, a music box and a fairground organ (docs/boards/game/ART_AND_SOUND.md, "A region's music"). The first is the carousel, a waltz in A that goes round at 162. The second is the show at
eight, in C sharp minor at 132, on its toes, and off at a gallop when there's a fight. **What goes backward:** until the first of Pip's nights is won, the calliope in the bed has Timmy's five notes the wrong way round, and
so have the bulbs, really backward, each note swelling up out of nowhere and stopping dead (`flip`, render.py). After it they're the same notes, forward. The tunes never play the five themselves, so nobody has heard them
right before that, but for eight in a row. What the songs do about a fight, a stop and a night is in moods.py."""
from songs import *
from others import page
from heights import six
def retro(notes, span):
    """The same notes the other way round, a span of beats at a time."""
    return sorted([(a // span) * span + span - (a % span) - d, d, p, v] for a, d, p, v in notes)

# ================================================================ the carousel
ch, tn = page('fair', {k: chords(v, 6) for k, v in dict(a='A | A | B7 | E7 | A | A7 | D Dm | A E7', b='D | D | A | F#7 | Bm | E7 | A F#7 | B7 E7', c='F#m | F#m | C#7 | F#m | D | A/C# | B7 | E7', d='A | C#7 | F#m | D | A/E | F#7 | B7 | E7').items()}, {k: line(v, .7, 8, 6) for k, v in dict(
    a='c#5:2 e5:1 a5:2! g#5:1 | f#5:2 e5:1 c#5:3 | d#5:2 f#5:1 a5:2! f#5:1 | g#5:2 e5:1 b4:3 | c#5:2 e5:1 a5:2! b5:1 | c#6:2 b5:1 g5:3 | f#5:1 a5:1 d6:1! f5:1 a5:1 d6:1 | c#6:2 a5:1 g#5:1 b4:1 r:1',
    b='d5:1 f#5:1 a5:1 d6:2! c#6:1 | b5:2 a5:1 f#5:3 | e5:1 a5:1 c#6:1 e6:2! d6:1 | c#6:2 a#5:1 f#5:3 | b5:1 d6:1 f#6:1! e6:1 d6:1 b5:1 | g#5:1 b5:1 d6:1! c#6:1 b5:1 g#5:1 | a5:2 c#6:1 a#5:2 c#6:1 | b5:1 a5:1 f#5:1 g#5:2 r:1',
    c='c#5:1 f#5:2 a5:3 | g#5:1 f#5:2 r:3 | c#5:1 f5:2 b5:3 | a5:3 f#5:1 r:2 | d5:1 f#5:2 a5:3 | c#6:1! a5:2 e5:3 | d#5:1 f#5:2 a5:2 f#5:1 | g#5:3 e5:1 d5:1 b4:1',
    d='a5:.5 b5:.5 c#6:1 e6:1! c#6:1 a5:1 e5:1 | f5:.5 g#5:.5 b5:1 c#6:1! b5:1 g#5:1 f5:1 | f#5:.5 g#5:.5 a5:1 c#6:1 f#6:2! c#6:1 | d6:1 a5:1 f#5:1 d6:1 c#6:1 b5:1 | c#6:.5 d6:.5 e6:1! c#6:1 a5:1 c#6:1 e5:1 | e5:1 f#5:1 a#5:1 c#6:2! a#5:1 | b5:.5 c#6:.5 d#6:1 b5:1 a5:1 f#5:1 a5:1 | g#5:1 b5:1 e6:1! d6:1 b5:1 g#5:1').items()})
def five(at, k=0, v=.72): return [[at + a, d, p + k, v * l] for a, d, p, l in ((0, 1, 76, .9), (1, 1, 81, .95), (2, 2, 83, 1), (4, 1, 88, .95), (5, 5, 85, 1))]      # his, in A, over two bars of the waltz
CALLS = {'a': five(0), 'b': five(12), 'c': five(0, -12)}      # over bars they sit well in whichever way round they go
pahs = [(1, .5, .9), (2, .5, .7), (4, .5, .85), (5, .5, .65)]; feet = [(0, 1.1, 'r'), (3, 1.1, '5')]
drum = beat({36: 'x...........o...........', 42: '....-...-.......-...-...', 44: '....o...o.......o...o...'}, 12, .5)
def gallop(ch, v=.74): return [[at + i * .5, .34, near(r, 41) + (0, 12, 0, 7, 12, 7, 0, 12, 7, 12, 7, 0)[i % 12], v * (1.24 if i % 3 == 0 else .74)] for at, d, _, r, _ in ch for i in range(round(d * 2))]
rolls = beat({38: 'x.o.o.x.o.o.x.o.x.o.x.oo', 42: 'o.-.-.o.-.-.o.-.-.o.-.-.'}, 12, .6)
booms = [n for n in beat({41: 'x.....x.....x.....x.....', 36: '....o...o.......o...o.o.'}, 12, .8) if n[0] < 42] + [n for n in late(beat({41: 'x..x..x..x..x.x.x.x.x.xx'}, 2, .8), 42) if n[0] < 48]
def carousel(q):
    c = ch[q]; t = tn[q]; own = {
        'a': {'organ': t, 'fife': soft(t, .8), 'pedal': bass(c, 45, feet, .6), 'pah': six(c, 57, 73, pahs, 3, .5), 'drum': drum},
        'b': {'steam': t, 'pedal': bass(c, 45, feet, .64), 'pah': six(c, 57, 73, pahs, 3, .52), 'crowd': pad(c, 54, 70, 3, .42), 'drum': drum},
        'c': {'box': t, 'boxHigh': soft(up(bars(t, 1, 3, 5, beats=6), 12), .5), 'hold': pad(c, 52, 68, 3, .4), 'pedal': bass(c, 45, [(0, 5.2, 'r')], .46)},
        'd': {'xylo': t, 'pedal': bass(c, 45, feet, .62), 'pah': six(c, 57, 73, pahs, 3, .46), 'crowd': bars(pad(c, 54, 70, 3, .38), 5, 6, 7, 8, beats=6), 'reply': line('r:6 | r:6 | r:6 | r:6 | r:6 | r:3 f#5:1 a#5:1 c#6:1 | r:6 | r:3 e5:1 g#5:1 b5:1', .5, 8, 6), 'drum': drum}}[q]
    return own | {'gallop': gallop(c), 'gallopLow': up(gallop(c), 12), 'stabs': six(c, 54, 71, [(0, .35, 1), (2, .3, .7), (3, .35, .95), (5, .3, .75)], 3, .64), 'rolls': rolls, 'booms': booms, 'smear': bass(c, 45, [(0, 2.6, 'r'), (3, 1, '5'), (4.5, 1.2, 'w')], .7), 'sparks': arp(c, 73, 92, [0, 2, 1, 3, 2, 4], .5, .5, 1), 'bells': arp(c, 66, 85, [3, 1, 2, 0], 1.5, .44, 1.2)}
BED = {'pedal': ('harmonium', 'bed', -7, 0, .3, .16, {'hi': 2600}), 'pah': ('harmonium', 'bed', -9, .25, .6, .24, {'lo': 170, 'short': True}), 'hold': ('harmonium', 'bed', -13, .1, .8, .4, {'lo': 160, 'hi': 4200}), 'crowd': ('ahhs', 'bed', -14, -.25, 1, .5, {'lo': 180, 'hi': 5200}), 'drum': ('kit', 'bed', -14, -.1, .5, .24, {'lo': 45})}
FIGHT = {'gallop': ('contrabass', 'fight', -7, 0, .4, .12, {'lo': 45, 'hi': 3400, 'short': True}), 'gallopLow': ('tuba', 'fight', -9, .1, .4, .16, {'short': True}), 'stabs': ('brass', 'fight', -8, -.2, .7, .3, {'short': True, 'hi': 7500}), 'rolls': ('orch', 'fight', -10, .2, .6, .2, {}), 'booms': ('taiko', 'fight', -5, 0, .6, .22, {'keys': {41: 45, 36: 38}}), 'smear': ('trombone', 'fight', -10, .3, .4, .26, {'hi': 5200}), 'sparks': ('glock', 'spark', -9, 0, .5, .4, {}), 'bells': ('steelbell', 'spark', -11, .2, .6, .4, {})}
TUNES = {'organ': ('harmonium', 'tune', 0, 0, .5, .3, {'hi': 8000}), 'fife': ('piccolo', 'tune', -4, .15, .4, .36, {'hi': 9000}), 'steam': ('calliope', 'tune', 0, -.08, .4, .36, {'hi': 8000}), 'box': ('musicbox', 'tune', 0, .1, .5, .4, {}), 'boxHigh': ('celesta', 'tune', -10, -.4, .6, .7, {}), 'xylo': ('xylo', 'tune', 0, .1, .5, .28, {}), 'reply': ('calliope', 'tune', -6, -.35, .4, .5, {'hi': 7000})}
song('fair', carousel, bpm=162, beats=6, key=4, room='fair', air=2.5, form=['a', 'b', 'cd', 'b'], tight=True, mix={**TUNES, **BED, **FIGHT})

# ================================================================ the show at eight
ch2, tn2 = page('fair2', {k: chords(v) for k, v in dict(a='C#m | C#m | F#m | C#m | A | G#7 | C#m | G#7', b='E | E | B7 | B7 | A | E/G# | F#7 | B7 G#7', c='A | A | E/G# | E/G# | F#m | C#m | D | G#7', d='C#m | G#7 | A | E | F#m | C#m | D#7 | G#7').items()}, {k: line(v, .7, 8) for k, v in dict(
    a='c#5:.5 r:.5 e5:.5 r:.5 g#5:.5 a5:.5 g#5:1! | e5:.5 d#5:.5 e5:.5 c#5:.5 g#4:1 r:1 | f#5:.5 r:.5 a5:.5 r:.5 c#6:.5 d6:.5 c#6:1! | g#5:.5 g5:.5 g#5:.5 e5:.5 c#5:1 r:1 | a5:.5 g#5:.5 a5:.5 c#6:.5 e6:1! c#6:1 | d#6:.5 c#6:.5 c6:.5 a5:.5 g#5:1 r:1 | c#6:.5 g#5:.5 e5:.5 g#5:.5 c#5:1 e5:1 | d#5:.5 f#5:.5 a5:.5 f#5:.5 g#5:1 r:1',
    b='g#5:1.5 f#5:.5 e5:1 b5:1! | b5:1 c#6:.5 b5:.5 g#5:2 | a5:1.5 g#5:.5 f#5:1 b5:1 | d#6:1! c#6:.5 b5:.5 a5:2 | c#6:1.5 b5:.5 a5:1 e6:1! | e6:1 d#6:.5 c#6:.5 b5:1 g#5:1 | a#5:1 c#6:1 e6:1! c#6:1 | d#6:1 b5:1 c6:1 g#5:1',
    c='c#5:1 e5:1 a5:2! | g#5:1 e5:1 c#5:1 r:1 | b4:1 e5:1 g#5:2! | f#5:1 e5:1 b4:1 r:1 | a4:1 c#5:1 f#5:2! | e5:1 g#5:1 c#6:1! g#5:1 | a5:1 f#5:1 d5:2 | d#5:1 c5:1 g#4:1 r:1',
    d='g#5:.5 c#6:.5 e6:.5 c#6:.5 g#5:.5 c#6:.5 e6:1! | d#6:.5 c6:.5 g#5:.5 c6:.5 f#5:1 g#5:1 | a5:.5 c#6:.5 e6:.5 c#6:.5 a5:.5 c#6:.5 e6:1! | b5:.5 g#5:.5 e5:.5 g#5:.5 b5:1 r:1 | c#6:.5 a5:.5 f#5:.5 a5:.5 c#6:1! a5:1 | g#5:.5 e5:.5 c#5:.5 e5:.5 g#5:1 e5:1 | g5:.5 a#5:.5 c#6:.5 d#6:.5 g6:1! d#6:1 | c6:1 d#6:1 f#5:1 g#5:1').items()})
def five2(at, k=0, v=.72): return [[at + a, d, p + k, v * l] for a, d, p, l in ((0, .5, 71, .9), (.5, .5, 76, .95), (1, 1.5, 78, 1), (2.5, .5, 83, .95), (3, 4, 80, 1))]      # and in E
CALLS2 = {'a': five2(0, 12), 'b': five2(0, 12), 'c': five2(8)}
toes = [(0, .4, 'r'), (2, .4, '5')]; tiptoe = [(1, .3, 1), (3, .3, .85)]; sticks = beat({37: '....o.......o.-.', 44: 'o...-...o...-...'}, 8, .5)
def romp(ch, v=.74): return [[at + i * .5, .34, near(r, 41) + (0, 12, 7, 12, 0, 12, 7, 11)[i % 8] if i % 8 < 7 or d < 4 else near(r, 41) + 12, v * (1.22 if i % 2 == 0 else .74)] for at, d, _, r, _ in ch for i in range(round(d * 2))]
romp_ = beat({38: 'o.x.o.xxo.x.o.xo', 42: 'x.-.x.-.x.-.x.-.'}, 8, .6); stomp = beat({41: 'x.......x.......', 36: '....o..o....o.o.'}, 7, .82) + late(beat({41: 'x...x...x.x.x.xx'}, 1, .82), 28)
def show(q):
    c = ch2[q]; t = tn2[q]; own = {
        'a': {'xylo': t, 'under': soft(up(t, -24), .9), 'pluck': bass(c, 41, toes, .62), 'tip': comp(c, 56, 72, tiptoe, 3, .5), 'sticks': sticks, 'breath': bars(pad(c, 52, 68, 3, .36), 5, 6, 7, 8)},
        'b': {'steam': t, 'fife': soft(up(bars(t, 5, 6), 0), .8), 'pluck': bass(c, 41, toes + [(3.5, .3, 'w')], .66), 'tip': comp(c, 56, 72, tiptoe, 3, .52), 'crowd': pad(c, 54, 70, 3, .42), 'sticks': sticks},
        'c': {'box': t, 'saw': soft(up(bars(t, 1, 3, 5, 6, 7), 0), .7), 'pluck': bass(c, 41, [(0, .8, 'r')], .54), 'breath': pad(c, 52, 68, 3, .4)},
        'd': {'fife': t, 'organ': up(t, -12), 'pluck': bass(c, 41, toes, .66), 'tip': comp(c, 56, 72, tiptoe, 3, .48), 'crowd': bars(pad(c, 54, 70, 3, .36), 3, 4, 7, 8), 'sticks': sticks}}[q]
    return own | {'gallop': romp(c), 'gallopLow': up(romp(c), 12), 'stabs': comp(c, 52, 69, [(0, .3, 1), (1.5, .25, .8), (3, .3, .95)], 3, .66), 'rolls': romp_, 'booms': stomp, 'smear': bass(c, 45, [(0, 1.4, 'r'), (2, .5, '5'), (3, .9, 'w')], .7), 'sparks': arp(c, 73, 91, [0, 2, 1, 3, 2, 4, 1, 3], .25, .5, 1), 'bells': arp(c, 66, 85, [3, 1, 2, 0], 1, .44, 1.2)}
song('fair2', show, bpm=132, key=-1, room='fair', air=2.5, form=['a', 'b', 'cd', 'b'], tight=True, mix={
    **TUNES, 'under': ('bassoon', 'tune', -3, -.2, .4, .24, {'short': True}), 'saw': ('violin', 'tune', -5, -.3, .4, .5, {'hi': 6500}),
    'pluck': ('pizz', 'bed', -4, 0, .3, .2, {}), 'tip': ('harmonium', 'bed', -9, .25, .6, .24, {'lo': 170, 'short': True}), 'breath': ('harmonium', 'bed', -13, .1, .8, .4, {'lo': 160, 'hi': 4200}), 'crowd': BED['crowd'], 'sticks': ('kit', 'bed', -18, .35, .5, .3, {}), **FIGHT})
