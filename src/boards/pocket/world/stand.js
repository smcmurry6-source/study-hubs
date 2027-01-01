/* The end of a night, in the place it was fought in (ui/pay.js is the page over it): it wakes up, something of its own comes up out of the ground for Timmy to stand on, he runs and hops up, and a smaller one comes up for each
   thing he found. Everything here is lit by the place's own lights. Its pictures are a sheet of their own (stands.json, tools/pocket/bake/win.glsl), which takes the yard's turn while it's night. In more.js. */
'use strict';
const { PI, C, lerp, rand, pick, hex, EASE } = require('./kit.js'), IDS = ['gumwood', 'enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair', 'finale'];
/* what's in the air of each, falling (or, with up, rising), and what color it cheers in */
const AIR = {
  gumwood: { c: ['#acdb69', '#76bd54', '#fbd36b', '#f07a62'], leaf: 1, v: -17 }, enamel: { c: ['#ffffff', '#e8f1fc', '#b3e6fa'], v: -20 }, canals: { c: ['#ffd36b', '#ffa381', '#92d5c7'], v: -15, glow: 1 }, bridgeworks: { c: ['#ffd977', '#ffbb4d', '#fffbd9'], v: 26, glow: 1 },
  papilla: { c: ['#f7abad', '#ffcfc4', '#b3e6fa', '#d2c5e8'], leaf: 1, v: -15 }, echo: { c: ['#7fcaf0', '#b3e6fa', '#d2c5e8'], v: 13, glow: 1 }, redline: { c: ['#ffd36b', '#f07a62', '#fff7e2'], leaf: 1, v: -22 }, fair: { c: ['#f07a62', '#ffd36b', '#5fc7a0', '#7fcaf0', '#f7abad'], leaf: 1, v: -26 }, finale: { c: ['#fff1d6', '#ffd36b'], v: 9, glow: 1 },
};
for (const k in AIR) AIR[k].c = AIR[k].c.map(hex);
/* where so many of them go, either side of him, so nothing's behind him. Without him, in a row beside him */
const SIDES = [-68, 68, -100, 100, -132, 132], ROW = [-10, 30, 70, 110];
/* o: { won, clear (the story's told here), flowers: is it better for it, wide: how much of the place is in the picture, prizes: [{ germ: a friend's id } or {}], on(what, i): the page's share: 'up', 'top', 'prize', 'done' } */
module.exports = (id, o) => (w, T, K) => {
  const i = IDS.indexOf(id), A = AIR[id], pod = { k: 0, x: 0 }, stands = o.prizes.slice(0, o.won ? o.most : 4).map((p, n) => ({ ...p, x: (o.won ? SIDES : ROW)[n], k: 0, hop: 0 })), look = stands.map(s => s.germ && K.look(s.germ)); let off = false, shots = 0, rest = 0;
  w.span = { width: o.wide, x: o.won ? 0 : 14, high: 104, feet: o.feet }; K.home();
  const up = async (s, x, big) => { w.sfx(big ? 'getup' : 'grow', x); w.puffs(x, 2, big ? 14 : 5, { w: big ? 44 : 12, z: 60 }); if (big) w.shake(4); w.burst(x, 4, big ? 18 : 6, { c: A.c, v: big ? 120 : 80, up: 70, s: 2, spin: true, life: .8, z: 70 }); await w.tween(big ? 520 : 360, k => { s.k = k; }, 'back'); };
  const shell = () => { const x = rand(-88, 88), y = rand(92, 138), c = pick(A.c); w.sfx('poof', x); w.ring(x, y, c, 42, .6, -4); w.glow(x, y, c, 46, .35, -4); w.burst(x, y, 26, { k: 2, c: [c, C.white, c], v: 130, g: 70, dr: 2.2, s: 4, s1: .5, life: 1.2, add: true, floor: null, z: -4 }); };
  const gone = () => off || w.stand !== me;
  async function run() {
    const calm = w.calm;
    if (calm) { if (o.won && o.better) K.heal(); pod.k = 1; stands.forEach(s => { s.k = 1; }); if (o.won) { T.x = 0; T.on = 20; K.rest(T); } stands.forEach((_, n) => o.on('prize', n)); o.on('top'); o.on('done'); return; }
    if (o.won) {
      if (o.better) { K.heal(); w.sfx('bloom', T.x); for (let r = 0; r < 3; r++) w.later(() => { if (!gone()) w.ring(T.x, 20, A.c[r % A.c.length], 150 + r * 50, .8, -10); }, r * 150 / w.pace); }
      await w.wait(420); if (gone()) return; o.on('up'); const rise = up(pod, 0, true); pod.up = true; await w.wait(240); if (gone()) return;
      /* he runs for it, and up in one */
      const a = T.x, side = a > 0 ? 1 : -1, edge = side * 54; K.setA(T, 'run', 14); await w.tween(Math.max(160, Math.abs(a - edge) * 7), k => { T.x = lerp(a, edge, k); }, 'lin'); await rise; if (gone()) return;
      T.sx = 1.2; T.sy = .8; await w.wait(60); w.sfx('throw', T.x); K.pose(T, 'cheer', 1); await w.tween(430, k => { T.x = lerp(edge, 0, k); T.on = lerp(0, 20, k); T.y = Math.sin(k * PI) * 44; }, 'lin'); if (gone()) return;
      T.y = 0; T.sx = 1.25; T.sy = .76; w.shake(4); w.punch = .05; w.puffs(0, 22, 9, { w: 26 }); w.ring(0, 40, C.gold, 90, .5); pod.k = .93; w.tween(260, k => { pod.k = lerp(.93, 1, k); }, 'back'); K.rest(T); o.on('top'); K.cheer(3); shell(); await w.wait(260);
    } else { K.clear(); await w.wait(600); o.on('top'); }
    for (let n = 0; n < stands.length; n++) { if (gone()) return; const s = stands[n]; up(s, s.x); await w.wait(130); if (gone()) return; o.on('prize', n); await w.wait(230); }
    await w.wait(520); if (gone()) return; shots = o.won ? o.clear ? 14 : 4 : 0; o.on('done');
  }
  const me = {
    run, stop() { off = true; }, at: n => ({ x: stands[n].x, y: 18 + stands[n].hop }), count: stands.length,
    /* it's landed on its stand, or it's been picked */
    land(n) { const s = stands[n]; if (!s || gone()) return; if (s.germ) s.here = true; if (w.calm) return; w.ring(s.x, 30, C.gold, 34, .4); w.glow(s.x, 30, C.gold, 34, .3); w.burst(s.x, 24, 9, { k: 2, c: C.spark, v: 80, up: 50, g: 90, s: 4, s1: .5, life: .7, add: true, floor: null, z: 90 }); s.k = .8; w.tween(300, k => { s.k = lerp(.8, 1, k); }, 'back'); w.tween(330, k => { s.hop = Math.sin(k * PI) * 12; }, 'lin'); },
    draw({ X, Y, dt, fl }) {
      const base = Y(-3);
      if (o.won && pod.k > 0) { w.E.spr('pod' + i, 0, X(0), base, -14, { sx: .8 + .2 * pod.k, sy: pod.k, bias: .1 }); w.E.shadow(X(0), base + 2, 0, 58); w.E.light(X(0), Y(86), 90, 130, (id === 'fair' || id === 'enamel' ? .26 : .5) * pod.k * fl(3), C.warm, .07); if (id === 'echo' || id === 'fair') w.E.light(X(0), Y(16), 60, 80, .4 * pod.k * fl(5), id === 'echo' ? C.cool : C.warm, .1); }
      stands.forEach((s, n) => {
        if (s.k <= 0) return; w.E.spr('st' + i, 0, X(s.x), base, 10, { sx: .7 + .3 * s.k, sy: s.k, bias: .1 }); w.E.shadow(X(s.x), base + 2, 8, 16); w.E.light(X(s.x), Y(44), 60, 50, .34 * s.k * fl(n), C.warm, .05);
        if (s.here) { const L = look[n], b = w.calm ? 0 : Math.abs(Math.sin(w.time * 3.4 + n)) * 3; w.E.spr(L.small || 'baby', b > 1 ? 1 : (w.time * 3 | 0) % 2 ? 0 : 3, X(s.x), Y(14 + s.hop + b), 26, { sx: s.x > 0 ? 1 : -1, bias: .1, map: L.map }); }
      });
      if (w.calm || !o.won || !pod.up) return;
      if (Math.random() < dt * 9) w.bit({ k: A.glow && Math.random() < .5 ? 2 : 0, x: rand(-150, 150), y: A.v > 0 ? rand(0, 30) : 190, vx: rand(-9, 9), vy: A.v * rand(.7, 1.4), s: A.leaf ? pick([1.2, 1.8]) : 1, life: A.v > 0 ? 3 : 8, c: pick(A.c), z: pick([-30, 60, 110]), rot: rand(0, 6), vr: A.leaf ? rand(-3, 3) : 0, add: !!A.glow, floor: A.v > 0 ? null : 0, dr: .01 });
      if (shots && (rest -= dt) < 0) { shots--; rest = rand(.5, 1.1); shell(); if (shots % 4 === 1 && T.set === 'idle') K.cheer(1); }
    },
  };
  return me;
};
