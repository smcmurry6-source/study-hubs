// The boards hub's real images and its figures file (BUILD_SPEC.md 4.8; T-22). Used by tools/build-boards.js.
//
// A real image (a radiograph, a clinical photo, a photomicrograph) is a file in hubs/boards/img/ with a license record in
// src/boards/images/<id>.json. Code-drawn figures stay in src/boards/figures/<key>.js. An item names either kind in `img`,
// a case in `stim`; the build writes content/figures.js (window.SH_FIGURES, the engine's figures interface: FIGS and the
// parts the engine calls on every hub's figures) and content/figures.css only when a published item or case uses one.
//
// What the record must say, and why each check exists:
//   id        img-<unit>-NNNN: a number, never a diagnosis, because the id is also the file name a student can see
//   file      <id>.webp, in hubs/boards/img/
//   kind      photo | radiograph | cbct | photomicrograph
//   label     neutral heading for screen readers ("Periapical radiograph"), never the diagnosis
//   alt       what is visible, without the diagnosis (a screen reader reads it before the choices)
//   shows     what it is, as the source says (authoring only: never published)
//   source    the https page it came from; figure: which figure, and its caption, briefly (optional)
//   title, author, date   the source work's title, its authors, its year (attribution: the About page's credits list)
//   license   { name, url }: CC0 1.0, CC BY or CC BY-SA (1.0, 2.0, 2.5, 3.0 or 4.0) only, with the canonical creativecommons.org URL
//             (nothing non-commercial, no-derivatives, unlicensed or AI-made: DECISIONS.md)
//   changes   what was changed (cropped, labels removed, resized, converted): CC BY asks for it
//   credit    the line under the image, ending with the license name
//   sha256, width, height   of the file, so a swapped or re-encoded file fails until its record is updated
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FIELDS = ['id', 'file', 'kind', 'label', 'alt', 'shows', 'source', 'figure', 'title', 'author', 'date', 'license',
  'changes', 'credit', 'sha256', 'width', 'height'];
const REQUIRED = FIELDS.filter(f => f !== 'figure');
const KINDS = ['photo', 'radiograph', 'cbct', 'photomicrograph'];
const MAX_BYTES = 160 * 1024, MAX_EDGE = 1200;

// the licenses allowed and their canonical deeds
function licenseUrl(name) {
  let m;
  if (name === 'CC0 1.0') return 'https://creativecommons.org/publicdomain/zero/1.0/';
  if ((m = /^CC BY(-SA)? (1\.0|2\.0|2\.5|3\.0|4\.0)$/.exec(name))) return `https://creativecommons.org/licenses/by${m[1] ? '-sa' : ''}/${m[2]}/`;
  return null;
}

// a WebP file's size from its header (VP8, VP8L or VP8X)
function webpSize(buf) {
  if (buf.length < 30 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  if (chunk === 'VP8L') { const b = buf.readUInt32LE(21); return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 }; }
  if (chunk === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
  return null;
}

// load and check every record and file; returns { images: { id: record }, problems: [[where, msg]] }
function loadImages({ srcDir, imgDir, units, rel }) {
  const images = {}, problems = [], fail = (w, m) => problems.push([w, m]);
  const recs = fs.existsSync(srcDir) ? fs.readdirSync(srcDir).filter(f => f.endsWith('.json')).sort() : [];
  for (const f of recs) {
    const where = rel(path.join(srcDir, f));
    let r;
    try { r = JSON.parse(fs.readFileSync(path.join(srcDir, f), 'utf8')); } catch (e) { fail(where, e.message); continue; }
    if (!r || typeof r !== 'object' || Array.isArray(r)) { fail(where, 'must be one JSON object'); continue; }
    for (const k of Object.keys(r)) if (!FIELDS.includes(k)) fail(where, `unknown field "${k}" (${FIELDS.join(', ')})`);
    for (const k of REQUIRED) if (r[k] == null || r[k] === '') fail(where, `${k} is required`);
    const m = /^img-([a-z]+)-(\d{4})$/.exec(r.id || '');
    if (!m) fail(where, `id "${r.id}" must look like img-<unit>-0001 (a number, never a diagnosis: it is the file name too)`);
    else if (!units.includes(m[1])) fail(where, `id ${r.id}: ${m[1]} is not a unit id`);
    if (r.id && f !== r.id + '.json') fail(where, `the file must be named ${r.id}.json`);
    if (r.id && r.file !== r.id + '.webp') fail(where, `file must be "${r.id}.webp"`);
    if (r.kind && !KINDS.includes(r.kind)) fail(where, `kind must be one of ${KINDS.join(', ')}`);
    for (const k of ['label', 'alt', 'shows', 'title', 'author', 'changes', 'credit', 'figure']) if (r[k] != null && typeof r[k] !== 'string') fail(where, `${k} must be text`);
    if (typeof r.alt === 'string' && r.alt.trim().length < 20) fail(where, 'alt must describe what is visible (20 characters or more)');
    if (r.source && !/^https:\/\/\S+$/.test(r.source)) fail(where, 'source must be one https URL');
    if (r.date && !/^\d{4}(-\d\d(-\d\d)?)?$/.test(String(r.date))) fail(where, 'date must be a year (or yyyy-mm-dd)');
    const lic = r.license || {};
    const want = licenseUrl(lic.name);
    if (r.license && !want) fail(where, `license "${lic.name}" is not allowed: CC0 1.0, CC BY or CC BY-SA (1.0 to 4.0) only (BUILD_SPEC.md 4.8)`);
    else if (want && lic.url !== want) fail(where, `license url must be ${want}`);
    if (typeof r.credit === 'string' && lic.name && !r.credit.trim().endsWith(lic.name)) fail(where, `credit must end with the license name (${lic.name})`);
    if (/\b(ai[- ]generated|midjourney|dall-?e|stable diffusion|synthetic image)\b/i.test([r.changes, r.shows, r.title].join(' '))) fail(where, 'never an AI-made image (DECISIONS.md)');
    const fp = r.file ? path.join(imgDir, r.file) : null;
    if (fp && fs.existsSync(fp)) {
      const buf = fs.readFileSync(fp), sz = webpSize(buf);
      if (!sz) fail(where, `${r.file} is not a WebP file`);
      else {
        if (sz.width !== r.width || sz.height !== r.height) fail(where, `width and height must be the file's: ${sz.width} x ${sz.height}`);
        if (Math.max(sz.width, sz.height) > MAX_EDGE) fail(where, `${r.file} is ${sz.width} x ${sz.height}: the long edge is at most ${MAX_EDGE} px`);
      }
      if (buf.length > MAX_BYTES) fail(where, `${r.file} is ${Math.round(buf.length / 1024)} KB, over ${MAX_BYTES / 1024} KB`);
      const h = crypto.createHash('sha256').update(buf).digest('hex');
      if (r.sha256 !== h) fail(where, `sha256 is not the file's (${h}): a changed file needs its record updated (and its changes line)`);
    } else if (fp) fail(where, `${rel(fp)} is missing`);
    if (r.id) images[r.id] = r;
  }
  // every file in hubs/boards/img/ has a record: the converter refuses an image without one
  if (fs.existsSync(imgDir)) for (const f of fs.readdirSync(imgDir).sort()) {
    const id = f.replace(/\.webp$/, '');
    if (!images[id] || images[id].file !== f) fail(rel(path.join(imgDir, f)), `no license record (src/boards/images/${id}.json): every real image needs one`);
  }
  return { images, problems };
}

const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// what a screen reader or the credit line would show must not give the key away
function leaks(img, keyTexts) {
  const shown = ' ' + norm([img.label, img.alt, img.credit].join(' ')) + ' ', out = [];
  for (const k of keyTexts) { const n = norm(k); if (n.length >= 4 && shown.includes(' ' + n + ' ')) out.push(k); }
  return out;
}

const escH = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// the image as the engine shows it (inside its <figure class="qfig">): the picture, then the credit with the license
// linked; the full attribution (title, source) is on the About page's image credits
function imageHTML(img) {
  const lic = img.license, who = img.credit.trim().slice(0, -lic.name.length).replace(/[\s,;·-]+$/, '');
  return `<span class="bimg"><img src="img/${escH(img.file)}" alt="${escH(img.alt)}" width="${img.width}" height="${img.height}" loading="lazy" decoding="async">` +
    `<span class="bimg-foot"><small class="bimg-credit">Image: ${escH(who)}${who ? ', ' : ''}<a href="${escH(lic.url)}" target="_blank" rel="noopener license">${escH(lic.name)}</a>` +
    ` &middot; <a href="../../about/#image-credits" target="_blank" rel="noopener">Credits</a></small>` +
    `<button type="button" class="bimg-open" data-photo aria-label="Enlarge the image">Enlarge</button></span></span>`;
}

// content/figures.js: the figures the published items and cases use, in key order
function figuresJS(keys, figures, images) {
  const FIGS = {};
  for (const k of [...keys].sort()) {
    if (images[k]) FIGS[k] = { title: images[k].label, caption: '', svg: imageHTML(images[k]) };
    else if (figures[k]) FIGS[k] = { title: figures[k].alt, caption: '', svg: figures[k].svg };
  }
  const lines = Object.keys(FIGS).map(k => '  ' + JSON.stringify(k) + ': ' + JSON.stringify(FIGS[k]));
  return '/* Generated by tools/build-boards.js from src/boards/images/ (real images, their license records) and src/boards/figures/\n' +
    '   (code-drawn figures): edit those and rebuild. The engine (widget/hub.js) loads it when a question or case shows a figure;\n' +
    '   the boards hub has no anima figures, cusp maps or drawn cases, so those parts are empty. */\n' +
    'window.SH_FIGURES = function(env){\n\'use strict\';\nvar FIGS = {\n' + lines.join(',\n') + '\n};\n' +
    'return { FIGS: FIGS, FIG_PLACE: {}, ANIMA: { meta: function(){ return null; }, html: function(){ return ""; }, mount: function(){} },\n' +
    '  wireCuspMaps: function(){}, cuspMapHTML: function(){ return ""; }, caseImgHTML: function(){ return ""; } };\n};\n';
}

const FIGURES_CSS = '/* Generated by tools/build-boards.js: the boards hub\'s real images (BUILD_SPEC.md 4.8) under a question or case. */\n' +
  '.bimg { display: grid; gap: 6px; width: min(560px, 100%); }\n' +
  '.bimg img { display: block; width: 100%; height: auto; border-radius: 8px; background: #000; }\n' +
  '.bimg-credit { font-size: 12px; line-height: 1.4; color: var(--muted, #6b7280); }\n' +
  '.bimg-credit a { color: inherit; }\n' +
  '.bimg img { cursor: zoom-in; }\n' +
  '.bimg-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; }\n' +
  '.bimg .bimg-open { flex: none; min-height: 36px; padding: 0 14px; border: 1px solid currentColor; border-radius: 999px; background: none; color: inherit; font: inherit; font-size: 14px; cursor: pointer; }\n' +
  '.bimg .bimg-open:focus-visible { outline: 2px solid var(--hub, currentColor); outline-offset: 2px; }\n';

// The About page's Image credits (#image-credits, which every picture's credit line links to): one row for each real image a
// published question, case or note shows, from its record. build-boards writes it between the page's two markers.
const CREDITS = /(<!-- image credits: written by tools\/build-boards\.js -->)[\s\S]*?(<!-- \/image credits -->)/;
function creditsHTML(used, images) {
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'), end = s => s.trim().replace(/\.$/, '');
  return [...used].filter(k => images[k]).sort().map(k => images[k]).map(r =>
    `      <li><a href="${e(r.source)}" rel="noopener">${e(end(r.title))}</a>. ${e(end(r.author))}, ${e(String(r.date).slice(0, 4))}. <a href="${e(r.license.url)}" rel="license noopener">${e(r.license.name)}</a>. ${e(end(r.changes))}.</li>\n`).join('');
}
function withCredits(page, used, images) {
  if (!CREDITS.test(page)) throw new Error('about/index.html has lost the two markers around its image credits');
  return page.replace(CREDITS, (m, a, b) => `${a}\n${creditsHTML(used, images)}      ${b}`);
}

module.exports = { creditsHTML, withCredits, loadImages, leaks, figuresJS, imageHTML, licenseUrl, webpSize, FIGURES_CSS, FIELDS, KINDS };
