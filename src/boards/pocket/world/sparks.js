/* Particles: sparks, goo, dust, hearts and rings. bit() adds one; the rest are bursts of them. */
'use strict';
const { TAU, lerp, rand, pick, C } = require('./kit.js');
module.exports = function sparks(w) {
  const calm = w.calm, bits = [];
  function bit(o) { if (bits.length < 420) bits.push({ k: 0, x: 0, y: 0, z: 40, vx: 0, vy: 0, g: 0, dr: 0, s: 1, s1: null, rot: 0, vr: 0, life: .6, t: 0, c: C.white, a: 1, add: false, floor: null, ...o }); }
  function burst(x, y, n, o = {}) { if (calm) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = o.dir != null ? o.dir + rand(-1, 1) * (o.arc || .6) : rand(0, TAU), v = rand(.3, 1) * (o.v || 80); bit({ x: x + rand(-1, 1) * (o.w || 2), y: y + rand(-1, 1) * (o.h || 2), vx: Math.cos(a) * v, vy: Math.sin(a) * v + (o.up || 0), g: o.g == null ? 260 : o.g, dr: o.dr || 1, s: rand(.7, 1.3) * (o.s || 1.5), s1: o.s1 == null ? null : o.s1, k: o.k || 0, c: Array.isArray(o.c[0]) ? pick(o.c) : o.c, life: rand(.6, 1.1) * (o.life || .7), add: o.add, z: o.z == null ? 60 : o.z, floor: o.floor === undefined ? 0 : o.floor, a: o.a || 1, rot: o.k === 7 ? 0 : rand(0, TAU) * (o.spin ? 1 : 0), vr: o.spin ? rand(-8, 8) : 0 }); } }
  const ring = (x, y, c, s = 34, life = .38, z = 70) => bit({ k: 3, x, y, z, s: 4, s1: s, life, c, add: true }), glow = (x, y, c, s = 40, life = .25, z = 80) => bit({ k: 1, x, y, z, s, s1: s * .4, life, c, add: true, a: .9 });
  const slash = (x, y, rot, c, s = 34, life = .26, flip = 1) => bit({ k: 4, x, y, z: 90, s, sy: s * flip, s1: s * 1.12, rot, life, c, add: false }), puffs = (x, y, n, o = {}) => burst(x, y, n, { k: 5, c: C.dust, v: 34, up: 12, g: -14, dr: 2.5, s: 4, s1: 7, life: .65, floor: null, z: 30, w: 8, a: .9, ...o });
  // Short equal steps keep fast sparks and falling chips on the same trajectories at 30, 60 and 120 Hz.
  function moveBits(dt) {
    const steps = Math.min(16, Math.ceil(dt * 120 - 1e-8));
    for (let i = 0; i < steps; i++) integrate(dt / steps);
  }
  function integrate(dt) { for (let i = bits.length; i--;) { const b = bits[i]; b.t += dt; if (b.t >= b.life) { bits[i] = bits[bits.length - 1]; bits.pop(); continue; } b.vy -= b.g * dt; const d = Math.exp(-b.dr * dt); b.vx *= d; if (b.dr > 1.5) b.vy *= d; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; if (b.floor != null && b.y < b.floor && b.vy < 0) { b.y = b.floor; b.vy *= -.35; b.vx *= .55; if (Math.abs(b.vy) < 14) { b.vy = 0; b.g = 0; b.vx = 0; } } } }
  function drawBits(X, Y) { for (const b of bits) { const k = b.t / b.life, s = b.s1 == null ? b.s : lerp(b.s, b.s1, 1 - (1 - k) * (1 - k)), a = b.k === 0 || b.k === 2 || b.k === 7 || b.k === 8 ? (k > .75 ? (1 - k) * 4 : 1) : b.k === 1 ? 1 - k : 1; w.E.fx(b.k, X(b), Y(b), b.z, Math.max(.5, s), b.sy ? Math.max(.5, s) * Math.sign(b.sy) : Math.max(.5, s), b.rot, k, b.c, a * b.a, b.add); } }
  return { bit, burst, ring, glow, slash, puffs, moveBits, drawBits, clearBits() { bits.length = 0; } };
};
