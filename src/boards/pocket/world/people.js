/* The people you know by name, in the practice: the staff at their desks and on their errands, the regulars in their favorite seats, who drop in on each other, and Mason the cat (`floss` in the code). Everyone else who
   passes through is clinic.js's. Where they stand and the ways there are plan.js's; what they say, and to whom, is the page's (chat.js): this only walks them over and waits.
   c is what clinic.js lends it: { goTo, linger, has, iso, quit, hearts, timmy (Timmy, with who's in the chair) } */
'use strict';
const { rand, pick, lerp } = require('./kit.js'), { ROOM, HUB, way, post, RING, ERRANDS, STEP } = require('./plan.js'), { STAFF, REGULARS, AFTER } = require('../data/town.js'), looks = require('./looks.js'), { NOTICE } = require('./lawn.js');
const TABLE = [45, 9, 165], BASKET = [27, 0, 184], SILL = [[14, 13, 199], [2, 20, 205]], SPOTS = [[8, 7], [-8, 7], [8, -7]];      // the last two are how Mason leaves: the counter, and the window behind it
module.exports = function people(w, c) {
  const { goTo, linger, has, iso, quit } = c; let all = [], cat = null, sky = null; const by = id => all.find(f => f.id === id);
  const back = p => [...p.slice(0, -1).reverse(), p.hub], settled = f => { const p = f.home, [x, z] = p.at(-1); Object.assign(f, { x, z, y: p.y || 0, set: p.set, dir: p.dir, on: true, in: true }); };
  const face = (f, o) => { const dx = o.x - f.x, dz = o.z - f.z; f.dir = Math.abs(dx) > Math.abs(dz) ? dx > 0 ? 1 : 3 : dz > 0 ? 0 : 2; }, held = async f => { while (f.hush) await linger(f, 200, 200); };
  /* from their place to another room, a while there, and back */
  async function out(f, to, stay) { f.in = false; f.y = 0; await goTo(f, ...back(f.home), ...way(f.home.room, to, has).slice(1)); await stay([ROOM[to].x + HUB[0], ROOM[to].z + HUB[1]]); await goTo(f, ...way(to, f.home.room, has), ...f.home); settled(f); }
  async function works(f, i) {
    try { await linger(f, 2500 + i * 2600, 6000 + i * 2600); for (; ;) {
      await held(f); const go = ERRANDS[f.id].filter(r => has(r) && r !== f.home.room && way(f.home.room, r, has)), patient = c.timmy.busy && c.timmy.busy.set === 'lie';
      if (f.id === 'rosa' && sky && sky.part === 'evening' && Math.random() < .5) { f.in = false; await goTo(f, ...back(f.home), ...STEP); f.set = 'work'; f.dir = 0; await linger(f, 2600, 3200); f.set = 'idle'; await linger(f, 900, 1200); await goTo(f, ...back(Object.assign(STEP.slice(), { hub: f.home.hub })), ...f.home); settled(f); }
      else if (f.id === 'ines' && patient) { f.in = false; const [x, z] = f.home.hub; await goTo(f, ...back(f.home), [x, z - 12], [x - 8, z - 12]); f.set = 'work'; f.dir = 3; await linger(f, 5000, 9000); await goTo(f, [x, z - 12], f.home.hub, ...f.home); settled(f); }
      else if (go.length) await out(f, pick(go), async ([x, z]) => { const [a, b] = RING[i % RING.length]; await goTo(f, [x + a, z + b]); f.set = f.id === 'theo' ? 'work' : pick(['idle', 'work']); f.dir = b < 0 ? 2 : 0; await linger(f, 3500, 6500); f.set = 'idle'; await goTo(f, [x + a, z], [x, z]); });
      await linger(f, 9000, 20000);
    } } catch (e) { quit(e); }
  }
  /* a regular gets up now and then to see somebody else who's in. w.meet(a, those who could be asked) says who, and w.talk(a, b) is done when they have finished */
  async function sits(f, i) {
    try { if (f.late && way('wait', f.home.room, has)) { f.on = false; await linger(f, 3500, 5000); f.x = ROOM.wait.x + HUB[0]; f.z = 420; f.on = true; await goTo(f, [f.x, ROOM.wait.z + HUB[1]], ...way('wait', f.home.room, has), ...f.home); settled(f); } else await linger(f, 5000 + i * 9000, 8000 + i * 9000);
      for (; ;) { await held(f); const can = all.filter(o => o !== f && o.in && !o.hush && way(f.home.room, o.home.room, has)), id = w.meet && w.meet(f.id, can.map(o => o.id)), o = id && by(id);
        if (o) { o.hush = true; try { await out(f, o.home.room, async hub => { const n = o.home.near; await goTo(f, [n[0], hub[1]], n); face(f, o); if (o.on && w.talk) await w.talk(f.id, o.id); await linger(f, 500, 900); o.hush = false; await goTo(f, [n[0], hub[1]], hub); }); } finally { o.hush = false; } }
        await linger(f, 16000, 32000); }
    } catch (e) { quit(e); }
  }
  /* who's here, afresh. staff: hired; regulars: in today, the last of them only now coming up the path */
  function set({ staff = [], regulars = [] }) {
    all.forEach(f => { f.dead = true; }); const one = (id, k, l, more) => { const home = post(id, has); if (home) { const f = { id, n: k.n, look: k.map, v: 30, p: rand(0, 6), home, ...more }; settled(f); l.push(f); } };
    all = []; const s = [], r = []; staff.forEach(id => one(id, STAFF[id], s)); regulars.forEach((id, i) => one(id, REGULARS[id] || AFTER[id], r, { late: i > 0 && i === regulars.length - 1 })); all = [...s, ...r]; s.forEach(works); r.forEach(sits);
    if (!cat) { cat = { v: 40, x: BASKET[0], z: BASKET[2], y: 0, set: 'bed', dir: 0, p: 0 }; roams(cat); }
  }
  /* ---------- Mason, the cat ---------- */
  const hop = (f, [x, y, z], ms) => { const a = [f.x, f.y, f.z]; f.dir = 3; f.set = 'walk'; return w.tween(ms, k => { f.x = lerp(a[0], x, k); f.z = lerp(a[2], z, k); f.y = lerp(a[1], y, k) + Math.sin(k * Math.PI) * 9; }, 'lin'); }, bed = f => Object.assign(f, { x: BASKET[0], y: 0, z: BASKET[2], set: 'bed' });
  /* asleep, mostly. By day a turn round the rooms, and a sit in one of them. Out by the window every evening, and back for the night: nobody says where (LORE.md) */
  async function roams(f) {
    let first = true; const hub = [HUB[0], ROOM.wait.z + HUB[1]], evening = () => sky && sky.part === 'evening';
    try { for (; ;) {
      if (evening()) { if (f.set !== 'gone') { if (first && Math.random() < .5) f.set = 'gone'; else { await linger(f, 6000, 14000); if (f.set === 'bed' && w.E.on('floss')) { f.set = 'sit'; await linger(f, 1500, 2200); for (const p of SILL) { await hop(f, p, 420); f.set = 'sit'; await linger(f, 700, 1500); } } f.set = 'gone'; } } first = false; await linger(f, 3000, 4000); continue; }
      if (f.set === 'gone') bed(f); first = false; await linger(f, 14000, 34000); if (evening() || !w.E.on('floss') || flat()) continue;
      const to = pick(['wait', 'op', ...Object.keys(ROOM).filter(has)]), l = way('wait', to, has); if (!l) continue; const [x, z] = l.at(-1), [a, b] = pick(SPOTS), side = [[48, 184], [48, 196], hub]; await goTo(f, ...side, ...l.slice(1), [x + a, z + b]); f.set = 'sit'; f.dir = pick([0, 1]); await linger(f, 7000, 15000);
      await goTo(f, [x + a, z], ...l.reverse(), ...side.reverse(), [BASKET[0], BASKET[2]]); bed(f);
    } } catch (e) { quit(e); }
  }
  const flat = () => sky && sky.light > .4 && w.E.on('flatcat'), lies = () => has('steri') ? [136, 80] : [48, 200];
  /* today's paper, on the low table (ui/molar.js), and the notice board out in front (ui/board.js) */
  const paper = put => { if (w.E.on('keep')) put('keep', ...TABLE, w.E.SPR.keep.a.molar[0], { bias: .05 }); }, notice = put => { if (w.E.on('notice')) put('notice', NOTICE[0], 0, NOTICE[1], 0, { sx: -1, bias: .05 }); };
  function drawCat(put, f = cat) {
    if (!f || !w.E.on('floss') || !w.E.SPR.floss) return put('cat', BASKET[0], 0, BASKET[2], Math.floor(w.time * 1.6) % 4); if (flat() && f.set === 'bed') { const [x, z] = lies(); return put('flatcat', x, 0, z, Math.floor(w.time * 1.1) % 4); } const { set, x, y, z, dir } = f;
    if (set === 'bed') { put('cat', BASKET[0], 0, BASKET[2], Math.floor(w.time * 1.6) % 4); if (w.nap) put(looks.pal(w.nap), BASKET[0] - 2, 9, BASKET[2], Math.floor(w.time * .8) % 2, { sx: .6, sy: .6, map: looks.of(w.nap).map, bias: .12 }); return; } put('floss', BASKET[0], 0, BASKET[2], w.E.SPR.floss.a.basket[0]); if (set === 'gone') return;
    const a = w.E.SPR.floss.a[set === 'sit' ? 'sit' : dir > 1 ? 'walkB' : 'walkF']; put('floss', x, y, z, a[0] + Math.floor(set === 'sit' ? w.time * 1.3 : y > 0 ? w.time * 9 : (f.walk || 0) * .225) % a[1], { sx: dir % 2 ? -1 : 1, bias: .06 });
  }
  /* ---------- for the page ---------- */
  /* where one of them is: the middle of them, and how tall. Mason is 'floss', and 'basket' while it's empty */
  const where = id => { if (id === 'molar') return { x: TABLE[0], y: TABLE[1], z: TABLE[2], h: 6 }; if (id === 'board') return { x: NOTICE[0], y: 0, z: NOTICE[1], h: 32 }; if (id === 'floss' || id === 'basket') { if (!cat || (id === 'basket') !== (cat.set === 'gone')) return null; const [x, z] = cat.set === 'gone' ? [BASKET[0], BASKET[2]] : flat() && cat.set === 'bed' ? lies() : [cat.x, cat.z]; return { x, y: cat.set === 'gone' ? 0 : cat.y, z, h: 20 }; } const f = by(id); return f && f.on ? { x: f.x, y: f.y, z: f.z, h: f.n === 'sweetd' ? 12 : f.n[0] === 'k' ? 26 : 34 } : null; };
  const list = () => [...all.filter(f => f.on).map(f => f.id), cat && cat.set === 'gone' ? 'basket' : 'floss', 'molar', 'board'];
  /* they look up, and wave */
  const greet = id => { const f = by(id); if (f) { f.wave = w.time + 1.6; f.dir = f.set === 'sit' ? f.dir : 0; } else if (id === 'floss') { const p = where(id); if (p) c.hearts({ x: p.x, z: p.z }); } };
  return { set, paper, notice, drawCat, where, list, greet, sky(s) { sky = s; }, get all() { return all; }, posted: room => all.some(f => f.id in STAFF && f.home.room === room) };
};
