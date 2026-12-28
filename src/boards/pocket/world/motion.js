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
// Leave roughly half the main thread for input and layout. A slow GPU already
// spent its time rendering while we polled the fence. Don't wait that time twice.
// Simple mode aims for 30 Hz with a little tolerance for rounded RAF timestamps.
function canDraw(elapsed, cpu, simple, pending, cost) {
  if (pending > (cost > 30 ? 0 : 2)) return false;
  return elapsed >= Math.max(simple ? 32 : 0, Math.min(80, 2 * cpu));
}
// Limit only the final canvas on consistently slow high-density displays.
// Ignore one-off stalls such as shader compilation and wait for sustained
// headroom before restoring resolution, to avoid resizing on every zoom.
function density() {
  let count = 0, reduced = false;
  return (native, cost) => {
    const change = reduced ? cost > 0 && cost < 18 : cost > 38;
    count = change ? count + 1 : 0;
    if (count >= (reduced ? 180 : 8)) { reduced = !reduced; count = 0; }
    return reduced ? Math.min(native, 1) : native;
  };
}
module.exports = { follow, advance, canDraw, density };
