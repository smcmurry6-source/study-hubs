// node tools/boards/topic-map.mjs                 the coverage tables
// node tools/boards/topic-map.mjs --unit endo     that unit's open decisions, best first (--all: every unit; --case A: one case)
// node tools/boards/topic-map.mjs --id t-endo-012  one row in full
// The map is src/boards/topics.json, an authoring file that is never published. What a row means: docs/boards/bank/TOPICS.md.
import { readFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { build } from '../build-boards.js';

const file = path => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const FIELDS = ['id', 'decision', 'fks', 'cc', 'unit', 'seen', 'harm', 'inOutline', 'items', 'want'];

export function readMap() { return JSON.parse(file('src/boards/topics.json')); }

export function readSources() {
  const { pub, config } = build({});
  const facts = new Map();
  for (const f of readdirSync(new URL('../../src/boards/facts/', import.meta.url))) {
    if (!f.endsWith('.json') || f === 'sources.json') continue;
    const data = JSON.parse(file('src/boards/facts/' + f));
    for (const r of Array.isArray(data) ? data : data.facts || Object.values(data)) facts.set(r.id, r);
  }
  return { items: pub.items, units: config.UNITS, facts };
}

export const open = r => Math.max(0, r.want - r.items.length);
export const score = r => r.seen + r.harm + r.inOutline;

// Every rule the map has to keep. Returns the problems, so the test can show them all.
export function problems(map, { items, units, facts }) {
  const out = [], bad = (r, why) => out.push(`${r.id || JSON.stringify(r).slice(0, 60)}: ${why}`);
  const known = new Map(items.map(q => [q.id, q]));
  const ids = new Set(), lines = new Map(), placed = new Map(), subs = new Set(Object.keys(map.subtopics));
  if (subs.size !== 41) out.push(`expected 41 subtopics, found ${subs.size}`);
  if (Object.keys(map.ada).length !== 59) out.push(`expected 59 ADA topics, found ${Object.keys(map.ada).length}`);
  for (const r of map.rows) {
    for (const k of FIELDS) if (!(k in r)) bad(r, 'missing ' + k);
    if (!new RegExp(`^t-${r.unit}-\\d{3}$`).test(r.id || '')) bad(r, 'the id must be t-<unit>-NNN');
    if (ids.has(r.id)) bad(r, 'repeated id');
    ids.add(r.id);
    if (!r.decision || r.decision.length > 200) bad(r, 'the decision is empty or over 200 characters');
    const line = String(r.decision).toLowerCase();
    if (lines.has(line)) bad(r, 'same decision as ' + lines.get(line));
    lines.set(line, r.id);
    if (!units.includes(r.unit)) bad(r, 'unknown unit ' + r.unit);
    if (!subs.has(r.fks)) bad(r, 'unknown subtopic ' + r.fks);
    if (!Number.isInteger(r.cc) || r.cc < 1 || r.cc > 56) bad(r, 'unknown clinical task ' + r.cc);
    for (const k of ['seen', 'harm', 'want']) if (![1, 2, 3].includes(r[k])) bad(r, `${k} must be 1 to 3`);
    if (![0, 1].includes(r.inOutline)) bad(r, 'inOutline must be 0 or 1');
    if (r.inOutline ? !r.named : r.named) bad(r, 'inOutline and named must agree');
    if (!Array.isArray(r.items)) { bad(r, 'items must be a list'); continue; }
    for (const id of r.items) {
      if (!known.has(id)) bad(r, 'unknown or unpublished question ' + id);
      if (placed.has(id)) bad(r, `${id} is already in ${placed.get(id)}`);
      placed.set(id, r.id);
    }
    for (const id of r.facts || []) {
      if (!facts.has(id)) bad(r, 'unknown fact ' + id);
      else if (facts.get(id).status === 'unverified') bad(r, 'unverified fact ' + id);
    }
    if (open(r)) {
      if (!r.twist) bad(r, 'an open row says what its next question turns on (twist)');
      if (!r.facts?.length && !r.src && !r.gap) bad(r, 'an open row needs facts, a source (src) or a named gap');
    }
    if (r.reserve && !open(r)) bad(r, 'only an open row can be in reserve');
    if (r.case && !/^[A-H]$/.test(r.case)) bad(r, 'unknown case ' + r.case);
  }
  for (const id of known.keys()) if (!placed.has(id)) out.push(`${id}: not on the map`);
  for (const [topic, t] of Object.entries(map.ada)) {
    if (!t.rows.length && !t.gap) out.push(`${topic}: no row and no named gap`);
    for (const id of t.rows) if (!ids.has(id)) out.push(`${topic}: unknown row ${id}`);
  }
  // A subtopic or task is covered by a question, planned by an open row, or named as a gap.
  for (const s of subs) if (!map.rows.some(r => r.fks === s) && !map.gaps[s]) out.push(`${s}: no row and no named gap`);
  for (let n = 1; n <= 56; n++) if (!map.rows.some(r => r.cc === n) && !map.gaps['CC' + n]) out.push(`CC${n}: no row and no named gap`);
  return out;
}

// Highest score with the fewest questions first, then the thinnest clinical task, then the thinnest subtopic. Reserve rows come last.
export function ranked(rows, all = rows) {
  const cc = {}, fk = {};
  for (const r of all) { cc[r.cc] = (cc[r.cc] || 0) + r.items.length; fk[r.fks] = (fk[r.fks] || 0) + r.items.length; }
  return rows.filter(open).sort((a, b) => (a.reserve || 0) - (b.reserve || 0) || score(b) - score(a) || a.items.length - b.items.length
    || cc[a.cc] - cc[b.cc] || fk[a.fks] - fk[b.fks] || a.id.localeCompare(b.id));
}

const table = (head, rows) => [head, head.map((_, i) => i ? '---:' : '---'), ...rows].map(c => `| ${c.join(' | ')} |`).join('\n');
const sum = (rows, f) => rows.reduce((n, r) => n + f(r), 0);

export function markdown(map, { units }) {
  const { rows } = map, solo = rows.filter(r => !r.case);
  const line = (name, set) => [name, set.length, sum(set, r => r.items.length), set.filter(r => !r.items.length).length, sum(set, r => r.reserve ? 0 : open(r)), sum(set, r => r.reserve ? open(r) : 0)];
  const head = ['Decisions', 'Questions', 'Not tested yet', 'Open slots', 'In reserve'];
  return ['## By unit (cases A to H apart)', table(['Unit', ...head, 'Need an image'],
    [...units.map(u => [...line(u, solo.filter(r => r.unit === u)), sum(solo.filter(r => r.unit === u && r.img), open)]),
      [...line('Cases A-H', rows.filter(r => r.case)), sum(rows.filter(r => r.case && r.img), open)],
      [...line('Total', rows), sum(rows.filter(r => r.img), open)]]),
  '## By foundation subtopic', table(['Subtopic', ...head], Object.entries(map.subtopics).map(([s, name]) => line(`${s} ${name}`, rows.filter(r => r.fks === s)))),
  '## By clinical task', table(['CC', ...head], Array.from({ length: 56 }, (_, i) => line(i + 1, rows.filter(r => r.cc === i + 1)))),
  '## ADA topics', table(['Topic', ...head], Object.entries(map.ada).map(([t, a]) => line(t, rows.filter(r => a.rows.includes(r.id)))))].join('\n\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = k => { const i = process.argv.indexOf('--' + k); return i < 0 ? null : process.argv[i + 1]; };
  const map = readMap();
  if (arg('id')) console.log(JSON.stringify(map.rows.find(r => r.id === arg('id')), null, 2));
  else if (arg('unit') || arg('case') || process.argv.includes('--all')) {
    const pick = map.rows.filter(r => arg('case') ? r.case === arg('case') : !r.case && (!arg('unit') || r.unit === arg('unit')));
    for (const r of ranked(pick, map.rows)) {
      console.log(`${score(r)} (${r.seen}+${r.harm}+${r.inOutline})  ${r.id}  ${r.fks}  CC${r.cc}  has ${r.items.length}, room for ${open(r)}${r.reserve ? ', RESERVE' : ''}${r.img ? '  IMAGE' : ''}${r.gap ? '  GAP' : ''}\n    ${r.decision}\n    Next: ${r.twist}\n    From: ${r.facts?.length ? r.facts.join(', ') : r.src || r.gap}`);
    }
  } else {
    const src = readSources(), bad = problems(map, src);
    if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
    console.log(markdown(map, src));
  }
}
