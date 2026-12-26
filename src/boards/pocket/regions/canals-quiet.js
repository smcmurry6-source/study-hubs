/* The picture past Depth 6 here (world/quiet.js says what each line is; the art is tools/pocket/bake/quiet.glsl) */
'use strict';
const { TAU, C, hex } = require('../world/kit.js'), SNOW = hex('#e8f1fc');
module.exports = { key: 'q_can', x: 42, y: 11, fps: 2, light: [[0, 40, 80, 130, .65, C.warm, .06]], say: 'Two of them in a gondola, asleep: somebody with a mustache, and a lump of sugar on his front. The gondola is going round and round.',
  more(E, X, Y, t) { for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + t * .5, k = .5 + .5 * Math.sin(t * 2 + i * 2); E.fx(2, X(50 * Math.cos(a)), Y(-5 + 13 * Math.sin(a)), 70, 1 + 2 * k, 1 + 2 * k, 0, 0, SNOW, .7 * k, true); } } };
