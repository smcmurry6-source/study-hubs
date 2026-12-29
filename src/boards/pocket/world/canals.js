/* The Canals: a sunken city by moonlight, inside a tooth. As enamel.js, it draws the place, and burrow.js draws whoever is in it.
   It heals from the front to the back, a layer for each story night: the water clears, the houses across it are lit and lived in, and the far towers come out of the mist. In the region's own script (regions/canals.js).
     glare, env, props    as enamel.js's (and no lanterns on cords: there's nothing up there to hang them from)         ways  how its germs attack (burrow.js WAYS): the ones only they have
     wet       what splashes here                             ride  how far up a boat is, at x
   w.crew is the boat a Raft comes in ({ x, dx, away }): burrow.js puts them in it, and it's drawn here, half behind them and half in front.
   A boat is in the water, in front of the quay and its poles, but who's in it stands as deep as anyone on the paving. So while there's one, everything else here is drawn FAR further back (film()'s boat: there's one in the film). */
'use strict';
const { PI, TAU, clamp, lerp, rand, pick, hex, C } = require('./kit.js'), { candy } = require('./candy.js');
/* baked in stone, water and brick; sore, and well */
const SORE = [[34, 114], [13, 115]], HEALED = [[34, 116], [13, 117], [43, 118]];
const MOON = hex('#f3efd2'), PALE = hex('#cfe6f2'), MURK = ['#6f8a5e', '#8fa66b', '#53704f'].map(hex), SPRAY = ['#8fd3dd', '#d9f4f2', '#ffffff'].map(hex), PETALS = ['#ffffff', '#ffd9e4', '#fff0c4', '#f7b9cf'].map(hex), BOLT = ['#ffffff', '#ffe98a', '#a9ecff'].map(hex), WORDS = ['#3c3357', '#5d4f7e', '#8a7bb0'].map(hex), PAPER = hex('#f6f1e2'), FOLD = hex('#c9c6d6'), CUT = [.7, .72, .9], POLE = ['#2e7d74', '#cfd6e6', '#d98f3f'].map(hex);
/* the arrow and the two sets of initials, a pixel to a letter: ending.js holds a lamp to them */
const CARVING = ['..............#', '...............#', '#################', '...............#', '..............#', '', '', '.###......#', '#...#.....#', '#...#.....#', '#####.....#..........##', '#...#.....#.........#', '#...#.....#..........#', '#...#..#..####..#.....#', '....................##'];
const FAR = 82;
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
module.exports = function canals(w) {
  const twist = candy(w), STARS = Array.from({ length: 80 }, () => ({ x: rand(-330, 330), y: rand(80, 330), p: rand(0, TAU), s: Math.random() < .2 ? 1 : .5 }));
  /* light lying on the water, in flat pieces: on the canal in front, and on the one behind */
  const GLINTS = Array.from({ length: 74 }, (_, i) => ({ x: -330 + i * 9 + rand(-4, 4), y: i % 4 ? -rand(44, 86) : rand(6, 15), back: !(i % 4), p: rand(0, TAU), n: rand(3, 9) }));
  const LILIES = Array.from({ length: 46 }, (_, i) => ({ x: -300 + (i * 17 % 46) * 13.2 + rand(-5, 5), y: -rand(48, 80), s: rand(3, 5), c: pick(PETALS), d: rand(0, .55), r: rand(0, 6), p: rand(0, TAU) }));
  const LINES = [[-60, 122, 2], [186, 128, 2], [-258, 124, 3], [300, 120, 3]], FOLK = [[-150, 1, 0], [118, -1, 1], [226, -1, 0], [-20, 1, 1]].map(([x, dir, kind]) => ({ x, dir, kind, wait: 0, f: rand(0, 4) })), SEEN = [0, 1, 2, 4], BELOW = [[-150, -62], [30, -60], [236, -61]], BOATS = [[66, -26, 0], [-92, -50, 2], [196, -46, 4]];
  let level = 0, wrap = false, asleep = false, afloat = false, far = 0, tim = null;
  const back = f => (...a) => { a[f === 'spr' ? 4 : f === 'fx' ? 3 : 2] -= far; w.E[f](...a); }, BACK = { spr: back('spr'), fx: back('fx'), light: back('light'), shadow: back('shadow') };
  const rise = x => 1.4 * Math.sin(x * .019 + 2) + .8 * Math.sin(x * .053), ride = x => w.calm ? 0 : Math.sin(w.time * 1.3) * 1.5 + (x - 65) * .012 * Math.sin(w.time * .9), pure = heal => level ? 1 : clamp(heal * 1.4, 0, 1);
  function draw({ X, Y, dt, heal, fl }) {
    far = w.crew || afloat ? FAR : 0; const E = BACK, V = w.V, well = Math.max(heal, level * .24), t = w.calm ? 0 : w.time, clear = pure(heal);
    const layer = (n, at, x, y, z, o) => { if (level >= at) return E.spr(n, 0, x, y, z, { ...o, map: HEALED }); E.spr(n, 0, x, y, z, { ...o, map: SORE }); if (heal > .02) E.spr(n, 0, x, y, z, { ...o, map: HEALED, show: clamp(heal * 1.5 - at * .15, 0, 1) }); };
    // the stars, and the moon that does most of the lighting
    for (const s of STARS) E.fx(0, X(s.x, .1), Y(s.y, .12), -600, s.s, s.s, 0, 0, PALE, .3 + .45 * Math.max(0, Math.sin(t * 1.2 + s.p)), true);
    { const x = X(-26, .1), y = Y(212, .12); E.fx(1, x, y, -596, 86, 86, 0, 0, PALE, .3 + well * .14, true); E.fx(1, x, y, -595, 36, 36, 0, 0, MOON, .5, true); E.fx(7, x, y, -594, 17, 17, 0, 0, MOON, 1, false); for (const [a, b, s] of [[-5, 4, 3], [5, -3, 2.4], [2, 8, 1.7], [-7, -6, 1.6]]) E.fx(7, x + a, y - b, -592, s, s, 0, 0, [.8, .77, .66], .55, false); }
    layer('cfar', 3, X(0, .35), Y(30, .5), -560); layer('cvillage', 2, X(0, .8), Y(0, .95), 0); layer('cground', 1, X(0), Y(0), 0); layer('cceil', 3, X(0, .62), Y(Math.max(178, V.top - 26), .8), -90); layer('cfore', 1, X(0, 1.35), Y(-76, 1.3), 330, { bias: -.16 });
    // a gondola, with nobody in it. It never gets anywhere, and never hurries (LORE.md)
    if (!asleep) { const x = 104 + Math.sin(t * .11) * 16; E.spr('gondola', w.calm ? 0 : (t * 2 | 0) % 4, X(x, .86), Y(9 + Math.sin(t * .8), .9), -42, { sx: Math.cos(t * .11) < 0 ? -1 : 1 }); E.light(X(x + 30, .86), Y(26, .9), -10, 60, .22, C.warm, .06); }
    // light on the water, and lamps under it, where somebody still lives
    for (const g of GLINTS) { const k = Math.max(0, Math.sin(t * .9 + g.p)); if (k < .25) continue; const p = g.back ? .86 : 1.06; E.fx(0, X(g.x + Math.sin(t * .5 + g.p) * 3, p), Y(g.y, p), g.back ? -46 : 96, g.n * k, .5, 0, 0, clear > .5 ? SPRAY[1] : MURK[1], (.2 + .4 * clear) * k, true); }
    E.light(X(-140), Y(60), 84, 120, .4 * fl(1), C.warm, 0); E.light(X(150), Y(60), 84, 130, .42 * fl(2), C.warm, 0);
    BELOW.forEach(([x, y], i) => { E.light(X(x), Y(y), 80, 74, (.24 + .3 * clear) * fl(i + 40), C.warm, .05 + .07 * clear); });
    E.light(X(24, .8), Y(69, .95), 30, 120, .5 * fl(8), C.warm, .13); E.light(X(196, .8), Y(30, .95), 34, 100, .4 * fl(9), C.warm, .1); if (level > 1) for (const [x, y] of [[-312, 40], [-206, 36], [-106, 66], [118, 34], [300, 38]]) E.light(X(x, .8), Y(y, .95), 34, 90, .34 * fl(x), C.warm, .07);
    for (const x of [-285, -95, 95, 285]) E.light(X(x, .62), Y(Math.max(178, V.top - 26) - 97, .8), -60, 90, .3 * fl(x), C.warm, .09);
    LINES.forEach(([x, y, at], i) => { if (level < at) return; E.spr('cgarland', w.calm ? 0 : (w.time * 2.2 + i | 0) % 4, X(x, .86), Y(y, .9), -22); E.light(X(x, .86), Y(y - 20, .9), 30, 120, .34 * fl(i + 20), C.warm, .1); });
    for (const p of FOLK.slice(0, asleep ? 0 : SEEN[level])) {
      if (!w.calm) { if (p.wait > 0) p.wait -= dt; else { p.x += p.dir * dt * 8; p.f += dt * 6; if (Math.random() < dt * .12) p.wait = rand(1.5, 5); if (p.x > 270) p.dir = -1; if (p.x < -270) p.dir = 1; } }
      E.spr(p.kind ? 'canB' : 'canA', p.wait > 0 ? 0 : (p.f | 0) % 4, X(p.x, .97), Y(rise(p.x) + 3), -22, { sx: p.dir }); E.shadow(X(p.x, .97), Y(rise(p.x) + 1), -22, 9);
    }
    // what comes up: murk while it's sore, then water lilies, and boats somebody folded
    if (clear < 1 && !w.calm && Math.random() < dt * 5) { const x = V.x + rand(-140, 140), y = -rand(46, 74); w.bit({ k: 3, x, y, vy: rand(2, 5), s: 1, s1: rand(3, 6), life: rand(.6, 1.2), c: pick(MURK), z: 98 - far, a: .8 * (1 - clear) }); }
    const kept = Math.min(LILIES.length, level * 15); LILIES.forEach((f, i) => { const k = i < kept ? 1 : clamp((heal - f.d) * 3, 0, 1); if (k <= 0) return; const y = f.y + Math.sin(t * 1.1 + f.p) * 1.2, x = X(f.x, 1.06); E.fx(1, x, Y(y - 3, 1.06), 97, f.s * 1.7 * k, f.s * .55 * k, 0, 0, [.24, .5, .34], .9, false); E.fx(9, x, Y(y, 1.06), 100, f.s * k, f.s * k * .8, 0, f.r, f.c, 1, false); });
    if (level > 1) for (const [x0, y0, p] of BOATS.slice(0, level)) { const x = X(x0 + Math.sin(t * .2 + p) * 7, 1.02), y = Y(y0 + Math.sin(t * 1.2 + p) * 1.3, 1.02); for (const [dx, dy, a, b, c] of [[0, 1, 9, 2, FOLD], [0, -1, 11, 1, PAPER], [0, 3, 6, 1, FOLD], [1, -4, 5, 2, PAPER], [1, -7, 3, 2, PAPER], [1, -10, 1.4, 1.4, PAPER], [-2, -4, 1.5, 2, FOLD]]) E.fx(0, x + dx, y + dy, far ? 66 : 104, a, b, 0, 0, c, 1, false); }
    // at the very end of it, where no patient could reach: an arrow, and whoever cut it
    if (level > 2) { const x0 = X(-36), y0 = Y(-17); CARVING.forEach((row, y) => { for (let x = 0; x < row.length; x++) if (row[x] === '#') E.fx(0, x0 + x, y0 + y, 66, .5, .5, 0, 0, CUT, 1, false); }); }
    // the boat a Raft comes in: the far side of it and its mast, then, in front of whoever's in it, the near side
    if (w.crew) { const R = w.crew; if (R.away) R.dx += dt * (30 + R.dx * .8); if (R.dx < 400) { const f = w.calm ? 0 : (w.time * 3 | 0) % 4, x = X(R.x + R.dx), y = Y(ride(65) - 12), rot = w.calm ? 0 : Math.sin(w.time * .9) * .012; w.E.spr('crewb', f, x, y, 2, { rot, free: true }); w.E.spr('crew', f, x, y, 92, { rot, free: true }); w.E.light(x + 34, y - 78, 60, 120, .45 * fl(31), C.warm, .12); }
      if (tim) E.shadow(X(tim.x), Y(-3) + 2, 16, Math.max(8, 25 - tim.y * .2)); }
    for (let y = -34, i = 0; y < 38; y += 4, i++) { const x = X(118) + (y + 34) * .03, d = i % 4; E.fx(0, x, Y(y), 70, 2.5, 2, 0, 0, POLE[d < 2 ? 0 : 1], 1, false); E.fx(0, x + (d % 2 ? 1.2 : -1.2), Y(y), 70.2, 1.3, 2, 0, 0, POLE[d < 1 || d > 2 ? 0 : 1], 1, false); if (y > 33) E.fx(7, x, Y(y + 5), 70.3, 4, 4, 0, 0, POLE[2], 1, false); }
    if (wrap) { twist(X(118), Y(26), 74 - far, 1.15, .5 + Math.sin(t * 1.7) * .1); const k = Math.max(0, Math.sin(t * .9)) ** 18; if (k > .05) E.fx(2, X(122), Y(29), 76, 5 * k, 5 * k, 0, 0, [1, .95, .8], k, true); }
    return well;
  }
  /* moonlight, and green water while it's sore: blue, and warmer, as it heals */
  function env(e, well, mad) { return { ...e, amb: [.23 + well * .08, .12, 0, 0], moon: [.2, .8, -.56, .34 + well * .1], moonC: [.72, .95, 1.4, 1], fog: [-60 - far, 560, .6, 0], fogC: [...(mad ? [.36, .16, .3] : mix([.14, .23, .27], [.2, .36, .54], well)), 1], bg0: mix([.035, .06, .10], [.04, .08, .2], well), bg1: mix([.08, .15, .18], [.11, .22, .38], well), ray: [.1 + well * .08, e.ray[1], e.ray[2], e.ray[3]], vig: .46 - well * .2 }; }
  /* its germs' own ways of doing things. g: what burrow.js lends */
  function ways({ T, pose, setA, frames, near, back, goo }) {
    tim = T;
    const { wait, tween, bit, burst, ring, glow, puffs, shake, slash, sfx } = w;
    /* a line of light from one place to another, never the same way twice */
    function bolt(x0, y0, x1, y1, wide = 1) { const n = 7; let px = x0, py = y0; for (let i = 1; i <= n; i++) { const k = i / n, x = lerp(x0, x1, k) + (i < n ? rand(-6, 6) : 0), y = lerp(y0, y1, k) + (i < n ? rand(-11, 11) : 0), m = Math.max(2, Math.hypot(x - px, y - py) / 2.4 | 0); for (let j = 0; j < m; j++) bit({ k: 0, x: lerp(px, x, j / m), y: lerp(py, y, j / m), s: 1.5 * wide, s1: .4, life: rand(.1, .2), c: BOLT[j % 3], z: 96, add: true }); px = x; py = y; } glow(x1, y1, BOLT[1], 40 * wide, .2); burst(x1, y1, 9 * wide, { k: 2, c: BOLT, v: 150, up: 40, s: 3.4, s1: .5, life: .4, add: true, floor: null, z: 94 }); }
    /* water, from x, y to Timmy */
    async function toss(x, y, c, ms, s = 1, up = 30) { const at = { x, y }; await tween(ms, k => { at.x = lerp(x, T.home + 12, k); at.y = lerp(y, 34, k) + Math.sin(k * PI) * up; bit({ k: 7, x: at.x, y: at.y, s: 4.6 * s, s1: 2.6 * s, life: .09, c: c[0], z: 92 }); if (!w.calm) bit({ k: 7, x: at.x + 4, y: at.y, s: 1.7 * s, life: .3, c: pick(c), g: 90, z: 60 }); }, 'lin'); sfx('splat', at.x); burst(at.x, at.y, 12 * s, { k: 7, c, v: 120, up: 50, s: 2.1, life: .6 }); }
    return {
      /* a wisp holds it in as long as it can */
      async zap(F, hits, land) { await frames(F, 'wind', [0, 1], 90); setA(F, 'zap', 20); for (let i = 0; i < hits.length; i++) { for (let j = 0; j < 3; j++) { burst(F.x, 44 * F.k - F.d, 3, { k: 2, c: BOLT, v: 80, g: 0, s: 3, s1: .4, life: .25, add: true, floor: null, z: 94 }); await wait(34); } sfx('dart', F.x); bolt(F.x - 18, 46 * F.k - F.d, T.x + 8, rand(28, 44)); shake(2.4); land(hits[i], i); await wait(150); } },
      /* and then it can't: straight through him, and out the other side */
      async shoot(F, hits, land) { await frames(F, 'wind', [0, 1, 1], 100); setA(F, 'zap', 24); glow(F.x, 44, BOLT[1], 60, .3); await wait(180); for (let i = 0; i < hits.length; i++) { F.ghost = 1; pose(F, 'bite', 1); sfx('spin', F.x); let hit = false; const a = F.x; await tween(210, k => { F.x = lerp(a, T.home - 60, k); F.y = Math.abs(Math.sin(k * PI * 3)) * 18; if (!w.calm) bit({ k: 2, x: F.x + 12, y: F.y + 34, s: 4, s1: .5, life: .3, c: pick(BOLT), add: true, z: 94 }); if (!hit && F.x < T.home + 10) { hit = true; bolt(T.x + 40, 60, T.x, 30, 1.5); w.flash = .14; w.flashC = [1, .96, .7]; shake(7); land(hits[i], i, true); } }, 'lin'); F.ghost = 0; F.y = 0; F.f = 3; await wait(140); await back(F, 300); } },
      /* Faecalis lies down. That's the wind-up */
      async lunge(F, hits, land) { await frames(F, 'down', [0, 1], 110); sfx('snore', F.x); bit({ k: 0, x: F.x + 14, y: 40, vx: 6, vy: 14, s: 1.6, life: .8, c: C.snow[1], z: 94 }); await wait(420); for (let i = 0; i < hits.length; i++) { pose(F, 'down', 3); await wait(90); F.f = 4; F.ghost = 1; sfx('dart', F.x); pose(F, 'bite', 0); await tween(130, k => { near(F, k, F.home, T.home + F.L.reach, 26); if (k > .5) F.f = 1; }, 'in'); F.ghost = 0; F.f = 2; slash(T.x + 18, 40, PI * .8, C.white, 44, .24); sfx('chomp', T.x + 16); shake(6); puffs(T.x + 16, 2, 7, { w: 26 }); land(hits[i], i, true); await wait(170); F.f = 3; await back(F, 260); } },
      /* the crew of the Raft doesn't leave the boat. The canal goes to Timmy */
      async row(F, hits, land) { pose(F, 'wind', 1); await wait(70); for (let i = 0; i < hits.length; i++) { pose(F, 'splash', 0); sfx('splash', F.x); await toss(F.x - 12, 18, SPRAY, 190, .7, 22); land(hits[i], i); F.f = 2; await wait(50); } },
      async splash(F, hits, land) { await frames(F, 'wind', [0, 1], 60); for (let i = 0; i < hits.length; i++) { pose(F, 'splash', 0); F.sy = 1.1; sfx('splash', F.x); burst(F.x - 10, 0, 8, { k: 7, c: SPRAY, v: 120, up: 90, g: 260, s: 2.2, life: .6, z: 96 }); await wait(40); F.f = 1; await toss(F.x - 12, 22, SPRAY, 220, 1, 44); shake(2); land(hits[i], i); F.f = 2; await wait(60); } },
      /* the Fourth Canal leaks, a little at a time */
      async seep(F, hits, land) { for (let i = 0; i < hits.length; i++) { await frames(F, 'wind', [0, 1], 80); pose(F, 'bite', 0); sfx('spit', F.x); F.f = 1; await toss(F.x - 26, 40, MURK, 260, 1.1, 24); land(hits[i], i); F.f = 2; await wait(100); } },
      /* and backs up, all along the floor */
      async swell(F, hits, land) { pose(F, 'swell', 0); sfx('grow', F.x); await wait(180); F.f = 1; for (let j = 0; j < 5; j++) { shake(1.4); burst(F.x - 10, 30, 3, { k: 3, c: MURK, v: 40, up: 40, g: -20, s: 2, life: .5, z: 94 }); await wait(60); } F.f = 2; sfx('splash', F.x); shake(6); await tween(340, k => { const x = lerp(F.x - 30, T.home, k), h = 14 + 22 * Math.sin(k * PI); for (let j = 0; j < 4; j++) bit({ k: 7, x: x + rand(-8, 12), y: rand(0, h), vx: -60, vy: rand(20, 80), g: 260, s: rand(2.4, 5), life: rand(.25, .45), c: pick([...MURK, SPRAY[1]]), z: 94 }); }, 'lin'); hits.forEach((h, i) => land(h, i, true)); burst(T.x, 20, 18, { k: 7, c: MURK, v: 150, up: 90, s: 2.6, life: .7 }); await wait(240); },
      /* a flare-up: it's shut, and it's hot, and it can't be */
      async flare(F, hits, land) { pose(F, 'swell', 0); for (let j = 0; j < 7; j++) { F.f = Math.min(1, j >> 1); F.flash = j % 2 * .5; F.sx = F.sy = 1 + j * .02; ring(F.x - 4, 48, C.hot[0], 30 + j * 11, .3); shake(1 + j * .7); await wait(76); } F.f = 2; F.flash = 0; sfx('chomp', F.x); w.flash = .26; w.flashC = [1, .5, .32]; w.punch = Math.max(w.punch, .07); shake(11); glow(F.x - 20, 46, C.hot[0], 110, .4); for (let j = 0; j < 22; j++) bit({ k: 5, x: F.x - 26, y: 46 + rand(-20, 20), vx: -(F.x - T.home) / .4 * rand(.7, 1.3), vy: rand(-40, 34), dr: .8, s: 4, s1: 13, life: rand(.4, .7), c: pick([...C.hot, C.gold]), z: 94, a: .9, add: j % 3 === 0 }); await wait(230); hits.forEach((h, i) => land(h, i, true)); await wait(300); },
      /* the Old Lodger has a few things to say, and says them under his breath */
      async mutter(F, hits, land) { for (let i = 0; i < hits.length; i++) { for (let j = 0; j < 7; j++) { pose(F, 'spit', j % 2); const n = 1 + j % 3; for (let m = 0; m < n; m++) bit({ k: 0, x: F.x - 34 - m * 4, y: 66 + (j % 2) * 8, vx: -(F.x - T.home) / .5, vy: rand(-46, -30), s: rand(1.6, 2.6), s1: 2, life: .5, c: pick(WORDS), z: 95 }); if (j % 3 === 0) sfx('step', F.x); await wait(58); } await wait(230); burst(T.x + 6, 44, 10, { k: 0, c: WORDS, v: 90, up: 30, s: 2, spin: true, life: .5, z: 94 }); land(hits[i], i); await wait(130); } },
      /* he still has every key he was ever lent */
      async rattle(F, hits, land) { setA(F, 'keys', 13); for (let i = 0; i < hits.length; i++) { for (let j = 0; j < 4; j++) { if (j % 2 === 0) sfx('link', F.x); ring(F.x - 30, 70, C.gold, 24 + j * 22, .3); burst(F.x - 30, 66, 3, { k: 2, c: C.spark, v: 90, g: 60, s: 3.4, s1: .5, life: .4, add: true, floor: null, z: 95 }); await wait(62); } for (let j = 0; j < 5; j++) bit({ k: 0, x: F.x - 34, y: 66 + rand(-6, 6), vx: -(F.x - T.home) / .24, vy: rand(-140, -90), s: 2, life: .24, c: pick(C.spark), z: 95, spin: true }); await wait(220); shake(3); land(hits[i], i); await wait(90); } },
    };
  }
  return { draw, env, ways, wet: SPRAY, ride, lamps: [], dark: -1, glare: .45, props: { rowers: { x: 42, light: [0, 28], w: 60 }, hopeful3: { x: 42, light: [4, 48], w: 34 }, box3: { x: 46, light: [-4, 24], w: 46 }, troll: { x: 48, light: [-20, 30], w: 44 }, swan: { x: 48, light: [-16, 40], w: 50 } }, picture: n => ['cmappic', [...HEALED.slice(0, n), ...SORE.slice(Math.min(n, 2))]],
    wrapper(v) { wrap = v; }, ribbon() { /* none */ }, tilt() { /* the boat sees to itself */ }, reset() { asleep = afloat = false; }, film(a, night, boat) { asleep = night; afloat = !!boat; }, cleared() { if (w.crew) w.crew.away = true; }, well(l) { level = clamp(l | 0, 0, 3); }, bleed() { /* only in Gumwood */ } };
};
