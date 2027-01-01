// Deep Pocket's save (docs/boards/game/TECH.md, "Saves"): every version there has been, broken ones, two devices in any
// order, a fight picked up at every step, and the talk with the server, against a made-up one that behaves like
// migration_v111's (tools/release/game.js checks the real one).      node --test tools/ci/game-save.test.js
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), eq = assert.deepEqual, ok = assert.ok, fs = require('node:fs'), path = require('node:path');
require('../../src/boards/pocket/regions/gumwood.js');      // who you meet there: its own script brings them
const src = '../../src/boards/pocket/', saves = require(src + 'save.js'), F = require(src + 'rules/fight.js'), N = require(src + 'rules/night.js'), ROOMS = require(src + 'data/rooms.js'), tonight = require(src + 'rules/tonight.js'), queue = require(src + 'learn/queue.js'), P = require('../pocket/player.js'), { REGIONS } = require(src + 'data/regions.js');
const clone = x => JSON.parse(JSON.stringify(x)), same = (a, b, m) => assert.equal(saves.text(a), saves.text(b), m);
const store = (was = {}) => ({ m: { ...was }, getItem(k) { return k in this.m ? this.m[k] : null; }, setItem(k, v) { this.m[k] = String(v); } });
const DIR = path.join(__dirname, 'fixtures/game-saves'), old = f => JSON.parse(fs.readFileSync(path.join(DIR, f)));
let clock = Date.UTC(2027, 0, 1); const box = st => saves.open(st || store(), () => ++clock);
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

test('a real save of every version loads, with everything in it', () => {
  for (let v = 1; v < saves.V; v++) ok(fs.existsSync(path.join(DIR, `v${v}.json`)), `a save from version ${v} in ${DIR}`);
  const b = box(store({ [saves.KEY]: JSON.stringify(old('v1.json')) })); eq([b.money, b.rooms, b.level, b.fights, b.wins, b.sound, b.tonight, b.data.v], [340, ['steri', 'xray'], 3, 4, 2, false, null, saves.V]);
  b.earn(425); eq(b.money, 765); ok(b.buy('pharmacy')); eq([b.money, b.buy('pharmacy'), b.money], [165, false, 165]);
  // 2: a line of `last` for each thing that was put somewhere, which has a part of its own now
  const c = box(store({ [saves.KEY]: JSON.stringify(old('v2.json')) })), was = old('v2.json').last; eq([c.money, c.levels.steri, c.staff, c.goods, c.wears('paper', 'wait'), c.carry, c.pets, c.tallied('back'), c.far('friend:gingi'), c.eve.who, c.data.v], [old('v2.json').purse[Object.keys(old('v2.json').purse)[0]].earned - Object.values(old('v2.json').bought).reduce((a, x) => a + x), 1, ['rosa'], {}, 'waves', 'bib', 4, 3, 1, 'marlo', saves.V]);
  eq(c.things, { 'crate:1': was['at:crate:1'], 'crate:2': was['at:crate:2'] }); ok(!Object.keys(c.data.last).some(k => k.startsWith('at:'))); same(saves.read(clone(c.data)), c.data);
  // 3: nobody had written down who was cured; whoever was beaten for good or made friends was
  const d = box(store({ [saves.KEY]: JSON.stringify(old('v3.json')) })), ids = Object.keys(require(src + 'data/germs.js').GERMS); eq([d.data.v, d.money, d.fights, ids.filter((_, i) => d.met('germ', i)), d.met('charm', 0), d.board, d.tallied('maybe'), d.tallied('jobs')], [saves.V, 450, 7, ['trep'], false, null, 0, 0]); same(saves.read(clone(d.data)), d.data);
  // 4: the server's copy was the same as the device's
  const four = old('v4.json'), f = box(store({ [saves.KEY]: JSON.stringify(four) })); eq([f.data.v, f.data.best, f.data.bought, f.data.put, f.data.met, f.data.last], [saves.V, four.best, four.bought, four.put, four.met, four.last]); same(saves.read(clone(saves.packed(f.data))), f.data);
});
test('settings: what they are before anyone has been there, kept, the newest wins, and starting over keeps them', () => {
  const st = store(), b = box(st); eq([b.mode, b.tips, b.pref('shake', true), b.pref('quick', false)], ['normal', true, true, false]); b.setMode('super'); b.setTips(false); b.setPref('shake', false); b.earn(500);
  const c = box(st); eq([c.mode, c.tips, c.pref('shake', true), c.money], ['super', false, false, 500]); const other = box(); other.setMode('easy'); eq(saves.merge(c.data, other.data).last.mode.v, 'easy', 'another device, later'); eq(saves.merge(other.data, c.data).last.mode.v, 'easy');
  c.erase(); eq([c.money, c.mode, c.tips, c.pref('shake', true)], [0, 'super', false, false]);
});
test('the server’s copy is written closer, and reads back the same whatever is in it', () => {
  const b = box(); b.shop('crate', 0, 3); b.note({ climb: 1, 'told:gumwood:1:after': 20813, 'told:gumwood:1:before': 1, 'odd name:x y': 3, ':none': 2, 'end:': 4, 'half:x': .5 }); const p = clone(saves.packed(b.data)); same(saves.read(p), b.data); eq(p.best, { 'odd name:x y': 3, ':none': 2 }); eq(p.clinic, b.data.clinic); eq(p.v, saves.V);
  const more = clone(b.data); more.best.climb = 9; const two = saves.merge(saves.read(p), saves.read(more)); eq([two.best.climb, two.best['told:gumwood:1:after']], [9, 20813]);      // the higher of each, as ever
  for (const tight of [null, 7, [], { best: 'x' }, { best: { told: 4, seen: 'room', q: ' ', '': 'level' } }]) ok(saves.read({ ...p, tight }).best.level >= 1, 'a broken one loads as far as it can be read');
});
test('what was met, on two devices, is met; and a job is paid once', () => {
  const a = box(), b = box(); b.take(clone(a.data)); a.meet('germ', [0, 3]); b.meet('germ', [3, 33]); b.meet('charm', [39]); a.take(clone(b.data)); b.take(clone(a.data)); same(a.data, b.data); eq([0, 1, 3, 33].map(i => a.met('germ', i)), [true, false, true, true]); ok(a.met('charm', 39));
  for (const bad of [{ germ: 'zz' }, { germ: 5 }, { germ: '<img>' }, 7, null, { germ: 'f'.repeat(900) }]) { const s = saves.read({ ...clone(a.data), met: bad }); ok(s && Object.values(s.met).every(x => /^[\da-f]{0,64}$/.test(x)), JSON.stringify(bad)); }
  const m = a.money; a.paid(60, { jobs: [], was: ['use'], day: '' }); eq([a.money - m, a.tallied('jobs'), a.board], [60, 1, { jobs: [], was: ['use'], day: '' }]); b.take(clone(a.data)); eq([b.tallied('jobs'), b.board.was], [1, ['use']]); a.erase(); eq([a.met('germ', 0), a.board], [false, null]);
});
test('where things were put: the newest wins whichever way round, a line each, and starting over clears it', () => {
  const a = box(), b = box(); a.earn(1); a.place('letter:1', 'wait f 4 1 0'); b.take(clone(a.data)); b.place('letter:1', 'op b 2 1 1'); a.place('plant:1', 'yard f 9 9 0', { 'plant:2': 'wait f 1 1 0' }); const x = saves.merge(clone(a.data), clone(b.data)); same(x, saves.merge(clone(b.data), clone(a.data)));
  a.take(x); eq(Object.fromEntries(Object.entries(a.things).map(([k, t]) => [k, t.v])), { 'letter:1': 'op b 2 1 1', 'plant:1': 'yard f 9 9 0', 'plant:2': 'wait f 1 1 0' }); eq(a.things['plant:2'].at, 1); const s = clone(a.data); Object.assign(s.put, { bad: 7, worse: 'x', worst: { at: 1 } }); eq(Object.keys(saves.read(s).put).length, 3, 'what can’t be read is left out'); a.erase(); eq(a.things, {});
});
test('what was packed last time is there next time, and only written when it changes', () => {
  const a = box(); eq(a.pack, {}); a.setPack({ kit: 'hygienist', helper: 'trep', depth: 2 }); const { rev } = a; a.setPack({ depth: 2, helper: 'trep', kit: 'hygienist' }); eq([a.pack.helper, a.rev], ['trep', rev]);
});
test('a broken save loads as far as it can be read', () => {
  for (const raw of [null, 7, 'x', [], {}, { v: 0 }, { v: 1, money: 'lots', rooms: ['steri', 'gone', 'steri', 'constructor'], level: -2 }, { v: 2 }, { v: 2, purse: 4, bought: [], best: null, last: { night: 3 }, born: 'x' }, { v: 2, purse: { a: { n: 'x', earned: NaN } }, best: { level: 'x' } }, { v: 'x' }]) {
    const s = saves.read(raw); ok(saves.money(s) >= 0 && s.best.level >= 1, JSON.stringify(raw)); same(saves.read(clone(s)), s); saves.merge(s, saves.fresh());
  }
  eq(Object.keys(saves.read({ v: 1, rooms: ['steri', 'gone', 'constructor'] }).bought), ['steri:1']);
  const whole = JSON.stringify(old('v1.json')); for (let i = 0; i < whole.length; i++) { const b = box(store({ [saves.KEY]: whole.slice(0, i) })); b.earn(25); eq(b.money, 25, 'cut off halfway'); }
  const none = { getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); } }, b = box(none); b.earn(300); ok(b.buy('steri')); eq([b.money, b.rooms], [100, ['steri']], 'a private window still plays');
});

/* devices that each do things and now and then hear from one another */
function crowd(seed, n = 3) {
  const r = rng(seed), all = Array.from({ length: n }, () => box()); let earned = 0;
  for (let i = 0; i < 60; i++) {
    const b = all[Math.floor(r() * n)], k = r(); if (k < .35) { const m = Math.floor(r() * 200); b.earn(m); earned += m; } else if (k < .5) b.buy(['steri', 'xray', 'pharmacy'][Math.floor(r() * 3)]); else if (k < .6) b.began(); else if (k < .7) b.won(); else if (k < .8) b.night(r() < .5 ? { v: 1, n: i } : null); else if (k < .85) b.setSound(r() < .5); else b.take(clone(all[Math.floor(r() * n)].data));
  }
  return { all, earned };
}
test('two saves put together are the same save, in any order and any number of times', () => {
  for (let seed = 1; seed < 150; seed++) {
    const [a, b, c] = crowd(seed).all.map(x => clone(x.data)), m = saves.merge, over = seed % 5 === 0; if (over) for (const k in a.born) a.born[k]++;
    same(m(a, b), m(b, a), 'either way round'); if (!over) same(m(m(a, b), c), m(a, m(b, c)), 'any order'); same(m(a, a), a, 'with itself'); same(m(m(a, b), b), m(a, b), 'again'); same(m(a, saves.fresh()), a, 'with a new device’s');
  }
});
test('no money is lost or made twice, and a room bought on both is paid for once', () => {
  for (let seed = 1; seed < 60; seed++) { const { all, earned } = crowd(seed), one = all.reduce((s, b) => saves.merge(s, clone(b.data)), saves.fresh()); eq(saves.money(one), Math.max(0, earned - Object.keys(one.bought).reduce((n, k) => n + ROOMS[k.split(':')[0]].cost[k.split(':')[1] - 1], 0))); }
  const a = box(), b = box(); a.earn(750); b.take(clone(a.data)); a.buy('steri'); a.keep(); b.buy('steri'); b.earn(50); b.buy('xray'); b.keep(); a.take(clone(b.data)); eq([a.money, a.rooms], [150, ['steri', 'xray']]);
  // apart, each spends the same money: never below nothing, and nothing is taken away
  const c = box(), d = box(); c.earn(450); d.take(clone(c.data)); c.buy('steri'); d.buy('xray'); c.keep(); d.keep(); c.take(clone(d.data)); eq([c.money, c.rooms], [0, ['steri', 'xray']]);
});
test('two tabs on one device add up', () => { const st = store(), a = box(st), b = box(st); a.earn(100); b.earn(50); a.earn(10); b.buy('steri'); eq([a.money, b.money], [160, 160]); a.earn(100); eq(a.money, 260); ok(b.buy('steri')); eq(b.money, 60); b.keep(); a.reread(); eq(a.money, 60); });
test('what was bought a moment ago can be given back until something else is done with it, and then it is as if it never was', () => {
  const st = store(), a = box(st), kept = () => box(st); a.earn(1000); const before = JSON.stringify(a.data.bought); ok(a.buy('steri', 1)); eq([a.money, a.levels.steri, a.rooms, a.next('steri').to, a.lent.name], [800, 1, ['steri'], 2, 'Sterilization room']); eq([JSON.stringify(a.data.bought), kept().money, kept().rooms], [before, 1000, []], 'not in the save yet');
  a.giveBack(); eq([a.money, a.levels.steri, a.lent, JSON.stringify(a.data.bought)], [1000, undefined, null, before]); a.giveBack(); a.keep(); eq(a.money, 1000);
  // put down, and a room dressed in it: still not settled. Any other change does it, and so does buying something else
  eq(a.shop('crate', 120, 2, 'Crab crate'), 1); a.place('crate:1', 'wait f 1 1 0'); a.dress('paper', 'wait', 'waves'); eq([a.lent.name, a.goods.crate, a.money], ['Crab crate', 1, 880]); a.giveBack(); eq([a.goods, a.money], [{}, 1000]); a.shop('crate', 120, 2, 'Crab crate'); a.earn(1); eq([a.lent, kept().goods.crate, kept().money], [null, 1, 881]);
  a.shop('crate', 120, 2, 'Crab crate'); a.shop('barrel', 60, 3, 'Rope barrel'); eq([a.lent.name, kept().goods, a.money], ['Rope barrel', { crate: 2 }, 701]); a.giveBack(); eq([a.goods, a.money], [{ crate: 2 }, 761]);
  // it can't buy anything twice over, another device's news doesn't settle it, and the page closing keeps it
  ok(a.buy('hygiene', 1)); a.giveBack(); const b = box(); b.earn(5); ok(a.buy('steri', 1)); const had = a.lent; a.take(clone(b.data)); eq(a.lent, had); a.keep(); eq([a.lent, kept().rooms.includes('steri')], [null, true]);
});
test('the harbor fund: each thing once, repairs without end, and two devices apart never pay for the same one twice', () => {
  const a = box(), b = box(); a.earn(5000); b.take(clone(a.data)); eq(a.town, []); ok(a.fund('lamps', 1500)); ok(!a.fund('lamps', 1500)); ok(!a.fund('fountain', 8000)); eq([a.town, a.money], [['lamps'], 3500]); ok(b.fund('lamps', 1500)); ok(a.give()); ok(a.give()); ok(b.give()); eq([a.far('jar'), a.money, b.money], [2, 3500 - 2 * saves.GIFT, 3500 - saves.GIFT]);
  a.take(clone(b.data)); b.take(clone(a.data)); eq([a.far('jar'), a.money, b.money, a.town], [2, 2500, 2500, ['lamps']]); while (a.give()); eq([a.far('jar'), a.money], [7, 0]); same(saves.parse(saves.packed(a.data)).best, a.data.best); eq(saves.parse(saves.packed(a.data)).bought['t:lamps'], 1500);
});
test('starting over holds on every device, and what comes after it stays', () => {
  const a = box(), b = box(); a.earn(500); a.buy('steri'); a.setSound(false); b.take(clone(a.data)); b.earn(100); a.erase(); eq([a.money, a.rooms, a.level, a.sound], [0, [], 1, false]); eq([a.asked, box().asked, box().volume('music')], [true, false, 1]); a.setVolume('music', .4); a.erase(); eq([a.volume('music'), a.volume('effects')], [.4, 1]); { const old = saves.open(store(), () => Date.UTC(2026, 11, 20)); old.setSound(false); eq([old.sound, old.asked], [false, false], 'muting the old beeps is not an answer'); } a.earn(25);
  b.take(clone(a.data)); eq([b.money, b.rooms], [25, []]); a.take(clone(b.data)); eq(a.money, 25);
});
test('the newest night wins, and a finished one stays finished', () => {
  const a = box(), b = box(); a.earn(1); a.night({ v: 1, n: 1 }); b.take(clone(a.data)); eq(b.tonight.n, 1); b.night({ v: 1, n: 2 }); b.night(null); b.take(clone(a.data)); eq(b.tonight, null); a.take(clone(b.data)); eq(a.tonight, null);
  const live = { v: 1, n: 5 }; a.night(live); live.n = 6; eq(a.tonight.n, 5, 'a copy, not the fight itself');
});

test('what only grows is never lost: instruments found, friends, the story, what has been explained', () => {
  const a = box(), b = box(); a.mark('tool:hoe'); a.mark('story:gumwood', 2); b.mark('story:gumwood', 1); b.mark('friend:gingi', 3); a.mark('friend:gingi', 1); b.take(clone(a.data)); a.take(clone(b.data));
  for (const x of [a, b]) eq([x.has('tool:hoe'), x.has('tool:gel'), x.far('story:gumwood'), x.far('friend:gingi')], [true, false, 2, 3]); const was = a.rev; a.mark('tool:hoe'); eq(a.rev, was, 'nothing new, nothing saved');
  eq(a.solace, false); a.setSolace(true); b.take(clone(a.data)); eq(b.solace, true); b.setSolace(false); a.take(clone(b.data)); eq(a.solace, false);
});

test('a visit by day is kept as it goes, and paid once, with all of it or none', () => {
  const st = store(), a = box(st), b = box(), v = { v: 1, case: 'c-1', ask: ['b-1', 'b-2'], who: { seed: 'c-1:x', name: 'Ruth' }, picks: { 'b-1': { p: 1, s: 1, w: 5, f: null } }, end: null }, d = { day: '2026-12-23', ids: ['c-1', 'c-2'], seen: [] };
  eq([a.day, a.chair], [null, null]); a.setDay(d); a.setChair(v); v.picks.x = 1; eq(Object.keys(a.chair.picks), ['b-1'], 'a copy, not the visit itself'); eq([box(st).day, box(st).chair], [a.day, a.chair], 'there after the page closes'); b.take(clone(a.data)); eq(b.chair, a.chair, 'and on another device');
  const end = { ...v, end: { right: 2, of: 2, well: true, pay: 110, gift: 'letter', at: 0 } }, seen = { ...d, seen: ['c-1'] }; a.visited({ chair: end, day: seen, pay: 110, gift: 'letter' }); eq([a.money, a.far('thanks:letter'), a.day.seen, a.chair.end.pay, a.cases, a.good], [110, 1, ['c-1'], 110, 1, 1]);
  for (let i = 0; i < 3; i++) { b.take(clone(a.data)); a.take(clone(b.data)); } eq([a.money, b.money, b.chair.end.right, b.far('thanks:letter'), b.cases, b.good], [110, 110, 2, 1, 1, 1], 'once, however often they talk'); b.setChair(null); a.take(clone(b.data)); eq([a.chair, a.money], [null, 110]);
  a.visited({ chair: { ...end, end: { ...end.end, well: false } }, day: seen, pay: 25, gift: null }); eq([a.money, a.far('thanks:letter'), a.cases, a.good], [135, 1, 2, 1]);
  b.visited({ chair: end, day: seen, pay: 0, gift: null }); a.take(clone(b.data)); eq([a.cases, a.good], [3, 2], 'two devices’ cases add up'); a.visited({ chair: { ...end, case: null }, day: seen, pay: 0, gift: null }); eq(a.cases, 3, 'the tutorial’s one question isn’t a case'); const was = a.rev; a.setChair(null); const now = a.rev; a.setChair(null); ok(now > was); eq(a.rev, now, 'an empty chair emptied again is nothing new');
  // the other tab finished it: this one sees that when it looks again
  const tab = box(st); tab.setChair({ ...v, picks: {} }); a.reread(); eq(a.chair, tab.chair); a.erase(); eq([a.day, a.chair, a.far('thanks:letter')], [null, null, 0]);
});

/* ---------- a night picked up ---------- */
const held = (night, q = queue.start(), asked = null, given = 0) => tonight.pack({ night, q, asked, given, missed: ['b-x'] });
const first = (seed = 4, more) => N.go(N.create({ seed, teach: 1, ...more }), 0);
test('a fight picked up at every step goes on exactly as it would have', () => {
  for (let seed = 1; seed < 40; seed++) {
    const r = rng(seed), A = N.create({ seed, rooms: seed % 2 ? { steri: 1, xray: 1 } : {} }); A.charms = ['loupes', 'razor', 'beam', 'twin'].slice(seed % 4, seed % 4 + 1); A.bag.push({ u: 90, id: ['veneer', 'explorer', 'impression'][seed % 3], up: 0 }); let steps = 0; N.go(A, N.ways(A)[0]); if (A.stage !== 'fight') continue; let B = clone(A);
    const both = f => { const was = tonight.unpack(clone(held(B))); ok(was, `step ${steps}`); B = was.night; f(A.fight); f(B.fight); same(A, B); steps++; };
    while (!A.fight.over && A.fight.turn < 40) {
      const S = A.fight, right = r() < .7, sure = r() < .5; both(s => F.answer(s, right, sure));
      while (!S.over) { if (S.choose) { const k = Math.floor(r() * S.choose.from.length); both(s => F.choose(s, k)); continue; } const can = S.hand.map((_, i) => i).filter(i => F.canPlay(S, i)); if (!can.length || r() < .1) break; const i = can[Math.floor(r() * can.length)], t = Math.floor(r() * S.foes.length); both(s => F.play(s, i, t)); }
      if (!S.over) both(F.endTurn);
    }
    ok(A.fight.over && steps > 2); eq(tonight.unpack(held(A)), null, 'one that is over isn’t picked up'); N.settle(A); if (A.stage !== 'over') ok(tonight.unpack(held(A)));
  }
});
test('a whole night picked up at every stop goes on exactly as it would have, and what it paid only follows the answers and the shop', () => {
  const seen = new Set();
  for (let seed = 1; seed < 30; seed++) for (const teach of [0, 1 + seed % 10]) {
    const opts = { seed, teach, story: seed % 4, depth: teach ? 0 : seed % 13, mood: teach ? null : ['fog', 'cleaning', 'lantern', null][seed % 4], solace: seed % 2 === 0 }, who = { p: .85, sure: 'honest', wits: 1 };
    const kept = P.night(opts, who, { step(n) { seen.add(n.stage); const was = tonight.unpack(clone(held(n))); ok(was, `${n.stage} on night ${seed}`); ok(Number.isFinite(N.soFar(was.night).total)); return was.night; } }); same(kept, P.night(opts, who)); eq(tonight.unpack(held(kept)), null, 'a night that is over isn’t picked up'); eq(N.soFar(kept).total, N.pay(kept).total);
  }
  eq([...seen].sort(), ['camp', 'charm', 'encounter', 'fight', 'path', 'peddler', 'pick']);
});
test('the question on the sheet comes back too; between questions there is none', () => {
  const n = first(), q = queue.start(); queue.asked(q, { q: { id: 'b-a', lec: 'u', concept: 'c' }, why: 'region' }); const was = tonight.unpack(held(n, q, { id: 'b-a', comeback: true, why: 'comeback', of: 'b-0' }, 25));
  eq([was.asked, was.given, was.missed, was.q.asked], [{ id: 'b-a', comeback: true, why: 'comeback', of: 'b-0' }, 25, ['b-x'], ['b-a']]); F.answer(n.fight, true, true); eq(tonight.unpack(held(n, q, { id: 'b-a' })).asked, null);
  const m = N.create({ seed: 1 }); m.stage = 'encounter'; m.meeting = { from: ['riddle', 'rest'], asked: 'riddle' }; ok(tonight.unpack(held(m, q, { id: 'b-a' })).asked); m.meeting.asked = null; eq(tonight.unpack(held(m, q, { id: 'b-a' })).asked, null);
});
test('a night the game can’t play any more is dropped, never a crash', () => {
  const S = first(), bad = [s => { s.draw[0].id = 'gone'; }, s => { s.foes[0].id = 'gone'; }, s => { s.foes = []; }, s => { s.charms = ['gone']; }, s => { s.hp = 0; }, s => { delete s.keep; }, s => { s.hand = null; }, s => { s.hp = '60'; }, s => { s.phase = 'x'; }, s => { s.foes[0].name = '<img src=x>'; }, s => { s.foes[0].hp = null; }, s => { s.foes[0].moves = []; }, s => { delete s.foes[0].x; }, s => { s.choose = { from: [] }; }];
  bad.forEach((f, i) => { const s = clone(S); f(s.fight); eq(tonight.unpack(held(s)), null, `fight ${i}`); });
  // a night saved before there were scenes, or before anyone was met, is with the mushroom picker; one with nobody in it is dropped
  { const old = N.create({ seed: 1 }); old.stage = 'encounter'; old.meeting = { from: ['rest', 'tip'], asked: null }; delete old.met; ok(tonight.unpack(held(old))); old.meeting.scene = 'fairy'; ok(tonight.unpack(held(old))); for (const x of ['gone', 7, null, 'constructor']) { old.meeting.scene = x; eq(tonight.unpack(held(old)), null); } }
  const worse = [n => { n.region = 'nowhere'; }, n => { n.kit = 'gone'; }, n => { n.mood = 'gone'; }, n => { n.bag = []; }, n => { n.bag[0].id = 'gone'; }, n => { n.charms = ['gone']; }, n => { n.hp = 0; }, n => { n.hp = 900; }, n => { n.stage = 'over'; }, n => { n.stage = 'constructor'; }, n => { n.path = null; }, n => { n.path.stops = []; }, n => { n.path.stops[0][0].to = [9]; }, n => { n.path.stops[1][0].kind = 'x'; }, n => { n.at = 40; }, n => { n.earned = 5; }, n => { n.stage = 'pick'; }, n => { n.stage = 'pick'; n.offer = [{ id: 'gone' }]; }, n => { n.stage = 'charm'; n.offer = ['gone']; }, n => { n.stage = 'peddler'; }, n => { n.stage = 'encounter'; n.meeting = { from: ['gone'] }; }, n => { n.stage = 'fight'; }];
  const n = N.create({ seed: 3 }); ok(tonight.unpack(held(n))); worse.forEach((f, i) => { const s = clone(n); f(s); eq(tonight.unpack(held(s)), null, `night ${i}`); });
  for (const x of [null, 1, 'x', [], {}, { v: 1, fight: S.fight }, { v: 2 }, { v: 2, night: 1 }, { v: 3, night: n }]) eq(tonight.unpack(x), null);
  const less = clone(n); less.pool.push('gone'); eq(tonight.unpack(held(less)).night.pool, n.pool, 'one not found any more is only left out');
});
test('the longest night, with everything owned, is under the limit', () => {
  let most = null; const b = box(), c = box(); const all7 = s => { s.earn(99999); s.tally({ back: 999, sure: 9999, right: 9999, pets: 999, maybe: 9999, well: 9999, jobs: 999 }); }; all7(b); for (let i = 0; i < 6; i++) { const o = box(); all7(o); b.take(clone(o.data)); }
  for (const { id } of REGIONS) for (let seed = 1; seed < 6; seed++) P.night({ seed, region: id }, { p: .8, sure: 'honest', wits: 1 }, { step: n => { most = !most || JSON.stringify(n).length > JSON.stringify(most).length ? clone(n) : most; return n; }, fight: n => { if (JSON.stringify(n).length > JSON.stringify(most).length) most = clone(n); } });
  ok(JSON.stringify(most).length > 4000, 'nights were played'); const q = queue.start(); for (let i = 0; i < 40; i++) q.asked.push('b-perio-' + i);
  require(src + 'data/lessons.js').FOUND.forEach(id => b.mark('tool:' + id)); for (let i = 0; i < 24; i++) b.mark('friend:' + 'x'.repeat(8) + i, 25); for (let i = 0; i < 24; i++) b.mark('seen:thing' + i); REGIONS.forEach(r => b.mark('story:' + r.id, 3)); b.earn(2e5); for (const id in ROOMS) while (b.next(id)) ok(b.buy(id)); eq(Object.values(b.levels), Array(14).fill(3));
  // and the catalog, all of it, put down one by one, with every room done up, and everything patients can leave
  const D = require(src + 'data/decor.js'), T = require(src + 'data/things.js'), all = Object.values(D).flatMap(s => [...s.things.map(t => [t[0], t[2], t[6]]), [s.paper[0], s.paper[2], 1], [s.floor[0], s.floor[2], 1]]); for (const [id, price, most] of all) { for (let i = 1; i <= most; i++) { eq(b.shop(id, price, most), i); b.place(`${id}:${i}`, 'pharmacy f 12 11 3'); } eq(b.shop(id, price, most), 0, 'no more than there are'); }
  for (const k of ['letter', 'plant', 'drawing']) for (let i = 1; i <= T[k].most; i++) b.place(`${k}:${i}`, 'surgery b 10 1 2'); for (const r in ROOMS) { for (const [i, part] of ['paper', 'floor'].entries()) if (require(src + 'rules/place.js').skin(r)[i]) b.dress(part, r, 'terracotta'); } eq(Object.values(b.levels), Array(14).fill(3), 'a crate is not a room');
  // and everything the town remembers: every trade, every tough germ and boss lost to and beaten, every small one a friend, and a wrapper, three postcards and a picture past Depth 6 a region, the whole of the ending, and all five of everybody's friendship scenes
  { const G = require(src + 'data/germs.js').GERMS, S = require(src + 'data/scenes.js').SCENES, o = { climb: 40, close: 79190, late: 79190, here: 20820 }; for (const id in G) if (G[id].role === 'small') o['pal:' + id] = 79190; else o['lost:' + id] = o['beat:' + id] = 79190; for (const w of Object.values(S).flat()) for (const k of w.keep || []) o[`did:${w.id}:${k}`] = 79190;
    for (const w of ['winter', 'spring', 'summer', 'fall']) o['won:' + w] = 79190; for (const k in require(src + 'data/kits.js')) o['kit:' + k] = 79190; Object.assign(o, { clean: 79190, again: 79190 }); for (const id in G) if (G[id].role === 'small') o['with:' + id] = 9999; for (const { id } of REGIONS) for (const k in require(src + 'data/kits.js')) o[`depth:${id}:${k}`] = 12; b.setPack({ kit: 'prosthodontist', helper: 'firsttooth', depth: 12 }); for (const { id } of REGIONS) { o['q:' + id] = 1; o['wrap:' + id] = 79190; for (const i of [1, 2, 3]) o[`view:${id}${i}`] = o[`told:${id}:${i}:after`] = 79190; } const E = require(src + 'rules/finale.js'); for (const k of [...E.STEPS, 'last', 'home3', ...Object.keys(E.LATER), 'asked']) o[k] = 79190; o.wait1 = 9999;
    for (const id of require(src + 'rules/friends.js').IDS) o['f:' + id] = 520820; b.note(o); b.setAway(400); b.setEve({ won: true, run: 40, who: 'patient9999', friends: ['x'.repeat(9), 'x'.repeat(9), 'x'.repeat(9)], bloom: true, again: true, r: 'bridgeworks', pal: 'firsttooth', late: 1, boss: 1 }); }
  // and the notice board, everyone cured and every charm carried, every milestone, its keepsake put up
  { const J = require(src + 'data/jobs.js'), M = require(src + 'data/milestones.js').SHELVES; b.setBoard({ jobs: ['use:debridement', 'see:' + 'x'.repeat(8), 'right:' + 'x'.repeat(8)].map(id => ({ id, n: 99999 })), was: Object.keys(J).sort((x, y) => y.length - x.length).slice(0, 5), day: '2027-01-01' }); b.meet('germ', [...Array(48).keys()]); b.meet('charm', [...Array(40).keys()]);
    M.forEach(s => { b.mark('a:' + s.id, 3); (s.tools || []).forEach(t => b.mark('tool:' + t)); if (s.keep) b.place(`a-${s.id}:1`, 'surgery b 10 1 2'); }); }
  b.mark('stamps', 999); for (let i = 1; i <= 12; i++) b.mark('statue:' + String(i).padStart(2,'0')); b.night(held(most, q)); const size = saves.size(saves.packed(b.data)); ok(size < saves.MOST - 1536, `${size} of ${saves.MOST}`); same(saves.read(clone(saves.packed(b.data))), b.data); c.take(b.data); console.log(`# the longest night and everything owned: ${size} of ${saves.MOST}`);
});

test('a room goes up a level at a time, is paid for once, and says how far along it is', () => {
  const a = box(); eq([a.levels, a.rooms], [{ op: 1, wait: 1 }, []]); a.earn(100); ok(!a.buy('steri')); a.earn(1300); eq(a.next('steri'), { to: 1, cost: 200 }); ok(a.buy('steri', 1)); ok(!a.buy('steri', 1), 'the same level twice'); ok(a.buy('steri', 2)); eq([a.money, a.levels.steri, a.next('steri')], [800, 2, { to: 3, cost: 700 }]);
  ok(a.buy('steri', 3)); eq([a.next('steri'), a.buy('steri'), a.money], [null, false, 100]); a.earn(600); ok(a.buy('wait')); eq([a.levels.wait, a.rooms, a.money], [2, ['steri'], 0], 'one you had from the start goes up, and isn’t one you bought');
  const st = store(), x = box(st), y = box(st); x.earn(5000); y.reread(); ok(x.buy('xray', 1)); x.keep(); ok(!y.buy('xray', 1), 'bought in the other tab a moment ago'); eq([y.levels.xray, y.money], [1, 4550]);
  const c = box(), d = box(); c.earn(3000); d.take(clone(c.data)); c.buy('steri'); c.buy('steri'); c.keep(); d.buy('steri'); d.keep(); d.take(clone(c.data)); eq([d.levels.steri, d.money], [2, 2400]);
});
test('a thing is bought once for each one, on one device or two, only with the money for it; and what a room wears is the newest', () => {
  const a = box(), b = box(); a.earn(500); b.earn(1); a.take(clone(b.data)); b.take(clone(a.data)); eq([a.shop('crate', 120, 2), a.shop('crate', 120, 2), a.shop('crate', 120, 2), a.goods.crate, a.money], [1, 2, 0, 2, 261]); eq(a.shop('fountain', 1200, 1), 0); eq(a.money, 261); eq(a.data.clinic.rooms.d, undefined);
  a.keep(); b.shop('crate', 120, 2); eq(b.goods, { crate: 1 }); b.keep(); a.dress('paper', 'wait', 'waves'); b.dress('paper', 'wait', 'stars'); b.dress('floor', 'op', 'deck'); const ab = saves.merge(clone(a.data), clone(b.data)); same(ab, saves.merge(clone(b.data), clone(a.data))); a.take(ab); eq([a.goods.crate, a.money, a.wears('paper', 'wait'), a.wears('floor', 'op'), a.wears('floor', 'wait')], [2, 261, 'stars', 'deck', ''], 'the first crate, bought on both, is paid for once'); a.erase(); eq([a.goods, a.wears('paper', 'wait')], [{}, '']);
});
test('what was read for tonight and the charm that was kept go with the save', () => {
  const a = box(), b = box(); a.earn(1); a.setRead({ night: 4, units: ['perio'], at: [2] }); a.setCarry('bib'); b.take(clone(a.data)); eq([b.read, b.carry], [{ night: 4, units: ['perio'], at: [2] }, 'bib']); b.setCarry(null); a.take(clone(b.data)); eq(a.carry, null); a.erase(); eq([a.read, a.carry], [null, null]);
});

/* ---------- the server ---------- */
function world() {
  let row = null, down = false, lose = false, busy = false, t = 1e6; const calls = [], timers = [];
  const srv = { calls, get row() { return row; }, set row(r) { row = r; }, set down(x) { down = x; }, set lose(x) { lose = x; }, set busy(x) { busy = x; }, get t() { return t; },
    call(fn, a) {
      if (fn === 'get_game_save') return row ? { ok: true, n: row.n, save: clone(row.save), joined: clone(row.joined || []) } : { ok: true, n: 0, save: null, joined: [] };
      if (a.p_n !== (row ? row.n : 0)) return { ok: false, error: 'behind', n: row ? row.n : 0, save: row ? clone(row.save) : null, joined: clone((row && row.joined) || []) };
      row = { n: a.p_n + 1, save: clone(a.p_save), joined: [] }; return { ok: true, n: row.n };
    },
    async run(ms) { const end = t + ms; for (;;) { timers.sort((a, b) => a.at - b.at); if (!timers.length || timers[0].at > end) break; const x = timers.shift(); t = Math.max(t, x.at); x.f(); for (let i = 0; i < 40; i++) await null; } t = end; for (let i = 0; i < 40; i++) await null; },
    join(b, onTake) { return saves.sync(b, { who: () => 'v', busy: () => busy, now: () => t, onTake, later: (f, ms) => { const x = { at: t + ms, f }; timers.push(x); return x; }, stop: x => timers.splice(timers.indexOf(x), 1),
      ask: async (fn, a) => { calls.push([fn, t]); if (down) return null; const r = srv.call(fn, a); if (lose) { lose = false; return null; } return r; }, beacon: (fn, a) => { calls.push(['beacon', t]); if (!down) srv.call(fn, a); } }); } };
  return srv;
}
test('two devices end up the same, whoever saves first', async () => {
  const w = world(), a = box(), b = box(); let told = 0; const A = w.join(a), B = w.join(b, () => told++); await A.start(); a.earn(300); A.soon(); await w.run(30000); await B.start(); eq([b.money, told], [300, 1]);
  a.earn(10); b.earn(5); b.buy('steri'); b.keep(); A.soon(); B.soon(); await w.run(60000); a.earn(1); A.soon(); await w.run(30000); b.earn(1); B.soon(); await w.run(30000); eq([b.money, a.money, a.rooms], [117, 116, ['steri']]);
});
test('at most one save in 20 seconds, none in the quiet spell, and a new device with nothing to say writes nothing', async () => {
  const w = world(), a = box(), A = w.join(a); await A.start(); a.earn(1); const puts = () => w.calls.filter(c => c[0] === 'put_game_save'); for (let i = 0; i < 100; i++) { a.earn(1); A.soon(); await w.run(1000); }
  const p = puts(); ok(p.length >= 4 && p.length <= 6, String(p.length)); p.slice(1).forEach((c, i) => ok(c[1] - p[i][1] >= 20000)); await w.run(30000); eq(saves.money(saves.read(w.row.save)), 101);
  w.busy = true; a.earn(1); A.soon(); const n = w.calls.length; await w.run(200000); A.leave(); A.back(); eq(w.calls.length, n); w.busy = false; await w.run(30000); eq(saves.money(saves.read(w.row.save)), 102);
  const c = w.calls.length, d = box(), D = w.join(d); await D.start(); await D.start(); eq(d.money, 102); ok(w.calls.slice(c).every(x => x[0] === 'get_game_save'), 'only read');
});
test('a server that is away is asked less and less, and a lost reply saves nothing twice', async () => {
  const w = world(), a = box(), A = w.join(a); w.down = true; await A.start(); for (let i = 0; i < 1800; i++) { a.earn(1); A.soon(); await w.run(1000); } ok(w.calls.length < 14, `${w.calls.length} calls in half an hour`);
  w.down = false; await w.run(400000); eq(saves.money(saves.read(w.row.save)), 1800); w.lose = true; a.earn(5); A.soon(); await w.run(90000); a.earn(5); A.soon(); await w.run(90000); eq([saves.money(saves.read(w.row.save)), a.money], [1810, 1810]);
});
test('leaving saves once more, and coming back reads what another device did', async () => {
  const w = world(), a = box(), b = box(), A = w.join(a), B = w.join(b); a.earn(1); await A.start(); a.earn(7); A.leave(); A.leave(); eq([saves.money(saves.read(w.row.save)), w.calls.filter(c => c[0] === 'beacon').length], [8, 1]);
  await w.run(60000); await B.start(); b.earn(100); b.night({ v: 1, n: 3 }); B.close(); await w.run(60000); A.back(); await w.run(10); eq([a.money, a.tonight.n], [108, 3]);
});
test('linked devices’ saves are joined, and the join is saved', async () => { const w = world(), a = box(), b = box(), c = box(); a.earn(10); b.earn(20); w.row = { n: 4, save: clone(a.data), joined: [clone(b.data)] }; await w.join(c).start(); eq([c.money, w.row.n, w.row.joined, saves.money(saves.read(w.row.save))], [30, 5, [], 30]); });
test('a page older than the save plays on, and never writes over it', async () => { const w = world(), a = box(), A = w.join(a); w.row = { n: 2, save: { ...saves.fresh(), v: saves.V + 1, purse: { z: { n: 1, earned: 70, fights: 0, wins: 0 } }, more: { x: 1 } }, joined: [] }; const was = clone(w.row); await A.start(); a.earn(5); A.soon(); await w.run(60000); A.leave(); eq(w.row, was); eq(a.money, 75); });
test('each thing put down is a line of its own: moves made on two devices go together, the newest one of the same thing wins, and a full practice fits', () => {
  const T = require('../../src/boards/pocket/data/things.js'), put = (b, id, v, rest) => b.place(id, v, rest), at = b => Object.fromEntries(Object.entries(b.things).map(([k, l]) => [k, l.v]));
  let t = 1000; const clock = () => t++, a = saves.open(store(), clock), b = saves.open(store(), clock); b.take(clone(a.data)); a.earn(1); b.earn(1);
  put(a, 'plant:1', 'wait f 12 9 0', { 'plant:2': 'op f 14 8 0' }); put(b, 'letter:1', 'op b 0 1 2', { 'plant:1': 'wait f 5 7 0', 'plant:2': 'op f 14 8 0' }); put(b, 'plant:2', 'box'); const ab = saves.merge(clone(a.data), clone(b.data)); eq(ab, saves.merge(clone(b.data), clone(a.data)));
  a.take(ab); eq(at(a), { 'letter:1': 'op b 0 1 2', 'plant:1': 'wait f 12 9 0', 'plant:2': 'box' }, 'what was only written down as it stood gives way to a move'); put(a, 'plant:2', 'yard f 2 9 1', { 'letter:1': 'nowhere' }); b.take(clone(a.data)); eq(at(b)['plant:2'], 'yard f 2 9 1'); eq(at(b)['letter:1'], 'op b 0 1 2');
  for (const k in T) for (let i = 1; i <= T[k].most; i++) put(a, `${k}:${i}`, 'surgery b 10 1 2'); ok(JSON.stringify(a.data).length < saves.MOST / 4, `${JSON.stringify(a.data).length} bytes`); a.erase(); eq(at(a), {}, 'starting over clears them');
});

test('a public clinic keeps the layout and finishes, without a private save or free text', () => {
  const P = require(src + 'rules/place.js'), D = require(src + 'data/decor.js'), C = require(src + 'rules/clinic.js');
  P.stock(D);
  eq([...C.kinds].sort(), Object.keys(require(src + 'data/things.js')).sort());
  const s = box(); s.earn(99999); s.mark('thanks:letter', 2); s.mark('stamps', 10);
  s.shop('crate',1,1); s.place('crate:1','yard f 4 5 1'); s.place('letter:1','op b 2 1 0'); s.place('letter:2','box');
  s.dress('paper','wait',D.harbor.paper[0]); s.dress('floor','op','<bad>'); s.night({ private: 'never' });
  const c = saves.packed(s.data).clinic;
  eq(Object.keys(c).sort(),['layout','rooms','skin']); ok(!JSON.stringify(c).includes('bad'));
  const v = C.visit(c,D);
  eq(v.levels,s.levels); eq(v.dress.wait.paper,D.harbor.paper[0]); eq(v.list.length,2);
  const at = l => l.filter(t => t.spot).map(t => [t.kind,t.spot]);
  eq(at(v.list),at(P.settle(P.counts(s),s.levels,s.things)));
  eq(C.visit({ rooms:{ wait:999, xray:2 }, staff:['bogus'], layout:'xxxxxxxx' },D), { levels:{ op:1, wait:1, xray:2 }, staff:[], dress:{}, list:[] });
});

test('weekly bookmarks follow IDs through retirement, never swap in a question or score another try', () => {
  const weekly = require(src + 'rules/weekly.js'), st = store(), bank = { byId: new Map(['a','b','c'].map(id => [id,{id}])) };
  const read = (ids, started = 'Monday') => weekly({ week:{}, you:{ started, ids } },st,bank);
  eq(read(['missing']),null);
  const w = read(['a','b','c']); w.answer('a',true,true); w.answer('b',true,false); w.answer('b',true,true);
  const resumed = read(['a','b','c']); eq(resumed.next().id,'c'); resumed.answer('c',false,false); eq(resumed.score(),67);
  const retired = read(['a','c']); eq(retired.next(),undefined); eq(retired.score(),100);
  eq(read(['b'],'Next Monday').next().id,'b');
});

test('a full device warns once and retry writes the entire pending balance', () => {
  const device = store(), write = device.setItem;
  let warnings = 0;
  const game = saves.open(device, Date.now, () => warnings++);
  game.earn(10);
  device.setItem = () => { throw new Error('quota'); };
  game.earn(20); game.earn(30);
  assert.equal(game.retry(), false);
  assert.equal(warnings, 1);
  device.setItem = write;
  assert.ok(game.retry());
  assert.equal(saves.open(device).money, 60);
});
