'use strict';
// The boards hub's image record (BUILD_SPEC.md 4.8, T-22): tools/boards/images.cjs's checks, and tools/build-boards.js
// writing content/figures.js for a published question that shows a real image (on a copy of one unit, in a temp folder).
// Run: node tools/ci/boards-images.test.js

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const root = path.resolve(__dirname, '../..');
const img = require(path.join(root, 'tools/boards/images.cjs'));
const { build } = require(path.join(root, 'tools/build-boards.js'));
const UNITS = require(path.join(root, 'tools/boards/lint-core.cjs')).UNITS;
let checks = 0;
const check = (name, fn) => { try { fn(); checks++; } catch (e) { e.message = `${name}: ${e.message}`; throw e; } };

// a WebP header the size check can read (VP8L: width-1 and height-1 in 14 bits each); not a picture
function webp(w, h) {
  const b = Buffer.alloc(30);
  b.write('RIFF', 0); b.writeUInt32LE(22, 4); b.write('WEBP', 8); b.write('VP8L', 12); b.writeUInt32LE(10, 16);
  b[20] = 0x2f; b.writeUInt32LE(((w - 1) & 0x3fff) | (((h - 1) & 0x3fff) << 14), 21);
  return b;
}
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'boards-images-'));
const rel = p => path.relative(tmp, p);
function setup(name, recs) {
  const dir = path.join(tmp, name), srcDir = path.join(dir, 'images'), imgDir = path.join(dir, 'img');
  fs.mkdirSync(srcDir, { recursive: true }); fs.mkdirSync(imgDir, { recursive: true });
  for (const r of recs) {
    const buf = r._buf || webp(r.width, r.height);
    if (!r._nofile) fs.writeFileSync(path.join(imgDir, r.file), buf);
    const rec = { ...r }; delete rec._buf; delete rec._nofile;
    if (rec.sha256 === undefined) rec.sha256 = crypto.createHash('sha256').update(buf).digest('hex');
    fs.writeFileSync(path.join(srcDir, (r.id || 'x') + '.json'), JSON.stringify(rec));
  }
  return { srcDir, imgDir, units: UNITS, rel };
}
const good = (over = {}) => Object.assign({
  id: 'img-infect-0001', file: 'img-infect-0001.webp', kind: 'photo', label: 'Clinical photograph',
  alt: 'A gloved hand holding a used syringe over an instrument tray', shows: 'A test picture', source: 'https://example.org/a',
  title: 'A test article', author: 'Doe J', date: '2024', license: { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
  changes: 'Cropped; resized; converted to WebP.', credit: 'Doe J, CC BY 4.0', width: 800, height: 600,
}, over);
const problems = (name, recs, extra) => { const o = setup(name, recs); if (extra) extra(o); return img.loadImages(o).problems.map(p => p.join(': ')); };

check('a good record passes', () => assert.deepStrictEqual(problems('ok', [good()]), []));
check('licenses: CC BY, CC BY-SA, CC0 only, with their deeds', () => {
  assert.strictEqual(img.licenseUrl('CC BY-SA 3.0'), 'https://creativecommons.org/licenses/by-sa/3.0/');
  assert.strictEqual(img.licenseUrl('CC BY 2.5'), 'https://creativecommons.org/licenses/by/2.5/');
  assert.strictEqual(img.licenseUrl('CC BY 5.0'), null);
  assert.strictEqual(img.licenseUrl('CC0 1.0'), 'https://creativecommons.org/publicdomain/zero/1.0/');
  for (const n of ['CC BY-NC 4.0', 'CC BY-ND 4.0', 'CC BY-NC-SA 4.0', 'Public domain', 'All rights reserved']) assert.strictEqual(img.licenseUrl(n), null, n);
  assert.match(problems('nc', [good({ license: { name: 'CC BY-NC 4.0', url: 'https://creativecommons.org/licenses/by-nc/4.0/' }, credit: 'Doe J, CC BY-NC 4.0' })]).join('\n'), /not allowed/);
  assert.match(problems('url', [good({ license: { name: 'CC BY 4.0', url: 'https://example.org/' } })]).join('\n'), /license url must be/);
});
check('the id is a number (it is the file name too)', () => {
  assert.match(problems('id', [good({ id: 'img-infect-leukoplakia', file: 'img-infect-leukoplakia.webp' })]).join('\n'), /must look like img-<unit>-0001/);
  assert.match(problems('unit', [good({ id: 'img-xyz-0001', file: 'img-xyz-0001.webp' })]).join('\n'), /not a unit id/);
});
check('a swapped file, wrong size, missing file or file without a record fails', () => {
  assert.match(problems('sha', [good({ sha256: 'ab' })]).join('\n'), /sha256 is not the file's/);
  assert.match(problems('dims', [good({ width: 801, _buf: webp(800, 600) })]).join('\n'), /width and height must be/);
  assert.match(problems('edge', [good({ width: 1600, height: 900 })]).join('\n'), /long edge/);
  assert.match(problems('missing', [good({ _nofile: true })]).join('\n'), /is missing/);
  assert.match(problems('orphan', [good()], o => fs.writeFileSync(path.join(o.imgDir, 'img-infect-0002.webp'), webp(10, 10))).join('\n'), /no license record/);
  assert.match(problems('notwebp', [good({ _buf: Buffer.from('not a picture at all, just some text bytes') })]).join('\n'), /not a WebP/);
});
check('required fields, unknown fields, credit ends with the license', () => {
  const p = problems('fields', [good({ alt: '', extra: 1, credit: 'Doe J' })]).join('\n');
  assert.match(p, /alt is required/); assert.match(p, /unknown field "extra"/); assert.match(p, /credit must end with/);
});
check('leaks: the key in the alt text', () => {
  assert.deepStrictEqual(img.leaks(good({ alt: 'A white plaque, typical leukoplakia, on the tongue' }), ['Leukoplakia']), ['Leukoplakia']);
  assert.deepStrictEqual(img.leaks(good(), ['Leukoplakia']), []);
});
check('figures.js gives the engine its interface', () => {
  const js = img.figuresJS(new Set(['img-infect-0001']), {}, { 'img-infect-0001': good() });
  const sb = { window: {} }; vm.runInNewContext(js, sb);
  const F = sb.window.SH_FIGURES({});
  const f = F.FIGS['img-infect-0001'];
  assert.strictEqual(f.title, 'Clinical photograph');
  assert.match(f.svg, /<img src="img\/img-infect-0001\.webp" alt="A gloved hand/);
  assert.match(f.svg, /href="https:\/\/creativecommons\.org\/licenses\/by\/4\.0\/"[^>]*>CC BY 4\.0</);
  assert.ok(!/A test article|shows/.test(f.svg), 'the source title and shows are never published');
  assert.strictEqual(F.ANIMA.meta('x'), null); assert.strictEqual(typeof F.wireCuspMaps, 'function'); assert.strictEqual(Object.keys(F.FIG_PLACE).length, 0);
});

// the converter: one unit copied, its first published item showing the image
check('build-boards writes figures.js for a question that shows an image, and refuses a leak', () => {
  const units = path.join(tmp, 'units'), out = path.join(tmp, 'out');
  fs.cpSync(path.join(root, 'src/boards/units/infect'), path.join(units, 'infect'), { recursive: true });
  const items = require(path.join(root, 'src/boards/units/infect/items.js'));
  const first = items.items.find(it => it.checked && !it.case);
  const o = setup('build', [good()]);
  // Check the unmodified fixture before adding an image. Other units already use radiographs.
  const plain = build({ unitsDir: units, out, imagesDir: o.srcDir, imgDir: o.imgDir });
  assert.deepStrictEqual(plain.problems, []);
  assert.ok(!plain.outputs.has(path.join(out, 'content', 'figures.js')));
  assert.ok(!plain.outputs.has(path.join(out, 'content', 'figures.css')));
  fs.appendFileSync(path.join(units, 'infect', 'items.js'), `\nmodule.exports.items.find(it => it.id === ${JSON.stringify(first.id)}).img = 'img-infect-0001';\n`);
  const r = build({ unitsDir: units, out, imagesDir: o.srcDir, imgDir: o.imgDir });
  assert.deepStrictEqual(r.problems, []);
  const js = r.outputs.get(path.join(out, 'content', 'figures.js'));
  assert.ok(js && js.includes('img-infect-0001'), 'figures.js written');
  assert.ok(r.outputs.get(path.join(out, 'content', 'figures.css')), 'figures.css written');
  assert.strictEqual(r.D['questions.json'].find(q => q.id === first.id).img, 'img-infect-0001');
  // the alt names the key: refused
  const key = first.choices[first.answer];
  const o2 = setup('leak', [good({ alt: `Shown here: ${key}, as it looks` })]);
  const r2 = build({ unitsDir: units, out, imagesDir: o2.srcDir, imgDir: o2.imgDir });
  assert.ok(r2.problems.some(p => /names the key/.test(p)), r2.problems.join('\n'));
});

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`boards images: ${checks} checks passed`);
