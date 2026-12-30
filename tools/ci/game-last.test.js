// The last night of Deep Pocket's story (docs/boards/game/FINALE.md, "The last night: Linwood's"), with no page: node --test tools/ci/game-last.test.js
// The Dust (rules/dust.js), who helps and when, how long the night is, and its words (data/finale.js NIGHT).
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), eq = assert.deepEqual, ok = assert.ok, src = '../../src/boards/pocket/';
require(src + 'regions/finale.js'); const F = require(src + 'rules/fight.js'), N = require(src + 'rules/night.js'), D = require(src + 'rules/dust.js'), tonight = require(src + 'rules/tonight.js'), queue = require(src + 'learn/queue.js'), { NIGHT } = require(src + 'data/finale.js'), STAFF = require(src + 'data/staff.js'), { LOOKS } = require(src + 'world/looks.js');
const night = (seed, o) => { const n = N.create({ seed, region: 'finale', staff: [], ...o }); N.go(n, 0); return n; }, dust = s => s.foes[0], rnd = seed => () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
/* a whole night by somebody who's right this often, and plays the first thing they can. each: told every event, and how the hand stands after it's dealt */
function play(n, right, r, each = () => {}) {
  let turns = 0; while (n.stage !== 'over') {
    if (n.stage === 'path') { N.go(n, 0); continue; } if (n.stage === 'camp') { N.camp(n, 'rest'); continue; } eq(n.stage, 'fight'); const s = n.fight; ok(++turns < 90, 'it ends');
    each(F.answer(s, r() < right, r() < .5), s, true); for (let k = 0; k < 25 && !s.over; k++) { if (s.choose) { each(F.choose(s, 0), s); continue; } const i = s.hand.findIndex((c, i) => F.canPlay(s, i)); if (i < 0) break; each(F.play(s, i, 0), s); }
    if (!s.over) each(F.endTurn(s), s); if (s.over) { eq(s.over, 'win', 'there’s nothing down there that hits back'); N.settle(n); }
  } return turns;
}
test('eight layers in two halves with a camp between: every one is cleared once, in order, and everybody helps with theirs, from above first', () => {
  for (let seed = 1; seed <= 24; seed++) {
    const seen = [], n = night(seed); play(n, .7, rnd(seed), ev => ev.forEach(e => { if (e.k === 'dust' && ['above', 'below', 'clear'].includes(e.what)) seen.push(e.what === 'clear' ? e.layer : e.who); })); ok(n.won);
    eq(seen.filter(x => typeof x === 'number'), [0, 1, 2, 3, 4, 5, 6, 7]); eq(seen.filter(x => D.ABOVE.includes(x)), D.ABOVE); eq(seen.filter(x => Object.values(D.BELOW).includes(x)), Object.values(D.BELOW));
    D.ABOVE.forEach((who, l) => { const a = seen.indexOf(who), b = seen.indexOf(l); ok(a < b && (!l || a > seen.indexOf(l - 1)), `${who} is there before layer ${l} is clear`); if (D.BELOW[l]) ok(seen.indexOf(D.BELOW[l]) > a && seen.indexOf(D.BELOW[l]) < b, D.BELOW[l]); });
  }
});
test('it can’t be lost, however many are wrong, and it’s no longer than a night on any other path', () => {
  const mid = right => { const l = Array.from({ length: 60 }, (_, i) => play(night(i + 1), right, rnd(i + 7))).sort((a, b) => a - b); return [l[3], l[30], l[56]]; };
  const none = mid(0), half = mid(.4), most = mid(.9); ok(none[2] <= 45, `nothing right: ${none}`); ok(half[1] >= 14 && half[1] <= 28, `4 in 10 right: ${half}`); ok(most[1] >= 8 && most[1] <= 18, `9 in 10 right: ${most}`); ok(most[1] < half[1]);
});
test('it settles on what can’t be played until a right answer blows it off, and two are always left', () => {
  let most = 0; for (let seed = 1; seed <= 20; seed++) play(night(seed), .3, rnd(seed), (ev, s, dealt) => { if (!dealt || s.over || s.phase !== 'play') return; const x = dust(s).x, on = s.hand.filter(c => x.on.includes(c.u)); most = Math.max(most, on.length); ok(s.hand.length - on.length >= 2 || !on.length); on.forEach(c => ok(!F.canPlay(s, s.hand.indexOf(c)))); }); ok(most >= 2, 'it piles up');
  /* wrong: it stays, and more comes. Right: all there was is gone, and only the last of it is new */
  const s = night(3).fight, n = []; Object.assign(dust(s).x, { came: 1, under: 1 }); dust(s).hp = dust(s).max = 999; for (const ok of [false, false, false, true]) { F.answer(s, ok, false); dust(s).x.turns = 0; n.push(dust(s).x.on.length); F.endTurn(s); } eq(n, [0, 1, 2, 1]);
});
test('Block is what it settles on instead, Numb holds it up in the air, and healing clears some of it', () => {
  const at = f => { const s = night(5).fight; F.answer(s, true, false); Object.assign(dust(s).x, { came: 1, under: 1 }); f(s); const ev = F.endTurn(s); return { m: ev.find(e => e.k === 'foe').move, n: (F.answer(s, true, false), dust(s).x.n) }; };
  const none = at(s => { s.block = 0; dust(s).numb = 0; }), block = at(s => { s.block = 5; }), numb = at(s => { s.block = 0; dust(s).numb = 1; }); eq([none.m.kept, block.m.kept, numb.m.kept], ['', 'block', 'numb']); eq([none.n, block.n, numb.n], [1, 0, 0]);
  const s = night(6).fight; F.answer(s, true, false); const was = dust(s).hp, hp = s.hp; s.energy = 9; s.hand.unshift({ u: 901, id: 'ibuprofen', up: 0 }); const ev = F.play(s, 0, 0); ok(ev.some(e => e.k === 'blow') && dust(s).hp < was, 'it does something here too'); eq(s.hp, hp);
});
test('an answer that counts twice is still one answer in the best run', () => {
  const s = night(4).fight; Object.assign(dust(s).x, { came: 1, two: 1 }); F.answer(s, true, false); eq([s.streak, s.right, s.best], [2, 1, 1]); dust(s).hp = dust(s).max = 999; F.endTurn(s); F.answer(s, true, false); eq([s.streak, s.best], [3, 2]);
});
test('closed in the middle, it’s there as it was', () => {
  const n = night(9), r = rnd(4); for (let k = 0; k < 3; k++) { F.answer(n.fight, r() < .5, false); F.endTurn(n.fight); } const back = tonight.unpack(JSON.parse(JSON.stringify(tonight.pack({ night: n, q: queue.start(), asked: null, given: 0, missed: [] })))).night;
  eq(back.region, 'finale'); eq(dust(back.fight).x, dust(n.fight).x); eq(back.fight.hand, n.fight.hand); eq(F.endTurn(back.fight).map(e => e.k), F.endTurn(n.fight).map(e => e.k), 'and goes on the same way'); 
});
test('its words: everybody who comes has a line, short enough for over a head, and everybody who works here has one at the camp', () => {
  eq(NIGHT.LAYERS.length, D.ABOVE.length); const line = (t, most) => ok(t && t.length <= most && !/["'—]/.test(t), t), who = k => ok(NIGHT.NAMES[k] || NIGHT.FRIENDS[k], k);
  NIGHT.LAYERS.forEach((l, i) => { line(l.above, 80); who(D.ABOVE[i]); if (D.BELOW[i] && l.below) line(l.below, 80); ok(!l.below || D.BELOW[i], `nobody's down there in layer ${i}`); for (const [k, t] of [...l.way || [], ...l.after || []]) { who(k); line(t, 80); } }); NIGHT.DOWN.forEach(([k, t]) => { who(k); line(t, 80); });
  for (const k of D.ABOVE) line(NIGHT.DOES[k], 40); eq(NIGHT.CAMP.map(c => c[0]).slice(1).sort(), Object.keys(STAFF).sort()); NIGHT.CAMP.forEach(c => line(c[1], 110)); NIGHT.FIRE.forEach(t => line(t, 80)); ok(LOOKS.dust.sheet && LOOKS.dust.moves.settle);
});
test('between one part of the end and the next, it says what it’s waiting for, and when it’s now it says nothing', () => {
  const saves = require(src + 'save.js'), E = require(src + 'rules/finale.js'), { TELLS } = require(src + 'rules/talk.js'), M = require(src + 'rules/memory.js'), T0 = Date.UTC(2027, 0, 4, 18), at = d => T0 + d * 864e5, store = {}; let day = 0;
  const a = saves.open({ getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } }, () => at(day)), next = () => E.next(a, at(day)), see = k => E.mark(a, k, at(day)), night = () => a.night({ v: 1, n: a.fights + 1 });
  eq(next(), '', 'nothing, before the story’s told'); for (const r of Object.keys(TELLS)) a.mark(`told:${r}:3:after`); eq([E.due(a, 'evening', at(day)), next()], ['home1', '']); see('home1'); eq(next(), 'Play a night, and see who comes by'); day++; eq([E.due(a, 'day', at(day)), next()], ['mat', '']);
  see('mat'); if (E.due(a, 'evening', at(day)) !== 'home2') eq(next(), 'The mail comes after tonight'); see('home2'); eq([E.due(a, 'evening', at(day)), next()], ['seat', '']); see('seat'); eq(next(), ''); see('last'); eq(next(), ''); see('home3');
  const heard = []; for (let i = 0; i < 90 && !(a.has('door') && next() === 'More story next season'); i++) { const k = E.due(a, 'day', at(day)) || E.due(a, 'evening', at(day)); if (k) { eq(next(), '', k); see(k); heard.push(k); continue; } const w = next(), n = /in (\d) days/.exec(w); ok(w, `day ${day}: waiting, with nothing said`); if (/Sunday/.test(w)) { while (new Date(at(day)).getDay()) day++; } else if (n) day += +n[1]; else if (/tomorrow/.test(w)) day++; eq(!!(E.due(a, 'day', at(day)) || E.due(a, 'evening', at(day))), true, `${w}: and then it’s there`); }
  eq(heard.slice(0, 12), Object.keys(E.LATER)); eq(heard[12], 'tracks', 'and winter’s, the day after'); eq(next(), 'More story next season'); for (const k of Object.values(E.SEASONAL)) a.mark(k); eq(next(), '');
});
