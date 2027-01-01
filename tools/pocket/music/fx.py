"""Deep Pocket's sound effects, each made three times so nothing repeats exactly. Struck things are modeled from how they ring (metal,
wood, stone, a tooth), soft things are shaped noise, voices are a throat with a mouth in front of it, and the musical ones are the
band's own instruments. EFFECTS says how loud each is and which file it goes in; the player finds one by its place in the file."""
import os, math
import numpy as np
from scipy import signal
from band import SR, BAND, sound, reverb, room, cut, bell, loud, peak, tame, pitch, rng, chord
TAU = 2 * math.pi

# ---------- what they're made of ----------
def T(d): return np.arange(int(d * SR)) / SR
def fit(*xs):
    n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
def at(t, x): return np.pad(x, (int(t * SR), 0))
def env(d, attack=.003, fall=.3, hold=0):
    t = T(d); e = np.minimum(1, t / attack) * np.exp(-np.maximum(0, t - attack - hold) / fall); k = min(len(e), int(.012 * SR)); e[-k:] *= np.linspace(1, 0, k); return e
def glide(f0, f1, d, how=1.): return f0 * (f1 / f0) ** (np.linspace(0, 1, int(d * SR)) ** how)
def wave(f, parts=(1,)):
    p = TAU * np.cumsum(f) / SR; return sum(a * np.sin(p * (i + 1)) * (f * (i + 1) < 15000) for i, a in enumerate(parts))
def air(r, d, lo, hi, order=2): return cut(r.normal(0, 1, int(d * SR)), lo, hi, order) * math.sqrt(12000 / max(400, hi - lo)) * .3
def sweep(r, d, f0, f1, wide=.5):
    """Air whose color moves: two or three bands, one fading into the next."""
    n, out = 7, np.zeros(int(d * SR)); t = np.linspace(0, n - 1, len(out)); w = r.normal(0, 1, len(out))
    for i in range(n): f = f0 * (f1 / f0) ** (i / (n - 1)); out += signal.sosfilt(signal.butter(2, [f * (1 - wide / 2), min(15000, f * (1 + wide))], 'band', fs=SR, output='sos'), w) * np.clip(1 - np.abs(t - i), 0, 1) * math.sqrt(4000 / (f * wide * 1.5 + 200))
    return out
def ring(r, d, f, parts, fall, hard=1.):
    """Something struck: each part of it rings at its own height and dies in its own time. parts: (times f, how loud, how long)."""
    t = T(d); return sum(a * np.sin(TAU * f * k * (1 + r.normal(0, .004)) * t + r.uniform(0, .6)) * np.exp(-t / (fall * l)) for k, a, l in parts if f * k < 15000) * np.minimum(1, t / (.0012 / hard))
METAL = ((1, 1, 1), (2.76, .7, .7), (5.4, .5, .45), (8.93, .3, .28), (11.3, .15, .2)); WOOD = ((1, 1, 1), (2.57, .45, .5), (4.95, .2, .3), (6.8, .1, .2))
STONE = ((1, 1, 1), (1.47, .8, .8), (2.09, .7, .6), (2.9, .5, .5), (4.3, .4, .35), (6.1, .3, .25)); TOOTH = ((1, 1, 1), (2.31, .6, .6), (3.9, .4, .4), (6.4, .25, .25)); GLASS = ((1, 1, 1), (2.32, .4, .7), (4.25, .3, .4), (6.63, .15, .25))
def crumbs(r, d, n, lo, hi, f=900, parts=STONE, fall=.018):
    """Bits of something, more at the start than the end."""
    out = np.zeros(int((d + .15) * SR))
    for _ in range(n): a = int(r.beta(1, 2.6) * d * SR); x = ring(r, .14, f * 2 ** r.uniform(lo, hi), parts, fall * r.uniform(.6, 1.6)) * r.uniform(.2, 1) ** 1.6; out[a:a + len(x)] += x[:len(out) - a]
    return out
def thud(r, f0=140, f1=46, d=.3, fall=.09, slap=.4): return fit(wave(glide(f0, f1, d, .45), (1, .25, .08)) * env(d, .002, fall), slap * air(r, .05, 200, 2600) * env(.05, .001, .012))
def bubble(r, f, d=.07): return wave(glide(f, f * r.uniform(1.6, 2.3), d, 1.4), (1, .12)) * env(d, .004, d * .45)
VOWEL = {'a': (760, 1250, 2600), 'o': (480, 850, 2500), 'u': (320, 700, 2300), 'e': (500, 1850, 2550), 'i': (300, 2250, 3000), 'r': (420, 1150, 1600), 'm': (240, 900, 2100)}
def voice(r, says, size=1., rough=.3, breath=.12, wet=0):
    """A small creature: says is (vowel, vowel it ends on, pitch, pitch it ends on, seconds) for each thing out of its mouth, 0 as a pause.
    size: 1 is Gingi; smaller is a smaller mouth. rough: how much of a growl. wet: how much it bubbles."""
    out = np.zeros(1); now = 0
    for v0, v1, p0, p1, d in says:
        if v0 == 0: now += d; continue
        n = int(d * SR); t = np.arange(n) / SR; f = glide(p0, p1, d) * (1 + .018 * np.sin(TAU * r.uniform(5, 7) * t + r.uniform(0, 6)) + .02 * signal.sosfilt(signal.butter(1, 18, fs=SR, output='sos'), r.normal(0, 8, n)))
        p = TAU * np.cumsum(f) / SR; src = sum(np.sin(p * k + k * .3) / k ** 1.05 for k in range(1, 26) if p0 * k < 11000); src *= 1 - rough * (.5 + .5 * np.sin(p / 2 + .5 * np.sin(TAU * 27 * t)))
        src += breath * r.normal(0, 1, n); mix = np.linspace(0, 1, n) ** .8; x = np.zeros(n)
        for v, w in ((v0, 1 - mix), (v1, mix)):
            for i, F in enumerate(VOWEL[v]): F = min(14000, F / size); x += signal.sosfilt(signal.butter(1, [F * .87, F * 1.15], 'band', fs=SR, output='sos'), src) * w * (1, .8, .4)[i]
        x += .16 * signal.sosfilt(signal.butter(2, 500 / size, fs=SR, output='sos'), src)
        if wet: x *= 1 - wet * (.5 + .5 * np.sin(TAU * r.uniform(17, 23) * t + 3 * np.sin(TAU * 5 * t)))
        e = np.minimum(1, t / min(.02, d * .25)) * np.minimum(1, (d - t) / min(.06, d * .4)); out = fit(out, at(now, x * np.clip(e, 0, 1))); now += d * .94
    return out
def play(inst, notes, d, bright=None):
    """The band's own players: notes are (when, 'c5' or a number, how long, how loud)."""
    x = sound(*BAND[inst], [[t, l, pitch(n) if isinstance(n, str) else n, v] for t, n, l, v in notes], d).mean(0) * 5; return cut(x, None, bright) if bright else x
def drum(n, v=.8, d=.6, kit='kit'): return play(kit, [(0, n, .3, v)], d)

# ---------- the effects ----------
F5 = [77, 79, 81, 84, 86, 89, 91, 93]      # F's five-note scale, the first eight steps of it a string of right answers climbs
def right(r, i):
    n = F5[i]; low = F5[i - 2] if i > 1 else (72, 74)[i]; x = fit(play('marimba', [(0, n - 12, .3, .75), (.075, n, .4, .8)], 1.1), .8 * play('celesta', [(0, n, .3, .6), (.075, n + 12, .5, .62)], 1.3), .3 * play('glock', [(.075, n + 12, .5, .4 + i * .04)], 1.2), .35 * play('harp', [(0, low - 12, .6, .6)], 1.1))
    if i > 2: x = fit(x, at(.14, .22 * play('glock', [(0, n + 19, .4, .4)], 1)))
    return x
def wrong(r, i): x = fit(play('marimba', [(0, 53, .3, .5), (.13, 51 - i % 2, .4, .45)], .8, 1800), .5 * play('bassoon', [(0, 53, .13, .4), (.13, 51 - i % 2, .24, .35)], .7, 1500)); return (x * np.minimum(1, np.exp(-(np.arange(len(x)) / SR - .32) / .09)))[:int(.75 * SR)]
def tap(r, i): return fit(ring(r, .09, 880 * (1 + .06 * i), WOOD, .014), .25 * air(r, .02, 1500, 7000) * env(.02, .0008, .005))
def pick(r, i): return fit(ring(r, .12, 1180 * (1 + .05 * i), WOOD, .017), at(.028, .6 * ring(r, .12, 1570 * (1 + .05 * i), WOOD, .02)))
def lock(r, i): return fit(ring(r, .16, 520 * (1 + .04 * i), WOOD, .03), at(.05, .5 * ring(r, .2, 2100, METAL, .035)), .5 * thud(r, 200, 90, .12, .03, .2))
def page(r, i): return fit(sweep(r, .13, 2200, 5200, .9) * env(.13, .03, .035), at(.075, .5 * air(r, .05, 1800, 9000) * env(.05, .002, .014)))
def card(r, i): return fit(sweep(r, .15, 1300, 4600, .8) * env(.15, .035, .03), at(.085, fit(ring(r, .1, 640 * (1 + .07 * i), WOOD, .014), .6 * air(r, .03, 1200, 8000) * env(.03, .001, .008))))
def deal(r, i): return fit(sweep(r, .08, 2400, 6200, .8) * env(.08, .015, .02), at(.03, .45 * ring(r, .07, 900 * (1 + .08 * i), WOOD, .01)))
def coin(r, i): return fit(*(at(t, a * ring(r, .5, f * (1 + .02 * i), GLASS, .1)) for t, f, a in ((0, 2350, 1), (.05, 3140, .9))), .5 * ring(r, .1, 5200, METAL, .02))
def spend(r, i): return fit(*(at(.055 * k + r.uniform(0, .015), .8 ** k * ring(r, .4, r.uniform(1900, 3300), METAL, .05)) for k in range(5)), at(.02, .6 * ring(r, .12, 480, WOOD, .02)))
def scaler(r, i):
    scrape = sweep(r, .13, 5200, 2100, .35) * env(.13, .004, .045) * (1 + .7 * np.sign(np.sin(TAU * (92 + 14 * i) * T(.13)))); return fit(.9 * scrape, .6 * ring(r, .5, 2650 * (1 + .05 * i), METAL, .06), .8 * thud(r, 180, 62, .2, .05), .5 * crumbs(r, .16, 14, 0, 1.8, 1000))
def drill(r, i):
    d = .26; f = glide(820 + 60 * i, 1250 + 80 * i, d, .4); f = f * (1 + .012 * np.sin(TAU * 61 * T(d))); x = wave(f, (.6, .5, .4, .5, .25, .2)) * env(d, .012, .4, .1); x = cut(x, 500, 7000); grit = sweep(r, d, 3800, 5600, .5) * env(d, .02, .3, .08) * (.6 + .4 * np.sin(TAU * 47 * T(d))); return fit(.42 * x, .55 * grit, .7 * thud(r, 210, 80, .16, .035), .4 * crumbs(r, .24, 16, .6, 2.2, 1200))
def bash(r, i): return fit(thud(r, 190 - 12 * i, 52, .3, .075, .9), .5 * ring(r, .2, 420 * (1 + .1 * i), TOOTH, .03), .35 * crumbs(r, .12, 7, 0, 1.5))
def crit(r, i): return fit(1.2 * thud(r, 150, 34, .5, .14, 1), .5 * drum(36, .95), .4 * ring(r, .9, 1750 + 90 * i, METAL, .16), .6 * air(r, .16, 1800, 12000) * env(.16, .001, .04), .7 * crumbs(r, .4, 26, -.2, 1.9))
def beam(r, i):
    d = .85; x = wave(glide(174, 698, d, .5) * (1 + .01 * np.sin(TAU * 31 * T(d))), (.7, .5, .35, .3, .2, .15)) * env(d, .05, .28, .3); y = sweep(r, d, 1400, 7200, .6) * env(d, .08, .25, .3); return fit(.45 * x, .6 * y, .8 * play('celesta', [(k * .045, 77 + (0, 4, 7, 12, 16, 19)[k], .5, .6) for k in range(6)], 1.2), at(.09, 1.1 * thud(r, 130, 36, .6, .17, .4)))
def light(r, i): return fit(.8 * sweep(r, .26, 1800, 6800, .5) * env(.26, .004, .07), .5 * play('celesta', [(0, 84 + (0, 2, 5)[i], .2, .6), (.04, 91, .3, .55)], .7), .7 * thud(r, 170, 70, .16, .045, .3))
def floss(r, i): return fit(ring(r, .3, 1380 * (1 + .12 * i), ((1, 1, 1), (2, .7, .8), (3, .5, .6), (4, .4, .4), (5, .3, .3)), .05), .7 * sweep(r, .09, 3500, 9000, .5) * env(.09, .004, .025))
def throw(r, i): return sweep(r, .3, 700 + 60 * i, 2300, .5) * np.sin(np.linspace(0, math.pi, int(.3 * SR))) ** 1.5 * (.75 + .25 * np.sin(TAU * 19 * T(.3)))
def numb(r, i):
    d = .75; return fit(.6 * sweep(r, d, 5200, 700, .7) * env(d, .01, .22), .5 * wave(glide(620, 210, d, .6) * (1 + .03 * np.sin(TAU * 5.5 * T(d))), (1, .2)) * env(d, .02, .24), .5 * play('vibes', [(0, 81 - i, .3, .5), (.12, 76 - i, .3, .45), (.26, 69 - i, .5, .4)], 1.1), .5 * thud(r, 120, 60, .2, .06, .2))
def dose(r, i): return fit(*(at(k * .06 + r.uniform(0, .02), .8 * bubble(r, r.uniform(300, 780))) for k in range(6)), .22 * play('glock', [(.05, 86 + i, .2, .4), (.2, 91 + i, .3, .35)], .9), .3 * air(r, .3, 4000, 12000) * env(.3, .03, .08))
def mirror(r, i): return fit(*(at(k * .055, .9 ** k * ring(r, 1., f, GLASS, .22)) for k, f in enumerate((1396.9, 2093, 2793.8))), .25 * sweep(r, .4, 4000, 10000, .5) * env(.4, .06, .1))
def heal(r, i): return fit(play('harp', [(k * .05, n, .5, .6) for k, n in enumerate((65, 69, 72, 77, 81))], 1.4), .6 * play('flute', [(.06, 77, .45, .45)], .9, 5000), .3 * play('glock', [(.25, 89 + (0, 3, 7)[i], .4, .35)], 1.2))
def shield(r, i): return fit(.8 * thud(r, 165, 92, .22, .06, .3), .6 * ring(r, .7, 523 * (1 + .03 * i), METAL, .11), .5 * sweep(r, .25, 900, 2600, .6) * env(.25, .05, .06), .4 * play('vibes', [(0, 65, .3, .5), (.05, 72, .4, .5)], .9))
def clang(r, i): return fit(ring(r, .9, 790 * (1 + .06 * i), METAL, .15), .7 * ring(r, .5, 1270, METAL, .07), .9 * thud(r, 160, 60, .2, .05, .8))
def setdown(r, i): return fit(ring(r, .3, 340 * (1 + .05 * i), WOOD, .045), at(.06, .7 * ring(r, .4, 1900, METAL, .05)), .7 * thud(r, 150, 70, .2, .05, .3), at(.09, .5 * play('kalimba', [(0, 77, .4, .6), (.07, 84, .5, .6)], .9)))
def rock(r, i): return fit(.8 * ring(r, .2, 330 * (1 + .09 * i), STONE, .03, 2), .8 * air(r, .04, 900, 9000) * env(.04, .0006, .01), .9 * crumbs(r, .34, 24, -.6, 1.7), .5 * thud(r, 130, 60, .15, .04, .2))
def grow(r, i): return fit(*(at(k * .07 + r.uniform(0, .02), (.5 + .12 * k) * ring(r, .16, 250 * 1.12 ** k * (1 + .05 * i), STONE, .026)) for k in range(5)), .45 * sweep(r, .42, 500, 1500, .7) * env(.42, .12, .1) * (.6 + .4 * np.sin(TAU * 33 * T(.42))))
def hurt(r, i): return fit(1.1 * thud(r, 170, 48, .32, .085, .9), .6 * ring(r, .25, 690 * (1 + .05 * i), TOOTH, .035), at(.02, .55 * voice(r, [('o', 'u', 430 + 25 * i, 260, .17)], .62, .1)))
def step(r, i): return fit(.8 * air(r, .05, 150, 1300) * env(.05, .003, .014), .6 * thud(r, 120 + 12 * i, 75, .08, .02, .1), .15 * bubble(r, 320 + 40 * i, .04))
def land(r, i): return fit(thud(r, 135 + 8 * i, 56, .2, .05, .4), .6 * air(r, .16, 200, 1500) * env(.16, .006, .045))
def cheer(r, i): p = 520 + 30 * i; return voice(r, [('i', 'a', p, p * 1.36, .1), ('e', 'e', p * 1.5, p * 1.42, .2)], .56, .03, .07)
def snore(r, i): return fit(.8 * voice(r, [('r', 'o', 120, 150, .62)], .8, .75, .5), at(.75, .5 * sweep(r, .55, 1100, 600, .7) * np.sin(np.linspace(0, math.pi, int(.55 * SR)))))
def fall(r, i): return fit(voice(r, [('o', 'u', 480, 170, .62)], .62, .08), at(.62, thud(r, 130, 44, .4, .1, .7)), at(.86, .4 * thud(r, 120, 60, .2, .05, .4)))
def spit(r, i): return fit(sweep(r, .16, 900, 3400, .6) * env(.16, .012, .04), .8 * bubble(r, 330 + 40 * i, .09), at(.0, .4 * voice(r, [('u', 'i', 260, 420, .1)], .9, .5)))
def splat(r, i): return fit(.9 * air(r, .13, 400, 5200) * env(.13, .001, .03), .6 * thud(r, 220, 90, .12, .035, .2), *(at(.03 + .035 * k, .35 * bubble(r, r.uniform(500, 1300), .045)) for k in range(4)))
def bite(r, i): return fit(.9 * ring(r, .1, 760 * (1 + .07 * i), TOOTH, .014, 3), .6 * air(r, .03, 1500, 9000) * env(.03, .0005, .007), .5 * thud(r, 200, 90, .1, .03, .3))
def chomp(r, i): return fit(1.2 * thud(r, 170, 44, .4, .1, 1), .9 * ring(r, .2, 390 * (1 + .06 * i), TOOTH, .035, 3), at(.012, .8 * ring(r, .2, 560, TOOTH, .03, 3)), .8 * air(r, .06, 900, 9000) * env(.06, .0006, .014), .5 * crumbs(r, .2, 12, 0, 1.6))
def spin(r, i): d = .42; return sweep(r, d, 900, 2400, .45) * (.45 + .55 * np.sin(math.pi * np.cumsum(np.linspace(14, 34, int(d * SR))) / SR) ** 2) * env(d, .05, .2, .15)
def dart(r, i): return fit(sweep(r, .17, 1300, 4300 + 300 * i, .5) * env(.17, .03, .045), .3 * wave(glide(520, 1240, .11), (1, .3)) * env(.11, .01, .04))
def link(r, i): return fit(*(at(.09 * k, .9 ** k * fit(ring(r, .22, 640 * 1.19 ** k * (1 + .03 * i), WOOD, .035), .3 * bubble(r, 420 * 1.19 ** k, .06))) for k in range(3)))
def stomp(r, i): return fit(1.2 * thud(r, 105 - 4 * i, 38, .5, .12, .6), .5 * crumbs(r, .3, 12, -.8, .9), .4 * air(r, .2, 100, 900) * env(.2, .004, .06))
def slam(r, i): return fit(1.4 * thud(r, 125, 30, .8, .2, 1), .5 * drum(35, 1), .9 * ring(r, .3, 210 * (1 + .07 * i), STONE, .05, 2), .9 * crumbs(r, .55, 34, -.8, 1.5), .5 * air(r, .4, 90, 1600) * env(.4, .003, .1))
def rocks(r, i): return fit(*(at(.09 * k + r.uniform(0, .05), r.uniform(.5, 1) * fit(ring(r, .2, r.uniform(180, 460), STONE, .032, 2), .5 * thud(r, 140, 60, .14, .035, .4))) for k in range(6)), .7 * crumbs(r, .7, 34, -.7, 1.4), .35 * air(r, .7, 70, 700) * env(.7, .05, .2))
def splash(r, i): return fit(.8 * sweep(r, .3, 2600, 900, .9) * env(.3, .003, .07), *(at(.05 + .05 * k, .5 * bubble(r, r.uniform(380, 1000), .06)) for k in range(5)), .5 * thud(r, 170, 80, .14, .04, .2))
def poof(r, i): return fit(.8 * sweep(r, .5, 2800, 500, 1.) * env(.5, .008, .12), .7 * thud(r, 200, 70, .2, .05, .2), *(at(.08 + .07 * k, .45 * bubble(r, 420 * 1.17 ** k * r.uniform(.95, 1.05), .07)) for k in range(5 + i)))
def friend(r, i): return fit(play('kalimba', [(k * .09, n, .6, .65) for k, n in enumerate((72, 77, 81, 84))], 1.6), .5 * play('recorder', [(.02, 77, .16, .5), (.2, 81, .16, .5), (.38, 84, .5, .55)], 1.2, 6000), .4 * play('harp', [(.36, n, .9, .5) for n in (53, 60, 65, 69)], 1.6))
def door(r, i): return fit(.55 * play('glock', [(0, 91, .5, .6), (.16, 87 - i % 2, .5, .5), (.27, 91, .3, .3)], 1.3), .5 * ring(r, .3, 260, WOOD, .05), .4 * voice(r, [('r', 'r', 95, 128 + 8 * i, .24)], 1.5, .9, .2))
def kettle(r, i): d = 1.1; pour = fit(*(at(k * .033 + r.uniform(0, .03), r.uniform(.3, .9) * bubble(r, r.uniform(380, 700) * (1 + k * .022), .05)) for k in range(26))); return fit(pour, .35 * air(r, d, 1800, 9000) * env(d, .12, .3, .5), at(1.08, .5 * ring(r, .4, 2480 * (1 + .03 * i), GLASS, .06)))
def cat(r, i): p = (600, 640, 560)[i]; return voice(r, [('m', 'i', p, p * 1.22, .1), ('i', 'a', p * 1.25, p * 1.3, .17), ('a', 'u', p * 1.28, p * .86, .26)], .74, .06, .05)
def hammer(r, i): return fit(ring(r, .22, 300 * (1 + .11 * i), WOOD, .032, 2), .7 * ring(r, .35, 1850 * (1 + .06 * i), METAL, .035, 2), .8 * thud(r, 170, 70, .16, .04, .6))
def bloom(r, i): return fit(*(at(.055 * k + r.uniform(0, .012), .8 * play('kalimba', [(0, F5[(k * 2 + i) % 8], .4, .45)], .9)) for k in range(6)), .4 * sweep(r, .6, 1600, 5200, .7) * env(.6, .15, .16), *(at(.05 * k, .22 * bubble(r, 700 * 1.1 ** k, .05)) for k in range(7)))

# the germs of Gumwood: a grumble each, and what they do when they're cross
def gingi(r, i): p = 150 + 12 * i; return voice(r, [('r', 'a', p, p * .84, .12), ('o', 'r', p * 1.12, p * .8, .15)][:2 if i else 3] + ([('u', 'r', p * .9, p * .7, .13)] if i == 2 else []), 1.05, .7, .14, .25)
def gingiroar(r, i): p = 128 + 8 * i; return fit(voice(r, [('r', 'a', p, p * 1.5, .16), ('a', 'r', p * 1.55, p * .72, .52)], 1.2, .85, .3, .2), .5 * thud(r, 100, 46, .5, .15, .1))
def trep(r, i): p = 520 + 50 * i; return voice(r, [('i', 'u', p, p * 1.5, .07), ('u', 'i', p * 1.1, p * 1.7, .07), ('i', 'e', p * 1.6, p * 1.05, .11)], .55, .2, .1)
def treproar(r, i): p = 480 + 30 * i; return voice(r, [('i', 'e', p, p * 1.9, .14), ('e', 'i', p * 1.9, p * 1.2, .14), ('i', 'i', p * 1.3, p * 2.2, .26)], .58, .55, .2)
def fuso(r, i): p = 235 + 16 * i; return voice(r, [('u', 'o', p, p * 1.1, .16), ('o', 'u', p * 1.18, p * .88, .22)], .86, .22, .1)
def fusoroar(r, i): p = 210 + 10 * i; return voice(r, [('o', 'e', p, p * 1.4, .18), ('e', 'o', p * 1.42, p * .8, .46)], .92, .7, .24)
def tanny(r, i): p = 310 + 24 * i; return voice(r, [('e', 'a', p, p * 1.2, .08), (0, 0, 0, 0, .03), ('a', 'e', p * 1.1, p * .9, .1), ('e', 'o', p * 1.25, p * .8, .13)], .72, .4, .1, .1)
def tannyroar(r, i): p = 280 + 16 * i; return voice(r, [('e', 'a', p, p * 1.6, .14), ('a', 'e', p * 1.62, p * 1.1, .14), ('a', 'o', p * 1.4, p * .75, .3)], .78, .65, .2)
def calculus(r, i): p = 74 + 5 * i; return fit(voice(r, [('o', 'r', p, p * .86, .3), ('u', 'o', p * 1.06, p * .74, .36)], 1.7, .8, .2), .35 * crumbs(r, .5, 9, -1.1, .6), .3 * air(r, .6, 60, 500) * env(.6, .08, .2))
def calculusroar(r, i): p = 66 + 4 * i; return fit(voice(r, [('u', 'a', p, p * 1.45, .3), ('a', 'o', p * 1.5, p * .7, .75)], 1.8, .9, .35), .5 * crumbs(r, .9, 26, -1.1, .9), .5 * thud(r, 80, 34, .8, .25, .1))

# the moments: short pieces of music, in F
# Enamel Heights' five, what the acid does to snow, and its wheel
def mutans(r, i): p = 380 + 30 * i; return fit(voice(r, [('o', 'i', p, p * 1.3, .06), ('u', 'o', p * 1.25, p * .95, .07), ('o', 'i', p * 1.1, p * 1.45, .06), ('i', 'u', p * 1.4, p * .8, .1)][i % 2:], .62, .3, .1, .55), at(.05, .35 * bubble(r, 620 + 90 * i, .06)))
def mutansroar(r, i): p = 330 + 20 * i; return fit(voice(r, [('u', 'i', p, p * 1.7, .13), ('i', 'a', p * 1.75, p * 1.3, .12), ('a', 'o', p * 1.5, p * .7, .34)], .68, .6, .2, .5), *(at(.12 + .07 * k, .4 * bubble(r, r.uniform(420, 900), .06)) for k in range(5)))
def lacto(r, i): p = 205 + 14 * i; return voice(r, [('m', 'a', p, p * 1.22, .2), ('a', 'o', p * 1.2, p * .72, .34)], .84, .12, .3)      # it had only just got to sleep
def lactoroar(r, i): p = 190 + 10 * i; return fit(voice(r, [('m', 'a', p, p * 1.6, .26), ('a', 'e', p * 1.62, p * 1.35, .2), ('e', 'u', p * 1.3, p * .6, .36)], .9, .55, .35), .3 * sweep(r, .7, 700, 2400, .8) * env(.7, .2, .18))
def gremlin(r, i): p = 640 + 40 * i; return voice(r, [x for k in range(3 + i % 2) for x in (('i', 'e', p * (1.1, 1.3, 1.05, .95)[k], p * (.95, 1.05, .85, .75)[k], .065), (0, 0, 0, 0, .025))], .5, .25, .16)      # it's got something of yours
def gremlinroar(r, i): p = 560 + 30 * i; return voice(r, [('i', 'e', p, p * 1.7, .1), ('e', 'i', p * 1.3, p * 2, .1), ('i', 'a', p * 2, p * 1.1, .28)], .54, .6, .24)
def whitespot(r, i): p = 290 + 18 * i; return fit(voice(r, [('u', 'o', p, p * 1.12, .24), ('o', 'u', p * 1.1, p * .9, .36)], .95, .02, 1.1), .25 * sweep(r, .6, 1500, 3200, .4) * np.sin(np.linspace(0, math.pi, int(.6 * SR))) ** 2)      # hardly there
def whitespotroar(r, i): p = 260 + 12 * i; return fit(voice(r, [('u', 'a', p, p * 1.5, .34), ('a', 'u', p * 1.5, p * .75, .5)], 1, .25, 1.4), .5 * sweep(r, .85, 900, 4200, .5) * np.sin(np.linspace(0, math.pi, int(.85 * SR))) ** 2, *(at(.2 + .09 * k, .16 * ring(r, .4, f, GLASS, .1)) for k, f in enumerate((1975, 2349, 2960))))
def cavity(r, i): p = 62 + 5 * i; x = fit(voice(r, [('u', 'o', p, p * 1.12, .34), ('o', 'u', p * 1.1, p * .8, .5)], 2, .55, .3), .4 * wave(glide(98 + 6 * i, 72, .8), (1, .3)) * env(.8, .1, .25)); return x + .5 * np.concatenate([np.zeros(int(.11 * SR)), x])[:len(x)]      # there's a lot of room in there
def cavityroar(r, i): p = 56 + 4 * i; x = fit(voice(r, [('u', 'a', p, p * 1.6, .36), ('a', 'o', p * 1.62, p * .7, .85)], 2.1, .8, .45), .6 * thud(r, 76, 30, .9, .3, .1), .5 * air(r, 1.1, 90, 900) * env(1.1, .25, .3), .4 * crumbs(r, 1, 20, -.9, 1)); return x + .5 * np.concatenate([np.zeros(int(.13 * SR)), x])[:len(x)]
def fizz(r, i): d = .62; n = int(d * SR); pops = np.zeros(n + SR // 5); [pops.__setitem__(slice(a, a + len(b)), pops[a:a + len(b)] + b) for a, b in ((int(r.beta(1, 1.8) * d * SR), bubble(r, r.uniform(1500, 4200), .014) * r.uniform(.15, .8)) for _ in range(60))]; return fit(.7 * cut(r.normal(0, 1, n), 3200, 12000) * env(d, .03, .2) * (.7 + .3 * np.sin(TAU * 13 * T(d) + i)) * .5, .8 * pops, .4 * bubble(r, 420 + 60 * i, .1))
def squeal(r, f, d): return wave(glide(f * .93, f, d, .5) * (1 + .006 * np.sign(np.sin(TAU * 47 * T(d)))), (1, .5, .28, .12)) * np.sin(np.linspace(0, math.pi, int(d * SR))) ** .7 * (.7 + .3 * np.sin(TAU * 94 * T(d)))
FLAT = 1318.5 * 2 ** (-.35 / 12)      # an E, and the canary's right about it
def wheel(r, i): return fit(squeal(r, FLAT, .3), at(1.05, .9 * squeal(r, FLAT, .38)), at(2.4, .7 * squeal(r, FLAT * .985, .55)), at(3.25, .9 * thud(r, 120, 48, .4, .1, .5)), at(3.25, .4 * ring(r, .6, 410, METAL, .1)), at(3.4, .3 * crumbs(r, .4, 9, 0, 1.4)))      # round, and round, and that's that
def crunch(r, i): return fit(.8 * cut(r.normal(0, 1, int(.11 * SR)), 1100, 7000) * env(.11, .012, .03) * (1 + .8 * np.sign(np.sin(TAU * (120 + 17 * i) * T(.11)))) * .4, .35 * thud(r, 190, 110, .08, .02, .1))      # a small boot in snow

# the Canals' five, the hidden canal, and what's heard on the water there
def slosh(r, d, lo=300, hi=1500): return cut(r.normal(0, 1, int(d * SR)), lo, hi) * np.sin(np.linspace(0, math.pi, int(d * SR))) ** 1.6
def tunnel(x, gap=.085, k=.5, n=3): return fit(*(at(j * gap, cut(x, None, 5200 / (1 + 1.1 * j)) * k ** j) for j in range(n + 1)))      # somebody talking a long way down a pipe
def crackle(r, d, many): return scatter(r, int(d * SR), many, lambda: air(r, .006, 2500, 11000) * env(.006, .0004, .0018) * r.uniform(.2, 1))
def wisp(r, i): p = 600 + 50 * i; return fit(voice(r, [('i', 'e', p, p * 1.5, .06), ('e', 'i', p * 1.55, p * 1.15, .06), ('i', 'i', p * 1.2, p * 1.9, .13)][i % 2:], .5, .45, .3), .5 * crackle(r, .26, 26), .22 * sweep(r, .3, 2600, 6200, .5) * env(.3, .04, .09))      # a flame that won't keep still
def wisproar(r, i): p = 520 + 30 * i; return fit(voice(r, [('u', 'i', p, p * 2.1, .16), ('i', 'a', p * 2.1, p * 1.7, .1), ('a', 'i', p * 1.6, p * 2.5, .26)], .54, .7, .4), .7 * crackle(r, .6, 80), .5 * sweep(r, .6, 900, 6500, .6) * env(.6, .12, .18))
def faecalis(r, i): p = 248 + 16 * i; return voice(r, [x for k in range(2 + i % 2) for x in (('m', 'e', p * (1, 1, 1.12)[k], p * (.94, .94, .8)[k], .11), (0, 0, 0, 0, .05))], .7, .42, .1)      # the same again, until it gets its way
def faecalisroar(r, i): p = 226 + 12 * i; return fit(voice(r, [('m', 'e', p, p * 1.05, .1), (0, 0, 0, 0, .04), ('m', 'e', p * 1.1, p * 1.15, .1), (0, 0, 0, 0, .04), ('m', 'a', p * 1.2, p * .8, .42)], .76, .75, .2), .4 * thud(r, 120, 52, .3, .09, .2))
def rafter(r, i): p = 300 + 20 * i; return fit(voice(r, [('e', 'o', p, p * 1.32, .15)], .7, .25, .16), at(.17, .75 * voice(r, [('o', 'u', p * 1.5, p * 1.12, .19)], .62, .25, .16)), at(.2, .22 * slosh(r, .24)))      # one calls the stroke and the rest answer
def rafterroar(r, i): p = 280 + 14 * i; return fit(*(at(a, v * voice(r, [('e', 'a', p * k, p * k * 1.55, .15), ('a', 'o', p * k * 1.5, p * k * .85, .32)], z, .55, .24)) for a, k, z, v in ((0, 1, .8, 1), (.03, 1.26, .66, .7), (.05, 1.5, .6, .6), (.02, .75, .95, .8))), at(.1, .35 * slosh(r, .5)))
def fourthcanal(r, i): p = 132 + 9 * i; return tunnel(fit(voice(r, [('u', 'o', p, p * 1.2, .22), ('o', 'u', p * 1.16, p * .84, .3)], 1.25, .4, .25, .3), at(.12, .4 * bubble(r, 330 + 40 * i, .1))), .1, .55)      # it had hoped nobody would look in here
def fourthcanalroar(r, i): p = 116 + 7 * i; return tunnel(fit(voice(r, [('u', 'a', p, p * 1.6, .3), ('a', 'u', p * 1.6, p * .7, .5)], 1.35, .75, .4, .25), *(at(.1 + .08 * k, .4 * bubble(r, r.uniform(240, 620), .1)) for k in range(5)), .4 * thud(r, 96, 42, .5, .16, .1)), .11, .5)
def lodger(r, i): p = 92 + 6 * i; return fit(voice(r, [('m', 'o', p, p * 1.12, .2), ('o', 'm', p * 1.1, p * .9, .16), (0, 0, 0, 0, .06), ('m', 'u', p * 1.05, p * .72, .4)][i % 2:], 1.5, .4, .38), .18 * squeal(r, 168 + 11 * i, .5))      # muttering, and a board under its foot
def lodgerroar(r, i): p = 78 + 5 * i; return fit(voice(r, [('u', 'o', p, p * 1.5, .34), ('o', 'a', p * 1.5, p * 1.3, .25), ('a', 'm', p * 1.3, p * .66, .6)], 1.65, .7, .45), .22 * squeal(r, 150 + 8 * i, .7), at(.5, .8 * thud(r, 110, 40, .5, .12, .6)), at(.5, .4 * ring(r, .4, 230, WOOD, .06)))      # and its door
def ripple(r, i): return fit(*(at(k * .09, .8 ** k * fit(play('epiano', [(0, n + 12, .5, .55)], 1.2), .4 * bubble(r, 420 * 1.12 ** k, .08))) for k, n in enumerate((72, 77, 81, 79, 84))), .3 * slosh(r, .8, 400, 1900))      # a way in, off to one side
def reveal(r, i): return fit(ring(r, .25, 270 * (1 + .06 * i), STONE, .04, 2), .7 * thud(r, 140, 58, .2, .05, .3), at(.1, .7 * sweep(r, .5, 300, 900, .8) * env(.5, .08, .16) * (.6 + .4 * np.sin(TAU * 21 * T(.5)))), at(.16, .5 * crumbs(r, .4, 18, -.6, 1.3)), at(.42, .55 * play('mandolin', [(k * .05, n, .4, .6) for k, n in enumerate((77, 81, 84, 89))], 1.3)))      # a wall that turns out to be a door
def getup(r, i): return fit(thud(r, 130, 48, .3, .09, .5), at(.62, .6 * thud(r, 120, 60, .16, .04, .3)), at(.82, .6 * thud(r, 128, 66, .16, .04, .3)), at(.7, .7 * wave(glide(82 + 6 * i, 208, .62, 1.3) * (1 + .03 * np.sin(TAU * 9 * T(.62))), (1, .5, .3, .2)) * np.sin(np.linspace(0, math.pi, int(.62 * SR))) ** .8), at(.75, .4 * crumbs(r, .5, 16, -.7, 1)), at(1.18, .7 * thud(r, 170, 80, .2, .05, .3)))      # down. And then a knee, and the other, and up it gets
def oar(r, i): return fit(.5 * squeal(r, 236 + 14 * i, .2), at(.16, .9 * slosh(r, .5, 260, 1300)), *(at(.34 + .08 * k + r.uniform(0, .03), .3 * bubble(r, r.uniform(420, 950), .06)) for k in range(5)))
def whistled(r, i):
    """Timmy's five notes, whistled by somebody across the water: do they know it's his?"""
    out = np.zeros(int(5.2 * SR)); t0 = .05; last = 72
    for m, d in ((72, .42), (77, .42), (79, .95), (84, .42), (81, 1.35)):
        n = int(d * SR); t = np.arange(n) / SR; f = 440 * 2 ** ((m + 12 - 69) / 12) * np.where(t < .05, 2 ** ((last - m) / 12 * .18 * (1 - t / .05)), 1) * (1 + .006 * np.sin(TAU * 5.4 * t) * np.minimum(1, t / .35)); x = np.sin(TAU * np.cumsum(f) / SR) + .06 * np.sin(2 * TAU * np.cumsum(f) / SR)
        x = (x + .5 * cut(r.normal(0, 1, n), 1100, 3400) * .3) * np.minimum(1, t / .035) * np.minimum(1, (d - t) / .07); k = int(t0 * SR); out[k:k + n] += x; t0 += d + .035; last = m
    return cut(.45 * out + 1.5 * reverb(np.stack([out] * 2), 'hall').mean(0), 300, 5200)

# Bridgeworks' five, what they do it with, the cable car, a clock with somebody to wind it, and a tune hummed to somebody asleep
def jangle(r, d, many, f=1500, spread=.5): return fit(*(at(d * (k + r.uniform(0, .5)) / many, r.uniform(.4, 1) * ring(r, .12, f * 2 ** r.uniform(-spread, spread), METAL, .018, 3)) for k in range(many)))      # something with too much room in its hole
def clicks(r, d, many, f=820): return fit(*(at(d * k / many + r.uniform(0, .006), (1 if k % 2 == 0 else .7) * ring(r, .06, f * (1 + .22 * (k % 2)) * r.uniform(.96, 1.04), TOOTH, .009, 3)) for k in range(many)))      # teeth, meeting
def twang(r, f0, f1, d, shake=11): n = int(d * SR); t = T(d); return wave(glide(f0, f1, d, .6) * (1 + .09 * np.exp(-t / (d * .4)) * np.sin(TAU * shake * t)), (1, .6, .45, .3, .2, .1)) * env(d, .003, d * .38)      # rubber, let go
def millstone(r, d, f=150, rate=9): t = T(d); return (cut(r.normal(0, 1, len(t)), 260, 2600) * .8 + squeal(r, f, d) * .5) * (.3 + .7 * np.abs(np.sin(math.pi * rate * t)) ** 1.6) * np.sin(np.linspace(0, math.pi, len(t))) ** .5      # one row of teeth over another
def screw(r, i): p = 560 + 40 * i; return fit(voice(r, [x for k in range(3 + i % 2) for x in (('e', 'i', p * (1, 1.12, .92, 1.2)[k], p * (1.1, .96, 1.05, .8)[k], .06), (0, 0, 0, 0, .018))], .56, .3, .1, .3), .4 * jangle(r, .3, 7))      # it can't sit still to say it
def screwroar(r, i): p = 500 + 26 * i; return fit(voice(r, [('i', 'e', p, p * 1.6, .13), ('e', 'i', p * 1.6, p * 1.25, .1), ('i', 'a', p * 1.8, p * .9, .3)], .6, .65, .2, .55), .6 * jangle(r, .6, 22), at(.3, .4 * ring(r, .5, 1180, METAL, .08)))
def overbite(r, i): p = 178 + 12 * i; return fit(voice(r, [('m', 'a', p, p * 1.3, .26), ('a', 'o', p * 1.28, p * .8, .2)], 1.05, .28, .22), at(.46, .8 * clicks(r, .02, 1, 520)))      # all jaw
def overbiteroar(r, i): p = 150 + 8 * i; return fit(voice(r, [('o', 'a', p, p * 1.7, .34), ('a', 'a', p * 1.72, p * 1.4, .24), ('a', 'o', p * 1.35, p * .8, .2)], 1.2, .8, .3), at(.76, 1.1 * ring(r, .2, 380, TOOTH, .035, 3)), at(.76, .7 * thud(r, 150, 48, .3, .08, .6)))
def elastic(r, i): p = 330 + 24 * i; return fit(voice(r, [('u', 'i', p, p * 1.9, .2), ('i', 'o', p * 1.95, p * .9, .1)][:2], .68, .2, .08), at(.24, .5 * twang(r, 250 + 20 * i, 172, .34)))      # drawn out, and let go
def elasticroar(r, i): p = 280 + 16 * i; return fit(voice(r, [('u', 'e', p, p * 2.2, .34), ('e', 'i', p * 2.2, p * 2.5, .12), ('i', 'a', p * 2.1, p * .8, .24)], .72, .6, .18), .35 * squeal(r, 520, .34), at(.44, .8 * twang(r, 330, 128, .5, 14)))
def dentures(r, i): p = 210 + 14 * i; return fit(voice(r, [('a', 'e', p, p * 1.1, .09), (0, 0, 0, 0, .03), ('e', 'a', p * 1.15, p * .95, .09), (0, 0, 0, 0, .03), ('a', 'o', p * 1.05, p * .78, .14)][i % 2 * 2:], .98, .4, .16), .8 * clicks(r, .42 - .12 * (i % 2), 7 - 2 * (i % 2)))      # upper and lower don't quite agree
def denturesroar(r, i): p = 185 + 9 * i; return fit(voice(r, [('a', 'e', p, p * 1.5, .2), ('e', 'a', p * 1.5, p * 1.2, .18), ('a', 'o', p * 1.25, p * .7, .32)], 1.05, .75, .24), .5 * voice(r, [('e', 'a', p * 1.34, p * 2, .24), ('a', 'o', p * 1.9, p * .95, .42)], .8, .6, .2), clicks(r, .66, 14, 700), at(.7, .8 * ring(r, .2, 420, TOOTH, .035, 3)))
def bruxa(r, i): p = 88 + 6 * i; return fit(voice(r, [('m', 'u', p, p * 1.14, .3), ('u', 'm', p * 1.1, p * .8, .42)], 1.5, .45, .42), at(.12, .34 * millstone(r, .56, 170 + 12 * i, 5)))      # asleep, and busy
def bruxaroar(r, i): p = 72 + 4 * i; return fit(voice(r, [('m', 'o', p, p * 1.5, .3), ('o', 'a', p * 1.52, p * 1.35, .3), ('a', 'm', p * 1.3, p * .64, .5)], 1.75, .82, .45), .6 * millstone(r, 1.05, 140 + 8 * i, 7), .5 * crumbs(r, .9, 22, -.9, 1.1), at(.55, .5 * thud(r, 90, 36, .6, .18, .2)))
def rattle(r, i): return fit(.9 * jangle(r, .22, 9 + i, 1250, .35), .4 * ring(r, .2, 300 * (1 + .08 * i), WOOD, .03, 2))      # loose, and proud of it
def knocked(r, i): return fit(1. * ring(r, .4, 1480 * (1 + .06 * i), METAL, .06, 3), .7 * thud(r, 210, 90, .14, .035, .8), *(at(.16 + .13 * k ** .8, .62 ** k * ring(r, .3, 2050 * (1 + .05 * k), METAL, .045, 3)) for k in range(4)))      # out of your hand, and along the floor
def stretch(r, i): d = .34; return fit(.8 * squeal(r, 300 + 26 * i, d) * np.linspace(.4, 1, len(T(d))), .5 * wave(glide(120 + 10 * i, 330 + 20 * i, d, 1.5), (1, .5, .3)) * np.sin(np.linspace(0, math.pi, int(d * SR))) ** .8)
def gnash(r, i): return fit(.9 * millstone(r, .3, 190 + 20 * i, 8), .5 * ring(r, .14, 520 * (1 + .08 * i), TOOTH, .02, 3), .4 * crumbs(r, .24, 10, -.4, 1.4))
def cablecar(r, i):
    """A bell, the wheel over the rope, two towers going by, and down the other side."""
    d = 2.1; t = T(d); hum = wave(glide(96, 150, d, .7), (1, .5, .4, .2)) * np.sin(np.linspace(0, math.pi, len(t))) ** .7 * (.75 + .25 * np.sin(TAU * 17 * t)); run = cut(r.normal(0, 1, len(t)), 500, 2400) * np.sin(np.linspace(0, math.pi, len(t))) * (.5 + .5 * np.sin(TAU * 11 * t) ** 2)
    return fit(.45 * hum, .4 * run, *(at(a, .55 * ring(r, .9, 1318, METAL, .16)) for a in (0, .17)), *(at(a + b, .7 * ring(r, .12, f, METAL, .02, 3)) for a in (.72, 1.38) for b, f in ((0, 520), (.075, 610))), at(1.95, .5 * thud(r, 130, 62, .24, .06, .5)))
def tick(r, k, v=1.): return v * fit(ring(r, .05, 1750 if k % 2 == 0 else 1380, WOOD, .008, 3), .3 * ring(r, .08, 4100, METAL, .008, 3))
def wound(r, i): return fit(*(at(.62 * j + .055 * k, (.5 + .06 * k) * ring(r, .05, 1050 + 40 * k, METAL, .01, 3)) for j in range(3) for k in range(7)), *(at(.62 * j, .16 * squeal(r, 420, .3)) for j in range(3)), *(at(2.05 + .5 * k, tick(r, k, .8)) for k in range(7)))      # three turns of the key, and it goes
def hummed(r, i):
    """Timmy's five notes, hummed by small germs who only half know it, to somebody asleep."""
    out = np.zeros(1); r2 = r
    for who, (size, down, loud) in enumerate(((.7, 0, 1), (.8, 0, .7), (.95, 12, .8))):
        t0 = .05 + .03 * who; x = np.zeros(1)
        for m, d in ((60, .5), (65, .5), (67, 1.1), (72, .5), (69, 1.5)): f = 440 * 2 ** ((m - down - 69) / 12) * (1 + r2.normal(0, .004)); x = fit(x, at(t0, voice(r2, [('m', 'm', f * .97, f, d)], size, .06, .05))); t0 += d + .03 + r2.uniform(0, .02)
        out = fit(out, loud * x)
    return cut(out + .8 * reverb(np.stack([out] * 2), 'hall').mean(0), 90, 4200)
def hooter(r, d=1.6, f=147): t = T(d); return wave(np.full(len(t), f) * (1 + .003 * np.sin(TAU * 4 * t)), (1, .7, .55, .35, .25, .12)) * np.minimum(1, t / .12) * np.minimum(1, (d - t) / .35)      # a tug, asking to be let past

# Papilla Meadows' five, what they put on and take off, the mushroom, frogs, and a whole meadow that knows five notes
def frog(r, f=620, d=.34, rate=27, rise=1.18):
    """A croak: a string of little pops, each rung by the same throat, and it goes up at the end as a question does."""
    n = int(d * SR); out = np.zeros(n + int(.05 * SR)); t = 0.
    while t < d: x = t / d; p = ring(r, .045, f * (1 + (rise - 1) * x ** 2), ((1, 1, 1), (1.9, .5, .7), (2.8, .22, .5)), .009, .6) * math.sin(math.pi * min(1, .12 + x * .88)) ** .6; k = int(t * SR); out[k:k + len(p)] += p[:len(out) - k]; t += 1 / (rate * r.uniform(.94, 1.06))
    return out
def powder(r, d=.2, a=1.): return a * sweep(r, d, 3600, 1300, .9) * np.sin(np.linspace(0, math.pi, int(d * SR))) ** 1.4      # flour, off a shelf
def crackle(r, d, many): return fit(*(at(d * r.beta(1, 1.7), r.uniform(.2, 1) ** 2 * ring(r, .03, r.uniform(1600, 5200), WOOD, .0035, 3)) for _ in range(many)))
def needles(r, many, gap=.07): return fit(*(at(gap * k + r.uniform(0, .008), (1, .7)[k % 2] * ring(r, .07, (2350, 2780)[k % 2] * r.uniform(.98, 1.02), METAL, .009, 3)) for k in range(many)))
def candida(r, i): p = 372 + 26 * i; return fit(voice(r, [('u', 'a', p, p * 1.24, .12), (0, 0, 0, 0, .025), ('a', 'u', p * 1.2, p * .86, .17)], .72, .12, .62), at(.16, powder(r, .24, .55)))      # mostly breath
def candidaroar(r, i): p = 300 + 18 * i; return fit(voice(r, [('u', 'a', p, p * 1.7, .2), ('a', 'o', p * 1.66, p * .8, .36)], .78, .42, .7), powder(r, .6, .9), at(.2, .5 * thud(r, 180, 70, .2, .05, .4)))
def fever(r, i): p = 236 + 18 * i; return fit(voice(r, [('m', 'r', p, p * .86, .22), (0, 0, 0, 0, .04), ('r', 'e', p * .9, p * 1.16, .13)], .7, .34, .34), at(.06, .4 * crackle(r, .36, 12)))      # it talks in its sleep, and there's a fire in the next room
def feverroar(r, i): p = 330 + 22 * i; return fit(voice(r, [('i', 'a', p, p * 1.7, .16), ('a', 'e', p * 1.7, p * 1.1, .34)], .66, .62, .3), .8 * sweep(r, .56, 700, 3800, .9) * env(.56, .05, .2), .7 * crackle(r, .6, 34))
def lacework(r, i): p = 430 + 28 * i; return fit(voice(r, [('i', 'e', p, p * 1.06, .08), (0, 0, 0, 0, .02), ('e', 'i', p * 1.1, p * 1.2, .07), (0, 0, 0, 0, .02), ('i', 'e', p * 1.16, p * .92, .12)], .62, .08, .14), .42 * needles(r, 5 + i % 2))      # one more row, and then she'll see to you
def laceworkroar(r, i): p = 390 + 20 * i; return fit(voice(r, [('e', 'i', p, p * 1.8, .2), ('i', 'e', p * 1.82, p * 1.7, .16), ('e', 'a', p * 1.6, p * .84, .22)], .66, .5, .2), .5 * needles(r, 11, .05), at(.5, .5 * twang(r, 520, 300, .3, 17)))
def crater(r, i): p = 118 + 8 * i; return fit(voice(r, [('o', 'a', p, p * 1.16, .24), ('a', 'u', p * 1.12, p * .78, .28)], 1.3, .5, .3, .5), *(at(.05 + .1 * k + r.uniform(0, .04), .5 * bubble(r, r.uniform(170, 420), .1)) for k in range(5)))      # something at the bottom of it is on the boil
def craterroar(r, i): p = 94 + 5 * i; return fit(voice(r, [('o', 'a', p, p * 1.7, .4), ('a', 'a', p * 1.72, p * 1.5, .24), ('a', 'o', p * 1.4, p * .66, .36)], 1.45, .85, .4, .35), .5 * crumbs(r, .9, 26, -1, 1), at(.36, thud(r, 110, 38, .5, .15, .4)), *(at(.5 + .06 * k, .45 * bubble(r, r.uniform(150, 380), .12)) for k in range(8)))
def shaggy(r, i): p = 82 + 6 * i; return fit(voice(r, [('m', 'o', p, p * 1.22, .34), ('o', 'm', p * 1.18, p * .82, .4)], 1.7, .18, .5), at(.3, .35 * powder(r, .5)))      # it would rather not trouble anybody
def shaggyroar(r, i): p = 66 + 4 * i; return fit(voice(r, [('m', 'o', p, p * 1.36, .34), ('o', 'a', p * 1.4, p * 1.62, .34), ('a', 'm', p * 1.56, p * .7, .6)], 1.9, .5, .55), at(.4, .7 * thud(r, 84, 34, .7, .2, .2)), at(.34, .5 * sweep(r, .9, 1500, 420, .9) * np.sin(np.linspace(0, math.pi, int(.9 * SR)))))
def coated(r, i): return fit(powder(r, .34, .9), *(at(.05 + .05 * k, .4 * bubble(r, 300 * 1.13 ** k * r.uniform(.95, 1.05), .06)) for k in range(6 + i)))      # back by Thursday
def wiped(r, i): d = .3; return fit(.8 * sweep(r, d, 900, 2600, .6) * np.sin(np.linspace(0, math.pi, int(d * SR))) ** .8 * (.7 + .3 * np.sin(TAU * 21 * T(d))), at(.22, .55 * squeal(r, 620 + 60 * i, .12)), at(.3, .5 * ring(r, .3, 1900 * (1 + .05 * i), GLASS, .05)))      # a cloth, and clean underneath
def struck(r, i): return fit(sweep(r, .12, 2400, 5200, .8) * env(.12, .004, .05) * (1 + .6 * np.sign(np.sin(TAU * 130 * T(.12)))), at(.09, .9 * sweep(r, .5, 500, 2600, .9) * env(.5, .03, .14)), at(.1, .7 * crackle(r, .5, 22)))      # a match
def snipped(r, i): return fit(*(at(a, .8 * fit(ring(r, .08, f, METAL, .012, 3), .5 * air(r, .03, 2500, 9000) * env(.03, .001, .008))) for a, f in ((0, 3100), (.085, 2500))), at(.1, .5 * twang(r, 640 + 40 * i, 360, .24, 19)))
def opened(r, i):
    """The mushroom: up on its toes, and the cap comes open like an umbrella, and there's something in the air."""
    up_ = .34; return fit(.5 * wave(glide(130 + 10 * i, 300 + 14 * i, up_, 1.4), (1, .35, .2)) * np.sin(np.linspace(0, math.pi, int(up_ * SR))) ** .7, at(.28, .9 * thud(r, 250, 105, .22, .055, .5)), at(.3, .7 * powder(r, .5)), at(.32, .6 * play('kalimba', [(.07 * k, n + 12, .5, .7) for k, n in enumerate((65, 72, 69 + 7 * (i % 2)))], 1.1)))
JOINED = (.05, .88, 1.71, 3.24, 4.07)      # when each of the five begins (world/ending.js draws them)
def meadowhum(r, i):
    """Timmy's five notes. The tall mushroom has the first two to itself, small voices come in on the third, and by the fourth it's everybody, and the frogs."""
    five = list(zip(JOINED, (60, 65, 67, 72, 69), (.8, .8, 1.5, .8, 2.5))); out = 1.7 * play('bottle', [(a, n - 12, d, .75) for a, n, d in five], 7.4) + 1.2 * play('bottle', [(a + .02, n, d, .6) for a, n, d in five], 7.4)
    for who, (size, by, loud, since) in enumerate(((.72, 0, .27, 2), (.86, 0, .22, 2), (1.05, -12, .2, 3), (.66, 12, .11, 3), (1.7, -24, .17, 4))):
        for a, n, d in five[since:]: f = 440 * 2 ** ((n + by - 69) / 12) * (1 + r.normal(0, .003)); out = fit(out, at(a + .02 + .022 * who, loud * voice(r, [('m', 'm', f * .98, f, d)], size, .05, .06)))
    out = fit(out, .4 * play('panflute', [(a, n + 12, d, .5) for a, n, d in five[3:]], 7.4), *(at(a, .16 * frog(r, f, .3)) for a, f in ((3.3, 560), (4.2, 690), (5.0, 520), (5.62, 640), (6.3, 540)))); out = out[:int(7.2 * SR)]; k = int(.8 * SR); out[-k:] *= np.linspace(1, 0, k); return cut(out + .9 * reverb(np.stack([out] * 2), 'papilla').mean(0), 60, 5200)

# Echo Caverns' five, the lights, what lights up and goes out with them, a piece of somebody old, the back of the cave, and what comes in on the radio at three
def again(x, gap, k, many=2, hi=3000): return fit(x, *(at(gap * n, k ** n * cut(x, 160, hi / n)) for n in range(1, many + 1)))      # and what comes back of it, a little less each time
def buzz(r, d, f=120, a=1.): return a * wave(np.full(int(d * SR), f) * (1 + .01 * np.sin(TAU * 7 * T(d))), (.5, 1, .3, .8, .2, .5, .15, .3)) * (.6 + .4 * np.sign(np.sin(TAU * r.uniform(23, 31) * T(d))))
def sparks(r, d, many): return fit(*(at(d * r.beta(1, 1.5), r.uniform(.3, 1) * air(r, .02, 2200, 13000) * env(.02, .0005, .004)) for _ in range(many)))
def flaps(r, d, rate=17, f=700): return fit(*(at(k / rate + r.uniform(0, .008), r.uniform(.6, 1) * sweep(r, .05, f * 1.7, f, .9) * env(.05, .008, .014)) for k in range(int(d * rate))))      # leather, in a hurry
def creak(r, d, f0, f1, rate=60):
    """Wood, or a tooth, that would rather not: a row of small ticks, closer and closer."""
    out = np.zeros(int((d + .06) * SR)); t = 0.
    while t < d: x = t / d; b = ring(r, .04, f0 * (f1 / f0) ** x, TOOTH, .007, 3) * (.4 + .6 * x); k = int(t * SR); out[k:k + len(b)] += b[:len(out) - k]; t += 1 / (rate * (.5 + x) * r.uniform(.85, 1.15))
    return out
def echo(r, i): p = 470 + 34 * i; return again(voice(r, [('e', 'o', p, p * 1.18, .1), (0, 0, 0, 0, .02), ('o', 'u', p * 1.2, p * .92, .15)], .74, .03, .5), .3, .5)      # it says it, and then it says it
def echoroar(r, i): p = 400 + 24 * i; return again(fit(voice(r, [('u', 'a', p, p * 1.9, .16), ('a', 'o', p * 1.92, p * 1.2, .26)], .8, .3, .5), .4 * sweep(r, .4, 3800, 900, .7) * env(.4, .02, .14)), .26, .62, 3)
def crack(r, i): p = 262 + 20 * i; return fit(voice(r, [('a', 'e', p, p * .94, .12), (0, 0, 0, 0, .03), ('e', 'a', p * 1.08, p * .8, .2)], .92, .34, .1), at(.13, .5 * creak(r, .22, 900, 1500)))      # it's only a line
def crackroar(r, i): p = 208 + 14 * i; return fit(voice(r, [('a', 'a', p, p * 1.6, .16), ('a', 'o', p * 1.62, p * .72, .34)], .98, .78, .22), .6 * creak(r, .34, 700, 1900, 90), at(.36, fit(ring(r, .24, 860, TOOTH, .03, 3), .7 * thud(r, 210, 70, .2, .05, .9))))
def bats(r, i): return fit(*(at(a, k * voice(r, [('i', v, p * (1 + .05 * i), p * 1.2, .07), (v, 'i', p * 1.3, p * .96, .08)], z, .1, .14)) for a, p, v, z, k in ((0, 900, 'e', .42, 1), (.09, 1080, 'i', .36, .7), (.17, 800, 'a', .46, .85), (.29, 1010, 'e', .38, .5))), .3 * flaps(r, .42, 18, 900))      # is it night? is it night? is it night?
def batsroar(r, i): return fit(*(at(r.uniform(0, .16), r.uniform(.5, 1) * voice(r, [('i', 'a', p, p * 1.7, .14), ('a', 'i', p * 1.7, p * 1.1, .22)], r.uniform(.36, .5), .4, .2)) for p in (640, 760, 830, 940, 1040)), .7 * flaps(r, .6, 23, 760))
def nerve(r, i): p = 330 + 26 * i; return fit(voice(r, [('i', 'e', p, p * 1.3, .08), (0, 0, 0, 0, .03), ('e', 'i', p * 1.34, p * 1.42, .07), (0, 0, 0, 0, .02), ('i', 'i', p * 1.5, p * 1.36, .12)], .7, .5, .06), .3 * buzz(r, .4) * env(.4, .03, .2, .1), .35 * sparks(r, .4, 7))      # it's fine. It's FINE
def nerveroar(r, i): p = 290 + 18 * i; return fit(voice(r, [('e', 'a', p, p * 2.1, .2), ('a', 'i', p * 2.1, p * 1.9, .2), ('i', 'e', p * 1.8, p * .9, .2)], .74, .8, .12), .7 * buzz(r, .62, 116) * env(.62, .02, .25, .2), .8 * sparks(r, .62, 34))
def wisdom(r, i): p = 60 + 4 * i; return fit(voice(r, [('m', 'a', p, p * 1.3, .42), ('a', 'o', p * 1.28, p * .92, .34), ('o', 'm', p * .9, p * .74, .4)], 1.95, .42, .5), at(.55, .3 * creak(r, .5, 240, 170, 26)), .2 * air(r, 1.1, 60, 420) * env(1.1, .2, .4))      # sit. It's a long one
def wisdomroar(r, i): p = 50 + 3 * i; return again(fit(voice(r, [('o', 'a', p, p * 1.7, .4), ('a', 'a', p * 1.74, p * 1.56, .34), ('a', 'o', p * 1.5, p * .66, .5)], 2.05, .8, .5), .5 * crumbs(r, 1., 30, -1.5, .4), at(.1, .8 * thud(r, 74, 30, .8, .24, .3))), .5, .34, 1, 900)
def lit(r, i):
    """A light goes on, all over, the way a film is taken: a switch, a hum that climbs, and something glass that knows."""
    return fit(.6 * ring(r, .12, 440, METAL, .014, 3), .5 * thud(r, 150, 90, .1, .03, .5), at(.03, .4 * buzz(r, .3, 118) * env(.3, .12, .06)), at(.05, .5 * wave(glide(240, 520, .3, 1.5), (1, .3)) * env(.3, .14, .05)), at(.24, fit(*(at(k * .05, .85 ** k * ring(r, 1.1, f * (1, 1.122, 1.335)[i], GLASS, .2)) for k, f in enumerate((1046.5, 1568, 2093))))))
def unlit(r, i): return fit(1.1 * sweep(r, .34, 1500, 420, .9) * np.sin(np.linspace(0, math.pi, int(.34 * SR))) ** 1.2, *(at(.16 + .07 * k + r.uniform(0, .03), .5 * bubble(r, 260 * r.uniform(.9, 1.2), .05)) for k in range(4)), at(.3, .6 * wave(glide(200 - 10 * i, 70, .5, .7), (1, .3, .1)) * env(.5, .05, .16)), at(.36, .22 * air(r, .7, 1800, 6000) * env(.7, .03, .2)))      # somebody has blown the candles out
def shown(r, i): return fit(.7 * sweep(r, .26, 900, 4800, .5) * env(.26, .1, .06), at(.13, fit(ring(r, .7, 1480 * (1 + .06 * i), GLASS, .12), .6 * ring(r, .6, 2220 * (1 + .06 * i), GLASS, .1))), .3 * buzz(r, .3) * env(.3, .06, .08))
def faded(r, i): return fit(.7 * sweep(r, .5, 3600, 420, .6) * env(.5, .02, .15), .5 * again(voice(r, [('u', 'u', 520 + 30 * i, 380, .13)], .74, .02, .7), .17, .5))
def charged(r, i): d = .6; return fit(.6 * wave(glide(110 + 6 * i, 470 + 20 * i, d, 1.7), (1, .6, .4, .3, .2)) * np.linspace(.1, 1, int(d * SR)) ** 1.4 * env(d, .01, 2) * (.7 + .3 * np.sin(TAU * 29 * T(d))), at(.12, .7 * sparks(r, .5, 22)), at(.52, .4 * ring(r, .3, 2700, METAL, .04)))      # nobody touch it
def spent(r, i): d = .5; return fit(.6 * wave(glide(430 + 20 * i, 96, d, .7), (1, .6, .4, .3)) * env(d, .01, .16), .4 * sparks(r, .3, 7), at(.2, .4 * sweep(r, .3, 2400, 900, .7) * env(.3, .03, .1)))
def pinged(r, i): return again(fit(.8 * wave(glide(1480 + 70 * i, 1390 + 70 * i, .16, 1), (1, .1)) * env(.16, .003, .05), .4 * ring(r, .3, 2960, GLASS, .04), .5 * thud(r, 240, 120, .1, .03, .2)), .13, .55, 3, 5200)      # a sound you can see
def zapped(r, i): d = .24; return fit(.8 * buzz(r, d, 190 + 20 * i) * env(d, .002, .07), 1. * sparks(r, d, 18), .8 * sweep(r, .12, 7200, 1600, .6) * env(.12, .001, .03), .6 * thud(r, 240, 70, .16, .04, .8))
def flapped(r, i): return fit(1. * flaps(r, .52, 21, 620 + 60 * i), .5 * sweep(r, .45, 700, 1900, .7) * np.sin(np.linspace(0, math.pi, int(.45 * SR))), at(.1, .3 * voice(r, [('i', 'i', 980, 1200, .07)], .4, .1, .1)))
def tumbled(r, i): return fit(1.1 * ring(r, .4, 300 * (1 + .07 * i), TOOTH, .05, 2), .7 * creak(r, .16, 420, 760, 80), at(.3, fit(1.2 * thud(r, 118, 36, .5, .14, .7), .8 * ring(r, .3, 236, STONE, .05, 2), .6 * crumbs(r, .4, 22, -.8, 1))), at(.66, .5 * thud(r, 124, 54, .24, .07, .4)), at(.86, .25 * thud(r, 130, 66, .16, .05, .3)))      # that's one of four
def answered(r, i):
    """The back of the cave says good night, in a big voice and then a very small one. Nobody has said it yet."""
    big = voice(r, [('o', 'o', 96, 104, .34), (0, 0, 0, 0, .05), ('a', 'i', 110, 84, .62)], 1.7, .1, .55); small = voice(r, [('o', 'o', 402, 430, .22), (0, 0, 0, 0, .04), ('a', 'i', 452, 380, .42)], .7, .02, .3); out = fit(big, at(1.5, .5 * small)); out = np.pad(out, (0, int(1.4 * SR)))
    return cut(.55 * out + 1.5 * reverb(np.stack([out] * 2), 'echo').mean(0), 70, 3400)
CALLIOPE = (.7, 2.0, 2.65, 4.55, 5.2)      # when each of the five begins (world/echo-film.js lights the dial by them)
def calliope(r, i):
    """Timmy's five notes, the wrong way round, on a steam organ a long way off, and through a small radio that isn't quite on the station."""
    n = int(8 * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for a, m, d in zip(CALLIOPE, (81, 84, 79, 77, 72), (1.2, .55, 1.8, .55, 1.9)):
        q = int(d * SR); u = np.arange(q) / SR; f = 440 * 2 ** ((m - 69) / 12) * (1 + .009 * np.sin(TAU * 6.3 * u) + .012 * np.exp(-u / .05)); x = wave(f, (1, .34, .2, .1, .05)) + .1 * cut(r.normal(0, 1, q), 900, 4200); k = int(a * SR); out[k:k + q] += x * np.minimum(1, u / .03) * np.minimum(1, (d - u) / .09)
    away = out * (.72 + .28 * np.sin(TAU * .31 * t + 1)) ; away = .35 * away + 1.1 * reverb(np.stack([away] * 2), 'hall').mean(0); hiss = cut(r.normal(0, 1, n), 700, 4600) * (.05 + .035 * wander(r, n, 5)); pops = np.zeros(n)
    for _ in range(16): b = ring(r, .02, r.uniform(1500, 3600), WOOD, .003, 3) * r.uniform(.05, .3); k = int(r.uniform(.2, 7.6) * SR); pops[k:k + len(b)] += b[:n - k]
    return cut(away + hiss + pops, 380, 3300, 4) * np.minimum(1, t / .5) * np.minimum(1, (8 - t) / .9)

# the Red Line's five and its cars, the train itself, what looks different when it's been put right, and a stop that isn't on the map
def beat(r, k=1.): return k * fit(1.2 * thud(r, 72, 38, .26, .07, .05), at(.27, .85 * thud(r, 92, 50, .2, .05, .05)))      # lub, and then dub
def chuff(r, d=.24, f=900): return fit(sweep(r, d, f * 2.2, f * .6, 1.1) * env(d, .012, d * .32), .5 * thud(r, 110, 60, .12, .03, .1))
def joint(r, k=1., f=300): return k * fit(*(at(a, l * fit(.8 * thud(r, 150, 74, .13, .035, .5), .6 * ring(r, .2, f * r.uniform(.96, 1.04), METAL, .02, 2))) for a, l in ((0, 1), (.13, .75))))      # two wheels over a gap in the rail
def link_(r, f=620): return fit(ring(r, .5, f, METAL, .07, 3), .7 * ring(r, .4, f * 1.36, METAL, .05, 3), .8 * thud(r, 170, 66, .2, .05, .8))
def steamy(r, d, lo=1500, hi=9000): return air(r, d, lo, hi) * env(d, .02, d * .3, d * .2)
def pipes(d, fs, puff=.05, r=None):
    """A steam whistle: each pipe finds its note from below, a little after the last one."""
    t = T(d); out = np.zeros(len(t))
    for k, f in enumerate(fs): u = np.maximum(0, t - .03 * k); out += wave(f * (1 - .14 * np.exp(-u / .04)) * (1 + .004 * np.sin(TAU * 5.6 * t + k)), (1, .4, .16, .08)) * np.minimum(1, u / .06)
    return (out / len(fs) + puff * cut(r.normal(0, 1, len(t)), 900, 7000)) * np.minimum(1, (d - t) / .16)
def platelets(r, i): p = 430 + 30 * i; return fit(*(at(a, k * voice(r, [x for j in range(3 + i % 2) for x in (('e', 'a', p * q * (1, 1.12, 1.24, 1.3)[j], p * q * (.96, 1.06, 1.2, .98)[j], .075), (0, 0, 0, 0, .035))], z, .18, .12)) for a, q, z, k in ((0, 1, .7, 1), (.018, 1.26, .58, .6), (.03, .8, .84, .7))), .3 * ring(r, .1, 420, STONE, .02))      # stay behind the line, stay behind the line
def plateletsroar(r, i): p = 360 + 20 * i; return fit(*(at(a, k * voice(r, [('e', 'a', p * q, p * q * 1.5, .12), (0, 0, 0, 0, .03), ('a', 'a', p * q * 1.56, p * q * 1.34, .3)], z, .5, .18)) for a, q, z, k in ((0, 1, .72, 1), (.02, 1.25, .6, .7), (.035, .79, .88, .8), (.05, 1.5, .5, .4))), *(at(.1 * k, .5 * ring(r, .2, 300 * 1.13 ** k, STONE, .03, 2)) for k in range(4)))
def mixup(r, i): p = 390 + 26 * i; return fit(voice(r, [('o', 'i', p, p * 1.3, .09), (0, 0, 0, 0, .1), ('i', 'o', p * 1.34, p * 1.02, .11)], .62, .06, .12), at(.085, .85 * voice(r, [('a', 'u', p * .62, p * .7, .1), (0, 0, 0, 0, .09), ('u', 'a', p * .66, p * .54, .12)], 1.02, .1, .12)), *(at(.05 + .09 * k, .22 * ring(r, .08, r.uniform(1300, 2200), TOOTH, .008)) for k in range(4)))      # two halves, and neither will let the other finish
def mixuproar(r, i): p = 340 + 20 * i; return fit(voice(r, [('i', 'a', p, p * 2, .18), ('a', 'i', p * 2, p * 1.5, .22)], .62, .45, .2), at(.03, .9 * voice(r, [('u', 'a', p * .6, p * 1.05, .2), ('a', 'o', p * 1.05, p * .5, .28)], 1.05, .5, .2)), .6 * crumbs(r, .4, 26, .2, 1.4, 1300, TOOTH, .008))
def highlow(r, i): p = 420 + 34 * i; return voice(r, [('i', 'e', p * 1.1, p * 1.75, .13), ('e', 'u', p * 1.75, p * .6, .3)] if i < 2 else [('u', 'o', p * .6, p * .7, .16), ('o', 'i', p * .7, p * 1.8, .2)], .68, .04, .24)      # wheeee. Oh
def highlowroar(r, i): p = 380 + 20 * i; return fit(voice(r, [('u', 'i', p * .7, p * 2.3, .24), ('i', 'a', p * 2.3, p * 1.9, .12), ('a', 'u', p * 1.9, p * .6, .3)], .7, .3, .2), .4 * sweep(r, .6, 900, 4200, .5) * env(.6, .2, .12))
def gauge(r, i): p = 96 + 6 * i; return fit(voice(r, [('m', 'o', p, p * 1.1, .2), ('o', 'm', p * 1.12, p * .84, .28)], 1.6, .5, .25), .35 * steamy(r, .5, 2600, 9000), *(at(.05 * k + r.uniform(0, .012), .3 * ring(r, .12, 1050 * r.uniform(.95, 1.05), METAL, .012, 3)) for k in range(9)))      # under a lid
def gaugeroar(r, i): p = 80 + 4 * i; return fit(voice(r, [('u', 'a', p, p * 1.9, .34), ('a', 'o', p * 1.9, p * .8, .5)], 1.7, .85, .3), at(.18, .6 * steamy(r, .75, 1800, 10000)), *(at(.03 * k + r.uniform(0, .01), .4 * ring(r, .12, 940 * r.uniform(.94, 1.06), METAL, .014, 3)) for k in range(18)), .5 * thud(r, 90, 36, .6, .18, .2))
def storm(r, i): p = 62 + 4 * i; return fit(*(at(.2 * k, (.7, .5, .8)[k] * chuff(r, .2, 700)) for k in range(3)), voice(r, [('u', 'o', p, p * 1.2, .26), ('o', 'u', p * 1.16, p * .8, .44)], 2, .7, .3), .35 * link_(r, 300))
def stormroar(r, i): p = 54 + 3 * i; return fit(voice(r, [('u', 'a', p, p * 1.7, .36), ('a', 'a', p * 1.72, p * 1.5, .3), ('a', 'o', p * 1.5, p * .64, .46)], 2.05, .9, .4), at(.08, .5 * pipes(.95, (233, 277, 349), .1, r)), .5 * steamy(r, 1.1, 700, 7000), .7 * thud(r, 74, 30, .9, .3, .2))
def car(r, i): p = 520 + 40 * i; return fit(voice(r, [('u', 'i', p, p * 1.25, .08), ('i', 'u', p * 1.2, p * .9, .1)], .5, .2, .14), *(at(.055 * k, .4 * ring(r, .1, r.uniform(900, 1300), METAL, .014, 3)) for k in range(4)))      # it's only a car. It goes where it's pulled
def carroar(r, i): p = 440 + 30 * i; return fit(voice(r, [('u', 'a', p, p * 1.6, .13), ('a', 'i', p * 1.6, p * 1.2, .2)], .52, .5, .2), .7 * joint(r, 1, 520), at(.2, .6 * joint(r, 1, 480)))
def braked(r, i):
    """It comes in: the gaps in the rail further and further apart, a brake that's been meaning to be oiled, and the last bump."""
    x, a, gap = np.zeros(1), 0, .3
    while a < 2.2: x = fit(x, at(a, joint(r, .85 - .2 * a, 290 - 30 * a))); a += gap; gap *= 1.3
    sq = squeal(r, 1160 - 60 * i, 1.15); return fit(x, at(.95, .3 * cut(sq * np.linspace(.4, 1, len(sq)), 500, 5200)), at(.3, .3 * sweep(r, 2., 2600, 700, .8) * env(2., .5, .6)), at(2.36, fit(.8 * thud(r, 110, 44, .3, .08, .4), .4 * link_(r, 340))))
def departed(r, i):
    """And off again, on the dub."""
    return fit(.9 * thud(r, 72, 38, .26, .07, .05), at(.27, fit(1.2 * thud(r, 96, 48, .3, .07, .3), .5 * link_(r, 420 * (1 + .05 * i)), 1. * chuff(r, .34, 760))), *(at(a, k * chuff(r, .26, 820)) for a, k in ((.83, .8), (1.27, .7), (1.62, .55), (1.9, .4), (2.14, .28))), at(1.05, .4 * joint(r)), at(1.76, .3 * joint(r)))
def tooted(r, i): f = (1, 1.03, .97)[i]; a = pipes(.3, (466.2 * f, 554.4 * f, 698.5 * f), .06, r); return fit(a, at(.36, pipes(1.05, (466.2 * f, 554.4 * f, 698.5 * f), .06, r)))
def nighttrain(r, i):
    """The same whistle from the other side of the harbor, and the wheels under it."""
    x = fit(.8 * tooted(r, 2), *(at(.5 + 1.1 * k, .22 * joint(r)) for k in range(4))); x = np.pad(x, (0, int(1.2 * SR))); return cut(.3 * x + 1.2 * reverb(np.stack([x] * 2), 'hall').mean(0)[:len(x)], 120, 2400)
def uncoupled(r, i): return fit(link_(r, 700 * (1 + .06 * i)), at(.11, .7 * link_(r, 540)), at(.2, .8 * steamy(r, .5)), at(.3, .35 * joint(r, 1, 380)), at(.66, .22 * joint(r, 1, 360)), *(at(.16 + .08 * k, .35 * bubble(r, 420 * 1.17 ** k, .07)) for k in range(5)))      # the pin comes out, and it rolls off by itself
def hissed(r, i): return fit(steamy(r, .75 + .1 * i, 1300, 9500), .5 * sweep(r, .6, 3200, 900, .8) * env(.6, .02, .16), .4 * chuff(r, .2, 700))
def spilled(r, i): return fit(*(at(.62 * r.beta(1, 1.7), r.uniform(.25, 1) * fit(ring(r, .1, r.uniform(1100, 2700), TOOTH, .011, 2), at(r.uniform(.07, .16), .4 * ring(r, .08, r.uniform(1300, 2900), TOOTH, .008, 2)))) for _ in range(34)), .25 * sweep(r, .5, 1800, 4200, .8) * env(.5, .03, .14))      # a whole drawer of them
def hyped(r, i): return fit(voice(r, [('u', 'i', 380 + 20 * i, 1080 + 40 * i, .3)], .6, .03, .2), at(.22, .6 * play('celesta', [(k * .045, n, .3, .6) for k, n in enumerate((82, 85, 89, 94))], .9)), .4 * sweep(r, .36, 900, 5200, .5) * env(.36, .16, .06))
def slumped(r, i): return fit(voice(r, [('i', 'u', 760 + 30 * i, 230, .46)], .72, .03, .4), .5 * sweep(r, .5, 2600, 420, .7) * env(.5, .03, .15), at(.46, .5 * thud(r, 130, 60, .18, .05, .3)))
def risen(r, i): d = .62; return fit(*(at(k * .06, (.4 + .07 * k) * ring(r, .12, 700 * 1.09 ** k * (1 + .04 * i), METAL, .014, 3)) for k in range(9)), .5 * wave(glide(150, 340, d, 1.4), (1, .4, .2)) * np.linspace(.2, 1, int(d * SR)) * env(d, .02, 2), at(.3, .6 * steamy(r, .5, 2600, 10000)))      # the needle goes round
def settled(r, i): return fit(.8 * steamy(r, .8, 1100, 6000), .5 * wave(glide(320, 110, .6, .8), (1, .4, .2)) * env(.6, .02, .2), *(at(.06 + .11 * 1.12 ** k * k, .5 * .8 ** k * ring(r, .12, 900 * .93 ** k * (1 + .04 * i), METAL, .014, 3)) for k in range(5)))      # and all the way back
def rung(r, i):
    """The cord down the side of the carriage, and the small bell at the end of it. It rang."""
    return fit(.35 * creak(r, .2, 500, 760, 70), *(at(a, k * fit(ring(r, 1.5, 1244.5, ((1, 1, 1), (2.01, .5, .7), (2.98, .35, .5), (5.2, .2, .25)), .32), .25 * ring(r, .1, 3100, METAL, .012, 3))) for a, k in ((.24, 1), (.66, .8))))
UPHILL = (0, 1.05, 1.55, 3.05)      # when each of the four begins (world/redline-film.js lights them by it)
def uphill(r, i):
    """The same organ, much nearer, and nobody at it: the five the wrong way round, and it stops before the last."""
    n = int(6.4 * SR); out = np.zeros(n)
    for a, m, d in zip(UPHILL, (81, 84, 79, 77), (.98, .44, 1.42, .62)):
        q = int(d * SR); u = np.arange(q) / SR; f = 440 * 2 ** ((m - 69) / 12) * (1 + .008 * np.sin(TAU * 6.1 * u) + .012 * np.exp(-u / .05)); x = wave(f, (1, .4, .24, .12, .06)) + .4 * wave(f / 2, (1, .3)) + .07 * cut(r.normal(0, 1, q), 900, 4200); k = int(a * SR); out[k:k + q] += x * np.minimum(1, u / .03) * np.minimum(1, (d - u) / .07)
    away = .5 * out + 1.1 * reverb(np.stack([out] * 2), 'heights').mean(0)[:n]; return cut(away, 180, 4200) + .02 * cut(r.normal(0, 1, n), 300, 1200) * np.hanning(n)
def crayoned(r, i):
    """Wax on paper: there, back, there, and once round to make sure."""
    out = np.zeros(1)
    for a, d, k in ((0, .15, .8), (.17, .13, .7), (.32, .16, .9), (.52, .42, 1)): m = int(d * SR); out = fit(out, at(a, k * cut(r.normal(0, 1, m), 900 * r.uniform(.9, 1.2), 4600) * np.sin(np.linspace(0, math.pi, m)) ** .6 * (.6 + .4 * np.sign(np.sin(TAU * r.uniform(70, 95) * T(d)[:m])))))
    return out

# the Night Fair's five, a whip that's only toffee, a shutter, a mirror, the stalls, and an audience that isn't there
def tacky(r, d=.12, k=1.): return k * fit(*(at(r.uniform(0, d), r.uniform(.3, .8) * bubble(r, r.uniform(260, 620), .05)) for _ in range(6)), .5 * air(r, d, 300, 2400) * env(d, .01, .04))
def toffee(r, i): p = 210 + 16 * i; return fit(voice(r, [('u', 'a', p, p * 1.6, .2), ('a', 'o', p * 1.62, p * .84, .3)], .95, .12, .1, .2), at(.36, tacky(r, .12, .6)))      # it says it slowly, and it won't let go of the end
def toffeeroar(r, i): p = 170 + 10 * i; return fit(voice(r, [('u', 'a', p, p * 1.9, .3), ('a', 'o', p * 1.95, p * .7, .48)], 1.08, .6, .2, .3), tacky(r, .3), at(.6, .8 * tacky(r, .16)))
def ticket(r, i): p = 330 + 24 * i; return fit(voice(r, [('e', 'i', p, p * 1.04, .06), (0, 0, 0, 0, .02), ('e', 'e', p, p * 1.02, .06), (0, 0, 0, 0, .02), ('e', 'i', p * 1.02, p, .06), ('a', 'e', p * 1.3, p * 1.5, .15)], .7, .24, .06), at(.36, .3 * deal(r, i)))      # three to one, three to one
def ticketroar(r, i): p = 290 + 16 * i; return fit(voice(r, [('e', 'a', p, p * 1.5, .12), (0, 0, 0, 0, .03), ('a', 'e', p * 1.6, p * 1.3, .13), ('e', 'i', p * 1.4, p * 2., .28)], .78, .62, .14), *(at(.06 * k, .35 * deal(r, k % 3)) for k in range(6)))
def firsttooth(r, i): p = 640 + 40 * i; return fit(voice(r, [('m', 'i', p, p * 1.12, .12), (0, 0, 0, 0, .05), ('i', 'e', p * 1.16, p * .94, .16)], .46, .05, .22), *(at(.03 + .045 * k, .2 * ring(r, .06, 1500 * (1 + .05 * (k % 2)), TOOTH, .007, 3)) for k in range(6)))      # it's chattering
def firsttoothroar(r, i): p = 560 + 24 * i; return voice(r, [('i', 'a', p, p * 1.5, .16), ('a', 'a', p * 1.55, p * 1.35, .22), ('a', 'u', p * 1.4, p * .8, .26)], .5, .3, .24, .15)
def mirrored(x, k=.8): return np.concatenate([x, k * x[::-1]])      # whatever it says, it says back
def mirrormaze(r, i): p = 150 + 10 * i; return fit(mirrored(voice(r, [('o', 'e', p, p * 1.3, .2), ('e', 'i', p * 1.32, p * 1.1, .1)], 1.15, .14, .34)), .3 * ring(r, .8, 2100 * (1 + .05 * i), GLASS, .16), at(.3, .2 * ring(r, .7, 2650 * (1 + .05 * i), GLASS, .14)))
def mirrormazeroar(r, i): p = 124 + 8 * i; return fit(mirrored(voice(r, [('u', 'a', p, p * 1.7, .3), ('a', 'e', p * 1.75, p * 1.5, .22)], 1.3, .6, .4)), .35 * ring(r, 1., 1480, GLASS, .22), .3 * sweep(r, .9, 900, 4200, .6) * env(.9, .3, .3))
def ringmaster(r, i): p = 128 + 8 * i; return fit(voice(r, [('r', 'e', p, p * 1.1, .1), ('e', 'a', p * 1.35, p * 1.6, .16), ('a', 'o', p * 1.6, p * .9, .34)], 1.3, .36, .1), at(.02, .16 * voice(r, [('i', 'e', p * 4.2, p * 4.5, .1), ('e', 'a', p * 5, p * 5.4, .16), ('a', 'o', p * 5.2, p * 3.6, .3)], .44, .04, .16)))      # a very big voice, with a very small one doing it
def ringmasterroar(r, i): p = 104 + 6 * i; return fit(voice(r, [('r', 'a', p, p * 1.7, .24), ('a', 'a', p * 1.75, p * 1.6, .34), ('a', 'o', p * 1.6, p * .7, .4)], 1.45, .8, .24), .22 * voice(r, [('i', 'a', p * 4.4, p * 6, .3), ('a', 'u', p * 6, p * 4, .5)], .44, .1, .2), .5 * play('orch', [(0, 57, 1, .7), (0, 36, .4, .9)], 1.3))
def pulled(r, i): d = .4; return fit(.55 * squeal(r, 190 + 18 * i, d) * np.linspace(.3, 1, len(T(d))), .8 * wave(glide(92, 210 + 14 * i, d, 1.6), (1, .4, .2)) * np.sin(np.linspace(0, math.pi, int(d * SR))) ** .7, .8 * tacky(r, .3), at(.36, .5 * splat(r, i)))
def twanged(r, i): d = .5; t = T(d); return fit(1.1 * wave((150 + 12 * i) * (1 + .5 * np.exp(-t / .05)) * (1 + .12 * np.sin(TAU * 21 * t) * np.exp(-t / .18)), (1, .6, .35, .2)) * env(d, .002, .14), .9 * thud(r, 170, 50, .3, .08, .8), .7 * splat(r, i))
def torn(r, i): return fit(*(at(.009 * k + r.uniform(0, .003), (.5 + .03 * k) * air(r, .02, 1500 + 90 * k, 9000) * env(.02, .0006, .004)) for k in range(15)), at(.15, .5 * page(r, i)))      # along the dotted line
def slats(r, n, f0, f1, gap): return fit(*(at(k * gap * r.uniform(.94, 1.06), (.6 + .4 * r.uniform()) * fit(ring(r, .06, f0 * (f1 / f0) ** (k / n), METAL, .011, 3), .4 * ring(r, .05, 330, WOOD, .012, 2))) for k in range(n)))
def shuttered(r, i): return fit(.7 * slats(r, 13, 1500 + 60 * i, 900, .026), .3 * sweep(r, .36, 2600, 900, .8) * env(.36, .04, .12), at(.36, fit(.9 * thud(r, 160, 62, .22, .05, .7), .6 * ring(r, .22, 620, METAL, .03, 2))))      # down it comes
def unshuttered(r, i): return fit(.7 * slats(r, 11, 900, 1700 + 60 * i, .022), .3 * sweep(r, .28, 900, 3000, .8) * env(.28, .05, .1), at(.27, play('glock', [(0, 88, .4, .6), (.09, 93, .5, .6)], 1.1)))
def wobbled(r, i): return fit(.7 * creak(r, .1, 1100 + 80 * i, 1500, 70), at(.09, .8 * ring(r, .09, 980 * (1 + .06 * i), TOOTH, .013, 3)), .4 * step(r, i))
def wailed(r, i): p = 620 + 30 * i; return fit(voice(r, [('m', 'a', p, p * 1.4, .14)] + [x for k in range(3) for x in (('a', 'a', p * 1.45 * .94 ** k, p * 1.25 * .94 ** k, .16), ('a', 'i', p * 1.3 * .94 ** k, p * 1.42 * .94 ** k, .07))] + [('i', 'u', p * 1.2, p * .8, .24)], .5, .16, .22, .3), *(at(.2 + .1 * k, .3 * bubble(r, r.uniform(700, 1400), .05)) for k in range(7)))
def glinted(r, i): return fit(ring(r, .6, 3300 * (1 + .07 * i), GLASS, .09), .5 * sweep(r, .1, 5000, 9000, .5) * env(.1, .01, .03), at(.05, .5 * ring(r, .5, 4400 * (1 + .07 * i), GLASS, .07)))
def shards(r, d, n): return fit(*(at(d * r.beta(1, 2.2), r.uniform(.15, 1) ** 1.4 * ring(r, .3, r.uniform(1700, 5600), GLASS, r.uniform(.015, .06), 3)) for _ in range(n)))
def smashed(r, i): return fit(1. * thud(r, 210, 70, .24, .05, 1.2), .9 * air(r, .1, 1800, 13000) * env(.1, .0006, .022), shards(r, .75 + .1 * i, 46), *(at(.62 + .16 * k, .4 * .7 ** k * ring(r, .3, 2700 + 500 * k, GLASS, .05, 3)) for k in range(3)))      # seven years, eleven, something like that
def whipped(r, i): return fit(.8 * sweep(r, .22, 700, 3400, .5) * env(.22, .16, .03), at(.2, fit(.6 * air(r, .05, 900, 6000) * env(.05, .0008, .012), 1. * splat(r, i), .5 * wave(glide(420 + 30 * i, 130, .16, .6), (1, .4)) * env(.16, .002, .05), at(.12, .6 * tacky(r, .18)))))      # it ought to crack. It goes "splap"
def rolled(r, d, v=.6): return play('kit', [(k * .042, 38, .05, v * (.35 + .65 * k * .042 / d)) for k in range(int(d / .042))], d + .3)
def ringside(r, d=.42): return fit(.6 * rolled(r, d), at(d, .8 * play('orch', [(0, 57, 1, .7), (0, 36, .4, .85)], 1.2)))
def firstact(r, i): return fit(ringside(r), at(.44, .7 * play('calliope', [(k * .07, n, .3, .7) for k, n in enumerate((65, 69, 72, 77))], .9)))
def secondact(r, i): return fit(ringside(r), .7 * gnash(r, i), at(.44, .7 * play('trombone', [(0, 53, .5, .8), (0, 59, .5, .7)], 1.)), at(.5, .5 * thud(r, 120, 44, .4, .12, .6)))
def thirdact(r, i): return fit(ringside(r), .6 * sweep(r, .9, 500, 3800, .8) * env(.9, .4, .2), at(.44, .8 * play('brass', [(0, n, .6, .85) for n in (53, 59, 62, 68)], 1.2)), at(.46, .4 * steamy(r, .6, 1200, 9000)))
def claps(r, d, v=.6): return play('clapping', [(0, 60, d * .7, v), (.04, 67, d * .6, v * .7), (.02, 55, d * .65, v * .6)], d)
def applauded(r, i): x = claps(r, 1.7); return cut(fit(.5 * x, .9 * reverb(np.stack([x] * 2), 'fair').mean(0)[:len(x)]), 200, 5200) * np.linspace(1, .3, len(x))      # it's a recording, and it's the same one every time
def won(r, i): return fit(.8 * play('glock', [(0, 89, .2, .7), (.09, 93, .2, .7), (.18, 96, .7, .8)], 1.4), .7 * play('calliope', [(0, 77, .1, .7), (.09, 81, .1, .7), (.18, 84, .5, .8), (.18, 72, .5, .6)], 1.2), at(.34, .8 * spend(r, i)), at(.18, .5 * ring(r, 1., 1760, METAL, .2)))
def lost(r, i): d = .62; return fit(.8 * wave(glide(920 + 40 * i, 300, d, .8) * (1 + .02 * np.sin(TAU * 7 * T(d))), (1, .1)) * env(d, .03, 2) * np.linspace(1, .5, int(d * SR)), .06 * air(r, d, 900, 4000), at(.6, .55 * shuttered(r, i)))      # a slide whistle, and the shutter
GAPPED = (0, .6, 1.2, 2.4, 3.)      # when each of the five begins (world/fair-film.js turns the lights to it)
def gapped(r, i):
    """Timmy's five notes, the right way round, whistled by somebody of seven through where a tooth was: a good deal of air in it, some spit, and very nearly in tune."""
    n = int(5.7 * SR); out = np.zeros(n); last = 72
    for a, m, d, off in zip(GAPPED, (72, 77, 79, 84, 81), (.5, .5, 1.05, .5, 1.7), (-.12, .1, -.05, -.22, .02)):
        q = int(d * SR); t = np.arange(q) / SR; f = 440 * 2 ** ((m + 12 + off - 69) / 12) * 2 ** ((last - m) / 12 * .3 * np.exp(-t / .03)) * (1 + .007 * np.sin(TAU * 5.1 * t + m) + .006 * signal.sosfilt(signal.butter(1, 9, fs=SR, output='sos'), r.normal(0, 14, q))); x = np.sin(TAU * np.cumsum(f) / SR)
        x = (x + .5 * cut(r.normal(0, 1, q), 1500, 7000) * (.35 + .8 * np.exp(-t / .05))) * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .08); k = int(a * SR); out[k:k + q] += x; last = m
    for a in (1.16, 2.36, 2.96): b = .35 * bubble(r, r.uniform(900, 1500), .04); k = int(a * SR); out[k:k + len(b)] += b
    return cut(.5 * out + 1.1 * reverb(np.stack([out] * 2), 'fair').mean(0)[:n], 350, 8000)
DARKENED = (.3, .62, .92, 1.2, 1.46, 1.7, 1.92, 2.12, 2.6)      # when each row of lamps goes out, and then the last (world/fair-film.js)
def darkened(r, i):
    """Every lamp there is, a row at a time, and the organ running out of steam underneath."""
    n = int(4.6 * SR); out = np.zeros(n); t = np.arange(int(3 * SR)) / SR; sag = 2 ** (-(np.minimum(t, 2.6) / 2.6) ** 2 * 1.6); wheeze = sum(wave(440 * 2 ** ((m - 69) / 12) * sag, (1, .35, .18, .08)) for m in (53, 60, 65, 69)) / 4 * np.minimum(1, t / .1) * np.clip((2.75 - t) / .7, 0, 1); out[:len(wheeze)] += .22 * wheeze + .05 * cut(r.normal(0, 1, len(t)), 900, 4000) * np.clip((2.9 - t) / 1.2, 0, 1)
    for j, a in enumerate(DARKENED): x = fit(1. * thud(r, 150 - 6 * j, 52, .24, .06, .7), .55 * ring(r, .4, 760 * .95 ** j, METAL, .05, 2), .1 * ring(r, .5, 3600, GLASS, .08)) * (1.25 if j == len(DARKENED) - 1 else .8); k = int(a * SR); out[k:k + len(x)] += x[:n - k]
    return .7 * out + .9 * reverb(np.stack([out] * 2), 'fair').mean(0)[:n]
def unmasked(r, i): return fit(.7 * sweep(r, .3, 1800, 3600, .6) * env(.3, .08, .08), at(.3, .8 * bubble(r, 300, .1)), at(.34, .4 * tacky(r, .1)), at(1., fit(.8 * ring(r, .3, 520, WOOD, .04, 2), .4 * thud(r, 170, 80, .16, .04, .3))), at(1.24, .4 * ring(r, .3, 560, WOOD, .035, 2)), at(1.38, .22 * ring(r, .3, 580, WOOD, .03, 2)))      # a ribbon, a pop, and something hollow put down on the boards
def sweet(r, i): p = 520; return voice(r, [('u', 'o', p, p * 1.04, .16), (0, 0, 0, 0, .07), ('o', 'o', p * 1.1, p * .98, .2), (0, 0, 0, 0, .09), ('i', 'm', p * 1.0, p * .74, .4)], .5, .02, .3)      # you're. Not. Him
READ = (0, .62, 1.24, 2.0, 2.9, 3.52, 4.14, 4.9)      # when each of the eight words is lit (world/fair-film.js)
def readout(r, i):
    """The board, a word at a time, on a music box: his five notes, and for once the three that come after them."""
    return fit(play('musicbox', [(a, n, 1.6, .62) for a, n in zip(READ, (72, 77, 79, 84, 81, 79, 76, 77))], 7.4), .32 * play('celesta', [(a, n - 12, 1.4, .5) for a, n in zip(READ, (72, 77, 79, 84, 81, 79, 76, 77))], 7.4), .34 * play('harp', [(0, 53, 2, .4), (2., 48, 2, .4), (2.9, 53, 1, .4), (4.14, 48, 1, .4), (4.9, 41, 2, .45), (4.9, 57, 2, .4), (4.98, 60, 2, .4)], 7.4))

# the end of the story: what he hums, whatever comes off in your hand, the clock, the bakery's bell, and the lighthouse
HUMMED = (0, .85, 1.7, 2.55, 3.4)      # when each of the five begins (world/finale-film.js sends the notes up)
def homehum(r, i):
    """Timmy's five notes, the right way round, hummed by a man of seventy-five flat on his back: a little under every one of them, and up to the high one from below. A piano plays them with him, a long way off."""
    five = list(zip(HUMMED, (48, 53, 55, 60, 57), (.76, .76, .78, .8, 1.75), (-.2, -.28, -.12, -.42, -.16))); him = np.zeros(int(7 * SR)); last = 47
    for a, m, d, off in five: f = 440 * 2 ** ((m + off - 69) / 12); g = f * 2 ** ((last - m) / 12 * .16); x = fit(voice(r, [('m', 'm', g, f, .13), ('m', 'm', f, f * (.992 if d > 1 else 1), d - .1)], 1.3, .1, .16)); k = int((a + .02) * SR); him[k:k + len(x)] += x; last = m
    far = play('piano', [(a + .015 * (n % 2), m + 24, d + .5, .5) for n, (a, m, d, _) in enumerate(five)] + [(HUMMED[4], 53, 2.4, .34), (HUMMED[4] + .02, 60, 2.4, .32)], 7, 3400); wet = lambda x, name: reverb(np.stack([x] * 2), name).mean(0)
    him = him / np.abs(him).max(); far = far / np.abs(far).max(); out = cut(.8 * him + .35 * wet(him, 'parlor'), 80, 3600) + .16 * far + .75 * wet(far, 'hall'); k = int(1.2 * SR); out[-k:] *= np.linspace(1, 0, k); return out
TICKED = (0, 1, 2, 3, 4, 5)      # a second to a side, as the pendulum goes (world/every-film.js)
def ticked(r, i):
    """A wall clock with a wooden case, after eleven years. The first one is on its own, and has the whole room to itself."""
    out = np.zeros(int(6.2 * SR))
    for n, a in enumerate(TICKED):
        x = fit(1. * ring(r, .12, 1240 if n % 2 == 0 else 980, WOOD, .016, 3), .5 * ring(r, .22, 2900 if n % 2 == 0 else 2500, METAL, .02, 2), .8 * ring(r, .3, 290 if n % 2 == 0 else 246, WOOD, .06, 2), .35 * thud(r, 130, 80, .12, .03, .2)) * (1.15 if n == 0 else .9); k = int(a * SR); out[k:k + len(x)] += x
    return out + 1.1 * reverb(np.stack([out] * 2), 'parlor').mean(0)
def cameoff(r, i): return fit(.5 * squeal(r, 610 + 40 * i, .16), at(.13, fit(.9 * ring(r, .3, 420 * (1 + .05 * i), METAL, .05, 2), .7 * thud(r, 190, 84, .16, .04, .6), .5 * crumbs(r, .25, 9, -.6, 1.4))), at(.34, .3 * ring(r, .25, 510 * (1 + .05 * i), METAL, .035, 2)))      # a knocker, or a door's handle, after eleven years
def shopbell(r, i): return fit(*(at(a, v * fit(ring(r, 1., f, METAL, .2), .5 * ring(r, .6, f * 1.5, GLASS, .12))) for a, f, v in ((0, 1568, 1), (.09, 1976, .7), (.27, 1568, .75), (.36, 1976, .5), (.62, 1568, .5), (.74, 1976, .32), (1.08, 1568, .28), (1.6, 1568, .14))))      # over the bakery's door, and still going
BLINKED = (0, .375, .75, 1.875, 2.25)      # the tune at its own pace (world/every-film.js blinks to it)
def blinked(r, i):
    """The five notes, as a light says them over water: each a lamp's glass, rung, and the last one long. Under it, very low, the lighthouse."""
    five = list(zip(BLINKED, (72, 77, 79, 84, 81), (.5, .5, 1.1, .5, 2.4))); x = play('vibes', [(a, m, d, .7) for a, m, d in five], 5.4) + .55 * play('celesta', [(a, m + 12, d, .55) for a, m, d in five], 5.4) + .35 * play('horn', [(a, m - 12, d * .95, .42) for a, m, d in five], 5.4, 2200)
    x = fit(x, at(BLINKED[4], .3 * play('tuba', [(0, 41, 1.9, .5)], 2.8, 900)))[:int(5.4 * SR)]; x = .7 * x + .9 * reverb(np.stack([x] * 2), 'canals').mean(0); k = int(1.2 * SR); x[-k:] *= np.linspace(1, 0, k); return x

def arp(inst, ns, gap, l=.4, v=.7, t=0): return [(t + k * gap, n, l, v) for k, n in enumerate(ns)]
def built(r, i): return fit(play('celesta', arp('', (72, 77, 81, 84, 89), .07), 1.5), .7 * play('harp', arp('', (53, 60, 65, 69), .035, 1), 1.6), .5 * play('horn', [(.14, n, .6, .55) for n in (60, 65, 69)], 1.2), .3 * play('glock', [(.35, 89 + (0, 4, 7)[i], .6, .5)], 1.4))
def grumpy(r, i): return fit(play('timpani', [(k * .055, 38, .06, .35 + .05 * k) for k in range(10)] + [(.56, 38, .5, .95)], 1.7), .8 * play('trombone', [(.56, 38, .55, .85), (.56, 45, .55, .8), (.56, 51, .55, .75)], 1.6), .6 * play('strings', [(0, 62, .55, .5), (0, 63, .55, .5), (.56, 57, .4, .8)], 1.4))
def cleared(r, i): t = .13; return fit(play('trumpet', [(0, 72, .12, .75), (t, 77, .12, .75), (2 * t, 81, .12, .8), (3 * t, 84, .75, .85)], 1.9, 6500), .8 * play('horn', [(0, 60, .3, .7), (3 * t, 65, .7, .75), (3 * t, 69, .7, .75), (3 * t, 72, .7, .7)], 1.9), .6 * play('glock', arp('', (84, 89, 93, 96), t, .5), 2), .7 * play('timpani', [(0, 41, .2, .6), (3 * t, 41, .6, .8)], 1.9), .5 * play('harp', arp('', (53, 57, 60, 65, 69, 72, 77), .03, 1, .7, 3 * t - .1), 2))
def chord(r, i):      # the last hit is a downbeat: the whole band on it, hanging where `cleared` comes to rest
    x = fit(play('timpani', [(0, 48, .5, .95)], 1.5), .8 * play('orch', [(0, 57, 1, .6), (0, 36, .4, .9)], 1.5), .8 * play('trumpet', [(0, 72, .55, .8), (0, 77, .55, .7)], 1.3, 6500), .9 * play('horn', [(0, n, .6, .8) for n in (55, 60, 65)], 1.4), .8 * play('strings', [(0, n, .7, .8) for n in (58, 67, 74)], 1.5), .6 * play('harp', [(k * .012, n, .8, .7) for k, n in enumerate((48, 55, 60, 65, 70, 74))], 1.5))
    return x * np.minimum(1, np.exp(-(np.arange(len(x)) / SR - .8) / .16))
def bosscleared(r, i):
    t = .16; h = [(0, 65, .3), (2 * t, 69, .3), (4 * t, 70, .3), (6 * t, 74, .3), (8 * t, 72, 1.6), (8 * t, 77, 1.6), (8 * t, 81, 1.6)]
    return fit(play('trumpet', [(0, 72, .14, .75), (t, 77, .14, .75), (2 * t, 79, .3, .8), (4 * t, 72, .14, .75), (5 * t, 81, .14, .8), (6 * t, 82, .28, .82), (8 * t, 84, .5, .85), (11 * t, 89, 1.2, .9)], 3.8, 7000), .85 * play('horn', [(a, n - 5 if n > 72 else n, l, .75) for a, n, l in h], 3.8), .75 * play('trombone', [(0, 53, .3, .7), (2 * t, 57, .3, .7), (4 * t, 58, .3, .7), (6 * t, 60, .3, .75), (8 * t, 53, 1.6, .8)], 3.8), .7 * play('strings', [(0, 65, .6, .7), (4 * t, 70, .6, .7), (8 * t, 69, 1.8, .8), (8 * t, 77, 1.8, .8)], 3.8),
        .9 * play('timpani', [(0, 41, .3, .7), (4 * t, 46, .3, .7), (6 * t, 48, .3, .8)] + [(8 * t + k * .05, 41, .06, .5 + k * .02) for k in range(16)] + [(8 * t + .85, 41, .9, .95)], 3.8), .55 * play('glock', arp('', (84, 89, 93, 96, 101), .08, .6, .7, 11 * t), 3.8), .5 * play('orch', [(8 * t, 49, 1, .7), (11 * t, 57, 1, .6)], 3.8))
def lose(r, i): return fit(play('clarinet', [(0, 69, .32, .5), (.34, 67, .32, .48), (.68, 65, .32, .46), (1.02, 60, .95, .42)], 2.6, 4000), .8 * play('slowstrings', [(0, 53, 1, .45), (0, 57, 1, .45), (1., 52, 1, .4), (1., 55, 1, .4)], 2.6, 3500), .5 * play('harp', [(1.02, 48, 1, .5), (1.1, 55, 1, .45), (1.18, 60, 1, .4)], 2.6))
def pay(r, i): return fit(play('marimba', arp('', (65, 69, 72, 77), .09), 1.5), .8 * play('celesta', arp('', (77, 81, 84, 89), .09, .5), 1.6), at(.4, spend(r, i)), .5 * play('horn', [(.27, 65, .6, .5), (.27, 69, .6, .5)], 1.3))

# name: (what makes it, how loud, which file, how much of the burrow is in it, how many)
def E(f, lufs, pack='fx', echo=.1, n=3): return f, lufs, pack, echo, n
EFFECTS = {
    'tap': E(tap, -27, echo=0), 'pick': E(pick, -26, echo=0), 'lock': E(lock, -22, echo=0), 'page': E(page, -27, echo=0), 'card': E(card, -22, echo=0), 'deal': E(deal, -28, echo=0), 'coin': E(coin, -26, echo=0), 'spend': E(spend, -22, echo=0),
    'right': E(right, -15, echo=.12, n=8), 'wrong': E(wrong, -21, echo=.12),
    'scaler': E(scaler, -16), 'drill': E(drill, -16.5), 'bash': E(bash, -16), 'crit': E(crit, -13.5), 'beam': E(beam, -13.5, echo=.2), 'light': E(light, -18), 'floss': E(floss, -19), 'throw': E(throw, -23), 'numb': E(numb, -18, echo=.2), 'dose': E(dose, -20, echo=.15), 'mirror': E(mirror, -22, echo=.2), 'heal': E(heal, -19, echo=.2), 'shield': E(shield, -19), 'clang': E(clang, -17), 'set': E(setdown, -19),
    'rock': E(rock, -18), 'grow': E(grow, -20), 'hurt': E(hurt, -16), 'step': E(step, -31), 'land': E(land, -24), 'cheer': E(cheer, -22, echo=.12), 'snore': E(snore, -25), 'fall': E(fall, -19), 'poof': E(poof, -19, echo=.15), 'friend': E(friend, -17, echo=.2),
    'door': E(door, -22), 'kettle': E(kettle, -25), 'cat': E(cat, -24), 'hammer': E(hammer, -19), 'built': E(built, -16.5, echo=.2), 'bloom': E(bloom, -23, echo=.2),
    'grumpy': E(grumpy, -14.5, echo=.2, n=1), 'chord': E(chord, -14, echo=.25, n=1), 'cleared': E(cleared, -14.5, echo=.2, n=1), 'bosscleared': E(bosscleared, -13.5, echo=.25, n=1), 'lose': E(lose, -18, echo=.25, n=1), 'pay': E(pay, -18, echo=.12, n=1),
    'spit': E(spit, -20, 'fx-gumwood'), 'splat': E(splat, -20, 'fx-gumwood'), 'bite': E(bite, -18, 'fx-gumwood'), 'chomp': E(chomp, -14.5, 'fx-gumwood'), 'spin': E(spin, -20, 'fx-gumwood'), 'dart': E(dart, -20, 'fx-gumwood'), 'link': E(link, -20, 'fx-gumwood'), 'stomp': E(stomp, -17, 'fx-gumwood'), 'slam': E(slam, -14, 'fx-gumwood'), 'rocks': E(rocks, -16, 'fx-gumwood'), 'splash': E(splash, -22, 'fx-gumwood'),
    'gingi': E(gingi, -20, 'fx-gumwood'), 'gingiroar': E(gingiroar, -15, 'fx-gumwood', .15), 'trep': E(trep, -21.5, 'fx-gumwood'), 'treproar': E(treproar, -17, 'fx-gumwood', .15), 'fuso': E(fuso, -20.5, 'fx-gumwood'), 'fusoroar': E(fusoroar, -16, 'fx-gumwood', .15), 'tanny': E(tanny, -21, 'fx-gumwood'), 'tannyroar': E(tannyroar, -17, 'fx-gumwood', .15), 'calculus': E(calculus, -18, 'fx-gumwood', .15), 'calculusroar': E(calculusroar, -14, 'fx-gumwood', .2),
    'mutans': E(mutans, -20.5, 'fx-enamel'), 'mutansroar': E(mutansroar, -16.5, 'fx-enamel', .15), 'lacto': E(lacto, -20.5, 'fx-enamel'), 'lactoroar': E(lactoroar, -16.5, 'fx-enamel', .15), 'gremlin': E(gremlin, -21.5, 'fx-enamel'), 'gremlinroar': E(gremlinroar, -17, 'fx-enamel', .15), 'whitespot': E(whitespot, -20.5, 'fx-enamel', .2), 'whitespotroar': E(whitespotroar, -16, 'fx-enamel', .25), 'cavity': E(cavity, -18, 'fx-enamel', .2), 'cavityroar': E(cavityroar, -14, 'fx-enamel', .25),
    'fizz': E(fizz, -21, 'fx-enamel'), 'wheel': E(wheel, -24, 'fx-enamel', .3, 1), 'crunch': E(crunch, -26, 'fx-enamel', .05),
    'getup': E(getup, -18, 'fx-gumwood', .15), 'reveal': E(reveal, -18, 'fx-gumwood', .2),
    'wisp': E(wisp, -22, 'fx-canals', .15), 'wisproar': E(wisproar, -17, 'fx-canals', .2), 'faecalis': E(faecalis, -20.5, 'fx-canals'), 'faecalisroar': E(faecalisroar, -16, 'fx-canals', .15), 'rafter': E(rafter, -21, 'fx-canals', .15), 'rafterroar': E(rafterroar, -16.5, 'fx-canals', .2), 'fourthcanal': E(fourthcanal, -19.5, 'fx-canals', .25), 'fourthcanalroar': E(fourthcanalroar, -15, 'fx-canals', .3), 'lodger': E(lodger, -18.5, 'fx-canals', .2), 'lodgerroar': E(lodgerroar, -14, 'fx-canals', .25),
    'ripple': E(ripple, -20, 'fx-canals', .25), 'oar': E(oar, -26, 'fx-canals', .2), 'whistled': E(whistled, -21, 'fx-canals', 0, 1),
    'screw': E(screw, -21.5, 'fx-bridgeworks'), 'screwroar': E(screwroar, -17, 'fx-bridgeworks', .15), 'overbite': E(overbite, -20, 'fx-bridgeworks'), 'overbiteroar': E(overbiteroar, -15.5, 'fx-bridgeworks', .15), 'elastic': E(elastic, -21, 'fx-bridgeworks'), 'elasticroar': E(elasticroar, -17, 'fx-bridgeworks', .15), 'dentures': E(dentures, -20, 'fx-bridgeworks'), 'denturesroar': E(denturesroar, -15.5, 'fx-bridgeworks', .15), 'bruxa': E(bruxa, -19, 'fx-bridgeworks', .2), 'bruxaroar': E(bruxaroar, -14.5, 'fx-bridgeworks', .25),
    'rattle': E(rattle, -21, 'fx-bridgeworks'), 'knocked': E(knocked, -19, 'fx-bridgeworks', .15), 'stretch': E(stretch, -22, 'fx-bridgeworks'), 'gnash': E(gnash, -20, 'fx-bridgeworks'), 'cablecar': E(cablecar, -19, 'fx-bridgeworks', .25, 1), 'wound': E(wound, -26, 'fx-bridgeworks', .1, 1), 'hummed': E(hummed, -21, 'fx-bridgeworks', .1, 1),
    'candida': E(candida, -21, 'fx-papilla'), 'candidaroar': E(candidaroar, -16.5, 'fx-papilla', .15), 'fever': E(fever, -21.5, 'fx-papilla'), 'feverroar': E(feverroar, -16.5, 'fx-papilla', .15), 'lacework': E(lacework, -21.5, 'fx-papilla'), 'laceworkroar': E(laceworkroar, -17, 'fx-papilla', .15), 'crater': E(crater, -19.5, 'fx-papilla'), 'craterroar': E(craterroar, -15, 'fx-papilla', .2), 'shaggy': E(shaggy, -19, 'fx-papilla', .15), 'shaggyroar': E(shaggyroar, -14.5, 'fx-papilla', .25),
    'coated': E(coated, -21, 'fx-papilla'), 'wiped': E(wiped, -20, 'fx-papilla'), 'struck': E(struck, -20, 'fx-papilla'), 'snipped': E(snipped, -21, 'fx-papilla'), 'opened': E(opened, -18.5, 'fx-papilla', .2), 'meadowhum': E(meadowhum, -21, 'fx-papilla', .1, 1),
    'echo': E(echo, -21.5, 'fx-echo', .25), 'echoroar': E(echoroar, -16.5, 'fx-echo', .3), 'crack': E(crack, -20.5, 'fx-echo', .15), 'crackroar': E(crackroar, -16, 'fx-echo', .2), 'bats': E(bats, -21.5, 'fx-echo', .2), 'batsroar': E(batsroar, -17, 'fx-echo', .25), 'nerve': E(nerve, -20.5, 'fx-echo', .15), 'nerveroar': E(nerveroar, -15.5, 'fx-echo', .2), 'wisdom': E(wisdom, -18.5, 'fx-echo', .25), 'wisdomroar': E(wisdomroar, -14, 'fx-echo', .3),
    'lit': E(lit, -20, 'fx-echo', .3), 'unlit': E(unlit, -20, 'fx-echo', .25), 'shown': E(shown, -21, 'fx-echo', .2), 'faded': E(faded, -22, 'fx-echo', .25), 'charged': E(charged, -20, 'fx-echo', .15), 'spent': E(spent, -22, 'fx-echo', .15), 'pinged': E(pinged, -20.5, 'fx-echo', .3), 'zapped': E(zapped, -18.5, 'fx-echo', .15), 'flapped': E(flapped, -21, 'fx-echo', .15), 'tumbled': E(tumbled, -17, 'fx-echo', .25), 'answered': E(answered, -21, 'fx-echo', 0, 1), 'calliope': E(calliope, -23, 'fx-echo', 0, 1),
    'platelets': E(platelets, -21, 'fx-redline'), 'plateletsroar': E(plateletsroar, -16.5, 'fx-redline', .15), 'mixup': E(mixup, -21, 'fx-redline'), 'mixuproar': E(mixuproar, -16.5, 'fx-redline', .15), 'highlow': E(highlow, -21.5, 'fx-redline'), 'highlowroar': E(highlowroar, -17, 'fx-redline', .15), 'gauge': E(gauge, -19.5, 'fx-redline', .15), 'gaugeroar': E(gaugeroar, -15, 'fx-redline', .2), 'storm': E(storm, -18.5, 'fx-redline', .2), 'stormroar': E(stormroar, -14, 'fx-redline', .25), 'car': E(car, -22, 'fx-redline'), 'carroar': E(carroar, -17.5, 'fx-redline', .15),
    'braked': E(braked, -22, 'fx-redline', .2, 2), 'departed': E(departed, -22, 'fx-redline', .2, 2), 'tooted': E(tooted, -18, 'fx-redline', .25), 'uncoupled': E(uncoupled, -18, 'fx-redline', .2), 'hissed': E(hissed, -21, 'fx-redline', .15), 'spilled': E(spilled, -19, 'fx-redline', .15), 'hyped': E(hyped, -21, 'fx-redline', .15), 'slumped': E(slumped, -22, 'fx-redline', .15), 'risen': E(risen, -20.5, 'fx-redline', .15), 'settled': E(settled, -22, 'fx-redline', .15), 'rung': E(rung, -21, 'fx-redline', .25, 1), 'uphill': E(uphill, -22, 'fx-redline', 0, 1), 'nighttrain': E(nighttrain, -25, 'fx-redline', 0, 1), 'crayoned': E(crayoned, -23, 'fx-redline', .05, 1),
    'toffee': E(toffee, -21, 'fx-fair'), 'toffeeroar': E(toffeeroar, -16.5, 'fx-fair', .15), 'ticket': E(ticket, -21.5, 'fx-fair'), 'ticketroar': E(ticketroar, -17, 'fx-fair', .15), 'firsttooth': E(firsttooth, -21.5, 'fx-fair'), 'firsttoothroar': E(firsttoothroar, -17, 'fx-fair', .15), 'mirrormaze': E(mirrormaze, -20, 'fx-fair', .2), 'mirrormazeroar': E(mirrormazeroar, -15.5, 'fx-fair', .25), 'ringmaster': E(ringmaster, -18.5, 'fx-fair', .2), 'ringmasterroar': E(ringmasterroar, -14, 'fx-fair', .25),
    'pulled': E(pulled, -20.5, 'fx-fair'), 'twanged': E(twanged, -16, 'fx-fair', .15), 'torn': E(torn, -21, 'fx-fair'), 'shuttered': E(shuttered, -21, 'fx-fair', .15), 'unshuttered': E(unshuttered, -20, 'fx-fair', .15, 2), 'wobbled': E(wobbled, -22, 'fx-fair'), 'wailed': E(wailed, -18, 'fx-fair', .15, 2), 'glinted': E(glinted, -23, 'fx-fair', .25), 'smashed': E(smashed, -15.5, 'fx-fair', .2, 2), 'whipped': E(whipped, -17, 'fx-fair', .15), 'firstact': E(firstact, -19, 'fx-fair', .2, 1), 'secondact': E(secondact, -18.5, 'fx-fair', .2, 1), 'thirdact': E(thirdact, -17.5, 'fx-fair', .2, 1), 'applauded': E(applauded, -22, 'fx-fair', 0, 1), 'won': E(won, -18, 'fx-fair', .1, 1), 'lost': E(lost, -21, 'fx-fair', .1, 1),
    'gapped': E(gapped, -21, 'fx-fair', 0, 1), 'darkened': E(darkened, -18.5, 'fx-fair', 0, 1), 'unmasked': E(unmasked, -22, 'fx-fair', .25, 1), 'sweet': E(sweet, -23, 'fx-fair', .25, 1), 'readout': E(readout, -20, 'fx-fair', .1, 1),
    'homehum': E(homehum, -22, 'fx-homeward', 0, 1), 'ticked': E(ticked, -22, 'fx-homeward', 0, 1), 'cameoff': E(cameoff, -21, 'fx-homeward', .1, 2), 'shopbell': E(shopbell, -25, 'fx-homeward', .1, 1), 'blinked': E(blinked, -22, 'fx-homeward', 0, 1),
}
def effect(name, i):
    f, lufs = EFFECTS[name][:2]; x = cut(f(rng('fx', name, i), i), 28, 15000)
    x = x[np.argmax(np.abs(x) > np.abs(x).max() * .02):]; top = np.abs(x).max(); live = np.nonzero(np.abs(x) > top * .006)[0][-1]; x = x[:live + 1]; k = min(len(x) // 3, int(.03 * SR)); x[-k:] *= np.cos(np.linspace(0, math.pi / 2, k)) ** 2
    x = x * 10 ** ((lufs - loud(x)) / 20); return tame(x, -1.5)[0]
def echo_of_the_burrow():
    """The room itself, a side at a time: the game plays its effects into it."""
    h = room('burrow')[:, :int(1.05 * SR)].copy(); k = int(.3 * SR); h[:, -k:] *= np.cos(np.linspace(0, math.pi / 2, k)) ** 2; return h / np.abs(h).max() * .8

# ---------- the air of a place: a quiet loop, its end running into its start ----------
def loop(x, d): n = int(d * SR); out = x[:n].copy(); more = x[n:]; k = len(more); w = np.linspace(0, math.pi / 2, k); out[:k] = out[:k] * np.sin(w) + more * np.cos(w); return out
def wander(r, n, slow): t = np.linspace(0, 1, n); return .5 + .5 * np.sin(TAU * (slow * t + .15 * np.sin(TAU * 2 * t + r.uniform(0, 6))) + r.uniform(0, 6))
def gumwood(d=22):
    r = rng('air', 'gumwood'); n = int((d + 2) * SR); w = r.normal(0, 1, n); x = .8 * cut(w, 45, 170) * (.6 + .4 * wander(r, n, 3)) * 3 + .3 * cut(r.normal(0, 1, n), 260, 700) * wander(r, n, 5); drips = np.zeros(n)
    for _ in range(13): a = r.uniform(0, d - .5); b = bubble(r, r.uniform(700, 1500), .05) * r.uniform(.1, .5); k = int(a * SR); drips[k:k + len(b)] += b
    return loop(x * .1 + drips * .5 + 1.1 * reverb(np.stack([drips] * 2), 'pit').mean(0), d)
def heights(d=24, works=True):
    """The wind round the top of something, icicles, and while the mine is working, its wheel: one note, every time round."""
    r = rng('air', 'enamel'); n = int((d + 2) * SR); w = r.normal(0, 1, n); gust = wander(r, n, 2) ** 1.3; x = .7 * cut(w, 110, 300) * (.4 + .6 * gust) + .12 * cut(r.normal(0, 1, n), 2600, 7000) * gust ** 2
    for f, slow, a in ((520, 3, .8), (640, 4, .7), (790, 5, .5), (980, 4, .3)): x = x + a * cut(w, f * .94, f * 1.06) * wander(r, n, slow) ** 2 * (.25 + .75 * gust) * 1.6      # it whistles, through a gap somewhere
    ice, turn = np.zeros(n), np.zeros(n)
    for a, m in ((2.1, 95), (2.45, 90), (7.7, 98), (12.9, 93), (13.2, 95), (13.6, 86), (19.4, 90), (20.0, 98)): b = ring(r, .9, 440 * 2 ** ((m - 69) / 12), GLASS, .16) * r.uniform(.12, .34); k = int(a * SR); ice[k:k + len(b)] += b
    for k in range(int((d + 2) / 6)): b = squeal(r, FLAT, .34) * (.34, .28, .36, .3)[k % 4]; a = int((4.6 + 6 * k) * SR); turn[a:a + len(b)] += b[:max(0, n - a)]
    return loop(.75 * x + far(ice, .8, 'heights') * .8 + (cut(far(turn, 1.1, 'heights'), 500, 5000) * .28 if works else 0), d)
def canals(d=24, foul=True):
    """Water under a bridge, somebody rowing past the far end of it, and a bell a long way off. Once the water's clear it's lighter, and there's less of it standing about."""
    r = rng('air', 'canals'); n = int((d + 2) * SR); w = r.normal(0, 1, n); laps = np.zeros(n)
    def lap(): return slosh(r, r.uniform(.5, 1.1), 220 if foul else 420, 900 if foul else 2300) * r.uniform(.25, 1)
    def plip(): return bubble(r, r.uniform(420, 900) if foul else r.uniform(800, 1900), .06) * r.uniform(.08, .4)
    laps = scatter(r, n, 40, lap); row, toll = np.zeros(n), np.zeros(n)
    for k in range(3): b = fit(.35 * squeal(r, 228, .2), at(.2, slosh(r, .55, 300, 1200))) * (.4, .55, .4)[k]; a = int((6.2 + 1.9 * k) * SR); row[a:a + len(b)] += b
    for a, k in ((15.0, 1), (17.6, .8)): b = ring(r, 4, 392, ((.5, .5, 1.5), (1, 1, 1), (1.19, .6, .8), (2.01, .5, .5), (2.7, .25, .3)), .9) * .16 * k; k0 = int(a * SR); toll[k0:k0 + len(b)] += b[:max(0, n - k0)]
    return loop((.6 if foul else .3) * cut(w, 70, 240) * (.6 + .4 * wander(r, n, 3)) * 1.4 + .5 * far(laps, .7, 'canals') + .6 * far(scatter(r, n, 34 if foul else 60, plip), .9, 'canals') + .55 * cut(far(row, 1.4, 'canals'), 200, 2600) + .7 * cut(far(toll, 1.6, 'hall'), 150, 2400), d)
def wharf(d=26, sore=True):
    """Water under planks, a rail that ticks as it cools, a tug a long way off, and gulls. While it's sore there are fewer gulls, and somebody is always hammering."""
    r = rng('air', 'bridgeworks'); n = int((d + 2) * SR); w = r.normal(0, 1, n); rail, tug, birds_, work = (np.zeros(n) for _ in range(4))
    def put(to, a, x): k = int(a * SR); to[k:k + len(x)] += x[:max(0, n - k)]
    def slap(): return fit(slosh(r, r.uniform(.3, .7), 260, 1300), at(.05, .3 * thud(r, 190, 120, .1, .03, .1))) * r.uniform(.25, .9)
    def mew(f, l): t = T(l); return wave(f * (1 + .34 * np.sin(math.pi * np.minimum(1, t / l) ** .7)), (1, .7, .5, .3, .15)) * np.sin(np.linspace(0, math.pi, len(t))) ** .6 * (.8 + .2 * np.sin(TAU * 31 * t))
    for a in (3.1, 9.4, 9.62, 16.8, 22.3): put(rail, a, ring(r, .5, r.uniform(1500, 2100), METAL, .06) * r.uniform(.25, .6))
    put(tug, 12.2, hooter(r)); put(tug, 14.1, .7 * hooter(r, .8))
    for a, many, k in ((5.6, 3, .7), (19.7, 2, .45)) if sore else ((2.3, 3, .6), (7.4, 4, .8), (17.2, 2, .4), (20.6, 5, .7)):
        for j in range(many): put(birds_, a + .42 * j + r.uniform(0, .05), k * .85 ** j * mew(r.uniform(820, 960), r.uniform(.26, .4)))
    if sore:
        for a in (.8, 7.2, 14.9, 23.6):
            for j in range(4): put(work, a + .56 * j, fit(ring(r, .5, 940, METAL, .07, 2), .5 * thud(r, 160, 70, .16, .04, .5)) * (.8, 1, .9, 1)[j])
    return loop((.55 if sore else .34) * cut(w, 70, 260) * (.6 + .4 * wander(r, n, 3)) * 1.4 + .5 * far(scatter(r, n, 34, slap), .7, 'bridgeworks') + .22 * far(rail, .9, 'bridgeworks') + .3 * cut(far(tug, 1.6, 'hall'), 90, 1100) + .16 * cut(far(birds_, 1.3, 'hall'), 500, 4200) + .3 * cut(far(work, 1.5, 'bridgeworks'), 200, 3000), d)
def meadow(d=28, sore=True):
    """Crickets, a wind that goes round the caps, a pond with frogs in it, and a hum a long way off. While it's sore the grass is dry, and one frog asks and nobody answers."""
    r = rng('air', 'papilla'); n = int((d + 2) * SR); w = r.normal(0, 1, n); gust = wander(r, n, 2) ** 1.3; pond, off, song_ = (np.zeros(n) for _ in range(3))
    def put(to, a, x): k = int(a * SR); to[k:k + len(x)] += x[:max(0, n - k)]
    x = .7 * cut(w, 90, 280) * (.4 + .6 * gust)
    for f, slow, a in ((250, 3, .5), (330, 4, .4)): x = x + a * cut(w, f * .93, f * 1.07) * wander(r, n, slow) ** 2 * gust      # over the top of something hollow
    dry = cut(r.normal(0, 1, n), 2400, 6800) * gust ** 2 * (.16 if sore else .07)
    for f, every, loud_ in ((4250, .66, 1), (4620, .78, .5)):
        a = r.uniform(0, .4); sing = .2 + .8 * wander(r, n, 3) ** 2; on = np.zeros(n)
        while a < d + 1.7:
            for k in range(3): c = wave(glide(f, f * .985, .024, 1), (1,)) * np.hanning(len(T(.024))); put(on, a + k * .043, c)
            a += every * r.uniform(.95, 1.05)
        song_ += on * sing * loud_ * (.6 if sore else 1)
    for a, f, l in ((3.4, 610, 1), (12.6, 610, .8), (21.3, 610, .9)): put(pond, a, frog(r, f, .36) * l)
    if not sore:
        for a, f, l in ((4.1, 470, .8), (4.75, 690, .4), (8.2, 760, .35), (8.6, 760, .3), (13.3, 470, .7), (13.9, 540, .5), (14.35, 690, .35), (17.8, 430, .5), (22.0, 470, .8), (22.5, 540, .45), (25.7, 720, .3)): put(pond, a, frog(r, f, r.uniform(.24, .4), r.uniform(23, 31)) * l)
        for a, m, l in ((6.2, 53, 2.6), (15.6, 48, 2.4), (18.6, 55, 3)): f = 440 * 2 ** ((m - 69) / 12); t = T(l); put(off, a, wave(np.full(len(t), f) * (1 + .004 * np.sin(TAU * 4.6 * t)), (1, .16, .1)) * np.sin(np.linspace(0, math.pi, len(t))) ** .8)
    return loop(.62 * x + dry + .035 * song_ + .3 * cut(far(pond, 1.2, 'papilla'), 200, 3600) + .12 * cut(far(off, 1.5, 'hall'), 90, 1400), d)
def caverns(d=30, dark=True):
    """A drip, and what the back of the cave makes of it; wings, going over; and the hum of a great many films with a light behind them. Once it's lit there are more wings, and somebody a long way off is learning the organ."""
    r = rng('air', 'echo'); n = int((d + 2) * SR); w = r.normal(0, 1, n); drip, over, pipes = (np.zeros(n) for _ in range(3)); t = np.arange(n) / SR
    def put(to, a, x): k = int(a * SR); to[k:k + len(x)] += x[:max(0, n - k)]
    x = .7 * cut(w, 48, 170) * (.55 + .45 * wander(r, n, 2)) + .22 * cut(w, 330, 420) * wander(r, n, 3) ** 2      # a very big room, with nobody in it
    for f, a in ((120, 1), (240, .6), (360, .22), (480, .16)): x = x + (.05 if dark else .035) * a * np.sin(TAU * round(f * d) / d * t + r.uniform(0, 6)) * (.7 + .3 * wander(r, n, 2))
    for a, f, l in ((1.7, 940, 1), (6.3, 1280, .7), (10.9, 820, .9), (15.2, 1100, .6), (19.8, 940, 1), (24.6, 1350, .55), (27.9, 760, .7)):
        b = fit(bubble(r, f, .06), .3 * ring(r, .1, f * 2.1, GLASS, .02)) * l
        for k in range(3): put(drip, a + .62 * k * (1 + .06 * k), b * .4 ** k)
    for a, l, f in ((4.2, .8, 640), (13.4, 1.1, 560), (22.7, .7, 700)) if dark else ((3.6, .8, 640), (4.3, .6, 800), (12.8, 1.1, 560), (18.1, .7, 760), (22.2, .9, 640), (22.9, .6, 820)): b = flaps(r, l, 15, f); put(over, a, b * np.sin(np.linspace(0, math.pi, len(b))) ** 1.4)
    if not dark:      # the same four notes, and then not quite
        for a, m, l in ((7.0, 65, .8), (7.9, 69, .8), (8.8, 72, .8), (9.7, 71, .5), (10.5, 72, 1.6), (16.2, 65, .8), (17.1, 69, .8), (18.0, 72, .8), (18.9, 70, 1.7), (25.4, 60, 2.2)):
            f = 440 * 2 ** ((m - 69) / 12); u = T(l); put(pipes, a, wave(np.full(len(u), f), (1, .5, .16, .3, .05)) * np.minimum(1, u / .05) * np.minimum(1, (l - u) / .12))
    return loop(x + .9 * far(drip, 1.7, 'echo') + .3 * cut(far(over, 1.2, 'echo'), 200, 3800) + .05 * cut(far(pipes, 2.2, 'echo'), 120, 1900), d)
def carriages(d=28, sore=True):
    """Wheels over the joints, near and then not so near, a heart that everything keeps time to, and a carriage that creaks. While it's sore the heart hurries and drops one, and a brake is dragging; put right, it takes its time, and somebody two carriages down is asleep."""
    r = rng('air', 'redline'); n = int((d + 2) * SR); w = r.normal(0, 1, n); rail, heart, wood, off = (np.zeros(n) for _ in range(4))
    def put(to, a, x): k = int(a * SR); to[k:k + len(x)] += x[:max(0, n - k)]
    run = wander(r, n, 2)
    for k in range(int((d + 2) / 1.4)): put(rail, .2 + 1.4 * k, joint(r, .35 + .65 * run[int((.2 + 1.4 * k) * SR)])); put(rail, .2 + 1.4 * k + .46, joint(r, .5 * (.35 + .65 * run[int((.2 + 1.4 * k) * SR)]), 340))
    many = 40 if sore else 28
    for k in range(int((d + 2) * many / d)):
        if not sore or k % many not in (11, 29): put(heart, k * d / many + (.07 if sore and k % 5 == 3 else 0), beat(r, .9 if sore else 1))
    for a, l, f, g in ((3.1, .5, 420, 300), (9.8, .8, 300, 460), (17.3, .4, 520, 380), (24.2, .7, 340, 260)): put(wood, a, creak(r, l, f, g, 34))
    if sore:
        for a, l in ((6.4, .7), (19.9, 1.)): put(off, a, .5 * squeal(r, 1080, l))
    else:
        for a in (4.6, 8.6, 12.6, 18.4, 22.4): put(off, a, snore(r, 0))
    return loop(.6 * cut(w, 48, 190) * (.55 + .45 * run) + .1 * cut(r.normal(0, 1, n), 500, 1600) * run + .3 * far(rail, .7, 'redline') + .5 * far(heart, .3, 'redline') + .3 * far(wood, .7, 'redline') + .16 * cut(far(off, 1.4, 'redline'), 200, 2600), d)
def midway(d=30, sore=True):
    """A crowd that isn't there: a murmur, and some clapping, that swells up and stops where it ought to start, because it's going backward. Bulbs, which hum and tick, and a big wheel that wants oil. Put right it's the same crowd forward, somebody laughs, and somebody has won something."""
    r = rng('air', 'fair'); n = int((d + 2) * SR); t = np.arange(n) / SR; folk, wheel_, lamps, off = (np.zeros(n) for _ in range(4))
    def put(to, a, x): k = int(a * SR); to[k:k + len(x)] += x[:max(0, n - k)]
    for _ in range(150 if sore else 230): p = r.uniform(110, 320); v = 'aeiou'; put(folk, r.uniform(0, d + 1), r.uniform(.2, 1) * voice(r, [(v[int(r.integers(5))], v[int(r.integers(5))], p, p * r.uniform(.8, 1.25), r.uniform(.1, .26)) for _ in range(int(r.integers(1, 4)))], r.uniform(.8, 1.2), .15, .2))
    for a, k in ((4.5, .7), (13., 1.), (23.5, .8)): x = claps(r, 2.6) * np.exp(-T(2.6) / .8); put(folk, a, k * 2.2 * (x[::-1] if sore else x))
    folk = cut(far(folk, 1.6, 'fair'), 160, 1500 if sore else 2600)
    for a in np.arange(.8, d, 5.) : put(wheel_, a, .8 * squeal(r, 620 if sore else 700, 1.1) if sore else .25 * squeal(r, 700, .5)); put(wheel_, a + 2.3, .5 * creak(r, .5, 380, 300, 26))
    for a in np.arange(.2, d, .42): put(lamps, a + r.uniform(0, .02), r.uniform(.3, .8) * ring(r, .03, 3400 if int(a / .42) % 3 else 2900, METAL, .003, 3))
    hum = sum(a * np.sin(TAU * round(f * d) / d * t) for f, a in ((120, 1), (240, .7), (360, .4), (720, .12)))
    if not sore:
        for a, p in ((2.4, 340), (10.2, 420), (18.8, 300), (26.4, 460)): put(off, a, voice(r, [x for k in range(4) for x in (('a', 'e', p * (1.2 - .06 * k), p * (1.05 - .06 * k), .09), (0, 0, 0, 0, .05))], .8, .06, .2))
        for a in (7.1, 21.6): put(off, a, .5 * play('glock', [(0, 89, .2, .6), (.1, 93, .2, .6), (.2, 96, .5, .6)], 1.2))
    return loop(.34 * folk + (.035 if sore else .02) * hum + .1 * lamps + .3 * cut(far(wheel_, 1.3, 'fair'), 200, 2600) + .16 * cut(far(off, 1.5, 'fair'), 250, 3400) + .16 * cut(r.normal(0, 1, n), 60, 220) * (.6 + .4 * wander(r, n, 2)), d)
def practice(d=20):
    r = rng('air', 'practice'); n = int((d + 2) * SR); x = .5 * cut(r.normal(0, 1, n), 60, 260) * 2.4 + .1 * cut(r.normal(0, 1, n), 800, 3000) * wander(r, n, 4); tick = np.zeros(n)
    for k in range(int(d + 2)):
        for h, f in ((0, 2100), (.5, 1750)): b = ring(r, .05, f, WOOD, .006) * .16; a = int((k + h) * SR); tick[a:a + len(b)] += b
    return loop(x * .1 + tick * .5 + .5 * reverb(np.stack([tick] * 2), 'parlor').mean(0), d)
# what's outside the practice, over its own air: the game turns each up and down with the sky (weather() in the player)
def scatter(r, n, many, make):
    """Small things here and there. make: the sound of one."""
    out = np.zeros(n)
    for _ in range(many): b = make(); a = int(r.uniform(0, max(1, n - len(b)))); out[a:a + len(b)] += b[:n - a]
    return out
def far(x, k, name='parlor'): return x + k * cut(reverb(np.stack([x] * 2), name).mean(0), 400)
def rain(d=21):
    r = rng('air', 'rain'); n = int((d + 2) * SR); fall = .5 * cut(r.normal(0, 1, n), 900, 5200) * (.8 + .2 * wander(r, n, 3)) + .5 * cut(r.normal(0, 1, n), 250, 900) * (.7 + .3 * wander(r, n, 2))
    def drop(): f = r.uniform(1300, 4200); return ring(r, .03, f, ((1, 1, 1), (1.6, .3, .5)), .004) * r.uniform(.05, .6) ** 2
    def sill(): return bubble(r, r.uniform(500, 1100), .05) * r.uniform(.05, .3)
    return loop(.16 * fall + .5 * scatter(r, n, 1500, drop) + .35 * far(scatter(r, n, 60, sill), .5), d)
def wind(d=24):
    r = rng('air', 'wind'); n = int((d + 2) * SR); w = r.normal(0, 1, n); gust = wander(r, n, 2) ** 1.5; x = .8 * cut(w, 90, 260) * (.45 + .55 * gust)
    for lo, hi, a, slow in ((260, 480, .8, 3), (480, 850, .55, 4), (850, 1500, .25, 5)): x = x + a * cut(w, lo, hi) * gust * wander(r, n, slow)
    return loop(x + .12 * cut(r.normal(0, 1, n), 2200, 6000) * gust ** 2, d)      # and the leaves
def birds(d=29):
    """Four that know the harbor: one that whistles in phrases, one that says two notes, one that trills, and a dove a long way off."""
    r = rng('air', 'birds'); n = int((d + 2) * SR); near, off = np.zeros(n), np.zeros(n)
    def note(f, g, s, soft=.25): return wave(glide(f, g, s, 1), (1, .04)) * env(s, .012, s * soft + .02)
    def put(to, at, notes, loud):
        for wait, x in notes: at += wait; k = int(at * SR); to[k:k + len(x)] += (x * loud)[:max(0, n - k)]; at += len(x) / SR
    def robin(): f = r.uniform(2100, 2500); return [(r.uniform(.03, .11), note(f * a, f * b, r.uniform(.09, .17), .5)) for a, b in ((1, 1.3), (1.35, 1.1), (1.05, 1.4), (1.5, 1.15), (1.1, 1.25))[:int(r.integers(3, 6))]]
    def two(): f = r.uniform(3500, 3800); return [(0, note(f, f * .985, .34, .6)), (.09, note(f * .86, f * .85, .4, .6))]
    def trill(): f = r.uniform(3700, 4300); return [(.028, note(f * 1.12, f * .9, .036, .5) * min(1, .35 + k * .09) * min(1, (15 - k) * .2)) for k in range(14)]
    def dove(): return [(0, note(430, 520, .32, .7)), (.05, note(520, 455, .55, .8)), (.32, note(460, 450, .38, .7)), (.24, note(460, 450, .38, .7))]
    for at, who, loud, where in ((1.2, robin, .8, near), (3.6, two, .35, off), (6.4, robin, .5, off), (8.9, trill, .3, near), (10.6, dove, .5, off), (13.7, robin, .7, near), (15.5, robin, .55, near), (18.2, two, .4, near), (19.9, two, .22, off), (21.8, trill, .22, off), (23.6, dove, .4, off), (26.2, robin, .45, off)): put(where, at + r.uniform(-.3, .3), who(), loud)
    return loop(far(near, .2) + cut(far(off, .6), None, 5200), d)
def crickets(d=18):
    r = rng('air', 'crickets'); n = int((d + 2) * SR); out = np.zeros(n)
    for f, every, loud in ((4150, .62, 1), (4480, .71, .55), (3900, .83, .4), (4700, .55, .22)):
        at, on = r.uniform(0, .5), np.zeros(n); sing = .35 + .65 * wander(r, n, 3)
        while at < d + 1.7:
            for k in range(3): x = wave(glide(f, f * .985, .024, 1), (1,)) * np.hanning(int(.024 * SR) + 8)[:len(T(.024))]; a = int((at + k * .043) * SR); on[a:a + len(x)] += x
            at += every * r.uniform(.96, 1.05)
        out += on * sing * loud
    return loop(far(out, .5), d)
AIRS = {'air-gumwood': (gumwood, 22, -37), 'air-enamel': (heights, 24, -37), 'air-enamel3': (lambda d: heights(d, False), 24, -38), 'air-canals': (canals, 24, -37), 'air-canals3': (lambda d: canals(d, False), 24, -38), 'air-bridgeworks': (wharf, 26, -37), 'air-bridgeworks3': (lambda d: wharf(d, False), 26, -38), 'air-papilla': (meadow, 28, -37), 'air-papilla3': (lambda d: meadow(d, False), 28, -38), 'air-echo': (caverns, 30, -37), 'air-echo3': (lambda d: caverns(d, False), 30, -38), 'air-redline': (carriages, 28, -37), 'air-redline3': (lambda d: carriages(d, False), 28, -38), 'air-fair': (midway, 30, -37), 'air-fair3': (lambda d: midway(d, False), 30, -38), 'air-practice': (practice, 20, -41), 'air-rain': (rain, 21, -36), 'air-wind': (wind, 24, -37), 'air-birds': (birds, 29, -41), 'air-crickets': (crickets, 18, -46)}

GAP, CLICK = .09, .05      # silence between effects; where the first file's click is, which tells the player what the browser's decoder adds
def pack(name):
    """One file of effects: the samples, and where each is: {name: [how much of it the room gives back, start, seconds, start, seconds...]}."""
    click = .8 * ring(rng('click'), .03, 3000, WOOD, .004, 3); parts, cues = [np.zeros(int(CLICK * SR)), click, np.zeros(int(.12 * SR))], {}; now = sum(map(len, parts))
    def add(k, echo, x):
        nonlocal now
        cues.setdefault(k, [echo]).extend([round(now / SR, 4), round(len(x) / SR, 3)]); parts.extend([x, np.zeros(int(GAP * SR))]); now += len(x) + int(GAP * SR)
    if name == 'fx': [add('room', 0, h) for h in echo_of_the_burrow()]
    for k, (_, _, p, echo, n) in EFFECTS.items():
        if p == name: [add(k, echo, effect(k, i)) for i in range(n)]
    return np.concatenate(parts), cues, round(CLICK + float(np.argmax(np.abs(click) > .25)) / SR, 5)
def airs(name): f, d, lufs = AIRS[name]; x = f(d); x = x * 10 ** ((lufs - loud(x)) / 20); return np.concatenate([x[-int(.3 * SR):], x, x[:int(.3 * SR)]]), {'at': .3, 'seconds': d}
PACKS = ('fx', 'fx-gumwood', 'fx-enamel', 'fx-canals', 'fx-bridgeworks', 'fx-papilla', 'fx-echo', 'fx-redline', 'fx-fair', 'fx-homeward')
