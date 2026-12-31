/* The Red Line: the bloodstream, as a night train, and we're on its roof with the lamps lit. As echo.js, it draws the place, and burrow.js draws whoever is in it.
   It goes. The tunnel, the wires, the track and whatever is in front each slide by at their own speed and come round again (TRACK, FAR...: each is 640 wide and joins up with itself), and every third turn a station
   slides in and stops (sprout(), which act.js calls with the turn). Whoever has asked for less motion gets the same train, without the going by: a station is there, or it isn't.
   At a quiet stop it stands at Heart Central, so what there is to notice stays put. It heals from the front to the back, a layer for each story night. In the region's own script (regions/redline.js). */
'use strict';
const { PI, TAU, clamp, lerp, rand, pick, hex, C } = require('./kit.js'), { candy } = require('./candy.js'), LOOK = require('./looks.js');
/* baked in wall, carpet, brick and glass; sore, and well */
const SORE = [[24, 123], [50, 125], [43, 79], [13, 42]], HEALED = [[24, 124], [50, 126], [43, 118], [13, 110]];
const STOPS = [['rheart', 'Heart Central', 1], ['rliver', 'Liver Junction', 2], ['rkidney', 'Kidney Falls', 3]];      // its picture, its name, and the night it's put right
const STEAM = ['#ffffff', '#e8f1fc', '#cfdef5'].map(hex), BRICKS = ['#b48be0', '#8d68c8', '#ead9ff'].map(hex), PILLS = ['#ff9c86', '#94e2f8', '#ffd977', '#ffffff', '#96e2bd'].map(hex), GOLD = ['#fff6b4', '#ffe883', '#ffffff'].map(hex), PALE = ['#ffffff', '#ffc7b5', '#ffe883', '#ff9c86'].map(hex), BOLT = ['#ffffff', '#fff6b4', '#94e2f8'].map(hex), GREEN = [.3, .5, .42], PAPER = hex('#f6f1e2'), INK = hex('#6a5f86');
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)), W = 640, CRUISE = 270, BRAKE = 2.5, FROM = 440, round = x => ((x + W / 2) % W + W) % W - W / 2;
module.exports = function redline(w) {
  const twist = candy(w), CELLS = Array.from({ length: 10 }, (_, i) => ({ x: i * 71 + rand(-20, 20), y: 74 + (i * 37 % 60), p: rand(0, TAU), v: rand(-26, 26), s: i % 3 ? 1 : .8 }));
  const FLOWERS = Array.from({ length: 60 }, (_, i) => ({ x: -300 + i * 10.2 + rand(-3, 3), y: 13 + rand(-1, 5), s: rand(2.2, 3.8), c: pick(PALE), d: rand(0, .55), r: rand(0, 6) }));
  const POSTS = [-300, -188, -52, 64, 186, 308], FOLK = [[-150, 1, 0], [120, -1, 1], [226, -1, 0], [-34, 1, 1]].map(([x, dir, kind]) => ({ x, dir, kind, wait: 0, f: rand(0, 4) })), SEEN = [0, 1, 2, 4];
  let level = 0, wrap = false, asleep = false, gone = 0, v = 0, mode = 'stand', at = [{ n: 0, x: 0 }], t0 = 0;
  /* the train, a frame on: how fast, how far, and where that leaves the stations */
  function roll(dt) {
    let by = v * dt;
    if (mode === 'go') {
      const t = Math.min(dt, (CRUISE - v) / 150);
      by += 75 * t * (2 * dt - t);
      v += 150 * t;
    }
    if (mode === 'brake') { t0 = Math.min(BRAKE, t0 + dt); const s = at.at(-1), x = FROM * (1 - t0 / BRAKE) ** 1.6; by = (s.x - x) / .85; v = dt ? by / dt : v; if (t0 >= BRAKE) { by = s.x / .85; v = 0; mode = 'stand'; hiss(); } }
    gone += by; for (const s of at) s.x -= by * .85; at = at.filter(s => s.x > -FROM);
  }
  const hiss = () => { w.sfx('hissed', -20); w.shake(2); if (!w.calm) for (const x of [-120, -30, 70, 160]) w.burst(x, -62, 5, { k: 5, c: STEAM, v: 34, up: 26, g: -22, dr: 1.4, s: 3, s1: 11, life: 1.4, floor: null, z: 70, a: .55 }); };
  function draw({ X, Y, dt, heal, fl }) {
    const E = w.E, V = w.V, well = Math.max(heal, level * .24), t = w.calm ? 0 : w.time, top = Math.max(186, V.top - 16), run = v / CRUISE; roll(dt);
    const layer = (n, on, x, y, z, o) => { if (level >= on) return E.spr(n, 0, x, y, z, { ...o, map: HEALED }); E.spr(n, 0, x, y, z, { ...o, map: SORE }); if (heal > .02) E.spr(n, 0, x, y, z, { ...o, map: HEALED, show: clamp(heal * 1.5 - on * .15, 0, 1) }); };
    // Start with the tile at the left edge, even when the camera is off center.
    const loop = (n, on, p, y, z, o) => {
      const center = X(round(-gone * p), p);
      for (let x = round(center); x < V.right + W / 2; x += W) layer(n, on, x, y, z, o);
    }, past = (x, p) => X(round(x - gone * p), p);
    loop('rfar', 3, .35, Y(18, .5), -560); if (V.top > 180) loop('rfar', 3, .35, Y(18, .5) - 331, -561, { sy: -1 });
    for (const s of at) { const [n, , on] = STOPS[s.n]; layer(n, on, X(s.x, .85), Y(0, .95), -70); if (level >= on && s.n) E.spr('rgarland', w.calm ? 0 : (t * 2 | 0) % 4, X(s.x, .85), Y(150, .95), -40); for (const d of [-96, 0, 96]) E.light(X(s.x + d, .85), Y(d ? 78 : 104, .95), 10, d ? 86 : 110, (d ? .23 : .25) * fl(d + s.n), C.warm, .07); }
    loop('rceil', 3, .62, Y(top, .8), -90); loop('rtrack', 1, 1, Y(0), 0); layer('rground', 1, X(0), Y(0), 0);
    // Mirror at the ends of the 760-unit train. The tunnel scrolls independently.
    const half = 380;
    if (X(-half) > 0) layer('rground', 1, X(-2 * half), Y(0), 0, { sx: -1 });
    if (X(half) < V.right) layer('rground', 1, X(2 * half), Y(0), 0, { sx: -1 });
    loop('rfore', 1, 1.35, Y(-78, 1.3), 330, { bias: -.16 });
    { const f = w.calm ? 0 : (gone / 9 | 0) % 4; for (let k = -3; k < 4; k++) for (const s of [-11, 11]) { const x = -6 + 112 * k + s; if (Math.abs(Math.abs(x) - 218) > 16) E.spr('rwheel', f, X(x), Y(-66), 6, { bias: .02 }); } }
    // the lamps: the ones along the train stay with it; the tunnel's go by, over everything and everybody
    for (const x of POSTS) E.light(X(x), Y(52), 40, 92, .34 * fl(x), C.warm, .08); for (const x of [-150, -40, 70, 180]) E.light(X(x), Y(-40), 60, 78, .3 * fl(x + 9), [1.5, 1.1, .5], .05);
    for (const x of [-200, 120]) E.light(past(x, .62), Y(top - 42, .8), 60, 170, .34 + .16 * run, [1.2, 1.15, .85], .06); for (const x of [-280, -120, 40, 200]) E.light(X(round(x - gone * .35), .35), Y(93, .5), -400, 96, .5 * fl(x), C.warm, .07);
    // going fast: the dark goes by in lines
    if (run > .35 && !w.calm) for (let i = 0; i < 9; i++) { const p = 1.6 + i % 3 * .3, x = round(i * 137 - gone * p); E.fx(0, X(x), Y([28, 128, 66, 150, 102, 14, 84, 140, 52][i]), i % 2 ? -50 : 130, 10 + 16 * run, .5, 0, 0, i % 3 ? STEAM[2] : C.warm, (run - .35) * .34, true); }
    // red cells, going the same way as everybody
    CELLS.slice(0, 4 + level * 2).forEach((c, i) => { const x = round(c.x + t * c.v - gone * .18); E.spr('rcell', w.calm ? 0 : (t * 5 + i | 0) % 4, X(x, .8), Y(c.y + Math.sin(t * .9 + c.p) * 7, .9), -30, { sx: c.s, sy: c.s }); });
    for (const p of FOLK.slice(0, asleep ? 0 : SEEN[level])) {
      if (!w.calm) { if (p.wait > 0) p.wait -= dt; else { p.x += p.dir * dt * 9; p.f += dt * 6; if (Math.random() < dt * .14) p.wait = rand(1.5, 5); if (p.x > 270) p.dir = -1; if (p.x < -270) p.dir = 1; } }
      E.spr(p.kind ? 'redB' : 'redA', p.wait > 0 ? 0 : (p.f | 0) % 4, X(p.x), Y(2), 3, { sx: -p.dir, bias: .05 }); E.shadow(X(p.x), Y(3), 2, 9); if (!p.kind) E.light(X(p.x + 12 * p.dir), Y(12), 40, 36, .32 * fl(p.x), C.warm, .06);
    }
    const kept = Math.min(FLOWERS.length, level * 20); FLOWERS.forEach((f, i) => { const k = i * 7 % 60 < kept ? 1 : clamp((heal - f.d) * 3, 0, 1); if (k <= 0) return; const x = X(f.x), y = Y(f.y); E.fx(0, x, y, -4, .6, 2.6 * k, 0, 0, GREEN, 1, false); E.fx(9, x + Math.sin(t * (1.2 + 5 * run) + f.r) * (.5 + run) - 1.5 * run, y - 3 * k, -3, f.s * k, f.s * k, 0, f.r, f.c, 1, false); });
    // the notes, each with something very small beside it: on the back of the seat, and then along the side of the train
    [[-9, 23, 1], [-93, -53, 2], [131, -53, 2], [19, -53, 3]].forEach(([x, y, on]) => { if (level < on) return; const a = X(x), b = Y(y), z = y > 0 ? 20 : 74; E.fx(0, a, b, z, 5, 4, .05, 0, PAPER, 1, false); for (const [dx, dy, n] of [[-.6, 2, 3], [.2, .4, 3.4], [-1.4, -1.2, 2]]) E.fx(0, a + dx, b + dy, z + .2, n, .4, .05, 0, INK, .85, false); E.fx(7, a, b - 3.6, z + .4, .9, .9, 0, 0, C.coral, 1, false); E.fx(0, a + 3.2, b + 2.6, z + .3, .5, .5, 0, 0, C.coral, 1, false); });
    // its breath, off the wheels
    if (!w.calm && !asleep && Math.random() < dt * (2 + 5 * run)) w.bit({ k: 5, x: rand(-190, 190), y: -64, vx: -v * .5, vy: rand(8, 22), g: -10, dr: 1, s: 2.4, s1: 9, life: rand(.7, 1.3), c: STEAM[2], z: 60, a: .3 });
    if (wrap) { twist(X(104), Y(19), 24, 1.1, .4 + Math.sin(t * 1.7) * .1); const k = Math.max(0, Math.sin(t * .9)) ** 18; if (k > .05) E.fx(2, X(108), Y(22), 26, 5 * k, 5 * k, 0, 0, [1, .95, .8], k, true); }
    return well;
  }
  /* under the ground, with the lamps lit: warm close by, and red a long way down */
  function env(e, well, mad) { return { ...e, amb: [.25 + well * .05, .12, 0, 0], moon: [-.3, .8, -.5, .2 + well * .08], moonC: [1.2, .95, 1, 1], fog: [-20, 700, .46 - well * .12, 0], fogC: [...(mad ? [.34, .06, .12] : mix([.27, .09, .19], [.5, .17, .24], well)), 1], bg0: [.09, .025, .07], bg1: mix([.13, .035, .09], [.24, .06, .12], well), ray: [.05 + well * .04, e.ray[1], e.ray[2], e.ray[3]], vig: .56 - well * .16 }; }
  /* turn: which. Every third, the next station; the turn after, off again. Says which it is, for act.js to say. fast: it was like that already */
  function sprout(turn, fast) {
    if (turn % 3) { if (mode !== 'go') { mode = w.calm ? 'stand' : 'go'; if (w.calm) at = []; else if (fast && turn > 1) { at = []; v = CRUISE; } else { w.sfx('departed', 40); w.shake(2); } } return null; }
    const n = turn / 3 % 3; if (fast || w.calm) { at = [{ n, x: 0 }]; v = 0; mode = 'stand'; } else { at.push({ n, x: FROM }); mode = 'brake'; t0 = 0; w.sfx('braked', 60); } return { x: 0, y: 132, says: STOPS[n][1] };
  }
  /* its germs' own ways of doing things. g: what burrow.js lends */
  function ways({ T, pose, setA, frames, near, back }) {
    const { wait, tween, bit, burst, ring, glow, puffs, shake, slash, sfx } = w;
    /* something thrown, over the top or straight */
    const lob = (F, y0, up, ms, o) => tween(ms, k => { bit({ k: 1, x: lerp(F.x - 24 * F.w, T.x + 8, k), y: lerp(y0, 34, k) + Math.sin(k * PI) * up, s: 4, s1: 2, life: .16, z: 94, g: 0, ...o, c: pick(o.c) }); }, 'lin');
    const steam = (x, y, n, dir, far = 90) => burst(x, y, n, { k: 5, c: STEAM, v: far, dir, arc: .5, g: -14, dr: 1.6, s: 3, s1: 11, life: .8, floor: null, z: 94, a: .7 });
    const zap = (x0, y0, x1, y1, n = 9) => { let px = x0, py = y0; for (let i = 1; i <= n; i++) { const k = i / n, x = lerp(x0, x1, k) + (i < n ? rand(-6, 6) : 0), y = lerp(y0, y1, k) + (i < n ? rand(-9, 9) : 0); for (let j = 0; j < 4; j++) bit({ k: 0, x: lerp(px, x, j / 4), y: lerp(py, y, j / 4), s: 1.6, s1: .4, life: .3, c: BOLT[j % 3], z: 95, g: 0, add: true }); px = x; py = y; } burst(x1, y1, 7, { k: 2, c: BOLT, v: 140, g: 60, s: 4, s1: .5, life: .3, add: true, floor: null, z: 95 }); };
    /* a wall of themselves, one more on top, and whatever is on the other side has had it */
    const wall = async (F, hits, land, n, m, tartar) => { await frames(F, 'wind', [0, 1], 100); for (let i = 0; i < n; i++) { pose(F, 'stack', i % 3); sfx('stomp', F.x); shake(1.5); F.sy = .92; F.sx = 1.06; for (const s of [-1, 1]) burst(F.x + s * 30 * F.w, 8 + i * 18, 4, { c: BRICKS, v: 70, up: 40, s: 2, spin: true, life: .5, z: 92 }); await wait(120); } sfx('grow', F.x); ring(F.x, 42 * F.k, BRICKS[2], 70, .45); pose(F, 'stack', 2); await wait(140); for (let i = 0; i < hits.length; i++) { sfx('throw', F.x); await lob(F, 56 * F.k, 26, 210, { c: BRICKS, spin: true }); sfx('rock', T.x); burst(T.x + 8, 34, 9, { c: BRICKS, v: 110, up: 40, s: 2, spin: true, life: .6, z: 94 }); land(hits[i], i); await wait(110); } };
    return {
      /* The Clot puts its hand up. Nothing gets past */
      async halt(F, hits, land) { const a = F.x, d = F.d, to = T.home + F.L.reach; pose(F, 'halt', 0); for (let j = 1; j < 3; j++) { await tween(170, k => { F.x = lerp(a, to, (j - 1 + k) / 2); F.d = lerp(d, 0, (j - 1 + k) / 2); F.y = Math.sin(k * PI) * 5; }); F.y = 0; sfx('stomp', F.x); shake(3); } for (let i = 0; i < hits.length; i++) { F.f = 0; await wait(60); F.f = 1; await wait(60); F.f = 2; F.sx = 1.08; sfx('braked', T.x + 20); ring(T.x + 22, 40, F.L.goo[0], 52, .3); ring(T.x + 22, 40, C.white, 34, .22); slash(T.x + 20, 42, PI, C.white, 42, .2); shake(5); land(hits[i], i); await wait(170); } await back(F, 380); },
      async stacking(F, hits, land) { await wall(F, hits, land, 3); },
      async plugging(F, hits, land) { await wall(F, hits, land, 4); },
      /* all of them, at a run, because somebody said go */
      async shoving(F, hits, land) { for (let i = 0; i < hits.length; i++) { await frames(F, 'wind', [0, 1], 120); F.ghost = 1; pose(F, 'shove', 0); sfx('dart', F.x); await tween(210, k => { near(F, k, F.home, T.home + F.L.reach, 0); if (k > .6) F.f = 1; }, 'in'); F.ghost = 0; F.f = 2; sfx('stomp', T.x); shake(6); T.sx = .82; T.sy = 1.12; for (let j = 0; j < 3; j++) burst(T.x + 20, 18 + j * 16, 4, { c: BRICKS, v: 120, up: 30, s: 2.2, spin: true, life: .6, z: 94 }); land(hits[i], i, true); await wait(180); await back(F, 300); } },
      /* two of its days change places, and somebody has been standing between them */
      async swapping(F, hits, land) { for (let i = 0; i < hits.length; i++) { await frames(F, 'wind', [0, 1], 100); pose(F, 'swap', 0); sfx('spin', F.x); for (let j = 0; j < 9; j++) { const a = j * .7; bit({ k: 1, x: F.x + Math.cos(a) * 40, y: 50 + Math.sin(a) * 26, s: 4, s1: 2, life: .4, c: PILLS[j % 5], z: 94, g: 0 }); if (j === 4) F.f = 1; await wait(26); } sfx('throw', F.x); await tween(240, k => { for (const s of [-1, 1]) bit({ k: 1, x: lerp(F.x - 20, T.x + 6, k), y: lerp(48, 36, k) + s * Math.sin(k * PI) * 30, s: 5, s1: 3, life: .14, c: PILLS[s > 0 ? 0 : 1], z: 94, g: 0 }); }, 'lin'); F.f = 2; sfx('bite', T.x); burst(T.x + 6, 36, 12, { k: 1, c: PILLS, v: 120, up: 40, s: 3, s1: 1.4, life: .6, z: 94 }); shake(3); land(hits[i], i); await wait(190); } },
      async scattering(F, hits, land) { await frames(F, 'wind', [0, 1], 90); for (let i = 0; i < hits.length; i++) { pose(F, 'swap', i % 3); sfx('throw', F.x); await lob(F, 60 * F.k, 34 - i * 14, 170, { c: [PILLS[i % 5]], s: 5, s1: 3 }); sfx('spilled', T.x); burst(T.x + 8, 38, 6, { k: 1, c: PILLS, v: 100, up: 50, s: 2.4, s1: 1, life: .6, z: 94 }); land(hits[i], i); await wait(50); } },
      /* the whole week, all at once, on the floor */
      async spilling(F, hits, land) { await frames(F, 'wind', [0, 1, 1], 110); pose(F, 'spill', 0); sfx('spilled', F.x); for (let j = 0; j < 30; j++) { const s = rand(3, 5); bit({ k: 1, x: F.x - 22, y: 58 * F.k, vx: rand(-250, -90), vy: rand(20, 110), g: 300, s, s1: s * .8, life: rand(.6, 1), c: pick(PILLS), z: 94, floor: 0 }); if (j % 10 === 9) { F.f = Math.min(2, F.f + 1); await wait(50); } } await wait(240); shake(6); for (let i = 0; i < hits.length; i++) { burst(T.x, 20, 16, { k: 1, c: PILLS, v: 150, up: 80, s: 3, s1: 1.4, life: .8, z: 94 }); land(hits[i], i, true); await wait(240); } },
      /* the best idea it has ever had. It would like Timmy to have it too, at speed */
      async highing(F, hits, land) { for (let i = 0; i < hits.length; i++) { F.sx = .84; F.sy = 1.2; pose(F, 'high', 0); sfx('hyped', F.x); glow(F.x, 46, GOLD[1], 80, .4); burst(F.x, 50, 14, { k: 2, c: GOLD, v: 110, g: 0, s: 5, s1: .6, life: .6, add: true, floor: null, z: 92 }); await wait(240); F.ghost = 1; F.f = 1; sfx('dart', F.x); await tween(300, k => { F.x = lerp(F.home, T.home + 10, k); F.y = Math.sin(Math.min(1, k * 1.05) * PI * .62) * 62; bit({ k: 2, x: F.x, y: F.y + 30, s: 4, s1: .5, life: .4, c: pick(GOLD), add: true, z: 60, g: 0 }); }, 'out'); const y = F.y; await tween(110, k => { F.x = lerp(T.home + 10, T.home + 16, k); F.y = lerp(y, 18, k); }, 'in'); F.ghost = 0; F.f = 2; sfx('slam', T.x); shake(10); w.punch = Math.max(w.punch, .07); w.flash = .2; w.flashC = [1, .95, .7]; T.sy = .6; T.sx = 1.3; ring(T.x, 26, GOLD[1], 80, .45); land(hits[i], i, true); await wait(150); await back(F, 380); F.y = 0; } },
      /* oh. Never mind */
      async lowing(F, hits, land) { sfx('slumped', F.x); F.sy = .86; F.sx = 1.1; await frames(F, 'low', [0, 1], 260); for (let j = 0; j < 5; j++) { bit({ k: 7, x: F.x + rand(-26, 26), y: 84, vx: 0, vy: -20, g: 120, s: 1.8, life: .6, c: STEAM[2], z: 92 }); await wait(40); } for (let i = 0; i < hits.length; i++) { sfx('spit', F.x); await lob(F, 20, 10, 420, { k: 7, c: STEAM, s: 2.4 }); sfx('splat', T.x); burst(T.x + 6, 22, 4, { k: 7, c: STEAM, v: 40, up: 20, s: 1.6, life: .5, z: 94 }); land(hits[i], i); F.f = 2; await wait(200); } },
      /* it isn't cross. That's steam */
      async hissing(F, hits, land) { await frames(F, 'wind', [0, 1], 100); for (let i = 0; i < hits.length; i++) { pose(F, 'hiss', 0); sfx('hissed', F.x); F.sx = 1.06; F.sy = .95; for (let j = 0; j < 6; j++) { steam(lerp(F.x - 50, T.x + 10, j / 5), lerp(70, 36, j / 5), 4, PI, 110); await wait(26); } shake(2); land(hits[i], i); F.f = 1; await wait(170); } },
      async pounding(F, hits, land) { for (let i = 0; i < hits.length; i++) { await tween(300, k => { F.x = lerp(F.home, T.home + F.L.reach, k); F.y = Math.abs(Math.sin(k * PI * 2)) * 5; }); F.y = 0; pose(F, 'pound', 0); await wait(190); F.f = 1; sfx('slam', T.x + 10); shake(10); w.punch = Math.max(w.punch, .06); T.sy = .62; T.sx = 1.3; puffs(T.x + 12, 2, 12, { w: 44 }); steam(F.x - 20, 96, 6, PI / 2); land(hits[i], i, true); await wait(220); F.f = 2; await back(F, 420); shake(2); } },
      /* a hundred and ninety. Two hundred. Two hundred and ten */
      async rising(F, hits, land) { for (let j = 0; j < 8; j++) { pose(F, 'rise', j < 5 ? 0 : 1); F.x = F.home + (j % 2 ? 1.5 : -1.5); F.sx = 1 + j * .012; F.sy = 1 + j * .014; shake(1 + j * .5); if (j % 2) { steam(F.x + 40, 118, 2, PI / 2 - .4, 60); steam(F.x - 40, 118, 2, PI / 2 + .4, 60); sfx('grow', F.x); } await wait(70); } F.x = F.home; F.f = 2; sfx('slam', F.x); w.flash = .24; w.flashC = [1, .6, .4]; shake(9); for (let j = 0; j < 5; j++) { ring(lerp(F.x - 40, T.x + 8, j / 4), 46, j % 2 ? C.hot[0] : STEAM[0], 34 + j * 8, .35); steam(lerp(F.x - 40, T.x + 8, j / 4), 46, 5, PI, 120); await wait(36); } hits.forEach((h, i) => land(h, i, true)); await wait(280); },
      /* it's a train. It does this for everybody */
      async whistling(F, hits, land) { for (let i = 0; i < hits.length; i++) { pose(F, 'whistle', 0); await wait(120); F.f = 1; sfx('tooted', F.x); steam(F.x + 26, 164, 12, PI / 2, 120); for (let j = 0; j < 4; j++) { ring(lerp(F.x, T.x + 6, (j + 1) / 4), lerp(120, 40, (j + 1) / 4), STEAM[j % 3], 30 + j * 16, .42); await wait(54); } T.sx = .86; T.sy = 1.1; shake(5); land(hits[i], i, true); await wait(170); } },
      async steaming(F, hits, land) { await frames(F, 'steam', [1, 0], 130); sfx('hissed', F.x); shake(4); for (let j = 0; j < 9; j++) { steam(lerp(F.x - 34, T.x - 6, j / 8), 14 + rand(0, 26), 5, PI, 90); await wait(26); } T.x = T.home - 5; hits.forEach((h, i) => land(h, i)); F.f = 1; await wait(260); T.x = T.home; },
      async pistoning(F, hits, land) { setA(F, 'pistons', 14); await wait(160); for (let i = 0; i < hits.length; i++) { const a = F.x; await tween(90, k => { F.x = lerp(a, T.home + F.L.reach - (i ? 0 : 4), k); }, 'in'); sfx('stomp', T.x + 14); slash(T.x + 18, 24 + i * 12, PI, C.gold, 44, .2); burst(T.x + 18, 26 + i * 10, 7, { k: 2, c: C.spark, v: 150, dir: PI, arc: .8, s: 3.4, s1: .5, life: .3, add: true, floor: null, z: 95 }); shake(4); land(hits[i], i); await tween(110, k => { F.x = lerp(T.home + F.L.reach, T.home + F.L.reach + 16, k); }); } await back(F, 320); },
      /* back a bit; and then not back */
      async ramming(F, hits, land) { const a = F.home; pose(F, 'wind', 0); sfx('grow', F.x); await tween(420, k => { F.x = lerp(a, a + 22, k); if (k > .5) F.f = 1; }); for (let j = 0; j < 5; j++) { steam(F.x + 20, 160, 2, PI / 2 + .6, 80); burst(F.x, 4, 3, { k: 2, c: C.spark, v: 90, dir: 0, arc: .7, s: 3, s1: .5, life: .3, add: true, z: 92 }); shake(1 + j * .6); await wait(44); } F.ghost = 1; pose(F, 'ram', 0); sfx('dart', F.x); await tween(180, k => { F.x = lerp(a + 22, T.home + F.L.reach - 14, k); }, 'in'); F.ghost = 0; F.f = 1; sfx('slam', T.x); shake(14); w.punch = Math.max(w.punch, .1); w.flash = .26; w.flashC = [1, .95, .8]; zap(F.x + 20, 160, T.x, 40, 10); ring(T.x, 34, C.gold, 100, .5); T.sx = .7; T.sy = 1.2; hits.forEach((h, i) => land(h, i, true)); await wait(260); F.f = 2; await back(F, 560); },
      async rattling(F, hits, land) { setA(F, 'rattle', 16); for (let j = 0; j < 5; j++) { sfx('rock', F.x, j * 60); } await wait(260); for (let i = 0; i < hits.length; i++) { await lob(F, 26, 30, 220, { k: 0, c: BOLT, s: 2.6 }); sfx('rock', T.x); burst(T.x + 6, 32, 5, { c: LOOK.of('car').chips, v: 80, up: 40, s: 1.6, spin: true, life: .5, z: 94 }); land(hits[i], i); await wait(110); } },
      async swaying(F, hits, land) { for (let i = 0; i < hits.length; i++) { pose(F, 'wind', 1); await wait(130); setA(F, 'rattle', 14); sfx('dart', F.x); await tween(230, k => near(F, k, F.home, T.home + F.L.reach, 14), 'in'); F.y = 0; sfx('bite', T.x + 10); shake(4); slash(T.x + 16, 24, PI, STEAM[0], 30, .2); land(hits[i], i); await wait(130); await back(F, 320); } },
    };
  }
  return { draw, env, ways, wet: STEAM, ride: () => 0, lamps: [], dark: -1, glare: .5, props: { window: { x: 52, light: [0, 40], w: 56 }, hopeful7: { x: 40, light: [20, 40], w: 40 }, box7: { x: 48, light: [0, 30], w: 46 }, pigeon: { x: 52, light: [-10, 50], w: 58 }, inspector: { x: 48, light: [0, 40], w: 48 } }, picture: n => ['rmappic', (n ? HEALED : SORE).slice(0, 1)],
    sprout, wrapper(on) { wrap = on; }, ribbon() { /* none */ }, tilt() { /* the rails see to that */ }, reset() { asleep = false; at = [{ n: 0, x: 0 }]; v = 0; mode = 'stand'; }, film(a, night) { asleep = night; }, cleared() { /* it heals as it goes */ }, well(l) { level = clamp(l | 0, 0, 3); }, bleed() { /* only in Gumwood */ } };
};
