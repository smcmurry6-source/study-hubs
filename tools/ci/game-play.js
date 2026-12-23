// Plays Deep Pocket in the real boards hub, behind the CI guard, at three sizes at once: fights to the end, reloads in
// the middle of one that carry on from the same moment, the practice, Today's set shared with the Question Bank, the longest question in the bank and one
// half as long again, both timed blocks, opening it ten times, and a browser with no WebGL.
//   node tools/ci/game-play.js [--shots <dir>]
'use strict';
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const guard = require('./no-leaks.js');
const root = path.resolve(__dirname, '../..'), base = 'http://127.0.0.1/hubs/boards/', GAME = base + '#more/arcade/deep-pocket';
const shots = process.argv.includes('--shots') && process.argv[process.argv.indexOf('--shots') + 1];
const bank = new Map(require('../../hubs/boards/content/questions.json').map(q => [q.id, q]));

async function open(browser, { width, height, still, dark, before }) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', colorScheme: dark ? 'dark' : 'light', reducedMotion: still ? 'reduce' : 'no-preference' });
  await guard(ctx); if (ctx.routeWebSocket) await ctx.routeWebSocket(/.*/, ws => ws.close());
  await ctx.route('**/*', route => {
    const u = new URL(route.request().url()); if (u.hostname !== '127.0.0.1') return route.fulfill({ json: [] });
    const file = path.join(root, u.pathname, u.pathname.endsWith('/') ? 'index.html' : '');
    return fs.existsSync(file) ? route.fulfill({ path: file }) : route.fulfill({ status: 404 });
  });
  const p = await ctx.newPage(), errors = [], events = [];
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (/webgl context/i.test(m.text())) errors.push(m.text()); });
  p.setDefaultTimeout(20000);
  await p.exposeFunction('observeAnswer', a => { events.push(a); });
  await p.addInitScript(() => {
    localStorage.setItem('sh_pref_celebrate', 'off'); localStorage.setItem('sh_pref_pet', 'off');
    const now = performance.now.bind(performance); window.readingTime = 0; performance.now = () => now() + window.readingTime;   // reading without waiting
    document.addEventListener('boards:answered', e => window.observeAnswer(e.detail));
    // the game as it's made, so the test can read the fight, speed the scene up, or hand it another bank
    let made; Object.defineProperty(window, 'BoardsPocket', { get: () => made && ((r, e, u) => window.game = made(r, window.onlyThese ? { ...e, questions: window.onlyThese(e.questions) } : e, u)), set: f => { made = f; } });
  });
  if (before) await p.addInitScript(before);
  await p.clock.setFixedTime(new Date(2026, 11, 23, 18, 15));
  return { ctx, p, errors, events };
}
const phase = (p, ...want) => p.waitForFunction(w => window.game && w.includes(window.game.phase), want);

/* what slides in has slid in, however slow the machine (two animation frames, so one just added has started) */
const settled = p => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))).then(() => Promise.race([new Promise(r => setTimeout(r, 15000)), Promise.all(document.getAnimations().filter(a => a.effect && a.effect.getComputedTiming().endTime !== Infinity).map(a => a.finished.catch(() => 0)))])).then(() => 0));

async function walk(browser, { width, height, still, dark }) {
  const { ctx, p, errors, events } = await open(browser, { width, height, still, dark }), at = `${width}px`;
  const fast = async () => { await phase(p, 'title', 'practice'); await p.evaluate(() => window.game.world.setSpeed(8)); };
  async function check(name) {
    await settled(p);
    if (shots) await p.screenshot({ path: path.join(shots, `${name}-${width}.png`) });
    const bad = await p.evaluate(() => {
      const out = [], stage = document.querySelector('#panel-arcade.dp-stage'), W = innerWidth, H = innerHeight; if (!stage) return ['no stage'];
      const r = stage.getBoundingClientRect(); if (r.top || r.left || r.width !== W || r.height !== H) out.push('the stage is not the whole screen');
      const v = stage.querySelector('canvas'); if (v.clientWidth !== W || v.clientHeight !== H || v.height !== Math.round(H * devicePixelRatio)) out.push(`the scene is ${v.clientWidth} by ${v.clientHeight}`);
      if (document.documentElement.scrollWidth > W) out.push('the page scrolls sideways');
      stage.querySelectorAll('button,#dp-panel,.dp-bar,#dp-intent').forEach(b => { const q = b.getBoundingClientRect(), box = b.closest('.dp-body'); if (!q.width || b.closest('dialog:not([open])')) return; if (q.left < -1 || q.right > W + 1 || (!box && (q.top < -1 || q.bottom > H + 1))) out.push(`${b.id || b.className} is off the screen`); if (b.tagName === 'BUTTON' && b.scrollWidth > b.clientWidth + 2) out.push(`${b.id || b.className} is wider than its box`); });
      const body = document.querySelector('.dp-game .dp-body'); if (body && body.scrollWidth > body.clientWidth + 1) out.push('the sheet scrolls sideways');
      return out;
    });
    assert.deepEqual(bad, [], `${name} at ${at}`); assert.deepEqual(errors, []);
  }
  /* answers what's on the sheet, by key or by tap; twice, since a double tap must still record once */
  async function answer(sure, right, tap) {
    await phase(p, 'question'); const id = await p.evaluate(() => window.game.question.id), q = bank.get(id), n = events.length, pick = right ? q.answer : (q.answer + 1) % q.choices.length;
    assert.ok(await p.isDisabled('#dp-sure')); const b = p.locator(`#dp-panel [data-i="${pick}"]`);
    if (tap) await b.click(); else await p.keyboard.press(String(1 + await b.evaluate(e => [...e.closest('.qc-choices').querySelectorAll('[data-i]')].indexOf(e))));
    assert.equal(events.length, n, 'picking records nothing'); assert.equal(await p.locator('.dp-game .is-right,.dp-game .is-wrong').count(), 0);
    await p.evaluate(() => { window.readingTime += 60000; });
    if (tap) await p.locator(sure ? '#dp-sure' : '#dp-unsure').dblclick({ delay: 1 }).catch(() => {}); else { await p.keyboard.press(sure ? 's' : 'n'); await p.keyboard.press(sure ? 's' : 'n'); }
    await phase(p, 'verdict', 'act', 'end'); assert.equal(events.length, n + 1, 'one answer, recorded once');
    const a = events.at(-1); assert.deepEqual([a.ctx, a.conf, a.qid, a.correct, a.choice], ['game', sure ? 'sure' : 'unsure', id, right, pick]); return id;
  }
  async function cards() {
    if (await p.evaluate(() => !!window.game.fight.over)) return; await p.click('#dp-fight'); await phase(p, 'play');
    for (let k = 0; k < 12; k++) {      // block what's coming, then hit
      const i = await p.evaluate(() => {
        const f = window.game.fight; if (window.game.phase !== 'play' || f.over) return -1;
        const can = [...document.querySelectorAll('.dp-game .dp-card')].map((b, i) => b.disabled || b.getAttribute('aria-disabled') === 'true' ? -1 : i).filter(i => i >= 0), has = re => can.find(i => re.test(f.hand[i].id));
        const m = document.querySelector('#dp-intent b, #dp-intent').textContent.match(/\d+(\s*×\s*\d+)?/), due = m ? m[0].split('×').reduce((a, b) => a * b, 1) : 0;
        for (const re of [/mirror/, f.block < due && !f.charged ? /lido|dam/ : /^$/, /abx/, /scaler|drill/, /./]) { const c = has(re); if (c !== undefined) return c; } return -1;
      });
      if (i < 0) break; await p.keyboard.press(String(i + 1)); if (await p.evaluate(() => !!window.game.fight.over)) return;
    }
    await p.keyboard.press('e');
  }
  async function fight(right, stop = 60) { let n = 0; while (n < stop) { await phase(p, 'question', 'end'); if (await p.evaluate(() => window.game.phase === 'end')) break; await answer(n % 3 > 0, right(n), n % 2 === 0); if (!n) await check('verdict'); await cards(); n++; } return n; }
  try {
    // one of Today's set is answered in the Question Bank first: the game must not ask it again
    await p.goto(base + '#questions/drill'); await p.waitForSelector('#qlist [data-qid]');
    const set = () => p.evaluate(() => JSON.parse(localStorage.sh_drill_boards)), first = (await set()).items[0].id; await p.locator(`#qlist [data-qid="${first}"] [data-i]`).first().click(); await p.waitForFunction(() => Object.keys(JSON.parse(localStorage.sh_drill_boards).res || {}).length === 1); events.length = 0;

    await p.goto(GAME); await fast(); await check('door');
    await p.click('#dp-helpBtn'); await check('help'); await p.keyboard.press('Escape'); await p.waitForSelector('#dp-help', { state: 'hidden' });
    await p.click('[data-charm]'); await phase(p, 'question'); await check('question'); await answer(true, false, true); await check('missed'); const missed = events[0].qid;
    await p.click('#dp-fight'); await phase(p, 'play'); await check('cards'); await p.keyboard.press('Escape'); await p.waitForSelector('#dp-leave[open]'); await check('leave'); await p.click('#dp-stay');
    // the page goes away in the middle of a fight: the pay and the answers stand, once, and the fight goes on from the same moment
    const now = () => p.evaluate(() => { const g = window.game; return { fight: g.fight, q: g.phase === 'question' ? g.question.id : null, money: g.save.money }; });
    const again = async name => { const was = await now(), n = events.length; await p.reload(); await fast(); await p.waitForSelector('#dp-carry'); if (name) await check(name); assert.equal(await p.evaluate(() => window.game.save.money), was.money, 'the pay so far is kept'); await p.click('#dp-carry'); await phase(p, was.q ? 'question' : 'play'); assert.deepEqual(await now(), was, 'the same moment'); assert.equal(events.length, n); };
    await again('waiting'); await check('carried'); await p.keyboard.press('e'); await phase(p, 'question'); await again(); await answer(false, true, false); assert.equal((await now()).money, 25);
    await p.click('#dp-fight'); await phase(p, 'play'); await p.keyboard.press('1'); await again(); assert.equal(events.length, 2);
    // leaving by the button keeps it too, and it can be ended
    await p.click('#dp-exit'); await p.click('#dp-leave [data-back]'); await p.waitForSelector('[data-game="deep-pocket"]'); await p.click('[data-game="deep-pocket"]'); await p.waitForSelector('#dp-give'); await p.click('#dp-give'); await p.click('#dp-give'); await p.waitForSelector('[data-charm]'); assert.equal(await p.evaluate(() => window.game.save.money), 25);
    const had = await p.evaluate(ids => ids.map(i => JSON.parse(localStorage['boards-state-v1']).seen[i].n), events.map(e => e.qid)); assert.deepEqual(had, [1, 1]);
    // fights to the end, until Today's set is done
    let wins = 0; for (let g = 0; g < 6; g++) {
      if (await p.evaluate(() => window.game.phase === 'practice')) await p.click('#dp-next'); await phase(p, 'title'); await fast();
      await p.click(`[data-charm] >> nth=${g % 3}`); await fight(n => n !== 2); await check('pay'); if (await p.evaluate(() => window.game.fight.over === 'win')) wins++;
      await p.locator('#dp-panel .dp-go').click(); await phase(p, 'practice', 'title'); if (await p.evaluate(() => window.game.phase === 'title')) continue; await check('practice');
      const room = p.locator('.dp-game [data-room]:not(:disabled)').first(); if (await room.count()) { const n = await p.evaluate(() => window.game.save.rooms.length); await room.click(); await p.waitForFunction(n => window.game.save.rooms.length > n && window.game.phase === 'practice', n); await check('built'); }
      if ((await set()).done && wins) break;
    }
    assert.ok(wins, 'a fight is won');
    const today = await set(); assert.equal(today.done, true, 'Today’s set is done in the game'); assert.ok(!events.some(e => e.qid === first), 'the one answered in the bank is not asked again');
    today.items.forEach(i => assert.ok(i.id === first || events.some(e => e.qid === i.id)));
    assert.equal(await p.evaluate(() => Object.values(JSON.parse(localStorage['boards-state-v1']).seen).reduce((n, a) => n + a.n, 0)), events.length + 1, 'the hub holds every answer once');
    // closing gives the hub back, and ten more openings leave one scene, never ten
    for (let i = 0; i < 10; i++) { await p.click('#dp-exit'); await p.waitForSelector('[data-game="deep-pocket"]'); assert.equal(await p.locator('.dp-game,.dp-stage').count(), 0); await p.click('[data-game="deep-pocket"]'); if (i % 3) await phase(p, 'title', 'practice'); }
    await phase(p, 'title', 'practice'); assert.equal(await p.locator('.dp-game canvas').count(), 1); assert.deepEqual(errors, []); await p.click('#dp-exit');
    // and the hub knows: Home, the drill, the misses, the timed blocks
    await p.goto(base + '#home'); await p.waitForSelector('.today-plan'); assert.match(await p.locator('.today-plan').first().innerText(), /complete/);
    await p.goto(base + '#questions/missed'); await p.waitForSelector(`#qlist [data-qid="${missed}"]`);
    await p.goto(base + '#questions/mock');
    for (const kind of ['standalone', 'cases']) { await p.click(`[data-block="${kind}"]`); await p.waitForSelector('[data-mock-pick]'); await p.addInitScript(() => localStorage.removeItem('boards-state-v1')); await p.reload(); }
    assert.deepEqual(errors, []); console.log(`${at}: ${events.length} answers, each recorded once; Today’s set, the practice, reopening and both blocks passed`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-${width}.png`) }).catch(() => {}); console.error(at, await p.evaluate(() => window.game && [window.game.phase, window.game.question && window.game.question.id, JSON.stringify(window.game.fight)]).catch(() => ''), errors); throw e; } finally { await ctx.close(); }
}

/* the longest question and case in the bank, and each half as long again: every choice can be reached and locked */
async function longest(browser) {
  const { ctx, p, errors } = await open(browser, { width: 320, height: 568, still: true, before: () => {
    window.onlyThese = all => {
      const len = q => q.stem.length + q.choices.join('').length + JSON.stringify(q.pbox || '').length, l = all.filter(q => q.type === 'mcq').sort((a, b) => len(b) - len(a)), half = t => t + ' ' + t.slice(0, t.length / 2);
      return [l[0], l.find(q => q.case), l.find(q => q.img || q.fig)].filter(Boolean).flatMap(q => [q, { ...q, id: q.id + '-x', stem: half(q.stem), choices: q.choices.map(half) }]).map((q, i) => ({ ...q, concept: 'c' + i }));
    };
  } });
  try {
    await p.goto(GAME); await phase(p, 'title'); await p.evaluate(() => window.game.world.setSpeed(8)); await p.click('[data-charm]');
    for (let k = 0; k < 6; k++) {
      await phase(p, 'question'); await settled(p); const n = await p.evaluate(() => window.game.question.choices.length); if (shots) await p.screenshot({ path: path.join(shots, `long-${k}.png`) });
      for (let i = 0; i < n; i++) {
        const b = p.locator(`#dp-panel [data-i="${i}"]`); await b.click();
        const ok = await b.evaluate(e => { const r = e.getBoundingClientRect(), s = e.closest('.dp-body').getBoundingClientRect(), l = document.querySelector('#dp-sure').getBoundingClientRect(); return e.scrollWidth <= e.clientWidth + 1 && r.left >= 0 && r.right <= innerWidth && s.height >= 100 && l.bottom <= innerHeight && l.height >= 44; });
        assert.ok(ok, `choice ${i} of ${await p.evaluate(() => window.game.question.id)} fits`);
      }
      await p.click('#dp-unsure'); await phase(p, 'verdict', 'act', 'end'); if (await p.evaluate(() => !!window.game.fight.over)) break;
      await p.waitForSelector('#dp-fight'); await settled(p); assert.ok(await p.evaluate(() => document.querySelector('#dp-fight').getBoundingClientRect().bottom <= innerHeight));
      await p.click('#dp-fight'); await phase(p, 'play'); await p.keyboard.press('e'); await phase(p, 'question', 'end'); if (await p.evaluate(() => window.game.phase === 'end')) break;
    }
    assert.deepEqual(errors, []); console.log('320px: the longest questions, and half as long again, fit');
  } finally { await ctx.close(); }
}

/* two instruments tapped faster than they're acted out, the second one the winner: the fight ends after the last hit lands */
async function quick(browser) {
  const { ctx, p, errors } = await open(browser, { width: 390, height: 844 });
  try {
    await p.goto(GAME); await phase(p, 'title'); await p.evaluate(() => window.game.world.setSpeed(8)); await p.click('[data-charm]'); await phase(p, 'question');
    const q = bank.get(await p.evaluate(() => window.game.question.id)); await p.click(`#dp-panel [data-i="${q.answer}"]`); await p.click('#dp-unsure'); await phase(p, 'verdict'); await p.waitForSelector('#dp-fight');
    await p.evaluate(() => { const f = window.game.fight; Object.assign(f, { hand: [1, 2].map(u => ({ u, id: 'scaler', up: 0 })), energy: 9 }); Object.assign(f.foes[0], { hp: 8, tartar: 0, raged: true }); });
    await p.click('#dp-fight'); await phase(p, 'play'); await p.evaluate(() => { const w = window.game.world, falls = w.foeDies; window.falls = []; w.foeDies = () => { window.falls.push(document.querySelector('#dp-foeHp').textContent); return falls(); }; for (let i = 0; i < 2; i++) document.body.dispatchEvent(new KeyboardEvent('keydown', { key: '1', bubbles: true })); });
    assert.equal(await p.evaluate(() => window.game.fight.over), 'win'); await phase(p, 'end'); assert.deepEqual((await p.evaluate(() => window.falls)).map(t => t.split(' ')[0]), ['0'], 'the last hit lands, then the germ falls, once');
    await p.locator('#dp-panel .dp-go').click(); await phase(p, 'practice', 'title'); await p.waitForTimeout(1500); assert.ok(await p.evaluate(() => window.game.phase !== 'end'), 'the pay comes up once'); assert.deepEqual(errors, []); console.log('two quick instruments: the fight ends once, after the last hit');
  } finally { await ctx.close(); }
}

/* no WebGL: it says so, and the way back works */
async function noWebGL(browser) {
  const { ctx, p } = await open(browser, { width: 390, height: 844, before: () => { const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return /webgl/.test(k) ? null : get.call(this, k, ...a); }; } });
  try { await p.goto(GAME); await phase(p, 'stuck'); if (shots) await p.screenshot({ path: path.join(shots, 'no-webgl.png') }); await p.click('.dp-game #dp-load [data-back]'); await p.waitForSelector('[data-game="deep-pocket"]'); console.log('no WebGL: it says so and goes back to the arcade'); } finally { await ctx.close(); }
}

const only = process.argv.includes('--only') && { quick, longest, noWebGL }[process.argv[process.argv.indexOf('--only') + 1]];      // one part, while working on it
(async () => {
  const browser = await guard.launch(chromium, { executablePath: process.env.CHROMIUM_PATH, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    const done = await Promise.allSettled(only ? [only(browser)] : [walk(browser, { width: 1366, height: 768 }), walk(browser, { width: 390, height: 844 }), walk(browser, { width: 320, height: 568, still: true, dark: true }), longest(browser).then(() => noWebGL(browser)).then(() => quick(browser))]);
    const bad = done.filter(d => d.status === 'rejected'); bad.forEach(d => console.error(d.reason)); if (bad.length) process.exitCode = 1;
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
