// The full-length exam (widget/mock-exam.js) on the boards hub's own bank, nothing saved to the live site.
// 1: the real papers, Full, Mini and Micro: exact sections, whole cases, no repeats, the published shares.
// 2: a short exam from start to results: scores held until the end, one answered event per pick, reloads, a section that
//    runs out of time, breaks, reviews, ending early. Desktop and phone. --shots <folder> saves pictures.
'use strict';
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const noLeaks = require('./no-leaks.js');
const root = path.resolve(__dirname, '../..'), at0 = Date.UTC(2026, 11, 23, 15);
const url = 'http://127.0.0.1/hubs/boards/index.html#questions/mock';
const i = process.argv.indexOf('--shots'), dir = i > 0 && process.argv[i + 1];
const read = f => JSON.parse(fs.readFileSync(path.join(root, 'hubs/boards/content', f), 'utf8'));
const core = read('core.json'), questions = read('questions.json'), Q = new Map(questions.map(q => [q.id, q]));
const exam = core.mock.exam, area = q => exam.mix.findIndex(g => +q.cc.slice(2) >= g.cc[0] && +q.cc.slice(2) <= g.cc[1]);

async function build(){
  const { buildFrom } = await import('../hub-next/build.mjs');
  const go = change => { const c = structuredClone(core); change(c.mock.exam); buildFrom('boards', { 'core.json': c, 'questions.json': structuredClone(questions), 'notes.json': { full: {} }, 'study.json': { hints: [], cram: [] } }); };
  for (const [change, why] of [[e => { e.sizes[0].sections[0].n = 9000; }, /full needs 9200 standalone/], [e => { e.sizes[0].sections[3].kind = 'x'; }, /without a kind/],
    [e => { e.mix[0].share = .5; }, /add up to 1/], [e => { e.sizes[1].sections = []; }, /its sections/], [e => { e.sizes[1].id = "full"; }, /one id/]]) assert.throws(() => go(change), why);
}
async function open(browser, width, sections){
  const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: dir ? 2 : 1, serviceWorkers: 'block', timezoneId: 'UTC' });
  await noLeaks(context);
  if (context.routeWebSocket) await context.routeWebSocket(/.*/, ws => ws.close());
  await context.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.hostname !== '127.0.0.1') return route.fulfill({ json: [] });
    if (sections && u.pathname.endsWith('/boards/content/core.json'))
      /* the bank has one case of two questions: a five-question case drawn first leaves room in a section of seven for that one alone, met before or not */
      return route.fulfill({ json: { ...core, cases: core.cases.filter(c => c.items.length > 2), mock: { ...core.mock, exam: { ...exam, sizes: [{ ...exam.sizes[0], sections }, exam.sizes[2]] } } } });
    const file = path.join(root, decodeURIComponent(u.pathname));
    return fs.existsSync(file) && fs.statSync(file).isFile() ? route.fulfill({ path: file }) : route.fulfill({ status: 404 });
  });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.setDefaultTimeout(20000);
  await page.addInitScript(() => {
    if (location.hostname !== '127.0.0.1') return;
    localStorage.setItem('sh_pref_celebrate', 'off');
    window.answers = []; window.results = []; window.sessions = [];
    document.addEventListener('boards:answered', e => answers.push(e.detail));
    document.addEventListener('sh:mock-done', e => results.push(e.detail));
  });
  const t = {
    page, errors, context,
    at: s => page.clock.setFixedTime(new Date(at0 + s * 1000)),
    state: () => page.evaluate(() => JSON.parse(localStorage.getItem('boards-state-v1'))),
    ready: async () => {
      await page.waitForFunction(() => window.shGame && window.shDrill);
      await page.evaluate(() => { let n = 0; shGame.startSession = async () => 's' + ++n; shGame.finishSession = (...a) => sessions.push(a); if (window.shRanks) window.shRanks.celebrate = () => {}; });
    },
    fits: async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'sideways scroll at ' + width),
    shot: async name => {
      if (!dir) return;
      fs.mkdirSync(dir, { recursive: true });
      await page.addStyleTag({ content: '[class*="shpet"]{display:none!important}' });
      await page.locator('.mk-exam').screenshot({ path: path.join(dir, name + '-' + width + '.png') });
    }
  };
  await t.at(0); await page.goto(url); await t.ready(); await page.waitForSelector('.mk-exam [data-mkx="start"]');
  return t;
}
async function papers(browser){
  const t = await open(browser, 1280), { page } = t;
  await t.shot('start');
  /* each size started in turn, the section before it left unfinished (its clock dropped, its paper kept) */
  for (const size of exam.sizes) {
    await page.click('[data-size="' + size.id + '"]'); await t.fits();
    assert.equal(await page.locator('.mk-exam-sec').count(), size.sections.length);
    await t.shot(size.id);
    await page.click('.mk-exam [data-mkx="start"]');
    await page.waitForFunction(n => document.querySelectorAll('[data-ctx="mock"]').length === n, size.sections[0].n);
    assert.match(await page.locator('[data-clock]').innerText(), new RegExp(size.sections[0].min + ':00 left'));
    check(size, (await t.state()).exams[size.id].secs);
    await page.locator('.mock-foot [data-submit]').click(); await page.locator('.mock-foot [data-submit]').click();
    await page.waitForSelector('.mk-exam-sec.is-next');
  }
  /* three under way at once, each with its own place, and the shorter ones kept off the full one's questions to come */
  const x = (await t.state()).exams, full = new Set(x.full.secs.slice(1).flat());
  assert.deepEqual(exam.sizes.map(z => x[z.id].done.length), [1, 1, 1]);
  assert(!x.micro.secs[0].some(id => full.has(id)), 'Micro took questions the full exam is about to ask');
  assert.deepEqual(t.errors, []);
  await t.context.close();
}
function check(size, secs){
  const ids = secs.flat(), got = exam.mix.map(() => 0), alone = secs.filter((s, k) => size.sections[k].kind === 'standalone');
  assert.deepEqual(secs.map(s => s.length), size.sections.map(s => s.n));
  assert.equal(new Set(ids).size, ids.length);
  ids.forEach(id => got[area(Q.get(id))]++);
  exam.mix.forEach((g, k) => assert(Math.abs(got[k] - ids.length * g.share) <= 2, size.id + ' ' + g.label + ': ' + got[k]));
  secs.forEach((s, k) => {
    if (size.sections[k].kind === 'standalone') {
      assert(s.every(id => !Q.get(id).case));
      exam.mix.forEach((g, x) => { const n = l => l.filter(id => area(Q.get(id)) === x).length; assert(Math.abs(n(s) - n(alone.flat()) / alone.length) <= 2, size.id + ' section ' + (k + 1) + ' is uneven'); });
    } else for (let p = 0; p < s.length;) {
      const c = core.cases.find(c => c.id === Q.get(s[p]).case);
      assert.deepEqual(s.slice(p, p + c.items.length), c.items); p += c.items.length;
    }
  });
  console.log('✓ ' + size.label + ': ' + ids.length + ' different questions, parts ' + got.join('/'));
}
async function walk(browser, width){
  const sections = [{ kind: 'standalone', n: 4, min: 5, day: 1, brk: 15 }, { kind: 'cases', n: 7, min: 10, day: 1 }, { kind: 'standalone', n: 3, min: 5, day: 2 }];
  const t = await open(browser, width, sections), { page } = t;
  const cards = () => page.locator('[data-ctx="mock"]').evaluateAll(cs => cs.map(c => c.dataset.qid));
  const pick = (id, ok) => page.click(`[data-qid="${id}"] [data-mock-pick="${ok ? Q.get(id).answer : (Q.get(id).answer + 1) % Q.get(id).choices.length}"]`);
  const held = async () => {
    assert.equal(await page.locator('#qlist .verdict, #qlist .is-right, #qlist .is-wrong, .mk-exam-score').count(), 0);
    assert.equal(await page.evaluate(() => results.length), 0);
  };
  await t.fits();
  await page.click('[data-mkx="start"]'); await page.waitForSelector('[data-mock-pick]');
  const one = await cards(); assert.equal(one.length, 4);
  assert.match(await page.locator('.mock-bar').innerText(), /Full · Section 1 of 3[\s\S]*5:00 left[\s\S]*Hand in this section/);
  for (const [k, id] of one.entries()) await pick(id, k > 0);
  await held(); await t.fits();
  await t.at(60); await page.locator('.mock-foot [data-submit]').click();
  await page.waitForSelector('.mk-exam-sec.is-next');
  await held();
  assert.match(await page.locator('.mk-exam').innerText(), /Handed in[\s\S]*break of up to 15 minutes/);
  assert.deepEqual(await page.evaluate(() => [answers.length, answers.every(a => a.session === 's1'), sessions]), [4, true, [['s1', 3, 4]]]);
  assert(!(await page.evaluate(() => document.documentElement.classList.contains('sh-mock-on'))), 'Timmy stays hidden between sections');
  await t.shot('between');
  /* section 2: come back to it after a reload, then it runs out while the page is closed */
  await page.reload(); await t.ready(); await page.click('[data-mkx="start"]'); await page.waitForSelector('[data-mock-pick]');
  const two = await cards(); assert.equal(two.length, 7); assert(!two.some(id => one.includes(id)));
  await pick(two[0], true);
  await t.at(120); await page.reload(); await t.ready(); await page.waitForSelector('[data-clock]');
  assert.deepEqual(await cards(), two); assert.match(await page.locator('[data-clock]').innerText(), /9:00 left/);
  assert.equal(await page.locator('[data-mock-pick][aria-pressed="true"]').count(), 1);
  await page.goto('about:blank'); await t.at(5000); await page.goto(url); await page.waitForSelector('.mk-exam-sec.is-next');
  assert.equal((await t.state()).exams.full.done.length, 2);
  assert.match(await page.locator('.mk-exam').innerText(), /end of day 1/);
  await t.ready(); await held();
  if (width < 600) {
    /* end early: asked twice, then the score of what was handed in */
    await page.click('[data-mkx="end"]'); await held(); await page.click('[data-mkx="end"]');
  } else {
    await page.click('[data-mkx="start"]'); await page.waitForSelector('[data-mock-pick]');
    for (const id of await cards()) await pick(id, true);
    await page.locator('.mock-foot [data-submit]').click();
  }
  await page.waitForSelector('.mk-exam-score');
  const right = width < 600 ? 4 : 7, total = width < 600 ? 11 : 14;
  assert.match(await page.locator('.mk-exam-score').innerText(), new RegExp(right + ' of ' + total + ' questions right' + (width < 600 ? ' in 2 of 3 sections' : '')));
  assert.deepEqual(await page.evaluate(() => [results.length, results[0].correct, results[0].total]), [1, right, total]);
  assert.match(await page.locator('.mk-exam-list').innerText(), /3 of 4 · 75% · 1:00/);
  await t.fits(); await t.shot('results');
  await page.click('[data-mkx="misses"]'); await page.waitForSelector('#qlist .verdict');
  assert.equal((await cards()).length, total - right); await t.fits();
  await page.click('[data-newmock]');
  await page.click('[data-mkx="review"][data-i="0"]'); await page.waitForSelector('#qlist .verdict');
  assert.deepEqual(await cards(), one);
  await page.click('[data-newmock]'); await page.waitForSelector('.mk-exam-score');
  await page.reload(); await t.ready(); await page.waitForSelector('.mk-exam-score');
  assert.equal(await page.evaluate(() => results.length + answers.length), 0, 'a reload records nothing again');
  /* a new exam leans on questions not seen yet, and asks before it clears the results */
  const before = (await t.state()).exams.full.secs.flat();
  await page.click('[data-mkx="start"]'); assert.equal(await page.locator('.mk-exam-score').count(), 1);
  await page.click('[data-mkx="start"]'); await page.waitForSelector('[data-mock-pick]');
  const taken = width < 600 ? before.slice(0, 5) : before.slice(0, 5).concat(before.slice(-3));
  assert(!(await t.state()).exams.full.secs.flat().some(id => taken.includes(id)), 'a new paper repeats answered questions');
  assert.deepEqual(t.errors, []);
  console.log('✓ a short exam at ' + width + ' px: held scores, reload, time out, results, reviews, a new one');
  await t.context.close();
}
(async () => {
  await build();
  const browser = await noLeaks.launch(chromium, process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try { await Promise.all([papers(browser), walk(browser, 1280), walk(browser, 390)]); } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
