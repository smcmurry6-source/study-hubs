// The boards checker's parts that need no model and no network: the verdict parser, the benchmark's planted-defect
// scoring, the run mode without a key, the model-name suggestions, and a --prepare / --collect round trip on the
// benchmark batches (docs/boards/bench/run1) with canned verdicts standing in for the checker agents.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..', '..');
const script = path.join(root, 'tools', 'boards', 'check-items.mjs');

async function main() {
  const { parseVerdicts, benchmarkRates, closestModels, runMode, PLANTED_CHECKS } = await import('../boards/check-items.mjs');

  const canned = [{
    id: 'Q01',
    verdict: 'fix',
    issues: [{
      check: 'key',
      severity: 'high',
      detail: 'Option C is wrong [as written] and includes a quoted "absolute".',
      suggestion: 'Correct the keyed option.',
    }],
  }];
  const reply = '```json\n' + JSON.stringify(canned) + '\n```';
  assert.deepEqual(parseVerdicts(reply, ['Q01']), canned);
  assert.throws(() => parseVerdicts('not JSON', ['Q01']), /no JSON array/);
  assert.throws(() => parseVerdicts(JSON.stringify(canned), ['Q02']), /unexpected verdict id: Q01/);

  // A fact marked stem_names_for "figures" asks for its source's name only when the item uses one of its figures.
  const { usesFigureOf } = require(path.join(root, 'tools', 'boards', 'lint-core.cjs'));
  const fact = { claim: 'Rates of 9-40% (2,150 patients, 1.09% a year) were reported in 2021 for HPV-16.' };
  const says = stem => usesFigureOf({ stem, choices: ['One', 'Two'], why: [] }, fact);
  assert.equal(says('Up to 40% changed.'), true);
  assert.equal(says('Of 2,150 patients, some changed.'), true);
  assert.equal(says('About 1.09% a year.'), true);
  assert.equal(says('In 2021, HPV-16 was found beside tooth 30.'), false);
  assert.equal(usesFigureOf({ stem: 'Which is likely?', choices: ['A'], why: ['Up to 9% changed.'] }, fact), true);

  // An item can say why its stem needn't name the paper (`unnamed`): a full reason turns the stem-names error into a warning.
  const { lintItems, createLinter } = require(path.join(root, 'tools', 'boards', 'lint-core.cjs'));
  const named = { id: 'AB-1', status: 'verified', claim: 'One in three.', stem_names: ['Smith'], cites: [] };
  const facts = new Map([['AB-1', named], ['AB-2', { ...named, id: 'AB-2', stem_names: undefined }]]);
  const lint = (stem, unnamed, refs = ['AB-1']) => {
    const L = createLinter();
    lintItems(L, { all: [{ id: 'b-x-0001', lec: 'x', stem, choices: ['One', 'Two'], why: [], refs, unnamed }], cases: [] }, { facts, sources: {} });
    return L.findings.filter(f => f.check === 'stem-names' || f.check === 'unnamed').map(f => `${f.sev} ${f.check}`);
  };
  const reason = 'Every guideline in the record gives the same answer, so the paper changes nothing.';
  assert.deepEqual(lint('Which is likely?'), ['error stem-names']);
  assert.deepEqual(lint('In the Smith trial, which is likely?'), []);
  assert.deepEqual(lint('Which is likely?', { 'AB-1': reason }), ['warn stem-names']);
  assert.deepEqual(lint('Which is likely?', { 'AB-1': 'Same.' }), ['error unnamed', 'warn stem-names']);
  assert.deepEqual(lint('Which is likely?', { 'AB-2': reason }, ['AB-1', 'AB-2']), ['error unnamed', 'error stem-names']);
  assert.deepEqual(lint('Which is likely?', { 'AB-9': reason }), ['error unnamed', 'error stem-names']);

  const order = (ex, fixed) => {
    const L = createLinter();
    lintItems(L, { all: [{ id: 'b-x-0001', lec: 'x', stem: 'Which?', choices: ['One', 'Two'], why: [], refs: ['AB-2'], ex, fixed }], cases: [] }, { facts, sources: {} });
    return L.findings.filter(f => f.check === 'choice-order').length;
  };
  assert.deepEqual([order('The third choice is tempting.'), order('The third choice is tempting.', true), order('Amoxicillin is the first choice.')], [1, 0, 0]);

  // Planted defects: flagging the item is not catching the defect.
  const key = {
    S1: { item: 'a', seeded: true, type: 'wrong-key' },
    S2: { item: 'b', seeded: true, type: 'length-cue' },
    S3: { item: 'c', seeded: true, type: 'outdated' },
    C1: { item: 'd', seeded: false, type: null },
    C2: { item: 'e', seeded: false, type: null },
  };
  const issue = (check, severity = 'medium') => ({ check, severity, detail: 'd', suggestion: 's' });
  const rows = new Map([
    ['S1', { verdict: 'fix', issues: [issue('style', 'high')] }],          // flagged, but for the wrong thing
    ['S2', { verdict: 'fix', issues: [issue('giveaway')] }],               // caught
    ['S3', { verdict: 'pass', issues: [issue('current', 'low')] }],        // a low note on a pass is not a catch
    ['C1', { verdict: 'pass', issues: [] }],
    ['C2', { verdict: 'fix', issues: [issue('ambiguity')] }],
  ]);
  const rates = benchmarkRates(key, rows);
  assert.equal(rates.seeded, 3);
  assert.equal(rates.flagged, 2);
  assert.equal(rates.planted, 1);
  assert.deepEqual(rates.byType['wrong-key'], { n: 1, flagged: 1, planted: 0 });
  assert.deepEqual(rates.byType['length-cue'], { n: 1, flagged: 1, planted: 1 });
  assert.deepEqual(rates.byType.outdated, { n: 1, flagged: 0, planted: 0 });
  assert.equal(rates.falseFlags, 1);
  assert.equal(rates.plantedRate, '33.3%');
  assert.throws(() => benchmarkRates({ X: { seeded: true, type: 'new-kind' } }, new Map([['X', { verdict: 'fix', issues: [] }]])), /PLANTED_CHECKS/);
  const benchKey = JSON.parse(fs.readFileSync(path.join(root, 'docs/boards/bench/run1/key.json'), 'utf8'));
  for (const info of Object.values(benchKey)) if (info.seeded) assert.ok(PLANTED_CHECKS[info.type], 'unmapped planted type ' + info.type);

  assert.equal(runMode({}, {}), 'prepare');
  assert.equal(runMode({ prepare: true }, { OPENROUTER_API_KEY: 'k' }), 'prepare');
  assert.equal(runMode({}, { OPENROUTER_API_KEY: 'k' }), 'openrouter');
  assert.equal(runMode({ 'dry-run': true }, { OPENROUTER_API_KEY: 'k' }), 'dry');
  assert.equal(runMode({ collect: 'x' }, {}), 'collect');
  assert.deepEqual(closestModels('qwen/qwen3-32', ['openai/gpt-5', 'qwen/qwen3-32b', 'qwen/qwen3-14b'], 2), ['qwen/qwen3-32b', 'qwen/qwen3-14b']);

  // --prepare with no key, canned agent verdicts, --collect.
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'boards-checker-test-'));
  const env = { ...process.env };
  delete env.OPENROUTER_API_KEY;
  const run = args => spawnSync(process.execPath, [script, ...args], { cwd: root, encoding: 'utf8', env });
  try {
    const dir = path.join(out, 'bench');
    const prepared = run(['--bench', '--passes', '2', '--out', dir]);
    assert.equal(prepared.status, 0, prepared.stderr || prepared.stdout);
    assert.match(prepared.stdout, /No OPENROUTER_API_KEY/);
    const plan = JSON.parse(fs.readFileSync(path.join(dir, 'plan.json'), 'utf8'));
    assert.ok(plan.batches.some(b => b.pass === 2));
    for (const b of plan.batches) {
      const prompt = fs.readFileSync(path.join(dir, b.prompt), 'utf8');
      assert.ok(prompt.includes(path.join(dir, b.batch)) && prompt.includes(path.join(dir, b.verdicts)), 'prompt ' + b.name + ' names its files');
      assert.doesNotMatch(prompt, /\{BATCH\}|\{OUT\}/);
    }
    const waiting = run(['--collect', dir]);
    assert.equal(waiting.status, 1);
    assert.match(waiting.stdout, /Still waiting for: /);
    for (const b of plan.batches) {
      const verdicts = b.expected.map(id => benchKey[id].seeded
        ? { id, verdict: 'fix', issues: [issue(PLANTED_CHECKS[benchKey[id].type][0])] }
        : { id, verdict: 'pass', issues: [] });
      fs.writeFileSync(path.join(dir, b.verdicts), JSON.stringify(verdicts));
    }
    const collected = run(['--collect', dir]);
    assert.equal(collected.status, 0, collected.stderr || collected.stdout);
    assert.match(collected.stdout, /flagged the planted defect: 20\/20 \(100\.0%\)/);
    const summary = JSON.parse(fs.readFileSync(path.join(dir, 'summary.json'), 'utf8'));
    assert.equal(summary.complete, true);
    assert.equal(summary.items.length, 40);
    assert.equal(summary.benchmarkRates.falseFlags, 0);
  } finally {
    fs.rmSync(out, { recursive: true, force: true });
  }
  console.log('Boards checker passed (parser, planted-defect scoring, no-key prepare and collect)');
}

main().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
