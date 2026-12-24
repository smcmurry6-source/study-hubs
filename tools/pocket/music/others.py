"""The songs that take turns with the ones in songs.py, so a place never has only one: a second for Gumwood, two more for each time of
day in the practice, and the ten short tunes its radio learns, one for each finished set of decorations. Timmy's five notes are in all of them."""
from songs import *
from songs import SONGS, PAGES
pick8 = [0, 2, 1, 3, 2, 1, 3, 2]
def page(id, ch, tunes): PAGES[id] = (ch, tunes); return ch, tunes

# ================================================================ Gumwood, the other one: slower on its feet, in G minor, with a lantern
# swinging. A viola and a whistle where the first has a bassoon and a clarinet
ch, tn = page('gumwood2', {k: chords(v) for k, v in dict(a='Gm | Gm/F | Eb | D7 | Gm | Cm7 | F | Bb D7', b='Eb | F | Dm7 | Gm | Eb | F | Bb | D7sus4 D7', c='Cm | Gm/Bb | Ab | Eb/G | Cm | Gm | Am7b5 | D7', d='Bb | F/A | Gm | Dm/F | Eb | Bb/D | Cm7 | D7').items()}, {
    'a': line('d4:.5 g4:.5 a4:1.5 d5:.5! bb4:1 | a4:1 g4:.5 f4:.5 g4:2 | eb4:.5 g4:.5 bb4:1.5 d5:.5 c5:1 | a4:1.5 g4:.5 f#4:2 | d4:.5 g4:.5 a4:1.5 d5:.5! bb4:1 | c5:1 eb5:1 d5:.5 c5:.5 bb4:1 | a4:1.5 bb4:.5 c5:1 a4:1 | bb4:2 a4:1 f#4:1', .72, 8),
    'b': line('g5:1.5! f5:.5 eb5:1 bb4:1 | a5:1.5 g5:.5 f5:1 c5:1 | f5:.5 a5:.5 c6:1! a5:1 f5:1 | g5:2 d5:1 bb4:1 | g5:.5 bb5:.5 bb5:1! a5:.5 g5:.5 eb5:1 | f5:1 a5:1 g5:1 f5:1 | f5:.5 bb5:.5 c6:1.5 f6:.5! d6:1 | c6:1 a5:1 f#5:1 r:1', .72, 8),
    'c': line('g3:1 c4:1 eb4:1.5! d4:.5 | d4:2 bb3:1 g3:1 | c4:1 eb4:1 ab4:1.5! g4:.5 | g4:3 r:1 | eb4:1 g4:1 c5:1! bb4:1 | bb4:1.5 a4:.5 g4:1 d4:1 | c4:1 eb4:1 a4:1 g4:1 | f#4:2 d4:1 r:1', .72, 8),
    'd': line('f5:1 d5:.5 f5:.5 bb5:1! f5:1 | c5:1 a4:.5 c5:.5 f5:1 c5:1 | d5:.5 g5:.5 a5:1.5 d6:.5! bb5:1 | a5:1 f5:1 d5:2 | bb5:1 g5:.5 bb5:.5 eb5:1 g5:1 | f5:1 d5:.5 f5:.5 bb4:1 d5:1 | eb5:1 g5:1 bb5:1 a5:.5 g5:.5 | f#5:1 a5:1 d5:1 r:1', .68, 8)})
amble = [(0, 1.2, 'r'), (1.5, .4, 'r'), (2, .9, '5'), (3.5, .4, 'w')]; sway = beat({76: '......o.....o...', 82: '-.-.o.-.-.-.o.-.'}, 8, .42)
trot = beat({36: 'x..o..x...x.....', 41: '......o...o..oo.'}, 7, .8) + late(beat({36: 'x..o..x.x.x.x.x.', 41: '......o...oo.oxx'}, 1, .8), 28)
rush = beat({38: '....x..-....x..x', 40: 'o-o-o-o-o-o-o-o-', 54: '....o.......o...'}, 8, .55)
def prowl(ch, v=.72): return [[at + i * .5, .42, near(r, 43) + (0, 0, 12, 0, 7, 0, 12, 0)[i % 8] if (i % 8) != 4 else near(pcs[2], 46), v * (1.2 if i % 8 in (0, 3, 6) else .8)] for at, d, pcs, r, _ in ch for i in range(round(d * 2))]
def gum2(q):
    c = ch[q]; own = {
        'a': {'viola': tn['a'], 'pizz': bass(c, 41, amble, .68), 'guitar': comp(c, 50, 66, [(1, .5, 1), (2.5, .5, .7), (3, .5, .9)], 3, .5, .015), 'strings': bars(pad(c, 50, 67, 3, .36), 5, 6, 7, 8), 'drips': line('r:3 d6:1, | r:4 | r:3.5 g6:.5, | r:4 | r:3 bb6:1, | r:4 | r:3 f6:.5, c7:.5, | r:4', .4, 8), 'ticks': sway},
        'b': {'whistle': tn['b'], 'viola': soft(up(bars(tn['b'], 1, 2, 5, 6), -12), .7), 'pizz': bass(c, 41, amble, .7), 'guitar': arp(c, 50, 67, pick8, .5, .48, 2), 'strings': pad(c, 50, 69, 4, .44), 'harp': comp(c, 62, 79, [(0, 2, 1)], 3, .42, .09), 'ticks': sway},
        'c': {'celloTune': tn['c'], 'harp': arp(c, 55, 74, [0, 1, 2, 3, 2, 1, 2, 1], .5, .46, 2), 'pizz': bass(c, 41, [(0, .9, 'r'), (3, .5, '5')], .6), 'strings': pad(c, 53, 70, 3, .36), 'drips': line('r:4 | r:3 g6:1, | r:4 | r:3 bb6:.5, eb7:.5, | r:4 | r:3 d6:1, | r:4 | r:4', .4, 8)},
        'd': {'whistle': tn['d'], 'pizz': bass(c, 41, [(0, .8, 'r'), (2, .8, '5')], .7), 'marimba': comp(c, 53, 69, [(1, .4, 1), (2.5, .3, .7), (3, .4, .9)], 3, .52), 'guitar': arp(c, 50, 67, pick8, .5, .42, 2), 'strings': bars(pad(c, 50, 67, 3, .34), 3, 4, 7, 8), 'ticks': sway}}[q]
    return own | {'prowl': prowl(c), 'pluckProwl': prowl(c), 'trot': trot, 'rush': rush, 'stabs': comp(c, 50, 67, [(.5, .3, .8), (2.5, .3, 1)], 3, .6), 'glockSpark': arp(c, 74, 91, [0, 2, 1, 3, 2, 1, 3, 2], .25, .5, 2), 'harpSpark': arp(c, 62, 79, [0, 1, 2, 3], .5, .5, 1.5)}
song('gumwood2', gum2, bpm=92, key=2, room='burrow', swing=.7, form=['a', 'b', 'cd', 'b'], mix={
    'viola': ('viola', 'tune', 0, -.12, .5, .32, {}), 'whistle': ('flute', 'tune', 0, .12, .4, .36, {}), 'celloTune': ('cello', 'tune', 0, -.1, .4, .34, {}),
    'pizz': ('pizz', 'bed', -4, 0, .3, .2, {}), 'guitar': ('guitar', 'bed', -7, .3, .7, .25, {}), 'marimba': ('marimba', 'bed', -8, -.35, .6, .25, {}), 'strings': ('slowstrings', 'bed', -11, 0, 1, .42, {'lo': 170}), 'harp': ('harp', 'bed', -9, -.35, .7, .34, {}), 'drips': ('celesta', 'bed', -14, .5, .6, .7, {}), 'ticks': ('kit', 'bed', -17, -.4, .5, .3, {}),
    'prowl': ('cello', 'fight', -8, 0, .5, .16, {'lo': 55}), 'pluckProwl': ('pizz', 'fight', -6, 0, .4, .14, {}), 'trot': ('orch', 'fight', -5, 0, .5, .2, {}), 'rush': ('brushes', 'fight', -9, 0, .6, .14, {}), 'stabs': ('horn', 'fight', -10, 0, .5, .3, {'short': True}),
    'glockSpark': ('glock', 'spark', -9, 0, .5, .4, {}), 'harpSpark': ('harp', 'spark', -9, 0, .5, .3, {})})

# ================================================================ the practice. Each: what plays the tune in each section, and what is under it
def daytime(id, pages, tunes, who, under, mix, **kw):
    beats = kw.get('beats', 4); c, t = page(id, {k: chords(v, beats) for k, v in zip('abcd', pages)}, {k: line(v, .64, 8, beats) for k, v in zip('abcd', tunes)})
    song(id, lambda q: {f'{w}Tune': up(soft(t[q], v), k) for w, k, v in who[q]} | under(q, c[q]), form=['a', 'b', 'cd', 'b'], mix=mix, **kw)
tune = lambda inst, level=0, pan=0, echo=.3, **m: (inst, 'tune', level, pan, .4, echo, m)
STR = ('slowstrings', 'bed', -13, 0, 1, .4, {'lo': 180}); BR = ('brushes', 'bed', -13, .2, .7, .14, {}); BASS = ('bass', 'bed', -5, 0, .2, .08, {})
stroll2 = [(0, 1.4, 'r'), (1.5, .45, '5'), (2, 1.4, '5'), (3.5, .45, 'w')]

# morning 2: the kettle's on. In C, on a piano and a clarinet
daytime('morning2', ('C | Am7 | Fmaj7 | G | C/E | F | Dm7 | G7sus4', 'F | G | Em7 | Am7 | F | G | C | C', 'Am | Em | F | C | Dm7 | Am | D7 | G7', 'Fmaj7 | Em7 | Dm7 | C | Fmaj7 | Em7 | Dm7 | G7'), (
    'g4:.5 c5:.5 d5:1.5 g5:.5! e5:1 | c5:2 a4:1 c5:1 | a4:.5 c5:.5 e5:1.5 f5:.5 e5:1 | d5:3 r:1 | g4:.5 c5:.5 d5:1.5 g5:.5! e5:1 | f5:1 a5:1 g5:.5 f5:.5 c5:1 | d5:1 f5:1 e5:.5 d5:.5 a4:1 | c5:2 d5:1 r:1',
    'a5:1 f5:.5 a5:.5 c6:1! a5:1 | b5:1 g5:.5 b5:.5 d5:2 | g5:1 e5:.5 g5:.5 b5:1! g5:1 | a5:1.5 g5:.5 e5:2 | f5:.5 a5:.5 c6:1! b5:.5 a5:.5 f5:1 | g5:1 b5:1 a5:1 g5:1 | g5:.5 c6:.5 d6:1.5 g6:.5! e6:1 | c6:2 r:2',
    'c5:1 e5:1 a5:1.5! g5:.5 | g5:2 e5:1 b4:1 | a4:1 c5:1 f5:1.5 e5:.5 | e5:3 r:1 | d5:1 f5:1 a5:1! f5:1 | e5:1.5 c5:.5 a4:2 | f#5:1 a5:1 c6:1 a5:1 | b5:2 g5:1 r:1',
    'e5:1 c5:.5 e5:.5 a5:1! e5:1 | d5:1 b4:.5 d5:.5 g5:1 d5:1 | c5:1 a4:.5 c5:.5 f5:1 c5:1 | g4:1 c5:1 e5:2 | a5:1 e5:.5 a5:.5 c6:1! a5:1 | g5:1 d5:.5 g5:.5 b5:1 g5:1 | f5:1 a5:1 c6:1 a5:1 | b5:1 a5:.5 g5:.5 f5:1 r:1'),
    {'a': [('piano', 0, 1)], 'b': [('clarinet', -12, 1), ('piano', 0, .6)], 'c': [('clarinet', 0, 1)], 'd': [('piano', 0, 1)]},
    lambda q, c: {'pluck': arp(c, 52, 69, pick8, .5, .5, 2) if q in 'ac' else comp(c, 52, 69, [(0, .9, 1), (1.5, .5, .8), (2.5, .5, .7), (3, .8, .9)], 4, .5, .015), 'bass': bass(c, 36, stroll2, .62), 'brush': beat({40: 'o.-.x.-.o.-.x.--', 36: 'o.......o.......'}, 8, .42), 'strings': pad(c, 55, 71, 3, .36) if q != 'a' else bars(pad(c, 55, 71, 3, .34), 5, 6, 7, 8)},
    {'pianoTune': tune('piano', 0, .1), 'clarinetTune': tune('clarinet', 0, -.12), 'pluck': ('guitar', 'bed', -4, -.25, .8, .2, {}), 'bass': BASS, 'brush': BR, 'strings': STR}, bpm=98, key=-5, room='parlor', air=1.5)
# morning 3: a waltz for sweeping up. In D, a whistle and a harp
daytime('morning3', ('D | A/C# | Bm7 | F#m | G | D/F# | Em7 | A7', 'G | A | F#m7 | Bm | G | A7 | D | D', 'Bm | F#m | G | D | Em | Bm | E7 | A7', 'Gmaj7 | F#m7 | Em7 | D | Gmaj7 | F#m7 | Em7 | A7'), (
    'a4:1 d5:1 e5:1 | a5:2! f#5:1 | d5:1 f#5:1 b5:1 | a5:2 r:1 | b5:1 a5:1 g5:1 | f#5:1 d5:1 a4:1 | b4:1 e5:1 g5:1 | e5:2 r:1', 'b5:1.5 a5:.5 g5:1 | c#6:1.5 b5:.5 a5:1 | a5:1 c#6:1! e6:1 | d6:2 b5:1 | b5:1 d6:1! b5:1 | a5:1 g5:1 e5:1 | a4:.5 d5:.5 e5:1 a5:1 | f#5:3',
    'f#5:1 b5:1 c#6:1 | c#6:2! a5:1 | b5:1 g5:1 d5:1 | f#5:2 d5:1 | g5:1 b5:1 e5:1 | f#5:2 b4:1 | e5:1 g#5:1 b5:1 | a5:2 g5:1', 'f#5:1 g5:1 b5:1 | a5:2 c#5:1 | d5:1 e5:1 g5:1 | f#5:2 a4:1 | b5:1 f#5:1 g5:1 | a5:1 e5:1 c#5:1 | d5:1 g5:1 b5:1 | c#6:1 a5:1 g5:1'),
    {'a': [('whistle', 0, 1)], 'b': [('flute', 0, 1), ('whistle', -12, .6)], 'c': [('flute', 0, 1)], 'd': [('bell', 0, 1), ('whistle', 0, .7)]},
    lambda q, c: {'harp': arp(c, 52, 71, [0, 2, 3, 1, 3, 2], .5, .48, 2), 'bass': bass(c, 38, [(0, 2.7, 'r')], .6), 'chop': comp3(c, 55, 71), 'strings': pad(c, 55, 71, 3, .36) if q != 'a' else [], 'brush': beat3({40: '....o...-...'.replace('.', '.'), 82: '....-...-...'}, 8, .42)},
    {'whistleTune': tune('recorder', 0, -.1), 'fluteTune': tune('flute', 0, .1), 'bellTune': tune('glock', -7, .3, .4), 'harp': ('harp', 'bed', -3, -.25, .8, .25, {}), 'bass': BASS, 'chop': ('guitar', 'bed', -8, .3, .6, .2, {}), 'brush': BR, 'strings': STR}, bpm=126, beats=3, key=-3, room='parlor', air=1.5) if False else None
