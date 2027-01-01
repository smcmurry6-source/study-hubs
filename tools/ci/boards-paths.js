// Someone who has practiced the boards hub heavily, on the day the bank changes under them (QB-25, docs/boards/bank/REVIEW.md "Integration").
// Yesterday's bank is the real one. Today's has one question reworded, one new, one new case, and five retired: one in the timed
// section under way, one in Today's set, one in the case under way, the one on screen in Crown Harbor, and one in the exam's next section.
//   1. the exam drawn in the page is the one tools/boards/exam-forms.mjs draws from the same seed and answers, so its report is about the real page
//   2. study: Today's set, one answer recorded once with the choice picked, its sources, a miss that comes back for review
//   3. the bank changes: the section, the exam, Today's set, the case and the saved night all go on without what was retired, and the new ones turn up
//   4. the service worker: a changed bank shows on the second load, and the hub still opens with no connection
// Desktop and phone, on the repo's own files behind the CI guard: nothing reaches the live site.
//   node tools/ci/boards-paths.js [--only papers|change|cache|stuck|images] [--shots <folder>]
'use strict';
const assert = require('node:assert/strict'), fs = require('node:fs'), http = require('node:http'), path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const guard = require('./no-leaks.js');
const root = path.resolve(__dirname, '../..'), SEED = 41, at0 = Date.UTC(2027, 0, 11, 15), day = n => new Date(at0 + n * 864e5).toISOString().slice(0, 10);
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : ''; }, only = arg('only'), shots = arg('shots');
const read = f => JSON.parse(fs.readFileSync(path.join(root, 'hubs/boards/content', f), 'utf8'));
const core = read('core.json'), questions = read('questions.json'), Q = new Map(questions.map(q => [q.id, q])), C = new Map(core.cases.map(c => [c.id, c]));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
let buildFrom, forms;

/* 85% of the bank answered over the last four months, every answer with its day, 40 questions due for review today */
function account(seed) {
  const bank = forms.bankOf(core, questions), me = forms.student(bank, seed); forms.ACCOUNTS.practiced.set(me, bank, forms.seeded(seed + 7777));
  const seen = {}, srs = {}; let due = 0;
  for (const [id, a] of Object.entries(me.STATE.answered)) {
    const ago = 1 + Math.round((Date.UTC(2027, 0, 1) - Date.parse(a.day)) / 864e5);
    a.day = day(-ago); seen[id] = { n: a.n, c: a.last ? a.n : 0, last: a.last, first: a.last, day: a.day };
    if (due < 40 && ago > 30) { srs[id] = { b: a.last ? 2 : 0, t: a.day, due: day(-due % 5) }; due++; } else srs[id] = { b: 5, t: a.day, due: day(60 + ago % 30) };
  }
  return { seen, srs };
}
/* the bank after the change: `gone` retired, `edited` reworded, one question and one case added */
function changed(gone, edited) {
  const copy = (id, to, more) => ({ ...structuredClone(Q.get(id)), id: to, stem: 'New today. ' + Q.get(id).stem, added: day(0), ...more });
  const from = core.cases.find(c => c.items.length === 3), alone = questions.find(q => !q.case && !gone.includes(q.id));
  const qs = questions.filter(q => !gone.includes(q.id)).map(q => q.id === edited ? { ...q, stem: 'Reworded today. ' + q.stem } : q);
  qs.push(copy(alone.id, 'zz-new'), ...from.items.map((id, k) => copy(id, 'zz-case-' + k, { case: 'zz-case' })));
  const c = structuredClone(core); c.cases = c.cases.map(x => ({ ...x, items: x.items.filter(id => !gone.includes(id)) })).concat({ ...structuredClone(from), id: 'zz-case', items: from.items.map((_, k) => 'zz-case-' + k), added: day(0) });
  const out = buildFrom('boards', { 'core.json': c, 'questions.json': qs, 'notes.json': { full: {} }, 'study.json': { hints: [], cram: [] } }).out;
  return { 'core.json': out['core.json'], 'questions.json': out['questions.json'] };
}
/* the repo's files, with a bank that can change while pages are open. Each server is its own site: its own storage and worker */
function serve() {
  const site = { over: {} };
  const s = http.createServer((req, res) => {
    let u = decodeURIComponent(req.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const f = path.join(root, u), o = site.over[path.basename(u)];
    const head = { 'Content-Type': TYPES[path.extname(u)] || 'application/octet-stream', 'Cache-Control': 'no-store' };
    if (o && u.startsWith('/hubs/boards/content/')) { res.writeHead(200, head); return res.end(o); }
    if (!f.startsWith(root) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, head); fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => s.listen(0, '127.0.0.1', () => r(Object.assign(site, { url: `http://127.0.0.1:${s.address().port}/hubs/boards/index.html`, close: () => { s.closeAllConnections(); s.close(); } }))));
}
async function open(browser, view, workers) {
  const ctx = await browser.newContext({ ...view, serviceWorkers: workers ? 'allow' : 'block', timezoneId: 'UTC', reducedMotion: 'reduce' });
  await guard(ctx); if (ctx.routeWebSocket) await ctx.routeWebSocket(/.*/, ws => ws.close());
  await ctx.route(u => u.hostname !== '127.0.0.1', route => route.fulfill({ json: [] }));
  const p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message)); p.setDefaultTimeout(30000);
  return { ctx, p, errors };
}

/* what goes in before the page's own code: the account, and quiet settings */
const setUp = p => acc => p.addInitScript(({ seen, srs, seeded }) => {
  if (location.hostname !== '127.0.0.1') return;
  localStorage.setItem('sh_pref_celebrate', 'off'); localStorage.setItem('sh_pref_pet', 'off'); localStorage.setItem('boards-pocket-tips', '0');
  if (!localStorage.getItem('boards-state-v1')) { localStorage.setItem('boards-state-v1', JSON.stringify({ v: 1, seen })); localStorage.setItem('sh_srs_boards', JSON.stringify(srs)); }
  /* the seed takes over for the instant an exam's Start is pressed, so what's drawn is the report's paper */
  window.press = (s, b) => { const was = Math.random; Math.random = (0, eval)('(' + seeded + ')')(s); try { b.click(); } finally { Math.random = was; } };
}, { ...acc, seeded: forms.seeded.toString() });
const quiet = p => p.waitForFunction(() => window.shGame && window.shDrill).then(() => p.evaluate(() => { shGame.startSession = async () => 's1'; shGame.finishSession = (...a) => { (window.finished = window.finished || []).push(a); }; if (window.shRanks) window.shRanks.celebrate = () => {}; }));
/* press Start on a size: the page draws what exam-forms.mjs draws from the same seed and answers */
async function start(p, base, size, seen) {
  await p.goto(base + '#questions/mock'); await quiet(p); await p.click(`[data-size="${size}"]`);
  const twin = forms.student(forms.bankOf(core, questions), SEED, { answered: structuredClone(seen) }), want = twin.take(size, 1).secs;
  await p.evaluate(s => press(s, document.querySelector('.mk-exam [data-mkx="start"]')), SEED); await p.waitForSelector('[data-mock-pick]');
  assert.deepEqual(await p.evaluate(z => JSON.parse(localStorage.getItem('boards-state-v1')).exams[z].secs, size), want, `${size}: the page and exam-forms.mjs draw different papers`);
  assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `the ${size} exam scrolls sideways`);
}
/* the two longer sizes, each as its first paper */
async function papers(browser, size) {
  const site = await serve(), { ctx, p, errors } = await open(browser, { viewport: { width: 1280, height: 900 } }), { seen, srs } = account(SEED);
  try { await p.clock.setFixedTime(new Date(at0)); await setUp(p)({ seen, srs }); await start(p, site.url, size, seen); assert.deepEqual(errors, []); console.log(`✓ ${size}: the page draws the report's paper`); } finally { await ctx.close(); site.close(); }
}

/* The image filter must include every member of a case with a shared film, but only
   the illustrated items when pictures are attached to individual questions. */
async function images(browser) {
  const site = await serve(), { ctx, p, errors } = await open(browser, { viewport: { width: 390, height: 844 } });
  const expected = questions.filter(q => q.img || C.get(q.case)?.stim?.length);
  try {
    await p.goto(site.url + '#questions');
    const chip = p.locator('[data-fmt="img"]');
    assert.equal(await chip.textContent(), 'Image questions ' + expected.length);
    await p.click('.fl-tog');
    await p.click('.morefil summary');
    await chip.click();
    await p.click('[data-qsize="all"]');
    const cards = p.locator('#qlist [data-qid]');
    await p.waitForSelector('#qlist .bimg img');
    if (shots) {
      fs.mkdirSync(shots, { recursive: true });
      await chip.scrollIntoViewIfNeeded();
      await p.screenshot({ path: path.join(shots, 'image-filter.png') });
    }
    for (let n = await cards.count(); n < expected.length; n = await cards.count()) {
      await p.locator('#qlist .sentinel button').evaluate(b => b.click());
      await p.waitForFunction(n => document.querySelectorAll('#qlist [data-qid]').length > n, n);
    }
    const files = () => cards.evaluateAll(list => list.map(card => [card.dataset.qid, card.querySelector('.bimg img')?.getAttribute('src')]));
    const want = expected.map(q => [q.id, 'img/' + (q.img || C.get(q.case).stim[0]) + '.webp']).sort();
    assert.deepEqual((await files()).sort(), want);
    await quiet(p);
    await p.click('[data-mktest]');
    const pool = p.locator('[data-mkfrom="filters"]');
    assert.equal(await pool.getAttribute('aria-pressed'), 'true');
    assert.equal(await pool.locator('.n').textContent(), String(expected.length));
    await p.fill('[data-mkany]', String(expected.length));
    await p.click('[data-mockstart]');
    await p.waitForSelector('[data-ctx="mock"]');
    assert.deepEqual((await files()).sort(), want);
    assert.deepEqual(errors, []);
    console.log('✓ Image questions filter and files:', expected.length);
  } finally { await ctx.close(); site.close(); }
}

async function change(browser, name, view) {
  const site = await serve(), base = site.url, { ctx, p, errors } = await open(browser, view), { seen, srs } = account(SEED), events = [];
  await p.exposeFunction('sawAnswer', a => { events.push(a); }); await p.clock.setFixedTime(new Date(at0));
  await setUp(p)({ seen, srs });
  await p.addInitScript(() => {
    document.addEventListener('boards:answered', e => window.sawAnswer(e.detail));
    let made; Object.defineProperty(window, 'BoardsPocket', { get: () => made && ((r, e, u) => window.game = made(r, e, u)), set: f => { made = f; } });
    setInterval(() => { const b = document.querySelector('#dp-continue'); if (b) b.click(); }, 60);
  });
  const state = () => p.evaluate(() => JSON.parse(localStorage.getItem('boards-state-v1'))), drill = () => p.evaluate(() => JSON.parse(localStorage.getItem('sh_drill_boards')));
  const fits = async what => assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${what} scrolls sideways`);
  const shot = async what => { if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.screenshot({ path: path.join(shots, `${what}-${name}.png`) }); } };
  const go = async hash => { await p.goto(base + '#' + hash); await p.reload(); };
  const phase = (...w) => p.waitForFunction(w => window.game && w.includes(window.game.phase), w, { timeout: 60000 });
  try {
    /* 1. an exam under way, with three questions answered */
    await start(p, base, 'micro', seen);
    const paper = (await state()).exams.micro.secs, sectionGone = paper[0][5], laterGone = paper[1].map(id => Q.get(id)).find(q => C.get(q.case).items.length > 2).id;
    for (const id of paper[0].slice(0, 3)) await p.click(`[data-qid="${id}"] [data-mock-pick="${Q.get(id).answer}"]`);
    assert.equal(await p.locator('#qlist .verdict,#qlist .is-right,#qlist .is-wrong').count(), 0, 'no answer shows in a timed section'); assert.equal(events.length, 0);

    /* a photo opens large, over the page, and its keys stay off the questions behind it */
    const seen1 = core.cases.find(c => (c.stim || []).some(k => k.startsWith('img-')) && !c.items.some(id => paper.flat().includes(id)));
    await go('questions/cases/' + seen1.id); await p.click('.cs .bimg img'); await p.waitForSelector('dialog.hx-photo[open] img');
    const wide = () => p.evaluate(() => { const r = document.querySelector('.hx-photo img').getBoundingClientRect(); return [r.width, r.height]; }), whole = await wide(); assert(whole[0] <= view.viewport.width + 1 && whole[1] <= view.viewport.height, 'the whole photo fits'); await shot('photo');
    await p.click('.hx-photo img'); assert((await wide())[0] > whole[0] * 2, 'a tap zooms in'); await p.keyboard.press('1'); await p.keyboard.press('Escape'); await p.waitForSelector('.hx-photo', { state: 'detached' });
    assert.equal(await p.evaluate(() => document.activeElement.matches('[data-photo]')), true, 'focus goes back to Enlarge'); assert.equal(await p.locator('.cs .ch[aria-checked="true"],.cs .ch.is-on').count(), 0, 'a key pressed over a photo picks nothing');

    /* 2. study. Today's set starts with what's due; an answer is recorded once, with its choice, and shows its sources */
    await go('questions/drill'); await p.waitForSelector('#qlist [data-qid]'); const set = await drill();
    assert(set.items.length && set.items.every(i => Q.has(i.id)) && set.items.some(i => i.why === 'due' || i.why === 'missed'), 'Today’s set has reviews'); assert(set.items.every(i => !srs[i.id] || srs[i.id].due <= day(0)), 'nothing comes back before it is due');
    const taken = new Set([...paper.flat()]), study = set.items[0].id, setGone = set.items.map(i => i.id).slice(1).find(id => !taken.has(id)), card = id => p.locator(`#qlist [data-qid="${id}"]`), wrongPick = (Q.get(study).answer + 1) % Q.get(study).choices.length;
    await card(study).locator(`.qc-choices [data-i="${wrongPick}"]`).dblclick({ delay: 1 }); await card(study).locator('.verdict').waitFor(); await p.waitForTimeout(100);
    assert.deepEqual(events.map(e => [e.qid, e.correct, e.choice]), [[study, false, wrongPick]], 'one answer, once, with the choice picked');
    const links = card(study).locator('.qc-result a[href^="http"]'); await links.first().waitFor({ state: 'attached' }); assert((await links.evaluateAll(l => l.map(a => a.href))).every(h => /^https?:\/\/[^/]+\.[^/]+/.test(h)), 'its sources are links');
    await fits('a studied card'); await shot('studied');
    const again = await p.evaluate(id => JSON.parse(localStorage.getItem('sh_srs_boards'))[id], study); assert.equal(again.b, 0); assert.equal(again.due, day(1), 'a miss comes back tomorrow');
    /* a case, left after its first question: nothing shown, nothing recorded */
    const mine = core.cases.find(c => c.items.length === 4 && !c.items.some(id => taken.has(id) || set.items.some(i => i.id === id))), caseGone = mine.items[1];
    await go('questions/cases/' + mine.id); await p.waitForSelector('.cs [data-csq] .qcard'); await p.locator('.cs [data-csq] .ch').first().click(); await p.click('.cs [data-cs="next"]'); await p.waitForFunction(id => document.querySelector(`.cs [data-qid="${id}"]`), caseGone);
    assert.equal(await p.locator('.cs .verdict,.cs .is-right,.cs .is-wrong').count(), 0, 'no early feedback in a case'); assert.equal(events.length, 1);
    /* a night in Crown Harbor, left on its first question */
    await go('harbor/play'); await p.waitForSelector('#dp-new'); await p.click('#dp-new'); await p.click('#dp-skip'); await p.click('#dp-know'); await p.click('#dp-around'); await phase('home'); await p.click('#dp-tonight'); await phase('title');
    await p.evaluate(() => window.game.world.setSpeed(8)); await p.click('#dp-down'); await phase('question'); const nightGone = await p.evaluate(() => window.game.question.id);

    /* 3. the bank changes */
    const gone = [...new Set([sectionGone, laterGone, setGone, caseGone, nightGone])], edited = paper[0][6]; site.over = changed(gone, edited);
    await p.reload(); await phase('title', 'home'); await p.waitForSelector('#dp-carry'); await p.evaluate(() => window.game.world.setSpeed(8)); await p.click('#dp-carry'); await phase('question');
    const now = await p.evaluate(() => window.game.question.id); assert.notEqual(now, nightGone, 'a retired question is not asked'); assert(!gone.includes(now));
    await p.waitForTimeout(400); await p.click(`#dp-panel [data-i="${(Q.get(now) || Q.get(questions[0].id)).answer}"]`); await p.click('#dp-sure'); await p.waitForFunction(() => window.game.phase !== 'question'); assert.deepEqual(events.slice(1).map(e => [e.qid, e.ctx]), [[now, 'game']], 'and the night goes on, one answer recorded once'); await shot('harbor');

    await go('questions/cases/' + mine.id); await p.waitForSelector('.cs [data-csq] .qcard'); const rest = mine.items.filter(id => id !== caseGone); events.length = 0;
    assert.match(await p.locator('.cs .qc-n').innerText(), new RegExp(`2\\s+of\\s+${rest.length}`), 'the case goes on without it');
    for (const id of rest.slice(1)) { await p.locator(`.cs [data-qid="${id}"] .ch`).first().click(); assert.equal(events.length, 0); await p.click('.cs [data-cs="next"],.cs [data-cs="finish"]'); }
    await p.waitForSelector('.cs [data-csres] .verdict'); assert.deepEqual(events.map(e => e.qid), rest, 'each of its answers recorded once, in order'); await fits('a finished case');

    await go('questions/mock'); await quiet(p); await p.waitForSelector('[data-mock-pick]'); events.length = 0; const left = paper[0].filter(id => !gone.includes(id));
    assert.deepEqual(await p.locator('[data-ctx="mock"]').evaluateAll(l => l.map(c => c.dataset.qid)), left, 'the section goes on without it');
    assert.match(await p.locator('.mock-bar [data-prog]').innerText(), new RegExp(`3 of ${left.length} answered`), 'the section still counts a question that is gone');
    assert.match(await p.locator(`[data-qid="${edited}"]`).innerText(), /Reworded today/);
    for (const id of left.slice(3)) await p.locator(`[data-qid="${id}"] [data-mock-pick="${Q.get(id).answer}"]`).click();
    await p.locator('.mock-foot [data-submit]').click(); await p.waitForSelector('.mk-exam-sec.is-next'); assert.deepEqual(events.map(e => e.qid), left, 'each answer recorded once');
    await p.waitForTimeout(300); assert.equal(await p.evaluate(() => /\d in a row/i.test(document.body.innerText) || !!document.querySelector('#sh-flame')), false, 'a cheer gives the section’s score away before the last section'); assert.match(await p.locator('.ts-right').first().textContent(), /^[0-5] of 5Right/, '“Right today” gives the section’s score away'); await shot('between-sections');
    assert.match(await p.locator('.ts-xp').first().textContent(), /Held/, 'today’s XP gives the section’s score away before the last section');
    assert.deepEqual(await p.evaluate(() => window.finished), [['s1', left.length, left.length]], 'the section’s score counts a question that is gone');
    await p.click('.mk-exam [data-mkx="start"]'); await p.waitForSelector('[data-mock-pick]'); const next = paper[1].filter(id => !gone.includes(id)); assert.deepEqual(await p.locator('[data-ctx="mock"]').evaluateAll(l => l.map(c => c.dataset.qid)), next, 'and so does the next section'); await fits('a case section');
    await p.locator('.mock-foot [data-submit]').click(); await p.locator('.mock-foot [data-submit]').click(); await p.waitForSelector('.mk-exam-score'); assert.match(await p.locator('.mk-exam-score').innerText(), new RegExp(`${left.length} of ${left.length + next.length} questions right`)); assert(parseInt(await p.locator('.ts-right').first().textContent(), 10) >= left.length, 'and counts it once the exam is over'); await shot('exam-score');

    await go('questions/drill'); await p.waitForSelector('.qsum .sumline,.drill-done');
    for (const it of (await drill()).items) if (!gone.includes(it.id) && !(it.id in (await drill()).res)) { await p.waitForSelector(`#qlist [data-qid="${it.id}"]`); await card(it.id).locator(`.qc-choices [data-i="${Q.get(it.id).answer}"]`).click(); await card(it.id).locator('.verdict').waitFor(); }
    await p.waitForSelector('.drill-done'); assert.equal((await drill()).done, true, 'Today’s set can’t be finished once one of its questions is retired');
    await go('home'); await p.waitForSelector('.today-plan'); assert.match(await p.locator('.today-plan').first().innerText(), /complete/, 'Home says so'); await fits('Home'); await shot('home');

    /* the new ones turn up: the case in the list, the question in a search of the bank */
    await go('questions/cases'); await p.waitForSelector('.cs-item[data-case="zz-case"] [data-cs="start"]'); await p.click('.cs-item[data-case="zz-case"] [data-cs="start"]'); await p.waitForSelector('.cs [data-qid="zz-case-0"]'); assert.match(await p.locator('.cs [data-qid="zz-case-0"]').innerText(), /New today/);
    assert.deepEqual(await p.evaluate(ids => { const all = new Set(window.SH_EXPORT.questions.map(q => q.id)); return [all.has('zz-new'), ids.filter(id => all.has(id))]; }, gone), [true, []], 'search and practice hold the new question and none of the retired');
    const s = await state(); assert(gone.filter(id => seen[id]).every(id => s.seen[id].n === seen[id].n), 'what was answered before it was retired is kept'); assert.deepEqual(errors, []);
    console.log(`✓ ${name}: the report's own papers in the page, and a changed bank in study, a case, a timed exam, Today's set and Crown Harbor`);
  } catch (e) { await shot('failed'); if (errors.length) console.error(errors); throw e; } finally { await ctx.close(); site.close(); }
}

/* Crown Harbor with every button gone, whatever the cause: three clicks that change nothing bring a way out (BUG-224) */
async function stuck(browser) {
  const site = await serve(), { ctx, p } = await open(browser, { viewport: { width: 390, height: 844 } });
  try {
    await p.goto(site.url + '#harbor/play'); await p.waitForSelector('#dp-new'); await p.waitForTimeout(800);
    await p.addStyleTag({ content: '.dp-game button:not(#dp-tools *,#dp-load *){display:none!important}' }); for (let i = 0; i < 4; i++) await p.mouse.click(200, 320 + i * 20);
    await p.waitForSelector('#dp-load [data-back]', { timeout: 45000 }); assert.match(await p.locator('#dp-load').innerText(), /money are saved/); await p.click('#dp-load [data-back]'); await p.waitForSelector('.dp-game', { state: 'detached' });
    console.log('✓ a game that stops answering says so and lets go');
  } finally { await ctx.close(); site.close(); }
}

async function cache(browser) {
  const site = await serve(), { ctx, p, errors } = await open(browser, { viewport: { width: 1280, height: 900 } }, true), stem = () => p.evaluate(id => window.SH_EXPORT && (window.SH_EXPORT.questions.find(q => q.id === id) || {}).stem || (window.SH_EXPORT.questions.find(q => q.id === id) || {}).text || '', first), first = questions.find(q => !q.case).id;
  const load = async () => { await p.goto(site.url + '#questions'); await p.reload(); await p.waitForSelector('#qlist .qcard'); await p.waitForFunction(() => window.SH_EXPORT && window.SH_EXPORT.questions.length); };
  try {
    await load(); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller); await load();
    const kept = () => p.evaluate(async () => { const c = await caches.open((await caches.keys())[0]), r = await c.match(new URL('content/questions.json', location.href).href); return r ? (await r.text()).includes('Reworded today') : null; });
    await p.waitForFunction(async () => (await caches.match(new URL('content/questions.json', location.href).href)) && (await caches.match(new URL('content/core.json', location.href).href)));
    site.over = changed([questions.findLast(q => !q.case).id], first); await load(); assert.doesNotMatch(await stem(), /Reworded/, 'the copy on the device opens at once');
    for (let k = 0; k < 100 && !await kept(); k++) await p.waitForTimeout(100); await load(); assert.match(await stem(), /Reworded today/, 'and the changed bank is there on the next load');
    assert(await p.evaluate(() => window.SH_EXPORT.questions.some(q => q.id === 'zz-new')));
    site.close(); await load(); assert.match(await stem(), /Reworded today/); await p.locator('#qlist .qcard .ch').first().click(); await p.waitForSelector('#qlist .verdict'); assert.deepEqual(errors, []);
    console.log('✓ the service worker: a changed bank on the second load, and the bank answers with no connection');
  } finally { await ctx.close(); site.close(); }
}
(async () => {
  ({ buildFrom } = await import('../hub-next/build.mjs')); forms = await import('../boards/exam-forms.mjs');
  const browser = await guard.launch(chromium, process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), jobs = [];
  if (!only || only === 'images') jobs.push(images(browser));
  if (!only || only === 'papers') jobs.push(papers(browser, 'full'), papers(browser, 'mini'));
  if (!only || only === 'change') jobs.push(change(browser, 'desktop', { viewport: { width: 1280, height: 900 } }), change(browser, 'phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }));
  if (!only || only === 'cache') jobs.push(cache(browser));
  if (!only || only === 'stuck') jobs.push(stuck(browser));
  const done = await Promise.allSettled(jobs); await browser.close();
  done.filter(d => d.status === 'rejected').forEach(d => { console.error(d.reason); process.exitCode = 1; });
})().catch(e => { console.error(e); process.exitCode = 1; });
