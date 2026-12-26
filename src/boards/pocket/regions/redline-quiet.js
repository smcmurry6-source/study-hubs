/* The picture past Depth 6 here (world/quiet.js says what each line is; the art is tools/pocket/bake/quiet.glsl) */
'use strict';
const { TAU, C } = require('../world/kit.js');
module.exports = { key: 'q_red', x: 44, y: -1, fps: 1, light: [[-4, 78, 60, 150, .5, C.warm, 0]], say: 'A window seat, with somebody small asleep against the glass, and a coat over it. The one whose coat it is has gone past his stop. He isn’t getting up.',
  /* his stop, and the next one, going by outside: only over the glass, and behind the two of them */
  more(E, X, Y, t) { const pane = (x, y, hx, hy, c, a, add) => { const l = Math.max(x - hx, -51), r = Math.min(x + hx, 32); if (r > l) E.fx(0, X((l + r) / 2), Y(y), -11, (r - l) / 2, hy, 0, 0, c, a, add); }; for (let i = 0; i < 6; i++) { const x = 110 - (t * 62 + i * 58) % 348, stop = i > 2; pane(x, 68, stop ? 9 : 3, stop ? 4 : 1, stop ? C.gold : C.blue, stop ? .85 : .5, true); if (stop) { pane(x, 48, 1.4, 15, C.dust[2], .5, false); pane(x + 4, 38, 30, 1.6, C.dust[1], .5, false); } } const near = Math.max(0, Math.sin(t * 62 / 348 * TAU)); E.light(X(-20), Y(66), 40, 110, .4 * near, C.gold, 0); } };
