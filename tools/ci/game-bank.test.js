// The bank can change under Deep Pocket and nothing breaks (docs/boards/game/LEARNING.md, "Adding questions"): the real bank
// plus 500 made-up questions, 20 cases and a new unit, 30 retired and 50 edited in the middle of a night, and
// 1,000 nights and days of play over a few months. Then again with 5,000 questions, where the next one must take under 5 ms.
//   node tools/ci/game-bank.test.js
'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const real = require('../../hubs/boards/content/questions.json'), core = require('../../hubs/boards/content/core.json');
const bankOf = require('../../src/boards/pocket/learn/bank.js'), queue = require('../../src/boards/pocket/learn/queue.js'), visits = require('../../src/boards/pocket/learn/cases.js');
const { unitsOf, gaps, REGIONS } = require('../../src/boards/pocket/data/regions.js'), { next: roll } = require('../../src/boards/pocket/rules/rng.js');

const units = core.lectures.map(l => l.id), day = n => new Date(Date.UTC(2026, 11, 23 + n)).toISOString().slice(0, 10);
const made = (i, more = {}) => ({ id: 'zz-' + i, lec: units[i % units.length], type: 'mcq', stem: 'A made-up question ' + i, choices: ['One', 'Two', 'Three', 'Four'].slice(0, 3 + i % 2), answer: i % 3, concept: 'zz-c' + (i >> 1), added: day(0), ...more });
const grow = n => Array.from({ length: n }, (_, i) => made(i));
const cases = Array.from({ length: 20 }, (_, c) => [0, 1, 2].map(k => made(9000 + c * 3 + k, { id: `zz-case-${c}-${k}`, case: 'zz-case-' + c, concept: `zz-case-${c}-${k}` }))).flat();
const boxes = Array.from({ length: 20 }, (_, c) => ({ id: 'zz-case-' + c, units: [units[c % units.length]], box: [['Patient', `Female, ${20 + c} years old`], ['Chief complaint', '“It hurts.”']], items: [0, 1, 2].map(k => `zz-case-${c}-${k}`), added: day(0) }));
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

test('a miss never comes back as a fifth in a row from one unit, even as a question from another unit on the same concept', () => {
  const [a, b] = units, q = (id, lec, concept) => made(1, { id, lec, concept }), bank = bankOf.make([q('miss', a, 'same'), q('twin', b, 'same'), ...[1, 2, 3, 4].map(i => q('run-' + i, b, 'run-' + i))]), night = queue.start();
  const ask = id => queue.asked(night, { q: bank.byId.get(id), why: 'region' }); ask('miss'); queue.answered(night, { q: bank.byId.get('miss') }, false); ['run-1', 'run-2', 'run-3', 'run-4'].forEach(ask);
  assert.equal(queue.comeback(night, student(1).ctx(bank)).q.id, 'miss', 'the twin would be the fifth, so the missed one itself comes'); night.run = 3;
  assert.equal(queue.comeback(night, student(1).ctx(bank)).q.id, 'twin', 'with room left, its twin comes');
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

/* one visit, saved and loaded again before every question, as if the page were closed each time. mid(k) may swap the bank */
function see(me, all, bank, c, right, { mid } = {}) {
  let v = visits.visit(c, { seed: c.id + me.n, name: 'Ruth' }), here = () => ({ ...me.ctx(bank), cases: visits.cases(all, bank) }), n = 0; const said = [];
  for (; ; n++) { assert.ok(n < 20); if (mid) bank = mid(n, bank) || bank; const ctx = here(); v = visits.load(JSON.parse(JSON.stringify(v)), ctx); if (!v) return { v, said, bank }; const x = visits.next(v, ctx); if (!x) break; assert.equal(bank.byId.get(x.q.id), x.q, 'the question as it is now'); assert.equal(v.end, null); const ok = right(n); visits.answer(v, x.q, { pick: ok ? x.q.answer : (x.q.answer + 1) % x.q.choices.length, sure: true, shown: null }); said.push([x.q.id, ok]); }
  const rows = visits.finish(v, here(), 'letter'); rows.forEach(r => me.answer(r.q.id, r.ok)); return { v, rows, said, bank };
}
test('the rooms bring more patients in, and their visits pay more', () => {
  const at = l => visits.perDay({ op: 1, wait: 1, ...l }), pays = l => Object.values(visits.rates({ op: 1, wait: 1, ...l })); assert.deepEqual([at({}), at({ wait: 2 }), at({ op2: 1 }), at({ wait: 3, op2: 3 })], [2, 3, 3, 6]); assert.deepEqual([pays({}), pays({ op: 2 }), pays({ op: 3, op2: 2 }), pays({ op: 3, op2: 3 })], [[25, 60], [30, 60], [35, 60], [44, 75]]);
  const bank = bankOf.make(cases), ctx = { ...student(6).ctx(bank), cases: visits.cases(boxes, bank) }, d = visits.day(null, ctx); assert.equal(d.ids.length, 2); const more = visits.day(d, ctx, { perDay: 3 }); assert.deepEqual([more.ids.length, more.ids.slice(0, 2)], [3, d.ids], 'a room built today brings someone in today');
  const c = ctx.cases[0], v = visits.visit(c, { seed: 'x', name: 'Ruth' }); c.items.forEach(q => visits.answer(v, q, { pick: q.answer, sure: true, shown: null })); visits.finish(v, ctx, null, visits.rates({ op: 2, op2: 3 })); assert.deepEqual([v.end.each, v.end.pay], [38, c.items.length * 38 + 75]); assert.equal(visits.load(JSON.parse(JSON.stringify(v)), ctx).end.each, 38);
});
test('1,000 days: two patients a day, the same all day, with new cases, the ones sent on and the ones from months ago', () => {
  const bank = bankOf.make([...real, ...cases]), all = [...core.cases, ...boxes]; let days = 0, seen = 0, back = 0, again = 0; const met = new Set();
  for (let s = 1; s <= 5; s++) {
    const me = student(s * 31), last = new Map(); let saved = null;
    for (let n = 0; n < 200; n++, days++) {
      me.setDay(n); const ctx = () => ({ ...me.ctx(bank), cases: visits.cases(all, bank) }); let d = visits.day(saved, ctx()); assert.equal(d.ids.length, 2); assert.equal(new Set(d.ids).size, 2);
      assert.deepEqual(visits.day(null, ctx()), d, 'any device works out the same day'); const stood = new Map(ctx().cases.map(c => [c.id, visits.stands(c, ctx()).right])); if (n % 5 === 0) play(me, bank, 6);
      for (const id of d.ids.slice()) {
        d = visits.day(JSON.parse(JSON.stringify(d)), ctx()); if (!visits.waiting(d, ctx()).some(c => c.id === id)) continue; const c = ctx().cases.find(c => c.id === id), was = last.get(id);
        if (was) { const gap = n - was.n; if (stood.get(id) >= visits.PASS) {      // by the record the day was picked from, which that day's night can change since
          assert.ok(gap > 14, `${id} came back after ${gap} days`); again++; } else { assert.ok(gap >= visits.AGAIN, `${id}, sent on, was back after ${gap}`); back++; } }
        const { v, rows } = see(me, all, bank, c, () => me.random() < .7); assert.equal(rows.length, c.items.length); assert.equal(v.end.pay, v.end.right * 25 + (v.end.well ? 60 : 0)); assert.equal(v.end.well, v.end.right / v.end.of >= .6); assert.equal(v.end.gift, v.end.well ? 'letter' : null);
        d.seen.push(id); last.set(id, { n }); met.add(id); seen++; assert.ok(!visits.waiting(d, ctx()).some(c => c.id === id), 'and they go home');
      }
      saved = d;
    }
    assert.ok(boxes.filter(b => last.has(b.id)).length > 15, 'new cases come in');
  }
  assert.equal(days, 1000); assert.ok(seen > 1900, `${seen} visits`); assert.ok(back > 50, `${back} came back after being sent on`); assert.ok(again > 50, `${again} came back months later`); assert.equal(met.size, all.length, 'every case comes in');
});
test('a case comes back after 60 days, or 3 when it was sent on, and one done in the Question Bank today isn’t waiting', () => {
  const some = boxes.slice(0, 1), old = Array.from({ length: 6 }, (_, i) => ({ ...boxes[i + 1], added: '' })), bank = bankOf.make(cases), all = [...some, ...old], me = student(8), c = some[0]; const order = () => { const ctx = { ...me.ctx(bank), cases: visits.cases(all, bank) }; return { ctx, first: visits.day(null, ctx, { perDay: 1 }).ids[0] }; };
  me.setDay(0); see(me, all, bank, visits.cases(all, bank)[0], () => true); for (const n of [1, 30, 59]) { me.setDay(n); assert.notEqual(order().first, c.id, `day ${n}`); } me.setDay(60); assert.equal(order().first, c.id);
  me.setDay(60); see(me, all, bank, visits.cases(all, bank)[0], () => false); me.setDay(62); assert.notEqual(order().first, c.id); me.setDay(63); assert.equal(order().first, c.id, 'back after three days');
  const { ctx } = order(), d = visits.day(null, ctx); c.items.forEach(id => me.answer(id, true)); assert.ok(!visits.waiting(d, { ...me.ctx(bank), cases: ctx.cases }).some(x => x.id === c.id));
  let more = d, k = d.ids.length; while ((d.next = visits.more(more, ctx))) { more = d.next; assert.equal(more.ids.length, ++k); } assert.equal(k, all.length, 'as many as you want, until there’s nobody left');
});
test('a case that loses, gains or changes questions in the middle of a visit goes on with what it has', () => {
  const all = boxes.slice(0, 3), list = cases, bank = bankOf.make(list), me = () => student(4), c = visits.cases(all, bank)[0], [a, b, d] = c.items.map(q => q.id), without = (...ids) => bankOf.make(list.filter(q => !ids.includes(q.id)));
  let r = see(me(), all, bank, c, () => true, { mid: k => k === 1 && without(b) }); assert.deepEqual(r.said.map(x => x[0]), [a, d]); assert.deepEqual([r.v.end.right, r.v.end.of, r.v.end.pay], [2, 2, 110], 'one retired is no longer asked, nor counted');
  r = see(me(), all, bank, c, () => true, { mid: k => k === 1 && without(a) }); assert.deepEqual([r.said.length, r.v.end.of], [3, 2], 'one retired after it was answered isn’t counted either');
  r = see(me(), all, bank, c, () => true, { mid: k => k === 2 && bankOf.make(list.map(q => q.id === a ? { ...q, choices: q.choices.slice().reverse(), answer: q.choices.length - 1 - q.answer } : q)) }); assert.deepEqual(r.said.map(x => x[0]), [a, b, a, d], 'one edited since is asked again, as it is now'); assert.equal(r.v.end.right, 3);
  r = see(me(), all, bank, c, () => true, { mid: k => k === 1 && without(a, b, d) }); assert.equal(r.v, null, 'a case with nothing left is over, and nothing breaks');
  const one = visits.cases(all, without(a, b))[0]; assert.equal(one.items.length, 1); r = see(me(), all, without(a, b), one, () => true); assert.equal(r.v.end.of, 1, 'the one that’s left is asked alone, with its box');
  assert.equal(visits.cases([{ ...all[0], stim: ['x'] }], bank, false).length, 0, 'a case whose pictures can’t load isn’t asked blind'); const none = { ...me().ctx(bank), cases: [] }; assert.deepEqual(visits.day(null, none).ids, []); assert.equal(visits.more(visits.day(null, none), none), null);
  for (const raw of [null, 4, [], {}, { v: 2 }, { v: 1, case: 'gone', ask: [a], picks: {}, who: { seed: 'x' } }, { v: 1, case: null, ask: 'x', picks: {}, who: { seed: 'x' } }, { v: 1, case: null, ask: [], picks: {}, who: { seed: 'x' } }]) assert.equal(visits.load(raw, { ...none, bank }), null);
  for (const raw of [null, 7, { day: day(0), ids: 'x' }, { day: day(0), ids: [null, 'gone', c.id, c.id], seen: 4 }]) assert.equal(visits.day(raw, { ...me().ctx(bank), cases: visits.cases(all, bank) }).ids.length, 2);
  // the first patient of all, before anything else: any one question, with nobody's box (DP-10b)
  const ctx = { ...me().ctx(bank), cases: [] }, v = visits.load(JSON.parse(JSON.stringify(visits.visit(null, { seed: 'first', name: 'Marlo' }, [a]))), ctx), x = visits.next(v, ctx); assert.deepEqual([x.num, x.of], [1, 1]); visits.answer(v, x.q, { pick: x.q.answer, sure: false }); visits.finish(v, ctx); assert.deepEqual([v.end.right, v.end.pay, v.end.gift], [1, 85, null]);
});

test('a chosen unit is kept to, a miss comes back as its twin, Today’s set goes first', () => {
  const bank = bankOf.make(real), me = student(5), only = ['pharm', 'anat'];
  const r = play(me, bank, 16, { night: queue.start({ units: only }) }); r.got.forEach(g => assert.ok(only.includes(g.q.lec)));
  const twins = bankOf.make([made(1, { concept: 'x' }), made(2, { concept: 'x' }), made(3), made(4)]), n = queue.start(), m = student(2);
  queue.asked(n, { q: twins.byId.get('zz-1'), why: 'region' }); queue.answered(n, { q: twins.byId.get('zz-1') }, false);
  assert.equal(queue.comeback(n, m.ctx(twins)), null, 'not straight after the miss');
  queue.asked(n, { q: twins.byId.get('zz-3'), why: 'region' }); assert.equal(queue.comeback(n, m.ctx(twins)), null, 'nor two later'); queue.asked(n, { q: twins.byId.get('zz-4'), why: 'region' }); const c = queue.comeback(n, m.ctx(twins)); assert.equal(c.q.id, 'zz-2');
  queue.asked(n, c); queue.answered(n, c, false); assert.equal(queue.comeback(n, m.ctx(twins)), null, 'once a night');
  // Today's set: open reviews and new ones from it come before others of their kind
  const me2 = student(9), ids = real.slice(0, 3).map(q => q.id); ids.forEach(id => { me2.tries[id] = { n: 1, last: true }; });
  assert.ok(ids.includes(queue.next(queue.start(), me2.ctx(bank, ids)).q.id));
  // chosen units that have all left the bank
  assert.ok(queue.next(queue.start({ units: ['gone'] }), me2.ctx(bank)).q);
});

test('back after a while: nine in ten are ones that are due, and none is new while there are', () => {
  const bank = bankOf.make(real); for (let s = 1; s <= 25; s++) {
    const me = student(s); me.setDay(0); for (const q of bank.list.slice(s * 9, s * 9 + 160)) me.answer(q.id, me.random() < .7); me.setDay(40); const ctx = me.ctx; me.ctx = (...a) => ({ ...ctx(...a), back: true });
    const known = new Set(Object.keys(me.tries)), r = play(me, bank, 18), fresh = r.got.filter(g => !g.comeback && !known.has(g.q.id)); rules(r.got); assert.ok(!r.got.some(g => g.why === 'added')); assert.ok(r.got.filter(g => g.why === 'review' || g.comeback).length >= 15, `${s}: ${r.got.map(g => g.why)}`); assert.ok(fresh.length <= 3, `${fresh.length} new to them`);
  }
  // someone who has nothing due still has a night
  const me = student(3), ctx = me.ctx; me.ctx = (...a) => ({ ...ctx(...a), back: true }); assert.equal(play(me, bank, 12).got.length, 12);
});

test('a bank smaller than a night goes round again instead of stopping', () => {
  const bank = bankOf.make(grow(3)), me = student(3), n = queue.start(); for (let i = 0; i < 9; i++) { const p = queue.next(n, me.ctx(bank)); assert.ok(p.q); queue.asked(n, p); me.answer(p.q.id, true); }
});

test('an old or broken night still finds a question', () => {
  for (const raw of [null, 3, { v: 9 }, { v: 1, asked: 'x', misses: [1, 'gone'], count: null }]) assert.ok(queue.next(queue.load(raw), student(4).ctx(bankOf.make(real))).q);
});

test('5,000 questions: the next one in under 5 ms', () => {
  const bank = bankOf.make([...real, ...grow(5000 - real.length)]), me = student(11); assert.ok(bank.list.length >= 4900);
  play(me, bank, 18); me.setDay(3); const ctx = me.ctx(bank), n = queue.start(), took = [];
  for (let i = 0; i < 60; i++) { const t = performance.now(), p = queue.next(n, ctx); took.push(performance.now() - t); queue.asked(n, p); }
  took.sort((a, b) => a - b); assert.ok(took[30] < 5, `took ${took[30].toFixed(2)} ms`);
  for (let i = 0; i < 50; i++) { me.setDay(i); rules(play(me, bank, 16).got); }
  const all = Array.from({ length: 1200 }, (_, i) => ({ id: 'c' + i, units: [units[i % units.length]], box: [['Patient', 'Male, 40 years old']], items: [0, 1, 2, 3].map(k => bank.list[(i * 4 + k) % bank.list.length].id) })), c2 = { ...ctx, cases: visits.cases(all, bank) }, days = [];
  for (let i = 0; i < 30; i++) { const t = performance.now(); visits.waiting(visits.day(null, c2), c2); days.push(performance.now() - t); } days.sort((a, b) => a - b); assert.ok(days[15] < 25, `a day with 1,200 cases took ${days[15].toFixed(1)} ms`);
});
/* the Library reads the hub's own notes, so a unit written tomorrow is on the shelf by itself */
const notes = require('../../src/boards/pocket/learn/notes.js'), readings = require('../../hubs/boards/content/notes.json').full;
test('every unit with notes is on the Library’s shelves, in whole sections with nothing left that leads out of the game', () => {
  const near = unitsOf('gumwood'), all = notes.shelves(readings, near), many = Object.keys(readings).filter(u => /<section\b/.test(readings[u])); assert.deepEqual(all.map(s => s.id).sort(), many.sort()); assert.ok(all.length >= 19); assert.deepEqual(all.filter(s => s.near).map(s => s.id), near.filter(u => many.includes(u))); assert.ok(all[0].near);
  for (const { id } of all) { const list = notes.sections(readings[id]); assert.ok(list.length > 1, id); assert.equal(new Set(list.map(s => s.id)).size, list.length);
    for (const s of list) { const at = `${id}/${s.id}`; assert.ok(s.title.length > 2 && !/[<>]/.test(s.title), at); assert.ok(s.minutes >= 1 && s.minutes < 20, `${at}: ${s.minutes} minutes`); assert.ok(!/<a\b|<\/a>|<footer|class="ref"|\sid="|<script|\son\w+=/i.test(s.html), at); for (const t of ['div', 'table', 'ul', 'p', 'span', 'section', 'details', 'aside']) assert.equal((s.html.match(new RegExp(`<${t}\\b`, 'g')) || []).length, (s.html.match(new RegExp(`</${t}>`, 'g')) || []).length, `${at}: every <${t}> is closed`); } }
  assert.deepEqual([notes.sections(''), notes.sections(null), notes.shelves(null, near)], [[], [], []]);
});
test('a section counts for one night, once for its unit, and for as many units as the Library holds', () => {
  const at = { night: 5, unit: 'perio', section: 'a', most: 1 }, one = notes.done(null, at); assert.deepEqual(one, { night: 5, units: ['perio'], at: ['perio/a'] });
  assert.equal(notes.done(one, at), null); assert.equal(notes.done(one, { ...at, unit: 'endo' }), null); assert.deepEqual(notes.done(one, { ...at, unit: 'endo', most: 2 }).units, ['perio', 'endo']); assert.deepEqual(notes.done(one, { ...at, night: 6, unit: 'endo' }).units, ['endo']); assert.equal(notes.forNight(one, 6), null); assert.equal(notes.forNight({ night: 6 }, 6), null);
});
