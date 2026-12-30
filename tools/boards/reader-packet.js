// A PDF of chosen questions for a dentist or faculty reader: each question with its image, then the answer, the reason for
// every choice and room for notes. Send it to Sam, who passes it on. Never commit it.
//   node tools/boards/reader-packet.js --ids b-rad-0190,b-endo-0201 --out <file.pdf> [--title "14 board-style questions"]
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const root = path.resolve(__dirname, '../..'), dir = path.join(root, 'src/boards/units');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : ''; };
const ids = arg('ids').split(',').filter(Boolean), out = arg('out');
if (!ids.length || !out) { console.error('Usage: node tools/boards/reader-packet.js --ids <a,b> --out <file.pdf>'); process.exit(2); }
const units = fs.readdirSync(dir).map(u => path.join(dir, u, 'items.js')).filter(f => fs.existsSync(f)).map(f => require(f));
const items = units.flatMap(u => u.items), cases = units.flatMap(u => u.cases || []);
const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const picture = id => {
  const r = JSON.parse(fs.readFileSync(path.join(root, 'src/boards/images', id + '.json'), 'utf8')), f = path.join(root, 'hubs/boards/img', r.file);
  return `<figure><img src="data:image/webp;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${esc(r.label)}. Image: ${esc(r.credit)}</figcaption></figure>`;
};
const seen = new Set(), list = (k, l) => `<p><b>${k}:</b> ${l.map(esc).join('; ')}</p>`;
const pages = ids.map((id, n) => {
  const q = items.find(i => i.id === id); if (!q) throw new Error('no question ' + id);
  const c = q.case && cases.find(x => x.id === q.case), b = c && c.box, first = c && !seen.has(c.id); if (c) seen.add(c.id);
  const box = !c ? '' : first ? `<div class="box"><p><b>One patient, ${c.items.length} questions</b></p><p><b>Patient:</b> ${esc(b.patient)}</p><p><b>Chief complaint:</b> ${esc(b.cc)}</p>${list('History', b.hx)}${list('Findings', b.findings)}</div>` : '<p class="same">Same patient and image as above.</p>';
  return `<section class="${first || !c ? 'new' : ''}"><h2>Question ${n + 1} <small>${id}</small></h2>${box}${(q.img ? [q.img] : first ? c.stim || [] : []).map(picture).join('')}
  <p class="stem">${esc(q.stem)}</p><ol type="A">${q.choices.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
  <div class="ans"><p><b>Our answer: ${'ABCDE'[q.answer]}.</b> ${esc(q.ex)}</p><ul>${q.why.map((t, i) => `<li><b>${'ABCDE'[i]}:</b> ${esc(t)}</li>`).join('')}</ul></div>
  <p class="note">Right answer? &nbsp; yes / no &nbsp;&nbsp; Is another choice also right? &nbsp; no / yes: ____ &nbsp;&nbsp; What would you change?</p><p class="line"></p></section>`;
}).join('');
const html = `<!doctype html><meta charset="utf-8"><title>${esc(arg('title') || 'Questions to read')}</title><style>
@page{size:letter;margin:16mm 16mm 14mm}body{font:10.5pt/1.42 "Liberation Sans",Arial,sans-serif;color:#1d1a22}h1{font-size:19pt;margin:0 0 6pt}h2{font-size:12.5pt;margin:0 0 5pt}small{font-weight:400;color:#777;font-size:8.5pt}
section{break-inside:avoid;margin:0 0 14pt;padding-top:10pt;border-top:1pt solid #bbb}section.new{break-before:page;border:0;padding:0}section.new:first-of-type{break-before:page}
figure{margin:5pt 0}img{display:block;max-width:100%;max-height:80mm}figcaption,.same{font-size:8.5pt;color:#666}.stem{font-weight:700}ol{margin:4pt 0;padding-left:20pt}p{margin:4pt 0}.box{border:1pt solid #bbb;border-radius:4pt;padding:5pt 8pt}
.ans{background:#f2f0f5;border-radius:4pt;padding:4pt 9pt;margin-top:7pt;font-size:9.5pt}.ans ul{margin:3pt 0;padding-left:0;list-style:none}.note{font-size:9pt;margin-top:7pt}.line{border-bottom:.7pt solid #999;height:15pt}</style>
<h1>${esc(arg('title') || 'Questions to read')}</h1><p>These are practice questions for dental students studying for the INBDE. They were written with AI from published sources and checked by AI, so a dentist's eye matters. Please read them the way a student would, then judge them.</p>
<p><b>For each one:</b></p><ol><li>Read the image and pick an answer before you look at the shaded box.</li><li>Tell us if our answer is wrong, or if another choice is just as good.</li><li>Tell us if the image doesn't clearly show what we say it does.</li><li>Tell us if a dentist would say it or do it differently.</li></ol>
<p>Short notes are fine: a question number and a few words. No need to fix the wording. If most of them share one habit you don't like, that is the most useful thing to hear, because hundreds more will be written the same way.</p>${pages}`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); await p.setContent(html, { waitUntil: 'load' });
  await p.pdf({ path: out, format: 'Letter', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<i></i>', footerTemplate: '<div style="font-size:7pt;width:100%;text-align:center;color:#888"><span class="pageNumber"></span> of <span class="totalPages"></span></div>' });
  await b.close(); console.log('wrote', out);
})();
