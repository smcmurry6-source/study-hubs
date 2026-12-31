// node --test tools/boards/review-trail.test.mjs
import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { readings, trail } from './review-trail.mjs';

const q = { id: 'b-x-0001', stem: 'Which one?', choices: ['Red', 'Blue', 'Green'], answer: 1, ex: 'Blue is right.', why: ['Not red.', 'Correct. Blue.', 'Not green.'], cue: 'Think blue.' };
const batch = `# Batch B01\n\n### R01\n\n**Stem:** Which one?\n\nA. Green\nB. Red\nC. Blue\n\n**Keyed answer:** C\n\n**Explanation:** Blue is right.\n\n**Why each option:**\n- A: Not green.\n- B: Not red.\n- C: Correct. Blue.\n\n**Memory cue:** Think blue.\n\n**Tags:** x\n`;
function saved(verdict, seeded = false) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'trail-')), put = (f, s) => fs.writeFileSync(path.join(dir, f), s);
  put('batch-B01.md', batch); put('key-B01.json', JSON.stringify({ R01: { item: q.id, seeded } }));
  if (verdict) put('verdicts-B01.json', JSON.stringify([{ id: 'R01', verdict, issues: [] }]));
  return readings([dir]);
}
const group = (item, seen) => Object.entries(trail([item], seen)).filter(([, ids]) => ids.length).map(([k]) => k).join('+');

test('a question read as published, in another order', () => assert.equal(group(q, saved('pass')), 'full'));
test('an edited reason, explanation or cue', () => {
  assert.equal(group({ ...q, why: ['Never red.', q.why[1], q.why[2]] }, saved('pass')), 'teaching');
  assert.equal(group({ ...q, ex: 'It is blue.' }, saved('pass')), 'teaching');
  assert.equal(group({ ...q, cue: '' }, saved('pass')), 'teaching');
});
test('a changed stem, choice or key', () => {
  assert.equal(group({ ...q, stem: 'Which two?' }, saved('pass')), 'question');
  assert.equal(group({ ...q, choices: ['Pink', 'Blue', 'Green'] }, saved('pass')), 'question');
  assert.equal(group({ ...q, answer: 0 }, saved('pass')), 'question');
});
test('no verdict, or a planted mistake, is no reading', () => { assert.equal(group(q, saved(null)), 'never'); assert.equal(group(q, saved('pass', true)), 'never'); });
test('only flagged readings', () => assert.equal(group(q, saved('fix')), 'full+flagged'));
