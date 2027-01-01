"""The Red Line's two songs: an upright bass, brushes and a heartbeat (docs/boards/game/ART_AND_SOUND.md, "A region's music"). The first is the train going, in B flat minor at 112: the brushes never stop, the bass goes
lub-dub instead of walking, and somebody two carriages along has a harmonica. In the third section it's in the long tunnel, and the bass has the tune. The second is the sleeping car, in A flat at 96, with a slow
swing to it: a tenor saxophone, a bass that climbs each chord and comes down again, and hearts. When there's a fight the hearts go twice as fast. Timmy's five notes begin each of them. What they do about a
fight, a stop and a night is in moods.py."""
from songs import *
from others import page
def third(pcs): return next(p for p in pcs if (p - pcs[0]) % 12 in (3, 4, 5))
def hearts(every, gap, vel=.62, n=8): return [[a + b, .3, 36, v] for a in range(0, n * 4, every) for b, v in ((0, vel), (gap, vel * .62))]      # lub, dub

# ================================================================ the night train
ch, tn = page('redline', {k: chords(v) for k, v in dict(a='Bbm | Bbm | Ebm | Ebm | Gb | Db/F | Cm7b5 | F7', b='Db | Ab | Gb | Db | Ebm | Bbm | Cm7b5 F7 | Bbm F7', c='Gb | Gb | Db | Db | Ebm | Ebm | F7sus4 | F7', d='Bbm | Ab | Gb | F7 | Bbm | Ab | Gb | F7').items()}, {
    'a': line('f4:.5 bb4:.5 c5:1.5 f5:.5! db5:1 | bb4:1.5 ab4:.5 f4:1 r:1 | gb4:.5 bb4:.5 eb5:1! db5:.5 bb4:.5 gb4:1 | bb4:2 r:2 | db5:.5 gb5:.5 ab5:1! gb5:.5 db5:.5 bb4:1 | ab4:1 db5:1 f5:1.5! eb5:.5 | eb5:.5 c5:.5 gb4:1 bb4:1 c5:1 | a4:2 f4:1 r:1', .7, 8),
    'b': line('ab4:.5 db5:.5 eb5:1.5 ab5:.5! f5:1 | eb5:2 c5:1 ab4:1 | bb4:.5 db5:.5 gb5:1.5! f5:.5 eb5:1 | db5:2 ab4:1 r:1 | gb5:1 eb5:.5 gb5:.5 bb5:1! ab5:1 | f5:1.5 db5:.5 bb4:1 db5:1 | eb5:1 gb5:1 f5:1 a4:1 | bb4:2 c5:1 a4:1', .72, 8),
    'c': line('db4:1 gb4:.5 ab4:1.5! db5:.5 bb4:.5 | gb4:2 r:2 | ab4:1 db5:.5 eb5:1.5! f5:.5 db5:.5 | ab4:2 r:2 | bb4:1 eb5:.5 gb5:1.5! eb5:.5 bb4:.5 | gb4:2 bb4:1 r:1 | c5:1 bb4:1 eb5:1.5! c5:.5 | a4:2 c5:1 r:1', .7, 8),
    'd': line('bb4:.5 db5:.5 f5:.5 db5:.5 c5:1! bb4:1 | ab4:.5 c5:.5 eb5:1 c5:1 r:1 | db5:.5 bb4:.5 gb4:.5 bb4:.5 db5:1! gb5:1 | f5:1 eb5:.5 c5:.5 a4:1 r:1 | f5:.5 bb5:.5 c6:1! bb5:.5 f5:.5 db5:1 | eb5:.5 ab5:.5 c6:1! ab5:1 r:1 | bb5:.5 gb5:.5 db5:.5 gb5:.5 bb4:1! db5:1 | c5:1 eb5:1 a4:1 c5:1', .68, 8)})
lubdub = [(0, .42, 'r'), (.5, 1.1, 'r'), (2, .42, '5'), (2.5, .9, '5'), (3.5, .42, 'w')]; tunnel = [(0, .42, 'r'), (.5, 2.6, 'r')]
rails = beat({38: 'o-x-o-xoo-x-o-xo'}, 8, .5); joints = beat({37: 'x.o.........x.o.'}, 8, .5, skip=(3, 7)) + beat({37: 'x.o.....x.o.....'}, 8, .5, skip=(0, 1, 2, 4, 5, 6)); swirl = beat({40: 'x.......o.......'}, 8, .5)
def slap(ch, v=.74): return [[at + i * .5, .36, near(r, 41) + (0, 12, 0, 7, 12, 0, 7, 12)[i % 8], v * (1.24 if i % 8 in (0, 3, 6) else .78)] for at, d, _, r, _ in ch for i in range(round(d * 2))]      # the same train, and it's late
wheels = beat({38: 'x-o-X-o-x-ooX-oo'.lower()}, 8, .56); tubs = beat({41: 'x..x..x.....x.x.', 36: '........x.o.....'}, 7, .82) + late(beat({41: 'x..x..x.x.x.xxxx'}, 1, .82), 28)
def nighttrain(q):
    c = ch[q]; t = tn[q]; own = {
        'a': {'harmonica': t, 'low': bass(c, 38, lubdub, .66), 'chug': comp(c, 53, 68, [(1, .3, 1), (1.5, .2, .6), (3, .3, .95)], 3, .5), 'vibes': arp(c, 60, 77, [0, None, 2, None, 1, None, 3, None], .5, .38, 2), 'rails': rails, 'joints': joints},
        'b': {'tenor': t, 'low': bass(c, 38, lubdub, .68), 'chug': comp(c, 53, 68, [(1, .3, 1), (2.5, .2, .7), (3, .3, .95)], 3, .5), 'call': line('r:4 | r:3 ab5:.5, c6:.5, | r:4 | r:2 f5:.5, ab5:.5, db6:1, | r:4 | r:3 f5:.5, bb5:.5, | r:4 | r:4', .5, 8), 'glow': pad(c, 56, 72, 3, .38), 'rails': rails, 'joints': joints},
        'c': {'solo': up(t, -12), 'soloHigh': soft(t, .72), 'low': bass(c, 38, tunnel, .56), 'glow': pad(c, 53, 69, 3, .42), 'swirl': swirl, 'joints': joints, 'vibes': line('r:4 | r:2 db6:.5, bb5:.5, gb5:1, | r:4 | r:2 ab5:.5, f5:.5, db5:1, | r:4 | r:3 bb5:1, | r:4 | r:3 c6:1,', .42, 8)},
        'd': {'picks': t, 'answer': line('r:4 | r:3 ab4:.5 c5:.5 | r:4 | r:3 f4:.5 a4:.5 | r:4 | r:3 eb5:.5 c5:.5 | r:4 | r:4', .55, 8), 'low': bass(c, 38, lubdub, .68), 'chug': comp(c, 53, 68, [(1, .3, 1), (3, .3, .95)], 3, .46), 'glow': bars(pad(c, 56, 72, 3, .36), 5, 6, 7, 8), 'rails': rails, 'joints': joints}}[q]
    return own | {'heart': hearts(4, .75, .6), 'slap': slap(c), 'slapHigh': up(slap(c), 12), 'stabs': comp(c, 50, 66, [(0, .4, 1), (1.5, .3, .85), (3.5, .3, .9)], 3, .66), 'wheels': wheels, 'tubs': tubs, 'pulse2': hearts(2, .5, .74), 'sax': bass(c, 38, [(0, .4, 'r'), (.75, .3, 'r'), (1.5, .4, 'r'), (2, .4, '5'), (3, .5, 'r')], .7), 'sparks': arp(c, 72, 90, [0, 2, 1, 3, 2, 4, 1, 3], .25, .48, 1), 'bells': arp(c, 65, 84, [3, 1, 2, 0], 1, .44, 1.4)}
HEART = ('taiko', 'bed', -9, 0, .4, .25, {'keys': {36: 40}, 'hi': 1800})
BED = {'low': ('bass', 'bed', -4, 0, .3, .12, {'hi': 3600}), 'chug': ('jazz', 'bed', -10, .3, .6, .22, {'lo': 170, 'short': True}), 'glow': ('vibes', 'bed', -12, -.25, .9, .4, {'lo': 200}), 'rails': ('brushes', 'bed', -14, .1, .7, .16, {}), 'heart': HEART}
FIGHT = {'slapHigh': ('slapbass', 'fight', -8, -.15, .4, .14, {'short': True, 'hi': 6500}), 'stabs': ('mute', 'fight', -9, .25, .7, .3, {'short': True, 'hi': 7500}), 'tubs': ('taiko', 'fight', -5, 0, .6, .22, {'keys': {41: 45, 36: 38}}), 'pulse2': ('taiko', 'fight', -7, 0, .4, .2, {'keys': {36: 40}, 'hi': 2200}), 'sax': ('barisax', 'fight', -8, -.3, .5, .2, {'short': True}), 'sparks': ('glock', 'spark', -9, 0, .5, .4, {}), 'bells': ('dulcimer', 'spark', -10, .2, .6, .4, {})}
song('redline', nighttrain, bpm=112, key=-4, room='redline', air=3, form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'harmonica': ('harmonica', 'tune', 0, -.08, .4, .3, {'hi': 7500}), 'tenor': ('tenor', 'tune', 0, .08, .4, .3, {'hi': 8000}), 'solo': ('bass', 'tune', 0, 0, .4, .26, {}), 'soloHigh': ('vibes', 'tune', -2, .15, .6, .4, {}), 'picks': ('jazz', 'tune', 0, .1, .5, .28, {}), 'answer': ('harmonica', 'tune', -5, -.35, .5, .45, {'hi': 6500}),
    'vibes': ('vibes', 'bed', -11, -.3, .8, .4, {}), 'call': ('mute', 'bed', -13, -.35, .5, .5, {'hi': 6500}), 'joints': ('kit', 'bed', -19, .4, .5, .3, {}), 'swirl': ('brushes', 'bed', -17, -.2, .8, .3, {}), **BED, **FIGHT, 'slap': ('contrabass', 'fight', -6, 0, .4, .12, {'lo': 40, 'hi': 3200, 'short': True}), 'wheels': ('brushes', 'fight', -9, .2, .7, .16, {})})

# ================================================================ the sleeping car
ch2, tn2 = page('redline2', {k: chords(v) for k, v in dict(a='Ab | Fm7 | Bbm7 | Eb7 | Cm7 | Fm7 | Bbm7 Eb7 | Ab Eb7', b='Db | Dbm6 | Ab/C | Fm7 | Bbm7 | Eb7 | Cm7 Fm7 | Bbm7 Eb7', c='Fm | Fm | Db | Db | Bbm7 | Bbm7 | Eb7sus4 | Eb7', d='Ab | Cm7 | Db | Dbm6 | Ab | F7 | Bbm7 | Eb7').items()}, {
    'a': line('eb4:.5 ab4:.5 bb4:1.5 eb5:.5! c5:1 | ab4:2 r:2 | db5:.5 c5:.5 bb4:1 ab4:1 f4:1 | g4:2 bb4:1 r:1 | eb5:1.5! bb4:.5 g4:1 bb4:1 | c5:1.5 ab4:.5 eb4:1 ab4:1 | f4:1 ab4:1 g4:1 db5:1 | c5:2 bb4:1 g4:1', .7, 8),
    'b': line('f5:1 ab5:1.5! f5:.5 db5:1 | e5:1.5 db5:.5 bb4:1 ab4:1 | c5:.5 eb5:.5 ab5:1.5! g5:.5 eb5:1 | c5:2 ab4:1 r:1 | db5:.5 f5:.5 ab5:1! f5:1 db5:1 | g5:1 f5:.5 db5:.5 bb4:1 g4:1 | eb5:1 g4:1 ab4:1 c5:1 | db5:1 f5:1 g4:1 bb4:1', .72, 8),
    'c': line('c4:1 f4:.5 g4:1.5! c5:.5 ab4:.5 | f4:2 r:2 | ab4:1 db5:.5 eb5:1.5! ab5:.5 f5:.5 | db5:2 r:2 | bb4:1 db5:.5 f5:1.5! db5:.5 ab4:.5 | bb4:2 ab4:1 f4:1 | ab4:1 bb4:1 eb5:1.5! db5:.5 | bb4:2 g4:1 r:1', .68, 8),
    'd': line('eb5:.5 c5:.5 ab4:.5 c5:.5 eb5:1! ab5:1 | g5:.5 eb5:.5 c5:.5 eb5:.5 bb4:1 r:1 | f5:.5 ab5:.5 f5:.5 db5:.5 ab4:1! db5:1 | e5:1 db5:.5 bb4:.5 ab4:1 r:1 | c5:.5 eb5:.5 ab5:.5 c6:.5 bb5:1! ab5:1 | a5:1 f5:.5 eb5:.5 c5:1 a4:1 | bb4:.5 db5:.5 f5:.5 ab5:.5 db5:1! f5:1 | g5:1 db5:1 bb4:1 g4:1', .68, 8)})
def climbs(ch, about=41, vel=.62):
    """Up the chord, and most of the way down: root, third, fifth, and a step into the next. Two to a bar have a beat each."""
    out = []
    for i, (at, d, pcs, r, _) in enumerate(ch):
        root = near(r, about); nxt = near(ch[(i + 1) % len(ch)][3], root); mid = root + (third(pcs) - r) % 12 or 12; top = root + (pcs[2] - r) % 12 or 12; out += [[at, 1.4 if d >= 4 else .95, root, vel], [at + (1.5 if d >= 4 else 1), .45 if d >= 4 else .9, mid, vel * .74]]
        if d >= 4: out += [[at + 2, .95, top, vel * .9], [at + 3, .5, mid, vel * .8], [at + 3.5, .45, nxt + (1 if nxt < root else -1) if nxt != root else top, vel * .7]]
    return out
stir = beat({40: 'x...o...x...o...', 38: '....o.......o.-.'}, 8, .5); nods = [(1.5, .35, .8), (3, .7, 1)]
def boogie(ch, v=.72): return [[at + i * .5, .38, near(r, 41) + ((0, 0, k, 7, 9, 7, k, 7)[i % 8] if 'm' not in name else (0, 0, 3, 7, 10, 7, 3, 7)[i % 8]), v * (1.2 if i % 2 == 0 else .8)] for at, d, pcs, r, name in ch for k in ((third(pcs) - r) % 12,) for i in range(round(d * 2))]
shuffle = beat({38: 'x.o.X.o.x.o.X.oo'.lower(), 44: '....x.......x...'}, 8, .56); stomps = beat({41: 'x...x.x.x...x.x.', 36: '..o...o...o...oo'}, 7, .8) + late(beat({41: 'x.x.x.x.x.x.xxxx'}, 1, .8), 28)
def sleeper(q):
    c = ch2[q]; t = tn2[q]; own = {
        'a': {'tenor': t, 'low': climbs(c), 'glow': pad(c, 56, 72, 3, .4), 'nod': comp(c, 53, 68, nods, 3, .46), 'stir': stir},
        'b': {'mute': t, 'low': climbs(c), 'nod': comp(c, 53, 68, nods, 3, .48), 'hums': pad(c, 53, 69, 3, .4), 'stir': stir, 'dew': line('r:4 | r:3 e6:.5, db6:.5, | r:4 | r:3 c6:1, | r:4 | r:3 bb5:1, | r:4 | r:4', .42, 8)},
        'c': {'cello': t, 'low': bass(c, 38, [(0, 2.8, 'r'), (3, .9, '5')], .54), 'glow': pad(c, 56, 72, 3, .4), 'dew': line('r:3 c6:.5, ab5:.5, | r:4 | r:3 f5:1, | r:4 | r:3 ab5:.5, f5:.5, | r:4 | r:3 bb5:1, | r:4', .42, 8), 'stir': bars(stir, 2, 4, 6, 7, 8)},
        'd': {'picks': t, 'answer': line('r:4 | r:3 g4:.5 bb4:.5 | r:4 | r:3 ab4:.5 bb4:.5 | r:4 | r:4 | r:4 | r:4', .55, 8), 'low': climbs(c), 'glow': bars(pad(c, 56, 72, 3, .38), 5, 6, 7, 8), 'nod': comp(c, 53, 68, nods, 3, .44), 'stir': stir}}[q]
    return own | {'heart': hearts(4, .75, .62), 'slap': boogie(c), 'slapHigh': up(boogie(c), 12), 'stabs': comp(c, 50, 66, [(0, .35, 1), (1.5, .3, .8), (2.5, .3, .95)], 3, .62), 'shuffle': shuffle, 'tubs': stomps, 'pulse2': hearts(2, .5, .74), 'sax': bass(c, 38, [(0, .5, 'r'), (1.5, .4, 'r'), (2, .5, '5'), (3.5, .4, 'w')], .7), 'sparks': arp(c, 72, 89, [0, 2, 1, 3, 2, 4, 1, 3], .5, .5, 1), 'bells': arp(c, 65, 84, [3, 1, 2, 0], 1, .44, 1.4)}
song('redline2', sleeper, bpm=96, key=3, room='redline', swing=1, air=3, form=['a', 'b', 'cd', 'b'], tight=True, mix={
    'tenor': ('tenor', 'tune', 0, .06, .4, .36, {'hi': 7500}), 'mute': ('mute', 'tune', 0, -.1, .4, .36, {'hi': 7500}), 'cello': ('cello', 'tune', 0, -.12, .5, .4, {}), 'picks': ('jazz', 'tune', 0, .1, .5, .3, {}), 'answer': ('harmonica', 'tune', -5, -.35, .5, .45, {'hi': 6500}),
    **BED, 'nod': ('jazz', 'bed', -10, .3, .6, .26, {'lo': 170}), 'hums': ('oohs', 'bed', -11, -.2, .9, .4, {'lo': 170}), 'stir': ('brushes', 'bed', -15, .15, .8, .24, {}), 'dew': ('celesta', 'bed', -14, .45, .6, .6, {}), 'heart': HEART,
    **FIGHT, 'slap': ('contrabass', 'fight', -6, 0, .4, .12, {'lo': 40, 'hi': 3200, 'short': True}), 'shuffle': ('brushes', 'fight', -9, .2, .7, .18, {})})
