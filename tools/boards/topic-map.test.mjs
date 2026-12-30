import assert from 'node:assert/strict';
import test from 'node:test';
import { problems, ranked, readMap, readSources, open } from './topic-map.mjs';

const real = readSources();

test('the real map: known units, tasks, subtopics, facts and questions, and no question left off', () => {
  assert.deepEqual(problems(readMap(), real), []);
});

function fixture() {
  const row = { id: 't-endo-001', decision: 'A', fks: '1.1', cc: 20, unit: 'endo', seen: 3, harm: 2, inOutline: 0, items: ['b-endo-0101'], want: 1, facts: ['EN-1'] };
  const subtopics = Object.fromEntries([8, 5, 3, 2, 3, 5, 3, 2, 5, 5].flatMap((n, i) => Array.from({ length: n }, (_, k) => [`${i + 1}.${k + 1}`, 'x'])));
  const gaps = Object.fromEntries([...Object.keys(subtopics), ...Array.from({ length: 56 }, (_, i) => 'CC' + (i + 1))].map(k => [k, 'none']));
  const ada = Object.fromEntries(Array.from({ length: 59 }, (_, i) => ['T' + i, { rows: [], gap: 'none' }]));
  const src = { items: [{ id: 'b-endo-0101' }], units: ['endo'], facts: new Map([['EN-1', { status: 'verified' }], ['EN-2', { status: 'unverified' }]]) };
  return { map: { subtopics, gaps, ada, rows: [row] }, row, src };
}

test('it catches each kind of mistake', () => {
  const { map, src } = fixture();
  assert.deepEqual(problems(map, src), []);
  const broken = [
    [r => { r.unit = 'nope'; }, /unknown unit/], [r => { r.cc = 57; }, /unknown clinical task/], [r => { r.fks = '1.9'; }, /unknown subtopic/],
    [r => { r.facts = ['EN-9']; }, /unknown fact/], [r => { r.facts = ['EN-2']; }, /unverified fact/], [r => { r.items = []; }, /b-endo-0101: not on the map/],
    [r => { r.items.push('b-endo-0999'); }, /unknown or unpublished question/], [r => { r.items.push('b-endo-0101'); }, /already in/],
    [r => { r.want = 2; }, /twist/], [r => { r.want = 4; }, /want must be/], [r => { r.inOutline = 1; }, /must agree/],
    [r => { r.want = 2; r.twist = 'x'; r.facts = []; }, /needs facts, a source/], [r => { r.reserve = 1; }, /in reserve/],
    [(r, m) => { m.rows.push({ ...r, items: [] }); }, /repeated id/], [(r, m) => { m.ada.T0 = { rows: [] }; }, /T0: no row/],
    [(r, m) => { delete m.gaps.CC2; }, /CC2: no row/], [(r, m) => { delete m.gaps['2.2']; }, /2\.2: no row/],
  ];
  for (const [change, want] of broken) {
    const f = fixture();
    change(f.row, f.map);
    assert.match(problems(f.map, f.src).join('\n'), want);
  }
});

test('the ranking: score, then fewest questions, then the thinnest task', () => {
  const { row } = fixture();
  const make = (id, o) => ({ ...row, id, items: [], want: 1, twist: 'x', ...o });
  const rows = [make('low', { harm: 1 }), make('full', { items: ['a'], want: 1 }), make('some', { items: ['b'], want: 2, cc: 5 }), make('thin', { cc: 2 }), make('thick', { cc: 5 }), make('later', { reserve: 1 })];
  assert.deepEqual(ranked(rows).map(r => r.id), ['thin', 'thick', 'some', 'low', 'later']);
  assert.equal(open(rows[1]), 0);
});
