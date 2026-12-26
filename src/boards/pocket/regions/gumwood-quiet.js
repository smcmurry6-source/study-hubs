/* The picture past Depth 6 here (world/quiet.js says what each line is; the art is tools/pocket/bake/quiet.glsl) */
'use strict';
const { C, hex } = require('../world/kit.js'), WET = hex('#8fc9e4'), RAIN = Array.from({ length: 64 }, (_, i) => [i * 61 % 97 / 97, i * 37 % 89 / 89, .7 + i % 5 * .12]);
/* how high the umbrella is over x, or none */
const cover = x => x > 7 && x < 73 ? 98 - Math.abs(x - 26) * .5 : 0;
module.exports = { key: 'q_gum', x: 40, z: 64, fps: 3, light: [[30, 74, 70, 150, .55, C.cool, 0], [44, 30, 60, 80, .6, C.warm, .06]], say: 'Somebody young, with a mustache, is holding a very large umbrella over a very small germ. All of him is getting wet, and none of it is.',
  more(E, X, Y, t) { for (const [a, b, v] of RAIN) { const x = -56 + a * 138, y = 128 - (b * 128 + t * 190 * v) % 128, on = cover(x); if (y > on) E.fx(0, X(x), Y(y), 40, .5, 3.4, 0, 0, WET, .75, false); } for (const [a, b] of RAIN.slice(0, 14)) { const k = (t * 1.6 + b) % 1, x = -56 + a * 138; if (!cover(x)) E.fx(3, X(x), Y(-2 - a * 5), 44, 2 + 5 * k, 1 + 1.4 * k, 0, .4, WET, .7 * (1 - k), false); } } };
