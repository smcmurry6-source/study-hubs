// node --test tools/boards/bank-size.test.mjs   (the growth test and the nothing-missing check of bank-size.mjs; QB-02)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { layOut } from '../build-boards.js';
import { backtest, compare, copy, fresh, goals, grow, measure, project, readContent } from './bank-size.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const goal = goals(fs.readFileSync(path.join(ROOT, 'docs/boards/bank/COVERAGE.md'), 'utf8'));
const built = fresh(), now = await measure(copy(built)), content = () => readContent(path.join(ROOT, 'hubs/boards/content'));

test('the bank is under the guard, counted the way the guard counts', () => {
  assert.equal(now.limit, built.config.CONTENT_GZIP_LIMIT);
  assert(now.total <= now.limit, `${now.total} of ${now.limit}`);
  assert(now.files['core.json'] <= now.coreLimit, `core.json: ${now.files['core.json']} of ${now.coreLimit}`);
});

test('the build fails over either limit', async () => {
  const over = async limits => { const r = copy(built); r.config = { ...r.config, ...limits }; await layOut(r); return r.problems.join('; '); };
  assert.equal(await over({}), '');
  assert.match(await over({ CONTENT_GZIP_LIMIT: now.total - 1 }), /content: \d+ gzipped bytes, over the/);
  assert.match(await over({ CORE_GZIP_LIMIT: now.files['core.json'] - 1 }), /core\.json: \d+ gzipped bytes, over the/);
});

test('the whole bank still fits when it reaches the goal, with notes 10% longer', async () => {
  const m = await project(built, now, goal, 10);
  assert(m.total <= m.limit, `${m.total} of ${m.limit}`);
  assert(m.files['core.json'] <= m.coreLimit, `core.json: ${m.files['core.json']} of ${m.coreLimit}`);
});

test('it grows to every goal in COVERAGE.md, the same way each time', async () => {
  assert.equal(Object.keys(goal).length, 20, '19 units and the cases');
  const big = grow(copy(built), goal), Q = big.D['questions.json'], count = {};
  for (const q of Q) { const k = q.case ? 'cases' : q.lec; count[k] = (count[k] || 0) + 1; }
  for (const [k, n] of Object.entries(goal)) assert(count[k] >= n, `${k}: ${count[k]} of ${n}`);
  const [a, b] = [await project(built, now, goal), await project(built, now, goal)];
  assert.equal(a.total, b.total);
  assert(a.total > now.total && a.questions === Q.length);
  assert.equal((await project(built, now, goal, 10)).files['notes.json'], Math.round(now.files['notes.json'] * 1.1));
});

test('grown back from two thirds, it lands near the real size', async () => {
  const t = await backtest(built, now);
  assert(t.kept < t.questions);
  assert(Math.abs(t.guess / t.real - 1) < .1, `${t.guess} for ${t.real}`);
});

test('the comparison ignores order and source keys, and catches anything missing or changed', () => {
  const edit = (f, change) => { const c = content(), d = JSON.parse(c[f]); change(d); return { ...c, [f]: JSON.stringify(d) }; };
  const found = after => compare(content(), after).problems;
  assert.deepEqual(found(content()), []);
  assert.deepEqual(found(edit('questions.json', q => q.reverse())), []);
  assert.deepEqual(found(edit('facts.json', f => {
    f.sources = Object.fromEntries(Object.entries(f.sources).map(([k, v]) => ['x' + k, v]));
    for (const id in f.facts) f.facts[id] = f.facts[id].map(k => 'x' + k);
  })), []);
  assert.match(found(edit('questions.json', q => { q.pop(); })).join(), /questions: .* is missing/);
  assert.match(found(edit('questions.json', q => { q[3].why[1] += '.'; })).join(), /questions: .* changed/);
  assert.match(found(edit('questions.json', q => { delete q[3].cue; })).join(), /questions: .* changed/);
  assert.match(found(edit('core.json', c => { c.cases[0].items.reverse(); })).join(), /cases: .* changed/);
  assert.match(found(edit('notes.json', n => { n.plain.endo = n.plain.endo.slice(1); })).join(), /notes: plain: endo changed/);
  assert.match(found(edit('facts.json', f => { Object.values(f.sources)[0].url += '#x'; })).join(), /sources: .* is missing/);
  const c = content(); delete c['figures.js'];
  assert.match(found(c).join(), /figures\.js: text is missing/);
});

test('in the published order, units follow the notes and a case keeps its questions together, in its own order', () => {
  const { D } = built, Q = D['questions.json'], at = new Map(Q.map((q, i) => [q.id, i])), byId = new Map(Q.map(q => [q.id, q]));
  const units = Q.map(q => q.lec).filter((u, i, a) => u !== a[i - 1]);
  assert.equal(new Set(units).size, units.length, 'each unit in one piece');
  for (const u of units) {
    const secs = [...D['notes.json'].full[u].matchAll(/<section[^>]*\bid="([^"]+)"/g)].map(m => m[1]);
    const solo = Q.filter(q => q.lec === u && !q.case).map(q => secs.indexOf(q.sec));
    assert.deepEqual(solo, solo.slice().sort((a, b) => a - b), u);
  }
  for (const c of D['core.json'].cases) for (const u of new Set(c.items.map(id => byId.get(id).lec))) {
    const spots = c.items.filter(id => byId.get(id).lec === u).map(id => at.get(id));
    spots.forEach((s, i) => assert.equal(s, spots[0] + i, c.id));
  }
});
