"""What the music does about what's going on (docs/boards/game/ART_AND_SOUND.md, "Fresh, and listening to you"). It adds to the songs in
songs.py: layers that join them, and small songs of their own at the same pace, which the player cuts to on a bar.

  fights(id, ...)   for a region's song, or a boss's: `build` when the last germ is nearly down, `five` for eight in a row, `low` when he's hurt, `home` after a loss
  stops(id, ...)    the same song by the fire, at the snail's, and with a stranger
  heals(id)         an instrument more for each night of the region's story (grow1 to grow3: render.py makes a bed of each)
  colors(id, ...)   the season, over one of the practice's songs
Then the scenes of a story, and the opening's."""
from songs import *
import others      # the songs that take turns
import heights     # Enamel Heights' two
import canals      # the Canals' two
import bridges     # Bridgeworks' two
import meadows     # Papilla Meadows' two
import caverns     # Echo Caverns' two
import trains      # the Red Line's two
import fairground  # the Night Fair's two
import homeward    # the end of the story's: the last night, and films 3 to 5
from songs import SONGS, PAGES
from band import line, chords, voiced, near, rng

def one(ch, lo, hi, vel, gap=.05):      # a single voice through the chords, moving as little as it can
    return [[at, d - gap, v[0], vel] for at, d, v in voiced([[a, d, p[:3], b, n] for a, d, p, b, n in ch], lo, hi, 1)]
def joined(notes):      # the same note over again is one long one
    out = []
    for a, d, p, v in sorted(notes):
        if out and out[-1][2] == p and abs(out[-1][0] + out[-1][1] - a) < .2 and out[-1][1] < 7: out[-1][1] = a + d - out[-1][0]
        else: out.append([a, d, p, v])
    return out
def more(id, layer, name, how, notes, secs=None):
    """A part for a song that's there already. notes: {section: notes}, or what makes them from its chords."""
    s = SONGS[id]; s['mix'][name] = (how[0], layer, *how[1:])
    for q in secs or s['parts']: s['parts'][q][name] = notes(PAGES[id][0][q]) if callable(notes) else notes[q]
FIVE = [[0, .5, 72, .8], [.5, .5, 77, .85], [1, 1.5, 79, .95], [2.5, .5, 84, .9], [3, 3, 81, 1]]      # Timmy's, in F
def fits(ch, k=0, n=4):      # the bars nothing in them is a half step from a note of his. Not the last: they'd ring on into the next section
    return [b for b in range(7) if all(not {(p - k) % 12 for p in pcs} & {1, 3, 6, 8, 11} for at, d, pcs, _, _ in ch if b * n <= at < b * n + n)]
LONELY = 'd4:1.5 a4:.5 g4:2 | f4:3 r:1 | r:4 | r:2 f4:1 eb4:1 | d4:1.5 a4:.5 bb4:2 | g4:3 r:1 | r:4 | a3:3 r:1'

# ================================================================ a fight
def fights(id, low, k=0, big=False, lonely=LONELY, who='bassoon', sings='flute'):
    """low: eight bars of darker chords, and over them, `lonely`, on `who`. k: the key his notes are in, half steps from F; `sings` holds the last of them. big: a boss."""
    s = SONGS[id]; ch = PAGES[id][0]; room, bpm = s['room'], s['bpm']; m = s.setdefault('modes', {}); n = s['beats']; w = 8 if n == 4 else n
    climb = lambda x: [[a, d, p, v * (.35 + .65 * ((a % w) / w))] for a, d, p, v in x]      # every two bars (of four) it swells, and starts again
    rolls = climb(beat({38: 'o---o---o-o-o-oo'} if n == 4 else {38: 'o---o---o---o-o-o-o-oooo'}, 2 * n, .8)); toms = climb(beat({41: 'x.....o.x...o.o.', 36: 'x.......x.....o.'} if n == 4 else {41: 'x.....o.....x...o...o.o.', 36: 'x...........x.......o...'}, 2 * n, .85))
    s['parts']['a'] |= {'rolls1': rolls, 'toms1': toms, 'five1': up(FIVE, 12 + k), 'five2': up(FIVE, k), 'five3': up(FIVE, k)}
    s['mix'] |= {'rolls1': ('orch', 'build', -4, .1, .6, .2, {}), 'toms1': ('taiko', 'build', -1, -.1, .6, .22, {'keys': {41: 45, 36: 38}}), 'five1': ('glock', 'five', -4, .15, .5, .5, {}), 'five2': ('celesta', 'five', -4, -.15, .6, .45, {}), 'five3': ('trumpet' if big else sings, 'five', -4, 0, .4, .4, {'hi': 7000})}
    s['five'] = {q: b for q in ch for b in [fits(ch[q], k, n)] if b}
    l = chords(low, n); beats = [[b * n + at, .3, 36, v] for b in range(8) for at, v in ((0, .62), (.5, .36))]
    song(id + '_low', small=True, secs='a', bpm=bpm, beats=n, key=s['key'], room=room, loud=-4, mono=True, air=-3, parts=lambda _: {
        'pulse': beats, 'under': joined(bass(l, 36, [(0, n - .1, 'r')], .5)), 'dark': pad(l, 46, 62, 3, .4), 'alone': line(lonely, .5, 8, n)}, mix={
        'pulse': ('taiko', 'bed', -4, 0, .4, .3, {'keys': {36: 38}, 'hi': 1400}), 'under': ('contrabass', 'bed', -6, 0, .3, .25, {'hi': 1500}), 'dark': ('slowstrings', 'bed', -7, 0, 1, .5, {'lo': 120, 'hi': 3600}), 'alone': (who if not big else 'horn', 'tune', -2, -.1, .4, .5, {'hi': 4000}),
    }); m['low'] = id + '_low'

def alone(id, tune, ch, bpm=80, beats=4):      # one instrument that plays you home
    c = chords(ch, beats); song(id + '_home', small=True, secs='a', bpm=bpm, beats=beats, key=SONGS[id]['key'], room='hall', once=True, loud=-3, mono=True, parts=lambda _: {'harp': tune + soft(arp(c, 48, 67, [0, 2, 1, 2] if beats == 4 else [0, 2, 1, 3, 2, 1], 1, .4, 2.4), .9) + bass(c, 41, [(0, beats - .5, 'r')], .42)}, mix={'harp': ('harp', 'bed', 0, 0, .8, .45, {})}); SONGS[id]['modes']['home'] = id + '_home'

# ================================================================ on the way down
def stops(id, fire, snail, stranger, band=('kalimba', 'guitar', 'pizz', 'clarinet', 'vibes')):
    """Which section each borrows, and how far the tune moves to sit where the instrument sounds best. band: who plays the tune by the fire, what's
    under it, what plucks, who the stranger is and what's under them (the snail always plays its accordion)."""
    s = SONGS[id]; ch, tunes = PAGES[id]; n = s['beats']; about = dict(secs='a', bpm=s['bpm'], beats=n, key=s['key'], swing=s['swing'], mono=True, small=True); m = s.setdefault('modes', {})
    (q, k), (r, j), (t, i) = fire, snail, stranger; sings, strums, plucks, who, rings = band; hits = lambda c, lo, hi, at, *a: comp(c, lo, hi, at, *a) if n == 4 else heights.six(c, lo, hi, at, *a)
    song(id + '_camp', room='parlor', loud=-3, **about, parts=lambda _: {sings: up(tunes[q], k), strums: arp(ch[q], 45, 62, [0, 2, 1, 3] if n == 4 else [0, 2, 1, 3, 2, 1], 1, .42, 2.2), 'low': bass(ch[q], 40, [(0, n - 1, 'r')], .42)}, mix={sings: (sings, 'bed', 0, .1, .6, .4, {}), strums: (strums, 'bed', -6, -.2, .7, .3, {}), 'low': (plucks, 'bed', -8, 0, .3, .2, {})})
    wheeze = hits(ch[r], 55, 69, [(1, .35, 1), (3, .3, .85)] if n == 4 else [(1, .35, 1), (2, .3, .8), (4, .35, .95), (5, .3, .8)], 3, .5)
    song(id + '_peddler', room='parlor', loud=-3, **about, parts=lambda _: {'squeeze': up(tunes[r], j), 'wheeze': wheeze, 'pizz': bass(ch[r], 40, [(0, .7, 'r'), (n / 2, .7, '5')], .6), 'shell': beat({76: '....o.......o...' if n == 4 else '....o...o.......o...o...'}, 2 * n, .4)}, mix={'squeeze': ('accordion', 'bed', 0, .1, .5, .22, {'hi': 6500}), 'wheeze': ('accordion', 'bed', -9, -.25, .5, .2, {'hi': 5000}), 'pizz': (plucks, 'bed', -5, 0, .3, .2, {}), 'shell': ('kit', 'bed', -16, .3, .5, .3, {})})
    song(id + '_encounter', room=s['room'], loud=-3, **about, parts=lambda _: {'who': up(tunes[t], i), rings: hits(ch[t], 57, 74, [(0, n - .6, 1)], 3, .4, .08), 'tip': joined(bass(ch[t], 40, [(0, .5, 'r'), (2.5 if n == 4 else 3, .4, '5')], .5))}, mix={'who': (who, 'tune', 0, 0, .4, .4, {}), rings: (rings, 'bed', -8, .2, .8, .5, {}), 'tip': (plucks, 'bed', -8, -.2, .4, .3, {})})
    m |= {k: f'{id}_{k}' for k in ('camp', 'peddler', 'encounter')}

def heals(id, band=('celesta', 'horn', 'strings')):
    more(id, 'grow1', 'lanterns', (band[0], -11, .35, .6, .5, {}), lambda ch: arp(ch, 72, 89, [0, None, 2, None, 1, None, 3, None], .5, .42, 2))
    more(id, 'grow2', 'people', (band[1], -9, -.3, .5, .4, {}), lambda ch: joined(one(ch, 50, 62, .46)))
    more(id, 'grow3', 'flowers', (band[2], -9, .15, .9, .45, {'lo': 300}), lambda ch: joined(one(ch, 69, 82, .42)))
    SONGS[id]['grow'] = 3

# ================================================================ the season, by day
def colors(id, secs='ab'):
    """Over two sections of the four, so it comes and goes."""
    b = SONGS[id]['beats']; ch = lambda f: {q: f(PAGES[id][0][q], q) for q in secs}; r = lambda q: rng('color', id, q)
    def bells(c, q): return [[a + i, .3, 83, .5 if i == 0 else .32] for a in range(0, b * 8, b) for i in range(b)]
    def frost(c, q): return [[at + (b - 1.5), 1.5, v[-1], .4] for i, (at, d, v) in enumerate(voiced(c, 77, 93, 3)) if i % 2 == 0 and d >= b]
    def drops(c, q):      # rain on a sill: no two gaps the same, and only notes of the chord
        g, out = r(q), []
        for at, d, v in voiced(c, 67, 86, 4):
            t = float(g.choice([0, .5, .75])); 
            while t < d - .2: out.append([at + t, .2, int(g.choice(v)), float(g.uniform(.2, .55))]); t += float(g.choice([.25, .5, .5, .75, 1, 1.5]))
        return out
    def lazy(c, q): return [n for at, d, v in voiced(c, 57, 72, 3) if d >= b for i, p in enumerate(v) for n in ([at + 1.5 + i * .09, 1.8, p, .42 - i * .03],)]
    for color, name, how, f in (('winter', 'sleigh', ('kit', -15, .3, .6, .3, {}), bells), ('winter', 'frost', ('celesta', -12, -.3, .6, .5, {}), frost), ('spring', 'drops', ('marimba', -11, .2, .8, .3, {}), drops), ('summer', 'porch', ('guitar', -9, .4, .6, .3, {}), lazy), ('fall', 'dusk', ('clarinet', -10, -.3, .4, .4, {'hi': 3000}), lambda c, q: joined(one(c, 50, 61, .44)))): more(id, color, name, how, ch(f), secs)

# ================================================================ Gumwood, and its bosses
fights('gumwood', 'Dm | Dm | Bbm/Db | Bbm/Db | Gm/D | Gm/D | Eb/D | A7sus4'); heals('gumwood'); stops('gumwood', ('b', 0), ('d', -12), ('c', 0))
alone('gumwood', line('a4:.5 d5:.5 e5:1.5 a5:.5! f5:1 | d5:1.5 c5:.5 bb4:1 d5:1 | a4:.5 c5:.5 f5:1.5 a5:.5 g5:1 | e5:2 c5:1 e5:1 | a4:.5 d5:.5 e5:1.5 a5:.5! f5:1 | bb5:1.5 a5:.5 f5:1 d5:1 | g5:1 f5:1 e5:1 g5:1 | f5:4', .66, 8), 'Dm | Bb | F | C | Dm | Bb | Gm7 C7 | F')
fights('gumwood2', 'Gm | Gm | Ebm/Gb | Ebm/Gb | Cm/G | Cm/G | Ab/G | D7sus4', k=5); heals('gumwood2'); stops('gumwood2', ('a', 0), ('b', -12), ('c', 12))
alone('gumwood2', line('d4:.5 g4:.5 a4:1.5 d5:.5! bb4:1 | g4:1.5 f4:.5 eb4:1 g4:1 | d5:.5 f5:.5 bb5:1.5 d6:.5 c6:1 | a5:2 f5:1 a5:1 | d5:.5 g5:.5 a5:1.5 d6:.5! bb5:1 | eb6:1.5 d6:.5 bb5:1 g5:1 | c5:1 eb5:1 a5:1 c6:1 | bb5:4', .66, 8), 'Gm | Eb | Bb | F | Gm | Eb | Cm7 F7 | Bb')
fights('boss', 'Dm | Dm | Eb/D | Eb/D | Bbm/Db | Bbm/Db | Gm/D | A7sus4', big=True); SONGS['boss'] |= {'late': True}; SONGS['boss']['modes']['home'] = 'gumwood_home'
def quarter(q):      # the whole band, a step up and a tenth faster: it's played that way, not wound on
    p = {k: up(v, 0 if SONGS['boss']['mix'][k][0] in ('orch', 'taiko') else 2) for k, v in SONGS['boss']['parts'][q].items() if SONGS['boss']['mix'][k][1] in ('bed', 'tune', 'fight', 'spark')}
    return p | {'brass': up(PAGES['boss'][1][q], 2 if q == 'a' else -10), 'cym': [[0, 2, 57, .7], [16, 2, 57, .6]]}
song('boss_last', tight=True, secs='ab', bpm=123, key=2, room='pit', air=2, loud=1.5, parts=quarter, mix={k: (v[0], 'bed', *v[2:]) for k, v in SONGS['boss']['mix'].items() if v[1] in ('bed', 'tune', 'fight', 'spark')} | {'brass': ('trumpet', 'bed', -5, .2, .4, .34, {'hi': 7500}), 'cym': ('orch', 'bed', -12, 0, .8, .3, {})}); SONGS['boss']['modes']['last'] = 'boss_last'

# ================================================================ Enamel Heights
COLD = ('musicbox', 'harp', 'contrabass', 'ocarina', 'bowed'); ICE = ('crystal', 'oohs', 'tremolo')
fights('enamel', 'Em | Em | Cm/Eb | Cm/Eb | Am/E | Am/E | F/E | B7sus4', k=2, who='englishhorn', sings='panflute', lonely='e4:1.5 b4:.5 a4:2 | g4:3 r:1 | r:4 | r:2 g4:1 eb4:1 | e4:1.5 b4:.5 c5:2 | a4:3 r:1 | r:4 | b3:3 r:1'); heals('enamel', ICE); stops('enamel', ('b', 0), ('d', -12), ('c', 0), COLD)
alone('enamel', line('b4:.5 e5:.5 f#5:1.5 b5:.5! g5:1 | e5:1.5 d5:.5 c5:1 e5:1 | b4:.5 d5:.5 g5:1.5 b5:.5 a5:1 | f#5:2 d5:1 f#5:1 | b4:.5 e5:.5 f#5:1.5 b5:.5! g5:1 | c6:1.5 b5:.5 g5:1 e5:1 | a5:1 g5:1 f#5:1 a5:1 | g5:4', .66, 8), 'Em | C | G | D | Em | C | Am7 D7 | G')
fights('enamel2', 'F#m | F#m | Dm/F | Dm/F | Bm/F# | Bm/F# | G/F# | C#7sus4', k=4, who='englishhorn', sings='panflute', lonely='f#4:2 c#5:1 b4:3 | a4:4 r:2 | r:6 | r:3 a4:2 f4:1 | f#4:2 c#5:1 d5:3 | b4:4 r:2 | r:6 | c#4:4 r:2'); heals('enamel2', ICE); stops('enamel2', ('a', 0), ('d', -12), ('c', 0), COLD)
alone('enamel2', line('c#5:1 f#5:1 g#5:2 c#6:1! a5:1 | a5:3 f#5:2 d5:1 | e5:1 a5:1 b5:2 c#6:1 b5:1 | b5:3 g#5:2 r:1 | c#5:1 f#5:1 g#5:2 c#6:1! a5:1 | d6:2 a5:1 f#5:3 | b5:2 a5:1 g#5:2 b5:1 | a5:6', .66, 8, 6), 'F#m | D | A | E | F#m | D | Bm7 E7 | A', bpm=112, beats=6)

# ================================================================ the Canals
BOAT = ('whistle', 'mandolin', 'bass', 'oboe', 'epiano'); WET = ('mandolin', 'viola', 'flute')
fights('canals', 'Cm | Cm | Abm/B | Abm/B | Fm/C | Fm/C | Db/C | G7sus4', k=-2, who='oboe', sings='whistle', lonely='c4:1.5 g4:.5 f4:2 | eb4:3 r:1 | r:4 | r:2 eb4:1 b3:1 | c4:1.5 g4:.5 ab4:2 | f4:3 r:1 | r:4 | g3:3 r:1'); heals('canals', WET); stops('canals', ('b', 0), ('d', -12), ('c', 12), BOAT)
alone('canals', line('g4:.5 c5:.5 d5:1.5 g5:.5! eb5:1 | c5:1.5 bb4:.5 ab4:1 c5:1 | g4:.5 bb4:.5 eb5:1.5 g5:.5 f5:1 | d5:2 bb4:1 d5:1 | g4:.5 c5:.5 d5:1.5 g5:.5! eb5:1 | ab5:1.5 g5:.5 eb5:1 c5:1 | f5:1 eb5:1 d5:1 f5:1 | eb5:4', .66, 8), 'Cm | Ab | Eb | Bb | Cm | Ab | Fm7 Bb7 | Eb')
fights('canals2', 'Fm | Fm | Dbm/E | Dbm/E | Bbm/F | Bbm/F | Gb/F | C7sus4', k=3, who='oboe', sings='whistle', lonely='f4:2 c5:1 bb4:3 | ab4:4 r:2 | r:6 | r:3 ab4:2 e4:1 | f4:2 c5:1 db5:3 | bb4:4 r:2 | r:6 | c4:4 r:2'); heals('canals2', WET); stops('canals2', ('a', 0), ('d', -12), ('c', 12), BOAT)
alone('canals2', line('c5:1 f5:1 g5:1 c6:2! ab5:1 | ab5:3 f5:2 db5:1 | eb5:1 ab5:1 bb5:1 c6:2 bb5:1 | bb5:3 g5:2 r:1 | c5:1 f5:1 g5:1 c6:2! ab5:1 | db6:2 ab5:1 f5:3 | bb5:2 ab5:1 g5:2 bb5:1 | ab5:6', .66, 8, 6), 'Fm | Db | Ab | Eb | Fm | Db | Bbm7 Eb7 | Ab', bpm=112, beats=6)

# ================================================================ Bridgeworks
SHIFT = ('clarinet', 'banjo', 'tuba', 'mute', 'vibes'); STEEL = ('steelbell', 'cello', 'violin')
fights('bridgeworks', 'Am | Am | Fm/Ab | Fm/Ab | Dm/A | Dm/A | Bb/A | E7sus4', k=-5, who='clarinet', sings='horn', lonely='a3:1.5 e4:.5 d4:2 | c4:3 r:1 | r:4 | r:2 c4:1 ab3:1 | a3:1.5 e4:.5 f4:2 | d4:3 r:1 | r:4 | e3:3 r:1'); heals('bridgeworks', STEEL); stops('bridgeworks', ('a', -12), ('d', 0), ('c', 0), SHIFT)
alone('bridgeworks', line('g4:.5 c5:.5 d5:1.5 g5:.5! e5:1 | c5:1.5 b4:.5 a4:1 c5:1 | a4:.5 c5:.5 f5:1.5 a5:.5 g5:1 | g5:2 d5:1 b4:1 | g4:.5 c5:.5 d5:1.5 g5:.5! e5:1 | a5:1.5 g5:.5 e5:1 c#5:1 | f5:1 d5:1 b4:1 d5:1 | c5:4', .66, 8), 'C | Am | F | G7 | C | A7 | Dm7 G7 | C')
fights('bridgeworks2', 'Bm | Bm | Gm/Bb | Gm/Bb | Em/B | Em/B | C/B | F#7sus4', k=-3, who='clarinet', sings='horn', lonely='b3:1.5 f#4:.5 e4:2 | d4:3 r:1 | r:4 | r:2 d4:1 bb3:1 | b3:1.5 f#4:.5 g4:2 | e4:3 r:1 | r:4 | f#3:3 r:1'); heals('bridgeworks2', STEEL); stops('bridgeworks2', ('b', -12), ('d', 0), ('c', 0), SHIFT)
alone('bridgeworks2', line('d5:1 f#5:1 a5:1.5! g5:.5 | g5:2 d5:1 b4:1 | a4:1 d5:1 f#5:1.5 e5:.5 | e5:3 c#5:1 | d5:1 f#5:1 b5:1.5! a5:.5 | g5:1 b5:1 a5:1 g5:1 | f#5:1 d5:1 e5:1 c#5:1 | d5:4', .66, 8), 'D | G/D | D | A | Bm | G | D/A A7 | D', bpm=88)

# ================================================================ Papilla Meadows
CAPS = ('recorder', 'koto', 'guitar', 'bottle', 'marimba'); BLOOM = ('kalimba', 'bassoon', 'panflute')
fights('papilla', 'C#m | C#m | Am/C | Am/C | F#m/C# | F#m/C# | D/C# | G#7sus4', k=-1, who='shakuhachi', sings='flute', lonely='c#4:1.5 g#4:.5 f#4:2 | e4:3 r:1 | r:4 | r:2 e4:1 c4:1 | c#4:1.5 g#4:.5 a4:2 | f#4:3 r:1 | r:4 | g#3:3 r:1'); heals('papilla', BLOOM); stops('papilla', ('b', 0), ('d', -12), ('c', 0), CAPS)
alone('papilla', line('b4:.5 e5:.5 f#5:1.5 b5:.5! g#5:1 | e5:1.5 d#5:.5 c#5:1 e5:1 | c#5:.5 e5:.5 a5:1.5 c#6:.5 b5:1 | f#5:2 d#5:1 f#5:1 | b4:.5 e5:.5 f#5:1.5 b5:.5! g#5:1 | a5:1.5 g#5:.5 e5:1 c#5:1 | f#5:1 a5:1 d#5:1 f#5:1 | e5:4', .66, 8), 'E | C#m | A | B | E | A | F#m7 B7 | E')
fights('papilla2', 'Bbm | Bbm | Gbm/A | Gbm/A | Ebm/Bb | Ebm/Bb | B/Bb | F7sus4', k=-4, who='shakuhachi', sings='flute', lonely='bb4:2 f5:1 eb5:3 | db5:4 r:2 | r:6 | r:3 db5:2 a4:1 | bb4:2 f5:1 gb5:3 | eb5:4 r:2 | r:6 | f4:4 r:2'); heals('papilla2', BLOOM); stops('papilla2', ('a', 0), ('d', -12), ('c', 0), CAPS)
alone('papilla2', line('ab4:1 db5:1 eb5:1 ab5:2! f5:1 | db5:3 f5:2 db5:1 | bb4:1 db5:1 gb5:1 bb5:2 ab5:1 | eb5:3 c5:2 r:1 | ab4:1 db5:1 eb5:1 ab5:2! f5:1 | bb5:2 ab5:1 gb5:3 | eb5:2 gb5:1 c5:2 eb5:1 | db5:6', .66, 8, 6), 'Db | Bbm | Gb | Ab | Db | Gb | Ebm7 Ab7 | Db', bpm=112, beats=6)

# ================================================================ Echo Caverns
VAULT = ('cello', 'vibes', 'bass', 'organ', 'bowed'); NAVE = ('celesta', 'organ', 'ahhs')      # somebody is learning the organ
fights('echo', 'Ebm | Ebm | Cbm/D | Cbm/D | Abm/Eb | Abm/Eb | Fb/Eb | Bb7sus4', k=1, who='oohs', sings='ahhs', lonely='eb4:1.5 bb4:.5 ab4:2 | gb4:3 r:1 | r:4 | r:2 gb4:1 d4:1 | eb4:1.5 bb4:.5 cb5:2 | ab4:3 r:1 | r:4 | bb3:3 r:1'); heals('echo', NAVE); stops('echo', ('b', -12), ('d', -12), ('c', 0), VAULT)
alone('echo', line('bb4:.5 eb5:.5 f5:1.5 bb5:.5! gb5:1 | f5:2 db5:1 ab4:1 | cb5:.5 eb5:.5 gb5:1.5 ab5:.5 gb5:1 | db5:2 bb4:1 db5:1 | bb4:.5 eb5:.5 f5:1.5 bb5:.5! gb5:1 | cb6:1.5 bb5:.5 gb5:1 eb5:1 | ab5:1 gb5:1 f5:1 ab5:1 | gb5:4', .66, 8), 'Ebm | Db | Cb | Gb | Ebm | Cb | Abm7 Db7 | Gb', bpm=92)
fights('echo2', 'Am | Am | Fm/Ab | Fm/Ab | Dm/A | Dm/A | Bb/A | E7sus4', k=-5, who='oohs', sings='ahhs', lonely='a4:1.5 e5:.5 d5:2 | c5:3 r:1 | r:4 | r:2 c5:1 ab4:1 | a4:1.5 e5:.5 f5:2 | d5:3 r:1 | r:4 | e4:3 r:1'); heals('echo2', NAVE); stops('echo2', ('c', 0), ('d', -12), ('a', 0), VAULT)
alone('echo2', line('e4:.5 a4:.5 b4:1.5 e5:.5! c5:1 | c5:1.5 b4:.5 g4:1 c5:1 | a4:.5 c5:.5 f5:1.5 a5:.5 g5:1 | e5:2 c5:1 g4:1 | e4:.5 a4:.5 b4:1.5 e5:.5! c5:1 | f5:1.5 e5:.5 d5:1 a4:1 | d5:1 f5:1 e5:1 d5:1 | c5:4', .66, 8), 'Am | C/G | F | C | Am | Dm7 | Dm7 G7 | C')

# ================================================================ the Red Line
CREW = ('harmonica', 'guitar', 'bass', 'tenor', 'vibes'); BERTHS = ('dulcimer', 'horn', 'clarinet')      # more of the passengers have got something out of a suitcase
fights('redline', 'Bbm | Bbm | Gbm/A | Gbm/A | Ebm/Bb | Ebm/Bb | B/Bb | F7sus4', k=-4, who='harmonica', sings='tenor', lonely='bb4:1.5 f5:.5 eb5:2 | db5:3 r:1 | r:4 | r:2 db5:1 a4:1 | bb4:1.5 f5:.5 gb5:2 | eb5:3 r:1 | r:4 | f4:3 r:1'); heals('redline', BERTHS); stops('redline', ('b', 0), ('d', -12), ('c', 0), CREW)
alone('redline', line('f4:.5 bb4:.5 c5:1.5 f5:.5! db5:1 | bb4:1.5 ab4:.5 gb4:1 bb4:1 | f4:.5 ab4:.5 db5:1.5 f5:.5 eb5:1 | c5:2 ab4:1 c5:1 | f4:.5 bb4:.5 c5:1.5 f5:.5! db5:1 | gb5:1.5 f5:.5 db5:1 bb4:1 | eb5:1 db5:1 c5:1 eb5:1 | db5:4', .66, 8), 'Bbm | Gb | Db | Ab | Bbm | Gb | Ebm7 Ab7 | Db')
fights('redline2', 'Fm | Fm | Dbm/E | Dbm/E | Bbm/F | Bbm/F | Gb/F | C7sus4', k=3, who='harmonica', sings='tenor', lonely='f4:1.5 c5:.5 bb4:2 | ab4:3 r:1 | r:4 | r:2 ab4:1 e4:1 | f4:1.5 c5:.5 db5:2 | bb4:3 r:1 | r:4 | c4:3 r:1'); heals('redline2', BERTHS); stops('redline2', ('a', 0), ('d', -12), ('c', 0), CREW)
alone('redline2', line('eb4:.5 ab4:.5 bb4:1.5 eb5:.5! c5:1 | ab4:2 c5:1 ab4:1 | f4:.5 ab4:.5 db5:1.5 f5:.5 eb5:1 | bb4:3 r:1 | c5:.5 eb5:.5 ab5:1.5! g5:.5 eb5:1 | f5:1.5 db5:.5 bb4:1 f4:1 | g4:1 bb4:1 db5:1 g4:1 | ab4:4', .66, 8), 'Ab | Fm | Db | Eb7 | Ab/C | Bbm7 | Eb7 | Ab', bpm=96)

# ================================================================ the Night Fair
STAND = ('violin', 'mandolin', 'pizz', 'calliope', 'musicbox'); LAMPS = ('glock', 'accordion', 'flute')
def turned(id, calls, span):
    """What goes backward until the first night's won (the bed of level 0: render.py), and forward after: the calliope with his five notes, and the bulbs."""
    heals(id, LAMPS); pipes = ('calliope', -4, .35, .4, .4); lamps = (LAMPS[0], -11, .35, .6, .5); s = SONGS[id]
    more(id, 'grow1', 'pipes', (*pipes, {'hi': 7500}), calls, calls); more(id, 'sore', 'pipesBack', (*pipes, {'hi': 7500, 'flip': True}), {q: fairground.retro(v, span) for q, v in calls.items()}, calls)
    more(id, 'sore', 'lanternsBack', (*lamps, {'flip': True}), {q: s['parts'][q]['lanterns'] for q in s['parts']})
fights('fair', 'F#m | F#m | Dm/F | Dm/F | Bm/F# | Bm/F# | G/F# | C#7sus4', k=4, who='musicbox', sings='calliope', lonely='c#5:3 e5:1 b4:2 | a4:1 e4:3 r:2 | r:6 | r:3 a4:2 f4:1 | c#5:3 e5:1 d5:2 | b4:4 r:2 | r:6 | c#4:4 r:2'); turned('fair', fairground.CALLS, 12); stops('fair', ('b', -12), ('d', -12), ('c', 0), STAND)
alone('fair', line('a4:2 c#5:1 e5:2! d5:1 | c#5:2 b4:1 f#4:3 | f#4:1 a4:1 d5:1 f#5:2! e5:1 | e5:3 b4:2 r:1 | a4:2 c#5:1 e5:2! a5:1 | g5:2 e5:1 c#5:3 | d5:1 f#5:1 b4:1 g#4:2 b4:1 | a4:6', .66, 8, 6), 'A | F#m | D | E | A | A7 | Bm7 E7 | A', bpm=120, beats=6)
fights('fair2', 'C#m | C#m | Am/C | Am/C | F#m/C# | F#m/C# | D/C# | G#7sus4', k=-1, who='musicbox', sings='calliope', lonely='g#4:2 b4:.5 f#4:1.5 | e4:.5 b3:2.5 r:1 | r:4 | r:2 e4:1 c4:1 | g#4:2 b4:.5 a4:1.5 | f#4:3 r:1 | r:4 | g#3:3 r:1'); turned('fair2', fairground.CALLS2, 8); stops('fair2', ('c', 0), ('d', -12), ('b', 0), STAND)
alone('fair2', line('b4:1 e5:1.5! d#5:.5 b4:1 | c#5:1.5 b4:.5 g#4:2 | a4:.5 c#5:.5 e5:1.5! f#5:.5 e5:1 | d#5:2 b4:1 f#5:1 | g#5:1.5! f#5:.5 e5:1 b4:1 | c#5:1 e5:1 a5:1 e5:1 | c#5:1 a4:1 d#5:1 f#5:1 | e5:4', .66, 8), 'E | C#m | A | B | E | A | F#m7 B7 | E', bpm=96)

# ================================================================ the practice
TIMES = {t: [t, t + '2', t + '3'] for t in ('morning', 'evening', 'night')}
for v in TIMES.values(): [colors(id) for id in v]

# ================================================================ a scene of the story: how it feels
def scene(id, pages, bpm, parts, mix, **kw): ch = {q: chords(p, kw.get('beats', 4)) for q, p in zip('ab', pages)}; song(id, secs='ab', bpm=bpm, key=0, room='parlor', loud=-3, mono=True, parts=lambda q: parts(q, ch[q]), mix=mix, **kw)
hum = {'a': line('c4:1 f4:1 g4:2 | r:1 c5:1 a4:2 | r:4 | r:2 bb4:1 a4:1 | c4:1 f4:1 g4:2 | r:1 d5:1 c5:2 | bb4:2 g4:2 | a4:3 r:1', .5, 8), 'b': line('r:4 | bb4:1 a4:1 f4:2 | r:4 | c5:1 a4:1 g4:2 | r:2 f4:1 g4:1 | a4:3 r:1 | bb4:1 a4:1 g4:1 e4:1 | f4:3 r:1', .5, 8)}
scene('story', ('F | F/A | Dm7 | Bbmaj7 | F | Bb | Gm7 C7sus4 | F', 'Bbmaj7 | Bbmaj7 | Am7 | Am7 | Gm7 | F/A | C7sus4 C7 | F'), 78, lambda q, c: {'guitar': arp(c, 48, 65, [0, 2, 1, 3, 2, 3, 1, 2], .5, .46, 2.2), 'low': bass(c, 40, [(0, 3.6, 'r')], .46), 'hum': hum[q], 'strings': pad(c, 55, 70, 3, .34)}, {'guitar': ('guitar', 'bed', -2, -.2, .8, .3, {}), 'low': ('bass', 'bed', -7, 0, .2, .1, {}), 'hum': ('clarinet', 'bed', -3, .15, .4, .35, {}), 'strings': ('slowstrings', 'bed', -9, 0, 1, .4, {'lo': 170})})
tiptoe = {'a': line('r:2 d3:.5 r:.5 a3:.5 r:.5 | g#3:1 r:3 | r:2 d3:.5 r:.5 f3:.5 r:.5 | e3:1 r:3 | r:2 g3:.5 r:.5 bb3:.5 r:.5 | a3:1 r:3 | r:1 eb4:1 d4:1 bb3:1 | a3:2 r:2', .55, 8), 'b': line('r:4 | r:2 f3:.5 r:.5 g#3:.5 r:.5 | a3:1 r:3 | r:4 | r:2 bb3:.5 r:.5 g3:.5 r:.5 | e3:1 r:3 | r:4 | c#3:1 r:3', .55, 8)}
scene('story_uneasy', ('Dm | E7/D | Dm | Am/C | Gm/Bb | Dm/A | Eb | A7sus4', 'Dm/F | Bdim7 | Dm/A | Bbmaj7 | Gm | Em7b5 | A7sus4 | A7'), 78, lambda q, c: {'pizz': bass(c, 40, [(0, .5, 'r'), (2, .4, '5')], .5), 'pad': pad(c, 50, 65, 3, .36), 'tiptoe': tiptoe[q], 'clock': beat({76: 'o...-...o...-...'}, 8, .3), 'glass': [[at + 1, 2, v[-1], .32] for i, (at, d, v) in enumerate(voiced(c, 76, 90, 3)) if i % 2]}, {'pizz': ('pizz', 'bed', -3, 0, .4, .3, {}), 'pad': ('slowstrings', 'bed', -6, 0, 1, .5, {'lo': 150, 'hi': 3800}), 'tiptoe': ('bassoon', 'bed', -3, -.2, .4, .35, {}), 'clock': ('kit', 'bed', -19, .4, .4, .3, {}), 'glass': ('celesta', 'bed', -11, .4, .6, .6, {})})
silly = {'a': line('c4:.5 f4:.5 a4:.5 f4:.5 c5:1 r:1 | b4:.5 c5:.5 a4:.5 f4:.5 d4:1 r:1 | c4:.5 e4:.5 g4:.5 bb4:.5 a4:.5 g4:.5 e4:1 | f4:1 r:1 c4:1 r:1 | c4:.5 f4:.5 a4:.5 f4:.5 c5:1 r:1 | d5:.5 c#5:.5 d5:.5 bb4:.5 f4:1 r:1 | e4:.5 g4:.5 bb4:.5 d5:.5 c5:.5 bb4:.5 g4:1 | f4:.5 a4:.5 f4:1 r:2', .6, 8), 'b': line('d4:.5 f4:.5 bb4:.5 f4:.5 d5:1 r:1 | c5:.5 b4:.5 c5:.5 a4:.5 f4:1 r:1 | b4:.5 a4:.5 b4:.5 g4:.5 d4:1 r:1 | c5:.5 bb4:.5 g4:.5 e4:.5 c4:1 r:1 | c4:.5 f4:.5 g4:1.5 c5:.5 a4:1 | bb4:1 d5:1 bb4:1 g4:1 | a4:.5 f4:.5 e4:.5 g4:.5 bb4:1 e4:1 | f4:1 c4:1 f4:1 r:1', .6, 8)}
scene('story_funny', ('F | Dm | C7 | F | F | Bb | C7 | F', 'Bb | F | G7 | C7 | F | Bb | C7 | F'), 108, lambda q, c: {'bassoon': up(silly[q], -12), 'pizz': bass(c, 41, [(0, .6, 'r'), (2, .6, '5')], .6), 'chop': comp(c, 55, 69, [(1, .3, 1), (3, .3, .9)], 3, .5), 'block': beat({76: '....x.......x...', 77: '..........o.....'}, 8, .4)}, {'bassoon': ('bassoon', 'bed', 0, -.1, .4, .25, {'short': True}), 'pizz': ('pizz', 'bed', -3, 0, .3, .2, {}), 'chop': ('marimba', 'bed', -8, .3, .6, .25, {}), 'block': ('kit', 'bed', -16, .35, .5, .25, {})}, swing=.6)
ache = {'a': line('f3:2 a3:1 d4:1 | d4:3 c4:1 | c4:2 a3:2 | bb3:3 r:1 | d4:2 f4:1 e4:1 | c4:3 a3:1 | bb3:2 d4:2 | c#4:3 r:1', .58, 8), 'b': line('a3:2 d4:1 e4:1 | f4:3 d4:1 | e4:2 c4:2 | a3:3 r:1 | bb3:1 d4:1 g4:2 | f4:2 c4:2 | bb3:2 g3:2 | a3:3 r:1', .58, 8)}
scene('story_sad', ('Dm | Bbmaj7 | F/A | Gm | Bbmaj7 | F/A | Gm7 | A7', 'Dm | Dm/C | Am/C | F | Gm | F/A | Gm7 | F'), 66, lambda q, c: {'cello': ache[q], 'piano': arp(c, 55, 72, [0, 1, 2, 1], 1, .38, 2) + bass(c, 40, [(0, 3.8, 'r')], .4)}, {'cello': ('cello', 'bed', 0, -.15, .5, .45, {}), 'piano': ('piano', 'bed', -4, .15, .8, .35, {'hi': 6000})})
SONGS['story']['modes'] = {'uneasy': 'story_uneasy', 'funny': 'story_funny', 'sad': 'story_sad'}

# ================================================================ the opening: the theme, a scene at a time. Each begins with its picture
P = {k: chords(v, b) for k, v, b in (('hall', 'F | Bb/F | F | C7sus4 C7 | Dm | Bb | Gm7 | C7', 4), ('mail', 'Dm7 | Dm7 | Bbmaj7 | Bbmaj7 | Am7 | Gm7 | C7sus4 | C7sus4', 4), ('ferry', 'Dm | Am/C | Bbmaj7 | F/A | Gm7 | F/A | Bb | C7sus4', 3), ('door', 'F | F | Bbm/F | F | Dm | G7 | C7sus4 | C7', 4), ('desk', 'Bbmaj7 | C/Bb | Am7 Dm7 | Gm7 C7sus4 | F | F | Bb/F | F', 4))}
cap = line('c5:.5 f5:.5 g5:1.5! c6:.5! a5:1 | bb5:1 a5:.5 g5:.5 f5:2 | c5:.5 f5:.5 g5:1.5 c6:.5! a5:1 | g5:2 r:2 | d5:.5 f5:.5 a5:1.5 d6:.5! c6:1 | bb5:1 a5:1 g5:1 f5:1 | g5:1.5 a5:.5 bb5:1 d6:1 | c6:3 r:1', .76, 8)
march = beat({38: 'x..ox.x.x..ox...', 36: 'x.......x.......'}, 8, .5)
song('opening', secs='a', bpm=92, key=0, room='hall', parts=lambda _: {'trumpet': up(cap, -12), 'violins': soft(cap, .85), 'horns': pad(P['hall'], 50, 65, 3, .6, False), 'tuba': bass(P['hall'], 34, [(0, 1, 'r'), (2, 1, '5')], .62), 'snare': march, 'cym': [[0, 2, 57, .7]], 'timp': bass(P['hall'], 41, [(0, 1, 'r')], .55)}, mix={
    'trumpet': ('trumpet', 'bed', -1, .15, .4, .4, {'hi': 8000}), 'violins': ('strings', 'bed', -2, -.2, .9, .4, {}), 'horns': ('horn', 'bed', -8, .3, .6, .4, {}), 'tuba': ('tuba', 'bed', -8, 0, .3, .25, {}), 'snare': ('orch', 'bed', -16, .1, .5, .3, {}), 'cym': ('orch', 'bed', -16, 0, .8, .4, {}), 'timp': ('timpani', 'bed', -9, 0, .5, .35, {})}, snap=True)
mail = line('r:2 c5:1 f5:1 | g5:4 | r:2 c5:1 d5:1 | a4:4 | r:1 c5:1 e5:1 g5:1 | f5:2 d5:2 | c5:1 f5:1 g5:2 | r:4', .46, 8)
song('opening_mail', secs='a', bpm=72, key=0, room='hall', mono=True, loud=-4, parts=lambda _: {'piano': mail + soft(pad(P['mail'], 50, 65, 3, .34), 1) + bass(P['mail'], 38, [(0, 3.8, 'r')], .34)}, mix={'piano': ('piano', 'bed', 0, 0, .8, .45, {'hi': 6000})})
row = line('d5:1 a5:1 g5:1 | e5:2 c5:1 | d5:1 f5:1 a5:1 | c5:2 a4:1 | bb4:1 d5:1 g5:1 | a5:2 f5:1 | c5:1 f5:1 g5:1 | c6:1.5 bb5:.5 g5:1', .5, 8, 3)
song('opening_ferry', secs='a', bpm=84, beats=3, key=0, room='hall', mono=True, loud=-2, parts=lambda _: {'squeeze': up(row, -12), 'celesta': soft(up(bars(row, 1, 3, 5, 7, beats=3), 12), .6), 'harp': arp(P['ferry'], 50, 69, [0, 1, 2, 3, 2, 1], .5, .44, 2), 'low': bass(P['ferry'], 38, [(0, 2.8, 'r')], .5), 'strings': pad(P['ferry'], 53, 69, 3, .38)}, mix={'squeeze': ('accordion', 'bed', -1, .1, .5, .35, {'hi': 6000}), 'celesta': ('celesta', 'bed', -9, -.3, .6, .5, {}), 'harp': ('harp', 'bed', -6, -.25, .7, .35, {}), 'low': ('contrabass', 'bed', -6, 0, .3, .25, {}), 'strings': ('slowstrings', 'bed', -8, 0, 1, .5, {'lo': 160})})
creak = line('c4:.5 f4:.5 g4:1.5! c5:.5 a4:1 | r:2 f4:.5 r:.5 c4:.5 r:.5 | c4:.5 f4:.5 ab4:1.5! db5:.5 bb4:1 | a4:.5 r:.5 f4:.5 r:2.5 | d4:.5 f4:.5 a4:1 r:2 | b4:.5 g4:.5 f4:1 r:2 | g4:.5 bb4:.5 c5:1 bb4:.5 g4:.5 f4:1 | e4:1 r:3', .56, 8)
song('opening_door', secs='a', bpm=84, key=0, room='parlor', mono=True, loud=-3, parts=lambda _: {'bassoon': up(creak, -12), 'clarinet': bars(creak, 3, 5, 7), 'pizz': bass(P['door'], 41, [(0, .6, 'r'), (2, .5, '5')], .56), 'tick': beat({76: 'o...-...o...-...'}, 8, .34), 'drip': line('r:4 | r:3 c7:1, | r:4 | r:3 f6:.5, a6:.5, | r:4 | r:3 d7:1, | r:4 | r:2 c7:1, g6:1,', .4, 8)}, mix={'bassoon': ('bassoon', 'bed', 0, -.15, .4, .35, {}), 'clarinet': ('clarinet', 'bed', -5, .2, .4, .35, {}), 'pizz': ('pizz', 'bed', -3, 0, .3, .25, {}), 'tick': ('kit', 'bed', -18, .4, .4, .3, {}), 'drip': ('celesta', 'bed', -11, .4, .6, .6, {})})
lamp = line('d5:1 f5:1 a5:1.5 g5:.5 | g5:2 e5:1 c5:1 | c5:.5 e5:.5 g5:1 a5:1 f5:1 | bb4:.5 d5:.5 f5:1 g5:2 | c5:.5 f5:.5 g5:1.5 c6:.5 a5:1 | a5:4 | r:2 d5:1 f5:1 | c5:4', .6, 8)      # home on "Well. It's mine.", twelve seconds in
song('opening_desk', secs='a', bpm=80, key=0, room='hall', loud=-1, parts=lambda _: {'piano': lamp, 'left': arp(P['desk'], 46, 65, [0, 1, 2, 3, 2, 1, 2, 1], .5, .4, 2.5), 'strings': [[a, d, p, v * (.5 + .5 * min(1, a / 16))] for a, d, p, v in pad(P['desk'], 50, 69, 4, .5)], 'low': bass(P['desk'], 41, [(0, 3.8, 'r')], .5), 'glow': bars(up(lamp, 12), 5), 'horn': bars(up(lamp, -12), 5, 6)}, mix={'piano': ('piano', 'bed', 0, 0, .7, .3, {}), 'left': ('piano', 'bed', -8, -.1, .8, .3, {}), 'strings': ('slowstrings', 'bed', -7, 0, 1, .45, {'lo': 160}), 'low': ('contrabass', 'bed', -9, 0, .3, .25, {}), 'glow': ('celesta', 'bed', -7, .3, .6, .5, {}), 'horn': ('horn', 'bed', -8, .3, .5, .45, {})})
SONGS['opening']['modes'] = {k: 'opening_' + k for k in ('mail', 'ferry', 'door', 'desk')}

# which songs take turns, by the name the game asks for. DAY: the practice's, which rest between songs and take in the radio's tunes
CYCLES = {**TIMES, 'gumwood': ['gumwood', 'gumwood2'], 'enamel': ['enamel', 'enamel2'], 'canals': ['canals', 'canals2'], 'bridgeworks': ['bridgeworks', 'bridgeworks2'], 'papilla': ['papilla', 'papilla2'], 'echo': ['echo', 'echo2'], 'redline': ['redline', 'redline2'], 'fair': ['fair', 'fair2']}; DAY = list(TIMES)
