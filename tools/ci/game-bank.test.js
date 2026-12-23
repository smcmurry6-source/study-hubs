// The bank can change under Deep Pocket and nothing breaks (docs/boards/game/LEARNING.md, "Adding questions"): the real bank
// plus 500 made-up questions, 20 cases and a new unit, 30 retired and 50 edited in the middle of a night, old saves, and
// 1,000 nights of play over a few months. Then again with 5,000 questions, where the next one must take under 5 ms.
//   node tools/ci/game-bank.test.js
'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const real = require('../../hubs/boards/content/questions.json'), core = require('../../hubs/boards/content/core.json');
const bankOf = require('../../src/boards/pocket/learn/bank.js'), queue = require('../../src/boards/pocket/learn/queue.js');
const saves = require('../../src/boards/pocket/save.js'), { unitsOf, gaps, REGIONS } = require('../../src/boards/pocket/data/regions.js'), { next: roll } = require('../../src/boards/pocket/rules/rng.js');

const units = core.lectures.map(l => l.id), day = n => new Date(Date.UTC(2026, 11, 23 + n)).toISOString().slice(0, 10);
const made = (i, more = {}) => ({ id: 'zz-' + i, lec: units[i % units.length], type: 'mcq', stem: 'A made-up question ' + i, choices: ['One', 'Two', 'Three', 'Four'].slice(0, 3 + i % 2), answer: i % 3, concept: 'zz-c' + (i >> 1), added: day(0), ...more });
const grow = n => Array.from({ length: n }, (_, i) => made(i));
const cases = Array.from({ length: 20 }, (_, c) => [0, 1, 2].map(k => made(9000 + c * 3 + k, { id: `zz-case-${c}-${k}`, case: 'zz-case-' + c, concept: `zz-case-${c}-${k}` }))).flat();
const newUnit = Array.from({ length: 40 }, (_, i) => made(20000 + i, { lec: 'zz-unit' }));

/* one student: what the hub would know about them, kept the way the hub keeps it */
function student(seed) {
  const s = { seed }, tries = {}, srs = {}, STEP = [1, 3, 7, 14, 30, 60, 120]; let today = day(0);
  const me = {
    random: () => roll(s), tries, srs, setDay(n) { today = day(n); me.n = n; }, n: 0,
    ctx(bank, planned = []) {
      const ready = {}; bank.units.forEach((u, i) => { ready[u] = (i * 7 % 10) / 10; });
      return { bank, today, planned, srs, ready, last: id => id in tries ? tries[id].last : null, newLeft: 4 - Object.keys(srs).filter(id => srs[id].t === today && tries[id].n === 1).length, home: unitsOf('gumwood').concat(gaps(bank.units).homeless), random: me.random };
    },
    answer(id, ok) { const t = tries[id] || (tries[id] = { n: 0 }); t.n++; t.last = ok; const r = srs[id] || (srs[id] = { b: 0 }); r.b = ok ? Math.min(7, r.b + 1) : 0; r.t = today; r.due = day(me.n + (ok ? STEP[r.b - 1] : 1)); },
  };
  return me;
}
/* a night of n questions. mid(k) may swap the bank between questions */
function play(me, bank, n, { night = queue.start(), mid } = {}) {
  const got = []; let missedBack = 0;
  for (let k = 0; k < n; k++) {
    if (mid) bank = mid(k, bank) || bank;
    night = queue.load(JSON.parse(JSON.stringify(night)));                      // as if the page had been closed and opened
    const ctx = me.ctx(bank), p = (k > n / 2 && queue.comeback(night, ctx)) || queue.next(night, ctx);
    assert.ok(p && p.q, 'there is always a question'); assert.equal(bank.byId.get(p.q.id), p.q, 'and it is the bank’s own, as it is now'); assert.ok(bankOf.usable(p.q));
    if (night.asked.includes(p.q.id)) { assert.ok(p.comeback, `${p.q.id} came twice in a night`); assert.ok(got.some(g => g.q.id === p.q.id && !g.ok)); }
    if (p.comeback) missedBack++; queue.asked(night, p); const ok = me.random() < .68; queue.answered(night, p, ok); me.answer(p.q.id, ok); got.push({ ...p, ok });
  }
  return { got, night, missedBack, bank };
}
const rules = got => {
  let run = 0;
  got.forEach((g, i) => { const was = got[i - 1]; run = was && was.q.lec === g.q.lec ? run + 1 : 1; assert.ok(run <= 4, 'no long run from one unit'); if (was && !g.comeback) assert.ok(!(g.q.concept && g.q.concept === was.q.concept), 'never one concept twice running'); });
};

test('every unit has one home, and the bank is all servable', () => {
  assert.deepEqual(gaps(units), { homeless: [], twice: [] }); assert.equal(REGIONS.length, 8);
  const bank = bankOf.make(real); assert.equal(bank.list.length, real.filter(q => q.type === 'mcq').length);
});

test('questions the sheet cannot ask are skipped, never half drawn', () => {
  const odd = [made(1, { type: 'multi' }), made(2, { choices: ['A', 'B'] }), made(3, { choices: ['1', '2', '3', '4', '5', '6'] }), made(4, { answer: 9 }), made(5, { stem: '' }), made(6, { type: 'match', choices: undefined }), null, made(7, { img: 'x' })];
  assert.deepEqual(bankOf.make(odd).list.map(q => q.id), ['zz-7']); assert.equal(bankOf.make(odd, false).list.length, 0, 'no pictures, no picture questions');
  assert.equal(queue.next(queue.start(), student(1).ctx(bankOf.make([]))), null);
});

test('a bank that grows, loses and changes questions in the middle of a night', () => {
  const start = bankOf.make(real), more = [...real, ...grow(500), ...cases, ...newUnit], seen = new Set();
  for (let s = 1; s <= 40; s++) {
    const me = student(s); let gone = null;
    const r = play(me, start, 18, { mid(k, bank) {
      if (k === 6) return bankOf.make(more);
      if (k === 10) { // 30 retired, some of them asked or missed tonight; 50 edited
        const asked = Object.keys(me.tries); gone = new Set([...asked.slice(0, 5), ...more.slice(s * 11, s * 11 + 25).map(q => q.id)]);
        const edit = new Set(more.slice(300, 350).map(q => q.id));
        return bankOf.make(more.filter(q => !gone.has(q.id)).map(q => edit.has(q.id) ? { ...q, stem: q.stem + ' (edited)', choices: [...q.choices].reverse(), answer: q.choices.length - 1 - q.answer } : q));
      }
    } });
    r.got.slice(10).forEach(g => assert.ok(!gone.has(g.q.id), 'a retired question is not asked')); rules(r.got); r.got.forEach(g => seen.add(g.q.id));
    assert.equal(Object.values(me.tries).reduce((n, t) => n + t.n, 0), 18, 'every answer stands');
  }
  assert.ok([...seen].some(id => /^zz-\d/.test(id)), 'the new questions turn up');
});

test('1,000 nights: no repeats, new ones and a unit with no home turn up, reviews come round', () => {
  const bank = bankOf.make([...real, ...grow(500), ...cases, ...newUnit]), met = new Set(), why = {}; let nights = 0, back = 0, extra = 0;
  for (let s = 1; s <= 20; s++) {
    const me = student(s * 97);
    for (let n = 0; n < 50; n++, nights++) {
      me.setDay(n * 2); const r = play(me, bank, 16); rules(r.got); back += r.missedBack; let added = 0;
      r.got.forEach(g => { met.add(g.q.id); why[g.why] = (why[g.why] || 0) + 1; if (g.why === 'added') added++; });
      assert.ok(added <= 2, 'at most two extra new ones a night'); extra += added;
      assert.ok(r.got.filter(g => g.why === 'review').length <= 8, 'reviews are at most half');
    }
  }
  assert.equal(nights, 1000); assert.ok(back > 500, 'misses come back'); assert.ok(extra > 100); assert.ok(why.review > 3000, 'reviews are served: ' + JSON.stringify(why));
  assert.ok([...met].filter(id => id.startsWith('zz-')).length > 100); assert.ok(newUnit.some(q => met.has(q.id)), 'the new unit plays with no home');
});

test('a chosen unit is kept to, a miss comes back as its twin, Today’s set goes first', () => {
  const bank = bankOf.make(real), me = student(5), only = ['pharm', 'anat'];
  const r = play(me, bank, 16, { night: queue.start({ units: only }) }); r.got.forEach(g => assert.ok(only.includes(g.q.lec)));
  const twins = bankOf.make([made(1, { concept: 'x' }), made(2, { concept: 'x' }), made(3), made(4)]), n = queue.start(), m = student(2);
  queue.asked(n, { q: twins.byId.get('zz-1'), why: 'region' }); queue.answered(n, { q: twins.byId.get('zz-1') }, false);
  assert.equal(queue.comeback(n, m.ctx(twins)), null, 'not straight after the miss');
  queue.asked(n, { q: twins.byId.get('zz-3'), why: 'region' }); const c = queue.comeback(n, m.ctx(twins)); assert.equal(c.q.id, 'zz-2');
  queue.asked(n, c); queue.answered(n, c, false); assert.equal(queue.comeback(n, m.ctx(twins)), null, 'once a night');
  // Today's set: open reviews and new ones from it come before others of their kind
  const me2 = student(9), ids = real.slice(0, 3).map(q => q.id); ids.forEach(id => { me2.tries[id] = { n: 1, last: true }; });
  assert.ok(ids.includes(queue.next(queue.start(), me2.ctx(bank, ids)).q.id));
  // chosen units that have all left the bank
  assert.ok(queue.next(queue.start({ units: ['gone'] }), me2.ctx(bank)).q);
});

test('a bank smaller than a night goes round again instead of stopping', () => {
  const bank = bankOf.make(grow(3)), me = student(3), n = queue.start(); for (let i = 0; i < 9; i++) { const p = queue.next(n, me.ctx(bank)); assert.ok(p.q); queue.asked(n, p); me.answer(p.q.id, true); }
});

test('old and broken saves load, and hold no questions', () => {
  for (const raw of [null, 7, 'x', [], {}, { v: 0 }, { v: 1, money: 'lots', rooms: ['steri', 'gone', 'steri', 'constructor'], level: -2 }, { money: 340, rooms: ['xray'], level: 3, seen: ['b-perio-0101'], fights: 4, wins: 2 }]) {
    const s = saves.read(raw); assert.equal(s.v, 1); assert.ok(s.level >= 1 && s.money >= 0); assert.deepEqual(Object.keys(s).sort(), Object.keys(saves.fresh()).sort());
  }
  assert.deepEqual(saves.read({ v: 1, rooms: ['steri', 'gone', 'steri', 'constructor'] }).rooms, ['steri']); assert.equal(saves.read({ money: 340 }).money, 340);
  assert.deepEqual(saves.load({ getItem: () => '{not json' }), saves.fresh());
  for (const raw of [null, 3, { v: 9 }, { v: 1, asked: 'x', misses: [1, 'gone'], count: null }]) assert.ok(queue.next(queue.load(raw), student(4).ctx(bankOf.make(real))).q);
});

test('5,000 questions: the next one in under 5 ms', () => {
  const bank = bankOf.make([...real, ...grow(5000 - real.length)]), me = student(11); assert.ok(bank.list.length >= 4900);
  play(me, bank, 18); me.setDay(3); const ctx = me.ctx(bank), n = queue.start(), took = [];
  for (let i = 0; i < 60; i++) { const t = performance.now(), p = queue.next(n, ctx); took.push(performance.now() - t); queue.asked(n, p); }
  took.sort((a, b) => a - b); assert.ok(took[30] < 5, `took ${took[30].toFixed(2)} ms`);
  for (let i = 0; i < 50; i++) { me.setDay(i); rules(play(me, bank, 16).got); }
});
