#!/usr/bin/env python3
"""What can be known about the music without ears: python3 check.py [<song>...] reads out/ (after render.py) and prints, for each song,
its loudness and peaks, how its sound is spread from low to high, whether the tune stands clear of what's under it, how it does on a
phone's speaker, whether sections join without a bump, and notes that rub against each other. It fails on what is surely wrong.
Whether the music is any good is for Sam."""
import sys, os
import numpy as np
from collections import Counter
from band import *
from songs import SONGS
from render import OUT, LEAD, TAIL, laid, seconds
BANDS = [(30, 90), (90, 250), (250, 500), (500, 1000), (1000, 2000), (2000, 4000), (4000, 8000), (8000, 15000)]
bad = []
def spread(x):
    f, p = signal.welch(x.mean(0), SR, nperseg=8192); e = np.array([p[(f >= a) & (f < b)].sum() for a, b in BANDS]); return 10 * np.log10(e / e.sum() + 1e-9)
def clashes(song, sec):
    """Notes a half step (or an octave and one) apart that sound together for half a beat or more, from different parts, on the beat."""
    s = SONGS[song]; N = [(a, a + d, p, part, s['mix'][part][1]) for part, v in s['parts'][sec].items() if s['mix'][part][0] not in ('kit', 'brushes', 'orch', 'taiko') for a, d, p, _ in v]; out = Counter()
    for i, x in enumerate(N):
        for y in N[i + 1:]:
            k = abs(x[2] - y[2])
            if k in (1, 13) and x[3] != y[3] and min(x[1], y[1]) - max(x[0], y[0]) >= .9: out[(int(max(x[0], y[0]) // s['beats']) + 1, *sorted((x[3] + ' ' + name(x[2]), y[3] + ' ' + name(y[2]))))] += 1
    return out
def name(p): return ['c', 'c#', 'd', 'eb', 'e', 'f', 'f#', 'g', 'g#', 'a', 'bb', 'b'][p % 12] + str(p // 12 - 1)
for song in [a for a in sys.argv[1:] if a in SONGS] or SONGS:
    s = SONGS[song]; z = np.load(os.path.join(OUT, song + '.npz')); L = {}; [L.setdefault(k.split('-')[0], {}).__setitem__(k.split('-')[1], z[k].astype(float)) for k in z.files]
    form = [f[0] for f in s['form']] + [f[-1] for f in s['form'] if len(f) > 1]; T = seconds(s); calm = laid(song, L, ('bed', 'tune'), form); print(f'\n== {song}: {T:.1f} s a section, {T * len(s["form"]):.0f} s round')
    each = [loud(calm[:, int(i * T * SR):int((i + 1) * T * SR)]) for i in range(len(form))]; print('  loudness', f'{loud(calm):.1f} LUFS, peak {peak(calm):.1f};', ' '.join(f'{q} {v:.1f}' for q, v in zip(form, each)))
    if max(each) - min(each) > 5: bad.append(f'{song}: sections {max(each) - min(each):.1f} LU apart')
    print('  just the bed', f'{loud(laid(song, L, ("bed",), form)):.1f}', end='')
    for k, on in (('with the fight', ('bed', 'tune', 'fight')), ('everything', ('bed', 'tune', 'fight', 'spark'))):
        if on[-1] in L: x = laid(song, L, on, form); print(f'; {k} {loud(x):.1f}, peak {peak(x):.1f}', end=''); peak(x) > 1 and bad.append(f'{song}: {k} peaks at {peak(x):.1f} dB')
    b = spread(calm); print('\n  low to high', ' '.join(f'{a}:{v:.0f}' for (a, _), v in zip(BANDS, b))); phone = loud(cut(cut(calm, 350, order=4), 200)); print(f'  on a phone {phone - loud(calm):+.1f} LU')
    if phone - loud(calm) < -7: bad.append(f'{song}: {phone - loud(calm):.1f} LU lost on a phone')
    # the tune against the bed, where the tune is: 1/3 octave bands weighted by the tune
    clear = []
    for q in 'abcd':
        f, a = signal.welch(L['tune'][q].mean(0), SR, nperseg=4096); f, e = signal.welch(L['bed'][q].mean(0), SR, nperseg=4096); m = (f > 200) & (f < 6000); clear.append(10 * np.log10((a[m] ** 2).sum() / (a[m] * e[m]).sum()))
    print('  tune over the bed', ' '.join(f'{q} {v:+.0f} dB' for q, v in zip('abcd', clear))); [bad.append(f'{song} {q}: the tune is only {v:.0f} dB over the bed') for q, v in zip('abcd', clear) if v < 3]
    # joins: the loudest step between samples near a join, against the loudest anywhere
    d = np.abs(np.diff(calm, axis=1)).max(0); near = [d[int((i * T + LEAD) * SR) - 400:int((i * T + LEAD) * SR) + 400].max() for i in range(1, len(form))]; print(f'  joins {max(near):.3f}, elsewhere {d.max():.3f}')
    for q in 'abcd':
        c = clashes(song, q); c and print('  rubs', q, '; '.join(f'bar {k[0]} {k[1]} / {k[2]}' for k in c))
    if not -17 < loud(calm) < -15: bad.append(f'{song}: {loud(calm):.1f} LUFS')
    if peak(calm) > -1: bad.append(f'{song}: peaks at {peak(calm):.1f} dB')
print('\n' + '\n'.join(bad) if bad else '\nnothing surely wrong'); sys.exit(1 if bad else 0)
