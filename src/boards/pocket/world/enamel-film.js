/* How the story ends there. Enamel Heights: the mine stops, Dot's last visit, the street, the drawer, and somebody's footprints.
   ending.js says what a film is, and lends this one its tools; it's in the region's own script (regions/enamel.js), so the second one isn't full of films */
'use strict';
const { clamp, lerp, C } = require('./kit.js'), looks = require('./looks.js');
module.exports = ({ said, IRON }) => {
  const SHIFT = [['cavity', 60, 0], ['whitespot', 84, 1], ['mutans', 103, 3], ['lacto', 121, 2], ['gremlin', 139, 1]], LAMP = [15, 11], SPIN = 1.05, PRINT = [.1, .13, .4];
  return {
    song: 'story', heard: { mine: null, lamp: 'uneasy', chair: 'funny', street: 'sad', prints: null }, air: { mine: 'enamel', lamp: 'enamel', chair: 'wind', street: 'wind', prints: 'enamel' },
    turns: { mine: ['burrow', 'enamel', 'opening'], lamp: ['burrow', 'enamel', 'opening'], chair: ['enamel', 'burrow', 'opening'], street: ['enamel', 'opening'], prints: ['burrow', 'enamel', 'opening'] }, wide: { mine: 250, lamp: 250, prints: 250 },
    beats: [
      { s: 'mine', ms: 3600, fx: [[.7, 'crunch'], [1.3, 'crunch'], [1.9, 'crunch']], alt: 'Enamel Heights at night, with clean snow and green light in the sky. The wheel over the mine is still turning. Five small germs have come out, one behind the other. Timmy is waiting for them.' },
      { s: 'mine', who: 'Timmy', say: 'So who’s been running it?', ms: 3200 },
      { s: 'mine', who: 'All five', say: 'We never saw anyone. We heard humming.', ms: 4200 },
      { s: 'lamp', ms: 5600, still: 4.4, fx: [[.2, 'wheel']], alt: 'The wheel goes around once more, and stops. In the way into the mine a lamp is still lit, on a post no taller than a mouse.' },
      said('enamel', 0, 5000, { alt: 'The street by the harbor, in the snow. Dot has walked out with her mouth open to try the cold, and Timmy has come out after her.' }), said('enamel', 1, 4700), said('enamel', 2, 5000),
      { ...said('enamel', 4, 5200), s: 'street', alt: 'The street by the harbor, late. Dot has stopped on her way home, and looks back.' },
      { s: 'prints', ms: 6600, still: 5.8, fx: [[.5, 'crunch'], [1.3, 'crunch'], [2.1, 'crunch'], [2.9, 'crunch'], [3.7, 'crunch']], alt: 'Outside the mine, very small footprints go away along the rails. A long way off, somebody is carrying a light.' },
    ],
    sets(k) {
      const { w, E, put, light, shade, X, Y, ease, now, street, falling, sky, NIGHT, WARM } = k, flick = i => 1 + (k.still ? 0 : .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3));
      /* the hill, well. turn: how far round the wheel is, or null once it has stopped. lit: how bright the lamp in the way in is, 0 while nobody has seen it. late: nobody is about, and there's less light */
      const hill = (turn, lit, late) => {
        const at = w.land('enamel'); at.reset(); at.well(3); at.film(turn, !!late); at.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick }); const x = X(LAMP[0], .8), y = Y(LAMP[1], .95), sway = k.still ? 0 : Math.round(Math.sin(w.time * 1.7) * .8);
        if (lit) { const dot = (dx, dy, a, b, c, n) => E.fx(0, x + dx, y + dy, n, a, b, 0, 0, c, 1, false); /* the post it hangs on, stood in the snow, with an arm */ dot(-9, -2, 2, 13, IRON, 58); dot(-9, -2, 1, 12, [.5, .33, .22], 59); dot(-4.5, -14, 6.5, 1.5, IRON, 58); dot(-4.5, -14, 5.5, .5, [.6, .42, .27], 59); dot(-6, -11, 1, 1, IRON, 58); dot(-9, 10.5, 4, 1.5, [.72, .8, .98], 60); dot(sway / 2, -8, .5, 5, [.5, .42, .4], 60); dot(sway, -3.5, 1.5, .5, IRON, 61); dot(sway, 0, 2.5, 3, IRON, 61); dot(sway, 0, 1.5, 2, [1.0, .82, .42], 62); dot(sway, .5, .5, 1, [1, .97, .8], 63); dot(sway, 3.5, 2.5, .5, IRON, 61); E.light(x + sway, y, 70, 40, lit * flick(4), WARM, .3 * lit); } const env = at.env({ ...NIGHT, ray: [0, 0, 0, 0] }, 1, false); return late ? { ...env, amb: [env.amb[0] * (1 - late * .5), ...env.amb.slice(1)], moon: [...env.moon.slice(0, 3), env.moon[3] * (1 - late * .45)], vig: .4 } : env;
      };
      const small = ([id, x, p], dx, f, up = 0) => { const L = looks.of(id); put(L.small, f, x + dx, 1 + up, 90 + p * 3, { map: L.map, bias: .06 }); shade(x + dx, 1, 90 + p * 3, 11, up); };
      /* the street behind the harbor wall. deep: it's still coming down, whatever the season is */
      const quay = (s, deep) => {
        const snow = deep || s.snow > .1; street(deep ? { ...s, snow: Math.max(s.snow, .6) } : s); falling(deep ? { ...s, snow: Math.max(s.snow, .6), rain: 0 } : s);
          k.box(-6, -40, 90, 300, 42, [.26, .22, .34], 1); k.box(-6, 1, 91, 300, 1.5, snow ? [.82, .88, 1] : [.46, .4, .54], 1); for (let x = -290; x < 290; x += 22) for (let r = 0; r < 4; r++) k.box(x + r % 2 * 11, -8 - r * 9, 91, .5, 4, [.17, .14, .24], 1); for (let r = 0; r < 4; r++) k.box(-6, -3.5 - r * 9, 91, 300, .5, [.17, .14, .24], 1);
      };
      return {
        mine(t, i) {
          const env = hill(k.still ? .2 : now() * SPIN, 0); SHIFT.forEach((g, n) => { const k1 = i ? 1 : ease(n * .25, 2.2 + n * .3, t, 'lin'), hop = i === 2 && t > .3 && t < 2.6 && !k.still ? Math.abs(Math.sin(t * 7 + n * 1.3)) * 3 : 0; small(g, lerp(150 + n * 6, 0, k1), k.still ? 0 : Math.floor(t * (k1 < 1 ? 8 : 2.4) + n) % 4, hop); });
          k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -28, 0, 60); light(-12, 46, 80, 120, .3, [1.25, 1.1, .85], .04); return { who: i === 1 ? lerp(60, -24, ease(0, .7, t)) : i ? lerp(-24, 118, ease(0, 1, t)) : 60, cam: [lerp(30, 42, i ? 1 : ease(0, 3, t)), i ? 62 : lerp(88, 62, ease(0, 3.2, t)), i ? 178 : lerp(236, 178, ease(0, 3.2, t))], env };
        },
        /* three squeaks, slower and slower, and it's done at 3.5 seconds (tools/pocket/music/fx.py wheel). Then down to the lamp */
        lamp(t) { const left = Math.max(0, 1 - t / 3.5), env = hill(left ? -left * left * 3.4 : null, lerp(.15, .4, ease(3, 4.6, t)), .5 + .5 * ease(2.6, 4.6, t)), n = ease(2.6, 4.6, t); return { who: lerp(52, 18, n), cam: [lerp(50, 22, n), lerp(116, 26, n), lerp(112, 78, n)], env }; },
        /* she couldn't wait to try it: out in the street, in the snow, with her mouth open. He's up on the wall beside her */
        chair(t, i) {
          const n = i - 4, s = sky(); quay(s, 1); const talk = n !== 1 && !k.still && t < 3.6 && Math.floor(t * 7) % 2, laugh = n === 2 && t < 3 && !k.still ? Math.abs(Math.sin(t * 6)) * 1.5 : 0; put('dot', n === 1 ? 0 : talk ? 3 : n ? 1 : 2, -30, 44 + Math.round(laugh), 70);
          k.timmy(n === 1 ? 'timC' : 'timA', n === 1 ? 13 + (k.still ? 1 : Math.floor(t * 5) % 4) : k.still ? 0 : Math.floor(t * 5) % 3, 40, 3, 96, { sx: -1 }); light(-60, 74, 100, 110, .55, WARM); light(44, 50, 120, 90, .35, WARM, .05);
          return { who: n === 1 ? 34 : -20, cam: [lerp(2, n === 1 ? 14 : -4, ease(0, 4, t)), 47, lerp(150, 138, ease(0, 5, t))], env: NIGHT };
        },
        street(t) {
          const s = sky(), talk = t < 3.8 && !k.still && Math.floor(t * 7) % 2; quay(s, 0); put('dot', talk ? 3 : 8, -6, 44, 70);

          light(-40, 70, 100, 110, .6, WARM); return { who: -6, cam: [lerp(-2, 6, ease(0, 5, t)), 50, lerp(132, 120, ease(0, 5, t))], env: NIGHT };
        },
        prints(t) {
          const env = hill(null, .3, 1), step = k.still ? 99 : Math.floor((t - .4) / .27); for (let n = 0; n < Math.min(step, 22); n++) { const x = 4 - n * 7.4, y = -3 + 1.6 * Math.sin(n * .5) + (n % 2 ? 1.5 : -.5); k.box(x, y, 110, 1.5, 1, PRINT, 1); k.box(x - 2.5, y + .5, 110, .5, .5, PRINT, 1); }
          /* a light a long way off, between the houses, going away */
          const u = k.still ? .6 : clamp(t / 6.6, 0, 1), x = X(lerp(-60, -80, u), .35), y = Y(52 + 9 * u + (k.still ? 0 : Math.abs(Math.sin(t * 5)) * 1.2), .5); E.fx(0, x, y, -300, 1, 1.5, 0, 0, [1, .9, .6], 1, false); E.fx(1, x, y, -299, 9, 9, 0, 0, C.gold, .5, true); E.light(x, y, -280, 40, .5, WARM, .2); return { who: lerp(10, -110, ease(.4, 5.4, t)), cam: [lerp(6, -104, ease(.4, 5.4, t)), 34, lerp(120, 156, ease(.4, 5.4, t))], env };
        },
      };
    },
  };
};
