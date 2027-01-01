import assert from 'node:assert/strict';
import test from 'node:test';
import { load, problems, counts, shown } from './image-inventory.mjs';
import { license, figures, article } from './find-images.mjs';

test('the real inventory: every shown image tested, every open image slot reserved or assigned', () => {
  const { inv, src } = load();
  assert.deepEqual(problems(inv, src), []);
});

function fixture() {
  const src = { units: ['rad'], records: { 'img-rad-0001': {}, 'img-rad-0002': {}, 'img-rad-0003': {} },
    items: [{ id: 'b-1', img: 'img-rad-0001' }, { id: 'b-2', case: 'c-1' }, { id: 'b-3', case: 'c-1' }, { id: 'b-4' }], cases: [{ id: 'c-1', items: ['b-2', 'b-3'], stim: ['img-rad-0002'] }],
    rows: [{ id: 't-rad-001', img: 1, want: 2, items: [] }, { id: 't-rad-002', want: 1, items: [] }] };
  const inv = { inUse: { 'b-1': { image: 'img-rad-0001', reads: 'decides', why: 'x' }, 'b-2': { image: 'img-rad-0002', reads: 'decides', why: 'x' }, 'b-3': { image: 'img-rad-0002', reads: 'no', why: 'x' } },
    reserved: [{ id: 'img-rad-0003', unit: 'rad', brief: 'QB-19', finding: 'x', reader: 'x', rows: ['t-rad-001'] }],
    missing: [{ row: 't-rad-001', slots: 1, brief: 'QB-19', kind: 'radiograph', instead: 'x' }], rejected: [{ source: 'PMC1', why: 'x' }], retired: {} };
  return { inv, src };
}

test('it catches each kind of mistake', () => {
  const ok = fixture(); assert.deepEqual(problems(ok.inv, ok.src), []);
  for (const [change, want] of [
    [f => { delete f.inv.inUse['b-3']; }, /b-3 shows img-rad-0002 but/], [f => { f.inv.inUse['b-1'].image = 'img-rad-0002'; }, /not img-rad-0002/],
    [f => { f.inv.inUse['b-4'] = { image: 'x', reads: 'no', why: 'x' }; }, /shows no image/], [f => { f.inv.inUse['b-1'].reads = 'maybe'; }, /reads must be/],
    [f => { f.inv.reserved[0].id = 'img-rad-0009'; }, /no license record/], [f => { f.inv.reserved.push(f.inv.reserved[0]); }, /reserved twice/], [f => { f.inv.reserved[0].reader = ''; }, /needs a unit/],
    [f => { f.inv.missing = []; }, /has 2 open image slots, but 1/], [f => { f.inv.missing[0].instead = ''; }, /what to do instead/], [f => { f.inv.missing[0].row = 't-rad-002'; }, /isn't an image decision/],
    [f => { f.src.records['img-rad-0004'] = {}; }, /neither used, reserved nor retired/], [f => { f.inv.rejected[0].why = ''; }, /source and why/],
  ]) { const f = fixture(); change(f); assert.match(problems(f.inv, f.src).join('\n'), want); }
});

test('a spare fills no slot, and a case image counts its case once', () => {
  const { inv, src } = fixture();
  inv.reserved[0].spare = true;
  assert.match(problems(inv, src).join('\n'), /has 2 open image slots, but 1/);
  assert.deepEqual(shown(src.items, src.cases), { 'b-1': 'img-rad-0001', 'b-2': 'img-rad-0002', 'b-3': 'img-rad-0002' });
  assert.deepEqual(counts(fixture().inv, src), { shown: 3, decides: 2, solo: 1, soloDecides: 1, cases: 1, casesDecide: 1 });
});

test('the finder reads the license from the article and takes only the ones we may use', () => {
  const xml = l => `<article><article-meta><article-title>A <i>title</i></article-title><contrib contrib-type="author"><name><surname>Doe</surname><given-names>Jane Q</given-names></name></contrib><pub-date><year>2024</year></pub-date><permissions><license xlink:href="${l}"/></permissions></article-meta><fig id="F1"><label>Fig 1</label><caption><p>A &lt;5 mm lucency</p></caption><graphic xlink:href="a.jpg"/></fig></article>`;
  const by = 'https://creativecommons.org/licenses/';
  assert.deepEqual(license(xml(by + 'by/4.0/')), { name: 'CC BY 4.0', url: by + 'by/4.0/' });
  assert.equal(license(xml(by + 'by-sa/3.0')).name, 'CC BY-SA 3.0');
  assert.equal(license(xml('http://creativecommons.org/publicdomain/zero/1.0/')).name, 'CC0 1.0');
  for (const no of ['by-nc/4.0/', 'by-nd/4.0/', 'by-nc-nd/4.0/']) assert.equal(license(xml(by + no)), null, no);
  assert.equal(license(xml('https://example.org/')), null);
  assert.deepEqual(figures(xml('')), [{ id: 'F1', label: 'Fig 1', caption: 'A <5 mm lucency', files: ['a.jpg'] }]);
  assert.deepEqual([article(xml('')).title, article(xml('')).author, article(xml('')).date], ['A title', 'Doe JQ', '2024']);
});
