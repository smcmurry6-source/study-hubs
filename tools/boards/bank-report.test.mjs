import assert from 'node:assert/strict';
import test from 'node:test';
import { inventory, markdown, readBank } from './bank-report.mjs';
import boards from '../../src/boards/config.js';

function fixture() {
  const patient = { id: 'c-perio-0001', checked: true, items: ['b-perio-0001', 'b-medcx-0001'] };
  const base = { checked: true, cog: 2, cc: 'CC15', fk: 'FK1', concept: 'shared' };
  const a = { ...base, id: patient.items[0], lec: 'perio', case: patient.id, cc2: ['CC16', 'CC56'], fk2: ['FK2'] };
  const b = { ...base, id: patient.items[1], lec: 'medcx', case: patient.id, cc: 'CC16', fk: 'FK10', cog: 3 };
  const solo = { ...base, id: 'b-perio-0002', lec: 'perio', pbox: [['Patient', 'A']], cc: 'CC39', concept: 'other' };
  const draft = { ...solo, checked: null, id: 'b-perio-0003', cog: 1 };
  const units = [{ items: [a, solo, draft], cases: [patient] }, { items: [b], cases: [] }];
  const pub = { items: [a, b, solo], cases: [patient] };
  const config = { UNITS: ['perio', 'medcx'], EXAM: boards.EXAM };
  const registry = '# registry\nb-perio-0004 retired\n' + pub.items.map(q => q.id).join('\n');
  function report(built = structuredClone(pub), ids = registry) {
    return inventory({ config, units, pub }, built, ids);
  }
  return { report, patient, a, b, solo, draft, pub, registry };
}

test('a shared case counts once, a patient box alone stays standalone', () => {
  const { checked: p, pending, combined, retired } = fixture().report();
  assert.equal(p.byUnit.medcx.linked, 1);
  assert.equal(p.byUnit.medcx.cases, 0);
  assert.equal(p.byUnit.perio.cases, 1);
  assert.equal(p.practice['Fields of dentistry'], 1);
  assert.equal(p.practice['Clinical management'], 0);
  assert.equal(p.practice['Questions in shared cases'], 2);
  assert.equal(p.total.concepts, 2);
  assert.equal(p.byUnit.perio.singles, 2);
  assert.equal(p.byUnit.medcx.singles, 1);
  assert.equal(p.total.singles, 1);
  assert.equal(combined.total.singles, 0);
  assert.deepEqual(p.total.levels, [0, 2, 1]);
  assert.deepEqual(pending.total.levels, [1, 0, 0]);
  assert.equal(retired.perio, 1);
  assert.match(markdown(fixture().report()), /\| Total \| 3 \| 1 \| 4 \|/);
});

test('primary tags alone feed the matrix, including case questions', () => {
  const { checked: p } = fixture().report();
  assert.equal(p.secondary.CC16, 1);
  assert.equal(p.secondary.CC56, 1);
  assert.equal(p.primary.CC56, 0);
  assert.equal(p.secondary.FK2, 1);
  assert.equal(p.matrix[0].FK2, 0);
  assert.equal(p.matrix[0].FK1, 1);
  assert.equal(p.matrix[1].FK10, 1);
  assert.equal(p.matrix[2].FK1, 1);
});

test('member and case images link one patient, reused assets count once', () => {
  const { report, patient, a, b, solo } = fixture();
  solo.img = 'one';
  a.img = 'one';
  assert.deepEqual(report().checked.images, { visualStandalone: 1, visualCases: 1, assets: 1 });
  delete a.img;
  patient.stim = ['two'];
  assert.deepEqual(report().checked.images, { visualStandalone: 1, visualCases: 1, assets: 2 });
  b.img = 'three';
  assert.deepEqual(report().checked.images, { visualStandalone: 1, visualCases: 1, assets: 3 });
});

test('an unchecked item holds the entire case out of the checked pool', () => {
  const { report, b, pub, solo } = fixture();
  b.checked = null;
  assert.throws(() => report(), /unchecked or repeated ID/);
  pub.items = [solo];
  pub.cases = [];
  const r = report(undefined, solo.id);
  assert.equal(r.pending.total.cases, 1);
  assert.equal(r.pending.total.linked, 2);
  assert.equal(r.checked.total.items, 1);
});

test('reject duplicate IDs, retired ID reuse and repeated tags', () => {
  const { report, a, b, pub, registry } = fixture();
  const built = structuredClone(pub);
  built.items.push(a);
  assert.throws(() => report(built), /Built items: missing or duplicate ID/);
  assert.throws(() => report(pub, registry + '\nb-perio-0003 retired'), /Retired ID reused/);
  a.cc2.push(a.cc);
  assert.throws(() => report(), /repeated cc/);
  b.id = a.id;
  assert.throws(() => report(), /Source items: missing or duplicate ID/);
});

test('reject missing, repeated and one-way case members, including drafts', () => {
  const { report, patient, draft, a } = fixture();
  patient.items.push('absent');
  assert.throws(() => report(), /missing case member/);
  patient.items.pop();
  patient.items.push(a.id);
  assert.throws(() => report(), /Repeated case member/);
  patient.items.pop();
  draft.case = patient.id;
  assert.throws(() => report(), /missing from/);
});

test('reject an equal-size ID swap, an extra draft, stale tags and a missing built case', () => {
  const { report, pub, draft } = fixture();
  const built = structuredClone(pub);
  built.items.push(draft);
  assert.throws(() => report(built), /unexpected checked ID/);
  built.items.shift();
  assert.throws(() => report(built), /missing checked ID/);
  const stale = structuredClone(pub);
  stale.items[0].fk = 'FK9';
  assert.throws(() => report(stale), /differs in fk/);
  assert.throws(() => report({ ...pub, cases: [] }), /Built cases: missing checked ID/);
});

test('current bank reconciles with the checked build and prints all tags', () => {
  const r = readBank();
  const text = markdown(r);
  assert.equal(text.match(/^\| CC\d+ /gm).length, 56);
  assert.equal(text.match(/^\| FK\d+ /gm).length, 10);
  assert.doesNotMatch(text, /undefined|NaN|\[object Object\]/);
  for (const p of [r.checked, r.pending, r.combined]) {
    const cells = p.matrix.flatMap(row => Object.values(row));
    assert.equal(cells.length, 30);
    assert.equal(cells.reduce((a, b) => a + b), p.total.items);
  }
});
