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
// How much a place is drawn with: 0 all of it, 1 fewer pixels, 2 the least. Each place has its own (index.js), so going
// back to the practice doesn't find out again that it's too much. cost is E.cost: about 17 when the GPU keeps up.
// It steps down after a run of late frames, never for one stall. Being fast again is no proof that more would fit: what was
// taken away is why it's fast. So it tries more only after a long quiet, and each time that fails, waits four times as long.
// from: where it begins. What's finer than that is extra, tried soon and only while nothing has ever been late: a slow
// machine is never given more to draw than it had. What was only a try goes back one, however late it came.
function governor(last = 2, from = 0) {
  let level = from, late = 0, calm = 0, settle = 0, patience = from ? 45 : 600, tried = Infinity;
  return cost => {
    tried++;
    if (settle) { settle--; return level; }
    if (cost > 22) { late += cost > 45 ? 2 : 1; calm = 0; } else { late = 0; calm = cost > 0 && cost < 18.5 ? calm + 1 : 0; }
    const swamped = cost > 60;      // one stall alone can't bring it there (E.cost counts at most 120 ms of it)
    if (level < last && (late >= 15 || swamped)) {
      level = swamped && tried >= 300 ? last : level + 1; late = calm = 0; settle = 10;
      patience = Math.max(600, patience); if (tried < 300) patience = Math.min(40000, patience * 4);
      tried = Infinity;
    } else if (level && calm >= patience) { level--; late = calm = tried = 0; settle = 10; }
    return level;
  };
}
// A region has two steps more in front of those: how many pixels it may be lit at, drawn finer than its art so that what's
// far off goes by smoothly (engine.js fine). First those go, and only then the sharpness. 1: as the art is, where it begins (PLAIN).
const REGION = [[0, 1e6], [0, 480000], [0, 1], [1, 1], [2, 1]], PLAIN = 2;
// The final canvas, in its own pixels to one of the page's.
const density = (native, level) => Math.min(native, [3, 1.5, 1][level]);
module.exports = { follow, advance, canDraw, governor, density, REGION, PLAIN };
