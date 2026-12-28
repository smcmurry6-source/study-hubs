'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const { start, receipt } = require('../../src/boards/pocket/night-rewards');
const session = 'fa0c243d-f027-4e2e-ad7d-a924634c5618';
test('A private night carries its session across reloads and finishes without a public score', async () => {
  const night = {}, calls = [], hub = {
    startSession: async (...args) => { calls.push(args); return session; },
    finishSession: async (...args) => { calls.push(args); return { ok: true, xp: 50, game: 100 }; }
  };
  const saved = await new Promise(resolve => start(night, hub, () => resolve(structuredClone(night)), 1000));
  assert.equal(saved.session, session);
  const finish = start(saved, hub, () => {}, 30000);
  assert.equal(receipt(await finish()), 'Arcade bonus · +150 XP · +125 crowns');
  assert.deepEqual(calls, [['arcade', 'deep-pocket'], [session, null, null, { kind: 'arcade', game: 'deep-pocket' }]]);
});
test('An expired night starts over, a delayed start can finish, only study XP doubles', async () => {
  const night = { session, started: 1 };
  const hub = { startSession: async () => 'new', finishSession: async id => ({ ok: id === 'new', xp: 100, mult: 2 }) };
  assert.equal(receipt(await start(night, hub, () => {}, 21600001)()), 'Arcade bonus · +100 XP · +25 crowns');
});
test('No phantom bonus on retries, later nights or an offline device', async () => {
  for (const r of [null, { ok: false }, { ok: true, repeat: true }, { ok: true, held: true }, { ok: true, xp: 0, game: 0 }]) assert.equal(receipt(r), '');
  assert.equal(await start({}, undefined, () => {})(), null);
});
