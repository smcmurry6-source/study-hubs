/* Camera coordinates are in scene pixels. Interpolate the projection (scale and screen position) together.
   Easing its factors separately pulls a fixed point off center by hundreds of pixels on a big zoom. */
'use strict';
const { lerp } = require('./kit.js');
function follow(v, k) {
  v.s = lerp(v.s, v.ts, k);
  const amount = k * v.ts / v.s;
  for (const a of ['ax', 'ay', 'x', 'y']) v[a] = lerp(v[a], v['t' + a], amount);
}
/* Only the portion of the tick that lies inside the hit pause runs in slow motion. */
function advance(w, dt) {
  const paused = Math.min(dt, w.stopT / 1000);
  w.stopT = Math.max(0, w.stopT - paused * 1000);
  return dt - paused * .96;
}
module.exports = { follow, advance };
