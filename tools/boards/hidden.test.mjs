import test from 'node:test';
import assert from 'node:assert/strict';
import { bank, score, sheet } from './hidden.mjs';
const all = bank();
test('the sheet gives the words and nothing about the image', () => {
  const q = all.items.find(i => i.img && !i.case), linked = all.items.filter(i => i.case && all.cases.find(c => c.id === i.case)?.stim?.length).slice(0, 2);
  const text = sheet([q.id, ...linked.map(i => i.id)], all);
  for (const i of [q, ...linked]) { assert(text.includes(i.stem)); assert(!text.includes(i.ex)); i.choices.forEach(c => assert(text.includes(c))); }
  assert(!text.includes(q.img)); assert.match(text, /An image is shown/);
  if (linked[0] && linked[1]?.case === linked[0].case) assert.equal(text.match(/## Patient/g).length, 1);
  assert.throws(() => sheet(['b-none-0001'], all), /no question/);
});
test("a question's own patient box is on the sheet", () => {
  const q = all.items.find(i => i.img && i.pbox && !i.case), text = sheet([q.id], all);
  for (const s of [q.pbox.patient, q.pbox.cc, ...q.pbox.hx, ...q.pbox.findings]) assert(text.includes(s));
});
test('both readers have to be at 65% or less on the right answer', () => {
  const items = [{ id: 'x', answer: 1 }], r = n => [{ id: 'x', answer: 'B', p: { A: 100 - n, B: n } }];
  assert.equal(score(['x'], items, [r(65), r(40)])[0].pass, true);
  assert.equal(score(['x'], items, [r(66), r(40)])[0].pass, false);
  assert.throws(() => score(['x'], items, [r(50), []]), /no percentage/);
});
