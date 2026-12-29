/* The picture past Depth 6 here (world/quiet.js says what each line is; the art is tools/pocket/bake/quiet.glsl) */
'use strict';
const { C, hex } = require('../world/kit.js'), SNOW = hex('#e8f1fc');
module.exports = { key: 'q_bri', z: 76, x: 42, fps: .9, order: [0, 1, 0, 2, 3, 2], light: [[2, 88, 112, 160, .5, C.warm, 0], [2, 40, 112, 90, .25, C.warm, 0]], say: 'Tea, with an elastic band. It’s ten to four on the wall. There are three cups, and one of them’s a thimble.',
  more(E, X, Y, t) { for (const [x, d] of [[17, 0], [2, .4]]) for (let i = 0; i < 3; i++) { const k = (t * .4 + d + i / 3) % 1; E.fx(5, X(x + 1.6 * Math.sin(k * 5 + i)), Y(32 + 13 * k), 102, 1.2 + 2 * k, 1.4 + 2.4 * k, 0, 0, SNOW, .4 * (1 - k), false); } } };
