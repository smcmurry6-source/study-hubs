// Every rule of Deep Pocket (docs/boards/game/RULES.md), with no page: node --test tools/ci/game-rules.test.js
// The balance targets are at the end, played by the simulated student in tools/pocket/. Each table here names every charm,
// germ, kit, mood and Depth, and fails when one is added without a check.
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), eq = assert.deepEqual, ok = assert.ok;
require('../../src/boards/pocket/regions/gumwood.js');      // who you meet there: its own script brings them
const src = '../../src/boards/pocket/', F = require(src + 'rules/fight.js'), N = require(src + 'rules/night.js'), pathOf = require(src + 'rules/path.js'), { next } = require(src + 'rules/rng.js');
const { DEF, FAMILIES, BAG, say } = require(src + 'data/instruments.js'), CHARMS = require(src + 'data/charms.js'), KITS = require(src + 'data/kits.js'), MOODS = require(src + 'data/moods.js'), DEPTHS = require(src + 'data/depths.js');
const { GERMS, PARTS, FIRST, byRegion } = require(src + 'data/germs.js'), { REGIONS } = require(src + 'data/regions.js'), WORDS = require(src + 'data/words.js'), TRADES = require(src + 'data/encounters.js'), ROOM = require(src + 'data/night-rooms.js');
const P = require('../pocket/player.js'), sim = require('../pocket/sim.js');
const regions = REGIONS.map(r => r.id), keys = Object.keys, clone = x => JSON.parse(JSON.stringify(x));

/* a big quiet germ that does 10 a turn, and a fight already at the instruments with energy to spare */
const DUMMY = { id: 'gingi', hp: 400, tartar: 0, moves: [{ id: 'bite', name: 'Bite', dmg: 10, hits: 1 }] };
const start = (o = {}) => F.create({ seed: 5, foes: [{ ...DUMMY }], ...o });
const ready = (o = {}, right = true, sure = false) => { const s = start(o); F.answer(s, right, sure); s.energy = 20; s.streak = 0; return s; };
let U = 5000; const use = (s, id, up = 0, target) => { s.hand.unshift({ u: ++U, id, up }); return F.play(s, 0, target); };
const real = (id, o = {}) => ({ foes: [{ id, ...o }] }), germ = (id, o = {}, more = {}, right = true) => ready({ ...real(id, o), ...more }, right);
const left = (s, i = 0) => s.foes[i].hp, lost = (s, f) => { const was = s.foes.reduce((n, x) => n + x.hp, 0); f(); return was - s.foes.reduce((n, x) => n + x.hp, 0); };

/* ---------- a turn ---------- */
test('sure and right charges and heals 8, sure and wrong exposes, not sure does neither', () => {
  let s = start({ hp: 30 }); F.answer(s, true, true); eq([s.energy, s.charged, s.exposed, s.hand.length, s.hp], [3, 1, 0, 5, 38]);
  s = start({ hp: 30 }); F.answer(s, true, false); eq([s.energy, s.charged, s.hp], [3, 0, 31]);
  s = start(); F.answer(s, false, true); eq([s.energy, s.exposed, F.intent(s).dmg], [1, 1, 20]); F.endTurn(s); eq([s.exposed, s.hp], [0, 40]);
  s = start(); F.answer(s, false, false); eq([s.energy, s.exposed, F.intent(s).dmg], [1, 0, 10]);
});
test('too quick to have read it: it counts, but it does not charge or heal 8', () => { const s = start({ hp: 30 }); F.answer(s, true, true, { rushed: true }); eq([s.energy, s.charged, s.right, s.streak, s.hp], [3, 0, 1, 1, 31]); });
test('a comeback gives 4 energy and a charge', () => { const s = start(); F.answer(s, true, false, { comeback: true }); eq([s.energy, s.charged], [4, 1]); });
test('each right answer in a row adds 1 to a hit, up to 4, and a miss starts again', () => {
  const s = start(), hits = []; for (let i = 0; i < 6; i++) { F.answer(s, true, false); s.energy = 9; hits.push(lost(s, () => use(s, 'scaler'))); s.hp = 60; F.endTurn(s); } eq(hits, [7, 8, 9, 10, 10, 10]);
  F.answer(s, false, false); eq([s.streak, F.run(s)], [0, 0]);
});
test('Charged doubles the next instrument with a number, whatever it does, once; a Draw keeps it', () => {
  const s = ready(); const charge = () => { s.charged = 1; };
  charge(); use(s, 'mirror'); eq(s.charged, 1); eq(lost(s, () => use(s, 'scaler')), 12); eq(s.charged, 0); eq(lost(s, () => use(s, 'scaler')), 6);
  charge(); s.block = 0; use(s, 'dam'); eq([s.block, s.charged], [16, 0]); charge(); use(s, 'abx'); eq([s.foes[0].dose, s.charged], [12, 0]); charge(); s.hp = 20; use(s, 'ibuprofen'); eq(s.hp, 32);
  charge(); eq(F.words(s, { u: 1, id: 'dam', up: 0 }), 'Block 16.'); { const had = s.sets, crown = { u: 9, id: 'crown', up: 0 }; ok(!/already/.test(F.words(s, crown))); s.sets = [{ u: 8, id: 'crown', up: 0 }]; ok(/already/.test(F.words(s, crown)), 'a second one is no use, and says so'); s.sets = had; }
});
test('tartar soaks a hit first; Block, Numb and Dose; the Dose fades by 2 and does half through tartar', () => {
  let s = ready({ foes: [{ ...DUMMY, tartar: 10 }] }); eq(use(s, 'scaler').find(e => e.k === 'attack').hits[0], { foe: 0, tar: 10, dmg: 1, broke: true, hp: 399, tartar: 0 });
  s = ready(); s.block = 0; use(s, 'dam'); use(s, 'lido'); use(s, 'abx'); eq([s.block, s.foes[0].numb, s.foes[0].dose], [8, 1, 6]);
  const ev = F.endTurn(s); eq(ev.find(e => e.k === 'foe').hits[0].blocked, 5); eq([s.hp, s.foes[0].dose, s.foes[0].hp, s.phase, s.block], [60, 4, 394, 'question', 0]);
  s = ready({ foes: [{ ...DUMMY, tartar: 30 }] }); use(s, 'abx'); eq(lost(s, () => F.endTurn(s)), 3);
  s = ready(); s.foes[0].loose = true; eq(lost(s, () => use(s, 'scaler')), 9); F.endTurn(s); ok(!s.foes[0].loose);
});
test('a boss gets angry at half health; a long fight gets angrier every turn from the seventh', () => {
  let s = germ('cavity'), f = s.foes[0], was = F.intent(s).dmg; F.wound(s, f, Math.ceil(f.max / 2) + 8, []); f.x.plug = 1; use(s, 'mirror'); eq([f.raged, f.anger], [true, 2]); ok(F.intent(s).dmg > was);
  s = start({ hp: 60 }); for (let t = 1; t < 9; t++) { s.hp = 60; eq(F.intent(s).dmg, 10 + 2 * Math.max(0, t - 7), 'turn ' + t); F.answer(s, true, false); F.endTurn(s); }
});
test('what it cannot afford, or none at all, changes nothing; nor does acting out of turn', () => {
  const s = ready(); s.energy = 1; s.hand.unshift({ u: 1, id: 'drill', up: 0 }); const was = JSON.stringify(s); eq(F.play(s, 0), []); eq(F.play(s, 20), []); eq(F.answer(s, true, true), []); eq(JSON.stringify(s), was);
  const q = start(), at = JSON.stringify(q); eq(F.play(q, 0), []); eq(F.endTurn(q), []); eq(JSON.stringify(q), at);
});
test('a hand holds eight', () => { const s = ready(); for (let i = 0; i < 9; i++) use(s, 'mirror', 1); ok(s.hand.length <= 8); });
test('the germ you point at is the one hit', () => { const s = ready({ foes: [{ ...DUMMY }, { ...DUMMY }] }); use(s, 'scaler', 0, 1); eq([left(s, 0), left(s, 1)], [400, 394]); s.foes[1].hp = 1; use(s, 'scaler', 0, 1); use(s, 'scaler'); eq(left(s, 0), 394); });
test('a small germ under a quarter health and an answer you are sure of: it makes friends', () => {
  const s = F.create({ foes: [{ id: 'gingi' }, { id: 'trep' }] }); s.foes[0].hp = 3; const c = clone(s); F.answer(c, true, false); eq(c.friends, []); F.answer(s, true, true); eq([s.friends, s.foes[0].down, s.over], [['gingi'], true, null]);
});

/* ---------- the sixty instruments ---------- */
test('sixty instruments, twelve a family, each complete, in American plain words', () => {
  eq(keys(DEF).length, 60); eq(keys(DEF).filter(id => DEF[id][0].first).length, 25); for (const f of keys(FAMILIES)) eq(keys(DEF).filter(id => DEF[id][0].family === f).length, 12, f);
  for (const [id, both] of Object.entries(DEF)) for (const d of both) { ok(d.name && d.text && d.cost >= 0 && d.cost <= 3 && ['attack', 'skill', 'set'].includes(d.kind) && d.fx.length, id); eq(d.kind === 'attack', d.fx.some(x => x[0] === 'hit'), id); eq(d.kind === 'set', d.fx.some(x => x[0] === 'set'), id); }
  ok(BAG.concat(...keys(KITS).map(k => KITS[k].bag)).every(id => DEF[id])); ok(keys(DEF).every(id => [0, 1].every(up => !/[{}]|undefined|NaN/.test(say(id, up)))));
  for (const id of keys(DEF)) ok(JSON.stringify(DEF[id][0]) !== JSON.stringify(DEF[id][1]), id + ' gets better');
});
test('every instrument does what its words say, plain and upgraded', () => {
  for (const id of keys(DEF)) for (const up of [0, 1]) {
    const s = ready(), f = s.foes[0], c = { u: ++U, id, up }, d = F.def(c); s.last = { u: 1, id: 'scaler', up: 0 }; s.block = 0; s.hp = 30; s.streak = 3; f.numb = 1; f.dose = 4; s.t.played = 1; s.hand = [c, { u: 1, id: 'dam', up: 0 }, { u: 2, id: 'lido', up: 0 }]; s.draw = Array.from({ length: 9 }, (_, i) => ({ u: 100 + i, id: 'dam', up: 0 }));
    const was = clone(s), said = F.words(s, c, n => `<${n}>`), ev = F.play(s, 0), what = `${id}${up ? '+' : ''}: ${said}`, n = re => { const m = said.match(re); return m && +m[1]; };
    ok(!/[{}]|NaN|undefined/.test(said), what); eq(s.energy, was.energy - d.cost, what); ok(JSON.stringify({ ...s, energy: 0, hand: 0 }) !== JSON.stringify({ ...was, energy: 0, hand: 0 }), what);
    const a = ev.find(e => e.k === 'attack' && e.card === id), times = { twice: 2, 'three times': 3, 'five times': 5, 'seven times': 7 }[(said.match(/twice|(three|five|seven) times/) || [])[0]];
    if (d.kind === 'attack') { eq(a.hits[0].dmg, +said.match(/<(\d+)>/)[1], what); if (times && id !== 'diamond') eq(a.hits.length, times, what); }
    if (n(/Block (\d+)/) && !/end of a turn/.test(said)) eq(s.block, n(/Block (\d+)/), what);
    if (/Dose/.test(said) && d.kind === 'skill') { const m = +said.match(/<(\d+)>/)[1]; eq(f.dose, id === 'loading' ? (4 + m) * 2 : 4 + m, what); }
    if (n(/Heal (\d+)/)) eq(s.hp, 30 + n(/Heal (\d+)/), what);
    if (n(/Draw (\d+)/) && id !== 'debridement') eq(s.hand.length, 2 + n(/Draw (\d+)/), what); if (n(/(\d+) more energy next turn/)) eq(s.next.energy, n(/(\d+) more energy next turn/), what);
    if (/^Set\./.test(said)) eq(s.sets.map(x => x.id), [id], what);
  }
});
test('the ones with a trick', () => {
  let s = ready(), f = s.foes[0]; use(s, 'handfile'); eq(lost(s, () => use(s, 'handfile')), 7);      // two different ones don't share it
  s.hand.unshift({ u: 77, id: 'handfile', up: 0 }); const one = lost(s, () => F.play(s, 0)); s.hand.unshift({ u: 77, id: 'handfile', up: 0 }); eq(lost(s, () => F.play(s, 0)), one + 3);
  s = ready({ foes: [{ ...DUMMY, tartar: 2 }] }); use(s, 'scaler'); eq(lost(s, () => use(s, 'sickle')), 14);
  s = ready({ foes: [{ ...DUMMY, tartar: 20 }] }); eq(lost(s, () => use(s, 'planing')), 16); eq(s.foes[0].tartar, 0);
  s = ready(); use(s, 'probe'); ok(s.foes[0].loose); s = ready(); use(s, 'spray'); eq(use(s, 'roundbur').find(e => e.k === 'attack').hits.length, 4); eq(use(s, 'roundbur').find(e => e.k === 'attack').hits.length, 2);
  s = ready(); s.charged = 1; use(s, 'slow'); eq(s.charged, 1); s = ready({ foes: [{ ...DUMMY, tartar: 50 }] }); eq(lost(s, () => use(s, 'light')), 9);
  s = ready(); use(s, 'abx'); use(s, 'abx'); const d = s.foes[0].dose; use(s, 'abx'); eq(s.foes[0].dose, d + 3);
  s = ready({ foes: [{ ...DUMMY, hp: 5 }, { ...DUMMY }], hp: 40 }); use(s, 'implant'); eq([s.max, s.hp, s.grew], [62, 43, 2]);
  s = ready(); use(s, 'bond'); eq(lost(s, () => use(s, 'roundbur')), 20); eq(lost(s, () => use(s, 'roundbur')), 8);
  s = ready(); use(s, 'biteblock'); eq(lost(s, () => F.endTurn(s)), 6); s = ready(); use(s, 'recall'); F.endTurn(s); ok(s.hand.some(c => c.id === 'recall'));
  s = ready(); s.exposed = 1; use(s, 'checkup'); eq(s.exposed, 0); s = ready(); use(s, 'varnish'); s.block = 30; F.endTurn(s); eq(s.block, 20);
  s = ready(); s.foes[0].moves = [{ id: 'x', name: 'X', dmg: 20, hits: 1 }]; use(s, 'nightguard'); eq(F.intent(s).dmg, 10);
  s = ready(); use(s, 'etch'); s.energy = 0; use(s, 'rehab'); eq(s.sets.length, 1); s = ready(); use(s, 'matrix'); s.hand = [{ u: 1, id: 'crown', up: 0 }, { u: 2, id: 'dam', up: 0 }, { u: 3, id: 'mirror', up: 0 }]; F.endTurn(s); eq(s.hand.map(c => c.id), ['crown', 'dam']);
  s = ready(); s.hand = []; use(s, 'explorer'); eq(s.choose.from.length, 3); ok(!F.canPlay(s, 0)); const got = s.choose.from[1]; F.choose(s, 1); eq(s.hand.map(c => c.u), [got.u]);
  s = ready(); s.hand = [{ u: 1, id: 'drill', up: 1 }]; use(s, 'veneer'); F.choose(s, 0); eq(s.hand.map(c => [c.id, c.up, F.cost(s, c)]), [['drill', 1, 2], ['drill', 1, 0]]); F.endTurn(s); eq(s.used.concat(s.pile, s.draw).filter(c => c.id === 'drill' && c.free).length, 0);
  s = ready(); s.hand = []; use(s, 'impression'); F.choose(s, 0); eq([s.hand.length, F.cost(s, s.hand[0])], [1, 0]); s = ready(); s.hand = []; use(s, 'gracey'); eq(s.hand.map(c => [c.id, F.cost(s, c)]), [['curette', 0], ['curette', 0]]);
  s = ready(); use(s, 'scaler'); eq(lost(s, () => use(s, 'bridge')), 6); s = ready(); use(s, 'nitrous'); eq([s.foes[0].numb, s.next.draw], [1, -1]); s = ready(); use(s, 'ibuprofen'); F.endTurn(s); ok(!s.draw.concat(s.hand, s.pile, s.used).some(c => c.id === 'ibuprofen'));
});
test('the ones that stay', () => {
  let s = ready(); use(s, 'quick'); s.t.played = 2; eq(lost(s, () => use(s, 'dam')), 8); s = ready(); use(s, 'steady'); eq(F.cost(s, { id: 'drill' }), 1); use(s, 'drill'); eq(F.cost(s, { id: 'drill' }), 2);
  s = ready(); use(s, 'drip'); F.endTurn(s); eq(s.foes[0].dose, 2); s = ready(); use(s, 'sealant'); F.endTurn(s); eq(s.block, 4); s = ready(); use(s, 'homecare'); s.energy = 2; F.endTurn(s); eq(s.hp, 58);
  s = ready(); use(s, 'composite'); eq(lost(s, () => use(s, 'roundbur')), 12); s = ready(); use(s, 'crown'); s.block = 0; F.endTurn(s); eq(s.hp, 55);
  s = ready(); use(s, 'rehab'); F.endTurn(s); F.answer(s, true, false); eq(s.energy, 4); s = ready(); eq(lost(s, () => use(s, 'postcore')), 8); eq(lost(s, () => use(s, 'composite')), 8);
});

/* ---------- the forty charms ---------- */
const wear = (...charms) => ({ charms });
const CHARM = {
  loupes() { const s = ready(wear('loupes')); s.charged = 1; eq(lost(s, () => use(s, 'scaler')), 15); },
  razor() { const s = ready(wear('razor')); eq(lost(s, () => use(s, 'dam')), 2); },
  bib() { const s = ready(wear('bib')); use(s, 'scaler'); eq(s.block, 3); },
  sparebur() { const s = ready(wear('sparebur')); eq(lost(s, () => use(s, 'roundbur')), 12); s.turn = 2; eq(lost(s, () => use(s, 'roundbur')), 8); },
  pocketmirror() { const s = start(wear('pocketmirror')); F.answer(s, true, false); eq(s.hand.length, 6); },
  scale() { const s = ready(wear('scale')); use(s, 'rinse'); use(s, 'rinse'); eq(s.foes[0].dose, 12); },
  nametag() { eq(shop(['nametag']).remove, 30); },
  kazoo() { const s = start(wear('kazoo')); eq(lost(s, () => F.answer(s, true, false)), 2); },
  papercrown() { const s = ready(wear('papercrown')); eq(lost(s, () => use(s, 'scaler')), 7); s.hp--; eq(lost(s, () => use(s, 'scaler')), 6); },
  bentprobe() { const s = ready({ ...wear('bentprobe'), foes: [{ ...DUMMY, tartar: 5 }] }); const n = s.hand.length; use(s, 'scaler'); eq(s.hand.length, n + 1); },
  gum() { const s = start(wear('gum')); F.answer(s, false, true); eq(F.intent(s).dmg, 15); },
  duck() { const s = ready(wear('duck')); s.hp = 60; F.endTurn(s); eq(s.hp, 55); F.answer(s, false, false); F.endTurn(s); eq(s.hp, 45); },
  cotton() { eq(start(wear('cotton')).block, 6); },
  thermos() { const s = start(wear('thermos')); F.answer(s, true, false); eq(s.energy, 4); F.endTurn(s); F.answer(s, true, false); eq(s.energy, 3); },
  molar() { const s = start({ ...wear('molar'), hp: 30 }); F.answer(s, true, false); eq(s.hp, 32); },
  sticky() { const s = ready(wear('sticky')); F.endTurn(s); eq(s.hand.length, 1); },
  depressor() { ok(F.create({ ...wear('depressor'), foes: [{ id: 'trep' }] }).foes[0].loose); ok(!F.create({ ...wear('depressor'), foes: [{ id: 'calculus' }] }).foes[0].loose); },
  textbook() { const s = start(wear('textbook')); F.answer(s, true, false, { comeback: true }); eq(s.energy, 5); },
  mittens() { eq(rest(['mittens']), 10 + 27); },
  appointment() { eq([F.sees(start(wear('appointment'))), F.sees(start())], [2, 1]); },
  lunchbox() { const n = won('tough', ['lunchbox']); eq(n.hp, 26); },
  stars() { const s = start(wear('stars')); F.answer(s, true, true); F.endTurn(s); eq(s.charged, 1); F.answer(s, false, false); eq(s.charged, 1); },
  change() { const n = N.create({}); n.right = 10; eq(N.pay(n).total, 250); n.charms.push('change'); eq(N.pay(n).total, 275); },
  mints() { const s = ready(wear('mints')); use(s, 'lido'); ok(s.foes[0].loose); },
  beam() { const s = start(wear('beam')); s.streak = 2; eq(lost(s, () => F.answer(s, true, false)), 20); },
  golden() { const s = start(wear('golden')); s.streak = 9; eq(F.run(s), 7); },
  tray() { const s = start(wear('tray')); F.answer(s, true, false); eq([s.hand.length, F.limit(s)], [7, 10]); },
  living() { const s = ready(wear('living')); use(s, 'steady'); F.endTurn(s); eq(s.block, 2); },
  twin() { const s = ready(wear('twin')); s.hand = [{ u: 1, id: 'dam', up: 0 }]; use(s, 'veneer'); F.choose(s, 0); F.endTurn(s); eq(s.draw.concat(s.pile, s.used, s.hand).filter(c => c.u > 5000 || c.u > 1000).filter(c => c.id === 'dam').length, 1); },
  perfect() { const s = ready(wear('perfect')); eq(lost(s, () => use(s, 'scaler')), 9); s.block = 1; eq(lost(s, () => use(s, 'scaler')), 6); },
  coin() { const s = ready({ ...wear('coin'), hp: 5 }); s.hp = 5; F.endTurn(s); eq([s.hp, s.over], [10, null]); F.answer(s, false, false); F.endTurn(s); eq(s.over, 'lose'); },
  collector() { const s = ready(wear('collector', 'cotton', 'duck')); eq(lost(s, () => use(s, 'scaler')), 9); eq(lost(s, () => use(s, 'scaler')), 6); },
  second() { const s = ready(wear('second')); eq(lost(s, () => use(s, 'scaler')), 12); eq(s.used.length, 0); use(s, 'scaler'); eq(s.used.length, 1); },
  glass() { const s = ready(wear('glass')); eq([s.max, s.hp], [50, 50]); s.block = 30; F.endTurn(s); eq(s.block, 20); },
  pager() { let s = start(wear('pager')); F.answer(s, true, false); eq(s.energy, 5); s = start(wear('pager')); F.answer(s, false, false); eq(s.energy, 0); },
  poison() { const s = ready(wear('poison')); use(s, 'abx'); F.endTurn(s); eq(s.foes[0].dose, 5); },
  bonemeal() { const s = ready({ ...wear('bonemeal'), foes: [{ ...DUMMY, hp: 5 }, { ...DUMMY }] }); use(s, 'diamond'); eq(left(s, 1), 387); },
  quiet() { const s = ready(wear('quiet')); s.charged = 1; use(s, 'roundbur'); eq(s.charged, 1); use(s, 'roundbur'); eq(s.charged, 0); },
  twosided() { const s = start(wear('twosided')); F.answer(s, true, false); eq(s.block, 5); },
  owl() { const n = N.create({ story: 3 }), a = N.foes(clone(n), 'boss')[0]; n.charms.push('owl'); n.at = n.path.stops.length - 2; n.way = 0; n.stage = 'path'; N.go(n, N.ways(n)[0]); const f = n.fight.foes[0]; ok(a && Math.abs(f.hp / f.max - .85) < .01); eq(F.sees(n.fight, 0), 0); },
};
/* a night at a stop of a kind, for what happens there */
function stop(kind, o = {}, charms = []) { const n = N.create(o); n.charms = charms; n.path.stops[0] = [{ kind, to: [0] }]; n.earned.tips = 1000; return N.go(n, 0); }
const shop = charms => stop('peddler', {}, charms).shop, rest = (charms, o) => { const n = stop('camp', o, charms); n.hp = 10; return N.camp(n, 'rest').hp; };
function won(kind, charms = [], o = {}) { const n = stop(kind, o, charms); n.hp = n.fight.hp = 20; n.fight.over = 'win'; return N.settle(n); }
test('forty charms, sixteen of them rare', () => { eq([keys(CHARMS).length, keys(CHARMS).filter(k => CHARMS[k].rare).length], [40, 16]); ok(Object.values(CHARMS).every(c => c.name && c.text)); eq(keys(CHARM).sort(), keys(CHARMS).sort()); });
for (const id of keys(CHARM)) test('charm: ' + CHARMS[id].text, CHARM[id]);

/* ---------- the forty-eight germs ---------- */
const round = (s, right = true) => { const ev = F.endTurn(s); if (!s.over) F.answer(s, right, false); return ev; };
const GERM = {
  gingi() { const s = germ('gingi'), seen = []; for (let i = 0; i < 4; i++) { seen.push(F.intent(s).id); s.hp = 60; round(s); } eq(seen, ['bite', 'spit', 'harden', 'chomp']); ok(s.foes[0].tartar > 4); },
  trep() { const s = germ('trep'); eq([lost(s, () => use(s, 'scaler')), lost(s, () => use(s, 'scaler'))], [0, 6]); },
  fuso() { const s = F.create({ foes: [{ id: 'fuso' }, { id: 'trep' }] }); F.answer(s, true, false); F.endTurn(s); eq(s.foes.map(f => f.tartar), [8, 5]); },
  calculus() { const s = germ('calculus'); F.endTurn(s); eq(s.foes[0].tartar, 18); F.answer(s, true, false); F.wound(s, s.foes[0], 18, []); F.endTurn(s); eq(s.foes[0].tartar, 0); },
  redcomplex() { const s = germ('redcomplex'); eq(s.foes.map(f => f.id), ['redcomplex', 'redtrep', 'redtan']); F.wound(s, s.foes[1], 999, []); eq([s.foes[0].anger, s.foes[2].anger], [2, 2]); },
  mutans() { const s = germ('mutans'); s.foes[0].hp = 10; s.block = 40; F.endTurn(s); ok(s.foes[0].hp > 15); eq(s.block, 0); },
  lacto() { const s = germ('lacto'); const a = F.intent(s).dmg; s.turn = 3; eq(F.intent(s).dmg, a + 4); },
  gremlin() { const s = germ('gremlin'); for (let i = 0; i < 3; i++) round(s); eq([s.over, s.stolen], ['win', 45]); const c = germ('gremlin'); round(c); F.wound(c, c.foes[0], 99, []); eq(c.stolen, 0); },
  whitespot() { const s = germ('whitespot'); eq(lost(s, () => use(s, 'scaler')), 3); s.block = 20; eq(lost(s, () => F.endTurn(s)), 20); },
  cavity() { const s = germ('cavity'), f = s.foes[0], a = F.intent(s).dmg; f.tartar = 0; f.hp = Math.floor(f.max / 2) + 1; eq(F.intent(s).dmg, a + 3); eq(lost(s, () => use(s, 'composite')), 10); ok(f.x.plug === 1); },
  wisp() { const s = germ('wisp'); s.hp = 50; use(s, 'scaler'); eq(s.hp, 47); use(s, 'lido'); use(s, 'scaler'); eq(s.hp, 47); },
  faecalis() { const s = germ('faecalis'), f = s.foes[0]; F.wound(s, f, 99, []); eq([f.down, f.hp], [false, 10]); F.wound(s, f, 99, []); ok(f.down); },
  raft() { eq(germ('raft').foes.length, 4); },
  fourthcanal() { const s = germ('fourthcanal'); eq(lost(s, () => use(s, 'scaler')), 3); use(s, 'dam'); eq(lost(s, () => use(s, 'scaler')), 9); },
  lodger() { const s = germ('lodger'), f = s.foes[0]; for (let i = 0; i < 2; i++) { F.wound(s, f, 999, [], { family: 'scaling' }); ok(!f.down); } f.tartar = 0; eq(lost(s, () => use(s, 'scaler')), 3); eq(lost(s, () => use(s, 'light')), 9); F.wound(s, f, 999, []); ok(f.down); },
  screw() { const s = germ('screw'); F.endTurn(s); F.answer(s, true, false); eq(s.hand.length, 4); },
  overbite() { const s = germ('overbite'); ok(F.intent(s).dmg < 3 && F.intent(s, 1).dmg > 15); },
  elastic() { const s = germ('elastic'), n = []; for (let i = 0; i < 4; i++) { n.push(F.intent(s).hits); s.hp = 60; round(s); } ok(n[3] > n[1]); },
  dentures() { const s = germ('dentures'); s.foes[0].tartar = 0; s.block = 50; F.endTurn(s); eq([s.foes[0].tartar, s.block], [41, 0]); },
  bruxa() { const s = germ('bruxa'); s.turn = 6; const a = F.intent(s, 1).dmg; eq(lost(s, () => use(s, 'lido')), 10); eq(F.intent(s, 1).dmg, a - 2); s.block = 99; ok(lost(s, () => F.endTurn(s)) > 0); },
  candida() { const s = germ('candida'); eq(lost(s, () => use(s, 'scaler')), 3); for (let i = 0; i < 3; i++) use(s, 'scaler'); eq(lost(s, () => use(s, 'scaler')), 6); },
  fever() { const s = germ('fever'), a = F.intent(s).dmg; s.hp = 20; ok(F.intent(s).dmg >= a * 2); },
  lacework() { const s = germ('lacework'); eq(F.cost(s, { id: 'crown' }), 3); use(s, 'scaler'); eq(F.cost(s, { id: 'crown' }), 2); },
  crater() { const s = germ('crater'); s.block = 99; const hp = s.hp; eq(lost(s, () => F.endTurn(s)), 13); eq(s.hp, hp - 3); s.turn = 7; F.answer(s, true, false); s.hp = 60; F.endTurn(s); eq(s.over, 'win'); },
  shaggy() { const s = germ('shaggy'), f = s.foes[0]; F.wound(s, f, f.tartar, []); eq(f.anger, -1); F.wound(s, f, f.max / 2, []); eq(f.tartar, 16); },
  echo() { const s = start(real('echo')); eq(F.sees(s), 0); F.answer(s, true, false); eq(F.sees(s), 1); },
  crack() { const s = germ('crack'); F.wound(s, s.foes[0], 26, []); eq(s.foes.map(f => f.id), ['crack', 'half']); },
  bats() { eq(F.intent(germ('bats')).hits, 5); },
  nerve() { const s = germ('nerve'); s.hp = 50; use(s, 'scaler'); eq(s.hp, 50); s.turn = 3; use(s, 'scaler'); eq(s.hp, 46); },
  wisdom() { const s = germ('wisdom'), f = s.foes[0]; f.tartar = 0; F.wound(s, f, 999, []); eq(f.hp, Math.ceil(f.max * .75)); },
  platelets() { const s = germ('platelets'), a = s.foes[0].tartar; round(s); const b = s.foes[0].tartar; F.endTurn(s); ok(b > a && s.foes[0].tartar - b > b - a - 1); },
  mixup() { const s = germ('mixup'); s.foes[0].tartar = 0; use(s, 'abx'); use(s, 'rinse'); s.block = 99; const hp = s.hp; F.endTurn(s); ok(s.hp < hp); const c = germ('mixup'); use(c, 'abx'); c.block = 99; const was = c.hp; F.endTurn(c); eq(c.hp, was); },
  highlow() { const s = germ('highlow'); eq([F.intent(s).dmg, F.intent(s, 1).dmg, F.intent(s, 2).dmg], [15, 2, 15]); },
  gauge() { const s = germ('gauge'), f = s.foes[0]; f.tartar = 0; s.hp = 50; for (let i = 0; i < 3; i++) F.wound(s, f, GERMS.gauge.n, []); eq(s.hp, 38); F.wound(s, f, 2, []); eq(f.x.needle, 0); },
  storm() { const s = germ('storm'), cars = s.foes.filter(f => f.id === 'car').length; ok(cars > 0); s.foes[0].tartar = 0; ok(lost(s, () => F.wound(s, s.foes[0], 20, [])) < 20); const a = F.intent(s, 0, 0).dmg; s.turn = GERMS.storm.n; eq(F.intent(s, 0, 0).dmg, a * 2); F.wound(s, s.foes[0], 999, []); ok(s.foes.every(f => f.down)); },
  toffee() { const s = germ('toffee'); s.draw = []; s.hand = [{ u: 1, id: 'dam', up: 0 }, { u: 2, id: 'scaler', up: 0 }, { u: 3, id: 'lido', up: 0 }]; s.stuck = [1, 2]; s.energy = 1; ok(!F.canPlay(s, 0) && F.canPlay(s, 2)); s.energy = 2; F.play(s, 0); eq([s.energy, s.hand.map(c => c.id), s.block], [0, ['lido'], 8]); },
  ticket() { let hit = 0; for (let i = 0; i < 300; i++) { const s = germ('ticket', {}, { seed: i }); s.foes[0].tartar = 0; hit += lost(s, () => use(s, 'scaler')) === 6; } ok(Math.abs(hit / 300 - GERMS.ticket.n) < .12, hit / 300); },
  firsttooth() { const s = germ('firsttooth'); eq(lost(s, () => use(s, 'light')), 7); eq(lost(s, () => use(s, 'light')), 14); },
  mirrormaze() { const s = germ('mirrormaze', { hp: 500 }), a = F.intent(s, 1).dmg; use(s, 'diamond'); use(s, 'diamond'); round(s); ok(F.intent(s).dmg > a); },
  gumboil() { const s = germ('gumboil', { hp: 500 }), f = s.foes[0], quietly = () => { s.hp = 60; s.block = 999; F.endTurn(s); const hp = s.hp; F.answer(s, true, false); return hp; }; eq([quietly(), f.x.full], [60, 1]); eq([quietly(), f.x.full], [60, 2]); eq([quietly(), f.x.full], [48, 0], 'past any Block'); quietly(); F.wound(s, f, 14, []); eq(f.x.full, 0, 'drained'); eq([quietly(), f.x.full], [60, 0]); },
  groove() { const s = germ('groove'), f = s.foes[0]; f.tartar = 0; F.endTurn(s); eq(f.tartar, 8); F.answer(s, true, false); f.tartar = 0; s.block = 4; F.endTurn(s); eq(f.tartar, 4); F.answer(s, true, false); f.tartar = 0; s.block = 20; F.endTurn(s); eq(f.tartar, 0); },
  brokenfile() { const s = germ('brokenfile'); eq([lost(s, () => use(s, 'scaler')), lost(s, () => use(s, 'scaler'))], [3, 6]); const c = germ('brokenfile'); use(c, 'dam'); eq(lost(c, () => use(c, 'scaler')), 6); },
  highspot() { const s = germ('highspot'), a = F.intent(s, 1).dmg; s.block = 999; round(s); eq(F.intent(s).dmg, a); ok(a > GERMS.highspot.moves[1].dmg); use(s, 'drill'); eq(F.intent(s).dmg, GERMS.highspot.moves[1].dmg); },
  blister() { const s = germ('blister', { hp: 500 }), f = s.foes[0]; eq([lost(s, () => use(s, 'scaler')), lost(s, () => use(s, 'scaler')), lost(s, () => use(s, 'scaler'))], [0, 0, 6]); const back = []; for (let i = 0; i < 3; i++) { s.hp = 60; round(s); back.push(f.x.full); } eq(back, [0, 0, 12]); },
  drysocket() { const s = germ('drysocket'); s.block = 999; const hp = s.hp; F.endTurn(s); eq(s.hp, hp - 3); const c = germ('drysocket'); use(c, 'lido'); c.block = 999; const was = c.hp; F.endTurn(c); eq(c.hp, was); },
  clot() { const s = germ('clot'), f = s.foes[0]; f.tartar = 0; s.energy = 2; F.endTurn(s); eq(f.tartar, 10); F.answer(s, true, false); f.tartar = 0; s.energy = 0; F.endTurn(s); eq(f.tartar, 0); },
  jawbreaker() { const s = germ('jawbreaker'); eq(lost(s, () => use(s, 'diamond')), 12); eq(lost(s, () => use(s, 'scaler')), 6); },
  ringmaster() { const s = germ('ringmaster'), f = s.foes[0]; f.tartar = 0; s.turn = 5; const a = F.intent(s).dmg; s.turn = 1; ok(a > F.intent(s).dmg); F.wound(s, f, f.max * .4, [], { family: 'scaling' }); f.tartar = 0; eq(lost(s, () => use(s, 'scaler')), 4); F.wound(s, f, f.max * .4, []); s.block = 99; const hp = s.hp; ok(lost(s, () => F.endTurn(s)) >= 6); eq(s.hp, hp - 2); },
};
test('forty-eight germs, six a region: three small, two tough, one boss, each whole', () => {
  eq(keys(GERMS).length, 48); eq(keys(GERM).sort(), keys(GERMS).sort()); for (const r of regions) eq(['small', 'tough', 'boss'].map(k => byRegion(r, k).length), [3, 2, 1], r);
  for (const [id, g] of Object.entries({ ...GERMS, ...PARTS })) { if (id === 'dust') continue; ok(g.name && g.hp > 0 && g.moves.length >= 2 && g.moves.every(m => m.id && m.name && m.dmg > 0), id); if (PARTS[id]) continue; ok(g.habit, id); if (g.role === 'small') ok(g.help.text && g.help.n.length === 4, id); if (g.role === 'boss') ok(g.extra, id); }
});
for (const id of keys(GERM)) test(`germ: ${GERMS[id].name}. ${GERMS[id].habit}`, GERM[id]);
test('a region’s two tough germs take turns: one ends each of its first two nights, the other is met on the way, and later ones never put the same one twice running', () => {
  for (const r of regions) {
    const two = byRegion(r, 'tough'), ends = [1, 2].map(story => { const n = N.create({ region: r, story, seed: 3 }), end = N.last(n), way = n.path.stops.map((_, i) => N.tough(n, i)); ok(way.every(id => id !== end && two.includes(id)), r); eq(N.foes(clone(n), 'boss')[0].id, end); return end; }); eq(ends.slice().sort(), two.slice().sort(), r);
    const first = new Set(); for (let seed = 1; seed < 40; seed++) { const n = N.create({ region: r, story: 3, seed, mood: 'fullmoon' }), met = n.path.stops.flatMap((st, i) => st[0].kind === 'tough' ? [N.tough(n, i)] : []); first.add(met[0]); ok(met.every((id, i) => !i || id !== met[i - 1]), r); eq(N.last(n), byRegion(r, 'boss')[0]); } eq(first.size, 2, r);
  }
});
test('a helper says so when it does its bit, and only then; and health lost is counted, not what was blocked', () => {
  const h = (id, o) => ready({ helper: { id, nights: 0 }, ...o }), helps = ev => ev.filter(e => e.k === 'help').map(e => e.id); let s = h('trep'); eq(helps(F.endTurn(s)), ['trep']); s.phase = 'play'; eq(helps(F.endTurn(s)), [], 'the first hit only');
  s = h('gingi'); eq(helps(F.endTurn(s)), []); s.phase = 'play'; eq(helps(F.endTurn(s)), ['gingi'], 'every third turn'); s = h('fuso', {}); s.hand = [{ u: 900, id: 'scaler', up: 0 }, { u: 901, id: 'scaler', up: 0 }]; s.energy = 9; eq([helps(F.play(s, 0)), helps(F.play(s, 0))], [['fuso'], []]); s = ready({}); eq(helps(F.endTurn(s)), []);
  s = ready({}); s.block = 999; F.endTurn(s); eq([s.f.lost, s.f.hurt], [0, 1]); s = ready({}); s.block = 0; const was = s.hp; F.endTurn(s); ok(s.f.lost > 0); eq(s.f.lost, was - s.hp);
});
test('every helper helps, and more the longer it has been around', () => {
  for (const id of keys(GERMS).filter(k => GERMS[k].role === 'small')) { const n = [0, 3, 10, 25].map(nights => F.helped({ helper: { id, nights }, mood: null }, id)); ok(n[0] > 0 && n.every((v, i) => !i || v >= n[i - 1]) && n[3] > n[0], id); }
  const h = (id, o) => ready({ helper: { id, nights: 0 }, ...o }); eq(h('platelets').block, 5); eq(h('mixup').hand.length, 5); let s = h('wisp'); eq(lost(s, () => F.endTurn(s)), 3); s = h('trep'); s.hp = 60; F.endTurn(s); eq(s.hp, 56); s = h('faecalis'); s.hp = 4; F.endTurn(s); eq([s.hp, s.over], [1, null]); eq(ready({ helper: { id: 'platelets', nights: 0 }, mood: 'friends' }).block, 10);
});

/* ---------- kits, moods, Depths, rooms ---------- */
const KIT = {
  student() { const s = start({ kit: 'student' }); F.answer(s, false, false); eq(s.energy, 2); F.endTurn(s); F.answer(s, false, false); eq(s.energy, 1); },
  hygienist() { const s = ready({ kit: 'hygienist' }); use(s, 'dam'); eq(F.cost(s, { id: 'drill' }), 2); use(s, 'dam'); eq(F.cost(s, { id: 'drill' }), 0); use(s, 'drill'); eq(F.cost(s, { id: 'drill' }), 2); },
  prosthodontist() { const s = start({ kit: 'prosthodontist' }); F.answer(s, true, false); const c = s.hand.filter(c => F.def(c).kind === 'set' && c.free); eq([s.hand.length, c.length, F.cost(s, c[0])], [6, 1, 0]); },
  pharmacist() { const s = ready({ kit: 'pharmacist', foes: [{ ...DUMMY, hp: 5 }, { ...DUMMY }] }); s.foes[0].dose = 9; use(s, 'scaler'); eq(s.foes[1].dose, 9); },
  surgeon() { const s = start({ kit: 'surgeon' }); F.answer(s, true, true); s.streak = 0; eq(lost(s, () => use(s, 'scaler')), 18); eq(N.create({ kit: 'surgeon' }).max, 55); },
  guardian() { const s = ready({ kit: 'guardian' }); s.block = 30; F.endTurn(s); eq(s.block, 10); },
};
test('six kits, ten instruments each', () => { eq(keys(KIT).sort(), keys(KITS).sort()); for (const k of keys(KITS)) { eq(KITS[k].bag.length, 10, k); KIT[k](); } });
const MOOD = {
  fog() { const s = start({ mood: 'fog' }); eq(F.sees(s), 0); s.turn = 2; eq(F.sees(s), 1); },
  payday() { const a = N.create({ mood: 'payday' }); a.right = 4; eq(N.pay(a).total, 150); eq(F.intent(start({ mood: 'payday' })).dmg, 12); },
  sugar() { const s = start({ mood: 'sugar' }); eq(F.intent(s).dmg, 13); F.answer(s, true, false); eq(s.energy, 4); },
  lowtide() { for (let i = 0; i < 60; i++) { const k = N.create({ seed: i, mood: 'lowtide' }).path.stops; ok(!k.flat().some(x => x.kind === 'peddler') && k.flat().filter(x => x.kind === 'camp').length === 2); } },
  fullmoon() { ok(N.create({ mood: 'fullmoon' }).path.stops.slice(1).flat().every(x => x.kind !== 'germ')); eq(won('tough', [], { mood: 'fullmoon' }).after.length, 2); },
  tangled() { for (let seed = 0; seed < 60; seed++) { const all = N.create({ seed, mood: 'tangled' }).path.stops.flat(); eq([all.length, all.filter(x => x.kind === 'camp').length], [8, 2]); ok(all.filter(x => ['germ', 'tough'].includes(x.kind)).length >= 3); } },
  echo() { const s = ready({ mood: 'echo' }); eq([lost(s, () => use(s, 'scaler')), lost(s, () => use(s, 'scaler'))], [12, 6]); },
  dry() { eq(rest([], { mood: 'dry' }), 22); eq(start({ mood: 'dry' }).block, 4); },
  visitors() { eq(stop('germ', { mood: 'visitors' }).fight.foes.length, 2); },
  cleaning() { const n = stop('camp', { mood: 'cleaning' }); N.camp(n, 'clean', n.bag[0].u); N.camp(n, 'clean', n.bag[0].u); eq([n.bag.length, n.stage], [9, 'camp']); },
  lantern() { eq(stop('encounter', { mood: 'lantern' }).earned.tips, 1030); },
  sleepy() { const s = ready({ mood: 'sleepy' }), hp = s.hp; F.endTurn(s); eq(s.hp, hp); F.answer(s, false, false); F.endTurn(s); ok(s.hp < hp); },
  windy() { const s = start({ mood: 'windy' }); F.answer(s, true, false); eq([s.hand.length, s.used.length], [5, 1]); },
  friends() { eq(F.helped({ helper: { id: 'gingi', nights: 0 }, mood: 'friends' }, 'gingi'), 8); },
  family() { ok(FAMILIES[N.create({ mood: 'family' }).family]); },
  tartar() { const s = ready({ mood: 'tartar' }); eq(s.foes[0].tartar, 8); s.hp = 20; use(s, 'scaler'); eq(s.hp, 23); },
};
test('sixteen moods', () => { eq(keys(MOODS).length, 16); eq(keys(MOOD).sort(), keys(MOODS).sort()); for (const k of keys(MOOD)) { ok(MOODS[k].name && MOODS[k].text, k); MOOD[k](); } });
test('twelve Depths, each one line harder than the last', () => {
  eq(DEPTHS.length, 12); const at = (d, o) => F.create({ depth: d, ...o }), night = depth => N.create({ depth, seed: 9 });
  eq([at(0).foes[0].max, at(1).foes[0].max], [160, 200]); const tough = d => F.intent(at(d, real('calculus'))).dmg; ok(tough(2) > tough(1) && tough(1) === tough(0)); eq([night(2).max, night(3).max], [60, 45]);
  eq(night(4).path.stops.length, night(3).path.stops.length + 1); eq(at(5, real('cavity')).foes[0].moves.length, 4); eq([rest([], { depth: 5 }), rest([], { depth: 6 })], [10 + 14, 10 + 7]); eq(at(7).foes[0].tartar, 16);
  const s = at(8, { foes: [{ ...DUMMY }] }); F.answer(s, false, true); F.endTurn(s); ok(s.exposed); eq(stop('peddler', { depth: 9 }).shop.remove, 50); const c = at(10, real('cavity')).foes[0]; eq([c.anger, c.raged], [2, true]);
  const toughs = d => { let n = 0; for (let i = 0; i < 40; i++) n += N.create({ depth: d, seed: i }).path.stops.filter(s => s.some(x => x.kind === 'tough')).length; return n; }; ok(toughs(11) > toughs(10)); eq([N.foes(night(11), 'boss').length, N.foes(night(12), 'boss').length], [1, 2]);
  ok(N.pay({ ...N.create({}), right: 10, depth: 12 }).total > N.pay({ ...N.create({}), right: 10 }).total);
});
test('what the practice does for a night', () => {
  const s = rooms => F.create({ rooms }); eq([1, 2, 3].map(l => s({ steri: l }).block), ROOM.steri.block); eq(s(['steri']).block, ROOM.steri.block[0]);
  const x = l => ['gingi', 'calculus', 'cavity'].map(id => F.sees(F.create({ rooms: { xray: l }, ...real(id) }))); eq([x(1), x(2), x(3)], [[1, 2, 1], [2, 2, 1], [2, 2, 2]]);
  const p = ready({ rooms: { pharmacy: 1 } }); use(p, 'abx'); eq(p.foes[0].dose, 7); const h = ready({ rooms: { hygiene: 1 } }); eq(lost(h, () => use(h, 'scaler')), 7);
  const n = rooms => N.create({ rooms }); eq(n({ break: 1 }).max, 60 + ROOM.break.health[0]); eq([1, 2, 3].map(lab => [n({ lab }).stage, n({ lab }).offer.length, n({ lab }).bag.filter(c => c.up).length]), [['pick', 3, 0], ['pick', 3, 1], ['pick', 5, 1]]); eq(n({ kids: 3 }).rolls, 3); eq(n({ garden: 1 }).path.stops.length, n({}).path.stops.length + 1);
  eq([1, 2, 3].map(surgery => { const t = won('tough', [], { rooms: { surgery } }); N.take(t, 0); return t.offer.length; }), [3, 4, 4]);
  const last = (surgery, carried) => { const b = N.create({ carried, rooms: { surgery } }); b.path.stops[0] = [{ kind: 'boss', to: [] }]; N.go(b, 0); b.fight.over = 'win'; return N.settle(b); }; eq([last(2, 'bib').offer, last(3, 'bib').offer, last(3, null).offer], [null, ['bib'], null]);
  const l = N.create({ rooms: { lab: 1 }, solace: true }); N.take(l, null); eq([l.stage, l.offer.length], ['charm', 3]); N.wear(l, 0); eq(l.stage, 'path'); const k = N.create({ rooms: { lab: 3, kids: 1 } }); N.reroll(k); eq([k.offer.length, k.rolls], [5, 0]);
  const h3 = N.create({ rooms: { hygiene: 3 } }), u = h3.bag[0].u; N.polish(h3, u); N.polish(h3, h3.bag[1].u); eq([h3.polish, h3.bag.filter(c => c.up).map(c => c.u)], [0, [u]]);
  for (let seed = 0; seed < 40; seed++) { const g = stop('encounter', { seed, rooms: { garden: 2 } }); ok(g.meeting.from.some(id => TRADES[id].win.charm || TRADES[id].win.instrument), 'something rare from everyone'); }
});
test('a section read in the Library pays for its unit\u2019s right answers, and only those', () => {
  const n = N.create({}); eq(N.studied(n, 'perio').read, null); n.read = { units: ['perio'], pay: 5, sum: 0 }; n.right = 2; const was = N.pay(n).total; N.studied(n, 'perio'); N.studied(n, 'endo'); eq([n.read.sum, N.pay(n).total - was, N.money(n) - n.right * F.PAY.right], [5, 5, 5]);
});

/* ---------- a night ---------- */
test('every path is one way down: five stops and a boss, with two or three fights and two or three quiet ones, a tough germ on it, and a camp for the last quiet stop', () => {
  for (const region of regions) for (let seed = 0; seed < 150; seed++) {
    const { stops } = pathOf.make({ seed }, { region }), kinds = stops.map(st => st[0].kind), fights = kinds.filter(k => ['germ', 'tough'].includes(k)).length; eq(stops.map(st => st.length), Array(6).fill(1), 'nothing to choose'); eq(stops.map(st => st[0].to), [[0], [0], [0], [0], [0], []]);
    eq([kinds.indexOf('boss'), kinds[0], kinds[4], kinds.filter(k => k === 'tough').length], [5, 'germ', 'camp', 1]); ok(fights === 2 || fights === 3, `${fights} fights`);
  }
});
test('a night saved when the path had forks goes on as one path: the way he came, and the first of the ways on', () => {
  const at = (kind, ...to) => ({ kind, to }), old = () => [[at('germ', 0, 1), at('germ', 1)], [at('camp', 0), at('peddler', 1, 2)], [at('germ', 0), at('tough', 1), at('germ', 0)], [at('camp', 0), at('encounter', 0)], [{ kind: 'boss', to: [] }]], kinds = n => n.path.stops.map(st => st.map(s => s.kind).join());
  const n = { at: 1, way: 1, trail: [1, 1], path: { stops: old() } }; pathOf.straight(n); eq([kinds(n), n.way, n.trail], [['germ', 'peddler', 'tough', 'encounter', 'boss'], 0, [0, 0]]); ok(n.path.stops.every((st, i) => st[0].to.length === (i < 4 ? 1 : 0)));
  const top = { at: -1, way: 0, trail: [], path: { stops: old() } }; pathOf.straight(top); eq(kinds(top), ['germ', 'camp', 'germ', 'camp', 'boss']); const was = clone(top); pathOf.straight(top); eq(top, was, 'and one that is straight is left alone');
});
test('the same seed and choices always give the same night, saved at every step or not', () => {
  const run = (seed, cut) => { const real = JSON.stringify, n = P.night({ seed, region: regions[seed % 8], kit: keys(KITS)[seed % 6], depth: seed % 13, mood: keys(MOODS)[seed % 16], helper: { id: 'gingi', nights: 4 }, rooms: { lab: 3, garden: 3 } }, { p: .7 }, cut && { fight(n) { Object.assign(n, clone(n)); } }); return real(n); };
  for (let i = 0; i < 24; i++) eq(run(i, true), run(i, false));
  const go = cut => { let s = F.create({ seed: 42, charms: ['razor'], rooms: ['pharmacy', 'steri'], level: 3 }); for (let t = 0; t < 40 && !s.over; t++) { F.answer(s, t % 3 > 0, t % 2 > 0); if (cut) s = clone(s); for (let i = 0; i < s.hand.length;) if (F.canPlay(s, i)) F.play(s, i); else i++; F.endTurn(s); } return clone(s); }; eq(go(true), go(false));
});
test('after a fight: one of three instruments, and after a tough one a charm', () => {
  let n = won('germ'); eq([n.stage, n.offer.length, new Set(n.offer.map(o => o.id)).size], ['pick', 3, 3]); N.take(n, 0); eq([n.bag.length, n.stage], [11, 'path']); n = won('germ'); N.take(n, null); eq(n.bag.length, 10);
  n = won('tough'); N.take(n, 1); eq([n.stage, n.offer.length], ['charm', 2]); N.wear(n, 0); eq([n.charms.length, n.stage], [1, 'path']); n = won('germ', [], { rooms: { kids: 1 } }); N.reroll(n); eq(n.rolls, 0); const was = clone(n.offer); N.reroll(n); eq(n.offer, was);
});
test('a camp heals 30% or polishes; the peddler sells what you can pay for, and takes one away', () => {
  eq(rest([]), 28); let n = stop('camp'); N.camp(n, 'polish', n.bag[2].u); eq([n.bag[2].up, n.stage], [1, 'path']); n = stop('camp'); N.camp(n, 'polish', 999); eq(n.stage, 'camp');
  n = stop('peddler'); eq(n.shop.goods.map(g => g.what), ['instrument', 'instrument', 'instrument', 'charm', 'charm']); const m = N.money(n); N.buy(n, 0); N.buy(n, 0); eq([n.bag.length, N.money(n)], [11, m - n.shop.goods[0].price]); N.sell(n, n.bag[0].u); N.sell(n, n.bag[0].u); eq(n.bag.length, 10); n.earned.tips = 0; N.buy(n, 3); eq(n.charms, []); N.leave(n); eq(n.stage, 'path');
});
test('someone new at every encounter in a night, with two trades that have been met by then, or three with the Garden', () => {
  const SC = require(src + 'data/scenes.js'), { taught } = require(src + 'data/lessons.js'), seen = new Set(), offers = new Set(); let twice = 0;
  for (let seed = 1; seed <= 250; seed++) for (const [teach, garden] of [[2, 0], [3, 0], [0, 0], [0, 1]]) {
    const n = N.create({ seed, teach, region: 'gumwood', rooms: garden ? { garden: 3 } : {} }), met = [];
    for (let k = 0; k < 40 && n.stage !== 'over'; k++) {
      if (n.stage === 'path') { const w = N.ways(n), st = n.path.stops[n.at + 1]; N.go(n, w.find(i => st[i].kind === 'encounter') ?? w[0]); } else if (n.stage === 'fight') { n.fight.over = 'win'; N.settle(n); } else if (n.stage === 'pick') N.take(n, null); else if (n.stage === 'charm') N.wear(n, null); else if (n.stage === 'camp') N.camp(n, 'rest');
      else { if (n.stage === 'encounter') { const s = SC.scene(n.meeting.scene); eq(s.id, n.meeting.scene); eq(n.meeting.from.length, garden ? s.offers.filter(id => taught(teach, TRADES[id].after || 'path')).length : 2); n.meeting.from.forEach(id => { ok(s.offers.includes(id) && taught(teach, TRADES[id].after || 'path'), `${teach} ${id}`); offers.add(id); }); if (met.includes(s.id)) twice++; met.push(s.id); seen.add(s.id); } N.leave(n); }
    }
    if (teach !== 2) eq(new Set(met).size, met.length, 'nobody twice in a night'); eq(n.met || [], met);
  }
  eq([...seen].sort(), SC.SCENES.gumwood.map(s => s.id).sort()); eq([...offers].sort(), keys(TRADES).sort()); eq(SC.scenes('somewhere new'), SC.SCENES.gumwood);
});
test('every encounter trade does what it says, and one you cannot pay is not taken', () => {
  for (const id of keys(TRADES)) for (const right of [true, false]) {
    const n = stop('encounter'), t = TRADES[id]; n.meeting.from = [id]; n.hp = 30; const was = clone(n); N.meet(n, 0); if (t.ask) { eq(n.meeting.asked, id); N.reply(n, right); eq(n.asked, 1); } if (n.meeting) N.offer(n, n.bag[0].u);
    const w = t.ask && !right ? t.lose : t.win; if (w.heal) eq(n.hp, 30 + w.heal); if (w.money) eq(n.earned.tips, was.earned.tips + w.money); if (w.charm) eq(n.stage, 'charm'); else if (w.instrument) eq([n.stage, n.offer.every(o => o.up)], ['pick', true]); else eq(n.stage, 'path');
    if (w.remove) eq(n.bag.length, 9); if (w.upgrade) eq(n.bag[0].up, 1); if (t.cost && t.cost.health) eq(n.hp, 30 - t.cost.health); if (t.cost && t.cost.money) eq(n.spent, t.cost.money);
  }
  const n = stop('encounter'); n.meeting.from = ['bargain', 'polish']; n.hp = 8; n.earned.tips = 0; n.right = 0; N.meet(n, 0); N.meet(n, 1); eq([n.stage, n.hp], ['encounter', 8]); N.leave(n); eq(n.stage, 'path');
});
test('the regions’ own rules', () => {
  let s = start({ region: 'enamel' }); F.answer(s, true, false); s.block = 12; const snow = F.endTurn(s).find(e => e.k === 'melt'); eq([s.hp, snow.n, snow.block], [60, 2, 10], 'and it says so'); s = start({ region: 'redline' }); F.answer(s, true, false); eq(F.endTurn(s).filter(e => e.k === 'station'), []); F.answer(s, true, false); eq(F.endTurn(s).filter(e => e.k === 'station'), [{ k: 'station', turn: 3 }], 'and it says so'); F.answer(s, true, false); eq(s.energy, 4);
  { const h = start({ region: 'redline', foes: [{ id: 'highlow' }] }), g = start({ region: 'redline', foes: [{ id: 'gauge' }] }); eq([F.hook(h, h.foes[0], 'wear'), F.hook(g, g.foes[0], 'wear')], [1, 0], 'High comes first, and the needle starts at nothing'); g.foes[0].x.needle = 2; h.foes[0].move++; eq([F.hook(h, h.foes[0], 'wear'), F.hook(g, g.foes[0], 'wear')], [0, 2]); }
  { const t = start({ region: 'fair', foes: [{ id: 'ticket' }] }), r = start({ region: 'fair', foes: [{ id: 'ringmaster' }] }), w = s => F.hook(s, s.foes[0], 'wear'); eq([w(t), w(r)], [0, 0], 'the shutter’s down, and it’s the first act'); t.foes[0].x.found = true; for (const k of [1, 2]) { F.wound(r, r.foes[0], r.foes[0].tartar + r.foes[0].max * .36, []); eq(w(r), k, `act ${k + 1}`); } eq(w(t), 1); }
  s = start({ region: 'papilla' }); for (let i = 0; i < 2; i++) { F.answer(s, true, false); F.endTurn(s); } ok(s.hp > 0 && s.turn === 3); s = start({ region: 'echo' }); eq(F.sees(s), 0); s.streak = 3; eq(F.sees(s), 2);
  const n = N.create({ region: 'bridgeworks' }); N.go(n, 0); n.stage = 'path'; ok(N.cable(n)); eq(N.ways(n), [0]); const [, over, to, then] = n.path.stops.map(st => st[0].kind); N.go(n, 1); eq([n.at, n.swapped, ...n.path.stops.slice(1, 4).map(st => st[0].kind), N.cable(n)], [1, true, to, over, then, false], 'over the next stop, which comes after'); { const e = N.create({ region: 'bridgeworks' }); e.stage = 'path'; e.at = e.path.stops.length - 3; ok(!N.cable(e), 'never over the last stop to the boss'); } for (let seed = 0; seed < 9; seed++) { eq(N.create({ seed, region: 'canals' }).path.stops.flat().filter(x => x.side).length, 1); } ok(Array.from({ length: 9 }, (_, seed) => N.create({ seed }).path.stops.flat().some(x => x.bleeding)).filter(Boolean).length > 6);
  const f = N.create({ region: 'fair' }); f.earned.tips = 100; N.bet(f, 0); eq(f.spent, N.STALLS[0].stake); N.bet(f, 0); eq(f.spent, N.STALLS[0].stake, 'one a stop'); f.at++; N.bet(f, 1); eq(f.spent, N.STALLS[0].stake + N.STALLS[1].stake, 'and another at the next'); for (const b of N.STALLS) ok(b.pays * b.odds >= b.stake * .9 && b.pays * b.odds <= b.stake * 1.1, 'a fair game');
});
test('the pay follows right answers, and never loses what they earned', () => {
  const s = F.create(); s.right = 5; s.best = 4; s.over = 'win'; eq(F.pay(s), { lines: [['5 right answers', 125], ['Best run of 4', 40], ['Pocket cleared', 100]], total: 265 });
  const n = N.create({}); n.right = 12; n.best = 6; n.stops = 5; n.won = true; eq(N.pay(n).total, 300 + 60 + 100 + 40); for (const o of [{ teach: 6 }, { region: 'finale' }, { mood: 'lowtide' }]) eq(N.pay({ ...n, ...o }).total, 300 + 60 + 100 + 100, 'with no peddler, the boss pays what it did'); eq(N.pay({ ...n, teach: 7 }).total, 500); n.won = false; n.lost = 5000; eq(N.pay(n).total, 300);
});
test('eight special words, each explained', () => { eq(keys(WORDS).length, 8); ok(Object.values(WORDS).every(w => (w.text || w).length > 10)); });

/* ---------- what a player is told is what happens (the review of 2026-12-30) ---------- */
test('the move that’s shown for the turn after is the one that comes, for every germ, late in a fight and on the Red Line too', () => {
  for (const id of keys(GERMS)) for (const region of [GERMS[id].region, 'redline']) {
    const s = start({ ...real(id, { hp: 9000 }), region, charms: ['loupes'] }), f = s.foes[0]; f.max = 9000;
    for (let t = 1; t < 11 && !f.down && !s.over; t++) {
      s.hp = s.max = 9000; F.answer(s, true, false); s.hand = []; const told = F.intent(s, 1, 0); F.endTurn(s); if (f.down || s.over) break; const now = F.intent(s, 0, 0);
      if (told.more) ok(now.dmg >= told.dmg, `${id} ${region} ${t}`); else eq([told.name, told.dmg, told.hits], [now.name, now.dmg, now.hits], `${id} ${region}, the turn after ${t}`);
    }
  }
});
test('Sleepy: nothing it does on the first turn, whichever germ it is, and nothing on it wears off', () => {
  for (const id of keys(GERMS)) { const s = ready({ ...real(id), mood: 'sleepy' }), f = s.foes[0], hp = s.hp, was = [f.hp, f.tartar]; s.hand = []; s.block = 0; f.numb = 2; F.endTurn(s); eq([s.hp, f.hp, f.tartar, f.numb], [hp, ...was, 2], id); }
});
test('Bridge needs one before it; the free medicine is the first that costs anything', () => {
  let s = ready(); s.last = null; s.hand.unshift({ u: 1, id: 'bridge', up: 0 }); ok(!F.canPlay(s, 0)); use(s, 'scaler'); ok(F.canPlay(s, s.hand.findIndex(c => c.id === 'bridge')));
  s = ready(); s.f.med = 1; s.t.medicine = 0; const at = s.energy; use(s, 'lido', 1); ok(s.f.med, 'one that costs nothing doesn’t use it up'); use(s, 'abx'); eq([s.energy, s.f.med], [at, 0]); use(s, 'abx'); ok(s.energy < at);
});
test('Second chair takes nothing out of a bag that’s nearly empty', () => {
  const s = ready({ charms: ['second'] }); s.draw = []; s.used = []; s.pile = []; s.hand = []; use(s, 'scaler'); eq(s.used.length, 1);
});
test('Loose never takes more of Old Wisdom than one piece; tartar and what goes through it are counted once', () => {
  const s = ready(real('wisdom')), f = s.foes[0], piece = f.max / f.n; f.tartar = 0; f.loose = true; eq(lost(s, () => F.wound(s, f, 900, [])), f.max - Math.ceil((Math.ceil(f.max / piece) - 1) * piece)); const at = f.hp; f.tartar = 20; F.wound(s, f, 900, [], { pierce: 1 }); ok(at - f.hp <= Math.ceil(piece) && f.tartar === 20);
});
test('money never goes under nothing, and only what was bought counts as buying', () => {
  const n = N.create({ seed: 3 }); n.spent = 25; eq(N.money(n), 0); ok(!n.bought); n.earned.tips = 500; n.stage = 'peddler'; n.shop = { remove: 40, goods: [{ what: 'instrument', id: 'abx', up: 0, price: 50 }] }; N.buy(n, 0); ok(n.bought && n.bag.some(c => c.id === 'abx'));
});
test('no charm is offered that nothing tonight can use', () => {
  let twin = 0; for (let seed = 1; seed < 400; seed++) { const n = N.create({ seed, region: 'gumwood', solace: true }), o = n.offer; ok(n.stage === 'charm' && o.length); if (!n.bag.some(c => c.id === 'veneer')) ok(!o.includes('twin'), 'seed ' + seed); else twin++; if (!n.path.stops.flat().some(s => s.kind === 'peddler')) ok(!o.includes('nametag'), 'seed ' + seed); }
});
test('the instrument a job asks for turns up far more often, and isn’t promised', () => {
  const seen = want => { let k = 0; for (let seed = 1; seed < 1500; seed++) { const n = N.create({ seed, region: 'gumwood', want }); N.go(n, N.ways(n)[0]); if (n.stage !== 'fight') continue; n.fight.over = 'win'; N.settle(n); if (n.stage === 'pick' && n.offer.some(c => c.id === 'planing')) k++; } return k; }, plain = seen(null), wanted = seen('planing'); ok(wanted > plain * 2 && plain > 0, `${plain} then ${wanted}`);
});

/* ---------- anything at all ---------- */
test('6,000 fights with anything in the bag: each ends, and no number goes bad', () => {
  const r = { seed: 3 }, pick = a => a[Math.floor(next(r) * a.length)], ids = keys(DEF), small = keys(GERMS).filter(g => GERMS[g].role === 'small');
  for (const g of keys(GERMS)) for (let k = 0; k < 150; k++) {
    const s = F.create({ seed: k, bag: Array.from({ length: 12 }, (_, u) => ({ u, id: pick(ids), up: next(r) < .3 ? 1 : 0 })), kit: pick([null, ...keys(KITS)]), mood: pick([null, ...keys(MOODS)]), charms: [pick(keys(CHARMS)), pick(keys(CHARMS)), pick(keys(CHARMS))], depth: Math.floor(next(r) * 13), region: GERMS[g].region, helper: { id: pick(small), nights: 30 }, foes: [{ id: g }] });
    for (let t = 0; !s.over; t++) {
      ok(t < 60, 'a fight ends: ' + g); F.answer(s, next(r) < .7, next(r) < .5);
      for (let q = 0; q < 40 && !s.over; q++) { if (s.choose) { F.choose(s, Math.floor(next(r) * s.choose.from.length)); continue; } const can = s.hand.map((_, i) => i).filter(i => F.canPlay(s, i)); if (!can.length) break; s.hand.forEach(c => ok(!/NaN|\{|undefined/.test(F.words(s, c)), c.id)); F.play(s, pick(can), Math.floor(next(r) * 4)); }
      F.endTurn(s); for (const f of s.foes) ok([f.hp, f.tartar, f.dose].every(v => Number.isInteger(v) && v >= 0), g); ok(Number.isInteger(s.hp) && s.hp >= 0 && s.hp <= s.max && s.energy >= 0 && Number.isInteger(s.block) && s.hand.length <= 10, g);
    }
  }
});

/* ---------- the targets ---------- */
/* RULES.md's, by the simulated student. SLACK: how far 2,000 nights can stray by chance (about two and a half standard errors).
   What isn't met yet is written there too, and held here where it is, so it can only get better. */
const SLACK = 2.5, NIGHTS = 2000, near = (v, lo, hi, what) => ok(v >= lo - SLACK && v <= hi + SLACK, `${what}: ${v.toFixed(1)}%, wanted ${lo} to ${hi}`);
test('the targets hold', async t => {
  const table = { 0: [[.4, 40, 50], [.55, 62, 72], [.7, 80, 88], [.85, 92, 100]], 6: [[.4, 0, 15], [.55, 30, 40], [.7, 50, 60], [.85, 70, 80]], 12: [[.4, 0, 3], [.55, 8, 15], [.7, 20, 30], [.85, 40, 50]] };
  const cells = keys(table).flatMap(d => table[d].map(c => [+d, ...c])), fams = keys(FAMILIES), kits = keys(KITS), hon = kits.flatMap(kit => [.45, .7].map(p => [kit, p]));
  const jobs = [...cells.map(([depth, p]) => ({ n: NIGHTS, opts: { depth }, who: { p } })), { n: NIGHTS, opts: {}, who: { p: .55, wits: 0, picks: 'sensible' } }, ...fams.map(f => ({ n: 800, opts: { pool: keys(DEF).filter(id => DEF[id][0].family === f) }, who: { p: .6 } })), ...hon.flatMap(([kit, p]) => ['honest', 'always', 'never'].map(sure => ({ n: 1200, opts: { kit }, who: { p, sure } })))];
  const got = await sim.all(jobs), pc = i => sim.pc(got[i]), base = cells.length;
  await t.test('who clears what', () => cells.forEach(([d, p, lo, hi], i) => near(pc(i), lo, hi, `${p * 100}% right at Depth ${d}`)));
  await t.test('every family can win at Depth 0 with 60% right', () => fams.forEach((f, i) => ok(pc(base + 1 + i) > 50, `${f} ${pc(base + 1 + i)}`)));
  await t.test('honesty is never worse than always or never saying it, for every kit', () => hon.forEach(([kit, p], i) => { const [h, a, n] = [0, 1, 2].map(k => pc(base + 1 + fams.length + i * 3 + k)); ok(h >= Math.max(a, n) - SLACK, `${kit} at ${p * 100}%: ${h.toFixed(1)} against ${a.toFixed(1)} and ${n.toFixed(1)}`); }));
  await t.test('no instrument is taken under 5% of the time it is offered', () => { const off = {}, took = {}; got.slice(0, base).forEach(g => { for (const k in g.offered) { off[k] = (off[k] || 0) + g.offered[k]; took[k] = (took[k] || 0) + (g.taken[k] || 0); } }); keys(DEF).forEach(k => ok(took[k] / off[k] >= .05, `${k} ${took[k] / off[k]}`)); });
  await t.test('a night is 14 to 18 questions in the middle (not yet in 90% of nights)', () => { const a = got[2].asked, half = sim.at(a, .5); ok(half >= 14 && half <= 18, half); ok(a.filter(x => x >= 14 && x <= 18).length / a.length > .5); ok(sim.at(a, .95) <= 24); });
  // two differences, so twice the luck: 8,000 nights each (within about a point and a half)
  await t.test('knowing more helps about as much as playing well (not yet more)', async () => { const [less, more, plain] = (await sim.all([{ p: .55 }, { p: .7 }, { p: .55, wits: 0, picks: 'sensible' }].map(who => ({ n: 8000, opts: {}, who })))).map(sim.pc), know = more - less, wits = less - plain; ok(know > 12 && know > wits - 5, `${know.toFixed(1)} against ${wits.toFixed(1)}`); });
});
test('how hard it is: the same night with germs that take more or fewer questions, and pay that goes the other way', () => {
  const B = require(src + 'data/balance.js'), first = mode => { const n = N.create({ seed: 9, mode }); N.go(n, N.ways(n)[0]); return n; }, plain = first(null), hp = n => n.fight.foes.reduce((a, f) => a + f.hp, 0);
  for (const odd of ['normal', 'wild', undefined]) eq(first(odd), plain, 'a night with no such line is the night it always was');
  for (const [k, M] of Object.entries(B.mode)) { const n = first(k); eq([n.mode, n.fight.foes.map(f => f.id)], [k, plain.fight.foes.map(f => f.id)]); ok(M.hp < 1 === hp(n) < hp(plain), k); ok(M.pay > 1 === M.hp < 1, `${k}: easier pays more`); }
  const cleared = mode => { const n = first(mode); n.fight.over = 'win'; n.fight.right = 6; N.settle(n); return n; }, paid = Object.fromEntries(['easy', null, 'hard', 'super'].map(k => [k, N.pay(cleared(k)).total])); ok(paid.easy > paid.null && paid.null > paid.hard && paid.hard > paid.super, JSON.stringify(paid));
  ok(N.pay(cleared('super')).lines.some(l => /Super hard pays less/.test(l[0]))); ok(!N.pay(cleared(null)).lines.some(l => /pays (more|less)/.test(l[0])));
});
test('honesty pays with every charm, no pair runs away, and the practice adds only so much', async () => {
  const c = keys(CHARMS), n = 480, best = [['loupes', 'coin'], ['razor', 'beam'], ['bib', 'coin'], ['textbook', 'living'], ['molar', 'beam']], rooms = l => Object.fromEntries(keys(ROOM).map(k => [k, l]));
  const got = await sim.all([...c.flatMap(id => ['honest', 'always', 'never'].map(sure => ({ n, opts: { wear: [id] }, who: { p: .6, sure } }))), ...best.map(wear => ({ n, opts: { depth: 6, wear }, who: { p: .7 } })), { n: 3 * NIGHTS, opts: {}, who: { p: .6 } }, { n: 3 * NIGHTS, opts: { rooms: rooms(1) }, who: { p: .6 } }, { n: 3 * NIGHTS, opts: { rooms: rooms(3) }, who: { p: .6 } }, { n: 3 * NIGHTS, opts: { staff: ['kit', 'amara', 'theo', 'ines', 'wes'] }, who: { p: .6 } }]), pc = i => sim.pc(got[i]);
  c.forEach((id, i) => ok(pc(i * 3) >= Math.max(pc(i * 3 + 1), pc(i * 3 + 2)) - 5, `${id}: ${[0, 1, 2].map(k => pc(i * 3 + k).toFixed(1))}`)); best.forEach((p, i) => ok(pc(c.length * 3 + i) < 97, p.join(' and '))); const at = c.length * 3 + best.length; ok(pc(at + 1) - pc(at) < 8 + SLACK, `rooms add ${pc(at + 1) - pc(at)}`); ok(pc(at + 2) - pc(at) < 16 + SLACK, `finished rooms add ${pc(at + 2) - pc(at)} (CLINIC.md)`); ok(pc(at + 3) - pc(at) > 3 - SLACK && pc(at + 3) - pc(at) < 13 + SLACK, `the staff add ${pc(at + 3) - pc(at)}, without Rosa, who only lets you choose (CLINIC.md)`);
});
test('the first night: a new student at 70% wins most of the time, and it gets harder', () => {
  const win = (p, level) => { let w = 0; for (let i = 0; i < 300; i++) w += P.fight(F.create({ seed: i + 1, level, charms: [['loupes', 'razor', 'beam'][i % 3]] }), { seed: i * 31 + 7 }, { p }).over === 'win'; return w / 3; };
  eq([F.create().foes[0].name, F.create().foes[0].max], [FIRST.name, 160]); const a = win(.7, 1); ok(a > 80 && a < 95, a); ok(win(.45, 1) < a - 20); ok(win(.7, 3) < a - 5);
});
