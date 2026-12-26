"""Echo Caverns' two songs: a choir, bowed metal, deep drums and a very long echo (docs/boards/game/ART_AND_SOUND.md, "A region's music"). The first is evensong in the dark, in E flat minor
at 92: a phrase, and the back of the cave says it again; in the third section somebody is at the organ with the five notes upside down, and the echo gets there first. The second is what's on the
radio at three in the morning, in A minor at 120, with a swing to it: a bass that walks, somebody snapping their fingers, and bats. Timmy's five notes begin each of them. What they do about a
fight, a stop and a night is in moods.py."""
from songs import *
from others import page

# ================================================================ evensong
ch, tn = page('echo', {k: chords(v) for k, v in dict(a='Ebm | Db/Eb | Cb/Eb | Ebm | Abm | Gb/Bb | Cb | Bb7sus4 Bb7', b='Gb | Db/F | Ebm | Bbm | Cb | Gb/Bb | Abm7 Db7 | Gb Bb7', c='Cbmaj7 | Cbmaj7 | Ebm | Ebm | Abm | Ebm/Gb | Fm7b5 | Bb7', d='Ebm | Ab | Ebm | Db | Cb | Gb | Fm7b5 | Bb7sus4 Bb7').items()}, {
    'a': line('bb4:.5 eb5:.5 f5:1.5 bb5:.5! gb5:1 | f5:2 r:2 | eb5:.5 gb5:.5 ab5:1! gb5:1 eb5:1 | bb4:2 r:2 | ab4:.5 cb5:.5 eb5:1.5! f5:.5 eb5:1 | db5:2 bb4:1 gb4:1 | cb5:1 eb5:1 gb5:1.5! f5:.5 | eb5:2 d5:1 r:1', .7, 8),
    'b': line('db5:.5 gb5:.5 ab5:1.5 db6:.5! bb5:1 | ab5:2 f5:1 r:1 | gb5:1 bb5:1.5! ab5:.5 gb5:1 | f5:3 r:1 | eb5:.5 gb5:.5 cb6:1.5! bb5:.5 ab5:1 | gb5:1.5 ab5:.5 bb5:1 db5:1 | cb6:1 ab5:1 f5:1 ab5:1 | gb5:2 f5:1 d5:1', .72, 8),
    'c': line('gb4:1 bb4:.5 f4:1.5! eb4:.5 bb3:.5 | eb4:2 r:2 | gb4:1 bb4:.5 f4:1.5! eb4:.5 bb3:.5 | bb3:2 r:2 | cb5:1 eb5:.5 ab4:1.5! gb4:.5 eb4:.5 | gb4:2 bb4:2 | ab4:1 cb5:1 eb5:1.5! cb5:.5 | d5:2 f4:1 r:1', .68, 8),      # the five, from the other end
    'd': line('eb5:.5 gb5:.5 bb5:.5 gb5:.5 f5:1! eb5:1 | c5:.5 eb5:.5 ab5:1 c5:1 r:1 | gb5:.5 f5:.5 eb5:.5 db5:.5 bb4:1 eb5:1 | f5:1 ab5:1! db5:1 r:1 | eb5:.5 gb5:.5 cb6:.5 gb5:.5 bb5:1! ab5:1 | gb5:.5 db5:.5 bb4:.5 db5:.5 gb5:1 r:1 | ab5:.5 eb5:.5 cb5:.5 eb5:.5 f5:1! ab5:1 | ab5:1 eb5:1 d5:1 f5:1', .7, 8)})
pillar = [(0, 3.8, 'r')]; toll = [0, 2, 3, 2]
deep = beat({38: 'x...............', 45: '..........o.....'}, 8, .62) + beat({38: '....-...........', 45: '..............-.'}, 8, .5)      # one, and what comes back of it
drops = [[at, .5, k, v] for at, k, v in ((2.5, 76, .5), (3.25, 76, .3), (9, 77, .45), (9.75, 77, .26), (15.5, 76, .42), (20.25, 77, .5), (21, 77, .3), (27.5, 76, .4), (28.25, 76, .24))]
def stairs(ch, v=.74): return [[at + i * .5, .4, near(r, 39) + (0, 0, 7, 12, 0, 12, 7, 0)[i % 8], v * (1.22 if i % 8 in (0, 3, 6) else .76)] for at, d, _, r, _ in ch for i in range(round(d * 2))]      # something big, coming up them
drums = beat({38: 'x..x..x.x..x..o.', 45: '......o.....o.oo'}, 7, .82) + late(beat({38: 'x..x..x.x.x.x.x.', 45: '..o..o...o.o.xxx'}, 1, .82), 28)
bones = beat({76: 'x.o.o.x.o.x.o.o.', 77: '....x.......x..o'}, 8, .5)
def evensong(q):
    c = ch[q]; t = tn[q]; own = {
        'a': {'choir': t, 'far': soft(late([n for n in bars(t, 1, 3) if n[0] % 4 < 2], 4), .7), 'bowls': pad(c, 57, 73, 2, .42), 'low': bass(c, 39, pillar, .56), 'monks': bars(pad(c, 46, 61, 3, .4), 5, 6, 7, 8), 'ribs': arp(c, 53, 72, toll, 1, .4, 2), 'deep': deep, 'drops': drops},
        'b': {'choir': t, 'horn': soft(up(bars(t, 1, 3, 5, 6, 7), -12), .8), 'bowls': pad(c, 57, 73, 2, .42), 'monks': pad(c, 46, 62, 3, .46), 'low': bass(c, 39, [(0, 2.8, 'r'), (3, .9, '5')], .6), 'ribs': arp(c, 53, 73, [0, 2, 1, 3, 2, 3, 1, 2], .5, .38, 1.8), 'deep': deep, 'drops': drops},
        'c': {'organ': t, 'far': soft(up(late(bars(t, 3), -4), 12), .7), 'bowls': [n for n in pad(c, 58, 74, 3, .46) if n[2] % 12 != 6], 'low': bass(c, 39, pillar, .5), 'bell': line('r:3 bb5:1, | r:4 | r:4 | r:3 gb5:1, | r:4 | r:4 | r:3 cb6:1, | r:4', .5, 8), 'deep': bars(deep, 1, 3, 5, 7), 'drops': drops},      # bar two: it says it first
        'd': {'xylo': t, 'reply': line('r:4 | r:3 ab4:.5 c5:.5 | r:4 | r:3 f4:.5 ab4:.5 | r:4 | r:3 bb4:.5 db5:.5 | r:4 | r:4', .55, 8), 'monks': pad(c, 46, 61, 3, .42), 'low': bass(c, 39, [(0, 1.8, 'r'), (2, 1.8, '5')], .6), 'steps': comp(c, 53, 69, [(1, .4, 1), (2.5, .4, .8), (3, .4, .9)], 3, .5), 'bowls': bars(pad(c, 57, 73, 2, .4), 3, 4, 7, 8), 'deep': deep, 'drops': drops}}[q]
    return own | {'stairs': stairs(c), 'stairsHigh': up(stairs(c), 12), 'chant': comp(c, 53, 70, [(0, .45, 1), (1.5, .4, .85), (3, .4, .9)], 3, .66), 'drums': drums, 'bones': bones, 'brass': pad(c, 44, 60, 2, .5), 'sparks': arp(c, 72, 90, [0, 2, 1, 3, 2, 4, 1, 3], .25, .5, 1), 'peal': arp(c, 65, 84, [3, 1, 2, 0], .5, .44, 1.6)}
BED = {'low': ('contrabass', 'bed', -6, 0, .3, .2, {'hi': 2600}), 'bowls': ('bowed', 'bed', -10, .2, 1, .5, {'lo': 220}), 'monks': ('oohs', 'bed', -9, -.15, .9, .5, {'lo': 130}), 'ribs': ('vibes', 'bed', -8, .3, .8, .4, {}), 'deep': ('taiko', 'bed', -8, 0, .6, .55, {'lo': 40, 'hi': 5000}), 'drops': ('kit', 'bed', -20, -.45, .5, .9, {}), 'bell': ('tubular', 'bed', -14, .4, .6, .7, {})}
FIGHT = {'stairs': ('contrabass', 'fight', -6, 0, .4, .14, {'lo': 40, 'hi': 3200, 'short': True}), 'stairsHigh': ('cello', 'fight', -8, -.2, .5, .2, {'short': True, 'hi': 6000}), 'chant': ('ahhs', 'fight', -7, .1, .9, .4, {'short': True}), 'drums': ('taiko', 'fight', -3, 0, .7, .26, {'lo': 40}), 'bones': ('kit', 'fight', -13, .35, .6, .3, {}), 'brass': ('trombone', 'fight', -12, -.1, .6, .35, {'hi': 4500}),
    'sparks': ('celesta', 'spark', -8, 0, .5, .4, {}), 'peal': ('tubular', 'spark', -12, .2, .6, .4, {})}
song('echo', evensong, bpm=92, key=1, room='echo', air=3, form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'choir': ('ahhs', 'tune', 0, 0, .7, .42, {}), 'far': ('oohs', 'tune', -10, -.6, .5, 1, {}), 'horn': ('horn', 'tune', -7, .25, .5, .4, {}), 'organ': ('organ', 'tune', 0, .1, .6, .4, {'hi': 7000}), 'xylo': ('xylo', 'tune', 0, .1, .5, .34, {}), 'reply': ('oohs', 'tune', -5, -.35, .5, .6, {}), 'steps': ('harp', 'bed', -8, .3, .6, .4, {}), **BED, **FIGHT})

# ================================================================ the late show
ch2, tn2 = page('echo2', {k: chords(v) for k, v in dict(a='Am | Am/G | F7 | E7 | Am | Dm7 | Bm7b5 E7 | Am E7', b='Dm7 | G7 | Cmaj7 | Fmaj7 | Bm7b5 | E7 | Am | A7', c='F | F | C/E | C/E | Dm7 | Dm7 | E7sus4 | E7', d='Am | C | D7 | F7 | Am | C | Bm7b5 | E7').items()}, {
    'a': line('e4:.5 a4:.5 b4:1.5 e5:.5! c5:1 | c5:.5 b4:.5 a4:1 r:2 | a4:.5 c5:.5 eb5:1.5! c5:.5 a4:1 | g#4:2 b4:1 r:1 | e4:.5 a4:.5 b4:1.5 e5:.5! c5:1 | d5:.5 c5:.5 a4:1 f4:1 r:1 | b4:1 d5:1 e5:1! g#4:1 | a4:2 r:2', .7, 8),
    'b': line('f5:.5 e5:.5 d5:1 a4:1 d5:1 | f5:1.5! e5:.5 d5:1 b4:1 | e5:.5 d5:.5 c5:1 g4:1 c5:1 | e5:2! c5:1 r:1 | d5:.5 c5:.5 b4:1 f4:1 a4:1 | g#4:1 b4:1 d5:1.5! b4:.5 | c5:1.5 b4:.5 a4:1 e4:1 | g4:1 c#5:1 e5:1 r:1', .72, 8),
    'c': line('c4:2 f4:1 a4:1 | g4:1.5 f4:.5 c4:2 | e4:2 g4:1 c5:1! | b4:1.5 g4:.5 e4:2 | d4:1 f4:1 a4:1.5! c5:.5 | a4:2 f4:1 d4:1 | e4:1 a4:1 b4:1.5! d5:.5 | b4:2 g#4:1 r:1', .7, 8),
    'd': line('a5:.5 e5:.5 c5:.5 e5:.5 a5:1! r:1 | g5:.5 e5:.5 c5:.5 e5:.5 g5:1 r:1 | f#5:.5 a5:.5 c6:1! a5:.5 f#5:.5 d5:1 | eb5:1 c5:.5 a4:.5 f5:1 r:1 | e5:.5 a5:.5 c6:.5 b5:.5 a5:1! e5:1 | g5:1.5 e5:.5 c5:1 r:1 | d5:.5 f5:.5 a5:1! f5:.5 d5:.5 b4:1 | g#4:.5 b4:.5 d5:.5 g#5:.5 e5:1 r:1', .68, 8)})
walks = [(0, .92, 'r'), (1, .92, '5'), (2, .92, '8'), (3, .92, 'w')]; lazy = [(0, 1.9, 'r'), (2, 1.9, '5')]; doo = [(.5, .5, .8), (2.5, .4, 1), (3, .4, .7)]
snaps = beat({37: '....x.......x...'}, 8, .55) + beat({37: '......-.......-.'}, 8, .5); hush = beat({51: 'x...x.o.x...x.o.'}, 8, .36)
def sprint(ch, v=.72): return [[at + i * .5, .38, near(r, 43) + (0, 7, 12, 10, 12, 7, 3 if 'm' in name else 4, 7)[i % 8], v * (1.2 if i % 4 == 0 else .8)] for at, d, _, r, name in ch for i in range(round(d * 2))]      # the same walk, and somebody's behind you
chase = beat({38: 'x.....x.x..x....', 45: '....o.....o...oo'}, 7, .8) + late(beat({38: 'x.x...x.x.x.x.x.', 45: '....oo..oo..oxxx'}, 1, .8), 28)
wings = beat({51: 'x.o.x.oox.o.x.oo', 44: '....x.......x...', 42: 'o.-.o.-.o.-.o.-.'}, 8, .5)
def lateshow(q):
    c = ch2[q]; t = tn2[q]; own = {
        'a': {'voice': t, 'voiceVibes': soft(t, .8), 'far': soft(late(bars(t, 1, 5), 4), .55), 'walk': bass(c, 40, lazy, .62), 'bowls': pad(c, 57, 72, 2, .4), 'snaps': snaps, 'hush': bars(hush, 5, 6, 7, 8), 'drops': drops},
        'b': {'vibes': t, 'walk': bass(c, 40, walks, .66), 'doo': comp(c, 55, 71, doo, 3, .56), 'bowls': bars(pad(c, 57, 72, 2, .38), 3, 4, 7, 8), 'snaps': snaps, 'hush': hush, 'drops': drops},
        'c': {'cello': t, 'walk': bass(c, 40, lazy, .58), 'monks': pad(c, 50, 66, 3, .44), 'dew': line('r:3 c6:.5, a5:.5, | r:4 | r:3 g5:1, | r:4 | r:3 f5:.5, a5:.5, | r:4 | r:3 b5:1, | r:4', .4, 8), 'hush': hush, 'drops': drops},
        'd': {'xylo': t, 'reply': line('r:4 | r:3 c5:.5 g4:.5 | r:4 | r:3 a4:.5 c5:.5 | r:4 | r:3 e4:.5 g4:.5 | r:4 | r:4', .55, 8), 'walk': bass(c, 40, walks, .66), 'doo': comp(c, 55, 71, doo, 3, .52), 'snaps': snaps, 'hush': hush, 'drops': drops}}[q]
    return own | {'stairs': sprint(c), 'stairsHigh': up(sprint(c), 12), 'chant': comp(c, 55, 71, [(0, .4, 1), (1.5, .35, .8), (2.5, .35, .95)], 3, .62), 'drums': chase, 'wings': wings, 'brass': pad(c, 45, 61, 2, .48), 'sparks': arp(c, 72, 89, [0, 2, 1, 3, 2, 4, 1, 3], .5, .52, 1), 'peal': arp(c, 65, 84, [3, 1, 2, 0], 1, .44, 1.4)}
song('echo2', lateshow, bpm=120, key=-5, room='echo', swing=1, air=3, form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'voice': ('oohs', 'tune', 0, -.1, .5, .4, {}), 'voiceVibes': ('vibes', 'tune', -5, .2, .6, .4, {}), 'far': ('ahhs', 'tune', -12, -.6, .5, 1, {}), 'vibes': ('vibes', 'tune', 0, .1, .6, .36, {}), 'cello': ('cello', 'tune', 0, -.12, .5, .4, {}), 'xylo': ('xylo', 'tune', 0, .1, .5, .32, {}), 'reply': ('oohs', 'tune', -5, -.35, .5, .6, {}),
    **BED, 'walk': ('bass', 'bed', -4, 0, .3, .16, {'hi': 3400}), 'doo': ('oohs', 'bed', -8, .25, .8, .34, {'lo': 170, 'short': True}), 'snaps': ('kit', 'bed', -15, -.3, .6, .6, {}), 'hush': ('brushes', 'bed', -20, .35, .6, .3, {}), 'dew': ('celesta', 'bed', -15, .5, .6, .7, {}), **FIGHT, 'wings': ('kit', 'fight', -13, .3, .7, .24, {})})
