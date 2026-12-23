/* The practice, seen from above, with its patients and staff. Most of them only pass through. The ones with a case (learn/cases.js) are
   guests: they wait on the sofa until they're asked in, lie back in the chair for as long as the visit takes, and leave something behind. */
'use strict';
const { PI, lerp, rand, pick, hex, C } = require('./kit.js'), outside = require('./yard.js'), M = require('./atlas.js').mat;
module.exports = function clinic(w) {
  const { V, calm, bit, burst, ring, puffs, drawBits, tween, wait, shake, later, home } = w;
  /* ---------- the practice, from above ---------- */
  const R2 = Math.SQRT1_2, iso = (x, y, z) => [(x - z) * R2, (x + z) * R2 * .5 - y * .866, (x + z) * R2 * .866 + y * .5];
  const ROOM = { op: ['op', 0, 0], wait: ['wait', 0, 84], steri: ['steri', 84, 0], xray: ['xray', 168, 0], pharmacy: ['pharm', 84, 84] }, PLIGHT = { op: [[31, 36, 46, 86, .85, C.warm, .1], [64, 30, 22, 60, .4, C.warm, 0]], wait: [[14, 11, 128, 92, 1.05, C.fire, .22, 1], [54, 32, 132, 78, .55, C.warm, 0], [6, 34, 117, 40, .4, C.fire, .1, 1]], steri: [[118, 36, 40, 88, .8, [1.12, 1.06, 1], .05], [103, 24, 18, 44, .5, C.warm, .1]], xray: [[206, 36, 44, 88, .7, [.86, 1, 1.25], .05], [226, 32, 12, 50, .5, C.cool, .12]], pharmacy: [[126, 34, 124, 88, .85, C.warm, .05], [159, 30, 159, 50, .75, [.6, 1.4, .7], .2]] };
  w.cell = id => { const r = ROOM[id]; return [r[1], r[2]]; }; w.someone = () => LOOK(); const Y = outside(w);
  let built = [], folks = [], rising = null, ask = 0, zap = 0; const PT = { x: 64, z: 128, y: 0, set: 'wave', dir: 0, busy: null };
  const LOOK = () => { const cl = [45, 56, 3, 51, 52, 44, 7, 50, 19, 28], a = pick(cl); return [[45, a], [56, pick([56, 47, 9, 14, 20, 43].filter(c => c !== a))], [47, pick([47, 9, 5, 49, 41, 21, 48])], [46, pick([46, 46, 54, 55])]]; }, SCRUB = c => [[45, c], [56, c], [47, pick([47, 9, 5, 41])], [46, pick([46, 54, 55])]];
  const SEATS = [{ x: 18, by: null }, { x: 33, by: null }];
  /* where what they leave goes, first come first: cards stand on the mantel, drawings go up over the fire, plants along the low walls. Past these it's
     only counted (the grid of DP-08 has room for more) */
  const SPOTS = { letter: [[8, 28, 123], [8, 28, 133], [1.6, 27, 111], [1.6, 27, 147]], drawing: [[6.4, 37, 128], [1.6, 25, 50], [6.4, 50, 128]], plant: [[81.8, 14, 134], [20, 14, 165.6], [81.8, 14, 154], [34, 14, 165.6]] };
  let guests = [], left = { letter: 0, plant: 0, drawing: 0 }, popped = null;
  /* f.trip: the walk they're on. Being asked in, or shown out, starts another and the one before it stops where it is */
  const off = (f, trip) => f.dead || f.trip !== trip;
  const goTo = async (f, ...pts) => { const trip = f.trip; for (const [x, z] of pts) { for (const ax of ['x', 'z']) { const to = ax === 'x' ? x : z, d = to - f[ax]; if (Math.abs(d) < .5) continue; f.set = 'walk'; f.dir = ax === 'x' ? (d > 0 ? 1 : 3) : d > 0 ? 0 : 2; const a = f[ax]; await tween(Math.abs(d) / f.v * 1000 / w.pace, k => { if (!off(f, trip)) f[ax] = lerp(a, to, k); }, 'lin'); if (off(f, trip)) throw 0; } } f.set = 'idle'; }, linger = async (f, a, b) => { const trip = f.trip; await wait(rand(a, b) / w.pace); if (off(f, trip)) throw 0; };
  async function visit(f) { // one patient's trip through the practice
    try { for (; ;) {
      f.x = 54; f.z = 330; f.y = 0; f.on = true; await goTo(f, [54, 142]); f.dir = 3; await linger(f, 900, 1700); const s = SEATS.find(s => !s.by); if (s) { s.by = f; await goTo(f, [54, 106], [s.x, 106], [s.x, 98]); f.z = 96; f.y = 2; f.set = 'sit'; f.dir = 0; await linger(f, 3500, 9000); f.y = 0; f.z = 98; s.by = null; await goTo(f, [s.x, 106], [54, 106]); } else await goTo(f, [54, 106]);
      if (built.includes('steri') && built.includes('xray') && Math.random() < .55) { await goTo(f, [54, 60], [198, 60], [198, 53]); f.dir = 2; await linger(f, 900, 1200); zap = 1; await linger(f, 900, 1500); await goTo(f, [198, 60], [54, 60]); }
      while (PT.busy || PT.next) { if (PT.next || guests.includes(PT.busy)) throw 1; await goTo(f, [54, 70]); f.dir = 2; await linger(f, 1500, 2500); } PT.busy = f; await goTo(f, [54, 66], [46, 66]); f.x = 43; f.z = 46; f.y = 3; f.set = 'lie'; f.dir = 0; for (let k = rand(7, 11) * 4; k > 0 && !PT.next; k--) await linger(f, 250, 250); f.y = 0; f.x = 46; f.z = 66; f.set = 'idle'; hearts(f); PT.busy = null; await linger(f, 500, 700);
      if (built.includes('pharmacy') && Math.random() < .6) { await goTo(f, [54, 112], [138, 112], [138, 137], [114, 137]); f.dir = 2; await linger(f, 2000, 3600); await goTo(f, [138, 137], [138, 178], [54, 178], [54, 330]); } else await goTo(f, [54, 330]); f.on = false; await linger(f, 800, 4000);
    } } catch (e) { if (e === 1) { await goTo(f, [54, f.z], [54, 330]).catch(quit); f.on = false; if (!f.dead) later(() => { if (!f.dead) visit(f); }, 9000); } else quit(e); } }
  const quit = e => { if (e) throw e; };      // 0: they were taken off the floor
  async function timmyWorks() { try { for (; ;) { if (PT.busy && PT.busy.set === 'lie') { await goTo(PT, [54, 128], [54, 70], [28, 70], [28, 64]); PT.set = 'work'; PT.dir = 2; while (PT.busy) { await linger(PT, 300, 400); if (Math.random() < .3) { const p = iso(24, 26, 48); bit({ k: 2, x: p[0], y: -p[1], s: 4, s1: .5, life: .5, c: C.spark[0], add: true, z: 400 }); } } PT.set = 'wave'; PT.dir = 0; await linger(PT, 900, 1100); await goTo(PT, [28, 70], [54, 70], [54, 128], [66, 128]); PT.set = 'wave'; PT.dir = 0; } await linger(PT, 400, 600); if (PT.set === 'idle' && Math.random() < .2) PT.set = 'wave'; else if (PT.set === 'wave' && Math.random() < .4) PT.set = 'idle'; } } catch (e) { if (e) throw e; } }
  const hearts = f => { for (let i = 0; i < 3; i++) { const p = iso(f.x, 30, f.z); bit({ k: 8, x: p[0] + rand(-6, 6), y: -p[1], vy: 16, s: 3, life: 1.3, c: C.coral, z: 400 }); } };
  /* ---------- the ones with a case ---------- */
  const inChair = f => Object.assign(f, { x: 43, z: 46, y: 3, set: 'lie', dir: 0, on: true }), onSofa = (f, s) => { s.by = f; f.seat = s; Object.assign(f, { x: s.x, z: 96, y: 2, set: 'sit', dir: 0, on: true }); };
  /* the empty seat, or one somebody who's only passing through has */
  const seatFor = () => SEATS.find(s => !s.by) || SEATS.find(s => !guests.includes(s.by));
  const up = f => { if (f.seat) { if (f.seat.by === f) f.seat.by = null; f.seat = null; f.y = 0; f.z = 98; } };
  /* list: who's waiting, [{ id, n (their sprite), look }]. chair: whoever is in it. now: they were here already, so nobody comes in through the door */
  function setGuests(list, chair, now) {
    const want = [...(chair ? [chair] : []), ...list]; guests = guests.filter(g => { if (want.some(x => x.id === g.id) || g.going) return true; up(g); g.dead = true; if (PT.busy === g) PT.busy = null; return false; });
    want.forEach((x, i) => {
      let g = guests.find(g => g.id === x.id && !g.going); if (g) return; g = { ...x, v: 30, x: 54, z: 330, y: 0, set: 'idle', dir: 0, on: false, p: i * 2 }; guests.push(g);
      if (chair && x.id === chair.id) { evict(); PT.busy = g; inChair(g); return; }
      const s = seatFor(); if (s && s.by) { s.by.dead = true; s.by.on = false; s.by = null; } if (now && s) onSofa(g, s); else later(() => { if (!g.dead && !g.called) comeIn(g).catch(quit); }, i * 900 / w.pace);
    });
  }
  async function comeIn(g) { g.trip = {}; g.on = true; await goTo(g, [54, 142], [54, 106]); const s = seatFor(); if (!s) { g.dir = 0; return; } if (s.by) { s.by.dead = true; s.by.on = false; } s.by = g; g.seat = s; await goTo(g, [s.x, 106], [s.x, 98]); if (!g.called) onSofa(g, s); }
  /* whoever has the chair without a case gives it up at once */
  function evict() { const b = PT.busy; if (b && !guests.includes(b)) { b.dead = true; b.on = false; } if (b) PT.busy = null; }
  /* asked in: up from the sofa and into the chair. The camera goes with them; nothing waits for either */
  async function seat(id) {
    const g = guests.find(g => g.id === id && !g.going); if (!g) return; const c = iso(40, 14, 52); V.tx = c[0]; V.ty = c[1]; V.close = 1.5; if (g.set === 'lie') return; g.called = true; g.trip = {}; PT.next = g;
    try { if (!g.on) { g.on = true; g.x = 54; g.z = 160; } up(g); await goTo(g, [g.x, 106], [54, 106]); while (PT.busy) await linger(g, 200, 200); PT.busy = g; await goTo(g, [54, 66], [46, 66]); inChair(g); } catch (e) { quit(e); } finally { if (PT.next === g) PT.next = null; }
  }
  /* not now, then: back to the sofa */
  async function unseat(id) {
    const g = guests.find(g => g.id === id && !g.going); V.close = 0; home(); if (!g) return; g.trip = {}; PT.next = null; if (g.set === 'lie') { g.x = 46; g.z = 66; g.y = 0; } if (PT.busy === g) PT.busy = null;
    try { await goTo(g, [54, g.z], [54, 106]); g.called = false; const s = seatFor(); if (!s) return; if (s.by) { s.by.dead = true; s.by.on = false; } s.by = g; g.seat = s; await goTo(g, [s.x, 106], [s.x, 98]); onSofa(g, s); } catch (e) { quit(e); }
  }
  /* it's over. gift: what they leave, or null; glad: it went well. They're shown out in their own time: the page goes on without them */
  async function out(id, { gift = null, glad = false } = {}) {
    const g = guests.find(g => g.id === id && !g.going); V.close = 0; home(); if (!g) { if (gift) leave(gift); return; } g.going = g.called = true; g.trip = {}; PT.next = null; up(g);
    try { Object.assign(g, { x: 46, z: 66, y: 0, set: 'idle', on: true }); if (glad) hearts(g); if (PT.busy === g) PT.busy = null; await linger(g, 500, 600); await goTo(g, [54, 66], [54, 112]); if (gift) { g.dir = 3; leave(gift); await linger(g, 700, 800); } await goTo(g, [54, 330]); } catch (e) { quit(e); } finally { guests = guests.filter(x => x !== g); }
  }
  function leave(kind) { const at = SPOTS[kind][left[kind]++]; if (!at) return; popped = { at, t: w.time }; const p = iso(...at); ring(p[0], -p[1] + 6, C.gold, 34, .5, 600); burst(p[0], -p[1] + 6, 14, { k: 2, c: C.spark, v: 60, up: 30, g: 90, s: 4, s1: .5, life: .7, add: true, floor: null, z: 600 }); w.sfx('set'); }

  function crowd() { for (const f of folks) f.dead = true; SEATS.forEach(s => { if (!guests.includes(s.by)) s.by = null; }); folks = []; if (!guests.includes(PT.busy)) PT.busy = null; const n = 2 + built.length; for (let i = 0; i < n; i++) { const f = { n: 'folk' + i % 3, look: LOOK(), v: rand(24, 32), x: 54, z: 330, y: 0, set: 'idle', dir: 0, on: false, p: rand(0, 6) }; folks.push(f); later(() => { if (!f.dead) visit(f); }, i * 2300 / w.pace); } // someone is already here
    const a = folks[0], b = folks[1]; a.n = 'folk1'; const st = (n, x, z, set, dir, look, room) => folks.push({ n, look, x, z, y: 0, set, dir, on: true, room, p: rand(0, 6), v: 26 }); st('folk1', 26, 143, 'work', 0, SCRUB(3), 'wait'); st('folk0', 126, 17, 'work', 2, SCRUB(52), 'steri'); st('folk1', 240, 18, 'work', 2, SCRUB(44), 'xray'); st('folk0', 110, 111, 'work', 0, SCRUB(10), 'pharmacy'); }
  const FR = { walk: ['walkF', 'walkB'], idle: ['idleF', 'idleB'], sit: ['sit', 'sit'], work: ['workF', 'workB'], lie: ['lie', 'lie'], wave: ['wave', 'wave'] };
  function drawPractice(dt) {
    const X = (x, z) => V.ax - V.x + (x - z) * R2 + V.jx, P = (x, y, z) => { const p = iso(x, y, z); return [V.ax - V.x + p[0] + V.jx, V.ay + V.y + p[1] + V.jy, p[2]]; }, fk = () => 1 + .14 * Math.sin(w.time * 11) * Math.sin(w.time * 7.3) + .05 * Math.sin(w.time * 23); zap = Math.max(0, zap - dt * 2.2);
    const sky = Y.look(), { s } = sky, warmth = 1 - .84 * sky.light, cold = s.name !== 'summer', glass = sky.light < .3 ? null : [[M.BLUEG, sky.gold > .45 ? 98 : 97]], on = n => w.E.on(n), put = (n, x, y, z, f = 0, o) => { const q = P(x, y, z); w.E.spr(n, f, q[0], q[1], q[2], o); };
    Y.draw(P, dt, { built, lots: Object.keys(ROOM).filter(id => id !== 'op' && id !== 'wait' && !built.includes(id)) });
    let p; for (const id of ['op', 'wait', ...built]) { const r = ROOM[id], up = rising && rising.id === id ? rising : null; p = P(r[1], up ? up.y : 0, r[2]); w.E.spr(r[0], 0, p[0], p[1], p[2], up ? { show: up.k, flash: up.flash, free: true, map: glass } : { map: glass }); for (const l of PLIGHT[id]) { if (l[7] && !cold) continue; const q = P(l[0], l[1], l[2]), k = up ? up.k * up.k : 1; w.E.light(q[0], q[1], q[2], l[3], l[4] * k * warmth * (l[7] ? fk() : 1), l[5], l[6] * k * warmth); } }
    indoors(put, on, s, sky);
    if (zap > 0) { const q = P(192, 26, 44); w.E.light(q[0], q[1], q[2], 90, zap, C.cool, zap * .5); }
    const who = (n, f, look, k) => { if (!w.E.SPR[n]) n = 'folk0'; const out = f.z > 170 && n !== 'tims'; if (out && (f.set === 'walk' || f.set === 'idle')) n = Y.dressed(n); const back = f.dir > 1, a = w.E.SPR[n].a[FR[f.set][back ? 1 : 0]] || w.E.SPR[n].a.idleF, fps = f.set === 'walk' ? 9 : f.set === 'work' ? 5 : f.set === 'wave' ? 6 : 1.4, q = P(f.x, f.y, f.z), fr = a[0] + Math.floor((w.time + (f.p || 0)) * fps) % a[1]; w.E.spr(n, fr, q[0], q[1], q[2] + 1.5, { sx: f.dir % 2 && f.set !== 'lie' ? -1 : 1, map: look, bias: .06, flash: k }); if (out) Y.brolly((n, x, z, i, o, y) => put(n, x, y, z, i, o), f); if (f.set !== 'lie' && f.set !== 'sit') { const s = P(f.x, 0, f.z); w.E.shadow(s[0], s[1], s[2], 8); } };
    for (const f of folks) if (f.on && (!f.room || f.room === 'wait' || built.includes(f.room)) && !(rising && rising.id === f.room)) who(f.n, f, f.look, 0); for (const g of guests) if (g.on) who(g.n, g, g.look, 0); who('tims', PT, null, 0);
    if (w.E.SPR.thanks) for (const k in left) SPOTS[k].slice(0, left[k]).forEach(at => { const q = P(...at), a = w.E.SPR.thanks.a[k], fresh = popped && popped.at === at ? Math.max(0, 1 - (w.time - popped.t) * 1.4) : 0; w.E.spr('thanks', a[0], q[0], q[1] - (calm ? 0 : Math.round(Math.sin(fresh * PI) * 5)), q[2] + 1, { bias: .08, flash: fresh * .7 }); });
    if (on('flatcat') && sky.light > .4) { const [x, z] = built.includes('steri') ? [122, 72] : [34, 152]; put('flatcat', x, 0, z, Math.floor(w.time * 1.1) % 4); } else put('cat', 24, 0, 137, Math.floor(w.time * 1.6) % 4); if (Math.random() < dt / 24) w.sfx('cat');
    if (cold && Math.random() < dt * 3.2) { const q = iso(3, 62, 128); bit({ k: 5, x: q[0], y: -q[1], vx: rand(3, 9), vy: 15, s: 2.2, s1: 7, life: 2.4, c: hex('#aebbe0'), z: 300, a: .55 }); }
    Y.weather(dt, P);
    drawBits(b => V.ax - V.x + b.x + V.jx, b => V.ay + V.y - b.y + V.jy); const c = P(100, 0, 100);
    return Y.light(c);
  }
  /* what the season brings inside. The fire is out in summer, and the stockings come down after the holidays */
  function indoors(put, on, s, sky) {
    const t = w.time, has = (n, x, y, z, f, o) => { if (on(n)) put(n, x, y, z, f, o); }; if (s.name !== 'summer') has('fire', 0, 0, 128, Math.floor(t * 8) % 6); if (s.name === 'winter' && s.day < 37) has('socks', 0, 0, 128);
    has('rack', 75, 0, 160); has('boots', 66, 0, 157); has('stand', 67, 0, 158); has('heater', 78, 0, 93);
    has('vase', 34, 15, 154); has('pumpkin', 34, 15, 154); has('fan', 76, 0, 98, Math.floor(t * 12) % 3); if (sky.light > .3 && sky.wet.rain < .3 && s.turned > .4) { const f = Math.floor(t * 1.2) % 3; has('sash', 0, 20, 34, f); has('sash', 0, 19, 156, f); }
    if (s.name === 'winter') { const f = 'snowcap'; if (on(f) && (s.turned > .5)) { has(f, 0, 0, 0, 0); has(f, 0, 0, 84, 2); has(f, 0, 0, 0, 1, { sx: -1 }); if (built.includes('steri')) has(f, 84, 0, 0, 2, { sx: -1 }); if (built.includes('xray')) has(f, 168, 0, 0, 3, { sx: -1 }); } }
  }
  /* who: { waiting, chair, thanks: { letter: 2, … } }; still: only what has changed, with nobody taken off the floor */
  function showRooms(l, who = {}, still) { built = [...l]; rising = null; if (still) return setGuests(who.waiting || [], who.chair); left = { letter: 0, plant: 0, drawing: 0, ...who.thanks }; w.clearBits(); PT.dead = false; PT.next = null; guests.forEach(g => { g.dead = true; }); guests = []; setGuests(who.waiting || [], who.chair, true); crowd(); if (!PT.going) { PT.going = true; timmyWorks(); } }
  async function build(id, n, onSlam) {
    const r = ROOM[id], c = iso(r[1] + 42, 14, r[2] + 42); V.tx = c[0]; V.ty = c[1]; V.close = 1.45; await wait(520); let q = 0; const at = (x, y, z) => { const p = iso(r[1] + x, y, r[2] + z); return [p[0], -p[1]]; }; for (let i = 0; i < 4; i++) { const p = at(rand(12, 72), 2, rand(12, 72)); onSlam(q++); shake(3); puffs(p[0], p[1], 9, { c: C.snow, w: 12, z: 500, s: 4, s1: 9 }); burst(p[0], p[1], 7, { k: 2, c: C.spark, v: 90, up: 40, g: 120, s: 4, s1: .5, life: .5, add: true, floor: null, z: 500 }); await wait(170); }
    built.push(id); rising = { id, k: 0, y: 0, flash: 0 }; const R = rising; tween(1050, k => { R.k = k; for (let i = 0; i < (calm ? 0 : 2); i++) { const p = at(rand(0, 84), k * 46, rand(0, 84)); bit({ k: 2, x: p[0], y: p[1], vy: 20, s: rand(3, 6), s1: .5, life: .5, c: pick(C.spark), add: true, z: 500 }); } }, 'lin'); for (let i = 0; i < 4; i++) { onSlam(q++); shake(2.5); const p = at(rand(4, 80), 0, 84); puffs(p[0], p[1], 6, { c: C.snow, w: 16, z: 500, s: 4, s1: 8 }); await wait(250); } await wait(60); R.k = 1; R.flash = .8; tween(320, k => { R.y = Math.sin(k * PI) * 7; R.flash = .8 * (1 - k); }); await wait(330); rising = null; onSlam(q); shake(6); w.flash = .2; w.flashC = [1, .95, .75]; const m = at(42, 20, 42); ring(m[0], m[1], C.gold, 90, .6, 600); burst(m[0], m[1], 46, { k: 2, c: C.spark, v: 150, up: 70, g: 110, s: 6, s1: .6, life: 1.1, add: true, floor: null, z: 600, w: 30, h: 14 }); crowd(); later(() => { V.close = 0; home(); }, 1150 / w.pace);
  }
  /* which room is there: at (x, y) in the scene, from the middle of the view. null: the yard */
  const spot = (x, y) => { const a = x / R2, b = y / R2 * 2, X = (a + b) / 2, Z = (b - a) / 2; for (const id in ROOM) { const r = ROOM[id]; if (X >= r[1] && X < r[1] + 84 && Z >= r[2] && Z < r[2] + 84) return id; } return null; };
  return { spot, street: () => iso(70, 0, 262), sky: Y.look, showRooms, build, seat, unseat, out, drawPractice };
};
