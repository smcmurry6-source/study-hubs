// node tools/boards/guess-rate.mjs [--ids]
// How often a student who knows nothing would be right by always picking the shortest choice, the longest choice, or
// one position in a question whose order is fixed. One Markdown row per unit, for the batch reports (QB-05).
// A tie for shortest or longest counts as a share (two tied choices, one of them the answer: half). Chance is the
// average of 1 / (number of choices). --ids lists the fixed-order questions, sorted by whether their choices are a scale.
import { readdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, '../../src/boards/units');
const pct = (n, d) => (d ? Math.round(100 * n / d) + '%' : '-');

export function rates(items) {
  const r = { n: 0, short: 0, long: 0, chance: 0, fixed: 0, pos: [0, 0, 0, 0, 0] };
  for (const q of items) {
    const len = q.choices.map(c => c.length);
    const share = v => (len[q.answer] === v ? 1 / len.filter(x => x === v).length : 0);
    r.n++;
    r.short += share(Math.min(...len));
    r.long += share(Math.max(...len));
    r.chance += 1 / len.length;
    if (q.fixed) { r.fixed++; r.pos[q.answer]++; }
  }
  return r;
}

// A scale: every choice starts with a number, or carries one and all go up or all go down.
export function isScale(q) {
  const nums = q.choices.map(c => c.replace(/(\d),(?=\d{3})/g, '$1').match(/\d+(\.\d+)?/)).map(m => (m ? +m[0] : NaN));
  if (nums.some(Number.isNaN)) return false;
  const up = nums.every((v, i) => !i || v >= nums[i - 1]), down = nums.every((v, i) => !i || v <= nums[i - 1]);
  return up || down;
}

if (process.argv[1] === import.meta.filename) {
  const units = readdirSync(root).filter(u => existsSync(path.join(root, u, 'items.js')));
  const all = {};
  for (const u of units) all[u] = require(path.join(root, u, 'items.js')).items.filter(q => q.checked);
  const row = (name, r) => `| ${name} | ${r.n} | ${pct(r.short, r.n)} | ${pct(r.long, r.n)} | ${pct(r.chance, r.n)} | ${r.fixed} | ` +
    `${r.pos.slice(0, 4).join(' / ')}${r.pos[4] ? ' / ' + r.pos[4] : ''} |`;
  console.log('| Unit | Questions | Shortest is right | Longest is right | Chance | Fixed order | Answer at A / B / C / D |');
  console.log('|---|---:|---:|---:|---:|---:|---|');
  for (const u of units) console.log(row('`' + u + '`', rates(all[u])));
  const every = Object.values(all).flat();
  console.log(row('**All**', rates(every)));
  const fixed = every.filter(q => q.fixed), scale = fixed.filter(isScale), other = fixed.filter(q => !isScale(q));
  const spread = list => rates(list).pos.slice(0, 5).join(' / ');
  console.log(`\nFixed order: ${fixed.length}. Choices on a number scale: ${scale.length} (${spread(scale)}). Others: ${other.length} (${spread(other)}).`);
  if (process.argv.includes('--ids')) for (const q of other) console.log(`${q.id} [${'ABCDE'[q.answer]}] ${q.choices.join(' | ')}`);
}
