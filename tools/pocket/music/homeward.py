"""The end of the story (docs/boards/game/FINALE.md): the last night's song, and the music of the five films.

The last night (`linwood`, in F at 72) is somebody going home in the evening: a piano has Timmy's five notes and never gets to the fifth. A layer is a small, dusty copy of a region,
and as they come clean their instruments come back (the beds bed0 to bed3, two layers each: last.js). The last of them has the fifth note. A fight here is only sweeping: brushes, and nobody in a hurry.

`homeward` is the title's song given back whole: the same tune at the same pace, and one of the eight regions comes in on each bar of it, until everybody's playing. Film 5 begins it with the street.
Its other faces are the scenes before that: `quiet` (film 3, before he hums), `again` (what the hum turns into, and the bakery), and the story's own.
What he hums, a knocker coming off, the clock, the shop's bell and the lighthouse are effects (fx.py, fx-homeward), since each has to land with its picture."""
from songs import *

def song_of(ch): return {k: chords(v) for k, v in ch.items()}
def one(ch, lo, hi, vel): return [[at, d - .05, v[0], vel] for at, d, v in voiced([[a, d, p[:3], b, n] for a, d, p, b, n in ch], lo, hi, 1)]
def held(notes):      # the same note over again is one long one
    out = []
    for a, d, p, v in sorted(notes):
        if out and out[-1][2] == p and abs(out[-1][0] + out[-1][1] - a) < .2 and out[-1][1] < 7: out[-1][1] = a + d - out[-1][0]
        else: out.append([a, d, p, v])
    return out

# ================================================================ the last night
N = song_of(dict(a='F | Dm7 | Bbmaj7 | C7sus4 | F/A | Bb | Gm7 | C7sus4', b='Bbmaj7 | C7sus4 | Am7 | Dm7 | Gm7 | C7 | F | F', c='Dm | Am/C | Bb | F/A | Gm | Dm/F | Eb | C7sus4 C7', d='Bbmaj7 | C/Bb | Am7 | D7 | Gm7 | C7 | F/A | C7sus4'))
T = {
    'a': line('c4:.5 f4:.5 g4:1.5 c5:1.5 | r:4 | c4:.5 f4:.5 g4:1.5 d5:1.5 | r:2 bb4:1 g4:1 | c4:.5 f4:.5 g4:1.5 c5:1.5 | r:2 d5:1 bb4:1 | g4:1 a4:1 bb4:1 d5:1 | c5:3 r:1', .56, 8),      # four of the five
    'b': line('d5:1 c5:.5 bb4:.5 f4:2 | g4:1 bb4:1 c5:1.5 bb4:.5 | a4:1 c5:1 e5:1.5 c5:.5 | d5:3 r:1 | bb4:1 d5:1 f5:1.5! d5:.5 | e5:1 c5:1 bb4:1 g4:1 | a4:3 r:1 | r:2 f4:1 a4:1', .58, 8),
    'c': line('f3:2 a3:1 d4:1 | c4:3 a3:1 | bb3:1 d4:1 f4:1.5! d4:.5 | c4:3 r:1 | g3:1 bb3:1 d4:1.5 bb3:.5 | a3:2 f3:1 a3:1 | g3:1.5 bb3:.5 eb4:2! | c4:2 bb3:2', .6, 8),
    'd': line('d5:1 f5:1 a5:1.5 f5:.5 | e5:2 c5:1 g5:1 | g5:1.5 e5:.5 c5:1 e5:1 | f#5:3 r:1 | bb4:1 d5:1 g5:1.5 f5:.5 | e5:1 g5:1 bb5:1! g5:1 | a5:1 f5:1 c5:1 f5:1 | g5:3 r:1', .56, 8),
}
FIFTH = line('r:3 a5:1 | a5:3, r:1 | r:4 | r:4 | r:3 a5:1 | r:4 | r:4 | r:4', .5, 8)      # and the last of them
sweep = beat({40: '--o-..--o-..-.o.', 82: '....-.......-...'}, 8, .5)
def treads(ch): return bass(ch, 41, [(0, .9, 'r'), (1.5, .4, 'r'), (2, .9, '5'), (3.5, .4, 'w')], .56)
song('linwood', bpm=72, key=0, room='parlor', loud=-2.5, air=2.5, grow=3, dusty=True, form=['a', 'b', 'cd', 'b'], parts=lambda q: {
    {'a': 'piano', 'b': 'clarinet', 'c': 'cello', 'd': 'musicbox'}[q]: T[q],
    'left': arp(N[q], 45, 62, [0, 2, 1, None, 3, None, 1, None], .5, .36, 2.6), 'low': bass(N[q], 41, [(0, 3.8, 'r')], .42), 'strings': pad(N[q], 53, 69, 3, .3), 'motes': [[at + 2.5, 1.2, v[-1], .3] for i, (at, d, v) in enumerate(voiced(N[q], 77, 91, 3)) if i % 2 and d >= 4],
    'lane': comp(N[q], 55, 70, [(1, .4, 1), (3, .4, .85)], 3, .44), 'cliffs': [[at, d - .2, v[-1], .3] for at, d, v in voiced(N[q], 70, 84, 3)],      # Gumwood, Enamel Heights
    'boat': arp(N[q], 60, 77, [0, None, 1, 2, None, 3, 2, None], .5, .4, 1.6), 'wharf': held(one(N[q], 48, 60, .44)),      # the Canals, Bridgeworks
    'meadow': arp(N[q], 65, 84, [None, 0, None, 2, None, 1, None, 3], .5, .46, 1.8), 'cave': pad(N[q], 57, 72, 3, .36),      # Papilla Meadows, Echo Caverns
    **({'fifth': FIFTH, 'fifthLow': up(FIFTH, -12)} if q == 'a' else {}),
    'sweep': sweep, 'treads': treads(N[q]), 'offs': comp(N[q], 58, 74, [(.5, .3, .8), (2.5, .3, .9)], 2, .46),
    'sparks': arp(N[q], 77, 94, [0, 1, 2, 3, 2, 1, 3, 2], .5, .42, 1.6), 'sparksLow': arp(N[q], 60, 77, [0, 1, 2, 3], .5, .42, 1.5),
}, mix={
    'piano': ('piano', 'tune', 0, 0, .6, .4, {'hi': 6500}), 'clarinet': ('clarinet', 'tune', 0, .1, .4, .4, {}), 'cello': ('cello', 'tune', 0, -.1, .4, .42, {}), 'musicbox': ('musicbox', 'tune', 0, .1, .6, .4, {}),
    'left': ('piano', 'bed', -9, -.15, .8, .35, {'hi': 4500}), 'low': ('contrabass', 'bed', -10, 0, .3, .25, {'hi': 1500}), 'strings': ('slowstrings', 'bed', -13, 0, 1, .5, {'lo': 170, 'hi': 3800}), 'motes': ('celesta', 'bed', -14, .4, .6, .7, {}),
    'lane': ('marimba', 'grow1', -9, .35, .6, .3, {}), 'cliffs': ('crystal', 'grow1', -17, -.35, .8, .5, {}), 'boat': ('mandolin', 'grow2', -12, .3, .7, .35, {}), 'wharf': ('horn', 'grow2', -10, -.3, .5, .45, {}),
    'meadow': ('kalimba', 'grow3', -10, -.4, .7, .35, {}), 'cave': ('oohs', 'grow3', -13, .1, .9, .6, {'lo': 180}), 'fifth': ('celesta', 'grow3', -4, .15, .6, .5, {}), 'fifthLow': ('harmonica', 'grow3', -8, -.1, .4, .45, {'hi': 5000}),
    'sweep': ('brushes', 'fight', -10, .1, .8, .25, {'hi': 7000}), 'treads': ('pizz', 'fight', -5, 0, .4, .25, {}), 'offs': ('guitar', 'fight', -9, -.3, .7, .25, {}), 'sparks': ('glock', 'spark', -11, .2, .6, .45, {}), 'sparksLow': ('harp', 'spark', -9, -.2, .7, .35, {}),
})
# by the fire, everybody who made friends has come, each with a very small blanket
song('linwood_camp', small=True, secs='a', bpm=72, key=0, room='parlor', mono=True, loud=-3.5, parts=lambda _: {'caps': up(T['b'], 0), 'strum': arp(N['b'], 45, 62, [0, 2, 1, 3], 1, .42, 2.2), 'low': bass(N['b'], 40, [(0, 3, 'r')], .42), 'small': held(one(N['b'], 60, 72, .4))}, mix={
    'caps': ('kalimba', 'bed', 0, .1, .6, .4, {}), 'strum': ('guitar', 'bed', -6, -.2, .7, .3, {}), 'low': ('pizz', 'bed', -8, 0, .3, .2, {}), 'small': ('oohs', 'bed', -13, .2, .6, .5, {})})
SONGS['linwood']['modes'] = {'camp': 'linwood_camp'}

# ================================================================ film 3: before he hums, and after
E = chords('F | F | F | F | Bbmaj7 | Bbmaj7 | C7sus4 | C7sus4')
song('homeward_quiet', secs='a', bpm=60, key=0, room='hall', mono=True, loud=-10, parts=lambda _: {'air': [[0, 15.8, 53, .34], [0, 15.8, 60, .3], [16, 7.8, 53, .32], [16, 7.8, 58, .3], [24, 7.8, 55, .32], [24, 7.8, 60, .3]], 'drops': line('r:3 c6:1, | r:4 | r:2 f5:2, | r:4 | r:3 d6:1, | r:4 | r:2 c6:2, | r:4', .4, 8)}, mix={
    'air': ('viola', 'bed', 0, 0, .6, .6, {'hi': 3000}), 'drops': ('celesta', 'bed', -3, .2, .6, .8, {})})
G = song_of(dict(a='F | F/A | Bbmaj7 | F/A | Gm7 | Dm7 | Bb | C7sus4', b='F | C/E | Dm7 | Bbmaj7 | F/A | Bb | Gm7 C7 | F'))
five = line('c5:.5 f5:.5 g5:1.5 c6:.5 a5:1! | a5:3, r:1 | d5:1 f5:1 a5:1.5 g5:.5 | f5:2 c5:1 r:1 | bb4:1 d5:1 g5:1.5! f5:.5 | f5:2 e5:1 d5:1 | d5:1 c5:1 bb4:1 d5:1 | c5:3 r:1', .6, 8)      # the piano that was a long way off
low = line('c4:.5 f4:.5 g4:1.5 c5:.5 a4:1! | g4:3 e4:1 | f4:.5 a4:.5 c5:1.5 d5:.5 c5:1 | a4:2 f4:1 d4:1 | c4:.5 f4:.5 g4:1.5 c5:.5 a4:1! | d5:1.5 c5:.5 bb4:1 a4:1 | g4:1 bb4:1 a4:1 g4:1 | f4:4', .62, 8)      # his, on a clarinet, in tune now
song('homeward_again', bpm=72, key=0, secs='ab', room='hall', mono=True, loud=-2.5, parts=lambda q: {
    'a': {'piano': five, 'run': arp(G['a'][:2], 65, 82, [0, 2, 1, 3], .25, .4, 1) + soft(arp(G['a'][2:], 60, 77, [0, 2, 1, 3], .5, .4, 1.6), 1), 'left': arp(G['a'], 46, 62, [0, 2, 1, 3], 1, .4, 2.4)},
    'b': {'clarinet': low, 'small': soft(up(bars(low, 1, 5), 24), .62), 'left': arp(G['b'], 46, 62, [0, 2, 1, 3, 2, 3, 1, 2], .5, .42, 2.4), 'cello': held(one(G['b'], 46, 58, .46))},
}[q] | {'strings': [[a, d, p, v * (.45 + .55 * min(1, a / 14)) if q == 'a' else v] for a, d, p, v in pad(G[q], 53, 70, 4, .42)], 'low': bass(G[q], 41, [(0, 3.8, 'r')], .46)}, mix={
    'piano': ('piano', 'bed', 0, 0, .7, .45, {'hi': 7500}), 'run': ('pizz', 'bed', -9, .3, .6, .35, {}), 'left': ('piano', 'bed', -8, -.15, .8, .35, {'hi': 6000}), 'clarinet': ('clarinet', 'bed', 0, .1, .4, .4, {}), 'small': ('celesta', 'bed', -5, .3, .6, .5, {}),
    'cello': ('cello', 'bed', -9, -.3, .5, .4, {}), 'strings': ('slowstrings', 'bed', -8, 0, 1, .45, {'lo': 170}), 'low': ('contrabass', 'bed', -9, 0, .3, .25, {'hi': 1800})})

# ================================================================ film 5: the street, and every window
W, (ta, tb) = {q: PAGES['theme'][0][q] for q in 'ab'}, (PAGES['theme'][1][q] for q in 'ab')
def since(notes, bar): return [n for n in notes if n[0] >= (bar - 1) * 4]
def ways(q, n):      # each of the eight, in the order they were healed. n: the bar of the first time round it comes in on
    c = W[q]; hit = lambda lo, hi, at, v: comp(c, lo, hi, at, 3, v); l = {
        'lane': hit(55, 70, [(1, .4, 1), (3, .4, .9)], .5), 'cliffs': arp(c, 72, 89, [0, None, 2, None, 1, None, 3, None], .5, .42, 1.6), 'boat': arp(c, 60, 77, [0, 1, 2, 3], .5, .44, 1.2), 'wharf': hit(57, 72, [(1.5, .3, .9), (3.5, .3, .8)], .46),
        'meadow': arp(c, 65, 84, [None, 0, None, 2, None, 1, None, 3], .5, .5, 1.8), 'cave': pad(c, 57, 74, 3, .42), 'train': held(one(c, 60, 74, .5)), 'fair': arp(c, 72, 88, [0, 2, 1, 3], 1, .44, .7)}
    return l if q == 'b' else {k: since(v, i + 1) for i, (k, v) in enumerate(l.items())}
song('homeward', bpm=80, key=0, secs='ab', room='hall', loud=-1, snap=True, parts=lambda q: ways(q, 1) | {
    'a': {'piano': ta, 'celesta': soft(up(bars(ta, 1, 3, 5), 24), .7), 'left': arp(W['a'], 41, 60, [0, 1, 2, 3, 2, 1, 2, 1], .5, .4, 2.5), 'low': bass(W['a'], 41, [(0, 3.9, 'r')], .5), 'violins': soft(since(ta, 5), .8), 'strings': since(pad(W['a'], 55, 72, 4, .42), 3)},
    'b': {'flute': tb, 'violins': soft(up(tb, -12), .95), 'trumpet': soft(since(up(tb, -12), 5), .8), 'glock': soft(bars(up(tb, 12), 1, 5), .55), 'harp': arp(W['b'], 53, 72, harp8, .5, .5, 2), 'strings': pad(W['b'], 50, 69, 4, .54), 'low': bass(W['b'], 41, [(0, 2.9, 'r'), (3, 1, '5')], .62), 'timp': [[0, 1, 41, .6], [16, 1, 46, .7], [31, .9, 48, .5]], 'cym': [[0, 2, 57, .55], [16, 2, 57, .75]]},
}[q], mix={
    'piano': ('piano', 'bed', 0, 0, .7, .28, {}), 'celesta': ('celesta', 'bed', -4, .2, .6, .4, {}), 'left': ('piano', 'bed', -9, -.1, .8, .28, {}), 'violins': ('strings', 'bed', -3, -.25, .8, .4, {}), 'flute': ('flute', 'bed', 0, -.1, .5, .38, {}), 'trumpet': ('trumpet', 'bed', -6, .2, .4, .45, {'hi': 7000}), 'glock': ('glock', 'bed', -10, .3, .5, .45, {}),
    'harp': ('harp', 'bed', -9, .35, .7, .35, {}), 'strings': ('slowstrings', 'bed', -9, 0, 1, .42, {'lo': 160}), 'low': ('contrabass', 'bed', -9, 0, .3, .2, {'hi': 1800}), 'timp': ('timpani', 'bed', -10, 0, .5, .35, {}), 'cym': ('orch', 'bed', -17, 0, .8, .4, {}),
    'lane': ('marimba', 'bed', -8, .35, .5, .25, {}), 'cliffs': ('dulcimer', 'bed', -13, -.4, .6, .4, {}), 'boat': ('mandolin', 'bed', -12, .45, .6, .3, {}), 'wharf': ('banjo', 'bed', -13, -.45, .5, .25, {}),
    'meadow': ('kalimba', 'bed', -10, .25, .6, .3, {}), 'cave': ('oohs', 'bed', -11, 0, .9, .5, {'lo': 180}), 'train': ('harmonica', 'bed', -11, -.3, .5, .35, {'hi': 6000}), 'fair': ('calliope', 'bed', -14, .4, .5, .4, {'hi': 6500}),
})
SONGS['homeward']['modes'] = {'story': 'story', 'uneasy': 'story_uneasy', 'funny': 'story_funny', 'sad': 'story_sad', 'quiet': 'homeward_quiet', 'again': 'homeward_again'}
