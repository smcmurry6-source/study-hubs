/* The bottom of a deep pocket, full to the brim: where the Red Complex's raft floats (gumwood.js), and where it sails away from (ending.js). It's drawn in rows of whole pixels, from
   the far bank down to the bottom of the picture, so nothing in it shimmers.
     shore  how far left it comes, at the far bank; it comes further the nearer it is      top  how high it stands      z  how deep, in front of the ground and behind who's floating
     lamps  [[x, how bright]]: lanterns, whose light lies on it      still  nothing moves */
'use strict';
const DEEP = [[.66, .33, .5], [.55, .25, .44], [.45, .19, .39], [.36, .145, .34], [.28, .11, .29], [.21, .08, .24]], FOAM = [.93, .72, .78], GLINT = [.95, .62, .74], RIM = [.98, .74, .82], GOLD = [1, .76, .4];
module.exports = (w, { X, Y, shore = -30, top = -4, z = 0, lamps = [], still = false }) => {
  const E = w.E, t = still ? 0 : w.time, right = E.vw + 12, low = E.vh + 4, y0 = Math.round(Y(top)), rect = (a, b, y, h, c, k, n) => { if (b > a) E.fx(0, (a + b) / 2, y, z + n, (b - a) / 2, h / 2, 0, 0, c, k, false); };
  /* where it ends on the left, d pixels down from the far bank */
  const edge = d => Math.round(X(shore) - Math.sqrt(d) * 5.4 + Math.sin(d * .32 + 1) * 1.6 + Math.sin(t * .8 + d * .2) * 1.2);
  for (let d = 0, y = y0; y < low; y += 2, d += 2) { const a = edge(d), c = DEEP[Math.min(5, Math.floor(Math.sqrt(d) / 1.9))]; rect(a, right, y, 2, c, 1, 0); rect(a - 2, a + 2, y, 2, FOAM, .85, 2); if (d % 4 === 0) rect(a + 2, a + 5, y, 2, GLINT, .6, 1); }
  rect(edge(0), right, y0 - 1, 1, RIM, 1, 1);
  /* long glints, each row at its own pace: near ones longer, and quicker */
  for (let r = 0; r < 9; r++) { const y = y0 + 4 + Math.round(r * r * .9 + r * 3.2), a = edge(y - y0), gap = 46 + r * 11, long = 7 + r * 2.4, go = Math.round((t * (3 + r * .9) * (r % 2 ? 1 : -1) + r * 37) % gap); if (y > low) break; for (let x = Math.round(X(0)) - 420 + go; x < right; x += gap) { const l = Math.round(long * (.7 + .3 * Math.sin(t * 1.1 + x * .05 + r))); if (x - l > a + 4) { rect(x - l, x + l, y, 1, GLINT, .55, 1); rect(x - l + 4, x + l - 3, y + 1, 1, RIM, .5, 1); } } }
  /* and a lantern's light, broken up on it */
  for (const [x, k] of lamps) for (let r = 0; r < 8; r++) { const y = y0 + 5 + r * 5, l = 9 - Math.abs(r - 3) * 1.4 + (still ? 0 : Math.round(Math.sin(t * 2.3 + r * 1.9) * 2)), s = still ? 0 : Math.round(Math.sin(t * 1.4 + r * 1.3) * 2); if (y < low) rect(Math.round(X(x)) - l + s, Math.round(X(x)) + l + s, y, 1.5, GOLD, .5 * k * (1 - r * .09), 1); }
};
/* what floats leaves a ring round itself: x, y where it sits, half as wide as wide */
module.exports.ring = (w, x, y, wide, z, still) => { const E = w.E, t = still ? 0 : w.time; for (let i = 0; i < 2; i++) { const k = still ? .5 * i + .2 : (t * .42 + i * .5) % 1, a = Math.round(wide + k * 13); for (const s of [-1, 1]) { E.fx(0, Math.round(x) + s * a, Math.round(y) + i, z, 5, .5, 0, 0, FOAM, .7 * (1 - k), false); E.fx(0, Math.round(x) + s * (a - 7), Math.round(y - 2) + i, z, 4, .5, 0, 0, FOAM, .5 * (1 - k), false); } } E.fx(0, Math.round(x), Math.round(y) + 1, z, wide, 1, 0, 0, FOAM, .8, false); };
