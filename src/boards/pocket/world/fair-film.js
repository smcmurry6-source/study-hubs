/* How the story ends there: a show at eight with nobody at it, Pip's last visit, five notes the right way around, every light stopping, a mask, the seat in the front row, and a sentence with no gaps left in it.
   ending.js says what a film is, and lends this one its tools; it's in the region's own script (regions/fair.js). It doesn't say who the seat is for: the finale does */
'use strict';
const { PI, clamp, lerp, C } = require('./kit.js'), looks = require('./looks.js'), { REGULARS } = require('../data/town.js');
module.exports = ({ said, look, person, tim, BED, note, desk, PIN, PINS }) => {
  const { DARKER, CORAL, WOOD } = PIN, WELL = [[24, 54], [50, 126], [43, 43], [13, 110]], ROSE = [.6, .17, .25], MILK = [.86, .72, .62], CLOTH = [.27, .07, .15], LIT = [1, .86, .5], SAW = [.66, .43, .3], SEATS = [[.36, .13, .27], [.26, .09, .22], [.17, .06, .17], [.1, .04, .12]];
  /* when each of the five is heard, when each row of lamps goes out, and when each of the eight words is lit (tools/pocket/music/fx.py gapped, darkened, readout) */
  const GAPPED = [0, .6, 1.2, 2.4, 3], DARKENED = [.3, .62, .92, 1.2, 1.46, 1.7, 1.92, 2.12, 2.6], READ = [0, .62, 1.24, 2, 2.9, 3.52, 4.14, 4.9];
  /* the board as it is, for whoever hears it: only the words that were found, and a gap for each that wasn't. Without a gap, it's the beat's own */
  const ALL = 'The front desk, late. The last word is pinned to the board of candy wrappers, and the light goes over them one at a time: come and see me I kept your seat. Mason, the orange cat, reads it too.';
  const found = has => { const l = PINS.map(([r, w]) => r === 'fair' || has('wrap:' + r) ? w : 'a gap'); return l.includes('a gap') ? `The front desk, late. Another word is pinned to the board of candy wrappers, and the light goes over them one at a time: ${l.join(', ')}. Mason, the orange cat, reads it too.` : ALL; };
  return {
    song: 'story', heard: { tent: 'uneasy', chair: 'funny', dark: null, small: 'sad', seat: null, board: null }, air: { tent: 'fair', chair: 'practice', dark: null, small: null, seat: 'fair3', board: null },
    turns: { tent: ['fair', 'opening'], chair: ['rooms', 'people', 'decor'], dark: ['fair', 'opening'], small: ['fair', 'opening'], seat: ['burrow', 'fair', 'opening'], board: ['fair', 'opening'] }, wide: { seat: 250 },
    beats: [
      { s: 'tent', ms: 4400, still: 2, fx: [[.7, 'applauded']], alt: 'Inside the big tent, with every lamp lit and one spotlight. The Ringmaster, very tall, bows to row after row of empty seats. One seat in the front row has a ribbon on it.' },
      said('fair', 0, 5200, { alt: 'The practice, in the evening. Pip is in the chair, and Timmy is beside the chair.' }), said('fair', 1, 4400), said('fair', 2, 4300),
      { s: 'tent', ms: 6800, still: 4.4, fx: [[.7, 'gapped']], alt: 'The big tent again. Five notes come in under the canvas, whistled, and the right way around. The Ringmaster stops with one arm in the air.' },
      { ...said('fair', 3, 7600), s: 'dark', still: 5, fx: [[.2, 'darkened'], [4.2, 'unmasked']], alt: 'The lamps go out, a row at a time, until there’s only the spotlight. The Ringmaster takes off the mask.' },
      { s: 'small', who: 'Somebody small', say: 'You’re not him.', ms: 5200, still: 2.6, fx: [[1.5, 'sweet']], alt: 'An empty coat, a hat and a pair of stilts, in a heap. Beside them is a very small germ, all sugar, looking up at the lamp on Timmy’s head.' },
      { ...said('fair', 5, 7600), s: 'seat', still: 6, alt: 'The Night Fair, put right, with somebody in every seat of the big wheel. Sweet is in the front row under a blanket. The seat beside it has a ribbon on it, and nobody in it.' },
      { s: 'board', ms: 10600, still: 9, fx: [[1.2, 'lock'], [2.6, 'readout']], alt: ALL, read: found },
    ],
    sets(k) {
      const { w, E, put, light, shade, box, X, Y, ease, rnd, NIGHT, WARM } = k, inside = (folk, cat) => w.practice(0, { folk, cat }), flick = i => 1 + (k.still ? 0 : .05 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3)), now = () => k.still ? 0 : w.time;
      const slab = (x, y, z, a, b, r, c, o = 1) => E.fx(0, X(x), Y(y), z, a, b, r, 0, c, o, false), disc = (x, y, z, r, c, o = 1, flat = 1) => { for (let q = -r + .5; q < r; q++) box(x, y + q * flat, z, Math.round(Math.sqrt(r * r - q * q)), .5, c, o); };
      /* a ribbon across the back of a seat, tied where whoever it's for will see it */
      const bow = (x, y, z, n) => { box(x, y - 2, z, 11.5 * n, 2.5 * n, CORAL, 1); box(x, y - .5, z + 1, 11.5 * n, .5, [1, .72, .66], 1); for (const d of [-1, 1]) { slab(x + d * 5 * n, y + .5, z + 2, 4 * n, 2.5 * n, d * .45, CORAL); slab(x + d * 5 * n, y + 1, z + 3, 2 * n, .8 * n, d * .45, [.66, .2, .28]); slab(x + d * 3 * n, y - 7 * n, z + 2, 1.2 * n, 4 * n, -d * .3, CORAL); } box(x, y, z + 4, 1.5 * n, 1.8 * n, [1, .72, .66], 1); };
      const boss = looks.of('ringmaster'), show = (n, x, o) => { put('ringmaster', n, x, 0, 20, { map: boss.map, ...o }); shade(x, 0, 20, 24); }, sweet = (f, x, y, z, o) => put('sweetling', f, x, y, z, { map: boss.map, bias: .06, ...o });
      /* the big tent, from the back of the seats. on(j): how lit the lamps of row j are. spot: where the light that follows him is, and how strong */
      const tent = (on, spot, o, seats = 1) => {
        const all = [0, 1, 2, 3, 4, 5, 6, 7].reduce((a, j) => a + on(j), 0) / 8, dim = c => c.map(v => v * (.42 + .58 * all)); box(0, 120, -210, 360, 260, dim(CLOTH), 1);
        for (let i = -9; i < 10; i++) for (let q = 0; q < 5; q++) { const y = 26 + q * 52, u = 1 - y / 430, x = i * 38 * u, a = Math.atan(i * 38 / 430); slab(x, y, -200 + q * .1, 9.6 * u / Math.cos(a), 28 / Math.cos(a), -a, dim(i % 2 ? [.62, .46, .42] : [.5, .13, .21]), 1); }
        /* a hem of scallops where the roof begins, and the poles */ for (let i = -11; i < 12; i++) { const c = dim(i % 2 ? MILK : ROSE); box(i * 26, 138, -150, 13, 7, c, 1); for (let q = 0; q < 7; q++) box(i * 26, 131 - q, -150, Math.round(Math.sqrt(1 - (q / 7) ** 2) * 13), .5, c, 1); box(i * 26, 144.5, -149, 13, .5, dim(C.gold), 1); }
        for (const x of [-128, 128]) { box(x, 90, -120, 5, 220, dim(WOOD[1]), 1); for (let q = 0; q < 14; q++) slab(x, 2 + q * 16, -119, 5.5, 2.5, .5, dim(q % 2 ? MILK : ROSE), 1); box(x - 3.5, 90, -118, .5, 220, dim([1, .8, .7]), .5); }
        /* eight rows of lamps, and every one of them is somebody's job */ for (let j = 0; j < 8; j++) { const n = 9, y0 = [122, 156, 112, 178, 100, 200, 90, 222][j], half = [104, 150, 150, 120, 210, 92, 240, 64][j], v = on(j); for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1, x = u * half, y = y0 + u * u * 14; box(x, y + 2.5, -100, 1, 1.5, DARKER, 1); box(x, y, -99, 1.5, 2, v > .05 ? LIT : [.2, .16, .24], 1); if (v > .05) E.fx(1, X(x), Y(y), -98, 11, 11, 0, 0, i % 2 ? C.gold : CORAL, .5 * v * flick(i + j * 3), true); } }
        /* the ring: sawdust, and a curb in two colors */ for (let q = 0; q < 22; q++) { const u = (q - 11) / 11; box(0, -4 - q, -40 + q, Math.round(178 * Math.sqrt(1 - u * u * .92)), .5, dim(q % 5 === 3 ? [.74, .5, .34] : SAW), 1); } box(0, -2 + 4, -60, 360, 5, dim([.2, .1, .16]), 1);
        for (let i = 0; i < 25; i++) { const a = PI + i / 24 * PI, x = Math.cos(a) * 182, y = -15 + Math.sin(a) * 14; box(x, y - 3, 60 - Math.sin(a) * 10, 12, 5, DARKER, 1); box(x, y - 3, 61 - Math.sin(a) * 10, 11.5, 4, dim(i % 2 ? MILK : ROSE), 1); box(x, y + .5, 62 - Math.sin(a) * 10, 11.5, .5, dim([1, .9, .8]), 1); } box(0, -140, 58, 400, 106, [.09, .04, .11], 1);
        /* row after row, seen from behind, and nobody in any of them */ if (seats) for (let r = 0; r < 4; r++) for (let i = -8; i < 9; i++) { const x = i * 27 + (r % 2 ? 13.5 : 0), y = -50 - r * 25, z = 100 + r * 6, c = dim(SEATS[r]), kept = r === 0 && i === 1; box(x, y - 14, z, 12, 22, DARKER, 1); box(x, y - 14, z + 1, 11, 21, c, 1); box(x, y + 8, z + 1, 9, 1.5, c, 1); box(x, y + 9.5, z + 2, 8, .5, c.map(v => v * 1.8), 1); if (!kept) continue;
          bow(x, y, z + 3, 1); }
        /* and the light that follows him */ if (o > 0) { const [sx, sy] = [-70, 270]; for (let j = 0; j < 12; j++) { const q = (j + .5) / 12; E.fx(1, X(lerp(sx, spot, q)), Y(lerp(sy, 10, q)), -20, 7 + q * 40, 26, Math.atan2(spot - sx, sy) * -1, 0, [1, .9, .66], .1 * o, true); } E.fx(1, X(spot), Y(-7), 6, 60, 13, 0, 0, [1, .9, .66], .55 * o, true); light(spot, 76, 90, 130, .95 * o, [1.5, 1.3, .95], .1); }
        for (const [x, y, r] of [[-120, 130, 150], [0, 150, 170], [120, 130, 150]]) if (all > .02) light(x, y, 40, r, .55 * all * flick(x), WARM, .1); if (all > .02) for (const x of [-90, 90]) light(x, -40, 130, 120, .4 * all, WARM, .03);
        return { ...NIGHT, amb: [.09 + .17 * all, .1, 0, 0], moon: [0, 1, .2, .05 + .1 * all], fog: [-1000, 1, 0, 0], bg0: [.05, .02, .08], bg1: [.05, .02, .08], vig: .6 };
      };
      const lamp = (x, o = .4) => light(x + 14, 46, 96, 100, o, [1.25, 1.1, .85], .05);      // the one on Timmy's head
      return {
        tent(t, i) {
          if (!i) {      // a bow, to nobody. The clapping starts by itself
            const n = k.still ? 1 : t < .6 ? 0 : Math.min(2, Math.floor((t - .6) * 5)), env = tent(() => 1, 26, .8); show(33 + n, 26, { sy: 1 - (k.still ? 0 : .07 * Math.sin(clamp((t - 1.4) / 1.4, 0, 1) * PI)) }); return { who: 30, cam: [lerp(0, 16, ease(0, 4, t)), lerp(52, 34, ease(0, 4, t)), lerp(222, 204, ease(0, 4, t))], env };
          }
          const p = t - .7, first = p > 0 || k.still, hit = k.still ? .5 : GAPPED.reduce((a, s) => p > s ? Math.max(a, Math.exp(-(p - s) * 2)) : a, 0), env = tent(j => first ? .72 + .28 * hit * (j % 2 ? 1 : .6) : 1, 26, .8);
          show(k.still || p > .5 ? 24 : 26 + Math.floor(t * 10) % 4, 26 + (!k.still && p > .5 && p < .9 ? Math.sin(t * 50) : 0)); k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -74, 0, 40); lamp(-74);
          /* in under the canvas on the left, one at a time, and round his hat */ GAPPED.forEach((s, n) => { const q = k.still ? .35 + n * .13 : (p - s) / 3.4; if (q <= 0 || q >= 1) return; const x = lerp(-150, 34 + n * 5, q ** .8) + Math.sin(q * 7 + n) * 5, y = lerp(18, 128, q) + Math.sin(q * 11 + n) * 6; note(k, x, y, 120, n % 2, Math.min(1, q * 7, (1 - q) * 4)); });
          const c = ease(.6, 5, t); return { who: lerp(-20, 26, c), cam: [lerp(-34, 12, c), lerp(52, 62, c), lerp(180, 164, c)], env };
        },
        chair(t, i) {
          const env = inside([person(REGULARS.pip, 46, 50, 'lie', 0, { y: 3 + (i === 2 && t < 1.8 && !k.still ? Math.abs(Math.sin(t * 9)) * 1.4 : 0) }), tim(32, 69, i === 1 ? 'work' : 'idle', i === 1 ? 2 : 1)], BED), [x, y] = look(42, 16, 56); return { who: x, cam: [x, y, lerp(126, 98, (i - 1 + clamp(t / 5, 0, 1)) / 3)], env };
        },
        /* the lamps from .2, the last at 2.8; the ribbon at 4.2, the mask off at 4.5 and down at 5.2, and then all of it comes down */
        dark(t) {
          const p = k.still ? 9 : t - .2, env = tent(j => p > DARKENED[j] ? Math.max(0, 1 - (p - DARKENED[j]) * 7) : .72, 26, k.still ? 1 : lerp(.8, 1.1, ease(2.4, 3.2, t))), off = t > 4.5, fall = k.still ? 0 : ease(6.1, 7.3, t, 'in');
          if (off) { const d = t > 5.2 || k.still; show(d ? 41 + clamp(Math.floor((t - 5.2) * 3), 0, 3) : 9 + Math.floor(now() * 4) % 5, 26, { sy: 1 - fall * .55, sx: 1 + fall * .1 }); } else show(k.still ? 9 : t > 3.4 ? 5 : 24, 26);
          k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -74, 0, 40); lamp(-74, .5); const c = ease(2.6, 5, t); return { who: lerp(0, 26, c), cam: [lerp(0, 20, c), lerp(66, 78, c) - fall * 24, lerp(190, 128, c)], env };
        },
        /* what was in there. It says it at 1.5 */
        small(t) {
          const env = tent(() => 0, 8, 1.05), say = !k.still && t > 1.5 && t < 2.5, up = say ? Math.abs(Math.sin((t - 1.5) * 9)) * 1.5 : 0, X0 = 46;
          /* two stilts with trousers sewn on, a coat, and a hat with nobody under it */ for (const [x, r] of [[X0 + 8, 1.2], [X0 + 16, 1.38]]) { slab(x, 6 + r * 3, 8, 30, 1.6, r - 1.2 + .08, DARKER); slab(x, 6 + r * 3, 9, 29, 1, r - 1.2 + .08, WOOD[3]); for (let q = 0; q < 6; q++) slab(x - 8 + q * 5, 6 + r * 3 - (q * 5 - 8) * .08, 10, 1.6, 2.6, .08, q % 2 ? MILK : [.36, .3, .54]); }
          for (const n of [1, 0]) for (let q = 0; q < 17; q++) box(X0 + Math.sin(q * .8) * 1.5, q + .5, 15 - n, Math.round(29 * Math.sqrt(1 - (q / 17) ** 1.7)) + n, .5 + n * .5, n ? DARKER : q % 6 === 4 ? [.62, .15, .22] : [.86, .28, .26], 1); for (const [x, y] of [[-14, 7], [-5, 10], [5, 9]]) { box(X0 + x, y, 17, 1.5, 1.5, C.gold, 1); box(X0 + x - .5, y + .5, 18, .5, .5, [1, .98, .8], 1); } for (let q = 0; q < 6; q++) slab(X0 - 20 + q * 8, 2 + q % 2 * 1.5, 16, 4, .7, q % 2 ? .3 : -.2, C.gold, .9);
          box(X0 + 4, 18, 18, 17, 2, DARKER, 1); box(X0 + 4, 18.5, 19, 16, 1, [.42, .16, .3], 1); box(X0 + 4, 29, 18, 11, 10, DARKER, 1); box(X0 + 4, 29, 19, 10, 9, [.34, .12, .26], 1); box(X0 + 4, 23, 20, 10, 2, C.gold, 1); box(X0 - 3, 30, 20, 1, 7, [.62, .28, .44], 1); box(X0 + 4, 38, 20, 10, .5, [.62, .28, .44], 1);
          /* the mask, leaning on it. It's still smiling */ const m = 24, h = 10.5; disc(m, h, 30, 11, DARKER); disc(m, h, 31, 10, [.96, .76, .36]); disc(m, h, 32, 8, [1, .96, .86]); for (const d of [-1, 1]) { for (let q = -2; q < 3; q++) box(m + d * 3.5, h + 1.5 + q, 33, q % 2 ? 2 : Math.abs(q) > 1 ? 1 : 2.5, .5, DARKER, 1); box(m + d * 3.5 + 1, h + 2.5, 34, .5, .5, C.white, 1); slab(m + d * 11.5, h - 5, 30, 1, 4.5, d * .5, CORAL); } for (let q = -5; q < 6; q++) box(m + q, h - 5 + Math.round(q * q * .12), 33, .5, 1, [.7, .2, .28], 1);
          sweet(k.still ? 0 : say ? 1 + Math.floor(t * 8) % 2 : Math.floor(now() * 1.8) % 4, -4, up, 40); shade(-4, 0, 40, 15); if (!k.still) for (let n = 0; n < 5; n++) { const q = (now() * .4 + n * .23) % 1; E.fx(2, X(-4 + (rnd(n) - .5) * 24), Y(6 + rnd(n + 5) * 26), 50, 3 * Math.sin(q * PI), 3 * Math.sin(q * PI), 0, 0, C.white, .8, true); }
          k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -56, 0, 40); lamp(-56, .6); light(-4, 34, 90, 60, .5, [1.25, 1.1, .85], .05); light(X0, 40, 80, 70, .9, WARM, .04); light(24, 24, 80, 40, .4, WARM, .03);
          const c = ease(0, 3.6, t); return { who: 8, cam: [lerp(12, 5, c), lerp(36, 32, c), lerp(128, 112, c)], env };
        },
        /* outside again, with everybody there. The camera goes along the row at 2.6 */
        seat(t) {
          const at = w.land('fair'); at.reset(); at.well(3); at.film(null, false); at.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick });
          const x = 13, y = 12, nod = k.still ? 0 : Math.max(0, Math.sin(w.time * 1.5)) * .8; sweet(k.still ? 0 : Math.floor(now() * 1.3) % 4, x, y - nod, 40, { sx: -.8, sy: .8 });
          /* its blanket, which was over the arm of the chair */ for (let q = 0; q < 11; q++) { const a = 13 + q * .25; box(x, y + 9 - q, 46, a + 1, .5, DARKER, 1); box(x, y + 9 - q, 47, a, .5, q % 4 === 1 ? [1, .93, .8] : q % 4 === 3 ? [.96, .74, .4] : [.36, .62, .6], 1); } for (let q = -12; q < 13; q += 4) box(x + q, y - 3, 47, .5, 1.5, [1, .93, .8], 1);
          /* small, and above its card, which says KEPT */ for (const d of [-1, 1]) { for (let q = 0; q < 7; q++) box(-10 + d * (1.5 + q), 32.5, 48, .5, 1 + q * .5, q === 6 ? [.66, .2, .28] : CORAL, 1); for (let q = 0; q < 4; q++) box(-10 + d * (1 + q), 30.5 - q, 48, 1, .5, CORAL, 1); } box(-10, 32.5, 49, 1.5, 1.5, [1, .72, .66], 1);
          light(x, y + 16, 90, 62, .3 * flick(1), WARM, .05); k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, 62, 0, 60, { sx: -1 }); light(46, 46, 96, 90, .3, [1.25, 1.1, .85], .04);
          const c = k.still ? 1 : ease(2.6, 5.8, t), a = k.still ? 1 : ease(0, 2.4, t), env = at.env({ ...NIGHT, ray: [0, 0, 0, 0] }, 1, false); if (c > 0) { E.fx(1, X(-10), Y(17), 90, 20, 17, 0, 0, C.gold, .26 * c, true); light(-10, 30, 90, 50, .5 * c, WARM, .06); }
          return { who: lerp(18, -4, c), cam: [lerp(lerp(-20, 22, a), -2, c), lerp(lerp(76, 38, a), 28, c), lerp(lerp(226, 134, a), 100, c)], env };
        },
        /* the word goes up at 1.2, and the light reads them out from 2.6 */
        board(t) {
          const p = k.still ? 9 : t - 2.6, has = k.has || (() => false), up = t > 1.2 || k.still, n = READ.filter(s => p > s).length - 1, at = PINS[Math.max(0, n)], was = PINS[Math.max(0, n - 1)], go = n > 0 ? ease(READ[n], READ[n] + .3, p) : 1, sweep = n < 0 ? lerp(110, PINS[0][2], ease(-1.2, 0, p)) : lerp(was[2], at[2], go);
          desk({ w, E, put, light, stars: k.stars, lamp: k.lamp, box, X, Y, WARM, MOON: k.MOON, still: k.still, has: q => (q !== 'wrap:fair' || up) && has(q) }, k.still ? 0 : p > 6.4 ? lerp(sweep, 0, ease(6.4, 7.6, p)) : sweep, k.still ? .5 : ease(-1.2, 0, p) * .3, null);
          PINS.forEach(([, , x, y, a], j) => { const q = p - READ[j]; if (q <= 0 || !has('wrap:' + PINS[j][0])) return; const glow = .16 + .3 * Math.exp(-q * 1.6); E.fx(1, X(x), Y(y), -37, a + 8, 11, 0, 0, C.gold, glow * Math.min(1, q * 6), true); });
          put('catside', k.still || p > 0 && p < 6.4 ? 2 : Math.floor(t * 1.1) % 2, -34, 1, 80, { bias: .06 }); const c = ease(.6, 4, t); return { who: 0, cam: [lerp(10, 0, c), lerp(62, 74, c), lerp(166, 142, c)], env: { ...NIGHT, vig: .5 } };
        },
      };
    },
  };
};
