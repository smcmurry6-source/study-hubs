"""Deep Pocket's music, note by note. Timmy's five notes (sol do re sol mi: c f g C a in F) are in every one of these: plain in the
theme, in the minor in Gumwood, as a lullaby at night, and with one note bent wrong for the boss.

A song is sections of eight bars, played in the order `form` says; where form offers two, the player picks one each time round.
Each part belongs to a layer: bed (always there), tune (rests while there's a question to read), fight (comes in with the first
question; in the boss's song, when it gets grumpy) and spark (four right in a row). What reacts to the rest of the game is in moods.py.
mix: part: (instrument, layer, loudness against the tune, pan, width, echo, more)."""
from band import line, chords, voiced, near, pitch

# ---------- ways of playing under a tune ----------
def pad(ch, lo, hi, n=4, vel=.5, skip_root=True, gap=.05): return [[at, d - gap, p, vel] for at, d, v in voiced(ch, lo, hi, n, skip_root) for p in v]
def comp(ch, lo, hi, hits, n=3, vel=.55, roll=0, skip_root=True):
    """The chord at these places in the bar: (beat, length, how loud)."""
    out = []
    for at, d, v in voiced(ch, lo, hi, n, skip_root):
        for b, l, k in hits:
            if at % 4 <= b < at % 4 + d or (d >= 4 and b < d): out += [[at - at % 4 + b + i * roll, l, p, vel * k * (1 - .06 * (len(v) - 1 - i))] for i, p in enumerate(v)]
    return out
def arp(ch, lo, hi, order, step=.5, vel=.5, ring=1., n=4, accent=(1, .82, .9, .8)):
    out = []
    for at, d, v in voiced(ch, lo, hi, n):
        for i in range(round(d / step)): k = order[i % len(order)]; k is None or out.append([at + i * step, step * ring if ring > 1 else step, v[k % len(v)] + 12 * (k // len(v)), vel * accent[i % len(accent)]])
    return out
def bass(ch, about, hits, vel=.7):
    """(beat, length, which: r the bass note, 5 a fifth, 8 an octave, w a step into the next chord)."""
    out = []
    for i, (at, d, pcs, b, name) in enumerate(ch):
        root = near(b, about); nxt = near(ch[(i + 1) % len(ch)][3], root); fifth = near(pcs[2], root - 4 if root - 5 >= about - 9 else root + 6)
        for t, l, what in hits:
            if t < d: out.append([at + t, l, {'r': root, '5': fifth, '8': root + 12, 'w': nxt + (1 if nxt < root else -1) if nxt != root else fifth}[what], vel * (1 if t == 0 else .86)])
    return out
def beat(rows, bars, vel=.7, per=4, skip=()):
    """{key: 'x..o'}: x full, o softer, - barely. One letter is a quarter of a beat, or per to the beat; a row repeats to fill."""
    out = []
    for key, row in rows.items():
        row = row.replace(' ', ''); total = bars * 4 * per
        for i in range(total):
            c = row[i % len(row)]
            if c != '.' and i // (4 * per) not in skip: out.append([i / per, .2, key, vel * {'x': 1, 'o': .68, '-': .42}[c]])
    return out
def up(notes, k): return [[a, d, p + k, v] for a, d, p, v in notes]
def soft(notes, k): return [[a, d, p, v * k] for a, d, p, v in notes]
def bars(notes, *which, beats=4): return [n for n in notes if int(n[0] // beats) + 1 in which]
def late(notes, by): return [[a + by, d, p, v] for a, d, p, v in notes]

SONGS, PAGES = {}, {}      # PAGES: each song's chords and tunes, for moods.py to play another way
def song(id, parts, secs='abcd', **kw): SONGS[id] = {'beats': 4, 'swing': 0, 'form': list(secs), **kw, 'parts': {s: parts(s) for s in secs}}      # worked out here: the next song uses the same names

# ================================================================ the title
A, B, C, D = 'F | Dm7 | Bbmaj7 | C7sus4 C | F/A | Bb | Gm7 | C7sus4', 'F | C/E | Dm7 | Am7 | Bbmaj7 | F/A | Gm7 | C7sus4 C', 'Dm | Am/C | Bb | F | Gm | Dm/F | Eb | C7sus4 C7', 'Bbmaj7 | C | Am7 | Dm7 | Bbmaj7 | C/Bb | Am7 D7 | Gm7 C7'
a, b, c, d = map(chords, (A, B, C, D))
ta = line('c4:.5 f4:.5 g4:1.5 c5:.5 a4:1! | a4:2, g4:1 f4:1 | c4:.5 f4:.5 g4:1.5 d5:.5 c5:1 | c5:1, bb4:1 a4:.5 g4:1.5 | c4:.5 f4:.5 g4:1.5 c5:.5 a4:1! | d5:1.5 c5:.5 bb4:1 a4:1 | g4:1 a4:1 bb4:1 d5:1 | c5:3 r:1', .68, 8)
tb = line('c5:.5 f5:.5 g5:1.5 c6:.5! a5:1 | g5:2 e5:1 g5:1 | f5:.5 a5:.5 c6:1.5 d6:.5 c6:1 | a5:2 g5:1 e5:1 | d5:.5 f5:.5 a5:1.5 bb5:.5 a5:1 | f5:1.5 g5:.5 a5:1 c6:1! | bb5:1.5 a5:.5 g5:2 | f5:1.5 g5:.5 e5:2', .74, 8)
tc = line('a4:.5 d5:.5 e5:1.5 a5:.5 f5:1 | e5:2 c5:1 a4:1 | bb4:.5 d5:.5 f5:1.5 g5:.5 f5:1 | c5:3 r:1 | g4:.5 bb4:.5 d5:1.5 f5:.5 d5:1 | a4:2 d5:1 e5:1 | g5:1.5 f5:.5 eb5:1 bb4:1 | c5:1 d5:1 e5:2', .66, 8)
td = line('d5:1 f5:1 a5:1.5 g5:.5 | g5:2 e5:1 c5:1 | c5:1 e5:1 g5:1.5 a5:.5 | a5:2 f5:1 e5:1 | d5:1 f5:1 a5:1.5 bb5:.5 | c6:2 bb5:1 g5:1 | a5:2 f#5:1 a5:1 | bb5:1 d5:1 e5:2', .62, 8)
harp8 = [0, 1, 2, 3, 4, 3, 2, 1]
horn = line('r:2 a3:1 c4:1 | c4:2 g3:2 | r:1 f3:1 a3:1 c4:1 | c4:2 e4:2 | d4:3 r:1 | c4:2 a3:2 | d4:2 bb3:2 | bb3:2 c4:2', .55, 8)
PAGES['theme'] = {'a': a, 'b': b, 'c': c, 'd': d}, {'a': ta, 'b': tb, 'c': tc, 'd': td}
song('theme', bpm=80, key=0, room='hall', form=['a', 'b', 'cd', 'b'], parts=lambda s: {
    'a': {'tunePiano': ta, 'tuneCelesta': soft(up(bars(ta, 1, 3, 5), 24), .7), 'left': arp(a, 41, 60, [0, 1, 2, 3, 2, 1, 2, 1], .5, .4, 2.5), 'low': bass(a, 41, [(0, 3.9, 'r')], .5), 'strings': bars(pad(a, 55, 72, 4, .42), 5, 6, 7, 8), 'glock': line('r:28 r:3 c6:.5, f6:.5,', .4)},
    'b': {'flute': tb, 'violins': soft(up(tb, -12), .85), 'horn': horn, 'harp': arp(b, 53, 72, harp8, .5, .5, 2), 'strings': pad(b, 50, 69, 4, .52), 'low': bass(b, 41, [(0, 2.9, 'r'), (3, 1, '5')], .62), 'pluck': bass(b, 41, [(0, 1, 'r'), (2, 1, '5')], .55), 'glock': line('r:3 f6:.5, g6:.5 | r:4 | r:3 a6:.5, f6:.5 | r:4 | r:3 a6:.5, d6:.5 | r:4 | r:4 | r:2 c6:.5, e6:.5 g6:1,', .5, 8)},
    'c': {'clarinet': tc, 'left': arp(c, 46, 65, [0, 2, 1, 3, 2, 3, 1, 2], .5, .42, 2.5), 'strings': pad(c, 50, 67, 3, .42), 'low': bass(c, 41, [(0, 3.9, 'r')], .52), 'cello': line('f3:4 | e3:4 | d3:2 f3:2 | a3:3 g3:1 | g3:2 bb3:2 | a3:4 | g3:2 bb3:2 | f3:2 e3:2', .5, 8)},
    'd': {'tuneCelesta': up(td, 0), 'vibes': soft(up(td, -12), .8), 'harp': arp(d, 53, 72, [0, 1, 2, 3], .5, .42, 2), 'horn': line('f3:4 | g3:4 | g3:2 e3:2 | f3:4 | a3:4 | g3:2 bb3:2 | c4:2 c4:2 | bb3:2 bb3:2', .46, 8), 'strings': pad(d, 50, 69, 3, .42), 'pluck': bass(d, 41, [(0, 1.5, 'r'), (2, 1, '5')], .52), 'low': bass(d, 41, [(0, 3.9, 'r')], .42)},
}[s], mix={
    'tunePiano': ('piano', 'tune', 0, 0, .7, .25, {}), 'tuneCelesta': ('celesta', 'tune', -3, .2, .6, .4, {}), 'flute': ('flute', 'tune', 0, -.1, .5, .38, {}), 'violins': ('strings', 'tune', -5, -.25, .8, .4, {}), 'clarinet': ('clarinet', 'tune', 0, .1, .4, .34, {}), 'vibes': ('vibes', 'tune', -5, -.2, .6, .35, {}),
    'left': ('piano', 'bed', -8, -.1, .8, .28, {}), 'harp': ('harp', 'bed', -8, .35, .7, .35, {}), 'strings': ('slowstrings', 'bed', -10, 0, 1, .42, {'lo': 160}), 'horn': ('horn', 'bed', -9, .3, .5, .45, {}), 'cello': ('cello', 'bed', -9, -.35, .5, .4, {}), 'low': ('contrabass', 'bed', -10, 0, .3, .2, {'hi': 1800}), 'pluck': ('pizz', 'bed', -11, 0, .4, .3, {}), 'glock': ('glock', 'bed', -15, -.35, .5, .5, {}),
})

# ================================================================ Gumwood
A, B, C, D = 'Dm | Dm | G | G | Bb | F/A | Gm7 | A7sus4 A7', 'Dm | Bb | F | C | Dm | Bb | Gm7 C7 | F A7', 'Bb | C | Am | Dm | Bb | C | F | A7', 'Gm | Dm | A7 | Dm | Gm | Dm | E7 | A7'
a, b, c, d = map(chords, (A, B, C, D))
ta1 = line('d3:.5! r:.5 a3:.5 r:.5 g3:.5 f3:.5 e3:.5 f3:.5 | d3:1 r:1 a3:.5, g3:.5 f3:.5 e3:.5 | d3:.5! r:.5 b3:.5 r:.5 a3:.5 g3:.5 f3:.5 g3:.5 | d3:1 r:3', .72)
ta2 = line('r:4 | r:4 | r:4 | r:2 d5:.5, e5:.5 g5:.5 e5:.5 | d5:1.5 f5:.5! d5:1 bb4:1 | c5:1.5 a4:.5 f4:1 a4:1 | bb4:.5 a4:.5 g4:1 d5:1 f5:1 | e5:1.5 d5:.5 c#5:1 r:1', .7, 8)
tb = line('a4:.5 d5:.5 e5:1.5 a5:.5! f5:1 | d5:1.5 c5:.5 bb4:1 d5:1 | a4:.5 c5:.5 f5:1.5 a5:.5 g5:1 | e5:2 c5:1 e5:1 | a4:.5 d5:.5 e5:1.5 a5:.5! f5:1 | bb5:1.5 a5:.5 f5:1 d5:1 | g5:1 f5:1 e5:1 g5:1 | f5:2 e5:1 c#5:1', .72, 8)
tc = line('f3:2 d4:1 f4:1 | e4:2 g4:1 e4:1 | c4:2 e4:1 a3:1 | d4:3 r:1 | d4:1.5 f4:.5 bb4:1! a4:1 | g4:2 e4:1 g4:1 | a4:2 f4:1 c4:1 | e4:1.5 d4:.5 c#4:1 r:1', .7, 8)
td = line('d5:.5 g5:.5 bb5:.5! a5:.5 g5:.5 d5:.5 bb4:1 | a4:.5 d5:.5 f5:.5 e5:.5 d5:1 r:1 | e5:.5 g5:.5 c#5:.5 e5:.5 a4:1 c#5:1 | d5:1 f5:.5 e5:.5 d5:1 r:1 | g5:.5 a5:.5 bb5:1! a5:.5 g5:.5 d5:1 | f5:.5 g5:.5 a5:1 f5:1 d5:1 | e5:.5 g#5:.5 b5:1! g#5:.5 e5:.5 d5:1 | c#5:1 e5:.5 g5:.5 a5:1 r:1', .68, 8)
oom = [(0, .8, 'r'), (2, .8, '5')]; chop = [(1, .4, 1), (3, .4, .9)]; skip = [(1, .4, 1), (2.5, .3, .7), (3, .4, .9)]; tick = beat({76: '....o.......o...', 77: '..............-.'}, 8, .5)
def drive(ch, v=.72):      # low strings that won't sit still
    return [n for at, d, pcs, r, _ in ch for i in range(round(d * 2)) for n in [[at + i * .5, .42, near(r, 43) + (12 if i % 8 in (3, 6) else 0) if i % 8 != 5 else near(pcs[2], 46), v * (1.15 if i % 8 in (0, 3, 6) else .8)]]]
thump = beat({36: 'x.....x...x.....', 41: '....o.......o.o.'}, 7, .8) + late(beat({36: 'x.....x...x.....', 41: '....o.o.x.o.x.xx'}, 1, .8), 28)
hats = beat({38: '....x..-....x.-.', 40: 'o.-.o.-.o.-.o.-.', 54: '..o...o...o...o.'}, 8, .55)
def stab(ch): return comp(ch, 50, 67, [(1.5, .3, 1), (3.5, .3, .8)], 3, .6)
def rain(ch): return arp(ch, 74, 91, [0, 1, 2, 3, 2, 1, 3, 2], .25, .5, 2)
PAGES['gumwood'] = {'a': a, 'b': b, 'c': c, 'd': d}, {'a': ta1 + ta2, 'b': tb, 'c': tc, 'd': td}
song('gumwood', bpm=96, key=0, room='burrow', swing=.55, form=['a', 'b', 'cd', 'b'], parts=lambda s: {
    'a': {'bassoon': ta1, 'clarinet': ta2, 'pizz': bass(a, 40, oom, .7), 'marimba': comp(a, 53, 69, chop, 3, .5), 'strings': bars(pad(a, 50, 67, 3, .36), 5, 6, 7, 8), 'drips': line('r:4 | r:3 a6:1, | r:4 | r:3.5 d7:.5, | r:4 | r:3 f6:1, | r:4 | r:3 e6:.5, a6:.5,', .4, 8), 'ticks': tick},
    'b': {'clarinet': tb, 'recorder': soft(up(bars(tb, 1, 5), 12), .7), 'pizz': bass(b, 40, oom + [(3.5, .4, 'w')], .72), 'marimba': comp(b, 53, 69, skip, 3, .52), 'strings': pad(b, 50, 69, 4, .44), 'harp': arp(b, 57, 74, [0, 2, 1, 3], .5, .42, 2), 'drips': line('r:4 | r:4 | r:3 c7:1, | r:4 | r:4 | r:3 f6:.5, bb6:.5, | r:4 | r:4', .4, 8), 'ticks': tick},
    'c': {'celloTune': tc, 'harp': arp(c, 53, 72, harp8, .5, .46, 2), 'vibes': comp(c, 60, 76, [(0, 3, 1)], 3, .4, .06), 'pizz': bass(c, 40, [(0, .9, 'r')], .62), 'strings': pad(c, 53, 70, 3, .36), 'drips': line('r:3 d6:1, | r:4 | r:3 e6:.5, a6:.5, | r:4 | r:3 f6:1, | r:4 | r:3 c7:1, | r:4', .4, 8)},
    'd': {'recorder': td, 'bassoonLow': bass(d, 45, [(0, .4, 'r'), (1, .3, '5'), (2, .4, 'r'), (3, .3, '5')], .6), 'pizz': bass(d, 40, oom, .7), 'marimba': comp(d, 53, 69, skip, 3, .52), 'strings': bars(pad(d, 50, 67, 3, .34), 3, 7, 8), 'ticks': tick},
}[s] | {'drive': drive(chs := {'a': a, 'b': b, 'c': c, 'd': d}[s]), 'pluckDrive': drive(chs), 'thump': thump, 'hats': hats, 'stabs': stab(chs), 'glockSpark': rain(chs), 'harpSpark': arp(chs, 62, 79, [0, 1, 2, 3], .5, .5, 1.5)}, mix={
    'bassoon': ('bassoon', 'tune', 0, -.15, .4, .28, {}), 'clarinet': ('clarinet', 'tune', 0, .12, .4, .3, {}), 'recorder': ('recorder', 'tune', -2, .2, .4, .36, {}), 'celloTune': ('cello', 'tune', 0, -.1, .4, .34, {}),
    'pizz': ('pizz', 'bed', -4, 0, .3, .2, {}), 'marimba': ('marimba', 'bed', -8, .35, .6, .25, {}), 'strings': ('slowstrings', 'bed', -11, 0, 1, .42, {'lo': 170}), 'harp': ('harp', 'bed', -9, -.35, .7, .34, {}), 'vibes': ('vibes', 'bed', -11, .3, .7, .4, {}), 'bassoonLow': ('bassoon', 'bed', -8, -.25, .3, .2, {'short': True}), 'drips': ('celesta', 'bed', -14, .5, .6, .7, {}), 'ticks': ('kit', 'bed', -17, -.4, .5, .3, {}),
    'drive': ('cello', 'fight', -8, 0, .5, .16, {'lo': 55}), 'pluckDrive': ('pizz', 'fight', -6, 0, .4, .14, {}), 'thump': ('orch', 'fight', -5, 0, .5, .2, {}), 'hats': ('brushes', 'fight', -9, 0, .6, .14, {}), 'stabs': ('horn', 'fight', -10, 0, .5, .3, {'short': True}),
    'glockSpark': ('glock', 'spark', -9, 0, .5, .4, {}), 'harpSpark': ('harp', 'spark', -9, 0, .5, .3, {}),
})

# ================================================================ the practice, in the morning
A, B, C, D = 'G | Cadd9 | G/B | D | Em7 | C | Am7 | D7', 'C | D | Bm7 | Em | C | D | G | G', 'Em | Bm | C | G | Am | Em | F | D7sus4 D7', 'Cmaj7 | Bm7 | Am7 | G | Cmaj7 | Bm7 E7 | Am7 | D7'
a, b, c, d = map(chords, (A, B, C, D))
ta = line('d5:.5 g5:.5 a5:1.5 d6:.5! b5:1 | g5:2 e5:1 g5:1 | d5:.5 g5:.5 a5:1.5 b5:.5 g5:1 | a5:3 r:1 | b5:1 g5:.5 b5:.5 d6:1! b5:1 | c6:1.5 b5:.5 g5:1 e5:1 | a5:1 c6:1 b5:.5 a5:.5 g5:1 | f#5:1 a5:2 r:1', .66, 8)
tb = line('e5:.5 g5:.5 g5:.5 e5:.5 c5:1 e5:1 | f#5:1.5 a5:.5! f#5:1 d5:1 | d5:.5 f#5:.5 a5:.5 f#5:.5 b5:1! a5:1 | g5:2 e5:1 r:1 | e5:.5 g5:.5 c6:1! b5:.5 a5:.5 g5:1 | a5:1 f#5:1 d5:1 f#5:1 | g5:1.5 a5:.5 b5:1 d6:1! | g5:2 r:2', .68, 8)
tc = line('b4:1 e5:1 g5:1.5 f#5:.5 | f#5:2 d5:1 b4:1 | c5:1 e5:1 g5:1.5 a5:.5 | b5:2 g5:1 d5:1 | c5:1 e5:1 a5:1.5! g5:.5 | g5:1 e5:1 b4:1 e5:1 | f5:1.5 a5:.5 c6:1 a5:1 | g5:2 f#5:2', .64, 8)
td = line('g5:1 e5:.5 g5:.5 b5:1 g5:1 | f#5:1 d5:.5 f#5:.5 a5:1 f#5:1 | e5:1 c5:.5 e5:.5 g5:1 e5:1 | d5:2 b4:1 d5:1 | g5:1 e5:.5 g5:.5 b5:1 d6:1! | d6:1 b5:1 g#5:1 b5:1 | c6:1.5 b5:.5 a5:1 e5:1 | f#5:1 a5:1 c6:1 r:1', .62, 8)
pick = [0, 2, 1, 3, 2, 1, 3, 2]; walk = [(0, 1.4, 'r'), (1.5, .45, '5'), (2, 1.4, '5'), (3.5, .45, 'w')]
shake = beat({40: 'o.-.x.-.o.-.x.-.', 36: 'o.....o.........', 82: '--o---o---o---o-'}, 8, .45); shake[-3:] = []
PAGES['morning'] = {'a': a, 'b': b, 'c': c, 'd': d}, {'a': ta, 'b': tb, 'c': tc, 'd': td}
song('morning', air=1.5, bpm=104, key=2, room='parlor', form=['a', 'b', 'cd', 'b'], parts=lambda s: {
    'a': {'flute': ta, 'guitar': arp(a, 50, 67, pick, .5, .52, 2.2), 'bass': bass(a, 35, walk, .62), 'brush': shake, 'strings': bars(pad(a, 55, 71, 3, .34), 5, 6, 7, 8), 'glock': line('r:4 | r:4 | r:4 | r:1 d6:.5, a6:.5, f#6:1, r:1 | r:4 | r:4 | r:4 | r:3 d6:.5, a6:.5,', .45, 8)},
    'b': {'clarinet': tb, 'glockTune': soft(up(bars(tb, 1, 3, 5, 7), 12), .7), 'guitar': comp(b, 50, 67, [(0, 1, 1), (1, .5, .7), (1.5, 1, .9), (2.5, .5, .7), (3, .9, .85)], 4, .5, .018), 'bass': bass(b, 35, walk, .66), 'brush': shake, 'strings': pad(b, 55, 72, 4, .38), 'left': line('r:4 | ' * 7 + 'b4:.5, d5:.5 g5:1, r:2', .5, 8)},
    'c': {'flute': tc, 'guitar': arp(c, 50, 67, pick, .5, .48, 2.2), 'bass': bass(c, 35, [(0, 2.8, 'r'), (3, .9, '5')], .58), 'strings': pad(c, 55, 72, 4, .4), 'brush': beat({40: 'o...o...o...o...'}, 8, .34), 'clarinetLow': line('g4:4 | f#4:4 | e4:4 | d4:4 | e4:4 | e4:4 | a4:4 | g4:2 f#4:2', .42, 8)},
    'd': {'glockTune': td, 'whistle': soft(td, .85), 'guitar': comp(d, 50, 67, [(0, .5, 1), (1.5, .5, .9), (3, .5, .8)], 4, .5, .015), 'bass': bass(d, 35, walk, .62), 'brush': shake},
}[s], mix={
    'flute': ('flute', 'tune', 0, .1, .4, .3, {}), 'clarinet': ('clarinet', 'tune', 0, -.1, .4, .26, {}), 'glockTune': ('glock', 'tune', -7, .3, .5, .36, {}), 'whistle': ('recorder', 'tune', -1, -.15, .4, .32, {}),
    'guitar': ('guitar', 'bed', -4, -.25, .8, .2, {}), 'bass': ('bass', 'bed', -5, 0, .2, .08, {}), 'brush': ('brushes', 'bed', -13, .2, .7, .14, {}), 'strings': ('slowstrings', 'bed', -13, 0, 1, .4, {'lo': 180}), 'glock': ('glock', 'bed', -14, .4, .5, .45, {}), 'left': ('piano', 'bed', -8, .2, .7, .25, {}), 'clarinetLow': ('clarinet', 'bed', -10, .35, .4, .3, {}),
})

# ================================================================ the practice, in the evening
A, B, C, D = 'Bbmaj7 | Gm7 | Cm7 | F7 | Dm7 | G7 | Cm7 | F7', 'Ebmaj7 | Edim7 | Bb/F | G7 | Cm7 | F7 | Bb6 | Bb6 F7', 'Gm | Gm/F | Ebmaj7 | D7 | Gm | C7 | Cm7 | F7', 'Cm7 | F7 | Dm7 | Gm7 | Cm7 | F7 | Fm7 | Bb7'
a, b, c, d = map(chords, (A, B, C, D))
ta = line('f4:.5 bb4:.5 c5:1.5 f5:.5! d5:1 | bb4:2 r:1 d5:1 | eb5:1.5 d5:.5 c5:1 g4:1 | a4:1 c5:1 eb5:1 c5:1 | d5:.5 f5:.5 a5:1.5! g5:.5 f5:1 | f5:1 d5:1 b4:1 d5:1 | eb5:1 g5:1 f5:.5 eb5:.5 c5:1 | d5:1.5 c5:.5 a4:1 r:1', .62, 8)
tb = line('g4:.5 bb4:.5 d5:1.5 eb5:.5 d5:1 | db5:1.5 bb4:.5 g4:1 bb4:1 | d5:1.5 f5:.5! d5:1 bb4:1 | b4:1 d5:1 f5:1 d5:1 | eb5:1 c5:.5 eb5:.5 g5:1! f5:1 | eb5:1 c5:1 a4:1 c5:1 | bb4:3 r:1 | r:4', .64, 8)
tc = line('d5:2 bb4:1 g4:1 | g4:1 bb4:1 d5:2 | g5:1.5! f5:.5 d5:1 bb4:1 | c5:1 a4:1 f#4:1 a4:1 | g4:.5 bb4:.5 d5:1 g5:1.5! f5:.5 | e5:2 c5:1 bb4:1 | c5:1 eb5:1 g5:1 eb5:1 | c5:2 a4:1 r:1', .62, 8)
td = line('eb5:.5 g5:.5 bb5:1! g5:1 eb5:1 | c5:1 a4:.5 c5:.5 eb5:1 c5:1 | d5:.5 f5:.5 a5:1! f5:1 d5:1 | bb4:2 d5:1 f5:1 | g5:1.5 f5:.5 eb5:1 c5:1 | a4:1 c5:1 eb5:1 g5:1 | ab5:1.5! g5:.5 f5:1 c5:1 | d5:1 f5:1 ab5:1 r:1', .6, 8)
charleston = [(0, 1.2, 1), (1.5, .4, .85)]; lazy = [(.5, .4, .8), (2, 1.4, 1), (3.5, .4, .7)]
def stroll(ch, about=38, vel=.62):      # a walking bass: the chord on one, and a step into the next bar
    out = []
    for i, (at, d, pcs, r, _) in enumerate(ch):
        root, nxt = near(r, about), near(ch[(i + 1) % len(ch)][3], about); go = 1 if nxt >= root else -1; third, fifth = (root + (pcs[k] - pcs[0]) % 12 for k in (1, 2)); lo = [root, third, fifth, nxt - go] if go > 0 else [root, fifth, third, nxt + 1]
        for k in range(int(d)): out.append([at + k, .92, (lo if d == 4 else [root, nxt - go])[k], vel * (1 if k % 2 == 0 else .88)])
    return out
swish = beat({40: 'o.....', 39: '...o..', 51: 'o....-', 44: '...o..'}, 8, .42, 3)
PAGES['evening'] = {'a': a, 'b': b, 'c': c, 'd': d}, {'a': ta, 'b': tb, 'c': tc, 'd': td}
song('evening', air=0, bpm=76, key=5, room='parlor', swing=1, form=['a', 'b', 'cd', 'b'], parts=lambda s: {
    'a': {'clarinet': ta, 'piano': comp(a, 53, 70, charleston, 4, .46, .012), 'bass': stroll(a), 'brush': swish},
    'b': {'clarinet': tb, 'piano': comp(b, 53, 70, lazy, 4, .48, .012) , 'answer': line('r:4 | r:4 | r:4 | r:4 | r:4 | r:4 | r:1 d5:.5 f5:.5 g5:.5 bb5:.5 g5:1 | f5:.5 d5:.5 c5:.5 bb4:.5 a4:1, r:1', .5, 8), 'bass': stroll(b), 'brush': swish, 'strings': pad(b, 55, 72, 3, .34)},
    'c': {'vibes': tc, 'piano': comp(c, 53, 70, [(0, 3.4, 1)], 4, .42, .03), 'bass': bass(c, 38, [(0, 1.9, 'r'), (2, 1.9, '5')], .58), 'brush': swish, 'strings': pad(c, 55, 72, 3, .36)},
    'd': {'clarinet': soft(up(td, -12), .9), 'vibes': soft(td, .8), 'piano': comp(d, 53, 70, charleston, 4, .46, .012), 'bass': stroll(d), 'brush': swish},
}[s], mix={
    'clarinet': ('clarinet', 'tune', 0, -.12, .4, .24, {}), 'vibes': ('vibes', 'tune', -2, .2, .7, .28, {}), 'answer': ('piano', 'bed', -5, .15, .7, .2, {}),
    'piano': ('piano', 'bed', -6, .22, .8, .18, {}), 'bass': ('bass', 'bed', -4, 0, .2, .08, {}), 'brush': ('brushes', 'bed', -12, -.15, .7, .12, {}), 'strings': ('slowstrings', 'bed', -14, 0, 1, .4, {'lo': 180}),
})

# ================================================================ the practice, at night
A, B, C, D = 'F | Dm7 | Bbmaj7 | C | F/A | Bb | Gm7 | C7', 'Bbmaj7 | C/Bb | Am7 | Dm | Gm7 | C7 | F | F', 'Dm | Am/C | Bb | F/A | Gm | Dm/F | Eb | C7sus4', 'F | Fmaj7/E | Dm7 | Dm7/C | Bbmaj7 | Bbm6 | F/C | C7'
a, b, c, d = (chords(x, 3) for x in (A, B, C, D))
ta = line('c5:1 f5:1 g5:1 | c6:1 a5:2 | bb4:1 d5:1 f5:1 | e5:1 g5:2 | c5:1 f5:1 a5:1 | bb5:1 a5:1 f5:1 | g5:1.5 f5:.5 d5:1 | e5:3', .5, 8, 3)
tb = line('d5:1 f5:1 a5:1 | g5:2 e5:1 | c5:1 e5:1 g5:1 | f5:2 d5:1 | bb4:1 d5:1 f5:1 | e5:1 d5:1 bb4:1 | a4:3 | c5:2 r:1', .5, 8, 3)
tc = line('a4:1 d5:1 e5:1 | a5:1 e5:2 | d5:1 f5:1 bb5:1 | a5:2 f5:1 | g5:1 d5:1 bb4:1 | a4:2 d5:1 | eb5:1 g5:1 bb5:1 | f5:1 e5:2', .5, 8, 3)
td = line('a5:2 f5:1 | e5:2 c5:1 | d5:1 f5:1 a5:1 | c6:2 a5:1 | bb5:1 a5:1 f5:1 | db5:1 f5:1 g5:1 | a5:1.5 g5:.5 f5:1 | e5:2 r:1', .5, 8, 3)
def rock(ch, vel=.36): return [n for at, d, v in voiced(ch, 50, 67, 3) for n in ([at + 1, 1.8, v[0], vel], [at + 1, 1.8, v[1], vel], [at + 2, .95, v[2], vel * .85])]
def ground(ch, vel=.44): return [[at, d * .98, near(r, 41), vel] for at, d, pcs, r, _ in ch]
PAGES['night'] = {'a': a, 'b': b, 'c': c, 'd': d}, {'a': ta, 'b': tb, 'c': tc, 'd': td}
song('night', bpm=72, beats=3, key=0, room='hall', form=['a', 'b', 'cd', 'b'], parts=lambda s: {
    'a': {'pianoTune': ta, 'left': rock(a) + ground(a)},
    'b': {'pianoTune': tb, 'celloSings': soft(up(tb, -12), .9), 'left': rock(b) + ground(b), 'strings': pad(b, 53, 70, 3, .32), 'celesta': line('r:3 | r:3 | r:3 | r:3 | r:3 | r:3 | r:1 c6:1, f6:1, | a6:2, r:1', .4, 8, 3)},
    'c': {'celestaTune': tc, 'left': rock(c) + ground(c), 'strings': pad(c, 53, 70, 3, .34)},
    'd': {'pianoTune': td, 'left': rock(d) + ground(d), 'strings': pad(d, 53, 70, 4, .34), 'celesta': line('r:3 | r:3 | r:2 a6:1, | r:3 | r:2 f6:1, | r:3 | r:3 | r:1 g6:1, c7:1,', .36, 8, 3)},
}[s], mix={
    'pianoTune': ('piano', 'tune', 0, .05, .6, .34, {'hi': 7000}), 'celloSings': ('cello', 'tune', -6, -.25, .4, .4, {}), 'celestaTune': ('celesta', 'tune', -1, .1, .6, .42, {}),
    'left': ('piano', 'bed', -4, -.1, .8, .32, {'hi': 6000}), 'strings': ('slowstrings', 'bed', -9, 0, 1, .5, {'lo': 170, 'hi': 5000}), 'celesta': ('celesta', 'bed', -12, .4, .5, .6, {}),
})

# ================================================================ the boss: The Red Complex, and Old Calculus
A, B, C, D = 'Dm | Dm | Eb/D | Dm | Bb | Gm | A7 | A7', 'F | C | Dm | Bb | F/A | Bb | Gm7 | A7', 'Dm | Dm/C | Bm7b5 | Bb | Gm | Gm/F | E7 | A7', 'Dm | Ab | Gm | Dm | Bb | Eb | A7sus4 | A7'
a, b, c, d = map(chords, (A, B, C, D))
ta = line('a3:.5 d4:.5 eb4:1.5! ab4:.5 f4:1 | d4:1 r:.5 f4:.5 e4:.5 d4:.5 c#4:1 | bb3:.5 eb4:.5 g4:1.5! bb4:.5 g4:1 | a4:2 f4:1 d4:1 | d4:.5 f4:.5 bb4:1.5! a4:.5 f4:1 | g4:1 bb4:1 d5:1! bb4:1 | a4:1.5 g4:.5 e4:1 c#4:1 | e4:.5 g4:.5 bb4:1! a4:1 r:1', .78, 8)
tb = line('c5:.5 f5:.5 g5:1.5 c6:.5! a5:1 | g5:1.5 f5:.5 e5:1 c5:1 | d5:.5 f5:.5 a5:1.5 d6:.5! a5:1 | bb5:1 a5:.5 g5:.5 f5:1 d5:1 | c5:.5 f5:.5 g5:1.5 c6:.5! a5:1 | d6:1.5! c6:.5 bb5:1 f5:1 | g5:1 bb5:1 a5:.5 g5:.5 d5:1 | e5:1 g5:.5 e5:.5 c#5:1 a4:1', .8, 8)
tc = line('d3:.5 a3:.5 d4:.5 a3:.5 f4:.5! e4:.5 d4:1 | c4:.5 a3:.5 d4:.5 a3:.5 f4:.5! e4:.5 c4:1 | b3:.5 d4:.5 f4:.5 d4:.5 a4:1! f4:1 | bb3:.5 d4:.5 f4:.5 d4:.5 bb4:1! f4:1 | g3:.5 bb3:.5 d4:.5 g4:.5 bb4:1! g4:1 | d4:.5 g4:.5 f4:.5 d4:.5 bb3:1 d4:1 | e4:.5 g#4:.5 b4:1 d5:1! b4:1 | c#5:1 a4:1 e4:1 r:1', .76, 8)
td = line('d4:2! f4:1 a4:1 | ab4:2! eb4:1 c4:1 | bb3:1 d4:1 g4:2 | f4:2 d4:1 r:1 | bb3:1 d4:1 f4:1 bb4:1! | g4:2 bb4:1 g4:1 | a4:2! e4:1 d4:1 | c#4:1 e4:1 g4:1 a4:1!', .8, 8)
def saw(ch, v=.66): return [[at + i * .5, .42, near(r, 46) + [0, 12, 0, 0, 12, 0, 12, 0][int((at % 4) * 2 + i) % 8], v * (1.2 if i % 4 == 0 else .85)] for at, d, pcs, r, _ in ch for i in range(round(d * 2))]
tub = [(0, .5, 'r'), (2, .5, '5')]; drum = beat({36: 'x.......x.......', 41: '..........o.....'}, 7, .8) + late(beat({36: 'x...x...x.x.x.x.'}, 1, .8), 28); snare = beat({38: '....o.......o.--'}, 8, .5)
timp = lambda ch: bass(ch, 41, [(0, 1, 'r'), (1.5, .4, 'r'), (3, .8, '5')], .7)
rolls = beat({38: 'x.--x.--x.--x-xx', 59: '................'}, 8, .62) + [[0, 2, 57, .7], [16, 2, 57, .6]]; big = beat({41: 'x..x..x.x..x..x.', 36: 'x.......x.......'}, 8, .8)
def shout(ch): return comp(ch, 50, 67, [(0, .5, 1), (.75, .25, .7), (2.5, .5, .95)], 3, .78, skip_root=False)
def run(ch): return arp(ch, 62, 79, [0, 1, 2, 3, 3, 2, 1, 0], .25, .6, 1)
PAGES['boss'] = {'a': a, 'b': b, 'c': c, 'd': d}, {'a': ta, 'b': tb, 'c': tc, 'd': td}
song('boss', air=2, bpm=112, key=0, room='pit', form=['a', 'b', 'cd', 'b'], parts=lambda s: {
    'a': {'horn': ta, 'bassoon': soft(up(ta, -12), .8), 'saw': saw(a), 'pluckSaw': saw(a), 'tuba': bass(a, 34, tub, .7), 'timp': timp(a), 'drum': drum, 'snare': snare, 'strings': pad(a, 50, 67, 3, .46)},
    'b': {'violins': tb, 'trumpet': soft(up(tb, -12), .85), 'saw': saw(b), 'pluckSaw': saw(b), 'tuba': bass(b, 34, tub, .7), 'timp': timp(b), 'drum': drum, 'snare': snare, 'strings': pad(b, 53, 70, 4, .5)},
    'c': {'bassoon': tc, 'clarinet': soft(up(bars(tc, 3, 4, 5, 7, 8), 12), .75), 'pizz': bass(c, 40, [(0, .5, 'r'), (1, .4, '5'), (2, .5, 'r'), (3, .4, '5')], .72), 'timp': bass(c, 41, [(0, 1, 'r')], .5), 'snare': beat({37: '....o.......o...'}, 8, .5), 'strings': bars(pad(c, 50, 67, 3, .42), 5, 6, 7, 8)},
    'd': {'trombone': td, 'horn': soft(td, .9), 'saw': saw(d), 'pluckSaw': saw(d), 'tuba': bass(d, 34, [(0, 1.8, 'r'), (2, 1.8, 'r')], .66), 'timp': timp(d), 'drum': drum, 'strings': pad(d, 53, 70, 4, .5)},
}[s] | {'shouts': shout(chs := {'a': a, 'b': b, 'c': c, 'd': d}[s]), 'rolls': rolls, 'big': big, 'runs': run(chs), 'glockSpark': rain(chs), 'harpSpark': arp(chs, 62, 79, [0, 1, 2, 3], .5, .55, 1.5)}, mix={
    'horn': ('horn', 'tune', 0, .15, .5, .34, {}), 'bassoon': ('bassoon', 'tune', -3, -.15, .4, .26, {}), 'violins': ('strings', 'tune', 0, -.2, .8, .32, {}), 'trumpet': ('trumpet', 'tune', -5, .2, .4, .34, {'hi': 7000}), 'clarinet': ('clarinet', 'tune', -5, .25, .4, .3, {}), 'trombone': ('trombone', 'tune', 0, -.1, .4, .34, {}),
    'saw': ('cello', 'bed', -8, -.2, .6, .18, {}), 'pluckSaw': ('pizz', 'bed', -6, -.1, .5, .16, {}), 'tuba': ('tuba', 'bed', -7, 0, .3, .2, {'short': True}), 'pizz': ('pizz', 'bed', -4, 0, .4, .2, {}), 'timp': ('timpani', 'bed', -8, .1, .5, .28, {}), 'drum': ('orch', 'bed', -8, 0, .5, .24, {}), 'snare': ('orch', 'bed', -15, .15, .5, .26, {}), 'strings': ('strings', 'bed', -11, 0, 1, .36, {'lo': 170}),
    'shouts': ('horn', 'fight', -6, 0, .5, .3, {'short': True}), 'rolls': ('orch', 'fight', -8, 0, .5, .22, {}), 'big': ('taiko', 'fight', -6, 0, .5, .24, {'keys': {41: 45, 36: 38}}), 'runs': ('xylo', 'fight', -11, 0, .5, .24, {}),
    'glockSpark': ('glock', 'spark', -8, 0, .5, .4, {}), 'harpSpark': ('harp', 'spark', -9, 0, .5, .3, {}),
})
