/* The game's sound before its script has come (src/boards/pocket/sound/later.js): node --test tools/ci/game-sound.test.js */
'use strict';
const { test } = require('node:test'), assert = require('node:assert/strict'), later = require('../../src/boards/pocket/sound/later.js');
const turn = () => new Promise(r => setImmediate(r)), kinds = ['start', 'set', 'song', 'radio', 'air', 'heat', 'streak', 'asking', 'feel', 'place', 'mood', 'grown', 'volume', 'play', 'duck', 'end', 'close'];
const made = () => { const said = []; return { said, player: how => ({ how, doing: 'on', state: { real: true }, ...Object.fromEntries(kinds.map(k => [k, (...a) => { said.push([k, ...a]); }])) }) }; };
test.beforeEach(() => { global.window = { AudioContext: function () {}, fetch() {} }; });
test.after(() => { delete global.window; });

test('what was asked for before it came is told once, the last of each, in order; an effect is let go', async () => {
  const { said, player } = made(); let come; const s = later({ on: true, get: () => new Promise(r => { come = () => r(player); }) }); assert.equal(s.here, true); assert.equal(s.doing, 'loading'); assert.equal(s.state.ctx, null);
  s.song('day'); s.volume('music', .2); s.volume('effects', .3); s.start(); s.play('tap'); s.song('gumwood', 2); s.heat(1); s.volume('music', .4); assert.deepEqual(said, []);
  come(); await turn(); const first = [['volume', 'effects', .3], ['song', 'gumwood', 2], ['heat', 1], ['volume', 'music', .4]]; assert.deepEqual(said, first); s.play('tap', 1); s.end(true); assert.deepEqual(said.slice(first.length), [['play', 'tap', 1], ['end', true]]); assert.deepEqual([s.doing, s.state], ['on', { real: true }]);
});
test('it doesn’t come: it says so, asks again, and a game that was closed makes no player', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] }); const { said, player } = made(); let tries = 0; const s = later({ on: true, get: () => ++tries < 2 ? Promise.reject(new Error('offline')) : Promise.resolve(player) }); s.song('day'); await turn(); assert.equal(s.doing, 'lost'); s.set(false); assert.equal(s.doing, 'off');
  t.mock.timers.tick(15000); await turn(); assert.deepEqual([tries, said], [2, [['song', 'day']]]);
  const b = made(); let come; const gone = later({ on: true, get: () => new Promise(r => { come = () => r(() => { throw new Error('made after it was closed'); }); }) }); gone.song('day'); gone.close(); come(); await turn(); gone.song('night'); assert.deepEqual(b.said, []);
});
test('later.js has everything the player has', () => {
  const src = require('node:fs').readFileSync(require.resolve('../../src/boards/pocket/sound/player.js'), 'utf8').split('\n  return {\n').pop(), s = later({ on: true, get: () => new Promise(() => {}) });
  for (const k of [...kinds, 'here', 'doing', 'state']) { assert.ok(k in s, k); assert.match(src, new RegExp(`\\b${k}\\b`)); }
});

test('a delayed player gets consent but starts only on a fresh gesture', async () => {
  for (const on of [true, false]) {
    const { said, player } = made();
    let consent;
    const s = later({ on: false, get: async () => how => { consent = how.on; return player(how); } });
    s.set(true); s.start(); if (!on) s.set(false);
    await turn();
    assert.equal(consent, on);
    assert.deepEqual(said, []);
  }
});
