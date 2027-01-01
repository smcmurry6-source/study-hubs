/* Where things stand on the lawn, for yard.js to draw and rules/place.js to keep clear of. x, z are the practice's own units; a tree's third is its kind */
'use strict';
const TREES = [[-44, 24, 0], [-78, 99, 1], [-38, 157, 2], [-70, 229, 'pine'], [-30, 301, 1], [-112, 171, 'pine'], [-120, 40, 0], [-52, -48, 'pine'], [37, -44, 2], [123, -58, 0], [203, -36, 'pine'], [285, -62, 1], [373, -40, 'pine'], [461, -52, 2], [93, -112, 'pine'], [227, -110, 2], [-20, -100, 1], [349, -116, 0],
  [592, 45, 1], [586, 155, 'pine'], [610, 261, 0], [586, 346, 2], [-150, 293, 0], [-96, 336, 2]];
const BUSHES = [[-12, 261], [37, 248], [-52, 261], [32, 346], [117, 346], [-20, 80], [-16, 195], [248, 346], [387, 344], [570, 213], [-80, 346]], POSTS = [[-92, 374], [24, 374], [123, 374], [280, 374], [440, 374], [48, 275], [97, 320]];
/* the piece of the front yard things can be put on: from its far left corner, in squares */
const YARD = { x: -84, z: 231, w: 28, d: 17 };
/* NOTICE: the notice board (rules/goals.js), facing the street, on the right of the path; SIGN: the practice's own, on the left of it, so neither stands in front of the other. OUT: what else is out there, whichever season: [x, z, how far round it]. Something of each season's stands by the path, so nothing is ever under it when it comes */
const NOTICE = [97, 262], SIGN = [42, 308], OUT = [[...NOTICE, 13], [...SIGN, 11], [48, 354, 7], [-26, 322, 12], [19, 298, 11], [50, 236, 4], [87, 236, 4], [96, 235, 9], [101, 237, 9], [-10, 235, 9], [-14, 235, 9], [-24, 317, 12], [84, 236, 8]];
function taken(S) {
  const on = new Uint8Array(YARD.w * YARD.d), all = [...OUT, ...TREES.map(([x, z, k]) => [x, z, k === 'pine' ? 11 : 9]), ...BUSHES.map(([x, z]) => [x, z, 9]), ...POSTS.map(([x, z]) => [x, z, 5])];
  for (let r = 0; r < YARD.d; r++) for (let c = 0; c < YARD.w; c++) { const x = YARD.x + (c + .5) * S, z = YARD.z + (r + .5) * S; if (x > 53 && x < 83 || all.some(([a, b, n]) => Math.hypot(x - a, z - b) < n)) on[r * YARD.w + c] = 1; }
  return on;
}
module.exports = { NOTICE, SIGN, TREES, BUSHES, POSTS, YARD, taken };
