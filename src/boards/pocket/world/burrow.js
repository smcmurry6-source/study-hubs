/* The burrow in the gums: Timmy, one to three germs (G, in the fight's own order), and everything they do to each other; and the
   quiet stops, where there's someone to meet instead. What a germ does here takes its place in the fight, i. */
'use strict';
const { PI, TAU, clamp, lerp, rand, pick, hex, C } = require('./kit.js'), LOOK = require('./looks.js'), PLACES = require('./places.js');
module.exports = function burrow(w) {
  const { V, calm, bit, burst, ring, glow, slash, puffs, drawBits, tween, wait, stop, shake, later, sfx } = w;
  let heal = 0, healTo = 0, place = null; const made = {};
  /* ---------- the two fighters ---------- */
  const AN = {};
  const T = { home: -60, x: -60, y: 0, z: 16, set: 'idle', f: 0, fps: 8, loop: true, sx: 1, sy: 1, rot: 0, flash: 0, trail: [], shield: 0, shieldTo: 0, blink: 2 }, G = [], AS = {};
  /* where they stand, by how many: k how big Gingi is there (the others come in one size), z how near, d how far down the ground that puts them */
  const BIG = { k: 1, z: 16, d: 0 }, NEAR = { k: .6, z: 74, d: 9 }, FAR = { k: .6, z: 6, d: 0 };
  const SPOTS = { one: [{ x: 56, ...BIG }], two: [{ x: 22, ...NEAR }, { x: 86, ...FAR }], three: [{ x: 8, ...NEAR }, { x: 58, ...FAR }, { x: 108, ...NEAR }], pair: [{ x: 44, ...BIG }, { x: 110, ...NEAR }], raft: [{ x: 60, ...BIG, d: -6 }, { x: 8, ...NEAR, d: 2 }, { x: 112, ...NEAR, d: 2 }, { x: 156, ...FAR }], four: [{ x: 2, ...NEAR }, { x: 42, ...FAR }, { x: 82, ...NEAR }, { x: 122, ...FAR }], train: [{ x: 40, ...BIG }, { x: 26, ...NEAR, d: 15 }, { x: 73, ...NEAR, d: 15 }, { x: 120, ...NEAR, d: 15 }], crew: [8, 46, 84, 122].map((x, i) => ({ x, k: 1, z: i % 2 ? 24 : 40, d: 0 })) };
  const germ = (id, at) => { const L = LOOK.of(id), k = L.sheet ? L.k : at.k; return { id, L, home: at.x, x: at.x, y: 0, z: at.z, d: at.d, floor: at.d, k, w: L.sheet ? L.w : k, map: L.map || null, set: 'idle', f: 0, fps: 8, loop: true, sx: 1, sy: 1, rot: 0, flash: 0, rage: false, numb: 0, dose: 0, plates: 0, kick: [], on: true, baby: false, sulky: false, blink: rand(1, 4) }; };
  const on = () => G.filter(g => g.on && !g.baby);
  const ROCKS = [[46, 46, 30, 1], [-34, 72, 10, 3], [38, 14, 42, 2], [30, 66, 26, 4], [-50, 12, 36, 0], [54, 28, 24, 3], [-14, 8, 48, 1], [14, 10, 48, 4]];
  const setA = (o, n, fps = 8, loop = true) => { if (o.set === n && o.loop && loop) return; o.set = n; o.f = 0; o.fps = fps; o.loop = loop; }, len = (o, n) => o === T ? AN[n][2] : look(o, n)[2]; const rest = o => { if (o === T) setA(T, T.shieldTo ? 'dam' : 'idle', T.shieldTo ? 14 : 8, !T.shieldTo); else setA(o, o.numb ? 'numb' : o.sulky ? 'sulk' : 'idle', o.numb ? 5 : o.sulky ? 3 : o.rage ? 13 : 9); };
  /* a pose, as [sheet, first frame, how many]. One it wasn't drawn in is the nearest it has */
  const NEXT = { hard: 'roar', puff: 'wind', spit: 'bite', bite: 'roar', sulk: 'gidle', dodge: 'ghurt' };
  function look(g, n) { if (g.baby) return AN.baby; if (n === 'idle') n = 'gidle' + (g.deep || ''); if (!g.L.sheet) { const set = g.k < 1 ? AS : AN; return set[n] || set[NEXT[n]] || set.gidle; } const a = w.E.SPR[g.L.sheet].a; if (n === 'gblink' && a[n + g.deep]) n += g.deep; while (!a[n]) n = NEXT[n] || 'gidle'; return [g.L.sheet, ...a[n]]; }
  const goo = g => g.rage ? C.hot : g.L.goo;
  const pose = (o, n, i = 0) => { o.set = n; o.f = i; o.fps = 0; o.loop = false; }, foePos = (h, i = 0) => { const g = G[i] || G[0] || { x: 56, k: 1, d: 0 }; return { x: g.x, y: h * 25 * g.k - g.d }; }, timPos = h => ({ x: T.x, y: h * 24 });
  /* its voice: a grumble, or the whole of it when it's cross. And feet on the way somewhere */
  const says = (F, cross, late) => sfx((F.L.voice || 'gingi') + (cross ? 'roar' : ''), F.x, late), steps = (ms, n) => { for (let i = 0; i < n; i++) sfx('step', T.x, 60 + i * ms / n); };
  function step(o, dt) { if (o.fps) { o.f += dt * o.fps; const n = len(o, o.set); if (o.f >= n) o.f = o.loop ? o.f % n : n - .01; } o.flash = Math.max(0, o.flash - dt * 7); o.sx = lerp(o.sx, 1, 1 - Math.exp(-14 * dt)); o.sy = lerp(o.sy, 1, 1 - Math.exp(-14 * dt)); if ((o.set === 'idle') && (o.blink -= dt) < -.13) o.blink = rand(1.8, 4.6); }
  function hurtFoe(h, crit, F = G[0]) {
    const q = F.k, x = F.x - 24 * F.w, y = rand(38, 62) * q - F.d; if (!h.dmg && !h.tar) return dodge(F); F.flash = 1; F.sx = crit ? .82 : .9; F.sy = crit ? 1.16 : 1.08; if (h.dmg) pose(F, 'ghurt', 0); shake(crit ? 7 : 3); w.punch = Math.max(w.punch, crit ? .09 : .035); if (crit) { w.ab = 2.2; w.flash = .16; w.flashC = [1, .92, .6]; ring(x, y, C.gold, 62, .42); glow(x, y, C.gold, 44, .22); }
    burst(x, y, crit ? 18 : 8, { k: 2, c: C.spark, v: crit ? 190 : 120, g: 60, s: crit ? 5 : 3.4, s1: .6, life: .42, add: true, floor: null, z: 90 }); if (h.dmg) burst(x, y, crit ? 26 : 11, { k: 7, c: goo(F), v: crit ? 170 : 110, up: 60, s: crit ? 3 : 2.3, dir: PI * .8, arc: 1.4, life: .9, z: 90 }); if (h.tar) { burst(x, y + 14 * q, 14, { c: C.rock, v: 150, up: 60, s: 2.4, spin: true, life: .9, z: 90 }); puffs(x, y + 10 * q, 5); }
    const a = F.home; tween(260, k => { F.x = a + Math.sin(k * PI) * (crit ? 16 : 8) * q; }).then(() => { if (F.set === 'ghurt') rest(F); }); later(() => { if (F.set === 'ghurt') F.f = 1; }, 90 / w.pace); stop(crit ? 130 : 55);
  }
  /* it wasn't there when the hit arrived */
  function dodge(F) { const a = F.home; sfx('dart', F.x); pose(F, 'dodge', 0); later(() => { if (F.set === 'dodge') F.f = 1; }, 90 / w.pace); puffs(a, 3 - F.d, 5); tween(420, k => { F.x = a + Math.sin(k * PI) * 26; F.y = Math.sin(k * PI) * 8; }).then(() => { F.y = 0; if (F.set === 'dodge') rest(F); }); stop(30); }
  function hurtTim(h, big) { if (h.dmg) { T.flash = 1; pose(T, 'hurt', 0); shake(big ? 8 : 4); w.ab = 1.4; w.flash = big ? .3 : .16; w.flashC = [.95, .3, .3]; burst(T.x + 14, 34, 12, { k: 2, c: C.spark, v: 130, g: 80, s: 4, s1: .6, life: .4, add: true, floor: null }); burst(T.x, 40, 6, { k: 7, c: ['#ffffff', '#cbdde5'].map(hex), v: 90, up: 70, s: 1.8, life: .7 }); tween(330, k => { T.x = T.home - Math.sin(k * PI) * (big ? 20 : 11); }).then(() => { if (T.set === 'hurt') rest(T); }); later(() => { if (T.set === 'hurt') T.f = 1; }, 120 / w.pace); } if (h.blocked) { pose(T, 'dam', 2); ring(T.x + 24, 34, C.mint[0], 40, .35); burst(T.x + 26, 34, 14, { k: 2, c: C.mint, v: 150, g: 40, s: 4, s1: .5, life: .4, add: true, dir: 0, arc: 1.1, floor: null }); shake(3); } stop(h.dmg ? 80 : 45); }
  async function hop(o, to, ms, h) { const a = o.x; await tween(ms, k => { o.x = lerp(a, to, k); o.y = Math.sin(k * PI) * h; }, 'lin'); o.y = 0; o.sx = 1.12; o.sy = .88; sfx('step', o.x); puffs(o.x, 2, 3, { s: 2.6, s1: 4.5 }); }
  /* how an instrument looks in use: its own way where it has one, else its family's */
  const WAY = { light: 'beam', floss: 'floss', opinion: 'throw', enamel: 'bash', restoration: 'beam', handpiece: 'drill' }, wayOf = (card, family) => WAY[card] || WAY[family] || 'scaler';
  /* hits: in order, each on its own germ. An instrument that hits them all lands on every one at once */
  async function attack(card, hits, crit, onHit, family) {
    const rounds = []; for (const h of hits) { const r = rounds.at(-1); if (r && !r.some(o => o.foe === h.foe)) r.push(h); else rounds.push([h]); } if (!rounds.length) return;
    const land = r => r.forEach(h => { onHit(h); hurtFoe(h, crit, G[h.foe]); }), way = wayOf(card, family), F = G[hits[0].foe], stand = F.home - 78 * F.w - (F.w < 1 ? 6 : 0); T.z = 80;
    if (way === 'beam') { await shine(F, () => land(rounds[0]), crit); T.z = 16; return; }
    if (way === 'floss') { for (const r of rounds) { pose(T, 'floss', 0); r.forEach(h => { const g = G[h.foe]; slash(g.x - 26 * g.k, 46 * g.k - g.d, 0, C.white, 48 * g.k, .3); }); land(r); await wait(200); } T.z = 16; rest(T); return; }
    if (way === 'throw') { await throwTool('lido', F, () => land(rounds[0]), true); T.z = 16; return; }
    if (way === 'drill') {
      pose(T, 'drill', 0); burst(T.x + 30, 30, 6, { k: 2, c: C.spark, v: 60, g: 0, s: 3, s1: .5, life: .3, add: true, floor: null }); await wait(crit ? 240 : 150); T.ghost = 1; sfx('throw', T.x); puffs(T.x - 14, 3, 5); await tween(120, k => { T.x = lerp(T.home, stand, k); }, 'in'); T.ghost = 0; T.set = 'drill'; T.f = 1; T.fps = 24; T.loop = true; T.drill = true; const many = rounds.length > 5;
      for (const r of rounds) { const g = G[r[0].foe]; for (let i = 0; i < (many ? 2 : 4); i++) { burst(g.x - 30 * g.w, 34 * g.k - g.d, 5, { k: 2, c: C.spark, v: 170, dir: PI * .85, arc: .7, g: 220, s: 3, s1: .5, life: .4, add: true, z: 90 }); g.sx = 1 + rand(-.05, .05); g.flash = .35; shake(1.6); await wait(36); } land(r); await wait(crit ? 210 : many ? 90 : 120); } T.drill = false;
    } else if (way === 'bash') {
      pose(T, 'dam', 1); await wait(crit ? 220 : 120); T.ghost = 1; sfx('throw', T.x); puffs(T.x - 14, 3, 5); await tween(120, k => { T.x = lerp(T.home, stand + 8, k); }, 'in'); T.ghost = 0; pose(T, 'dam', 2); ring(T.x + 24, 34, C.mint[0], 50, .35); land(rounds[0]); await wait(170);
    } else {
      pose(T, 'scaler', 0); T.f = 0; await wait(70); T.f = 1; if (crit) { glow(T.x - 4, 58, C.gold, 34, .3); burst(T.x - 4, 58, 8, { k: 2, c: C.spark, v: 50, g: 0, s: 4, s1: .5, life: .35, add: true, floor: null }); } await wait(crit ? 210 : 90); T.ghost = 1; sfx('throw', T.x); puffs(T.x - 14, 3, 4); await tween(95, k => { T.x = lerp(T.home, stand + 4, k); T.y = Math.sin(k * PI) * 9; }, 'in'); T.y = 0; T.ghost = 0;
      for (let i = 0; i < rounds.length; i++) { const r = rounds[i], up = i % 2; if (i) { T.f = 1; await wait(60); } T.f = 2; r.forEach(h => { const g = G[h.foe]; slash(g.x - 40 * g.w, 42 * g.k - g.d, up ? .5 : -.35, crit ? C.gold : C.mint[1], (crit ? 46 : 36) * (g.k < 1 ? .8 : 1), .28, up ? -1 : 1); }); await wait(24); T.f = 3; land(r); await wait(crit ? 170 : 90); }
    }
    pose(T, 'toss', 1); const a = T.x; await tween(200, k => { T.x = lerp(a, T.home, k); T.y = Math.sin(k * PI) * 14; }, 'out'); T.y = 0; T.z = 16; sfx('step', T.x); T.sx = 1.1; T.sy = .9; rest(T); await wait(60);
  }
  const shots = [];
  /* a medicine, thrown at F. to: every germ it lands on. plain: it does damage, and nothing else changes */
  async function throwTool(id, F, onLand, plain, to = [F]) {
    pose(T, id === 'abx' ? 'throwA' : 'throwL', 0); await wait(140); pose(T, 'toss', 0); const s = { id: id === 'abx' ? 4 : 3, x: T.x + 28, y: 34, rot: 0 }; shots.push(s); sfx('throw', T.x); const x0 = s.x, ty = 48 * F.k - F.d;
    tween(380, k => { s.x = lerp(x0, F.x - 14 * F.k, k); s.y = lerp(34, ty, k) + Math.sin(k * PI) * 38; s.rot = id === 'abx' ? k * 13 : 1.1 + k * 1.2; if (!calm) bit({ k: 2, x: s.x, y: s.y, z: 90, s: 3, s1: .5, life: .35, c: id === 'abx' ? C.coral : C.blue, add: true }); }, 'lin').then(() => { T.f = 1; }); await wait(385); shots.splice(shots.indexOf(s), 1); const c = id === 'abx' ? C.coral : C.blue;
    for (const g of to) { const x = g.x - 10 * g.k, y = 46 * g.k - g.d; if (id === 'lido') { if (!plain) g.numb = 1; ring(x, y, c, 60 * g.k, .5); burst(x, y, 26 * g.k, { k: 5, c: ['#e4f8fb', '#bfe6f3', '#8fc9e4'].map(hex), v: 70, g: -10, dr: 2, s: 4, s1: 7, life: .8, floor: null, z: 90 }); } else { ring(x, y, c, 44 * g.k, .4); burst(x, y, 20, { k: 7, c: ['#ffc7b5', '#f9ada0', '#ffffff'].map(hex), v: 90, up: 40, s: 2, life: .8, z: 90 }); } glow(x, y, c, 50 * g.k, .3); g.sx = .9; g.sy = 1.1; g.flash = .7; if (!plain) setA(g, g.numb ? 'numb' : 'idle', 5); } shake(2);
    onLand(); await wait(180); rest(T);
  }
  async function guard() { T.shieldTo = 1; setA(T, 'dam', 14, false); ring(T.x + 20, 34, C.mint[1], 44, .4); burst(T.x + 20, 30, 16, { k: 2, c: C.mint, v: 70, g: -30, s: 4, s1: .5, life: .6, add: true, floor: null, w: 14, h: 18 }); await wait(230); }
  async function gleam() { pose(T, 'mirror', 0); await wait(90); sfx('mirror', T.x); T.f = 1; const x = T.x + 18, y = 66; glow(x, y, C.white, 60, .4); for (let i = 0; i < 5; i++) bit({ k: 2, x: x + rand(-16, 16), y: y + rand(-12, 14), z: 90, s: rand(4, 9), s1: 1, life: rand(.3, .7), c: C.spark[0], add: true }); await wait(330); rest(T); }
  let beamK = 0, beamAt = null;
  async function shine(F, onHit, big) { beamAt = F; pose(T, 'beam', 0); for (let i = 0; i < 12; i++) { const a = rand(0, TAU); bit({ k: 0, x: T.x + 34 + Math.cos(a) * 34, y: 44 + Math.sin(a) * 30, vx: -Math.cos(a) * 110, vy: -Math.sin(a) * 100, s: 1, life: .3, c: C.blue, add: true }); } await wait(big ? 300 : 170); T.f = 1; await tween(70, k => { beamK = big ? k : k * .6; }, 'out'); w.flash = big ? .2 : .08; w.flashC = [.8, .95, 1]; onHit(); for (let i = 0; i < (big ? 9 : 4); i++) { burst(F.x - 30 * F.k, 44 * F.k - F.d, 5, { k: 2, c: [C.blue, C.white], v: 200, g: 60, s: 4, s1: .5, life: .4, add: true, floor: null, z: 90 }); shake(big ? 3 : 1.5); await wait(36); } const top = beamK; await tween(160, k => { beamK = top * (1 - k); }); beamK = 0; rest(T); await wait(80); }
  const beam = (i, onHit) => shine(G[i], () => { onHit(); hurtFoe({ dmg: 1, tar: 0 }, true, G[i]); }, true);
  function cut(n) { const F = G[n]; pose(T, 'floss', 0); slash(F.x - 26 * F.k, 46 * F.k - F.d, 0, C.white, 48 * F.k, .3); for (let i = -4; i < 5; i++) bit({ k: 0, x: F.x + i * 13 * F.k, y: 44 * F.k - F.d + i * 2, s: 1.4, life: .26, c: C.white, z: 90 }); hurtFoe({ dmg: 1 }, false, F); later(() => rest(T), 260 / w.pace); }
  async function poison(n, onHit) { const F = G[n]; for (let i = 0; i < 16; i++) bit({ k: 7, x: F.x + rand(-34, 34) * F.k, y: rand(20, 70) * F.k - F.d, vy: rand(20, 60), s: rand(1.4, 3), life: rand(.5, 1), c: pick([C.coral, hex('#ffc7b5'), hex('#ec918b')]), z: 90 }); F.flash = .5; F.sx = 1.06; F.sy = .94; onHit(); await wait(320); }
  let glob = null; const falling = [];
  /* a way of attacking: what leads up to it, what it looks like, and how it lands. In every one, land(h, i, big) is the moment of the hit.
     near: goes over to Timmy for it, a hop or a heavy step at a time, and back once it's done */
  const near = (F, k, from, to, up) => { F.x = lerp(from, to, k); F.y = Math.sin(k * PI) * up; F.d = lerp(F.floor, Math.max(0, F.floor), clamp((F.home - F.x) / 30, 0, 1)); };
  async function back(F, ms = 240) { const a = F.x, d = F.d; await tween(ms, k => { F.x = lerp(a, F.home, k); F.d = lerp(d, F.floor, k); F.y = Math.sin(k * PI) * 10; }); F.y = 0; F.sx = 1.08; F.sy = .92; }
  /* a few frames of a pose, one after the other */
  async function frames(F, n, list, ms) { pose(F, n, list[0]); for (const f of list) { F.f = f; await wait(ms); } }
  const WAYS = {
    async sleep(F) { sfx('snore', F.x); for (let i = 0; i < 3; i++) { bit({ k: 0, x: F.x + 20 * F.w, y: 80 * F.k, vx: 6, vy: 16, s: 1.8, life: 1, c: C.snow[1], z: 90 }); await wait(150); } },
    async spit(F, hits, land) {
      const q = F.k, wet = F.L.tears ? [C.blue, C.white] : goo(F);
      for (let i = 0; i < hits.length; i++) { pose(F, 'puff', 0); await wait(70); F.f = 1; await wait(90); pose(F, 'spit', 0); sfx('spit', F.x); F.sx = 1.08; F.sy = .94; const s = { x: F.x - 44 * F.w, y: 32 * q, c: wet[0], hot: F.rage }; glob = s; await tween(250, k => { s.x = lerp(F.home - 44 * F.w, T.home + 16, k); s.y = lerp(30 * q - F.d, 34, k) + Math.sin(k * PI) * 26; if (!calm) bit({ k: 7, x: s.x + 4, y: s.y, s: 1.8, life: .3, c: pick(wet), g: 80, z: 40 }); }, 'lin'); glob = null; sfx('splat', s.x); burst(s.x, s.y, 14, { k: 7, c: wet, v: 110, up: 40, s: 2.4, life: .7 }); ring(s.x, s.y, wet[wet.length > 2 ? 2 : 0], 26, .28); land(hits[i], i); F.f = 1; await wait(120); }
    },
    async harden(F, hits, land, m, tartar, n) {
      const q = F.k; pose(F, 'hard', 0); await wait(130); F.f = 1; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; bit({ k: 0, x: F.x + Math.cos(a) * 66 * F.w, y: 42 * q - F.d + Math.sin(a) * 44 * q, vx: -Math.cos(a) * 130 * q, vy: -Math.sin(a) * 90 * q, s: 2, life: .34, c: pick(C.rock), g: 0 }); }
      await wait(260); setPlates(n, tartar, true); sfx('grow', F.x); F.f = 2; shake(4); ring(F.x, 42 * q - F.d, C.rock[2], 74 * q, .45); puffs(F.x, 4 - F.d, 9, { w: 40 * q }); await wait(200); for (let i = 0; i < hits.length; i++) { ring(T.x + 30, 26, C.rock[0], 44, .26); land(hits[i], i); await wait(170); }
    },
    async bite(F, hits, land, m, tartar, n, big = false) {
      const q = F.w, r = F.k < 1 ? .75 : 1, to = T.home + (F.L.sheet ? F.L.reach - (big ? 8 : 0) : F.k < 1 ? big ? 34 : 40 : big ? 58 : 66);
      for (let i = 0; i < hits.length; i++) { pose(F, 'wind', 0); await wait(i ? 50 : 90); F.f = 1; if (big) { shake(2); await wait(150); } F.f = 2; await wait(big ? 260 : i ? 80 : 130); F.ghost = 1; puffs(F.x + 26 * q, 3 - F.d, 6, { w: 16 }); pose(F, 'bite', 0); await tween(big ? 130 : 110, k => near(F, k, F.home, to, big ? 26 : 12), 'in'); F.y = 0; F.f = 2; F.ghost = 0; F.sx = 1.12; F.sy = .88; slash(T.x + 18, 44, PI * .6, [1, 1, 1], (big ? 46 : 34) * r, .22); slash(T.x + 18, 26, -PI * .6, [1, 1, 1], (big ? 46 : 34) * r, .22, -1); sfx(big ? 'chomp' : 'bite', T.x + 18); if (big) { shake(9); puffs(T.x + 20, 2, 10, { w: 30 }); } land(hits[i], i, big); await wait(big ? 200 : 110); F.f = 3; await back(F, i < hits.length - 1 ? 170 : 240); }
    },
    chomp(F, hits, land, m, tartar, n) { return WAYS.bite(F, hits, land, m, tartar, n, true); },
    /* one arm out, all its length, and home again */
    async dart(F, hits, land) {
      for (let i = 0; i < hits.length; i++) { await frames(F, 'wind', [0, 1, 1], 70); F.ghost = 1; sfx('dart', F.x); puffs(F.x + 20 * F.w, 3 - F.d, 5); pose(F, 'bite', 0); await tween(105, k => { near(F, k, F.home, T.home + F.L.reach, 5); if (k > .5) F.f = 1; }, 'in'); F.ghost = 0; F.f = 2; slash(T.x + 24, 40, PI, C.white, 40, .22); burst(T.x + 20, 38, 7, { k: 2, c: C.spark, v: 130, dir: PI, arc: .7, s: 3.4, s1: .5, life: .35, add: true, floor: null }); sfx('bite', T.x + 20); land(hits[i], i); await wait(150); F.f = 3; await back(F, 220); }
    },
    /* Trep winds up like a spring and bores in, turning all the while */
    async spin(F, hits, land) {
      await frames(F, 'wind', [0, 1, 2], 90); F.sx = .9; F.sy = 1.12; await wait(90); setA(F, 'spin', 22); F.ghost = 1; sfx('spin', F.x); puffs(F.x + 14, 3 - F.d, 6); await tween(230, k => near(F, k, F.home, T.home + F.L.reach, 4), 'in'); F.y = 0; F.ghost = 0;
      for (let i = 0; i < hits.length; i++) { for (let j = 0; j < 3; j++) { burst(T.x + 22, rand(22, 44), 4, { k: 2, c: C.spark, v: 150, dir: rand(1.6, 4.2), arc: .5, g: 200, s: 3, s1: .5, life: .35, add: true }); F.x = T.home + F.L.reach + rand(-2, 2); shake(1.4); await wait(38); } if (i) sfx('spin', F.x); land(hits[i], i); await wait(130); }
      pose(F, 'bite', 3); await back(F, 260);
    },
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
    /* Old Calculus walks: two steps the whole burrow feels, and a fist like a paving stone */
    async stomp(F, to) { const a = F.x, d = F.d; for (let i = 1; i < 3; i++) { await tween(210, k => { F.x = lerp(a, to, (i - 1 + k) / 2); F.y = Math.sin(k * PI) * 5; }); F.y = 0; sfx('stomp', F.x); shake(4); puffs(F.x, 2 - d, 6, { w: 44 }); F.sx = 1.05; F.sy = .95; await wait(50); } },
    async slam(F, hits, land) {
      for (let i = 0; i < hits.length; i++) { await WAYS.stomp(F, T.home + F.L.reach); await frames(F, 'wind', [0, 1, 2], 80); await wait(90); pose(F, 'slam', 0); await wait(50); F.f = 1; sfx('slam', T.x + 20); shake(9); w.punch = Math.max(w.punch, .05); puffs(T.x + 20, 2, 12, { w: 34 }); burst(T.x + 20, 6, 10, { c: C.rock, v: 140, up: 90, s: 2.2, spin: true, life: .8 }); land(hits[i], i, true); await wait(230); F.f = 2; await back(F, 420); shake(2); }
    },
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
      on().forEach(g => setA(g, 'roar', 14)); await tween(620, k => { place.tilt(Math.sin(k * PI * 2) * .07 * (1 - k * .3)); }, 'lin'); place.tilt(0); sfx('splash', T.x); shake(6); for (let i = 0; i < 26; i++) bit({ k: 7, x: -30 + rand(-10, 20), y: rand(4, 30), vx: rand(-150, -50), vy: rand(40, 130), g: 260, s: rand(1.6, 3.2), life: rand(.5, .9), c: pick([hex('#cd9dbb'), hex('#eccbd4'), C.white]), z: 90 }); await wait(200); hits.forEach((h, i) => land(h, i, true)); await wait(260); on().forEach(rest);
    },
  };
  const sparkle = (x, y) => burst(x, y, 8, { k: 2, c: C.spark, v: 60, g: 0, s: 4, s1: .5, life: .5, add: true, floor: null, z: 95 });
  async function foeMove(n, m, hits, onHit, tartar) {
    const F = G[n], z = F.z, own = (F.L.moves || {})[m.id], way = !m.dmg && !hits.length ? 'sleep' : own || (m.id === 'spit' ? 'spit' : m.tartar ? 'harden' : m.big || m.id === 'chomp' ? 'chomp' : 'bite');
    if (way !== 'sleep') says(F, m.big); if (F.numb) F.numb = 0; F.z = Math.max(z, 40); await WAYS[way](F, hits, (h, i, big) => { onHit(h, i); hurtTim(h, big); }, m, tartar, n);
    F.x = F.home; F.d = F.floor; F.z = z; rest(F); setPlates(n, tartar); await wait(on().length > 1 ? 80 : 140);
  }
  async function rage(i, n) { const F = G[i]; says(F, true); setA(F, 'roar', 16); for (let j = 0; j < 6; j++) { shake(5); ring(F.x, 44 * F.k, C.hot[0], 90 * F.k, .4); for (const s of [-1, 1]) burst(F.x + s * 34 * F.k, 78 * F.k, 5, { k: 5, c: C.snow, v: 60, dir: PI / 2 + s * .6 * -1, arc: .4, g: -30, dr: 1.6, s: 3, s1: 7, life: .7, floor: null }); if (j === 2) { F.rage = true; F.flash = 1; w.flash = .35; w.flashC = [1, .45, .3]; w.punch = .08; setPlates(i, n, true); } await wait(120); } rest(F); }
  const hearts = (F, n = 3) => burst(F.x, 24 - F.d, n, { k: 8, c: [C.coral, hex('#ffc7b5')], v: 22, up: 34, g: -8, s: 3.4, life: 1.2, floor: null, z: 95 });
  /* one is beaten: it bursts, and the small thing it was hops away. last: the pocket is clear, and the gums heal */
  async function foeDies(i, last) {
    const F = G[i], q = F.k; F.numb = F.dose = 0; F.plates = 0; pose(F, 'die', 0); w.punch = .06; const n = last ? 12 : 7;
    for (let j = 0; j < n; j++) { F.f = Math.min(3, j * 4 / n | 0); F.flash = j % 2 ? .8 : 0; F.sx = 1 + j * .016 + (j % 2) * .05; F.sy = 1 + j * .012; shake(2 + j * .3); burst(F.x + rand(-36, 36) * q, rand(16, 76) * q - F.d, 3, { k: 1, c: C.white, v: 10, g: 0, s: 6 * q, s1: 14 * q, life: .3, add: true, floor: null, z: 90 }); await wait(last ? 78 : 56); }
    sfx(F.L.frees || 'poof', F.x); F.baby = true; F.rage = false; F.sx = F.sy = 1; F.flash = 0; w.flash = last ? .85 : .3; w.flashC = [1, .98, .86]; shake(last ? 10 : 6); w.ab = last ? 3 : 1.6; ring(F.x, 44 * q, C.white, last ? 130 : 70, last ? .7 : .45); ring(F.x, 44 * q, F.L.goo[2], last ? 90 : 50, .5); burst(F.x, 44 * q, last ? 70 : 30, { k: 7, c: F.L.goo, v: last ? 260 : 180, up: 90, s: 3.2 * q, life: last ? 1.3 : .9 }); burst(F.x, 44 * q, last ? 24 : 10, { k: 2, c: C.spark, v: 220, g: 60, s: 6, s1: .6, life: .8, add: true, floor: null }); setA(F, 'baby', 4);
    if (!last) { sulk(F); hop(F, F.x + 30, 300, 14).then(() => hop(F, F.x + 50, 340, 16)).then(() => hop(F, F.x + 70, 380, 16)).then(() => { F.on = false; }); return wait(260); }
    healTo = 1; place.cleared(); await wait(500); setA(T, 'bye', 8); await wait(260); for (let j = 0; j < 2; j++) { hearts(F); cheer(2); await hop(F, F.x, 320, 12); } for (const d of [30, 34, 40]) await hop(F, F.x + d, 330, 16); hop(F, F.x + 60, 420, 18).then(() => { if (F.baby) F.on = false; }); await wait(320);
  }
  /* the ones that came with it take it badly */
  function sulk(F) { if (!w.raft) return; on().forEach(g => { if (g === F) return; g.sulky = true; g.flash = .6; g.sx = 1.1; g.sy = .9; burst(g.x, 88 * g.k - g.d, 4, { k: 5, c: C.snow, v: 40, up: 20, g: -30, dr: 1.6, s: 2.4, s1: 5, life: .8, floor: null, z: 90 }); rest(g); }); }
  /* one makes friends: it shrinks to what it was, comes over, and goes home happy */
  async function befriend(i, last) {
    const F = G[i]; F.numb = F.dose = F.plates = 0; F.flash = 1; ring(F.x, 30, C.coral, 60, .5); w.flash = .25; w.flashC = [1, .85, .8]; await wait(160); sfx('poof', F.x); F.baby = true; F.rage = false; F.sx = F.sy = 1; setA(F, 'baby', 4); hearts(F, 6); await wait(260); setA(T, 'bye', 8); for (const to of [lerp(F.home, T.home + 34, .5), T.home + 34]) await hop(F, to, 320, 16); hearts(F, 8); cheer(3); await hop(F, F.x, 340, 14); if (last) { healTo = 1; place.cleared(); } else sulk(F);
    (async () => { while (F.baby && F.x < 190) await hop(F, F.x + 42, 320, 16); F.on = false; })(); await wait(last ? 700 : 300); rest(T);
  }
  /* one leaves by itself, with what it took */
  async function slipAway(i) { const F = G[i]; says(F); F.plates = 0; for (const d of [40, 50, 60]) { await hop(F, F.x + d, 230, 20); } F.on = false; }
  async function timmyFalls() { sfx('fall', T.x); T.shieldTo = 0; pose(T, 'fall', 0); T.flash = 1; await tween(400, k => { T.y = Math.sin(k * PI) * 24; T.x = T.home - k * 14; }, 'lin'); T.y = 0; T.f = 1; shake(4); puffs(T.x, 3, 10, { w: 20 }); await wait(240); T.f = 2; await wait(260); setA(T, 'nap', 3); await wait(700); }
  function cheer(n = 1) { if (n > 1) sfx('cheer', T.x, 160); if (T.set === 'idle' || T.set === 'bye' || T.set === 'dam') { if (T.set !== 'bye') { pose(T, 'cheer', 0); later(() => { if (T.set === 'cheer') T.f = 1; }, 90 / w.pace); tween(430, k => { T.y = Math.sin(clamp(k * 1.3 - .3, 0, 1) * PI) * 15; }, 'lin').then(() => { T.y = 0; T.sx = 1.1; T.sy = .9; if (T.set === 'cheer') { T.f = 2; later(() => { if (T.set === 'cheer') rest(T); }, 260 / w.pace); } }); } } burst(T.x, 60, 5 + Math.min(10, n * 2), { k: 2, c: C.spark, v: 90, up: 50, g: 90, s: 5, s1: .6, life: .9, add: true, floor: null }); if (n > 1) ring(T.x, 34, C.gold, 40, .4); }
  function flinch() { pose(T, 'hurt', 1); tween(340, k => { T.x = T.home + Math.sin(k * 30) * 2 * (1 - k); }).then(() => { T.x = T.home; if (T.set === 'hurt') rest(T); }); }
  function roarSmall() { const g = pick(on()); if (g) says(g, false, 350); on().forEach(F => { setA(F, 'roar', 16); later(() => { if (F.set === 'roar') rest(F); }, 520 / w.pace); }); shake(2); }
  const wide = g => g.L.plates || [g.k, g.k];      // how far apart its plates of tartar sit
  function setPlates(at, n, pop) { const F = G[at]; if (!F) return; const was = F.plates; F.plates = n <= 0 ? 0 : clamp(Math.ceil(n / 3), 1, 8); for (let i = was; i < F.plates; i++) F.kick[i] = 1; if (pop && F.plates < was) for (let i = F.plates; i < was; i++) burst(F.x + ROCKS[i][0] * wide(F)[0], ROCKS[i][1] * wide(F)[1] - F.d, 9, { c: C.rock, v: 120, up: 60, s: 2.6, spin: true, life: .9 }); }
  /* an empty burrow, with Timmy in it */
  function reset() { G.length = 0; prop = null; w.span = null; Object.assign(T, { x: T.home, y: 0, z: 16, sx: 1, sy: 1, shieldTo: 0, shield: 0, flash: 0, ghost: 0, drill: false }); shots.length = falling.length = 0; glob = null; w.raft = w.crew = w.train = null; beamK = 0; aimed = -1; heal = healTo = 0; place.reset(); T.set = ''; rest(T); }
  /* who's here: [{ id, big }] in the fight's order. Seen a little from further away when there are three */
  function cast(list) {
    const n = list.length, big = list.some(f => f.big), sail = n && LOOK.of(list[0].id).crew, train = n && LOOK.of(list[0].id).train, at = SPOTS[sail ? 'crew' : train ? 'train' : n === 1 ? 'one' : big ? n === 2 ? 'pair' : 'raft' : n === 2 ? 'two' : n === 3 ? 'three' : 'four']; G.length = 0; list.forEach((f, i) => { const g = germ(f.id, at[i % at.length]); if (f.down) g.on = false; G.push(g); rest(g); }); w.raft = list.some(f => f.id === 'redcomplex') ? { x: 60, dx: 0, a: 0 } : null; w.crew = sail ? { x: 65, dx: 0, away: false } : null; w.train = train ? { x: 60, dx: 0 } : null;
    w.span = n === 1 ? null : n === 2 ? { more: 6, x: 14 } : n === 3 ? { more: 36, x: 27 } : { more: 44, x: 30 }; w.home();
  }
  /* a germ that wasn't there when the fight began */
  function join(id, by) { const g = germ(id, { ...NEAR, x: clamp(G[by].home + 44, 30, 122) }); G.push(g); rest(g); g.flash = 1; says(g); ring(g.x, 30, C.white, 50, .4); }
  /* a fight picked up in the middle: a germ as it was left */
  function carry(i, rage, numb) { const F = G[i]; F.rage = rage; F.numb = numb ? 1 : 0; rest(F); }
  async function runIn() { T.x = -210; setA(T, 'run', 13); steps(880, 6); V.tx = -30; await tween(880, k => { T.x = lerp(-210, T.home, k); if (Math.random() < .3) puffs(T.x - 8, 2, 1, { s: 2.4, s1: 4.5 }); }, 'lin'); rest(T); }
  async function enter(list) {
    reset(); cast(list); const come = G.filter(g => g.on); if (w.raft || w.crew || w.train) return aboard(come); come.forEach(g => { g.y = 210; }); await runIn(); await wait(80); w.home();
    for (const F of come) { const q = F.k; pose(F, 'bite', 0); await tween(q < 1 ? 230 : 300, k => { F.y = 210 * (1 - k); }, 'in'); F.y = 0; F.f = 2; sfx(q < 1 ? 'land' : 'stomp', F.x); F.sx = 1.28; F.sy = .7; shake(11 * q); w.punch = .07 * q; w.flash = .12 * q; puffs(F.x, 3 - F.d, 22 * q, { w: 54 * q, v: 70, s: 5, s1: 10 }); burst(F.x, 3 - F.d, 16 * q, { c: C.rock, v: 130, up: 90, s: 2, spin: true }); if (F === come[0]) hop(T, T.home, 240, 10); await wait(q < 1 ? 110 : 240); setA(F, 'roar', 16); says(F, F === come.at(-1) && q >= 1); ring(F.x, 46 * q, F.L.goo[2], 100 * q, .5); shake(3); if (F === come.at(-1)) await wait(520); }
    come.forEach(rest);
  }
  /* the Red Complex comes in by water, all of it at once, and so does a Raft. The Storm comes in on time */
  async function aboard(come) {
    const R = w.raft || w.crew || w.train, wet = place.wet || [hex('#cd9dbb'), hex('#eccbd4'), C.white], off = d => { R.dx = d; come.forEach(g => { g.x = g.home + d; }); }; off(270); await runIn(); w.home(); if (w.train) sfx('tooted', 90);
    await tween(1500, k => { off(270 * (1 - k)); if (Math.random() < .3) puffs(R.x + R.dx - 100, -8, 1, { c: wet.slice(0, 2), s: 2 }); }, 'out'); off(0); sfx(w.train ? 'slam' : 'splash', 0); shake(5); w.punch = .05; for (let i = 0; i < 18; i++) bit({ k: 7, x: -34 + rand(-14, 10), y: rand(-4, 6), vx: rand(-110, -20), vy: rand(50, 120), g: 260, s: rand(1.4, 2.8), life: rand(.5, .8), c: pick(wet), z: 90 }); hop(T, T.home, 240, 10); await wait(200);
    for (const g of [...come].reverse()) { setA(g, 'roar', 14); says(g, g.k >= 1); ring(g.x, 46 * g.k - g.d, g.L.goo[2], 90 * g.k, .45); shake(g.k < 1 ? 2 : 5); await wait(g.k < 1 ? 220 : 520); } come.forEach(rest);
  }

  /* ---------- the quiet stops ---------- */
  let prop = null, aimed = -1; const PROPS = { camp: { x: 48, light: [-22, 14], w: 58, k: .75, r: 170 }, snail: { x: 54, light: [12, 26], w: 58 }, picker: { x: 34, light: [18, 10] }, fairy: { x: 40, light: [27, 38], w: 34 }, hopeful: { x: 38, light: [0, 50], w: 30 }, box: { x: 44, light: [-4, 22], w: 46 }, debate: { x: 46, light: [-7, 32], w: 50 } };
  /* Timmy comes to a stop with someone at it, or to a fork with nobody */
  async function arrive(who, fast) { reset(); prop = who ? { who, ...PROPS[who], t: rand(0, 4), hop: 0 } : null; w.home(); if (fast) return; await runIn(); w.home(); if (prop) { tween(300, k => { prop && (prop.hop = Math.sin(k * PI) * 5); }); cheer(1); } await wait(120); }
  /* a sleep by the fire */
  async function sleep() { const at = T.home + 18; setA(T, 'run', 12); await tween(260, k => { T.x = lerp(T.home, at, k); }, 'lin'); setA(T, 'nap', 3); sfx('snore', T.x, 120); w.flash = .5; w.flashC = [.1, .06, .16]; await wait(1100); burst(T.x, 30, 14, { k: 2, c: C.mint, v: 40, up: 40, g: -30, s: 4, s1: .5, life: .9, add: true, floor: null, z: 90 }); await wait(200); const a = T.x; cheer(2); await tween(300, k => { T.x = lerp(a, T.home, k); }); await wait(200); }
  /* something is his now: it shines over his head */
  async function got() { cheer(3); glow(T.x, 74, C.gold, 46, .5); ring(T.x, 74, C.gold, 40, .45); await wait(420); }
  async function goOn() { T.shieldTo = 0; steps(620, 5); const a = T.x; setA(T, 'run', 14); await tween(620, k => { T.x = lerp(a, 190, k * k); if (Math.random() < .35) puffs(T.x - 8, 2, 1, { s: 2.4, s1: 4.5 }); }, 'lin'); w.flash = .7; w.flashC = [.08, .04, .1]; }

  /* the path opens out: the camera goes back for one look at all of it, with Timmy small in it, and stays a breath. Resolves when it's been seen; w.wait is what a tap cuts short (main.js) */
  function postcard(on) { if (on) { reset(); w.span = { more: 150, x: 0 }; T.x = -52; w.wide = true; } else { w.span = null; w.wide = false; } w.home(); }

  /* ---------- the burrow ---------- */
  /* which region it is: its place (places.js), made once, with what it brings of its own: who you meet there, and how its germs do things */
  const land = id => { if (!made[id]) { const p = made[id] = PLACES[id](w); Object.assign(PROPS, p.props); if (p.ways) Object.assign(WAYS, p.ways({ T, on, pose, setA, frames, near, back, goo })); } return made[id]; }, go = id => { place = land(id); };
  /* the last of Gumwood's lanterns is the one nobody lights: its legend (LORE.md) */
  const LAMPS = [[-128, 98], [-24, 112], [104, 104], [206, 96], [-236, 92], [306, 104], [62, 90]], DARK = 6, MOTES = Array.from({ length: 54 }, () => ({ x: rand(-300, 300), y: rand(4, 170), z: rand(.6, 1.3), p: rand(0, TAU), v: rand(3, 9), w: Math.random() < .28 }));
  function drawFight(dt) {
    const X = (x, p = 1) => V.ax + (x - V.x * p) + V.jx, Y = (y, p = 1) => V.ay - (y - V.y * p) + V.jy, fl = i => 1 + .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3);
    heal = lerp(heal, healTo, 1 - Math.exp(-1.3 * dt)); T.shield = lerp(T.shield, T.shieldTo, 1 - Math.exp(-12 * dt)); step(T, dt); G.forEach(g => step(g, dt)); const mad = G.some(g => g.on && g.rage && !g.baby);
    const well = place.draw({ X, Y, dt, heal, fl });
    const dark = place.lamps ? place.dark : DARK; (place.lamps || LAMPS).forEach(([x, y], i) => { const a = Math.sin(w.time * .9 + i * 1.7) * .05, L = Math.max(y + 60, V.top + 10) - y, px = X(x, .96) + Math.sin(a) * L, py = Y(y, .96); for (let k = 0; k < L + 14; k += 8) w.E.fx(0, Math.floor(X(x, .96) + Math.sin(a) * (L - k)) + .5, Math.floor(py - k) - 3.5, -12, .5, 4, 0, 0, k % 16 ? [.24, .12, .18] : [.3, .16, .2], 1, false); w.E.spr('lamp', 0, px, py, -10, { rot: a }); if (i !== dark) w.E.light(px, py + 13, 44, 172, .62 * fl(i) * (1 - well * (place.glare || .12)), C.warm, .17); else place.ribbon(px, py, a); });
    // the headlamp, a cool rim from the crack in the roof, and mushrooms that glow
    w.E.light(X(T.x + 16), Y(T.y + 46), 96, 135, T.set === 'nap' ? .1 : .26, [1.25, 1.1, .85], T.set === 'nap' ? 0 : .04); if (!place.lamps) { w.E.light(X(134), Y(16), 74, 78, .5, C.teal, .11); w.E.light(X(-108), Y(14), 74, 70, .42, C.fire, .08); w.E.light(X(-2), Y(-44), 120, 170, .3, [1.2, .7, .8], 0); }
    for (const F of on()) w.E.light(X(F.x), Y(30 * F.k), 90, 110 * F.k, F.rage ? .35 : .14, F.rage ? C.fire : F.L.glow, F.rage ? .1 : .04);
    if (beamK) { w.E.light(X(T.x + 60), Y(44), 80, 210, .8 * beamK, C.cool, .16); const F = beamAt, x0 = X(T.x + 40), x1 = X(F.x - 14 * F.k); w.E.fx(6, (x0 + x1) / 2, Y(45), 95, (x1 - x0) / 2, 13 * beamK * (1 + .1 * Math.sin(w.time * 60)), 0, w.time % 1, C.blue, 1, false); w.E.fx(1, x0, Y(45), 96, 26 * beamK, 26 * beamK, 0, 0, C.white, 1, true); w.E.fx(1, x1, Y(45), 96, 30 * beamK, 30 * beamK, 0, 0, C.blue, .8, true); }
    // Timmy
    const tf = T.set === 'idle' && T.blink < 0 ? ['blink', 0] : [T.set, T.f | 0], an = AN[tf[0]]; T.trail.unshift([T.x, T.y]); T.trail.length = 7;
    if (T.ghost && !calm) for (const i of [2, 4, 6]) if (T.trail[i]) w.E.fx(1, X(T.trail[i][0]), Y(T.trail[i][1] + 30), 0, 26, 32, 0, 0, C.mint[1], .5 - i * .06, true);
    const now = Math.min(an[2] - 1, tf[1]); w.E.spr(an[0], an[1] + now, X(T.x + (T.drill ? rand(-1, 1) : 0)), Y(T.y - 3), T.z, { sx: T.sx, sy: T.sy, flash: T.flash * .85, bias: .07, map: w.fit && w.fit.map }); if (w.fit) w.fit.draw(X, Y, T, tf[0], now); w.E.shadow(X(T.x), Y(-3) + 2, 16, Math.max(8, 25 - T.y * .2));
    if (T.shield > .05) { const k = T.shield, s = 34 + Math.sin(w.time * 4); w.E.fx(3, X(T.x + 8), Y(T.y + 31), 92, s * k, s * k * 1.08, 0, .55, C.mint[1], .8, true); w.E.fx(1, X(T.x + 8), Y(T.y + 31), 92, 42 * k, 44 * k, 0, 0, C.mint[2], .2, true); w.E.light(X(T.x + 24), Y(34), 70, 80, .25 * k, C.teal, 0); }
    if (prop) {
      const [lx, ly] = prop.light, fire = prop.who === 'camp'; prop.t += dt; w.E.spr(prop.who, (prop.t * (fire ? 9 : 4) | 0) % 4, X(prop.x), Y(prop.hop - 3), 12, { bias: .06 }); w.E.shadow(X(prop.x), Y(-3) + 2, 10, prop.w || 20);
      w.E.light(X(prop.x + lx), Y(ly + 8), 90, prop.r || 100, (prop.k || .4) * fl(9), C.warm, fire ? .16 : .1); if (fire && Math.random() < dt * 9) bit({ k: 0, x: prop.x + lx + rand(-5, 5), y: 22, vx: rand(-6, 6), vy: rand(20, 42), s: 1, life: rand(.6, 1.3), c: pick([C.gold, C.hot[0]]), z: 40, add: true });
    }
    // the germs, the far ones first
    for (const F of [...G].sort((a, b) => a.z - b.z)) { if (!F.on) continue; const q0 = F.k, i0 = G.indexOf(F);
      if (F.baby) { w.E.spr(F.L.small || 'baby', F.y > 1 ? 1 : (w.time * 3 | 0) % 2 ? 0 : 3, X(F.x), Y(F.y - 3 - F.d), Math.max(18, F.z), { sx: -F.sx, sy: F.sy, bias: .08, map: F.map }); w.E.shadow(X(F.x), Y(-3 - F.d) + 2, Math.max(18, F.z), 13); continue; }
      const ride = (w.raft || w.crew) && F.d < 6 ? place.ride(F.x) : 0, tip = 0; const ff = F.set === 'idle' && F.blink < 0 ? ['gblink', 0] : [F.set, F.f | 0], q = look(F, ff[0]), o = { sx: F.sx, sy: F.sy, flash: F.flash * .8, bias: .05, map: F.numb ? F.L.numb || LOOK.NUMB : F.rage ? F.L.rage || LOOK.RAGE : F.map, rot: tip };  if (F.ghost && !calm) for (let i = 1; i < 4; i++) w.E.fx(1, X(F.x + i * 13), Y(F.y + 42 * q0), 0, 40 * q0, 40 * q0, 0, 0, goo(F)[0], .3, true);
      if (i0 === aimed && on().length > 1) w.E.fx(3, X(F.x), Y(-3 - F.d), F.z - 8, 44 * F.w + Math.sin(w.time * 5) * 2, 11 * F.w + 2, 0, .5, C.gold, .95, true);
      w.E.spr(q[0], q[1] + Math.min(q[2] - 1, ff[1]), X(F.x), Y(F.y - 3 - F.d + ride), F.z, o); w.E.shadow(X(F.x), Y(-3 - F.d + ride) + 2, F.z - 2, Math.max(20, 60 - F.y * .2) * F.w);
      const br = Math.sin(w.time * (F.rage ? 8 : 5)) * 1.2; for (let i = 0; i < F.plates; i++) { const r = ROCKS[i]; F.kick[i] = lerp(F.kick[i] || 0, 0, 1 - Math.exp(-10 * dt)); const k = (1 + F.kick[i] * .8) * (q0 < 1 ? .7 : 1), [px, py] = wide(F); w.E.spr('plates', r[3], X(F.x + r[0] * F.sx * px), Y(F.y - F.d + ride + r[1] * F.sy * py + (r[1] > 30 ? br : 0)), F.z + r[2] * q0 + 8, { sx: k, sy: k, flash: Math.max(F.flash * .7, F.kick[i]) }); }
      if (F.L.web && !F.deep && F.set !== 'down') place.web(F, T, q0, X, Y);
      if (F.numb && Math.random() < dt * 5) bit({ k: 2, x: F.x + rand(-40, 40) * q0, y: rand(60, 100) * q0, vy: 9, s: 3, s1: .5, life: .9, c: C.blue, add: true, z: 90 }); if (F.dose && Math.random() < dt * (3 + F.dose)) bit({ k: 7, x: F.x + rand(-38, 38) * q0, y: rand(10, 60) * q0, vy: rand(12, 26), s: rand(1.2, 2.4), life: 1, c: C.coral, z: 90 }); if (F.rage && Math.random() < dt * 9) bit({ k: 5, x: F.x + pick([-32, 32]) * q0, y: 84 * q0, vy: 26, vx: rand(-8, 8), s: 2, s1: 5, life: .8, c: C.snow[1], z: 50, a: .7 }); }
    for (const s of shots) w.E.spr('tools', s.id, X(s.x), Y(s.y), 95, { rot: s.rot, sx: .8, sy: .8, bias: .15 }); if (glob) { w.E.fx(7, X(glob.x), Y(glob.y), 80, 9 + Math.sin(w.time * 30), 8, 0, 0, glob.c, 1, false); w.E.light(X(glob.x), Y(glob.y), 60, 70, .4, glob.hot ? C.fire : glob.c.map(v => .4 + v), .12); }
    for (let i = falling.length; i--;) { const o = falling[i]; o.v += 620 * dt; o.y -= o.v * dt; o.r += o.vr * dt; if (o.y < 14) { falling.splice(i, 1); burst(o.x, 12, 7, { c: C.rock, v: 110, up: 70, s: 2, spin: true, life: .7 }); continue; } w.E.spr('plates', o.f, X(o.x), Y(o.y), 88, { rot: o.r, sx: o.s, sy: o.s }); }
    if (T.set === 'nap' && Math.random() < dt * 1.6) bit({ k: 0, x: T.x + 20, y: 34, vx: 6, vy: 14, s: 1.4, life: 1.6, c: C.snow[1], z: 90 });
    if (!place.lamps) for (const m of MOTES) { const a = .5 + .5 * Math.sin(w.time * 1.7 + m.p), x = ((m.x + w.time * m.v + 300) % 600) - 300, y = m.y + Math.sin(w.time * .6 + m.p) * 9; w.E.fx(0, X(x, m.z), Y(y, m.z), m.z > 1 ? 120 : -60, .5, .5, 0, 0, m.w ? C.gold : [.95, .78, .8], a * (m.w ? .95 : .5), true); if (m.w) w.E.fx(1, X(x, m.z), Y(y, m.z), m.z > 1 ? 120 : -60, 7, 7, 0, 0, C.gold, a * .5, true); }
    drawBits(b => X(b.x), b => Y(b.y));
    const e = { up: [0, .98, .2], amb: [.19 + well * .07, .12, 0, 0], moon: [.35, .72, -.6, .24 + well * .1], moonC: [.55, .85, 1.45, 1], fog: [-60, 520, .74, 0], fogC: [...(mad ? [.36, .13, .22] : [lerp(.25, .5, well), lerp(.17, .34, well), lerp(.38, .46, well)]), 1], bg0: [.13, .055, .16], bg1: [.12, .05, .15], ray: [.15 + well * .12, X(-60, .6), w.E.vh - Y(40), w.E.vh - Y(210)], warm: [1 + well * .06, 1 + well * .05, 1], vig: .5 - well * .2, bloom: .62 }, own = place.env ? place.env(e, well, mad) : e; return w.air ? w.air(own, { X, Y, dt, fl }) : own;
  }
  /* the sprite sets each pose is drawn from, once the sheets are in */
  function dress() {
    for (const k of ['timA', 'timB', 'timC', 'gerA', 'gerB', 'gerC']) for (const n in w.E.SPR[k].a) AN[(k === 'gerA' && n !== 'numb') || (k === 'gerC' && n === 'hurt') ? 'g' + n : n] = [k, ...w.E.SPR[k].a[n]];
    for (const n in w.E.SPR.gerS.a) AS[n] = ['gerS', ...w.E.SPR.gerS.a[n]]; AN.baby = ['baby', 0, 4]; T.set = 'idle';
  }
  /* what the camera leans on: Timmy and whoever is nearest him */
  const middle = () => (T.x + (on()[0] || prop || { x: 56 }).x) / 2 + 14;
  go('gumwood');
  return { dress, middle, go, land, api: { reset, enter, carry, join, attack, throwTool: (id, to, onLand) => throwTool(id, G[to[0]], onLand, false, to.map(i => G[i])), guard, gleam, beam, cut, foeMove, rage, foeDies, befriend, slipAway, timmyFalls, setPlates, foePos, timPos, poison, cheer, flinch, roarSmall, arrive, sleep, got, goOn,
    /* how much of it is left, 1 to 0: some are drawn deeper and deeper (The Cavity) */ deep(i, k) { const g = G[i]; if (!g) return; g.left = k; if (g.L.hides) return; const was = g.deep || 0; g.deep = k > 2 / 3 ? 0 : k > 1 / 3 ? 1 : 2; if (g.deep > was && w.E.SPR[g.L.sheet] && w.E.SPR[g.L.sheet].a.gidle1) { shake(7); burst(g.x - 20, 40, 16, { c: g.L.chips || C.rock, v: 130, up: 60, s: 2.6, spin: true, life: .8, z: 90 }); } }, seems(i, n, fast) { const g = G[i]; if (!g || !g.L.hides || (g.deep || 0) === n) return; g.deep = n; if (g.L.bare) g.map = n ? g.L.bare : g.L.map; if (fast) return; sfx((g.L.heard || ['grow', 'splat'])[n], g.x); burst(g.x - 8, 48 * g.k, 16, { k: 5, c: g.L.goo, v: 90, up: 30, g: 20, s: 3, s1: 7, life: .8, floor: null, z: 90, a: .8 }); g.sx = .9; g.sy = 1.12; }, sprout: (k, what) => place.sprout && place.sprout(k, what), /* it went down, and it isn't staying down */ async rise(i) { const g = G[i]; w.punch = .05; sfx('getup', g.x); for (const f of [0, 1, 2]) { pose(g, 'down', f); await wait(130); } puffs(g.x, 2, 8, { w: 40 * g.k }); await wait(520); g.f = 3; await wait(260); g.f = 4; g.sx = .88; g.sy = 1.16; ring(g.x, 40 * g.k, g.L.goo[2], 84 * g.k, .5); shake(5); says(g, true); await wait(240); rest(g); },
    /* what was hidden isn't any more. was: it had been found already */ async found(i, was) { const g = G[i]; if (!g) return; g.deep = 1; if (was) return rest(g); sfx('reveal', g.x); glow(g.x, 50, C.gold, 80, .5); for (const f of [0, 1, 2]) { pose(g, 'open', f); shake(3); burst(g.x, 40, 8, { c: C.rock, v: 120, up: 60, s: 2.2, spin: true, life: .8, z: 90 }); await wait(150); } ring(g.x, 48, C.gold, 90, .5); await wait(260); rest(g); }, /* the snow, at Timmy's Block */ melt() { burst(T.x + 8, 58, 14, { k: 5, c: C.goo, v: 34, up: 30, g: -30, s: 2, s1: 5, life: .8, z: 92, a: .8 }); }, async mend(i) { const g = G[i]; pose(g, 'well', 0); glow(g.x, 50, C.mint[1], 60, .5); burst(g.x, 44, 12, { k: 2, c: C.mint, v: 50, up: 40, g: -20, s: 4, s1: .5, life: .8, add: true, floor: null, z: 90 }); await wait(140); g.f = 1; await wait(240); if (g.set === 'well') rest(g); },
    block(on) { T.shieldTo = on ? 1 : 0; if (T.set === 'idle' || T.set === 'dam') rest(T); }, dose(i, n) { G[i].dose = n; }, aim(i) { aimed = i; }, here: () => prop && prop.who, hides: x => !!prop && Math.abs(prop.x - x) < 34, bloom: () => place.cleared(), propPos: h => ({ x: prop ? prop.x : 56, y: h * 24 }), look: LOOK.of, way: wayOf, grumble: i => says(G[i]), well: (l, n) => place.well(l, n), bleed: on => place.bleed(on), wrapper: on => place.wrapper(on), car: () => place.car && place.car(), picture: n => place.picture(n), postcard }, drawFight };
};
