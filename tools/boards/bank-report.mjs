// node tools/boards/bank-report.mjs > report.md
// Counting rules and practice categories: docs/boards/bank/COVERAGE.md.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { build } from '../build-boards.js';

const categories = {
  'Fields of dentistry': ['endo', 'pros', 'oper', 'oms', 'perio', 'peds', 'ortho'],
  'Oral pathology and radiology': ['opath', 'rad'],
  'Medicine': ['gpath', 'micro'],
  'Pharmacology': ['pharm', 'anes'],
  'Clinical management': ['medcx', 'prof', 'infect'],
  'Anatomy and physiology': ['anat', 'physio'],
  'Research and community health': ['pubh'],
};
const tags = (prefix, n) => Array.from({ length: n }, (_, i) => prefix + (i + 1));
const cc = tags('CC', 56), fk = tags('FK', 10);
const zeros = keys => Object.fromEntries(keys.map(key => [key, 0]));

function index(rows, label) {
  const map = new Map();
  for (const row of rows) {
    assert(row.id && !map.has(row.id), `${label}: missing or duplicate ID ${row.id}`);
    map.set(row.id, row);
  }
  return map;
}

function reconcile(expected, built, fields, label) {
  const actual = index(built, label);
  const ids = new Set();
  for (const row of expected) {
    assert(row.checked && !ids.has(row.id), `${label}: unchecked or repeated ID ${row.id}`);
    ids.add(row.id);
    const match = actual.get(row.id);
    assert(match, `${label}: missing checked ID ${row.id}`);
    for (const key of fields) assert.deepEqual(match[key], row[key], `${label}: ${row.id} differs in ${key}`);
  }
  for (const id of actual.keys()) assert(ids.has(id), `${label}: unexpected checked ID ${id}`);
  return ids;
}

function validateCases(items, cases) {
  const members = new Set();
  for (const c of cases.values()) {
    assert(c.items.length, `Empty case ${c.id}`);
    for (const id of c.items) {
      assert(!members.has(id), `Repeated case member ${id}`);
      assert(items.has(id), `${c.id}: missing case member ${id}`);
      assert.equal(items.get(id).case, c.id, `${id} must point back to ${c.id}`);
      members.add(id);
    }
  }
  for (const q of items.values()) if (q.case) assert(members.has(q.id), `${q.id} missing from ${q.case}`);
}

function countRetired(text, items, checked, units) {
  const counts = zeros(units);
  const rows = text.split('\n').map(line => line.split('#')[0].trim()).filter(Boolean).map(line => {
    const [id, status] = line.split(/\s+/);
    return { id, status };
  });
  const registry = index(rows, 'Registry');
  for (const id of checked) assert(registry.has(id), `Unregistered checked ID ${id}. Run the smoke test`);
  for (const { id, status } of registry.values()) {
    if (!status) {
      assert(checked.has(id), `Active registry ID missing from checked build: ${id}`);
      continue;
    }
    assert.equal(status, 'retired', `Invalid registry entry for ${id}`);
    assert(!items.has(id), `Retired ID reused: ${id}`);
    const unit = id.split('-')[1];
    assert(Object.hasOwn(counts, unit), `Unknown unit for retired ID ${id}`);
    counts[unit]++;
  }
  return counts;
}

function countImages(items, cases) {
  const images = new Set(), visualCases = new Set();
  let visualStandalone = 0;
  for (const c of cases) {
    for (const key of c.stim || []) {
      images.add(key);
      visualCases.add(c.id);
    }
  }
  for (const q of items) {
    if (!q.img) continue;
    images.add(q.img);
    if (q.case) visualCases.add(q.case);
    else visualStandalone++;
  }
  return { visualStandalone, visualCases: visualCases.size, assets: images.size };
}

function summary(items, cases) {
  const concepts = new Map(), levels = [0, 0, 0];
  let linked = 0;
  for (const q of items) {
    assert(q.concept && [1, 2, 3].includes(q.cog), `${q.id}: missing concept or invalid level`);
    concepts.set(q.concept, (concepts.get(q.concept) || 0) + 1);
    levels[q.cog - 1]++;
    if (q.case) linked++;
  }
  return {
    items: items.length, standalone: items.length - linked, linked, cases: cases.length,
    concepts: concepts.size, singles: [...concepts.values()].filter(n => n === 1).length, levels,
  };
}

function blueprint(items, mix) {
  const primary = zeros([...cc, ...fk]), secondary = zeros([...cc, ...fk]);
  const matrix = mix.map(() => zeros(fk));
  for (const q of items) {
    for (const [key, allowed] of [['cc', cc], ['fk', fk]]) {
      const extra = q[key + '2'] || [];
      const all = [q[key], ...extra];
      assert(all.every(t => allowed.includes(t)), `${q.id}: invalid ${key}`);
      assert.equal(new Set(all).size, all.length, `${q.id}: repeated ${key}`);
      primary[q[key]]++;
      for (const tag of extra) secondary[tag]++;
    }
    const n = Number(q.cc.slice(2));
    const row = mix.findIndex(({ cc: [lo, hi] }) => n >= lo && n <= hi);
    assert(row >= 0, `${q.id}: unmapped ${q.cc}`);
    matrix[row][q.fk]++;
  }
  return { primary, secondary, matrix };
}

export function inventory({ config, units, pub }, built, registry) {
  const assignments = Object.values(categories).flat();
  for (const id of config.UNITS) {
    assert.equal(assignments.filter(u => u === id).length, 1, `Expected one practice category for ${id}`);
  }
  assert.deepEqual(config.EXAM.mix.flatMap(({ cc: [lo, hi] }) => cc.slice(lo - 1, hi)), cc, 'Invalid exam CC ranges');
  const items = index(units.flatMap(u => u.items), 'Source items');
  const cases = index(units.flatMap(u => u.cases), 'Source cases');
  validateCases(items, cases);
  const checked = reconcile(pub.items, built.items,
    ['lec', 'case', 'concept', 'cog', 'img', 'cc', 'cc2', 'fk', 'fk2'], 'Built items');
  const checkedCases = reconcile(pub.cases, built.cases, ['items', 'stim'], 'Built cases');
  for (const q of items.values()) {
    if (q.case) assert.equal(checked.has(q.id), checkedCases.has(q.case), `Partially published case ${q.case}`);
  }
  const retired = countRetired(registry, items, checked, config.UNITS);
  const pending = [...items.values()].filter(q => !checked.has(q.id));
  const pendingCases = [...cases.values()].filter(c => !checkedCases.has(c.id));
  // Count questions by their own unit, patients by the unit that defines the case.
  // Take unions for concepts and assets, including across the checked/pending boundary.
  function pool(questions, patients) {
    const byUnit = Object.fromEntries(config.UNITS.map(id => [id, summary(
      questions.filter(q => q.lec === id), patients.filter(c => c.id.startsWith('c-' + id + '-'))
    )]));
    const total = summary(questions, patients);
    const practice = zeros(Object.keys(categories));
    for (const [category, ids] of Object.entries(categories)) {
      for (const id of ids) practice[category] += byUnit[id]?.standalone ?? 0;
    }
    practice['Questions in shared cases'] = total.linked;
    assert.equal(sum(Object.values(practice)), total.items, 'Practice counts do not reconcile');
    return { byUnit, total, practice, images: countImages(questions, patients), ...blueprint(questions, config.EXAM.mix) };
  }
  return {
    retired, mix: config.EXAM.mix,
    checked: pool(built.items, built.cases),
    pending: pool(pending, pendingCases),
    combined: pool([...items.values()], [...cases.values()]),
  };
}

const sum = values => values.reduce((a, b) => a + b, 0);
function table(headers, rows) {
  const line = cells => '| ' + cells.join(' | ') + ' |';
  return [line(headers), line(headers.map((_, i) => i ? '---:' : '---')), ...rows.map(line)].join('\n');
}

export function markdown({ checked, pending, combined, retired, mix }) {
  const pools = { Checked: checked, Pending: pending, 'If all pass': combined };
  const counts = q => [q.items, q.standalone, q.linked, q.cases, q.concepts, q.singles, ...q.levels];
  const out = ['## Practice counts', table(['Category', ...Object.keys(pools)],
    [...Object.keys(checked.practice), 'Total'].map(k => [k, ...Object.values(pools).map(p => p.practice[k] ?? p.total.items)]))];
  for (const [label, p] of Object.entries(pools)) {
    const showRetired = label === 'Checked';
    out.push('## ' + label, table(
      ['Unit', 'Items', 'Solo', 'Linked', 'Cases', 'Concepts', 'Singles', 'L1', 'L2', 'L3', ...(showRetired ? ['Retired IDs'] : [])],
      [...Object.entries(p.byUnit), ['Global', p.total]].map(([id, q]) =>
        [id, ...counts(q), ...(showRetired ? [retired[id] ?? sum(Object.values(retired))] : [])])
    ));
  }
  out.push('## Linked images', table(['Pool', 'Standalone items', 'Cases', 'Distinct assets'],
    Object.entries(pools).map(([name, { images: t }]) => [name, t.visualStandalone, t.visualCases, t.assets])));
  for (const [label, keys] of [['Clinical content', cc], ['Foundation knowledge', fk]]) {
    out.push('## ' + label, table(['Tag', ...Object.keys(pools).flatMap(k => [k + ' primary', k + ' secondary'])],
      keys.map(k => [k, ...Object.values(pools).flatMap(p => [p.primary[k], p.secondary[k]])])));
  }
  for (const [name, p] of Object.entries(pools)) {
    out.push('## ' + name + ' by primary CC and FK', table(['Component', ...fk, 'Total'],
      p.matrix.map((row, i) => [mix[i].label, ...Object.values(row), sum(Object.values(row))])));
  }
  return out.join('\n\n');
}

export function readBank() {
  // Reuse the converter's in-memory publication filter. It withholds an entire
  // case until the case and every member pass, even across unit boundaries.
  const source = build({});
  assert(!source.problems.length && !source.lintErrors.length, 'Invalid sources. Run node tools/build-boards.js --check');
  const read = path => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
  return inventory(source, {
    items: JSON.parse(read('hubs/boards/content/questions.json')),
    cases: JSON.parse(read('hubs/boards/content/core.json')).cases,
  }, read('tools/question-ids/boards.txt'));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(markdown(readBank()));
}
