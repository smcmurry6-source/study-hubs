#!/usr/bin/env node
// Boards hub converter (docs/boards/ENGINE_PLAN.md section 4): src/boards/ -> hubs/boards/content/, the hub's content for
// the engine (widget/hub.js), plus hubs/boards/game/pocket.js and .css, its game Crown Harbor from src/boards/pocket/ (tools/boards/bundle.cjs).
// Dependency-free Node 22; works with Windows paths and CRLF checkouts.
//
//   node tools/build-boards.js                    validate, then write hubs/boards/content/ (core, questions, notes,
//                                                 study and facts .json), laid out by tools/hub-next/build.mjs
//   node tools/build-boards.js --check            build both steps in memory, compare with the committed files (CI); exit 1 if stale
//   node tools/build-boards.js --report           also print the blueprint report (FK x CC, case share, cue/negative/longest-key rates)
//   node tools/build-boards.js --unit medcx       validate one unit and print its counts (writes nothing)
//   node tools/build-boards.js --include-drafts --out <dir>
//                                                 local preview: also publish unchecked items and preview units, into
//                                                 <dir>/content/ (never into hubs/boards/)
//   node tools/build-boards.js --quiet            errors only (no warnings)
//   --units-dir <dir>   build from another units folder (test fixtures; needs --out); every unit in it, ordered by unit.num
//   --out <dir>         write the content to <dir>/content/ and game bundles to <dir>/game/ instead of hubs/boards/
//                       (and the real images its questions show to <dir>/img/)
// Real images: a file in hubs/boards/img/ with a license record in src/boards/images/ (tools/boards/images.cjs says
// what a record holds); an item names one in img, a case in stim, and the build writes content/figures.js and .css.
//
// hubs/boards/content/ is generated: edit src/boards/ and rebuild, never the JSON. A merge conflict in it is resolved in
// the sources, then by rebuilding. hubs/boards/index.html is the hand-written settings page (SH_HUB).
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src', 'boards');
const lint = require('./boards/lint-core.cjs');
const img = require('./boards/images.cjs');
const { bundle, bare, compact } = require('./boards/bundle.cjs');

// ---------- args ----------
function parseArgs(argv) {
  const o = { check: false, report: false, unit: null, drafts: false, quiet: false, unitsDir: null, out: null };
  const val = (i, what) => {
    const v = argv[i + 1];
    if (v == null || v.startsWith('--')) { console.error(`${argv[i]} needs ${what} (try --help)`); process.exit(2); }
    return v;
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--check') o.check = true;
    else if (a === '--report') o.report = true;
    else if (a === '--unit') o.unit = val(i++, 'a unit id');
    else if (a === '--include-drafts') o.drafts = true;
    else if (a === '--quiet') o.quiet = true;
    else if (a === '--units-dir') o.unitsDir = path.resolve(val(i++, 'a folder'));
    else if (a === '--out') o.out = path.resolve(val(i++, 'a folder'));
    else if (a === '-h' || a === '--help') o.help = true;
    else { console.error(`Unknown argument ${a} (try --help)`); process.exit(2); }
  }
  return o;
}

// ---------- small helpers ----------
const rel = p => { const r = path.relative(ROOT, p); return r.startsWith('..') || path.isAbsolute(r) ? p : r.split(path.sep).join('/'); };
const readText = p => fs.readFileSync(p, 'utf8').replace(/^﻿/, '').replace(/\r\n?/g, '\n');
const exists = p => fs.existsSync(p);
const kb = n => (n / 1024).toFixed(1) + ' KB';
const pick = (o, keys) => { const r = {}; for (const k of keys) if (o[k] !== undefined && o[k] !== null) r[k] = o[k]; return r; };
const stripTags = h => String(h).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
function freshRequire(p) { const abs = path.resolve(p); delete require.cache[abs]; return require(abs); }

// Fields that go into questions.json and core.json's cases, in this order (stable output). The engine doesn't read every
// one of them yet (refs, sec, fixed, pin, the blueprint fields: ENGINE_PLAN section 2); `checked`, `bench`, a case's
// `beats`, authoring notes and the exam tags (gone since the hub became INBDE only, 2026-11-26) stay in the sources.
const ITEM_FIELDS = ['id', 'lec', 'type', 'fmt', 'pbox', 'img', 'stem', 'choices', 'answer', 'fixed', 'pin', 'ex', 'why', 'cue', 'refs',
  'ov', 'cc', 'cc2', 'fk', 'fk2', 'cog', 'diff', 'concept', 'sec', 'hy', 'case', 'phase', 'added'];
const CASE_FIELDS = ['id', 'units', 'box', 'stim', 'items', 'added'];
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

// ---------- the build ----------
function build(opt) {
  const problems = [];   // build errors (besides lint errors)
  const notices = [];    // build warnings
  const fail = (where, msg) => problems.push(`${where}: ${msg}`);
  const note = (where, msg) => notices.push(`${where}: ${msg}`);

  // 1. config, units, figures
  const config = freshRequire(path.join(SRC, 'config.js'));
  const unitsDir = opt.unitsDir || path.join(SRC, 'units');
  let order;
  if (opt.unitsDir) {
    order = exists(unitsDir) ? fs.readdirSync(unitsDir).filter(d => exists(path.join(unitsDir, d, 'unit.js'))) : [];
    // an unreadable unit.js sorts last; the per-unit load below reports it
    const num = d => { try { const n = freshRequire(path.join(unitsDir, d, 'unit.js')).num; return Number.isFinite(n) ? n : 0; } catch (e) { return Infinity; } };
    const nums = new Map(order.map(d => [d, num(d)]));
    order.sort((a, b) => (nums.get(a) === nums.get(b) ? 0 : nums.get(a) < nums.get(b) ? -1 : 1) || (a < b ? -1 : a > b ? 1 : 0));
  } else {
    order = (config.UNITS || []).slice();
    if (exists(unitsDir)) for (const d of fs.readdirSync(unitsDir).sort()) {
      if (!fs.statSync(path.join(unitsDir, d)).isDirectory() || order.includes(d)) continue;
      // --unit <id> validates a unit that is not in UNITS yet (it writes nothing, so nothing reaches the page)
      if (opt.unit === d) { order.push(d); note(rel(path.join(unitsDir, d)), 'not in config.UNITS yet: validated for --unit only'); }
      else note(rel(path.join(unitsDir, d)), 'not in config.UNITS, so it is not built');
    }
  }
  if (new Set(order).size !== order.length) fail('config.js', 'UNITS lists a unit twice');
  const units = [];
  for (const id of order) {
    const dir = path.join(unitsDir, id);
    if (!lint.UNITS.includes(id)) fail(`config.js UNITS`, `${id} is not a unit id (${lint.UNITS.join(', ')})`);
    if (!exists(path.join(dir, 'unit.js'))) { fail(rel(dir), 'listed in UNITS but has no unit.js'); continue; }
    let meta, data = { items: [], cases: [] };
    try { meta = freshRequire(path.join(dir, 'unit.js')); } catch (e) { fail(rel(path.join(dir, 'unit.js')), e.message); continue; }
    if (exists(path.join(dir, 'items.js'))) {
      try { data = freshRequire(path.join(dir, 'items.js')); } catch (e) { fail(rel(path.join(dir, 'items.js')), e.message); continue; }
      if (!data || !Array.isArray(data.items || []) || !Array.isArray(data.cases || [])) { fail(rel(path.join(dir, 'items.js')), 'must export { items: [...], cases: [...] }'); data = { items: [], cases: [] }; }
      const isObj = (x, i, kind) => { if (x && typeof x === 'object' && !Array.isArray(x)) return true; fail(rel(path.join(dir, 'items.js')), `${kind} entry ${i} is not an object`); return false; };
      data = { items: (data.items || []).filter((x, i) => isObj(x, i, 'items')), cases: (data.cases || []).filter((x, i) => isObj(x, i, 'cases')) };
    }
    const core = exists(path.join(dir, 'notes.core.html')) ? readText(path.join(dir, 'notes.core.html')) : null;
    const deep = exists(path.join(dir, 'notes.deep.html')) ? readText(path.join(dir, 'notes.deep.html')) : null;
    let blueprint = null;
    if (exists(path.join(dir, 'blueprint.json'))) try { blueprint = JSON.parse(readText(path.join(dir, 'blueprint.json'))); } catch (e) { fail(rel(path.join(dir, 'blueprint.json')), e.message); }
    units.push({ id, dir, meta, items: (data.items || []).slice(), cases: (data.cases || []).slice(), core, deep, blueprint });
  }
  if (opt.unit && !units.some(u => u.id === opt.unit)) fail('--unit', `${opt.unit} is not one of the built units (${units.map(u => u.id).join(', ') || 'none'})`);

  const figures = {};
  const figDir = path.join(SRC, 'figures');
  if (exists(figDir)) for (const f of fs.readdirSync(figDir).filter(f => f.endsWith('.js')).sort()) {
    const where = rel(path.join(figDir, f));
    try {
      const m = freshRequire(path.join(figDir, f)), svg = typeof m.svg === 'function' ? String(m.svg({})) : '';
      if (m.key !== f.replace(/\.js$/, '')) fail(where, `key "${m.key}" must match the file name`);
      if (!m.alt || !String(m.alt).trim()) fail(where, 'alt text is required');
      if (!/^\s*<svg[\s>]/.test(svg)) fail(where, 'svg() must return an <svg> element');
      if (/<script|\son\w+\s*=/i.test(svg)) fail(where, 'no scripts or event handlers in figures');
      figures[m.key] = { alt: String(m.alt), svg: svg.trim() };
    } catch (e) { fail(where, e.message); }
  }

  // real images: a license record in src/boards/images/ for every file in hubs/boards/img/ (BUILD_SPEC 4.8)
  const imgDir = opt.imgDir || path.join(ROOT, 'hubs', 'boards', 'img');
  const { images, problems: imgProblems } = img.loadImages({ srcDir: opt.imagesDir || path.join(SRC, 'images'), imgDir, units: lint.UNITS, rel });
  for (const [w, m] of imgProblems) fail(w, m);
  for (const k of Object.keys(images)) if (figures[k]) fail(`src/boards/images/${k}.json`, `${k} is also a code-drawn figure in src/boards/figures`);
  const isFig = k => !!(figures[k] || images[k]);

  const synFile = path.join(SRC, 'synonyms.js');
  if (exists(synFile)) {
    try { freshRequire(synFile); note(rel(synFile), 'present but not used yet (the search work unit wires it in)'); } catch (e) { fail(rel(synFile), e.message); }
  }

  // 2. validate: units, notes, then the item lint (BUILD_SPEC 4.7 via tools/boards/lint-core.cjs)
  const L = lint.createLinter();
  const db = lint.loadFacts(L);
  lint.lintFacts(L, db);
  const notesByUnit = {};
  for (const u of units) {
    const where = rel(path.join(u.dir, 'unit.js')), m = u.meta || {};
    if (m.id !== u.id) fail(where, `id "${m.id}" must match the folder name "${u.id}"`);
    if (!Number.isInteger(m.num)) fail(where, 'num must be an integer');
    for (const k of ['title', 'short']) if (!m[k] || !String(m[k]).trim()) fail(where, `${k} is required`);
    if (!['taught', 'preview'].includes(m.status)) fail(where, "status must be 'taught' or 'preview'");
    if (m.exam !== undefined) note(where, 'exam is no longer read: the hub is INBDE only (Sam, 2026-11-26), so drop it');
    if (typeof m.audio !== 'boolean') fail(where, 'audio must be true or false (false in release 1)');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(m.added || '')) fail(where, 'added must be a YYYY-MM-DD date');
    for (const it of u.items) if (it.lec !== u.id) fail(rel(path.join(u.dir, 'items.js')), `${it.id}: lec "${it.lec}" (an item lives in its home unit's items.js)`);
    for (const c of u.cases) if (!String(c.id || '').startsWith(`c-${u.id}-`)) fail(rel(path.join(u.dir, 'items.js')), `${c.id}: a case lives in its home unit (c-${u.id}-NNNN)`);
    notesByUnit[u.id] = validateNotes(u, { db, figures, images, fail, note });
  }
  // data-practice="sec:<id>" may point at any unit's section
  const allSecs = new Set(Object.values(notesByUnit).flatMap(n => n ? n.core.sections.map(s => s.id) : []));
  for (const u of units) for (const p of (notesByUnit[u.id] || { practice: [] }).practice) {
    if (!/^(sec|unit):/.test(p)) fail(rel(path.join(u.dir, 'notes.core.html')), `data-practice="${p}" must be sec:<id> or unit:<id>`);
    else if (p.startsWith('sec:') && !allSecs.has(p.slice(4))) fail(rel(path.join(u.dir, 'notes.core.html')), `data-practice="${p}": no such section`);
    else if (p.startsWith('unit:') && !units.some(x => x.id === p.slice(5))) fail(rel(path.join(u.dir, 'notes.core.html')), `data-practice="${p}": no such unit`);
  }
  const allItems = units.flatMap(u => u.items), allCases = units.flatMap(u => u.cases);
  const hasSec = (lec, sec) => notesByUnit[lec] ? notesByUnit[lec].core.sections.some(s => s.id === sec) : null;
  const items = allItems.map(it => ({ ...it, _file: rel(path.join(unitsDir, it.lec || '_', 'items.js')) }));
  const res = lint.lintItems(L, { all: items, cases: allCases.map(c => ({ ...c })) }, db, { unit: opt.unit, enabledTypes: config.ENABLED_TYPES, hasSec });
  for (const u of units) {
    const n = notesByUnit[u.id]; if (!n || !u.items.length || (opt.unit && opt.unit !== u.id)) continue;
    for (const s of n.core.sections) if (!allItems.some(it => it.sec === s.id)) note(rel(path.join(u.dir, 'notes.core.html')), `section ${s.id} has no items yet`);
  }
  for (const it of allItems) for (const k of it.img ? [it.img] : []) if (!isFig(k)) fail(it.id, `img "${k}" is neither a figure in src/boards/figures nor an image in src/boards/images`);
  for (const c of allCases) for (const k of c.stim || []) if (!isFig(k)) fail(c.id, `stim "${k}" is neither a figure in src/boards/figures nor an image in src/boards/images`);
  // an image's label, alt text and credit must not name an item's key (a screen reader reads them before the choices)
  const keyText = it => (it.choices || [])[it.answer];
  const byIdAll = new Map(allItems.map(it => [it.id, it]));
  for (const it of allItems) if (images[it.img]) for (const k of img.leaks(images[it.img], [keyText(it)].filter(Boolean))) fail(it.id, `image ${it.img}'s label, alt or credit names the key ("${k}")`);
  for (const c of allCases) for (const s of c.stim || []) if (images[s]) {
    const keys = (c.items || []).map(id => byIdAll.get(id)).filter(Boolean).map(keyText).filter(Boolean);
    for (const k of img.leaks(images[s], keys)) fail(c.id, `image ${s}'s label, alt or credit names a key of the case ("${k}")`);
  }
  const lintErrors = L.findings.filter(f => f.sev === 'error'), lintWarns = L.findings.filter(f => f.sev === 'warn');

  // 3. publish filter: checked items and cases of taught units (all of them with --include-drafts)
  const scope = opt.unit ? units.filter(u => u.id === opt.unit) : units;
  const taught = new Set(units.filter(u => opt.drafts || (u.meta && u.meta.status === 'taught')).map(u => u.id));
  // opt.also: ids counted as checked, for tools/boards/bank-size.mjs to size questions that wait to be published (never the CLI)
  const okItem = it => taught.has(it.lec) && (opt.drafts || !!it.checked || (opt.also && opt.also.has(it.id))) && (config.ENABLED_TYPES || ['mcq']).includes(it.type);
  const byId = new Map(allItems.map(it => [it.id, it]));
  const pubCases = allCases.filter(c => (opt.drafts || !!c.checked) && (c.items || []).length && (c.items || []).every(id => byId.has(id) && okItem(byId.get(id))));
  const pubCaseIds = new Set(pubCases.map(c => c.id));
  const pubItems = allItems.filter(it => okItem(it) && (!it.case || pubCaseIds.has(it.case)));
  const counts = {};
  for (const u of scope) {
    const mine = pubItems.filter(it => it.lec === u.id), tally = key => { const t = {}; for (const it of mine) for (const v of [].concat(it[key] == null ? '-' : it[key])) t[v] = (t[v] || 0) + 1; return t; };
    counts[u.id] = {
      status: u.meta && u.meta.status, source: u.items.length, published: mine.length,
      standalone: mine.filter(it => !it.case).length, caseItems: mine.filter(it => it.case).length,
      cases: pubCases.filter(c => c.id.startsWith(`c-${u.id}-`)).length, fk: tally('fk'), cc: tally('cc'), cog: tally('cog'),
    };
  }

  // 4. the content for the engine (hubs/boards/content/, drawn by widget/hub.js; ENGINE_PLAN section 2)
  const groupOf = {};
  for (const g of config.GROUPS || []) for (const id of g.units || []) {
    if (groupOf[id]) fail('config.js GROUPS', `${id} is in two groups`);
    groupOf[id] = g.id;
  }
  const pubUnits = units.filter(u => u.meta);
  const lectures = pubUnits.map(u => {
    const m = u.meta;
    if (!groupOf[u.id]) fail('config.js GROUPS', `${u.id} is in no group: put it under one of the groups`);
    return pick({ id: u.id, num: m.num, label: 'U' + m.num, title: m.title, short: m.short, group: groupOf[u.id],
      // who and from make the notes' meta line ("INBDE · written from primary sources · 3 questions")
      status: taught.has(u.id) ? 'taught' : 'upcoming', who: 'INBDE', from: 'written from primary sources', added: m.added },
      ['id', 'num', 'label', 'title', 'short', 'group', 'status', 'who', 'from', 'added']);
  });
  const questions = bySection(pubItems, pubCases, notesByUnit).map(it => {
    const q = pick(it, ITEM_FIELDS);
    if (q.ov) { if (q.ov.inbde) q.ov = { inbde: q.ov.inbde }; else delete q.ov; }   /* the INBDE's outline version only */
    if (q.pbox) q.pbox = boxRows(q.pbox);
    q.src = 'ref';
    return q;
  });
  const cases = pubCases.map(c => {
    const o = pick(c, CASE_FIELDS);
    o.box = boxRows(c.box || {});
    return o;
  });
  const full = {}, plain = {};
  for (const u of pubUnits) {
    if (!taught.has(u.id) || !notesByUnit[u.id]) continue;
    // Core is the engine's Plain English level and Deep dive its As taught (the hub labels them: T-08); Core alone is both
    // the old app's "Practice this section" buttons come out: the engine draws its own on a section a question's sec names (T-08)
    // and so does each section's closing line of fact ids ("Sources: EN-18, EN-1..."): nobody but the build can read those,
    // and the sources themselves are linked from every sentence's data-ref
    const html = t => t.replace(/[ \t]*<button class="practice" data-practice="[^"]*">[^<]*<\/button>\n?/g, '').replace(/[ \t]*<footer class="sources">[\s\S]*?<\/footer>\n?/g, '').trim();
    if (u.deep) { full[u.id] = html(u.deep); plain[u.id] = html(u.core); } else full[u.id] = html(u.core);
  }
  // the public part of each cited fact (items' refs and the notes' data-ref): facts, each fact id's sources, and sources,
  // each source's name, publisher, link and date. The claims and the quotes stay in src/boards/facts/ (T-11 draws the
  // source chips from this file)
  const facts = { facts: {}, sources: {} };
  const cite = id => {
    if (/^https:/.test(id) || facts.facts[id]) return;
    const f = db.facts.get(id); if (!f) return;
    facts.facts[id] = [...new Set((f.cites || []).map(c => c.src))];
    for (const k of facts.facts[id]) if (!facts.sources[k]) { const s = db.sources[k] || {}; facts.sources[k] = pick({ name: s.title, org: s.org, url: s.url, date: s.date }, ['name', 'org', 'url', 'date']); }
  };
  for (const q of questions) (q.refs || []).forEach(cite);
  for (const card of Object.values(require('../src/boards/pocket/data/backs.js'))) cite(card.ref);
  for (const u of pubUnits) if (full[u.id]) for (const r of notesByUnit[u.id].refs) cite(r);
  // figures: the engine draws a hub's from content/figures.js (T-22), written below when a published question or case
  // shows one. Placing figures inside the notes isn't built yet (the engine places them by FIG_PLACE anchors)
  const usedFigs = new Set([...questions.map(q => q.img).filter(Boolean), ...cases.flatMap(c => c.stim || [])]);
  const noteFigs = new Set();
  for (const u of pubUnits) if (full[u.id]) for (const k of notesByUnit[u.id].figs) noteFigs.add(k);
  if (noteFigs.size) fail('src/boards/figures', `published notes use ${[...noteFigs].join(', ')}, and the boards build doesn't place figures in the notes yet (items and cases only)`);
  if (usedFigs.size && !opt.out) {
    const page = path.join(ROOT, 'hubs', 'boards', 'index.html');
    if (exists(page) && /\bfigures:\s*false\b/.test(readText(page))) fail(rel(page), `published questions show figures (${[...usedFigs].join(', ')}): set figures: true in SH_HUB`);
  }
  // the mock: every published unit's questions, up to 30 each, at the standalone pace, until T-14's exam blocks
  const blueprint = {};
  for (const l of lectures) { const n = questions.filter(q => q.lec === l.id).length; if (n) blueprint[l.id] = Math.min(n, 30); }
  const nMock = Object.values(blueprint).reduce((a, b) => a + b, 0);
  const core = {
    // recBy: its narration is recorded a section at a time, as its pages show the notes (tools/audio/texts.mjs; Sam, 2027-01-01)
    hub: config.HUB, title: config.TITLE, stateKey: config.STATE_KEY, recBy: 'section',
    // High yield off (Sam, 2026-11-21: no High Likelihood for now; T-08) and the INBDE's own item format (Sam, 2026-12-05:
    // 3 to 5 options, one best answer; tools/ci/smoke.js inbdeProblems() fails anything else and skips the special formats)
    // likelyTopics stays an empty list: the smoke test wants the field, and skips each lecture's topics when hy is false
    hy: false, itemStyle: 'inbde', likelyTopics: [],
    exams: [{ id: 'inbde', label: 'INBDE' }], examNote: config.EXAM_NOTE,
    groups: (config.GROUPS || []).map(g => pick(g, ['id', 'title', 'code'])),
    // Ask Timmy reads one unit's notes first, not its group's (Sam, 2026-12-16: OHM's nine units passed the 95,000-token
    // prompt cap in tools/timmy/test.mjs once pros was taught); he still falls back to the whole content
    timmyParts: 'lecture',
    lectures, cases, srs: config.SRS, plan: config.BUDGET,
    mock: { blueprint, limit: nMock * ((config.MOCK || {}).standaloneSec || 63),
      blocks: { standalone: { sec: (config.MOCK || {}).standaloneSec }, cases: { sec: (config.MOCK || {}).caseSec } },
      // the whole exam needs the whole bank: a partial build (one unit) leaves it out
      ...(config.EXAM && lectures.length === config.UNITS.length && lectures.every(l => l.status === 'taught') ? { exam: config.EXAM } : {}) },
    srcLabel: { ref: 'Board fact' },
    // the notes' sections, for the town on Home and the notes' own pages (hubs/boards/pages.js), which can't wait for the
    // notes or the questions: secs, each unit's [id, title, Core's words, Deep dive's], and secOf, a character for each of
    // the unit's questions in the index's order: its section's place in that list in base 36, or "-"
    ...sectionsOf(lectures, questions, full, plain),
    // Crown Harbor's map for its page in the hub (hubs/boards/pages.js), which is there before the game is fetched
    harbor: (({ REGIONS, ACTS, AFTER }) => ({ regions: REGIONS.map(r => [r.id, r.name, r.units.filter(u => full[u])]), acts: ACTS, after: AFTER }))(require('../src/boards/pocket/data/regions.js')),
  };
  const figJS = usedFigs.size ? img.figuresJS(usedFigs, figures, images) : null;
  const D = {
    'core.json': core, 'questions.json': questions, 'notes.json': { full, plain },
    'study.json': { hints: [], cram: {}, review: [], sequences: [], sortSets: [] },
  };

  // 5. the game, Crown Harbor: src/boards/pocket/ -> game/pocket.js and pocket.css, fetched when it's opened, and the
  // arcade's small side of it, content/arcade.js and .css. The sheets and fonts beside pocket.js are committed there.
  const outDir = opt.out || path.join(ROOT, 'hubs', 'boards');
  const contentDir = path.join(outDir, 'content'), gameOut = path.join(outDir, 'game');
  const outputs = new Map();  // abs path -> content
  const gameSrc = path.join(SRC, 'pocket'), gameFiles = path.join(ROOT, 'hubs', 'boards', 'game');
  const banner = '/* Generated by tools/build-boards.js from src/boards/pocket/. */\n';
  const small = require('./boards/frames.cjs').atlas(freshRequire(path.join(gameSrc, 'world', 'atlas.js')));
  const has = new Set(), hasMore = new Set(), game = { ...small.files, 'pocket.js': banner + compact(bundle(path.join(gameSrc, 'main.js'), 'BoardsPocket', { has, instead: { 'world/atlas.js': small.code } })), 'more.js': banner + compact(bundle(path.join(gameSrc, 'more.js'), 'BoardsPocketMore', { has: hasMore, parts: true, after: { name: 'BoardsPocket', has } })), 'desk.js': banner + compact(bundle(path.join(gameSrc, 'desk.js'), 'BoardsPocketDesk', { late: true, after: [{ name: 'BoardsPocket', has }, { name: 'BoardsPocketMore', has: hasMore }] })), 'open.js': banner + bundle(path.join(gameSrc, 'open.js'), 'BoardsPocketOpen', { after: { name: 'BoardsPocket', has } }), 'dev.js': banner + compact(bundle(path.join(gameSrc, 'dev.js'), 'BoardsPocketDev', { after: { name: 'BoardsPocket', has } })), 'guide.js': banner + compact(bundle(path.join(gameSrc, 'guide.js'), 'BoardsPocketGuide', { after: { name: 'BoardsPocket', has } })), 'load.js': banner + bundle(path.join(gameSrc, 'load.js'), 'BoardsPocketLoad'), 'trip.js': banner + bundle(path.join(gameSrc, 'trip.js'), 'BoardsPocketTrip'), 'sound.js': banner + bundle(path.join(gameSrc, 'sound', 'player.js'), 'BoardsPocketSound', { root: gameSrc, after: { name: 'BoardsPocket', has } }), 'pocket.css': banner + bare(readText(path.join(gameSrc, 'ui', 'pocket.css'))) };
  // each region but the first has a script of its own beside its pictures: regions/<id>.js -> game/<id>.js. So has the finale, whose words and films need all the room in it: where its frames are comes with its pictures (engine.js load), as Gumwood's do
  const later = id => { const { s, ...size } = JSON.parse(readText(path.join(gameSrc, 'regions', id + '.json'))); game[id + '.json'] = JSON.stringify(s).replace(/\},"/g, '},\n"') + '\n'; return JSON.stringify(size); };
  for (const id of require(path.join(gameSrc, 'data', 'regions.js')).REGIONS.map(r => r.id).concat('finale', 'every')) { const f = path.join(gameSrc, 'regions', id + '.js'); if (!fs.existsSync(f)) continue; game[id + '.js'] = banner + bundle(f, 'BoardsPocket_' + id, { root: gameSrc, after: { name: 'BoardsPocket', has }, ...((id === 'finale' || id === 'every') && { instead: { [`regions/${id}.json`]: later(id) } }) }); const n = zlib.gzipSync(game[id + '.js'], { level: 9 }).length; if (n > config.GAME_REGION_LIMIT) fail(`game/${id}.js`, `${kb(n)} gzipped, over the ${kb(config.GAME_REGION_LIMIT)} limit`); }
  const gz = zlib.gzipSync(game['pocket.js'], { level: 9 }).length + zlib.gzipSync(game['pocket.css'], { level: 9 }).length, limit = config.GAME_GZIP_LIMIT;
  if (gz > limit) fail('game/pocket.js', `${kb(gz)} gzipped with its css, over the ${kb(limit)} limit`);
  { const more = zlib.gzipSync(game['more.js'], { level: 9 }).length; if (more > config.GAME_MORE_LIMIT) fail('game/more.js', `${kb(more)} gzipped, over the ${kb(config.GAME_MORE_LIMIT)} limit`); }
  { const desk = zlib.gzipSync(game['desk.js'], { level: 9 }).length; if (desk > config.GAME_DESK_LIMIT) fail('game/desk.js', `${kb(desk)} gzipped, over the ${kb(config.GAME_DESK_LIMIT)} limit`); }
  { const open = zlib.gzipSync(game['open.js'], { level: 9 }).length; if (open > config.GAME_OPEN_LIMIT) fail('game/open.js', `${kb(open)} gzipped, over the ${kb(config.GAME_OPEN_LIMIT)} limit`); }
  { const guide = zlib.gzipSync(game['guide.js'], { level: 9 }).length; if (guide > config.GAME_GUIDE_LIMIT) fail('game/guide.js', `${kb(guide)} gzipped, over the ${kb(config.GAME_GUIDE_LIMIT)} limit`); }
  { const dev = zlib.gzipSync(game['dev.js'], { level: 9 }).length; if (dev > config.GAME_DEV_LIMIT) fail('game/dev.js', `${kb(dev)} gzipped, over the ${kb(config.GAME_DEV_LIMIT)} limit`); }
  { const load = zlib.gzipSync(game['load.js'], { level: 9 }).length; if (load > config.GAME_LOAD_LIMIT) fail('game/load.js', `${kb(load)} gzipped, over the ${kb(config.GAME_LOAD_LIMIT)} limit`); }
  { const trip = zlib.gzipSync(game['trip.js'], { level: 9 }).length; if (trip > config.GAME_TRIP_LIMIT) fail('game/trip.js', `${kb(trip)} gzipped, over the ${kb(config.GAME_TRIP_LIMIT)} limit`); }
  { const sound = zlib.gzipSync(game['sound.js'], { level: 9 }).length; if (sound > config.GAME_SOUND_LIMIT) fail('game/sound.js', `${kb(sound)} gzipped, over the ${kb(config.GAME_SOUND_LIMIT)} limit`); }
  // each file's address carries its own hash, so an update downloads only what changed
  const stamp = data => require('node:crypto').createHash('sha256').update(data).digest('hex').slice(0, 10), stamps = {};
  for (const [f, text] of Object.entries(game)) { outputs.set(path.join(gameOut, f), text); stamps[f] = stamp(text); }
  // what the practice is decorated with: every piece, and where its picture is in decor.webp. Data the game fetches when it needs it, so it isn't in the code's budget
  { const line = o => `{\n${Object.entries(o).map(([k, v]) => ` ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}`, sheet = JSON.parse(readText(path.join(gameSrc, 'world', 'decor.json')));
    const text = `{ "sheet": { "w": ${sheet.w}, "h": ${sheet.h}, "s": ${line(sheet.s)} },\n"sets": ${line(freshRequire(path.join(gameSrc, 'data', 'decor.js')))} }\n`; outputs.set(path.join(gameOut, 'decor.json'), text); stamps['decor.json'] = stamp(text); }
  // and what the people there say, what they bring up later, the newspaper, and what there is to notice on the way down
  { const data = f => freshRequire(path.join(gameSrc, 'data', f + '.js')), text = JSON.stringify({ ...data('talk'), backs: data('backs'), back: data('callbacks'), molar: data('molar'), notice: data('notice'), friends: data('friends') }, null, 1).replace(/\[\n\s+("(?:[^"\\]|\\.)*"(?:,\n\s+"(?:[^"\\]|\\.)*")*)\n\s+\]/g, (m, l) => `[${l.replace(/,\n\s+/g, ', ')}]`) + '\n'; outputs.set(path.join(gameOut, 'talk.json'), text); stamps['talk.json'] = stamp(text); }
  // and what there is to hear: fetched with the game's first sound
  const heard = readText(path.join(gameSrc, 'sound', 'list.json')); outputs.set(path.join(gameOut, 'sound.json'), heard); stamps['sound.json'] = stamp(heard);
  for (const f of fs.readdirSync(gameFiles).filter(f => f.endsWith('.webp')).sort()) stamps[f] = stamp(fs.readFileSync(path.join(gameFiles, f)));
  const sheets = {};
  for (const f of Object.keys(stamps).filter(f => f.endsWith('-shape.webp'))) {
    for (const name of [f, f.replace('-shape.webp', '.webp')]) {
      const bytes = fs.statSync(path.join(gameFiles, name)).size;
      sheets[name] = { file: name.replace('.webp', '.' + stamps[name] + '.webp'), bytes };
    }
  }
  outputs.set(path.join(contentDir, 'arcade.js'), banner + readText(path.join(gameSrc, 'arcade.js')).replace('@files', JSON.stringify(stamps)).replace('@sheets', JSON.stringify(Object.fromEntries(Object.entries(sheets).map(([k,v]) => [k,v.file])))));
  // what the game has on the audio site, for the site to know what's still in use (its tools/publish.mjs) and for tools/audio/check.mjs
  { const { up } = freshRequire(path.join(gameSrc, 'sound', 'files.js')), { files } = JSON.parse(heard); outputs.set(path.join(contentDir, 'game.json'), `{ "v": 1, "up": ${up}, "files": {\n${Object.entries(sheets).map(([name, row]) => ` "${name}": ${JSON.stringify(row)}`).join(',\n')},\n${Object.entries(files).map(([n, [hash, bytes]]) => ` "${n}": { "file": "${n}.${hash}.mp3", "bytes": ${bytes} }`).join(',\n')}\n} }\n`); }
  outputs.set(path.join(contentDir, 'arcade.css'), banner + readText(path.join(gameSrc, 'arcade.css')));
  // a unit with no region still plays (its questions turn up everywhere); this is the reminder to give it a home
  const homes = require(path.join(gameSrc, 'data', 'regions.js')).gaps(config.UNITS);
  homes.homeless.forEach(u => notices.push(`${u}: no region in src/boards/pocket/data/regions.js yet. Its questions turn up in every region of Crown Harbor until it has one`));
  homes.twice.forEach(u => fail('src/boards/pocket/data/regions.js', `${u} is in two regions`));
  if (figJS) { outputs.set(path.join(contentDir, 'figures.js'), figJS); outputs.set(path.join(contentDir, 'figures.css'), img.FIGURES_CSS); }
  // the About page's credits for the real images on show (only the real build's: a preview of drafts leaves the page alone)
  if (!opt.out && !opt.drafts && !opt.unit && !opt.unitsDir && !opt.imagesDir) {
    const about = path.join(ROOT, 'about', 'index.html');
    outputs.set(about, img.withCredits(readText(about), usedFigs, images));
  }
  return { images, usedFigs, imgDir, config, units, scope, counts, findings: L.findings, lintErrors, lintWarns, lintItems: res.items, problems, notices, outputs,
    contentDir, gameOut, D, facts, pub: { items: pubItems, cases: pubCases, units: lectures } };
}

// Laying the content out (tools/hub-next/build.mjs buildFrom: the question index, High yield, a question or a lecture to a
// line), so what this writes is what that build would, and facts.json, a fact or a source to a line.
async function layOut(r) {
  const { buildFrom } = await import(pathToFileURL(path.join(ROOT, 'tools', 'hub-next', 'build.mjs')).href);
  // the recordings on the audio site, which the notes offer while they match today's text (tools/audio/push.mjs writes it)
  const rec = path.join(ROOT, 'hubs', r.config.HUB, 'content', 'audio.json'), D = JSON.parse(JSON.stringify(r.D));
  if (fs.existsSync(rec)) D['audio.json'] = JSON.parse(readText(rec));
  const { out } = buildFrom(r.config.HUB, D);
  for (const [name, text] of Object.entries(out)) r.outputs.set(path.join(r.contentDir, name), text);
  const published = shortKeys(r.facts);
  const map = m => { const k = Object.keys(m); return k.length ? '{\n' + k.map(x => '  ' + JSON.stringify(x) + ': ' + JSON.stringify(m[x])).join(',\n') + '\n }' : '{}'; };
  r.outputs.set(path.join(r.contentDir, 'facts.json'), `{\n "facts": ${map(published.facts)},\n "sources": ${map(published.sources)}\n}\n`);
  // Each file is a separate response. The game bundle has its own budget.
  r.contentGzipBytes = 0;
  for (const [file, text] of r.outputs) {
    if (path.dirname(file) === r.contentDir) r.contentGzipBytes += zlib.gzipSync(text, { level: 9 }).length;
  }
  const limit = r.config.CONTENT_GZIP_LIMIT;
  if (r.contentGzipBytes > limit) r.problems.push(`${rel(r.contentDir)}: ${r.contentGzipBytes} gzipped bytes, over the ${limit} byte limit`);
  const first = zlib.gzipSync(r.outputs.get(path.join(r.contentDir, 'core.json')), { level: 9 }).length;
  if (first > r.config.CORE_GZIP_LIMIT) r.problems.push(`${rel(r.contentDir)}/core.json: ${first} gzipped bytes, over the ${r.config.CORE_GZIP_LIMIT} byte limit (Home waits for this file)`);
  r.sizes = [...r.outputs].map(([p, t]) => [path.basename(p), Buffer.byteLength(t)]);
}

// core.json's secs and secOf (above)
function sectionsOf(lectures, questions, full, plain) {
  const secs = {}, secOf = {}, read = html => {
    const m = new Map();
    for (const [, id, body] of (html || '').matchAll(/<section id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)) {
      const text = t => t.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
      m.set(id, { title: text((/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(body) || [])[1] || ''), words: text(body).split(' ').length });
    }
    return m;
  };
  for (const l of lectures) {
    if (!full[l.id]) continue;
    const deep = read(full[l.id]), core = plain[l.id] ? read(plain[l.id]) : deep, ids = [...core.keys()];
    secs[l.id] = ids.map(id => [id, core.get(id).title, core.get(id).words, (deep.get(id) || core.get(id)).words]);
    if (ids.length > 36) throw new Error(l.id + ': over 36 sections, and secOf has one character for each');
    secOf[l.id] = questions.filter(q => q.lec === l.id).map(q => { const i = ids.indexOf(q.sec); return i < 0 ? '-' : i.toString(36); }).join('');
  }
  return { secs, secOf };
}

// The published order: units as they are, and in each unit the notes' sections in order (QB-02, 2026-12-29). gzip only looks
// back 32 KB, so questions that share a topic's words take about 4% less room side by side, and the bank's list follows the
// notes. A case's questions stay together, in the case's order, where its first one belongs; the rest keep the order of items.js.
function bySection(items, cases, notesByUnit) {
  const secs = new Map(), unit = new Map();
  for (const n of Object.values(notesByUnit)) if (n) n.core.sections.forEach((s, i) => secs.set(s.id, i));
  for (const it of items) if (!unit.has(it.lec)) unit.set(it.lec, unit.size);
  const at = new Map(items.map((it, i) => [it.id, i])), place = new Map();
  const secOf = it => secs.has(it.sec) ? secs.get(it.sec) : Infinity;
  for (const it of items) place.set(it.id, [secOf(it), at.get(it.id), 0]);
  for (const c of cases) {
    const heads = new Map();   // a case can be shared by two units: its questions stay together inside each
    c.items.forEach((id, i) => {
      if (!at.has(id)) return;
      const it = items[at.get(id)];
      if (!heads.has(it.lec)) heads.set(it.lec, it);
      const head = heads.get(it.lec);
      place.set(id, [secOf(head), at.get(head.id), i]);
    });
  }
  return items.slice().sort((a, b) => {
    const u = unit.get(a.lec) - unit.get(b.lec); if (u) return u;
    const p = place.get(a.id), q = place.get(b.id);
    for (let i = 0; i < 3; i++) if (p[i] !== q[i]) return p[i] < q[i] ? -1 : 1;
    return 0;
  });
}

// facts.json's source keys only join a fact to its sources, and nothing on the page shows them, so each published source
// gets a short one (QB-02: about 14 KB gzipped). In the order of their links, so one publisher's sources sit together. The
// real source ids stay in src/boards/facts/; every name, publisher, link and date is published as it was.
function shortKeys(facts) {
  const link = k => String(facts.sources[k].url || '').replace(/^https?:\/\/(www\.)?/, '');
  const keys = Object.keys(facts.sources).sort((a, b) => { const x = link(a), y = link(b); return x < y ? -1 : x > y ? 1 : a < b ? -1 : 1; });
  const short = new Map(keys.map((k, i) => [k, 's' + i.toString(36)]));
  return {
    facts: Object.fromEntries(Object.keys(facts.facts).sort().map(id => [id, facts.facts[id].map(k => short.get(k))])),
    sources: Object.fromEntries(keys.map(k => [short.get(k), facts.sources[k]])),
  };
}

// The engine's patient box: rows of [label, text] (widget/hub-bank.js pboxHTML), from a box's patient, cc, hx and findings
function boxRows(b) {
  const rows = [];
  if (b.patient) rows.push(['Patient', String(b.patient)]);
  if (b.cc) rows.push(['Chief complaint', String(b.cc)]);
  if ((b.hx || []).length) rows.push(['History', b.hx.join('; ')]);
  if ((b.findings || []).length) rows.push(['Findings', b.findings.join('; ')]);
  return rows;
}


// ---------- notes (BUILD_SPEC 5.2) ----------
function parseNotes(html) {
  const sections = [], re = /<section\b([^>]*)>([\s\S]*?)<\/section>/g;
  let m;
  while ((m = re.exec(html))) {
    const attrs = m[1], id = (attrs.match(/\bid="([^"]*)"/) || [])[1], dsec = (attrs.match(/\bdata-sec="([^"]*)"/) || [])[1];
    const h2 = (m[2].match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/) || [])[1];
    sections.push({ id, dsec, title: h2 ? stripTags(h2) : '', html: m[2] });
  }
  const hy = (html.match(/<aside\b[^>]*class="[^"]*\bhy\b[^"]*"[^>]*>([\s\S]*?)<\/aside>/) || [])[1] || '';
  return { sections, hy };
}

function tagBalance(html) {
  const stack = [], re = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g, out = [];
  const src = html.replace(/<!--[\s\S]*?-->/g, '');
  let m;
  while ((m = re.exec(src))) {
    const close = m[1] === '/', tag = m[2].toLowerCase(), self = m[3] === '/';
    if (VOID.has(tag) || self) continue;
    if (!close) { stack.push(tag); continue; }
    if (stack[stack.length - 1] === tag) { stack.pop(); continue; }
    out.push(`</${tag}> does not close <${stack[stack.length - 1] || 'nothing'}>`);
    const at = stack.lastIndexOf(tag); if (at !== -1) stack.length = at;
    if (out.length > 4) break;
  }
  if (stack.length && out.length <= 4) out.push(`unclosed <${stack.join('>, <')}>`);
  return out;
}

function validateNotes(u, { db, figures, images, fail, note }) {
  if (u.core == null && u.deep == null) return null;
  const fCore = rel(path.join(u.dir, 'notes.core.html')), fDeep = rel(path.join(u.dir, 'notes.deep.html'));
  if (u.core == null) { fail(fCore, 'missing (a unit with Deep dive notes needs Core notes)'); return null; }
  const out = { core: parseNotes(u.core), deep: u.deep == null ? null : parseNotes(u.deep), refs: new Set(), practice: [], figs: new Set() };
  if (u.deep == null) note(fDeep, 'missing (Core notes only)');
  for (const [file, html, parsed] of [[fCore, u.core, out.core], [fDeep, u.deep, out.deep]]) {
    if (html == null) continue;
    for (const p of tagBalance(html)) fail(file, p);
    if (/<script\b|<iframe\b|\son[a-z]+\s*=/i.test(html)) fail(file, 'no scripts, iframes or inline event handlers in notes');
    const br = stripTags(html).match(lint.BRITISH); if (br) fail(file, `British spelling "${br[0]}" (American English everywhere)`);
    if (!parsed.sections.length) fail(file, 'no <section id="..." data-sec="..."> blocks');
    const ids = new Set();
    for (const s of parsed.sections) {
      if (!s.id) { fail(file, 'a <section> has no id'); continue; }
      if (s.id !== s.dsec) fail(file, `section ${s.id}: data-sec must equal the id`);
      if (!new RegExp(`^${u.id}-[a-z0-9-]+$`).test(s.id)) fail(file, `section id ${s.id} must look like ${u.id}-<slug>`);
      if (ids.has(s.id)) fail(file, `section id ${s.id} is used twice`); ids.add(s.id);
      if (!s.title) fail(file, `section ${s.id} has no <h2> title`);
    }
    for (const m of html.matchAll(/data-ref="([^"]*)"/g)) {
      const r = m[1];
      if (/^https?:/.test(r)) { if (!/^https:\/\//.test(r)) fail(file, `data-ref ${r}: URLs must be https`); continue; }
      const f = db.facts.get(r);
      if (!f) fail(file, `data-ref="${r}": no such fact in src/boards/facts`);
      else if (f.status === 'unverified') fail(file, `data-ref="${r}": the fact is unverified`);
      else out.refs.add(r);
    }
    for (const m of html.matchAll(/data-practice="([^"]*)"/g)) out.practice.push(m[1]);
    for (const m of html.matchAll(/data-fig="([^"]*)"/g)) { if (!figures[m[1]] && !(images || {})[m[1]]) fail(file, `data-fig="${m[1]}": no such figure in src/boards/figures or image in src/boards/images`); else out.figs.add(m[1]); }
  }
  if (out.deep) {
    const a = out.core.sections.map(s => s.id).join(' '), b = out.deep.sections.map(s => s.id).join(' ');
    if (a !== b) fail(fDeep, `Core and Deep dive must have the same section ids in the same order\n    core: ${a}\n    deep: ${b}`);
  }
  return out;
}

// ---------- report (--report) ----------
function report(r) {
  const lines = [];
  for (const u of r.scope) {
    const list = r.lintItems.filter(it => it.lec === u.id);
    if (!list.length) { lines.push(`  ${u.id}: no items yet`); continue; }
    const pct = (n, d) => d ? Math.round(100 * n / d) + '%' : '-';
    const mcq = list.filter(i => (i.choices || []).length >= 3 && Number.isInteger(i.answer));
    const longest = mcq.filter(i => { const Ls = i.choices.map(c => c.length); return Ls[i.answer] > Math.max(...Ls.filter((_, k) => k !== i.answer)); }).length;
    const ov = {}; for (const i of list) for (const [k, v] of Object.entries(i.ov || {})) ov[`${k}:${v}`] = (ov[`${k}:${v}`] || 0) + 1;
    lines.push(`  ${u.id} (${list.length} source items, ${r.counts[u.id].published} published): case share ${pct(list.filter(i => i.case).length, list.length)}, ` +
      `cue ${pct(list.filter(i => i.cue).length, list.length)}, negatives ${pct(list.filter(i => i.fmt).length, list.length)}, key longest ${pct(longest, mcq.length)}; ov ${Object.entries(ov).map(([k, v]) => `${k} ${v}`).join(', ')}`);
    const fks = [...new Set(list.map(i => i.fk || '-'))].sort(), ccs = [...new Set(list.map(i => i.cc || '-'))].sort();
    lines.push('    FK x CC   ' + ccs.map(c => c.padStart(5)).join('') + '   total  target');
    const tgt = (u.blueprint && u.blueprint.fk) || {};
    for (const f of fks) {
      const row = ccs.map(c => String(list.filter(i => (i.fk || '-') === f && (i.cc || '-') === c).length || '.').padStart(5)).join('');
      lines.push(`    ${f.padEnd(9)} ${row}   ${String(list.filter(i => (i.fk || '-') === f).length).padStart(5)}  ${tgt[f] != null ? String(tgt[f]).padStart(6) : '     -'}`);
    }
    const ctgt = (u.blueprint && u.blueprint.cc) || {};
    if (Object.keys(ctgt).length) lines.push('    CC target: ' + Object.entries(ctgt).map(([c, n]) => `${c} ${list.filter(i => i.cc === c).length}/${n}`).join(', '));
    if (u.blueprint && u.blueprint.caseShare != null) lines.push(`    case share target ${Math.round(100 * u.blueprint.caseShare)}%`);
  }
  return lines.join('\n');
}

// ---------- main ----------
async function main() {
  const opt = parseArgs(process.argv.slice(2));
  if (opt.help) { const ls = readText(__filename).split('\n'), end = ls.findIndex((l, i) => i > 0 && !l.startsWith('//')); console.log(ls.slice(1, end).map(l => l.replace(/^\/\/ ?/, '')).join('\n')); return 0; }
  if (opt.check && opt.unit) { console.error('build-boards: --unit validates one unit and writes nothing; it does not combine with --check (run --check on its own).'); return 2; }
  if (opt.check && opt.drafts) { console.error('build-boards: --include-drafts is a local preview; it refuses to run with --check (CI compares the clean build).'); return 2; }
  if (opt.check && (opt.out || opt.unitsDir)) { console.error('build-boards: --check compares the real build with hubs/boards/; it takes no --out or --units-dir.'); return 2; }
  const real = path.join(ROOT, 'hubs', 'boards');
  if (opt.out && (opt.out === real || opt.out.startsWith(real + path.sep))) { console.error(`build-boards: --out is for a preview folder outside ${rel(real)} (plain node tools/build-boards.js writes the hub).`); return 2; }
  if (!opt.unit && (opt.drafts || opt.unitsDir) && !opt.out) { console.error(`build-boards: ${opt.drafts ? '--include-drafts' : '--units-dir'} writes a preview, never the hub: add --out <dir> (a scratch folder).`); return 2; }

  let r;
  try { r = build(opt); } catch (e) { console.error(`build-boards: ${e.stack || e.message}`); return 1; }
  if (!r.lintErrors.length && !r.problems.length && !opt.unit) {
    try { await layOut(r); } catch (e) { r.problems.push(`tools/hub-next/build.mjs: ${e.message}`); }
  }

  for (const f of r.findings) if (!opt.quiet || f.sev === 'error') console.log(lint.formatFinding(f));
  if (!opt.quiet) for (const n of r.notices) console.log(`warn  ${n}`);
  for (const p of r.problems) console.log(`ERROR ${p}`);

  const unitsLine = r.scope.length ? r.scope.map(u => {
    const c = r.counts[u.id];
    return `  ${u.id} (${c.status}): ${c.published} of ${c.source} items published (${c.standalone} standalone, ${c.caseItems} in cases; ${c.cases} cases homed here)` +
      (c.published ? `; FK ${fmtTally(c.fk)}; CC ${fmtTally(c.cc)}; cog ${fmtTally(c.cog)}` : '');
  }).join('\n') : '  no units yet (the hub shows no units until the first one is listed in config.UNITS)';
  console.log(`\nboards: ${r.units.length} units, ${r.pub.items.length} items and ${r.pub.cases.length} cases published${opt.drafts ? ' (DRAFTS INCLUDED)' : ''}\n${unitsLine}`);
  if (opt.report) console.log('\nReport\n' + report(r));
  if (r.sizes) console.log('\nSize: ' + r.sizes.map(([k, n]) => `${k} ${kb(n)}`).join(', '));
  if (r.sizes) console.log(`Content gzip: ${r.contentGzipBytes} of ${r.config.CONTENT_GZIP_LIMIT} bytes`);
  console.log(`lint: ${r.lintErrors.length} errors, ${r.lintWarns.length} warnings; build: ${r.problems.length} errors, ${r.notices.length} warnings`);

  if (r.lintErrors.length || r.problems.length) { console.error('\n✗ build failed: fix the errors above (nothing was written)'); return 1; }
  if (opt.unit) { console.log(`\n✓ unit ${opt.unit} is valid (--unit writes nothing)`); return 0; }

  // files in the folders this writes that it no longer builds (a game bundle dropped, a content file renamed);
  // audio.json isn't one: tools/audio/push.mjs writes it, and the build only reads it
  const leftovers = () => [[r.contentDir, /^(?!audio\.json$)(.+\.json|figures\.(js|css))$/], [r.gameOut, /\.(js|json)$/]].flatMap(([d, re]) =>
    exists(d) ? fs.readdirSync(d).filter(f => re.test(f)).map(f => path.join(d, f)).filter(p => !r.outputs.has(p)) : []);
  if (opt.check) {
    const stale = [];
    for (const [p, content] of r.outputs) {
      const cur = exists(p) ? readText(p) : null;
      if (cur !== content) stale.push(rel(p) + (cur == null ? ' (missing)' : ''));
    }
    for (const p of leftovers()) stale.push(rel(p) + ' (no longer built: delete it)');
    if (stale.length) { console.error(`\n✗ the boards hub's content is stale; run node tools/build-boards.js and commit:\n${stale.map(s => '  ' + s).join('\n')}`); return 1; }
    console.log(`\n✓ ${[...r.outputs.keys()].map(rel).join(', ')} up to date with src/boards`);
    return 0;
  }

  for (const [p, content] of r.outputs) {
    fs.mkdirSync(path.dirname(p), { recursive: true });
    const cur = exists(p) ? readText(p) : null;   // a CRLF checkout of an unchanged file is left alone
    if (cur !== content) fs.writeFileSync(p, content);
  }
  for (const p of leftovers()) { fs.unlinkSync(p); console.log(`removed ${rel(p)} (no longer built)`); }
  // a preview folder gets the real images its questions show (the hub's own are committed in hubs/boards/img/)
  if (opt.out) for (const k of r.usedFigs) if (r.images[k]) {
    fs.mkdirSync(path.join(opt.out, 'img'), { recursive: true });
    fs.copyFileSync(path.join(r.imgDir, r.images[k].file), path.join(opt.out, 'img', r.images[k].file));
  }
  // and the game's sheets and fonts, which are committed beside its bundle
  if (opt.out) for (const f of fs.readdirSync(path.join(ROOT, 'hubs', 'boards', 'game'))) if (/\.(webp|woff2)$/.test(f)) fs.copyFileSync(path.join(ROOT, 'hubs', 'boards', 'game', f), path.join(r.gameOut, f));
  console.log(`\n✓ wrote ${[...r.outputs.keys()].map(rel).join(', ')}${opt.drafts ? '  (DRAFT PREVIEW: not the hub)' : ''}`);
  return 0;
}

function fmtTally(t) { return Object.keys(t).sort().map(k => `${k} ${t[k]}`).join(', '); }

if (require.main === module) main().then(c => { process.exitCode = c; }, e => { console.error(e.stack || e.message); process.exitCode = 1; });
module.exports = { build, layOut, parseNotes, tagBalance, boxRows };
