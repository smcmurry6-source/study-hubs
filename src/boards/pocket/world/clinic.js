/* The practice, seen from above, with its patients and staff. Most of them only pass through. The ones with a case (learn/cases.js) are
   guests: they wait on the sofa until they're asked in, lie back in the chair for as long as the visit takes, and leave something behind.
   Where the rooms stand, what lights them and who works there is plan.js. One that hasn't been bought is lawn, with whatever grows there. */
'use strict';
const { PI, lerp, rand, pick, hex, C } = require('./kit.js'), outside = require('./yard.js'), people = require('./people.js'), M = require('./atlas.js').mat, { ROOM, SIZE, HUB, way, visitPath } = require('./plan.js'), looks = require('./looks.js'), THINGS = require('../data/things.js'), footing = require('../rules/place.js').at;
module.exports = function clinic(w) {
  const { V, calm, bit, burst, ring, puffs, drawBits, tween, wait, shake, later, home } = w;
  /* ---------- the practice, from above ---------- */
  const R2 = Math.SQRT1_2, iso = (x, y, z) => [(x - z) * R2, (x + z) * R2 * .5 - y * .866, (x + z) * R2 * .866 + y * .5];
  w.someone = () => LOOK(); const Y = outside(w);
  /* levels: { id: 1 to 3 }, the rooms that stand. rising: the one being built, or made better. wrecked: what's still wrong with the two you start with */
  let who = {}, levels = {}, folks = [], friends = [], rising = null, wrecked = {}, alone = false, zap = 0, zapAt = [0, 0, 0]; const IDS = Object.keys(ROOM), has = id => !!levels[id], busy = {};
  /* what a room is done up in, as swaps for its picture: { paper: 'waves', floor: 'deck' } */
  const skin = id => { const on = wears[id], at = ROOM[id].skin; if (!on || !at) return []; const [p, f] = [at[0] && on.paper && w.E.tile('d_' + on.paper), at[1] && on.floor && w.E.tile('d_' + on.floor, true)]; return [...(p ? [[M[at[0]], p]] : []), ...(f ? [[M[at[1]], f], [M.TILE, f]] : [])]; };
  /* a room's picture: [sprite, frame], or null while the sheet it's on is still coming */
  const art = (id, l) => { const r = ROOM[id], n = r.more && l > 1 ? r.more : r.art; return w.E.SPR[n] && w.E.on(n) ? [n, r.more ? Math.max(0, l - 2) : l - 1] : r.more ? [r.art, 0] : null; };
  /* the way in: from the street, up the path and in at the front door, which is the waiting room's. The chair's own numbers are the first room's */
  const DOOR = HUB[0], STREET = 420, PAUSE = [DOOR, 172], CHAIR = { x: 46, z: 50 }, BY = [[DOOR, 72], [49, 72]], REST = [86, 172];
  const PT = { x: REST[0], z: REST[1], y: 0, set: 'wave', dir: 0, busy: null };
  const LOOK = () => { const cl = [45, 56, 3, 51, 52, 44, 7, 50, 19, 28], a = pick(cl); return [[45, a], [56, pick([56, 47, 9, 14, 20, 43].filter(c => c !== a))], [47, pick([47, 9, 5, 49, 41, 21, 48])], [46, pick([46, 46, 54, 55])]]; }, SCRUB = c => [[45, c], [56, c], [47, pick([47, 9, 5, 41])], [46, pick([46, 54, 55])]];
  /* the sofa, and where to stand when it's full: only the ones with a case do that. to: the way there from the middle of the room */
  const sofa = x => ({ x, z: 124, y: 2, set: 'sit', dir: 0, by: null, to: [[x, 136], [x, 126]] }), stand = (x, z, dir) => ({ x, z, y: 0, set: 'idle', dir, by: null, to: [[DOOR, z], [x, z]] }), SEATS = [sofa(19), sofa(32), sofa(45), stand(84, 146, 3), stand(50, 180, 1), stand(86, 206, 3)];
  /* the end of the sofa is somebody's, some days (plan.js SPARE) */
  const his = s => s === SEATS[2] && known.all.some(f => f.id === 'linwood' && f.home.room === 'wait');
  /* what stands about, and where (rules/place.js): [{ id, kind, spot, at }]. hold: the one in your hand. coming: left by someone who hasn't put it down yet */
  let guests = [], put = [], held = null, popped = null, wears = {}; const coming = new Set();
  /* f.trip: the walk they're on. Being asked in, or shown out, starts another and the one before it stops where it is */
  const off = (f, trip) => f.dead || f.trip !== trip;
  // Timers may fire together after a stall. Regulars and walk-ins share one
  // entrance. Queue them offscreen on the game clock, never delay a case.
  let nextArrival = 0;
  async function goTo(f, ...pts) {
    const trip = f.trip;
    for (const [x, z] of pts) for (const ax of ['x', 'z']) {
      const to = ax === 'x' ? x : z, a = f[ax], d = to - a, start = f.walk || 0;
      if (Math.abs(d) < .5) continue;
      const street = ax === 'z' && f.x === DOOR && Math.max(a, to) === STREET && !guests.includes(f);
      if (street && a === STREET) {
        f.on = false;
        while (w.time < nextArrival) {
          await wait((nextArrival - w.time) * 1000 + 1);
          if (off(f, trip)) throw 0;
        }
        nextArrival = w.time + 2.4;
        f.on = true;
      }
      f.set = 'walk'; f.dir = ax === 'x' ? (d > 0 ? 1 : 3) : d > 0 ? 0 : 2;
      // The world already advances tweens at w.pace. One six-frame gait takes 20 units.
      const speed = street ? 32 : f.v;
      await tween(Math.abs(d) / speed * 1000, k => {
        if (off(f, trip)) return;
        f[ax] = lerp(a, to, k);
        f.walk = start + Math.abs(d) * k;
      }, 'lin');
      if (off(f, trip)) throw 0;
    }
    f.set = 'idle';
  }
  const linger = async (f, a, b) => { const trip = f.trip; await wait(rand(a, b)); if (off(f, trip)) throw 0; };
  /* off to another room and back, if there's a way there. Each destination has a single position for a patient */
  async function call(f, id) {
    const r = ROOM[id], v = r.visit, to = way('wait', id, has); if (!to || busy[id]) return false; busy[id] = f; const at = ([x, z]) => [r.x + x, r.z + z], by = visitPath(v).map(at);
    try { await goTo(f, ...to, ...by); if (v.by) { f.x = r.x + v.x; f.z = r.z + v.z; } f.y = v.y || 0; f.set = v.set; f.dir = v.dir; if (v.zap) { await linger(f, 900, 1200); zapAt = [r.x + v.zap[0], v.zap[1], r.z + v.zap[2]]; zap = 1; } await linger(f, ...v.ms); if (v.by) { [f.x, f.z] = by.at(-1); if (v.set === 'lie') hearts(f); } f.y = 0; } finally { if (busy[id] === f) busy[id] = null; }
    await goTo(f, ...by.reverse(), ...way('wait', id, has).reverse()); return true;
  }
  const hearts = f => { for (let i = 0; i < 3; i++) { const p = iso(f.x, 30, f.z); bit({ k: 8, x: p[0] + rand(-6, 6), y: -p[1], vy: 16, s: 3, life: 1.3, c: C.coral, z: 400 }); } }, quit = e => { if (e) throw e; };      // 0: they were taken off the floor
  const known = people(w, { goTo, linger, has, iso, quit, hearts, timmy: PT }); let named = '';
  const some = ids => { const l = ids.filter(has); return l.length ? pick(l) : null; };
  async function visit(f) {    // one patient's trip through the practice
    try { for (; ;) {
      f.x = DOOR; f.z = STREET; f.y = 0; f.on = true; await goTo(f, PAUSE); f.dir = 3; await linger(f, 900, 1700); const s = SEATS.slice(0, 3).find(s => !s.by && !his(s)); if (s) { s.by = f; await goTo(f, [DOOR, 136], ...s.to); Object.assign(f, { z: s.z, y: s.y, set: s.set, dir: s.dir }); await linger(f, 3500, 9000); f.y = 0; f.z = 126; s.by = null; await goTo(f, [s.x, 136], [DOOR, 136]); } else await goTo(f, [DOOR, 136]);
      if (has('xray') && Math.random() < .5) await call(f, 'xray'); const other = Math.random() < .6 && some(['hygiene', 'op2']);
      if (!other || !await call(f, other)) { while (PT.busy || PT.next) { if (PT.next || guests.includes(PT.busy) || busy.op && busy.op !== f) throw 1; busy.op = f; await goTo(f, [DOOR, 90]); f.dir = 2; await linger(f, 1500, 2500); } busy.op = null; PT.busy = f; await goTo(f, ...BY); f.x = CHAIR.x; f.z = CHAIR.z; f.y = 3; f.set = 'lie'; f.dir = 0; for (let k = rand(7, 11) * 4; k > 0 && !PT.next; k--) await linger(f, 250, 250); f.y = 0; [f.x, f.z] = BY[1]; f.set = 'idle'; hearts(f); PT.busy = null; await linger(f, 500, 700); await goTo(f, BY[0], [DOOR, 136]); }
      const after = Math.random() < .8 && some(['pharmacy', 'library', 'kids', 'terrarium', 'garden']); if (after) await call(f, after); await goTo(f, [DOOR, STREET]); f.on = false; await linger(f, 800, 4000);
    } } catch (e) { if (e === 1) { if (busy.op === f) busy.op = null; await goTo(f, [DOOR, f.z], [DOOR, STREET]).catch(quit); f.on = false; if (!f.dead) later(() => { if (!f.dead) visit(f); }, 9000); } else quit(e); } }
  async function timmyWorks() { try { for (; ;) { if (PT.busy && PT.busy.set === 'lie') { await goTo(PT, [DOOR, REST[1]], [DOOR, 78], [32, 78], [32, 69]); PT.set = 'work'; PT.dir = 2; while (PT.busy) { await linger(PT, 300, 400); if (Math.random() < .3) { const p = iso(27, 26, 52); bit({ k: 2, x: p[0], y: -p[1], s: 4, s1: .5, life: .5, c: C.spark[0], add: true, z: 400 }); } } PT.set = 'wave'; PT.dir = 0; await linger(PT, 900, 1100); await goTo(PT, [32, 78], [DOOR, 78], [DOOR, REST[1]], REST); PT.set = 'wave'; PT.dir = 0; } await linger(PT, 400, 600); if (PT.set === 'idle' && Math.random() < .2) PT.set = 'wave'; else if (PT.set === 'wave' && Math.random() < .4) PT.set = 'idle'; } } catch (e) { if (e) throw e; } }
  /* ---------- the ones with a case ---------- */
  const inChair = f => Object.assign(f, { ...CHAIR, y: 3, set: 'lie', dir: 0, on: true }), onSofa = (f, s) => { s.by = f; f.seat = s; Object.assign(f, { x: s.x, z: s.z, y: s.y, set: s.set, dir: s.dir, on: true }); };
  /* a seat on the sofa, even one somebody who's only passing through has, or else somewhere to stand */
  const seatFor = () => SEATS.find(s => !his(s) && (!s.by || !guests.includes(s.by)));
  const up = f => { if (f.seat) { if (f.seat.by === f) f.seat.by = null; const s = f.seat; f.seat = null; f.y = 0; if (s.set === 'sit') f.z = 126; return [...s.to.slice(0, -1).reverse(), [DOOR, 136]]; } return [[DOOR, f.z], [DOOR, 136]]; };
  /* list: who's waiting, [{ id, n (their sprite), look }]. chair: whoever is in it. now: they were here already, so nobody comes in through the door */
  function setGuests(list, chair, now) {
    const want = [...(chair ? [chair] : []), ...list]; guests = guests.filter(g => { if (want.some(x => x.id === g.id) || g.going) return true; up(g); g.dead = true; if (PT.busy === g) PT.busy = null; return false; });
    want.forEach((x, i) => {
      let g = guests.find(g => g.id === x.id && !g.going); if (g) return; g = { ...x, v: 34, x: DOOR, z: STREET, y: 0, set: 'idle', dir: 0, on: false, p: i * 2 }; guests.push(g);
      if (chair && x.id === chair.id) { evict(); PT.busy = g; inChair(g); return; }
      const s = seatFor(); if (s && s.by) { s.by.dead = true; s.by.on = false; s.by = null; } if (now && s) onSofa(g, s); else later(() => { if (!g.dead && !g.called) comeIn(g).catch(quit); }, i * 900 / w.pace);
    });
  }
  async function comeIn(g) { g.trip = {}; g.on = true; await goTo(g, PAUSE, [DOOR, 136]); const s = seatFor(); if (!s) { g.dir = 0; return; } if (s.by) { s.by.dead = true; s.by.on = false; } s.by = g; g.seat = s; await goTo(g, ...s.to); if (!g.called) onSofa(g, s); }
  /* whoever has the chair without a case gives it up at once */
  function evict() { const b = PT.busy; if (b && !guests.includes(b)) { b.dead = true; b.on = false; } if (b) PT.busy = null; }
  /* asked in: up from the sofa and into the chair. The camera goes with them; nothing waits for either */
  async function seat(id) {
    const g = guests.find(g => g.id === id && !g.going); if (!g) return; if (PT.busy && PT.busy.id === 'pocket') unseat('pocket');      // whoever's here for tonight gives up the chair
    const c = iso(46, 14, 58); V.tx = c[0]; V.ty = c[1]; V.close = 1.5; if (g.set === 'lie') return; g.called = true; g.trip = {}; PT.next = g;
    try { if (!g.on) { g.on = true; g.x = DOOR; g.z = 212; } await goTo(g, ...up(g)); while (PT.busy) await linger(g, 200, 200); PT.busy = g; await goTo(g, ...BY); inChair(g); } catch (e) { quit(e); } finally { if (PT.next === g) PT.next = null; }
  }
  /* not now, then: back to the sofa */
  async function unseat(id) {
    const g = guests.find(g => g.id === id && !g.going); V.close = 0; home(); if (!g) return; g.trip = {}; PT.next = null; if (g.set === 'lie') { [g.x, g.z] = BY[1]; g.y = 0; } if (PT.busy === g) PT.busy = null;
    try { await goTo(g, [DOOR, g.z], [DOOR, 136]); g.called = false; const s = seatFor(); if (!s) return; if (s.by) { s.by.dead = true; s.by.on = false; } s.by = g; g.seat = s; await goTo(g, ...s.to); onSofa(g, s); } catch (e) { quit(e); }
  }
  /* it's over. gift: which thing they leave ('letter:3'), or null; glad: it went well. They're shown out in their own time: the page goes on without them */
  async function out(id, { gift = null, glad = false } = {}) {
    const g = guests.find(g => g.id === id && !g.going); V.close = 0; home(); if (gift) coming.add(gift); if (!g) { if (gift) leave(gift); return; } g.going = g.called = true; g.trip = {}; PT.next = null; up(g);
    try { Object.assign(g, { x: BY[1][0], z: BY[1][1], y: 0, set: 'idle', on: true }); if (glad) hearts(g); if (PT.busy === g) PT.busy = null; await linger(g, 500, 600); await goTo(g, BY[0], [DOOR, 150]); if (gift) { g.dir = 3; leave(gift); await linger(g, 700, 800); } await goTo(g, [DOOR, STREET]); } catch (e) { quit(e); } finally { guests = guests.filter(x => x !== g); coming.delete(gift); }
  }
  function leave(id) { if (!coming.delete(id)) return; land(id); const t = put.find(t => t.id === id); if (!t) return; const p = iso(...t.at); ring(p[0], -p[1] + 6, C.gold, 34, .5, 600); burst(p[0], -p[1] + 6, 14, { k: 2, c: C.spark, v: 60, up: 30, g: 90, s: 4, s1: .5, life: .7, add: true, floor: null, z: 600 }); w.sfx('set'); }
  const land = id => { popped = { id, t: w.time }; };

  /* everyone who's only here to be here: patients on their way through, who works in each room, and the germs in the terrarium */
  function crowd() { nextArrival = 0; known.set(who); for (const f of folks) f.dead = true; for (const k in busy) busy[k] = null; SEATS.forEach(s => { if (!guests.includes(s.by)) s.by = null; }); folks = []; if (!guests.includes(PT.busy)) PT.busy = null; const n = alone ? 0 : 2 + Math.min(7, IDS.filter(id => !ROOM[id].more && has(id)).length); for (let i = 0; i < n; i++) { const f = { n: 'folk' + i % 3, look: LOOK(), v: rand(28, 36), x: DOOR, z: STREET, y: 0, set: 'idle', dir: 0, on: false, p: rand(0, 6) }; folks.push(f); later(() => { if (!f.dead) visit(f); }, i * 2300 / w.pace); }    // someone is already here
    for (const id of IDS) for (const [n, x, z, set, dir, c] of has(id) && !known.posted(id) && ROOM[id].staff || []) folks.push({ n, look: c ? SCRUB(c) : LOOK(), x: ROOM[id].x + x, z: ROOM[id].z + z, y: 0, set, dir, on: true, room: id, p: rand(0, 6), v: 26 }); }
  /* where the germs who made friends live, and which: theirs is the color they had in the burrow */
  const HOMES = [[45, 33], [14, 70], [91, 36], [92, 69], [55, 55], [98, 101]], tint = id => { const m = looks.of(id).map; return !m || m[0][0] === M.SLIME ? m : [[M.SLIME, m[0][1]], [M.BELLY, 74], [M.SPOT, 9]]; };
  const PLANK = ['#8a5a3c', '#6b4430', '#a87848'].map(hex);
  const FR = { walk: ['walkF', 'walkB'], idle: ['idleF', 'idleB'], sit: ['sit', 'sit'], work: ['workF', 'workB'], lie: ['lie', 'lie'], wave: ['wave', 'wave'] };
  /* cast: a film's own people, in place of whoever is in: { folk: [{ n, look, x, y, z, set, dir, room }], cat: { x, y, z, set, dir } } */
  function drawPractice(dt, cast) {
    const P = (x, y, z) => { const p = iso(x, y, z); return [V.ax - V.x + p[0] + V.jx, V.ay + V.y + p[1] + V.jy, p[2]]; }, fk = () => 1 + .14 * Math.sin(w.time * 11) * Math.sin(w.time * 7.3) + .05 * Math.sin(w.time * 23); zap = Math.max(0, zap - dt * 2.2);
    const sky = Y.look(), { s } = sky, warmth = 1 - .84 * sky.light, cold = s.name !== 'summer', glass = sky.light < .3 ? null : [[M.BLUEG, sky.gold > .45 ? 98 : 97]], green = Y.greens(), shade = -.05 * sky.light, on = n => w.E.on(n), put = (n, x, y, z, f = 0, o) => { const q = P(x, y, z); w.E.spr(n, f, q[0], q[1], q[2], o); };
    Y.draw(P, dt, IDS.some(id => !ROOM[id].more && (has(id) || rising && rising.id === id)), who.town);
    const lamps = [], soft = warmth / (1 + .04 * IDS.filter(has).length);      // next door's light comes over the low walls, so a full house needs less of it in each room
    for (const id of IDS) {
      const r = ROOM[id], up = rising && rising.id === id ? rising : null, a = has(id) || up ? art(id, up ? up.to : levels[id]) : null, p = P(r.x, 0, r.z), pic = (n, f, o, z = 0) => w.E.spr(n, f, p[0], p[1], p[2] + z, o); if (p[0] < -95 || p[0] > w.E.vw + 95 || p[1] < -110 || p[1] > w.E.vh + 90) continue;
      const off = wrecked[id]; if (off) { off.forEach(k => k < 9 && pic('wreck', (id === 'op' ? 0 : 5) + k, { bias: k * .001, map: green })); if (off[0] === 0) continue; }
      /* what grows there by itself, until what's put there is up */
      if (!a || up && up.from === 0 && up.k < 1) pic('plot', (r.cell[0] + r.cell[1] * 2) % 4, { map: green, flash: up ? up.dust : 0 }, -3); if (!a) continue;
      if (up && up.from && up.k < 1) { const was = art(id, up.from); if (was) pic(...was, { map: glass, flash: up.flash, bias: shade }, -1); }
      const on = [...skin(id), ...(glass || [])]; pic(...a, up ? { show: up.k, flash: up.flash, free: true, map: on, bias: shade } : { map: id === 'garden' ? green : on, bias: shade }); const k = up ? (up.from ? 1 : up.k * up.k) : 1, l = up ? up.to : levels[id];
      if (!off || !off.includes(9)) r.lamps.forEach((b, i) => { if (b[8] && !cold || (b[7] || 1) > l) return; const q = P(r.x + b[0], b[1], r.z + b[2]); lamps.push([i, q[0], q[1], q[2], b[3], b[4] * k * soft * (b[8] ? fk() : 1), b[5], b[6] * k * warmth]); });
    }
    for (const t of placed()) { const b = THINGS[t.kind].lamp; if (!b) continue; const [x, y, z] = t.at, s = t.spot.side, q = P(x + (s === 'l' ? 4 : 0), y + b[0], z + (s === 'b' ? 4 : 0)); lamps.push([9, q[0], q[1], q[2], b[1], b[2] * soft, b[3], b[4] * warmth]); }
    /* the one each room can't do without comes first: there's a most the picture can hold */
    lamps.sort((a, b) => a[0] - b[0]).forEach(l => w.E.light(...l.slice(1)));
    indoors(put, on, s, sky, cast);
    if (zap > 0) { const q = P(...zapAt); w.E.light(q[0], q[1], q[2], 90, zap, C.cool, zap * .5); }
    // Step aside only while passing. Keep the route, seat reservations and
    // arrival times intact. Sprites, shadows and umbrellas use the same offset.
    const traffic = cast ? [] : [...folks, ...known.all, ...guests, PT].filter(f => f.on || f === PT);
    const draw = (n, f, look, k) => {
      if (!cast && f.set === 'walk') {
        const axis = f.dir % 2 ? 'z' : 'x';
        let step = 0;
        for (const g of traffic) {
          if (g === f || g.set === 'lie' || g.set === 'sit' || g[axis] !== f[axis]) continue;
          step = Math.max(step, 5 - Math.hypot(g.x - f.x, g.z - f.z) / 4);
        }
        if (step) f = { ...f, [axis]: f[axis] + (f.dir < 2 ? step : -step) };
      }
      if (!w.E.SPR[n]) n = 'folk0'; const out = f.z > SIZE * 2 && (f.x < SIZE || f.z >= SIZE * 3) && !f.room && n !== 'tims'; if (out && (f.set === 'walk' || f.set === 'idle')) n = Y.dressed(n); const back = f.dir > 1, a = w.E.SPR[n].a[FR[f.wave > w.time && f.set !== 'walk' && f.set !== 'sit' ? 'wave' : f.set][back ? 1 : 0]] || w.E.SPR[n].a.idleF, fps = f.set === 'walk' ? 9 : f.set === 'work' ? 5 : f.set === 'wave' ? 6 : 1.4, g = out ? Y.ground(f.z) : { y: 0, near: 0 }, q = P(f.x, f.y + g.y, f.z), fr = a[0] + Math.floor(f.set === 'walk' && f.walk != null ? f.walk * .3 : (w.time + (f.p || 0)) * fps) % a[1]; w.E.spr(n, fr, q[0], q[1], q[2] + g.near + 1.5, { sx: f.dir % 2 && f.set !== 'lie' ? -1 : 1, map: look, bias: .06, flash: k }); if (out) Y.brolly((n, x, z, i, o, y) => put(n, x, y, z, i, o), f, g.y); if (f.set !== 'lie' && f.set !== 'sit') { const s = P(f.x, g.y, f.z); feet.push([f.room ? 1 : 0, s[0], s[1], s[2] + g.near]); } }, feet = [];
    if (cast) cast.folk.forEach(f => draw(f.n, f, f.look, 0)); else { for (const f of folks) if (f.on && (!f.room || !wrecked[f.room] && !(rising && rising.id === f.room)) && (f.n[0] !== 'k' || on(f.n))) draw(f.n, f, f.look, 0); for (const f of known.all) if (f.on && !wrecked[f.home.room] && !(rising && rising.id === f.home.room) && (f.n[0] !== 'k' || on(f.n))) draw(f.n, f, f.look, 0); for (const g of guests) if (g.on) draw(g.n, g, g.look, 0); draw('tims', PT, null, 0); } feet.sort((a, b) => a[0] - b[0]).forEach(f => w.E.shadow(f[1], f[2], f[3], 8));
    if (has('terrarium') && !(rising && rising.id === 'terrarium')) friends.slice(0, levels.terrarium * 2).forEach((id, i) => { const [x, z] = HOMES[i], h = calm ? 0 : Math.max(0, Math.sin(w.time * 3.1 + i * 2.2)) ** 3 * (Math.sin(w.time * .9 + i * 1.7) > 0 ? 5 : 0); put(looks.pal(id), ROOM.terrarium.x + x, h, ROOM.terrarium.z + z, h > 1 ? 2 : Math.floor(w.time * 1.8 + i) % 2, { sx: i % 2 ? .65 : -.65, sy: .65, map: looks.of(id).map, bias: .05 }); });
    stood(P);
    known.sky(sky); known.drawCat(put, cast && cast.cat); if (!wrecked.wait) known.paper(put); known.notice(put); if (!cast && Math.random() < dt / 24 && known.list().includes('floss')) w.sfx('cat');
    if (cold && Math.random() < dt * 3.2) { const q = iso(3, 62, 170); bit({ k: 5, x: q[0], y: -q[1], vx: rand(3, 9), vy: 15, s: 2.2, s1: 7, life: 2.4, c: hex('#aebbe0'), z: 300, a: .55 }); }
    Y.weather(dt, P);
    drawBits(b => V.ax - V.x + b.x + V.jx, b => V.ay + V.y - b.y + V.jy); const m = reach();
    return Y.light([V.ax - V.x + Math.max(0, m.x - 20) + V.jx, V.ay + V.y + Math.max(92, m.y - 10) + V.jy], 480 + Math.max(0, m.w - 238) * .3);
  }
  /* what's out and in the picture: not what a patient is still carrying, what's in your hand, or what's in a room that's being built */
  const placed = () => put.filter(t => !(coming.has(t.id) || held && held.id === t.id || wrecked[t.spot.room] || rising && rising.id === t.spot.room));
  /* which picture of it: [sprite, frame, 1 or -1 for the mirror, rotation]. A quarter turn is the mirror, a half is its back */
  function frame(kind, side, turn) {
    const t = THINGS[kind], [n, a] = t.art, s = w.E.SPR[n]; if (!s || !w.E.on(n)) return null; const f = (a ? s.a[a][0] : 0) + (t.back && turn > 1 ? t.back : 0) + (t.clock && !who.ticks ? 1 : t.move && !calm ? Math.floor(w.time * t.move[1]) % t.move[0] : 0);
    return [n, f, side === 'b' || side !== 'l' && turn % 2 ? -1 : 1, (side === 'l' || side === 'b') && turn ? (turn === 1 ? .1 : -.1) : 0];
  }
  /* a floor thing's second way round is its mirror; a picture hangs straight, or a little crooked. On the far wall it's the left one's, mirrored */
  function thing(P, { kind, side, turn, at, metal }, lift, z, o) { const f = frame(kind, side, turn); if (!f) return null; const q = P(...at), wall = side === 'l' || side === 'b'; w.E.spr(f[0], f[1], q[0], q[1] - lift, q[2] + z, { map: THINGS[kind].pal ? tint(THINGS[kind].pal) : metal || null, bias: wall ? -.06 : .08, sx: f[2], rot: f[3], ...o }); if (THINGS[kind].clock) hands(q[0], q[1] - lift, q[2] + z, side === 'b' ? 1 : -1); return q; }
  /* the right time, or ten past four until it's been started again (who.ticks), on a face that hangs on the left wall (to: -1) or the far one: along it, a step is two across and one down */
  function hands(x, y, z, to) {
    const d = new Date(), m = who.ticks ? d.getMinutes() / 60 : 1 / 6; for (const [turn, long] of [[((who.ticks ? d.getHours() : 4) + m) / 12, 1.7], [m, 2.8]]) for (let r = 0; r <= long; r += .5) { const u = Math.sin(turn * PI * 2) * r * 1.4; w.E.fx(0, x - to * 3 + u, y - 6.6 + u * to / 2 - Math.cos(turn * PI * 2) * r * .87, z + 11, .5, .5, 0, 0, [.16, .08, .22], 1, false); }
  }
  function stood(P) {
    for (const t of placed()) { const fresh = popped && popped.id === t.id ? Math.max(0, 1 - (w.time - popped.t) * 1.4) : 0; thing(P, { ...t, side: t.spot.side, turn: t.spot.turn, at: t.at }, calm ? 0 : Math.round(Math.sin(fresh * PI) * 5), t.spot.side === 'r' ? .7 : 1.4, { flash: fresh * .7 }); }
    if (!held) return; const flat = held.side === 'f' || held.side === 'r';
    /* in your hand: the free squares round it show, faintly, and only for as long */
    for (const d of held.dots) { const far = Math.hypot(d[0] - held.at[0], d[1] - held.at[1], d[2] - held.at[2]); if (far > 58 || far < 3) continue; const q = P(...d), up = flat ? 0 : 5; const x = Math.round(q[0]), y = Math.round(q[1] - up), a = 1 - far / 62; w.E.fx(0, x, y, q[2] + 12, 2, 1, 0, 0, [.14, .08, .2], .62 * a, false); w.E.fx(0, x, y, q[2] + 12.5, 1, up ? 1 : .5, 0, 0, [1, .95, .7], a, false); }
    const q = thing(P, held, flat ? 4 : 0, 60, { flash: calm ? .22 : .2 + .14 * Math.sin(w.time * 5) }); if (q && flat) w.E.shadow(q[0], q[1], q[2], 7);
  }
  /* what the season brings inside. In a film (cast) the front desk is clear. The fire is out in summer, and the stockings come down after the holidays */
  function indoors(put, on, s, sky, cast) {
    if (wrecked.wait) return; const t = w.time, has = (n, x, y, z, f, o) => { if (on(n)) put(n, x, y, z, f, o); }; if (s.name !== 'summer') has('fire', 0, 0, 170, Math.floor(t * 8) % 6); if (s.name === 'winter' && s.day < 37) has('socks', 0, 0, 170);
    has('rack', 100, 0, 215); has('boots', 88, 0, 214); has('stand', 88, 0, 214); has('heater', 100, 0, 172);
    if (!cast) { has('vase', 37, 15, 208); has('pumpkin', 37, 15, 208); } has('fan', 100, 0, 172, Math.floor(t * 12) % 3); if (sky.light > .3 && sky.wet.rain < .3 && s.turned > .4) { const f = Math.floor(t * 1.2) % 3; has('sash', 0, 20, 42, f); has('sash', 0, 19, 205, f); }
    if (s.name === 'winter') { const f = 'snowcap'; if (on(f) && (s.turned > .5)) { has(f, 0, 0, 0, 0); has(f, 0, 0, SIZE, 2); has(f, 0, 0, 0, 1, { sx: -1 }); ['steri', 'xray', 'surgery', 'library'].forEach((id, i) => { if (levels[id] && !(rising && rising.id === id)) has(f, ROOM[id].x, 0, 0, 2 + i % 2, { sx: -1 }); }); } }
  }
  /* l: { id: level }. who: { waiting, chair, friends: [germs' ids] }; still: only what has changed, with nobody taken off the floor */
  function showRooms(l, now = {}, still) { who = now; w.nap = now.nap || null; levels = { ...l }; rising = null; friends = who.friends || friends; const was = named; named = [who.staff, who.regulars].join('|'); if (still) { if (was !== named) crowd(); return setGuests(who.waiting || [], who.chair); } coming.clear(); w.clearBits(); PT.dead = false; PT.next = null; guests.forEach(g => { g.dead = true; }); guests = []; setGuests(who.waiting || [], who.chair, true); crowd(); home(); if (!PT.going) { PT.going = true; timmyWorks(); } }
  /* a room put up on its plot, or one that stands made better. to: the level it will be; onSlam(i): a hammer falls */
  async function build(id, to, onSlam) {
    const r = ROOM[id], from = levels[id] || 0, c = iso(r.x + 56, 14, r.z + 56); V.tx = c[0]; V.ty = c[1]; V.close = 1.45; await wait(520); let q = 0; const at = (x, y, z) => { const p = iso(r.x + x, y, r.z + z); return [p[0], -p[1]]; }, spark = (p, n) => burst(p[0], p[1], n, { k: 2, c: C.spark, v: 90, up: 40, g: 120, s: 4, s1: .5, life: .5, add: true, floor: null, z: 500 }), R = rising = { id, from, to, k: 0, flash: 0, dust: 0 };
    // the timber goes down on the grass
    if (!from) for (const [x, y, z] of [[100, 5, 7], [7, 5, 100], [100, 5, 100], [54, 9, 54]]) { const p = at(x, y, z); onSlam(q++); shake(3); R.dust = .5; tween(160, k => { R.dust = .5 * (1 - k); }); puffs(p[0], p[1], 9, { c: C.dust, w: 14, z: 500, s: 4, s1: 10 }); burst(p[0], p[1], calm ? 3 : 8, { k: 0, c: PLANK, v: 80, up: 70, g: 210, s: 3, s1: 2, life: .8, floor: null, z: 520 }); spark(p, 4); await wait(210); }
    else for (let i = 0; i < 3; i++) { const p = at(rand(20, 92), rand(4, 30), rand(20, 92)); onSlam(q++); shake(2.5); puffs(p[0], p[1], 7, { c: C.snow, w: 12, z: 500, s: 4, s1: 9 }); spark(p, 8); await wait(190); }
    tween(from ? 620 : 1050, k => { R.k = k; for (let i = 0; i < (calm ? 0 : 2); i++) { const p = at(rand(0, SIZE), k * 46, rand(0, SIZE)); bit({ k: 2, x: p[0], y: p[1], vy: 20, s: rand(3, 6), s1: .5, life: .5, c: pick(C.spark), add: true, z: 500 }); } }, 'lin'); for (let i = 0; i < (from ? 2 : 4); i++) { onSlam(q++); shake(2.5); const p = at(rand(4, 108), 0, SIZE); puffs(p[0], p[1], 6, { c: C.snow, w: 16, z: 500, s: 4, s1: 8 }); await wait(250); }
    await wait(from ? 130 : 60); levels[id] = to; R.k = 1; R.flash = .8; tween(320, k => { R.flash = .8 * (1 - k); }); await wait(330); if (rising === R) rising = null; onSlam(q); shake(6); w.flash = .2; w.flashC = [1, .95, .75]; const m = at(56, 20, 56); ring(m[0], m[1], C.gold, 116, .6, 600); burst(m[0], m[1], 46, { k: 2, c: C.spark, v: 150, up: 70, g: 110, s: 6, s1: .6, life: 1.1, add: true, floor: null, z: 600, w: 30, h: 14 }); crowd(); later(() => { V.close = 0; home(); }, 1150 / w.pace);
  }
  /* the two rooms you start with, as they were before anyone lifted a finger: { op: [0, 1, 2, 3, 4, 9], wait: [4] }, what still has to come off each one, 0 first (0 it's bare, 1 planks, 2 webs,
     3 the hole in the roof, 4 rubble, 9 no light); one that isn't named is as good as new. by1: nobody just passes through. For the opening (docs/boards/game/OPENING.md).
     mended: something was put right there */
  const wreck = (l, by1) => { wrecked = { ...l }; alone = !!by1; }, mended = at => { const p = iso(...at); shake(4); puffs(p[0], -p[1], 16, { c: C.snow, w: 34, z: 500, s: 4, s1: 12 }); burst(p[0], -p[1], 22, { k: 2, c: C.spark, v: 90, up: 40, g: 110, s: 5, s1: .5, life: .8, add: true, floor: null, z: 600, w: 26, h: 10 }); };
  /* how far the practice reaches, in the picture's own pixels: { x, y, w, h } from the middle of the first room's back corner */
  function reach() { let x0 = 0, x1 = 0, y0 = 0, y1 = 0; for (const id of IDS) if (has(id)) { const r = ROOM[id]; x0 = Math.min(x0, (r.x - r.z - SIZE) * R2); x1 = Math.max(x1, (r.x + SIZE - r.z) * R2); y0 = Math.min(y0, (r.x + r.z) * R2 / 2 - 41); y1 = Math.max(y1, (r.x + r.z + SIZE * 2) * R2 / 2); } return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 }; }
  /* a room as the page shows it: at a level, or (0) the lawn where it would stand */
  function picture(id, l) { const a = l ? art(id, l) : ['plot', 0], [n, f] = a || ['plot', 0], q = w.E.SPR[n].f[f]; return w.E.still(n, f, { crop: [q[4] - 62, q[5] - 28, 124, 104], amb: .24, key: .72 }); }
  /* which room is there: at (x, y) in the scene, from the middle of the view. null: the yard */
  const spot = (x, y) => { const a = x / R2, b = y / R2 * 2, X = (a + b) / 2, Z = (b - a) / 2; return IDS.find(id => { const r = ROOM[id]; return X >= r.x && X < r.x + SIZE && Z >= r.z && Z < r.z + SIZE; }) || null; };
  return { spot, frame, tint, known, foot: at => iso(...at), dress(o) { wears = o; }, things(list) { put = list.filter(t => t.spot).map(t => ({ ...t, at: footing(t.spot, t.kind) })); }, hold(h) { held = h; }, land, street: () => iso(90, 0, 346), sky: Y.look, showRooms, build, wreck, mended, reach, picture, seat, unseat, seated: () => PT.busy && PT.busy.id, out, drawPractice };
};
