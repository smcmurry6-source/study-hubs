/* Gumwood: the village under the gums, how well it is, and the raft at the bottom of it. burrow.js draws whoever is in it.
   It heals from the front to the back, a layer for each story night, and stays that way: well(level 0 to 3, how many bleeding
   places have ever been cleared). While a pocket is being cleared the rest of it brightens too, for as long as Timmy is there. */
'use strict';
const { TAU, clamp, lerp, rand, pick, hex, C } = require('./kit.js');
const { HEALED } = require('./looks.js'), SORE = [1.6, .3, .35], COLORS = ['#f7abad', '#ffecd2', '#ffd977', '#d2c5e8', '#ff9c86'].map(hex);
/* striped candy, with a word in it. Every region has one */
const STRIPE = ['#fff3dc', '#ee8f8a'].map(hex), candy = w => (x, y, z, k, r) => { const E = w.E, c = Math.cos(r), s = Math.sin(r), q = (dx, dy, a, b, turn, col) => E.fx(0, x + (dx * c - dy * s) * k, y + (dx * s + dy * c) * k, z + 1, a * k, b * k, r + turn, 0, STRIPE[col], 1, false); q(-5, 0, 1.7, 1.7, .78, 0); q(5, 0, 1.7, 1.7, .78, 1); q(0, 0, 3.6, 2.2, 0, 0); q(-1.7, 0, .7, 2.2, 0, 1); q(1.5, 0, .7, 2.2, 0, 1); };
module.exports = function gumwood(w) {
  const FLOWERS = Array.from({ length: 96 }, (_, i) => ({ x: -290 + (i * 37 % 96) * 6 + rand(-5, 5), y: i % 3 ? rand(9, 26) : rand(-9, -2), z: i % 3 ? -8 : 66, s: rand(3.4, 5.6), c: pick(COLORS), d: rand(0, .55), r: rand(0, 6) }));
  const SPOTS = [[-26, -5], [22, -9], [66, -6], [104, -10], [140, -5]], LINES = [[-118, 128, 2], [70, 136, 2], [236, 126, 3], [-268, 122, 3]];
  const FOLK = [[-150, 1, 0], [96, -1, 1], [196, -1, 0], [-10, 1, 1]].map(([x, dir, kind]) => ({ x, dir, kind, wait: 0, f: rand(0, 4) })), SEEN = [0, 1, 2, 4];
  let level = 0, grown = 0, sore = 0, open = 0, lean = 0, wrap = false;
  /* a wrapper in the fence, until it's found (ui/notice.js); and what's tied round the lantern nobody lights, whose glass is dark */
  const twist = candy(w);
  const rise = x => 3 * Math.sin(x * .021 + 1) + 1.6 * Math.sin(x * .06 - 1.6);
  /* the water moves it, all the time, and rock() a lot */
  const ride = x => Math.sin(w.time * 1.35) * 1.4 - (x - 60) * Math.sin(lean + Math.sin(w.time * .9) * .006);
  function draw({ X, Y, dt, heal, fl }) {
    const E = w.E, V = w.V, well = Math.max(heal, level * .24);
    const layer = (n, at, x, y, z, o) => { if (level >= at) return E.spr(n, 0, x, y, z, { ...o, map: HEALED }); E.spr(n, 0, x, y, z, o); if (heal > .02) E.spr(n, 0, x, y, z, { ...o, map: HEALED, show: clamp(heal * 1.5 - at * .15, 0, 1) }); };
    { const r = E.SPR.far.f[0], yy = Math.round(Y(34, .5)); layer('far', 3, X(0, .35), yy, -560); if (yy - r[5] > 0) E.spr('far', 0, X(0, .35), yy - r[5] * 2 + 1, -561, { sy: -1, map: level > 2 ? HEALED : null }); }
    layer('village', 2, X(0, .8), Y(0, .95), 0); layer('ground', 1, X(0), Y(0), 0); layer('ceil', 3, X(0, .62), Y(Math.max(176, V.top - 34), .8), -90); layer('fore', 1, X(0, 1.35), Y(-74, 1.3), 330, { bias: -.16 });
    // flags and lamps, once there's something to hang them out for
    LINES.forEach(([x, y, at], i) => { if (level < at) return; E.spr('garland', w.calm ? 0 : (w.time * 2.2 + i | 0) % 4, X(x, .86), Y(y, .9), -22); E.light(X(x, .86), Y(y - 20, .9), 30, 120, .34 * fl(i + 20), C.warm, .1); });
    // people out for a walk
    for (const p of FOLK.slice(0, SEEN[level])) {
      if (!w.calm) { if (p.wait > 0) p.wait -= dt; else { p.x += p.dir * dt * 9; p.f += dt * 6; if (Math.random() < dt * .12) p.wait = rand(1.5, 5); if (p.x > 270) p.dir = -1; if (p.x < -270) p.dir = 1; } }
      E.spr(p.kind ? 'gumB' : 'gumA', p.wait > 0 ? 0 : (p.f | 0) % 4, X(p.x, .97), Y(rise(p.x) + 5), -34, { sx: p.dir }); E.shadow(X(p.x, .97), Y(rise(p.x) + 3), -34, 9); if (!p.kind) E.light(X(p.x - p.dir * 8, .97), Y(rise(p.x) + 9), -16, 60, .3 * fl(p.x | 0), C.warm, .07);
    }
    // where it bleeds: sore places on the path that glow until the stop is clear, and then flower
    open = lerp(open, sore === 2 ? 1 : 0, 1 - Math.exp(-2.4 * dt));
    if (sore) SPOTS.forEach(([x, y], i) => {
      if (sore === 1) { const k = .6 + .4 * Math.sin(w.time * 2.6 + i * 1.9); E.fx(1, X(x), Y(y), 74, 15 + 4 * k, 9 + 2 * k, 0, 0, [.95, .16, .22], .55 + .3 * k, true); E.fx(5, X(x), Y(y), 75, 5.5, 3, 0, .1, [.72, .1, .2], 1, false); E.fx(0, X(x - 1.5), Y(y + 1), 76, .5, .5, 0, 0, [1, .75, .7], 1, false); if (i % 2) E.light(X(x), Y(y + 6), 96, 62, .34 * k, SORE, .06); }
      else for (let j = 0; j < 4; j++) { const k = clamp(open * 1.6 - j * .15, 0, 1); if (k > .05) E.fx(9, X(x + [0, -7, 7, 2][j]), Y(y + [3, 0, 1, -4][j]), 76 + j, (j ? 4.4 : 7) * k, (j ? 4.4 : 7) * k, 0, i + j + Math.sin(w.time + i) * .1, COLORS[(i + j) % 5], 1, false); }
    });
    const kept = Math.min(FLOWERS.length, level * 22 + grown * 4);
    FLOWERS.forEach((f, i) => { const k = i < kept ? 1 : clamp((heal - f.d) * 3, 0, 1); if (k > 0) E.fx(9, X(f.x), Y(f.y - 4), f.z, f.s * k, f.s * k, 0, f.r + (w.calm ? 0 : Math.sin(w.time + f.r) * .1), f.c, 1, false); });
    if (wrap) { twist(X(57), Y(30), 8, 1.15, .35 + (w.calm ? 0 : Math.sin(w.time * 1.7) * .16)); const k = Math.max(0, Math.sin(w.time * .9)) ** 18; if (k > .05) E.fx(2, X(61), Y(33), 10, 5 * k, 5 * k, 0, 0, [1, .95, .8], k, true); }
    if (w.raft) { const R = w.raft, f = w.calm ? 0 : (w.time * 3 | 0) % 4, x = R.x + R.dx; E.spr('pool', f, X(R.x + 6), Y(-14), 0); E.spr('raft', f, X(x), Y(-13 + ride(60)), 2, { rot: lean + (w.calm ? 0 : Math.sin(w.time * .9) * .006), free: true }); E.light(X(x + 50), Y(72), 60, 130, .5 * fl(31), C.warm, .13); }
    return well;
  }
  return { draw, ride, picture: n => ['mappic', HEALED.slice(0, n)], wrapper(on) { wrap = on; }, ribbon(x, y, a) { w.E.fx(0, x + .5, y + 15.5, 6, 3, 3.6, a, 0, [.17, .12, .24], 1, false); w.E.fx(0, x - 1, y + 14.5, 7, .5, 1.5, a, 0, [.42, .36, .52], 1, false); twist(x + .5, y + 5, -8, .9, a - .2); }, tilt(a) { lean = a; }, reset() { sore = open = lean = 0; }, cleared() { if (sore) sore = 2; },
    /* how well it is for good; and whether this stop bleeds */
    well(l, n) { level = clamp(l | 0, 0, 3); grown = n || 0; }, bleed(on) { sore = on ? 1 : 0; open = 0; } };
};
module.exports.candy = candy;
