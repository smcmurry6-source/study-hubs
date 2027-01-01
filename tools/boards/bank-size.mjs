#!/usr/bin/env node
// How much room the question bank has: today, with questions that wait to be published, and at the bank's goal (QB-02).
// It writes nothing in the repo and never changes the size guard (CONTENT_GZIP_LIMIT in src/boards/config.js).
//
//   node tools/boards/bank-size.mjs                    sizes today and at the goals in docs/boards/bank/COVERAGE.md
//   node tools/boards/bank-size.mjs --also b-x-1,b-y-2 also count these unpublished questions as published
//   node tools/boards/bank-size.mjs --notes-pct 10     and let the notes grow by this much on the way (default 0)
//   node tools/boards/bank-size.mjs --options          also what each way of loading the content would download
//   node tools/boards/bank-size.mjs --out <dir>        also write the grown content there, to try it in a browser
//   node tools/boards/bank-size.mjs --compare <commit | content folder>
//                                                      check that this checkout's content says all that the other one says
//
// Growth: a question that isn't written yet is stood in for by a real one from another unit, under a new id. gzip only looks
// back 32 KB and the original is much further away, so the copy costs about what a new question would. facts.json is
// scaled by the number of questions, as if new ones cited new facts at today's rate. Both are estimates: each run repeats
// the test on today's bank (rebuilt from about two thirds of it) and prints how far off it was.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import zlib from 'node:zlib';
import { build, layOut } from '../build-boards.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const gz = text => zlib.gzipSync(text, { level: 9 }).length;
const n = x => Math.round(x).toLocaleString('en-US');

/* ---------- sizes ---------- */
export async function measure(r) {
  await layOut(r);
  const files = {}, raw = {}, text = {};
  for (const [p, t] of r.outputs) if (path.dirname(p) === r.contentDir) { const f = path.basename(p); files[f] = gz(t); raw[f] = Buffer.byteLength(t); text[f] = t; }
  const total = Object.values(files).reduce((a, b) => a + b, 0);
  assert.equal(total, r.contentGzipBytes, 'this counts the same bytes as the guard');
  return { questions: r.D['questions.json'].length, files, raw, text, total, limit: r.config.CONTENT_GZIP_LIMIT, coreLimit: r.config.CORE_GZIP_LIMIT };
}
export function fresh(opt = {}) {
  const r = build(opt);
  const bad = [...r.lintErrors.map(f => f.id + ' ' + f.msg), ...r.problems];
  assert(!bad.length, 'the sources must build: ' + bad.slice(0, 3).join('; '));
  return r;
}

// the same build again, for something that changes its content (building takes seconds)
export const copy = r => ({ ...r, D: structuredClone(r.D), outputs: new Map(r.outputs), problems: [] });

/* ---------- growth ---------- */
// "| QB-15 | endo | 58 | 152 | 94 | ..." in COVERAGE.md's table by unit: the goal per unit, cases on a row of their own
export function goals(md) {
  const out = {};
  for (const m of md.matchAll(/^\| QB-\d+ \| ([a-z]+) \| [\d,]+ \| ([\d,]+) \| [\d,]+ \|/gm)) out[m[1]] = +m[2].replace(/,/g, '');
  return out;
}
export function grow(r, goal) {
  const D = r.D, Q = D['questions.json'], core = D['core.json'], units = core.lectures.map(l => l.id);
  const solo = Q.filter(q => !q.case && !q.img), last = solo.map(q => q.added).sort().at(-Math.ceil(solo.length / 3));
  // the newest third first: longer, and written the way the next ones will be
  const pool = [...solo.filter(q => q.added >= last), ...solo.filter(q => q.added < last)], used = new Set();
  const far = (a, b) => Math.abs(units.indexOf(a) - units.indexOf(b)) > 1;
  const next = {}; for (const q of Q) next[q.lec] = Math.max(next[q.lec] || 0, +q.id.slice(-4));
  const id = u => `b-${u}-${String(next[u] = (next[u] || 0) + 1).padStart(4, '0')}`;
  const extra = Object.fromEntries(units.map(u => [u, []]));
  for (const u of units) {
    let left = Math.max(0, (goal[u] || 0) - Q.filter(q => q.lec === u && !q.case).length);
    const secs = [...new Set(Q.filter(q => q.lec === u).map(q => q.sec))], per = Math.ceil(left / Math.max(1, secs.length));
    for (const q of pool) {
      if (!left) break;
      if (used.has(q.id) || !far(q.lec, u)) continue;
      used.add(q.id); left--;
      extra[u].push({ ...q, id: id(u), lec: u, sec: secs[Math.floor(extra[u].length / per)] });
    }
    assert(!left, `${u}: not enough questions to stand in for the new ones`);
  }
  let wanted = Math.max(0, (goal.cases || 0) - Q.filter(q => q.case).length);
  const byId = new Map(Q.map(q => [q.id, q])), homes = ['endo', 'medcx', 'pros', 'perio', 'opath', 'peds', 'oms', 'oper'].filter(u => units.includes(u));
  for (const [i, c] of [...core.cases].entries()) {
    if (!wanted) break;
    const from = byId.get(c.items[0]).lec, u = homes.find(h => far(h, from));
    if (!u || c.items.length > wanted || wanted - c.items.length === 1 || (c.stim || []).length || c.items.some(x => byId.get(x).lec !== from)) continue;
    homes.push(homes.splice(homes.indexOf(u), 1)[0]);
    const cid = `c-${u}-9${String(i).padStart(3, '0')}`, ids = c.items.map(() => id(u)), sec = Q.find(q => q.lec === u).sec;
    c.items.forEach((x, k) => extra[u].push({ ...byId.get(x), id: ids[k], lec: u, sec, case: cid }));
    core.cases.push({ ...c, id: cid, items: ids, units: [u] });
    wanted -= c.items.length;
  }
  D['questions.json'] = units.flatMap(u => {   // each new question at the end of its section
    const mine = Q.filter(q => q.lec === u), rest = extra[u].slice(), out = [];
    mine.forEach((q, i) => {
      out.push(q);
      if (i + 1 < mine.length && (mine[i + 1].sec === q.sec || (q.case && mine[i + 1].case === q.case))) return;
      for (let k = 0; k < rest.length;) if (rest[k].sec === q.sec) out.push(rest.splice(k, 1)[0]); else k++;
    });
    return out.concat(rest);
  });
  assert.equal(new Set(D['questions.json'].map(q => q.id)).size, D['questions.json'].length, 'every stand-in has an id of its own');
  return r;
}
export async function project(built, base, goal, notesPct = 0) {
  const m = await measure(grow(copy(built), goal));
  m.files['facts.json'] = Math.round(base.files['facts.json'] * Math.max(1, m.questions / base.questions));
  m.files['notes.json'] = Math.round(base.files['notes.json'] * (1 + notesPct / 100));
  m.total = Object.values(m.files).reduce((a, b) => a + b, 0);
  return m;
}
// the same method on a bank whose answer is known: keep two thirds of the standalones, grow back to today's counts
export async function backtest(built, whole) {
  const part = copy(built), Q = part.D['questions.json'], goal = {};
  for (const q of Q) { const k = q.case ? 'cases' : q.lec; goal[k] = (goal[k] || 0) + 1; }
  let i = 0;
  part.D['questions.json'] = Q.filter(q => q.case || q.img || i++ % 3);
  const kept = part.D['questions.json'].length, grown = await measure(grow(part, goal));
  assert.equal(grown.questions, whole.questions);
  const pick = m => m.files['questions.json'] + m.files['core.json'];
  const each = (pick(grown) - pick(whole)) / (whole.questions - kept);   // how much too much it says for each question it adds
  return { kept, questions: whole.questions, real: pick(whole), guess: pick(grown), each };
}

/* ---------- nothing missing ---------- */
export function readContent(from) {
  const dir = 'hubs/boards/content', isDir = fs.existsSync(from);
  const git = (...a) => execFileSync('git', a, { cwd: ROOT, maxBuffer: 1 << 28 }).toString();
  const names = isDir ? fs.readdirSync(from) : git('ls-tree', '--name-only', `${from}:${dir}`).trim().split('\n');
  return Object.fromEntries(names.map(f => [f, isDir ? fs.readFileSync(path.join(from, f), 'utf8') : git('show', `${from}:${dir}/${f}`)]));
}
// what each file says, whatever its order and whatever joins a fact to its sources
export function says(files) {
  const J = f => JSON.parse(files[f]), byId = (list, what) => {
    const m = Object.fromEntries(list.map(x => [x.id, x])); assert.equal(Object.keys(m).length, list.length, what + ': an id is used twice'); return m;
  };
  const core = J('core.json'), facts = J('facts.json'), { index, cases, ...rest } = core;
  const out = {
    questions: byId(J('questions.json'), 'questions'), cases: byId(cases, 'cases'),
    'question index': Object.fromEntries(index.map(x => [x[0], x])), core: rest,
    'facts and their sources': Object.fromEntries(Object.entries(facts.facts).map(([id, keys]) => [id, keys.map(k => { assert(facts.sources[k], `${id}: no source ${k}`); return facts.sources[k]; })])),
    sources: Object.fromEntries(Object.values(facts.sources).map(s => [JSON.stringify([s.url, s.name, s.org, s.date]), s])),
  };
  for (const [level, notes] of Object.entries(J('notes.json'))) out['notes: ' + level] = typeof notes === 'string' ? { text: notes } : notes;   // recBase, the recordings' address, is a string
  for (const f of Object.keys(files)) if (!['core.json', 'questions.json', 'facts.json', 'notes.json'].includes(f)) out[f] = { text: files[f] };
  return out;
}
export function compare(before, after) {
  const a = says(before), b = says(after), rows = [], problems = [];
  for (const part of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[part] || {}, y = b[part] || {}, same = k => { try { assert.deepStrictEqual(y[k], x[k]); return true; } catch { return false; } };
    const missing = Object.keys(x).filter(k => !(k in y)), changed = Object.keys(x).filter(k => k in y && !same(k)), added = Object.keys(y).filter(k => !(k in x));
    rows.push({ part, before: Object.keys(x).length, after: Object.keys(y).length, missing: missing.length, changed: changed.length, added: added.length });
    missing.forEach(k => problems.push(`${part}: ${k} is missing`)); changed.forEach(k => problems.push(`${part}: ${k} changed`));
  }
  return { rows, problems };
}

/* ---------- the ways to load it ---------- */
// real: today's content, for what Brotli saves (it looks back far enough to see that a stand-in is a copy; gzip doesn't)
export function options(m, real) {
  const Q = JSON.parse(m.text['questions.json']), N = JSON.parse(m.text['notes.json']), why = ['ex', 'why', 'cue', 'hy', 'refs'];
  const lines = a => '[\n' + a.map(x => JSON.stringify(x)).join(',\n') + '\n]\n', units = [...new Set(Q.map(q => q.lec))];
  const part = (q, keep) => Object.fromEntries(Object.entries(q).filter(([k]) => k === 'id' || why.includes(k) === keep));
  const by = f => units.map(u => gz(f(Q.filter(q => q.lec === u)))), sum = a => a.reduce((x, y) => x + y, 0);
  const files = by(lines), asks = gz(lines(Q.map(q => part(q, false)))), tells = by(l => lines(l.map(q => part(q, true))));
  const share = m.files['notes.json'] / gz(m.text['notes.json']), deep = gz(JSON.stringify(N.full)) * share, core = gz(JSON.stringify(N.plain)) * share;
  const other = m.total - m.files['questions.json'] - m.files['notes.json'], Qs = m.files['questions.json'], Ns = m.files['notes.json'];
  const br = f => m.files[f] * zlib.brotliCompressSync(real.text[f]).length / real.files[f];
  // first: what one visit downloads in the background; all: what a phone keeps to work offline; edit: after one question changes
  return [
    ['Everything, as now', m.total, m.total, Qs],
    ['Deep dive notes when opened', other + Qs + core, other + Qs + core + deep, Qs],
    ['Explanations by unit, when a unit is answered', other + Ns + asks + Math.max(...tells), other + Ns + asks + sum(tells), Math.max(...tells) + asks],
    ['A file per unit, all still fetched', other + Ns + sum(files), other + Ns + sum(files), Math.max(...files)],
    ['Stronger packing (Brotli), unpacked by the page', ...Array(2).fill(['questions.json', 'notes.json', 'facts.json', 'core.json'].reduce((t, f) => t + br(f), 0) + sum(Object.entries(m.files).filter(([f]) => !/^(questions|notes|facts|core)\.json$/.test(f)).map(x => x[1]))), br('questions.json')],
  ];
}

/* ---------- the command ---------- */
const table = (head, rows) => [head, head.map((_, i) => i ? '---:' : '---'), ...rows].map(r => `| ${r.join(' | ')} |`).join('\n');
async function main(argv) {
  const val = k => { const i = argv.indexOf(k); if (i < 0) return null; assert(argv[i + 1] && !argv[i + 1].startsWith('--'), `${k} needs a value`); return argv[i + 1]; };
  const known = ['--also', '--notes-pct', '--options', '--out', '--compare'], odd = argv.filter(a => a.startsWith('--') && !known.includes(a));
  assert(!odd.length, `unknown argument ${odd[0]} (${known.join(', ')})`);
  if (argv.includes('--compare')) {
    const c = compare(readContent(val('--compare')), readContent(path.join(ROOT, 'hubs/boards/content')));
    console.log(table(['Part', 'Before', 'After', 'Missing', 'Changed', 'Added'], c.rows.map(r => Object.values(r))));
    for (const p of c.problems.slice(0, 20)) console.log('  ' + p);
    console.log(c.problems.length ? `\n✗ ${c.problems.length} differences` : '\n✓ nothing missing, nothing changed');
    return c.problems.length ? 1 : 0;
  }
  const pct = Number(val('--notes-pct') || 0); assert(pct >= 0 && pct < 500, '--notes-pct is a percentage');
  const also = new Set((val('--also') || '').split(',').filter(Boolean));
  const goal = goals(fs.readFileSync(path.join(ROOT, 'docs/boards/bank/COVERAGE.md'), 'utf8'));
  const nowBuilt = fresh(), built = also.size ? fresh({ also }) : nowBuilt, now = await measure(copy(nowBuilt)), base = also.size ? await measure(copy(built)) : now;
  const m = await project(built, base, goal, pct), test = await backtest(built, base);
  assert.equal(base.questions, now.questions + also.size, '--also: every id must be an unpublished standalone or complete its case');
  const cols = [now, ...(also.size ? [base] : []), m], files = Object.keys(now.files).sort((a, b) => now.files[b] - now.files[a]);
  console.log('Gzipped bytes, each file by itself, as the guard counts them.\n');
  console.log(table(['File', 'Published', ...(also.size ? ['With the waiting ones'] : []), 'At the goal'], [
    ['Questions', ...cols.map(c => n(c.questions))], ...files.map(f => [f, ...cols.map(c => n(c.files[f]))]),
    ['**Total**', ...cols.map(c => n(c.total))], ['Limit', ...cols.map(c => n(c.limit))], ['**Space left**', ...cols.map(c => n(c.limit - c.total))]]));
  console.log(`\ncore.json, which Home waits for: ${n(m.files['core.json'])} of ${n(m.coreLimit)} at the goal.`);
  console.log(`A new question costs about ${n((m.total - base.total - (m.files['notes.json'] - base.files['notes.json'])) / (m.questions - base.questions))} bytes. Notes grow by ${pct}% (${n(m.files['notes.json'] - base.files['notes.json'])} bytes).`);
  console.log(`Check of the method: grown back from ${n(test.kept)} to ${n(test.questions)} questions, it says ${n(test.guess)} for questions.json and core.json; they are ${n(test.real)}, so it is ${n(Math.abs(test.each))} bytes a question too ${test.each > 0 ? 'high' : 'low'}.`);
  const likely = m.total - test.each * (m.questions - base.questions);
  console.log(`Corrected for that, the goal takes about ${n(likely)} bytes: ${n(Math.abs(m.limit - likely))} ${likely > m.limit ? 'over' : 'under'} the limit. Plan on a figure between the two: new topics share fewer words with today's bank.`);
  if (argv.includes('--options')) for (const [name, x] of [['now', now], ['at the goal', m]]) console.log(`\nWays to load it, ${name}\n\n` + table(['Way', 'A first visit', 'Kept for offline', 'After one question changes'], options(x, now).map(([w, ...v]) => [w, ...v.map(n)])));
  if (val('--out')) {
    const out = path.resolve(val('--out')); assert(!out.startsWith(ROOT + path.sep), '--out must be outside the repo');
    fs.mkdirSync(out, { recursive: true }); for (const [f, t] of Object.entries(m.text)) fs.writeFileSync(path.join(out, f), t);
    console.log(`\nwrote ${out} (stand-ins, for a browser test only)`);
  }
  return 0;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2)).then(c => { process.exitCode = c; }, e => { console.error('bank-size: ' + (e.message || e)); process.exitCode = 1; });
