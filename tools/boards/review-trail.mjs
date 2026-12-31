// Traces every published boards question back to the reader who saw the words students see now.
//   node tools/boards/review-trail.mjs [--list]    --list names the questions behind each count
// It compares the built bank with every saved check, audit and fresh read (docs/boards/verify and docs/boards/bench): the batch
// file a reader was given, its key and its verdicts. Nothing is written. A reader is an agent that didn't write the question. No person has read them.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const norm = s => String(s || '').normalize('NFKC').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
const lines = (s, re) => [...s.matchAll(re)].map(m => [m[1], norm(m[2])]);

/* one question as a batch file printed it (bench.mjs itemMd) */
export function parseItem(text) {
  const get = re => (text.match(re) || [])[1] || '';
  const choices = lines(get(/\*\*Stem:\*\* [\s\S]*?\n\n(A\. [\s\S]*?)\n\n\*\*Keyed/), /^([A-E])\. (.*)$/gm), by = Object.fromEntries(choices);
  const why = lines(get(/\*\*Why each option:\*\*\n([\s\S]*?)\n\n/), /^- ([A-E]): (.*)$/gm);
  return { stem: norm(get(/\*\*Stem:\*\* ([\s\S]*?)\n\nA\. /)), choices: choices.map(c => c[1]), key: by[get(/\*\*Keyed answer:\*\* ([A-E])/)],
    ex: norm(get(/\*\*Explanation:\*\* ([\s\S]*?)\n\n\*\*Why/)), why: Object.fromEntries(why.map(([l, w]) => [by[l], w])), cue: norm(get(/\*\*Memory cue:\*\* (.*)/)) };
}
export const published = q => ({ stem: norm(q.stem), choices: q.choices.map(norm), key: norm(q.choices[q.answer]), ex: norm(q.ex),
  why: Object.fromEntries(q.choices.map((c, i) => [norm(c), norm(q.why[i])])), cue: norm(q.cue) });
export const sameQuestion = (a, b) => a.stem === b.stem && a.key === b.key && [...a.choices].sort().join('\n') === [...b.choices].sort().join('\n');
export const sameTeaching = (a, b) => a.ex === b.ex && a.cue === b.cue && Object.keys(b.why).every(c => a.why[c] === b.why[c]);

export function readings(dirs) {
  const out = new Map();
  const walk = dir => {
    const names = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of names) {
      const p = path.join(dir, e.name), name = (e.name.match(/^batch-(.+)\.md$/) || [])[1];
      if (e.isDirectory()) { walk(p); continue; }
      if (!name || !fs.existsSync(path.join(dir, `key-${name}.json`))) continue;
      const key = JSON.parse(fs.readFileSync(path.join(dir, `key-${name}.json`), 'utf8'));
      const verdicts = names.filter(n => n.name === `verdicts-${name}.json` || n.name.startsWith(`verdicts-${name}-`)).flatMap(n => JSON.parse(fs.readFileSync(path.join(dir, n.name), 'utf8')));
      for (const part of fs.readFileSync(p, 'utf8').split(/^### /m).slice(1)) {
        const id = part.match(/^\S+/)[0], given = verdicts.filter(v => v.id === id);
        if (!key[id] || key[id].seeded || !given.length) continue;            // a planted mistake, or a batch nobody answered
        const item = key[id].item;
        if (!out.has(item)) out.set(item, []);
        out.get(item).push({ dir: path.relative(root, dir), ...parseItem(part), verdicts: given });
      }
    }
  };
  dirs.forEach(walk);
  return out;
}

/* full: these exact words were read. teaching: only the explanation, a reason or the cue changed since. question: the stem, a choice or the key did. never: no reading saved */
export function trail(questions, seen) {
  const groups = { full: [], teaching: [], question: [], never: [] }, flagged = [];
  for (const q of questions) {
    const now = published(q), all = seen.get(q.id) || [], same = all.filter(r => sameQuestion(now, r)), exact = same.filter(r => sameTeaching(r, now));
    groups[exact.length ? 'full' : same.length ? 'teaching' : all.length ? 'question' : 'never'].push(q.id);
    if (exact.length && !exact.some(r => r.verdicts.some(v => v.verdict === 'pass'))) flagged.push(q.id);
  }
  return { ...groups, flagged };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { pub } = createRequire(import.meta.url)('../build-boards.js').build({});
  const seen = readings(['docs/boards/verify', 'docs/boards/bench'].map(d => path.join(root, d))), t = trail(pub.items, seen);
  const rows = [['full', 'Read exactly as published'], ['teaching', 'Question read as published, explanation, a reason or the cue edited since'], ['question', 'Stem, a choice or the key reworded since'], ['never', 'No reading saved'], ['flagged', 'Read exactly as published, and no reader passed it']];
  console.log(`${pub.items.length} published questions\n\n| | Questions |\n|---|---:|\n` + rows.map(([k, what]) => `| ${what} | ${t[k].length} |`).join('\n'));
  if (process.argv.includes('--list')) for (const [k, what] of rows.slice(1)) console.log(`\n${what}: ${t[k].join(' ') || 'none'}`);
}
