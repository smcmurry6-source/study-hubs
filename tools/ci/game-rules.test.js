// The rules of a Deep Pocket fight (src/boards/pocket/rules/), with no page: node tools/ci/game-rules.test.js
// DP-02 brings the whole of docs/boards/game/RULES.md and its targets here; this holds what the first fight does.
'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const F = require('../../src/boards/pocket/rules/fight.js'), { INSTRUMENTS } = require('../../src/boards/pocket/data/instruments.js'), { next } = require('../../src/boards/pocket/rules/rng.js');
const at = (s, id) => { s.hand[0] = id; return 0; };

test('sure and right charges, sure and wrong exposes, not sure does neither', () => {
  let s = F.create(); F.answer(s, true, true); assert.deepEqual([s.energy, s.charged, s.exposed, s.hand.length], [3, true, false, 5]);
  s = F.create(); F.answer(s, true, false); assert.deepEqual([s.energy, s.charged], [3, false]);
  s = F.create(); const bite = F.intent(s).dmg; F.answer(s, false, true); assert.deepEqual([s.energy, s.exposed, F.intent(s).dmg], [1, true, bite * 2]);
  s = F.create(); F.answer(s, false, false); assert.deepEqual([s.energy, s.exposed], [1, false]);
});
test('too quick to have read it: it counts, but it does not charge', () => { const s = F.create(); F.answer(s, true, true, { rushed: true }); assert.deepEqual([s.energy, s.charged, s.right, s.streak], [3, false, 1, 1]); });
test('a comeback gives 4 energy and a charge', () => { const s = F.create(); F.answer(s, true, false, { comeback: true }); assert.deepEqual([s.energy, s.charged], [4, true]); });
test('the scaler does double to tartar, then the rest to health', () => { const s = F.create(); F.answer(s, true, false); const e = F.play(s, at(s, 'scaler'))[0].hits[0]; assert.deepEqual([e.tar, e.dmg, s.foe.tartar], [10, 1, 0]); });
test('block, numb and the dose', () => {
  const s = F.create(); F.answer(s, true, false); F.play(s, at(s, 'dam')); F.play(s, at(s, 'lido')); F.play(s, at(s, 'abx')); assert.deepEqual([s.block, s.foe.numb, s.foe.dose, s.energy], [8, true, 6, 0]);
  const ev = F.endTurn(s), foe = ev.find(e => e.k === 'foe'); assert.equal(foe.hits[0].blocked, 5); assert.equal(s.hp, 55); assert.equal(s.foe.dose, 4); assert.equal(s.phase, 'question');
});
test('a card it cannot afford, or none at all, changes nothing', () => { const s = F.create(); F.answer(s, false, false); at(s, 'drill'); const was = JSON.stringify(s); assert.deepEqual(F.play(s, 0), []); assert.deepEqual(F.play(s, 20), []); assert.equal(JSON.stringify(s), was); });
test('the same seed and choices always give the same fight, saved or not', () => {
  const run = cut => { let s = F.create({ seed: 42, relic: 'floss', rooms: ['pharmacy', 'steri'], level: 3 }); for (let t = 0; t < 40 && !s.over; t++) { F.answer(s, t % 3 > 0, t % 2 > 0); if (cut) s = JSON.parse(JSON.stringify(s)); for (let i = 0; i < s.hand.length;) if (F.canPlay(s, i)) F.play(s, i); else i++; F.endTurn(s); } return s; };
  assert.deepEqual(run(true), run(false));
});
test('5,000 fights: every one ends, the better student wins more, and the pay follows right answers', () => {
  const r = { seed: 7 }, win = {};
  for (const skill of [.45, .85]) { let w = 0; for (let g = 0; g < 2500; g++) {
    const s = F.create({ seed: g, relic: ['loupes', 'light', 'floss'][g % 3], level: 1 + g % 4 }); let t = 0;
    while (!s.over) { assert.ok(++t < 200, 'a fight ends'); F.answer(s, next(r) < skill, next(r) < .5); for (let k = 0; k < 30 && !s.over; k++) { const can = s.hand.map((_, i) => i).filter(i => F.canPlay(s, i)); if (!can.length) break; F.play(s, can[Math.floor(next(r) * can.length)]); }
      F.endTurn(s); assert.ok(s.hp >= 0 && s.hp <= s.max && s.foe.hp >= 0 && s.energy >= 0 && s.hand.length <= 8 && s.foe.tartar >= 0); }
    if (s.over === 'win') w++; assert.ok(F.pay(s).total >= s.right * 30);
  } win[skill] = w / 2500; }
  assert.ok(win[.85] > win[.45] + .2, JSON.stringify(win));
});
test('every instrument says what it does', () => { for (const [k, c] of Object.entries(INSTRUMENTS)) assert.ok(c.name && c.text && c.cost >= 0 && ['attack', 'skill'].includes(c.kind), k); });
