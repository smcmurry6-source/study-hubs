#!/usr/bin/env python3
"""Plays the score and makes the files the game downloads (README.md): python3 render.py [songs] [fx] [<song>...] [--jobs 4]
Everything is worked out from the code and fixed seeds, so a render can always be made again: nothing it writes is committed."""
import sys, os, json, hashlib, subprocess, multiprocessing as mp
import numpy as np
from band import *
from songs import SONGS
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'out'); LEAD, TAIL = .16, 2.4; LIST = os.path.join(HERE, '../../../src/boards/pocket/sound/files.js'); BASE = 'https://smcmurry6-source.github.io/study-hubs-audio/hubs/boards/game/'
UNDER = 2.5      # how much the bed comes up to meet the tune
LAYERS = ('bed', 'tune', 'fight', 'spark'); DRUMS = {'kit', 'brushes', 'orch', 'taiko'}

def seconds(s): return s['beats'] * 8 * 60 / s['bpm']
def play_part(song, sec, part):
    s = SONGS[song]; inst, layer, level, pan, width, echo, more = s['mix'][part]; notes = s['parts'][sec][part]
    if more.get('keys'): notes = [[a, d, more['keys'].get(p, p), v] for a, d, p, v in notes]
    n = perform(notes, inst, s['bpm'], s['beats'], f'{song}/{sec}/{part}', .7 if inst in DRUMS else 1, s['swing'], LEAD, more.get('short'))
    return sound(*BAND[inst], n, LEAD + seconds(s) + TAIL, breath(n, inst))
def song_layers(song):
    """{layer: {section: stereo}}, each part at its loudness against the tune, in its place in the room, before mastering."""
    s = SONGS[song]; out = {}
    for part, (inst, layer, level, pan, width, echo, more) in s['mix'].items():
        secs = [q for q in 'abcd' if part in s['parts'][q] and s['parts'][q][part]]; raw = {q: play_part(song, q, part) for q in secs}
        lo = more.get('lo') or (35 if inst in ('bass', 'contrabass', 'tuba', 'timpani', 'orch', 'taiko', 'pizz') else 90); raw = {q: cut(x, lo, more.get('hi') or 15500) for q, x in raw.items()}
        gain = 10 ** ((-20 + level + (UNDER if layer == 'bed' else 0) - loud(np.concatenate([raw[q] for q in secs], 1))) / 20)
        for q in secs:
            x = place(raw[q] * gain, pan, width); wet = reverb(cut(x, 180), s['room']) * echo; total = x + wet; to = out.setdefault(layer, {}); to[q] = to[q] + total if q in to else total
    fade = np.ones(int((LEAD + seconds(s) + TAIL) * SR)); k = int(.7 * SR); fade[-k:] = np.cos(np.linspace(0, math.pi / 2, k)) ** 2
    return {l: {q: x * fade for q, x in v.items()} for l, v in out.items()}
def laid(song, layers, which, form):
    """The sections one after another, tails over the next, as the player does it. which: the layers."""
    s = SONGS[song]; T = seconds(s); out = np.zeros((2, int((T * len(form) + LEAD + TAIL) * SR) + 2))
    for i, q in enumerate(form):
        for l in which:
            if q in layers.get(l, {}): x = layers[l][q]; a = round(i * T * SR); out[:, a:a + x.shape[1]] += x
    return out
def master(song, layers):
    """One loudness for the whole song: bed and tune together at -16 LUFS, never over -1.5 dB, and every layer on at once under that too."""
    s = SONGS[song]; form = [f[0] for f in s['form']] + [f[-1] for f in s['form'] if len(f) > 1]
    layers = {l: {q: bell(bell(x, 320, -1.5, .7), 3200, 1.2, .6) for q, x in v.items()} for l, v in layers.items()}
    layers = {l: {q: shelf(x, 4500, {'evening': 0, 'morning': 1.5, 'boss': 2}.get(song, 4)) for q, x in v.items()} for l, v in layers.items()}
    g = 10 ** ((-16 - loud(laid(song, layers, ('bed', 'tune'), form))) / 20); lid = {'bed': -5, 'tune': -5, 'fight': -7, 'spark': -12}
    return {l: {q: tame(x * g, lid[l]) for q, x in v.items()} for l, v in layers.items()}
def mp3(x, name, q, rate=None):
    f = os.path.join(OUT, name + '.mp3'); x = np.atleast_2d(x); pcm = (np.clip(x.T, -1, 1) * 32767).astype('<i2').tobytes()
    cmd = ['lame', '-r', '-s', str(SR / 1000), '--bitwidth', '16', '--signed', '--little-endian', '-m', 'm' if len(x) == 1 else 'j', '--quiet', '-q', '0', '-V', str(q)] + (['--resample', str(rate)] if rate else []) + ['-', f]
    subprocess.run(cmd, input=pcm, check=True, stderr=subprocess.DEVNULL); return f
def make(song):
    layers = master(song, song_layers(song)); s = SONGS[song]; np.savez(os.path.join(OUT, song + '.npz'), **{f'{l}-{q}': x.astype(np.float32) for l, v in layers.items() for q, x in v.items()}); size = {}
    for l, v in layers.items():
        for q, x in v.items(): size[f'{song}-{l}-{q}'] = os.path.getsize(mp3(x if l == 'bed' else x.mean(0, keepdims=True), f'{song}-{l}-{q}', 6.5 if l == 'bed' else 7, 32))
    return song, size

def make_fx(name):
    import fx
    if name in fx.AIRS: x, about = fx.airs(name); mp3(x, name, 7, 32)
    else: x, cues, click = fx.pack(name); about = {'cues': cues, 'click': click}; mp3(x, name, 4.5, 32)
    np.save(os.path.join(OUT, name + '.npy'), x.astype(np.float32)); json.dump(about, open(os.path.join(OUT, name + '.json'), 'w')); return name, {'bed': os.path.getsize(os.path.join(OUT, name + '.mp3'))}
def listing():
    """src/boards/pocket/sound/files.js: what the game's player reads. Each file is named by what's in it, so a new take is a new file."""
    import fx
    files = {}
    for f in sorted(os.listdir(OUT)):
        if f.endswith('.mp3'): b = open(os.path.join(OUT, f), 'rb').read(); files[f[:-4]] = [hashlib.sha1(b).hexdigest()[:10], len(b)]
    songs = {n: {'key': s['key'], 'seconds': round(seconds(s), 5), 'form': s['form'], 'layers': {l: ''.join(q for q in 'abcd' if f'{n}-{l}-{q}' in files) for l in LAYERS if any(f'{n}-{l}-{q}' in files for q in 'abcd')}} for n, s in SONGS.items()}
    about = {n: json.load(open(os.path.join(OUT, n + '.json'))) for n in (*fx.PACKS, *fx.AIRS)}; was = open(LIST).read() if os.path.exists(LIST) else ''; line = lambda o: json.dumps(o, separators=(',', ':'))
    text = f"""/* Generated by tools/pocket/music/render.py (its README.md): every sound file, named by what's in it, and what is where in them.
   up: they are on the audio site. Until then the game is silent, and doesn't ask about sound. tools/pocket/push.mjs sets it. */
module.exports = {{
  up: {'true' if 'up: true' in was and line(files) in was else 'false'}, base: '{BASE}', lead: {LEAD},
  files: {line(files)},
  songs: {line(songs)},
  airs: {line({n: about[n] for n in fx.AIRS})},
  click: {about['fx']['click']}, cues: {{
""" + ',\n'.join(f"    '{p}': {line(about[p]['cues'])}" for p in fx.PACKS) + '\n  },\n};\n'
    open(LIST, 'w').write(text); print(f"{len(files)} files, {sum(b for _, b in files.values()) / 1024:.0f} KB; {sum(len(about[p]['cues']) for p in fx.PACKS)} effects")

def main(a):
    import fx
    os.makedirs(OUT, exist_ok=True); jobs = int(a[a.index('--jobs') + 1]) if '--jobs' in a else 4; named = [x for x in a if x in SONGS]
    todo = [(make, s) for s in named or (SONGS if 'songs' in a or 'fx' not in a else [])] + [(make_fx, n) for n in ((*fx.PACKS, *fx.AIRS) if 'fx' in a or not (named or 'songs' in a) else [])]
    with mp.Pool(jobs) as pool:
        for name, size in pool.imap_unordered(one, todo): print(name, f'{sum(size.values()) / 1024:.0f} KB', {l: round(sum(v for k, v in size.items() if f'-{l}-' in k) / 1024) for l in LAYERS if any(f'-{l}-' in k for k in size)})
    listing()
def one(job): return job[0](job[1])
if __name__ == '__main__': main(sys.argv[1:])
