/* How the story ends there. The Bridgeworks: who hums to Bruxa, the note by her pillow, Gus's last visit, two bowls, and the clock nobody came back for.
   ending.js says what a film is, and lends this one its tools; it's in the region's own script (regions/bridgeworks.js), so the second one isn't full of films */
'use strict';
const { PI, clamp, lerp, C } = require('./kit.js'), looks = require('./looks.js'), { STAFF, REGULARS } = require('../data/town.js');
module.exports = ({ said, look, person, tim, BED, word, note, ROSA, IRON }) => {
  const CHOIR = [['screw', -62, 0], ['overbite', -36, 2], ['elastic', -12, 1], ['dentures', 14, 3]], HUM = [[.05, 0], [.58, 5], [1.11, 7], [2.24, 12], [2.77, 9]];      // when each of the five notes is hummed, and how high (tools/pocket/music/fx.py hummed)
  const DARKER = [.05, .03, .1], mix3 = (a, b, q) => a.map((v, i) => lerp(v, b[i], q)), PAPER = [.97, .94, .85], PEN = [.33, .29, .47], CORAL = [.93, .42, .42], WOOD = [[.2, .11, .14], [.3, .17, .17], [.42, .25, .2], [.58, .37, .26]], BRASS = [[.5, .3, .16], [.86, .58, .24], [1, .83, .46], [1, .96, .78]];
  return {
    song: 'story', heard: { wharf: null, note: 'sad', chair: 'funny', desk: 'uneasy', shelf: null }, air: { wharf: 'bridgeworks', note: 'bridgeworks', chair: 'practice', desk: 'practice', shelf: null },
    turns: { wharf: ['burrow', 'bridgeworks', 'opening'], note: ['burrow', 'bridgeworks', 'opening'], chair: ['rooms', 'people', 'decor'], desk: ['rooms', 'people', 'decor'], shelf: ['bridgeworks', 'opening'] }, wide: { wharf: 250 },
    beats: [
      { s: 'wharf', ms: 5400, still: 2.4, fx: [[.7, 'hummed']], alt: 'The Bridgeworks, with the sun going down and every lamp lit. Bruxa is fast asleep at the end of the wharf, and she isn’t grinding. Four small germs are humming to her. Timmy is listening.' },
      { s: 'wharf', who: 'Timmy', say: 'Who taught you that?', ms: 2900 },
      { s: 'wharf', who: 'All four', say: 'Two people. One of them was tiny.', ms: 3800 },
      { s: 'note', who: 'Timmy', say: '“Sleeps badly. We hum to her, and it helps.”', ms: 5200, fx: [[.4, 'page']], alt: 'A note is pinned to her pillow, in tidy handwriting. It’s signed A.L., with a very small S.' },
      said('bridgeworks', 0, 5400, { alt: 'The practice, in the evening. Gus is in the chair, and Timmy is beside him.' }), said('bridgeworks', 1, 3900), said('bridgeworks', 4, 5400),
      { s: 'desk', ms: 3400, still: .6, fx: [[1, 'page'], [2.3, 'page']], alt: 'The front desk, late. Rosa has two clean soup bowls on the counter. She puts one in her bag, and then the other.' },
      { s: 'desk', who: 'Timmy', say: 'That’s two bowls.', ms: 2700 },
      { s: 'desk', who: 'Rosa', say: 'I’m a hungry woman, Doctor.', ms: 3400 },
      { ...said('bridgeworks', 5, 5200), s: 'shelf', alt: 'Gus’s workshop, at night. There are clocks all along a shelf. One of them has an old label tied to it.' },
      { s: 'shelf', ms: 8200, still: 6, fx: [[.4, 'wound']], alt: 'He winds it, three turns, and it starts to tick. The label says: Runs slow. Good company, though. It’s the handwriting from the notes, and there’s a very small S in the corner.' },
    ],
    sets(k) {
      const { w, E, put, light, shade, box, X, Y, ease, now, lamp, stars, NIGHT, WARM, MOON } = k, inside = (folk, cat) => w.practice(0, { folk, cat }), flick = i => 1 + (k.still ? 0 : .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3));
      /* round things, a row at a time, so their edges are as square as everything else's */
      const disc = (x, y, z, r, c) => { for (let q = -r + .5; q < r; q++) box(x, y + q, z, Math.round(Math.sqrt(r * r - q * q)), .5, c, 1); };
      /* a piece of paper with writing on it, and the tiny S in its corner */
      const paper = (x, y, z, a, b, lines) => { box(x + 1, y - 1, z - 1, a, b, DARKER, .5); box(x, y, z, a, b, PAPER, 1); box(x, y - b + .5, z, a, .5, [.8, .74, .68], 1); lines.forEach((l, i) => word(k, l, Math.round(x - a) + 4.5, Math.round(y + b) - 5.5 - i * 7, z + 1, PEN)); word(k, 'S', Math.round(x + a) - 6.5, Math.round(y - b) + 7.5, z + 1, CORAL); };
      return {
        wharf(t, i) {
          const at = w.land('bridgeworks'); at.reset(); at.well(3); at.film(null, true); at.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick }); const env = at.env({ ...NIGHT, ray: [0, 0, 0, 0] }, 1, false), L = looks.of('bruxa'), hum = i ? 9 : t - .7;
          /* up and down with her breath, and that's all she does */
          const breath = k.still ? 0 : Math.sin(w.time * 1.1) * .012; put('bruxa', E.SPR.bruxa.a.numb[0], 96, 0, 40, { map: L.map, sy: 1 + breath, sx: 1 - breath * .5 }); shade(96, 0, 40, 62);
          CHOIR.forEach(([id, x, p], n) => { const G = looks.of(id), says = i === 2 && !k.still, sway = k.still ? 0 : Math.sin(w.time * 1.9 + n * .25) * 1.6; put(G.small, k.still ? 0 : Math.floor(w.time * (says ? 6 : 1.8) + p) % 4, x + sway, 0, 84 + p, { map: G.map, bias: .05 }); shade(x + sway, 0, 84 + p, 11); });
          /* what they're humming, where they're humming it */
          HUM.forEach(([s, up], n) => { const a = hum - s; if (a < 0 || a > 3) return; note(k, -46 + n * 24 + (k.still ? 0 : Math.sin(a * 2 + n) * 2), 36 + up * 1.4 + a * 7, 130, n % 2, Math.min(1, a * 6) * clamp((3 - a) * 1.4, 0, 1)); });
          k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -104, 0, 84); light(-88, 46, 96, 110, .3, [1.25, 1.1, .85], .04); light(-20, 30, 110, 120, .3 * flick(2), WARM);
          const to = ease(0, .8, t), pan = i ? 1 : ease(.6, 4.6, t); return { who: i === 0 ? lerp(-58, 76, pan) : i === 1 ? lerp(76, -84, to) : lerp(-84, -24, to), cam: [i ? 6 : lerp(-10, 6, pan), i ? 52 : lerp(66, 52, pan), i ? 180 : lerp(216, 180, pan)], env };
        },
        /* close up: a pillow, a pin, and a page of forty years ago. His headlamp finds it */
        note(t) {
          const y0 = k.still ? 0 : Math.round(Math.sin(w.time * 1.1) * .8), CLOTH = [[.5, .48, .68], [.72, .7, .88]]; for (let x = -200; x < 201; x += 4) { const q = (x + 400) % 24; box(x, 36, -60, 2, 200, mix3(CLOTH[0], CLOTH[1], .5 + .5 * Math.cos((x + 6) * .034)), 1); if (q < 5) box(x, 36, -59, 1, 200, [.5, .47, .7], .8); } for (const [x, y, a, r] of [[-44, 60, 34, -.35], [50, 8, 40, -.3], [-52, 4, 26, .4], [46, 66, 30, .42]]) { E.fx(1, X(x), Y(y + y0), -50, a, 5, r, 0, [.28, .25, .46], .55, false); E.fx(1, X(x), Y(y + y0 + 4), -49, a, 4, r, 0, [.95, .92, 1], .3, false); }
          paper(0, 34 + y0, 20, 25, 25, ['SLEEPS', 'BADLY. WE', 'HUM TO HER,', 'IT HELPS.']); word(k, 'A.L.', -20, 21 + y0, 21, PEN, 2); disc(0, 58 + y0, 30, 2.5, CORAL); box(-1, 59 + y0, 31, .5, .5, [1, .85, .8], 1);
          const n = ease(0, 1.1, t), lx = lerp(-60, 0, n), ly = lerp(6, 36, n); for (const [r, o] of [[78, .34], [62, .26], [50, .2]]) for (let q = -130; q < 131; q += 2) { const m = Math.abs(q) < r * .82 ? Math.round(r * Math.sqrt(1 - (q / r / .82) ** 2)) : 0; for (const d of [-1, 1]) box(lx + d * (m + 150), ly + q, 90, 150, 1, [.09, .06, .2], o); } E.fx(1, X(lx), Y(ly), 91, 70, 58, 0, 0, C.gold, .12, true); return { who: 0, cam: [0, 36, lerp(100, 88, ease(0, 5, t))], env: { ...NIGHT, vig: .7 } };
        },
        chair(t, i) {
          const glad = i === 5 && t < 2.6 && !k.still, env = inside([person(REGULARS.gus, 46, 50, 'lie', 0, { y: 3 + (glad ? Math.abs(Math.sin(t * 9)) * 1.2 : 0) }), tim(32, 69, i === 4 ? 'work' : 'idle', 1)], BED), [x, y] = look(42, 16, 56);
          return { who: x, cam: [x, y, lerp(128, 98, (i - 4 + clamp(t / 6, 0, 1)) / 3)], env };
        },
        desk(t, i) {
          const left = i > 7 ? 0 : t < 1.2 ? 2 : t < 2.5 ? 1 : 0, busy = i === 7 && (t > .8 && t < 1.5 || t > 2.1 && t < 2.8), env = inside([person(STAFF.rosa, ...ROSA, busy ? 'work' : 'idle', 0), tim(56, 176, 'idle', 0)], { x: 14, y: 13, z: 199, set: 'sit', dir: 1 }), [x, y] = look(34, 14, 196);
          const at = (px, pz, n) => (dx, dy, hw, hh, c) => { const [a, b] = look(px, 13, pz); E.fx(0, Math.round(X(a)) + dx, Math.round(Y(b)) - dy, 900 + n, hw, hh, 0, 0, c, 1, false); };
          for (let n = 0; n < left; n++) { const p = at(17 + n * 15, 207, n); p(0, 3, 5, .5, [.8, .86, .92]); p(0, 2, 5, .5, [.46, .6, .76]); p(0, 1, 4, .5, [.38, .5, .68]); p(0, 0, 3, .5, [.3, .4, .58]); p(0, 3, 3.5, .5, [.6, .7, .8]); }
          /* her bag, fuller each time */
          { const p = at(48, 204, 5), full = 2 - left, rows = [4, 5, 5.5, 5.5, 5, 4.5 + full * .5, 4 + full * .5, 3.5 + full * .5]; rows.forEach((a, q) => p(0, q, a + 1, 1, [.24, .1, .2])); for (const n of [-1, 1]) { p(n * 2, 10, .5, 2.5, [.24, .1, .2]); } p(0, 12, 2, .5, [.24, .1, .2]); rows.forEach((a, q) => p(0, q, a, .5, q > 6 ? [.93, .56, .54] : q < 2 ? [.55, .24, .34] : [.74, .35, .4])); p(-2.5, 4, .5, 1.5, [.93, .56, .54]); }
          return { who: x, cam: [x, y, i === 7 ? lerp(112, 94, ease(0, 3, t)) : 94], env };
        },
        /* his workshop. He winds it from .4 seconds in, and it goes from 2.45 (tools/pocket/music/fx.py wound) */
        shelf(t, i) {
          const last = i === 11, go = last ? t - 2.45 : -1, swing = a => k.still ? .5 : a < 0 ? 0 : Math.sin(a * 2 * PI) * Math.min(1, .4 + a), SHELF = 44;
          /* the window, with the harbor in it, and the wall around that */
          stars(.8); put('harbor', 0, -40, 44, -300, { bias: -.1, sx: .6, sy: .6 }, .7); lamp(-96, 96, .7, .9); for (const [x, y, a, b] of [[-240, 60, 118, 160], [170, 60, 210, 160], [-81, -70, 42, 120], [-81, 176, 42, 60]]) box(x, y, -60, a, b, WOOD[0], 1); for (let x = -300; x < 340; x += 26) if (x < -128 || x > -44) box(x, 60, -59, .5, 160, [.14, .07, .11], 1); else { box(x, -70, -59, .5, 120, [.14, .07, .11], 1); box(x, 176, -59, .5, 60, [.14, .07, .11], 1); }
          for (const x of [-123, -81, -39]) box(x, 83, -58, 1.5, 34, WOOD[2], 1); for (const y of [50, 83, 116]) box(-81, y, -57, 43, 1.5, WOOD[2], 1); box(-81, 48, -56, 47, 2, WOOD[3], 1);
          /* the shelf, and everything on it that has somewhere to be. x, how big, what shape, and how far round its hands are */
          box(60, SHELF - 2, -20, 150, 2, WOOD[2], 1); box(60, SHELF - .5, -19, 150, .5, WOOD[3], 1); box(60, SHELF - 6, -21, 150, 2.5, [.12, .06, .1], 1);
          const face = (x, y, z, r, a, b) => { disc(x, y, z, r + 1.5, BRASS[0]); disc(x, y, z + 1, r + .5, BRASS[1]); disc(x, y, z + 2, r - .5, [.98, .94, .84]); for (let q = 0; q < 4; q++) box(x + Math.round(Math.cos(q * PI / 2) * (r - 2)), y + Math.round(Math.sin(q * PI / 2) * (r - 2)), z + 3, .5, .5, BRASS[0], 1); for (const [ang, len] of [[a, r * .45], [b, r * .7]]) for (let d = 0; d <= len; d++) box(x + Math.round(Math.sin(ang) * d), y + Math.round(Math.cos(ang) * d), z + 4, .5, .5, PEN, 1); };
          const pend = (x, y, z, l, s) => { const a = s * .34; for (let d = 0; d < l; d++) box(x + Math.sin(a) * d, y - Math.cos(a) * d, z, .5, .5, BRASS[1], 1); disc(Math.round(x + Math.sin(a) * l), Math.round(y - Math.cos(a) * l), z + 1, 2, BRASS[2]); }, beat1 = p => k.still ? .5 : Math.sin(w.time * PI * 1.1 + p);
          /* a cuckoo's house */ { const x = -18; box(x, SHELF + 13, -16, 10, 13, WOOD[2], 1); for (let q = 0; q < 9; q++) box(x, SHELF + 26 + q, -15, 13 - q * 1.5, .5, WOOD[3], 1); face(x, SHELF + 17, -14, 6, 1, 4); box(x, SHELF + 5, -14, 4, 3.5, WOOD[0], 1); }
          /* an alarm clock */ { const x = 78, y = SHELF + 10; for (const s of [-1, 1]) { disc(x + s * 5, y + 9, -16, 3, BRASS[2]); box(x + s * 5, y - 9, -16, 1, 1.5, BRASS[0], 1); } face(x, y, -14, 7, 2.2, 5); }
          /* a tall one */ { const x = 104; box(x, SHELF + 22, -16, 9, 22, WOOD[1], 1); box(x, SHELF + 45, -15, 11, 1.5, WOOD[3], 1); box(x, SHELF + 11, -15, 5, 8, WOOD[0], 1); pend(x, SHELF + 18, -14, 9, beat1(1)); face(x, SHELF + 33, -14, 6, .6, 3.4); }
          /* and under a cloth */ { const x = 134; for (let q = 0; q < 20; q++) box(x, SHELF + q, -16, 11 - q * q * .02, .5, [.44 + q * .008, .42 + q * .008, .56 + q * .008], 1); }
          /* the one nobody came back for: polished more than the rest are */
          { const x = 38, y = SHELF; box(x, y + 1.5, -8, 15, 1.5, WOOD[2], 1); box(x, y + 18, -10, 12.5, 16, [.36, .16, .16], 1); box(x, y + 18, -9, 11.5, 15.5, [.56, .26, .22], 1); box(x - 11, y + 18, -8, .5, 15, [.78, .42, .32], 1); for (let q = 0; q < 8; q++) box(x, y + 34 + q, -9, Math.sqrt(64 - q * q) * 1.75, .5, q > 5 ? [.78, .42, .32] : [.56, .26, .22], 1); disc(x, y + 44, -8, 2, BRASS[2]); box(x, y + 10, -7, 7, 7, [.2, .08, .12], 1); pend(x, y + 17, -6, 9, swing(go)); face(x, y + 28, -7, 8, 3.9 + (go > 0 ? .02 : 0), 1.4);
            /* the key in its side, three turns */ const turn = last && t > .4 && t < 2.3 && !k.still ? Math.abs(Math.cos((t - .4) * PI / .62)) : 1; box(x + 14, y + 20, -8, 1.5, .5, BRASS[1], 1); box(x + 16.5, y + 20, -8, 1, .5 + 3.5 * turn, BRASS[2], 1); box(x + 16.5, y + 20, -7, .5, .5, BRASS[0], 1);
            /* its label, on a string over the edge of the shelf */ for (let q = 0; q < 7; q++) box(x - 9 + q * .6, y + 2 - q, -5, .5, .5, [.86, .76, .6], 1); const sway = k.still || go < 0 ? 0 : Math.round(Math.sin(go * 1.7) * .7 * Math.exp(-go * .3)); paper(x + sway, y - 21, -4, 24, 17, ['RUNS SLOW.', 'GOOD', 'COMPANY,', 'THOUGH.']); disc(x - 5 + sway, y - 5.5, -2, 1.5, BRASS[0]); }
          /* his bench, and what he was in the middle of */
          box(60, -106, 90, 320, 82, WOOD[1], 1); box(60, -25, 91, 320, 1.5, WOOD[3], 1); box(60, -27, 91, 320, .5, WOOD[2], 1); for (const [x, r] of [[12, 2.5], [28, 4], [70, 5]]) { box(x, -23, 92, r, .5, BRASS[1], 1); box(x, -22, 92, r - 1, .5, BRASS[2], 1); } box(46, -23, 92, 9, .5, IRON, 1); box(57, -23, 92, 3, 1, [.72, .3, .3], 1);
          const talk = !last && t < 3.6 && !k.still && Math.floor(t * 7) % 2; put('gus', last ? 4 : talk ? 1 : t > 3.6 ? 5 : 0, -20, 12, 60); light(20, 96, 80, 150, .8 * flick(1), WARM, .06); E.fx(1, X(40), Y(62), -30, 90, 70, 0, 0, C.gold, .2, true); light(-80, 80, 20, 70, .35, MOON);
          const n = last ? ease(.2, 3.2, t) : 0, near = last ? ease(3, 7.6, t) : 0; return { who: lerp(last ? 14 : -4, 38, n), cam: [lerp(14, 38, n), lerp(70, 52, n), lerp(lerp(150, 118, n), 104, near)], env: NIGHT };
        },
      };
    },
  };
};
