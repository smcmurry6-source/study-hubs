// Photographs a batch's questions where students meet them: study (answered, with its explanation), a timed exam section and
// Crown Harbor, at phone and desktop size. Checks each picture loads, nothing scrolls sideways, and no answer shows early.
//   node tools/boards/look.js --ids b-rad-0190,b-rad-0191 --out <folder> [--content <folder built with --include-drafts --out>]
// Runs on the repo's own files behind the CI guard: nothing reaches the live site.
'use strict';
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const guard = require('../ci/no-leaks.js');
const root = path.resolve(__dirname, '../..'), base = 'http://127.0.0.1/hubs/boards/';
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : ''; };
const ids = arg('ids').split(',').filter(Boolean), out = arg('out'), from = arg('content') || path.join(root, 'hubs/boards/content');
if (!ids.length || !out) { console.error('Usage: node tools/boards/look.js --ids <a,b> --out <folder> [--content <folder>]'); process.exit(2); }
const read = f => JSON.parse(fs.readFileSync(path.join(from, f), 'utf8'));
const core = read('core.json'), all = read('questions.json'), mine = all.filter(q => ids.includes(q.id));
assert.deepEqual(ids.filter(id => !mine.some(q => q.id === id)), [], 'not in the built bank');
const Q = new Map(mine.map(q => [q.id, q])), cases = core.cases.filter(c => c.items.some(id => Q.has(id)));
const alone = mine.filter(q => !q.case).length, linked = mine.filter(q => q.case).length;
// a paper of just this batch, with real sections and a real clock
const sections = [alone && { kind: 'standalone', n: alone, min: 30, day: 1, brk: 15 }, linked && { kind: 'cases', n: linked, min: 30, day: 1 }].filter(Boolean);
const paper = { ...core, cases, mock: { ...core.mock, exam: { ...core.mock.exam, sizes: [{ ...core.mock.exam.sizes[0], sections }] } } };
fs.mkdirSync(out, { recursive: true });

async function open(browser, width, height) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await guard(ctx); if (ctx.routeWebSocket) await ctx.routeWebSocket(/.*/, ws => ws.close());
  await ctx.route('**/*', route => {
    const u = new URL(route.request().url()); if (u.hostname !== '127.0.0.1') return route.fulfill({ json: [] });
    if (u.pathname.endsWith('/boards/content/core.json')) return route.fulfill({ json: paper });
    if (u.pathname.endsWith('/boards/content/questions.json')) return route.fulfill({ json: mine });
    const c = u.pathname.split('/hubs/boards/content/')[1], file = c ? path.join(from, c) : path.join(root, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : '');
    return fs.existsSync(file) ? route.fulfill({ path: file }) : route.fulfill({ status: 404 });
  });
  const p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message)); p.setDefaultTimeout(20000);
  await p.addInitScript(() => { localStorage.setItem('sh_pref_celebrate', 'off'); localStorage.setItem('sh_pref_pet', 'off'); localStorage.setItem('boards-pocket-tips', '0'); });
  const fits = async what => assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${what} scrolls sideways at ${width}`);
  // every picture in it has arrived, and how wide it is drawn
  const pictures = l => l.evaluate(async e => { const s = [...e.querySelectorAll('img')]; s.forEach(i => { i.loading = 'eager'; }); await Promise.all(s.map(i => i.decode().catch(() => 0))); return s.map(i => [i.naturalWidth > 0, Math.round(i.getBoundingClientRect().width)]); });
  return { ctx, p, errors, fits, pictures };
}
async function study(browser, width, height) {
  const { ctx, p, errors, fits, pictures } = await open(browser, width, height), wide = {};
  await p.goto(base + '#questions'); await p.waitForSelector('#qlist [data-qid]');
  for (const id of ids) {
    const card = p.locator(`#qlist [data-qid="${id}"]`);
    for (let k = 0; k < 9 && !await card.count(); k++) await p.locator('#qlist').locator('xpath=..').getByRole('button', { name: /more|next/i }).last().click();
    const q = Q.get(id), pics = await pictures(card); assert(pics.every(x => x[0]), `${id}: a picture didn't load`); wide[id] = pics.map(x => x[1]);
    assert.equal(await card.locator('.is-right,.is-wrong,.verdict').count(), 0, `${id} shows its answer early`);
    await card.screenshot({ path: path.join(out, `study-${id}-${width}.png`) });
    await card.locator(`.qc-choices [data-i="${q.answer}"]`).click(); await p.waitForTimeout(80);
    if (!await card.locator('.verdict').count()) continue;      // a case holds its answers to the end
    await fits(id); await card.screenshot({ path: path.join(out, `study-${id}-${width}-answered.png`) });
  }
  if (linked) await p.screenshot({ path: path.join(out, `study-case-end-${width}.png`), fullPage: true });
  assert.deepEqual(errors, []); await ctx.close(); return wide;
}
async function timed(browser, width, height) {
  const { ctx, p, errors, fits, pictures } = await open(browser, width, height);
  await p.goto(base + '#questions/mock'); await p.waitForFunction(() => window.shGame && window.shDrill);
  await p.evaluate(() => { shGame.startSession = async () => 's1'; shGame.finishSession = () => {}; if (window.shRanks) window.shRanks.celebrate = () => {}; });
  for (const s of sections) {
    await p.click('.mk-exam [data-mkx="start"]'); await p.waitForFunction(n => document.querySelectorAll('[data-ctx="mock"]').length === n, s.n);
    assert((await pictures(p.locator('#qlist'))).every(x => x[0]), 'a picture is missing from the timed section'); await fits('the timed section');
    for (const id of await p.locator('[data-ctx="mock"]').evaluateAll(l => l.map(e => e.dataset.qid))) await p.click(`[data-qid="${id}"] [data-mock-pick="${Q.get(id).answer}"]`);
    assert.equal(await p.locator('#qlist .verdict,#qlist .is-right,#qlist .is-wrong').count(), 0, 'a timed section shows an answer early');
    await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: path.join(out, `timed-${s.kind}-${width}.png`) });
    await p.locator('.mock-foot [data-submit]').click(); await p.waitForSelector('.mk-exam-sec.is-next,.mk-exam-score');
  }
  const score = await p.locator('.mk-exam-score').innerText(); assert.match(score, new RegExp(`${mine.length} of ${mine.length} questions right`));
  await p.screenshot({ path: path.join(out, `timed-score-${width}.png`) }); assert.deepEqual(errors, []); await ctx.close();
}
async function harbor(browser, width, height) {
  const { ctx, p, errors, pictures } = await open(browser, width, height), met = new Set();
  await p.addInitScript(() => {
    let made; Object.defineProperty(window, 'BoardsPocket', { get: () => made && ((r, e, u) => window.game = made(r, e, u)), set: f => { made = f; } });
    setInterval(() => { const b = document.querySelector('#dp-continue'); if (b) b.click(); }, 60);
  });
  const phase = (...w) => p.waitForFunction(w => window.game && w.includes(window.game.phase), w), at = () => p.evaluate(() => window.game.phase);
  await p.goto(base + '#harbor/play'); await p.waitForSelector('#dp-new'); await p.click('#dp-new'); await p.click('#dp-skip'); await p.click('#dp-know', { timeout: 30000 });
  await p.click('#dp-around'); await phase('home'); await p.click('#dp-tonight'); await phase('title'); await p.evaluate(() => window.game.world.setSpeed(8)); await p.click('#dp-down');
  // as many of them as one short stretch of a night brings: answered right, fought by ending the turn
  for (let k = 0; k < 14 && met.size < 6; k++) {
    await phase('question', 'end'); if (await at() === 'end') break;
    await p.waitForTimeout(400); const id = await p.evaluate(() => window.game.question.id), q = Q.get(id); assert(q, `${id} is not this batch's`);
    const pics = await pictures(p.locator('#dp-panel')); assert(pics.every(x => x[0]), `${id}: a picture didn't load in Crown Harbor`);
    if (!met.has(id)) await p.screenshot({ path: path.join(out, `harbor-${id}-${width}.png`) }); met.add(id);
    await p.click(`#dp-panel [data-i="${q.answer}"]`); await p.click('#dp-sure'); await phase('verdict', 'act', 'end'); if (await p.evaluate(() => !!window.game.fight.over)) break;
    await p.waitForSelector('#dp-fight'); await p.click('#dp-fight'); await phase('play'); await p.keyboard.press('e');
  }
  assert.deepEqual(errors, []); await ctx.close(); return [...met];
}
(async () => {
  const browser = await guard.launch(chromium, {}), jobs = [], sizes = [[390, 844], [1366, 900]], only = arg('only');
  for (const [w, h] of sizes) for (const [name, f] of Object.entries({ study, timed, harbor })) if (!only || only === name) jobs.push(f(browser, w, h).then(r => console.log(`✓ ${name} at ${w}`, r ? JSON.stringify(r) : ''), e => { process.exitCode = 1; console.error(`✗ ${name} at ${w}: ${e.message.slice(0, 900)}`); }));
  await Promise.all(jobs); await browser.close();
})();
