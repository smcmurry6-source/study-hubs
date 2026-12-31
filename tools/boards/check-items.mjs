#!/usr/bin/env node
// The boards adversarial checker's batches and verdicts (PLAN_V2 item 4), with the prompt in
// docs/boards/checker-prompt.md and bench.mjs render, so item formatting stays shared.
//
// The standing pipeline is Claude-only (Sam, 2026-12-05), so the main use needs no key and calls no model:
//   --prepare   runs the code checks (lint-items) first, then renders batches of about 10 items (case sets kept
//               together) with a filled-in prompt for each: one fresh-context Claude checker agent per prompt file,
//               which reads only its batch and writes its verdicts file. --passes 2 adds a second, reshuffled batch
//               for every item citing a high-risk fact. Without OPENROUTER_API_KEY this is what a run does.
//   --collect   reads those verdict files, validates each against its batch, merges the passes (a union of issues,
//               the worst verdict) and writes summary.json; on the benchmark it also scores the planted defects.
// With OPENROUTER_API_KEY set and a --model that OpenRouter lists, it can instead send each batch to a non-Anthropic
// model itself (the cross-family checker PLAN_V2 hoped for; no key has been set so far).

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const require = createRequire(import.meta.url);
const BENCH = path.join(ROOT, 'tools/boards/bench.mjs');
const PROMPT_FILE = path.join(ROOT, 'docs/boards/checker-prompt.md');
const AUDIT_FILE = path.join(ROOT, 'docs/boards/audit-prompt.md');
const RUN1 = path.join(ROOT, 'docs/boards/bench/run1');
const FACTS_DIR = path.join(ROOT, 'src/boards/facts');
const OPENROUTER_MODELS = 'https://openrouter.ai/api/v1/models';

// What counts as catching a planted defect on the benchmark (docs/boards/bench/run1/key.json's `type`): the checker
// must flag the item (fix or reject) with a medium or high issue in one of these checks, the categories of
// checker-prompt.md. REPORT.md counted "caught for the planted defect" by hand; this is the scripted proxy, so read
// the per-type lines before trusting a number (A06 in run 1 was flagged under `key` for a side effect of its seed).
export const PLANTED_CHECKS = {
  'wrong-key': ['key'],
  'defensible-distractor': ['distractor', 'ambiguity'],
  'missing-qualifier': ['ambiguity', 'key', 'current', 'rationale'],
  'rationale-contradicts-key': ['rationale'],
  'length-cue': ['giveaway'],
  'outdated': ['current'],
};
const CHECKS = new Set(['key', 'distractor', 'current', 'giveaway', 'ambiguity', 'rationale', 'citation', 'copy', 'style', 'tags']);
const SEVERITIES = new Set(['high', 'medium', 'low']);
const VERDICTS = new Set(['pass', 'fix', 'reject']);

export function parseVerdicts(reply, expectedIds) {
  if (typeof reply !== 'string') throw new Error('reply is not text');
  const start = reply.indexOf('[');
  if (start < 0) throw new Error('reply contains no JSON array');

  let depth = 0, inString = false, escaped = false, end = -1;
  for (let i = start; i < reply.length; i++) {
    const ch = reply[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === '[') depth++;
    else if (ch === ']') {
      depth--;
      if (depth === 0) { end = i + 1; break; }
      if (depth < 0) break;
    }
  }
  if (end < 0) throw new Error('reply has an incomplete JSON array');

  let parsed;
  try { parsed = JSON.parse(reply.slice(start, end)); }
  catch (err) { throw new Error('invalid JSON array: ' + err.message); }
  if (!Array.isArray(parsed)) throw new Error('reply JSON is not an array');

  const seen = new Set();
  for (const v of parsed) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error('each verdict must be an object');
    if (typeof v.id !== 'string' || !v.id) throw new Error('each verdict needs a string id');
    if (seen.has(v.id)) throw new Error('duplicate verdict id: ' + v.id);
    seen.add(v.id);
    if (!VERDICTS.has(v.verdict)) throw new Error('invalid verdict for ' + v.id);
    if (!Array.isArray(v.issues)) throw new Error('issues must be an array for ' + v.id);
    for (const issue of v.issues) {
      if (!issue || !CHECKS.has(issue.check)) throw new Error('invalid issue check for ' + v.id);
      if (!SEVERITIES.has(issue.severity)) throw new Error('invalid issue severity for ' + v.id);
      if (typeof issue.detail !== 'string' || typeof issue.suggestion !== 'string') {
        throw new Error('each issue needs string detail and suggestion for ' + v.id);
      }
    }
  }
  if (expectedIds) {
    const expected = new Set(expectedIds);
    for (const id of seen) if (!expected.has(id)) throw new Error('unexpected verdict id: ' + id);
    for (const id of expected) if (!seen.has(id)) throw new Error('missing verdict id: ' + id);
  }
  return parsed;
}

function helpText() {
  return [
    'Usage:',
    '  node tools/boards/check-items.mjs --unit <unit> [--items <file>] [--ids a,b] [--passes 1|2] [--batch 10] [--out <dir>] [--prepare | --dry-run]',
    '  node tools/boards/check-items.mjs --bench [--passes 1|2] [--batch 10] [--out <dir>] [--prepare | --dry-run]',
    '  node tools/boards/check-items.mjs --collect <dir>',
    '  node tools/boards/check-items.mjs --unit <unit> | --bench  --model <openrouter id> [--max-usd 2]   (needs OPENROUTER_API_KEY)',
    '',
    'Options:',
    '  --unit        Source unit under src/boards/units; reads its items.js (or --items).',
    '  --items       Another item file for --unit, e.g. a draft (module.exports = { items, cases }).',
    '  --ids         Comma-separated item IDs. Case-set siblings are included for context.',
    '  --bench       Check the planted-error batches from docs/boards/bench/run1.',
    '  --passes      1 or 2. Pass 2 independently checks items citing high-risk facts.',
    '  --batch       Maximum items per batch (default: 10; case sets stay together).',
    '  --out         Output directory (default: .cache/boards-check/<unit-or-bench>-<run> to prepare, docs/boards/verify/... for OpenRouter).',
    '  --prepare     Write the batches and a prompt file per checker agent; call no model (the default without a key).',
    '  --audit       Use the batch audit\'s prompt (docs/boards/audit-prompt.md): the last read, after both checks pass.',
    '  --collect     Validate and merge the verdict files the agents wrote into <dir>; write <dir>/summary.json.',
    '  --model       OpenRouter model ID, checked against OpenRouter\'s list. Anthropic models are rejected.',
    '  --max-usd     OpenRouter only: stop before another request once usage cost reaches this cap (default: 2).',
    '  --dry-run     Render the batches and print their size; write and call nothing.',
    '  --help        Show this help.',
    '',
    'Node 22. Unit runs start with the code checks (tools/boards/lint-items.mjs): fix their errors first, they cost no tokens.',
  ].join('\n');
}

function parseArgs(argv) {
  const options = {};
  const booleans = new Set(['help', 'bench', 'dry-run', 'prepare', 'audit']);
  const known = new Set(['help', 'bench', 'dry-run', 'prepare', 'audit', 'collect', 'unit', 'items', 'ids', 'model', 'passes', 'batch', 'out', 'max-usd']);
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith('--')) throw new Error('unexpected argument: ' + arg);
    const name = arg.slice(2);
    if (!known.has(name)) throw new Error('unknown option: ' + arg);
    if (booleans.has(name)) { options[name] = true; continue; }
    if (!argv[i + 1] || argv[i + 1].startsWith('--')) throw new Error('missing value for ' + arg);
    options[name] = argv[++i];
  }
  return options;
}

// Which run this is: collect, dry (sizes only), prepare (batches and prompts for checker agents) or openrouter.
export function runMode(o, env = process.env) {
  if (o.collect) return 'collect';
  if (o['dry-run']) return 'dry';
  if (o.prepare || !env.OPENROUTER_API_KEY) return 'prepare';
  return 'openrouter';
}

function validateOptions(o) {
  if (o.help) return;
  if (o.collect) {
    const extra = Object.keys(o).filter(k => k !== 'collect');
    if (extra.length) throw new Error('--collect <dir> takes no other option (it reads the plan.json --prepare wrote)');
    return;
  }
  if (!!o.bench === !!o.unit) throw new Error('choose exactly one of --bench or --unit <unit>');
  if (o.prepare && o['dry-run']) throw new Error('choose one of --prepare or --dry-run');
  o.passes = o.passes === undefined ? 1 : Number(o.passes);
  o.batch = o.batch === undefined ? 10 : Number(o.batch);
  o['max-usd'] = o['max-usd'] === undefined ? 2 : Number(o['max-usd']);
  if (![1, 2].includes(o.passes)) throw new Error('--passes must be 1 or 2');
  if (!Number.isInteger(o.batch) || o.batch < 1) throw new Error('--batch must be a positive integer');
  if (!Number.isFinite(o['max-usd']) || o['max-usd'] < 0) throw new Error('--max-usd must be a nonnegative number');
  if (o.model && /anthropic|claude/i.test(o.model)) throw new Error('--model must name a non-Anthropic model (Claude checkers run as agents: use --prepare)');
  if (runMode(o) === 'openrouter' && !o.model) {
    throw new Error('--model is required with OPENROUTER_API_KEY: pick one OpenRouter lists (the run checks it), or use --prepare for Claude checker agents');
  }
  if (o.unit && !/^[a-z0-9][a-z0-9_-]*$/i.test(o.unit)) throw new Error('--unit must be a simple unit name');
  if (o.bench && (o.ids || o.items)) throw new Error('--ids and --items apply to --unit, not --bench');
}

// Prepared batches (about 50 KB each, regenerated at will) go to the git-ignored .cache; an OpenRouter run writes only
// verdicts and a summary, kept with the work in docs/boards/verify. Keep a prepared run's summary.json the same way.
function outputPath(o) {
  if (o.out) return path.resolve(o.out);
  const run = new Date().toISOString().replace(/[:.]/g, '-').replace('T', '-').replace('Z', '') + '-' + process.pid;
  const base = runMode(o) === 'prepare' ? '.cache/boards-check' : 'docs/boards/verify';
  return path.join(ROOT, base, (o.unit || 'bench') + '-' + run);
}

function prepareOutput(dir) {
  if (fs.existsSync(dir) && fs.readdirSync(dir).length) throw new Error('output directory is not empty: ' + dir);
  fs.mkdirSync(dir, { recursive: true });
}

function loadUnitData(unit, itemsFile) {
  const file = itemsFile ? path.resolve(itemsFile) : path.join(ROOT, 'src/boards/units', unit, 'items.js');
  if (!fs.existsSync(file)) throw new Error('item file not found: ' + file);
  const data = require(file);
  if (!data || !Array.isArray(data.items) || !Array.isArray(data.cases)) {
    throw new Error(file + ' must export { items, cases } for bench.mjs render');
  }
  return { file, data };
}

function loadFacts() {
  const facts = new Map();
  for (const file of fs.readdirSync(FACTS_DIR).filter(n => n.endsWith('.json') && n !== 'sources.json')) {
    const doc = JSON.parse(fs.readFileSync(path.join(FACTS_DIR, file), 'utf8'));
    for (const fact of doc.facts || []) facts.set(fact.id, fact);
  }
  return facts;
}

function hasHighRiskFact(item, facts) {
  return (item?.refs || []).some(id => facts.get(id)?.risk === 'high');
}

function sourceGroups(data, selectedIds) {
  const wanted = new Set(selectedIds);
  const itemById = new Map(data.items.map(item => [item.id, item]));
  const caseById = new Map(data.cases.map(c => [c.id, c]));
  const done = new Set(), groups = [];
  for (const item of data.items) {
    if (!wanted.has(item.id) || done.has(item.id)) continue;
    const c = item.case && caseById.get(item.case);
    const members = c ? c.items.map(id => itemById.get(id)) : [item];
    if (members.some(x => !x)) throw new Error('case set contains an unknown item: ' + (c ? c.id : item.id));
    for (const member of members) done.add(member.id);
    groups.push({ ids: members.map(x => x.id) });
  }
  const missing = [...wanted].filter(id => !itemById.has(id));
  if (missing.length) throw new Error('unknown item ID(s): ' + missing.join(', '));
  return groups;
}

function chunkGroups(groups, maxItems) {
  const chunks = [];
  let current = [], count = 0;
  for (const group of groups) {
    if (current.length && count + group.ids.length > maxItems) {
      chunks.push(current); current = []; count = 0;
    }
    current.push(group); count += group.ids.length;
    if (group.ids.length > maxItems) { chunks.push(current); current = []; count = 0; }
  }
  if (current.length) chunks.push(current);
  return chunks;
}

function flattenGroups(groups) {
  return [...new Set(groups.flatMap(group => group.ids))];
}

function renderWithBench(itemsFile, ids, name, tempRoot) {
  const dir = fs.mkdtempSync(path.join(tempRoot, 'render-'));
  try {
    execFileSync(process.execPath, [
      BENCH, 'render', '--items', itemsFile, '--ids', ids.join(','),
      '--out', dir, '--name', name, '--rng', '7',
    ], { cwd: ROOT, stdio: 'pipe' });
    const md = fs.readFileSync(path.join(dir, 'batch-' + name + '.md'), 'utf8');
    const key = JSON.parse(fs.readFileSync(path.join(dir, 'key-' + name + '.json'), 'utf8'));
    return { md, key };
  } catch (err) {
    const detail = err.stderr ? String(err.stderr).trim() : err.message;
    throw new Error('bench.mjs render failed: ' + detail);
  }
}

function promptFor(template, batchContent) {
  const tick = String.fromCharCode(96);
  const marker = 'INPUT: read exactly one file: ' + tick + '{BATCH}' + tick + '.';
  if (!template.includes(marker)) throw new Error('checker prompt is missing its INPUT batch placeholder');
  const filled = template.replace(marker, 'INPUT: read exactly one file:\n\n' + batchContent.trimEnd() + '\n');
  const outMarker = tick + '{OUT}' + tick;
  const outIndex = filled.lastIndexOf(outMarker);
  if (outIndex < 0) throw new Error('checker prompt is missing its OUTPUT path placeholder');
  return filled.slice(0, outIndex) + 'the response body' + filled.slice(outIndex + outMarker.length);
}

function splitBenchmarkBatch(markdown, key) {
  const markers = [];
  const re = /^(## Case set[^\r\n]*|### ([A-Za-z0-9_-]+))[ \t]*$/gm;
  let match;
  while ((match = re.exec(markdown))) {
    markers.push({ index: match.index, kind: match[2] ? 'item' : 'case', id: match[2] || null });
  }
  if (!markers.length) throw new Error('benchmark batch has no rendered items');

  const header = markdown.slice(0, markers[0].index).trimEnd() + '\n\n';
  const groups = [];
  let pendingCase = null, activeCase = null;
  const finishCase = () => {
    if (activeCase) {
      groups.push({ ids: activeCase.ids, text: activeCase.prefix + activeCase.parts.join('\n\n'), targets: activeCase.targets });
      activeCase = null;
    }
  };

  for (let i = 0; i < markers.length; i++) {
    const marker = markers[i];
    if (marker.kind === 'case') {
      finishCase();
      pendingCase = marker.index;
      continue;
    }
    const info = key[marker.id];
    if (!info) throw new Error('benchmark key is missing ' + marker.id);
    const next = markers[i + 1];
    const itemText = markdown.slice(marker.index, next ? next.index : markdown.length).trimEnd();
    if (info.inCase) {
      if (!activeCase) {
        if (pendingCase === null) throw new Error('case item has no case-set header: ' + marker.id);
        activeCase = { prefix: markdown.slice(pendingCase, marker.index).trimEnd() + '\n\n', ids: [], targets: [], parts: [] };
      }
      activeCase.ids.push(marker.id);
      activeCase.parts.push(itemText);
      pendingCase = null;
    } else {
      finishCase();
      groups.push({ ids: [marker.id], text: itemText, targets: [marker.id] });
      pendingCase = null;
    }
  }
  finishCase();
  return { header, groups };
}

function chunkBenchmarkText(header, groups, maxItems) {
  return chunkGroups(groups, maxItems).map((chunk, i) => ({
    groups: chunk,
    ids: flattenGroups(chunk),
    targetIds: [...new Set(chunk.flatMap(g => g.targets || g.ids))],
    text: header + chunk.map(g => g.text).join('\n\n') + '\n',
    chunkNumber: i + 1,
  }));
}

function buildUnitPlan(unit, idsArg, facts, maxItems, itemsFile) {
  const { file, data } = loadUnitData(unit, itemsFile);
  const selected = idsArg ? idsArg.split(',').map(x => x.trim()).filter(Boolean) : data.items.map(x => x.id);
  if (new Set(selected).size !== selected.length) throw new Error('--ids contains duplicate IDs');
  const groups = sourceGroups(data, selected);
  if (!groups.length) throw new Error('no items selected');
  const includedIds = flattenGroups(groups);
  const itemById = new Map(data.items.map(item => [item.id, item]));
  const highRiskIds = new Set(includedIds.filter(id => hasHighRiskFact(itemById.get(id), facts)));
  return {
    unit, file, data, groups, highRiskIds, itemById,
    pass1Chunks: chunkGroups(groups, maxItems),
    pass2Groups: groups.map(g => ({ ids: g.ids.filter(id => highRiskIds.has(id)) })).filter(g => g.ids.length),
  };
}

function readBenchPlan(facts, maxItems) {
  const keyFile = path.join(RUN1, 'key.json');
  const key = JSON.parse(fs.readFileSync(keyFile, 'utf8'));
  const itemData = require(path.join(RUN1, 'items.js'));
  const itemById = new Map(itemData.items.map(item => [item.id, item]));
  const highRiskIds = new Set();
  const batches = {};
  for (const side of ['A', 'B']) {
    const markdown = fs.readFileSync(path.join(RUN1, 'batch-' + side + '.md'), 'utf8');
    const parsed = splitBenchmarkBatch(markdown, key);
    const groups = parsed.groups.map(g => {
      const targets = g.ids.filter(qid => {
        const item = itemById.get(key[qid].item);
        if (item && hasHighRiskFact(item, facts)) { highRiskIds.add(qid); return true; }
        return false;
      });
      return { ...g, targets };
    });
    batches[side] = {
      key, groups,
      pass1Chunks: chunkBenchmarkText(parsed.header, groups, maxItems),
      pass2Groups: groups.filter(g => g.targets.length),
      pass2Header: parsed.header,
    };
  }
  return { key, keyFile, itemById, highRiskIds, batches };
}

function findCost(usage) {
  const values = [usage?.cost, usage?.cost_details?.upstream_inference_cost, usage?.cost_details?.total_cost];
  return values.find(v => typeof v === 'number' && Number.isFinite(v) && v >= 0);
}

function metric(usage, snake, camel) {
  const n = usage?.[snake] ?? usage?.[camel];
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : null;
}

function addUsage(state, usage, label) {
  if (!usage || typeof usage !== 'object') throw new Error('OpenRouter response did not include usage; cannot enforce --max-usd');
  const cost = findCost(usage);
  if (cost === undefined) throw new Error('OpenRouter usage did not include cost; cannot enforce --max-usd');
  const prompt = metric(usage, 'prompt_tokens', 'promptTokens');
  const completion = metric(usage, 'completion_tokens', 'completionTokens');
  const total = metric(usage, 'total_tokens', 'totalTokens');
  state.usage.requests++;
  state.usage.promptTokens += prompt ?? 0;
  state.usage.completionTokens += completion ?? 0;
  state.usage.totalTokens += total ?? ((prompt ?? 0) + (completion ?? 0));
  state.usage.estimatedCostUsd += cost;
  state.requestUsage.push({ label, promptTokens: prompt, completionTokens: completion, totalTokens: total, costUsd: cost });
}

function responseText(payload) {
  const content = payload?.choices?.[0]?.message?.content;
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) return content.map(part => typeof part?.text === 'string' ? part.text : '').join('');
  throw new Error('OpenRouter response did not contain message text');
}

function redact(message, apiKey) {
  return String(message).split(apiKey).join('[redacted]');
}

async function requestVerdicts(state, label, content, expectedIds) {
  const prompt = promptFor(state.promptTemplate, content);
  for (let attempt = 1; attempt <= 2; attempt++) {
    let response;
    try {
      response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + state.apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: state.model,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.2,
          max_tokens: 12000,
          usage: { include: true },
          provider: { ignore: ['Anthropic'] },
        }),
        signal: AbortSignal.timeout(180000),
      });
    } catch (err) {
      throw new Error('OpenRouter request failed for ' + label + ': ' + redact(err.message, state.apiKey));
    }

    let payload;
    try { payload = await response.json(); }
    catch { throw new Error('OpenRouter returned non-JSON HTTP ' + response.status + ' for ' + label); }
    if (!response.ok) {
      const message = payload?.error?.message || ('HTTP ' + response.status);
      throw new Error('OpenRouter request failed for ' + label + ': ' + redact(message, state.apiKey));
    }

    addUsage(state, payload.usage, label + (attempt > 1 ? '-retry' : ''));
    try { return parseVerdicts(responseText(payload), expectedIds); }
    catch (err) {
      if (attempt === 2) throw new Error('malformed checker reply twice for ' + label + ': ' + err.message);
      if (state.usage.estimatedCostUsd >= state.maxUsd) {
        state.complete = false;
        state.stopReason = '--max-usd cap reached before malformed-reply retry';
        throw new Error('malformed checker reply for ' + label + '; cost cap prevents the retry');
      }
      console.warn('Malformed JSON reply for ' + label + '; retrying once.');
    }
  }
  throw new Error('unreachable request state');
}

function requestSize(text) {
  const bytes = Buffer.byteLength(text, 'utf8');
  return { chars: text.length, bytes, approxTokens: Math.ceil(bytes / 4) };
}

function printDryRequest(label, prompt, count) {
  const size = requestSize(prompt);
  console.log(label + ': ' + count + ' item(s), ' + size.chars + ' chars, ' + size.bytes +
    ' UTF-8 bytes, ~' + size.approxTokens + ' input tokens');
}

function initialState(options, outDir, promptTemplate) {
  return {
    model: options.model,
    unit: options.unit || null,
    benchmark: !!options.bench,
    passes: options.passes,
    batchSize: options.batch,
    maxUsd: options['max-usd'],
    outDir,
    promptTemplate,
    apiKey: process.env.OPENROUTER_API_KEY,
    usage: { requests: 0, promptTokens: 0, completionTokens: 0, totalTokens: 0, estimatedCostUsd: 0 },
    requestUsage: [],
    items: new Map(),
    complete: true,
    stopReason: null,
  };
}

function rank(verdict) {
  return verdict === 'reject' ? 2 : verdict === 'fix' ? 1 : 0;
}

function addItemVerdict(state, key, verdict, pass, extra = {}) {
  let row = state.items.get(key);
  if (!row) {
    row = { id: extra.itemId || key, issues: [], passes: [], highRisk: !!extra.highRisk, verdict: 'pass' };
    if (extra.benchmarkId) row.benchmarkId = extra.benchmarkId;
    state.items.set(key, row);
  }
  row.highRisk ||= !!extra.highRisk;
  if (extra.benchmarkId) row.benchmarkId = extra.benchmarkId;
  row.passes.push(pass);
  const existing = new Set(row.issues.map(issue => JSON.stringify(issue)));
  for (const issue of verdict.issues) {
    const encoded = JSON.stringify(issue);
    if (!existing.has(encoded)) { row.issues.push(issue); existing.add(encoded); }
  }
  if (rank(verdict.verdict) > rank(row.verdict)) row.verdict = verdict.verdict;
  if (row.verdict !== 'reject' && row.issues.some(issue => issue.severity === 'medium' || issue.severity === 'high')) row.verdict = 'fix';
}

function addRenderedResults(state, rendered, verdicts, pass, onlyItemIds, highRiskIds) {
  const renderToItem = new Map(Object.entries(rendered.key).map(([renderId, info]) => [renderId, info.item]));
  const targets = onlyItemIds ? new Set(onlyItemIds) : null;
  for (const verdict of verdicts) {
    const itemId = renderToItem.get(verdict.id);
    if (!itemId || (targets && !targets.has(itemId))) continue;
    addItemVerdict(state, itemId, verdict, pass, { highRisk: highRiskIds.has(itemId) });
  }
}

function summaryData(state) {
  const items = [...state.items.values()].map(row => ({
    id: row.id,
    ...(row.benchmarkId ? { benchmarkId: row.benchmarkId } : {}),
    highRisk: row.highRisk,
    verdict: row.verdict,
    flags: [...new Set(row.issues.map(issue => issue.check))],
    issues: row.issues,
    passes: [...new Set(row.passes)],
  }));
  return {
    model: state.model,
    unit: state.unit,
    benchmark: state.benchmark,
    passesRequested: state.passes,
    batchSize: state.batchSize,
    maxUsd: state.maxUsd,
    complete: state.complete,
    stopReason: state.stopReason,
    items,
    usage: {
      requests: state.usage.requests,
      promptTokens: state.usage.promptTokens,
      completionTokens: state.usage.completionTokens,
      totalTokens: state.usage.totalTokens,
      estimatedCostUsd: Number(state.usage.estimatedCostUsd.toFixed(8)),
      requestDetails: state.requestUsage,
    },
  };
}

function writeJson(file, value) {
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
}

function canRequest(state) {
  if (state.usage.estimatedCostUsd >= state.maxUsd) {
    state.complete = false;
    state.stopReason = '--max-usd cap reached before next request';
    return false;
  }
  return true;
}

async function runUnit(options, state, plan, tempRoot) {
  for (let i = 0; i < plan.pass1Chunks.length; i++) {
    const groupChunk = plan.pass1Chunks[i];
    const batchNo = i + 1;
    const name = 'B' + String(batchNo).padStart(2, '0');
    const ids = flattenGroups(groupChunk);
    const rendered = renderWithBench(plan.file, ids, name, tempRoot);
    const expectedIds = Object.keys(rendered.key);
    const label = 'batch ' + name;
    if (!canRequest(state)) break;
    const verdicts = await requestVerdicts(state, label, rendered.md, expectedIds);
    writeJson(path.join(state.outDir, 'verdicts-' + String(batchNo).padStart(2, '0') + '.json'), verdicts);
    addRenderedResults(state, rendered, verdicts, 1, null, plan.highRiskIds);

    if (state.passes !== 2) continue;
    const highRiskInChunk = new Set(ids.filter(id => plan.highRiskIds.has(id)));
    const pass2Groups = plan.pass2Groups
      .map(group => ({ ids: group.ids.filter(id => highRiskInChunk.has(id)) }))
      .filter(group => group.ids.length);
    const pass2Chunks = chunkGroups(pass2Groups, options.batch);
    const pass2Results = [];
    for (let p = 0; p < pass2Chunks.length; p++) {
      const targetIds = flattenGroups(pass2Chunks[p]);
      const pass2Name = name + 'P' + String(p + 1).padStart(2, '0');
      const renderedAgain = renderWithBench(plan.file, targetIds, pass2Name, tempRoot);
      const expectedAgain = Object.keys(renderedAgain.key);
      if (!canRequest(state)) break;
      const second = await requestVerdicts(state, label + ' pass 2.' + (p + 1), renderedAgain.md, expectedAgain);
      const targetSet = new Set(targetIds);
      pass2Results.push(...second.filter(v => targetSet.has(renderedAgain.key[v.id]?.item)));
      addRenderedResults(state, renderedAgain, second, 2, targetIds, plan.highRiskIds);
    }
    if (pass2Results.length) {
      writeJson(path.join(state.outDir, 'verdicts-' + String(batchNo).padStart(2, '0') + '-pass2.json'), pass2Results);
    }
  }
}

function orderedValues(map, key, side, onlyIds) {
  return Object.keys(key)
    .filter(id => id.startsWith(side) && map.has(id) && (!onlyIds || onlyIds.has(id)))
    .map(id => map.get(id));
}

async function runBench(options, state, plan) {
  fs.copyFileSync(plan.keyFile, path.join(state.outDir, 'key.json'));
  const pass1 = { A: new Map(), B: new Map() };
  const pass2 = { A: new Map(), B: new Map() };

  for (const side of ['A', 'B']) {
    const batch = plan.batches[side];
    for (const request of batch.pass1Chunks) {
      const label = 'benchmark ' + side + '-' + String(request.chunkNumber).padStart(2, '0');
      if (!canRequest(state)) break;
      const verdicts = await requestVerdicts(state, label, request.text, request.ids);
      for (const verdict of verdicts) {
        pass1[side].set(verdict.id, verdict);
        const itemId = plan.key[verdict.id].item;
        addItemVerdict(state, verdict.id, verdict, 1, {
          itemId, highRisk: plan.highRiskIds.has(verdict.id), benchmarkId: verdict.id,
        });
      }
      writeJson(path.join(state.outDir, 'verdicts-' + side + '.json'), orderedValues(pass1[side], batch.key, side));
    }

    if (state.passes !== 2 || !state.complete) continue;
    const requests = chunkBenchmarkText(batch.pass2Header, batch.pass2Groups, options.batch);
    for (const request of requests) {
      const label = 'benchmark ' + side + '-pass2-' + String(request.chunkNumber).padStart(2, '0');
      if (!canRequest(state)) break;
      const verdicts = await requestVerdicts(state, label, request.text, request.ids);
      for (const verdict of verdicts) {
        if (!plan.highRiskIds.has(verdict.id)) continue;
        pass2[side].set(verdict.id, verdict);
        const itemId = plan.key[verdict.id].item;
        addItemVerdict(state, verdict.id, verdict, 2, { itemId, highRisk: true, benchmarkId: verdict.id });
      }
      writeJson(path.join(state.outDir, 'verdicts-' + side + '-pass2.json'),
        orderedValues(pass2[side], batch.key, side, plan.highRiskIds));
    }
  }
}

// rows: benchmark id (A01...) -> { verdict, issues } (the merged verdict over the passes).
export function benchmarkRates(key, rows) {
  const pct = (n, d) => d ? (100 * n / d).toFixed(1) + '%' : 'n/a';
  const out = { seeded: 0, flagged: 0, planted: 0, clean: 0, falseFlags: 0, missing: [], byType: {} };
  for (const [id, info] of Object.entries(key)) {
    const row = rows.get(id);
    if (!row) { out.missing.push(id); continue; }
    const flagged = row.verdict !== 'pass';
    if (!info.seeded) {
      out.clean++;
      if (flagged) out.falseFlags++;
      continue;
    }
    const checks = PLANTED_CHECKS[info.type];
    if (!checks) throw new Error('no checks mapped for planted type "' + info.type + '": add it to PLANTED_CHECKS');
    const planted = flagged && (row.issues || []).some(issue => checks.includes(issue.check) && issue.severity !== 'low');
    const t = out.byType[info.type] ||= { n: 0, flagged: 0, planted: 0 };
    out.seeded++; t.n++;
    if (flagged) { out.flagged++; t.flagged++; }
    if (planted) { out.planted++; t.planted++; }
  }
  out.flaggedRate = pct(out.flagged, out.seeded);
  out.plantedRate = pct(out.planted, out.seeded);
  out.falseFlagRate = pct(out.falseFlags, out.clean);
  return out;
}

function stateRows(state) {
  return new Map([...state.items.values()].map(row => [row.benchmarkId, row]));
}

function printBenchRates(rates) {
  const types = Object.entries(rates.byType);
  console.log('Benchmark, flagged anything: ' + rates.flagged + '/' + rates.seeded + ' seeded items (' + rates.flaggedRate + '): ' +
    types.map(([t, r]) => t + ' ' + r.flagged + '/' + r.n).join(', '));
  console.log('Benchmark, flagged the planted defect: ' + rates.planted + '/' + rates.seeded + ' (' + rates.plantedRate + '): ' +
    types.map(([t, r]) => t + ' ' + r.planted + '/' + r.n).join(', '));
  console.log('  (a catch is a fix or reject with a medium or high issue in the check its type maps to, PLANTED_CHECKS;' +
    ' adjudicate the flags by hand, as docs/boards/bench/REPORT.md did, before trusting the number)');
  console.log('Benchmark, flags on clean items: ' + rates.falseFlags + '/' + rates.clean + ' (' + rates.falseFlagRate +
    '; each one is a real defect or a false alarm: adjudicate)');
  if (rates.missing.length) console.log('Benchmark, no verdict for: ' + rates.missing.join(', '));
}

// The 5 listed ids nearest to a wanted one, for a clear error when --model isn't on OpenRouter's list.
export function closestModels(wanted, ids, n = 5) {
  const dist = (a, b) => {
    const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      let last = prev[0]; prev[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const here = prev[j];
        prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, last + (a[i - 1] === b[j - 1] ? 0 : 1));
        last = here;
      }
    }
    return prev[b.length];
  };
  const w = wanted.toLowerCase();
  return ids.map(id => ({ id, d: dist(w, id.toLowerCase()) - (id.toLowerCase().includes(w.split('/').pop()) ? 5 : 0) }))
    .sort((a, b) => a.d - b.d || a.id.localeCompare(b.id)).slice(0, n).map(x => x.id);
}

async function checkModel(model) {
  let payload;
  try {
    const response = await fetch(OPENROUTER_MODELS, { signal: AbortSignal.timeout(30000) });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    payload = await response.json();
  } catch (err) {
    throw new Error('could not read OpenRouter\'s model list (' + err.message + '); the run checks --model against it before spending anything');
  }
  const models = Array.isArray(payload?.data) ? payload.data : [];
  const found = models.find(m => m.id === model);
  if (!found) {
    throw new Error('OpenRouter does not list --model ' + model + '. Closest: ' + closestModels(model, models.map(m => m.id)).join(', '));
  }
  const perMillion = v => Number.isFinite(Number(v)) ? '$' + (Number(v) * 1e6).toFixed(2) : 'unknown';
  console.log('Model ' + model + ': ' + perMillion(found.pricing?.prompt) + ' per million input tokens, ' +
    perMillion(found.pricing?.completion) + ' per million output tokens.');
}

// Code checks first: never spend a checker on what a script can prove (PLAN_V2 item 9).
function lintFirst(file) {
  // A unit's own file is linted as the unit, so a question whose case is homed in another unit finds that case.
  const unit = /^src\/boards\/units\/([^/]+)\/items\.js$/.exec(rel(file));
  const what = unit ? ['--unit', unit[1]] : [file];
  try {
    execFileSync(process.execPath, [path.join(ROOT, 'tools/boards/lint-items.mjs'), ...what, '--quiet'], { cwd: ROOT, stdio: 'pipe' });
  } catch (err) {
    const detail = [err.stdout, err.stderr].map(x => (x ? String(x).trim() : '')).filter(Boolean).join('\n');
    throw new Error('the code checks failed on ' + rel(file) + ' (fix these first; they cost no tokens):\n' + detail);
  }
}

// Repository-relative when inside it (what a prompt or a committed plan.json should say), absolute otherwise.
function rel(file) {
  const r = path.relative(ROOT, path.resolve(file));
  return !r || r.startsWith('..') || path.isAbsolute(r) ? path.resolve(file) : r.split(path.sep).join('/');
}

// The checker prompt with its batch and verdicts paths filled in (repository-relative: run the agents from the root).
function agentPrompt(template, batchFile, verdictsFile) {
  const tick = String.fromCharCode(96);
  for (const mark of ['{BATCH}', '{OUT}']) {
    if (!template.includes(tick + mark + tick)) throw new Error('checker prompt is missing its ' + mark + ' placeholder');
  }
  const body = template.slice(template.indexOf('\n---\n') >= 0 ? template.indexOf('\n---\n') + 5 : 0).trim();
  return body.split(tick + '{BATCH}' + tick).join(tick + rel(batchFile) + tick)
    .split(tick + '{OUT}' + tick).join(tick + rel(verdictsFile) + tick) + '\n';
}

function renderTo(outDir, itemsFile, ids, name, seed) {
  try {
    execFileSync(process.execPath, [
      BENCH, 'render', '--items', itemsFile, '--ids', ids.join(','), '--out', outDir, '--name', name, '--rng', String(seed),
    ], { cwd: ROOT, stdio: 'pipe' });
  } catch (err) {
    throw new Error('bench.mjs render failed: ' + (err.stderr ? String(err.stderr).trim() : err.message));
  }
  return JSON.parse(fs.readFileSync(path.join(outDir, 'key-' + name + '.json'), 'utf8'));
}

function writePrompt(outDir, template, entry) {
  fs.writeFileSync(path.join(outDir, entry.prompt), agentPrompt(template, path.join(outDir, entry.batch), path.join(outDir, entry.verdicts)));
}

function prepareUnit(options, plan, template, outDir) {
  const batches = [];
  const add = (name, pass, ids, seed) => {
    const key = renderTo(outDir, plan.file, ids, name, seed);
    const entry = {
      name, pass, batch: 'batch-' + name + '.md', key: 'key-' + name + '.json', prompt: 'prompt-' + name + '.md',
      verdicts: 'verdicts-' + name + '.json', items: Object.keys(key).length,
      // pass 2 counts only the high-risk items it was rendered for; their case siblings come along as context
      targets: pass === 2 ? Object.values(key).filter(k => k.changed).map(k => k.item) : null,
    };
    writePrompt(outDir, template, entry);
    batches.push(entry);
  };
  plan.pass1Chunks.forEach((chunk, i) => add('B' + String(i + 1).padStart(2, '0'), 1, flattenGroups(chunk), 7));
  if (options.passes === 2) {
    chunkGroups(plan.pass2Groups, options.batch).forEach((chunk, i) => add('P' + String(i + 1).padStart(2, '0'), 2, flattenGroups(chunk), 11));
  }
  return { kind: 'unit', unit: plan.unit, itemsFile: rel(plan.file), highRisk: [...plan.highRiskIds], batches };
}

function prepareBench(options, plan, template, outDir) {
  fs.copyFileSync(plan.keyFile, path.join(outDir, 'key.json'));
  const batches = [];
  const add = (name, pass, request) => {
    const entry = {
      name, pass, batch: 'batch-' + name + '.md', key: 'key.json', prompt: 'prompt-' + name + '.md', verdicts: 'verdicts-' + name + '.json',
      expected: request.ids, targets: pass === 2 ? request.targetIds : null, items: request.ids.length,
    };
    fs.writeFileSync(path.join(outDir, entry.batch), request.text);
    writePrompt(outDir, template, entry);
    batches.push(entry);
  };
  for (const side of ['A', 'B']) {
    const batch = plan.batches[side];
    for (const request of batch.pass1Chunks) add(side + String(request.chunkNumber).padStart(2, '0'), 1, request);
    if (options.passes === 2) {
      for (const request of chunkBenchmarkText(batch.pass2Header, batch.pass2Groups, options.batch)) {
        add(side + 'P' + String(request.chunkNumber).padStart(2, '0'), 2, request);
      }
    }
  }
  return { kind: 'bench', highRisk: [...plan.highRiskIds], batches };
}

function collect(dir) {
  const outDir = path.resolve(dir);
  const planFile = path.join(outDir, 'plan.json');
  if (!fs.existsSync(planFile)) throw new Error('no plan.json in ' + outDir + ' (run --prepare first)');
  const plan = JSON.parse(fs.readFileSync(planFile, 'utf8'));
  const state = initialState({ model: 'checker agents (--prepare)', unit: plan.unit, bench: plan.kind === 'bench', passes: plan.passes, batch: plan.batchSize, 'max-usd': 0 }, outDir, '');
  const highRisk = new Set(plan.highRisk || []);
  const benchKey = plan.kind === 'bench' ? JSON.parse(fs.readFileSync(path.join(outDir, 'key.json'), 'utf8')) : null;
  const missing = [], bad = [];
  for (const b of plan.batches) {
    const file = path.join(outDir, b.verdicts);
    if (!fs.existsSync(file)) { missing.push(b.name); continue; }
    let verdicts;
    try {
      if (benchKey) verdicts = parseVerdicts(fs.readFileSync(file, 'utf8'), b.expected);
      else {
        const key = JSON.parse(fs.readFileSync(path.join(outDir, b.key), 'utf8'));
        verdicts = parseVerdicts(fs.readFileSync(file, 'utf8'), Object.keys(key));
        addRenderedResults(state, { key }, verdicts, b.pass, b.targets, highRisk);
        continue;
      }
    } catch (err) { bad.push(b.name + ': ' + err.message); continue; }
    const targets = b.targets ? new Set(b.targets) : null;
    for (const v of verdicts) {
      if (targets && !targets.has(v.id)) continue;
      addItemVerdict(state, v.id, v, b.pass, { itemId: benchKey[v.id].item, highRisk: highRisk.has(v.id), benchmarkId: v.id });
    }
  }
  state.complete = !missing.length && !bad.length;
  if (missing.length) state.stopReason = 'no verdicts file yet for ' + missing.join(', ');
  if (bad.length) state.stopReason = [state.stopReason, 'unreadable verdicts: ' + bad.join('; ')].filter(Boolean).join('; ');
  const summary = summaryData(state);
  delete summary.usage;
  delete summary.maxUsd;
  if (benchKey) summary.benchmarkRates = benchmarkRates(benchKey, stateRows(state));
  writeJson(path.join(outDir, 'summary.json'), summary);

  const rows = summary.items, count = v => rows.filter(r => r.verdict === v).length;
  const high = rows.filter(r => r.issues.some(i => i.severity === 'high')).length;
  console.log('Collected ' + (plan.batches.length - missing.length - bad.length) + '/' + plan.batches.length + ' batches: ' +
    rows.length + ' items, ' + count('pass') + ' pass, ' + count('fix') + ' fix, ' + count('reject') + ' reject; ' +
    high + ' with a high issue. Wrote ' + rel(path.join(outDir, 'summary.json')) + '.');
  for (const line of bad) console.log('Unreadable: ' + line);
  if (missing.length) console.log('Still waiting for: ' + missing.join(', '));
  if (summary.benchmarkRates) printBenchRates(summary.benchmarkRates);
  return state.complete;
}

function printTotals(state) {
  console.log('Usage: ' + state.usage.promptTokens + ' prompt + ' + state.usage.completionTokens +
    ' completion = ' + state.usage.totalTokens + ' tokens; estimated cost $' +
    state.usage.estimatedCostUsd.toFixed(4) + ' across ' + state.usage.requests + ' request(s).');
}

function printBenchDryRun(options, plan, promptTemplate) {
  for (const side of ['A', 'B']) {
    const batch = plan.batches[side];
    for (const request of batch.pass1Chunks) {
      printDryRequest('benchmark ' + side + '-' + String(request.chunkNumber).padStart(2, '0'),
        promptFor(promptTemplate, request.text), request.ids.length);
    }
    if (options.passes === 2) {
      const requests = chunkBenchmarkText(batch.pass2Header, batch.pass2Groups, options.batch);
      for (const request of requests) {
        printDryRequest('benchmark ' + side + '-pass2-' + String(request.chunkNumber).padStart(2, '0'),
          promptFor(promptTemplate, request.text), request.ids.length);
      }
    }
  }
}

function printUnitDryRun(options, plan, promptTemplate, tempRoot) {
  for (let i = 0; i < plan.pass1Chunks.length; i++) {
    const ids = flattenGroups(plan.pass1Chunks[i]);
    const rendered = renderWithBench(plan.file, ids, 'D' + String(i + 1).padStart(2, '0'), tempRoot);
    printDryRequest('batch ' + String(i + 1).padStart(2, '0'),
      promptFor(promptTemplate, rendered.md), Object.keys(rendered.key).length);
  }
  if (options.passes === 2) {
    const chunks = chunkGroups(plan.pass2Groups, options.batch);
    for (let i = 0; i < chunks.length; i++) {
      const ids = flattenGroups(chunks[i]);
      const rendered = renderWithBench(plan.file, ids, 'DP' + String(i + 1).padStart(2, '0'), tempRoot);
      printDryRequest('pass 2 batch ' + String(i + 1).padStart(2, '0'),
        promptFor(promptTemplate, rendered.md), Object.keys(rendered.key).length);
    }
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help || process.argv.length <= 2) { console.log(helpText()); return; }
  validateOptions(options);
  const mode = runMode(options);
  if (mode === 'collect') {
    if (!collect(options.collect)) process.exitCode = 1;
    return;
  }

  const promptTemplate = fs.readFileSync(options.audit ? AUDIT_FILE : PROMPT_FILE, 'utf8');
  const outDir = outputPath(options);
  const facts = loadFacts();
  const unitPlan = () => {
    const plan = buildUnitPlan(options.unit, options.ids, facts, options.batch, options.items);
    if (mode !== 'dry') lintFirst(plan.file);
    return plan;
  };
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), mode === 'dry' ? 'boards-checker-dry-' : 'boards-checker-'));

  try {
    if (mode === 'dry') {
      if (options.bench) printBenchDryRun(options, readBenchPlan(facts, options.batch), promptTemplate);
      else printUnitDryRun(options, unitPlan(), promptTemplate, tempRoot);
      return;
    }

    if (mode === 'prepare') {
      if (!options.prepare) console.log('No OPENROUTER_API_KEY, so this prepares the batches for Claude checker agents (the standing pipeline) and calls no model.');
      const plan = options.bench ? readBenchPlan(facts, options.batch) : unitPlan();
      prepareOutput(outDir);
      const manifest = options.bench ? prepareBench(options, plan, promptTemplate, outDir) : prepareUnit(options, plan, promptTemplate, outDir);
      Object.assign(manifest, { passes: options.passes, batchSize: options.batch, prepared: new Date().toISOString().slice(0, 10) });
      writeJson(path.join(outDir, 'plan.json'), manifest);
      const pass2 = manifest.batches.filter(b => b.pass === 2).length;
      console.log('Wrote ' + manifest.batches.length + ' batches to ' + rel(outDir) + ' (' + (manifest.batches.length - pass2) + ' first-pass' +
        (options.passes === 2 ? ', ' + pass2 + ' second-pass for the high-risk items' : '') + ').');
      console.log('Next: give each prompt-*.md to its own fresh-context checker agent, run from the repository root, with');
      console.log('no other context (it reads only its batch and writes only its verdicts file). Then:');
      console.log('  node tools/boards/check-items.mjs --collect ' + rel(outDir));
      return;
    }

    await checkModel(options.model);
    prepareOutput(outDir);
    const state = initialState(options, outDir, promptTemplate);
    let plan = null, failure = null;
    try {
      if (options.bench) {
        plan = readBenchPlan(facts, options.batch);
        await runBench(options, state, plan);
      } else {
        plan = unitPlan();
        await runUnit(options, state, plan, tempRoot);
      }
    } catch (err) {
      failure = err;
      state.complete = false;
      state.stopReason = err.message;
    } finally {
      const summary = summaryData(state);
      if (options.bench && plan) summary.benchmarkRates = benchmarkRates(plan.key, stateRows(state));
      writeJson(path.join(outDir, 'summary.json'), summary);
      printTotals(state);
    }

    if (failure) throw failure;
    if (options.bench && state.complete) printBenchRates(benchmarkRates(plan.key, stateRows(state)));
    if (!state.complete) console.log('Stopped: ' + state.stopReason);
    else console.log('Wrote results to ' + outDir);
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(err => {
    console.error('check-items: ' + err.message);
    process.exitCode = 1;
  });
}
