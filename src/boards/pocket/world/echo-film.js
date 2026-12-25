/* How the story ends there, and Act 2 with it. Echo Caverns: a riddle in four pieces, somebody who says good night first, Quill's last visit, the last note, the late show, and a board with a pin for every wrapper.
   ending.js says what a film is, and lends this one its tools; it's in the region's own script (regions/echo.js), so the second one isn't full of films */
'use strict';
const { PI, clamp, lerp, C } = require('./kit.js'), looks = require('./looks.js'), { REGULARS } = require('../data/town.js');
module.exports = ({ said, look, person, tim, BED, word, note, WORDS }) => {
  const LAID = [[48, 3, .06], [40, 4, .05], [26, -30, .1]], CALLIOPE = [.7, 2, 2.65, 4.55, 5.2];      // where each piece of him came to rest (world/echo.js GONE); when each of the five is heard (tools/pocket/music/fx.py calliope)
  const TUCKED = [['echo', -88, 0], ['crack', -58, 2], ['nerve', 128, 1]], DARKER = [.04, .04, .1], PAPER = [.96, .93, .86], PEN = [.33, .29, .47], CORAL = [.93, .42, .42], WOOD = [[.16, .09, .13], [.27, .15, .17], [.42, .25, .2], [.6, .38, .27]], ROWS = [WORDS.slice(0, 3), WORDS.slice(3, 6), WORDS.slice(6)];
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
      const disc = (x, y, z, r, c) => { for (let q = -r + .5; q < r; q++) box(x, y + q, z, Math.round(Math.sqrt(r * r - q * q)), .5, c, 1); };
      /* Old Wisdom, asleep, wherever he is: his face, and the three pieces behind it */
      const asleep = (h, f = 'gblink') => {
        const L = looks.of('wisdom'), breath = p => k.still ? 0 : Math.sin(w.time * 1.2 + p) * .014, a = E.SPR.wisdom.a[f]; LAID.forEach(([dx, dy, r], n) => put('wparts', n * 4, h + dx, dy - 3, -4 - n * 5, { rot: r, map: L.map, sy: 1 + breath(n + 1), bias: -.05 }));
        put('wisdom', a[0], h, 0, 20, { map: L.map, sy: 1 + breath(0), sx: 1 - breath(0) * .5 }); shade(h, 0, 20, 70); return L;
      };
      return {
        bed(t, i) {
          const env = land(); asleep(36, i === 1 ? 'gidle' : 'gblink');
          TUCKED.forEach(([id, x, p]) => { const G = looks.of(id), up = i === 3 && t > .5 && t < 2.4; put(G.small, k.still ? 0 : Math.floor(w.time * (up ? 7 : 2) + p) % 4, x, 0, 84 + p, { map: G.map, bias: .06, sx: x > 36 ? 1 : -1 }); shade(x, 0, 84 + p, 11); });
          k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -24, 0, 90); light(-8, 46, 96, 110, .3, [1.25, 1.1, .85], .04); return { who: i === 1 ? 10 : -20, cam: [20, 56, 180], env };
        },
        chair(t, i) {
          const env = inside([person(REGULARS.quill, 46, 50, 'lie', 0, { y: 3 }), tim(32, 69, i === 5 ? 'work' : 'idle', 1)], BED), [x, y] = look(42, 16, 56); return { who: x, cam: [x, y, lerp(124, 98, (i - 5 + clamp(t / 6, 0, 1)) / 2)], env };
        },
        note(t) {
          box(0, 36, -60, 260, 200, [.24, .24, .4], 1); return { who: 0, cam: [0, 36, lerp(104, 92, ease(0, 5, t))], env: { ...NIGHT, vig: .7 } };
        },
        air(t) {
          box(0, 60, -60, 300, 200, WOOD[0], 1); put('quill', t < 3.4 && !k.still && Math.floor(t * 7) % 2 ? 1 : t > 3.8 ? 3 : 0, -6, 42, 60); return { who: -6, cam: [0, 60, 150], env: NIGHT };
        },
        pin(t) {
          const env = land(); asleep(110); k.timmy('timA', 0, -20, 0, 84); return { who: -10, cam: [0, 44, 120], env };
        },
        board(t) {
          box(0, 60, -60, 300, 200, WOOD[0], 1); return { who: 0, cam: [0, 60, 150], env: NIGHT };
        },
      };
    },
  };
};
