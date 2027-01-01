/* How the story ends there. Papilla Meadows: somebody after his bath, a mushroom that has waited a long time, Fern's last visit, and the attic across the street.
   ending.js says what a film is, and lends this one its tools; it's in the region's own script (regions/papilla.js), so the second one isn't full of films */
'use strict';
const { PI, clamp, lerp, C } = require('./kit.js'), looks = require('./looks.js'), { REGULARS } = require('../data/town.js');
module.exports = ({ said, look, person, tim, BED, note }) => {
  const TOWELS = [['candida', -34, 0, [1, .96, .86]], ['fever', 44, 2, [.98, .72, .56]], ['lacework', 68, 1, [.82, .76, .95]]], CLEAN = [[15, 2], [16, 72], [17, 20]], JOINED = [[.05, 0], [.88, 5], [1.71, 7], [3.24, 12], [4.07, 9]];      // when each of the five is hummed, and how high (tools/pocket/music/fx.py meadowhum)
  return {
    song: 'story', heard: { bath: null, hum: null, chair: 'funny', glass: 'uneasy', attic: 'sad' }, air: { bath: 'papilla', hum: 'papilla', chair: 'practice', glass: null, attic: null },
    turns: { bath: ['burrow', 'papilla', 'opening'], hum: ['burrow', 'papilla', 'opening'], chair: ['rooms', 'people', 'decor'], glass: ['papilla', 'opening'], attic: ['papilla', 'opening'] }, wide: { bath: 250, hum: 250 },
    beats: [
      { s: 'bath', ms: 5000, fx: [[.5, 'splash'], [1.9, 'shaggy']], alt: 'Papilla Meadows by moonlight, with every lamp lit. Old Shaggy has had a bath. He’s pale, and very fluffy, and there are bubbles. Three small germs have towels. Timmy has the brush.' },
      { s: 'bath', who: 'Timmy', say: 'How’s that?', ms: 2400 },
      { s: 'bath', who: 'Old Shaggy', say: 'I can see my feet. Hello, feet.', ms: 3700 },
      { s: 'hum', ms: 7500, still: 4.6, fx: [[.4, 'meadowhum']], alt: 'The tall mushroom hums five notes, and one after another the whole meadow joins in. Under it there’s a bench with two seats, one of them very small. Nobody’s sitting there.' },
      { s: 'hum', who: 'Timmy', say: 'It’s waiting for somebody.', ms: 3300 },
      said('papilla', 0, 5600, { alt: 'The practice, in the evening. Fern is in the chair, and Timmy is beside her.' }), said('papilla', 1, 2500), said('papilla', 2, 4700),
      { ...said('papilla', 4, 4700), s: 'glass', still: 4, alt: 'Fern is in her glasshouse at night, with her plants. Through the glass there’s a tall dark house across the street, and one window lit, right at the top.' },
      { ...said('papilla', 5, 6200), s: 'attic', still: 3, fx: [[1.5, 'light']], alt: 'The attic window goes dark.' },
      { s: 'attic', ms: 6400, still: 5, fx: [[1.1, 'light'], [3.2, 'cat']], alt: 'It comes on again. An orange cat gets up on the sill, inside, as if it lived there.' },
    ],
    sets(k) {
      const { w, E, put, light, shade, box, X, Y, ease, stars, lamp, sky, falling, NIGHT, WARM, MOON } = k, inside = (folk, cat) => w.practice(0, { folk, cat }), flick = i => 1 + (k.still ? 0 : .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3));
      const land = () => { const at = w.land('papilla'); at.reset(); at.well(3); at.film(null, true); at.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick }); return at.env({ ...NIGHT, ray: [0, 0, 0, 0] }, 1, false); };
      /* everybody who was at the bath. h: where Old Shaggy is; a: how far they lean, to the music */
      const party = (h, a, busy) => {
        const L = looks.of('shaggy'), breath = k.still ? 0 : Math.sin(w.time * 1.3) * .012; put('shaggy', E.SPR.shaggy.a.gidle[0] + (k.still ? 0 : Math.floor(w.time * 2.4) % 4), h, 0, 40, { map: CLEAN, sx: 1.05 - breath * .5, sy: 1.02 + breath, rot: a * .02 }); shade(h, 0, 40, 66);
        TOWELS.forEach(([id, x, p, c], n) => { const G = looks.of(id), rub = busy && !k.still ? Math.sin(w.time * 9 + n * 2) : 0, at = h + x + a * 1.6 + rub * 1.4; put(G.small, k.still ? 0 : Math.floor(w.time * (busy ? 6 : 1.8) + p) % 4, at, 0, 90 + p, { map: G.map, bias: .06, sx: n ? 1 : -1 }); shade(at, 0, 90 + p, 11); if (busy) { const to = n ? -1 : 1, tx = Math.round(at + to * 13 + rub), ty = Math.round(18 + rub * 2); box(tx, ty, 100 + p, 5, 7, [.24, .12, .22], 1); box(tx, ty, 101 + p, 4, 6, c, 1); box(tx, ty - 4, 102 + p, 4, .5, [.85, .42, .46], 1); } });
        return L;
      };
      /* suds: on him, on the grass, and one or two on their way up */
      const suds = (h, t) => { for (let i = 0; i < 26; i++) { const a = i * 2.4, x = h + Math.cos(a) * (44 + i % 5 * 6), y = i % 3 ? i % 4 : 24 + i * 2.6, r = 2 + i % 3; E.fx(7, X(x), Y(y), 140, r, r, 0, 0, [.86, .94, 1], 1, false); E.fx(7, X(x) - r * .3, Y(y) - r * .3, 141, r * .4, r * .4, 0, 0, C.white, 1, false); } for (let i = 0; i < 9; i++) { const u = k.still ? i / 9 : (t * .16 + i * .37) % 1, x = h - 48 + i * 47 % 100 + Math.sin(u * 7 + i) * 6, y = 20 + u * 110, r = 2.5 + i % 3; E.fx(3, X(x), Y(y), 150, r, r, 0, .3, [.8, .95, 1], .9 * Math.min(1, (1 - u) * 4), false); E.fx(0, X(x) - r * .4, Y(y) - r * .4, 151, .5, .5, 0, 0, C.white, Math.min(1, (1 - u) * 4), false); } };
      /* the house across the street, all the way up. x, y: the middle of its attic window; s: how big; lit: 0 to 1; more: what's in the window */
      const WALL = [[.2, .17, .32], [.25, .21, .38], [.13, .1, .22]], ROOF = [[.12, .08, .19], [.2, .13, .27]], TRIM = [.46, .4, .56], house = (x, y, s, z, lit, more) => {
        const b = (dx, dy, dz, hw, hh, c, o = 1) => box(x + dx * s, y + dy * s, z + dz, hw * s, hh * s, c, o), half = d => Math.min(64, Math.max(0, (58 - d) * 1.05));
        const g = s < 1 ? 2 : 1; for (let q = -52; q < 58; q += g) b(0, q, 0, half(q) + 5, g * .55, ROOF[0]); b(0, -26, 1, 63, 25, WALL[0]); for (let q = -2; q < 52; q += g) b(0, q, 1, half(q) - 1, g * .55, WALL[0]); for (let q = -46; q < 50; q += 7) b(0, q, 1, half(q + 2) - 1, .5, WALL[2]); b(0, -122, 0, 64, 70, WALL[0]); for (let q = 0; q < 20; q++) b(0, -56 - q * 7, 1, 64, .5, WALL[2]);
        for (let q = -6; q < 58; q += g) for (const d of [-1, 1]) b(d * (half(q) + 3), q, 3, 2.5, g * .6, ROOF[1]); b(0, -52, 3, 69, 2, TRIM); b(0, -55, 3, 66, 1, WALL[2]); b(-34, 46, -2, 7, 24, WALL[2]); b(-34, 70, -1, 9, 2, ROOF[1]);
        /* the floors below: shutters to, every one of them */
        for (const q of [-38, 38]) { b(q, -92, 3, 15, 21, TRIM); b(q, -92, 4, 13.5, 19.5, [.17, .12, .25]); b(q, -92, 5, .5, 19.5, WALL[2]); for (let r = -17; r < 19; r += 4) b(q, -92 + r, 5, 12, .5, WALL[2]); }
        /* the window: round at the top, four panes, and curtains that have seen better days */
        const arch = d => d < 6 ? 15 : Math.sqrt(Math.max(0, 225 - (d - 6) ** 2)); const pane = [lerp(.06, 1, lit), lerp(.07, .76, lit), lerp(.17, .42, lit)]; b(0, -6, 4, 17.5, 12.5, TRIM); b(0, -6, 5, 15, 12.5, pane); for (let q = 7; q < 22; q += 1) { const r = arch(q); b(0, q, 4, r + 2.5, .55, TRIM); if (r > .5) b(0, q, 5, r, .55, pane); }
        if (lit > .1) E.fx(1, X(x), Y(y), z + 6, 30 * s, 32 * s, 0, 0, C.gold, .16 * lit, true); if (more) more(b); for (const d of [-1, 1]) for (let q = -18; q < 14; q += g) { const r = Math.min(arch(q), 15), wide = 4 + Math.abs(q + 4) * .14; b(d * (r - wide / 2), q, 9, wide / 2, g * .55, [lerp(.13, .8, lit), lerp(.1, .4, lit), lerp(.24, .36, lit)]); }
        b(0, 1, 10, .8, 20, TRIM); b(0, 1, 10, 15, .8, TRIM); b(0, -20, 11, 20, 2, TRIM); b(0, -18.5, 12, 20, .5, [.66, .58, .72]); if (lit > .1) light(x, y, z + 40, 90 * s, (more ? .3 : .7) * lit * flick(2), WARM, .06 * lit);
      };
      return {
        bath(t, i) {
          const env = land(); party(82, 0, true); suds(82, w.time); const rub = k.still ? 0 : Math.sin(w.time * 6) * (i === 1 ? 0 : 3); k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -8, 0, 84); light(8, 46, 96, 110, .3, [1.25, 1.1, .85], .04);
          /* the brush: a broom's worth of handle, and most of it is bristles */ { const bx = 14 + Math.round(rub), by = 30; for (let q = 0; q < 26; q++) box(bx - 13 + q, by - 13 + q * .5, 98, 1, 1, q % 6 < 1 ? [.6, .34, .24] : [.82, .5, .32], 1); box(bx + 15, by + 2, 99, 3, 8, [.3, .16, .2], 1); box(bx + 15, by + 2, 100, 2, 7, [.82, .5, .32], 1); for (let q = -6; q < 7; q += 2) box(bx + 20, by + 2 + q, 100, 3, .5, C.white, 1); }
          const to = ease(0, .8, t), pan = i ? 1 : ease(.6, 4, t); return { who: i === 0 ? lerp(4, 78, pan) : i === 1 ? lerp(78, 6, to) : lerp(6, 78, to), cam: [lerp(26, 42, pan), i ? 58 : lerp(76, 58, pan), i ? 172 : lerp(222, 172, pan)], env };
        },
        hum(t, i) {
          const env = land(), a = i === 3 ? t - .4 : 9, since = JOINED.filter(([s]) => a > s).length, sway = k.still ? 0 : Math.sin(w.time * 1.9) * (since > 3 ? 1 : 0); party(134, sway, false); k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -54, 0, 84); light(-40, 46, 96, 110, .3, [1.25, 1.1, .85], .04);
          /* each note goes out from the cap as a ring, and what has joined in by then sends one up of its own */
          JOINED.forEach(([s, up], n) => { const q = a - s; if (q < 0 || q > 3.4) return; const o = clamp((3.4 - q) * .7, 0, 1) * Math.min(1, q * 6); for (const d of [0, .28]) if (q > d) E.fx(3, X(6, .8), Y(86, .95), 32, 28 + (q - d) * 46, 15 + (q - d) * 28, 0, .3, [.75, .93, 1], .34 * (1 - (q - d) / 3.4), true); light(6, 84, 60, 110, .16 * Math.exp(-q * 1.4), [.7, 1.1, 1.4], .05); note(k, -30 + n * 17, 96 + up * 1.5 + q * 8, 130, n % 2, o); if (n > 1) note(k, 22 + n * 24, 34 + n * 5 + q * 8, 131, !(n % 2), o * .9); if (n > 2) note(k, -100 + n * 9, 24 + n * 4 + q * 8, 131, n % 2, o * .9); });
          /* and then it's somebody else's turn */
          const n = i === 3 ? ease(5.4, 7.4, t) : 1; return { who: lerp(6, -16, n), cam: [lerp(14, -4, n), lerp(74, 38, n), lerp(i === 3 ? lerp(172, 204, ease(0, 4, t)) : 204, 118, n)], env };
        },
        chair(t, i) {
          const env = inside([person(REGULARS.fern, 46, 50, 'lie', 0, { y: 3 }), tim(32, 69, i === 6 ? 'work' : 'idle', 1)], BED), [x, y] = look(42, 16, 56); return { who: x, cam: [x, y, lerp(128, 98, (i - 5 + clamp(t / 6, 0, 1)) / 3)], env };
        },
        /* her glasshouse, and what she can see from it */
        glass(t) {
          const s = sky(); stars(s.clear ? 1 : .6); put('harbor', 0, -150, 30, -300, { bias: -.1, sx: .6, sy: .6 }, .7); house(48, 104, .62, -120, 1); falling(s, -60);
          /* iron and glass: the frame, and a shine across a pane or two */
          const IR = [.16, .24, .26], IS = [.34, .48, .46]; for (let x = -260; x < 300; x += 52) { box(x, 80, -20, 2, 160, IR, 1); box(x - 1, 80, -19, .5, 160, IS, 1); } for (const y of [22, 88, 154, 220]) { box(20, y, -18, 300, 1.5, IR, 1); box(20, y + 1, -17, 300, .5, IS, 1); } for (const [x, y] of [[-78, 60], [-26, 126], [130, 58], [182, 124]]) for (let q = 0; q < 3; q++) for (let r = 0; r < 22 - q * 6; r++) box(x - 12 + r + q * 7, y - 14 + r * 1.2 - q * 4, -21, .5, .8, [.7, .88, .92], .22);
          /* the bench, and things that shouldn't grow in pots */
          const pot = (x, h, c) => { for (let q = 0; q < 14; q += 2) box(x, 8.5 + q, 70, 7 + q * .22, 1, q > 10 ? [.82, .44, .34] : [.64, .3, .28], 1); box(x - 4, 14, 71, 1, 5, [.9, .56, .44], 1); return [x, 22]; }, leaf = (x, y, a, l, c) => { for (let q = 0; q < l; q += 2) { const u = q / l; box(x + Math.cos(a) * q, y + Math.sin(a) * q - u * u * 7, 69, 1 + Math.sin(u * PI) * 2.6, 1.3, c[q % 6 ? 0 : 1], 1); } }, G1 = [[.2, .46, .36], [.36, .66, .46]], G2 = [[.3, .28, .52], [.56, .5, .78]], still = k.still ? 0 : Math.sin(w.time * .9) * .04;
          for (const [x, c] of [[-92, G1], [96, G2], [148, G1]]) { pot(x); for (let q = 0; q < 7; q++) leaf(x, 22, .35 + q * .41 + still, 24 + q * 7 % 13, c); } for (const [x, f, m] of [[-62, 5, 27], [122, 3, 52], [74, 6, 13]]) { pot(x); put('sprout', f, x, 27, 69, { map: [[27, m]] }); light(x, 40, 90, 46, .4 * flick(x), m === 13 ? [.7, 1.1, 1.4] : m === 52 ? [1.1, .9, 1.4] : WARM, .06); }
          const wave = t > 2.5, talk = !wave && !k.still && Math.floor(t * 7) % 2; put('fern', wave ? 8 : talk ? 1 : 2, -22, 42, 60);
          /* and the hand she doesn't wave with */ if (wave || k.still) { const up = k.still ? 1 : ease(2.5, 3, t), hx = 16 + (k.still ? 0 : Math.round(Math.sin(t * 8) * 3)), hy = lerp(-4, 48, up), O = [.2, .1, .2], S1 = [.74, .5, .38], S2 = [.88, .66, .5]; for (let q = 0; q < 5; q++) { const x = lerp(10, hx, q / 4), y = hy - 34 + q * 6; box(x, y, 130, 6, 3.5, O, 1); box(x, y, 131, 5, 3.5, [.2, .42, .24], 1); box(x - 2, y, 132, .5, 3, [.36, .6, .3], 1); } box(hx, hy - 6, 132, 6, 2, [.62, .54, .78], 1); box(hx, hy, 132, 6, 5, O, 1); for (let f = 0; f < 4; f++) { const l = [4, 5.5, 5, 3.5][f]; box(hx - 4.5 + f * 3, hy + 4 + l, 131, 1.8, l, O, 1); } box(hx - 7, hy + 1, 131, 2, 4, O, 1); box(hx, hy, 133, 5, 4, S1, 1); box(hx - 1, hy + 1, 134, 3.5, 2.5, S2, 1); for (let f = 0; f < 4; f++) { const l = [4, 5.5, 5, 3.5][f]; box(hx - 4.5 + f * 3, hy + 3 + l, 134, 1, l, f % 2 ? S2 : S1, 1); } box(hx - 7, hy + 1, 134, 1, 3, S2, 1); }
          box(20, -40, 139, 300, 45, [.16, .1, .17], 1); box(20, 4, 140, 300, 4, [.44, .28, .26], 1); box(20, 7.5, 141, 300, .5, [.72, .48, .38], 1); light(-60, 90, 90, 130, .7 * flick(1), WARM, .04); light(40, 110, 60, 110, .4, MOON); return { who: lerp(-14, 14, ease(2.2, 4, t)), cam: [lerp(-4, 26, ease(1.6, 4.4, t)), lerp(62, 68, ease(1.6, 4.4, t)), lerp(168, 150, ease(0, 4.6, t))], env: NIGHT };
        },
        /* it goes out at 1.5 seconds. In the next beat it's on again at 1.1, and there's a cat at 3.2 */
        attic(t, i) {
          const s = sky(), lit = i === 9 ? t < 1.5 ? 1 : 0 : t < 1.1 ? 0 : 1; stars(s.clear ? 1 : .6); put('harbor', 0, -110, -34, -300, { bias: -.1, sx: .7, sy: .7 }, .6);
          house(0, 60, 1, -40, lit, b => { if (i !== 10) return; const up = ease(3, 3.5, t); if (t < 3) return; const f = k.still ? 0 : (t * .9) % 4 > 3.6 ? 2 : Math.floor(t * 1.4) % 2; put('catside', f, 1, lerp(24, 40.5, up), -32, { sx: .5, sy: .5, bias: 0 }); });
          falling(s, -110); light(-90, 100, 60, 170, .5, MOON); const n = i === 9 ? ease(0, 6, t) * .5 : .5 + ease(0, 6, t) * .5; return { who: 0, cam: [lerp(-8, 0, n), lerp(54, 60, n), lerp(172, 92, n)], env: { ...NIGHT, vig: .5 } };
        },
      };
    },
  };
};
