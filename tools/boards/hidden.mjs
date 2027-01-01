#!/usr/bin/env node
// The hidden-image test (docs/boards/bank/REVIEW.md, "Interpretation test"): can a strong student answer an image question
// from its words alone? Two fresh readers each get the words without the image and say how sure they are of every choice.
//   node tools/boards/hidden.mjs --prepare --ids b-rad-0190,b-rad-0191 --out docs/boards/verify/<batch>-h1
//   (one fresh agent per prompt-*.md, which writes answers-*.json)
//   node tools/boards/hidden.mjs --score docs/boards/verify/<batch>-h1
// A question passes when neither reader is over 65% sure of the right answer.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), LIMIT = 65, READERS = ['a', 'b'];

export function bank() {
  const require = createRequire(import.meta.url), dir = path.join(ROOT, 'src/boards/units');
  const units = fs.readdirSync(dir).map(u => path.join(dir, u, 'items.js')).filter(p => fs.existsSync(p)).map(p => require(p));
  return { items: units.flatMap(u => u.items), cases: units.flatMap(u => u.cases || []) };
}
/* the words a student sees, with nothing about what the image shows */
export function sheet(ids, { items, cases }) {
  const out = [], shown = new Set();
  const box = b => [`Patient: ${b.patient}`, `Chief complaint: ${b.cc}`, `History: ${b.hx.join('; ')}`, `Findings: ${b.findings.join('; ')}`];
  for (const id of ids) {
    const q = items.find(i => i.id === id); if (!q) throw new Error('no question ' + id);
    const c = q.case && cases.find(x => x.id === q.case);
    if (c && !shown.has(c.id)) {
      shown.add(c.id);
      out.push(`## Patient (the questions marked ${c.id} share it)`, ...box(c.box), ...(c.stim?.length ? ['(An image is shown with this patient.)'] : []), '');
    }
    out.push(`### ${id}${c ? ` (${c.id})` : ''}`, ...(q.img ? ['(An image is shown with this question.)'] : []), ...(q.pbox ? box(q.pbox) : []), q.stem, ...q.choices.map((t, i) => `${'ABCDE'[i]}. ${t}`), '');
  }
  return out.join('\n');
}
/* one line per question: how sure each reader was of the right answer, and whether it passes */
export function score(ids, items, readers) {
  return ids.map(id => {
    const key = 'ABCDE'[items.find(i => i.id === id).answer], rows = readers.map(r => r.find(x => x.id === id));
    if (rows.some(r => !r || typeof r.p?.[key] !== 'number')) throw new Error(`${id}: a reader has no percentage for ${key}`);
    const sure = rows.map(r => r.p[key]);
    return { id, key, sure, picked: rows.map(r => r.answer), pass: sure.every(n => n <= LIMIT), clues: rows.map(r => r.clue || '') };
  });
}
const prompt = (questions, answers) => `You are a strong final-year dental student. Read ONE file: ${questions}. Each question there normally has an image, and you
don't get it. Don't open any other file, search anything or look for the image. For each question choose the best answer
from the words alone. Give the calibrated percentage you put on EACH choice (they add up to 100), and one sentence on what in
the words pushed you. With your Write tool, write a JSON array to ${answers}:
[{"id":"...","answer":"A","p":{"A":40,"B":30,"C":20,"D":10},"clue":"..."}]
Write nothing anywhere else. Reply with just "done".
`;
function main() {
  const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : ''; }, all = bank();
  if (process.argv.includes('--prepare') && arg('ids') && arg('out')) {
    const ids = arg('ids').split(','), out = arg('out'); fs.mkdirSync(out, { recursive: true });
    if (fs.existsSync(path.join(out, 'questions.md'))) throw new Error(out + ' already holds a test: use a new folder');
    fs.writeFileSync(path.join(out, 'questions.md'), sheet(ids, all)); fs.writeFileSync(path.join(out, 'ids.json'), JSON.stringify(ids) + '\n');
    for (const r of READERS) fs.writeFileSync(path.join(out, `prompt-${r}.md`), prompt(path.join(out, 'questions.md'), path.join(out, `answers-${r}.json`)));
    console.log(`${ids.length} questions. Give each prompt-*.md in ${out} to its own fresh reader, then --score ${out}`);
  } else if (arg('score')) {
    const dir = arg('score'), read = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    const rows = score(read('ids.json'), all.items, READERS.map(r => read(`answers-${r}.json`)));
    for (const r of rows) console.log(`${r.pass ? 'pass' : 'FAIL'}  ${r.id}  key ${r.key}: ${r.sure.join('% and ')}% sure, picked ${r.picked.join(' and ')}${r.pass ? '' : '\n      ' + r.clues.join('\n      ')}`);
    fs.writeFileSync(path.join(dir, 'score.json'), JSON.stringify(rows, null, 1) + '\n');
    console.log(`${rows.filter(r => r.pass).length} of ${rows.length} need their image`);
  } else { console.error('See the top of tools/boards/hidden.mjs'); process.exitCode = 2; }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
