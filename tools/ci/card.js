#!/usr/bin/env node
// The question card's new fields (the boards engine plan's T-11, docs/boards/tasks/T-11.md on claude/boards-hub), for every
// hub: source chips (a question's refs, the notes' data-ref, content/facts.json), the authored order (fixed), choices kept
// last (pin), NOT and LEAST questions like EXCEPT ones, and the memory cue under the verdict after a miss.
//   node tools/ci/card.js
//   node tools/ci/card.js --shots <dir>    also save pictures of the made-up hub's card after a miss and its notes (for a PR)
// 1. In Node: the answer keys (tools/xp/keys.js) don't change for fixed or pin, since a key is the authored index and the
//    page records the authored index; nor for refs, cue or a NOT/LEAST fmt. And Review of Systems' content has nothing that
//    would draw differently: every EXCEPT stem has the word in capitals, and no question has pin or refs. Its only fixed
//    questions are statement-and-reason items (the Alternate review questions, 2026-12-02), whose five choices read in a
//    set order and so keep the authored one.
// 2. In a browser: a made-up hub (hubs/card-fixture/, served from memory beside the real site, never written to disk).
//    Its chips link to the right sources; fixed and pin hold over 20 renders while the other choices still shuffle; NOT and
//    LEAST show in capitals; the cue shows after a miss, right under the verdict, and never after a right answer. Then
//    Review of Systems: no facts.json fetched and no chips drawn.
// The browser leaves navigator.webdriver alone, so the widget sends nothing, and every request off 127.0.0.1 is answered
// here (and the browser goes through tools/ci/no-leaks.js's refusing proxy): nothing reaches the class's data.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const KEYS = require('../xp/keys.js');
const problems = [];
let checks = 0;
function ok(cond, what){ checks++; if (!cond) problems.push(what); return !!cond; }
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- 1. the answer keys, and Review of Systems' content ---------- */
{
  const base = { id: 'k1', lec: 'fx', type: 'mcq', stem: 'Which dose?', choices: ['1 mg', '2 mg', '3 mg', 'None of these'], answer: 1, ex: 'Two.', why: ['a', 'b', 'c', 'd'] };
  const multi = { id: 'k2', lec: 'fx', type: 'multi', stem: 'Which apply?', choices: ['A', 'B', 'C', 'None of these'], correct: [0, 2], ex: 'A and C.', why: ['a', 'b', 'c', 'd'] };
  for (const q of [base, multi]) {
    const k = KEYS.keyFor(q);
    for (const extra of [{ fixed: true }, { pin: [3] }, { fixed: true, pin: [3] }, { refs: ['F-1', 'https://example.org/x'] }, { cue: 'Two is the dose.' }, { fmt: 'not' }, { fmt: 'least' }])
      ok(same(KEYS.keyFor(Object.assign({}, q, extra)), k), `tools/xp/keys.js: ${q.type} key changed with ${JSON.stringify(extra)} (keys are authored indexes, so it must not)`);
  }
  ok(same(KEYS.keyFor(base).answer, [1]), 'tools/xp/keys.js: a one-choice key is the authored index');
  const ros = JSON.parse(fs.readFileSync(path.join(ROOT, 'hubs/review-of-systems/content/questions.json'), 'utf8'));
  const NEG = { except: 'EXCEPT', not: 'NOT', least: 'LEAST' };
  const neg = ros.filter(q => NEG[q.fmt]);
  ok(neg.length > 0 && neg.every(q => new RegExp(`\\b${NEG[q.fmt]}\\b`).test(q.stem)), `Review of Systems: an EXCEPT/NOT/LEAST stem without its word in capitals would now be capitalized: ${neg.filter(q => !new RegExp(`\\b${NEG[q.fmt]}\\b`).test(q.stem)).map(q => q.id).join(', ')}`);
  ok(!ros.some(q => q.pin || q.refs || q.fmt === 'least'), 'Review of Systems: a question has pin, refs or fmt "least" (this check assumes it draws as before)');
  /* fixed only where the choices read in a set order: the statement-and-reason items' five */
  const REASON = /^(Both the statement and the reason|The statement is|Neither the statement)/;
  const oddFixed = ros.filter(q => q.fixed && !(q.choices.length === 5 && q.choices.every(c => REASON.test(c))));
  ok(oddFixed.length === 0, `Review of Systems: fixed on a question that isn't a statement-and-reason item (its choices would stop shuffling): ${oddFixed.map(q => q.id).join(', ')}`);
}

/* ---------- 2. the made-up hub ---------- */
const HUB = 'card-fixture';
const why = n => Array.from({ length: n }, (_, i) => `Why choice ${i + 1}.`);
const QS = [
  { id: 'fx-fixed', lec: 'fx', type: 'mcq', fixed: true, pin: [4], stem: 'Which dose is right for this fixture?', choices: ['1 mg', '2 mg', '3 mg', '4 mg', 'None of these'], answer: 1,
    ex: 'Two milligrams.', why: why(5), cue: 'Two for the fixture.', refs: ['F-1', 'https://www.example.com/guide#Table 5'] },
  { id: 'fx-pin', lec: 'fx', type: 'mcq', pin: [3], stem: 'Which fixture choice is right?', choices: ['Alpha', 'Beta', 'Gamma', 'None of these'], answer: 0,
    ex: 'Alpha.', why: why(4), cue: 'A comes first.', refs: ['F-2', 'F-3'] },
  { id: 'fx-not', lec: 'fx', type: 'mcq', fmt: 'not', stem: 'A patient does not smoke. Which of the following is not a fixture finding?', choices: ['One', 'Two', 'Three', 'Four'], answer: 3, ex: 'Four.', why: why(4) },
  { id: 'fx-least', lec: 'fx', type: 'mcq', fmt: 'least', stem: 'Which of the following is LEAST likely in the fixture?', choices: ['One', 'Two', 'Three', 'Four'], answer: 2, ex: 'Three.', why: why(4) },
  { id: 'fx-multi', lec: 'fx', type: 'multi', pin: [3], stem: 'Select all the fixture letters.', choices: ['A', 'B', 'C', 'None of these'], correct: [0, 1], ex: 'A and B.', why: why(4) },
  { id: 'fx-plain', lec: 'fx', type: 'mcq', stem: 'Which plain fixture choice is right?', choices: ['Red', 'Green', 'Blue', 'Gold'], answer: 0, ex: 'Red.', why: why(4), cue: 'Red.' }
];
const FACTS = {
  facts: { 'F-1': ['src-aha'], 'F-2': ['src-label'], 'F-3': ['src-label'] },
  sources: {
    'src-aha': { name: 'A made-up scientific statement with a long title for the fixture', org: 'AHA', url: 'https://example.org/aha-statement', date: '2021-04-15' },
    'src-label': { name: 'A made-up drug label', org: 'FDA label (DailyMed)', url: 'https://example.org/label', date: '2024-02-21' }
  }
};
const FILES = {
  'index.html': `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Card fixture</title><link rel="stylesheet" href="../../widget/site.bundle.css">
<script>window.SH_HUB = { hub: "${HUB}", name: "Card fixture", stateKey: "card-fixture-state-v1", answeredEvent: "cardfx:answered", content: "content/",
  widget: "../../widget/", assets: "./", back: "../../", about: "../../about/", home: { title: "Fixture exam", when: "A made-up day" } };</script>
<script src="../../widget/hub.bundle.js" defer></script></head><body></body></html>`,
  'content/core.json': JSON.stringify({ hub: HUB, title: 'Card fixture', stateKey: 'card-fixture-state-v1', audio: 'off',
    exams: [{ id: 'x1', label: 'Fixture exam', date: '2099-01-15', time: '08:00' }],
    lectures: [{ id: 'fx', num: 1, label: 'FX-1', title: 'Fixture lecture', who: 'Made up', status: 'taught' }],
    index: QS.map(q => [q.id, q.lec, 0, '']) }),
  'content/questions.json': JSON.stringify(QS),
  'content/notes.json': JSON.stringify({ full: { fx: '<h4>A topic</h4><p>A cited sentence. <span class="ref" data-ref="F-1"></span><span class="ref" data-ref="F-2"></span></p>' +
    '<p>A sentence cited by a link. <span class="ref" data-ref="https://www.example.com/page"></span></p><h4>Another topic</h4><p>Nothing cited here.</p>' } }),
  'content/study.json': JSON.stringify({ hints: [], cram: [] }),
  'content/facts.json': JSON.stringify(FACTS)
};
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const served = [];
const server = http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html';
  served.push(u);
  const own = u.startsWith(`/hubs/${HUB}/`) ? u.slice(`/hubs/${HUB}/`.length) : null;
  if (own != null) {
    if (!(own in FILES)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(own)] || 'text/plain' }); return res.end(FILES[own]);
  }
  const f = path.join(ROOT, u); if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.stat(f, (e, st) => { if (e || !st.isFile()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });
}).listen(0, '127.0.0.1');
const BASE = () => `http://127.0.0.1:${server.address().port}/`;

async function browserChecks(){
  let chromium, noLeaks;
  try { ({ chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright')); noLeaks = require('./no-leaks.js'); }
  catch (e) { console.log('  (no Playwright: the browser checks are skipped; CI runs them)'); return; }
  const browser = await noLeaks.launch(chromium, process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try {
    const at = process.argv.indexOf('--shots'), SHOTS = at > 0 ? path.resolve(process.argv[at + 1] || '.') : null;
    if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
    const context = await browser.newContext({ viewport: { width: 420, height: 900 }, deviceScaleFactor: SHOTS ? 2 : 1 });
    await noLeaks(context);
    if (context.routeWebSocket) await context.routeWebSocket(/.*/, ws => ws.close());
    await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => route.fulfill({ status: /supabase\.co/.test(route.request().url()) ? 200 : 204, contentType: 'application/json', body: /supabase\.co/.test(route.request().url()) ? 'null' : '' }));
    const page = await context.newPage(), errs = [];
    page.on('pageerror', e => errs.push(e.message));
    const card = id => `.qcard[data-qid="${id}"]:not([data-old])`;
    const orderOf = id => page.$$eval(`${card(id)} .qc-choices .ch`, bs => bs.map(b => +b.getAttribute('data-i')));
    const bank = async () => { await page.waitForSelector(card('fx-plain') + ' .ch', { timeout: 20000 }); };
    await page.goto(BASE() + `hubs/${HUB}/index.html#questions`);
    await bank();

    /* fixed and pin over 20 renders (Home, then the bank again, draws every card anew) */
    const seen = { fixed: new Set(), pin: new Set(), multi: new Set(), plain: new Set() };
    let fixedBad = 0, pinBad = 0, multiBad = 0;
    for (let n = 0; n < 20; n++) {
      if (n) {
        await page.evaluate(() => { document.querySelectorAll('.qcard').forEach(c => c.setAttribute('data-old', '')); location.hash = '#home'; });
        await page.waitForSelector('.hx-view[data-view="home"]:not([hidden])');
        await page.evaluate(() => { location.hash = '#questions'; }); await bank();
      }
      const f = await orderOf('fx-fixed'), p = await orderOf('fx-pin'), m = await orderOf('fx-multi'), pl = await orderOf('fx-plain');
      seen.fixed.add(f.join('')); seen.pin.add(p.slice(0, 3).join('')); seen.multi.add(m.slice(0, 3).join('')); seen.plain.add(pl.join(''));
      if (f.join('') !== '01234') fixedBad++;
      if (p[3] !== 3 || p.length !== 4) pinBad++;
      if (m[3] !== 3 || m.length !== 4) multiBad++;
    }
    ok(fixedBad === 0, `fixed: the authored order (0 1 2 3 4, the pinned one last) broke in ${fixedBad} of 20 renders`);
    ok(pinBad === 0, `pin: "None of these" wasn't last in ${pinBad} of 20 renders`);
    ok(multiBad === 0, `pin on a select-all card: "None of these" wasn't last in ${multiBad} of 20 renders`);
    ok(seen.pin.size > 1 && seen.multi.size > 1 && seen.plain.size > 1, `the choices that aren't fixed or pinned should still shuffle over 20 renders (orders seen: pin ${seen.pin.size}, select-all ${seen.multi.size}, plain ${seen.plain.size})`);

    /* NOT and LEAST in capitals, and the type filter's chip names them */
    const stem = id => page.$eval(`${card(id)} .qc-stem`, e => e.textContent);
    const sNot = await stem('fx-not'), sLeast = await stem('fx-least');
    ok(sNot === 'A patient does not smoke. Which of the following is NOT a fixture finding?', `NOT: the stem's last "not" in capitals, the rest as written: "${sNot}"`);
    ok(sLeast === 'Which of the following is LEAST likely in the fixture?', `LEAST: the stem as written: "${sLeast}"`);
    const fmtChip = await page.evaluate(() => { const b = document.querySelector('[data-fmt="except"]'); return b ? b.textContent.replace(/\s+/g, ' ').trim() : ''; });
    ok(/^EXCEPT \/ NOT \/ LEAST 2$/.test(fmtChip), `the type filter's EXCEPT chip should read "EXCEPT / NOT / LEAST 2" on a hub with a LEAST question: "${fmtChip}"`);

    /* a miss: the cue right under the verdict, then the chips under the explanation */
    await page.click(`${card('fx-fixed')} .ch[data-i="0"]`);
    await page.waitForSelector(`${card('fx-fixed')} .qc-result:not([hidden]) .verdict`);
    await page.waitForFunction(s => !document.querySelector(s + ' [data-src-wait]'), card('fx-fixed'), { timeout: 10000 }).catch(() => {});
    const miss = await page.$eval(`${card('fx-fixed')} .qc-result`, r => {
      const kids = [...r.children].map(e => e.className.split(' ')[0]);
      const chips = [...r.querySelectorAll('.src-chips a.src-chip')].map(a => ({ href: a.getAttribute('href'), target: a.target, rel: a.rel, text: a.textContent.replace(/\s+/g, ' ').trim(), src: a.getAttribute('data-src') }));
      return { kids, cue: (r.querySelector('.qc-cue') || {}).textContent || '', chips };
    });
    if (SHOTS) {   // Timmy's welcome bubble would cover the card
      await page.addStyleTag({ content: '[class*="shpet"] { display: none !important; }' });
      await (await page.$(card('fx-fixed'))).screenshot({ path: path.join(SHOTS, 'card-after-a-miss.png') });
    }
    ok(miss.kids[0] === 'verdict' && miss.kids[1] === 'qc-cue', `after a miss the cue goes right under the verdict: ${miss.kids.join(' > ')}`);
    ok(/Remember it:\s*Two for the fixture\./.test(miss.cue), `the cue's words: "${miss.cue}"`);
    ok(miss.kids.indexOf('src-chips') === miss.kids.indexOf('qc-ex') + 1, `the chips go right under the explanation: ${miss.kids.join(' > ')}`);
    ok(same(miss.chips.map(c => c.href), ['https://example.org/aha-statement', 'https://www.example.com/guide#Table 5']), `the chips link to their sources: ${JSON.stringify(miss.chips.map(c => c.href))}`);
    ok(miss.chips.every(c => c.target === '_blank' && /noopener/.test(c.rel) && c.src === 'card'), 'each chip opens in a new tab (target _blank, rel noopener), counted as src=card');
    ok(miss.chips[0] && miss.chips[0].text === 'AHA 2021' && miss.chips[1] && miss.chips[1].text === 'example.com Table 5', `the chips' names and years: ${JSON.stringify(miss.chips.map(c => c.text))}`);

    /* a right answer: no cue; two facts from one source are one chip */
    await page.click(`${card('fx-pin')} .ch[data-i="0"]`);
    await page.waitForSelector(`${card('fx-pin')} .qc-result:not([hidden]) .verdict.ok`);
    const right = await page.$eval(`${card('fx-pin')} .qc-result`, r => ({ cue: !!r.querySelector('.qc-cue'), chips: [...r.querySelectorAll('a.src-chip')].map(a => a.getAttribute('href')), lab: (r.querySelector('.src-chips .lab') || {}).textContent }));
    ok(!right.cue, 'after a right answer there is no cue');
    ok(same(right.chips, ['https://example.org/label']) && right.lab === 'Source', `two facts from one source: one chip, "Source": ${JSON.stringify(right)}`);
    /* a question without refs draws no chips */
    await page.click(`${card('fx-plain')} .ch[data-i="1"]`);
    await page.waitForSelector(`${card('fx-plain')} .qc-result:not([hidden]) .verdict.no`);
    ok(await page.$eval(`${card('fx-plain')} .qc-result`, r => !r.querySelector('.src-chips') && !!r.querySelector('.qc-cue')), 'a miss on a question with a cue and no refs: the cue, and no chips');

    /* the notes: a chip in each [data-ref], left out of Listen and the highlighter */
    await page.evaluate(() => { location.hash = '#notes/fx'; });
    await page.waitForSelector('.reading-prose [data-ref] a.src-chip', { timeout: 10000 }).catch(() => {});
    const notes = await page.$$eval('.reading-prose [data-ref]', els => els.map(e => ({ ref: e.getAttribute('data-ref'), noread: !!e.querySelector('.src-refs[data-sh-noread]'), hrefs: [...e.querySelectorAll('a.src-chip')].map(a => a.getAttribute('href')), src: [...e.querySelectorAll('a.src-chip')].map(a => a.getAttribute('data-src')) })));
    ok(same(notes.map(n => n.hrefs), [['https://example.org/aha-statement'], ['https://example.org/label'], ['https://www.example.com/page']]), `the notes' chips link to their sources: ${JSON.stringify(notes)}`);
    ok(notes.length === 3 && notes.every(n => n.noread && n.src.every(s => s === 'notes')), 'the notes\' chips sit in a data-sh-noread part, counted as src=notes');
    if (SHOTS) await (await page.$('.reading-prose')).screenshot({ path: path.join(SHOTS, 'notes-chips.png') });
    const prose = await page.$eval('.reading-prose', e => { const c = e.cloneNode(true); c.querySelectorAll('[data-sh-noread]').forEach(x => x.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); });
    ok(!/AHA|example|2021/.test(prose), `the notes' own text (what Listen and the highlighter read) has no chip in it: "${prose.slice(0, 160)}"`);
    ok(served.filter(u => u === `/hubs/${HUB}/content/facts.json`).length >= 1, 'the made-up hub fetched its facts.json');
    ok(!errs.length, `the made-up hub: page errors: ${errs.join(' | ')}`);
    await context.close();

    /* Review of Systems: no refs, so no facts.json and no chips */
    const c2 = await browser.newContext({ viewport: { width: 420, height: 900 } });
    await noLeaks(c2);
    if (c2.routeWebSocket) await c2.routeWebSocket(/.*/, ws => ws.close());
    await c2.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => route.fulfill({ status: /supabase\.co/.test(route.request().url()) ? 200 : 204, contentType: 'application/json', body: /supabase\.co/.test(route.request().url()) ? 'null' : '' }));
    /* an archived hub (Review of Systems since 2026-12-10, its page kept until boards launches) opens "This hub is archived"
       over the page (widget/v3.js): press "Keep browsing" whenever it comes, as smoke.js does */
    await c2.addInitScript(() => { try { new MutationObserver(() => { const b = document.querySelector('.sh-archived-stay'); if (b) b.click(); })
      .observe(document, { childList: true, subtree: true }); } catch (e) {} });
    const p2 = await c2.newPage(), e2 = [];
    p2.on('pageerror', e => e2.push(e.message));
    await p2.goto(BASE() + 'hubs/review-of-systems/index.html#questions');
    await p2.waitForSelector('.qcard .ch', { timeout: 20000 });
    await p2.click('.qcard .qc-choices .ch');
    await p2.waitForSelector('.qcard .qc-result:not([hidden])');
    await p2.evaluate(() => { location.hash = '#notes'; });
    await p2.waitForSelector('.reading-prose', { timeout: 15000 });
    ok(!served.some(u => u === '/hubs/review-of-systems/content/facts.json'), 'Review of Systems fetched a facts.json (a hub without refs fetches nothing)');
    ok(await p2.evaluate(() => !document.querySelector('.src-chips, .src-chip')), 'Review of Systems drew a source chip');
    ok(!e2.length, `Review of Systems: page errors: ${e2.join(' | ')}`);
    await c2.close();
  } finally { await browser.close(); }
}

browserChecks().catch(e => problems.push('the browser checks failed: ' + (e && e.stack || e))).then(() => {
  server.close();
  console.log(`  ${checks} checks`);
  if (problems.length) { console.error(`\n✗ the question card's fields: ${problems.length} problem(s):\n` + problems.map(p => '  - ' + p).join('\n')); process.exit(1); }
  console.log('\n✓ the question card\'s fields (source chips, fixed, pin, NOT/LEAST, the cue) and the answer keys');
});
