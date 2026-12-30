#!/usr/bin/env node
// The boards hub's image inventory (QB-06): which questions really need their image, which image is saved for which decision, what is
// still missing and who finds it, and what was turned down. An authoring file, never published: src/boards/image-inventory.json.
//   node tools/boards/image-inventory.mjs                 the counts, the saved images and what is missing
//   node tools/boards/image-inventory.mjs --row t-rad-062  everything known about one decision, rejected images included
// Kind, license and source stay in each image's own record (src/boards/images/<id>.json); this joins them.
import { readFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { build } from '../build-boards.js';
import { readMap, open } from './topic-map.mjs';

const url = p => new URL('../../' + p, import.meta.url), json = p => JSON.parse(readFileSync(url(p), 'utf8'));
export const GOAL = { standalones: 50, cases: 25 };   // docs/boards/bank/COVERAGE.md, "Cases and images"
const READS = ['decides', 'helps', 'no'];

export function load() {
  const { pub, config } = build({});
  const records = Object.fromEntries(readdirSync(url('src/boards/images/')).filter(f => f.endsWith('.json')).map(f => { const r = json('src/boards/images/' + f); return [r.id, r]; }));
  return { inv: json('src/boards/image-inventory.json'), src: { items: pub.items, cases: pub.cases, units: config.UNITS, records, rows: readMap().rows } };
}

// every published question a student sees with an image, its own or its case's: { question id: image id }
export function shown(items, cases) {
  const stim = new Map(cases.flatMap(c => (c.stim || []).length ? c.items.map(id => [id, c.stim[0]]) : []));
  return Object.fromEntries(items.map(q => [q.id, q.img || stim.get(q.id)]).filter(([, k]) => k));
}

export function problems(inv, { items, cases, units, records, rows }) {
  const out = [], use = shown(items, cases), byRow = new Map(rows.map(r => [r.id, r])), held = new Map();
  for (const [q, k] of Object.entries(use)) {
    const e = inv.inUse[q];
    if (!e) out.push(`${q} shows ${k} but isn't under inUse: test it with the image hidden, then add it`);
    else if (e.image !== k) out.push(`${q} shows ${k}, not ${e.image}`);
  }
  for (const [q, e] of Object.entries(inv.inUse)) {
    if (!use[q]) out.push(`${q} is under inUse but shows no image`);
    if (!READS.includes(e.reads) || !e.why) out.push(`${q}: reads must be ${READS.join(', ')}, with a why`);
  }
  const slots = new Map();
  const row = (id, n, where) => { if (!byRow.has(id)) out.push(`${where}: unknown decision ${id}`); else if (!byRow.get(id).img) out.push(`${where}: ${id} isn't an image decision on the map`); slots.set(id, (slots.get(id) || 0) + n); };
  for (const r of inv.reserved) {
    if (!records[r.id]) out.push(`${r.id} is reserved but has no license record`);
    if (held.has(r.id)) out.push(`${r.id} is reserved twice`);
    held.set(r.id, r);
    if (!units.includes(r.unit) || !/^QB-\d\d$/.test(r.brief || '') || !r.finding || !r.reader || !(r.rows || []).length) out.push(`${r.id}: needs a unit, brief, finding, reader and decision`);
    for (const id of r.rows || []) row(id, r.spare ? 0 : 1, r.id);
  }
  for (const s of inv.missing) {
    if (!/^QB-\d\d$/.test(s.brief || '') || !s.kind || !s.instead || !(s.slots > 0)) out.push(`${s.row}: a missing image needs a brief, kind, slots and what to do instead`);
    row(s.row, s.slots, 'missing');
  }
  for (const r of rows) if (r.img && open(r) !== (slots.get(r.id) || 0)) out.push(`${r.id} has ${open(r)} open image slots, but ${slots.get(r.id) || 0} are reserved or missing`);
  const used = new Set(Object.values(use));
  for (const id of Object.keys(records)) if (!used.has(id) && !held.has(id) && !inv.retired[id]) out.push(`${id} is neither used, reserved nor retired`);
  for (const r of inv.rejected) if (!r.source || !r.why) out.push('a rejected image needs its source and why: ' + JSON.stringify(r).slice(0, 80));
  return out;
}

export function counts(inv, { items, cases }) {
  const use = shown(items, cases), q = new Map(items.map(x => [x.id, x])), reads = id => inv.inUse[id].reads === 'decides';
  const solo = Object.keys(use).filter(id => !q.get(id).case), linked = cases.filter(c => c.items.some(id => use[id]));
  return { shown: Object.keys(use).length, decides: Object.keys(use).filter(reads).length, solo: solo.length, soloDecides: solo.filter(reads).length,
    cases: linked.length, casesDecide: linked.filter(c => c.items.some(id => use[id] && reads(id))).length };
}

function main(argv) {
  const { inv, src } = load(), bad = problems(inv, src);
  if (bad.length) { console.error(bad.join('\n')); process.exitCode = 1; return; }
  const i = argv.indexOf('--row');
  if (i >= 0) {
    const id = argv[i + 1], has = r => r.row === id || (r.rows || []).includes(id);
    console.log(JSON.stringify({ decision: src.rows.find(r => r.id === id), reserved: inv.reserved.filter(has).map(r => ({ ...r, record: src.records[r.id] })), missing: inv.missing.filter(has), rejected: inv.rejected.filter(has) }, null, 1));
    return;
  }
  const n = counts(inv, src), table = (head, rows) => [head, head.map(() => '---'), ...rows].map(r => `| ${r.join(' | ')} |`).join('\n');
  console.log(table(['', 'Show an image', "Can't be answered without it", 'Goal'], [['Standalone questions', n.solo, n.soloDecides, GOAL.standalones], ['Cases', n.cases, n.casesDecide, GOAL.cases]]));
  console.log(`\n${n.decides} of the ${n.shown} questions that show an image can't be answered without it.\n`);
  console.log(table(['Saved image', 'Kind', 'License', 'Decision', 'Brief'], inv.reserved.map(r => [r.id, src.records[r.id].kind, src.records[r.id].license.name, r.rows.join(', ') + (r.case ? ` (case ${r.case})` : '') + (r.spare ? ', spare' : ''), r.brief])));
  const by = {}; for (const m of inv.missing) (by[m.brief] ||= []).push(m);
  console.log('\n' + table(['Brief', 'Still missing', 'Decisions'], Object.entries(by).sort().map(([b, l]) => [b, l.reduce((s, m) => s + m.slots, 0), l.map(m => m.row).join(', ')])));
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) main(process.argv.slice(2));
