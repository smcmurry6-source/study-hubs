/* How the story ends there. The Canals, and the end of Act 1: the last boat out, Juno's last visit, the arrow in the wall, a question Rosa doesn't answer, and somebody who whistles.
   ending.js says what a film is, and lends this one its tools; it's in the region's own script (regions/canals.js), so the second one isn't full of films */
'use strict';
const { PI, clamp, hex, lerp, C } = require('./kit.js'), M = require('./atlas.js').mat, looks = require('./looks.js'), { STAFF, REGULARS } = require('../data/town.js');
/* the captain asleep, two of her a breath apart, a row at a time: how many squares, and what color (tools/pocket/bake/nap.py) */
const NAP = require('./nap.json'), ASLEEP = NAP.frames.map(f => f.split('|').map(r => [...r.matchAll(/(\d*)(\D)/g)].map(m => [+m[1] || 1, m[2] === '.' ? null : hex(NAP.inks[m[2]]).map(v => v * .88)])));
module.exports = ({ said, look, person, tim, BED, word, ROSA, SEA }) => {
  const CREW = [['lodger', -52, 0], ['fourthcanal', -26, 2], ['wisp', 0, 1], ['faecalis', 28, 3], ['rafter', 56, 1]], CARVED = [-24, -26];
  return {
    song: 'story', heard: { quay: null, chair: 'funny', wall: 'uneasy', desk: 'sad', ferry: null }, air: { quay: 'canals', chair: 'practice', wall: 'canals', desk: 'practice', ferry: null },
    turns: { quay: ['burrow', 'canals', 'opening'], chair: ['rooms', 'people', 'decor'], wall: ['burrow', 'canals', 'opening'], desk: ['rooms', 'people', 'decor'], ferry: ['canals', 'opening'] }, wide: { quay: 250, wall: 250 },
    beats: [
      { s: 'quay', ms: 4200, fx: [[.4, 'oar'], [2.4, 'oar']], alt: 'The Canals at night. The water is clear, and there are lamps lit under it. Five small germs sit in one boat with everything they own. Timmy is on the quay.' },
      { s: 'quay', who: 'The Old Lodger', say: 'I’d have stayed, but it’s all gone sweet down here.', ms: 4200 },
      { s: 'quay', who: 'Timmy', say: 'Did you cut that arrow in the wall?', ms: 3600 },
      { s: 'quay', who: 'The Old Lodger', say: 'That? It was here when I moved in.', ms: 4600, fx: [[2.5, 'oar']] },
      said('canals', 0, 4000, { alt: 'The practice, in the evening. Captain Juno is in the chair, lying down, and Timmy is beside her.' }), said('canals', 1, 5000), said('canals', 2, 4200),
      { s: 'wall', ms: 5000, still: 4.6, alt: 'The very bottom, where no patient could reach. Timmy’s headlamp finds the wall. There is a neat little arrow cut in it, with the letters A.L., and a very small S.' },
      { s: 'wall', who: 'Timmy', say: 'A.L. That’s on my headlamp.', ms: 3600 },
      { s: 'wall', who: 'Timmy', say: 'Somebody’s been down here before me.', ms: 3800 },
      { s: 'desk', who: 'Timmy', say: 'Rosa, who’s A.L.?', ms: 3200, alt: 'The front desk, late. Rosa is doing the books.' },
      { s: 'desk', who: 'Rosa', say: 'It’s late, Doctor. You’ve left your lamp on.', ms: 4600, fx: [[.4, 'page']] },
      { s: 'ferry', ms: 8600, still: 4.6, fx: [[.5, 'oar'], [2.2, 'whistled']], alt: 'The ferry is tied up, with a sign on it: Back soon. Captain Juno is asleep on the deck under a blanket, her eyes shut and her cap slipped down. A little boat goes by with a lamp and nobody in it, and somebody whistles five notes. It isn’t her.' },
    ],
    sets(k) {
      const { w, E, put, light, shade, X, Y, ease, now, stars, falling, sky, lamp, NIGHT, WARM, MOON } = k, inside = (folk, cat) => w.practice(0, { folk, cat }), flick = i => 1 + (k.still ? 0 : .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3)), bob = p => k.still ? 0 : Math.round(Math.sin(w.time * 1.2 + p) * 1.3);
      const city = (late, boat) => { const at = w.land('canals'); w.crew = null; at.reset(); at.well(3); at.film(null, true, boat); at.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick }); const env = at.env({ ...NIGHT, ray: [0, 0, 0, 0] }, 1, false); return late ? { ...env, amb: [env.amb[0] * (1 - late * .5), ...env.amb.slice(1)], moon: [...env.moon.slice(0, 3), env.moon[3] * (1 - late * .5)], vig: .5 } : env; };
      return {
        /* the Raft's own boat, and all five of them in it */
        quay(t, i) {
          const env = city(0, true), off = i === 3 ? ease(2.4, 4.6, t, 'in') * 54 : 0, x = 84 + off, up = bob(0), f = k.still ? 0 : Math.floor(w.time * 3) % 4; put('crewb', f, x, -12 + up, 2, { free: true });
          for (const [id, dx, p] of CREW) { const L = looks.of(id), says = (i === 1 || i === 3 && t < 2.4) && id === 'lodger' && !k.still; put(L.small, k.still ? 0 : Math.floor(w.time * (says ? 6 : 2.2) + p) % 4, x + dx, 1 + up + (says ? Math.abs(Math.sin(t * 7)) * 2 : 0), 74 + p, { map: L.map }); }
          put('crew', f, x, -12 + up, 92, { free: true }); light(x + 34, 66 + up, 60, 120, .5 * flick(3), C.warm, .12);
          const wave = i === 3 && t > 2.6; k.timmy(wave ? 'timC' : 'timA', wave ? 13 + (k.still ? 1 : Math.floor(t * 7) % 4) : k.still ? 0 : Math.floor(t * 5) % 3, -62, 0, 84); light(-46, 46, 96, 110, .3, [1.25, 1.1, .85], .04);
          const from = i === 2 ? 0 : 1, to = ease(0, .8, t), at = i === 0 ? ease(.6, 3.4, t) : i === 3 ? 1 - ease(2.6, 4, t) * .6 : from ? to : 1 - to; return { who: lerp(-52, 46, i === 0 ? 1 - at : at), cam: [i ? 36 : lerp(60, 36, at), i ? 48 : lerp(66, 48, at), i ? 188 : lerp(226, 188, at)], env };
        },
        chair(t, i) {
          const laugh = i === 6 && t < 2.8 && !k.still, env = inside([person(REGULARS.juno, 46, 50, 'lie', 0, { y: 3 + (laugh ? Math.abs(Math.sin(t * 9)) * 1.2 : 0) }), tim(32, 69, i === 5 ? 'work' : 'idle', 1)], BED), [x, y] = look(42, 16, 56);
          return { who: x, cam: [x, y, lerp(128, 100, (i - 4 + clamp(t / 5, 0, 1)) / 3)], env };
        },
        /* his headlamp goes along the wall, and stops */
        wall(t, i) {
          const first = i === 7, n = first ? ease(1.6, 3.2, t) : 1, env = city(1), lx = lerp(62, CARVED[0], n), ly = lerp(-14, CARVED[1], n) + (first && !k.still ? Math.sin(t * 2.3) * 3 * (1 - n) : 0); k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -66, 0, 84);
          light(lx, ly, 116, 84, 1.5 * flick(4), WARM, 0); E.fx(1, X(lx), Y(ly), 65, 42, 24, 0, 0, C.gold, .2, true); light(-58, 40, 96, 60, .4, WARM, .1);
          /* the letters are cut, so what light there is catches their edges */
          if (n > .9) { const s = (n - .9) * 10, g = k.still ? .5 : .5 + .5 * Math.sin(t * 2.4); E.fx(2, X(CARVED[0] + 9), Y(CARVED[1] + 9), 98, 4 * s * g + 1, 4 * s * g + 1, 0, 0, [1, .95, .8], .7 * s * g, true); }
          const close = first ? ease(2.4, 5, t) : 1; return { who: lerp(-30, -42, close), cam: [lerp(0, -32, close), lerp(28, 13, close), lerp(150, first ? 110 : 110 - (i - 8 + clamp(t / 3.6, 0, 1)) * 4, close)], env };
        },
        desk(t, i) {
          const env = inside([person(STAFF.rosa, ...ROSA, i === 10 || t < 1 ? 'work' : 'idle', 0), tim(56, 176, 'idle', 0)], { x: 14, y: 13, z: 199, set: 'sit', dir: 1 }), [x, y] = look(34, 14, 196); { const [a, b] = look(56, 14, 176); light(a, b, 700, 34, .5, WARM, .18); }
          return { who: x, cam: [x, y, i === 10 ? lerp(116, 100, ease(0, 3, t)) : lerp(100, 90, ease(0, 4, t))], env };
        },
        /* nobody rows it, and nobody ever has. Somebody whistles from 2.2 seconds in (tools/pocket/music/fx.py whistled) */
        ferry(t) {
          const s = sky(), f = k.still ? 0 : Math.floor(w.time * 2.4) % 4, b = bob(0), SEA = [[M.WATER, M.ASPH]]; stars(s.clear ? 1 : .6); put('harbor', 0, 90, -6, -300, { bias: -.08 }, .3); lamp(266, 79, .3, 1);
          for (let i = -2; i < 3; i++) { put('sea', (f + 1) % 4, i * 320 + 60 - (now() * 4) % 320, -18, -200, { map: SEA, bias: -.14 }, .5); put('sea', f, i * 320 - (now() * 6) % 320, -34, 70, { map: SEA }); } for (const [y, a] of [[-46, .5], [-54, .6], [-64, 1]]) k.box(w.V.x, y - 140, 125, E.vw, 140, [.055, .05, .14], a);
          put('ferry', 0, 0, b, 0); light(-52, 72, 50, 70, .5, WARM, .14); light(-28, 42, 50, 78, .7, WARM, .22); light(60, 50, 90, 110, .4, MOON);
          /* she's fast asleep. In the whole game she never was */
          shade(28, 3 + b, 44, 34); ASLEEP[k.still || Math.sin(t * 1.7) < 0 ? 0 : 1].forEach((row, r) => { let x = Math.round(X(-18)); const y = Math.round(Y(46 + b)) + r; for (const [n, ink] of row) { if (ink) E.fx(0, x + n / 2, y + .5, 34, n / 2, .5, 0, 0, ink, 1, false); x += n; } }); light(20, 34, 60, 60, .3, WARM); if (!k.still) for (let j = 0; j < 3; j++) { const a = (t * .28 + j / 3) % 1, x = 12 + a * 14 + Math.sin(a * 7) * 3, y = 36 + b + a * 30, z = 1 + a * 1.2; for (const [dx, dy, p, q, r] of [[0, 2, 1.6, .5, 0], [0, 0, 1.9, .5, -.9], [0, -2, 1.6, .5, 0]]) E.fx(0, X(x) + dx * z, Y(y) - dy * z, 60, p * z, q * z, r, 0, [.8, .86, 1], .8 * Math.sin(a * PI), false); }
          /* BACK SOON, on a string */
          { const x = 98, y = 35 + b; k.box(x, y, 40, 11.5, 8, [.36, .22, .16], 1); k.box(x, y, 41, 10.5, 7, [.9, .82, .66], 1); for (const d of [-8, 8]) k.box(x + d, y + 10, 40, .5, 3, [.5, .4, .34], 1); ['BACK', 'SOON'].forEach((l, r) => word(k, l, x - 7.5, y + 5.5 - r * 7, 42, [.3, .16, .2])); }
          /* the boat, its lamp, and no one */
          const x = lerp(150, -40, k.still ? .52 : clamp(t / 8.6, 0, 1)), y = -36 + bob(2); put('gondola', k.still ? 0 : Math.floor(t * 2) % 4, x, y, 100, { sx: -1, bias: .06 }); light(x - 30, y + 18, 110, 74, .6 * flick(6), WARM, .24); falling(s, -50);
          return { who: lerp(34, 44, ease(0, 3, t)), cam: [lerp(20, 35, ease(0, 6, t)), lerp(44, 30, ease(1.4, 5, t)), lerp(150, 176, ease(1.4, 5, t))], env: NIGHT };
        },
      };
    },
  };
};
