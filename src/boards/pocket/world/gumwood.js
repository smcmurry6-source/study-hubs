/* Gumwood: the village under the gums, how well it is, and the raft at the bottom of it. burrow.js draws whoever is in it.
   It heals from the front to the back, a layer for each story night, and stays that way: well(level 0 to 3, how many bleeding
   places have ever been cleared). While a pocket is being cleared the rest of it brightens too, for as long as Timmy is there. */
'use strict';
const { PI, TAU, clamp, lerp, rand, pick, hex, C, across } = require('./kit.js');
const { HEALED } = require('./looks.js'), { candy } = require('./candy.js'), afloat = require('./afloat.js'), flood = require('./flood.js'), SORE = [1.6, .3, .35], COLORS = ['#f7abad', '#ffecd2', '#ffd977', '#d2c5e8', '#ff9c86'].map(hex);
module.exports = function gumwood(w) {
  const FLOWERS = Array.from({ length: 96 }, (_, i) => ({ x: -290 + (i * 37 % 96) * 6 + rand(-5, 5), y: i % 3 ? rand(9, 26) : rand(-9, -2), z: i % 3 ? -8 : 66, s: rand(3.4, 5.6), c: pick(COLORS), d: rand(0, .55), r: rand(0, 6) }));
  const SPOTS = [[-26, -5], [22, -9], [66, -6], [104, -10], [140, -5]], LINES = [[-118, 128, 2], [70, 136, 2], [236, 126, 3], [-268, 122, 3]];
  const FOLK = [[-150, 1, 0], [96, -1, 1], [196, -1, 0], [-10, 1, 1]].map(([x, dir, kind]) => ({ x, dir, kind, wait: 0, f: rand(0, 4) })), SEEN = [0, 1, 2, 4];
  let level = 0, grown = 0, sore = 0, open = 0, lean = 0, wrap = false, tim = null; const water = afloat(w, 78);
  /* a wrapper in the fence, until it's found (ui/notice.js); and what's tied round the lantern nobody lights, whose glass is dark */
  const twist = candy(w);
  const rise = x => 3 * Math.sin(x * .021 + 1) + 1.6 * Math.sin(x * .06 - 1.6);
  /* the water moves it, all the time, and rock() a lot */
  const ride = x => (w.calm ? 0 : Math.round(Math.sin(w.time * 1.35) * 1.6)) - (x - 60) * Math.sin(lean);      // whole pixels, and level unless it's rocked: a raft that's always a hair off level shimmers
  function draw({ X, Y, dt, heal, fl, wet }) {
    water.set(w.raft); const E = water.E, V = w.V, well = Math.max(heal, level * .24);
    const layer = across(E, V, (n, at, x, y, z, o) => { if (level >= at) return E.spr(n, 0, x, y, z, { ...o, map: HEALED }); E.spr(n, 0, x, y, z, o); if (heal > .02) E.spr(n, 0, x, y, z, { ...o, map: HEALED, show: clamp(heal * 1.5 - at * .15, 0, 1) }); });
    { const r = E.SPR.far.f[0], yy = Math.round(Y(34, .5)); layer('far', 3, X(0, .35), yy, -560); if (yy - r[5] > 0) E.spr('far', 0, X(0, .35), yy - r[5] * 2 + 1, -561, { sy: -1, map: level > 2 ? HEALED : null }); }
    layer('village', 2, X(0, .8), Y(0, .95), 0); layer('ground', 1, X(0), Y(0), 0); layer('ceil', 3, X(0, .62), Y(Math.max(176, V.top - 34), .8), -90); if (!wet && !w.raft) layer('fore', 1, X(0, 1.35), Y(-74, 1.3), 330, { bias: -.16 });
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
    if (wrap) { twist(X(57), Y(30), 8 - water.far(), 1.15, .35 + (w.calm ? 0 : Math.sin(w.time * 1.7) * .16)); const k = Math.max(0, Math.sin(w.time * .9)) ** 18; if (k > .05) E.fx(2, X(61), Y(33), 10, 5 * k, 5 * k, 0, 0, [1, .95, .8], k, true); }
    if (w.raft) { const R = w.raft, f = w.calm ? 0 : (w.time * 3 | 0) % 4, x = R.x + R.dx; flood(w, { X, Y, still: w.calm, lamps: [[x + 50, 1]] }); flood.ring(w, X(x), Y(-15), 66, 4, w.calm); w.E.spr('raft', f, X(x), Y(-13 + ride(60)), 2, lean ? { rot: lean, free: true } : {}); for (const e of [w.E, E]) e.light(X(x + 50), Y(72), 60, 130, .5 * fl(31), C.warm, e === E ? 0 : .13); /* on who's aboard, and on the house behind */ water.shade(tim, X, Y); }
    return well;
  }
  const tilt = a => { lean = a; };
  /* ways of doing things (burrow.js WAYS) that are only its own germs' */
  function ways({ T, on, pose, setA, frames, near, back, rest, setPlates, sparkle, falling, WAYS }) {
    tim = T;
    const { wait, tween, bit, burst, ring, puffs, shake, slash, sfx } = w;
    return {
      /* The Gumboil has been holding that in */
      async gush(F, hits, land) { pose(F, 'puff', 0); for (let j = 0; j < 7; j++) { if (j === 3) F.f = 1; F.sx = 1 + j * .025; F.sy = 1 + j * .012; shake(j * .5); await wait(62); } for (let i = 0; i < hits.length; i++) { pose(F, 'spit', 0); F.sx = 1.14; F.sy = .86; sfx('splash', F.x); shake(6); for (let j = 0; j < 46; j++) bit({ k: 7, x: F.x - 30, y: 62 + rand(-10, 10), vx: -(F.x - T.home) / .4 * rand(.6, 1.15), vy: rand(10, 90), g: 230, dr: .3, s: rand(3.4, 8.5), s1: 2.4, life: rand(.45, .75), c: pick(F.L.goo), z: 92 }); await wait(330); sfx('splat', T.x); burst(T.x + 6, 30, 18, { k: 7, c: F.L.goo, v: 120, up: 60, s: 3, life: .8, z: 94 }); ring(T.x + 6, 30, F.L.goo[0], 48, .3); shake(7); land(hits[i], i, true); F.f = 1; await wait(280); } },
      /* Fuso stretches out both arms, and whoever is beside it takes hold: the tartar runs from hand to hand */
      async link(F, hits, land, m, tartar, n) {
        pose(F, 'link', 0); await wait(120); F.f = 1; await wait(130); F.f = 2; const all = on(), y = g => 36 * g.k - g.d; sfx('link', F.x); sparkle(F.x, y(F));
        for (const g of all) if (g !== F) { for (let i = 0; i <= 10; i++) bit({ k: 0, x: lerp(F.x, g.x, i / 10), y: lerp(y(F), y(g), i / 10) + Math.sin(i / 10 * PI) * 12, s: 1.8, life: .3 + i * .05, c: C.gold, z: 95, add: true }); sparkle(g.x, y(g)); g.sx = 1.08; g.sy = .94; }
        await wait(200); setPlates(n, tartar, true); sfx('grow', F.x); shake(3); for (const g of all) ring(g.x, y(g), C.rock[2], 48 * g.k, .4); await wait(180);
        if (hits.length) await WAYS.dart(F, hits, land);
      },
      /* one fist after the other, round and round */
      async swing(F, hits, land) {
        await frames(F, 'wind', [0, 1], 90); F.ghost = 1; await tween(150, k => near(F, k, F.home, T.home + F.L.reach - 8, 8), 'in'); F.ghost = 0;
        for (let i = 0; i < hits.length; i++) { const up = i % 2; await frames(F, 'swing', up ? [2] : [0], 95); F.f = up ? 3 : 1; sfx('bite', T.x + 20); slash(T.x + 22, up ? 28 : 46, up ? -2.4 : 2.5, C.gold, 36, .24, up ? -1 : 1); land(hits[i], i); await wait(140); } await back(F);
      },
      async poke(F, hits, land) { for (let i = 0; i < hits.length; i++) { await frames(F, 'wind', [0, 1], 110); await tween(190, k => near(F, k, F.home, T.home + F.L.reach + 14, 7)); pose(F, 'poke', 0); await wait(80); F.f = 1; sfx('bite', T.x + 20); slash(T.x + 26, 26, PI, C.white, 24, .18); land(hits[i], i); await wait(140); F.f = 2; await wait(60); await back(F, 260); } },
      async grind(F, hits, land) {
        await WAYS.stomp(F, T.home + F.L.reach - 6); for (let i = 0; i < hits.length; i++) { pose(F, 'grind', i % 2 * 2); await wait(110); sfx('rock', T.x + 20); F.f = i % 2 * 2 + 1; for (let j = 0; j < 3; j++) { burst(T.x + 22, 26, 4, { c: C.rock, v: 110, up: 40, s: 1.8, spin: true, life: .6 }); shake(2.4); await wait(40); } land(hits[i], i); await wait(130); } await back(F, 420);
      },
      /* both fists over his head, then the ground: what was loose in the roof comes down on Timmy */
      async rocks(F, hits, land) {
        await frames(F, 'heave', [0, 1, 1], 130); await wait(160); F.f = 2; sfx('slam', F.x); shake(10); w.punch = Math.max(w.punch, .06); puffs(F.x, 3 - F.d, 16, { w: 60 }); ring(F.x, 8 - F.d, C.rock[2], 90, .5); await wait(130); F.f = 3;
        for (let j = 0; j < 7; j++) falling.push({ x: T.home + (j - 3) * 11 + rand(-3, 3), y: 190 + rand(0, 90), v: 0, r: rand(0, 6), vr: rand(-6, 6), f: j % 5, s: j === 3 ? 1.5 : rand(.7, 1.1) });
        sfx('rocks', T.x, 250); await wait(430); for (let i = 0; i < hits.length; i++) { shake(8); puffs(T.x, 2, 14, { w: 40 }); land(hits[i], i, true); await wait(260); }
      },
      /* the whole raft goes over on one side, and the water comes in */
      async rock(F, hits, land) {
        on().forEach(g => setA(g, 'roar', 14)); await tween(620, k => { tilt(Math.sin(k * PI * 2) * .07 * (1 - k * .3)); }, 'lin'); tilt(0); sfx('splash', T.x); shake(6); for (let i = 0; i < 26; i++) bit({ k: 7, x: -30 + rand(-10, 20), y: rand(4, 30), vx: rand(-150, -50), vy: rand(40, 130), g: 260, s: rand(1.6, 3.2), life: rand(.5, .9), c: pick([hex('#cd9dbb'), hex('#eccbd4'), C.white]), z: 90 }); await wait(200); hits.forEach((h, i) => land(h, i, true)); await wait(260); on().forEach(rest);
      },
    };
  }
  const place = { draw, back: water.E, env: water.fog, ride, ways, picture: n => ['mappic', HEALED.slice(0, n)], wrapper(on) { wrap = on; }, ribbon(x, y, a) { if (!place.oil) { w.E.fx(0, x + .5, y + 15.5, 6, 3, 3.6, a, 0, [.17, .12, .24], 1, false); w.E.fx(0, x - 1, y + 14.5, 7, .5, 1.5, a, 0, [.42, .36, .52], 1, false); } twist(x + .5, y + 5, -8, .9, a - .2); }, tilt, reset() { sore = open = lean = 0; }, cleared() { if (sore) sore = 2; },
    /* how well it is for good; and whether this stop bleeds. oil: the lantern nobody lights has been lit (film 5) */
    well(l, n) { level = clamp(l | 0, 0, 3); grown = n || 0; }, bleed(on) { sore = on ? 1 : 0; open = 0; } }; return place;
};
