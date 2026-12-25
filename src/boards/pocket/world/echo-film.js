/* How the story ends there, and Act 2 with it. Echo Caverns: a riddle in four pieces, somebody who says good night first, Quill's last visit, the last note, the late show, and a board with a pin for every wrapper.
   ending.js says what a film is, and lends this one its tools; it's in the region's own script (regions/echo.js), so the second one isn't full of films */
'use strict';
const { PI, clamp, lerp, C } = require('./kit.js'), looks = require('./looks.js'), { REGULARS } = require('../data/town.js');
module.exports = ({ said, look, person, tim, BED, word, note, WORDS }) => {
  const LAID = [[48, 3, .06], [40, 4, .05], [26, -30, .1]], CALLIOPE = [.7, 2, 2.65, 4.55, 5.2];      // where each piece of him came to rest (world/echo.js GONE); when each of the five is heard (tools/pocket/music/fx.py calliope)
  const TUCKED = [['echo', -80, 0, 0], ['crack', -58, 2, 0], ['nerve', 116, 1, 0], ['bats', -18, 3, 92]], DARKER = [.04, .04, .1], PAPER = [.96, .93, .86], PEN = [.33, .29, .47], CORAL = [.93, .42, .42], WOOD = [[.16, .09, .13], [.27, .15, .17], [.42, .25, .2], [.6, .38, .27]], ROWS = [WORDS.slice(0, 3), WORDS.slice(3, 6), WORDS.slice(6)];
  return {
    song: 'story', heard: { bed: null, chair: 'funny', note: 'sad', air: 'uneasy', pin: null, board: null }, air: { bed: 'echo', chair: 'practice', note: 'echo', air: null, pin: 'echo', board: null },
    turns: { bed: ['burrow', 'echo', 'opening'], chair: ['rooms', 'people', 'decor'], note: ['burrow', 'echo', 'opening'], air: ['echo', 'opening'], pin: ['burrow', 'echo', 'opening'], board: ['echo', 'opening'] }, wide: { bed: 250, pin: 250 },
    beats: [
      { s: 'bed', ms: 4600, fx: [[1.2, 'snore']], alt: 'Echo Caverns by night, with every candle lit. Old Wisdom has gone to bed, in four pieces, and each piece has a blanket of its own. Small germs are tucking him in. Timmy is there too.' },
      { s: 'bed', who: 'Old Wisdom', say: 'What comes in four, and is lying down?', ms: 4100 },
      { s: 'bed', who: 'Timmy', say: 'You.', ms: 2300 },
      { s: 'bed', who: 'The dark', say: 'Good night.', ms: 4300, fx: [[.4, 'answered']] },
      { s: 'bed', who: 'Timmy', say: 'Good night.', ms: 2700 },
      said('echo', 0, 5600, { alt: 'The practice, in the evening. Professor Quill is in the chair, and Timmy is beside him.' }), said('echo', 1, 4300),
      { s: 'note', who: 'Timmy', say: '“I can’t come tomorrow. I’m sorry. It wasn’t you.”', ms: 5600, fx: [[.4, 'page']], alt: 'The note that was under Old Wisdom. It has been folded in four. It’s signed A.L., and this time nobody else has signed it.' },
      { ...said('echo', 4, 5400), s: 'air', fx: [[.2, 'light']], alt: 'Quill’s little studio at night. The lamp over the door says he’s on the air. He has headphones on, and all the posters behind him are of endings.' },
      { s: 'pin', ms: 5200, still: 1.9, fx: [[1.1, 'page']], alt: 'In the caverns, Timmy has pinned the note up again, low down on a stone. He puts it straight. Then he shakes his head.' },
      { s: 'board', ms: 9200, still: 6.4, fx: [[1, 'calliope']], alt: 'The front desk, late. There’s a board on the wall with a pin for each candy wrapper, and some pins have nothing on them yet. By itself, very quietly, the radio plays five notes, backward. The orange cat looks up.' },
    ],
    sets(k) {
      const { w, E, put, light, shade, box, X, Y, ease, stars, lamp, NIGHT, WARM, MOON } = k, has = k.has || (() => false), inside = (folk, cat) => w.practice(0, { folk, cat }), flick = i => 1 + (k.still ? 0 : .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3));
      const land = () => { const at = w.land('echo'); at.reset(); at.well(3); at.film(null, true); at.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick }); return at.env({ ...NIGHT, ray: [0, 0, 0, 0] }, 1, false); };
      const disc = (x, y, z, r, c) => { for (let q = -r + .5; q < r; q++) box(x, y + q, z, Math.round(Math.sqrt(r * r - q * q)), .5, c, 1); }, slab = (x, y, z, a, b, r, c, o = 1) => E.fx(0, X(x), Y(y), z, a, b, r, 0, c, o, false);
      /* Old Wisdom, asleep, wherever he is: his face, the three pieces behind it, and a blanket for each */
      const QUILT = [[.42, .3, .5], [.34, .4, .64], [.62, .56, .72], [.5, .28, .42]], quilt = (x, z, half, h, n) => { for (let q = -half; q < half; q += 4) { const u = (q + 2) / half, up = Math.round(h * Math.sqrt(Math.max(0, 1 - u * u * .85))), col = Math.floor((q + half) / 12); for (let r = 0; r < up; r += 12) { const tall = Math.min(12, up - r) / 2; box(x + q + 2, r + tall, z, 2, tall, QUILT[(col + r / 12 * 2 + n) % 4], 1); box(x + q + 2, r + .5, z + 1, 2, .5, [.24, .18, .34], .6); } if ((q + half) % 12 === 0) box(x + q + .5, up / 2, z + 1, .5, up / 2, [.24, .18, .34], .6); box(x + q + 2, up + 1, z + 1, 2, 1.5, [.93, .89, .86], 1); } };
      const flame = (x, y, z) => { box(x, y, z, 1.5, 2.5, [1, .62, .24], 1); box(x, y + 3, z, .5, 1.5, [1, .74, .36], 1); box(x, y - .5, z + 1, .5, 1.5, [1, .97, .8], 1); E.fx(1, X(x), Y(y), z + 2, 12, 13, 0, 0, C.gold, .32 * flick(x), true); };
      const asleep = (h, f = 'gblink') => {
        const L = looks.of('wisdom'), breath = p => k.still ? 0 : Math.sin(w.time * 1.2 + p) * .014, a = E.SPR.wisdom.a[f]; LAID.forEach(([dx, dy, r], n) => { put('wparts', n * 4, h + dx, dy - 3, -4 - n * 5, { rot: r, map: L.map, sy: 1 + breath(n + 1), bias: -.05 }); });
        put('wisdom', a[0], h, 0, 20, { map: L.map, sy: 1 + breath(0), sx: 1 - breath(0) * .5 }); shade(h, 0, 20, 70); quilt(h - 12, 79, 44, 26, 0); quilt(h + 66, 78, 24, 20, 2);
      };
      /* a note as the caverns have it: small, tidy, and with a pin in it. r: how crooked */
      const pinned = (x, y, z, r) => { const c = Math.cos(r), n = Math.sin(r), at = (dx, dy, a, b, col, q) => slab(x + dx * c + dy * n, y + dy * c - dx * n, z + q, a, b, r, col); at(.8, -.8, 8, 6.5, DARKER, 0); at(0, 0, 8, 6.5, PAPER, 1); for (const [dy, a] of [[3, 5], [.6, 5.5], [-1.8, 4]]) at(a - 6, dy, a, .5, PEN, 2); at(4, -4.4, 2, .5, PEN, 2); at(0, 5.6, 1.5, 1.5, CORAL, 3); };
      return {
        bed(t, i) {
          const env = land(); asleep(36, i === 1 ? 'gidle' : 'gblink');
          TUCKED.forEach(([id, x, p, y]) => { const G = looks.of(id), up = i === 3 && t > .5 && t < 2.4; put(G.small, k.still ? 0 : Math.floor(w.time * (y ? 9 : up ? 7 : 2) + p) % 4, x, y && !k.still ? y + Math.round(Math.sin(w.time * 1.7) * 3) : y, 84 + p, { map: G.map, bias: .06, sx: x > 36 ? 1 : -1 }); if (!y) shade(x, 0, 84 + p, 11); });
          /* it comes from the far end, where nobody has walked to, and it gets here before he has said it */
          if (i === 3) for (let n = 0; n < 5; n++) { const q = (t - .4 - n * .32) / 1.3; if (q > 0 && q < 1) E.fx(3, X(lerp(30, -30, q), lerp(.3, 1, q)), Y(lerp(62, 40, q), lerp(.35, 1, q)), lerp(-300, 100, q), 14 + q * 60, 14 + q * 60, 0, .25, [.75, .93, 1], .5 * Math.sin(q * PI), true); }
          k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -30, 0, 90, { sx: i > 2 ? -1 : 1 }); light(-14, 46, 96, 110, .3, [1.25, 1.1, .85], .04); light(40, 60, 90, 130, .3 * flick(2), WARM);
          const to = ease(0, .8, t), pan = i ? 1 : ease(.6, 3.8, t); return { who: i === 0 ? lerp(-54, 30, pan) : i === 1 ? 14 : i === 2 ? lerp(14, -16, to) : -34, cam: [lerp(0, 22, pan), i ? 56 : lerp(74, 56, pan), i ? 172 : lerp(214, 172, pan)], env };
        },
        chair(t, i) {
          const env = inside([person(REGULARS.quill, 46, 50, 'lie', 0, { y: 3 }), tim(32, 69, i === 5 ? 'work' : 'idle', 1)], BED), [x, y] = look(42, 16, 56); return { who: x, cam: [x, y, lerp(124, 98, (i - 5 + clamp(t / 6, 0, 1)) / 2)], env };
        },
        /* close up: a page folded in four, that somebody slept on for forty years */
        note(t) {
          box(0, 36, -60, 260, 200, [.22, .23, .4], 1); for (const [x, y, a, b, r, c] of [[-70, 70, 60, 34, .3, [.27, .28, .47]], [66, 90, 54, 26, -.35, [.26, .27, .46]], [74, 4, 50, 40, .5, [.18, .19, .34]], [-64, -4, 56, 24, -.2, [.19, .2, .36]]]) slab(x, y, -58, a, b, r, c); for (const [x, y, a, r] of [[-52, 40, 34, .9], [50, 44, 30, -1.1], [58, 74, 18, .3], [-44, 82, 22, -.4]]) { slab(x, y, -50, a, .6, r, [.12, .12, .24]); slab(x + 1, y - 1, -51, a, .6, r, [.36, .38, .6]); }
          const x = 0, y = 36; box(x + 1.5, y - 1.5, 18, 28, 30, DARKER, .6); box(x, y, 20, 28, 30, PAPER, 1); box(x, y - 29.5, 21, 28, .5, [.8, .74, .68], 1); box(x - 14, y + 15, 21, 14, 15, [1, .98, .93], .5); box(x + 14, y - 15, 21, 14, 15, [.86, .81, .74], .5); box(x, y, 22, 28, .5, [.78, .73, .68], 1); box(x, y, 22, .5, 30, [.78, .73, .68], 1);
          ['I CAN’T COME', 'TOMORROW.', 'I’M SORRY.', 'IT WASN’T', 'YOU.'].forEach((l, n) => word(k, l, -23.5, y + 26.5 - n * 7, 24, PEN)); word(k, 'A.L.', -4.5, y - 13.5, 24, PEN, 2);
          disc(-40, 4, 30, 5, [.86, .8, .72]); box(-40, 9, 31, 4, 4, [.96, .9, .82], 1); box(-40, 14, 32, .5, 1.5, [.2, .14, .2], 1); flame(-40, 18, 33); light(-38, 26, 70, 110, .95 * flick(1), WARM, .1);
          return { who: -5, cam: [-3, 36, lerp(106, 92, ease(0, 5, t))], env: { ...NIGHT, vig: .66 } };
        },
        /* the late show. The lamp comes on at .2 */
        air(t) {
          const on = t > .2 || k.still, talk = t < 3.6 && !k.still && Math.floor(t * 7) % 2; box(0, 60, -60, 300, 200, [.15, .12, .24], 1); for (let x = -280; x < 290; x += 14) box(x, 60, -59, .5, 200, [.11, .08, .18], 1); box(0, 24, -58, 300, 1, [.24, .19, .34], 1);
          /* how they all end: a ship, a moon with somebody's hat on it, two people and a road */
          for (const [x, y, c, n] of [[-62, 92, [.2, .36, .5], 0], [62, 92, [.44, .2, .34], 1], [104, 92, [.5, .34, .2], 2], [-104, 92, [.24, .4, .32], 3]]) { box(x + 1, y - 1, -57, 18, 25, DARKER, .6); box(x, y, -56, 18, 25, [.86, .8, .7], 1); box(x, y + 4, -55, 16, 19, c, 1); word(k, 'THE END', x - 13.5, y - 16.5, -54, PEN); const p = (dx, dy, a, b, q) => box(x + dx, y + dy, -53, a, b, q, 1); if (n === 0) { p(0, -9, 16, 6, [.12, .22, .36]); for (let q = 0; q < 5; q++) p(3, -4 + q, 5 + q, .5, [.9, .5, .4]); p(4, 5, 1, 5, [.95, .88, .7]); p(9, 13, 3, 3, C.gold); } if (n === 1) { disc(x, y + 7, -53, 8, [.95, .9, .72]); p(0, 16, 4, 1.5, [.2, .1, .2]); p(0, 15, 7, .5, [.2, .1, .2]); } if (n === 2) { for (let q = 0; q < 10; q++) p(0, -14 + q, 9 - q * .8, .5, [.86, .7, .44]); p(-3, 2, 1.5, 4, [.2, .1, .16]); p(3, 1, 1.5, 3, [.2, .1, .16]); disc(x, y + 14, -53, 4, [1, .8, .5]); } if (n === 3) { p(0, 3, 7, 14, [.16, .1, .16]); p(0, 3, 6, 13, [.96, .84, .5]); p(-4, 3, 4, 13, [.5, .3, .24]); p(-1, 2, .5, .5, C.gold); } }
          /* the lamp */ box(-10, 126, -50, 19, 8, [.1, .07, .13], 1); box(-10, 126, -49, 17.5, 6.5, on ? [.96, .3, .3] : [.3, .12, .16], 1); word(k, 'ON AIR', -21.5, 128.5, -48, on ? [1, .95, .88] : [.5, .3, .32]); if (on) { E.fx(1, X(-10), Y(126), -47, 44, 26, 0, 0, C.coral, .3, true); light(-10, 118, 10, 100, .4, [1.5, .5, .5], .05); }
          put('quill', talk ? 1 : t > 3.9 ? 3 : 0, -6, 42, 60);
          /* headphones, over all that hair */ for (let q = 0; q <= 40; q++) { const a = q / 40 * PI, x = Math.round(-4 + Math.cos(a) * 27), y = Math.round(50 + Math.sin(a) * 34); box(x, y, 90, 2, 2, [.1, .07, .13], 1); box(x, y + .5, 91, 1, 1, [.5, .5, .62], 1); } for (const d of [-1, 1]) { box(-4 + d * 27, 45, 92, 5.5, 9, [.1, .07, .13], 1); box(-4 + d * 27, 45, 93, 4.5, 8, [.72, .26, .3], 1); box(-4 + d * 28, 46, 94, 2, 5, [.93, .46, .44], 1); }
          /* what he says it into, and what he keeps on the desk */
          for (let q = 0; q < 22; q++) box(30 + q * 1.4, 22 - q * 2.2, 128, 1.5, 1.5, [.13, .1, .18], 1); disc(26, 27, 130, 8.5, [.1, .07, .13]); disc(26, 27, 131, 7.5, [.56, .56, .66]); for (let q = -6; q < 7; q += 2) box(26, 27 + q, 132, Math.round(Math.sqrt(49 - q * q)), .5, [.36, .36, .46], 1); disc(23, 30, 133, 2, [.84, .84, .92]); box(26, 27, 134, 8.5, 1.5, [.2, .16, .26], 1);
          box(0, -44, 120, 300, 44, WOOD[1], 1); box(0, 0, 121, 300, 1.5, WOOD[3], 1); box(0, -2, 121, 300, .5, WOOD[2], 1);
          for (const [x, y] of [[-44, 3], [-44, 7], [-42, 11]]) { box(x, y, 126, 13, 2, [.1, .08, .14], 1); box(x, y, 127, 12, 1.5, [.58, .6, .7], 1); box(x, y + .5, 128, 12, .5, [.82, .84, .92], 1); } light(-40, 70, 100, 130, .7 * flick(1), WARM, .05); light(60, 90, 40, 120, .3, MOON);
          return { who: -2, cam: [lerp(-2, 4, ease(0, 5, t)), lerp(68, 60, ease(0, 5, t)), lerp(162, 134, ease(0, 5, t))], env: NIGHT };
        },
        /* straight at 1.6 seconds, and then no, twice */
        pin(t) {
          const env = land(); E.fx(1, X(14, .8), Y(64, .95), 33, 74, 74, 0, 0, [.05, .06, .16], .95, false); E.fx(1, X(14, .8), Y(64, .95), 33, 60, 60, 0, 0, [.05, .06, .16], .8, false); const no = k.still ? 0 : t > 2.5 && t < 4 ? Math.sin((t - 2.5) * PI / .375) : 0; asleep(136); const S = [[.22, .24, .42], [.31, .34, .55], [.45, .5, .72]];
          for (let q = 0; q < 34; q++) { const a = Math.round(21 * Math.sqrt(1 - (q / 36) ** 3)); box(18, q + .5, 60, a + 1, .5, [.09, .09, .18], 1); box(18, q + .5, 61, a, .5, q > 30 ? S[2] : S[1], 1); box(18 + a * .7, q + .5, 62, a * .3, .5, S[0], 1); if (q % 5 < 3) box(18 - a + 2, q + .5, 62, 1.5, .5, S[2], 1); } for (const [x, y, a] of [[2, 27, 4], [30, 22, 3], [5, 5, 5], [29, 8, 4]]) { box(x, y, 63, a, .5, [.16, .17, .32], 1); box(x + 2, y - 1, 63, a - 2, .5, S[2], .7); }
          box(24, 37, 63, 2.5, 4, [.93, .87, .8], 1); flame(24, 45, 64); light(24, 40, 100, 56, .3 * flick(4), WARM, .03); pinned(17, 17, 66, k.still ? 0 : lerp(.3, 0, ease(1.1, 1.6, t)));
          const f = Math.abs(no) < .35 ? .7 : 1; k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, t > 1 && t < 1.7 && !k.still ? -21 : -25, 0, 84, { sx: (no < -.05 ? -1 : 1) * (no ? f : 1) }); light(-8, 46, 96, 100, .35, [1.25, 1.1, .85], .04);
          return { who: -11, cam: [lerp(6, 0, ease(0, 5, t)), lerp(44, 40, ease(0, 5, t)), lerp(132, 104, ease(0, 5, t))], env };
        },
        /* a pin for every word there'll be. The radio starts at 1 second, and it plays the thing backward */
        board(t) {
          const p = t - 1, now = k.still ? 0 : w.time; stars(.8); put('harbor', 0, 118, 40, -300, { bias: -.1, sx: .6, sy: .6 }, .7); lamp(150, 92, .7, .8);
          /* the wall, with its window */ for (const [x, y, a, b] of [[-140, 60, 210, 200], [270, 60, 110, 200], [115, -60, 45, 100], [115, 190, 45, 60]]) box(x, y, -60, a, b, [.2, .13, .26], 1); for (let x = -340; x < 380; x += 18) if (x < 70 || x > 160) box(x, 100, -59, .5, 160, [.17, .1, .22], 1); for (const x of [71, 115, 159]) box(x, 85, -57, 2, 46, WOOD[2], 1); for (const y of [41, 85, 129]) box(115, y, -56, 45, 1.5, WOOD[2], 1); box(115, 39, -55, 50, 2, WOOD[3], 1);
          /* the board */ box(1, 77, -52, 56, 35, DARKER, .5); box(0, 78, -50, 56, 35, WOOD[2], 1); box(0, 112.5, -49, 56, .5, WOOD[3], 1); box(0, 78, -48, 53, 32, [.62, .42, .3], 1); for (let q = 0; q < 60; q++) box(-51 + q * 37 % 103, 48 + q * 23 % 61, -47, .5, .5, q % 2 ? [.72, .52, .38] : [.5, .32, .24], 1);
          const sweep = k.still ? -16 : lerp(100, -16, ease(3.8, 7.4, t)), WIDE = l => l.length * 2 + 4; ROWS.forEach((row, n) => { const y = 98 - n * 20; let x = -row.reduce((a, [, l]) => a + WIDE(l) * 2 + 9, -9) / 2; for (const [r, l] of row) { const a = WIDE(l), c = x + a; x += a * 2 + 9; if (has('wrap:' + r)) { for (const d of [-1, 1]) for (let q = 0; q < 4; q++) box(c + d * (a + 1 + q), y, -44, .5, 1.5 + q, q % 2 ? [.93, .56, .54] : [1, .96, .88], 1); box(c + 1, y - 1, -45, a, 5.5, DARKER, .4); box(c, y, -44, a, 5.5, [1, .96, .88], 1); for (const e of [-1, 1]) { box(c, y + e * 5, -43, a, .5, [.93, .56, .54], 1); } word(k, l.toUpperCase(), Math.round(c - l.length * 2) + .5, y + 2.5, -42, [.36, .16, .26]); } const p = Math.round(c); if (!has('wrap:' + r)) for (const d of [-1, 1]) { for (let q = -a; q < a; q += 4) box(p + q + 1, y + d * 5, -45, 1, .5, [.86, .66, .5], 1); box(p + d * a, y, -45, .5, 2, [.86, .66, .5], 1); } disc(p + 1, y + 6.5, -41, 1.5, DARKER); disc(p, y + 7.5, -40, 2, CORAL); box(p - .5, y + 8, -39, .5, .5, [1, .9, .86], 1); } });
          /* the clock, at ten past four, as ever; and two bowls, both washed */ disc(-100, 96, -50, 15, WOOD[1]); disc(-100, 96, -49, 13.5, WOOD[3]); disc(-100, 96, -48, 12, [.95, .92, .84]); for (let q = 0; q < 12; q++) box(-100 + Math.round(Math.sin(q * PI / 6) * 10), 96 + Math.round(Math.cos(q * PI / 6) * 10), -47, .5, .5, PEN, 1); for (const [ang, l] of [[2.18, 6], [PI / 3, 9]]) for (let d = 0; d <= l; d++) box(-100 + Math.round(Math.sin(ang) * d), 96 + Math.round(Math.cos(ang) * d), -46, .5, .5, PEN, 1);
          for (const x of [-98, -80]) for (let q = 0; q < 8; q++) box(x, 2 + q, 70, [4, 4, 5, 6, 6, 7, 7, 7][q], .5, q > 6 ? [.8, .88, .95] : q === 4 ? [.93, .93, .98] : [.36, .5, .7], 1);
          /* the counter, and the radio on it. Its dial comes up with each note */
          box(0, -42, 60, 400, 42, WOOD[1], 1); box(0, 0, 61, 400, 2, WOOD[3], 1); box(0, -3, 61, 400, 1, WOOD[2], 1);
          const heard = CALLIOPE.reduce((a, s) => p > s ? Math.max(a, Math.exp(-(p - s) * 1.6)) : a, 0), rx = -26; box(rx, 17, 64, 24, 15, [.2, .09, .12], 1); box(rx, 17, 65, 23, 14, [.52, .26, .2], 1); box(rx, 30.5, 66, 23, .5, [.76, .44, .3], 1); box(rx - 8, 16, 67, 12, 10, [.24, .13, .15], 1); for (let q = -8; q < 9; q += 3) box(rx - 8, 16 + q, 68, 12, .5, [.7, .5, .34], 1); const glow = p > 0 || k.still ? .35 + .65 * heard : .12; box(rx + 13, 20, 68, 7, 5, [glow, .76 * glow, .4 * glow], 1); box(rx + 10 + (k.still ? 3 : Math.sin(now * .7) * 2 + 2), 20, 69, .5, 4.5, CORAL, 1); for (const d of [9, 17]) disc(rx + d, 10, 68, 2.5, [.86, .68, .4]); for (const d of [-18, 18]) box(rx + d, 2, 66, 3, 1.5, [.2, .09, .12], 1); light(rx + 13, 22, 90, 70, .7 * glow, WARM, .22 * glow);
          CALLIOPE.forEach((s, n) => { const q = (p - s + .5) / 1.3; if (q > 0 && q < 1) note(k, lerp(rx - 46 + n * 3, rx - 10, q), lerp(44 + n % 2 * 5, 18, q * q), 130, n % 2, Math.min(1, q * 4, (1 - q) * 4)); });
          { const f = p < 2.8 ? 2 : k.still ? 0 : Math.floor(t * 1.1) % 2; put('catside', f, 33, 1, 80, { bias: .06, sx: -1 }); }
          light(0, 104, 30, 120, .55 * flick(2), WARM, .05); light(110, 90, 0, 90, .4, MOON); { const o = k.still ? 1 : ease(3.8, 5, t); E.fx(1, X(sweep), Y(78), -38, 34, 26, 0, 0, C.gold, .34 * o, true); light(sweep, 78, 10, 60, .7 * o, [1.4, 1.2, .8]); }
          const n = ease(4.6, 8.8, t); return { who: 0, cam: [lerp(6, -4, ease(0, 5, t)), lerp(58, 72, n), lerp(lerp(166, 150, ease(0, 4, t)), 108, n)], env: { ...NIGHT, vig: .5 } };
        },
      };
    },
  };
};
