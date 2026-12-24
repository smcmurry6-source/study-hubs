// Plays Deep Pocket in the real boards hub, behind the CI guard: whole nights to the pay at three sizes at once, with reloads in
// the middle that carry on from the same moment, the practice, and Today's set shared with the Question Bank; every kind of stop
// opened from a save at four sizes, checked for anything off the screen or covered, and left and picked up again; two patients by
// day at the same sizes, from the sofa to the goodbye, with nothing said or recorded until the last question; the screen it opens on,
// the practice, looked around by hand and by key, in every season; its rooms: a plot tapped and built, one made better, a book read for the night, and a charm kept;
// what patients left, moved by hand and by key and still there after a reload; the catalog, with a sofa bought, a rug under it, a wallpaper and a floor; somebody hired, and everyone who works there by day and by night; the newspaper, what answers a tap on the way down, the wrapper and the postcard; the longest
// question in the bank and one half as long again, both timed blocks, opening it ten times, a browser with no WebGL, and the sound: asked about once,
// nothing downloaded without it, the right song in the right place, and files that never come.
//   node tools/ci/game-play.js [--shots <dir>] [--only walk|home|place|decor|people|packing|story|board|rooms|stops|visits|longest|quick|noWebGL|sound] [--size 1366|844|390|320]
'use strict';
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const guard = require('./no-leaks.js');
const root = path.resolve(__dirname, '../..'), base = 'http://127.0.0.1/hubs/boards/', GAME = base + '#more/arcade/deep-pocket';
const shots = process.argv.includes('--shots') && process.argv[process.argv.indexOf('--shots') + 1];
const src = '../../src/boards/pocket/', F = require(src + 'rules/fight.js'), N = require(src + 'rules/night.js'), tonight = require(src + 'rules/tonight.js'), queue = require(src + 'learn/queue.js'), memory = require(src + 'rules/memory.js'), player = require('../pocket/player.js'), { LESSONS } = require(src + 'data/lessons.js'), SOUND = require(src + 'sound/files.js');
const bank = new Map(require('../../hubs/boards/content/questions.json').map(q => [q.id, q]));

async function open(browser, { width, height, still, dark, before, sounds }) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', colorScheme: dark ? 'dark' : 'light', reducedMotion: still ? 'reduce' : 'no-preference' });
  await guard(ctx); if (ctx.routeWebSocket) await ctx.routeWebSocket(/.*/, ws => ws.close());
  await ctx.route('**/*', route => {
    const u = new URL(route.request().url()); if (u.hostname !== '127.0.0.1') return route.fulfill({ json: [] });
    if (sounds && u.pathname.startsWith('/sounds/')) return sounds(route, u.pathname.slice(8));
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

/* what's on screen, whole and on top: null when it's fine. Everything outside a list that scrolls has to be in reach as it is */
const wrong = p => p.evaluate(() => {
  const out = [], stage = document.querySelector('#panel-arcade.dp-stage'), W = innerWidth, H = innerHeight; if (!stage) return ['no stage'];
  const r = stage.getBoundingClientRect(); if (r.top || r.left || r.width !== W || r.height !== H) out.push('the stage is not the whole screen');
  const v = stage.querySelector('canvas'); if (v.clientWidth !== W || v.clientHeight !== H || v.height !== Math.round(H * devicePixelRatio)) out.push(`the scene is ${v.clientWidth} by ${v.clientHeight}`);
  if (document.documentElement.scrollWidth > W) out.push('the page scrolls sideways');
  const dialog = document.querySelector('.dp-game dialog[open]');
  stage.querySelectorAll('button,#dp-panel,.dp-bar,#dp-intent,.dp-tag').forEach(b => {
    const q = b.getBoundingClientRect(), box = b.closest('.dp-body,.dp-side,dialog,.dp-lots,.dp-tray,.dp-sets'), name = b.id || b.getAttribute('aria-label') || b.className; if (!q.width || b.closest('dialog:not([open])')) return;
    if (!b.closest('.dp-lots,.dp-tray,.dp-sets') && (q.left < -1 || q.right > W + 1) || (!box && (q.top < -1 || q.bottom > H + 1))) out.push(`${name} is off the screen`);
    if (b.tagName !== 'BUTTON') return; const count = b.matches('#dp-home button') && b.querySelector('i'); if (count) count.hidden = true; const over = b.scrollWidth > b.clientWidth + 2; if (count) count.hidden = false; /* how many are waiting hangs over the corner */ if (over && !b.matches('.dp-stop')) out.push(`${name} is wider than its box`);
    if (Math.min(q.width, q.height) < 43.5 && !b.closest('.qcard') && !b.matches('.dp-face')) out.push(`${name} is ${Math.round(q.width)} by ${Math.round(q.height)}`);
    if (box || dialog || getComputedStyle(b).pointerEvents === 'none' || getComputedStyle(b).visibility === 'hidden') return; const top = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (!b.contains(top)) out.push(`${name} is under ${top && (top.id || top.className)}`);
  });
  const now = stage.querySelector('#dp-now').getBoundingClientRect(); if (now.width) stage.querySelectorAll('.dp-tools button,#dp-tools button').forEach(b => { const q = b.getBoundingClientRect(); if (q.width && q.left < now.right + 3 && q.top < now.bottom && q.bottom > now.top) out.push(`the day and the money run under ${b.id}`); });
  const body = document.querySelector('.dp-game .dp-body'); if (body && body.scrollWidth > body.clientWidth + 1) out.push('the sheet scrolls sideways');
  return out;
});
const state = p => p.evaluate(() => { const g = window.game; return JSON.parse(JSON.stringify({ phase: g.phase, night: g.night, q: ['question', 'verdict'].includes(g.phase) && g.question ? g.question.id : null, money: g.save.money })); });

/* the best next instrument, as the simulator's student sees it: [which, on which germ], or null to end the turn */
function best(s) {
  const twin = () => JSON.parse(JSON.stringify(s)); let top = player.worth(s) + .01, pick = null;
  s.hand.forEach((_, i) => { if (F.canPlay(s, i)) s.foes.forEach((f, t) => { if (f.down) return; const c = twin(); F.play(c, i, t); c.choose = null; const v = player.worth(c); if (v > top) { top = v; pick = [i, t]; } }); });
  return pick;
}
/* a night played by hand on the page. right(n): whether the nth question is answered right; check(name): look at the screen, once for each kind */
function hands(p, events, check) {
  /* answers what's on the sheet, by key or by tap; twice, since a double tap must still record once */
  async function answer(sure, right, tap) {
    await phase(p, 'question'); await p.waitForFunction(() => document.querySelector('#dp-panel').style.pointerEvents !== 'none'); const id = await p.evaluate(() => window.game.question.id), q = bank.get(id), n = events.length, pick = right ? q.answer : (q.answer + 1) % q.choices.length;
    const riddle = !await p.locator('#dp-sure').count(); if (riddle) sure = false; assert.ok(await p.isDisabled('#dp-unsure')); const b = p.locator(`#dp-panel [data-i="${pick}"]`);
    if (tap) await b.click(); else await p.keyboard.press(String(1 + await b.evaluate(e => [...e.closest('.qc-choices').querySelectorAll('[data-i]')].indexOf(e))));
    assert.equal(events.length, n, 'picking records nothing'); assert.equal(await p.locator('.dp-game .is-right,.dp-game .is-wrong').count(), 0);
    await p.evaluate(() => { window.readingTime += 60000; });
    if (tap) await p.locator(sure ? '#dp-sure' : '#dp-unsure').dblclick({ delay: 1 }).catch(() => {}); else { await p.keyboard.press(sure ? 's' : 'n'); await p.keyboard.press(sure ? 's' : 'n'); }
    await p.waitForFunction(() => window.game.phase !== 'question'); assert.equal(events.length, n + 1, 'one answer, recorded once');
    const a = events.at(-1); assert.deepEqual([a.ctx, a.conf, a.qid, a.correct, a.choice], ['game', sure ? 'sure' : 'unsure', id, right, pick]); return id;
  }
  /* a germ's tag is found by its germ, not by counting: a beaten one keeps its tag until the hit lands */
  async function cards() {
    for (let k = 0; k < 20; k++) {
      const s = await p.evaluate(() => window.game.phase === 'play' && !window.game.fight.over ? JSON.parse(JSON.stringify(window.game.fight)) : null); if (!s) return;
      if (s.choose) { await check('choose'); await p.keyboard.press('1'); continue; }
      const b = best(s); if (!b) break; const [i, t] = b; if (s.foes.filter(f => !f.down).length > 1 && s.target !== t) { await p.click(`.dp-tag[data-foe="${t}"]`); assert.equal(await p.evaluate(() => window.game.fight.target), t, 'a tap on its tag aims at it'); }
      await p.keyboard.press(String(i + 1));
    }
    await p.keyboard.press('e');
  }
  /* one thing at whatever stop this is: false when the night is over */
  async function step(right, n) {
    await p.waitForFunction(() => !['load', 'act'].includes(window.game.phase)); const s = await state(p), at = s.phase, moved = () => p.waitForFunction(was => window.game.phase !== was, at), stop = s.night && s.night.stage;
    if (at === 'question') { await check(stop === 'encounter' ? 'riddle' : 'question'); await answer(n % 3 > 0, right(n), n % 2 === 0); return true; }
    if (at === 'verdict') { await check('verdict'); await p.locator('#dp-panel .dp-go').click(); await p.waitForFunction(() => window.game.phase !== 'verdict'); return true; }
    if (at === 'play') { await check(s.night.fight.foes.filter(f => !f.down).length > 1 ? 'cards-many' : 'cards'); await cards(); return true; }
    if (at === 'talk') { await check('talk'); await p.waitForTimeout(400); if (n % 2) await p.click('#dp-skipTalk'); else for (let i = 0; i < 8 && await p.evaluate(() => window.game.phase === 'talk'); i++) await p.keyboard.press('Enter'); await moved(); return true; }
    await check(at); const big = p.locator('#dp-panel .dp-big:not(:disabled)');
    if (at === 'path') { const ways = N.ways(s.night), kinds = ways.map(k => s.night.path.stops[s.night.at + 1][k].kind), k = Math.max(0, ['camp', 'encounter', 'peddler', 'germ'].map(x => kinds.indexOf(x)).find(i => i > -1) ?? 0); await p.locator(`[data-stop="${s.night.at + 1}:${ways[k]}"]`).click(); await p.locator('#dp-goThere').dblclick({ delay: 1 }).catch(() => {}); await moved(); }
    else if (at === 'pick' || at === 'charm') { await big.first().click(); await moved(); }
    else if (at === 'camp') { if (s.night.hp > s.night.max * .7 && await p.locator('[data-camp="polish"]:not(:disabled)').count()) { await p.click('[data-camp="polish"]'); await p.locator('.dp-slot').first().click(); await check('polish'); await p.click('#dp-slotGo'); } else await p.click('[data-camp="rest"]'); await moved(); }
    else if (at === 'peddler') { const can = p.locator('[data-buy]:not(:disabled)'); if (await can.count()) { const had = await p.evaluate(() => window.game.save.money), b = can.first(), price = +(await b.locator('.dp-price').innerText()).slice(1); await b.click(); assert.equal(await p.evaluate(() => window.game.save.money), had - price, 'what the peddler takes comes off the pay'); } await p.click('#dp-leaveShop'); await moved(); }
    else if (at === 'encounter') { if (await big.count()) await big.last().click(); else await p.click('#dp-walkOn'); if (await p.locator('.dp-slot').count()) { await p.locator('.dp-slot').first().click(); await p.click('#dp-slotGo'); } await p.waitForFunction(() => window.game.phase !== 'encounter'); }
    else return false; return true;
  }
  async function night(right) { let n = 0; for (let k = 0; k < 400; k++) { const q = await p.evaluate(() => window.game.phase === 'question'); if (!await step(right, n)) return n; if (q) n++; } throw new Error('a night that never ends'); }
  return { answer, cards, step, night };
}

async function walk(browser, { width, height, still, dark }) {
  const { ctx, p, errors, events } = await open(browser, { width, height, still, dark }), at = `${width}px`, looked = new Set();
  const fast = async () => { await phase(p, 'title', 'home'); await p.evaluate(() => window.game.world.setSpeed(8)); };
  async function check(name) {
    if (looked.has(name)) return; looked.add(name); await settled(p); if (shots) await p.screenshot({ path: path.join(shots, `${name}-${width}.png`) });
    assert.deepEqual(await wrong(p), [], `${name} at ${at}`); assert.deepEqual(errors, []);
  }
  const { answer, night } = hands(p, events, check);
  try {
    // one of Today's set is answered in the Question Bank first: the game must not ask it again
    await p.goto(base + '#questions/drill'); await p.waitForSelector('#qlist [data-qid]');
    const set = () => p.evaluate(() => JSON.parse(localStorage.sh_drill_boards)), first = (await set()).items[0].id; await p.locator(`#qlist [data-qid="${first}"] [data-i]`).first().click(); await p.waitForFunction(() => Object.keys(JSON.parse(localStorage.sh_drill_boards).res || {}).length === 1); events.length = 0;

    await p.goto(GAME); await fast(); await check('door');
    await p.click('#dp-helpBtn'); await check('help'); await p.keyboard.press('Escape'); await p.waitForSelector('#dp-help', { state: 'hidden' });
    await p.click('#dp-down'); await phase(p, 'question'); await check('question'); await answer(true, false, true); await check('missed'); const missed = events[0].qid;
    await p.click('#dp-fight'); await phase(p, 'play'); await check('first-cards');
    for (const [b, close] of [['bagBtn', 'bagClose'], ['aboutBtn', 'aboutClose']]) { await p.click('#dp-' + b); await check(b); await p.click('#dp-' + close); }
    await p.keyboard.press('Escape'); await p.waitForSelector('#dp-leave[open]'); await check('leave'); await p.click('#dp-stay');
    // the page goes away in the middle of a fight: the pay and the answers stand, once, and the fight goes on from the same moment
    const again = async name => { const was = await state(p), n = events.length; await p.reload(); await fast(); await p.waitForSelector('#dp-carry'); if (name) await check(name); assert.equal(await p.evaluate(() => window.game.save.money), was.money, 'the pay so far is kept'); await p.click('#dp-carry'); await phase(p, was.q ? 'question' : 'play'); assert.deepEqual(await state(p), was, 'the same moment'); assert.equal(events.length, n); };
    await again('waiting'); await p.keyboard.press('e'); await phase(p, 'question'); await again(); await answer(false, true, false); assert.equal((await state(p)).money, 25);
    await p.click('#dp-fight'); await phase(p, 'play'); await p.keyboard.press('1'); await again(); assert.equal(events.length, 2);
    // leaving by the button keeps it too, and it can be ended
    await p.click('#dp-exit'); await p.click('#dp-leave [data-back]'); await p.waitForSelector('[data-game="deep-pocket"]'); await p.click('[data-game="deep-pocket"]'); await p.waitForSelector('#dp-give'); await p.waitForTimeout(400); await p.click('#dp-give'); await p.click('#dp-give'); await p.waitForSelector('#dp-down'); assert.equal(await p.evaluate(() => window.game.save.money), 25);
    const had = await p.evaluate(ids => ids.map(i => JSON.parse(localStorage['boards-state-v1']).seen[i].n), events.map(e => e.qid)); assert.deepEqual(had, [1, 1]);
    // nights to the end, until Today's set is done
    let wins = 0, played = 0, told = 0; for (let g = 0; g < 5; g++) {
      if (await p.evaluate(() => window.game.phase === 'home')) { await check('home'); await p.click('#dp-tonight'); } await phase(p, 'title'); await fast();
      const was = await p.evaluate(() => ({ money: window.game.save.money, wins: window.game.save.wins })); await p.waitForTimeout(400); await p.click('#dp-down'); await night(n => n !== 2); played++; await check('pay');
      const e = await p.evaluate(() => ({ won: window.game.ended.won, total: window.game.ended.pay.total, money: window.game.save.money, wins: window.game.save.wins, left: window.game.save.tonight })); assert.equal(e.money, was.money + e.total, 'the night is paid once'); assert.equal(e.wins, was.wins + (e.won ? 1 : 0)); assert.equal(e.left, null, 'a finished night is gone from the save'); if (e.won) wins++;
      await p.waitForTimeout(400); await p.locator('#dp-panel .dp-go').click(); await phase(p, 'home', 'talk');
      // the end of the night's story: closing the game on it tells it again, once
      if (await p.evaluate(() => window.game.phase === 'talk')) { await check('talk-after'); if (!told++) { await p.reload(); await phase(p, 'talk'); } await p.waitForTimeout(400); await p.click('#dp-skipTalk'); await phase(p, 'home'); await fast(); }
      await check('home'); await p.click('#dp-build'); await phase(p, 'rooms'); await check('rooms');
      const room = p.locator('.dp-game [data-room]:not(:disabled)').first(); if (await room.count()) { const was = await p.evaluate(() => JSON.stringify(window.game.save.levels)); await p.waitForTimeout(400); await room.click(); await p.waitForFunction(was => JSON.stringify(window.game.save.levels) !== was && window.game.phase === 'rooms', was); await check('built'); }
      await p.waitForTimeout(400); await p.click('#dp-toPrac'); await phase(p, 'home');
      if ((await set()).done && wins && looked.has('path')) break;
    }
    assert.ok(wins, 'a night is won'); assert.ok(looked.has('path') && looked.has('pick'), 'a night with a path was played'); assert.ok(looked.has('talk'), 'Marlo came by');
    const today = await set(); assert.equal(today.done, true, 'Today’s set is done in the game'); assert.ok(!events.some(e => e.qid === first), 'the one answered in the bank is not asked again');
    today.items.forEach(i => assert.ok(i.id === first || events.some(e => e.qid === i.id)));
    assert.equal(await p.evaluate(() => Object.values(JSON.parse(localStorage['boards-state-v1']).seen).reduce((n, a) => n + a.n, 0)), events.length + 1, 'the hub holds every answer once');
    // closing gives the hub back, and ten more openings leave one scene, never ten
    for (let i = 0; i < 10; i++) { await p.click('#dp-exit'); await p.waitForSelector('[data-game="deep-pocket"]'); assert.equal(await p.locator('.dp-game,.dp-stage').count(), 0); await p.click('[data-game="deep-pocket"]'); if (i % 3) await phase(p, 'home'); }
    await phase(p, 'home'); assert.equal(await p.locator('.dp-game canvas').count(), 1); assert.deepEqual(errors, []); await p.click('#dp-exit');
    // and the hub knows: Home, the drill, the misses, the timed blocks
    await p.goto(base + '#home'); await p.waitForSelector('.today-plan'); assert.match(await p.locator('.today-plan').first().innerText(), /complete/);
    await p.goto(base + '#questions/missed'); await p.waitForSelector(`#qlist [data-qid="${missed}"]`);
    await p.goto(base + '#questions/mock');
    for (const kind of ['standalone', 'cases']) { await p.click(`[data-block="${kind}"]`); await p.waitForSelector('[data-mock-pick]'); await p.addInitScript(() => localStorage.removeItem('boards-state-v1')); await p.reload(); }
    assert.deepEqual(errors, []); console.log(`${at}: ${played} nights and ${events.length} answers, each recorded once; Today’s set, the practice, reopening and both blocks passed`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-${width}.png`) }).catch(() => {}); console.error(at, JSON.stringify(await state(p).catch(() => '')).slice(0, 1500), errors); throw e; } finally { await ctx.close(); }
}

/* a night standing at each kind of stop, made by the rules: the fullest there is of each */
function nights() {
  const out = {}, save = n => JSON.parse(JSON.stringify(n)), put = (k, n) => { if (!out[k]) out[k] = save(n); }, wants = ['path', 'camp', 'pick', 'charm', 'peddler', 'encounter', 'riddle', 'owes', 'one', 'three', 'boss'];
  for (let seed = 1; seed < 400 && wants.some(k => !out[k]); seed++) player.night({ seed, region: 'gumwood', kit: 'hygienist', mood: 'cleaning', rooms: { hygiene: 3, kids: 1, surgery: 3, garden: 3 } }, { p: .9 }, { step(n) {
    const f = n.stage === 'fight' && n.fight;
    if (f) { if (n.at === n.path.stops.length - 1 && n.charms.length > 1) put('boss', n); if (f.foes.length === 1 && n.at > 1) put('one', n); if (f.foes.length === 3 && n.at > 1) put('three', n); } else if (n.stage === 'encounter') put(n.meeting.asked ? 'riddle' : n.meeting.owes ? 'owes' : 'encounter', n); else if (n.at > 1 || n.stage === 'camp') put(n.stage, n); return n; } });
  assert.deepEqual(wants.filter(k => !out[k]), []);
  // the fullest hand, with everything a germ and Timmy can carry; and three held out to choose from
  const full = save(out.three), f = full.fight; F.answer(f, true, true); f.hand = ['debridement', 'hoe', 'antifungal', 'rehab', 'impression', 'mouthguard', 'opinion', 'ultrasonic'].map((id, i) => ({ u: 900 + i, id, up: i % 2 })); f.block = 24; f.streak = 14; f.exposed = 1; f.sets = ['composite', 'crown', 'homecare', 'sealant'].map((id, i) => ({ u: 950 + i, id, up: 0 })); f.foes.forEach(g => Object.assign(g, { tartar: 18, dose: 12, numb: 1, loose: true, raged: true })); out.full = full;
  const names = save(out.three), g = names.fight; F.answer(g, true, false); g.hand = f.hand.filter(c => ['debridement', 'antifungal', 'impression', 'mouthguard', 'ultrasonic'].includes(c.id)); out.names = names;
  const held = save(out.one), h = held.fight; F.answer(h, true, true); h.choose = { why: 'look', from: ['ultrasonic', 'debridement', 'postcore'].map((id, i) => ({ u: 970 + i, id, up: 1 })) }; out.held = held; delete out.owes.meeting.asked; out.owes.meeting.asked = null; return out;
}
/* every stop, picked up from the save: it fits, nothing covers a button, and leaving it there again changes nothing */
async function stops(browser, { width, height, still, dark }) {
  // a question that's open is one of the bank's longest, so its sheet is as tall as it gets
  const before = () => { window.onlyThese = all => { const len = q => q.stem.length + q.choices.join('').length; return all.filter(q => q.type === 'mcq' && !q.case).sort((a, b) => len(b) - len(a)).slice(0, 80); }; };
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before }), at = `${width}px`, all = nights(), bad = [];
  try {
    await p.goto(base + '#more/arcade'); await p.waitForSelector('[data-game="deep-pocket"]');
    for (const [name, night] of Object.entries(all)) {
      const v = tonight.pack({ night, q: queue.start(), asked: null, given: N.soFar(night).total, missed: [] }); assert.ok(tonight.unpack(v), `${name} can be picked up`);
      const best = { level: 9, 'story:gumwood': 3 }; if (name !== 'path' && name !== 'peddler') for (const k in LESSONS) best['seen:' + k] = 1;
      await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify({ v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 5000, fights: 12, wins: 8 } }, bought: { 'steri:1': 200 }, best, last: { night: { at: 1, v } }, clinic: { rooms: {} } })); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {});
      const carry = async () => { await phase(p, 'title'); await p.evaluate(() => window.game.world.setSpeed(8)); await p.waitForSelector('#dp-carry'); await p.waitForTimeout(400);
        // the germs' tags are in their places as they appear, not once the scene is next drawn, which a slow machine puts off
        await p.evaluate(() => { window.piled = 0; new MutationObserver(() => { const t = [...document.querySelectorAll('.dp-tag')].map(b => b.getBoundingClientRect()).filter(r => r.width); if (t.some((r, i) => t.some((q, k) => k > i && Math.abs(r.left - q.left) < r.width / 2))) window.piled++; }).observe(document.querySelector('#dp-tags'), { childList: true });
          // and out from under a sheet that opens beside them, or below them on a phone, or a hand that's dealt, as it comes (on the smallest, with the tallest sheet, only a tag's foot is behind it)
          window.under = 0; const panel = document.querySelector('#dp-panel'), play = document.querySelector('#dp-play'), middles = () => [...document.querySelectorAll('.dp-tag')].map(b => b.getBoundingClientRect()).filter(r => r.width).map(r => r.top + r.height / 2);
          new MutationObserver(() => { if (play.offsetHeight && middles().some(y => y > play.offsetTop + (innerWidth > innerHeight ? 26 : -4))) window.under++; }).observe(play, { attributes: true, attributeFilter: ['hidden'], childList: true, subtree: true });
          new MutationObserver(() => { const q = panel.getBoundingClientRect(), beside = q.left > innerWidth / 4; if (q.width && [...document.querySelectorAll('.dp-tag')].some(b => { const r = b.getBoundingClientRect(); return r.width && (beside ? r.right > q.left : r.top + r.height / 2 > panel.offsetTop - 4); })) window.under++; }).observe(panel, { attributes: true, attributeFilter: ['hidden'] }); });
        await p.click('#dp-carry'); await p.waitForFunction(() => !['act', 'title', 'load'].includes(window.game.phase)); return state(p); };
      const one = await carry(); await settled(p); await p.waitForTimeout(60); if (shots) await p.screenshot({ path: path.join(shots, `stop-${name}-${width}.png`) });
      bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual({ ...one.night, fight: null }, { ...v.night, fight: null }, `${name}: the same stop`);
      assert.equal(await p.evaluate(() => window.piled), 0, `${name}: the germs’ tags came up on top of each other`);
      assert.equal(await p.evaluate(() => window.under), 0, `${name}: the germs’ tags were under the sheet, or the hand, as it came`);
      if (name === 'full') {
        // a tag takes the aim as the finger goes down, since it slides along with its germ, and the keyboard's way still works
        const aimed = () => p.evaluate(() => window.game.fight.target), tag = p.locator('.dp-tag'), was = await aimed(), to = [0, 1, 2].find(i => i !== was); await tag.nth(to).hover(); await p.mouse.down(); assert.equal(await aimed(), to, 'a finger down on its tag aims at it'); await p.mouse.up(); assert.equal(await aimed(), to);
        await tag.nth(was).focus(); await p.keyboard.press('Enter'); assert.equal(await aimed(), was, 'and so does Enter');
        await p.click('#dp-bagBtn'); bad.push(...(await wrong(p)).map(w => `the bag: ${w}`)); await p.click('#dp-bagClose');
      }
      if (name === 'full') { // the hub's own messages drop in over the health bars on a phone: what's under one still works, and so does a button on it. Its streak cheer stays out: the game counts one itself
        const say = (m, o) => p.evaluate(([m, o]) => { window.shToast(m, { ...o, ms: 60000, ...(o.act && { action: { label: o.act, run() { window.looked = true; } } }) }); }, [m, o]); await say('Synced with your other device, so everything you answered there is here too', { kind: 'sync' }); await say('Five in a row!', { kind: 'streak' }); await p.waitForTimeout(700); if (shots) await p.screenshot({ path: path.join(shots, `toast-${width}.png`) });
        assert.deepEqual(await wrong(p), [], 'under a message'); assert.deepEqual([await p.isVisible('.hx-toast.is-sync'), await p.isVisible('.hx-toast.is-streak')], [true, false]); await p.evaluate(() => document.querySelectorAll('.hx-toast').forEach(t => t.click())); if (width < 700) { await say('Look at this', { act: 'Look' }); await p.click('.hxt-act'); assert.ok(await p.evaluate(() => window.looked)); await p.waitForSelector('.hx-toast', { state: 'detached' }); } // on a wide screen they stay behind the game
      }
      if (['camp', 'full', 'riddle'].includes(name)) { await p.reload(); assert.deepEqual(await carry(), one, `${name}: the same again`); }
    }
    assert.deepEqual(bad, [], `stops at ${at}`); assert.deepEqual(errors, []); console.log(`${at}: ${Object.keys(all).length} stops, each picked up where it was left, whole and in reach`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-stops-${width}.png`) }).catch(() => {}); console.error(at, 'stops', errors); throw e; } finally { await ctx.close(); }
}

/* the practice by day: a visit that goes well, with the page closed in the middle and at the end, and one that doesn't */
async function visits(browser, { width, height, still, dark }) {
  const { ctx, p, errors, events } = await open(browser, { width, height, still, dark }), at = `${width}px`, bad = [], looked = new Set();
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 3 } }, bought: { 'steri:1': 200 }, best: { level: 4, 'story:gumwood': 3, 'told:gumwood:3:after': 1, 'seen:room': 1, 'thanks:letter': 2, 'thanks:plant': 1, 'thanks:drawing': 3 }, last: {}, clinic: { rooms: {} } };
  const look = async name => { if (looked.has(name)) return; looked.add(name); await settled(p); if (shots) await p.screenshot({ path: path.join(shots, `day-${name}-${width}.png`) }); bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, []); };
  const money = () => p.evaluate(() => window.game.save.money), can = () => p.waitForFunction(() => document.querySelector('#dp-panel').style.pointerEvents !== 'none' && !document.querySelector('#dp-panel').hidden), hub = () => p.evaluate(() => JSON.parse(localStorage['boards-state-v1'] || '{}'));
  const ready = () => phase(p, 'home').then(() => p.click('#dp-see')).then(() => phase(p, 'waiting')).then(() => p.waitForSelector('.dp-someone img[src]')).then(() => p.evaluate(() => window.game.world.setSpeed(8))).then(can), again = async () => { await p.reload(); await ready(); };
  /* one question by day: nothing on the page says how it went, and nothing is recorded or paid */
  async function answer(right, sure, tap) {
    await phase(p, 'chart'); await can(); const { id, answer, choices } = await p.evaluate(() => window.game.question), n = events.length, was = await money(), pick = right ? answer : (answer + 1) % choices.length, b = p.locator(`#dp-panel [data-i="${pick}"]`); assert.ok(await p.isDisabled('#dp-sure'));
    if (tap) { await b.click(); await p.locator(sure ? '#dp-sure' : '#dp-unsure').dblclick({ delay: 1 }).catch(() => {}); } else { await p.keyboard.press(String(1 + await b.evaluate(e => [...e.closest('.qc-choices').querySelectorAll('[data-i]')].indexOf(e)))); await p.keyboard.press(sure ? 's' : 'n'); await p.keyboard.press(sure ? 's' : 'n'); }
    await p.waitForFunction(id => window.game.phase !== 'act' && (window.game.phase !== 'chart' || window.game.question.id !== id), id); const last = await p.evaluate(() => window.game.phase === 'rounds'); if (!last) { assert.equal(await p.locator('.dp-game .is-right,.dp-game .is-wrong,.dp-game .dp-verdict').count(), 0, 'no verdict yet'); assert.equal(events.length, n, 'nothing recorded yet'); assert.equal(await money(), was, 'nor paid'); } return { id, pick, right, sure, last };
  }
  async function visit(right, { first } = {}) {
    await can(); const had = await money(), n = events.length, id = await p.locator('[data-call]').first().getAttribute('data-call'), who = await p.locator('[data-call] b').first().innerText(); await p.locator('[data-call]').first().dblclick({ delay: 1 }).catch(() => {}); await phase(p, 'meet'); await look('meet'); assert.ok(who.startsWith(await p.locator('#dp-panel h2').innerText()));
    if (first) { assert.equal(await p.locator('.dp-new').count(), 1, 'the lesson, the first time'); await can(); await p.click('#dp-notNow'); await phase(p, 'waiting'); await can(); assert.equal(await p.locator('[data-call]').count(), 2, 'they sit down again'); await p.locator('[data-call]').first().click(); await phase(p, 'meet'); } await can(); await p.click('#dp-first'); const said = [];
    await phase(p, 'chart'); await look('chart'); if (await p.isVisible('#dp-boxBtn')) { await can(); assert.ok(!await p.isVisible('#dp-side')); await p.click('#dp-boxBtn'); assert.ok(await p.isVisible('#dp-side')); await look('box'); await p.keyboard.press('b'); assert.ok(!await p.isVisible('#dp-side')); } else assert.ok(await p.isVisible('#dp-side'), 'the box is beside the question');
    for (let k = 0; k < 9; k++) { const a = await answer(right(k), k % 2 === 0, k % 2 === 0); said.push(a); if (a.last) break; if (first && !k) { await again(); await look('in-the-chair'); assert.equal(events.length, n); await p.click('[data-carry]'); await phase(p, 'chart'); assert.notEqual(await p.evaluate(() => window.game.question.id), a.id, 'on to the next one'); } }
    const good = said.filter(a => a.right).length, well = good / said.length >= .6, pay = good * 25 + (well ? 60 : 0); assert.equal(await money(), had + pay, 'paid at the end'); assert.deepEqual(events.slice(n).map(e => [e.ctx, e.conf, e.qid, e.correct, e.choice]), said.map(a => ['game', a.sure ? 'sure' : 'unsure', a.id, a.right, a.pick]), 'every answer recorded once, in order');
    if (first) { await again(); await p.click('[data-carry]'); await phase(p, 'rounds'); assert.deepEqual([await money(), events.length], [had + pay, n + said.length], 'closing the page on Rounds pays and records nothing twice'); }
    for (const [k, a] of said.entries()) { await phase(p, 'rounds'); await can(); await look(a.right ? 'right' : a.sure ? 'sure-wrong' : 'wrong'); assert.equal(await p.locator('.dp-verdict.dp-no').count(), a.right ? 0 : 1); assert.ok(await p.locator('#dp-panel .is-right').count()); if (!a.right) assert.ok(await p.locator('#dp-panel .is-wrong').count()); if (k === 1) { await p.click('#dp-prev'); await p.waitForFunction(() => window.game.day.visit.end.at === 0); await can(); await p.click('#dp-round'); await p.waitForFunction(() => window.game.day.visit.end.at === 1); await can(); } if (k % 2) await p.keyboard.press('Enter'); else await p.click('#dp-round'); await p.waitForFunction(k => window.game.phase === 'bye' || window.game.day.visit.end.at > k, k); }
    await phase(p, 'bye'); await look(well ? 'bye' : 'bye-later'); assert.equal(await p.locator('.dp-gift').count(), well ? 1 : 0); await can(); await p.click('#dp-bye'); await phase(p, 'waiting'); await can(); assert.equal(await p.evaluate(() => window.game.save.chair), null); assert.ok(!await p.locator(`[data-call="${id}"]`).count(), 'and they’ve gone home');
    const S = await hub(); assert.deepEqual(S.cases[id].res, Object.fromEntries(said.map(a => [a.id, a.right ? 1 : 0])), 'the hub’s Cases set has it too'); said.forEach(a => assert.equal(S.seen[a.id].n, 1)); return said.length;
  }
  try {
    await p.goto(base + '#more/arcade'); await p.waitForSelector('[data-game="deep-pocket"]'); await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {});
    await ready(); await look('waiting'); assert.equal(await p.locator('[data-call]').count(), 2); let n = await visit(k => k !== 1, { first: true });
    if (width === 390) { // the same visit in two tabs: whichever finishes it, it's recorded and paid once
      await p.locator('[data-call]').first().click(); await phase(p, 'meet'); await can(); await p.click('#dp-first'); await phase(p, 'chart'); const q = await p.evaluate(() => window.game.question), day = await p.evaluate(() => { const s = JSON.parse(localStorage['boards-pocket-v1']), v = s.last.chair.v, was = { m: window.game.save.money, v: JSON.stringify(s) }; s.last.day.v.seen.push(v.case); s.last.chair = { at: s.last.chair.at + 1, v: null }; s.last.day.at++; localStorage['boards-pocket-v1'] = JSON.stringify(s); return was; }), k = events.length;
      await can(); await p.click(`#dp-panel [data-i="${q.answer}"]`); await p.click('#dp-sure'); await phase(p, 'waiting'); assert.deepEqual([events.length, await money()], [k, day.m], 'finished in the other tab, so it’s over here too'); await can();
      // a visit with no box and one question, the way the tutorial's first patient will come in (DP-10b)
      const id = await p.evaluate(() => { const c = document.querySelector('[data-call]'); return c ? c.dataset.call : null; }); assert.equal(id, null); const one = q.id, had = await money(), m = events.length; await p.evaluate(id => window.game.day.seat({ v: 1, case: null, ask: [id], who: { seed: 'first', name: 'Marlo' }, picks: {}, end: null }), one);
      await phase(p, 'chart'); await look('alone'); assert.equal(await p.locator('#dp-side,#dp-boxBtn').count(), 0); assert.equal(await p.locator('#dp-panel h2').innerText(), 'Marlo'); const a = await answer(true, true, true); assert.ok(a.last); await can(); await p.click('#dp-round'); await phase(p, 'bye'); await can(); await p.click('#dp-bye'); await phase(p, 'waiting'); await can(); assert.deepEqual([events.length, await money()], [m + 1, had + 85]);
    } else n += await visit(() => false);
    await look('nobody'); await p.click('#dp-another'); await p.waitForSelector('[data-call]'); assert.equal(await p.locator('[data-call]').count(), 1, 'one more for whoever wants one'); await can(); await p.click('#dp-toPrac'); await phase(p, 'home'); assert.match(await p.innerText('#dp-see'), /1 waiting/);
    assert.deepEqual(bad, [], `by day at ${at}`); assert.deepEqual(errors, []); console.log(`${at}: patients by day, ${n} questions, each recorded and paid once`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-visits-${width}.png`) }).catch(() => {}); console.error(at, 'visits', bad, errors); throw e; } finally { await ctx.close(); }
}

/* the screen the game opens on: the practice itself, looked around by hand and by key, in each season and at each part of the day */
async function home(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = window.DP_WHEN || { day: '2027-07-15', hour: 9.5 }; } }), at = `${width}px`, bad = [];
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 3 } }, bought: { 'steri:1': 200 }, best: { level: 4, 'story:gumwood': 1, 'told:gumwood:1:after': 1, 'seen:room': 1 }, last: {}, clinic: { rooms: {} } };
  const look = async name => { await settled(p); if (shots) await p.screenshot({ path: path.join(shots, `home-${name}-${width}.png`) }); bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); }, says = t => p.waitForFunction(t => document.querySelector('#dp-now span').textContent === t, t);
  // where a room is on the screen, clear of the buttons and of the newspaper, which opens itself: null when it's out of sight
  const find = room => p.evaluate(room => { const cv = document.querySelector('.dp-game canvas'), W = window.game.world; for (let y = 70; y < innerHeight; y += 6) for (let x = 6; x < innerWidth; x += 6) if (document.elementFromPoint(x, y) === cv && [[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7]].every(([a, b]) => W.spot(x + a, y + b) === room) && W.who(x, y) !== 'molar') return { x, y }; return null; }, room), moved = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const steady = async room => { let was = await find(room), same = 0; for (let k = 0; k < 60; k++) { await p.waitForTimeout(150); const is = await find(room); same = is && was && !moved(is, was) ? same + 1 : 0; if (same > 3) return is; was = is; } throw new Error(`${room} is not to be found, or never still`); };
  try {
    await p.goto(base + '#more/arcade'); await p.waitForSelector('[data-game="deep-pocket"]'); await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {});
    await phase(p, 'home'); await says('Summer day'); await p.evaluate(() => window.game.world.setSpeed(3)); assert.equal(await p.evaluate(() => window.game.save.far('season:summer')), 2027, 'summer is said hello to, once'); assert.equal(await p.innerText('#dp-now b'), '$700'); await look('summer');
    // its three ways on, each there and back, by tap and by Escape
    for (const [id, to] of [['tonight', 'title'], ['see', 'waiting'], ['build', 'rooms']]) { await p.click('#dp-' + id); await phase(p, to); assert.ok(!await p.isVisible('#dp-home')); await look(to); await p.waitForTimeout(400); if (id === 'see') await p.keyboard.press('Escape'); else await p.click('#dp-toPrac'); await phase(p, 'home'); assert.ok(await p.isVisible('#dp-home')); }
    // a tap on a room opens what's in it; a drag, the arrow keys and the wheel look around, and are never a tap
    let a = await steady('steri'); await p.mouse.click(a.x, a.y); await phase(p, 'rooms'); await p.waitForTimeout(400); await p.click('#dp-toPrac'); await phase(p, 'home'); a = await steady('wait'); await p.mouse.click(a.x, a.y); await phase(p, 'waiting'); await p.waitForTimeout(400); await p.click('#dp-toPrac'); await phase(p, 'home');
    a = await steady('steri'); await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.mouse.move(a.x - 40, a.y - 10, { steps: 4 }); await p.mouse.up(); assert.equal(await p.evaluate(() => window.game.phase), 'home', 'a drag is not a tap'); let b = await steady('steri'); assert.ok(moved(a, b) > 12, 'a drag moves the practice');
    await p.keyboard.press('ArrowRight'); let c = await steady('steri'); assert.ok(moved(b, c) > 12, 'so do the arrow keys'); await p.mouse.move(a.x, a.y); for (let i = 0; i < 60; i++) await p.mouse.wheel(0, 400); await p.waitForTimeout(600); for (let i = 0; i < 80; i++) await p.keyboard.press(i % 2 ? 'ArrowDown' : 'ArrowRight'); await p.waitForTimeout(600); await look('far'); await p.click('#dp-build'); await phase(p, 'rooms'); await p.waitForTimeout(400); await p.click('#dp-toPrac'); await phase(p, 'home'); a = await steady('steri'); assert.ok(a, 'and it comes back by itself');
    // closer and further: the buttons, the wheel at a place, and two fingers, which hold what's between them; then back
    const scale = async () => { await steady('steri'); return p.evaluate(() => { const W = window.game.world, l = W.looked; return { ...l }; }); }, press = n => p.click('#dp-look-' + [0, 'closer', 'further', 'house'][n]); assert.equal((await scale()).moved, false); assert.ok(!await p.isVisible('#dp-look-house'), 'nowhere to go back from yet');
    a = await steady('steri'); await p.mouse.move(a.x, a.y); for (let i = 0; i < 4; i++) await p.mouse.wheel(0, -200); await p.waitForTimeout(500); assert.equal(await p.evaluate(({ x, y }) => window.game.world.spot(x, y), a), 'steri', 'the wheel comes closer to what is under it'); await press(3); await p.waitForTimeout(900); assert.ok(!(await scale()).moved, 'and back');
    for (let i = 0; i < 9 && await p.getAttribute('#dp-look-further', 'aria-disabled') !== 'true'; i++) await press(2); await p.waitForTimeout(700); assert.deepEqual({ ...(await scale()) }, { closer: true, further: false, moved: true }); assert.equal(await p.getAttribute('#dp-look-further', 'aria-disabled'), 'true'); await look('all'); await p.keyboard.press('0'); await p.waitForTimeout(900);
    a = await steady('steri'); const wide = await p.evaluate(({ x, y }) => { const W = window.game.world, cv = document.querySelector('#dp-view'), r = cv.getBoundingClientRect(), send = (t, id, dx) => cv.dispatchEvent(new PointerEvent(t, { pointerId: id, pointerType: 'touch', clientX: r.left + x + dx, clientY: r.top + y, bubbles: true })); send('pointerdown', 51, -20); send('pointerdown', 52, 20); for (let d = 24; d <= 60; d += 4) { send('pointermove', 51, -d); send('pointermove', 52, d); } send('pointerup', 51, -60); send('pointerup', 52, 60); return W.looked.moved; }, a);
    assert.ok(wide); await p.waitForTimeout(500); assert.equal(await p.evaluate(({ x, y }) => window.game.world.spot(x, y), a), 'steri', 'a pinch holds what is between the fingers'); assert.equal(await p.evaluate(() => window.game.phase), 'home', 'and is not a tap'); await look('close'); await press(3); await p.waitForTimeout(900);
    // the day goes on while it's open, and the year
    for (const [day, hour, name] of [['2027-07-15', 19.4, 'Summer evening'], ['2027-07-15', 23, 'Summer night'], ['2027-09-24', 9.5, 'Fall day'], ['2027-12-02', 17.5, 'Winter night'], ['2028-03-21', 9.5, 'Spring day']]) { await p.evaluate(w => { window.DP_WHEN = w; }, { day, hour }); await says(name); await p.waitForFunction(s => window.game.world.sprite(s), name.startsWith('Winter') ? 'baresnow' : 'pinet'); await look(name.replace(' ', '-').toLowerCase()); }
    assert.deepEqual(bad, [], `home at ${at}`); console.log(`${at}: the practice opens the game, by hand, by key and through the year`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-home-${width}.png`) }).catch(() => {}); console.error(at, 'home', bad, errors); throw e; } finally { await ctx.close(); }
}

/* the catalog: a big piece bought and put down, turned to its back; a rug under it; a wallpaper and a floor put in rooms and taken off; what there isn't the money for; and all of it still there after a reload */
async function decor(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-04-22', hour: 10 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a), box = g => Object.fromEntries(Object.entries(g).map(([k, v]) => [k, { at: 5, v }]));
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 5200, fights: 6, wins: 3 } }, bought: { 'steri:1': 200, 'xray:1': 0, 'd:barrel:1': 60, 'd:quilt:1': 240 }, best: { level: 4, 'story:gumwood': 3, 'told:gumwood:3:after': 1, 'seen:room': 1, 'season:spring': 2027, 'thanks:letter': 2, 'thanks:plant': 1 }, last: box({ 'at:barrel:1': 'wait f 13 14 0' }), clinic: { rooms: {} } };
  const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(900); await p.screenshot({ path: path.join(shots, `decor-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const where = id => get(id => { const t = window.game.things.list.find(t => t.id === id); return t && t.spot && [t.spot.room, t.spot.side, t.spot.c, t.spot.r, t.spot.turn].join(' '); }, id), held = () => get(() => { const h = window.game.things.hand; return h && [h.id, h.spot.room, h.spot.side, h.spot.c, h.spot.r, h.turn].join(' '); }), money = () => get(() => window.game.save.money), done = async () => { await p.click('#dp-placed'); await phase(p, 'decor'); };
  try {
    await p.goto(base + '#more/arcade'); await p.waitForSelector('[data-game="deep-pocket"]'); await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home'); await get(() => window.game.world.setSpeed(3));
    await p.waitForSelector('#dp-look-pot:not([hidden])'); assert.equal(await where('barrel:1'), 'wait f 13 14 0'); assert.equal(await where('quilt:1'), null, 'one that was never put down waits in the box'); const had = await money();
    await p.click('#dp-build'); await phase(p, 'rooms'); await p.click('#dp-side1'); await phase(p, 'decor'); await p.waitForSelector('.dp-goods button'); assert.equal(await p.locator('.dp-goods button').count(), 12); await look('catalog');
    for (const k of await get(() => [...document.querySelectorAll('[data-set]')].map(b => b.dataset.set))) { await p.click(`[data-set="${k}"]`); assert.equal(await get(() => [...document.querySelectorAll('.dp-goods img')].filter(i => i.src.startsWith('data:image')).length), 12, k); bad.push(...(await wrong(p)).map(w => `${k}: ${w}`)); }
    // a sofa: in the hand at once, round to its back, and down. Then a rug that goes under it
    await p.click('[data-set="harbor"]'); await p.click('[data-good="dinghy"]'); await phase(p, 'place'); assert.match(await held(), /^dinghy:1 /); assert.equal(await money(), had - 950); assert.equal(await where('dinghy:1'), null, 'not down yet'); await look('sofa'); await p.keyboard.press('r'); await p.keyboard.press('r'); await p.keyboard.press('ArrowDown'); const sofa = (await held()).slice(9); assert.match(sofa, /2$/, 'its back'); await p.click('#dp-put'); assert.equal(await where('dinghy:1'), sofa); await done();
    await p.click('[data-good="ropemat"]'); await phase(p, 'place'); assert.match(await held(), /^ropemat:1 \w+ r /); assert.ok(!await p.isVisible('#dp-turn'), 'a square rug has one way round'); const [room, , c, r] = sofa.split(' '), open = await get(([room, c, r]) => window.game.things.hand.all.some(s => s.room === room && s.c < c + 2 && s.c + 3 > c && s.r < r + 2 && s.r + 3 > r), [room, +c, +r]); assert.ok(open, 'a rug can go under it'); await p.click('#dp-put'); const rug = await where('ropemat:1'); await look('rug'); assert.equal(await where('dinghy:1'), sofa, 'and moves nothing'); await done();
    // left in the box, it's still yours
    await p.click('[data-good="wheel"]'); await phase(p, 'place'); assert.match(await held(), / [lb] /); await p.click('#dp-undo'); assert.equal(await where('wheel:1'), null); await p.waitForSelector('[data-thing="wheel:1"]'); await done();
    // walls and floors: one price, any rooms. The second time it only asks where
    await p.click('[data-good="waves"]'); await phase(p, 'place'); const paid = await money(); assert.deepEqual(await get(() => [...document.querySelectorAll('[data-wear]')].map(b => b.dataset.wear)), ['op', 'wait', 'steri', 'xray'], 'the rooms with a wall for it'); for (const k of ['wait', 'op']) await p.click(`[data-wear="${k}"]`); await look('paper'); await p.click('[data-wear="op"]'); assert.deepEqual(await get(() => ['wait', 'op'].map(r => window.game.save.wears('paper', r))), ['waves', '']); await done(); await p.click('[data-good="waves"]'); await phase(p, 'place'); assert.equal(await money(), paid, 'paid for once'); await done();
    await p.click('[data-good="deck"]'); await phase(p, 'place'); await p.click('[data-wear="steri"]'); await look('floor'); await done(); await look('yours');
    // the money runs out
    const left = await money(), dear = await get(() => [...document.querySelectorAll('.dp-goods .dp-poor')].every(b => b.disabled)); assert.ok(dear && left >= 0);
    await p.click('#dp-toPrac'); await phase(p, 'home'); await get(() => window.game.world.rest()); await look('practice'); await p.reload(); await phase(p, 'home'); await p.waitForSelector('#dp-look-pot:not([hidden])'); assert.deepEqual([await where('dinghy:1'), await where('ropemat:1'), await where('wheel:1'), await money()], [sofa, rug, null, left], 'all there after a reload');
    assert.deepEqual(bad, [], `decor at ${at}`); console.log(`${at}: the catalog, a sofa, a rug under it, a wallpaper and a floor, and all still there after a reload`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-decor-${width}.png`) }).catch(() => {}); console.error(at, 'decor', bad, errors); throw e; } finally { await ctx.close(); }
}
/* your things: picked up from the list and from the picture, dragged, tapped to a square, turned, moved by key, put in the box and back; and each still there after a reload */
async function place(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-04-22', hour: 10 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a);
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 3 } }, bought: { 'steri:1': 200 }, best: { level: 4, 'story:gumwood': 3, 'told:gumwood:3:after': 1, 'seen:room': 1, 'season:spring': 2027, 'thanks:letter': 5, 'thanks:plant': 2, 'thanks:drawing': 3 }, last: {}, clinic: { rooms: {} } };
  const look = async name => { await settled(p); if (shots) await p.screenshot({ path: path.join(shots, `place-${name}-${width}.png`) }); bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const where = id => get(id => { const t = window.game.things.list.find(t => t.id === id); return t.spot && [t.spot.room, t.spot.side, t.spot.c, t.spot.r, t.spot.turn].join(' '); }, id), held = () => get(() => { const h = window.game.things.hand; return h && [h.spot.room, h.spot.side, h.spot.c, h.spot.r, h.turn].join(' '); }), others = async id => (await get(() => window.game.things.list.map(t => [t.id, t.spot && Object.values(t.spot).join(' ')]))).filter(t => t[0] !== id);
  // where the thing in the hand is on the page, once the camera is still
  const seen = async () => { let was = null; for (let k = 0; k < 40; k++) { await p.waitForTimeout(120); const is = await get(() => { const W = window.game.world, h = window.game.things.hand, w = innerWidth, y1 = document.querySelector('#dp-place').getBoundingClientRect().top; let best = null; for (let y = 60; y < y1; y += 4) for (let x = 4; x < w - 64; x += 4) if (window.game.things.grab(x, y)) { const a = best || (best = { x: 0, y: 0, n: 0 }); a.x += x; a.y += y; a.n++; } return best && { x: best.x / best.n, y: best.y / best.n }; }); if (is && was && Math.hypot(is.x - was.x, is.y - was.y) < 1) return is; was = is; } throw new Error('what is in the hand is not to be found, or never still'); };
  try {
    await p.goto(base + '#more/arcade'); await p.waitForSelector('[data-game="deep-pocket"]'); await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home'); await get(() => window.game.world.setSpeed(3));
    await p.waitForSelector('#dp-look-pot:not([hidden])'); assert.equal(await where('letter:5'), null, 'the fifth letter waits in the box'); const first = await where('plant:1'), rest = await others('plant:1'); await p.click('#dp-look-pot'); await phase(p, 'place'); await look('list');
    // by hand: from the list, dragged, turned, and put down. Nothing else moves
    await p.click('[data-thing="plant:1"]'); await look('hand'); let a = await seen(); await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.mouse.move(a.x + 20, a.y + 60, { steps: 5 }); await p.mouse.up(); const b = await held(); assert.notEqual(b, first, 'it comes along with a finger'); assert.equal(await where('plant:1'), first, 'and is not put down yet'); await p.click('#dp-turn'); assert.equal((await held()).slice(-1), '1'); const down = await held(); await p.click('#dp-put'); assert.equal(await where('plant:1'), down); assert.deepEqual(await others('plant:1'), rest, 'the others stay'); assert.ok(await p.evaluate(() => document.activeElement.dataset.thing === 'plant:1'), 'back on it in the list'); await look('down');
    // a tap in the picture moves it too, and Cancel puts it back
    await p.click('[data-thing="plant:1"]'); a = await seen(); await p.mouse.click(a.x - 50, a.y + 70); assert.notEqual(await held(), down); await p.click('#dp-undo'); assert.equal(await where('plant:1'), down, 'back where it was');
    // by key alone: a drawing along the wall, a little crooked; into the box, and out
    await p.focus('[data-thing="drawing:2"]'); await p.keyboard.press('Enter'); const wall = await held(); for (const k of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowRight']) { await p.keyboard.press(k); assert.match(await held(), / [lb] /, 'a drawing stays on a wall'); } assert.notEqual(await held(), wall); await p.keyboard.press('r'); const hung = await held(); assert.match(await get(() => document.querySelector('#dp-said').textContent), /Turned/); await p.keyboard.press('Enter'); assert.equal(await where('drawing:2'), hung); await p.keyboard.press('Enter'); await p.waitForSelector('#dp-put'); await p.keyboard.press('Delete'); assert.equal(await where('drawing:2'), null, 'in the box'); await look('box');
    await p.keyboard.press('Enter'); await p.waitForSelector('#dp-put'); assert.ok(!await p.isVisible('#dp-stow')); await p.keyboard.press('Escape'); assert.equal(await where('drawing:2'), null); assert.equal(await get(() => window.game.phase), 'place'); await p.keyboard.press('Enter'); await p.waitForSelector('#dp-put'); const out = await held(); await p.keyboard.press('Enter'); assert.equal(await where('drawing:2'), out);
    // another device moves the one in the hand's neighbor onto its square, and takes a letter down
    await p.click('[data-thing="plant:1"]'); const mine = await held(); await get(([v]) => { const g = window.game, s = JSON.parse(JSON.stringify(g.save.data)); const t = (Date.now() + 5e7).toString(36); s.put['plant:2'] = `${v} ${t}`; s.put['letter:1'] = `box ${t}`; g.save.take(s); g.things.again(); }, [mine]); assert.equal(await where('letter:1'), null); assert.ok(await held()); await p.keyboard.press('ArrowDown'); const last = await held(); await p.keyboard.press('Enter'); assert.equal(await where('plant:1'), last); assert.notEqual(await where('plant:2'), last);
    await p.keyboard.press('Escape'); await phase(p, 'home'); assert.ok(await p.isVisible('#dp-look-pot')); const all = await others(''); await p.reload(); await phase(p, 'home'); await p.waitForSelector('#dp-look-pot:not([hidden])'); assert.deepEqual(await others(''), all, 'all there after a reload'); await p.waitForTimeout(500); await look('after');
    assert.deepEqual(bad, [], `place at ${at}`); console.log(`${at}: things moved by hand and by key, put in the box and out, and still there after a reload`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-place-${width}.png`) }).catch(() => {}); console.error(at, 'place', bad, errors); throw e; } finally { await ctx.close(); }
}
/* the rooms: a plot tapped, built and made better, a section read in the Library for tonight, and the charm the Surgery suite keeps for the next night */
async function rooms(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-07-15', hour: 9.5 }; } }), at = `${width}px`, bad = [], best = { level: 9, 'story:gumwood': 3, 'told:gumwood:3:after': 1, 'season:summer': 2027 }; for (const k in LESSONS) best['seen:' + k] = 1;
  const { boss } = nights(), v = tonight.pack({ night: boss, q: queue.start(), asked: null, given: N.soFar(boss).total, missed: [] }), save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 30000, fights: 12, wins: 8 } }, bought: { 'library:1': 1250, 'surgery:1': 2500, 'surgery:2': 5000, 'surgery:3': 8750, 'hygiene:1': 300 }, best, last: {}, clinic: { rooms: {} } };
  const look = async name => { await settled(p); if (shots) await p.screenshot({ path: path.join(shots, `rooms-${name}-${width}.png`) }); bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); }, get = f => p.evaluate(f), tap = async s => { await p.waitForTimeout(400); await p.click(s); };
  // the practice comes to rest, then the room is tapped where it is
  const touch = async room => { let was = null; for (let k = 0; k < 60; k++) { await p.waitForTimeout(150); const is = await p.evaluate(room => { const cv = document.querySelector('.dp-game canvas'), W = window.game.world; for (let y = 70; y < innerHeight; y += 6) for (let x = 6; x < innerWidth; x += 6) if (document.elementFromPoint(x, y) === cv && [[0, 0], [5, 0], [0, 5]].every(([a, b]) => W.spot(x + a, y + b) === room)) return { x, y }; return null; }, room); if (is && was && is.x === was.x && is.y === was.y) return p.mouse.click(is.x, is.y); was = is; } throw new Error(`${room} is not to be found, or never still`); };
  const put = async s => { await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); };
  try {
    await p.goto(base + '#more/arcade'); await p.waitForSelector('[data-game="deep-pocket"]'); await put(save); await phase(p, 'home'); await get(() => window.game.world.setSpeed(6)); await look('home');
    // a plot: tapped, it's the one the Build sheet shows. Tapped twice in a hurry, it's still bought once
    await touch('xray'); await phase(p, 'rooms'); assert.ok(await p.evaluate(() => { const r = document.querySelector('[data-room="xray"]').getBoundingClientRect(), b = document.querySelector('.dp-game .dp-body').getBoundingClientRect(); return r.top >= b.top - 1 && r.top < b.bottom - 40; }), 'the sheet opens at the room that was tapped'); await look('build');
    const money = () => get(() => window.game.save.money), had = await money(); await p.waitForTimeout(400); await p.locator('[data-room="xray"]').dblclick({ delay: 1 }).catch(() => {}); await phase(p, 'rooms'); await p.waitForFunction(() => window.game.save.levels.xray === 1); assert.equal(await money(), had - 450, 'bought once');
    await tap('[data-room="xray"]'); await p.waitForFunction(() => window.game.save.levels.xray === 2 && window.game.phase === 'rooms'); assert.equal(await money(), had - 450 - 900, 'and made better, for twice as much'); await look('better'); await p.reload(); await phase(p, 'home'); assert.deepEqual(await get(() => window.game.save.levels), { op: 1, wait: 1, hygiene: 1, xray: 2, library: 1, surgery: 3 }, 'all there after a reload'); await get(() => window.game.world.setSpeed(6));
    // the Library: a unit, a section, read to its end. It counts for tonight, once, and a second one is only for its own sake
    await touch('library'); await phase(p, 'library'); await look('shelves'); const unit = await p.locator('[data-unit]').first().getAttribute('data-unit'); await tap('[data-unit]'); await p.waitForSelector('[data-sec]'); await look('sections'); await tap('[data-sec]'); await p.waitForSelector('#dp-readIt'); await look('book'); assert.equal(await p.locator('.dp-read .ref,.dp-read a').count(), 0, 'nothing in it leads out of the game');
    assert.equal(await p.innerText('#dp-readIt'), 'I’ve read it'); await p.waitForTimeout(400); await p.locator('#dp-readIt').click(); await phase(p, 'home'); assert.deepEqual(await get(() => window.game.save.read.units), [unit]); await touch('library'); await phase(p, 'library'); await tap('[data-unit]:not(.dp-done)'); await tap('[data-sec]'); await p.waitForSelector('#dp-readIt'); assert.equal(await p.innerText('#dp-readIt'), 'Close the book'); await p.keyboard.press('Escape'); await phase(p, 'home');
    await tap('#dp-tonight'); await phase(p, 'title'); await look('tonight'); assert.match(await p.innerText('.dp-book'), /pay \$5 more/); await tap('#dp-down'); await phase(p, 'path', 'talk', 'question'); if (await get(() => window.game.phase === 'talk')) { await tap('#dp-skipTalk'); await phase(p, 'path', 'question'); } assert.deepEqual(await get(() => { const r = window.game.night.read; return [r.units, r.pay]; }), [[unit], 5], 'and the night knows');
    // the boss's last hit, with three charms in the bag: one of them goes along next time
    await put({ ...save, last: { night: { at: 1, v } } }); await phase(p, 'title'); await get(() => window.game.world.setSpeed(8)); await tap('#dp-carry'); await phase(p, 'question', 'play', 'verdict'); if (await get(() => window.game.phase !== 'play')) { if (await get(() => window.game.phase === 'question')) { await tap('#dp-panel [data-i="0"]'); await p.click('#dp-unsure'); await phase(p, 'verdict'); } await get(() => { Object.assign(window.game.fight, { hand: [1, 2, 3].map(u => ({ u, id: 'scaler', up: 0 })), energy: 9 }); }); await tap('#dp-fight'); await phase(p, 'play'); }
    await get(() => { const f = window.game.fight; Object.assign(f, { hand: [1, 2, 3].map(u => ({ u, id: 'scaler', up: 0 })), energy: 9 }); f.foes.forEach((g, i) => Object.assign(g, { hp: i ? 0 : 1, down: !!i, tartar: 0, raged: true })); f.target = 0; document.body.dispatchEvent(new KeyboardEvent('keydown', { key: '1', bubbles: true })); });
    await phase(p, 'end'); await p.waitForSelector('[data-keep]'); await p.waitForTimeout(1200); await look('keep'); const keeps = await p.locator('[data-keep]').evaluateAll(l => l.map(b => b.dataset.keep)); assert.equal(await get(() => window.game.save.carry), keeps[0], 'the first one, unless another is chosen'); await tap(`[data-keep="${keeps[1]}"]`); assert.equal(await p.getAttribute(`[data-keep="${keeps[1]}"]`, 'aria-pressed'), 'true');
    await p.locator('#dp-panel .dp-go').click(); await phase(p, 'home', 'talk'); if (await get(() => window.game.phase === 'talk')) { await tap('#dp-skipTalk'); await phase(p, 'home'); } assert.ok(await get(() => window.game.world.sprite('lawn')), 'the lawn is there after a night'); await tap('#dp-tonight'); await phase(p, 'title'); await look('kept'); await tap('#dp-down'); await phase(p, 'path'); assert.equal(await get(() => window.game.save.carry), null, 'only the once'); assert.ok((await get(() => window.game.night.charms)).includes(keeps[1]), 'it came along'); assert.deepEqual(bad, [], `rooms at ${at}`); assert.deepEqual(errors, []); console.log(`${at}: a room built and made better, a book read for the night, and a charm kept`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-rooms-${width}.png`) }).catch(() => {}); console.error(at, 'rooms', bad, errors); throw e; } finally { await ctx.close(); }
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
    await p.goto(GAME); await phase(p, 'title'); await p.evaluate(() => window.game.world.setSpeed(8)); await p.click('#dp-down');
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
    await p.goto(GAME); await phase(p, 'title'); await p.evaluate(() => window.game.world.setSpeed(8)); await p.click('#dp-down'); await phase(p, 'question');
    const q = bank.get(await p.evaluate(() => window.game.question.id)); await p.click(`#dp-panel [data-i="${q.answer}"]`); await p.click('#dp-unsure'); await phase(p, 'verdict'); await p.waitForSelector('#dp-fight');
    await p.evaluate(() => { const f = window.game.fight; Object.assign(f, { hand: [1, 2].map(u => ({ u, id: 'scaler', up: 0 })), energy: 9 }); Object.assign(f.foes[0], { hp: 8, tartar: 0, raged: true }); });
    await p.click('#dp-fight'); await phase(p, 'play'); await p.evaluate(() => { const w = window.game.world, falls = w.foeDies; window.falls = []; w.foeDies = (...a) => { window.falls.push(document.querySelector('#dp-foeHp').textContent); return falls(...a); }; for (let i = 0; i < 2; i++) document.body.dispatchEvent(new KeyboardEvent('keydown', { key: '1', bubbles: true })); });
    assert.equal(await p.evaluate(() => window.game.fight.over), 'win'); await phase(p, 'end'); assert.deepEqual((await p.evaluate(() => window.falls)).map(t => t.split(' ')[0]), ['0'], 'the last hit lands, then the germ falls, once');
    await p.waitForTimeout(400); await p.locator('#dp-panel .dp-go').click(); await phase(p, 'home'); await p.waitForTimeout(1500); assert.ok(await p.evaluate(() => window.game.phase !== 'end'), 'the pay comes up once'); assert.deepEqual(errors, []); console.log('two quick instruments: the fight ends once, after the last hit');
  } finally { await ctx.close(); }
}

/* the people: somebody hired and seen at work, a hello from their card and in the practice, Floss, Rosa's two for tonight, Amara's germs on the map, one left with Theo, and a keepsake on the wall */
/* what he takes down: a kit, a friend and how deep are chosen on tonight's sheet, go down with him, are there after a reload, and are what's offered next time */
async function packing(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-01-20', hour: 9.5 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a), best = { level: 9, 'story:gumwood': 3, ...Object.fromEntries([1, 2, 3].map(i => [`told:gumwood:${i}:after`, 1])), 'season:winter': 2027, 'friend:gingi': 3, 'friend:trep': 1, 'with:gingi': 9, 'depth:gumwood:hygienist': 1 };
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 14, wins: 9 } }, bought: {}, best, last: {}, clinic: { rooms: {} } }, look = async name => { await settled(p); if (shots) { await p.waitForTimeout(400); await p.screenshot({ path: path.join(shots, `packing-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); }, on = s => p.getAttribute(s, 'aria-pressed');
  const put = async s => { await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); }, tap = async s => { await p.locator(s).scrollIntoViewIfNeeded(); await p.waitForTimeout(400); await p.click(s); };
  try {
    await p.goto(base + '#more/arcade'); await p.waitForSelector('[data-game="deep-pocket"]'); await put(save); await phase(p, 'home'); await get(() => window.game.world.setSpeed(8)); await tap('#dp-tonight'); await p.waitForSelector('[data-kit]'); await look('tonight'); assert.equal(await p.locator('.dp-new').count(), 4, 'each choice says what it is, the first time, and so does the mood');
    assert.deepEqual([await on('[data-kit="student"]'), await on('[data-pal="gingi"]'), await on('[data-pal="trep"]')], ['true', 'true', 'false'], 'the friend made most often is the one who comes, until another is chosen'); assert.match(await p.innerText('#dp-deep'), /usual depth/i);
    // the student hasn't cleared a Depth, so only the first is open; the hygienist has, and may go one deeper
    await tap('#dp-deeper'); assert.match(await p.innerText('#dp-deep'), /Depth 1\b[^]*Clear it with this kit to open Depth 2/i); assert.ok(await p.isDisabled('#dp-deeper')); await tap('[data-kit="hygienist"]'); await tap('#dp-deeper'); assert.match(await p.innerText('#dp-deep'), /Depth 2\b/i); assert.equal(await p.locator('#dp-deepAll li').count(), 2); await tap('[data-pal="trep"]'); await tap('[data-pal="trep"]'); assert.deepEqual([await on('[data-pal="trep"]'), await on('[data-pal="gingi"]')], ['false', 'false'], 'tapped again, nobody comes'); await tap('[data-pal="trep"]'); await look('chosen');
    await tap(await p.locator('#dp-hush').count() ? '#dp-hush' : '#dp-down'); await phase(p, 'path', 'pick'); const night = () => get(() => { const { kit, depth, helper } = window.game.night; return { kit, depth, helper }; }), want = { kit: 'hygienist', depth: 2, helper: { id: 'trep', nights: 0 } }; assert.deepEqual(await night(), want); assert.match(await p.innerText('.dp-sky'), /Depth 2/i); await look('map'); await p.click('#dp-bagBtn'); assert.match(await p.innerText('#dp-bagIn'), /Along with you[^]*Trep[^]*Depth 2/i); await look('bag'); await p.click('#dp-bagClose');
    await p.reload(); await phase(p, 'title'); await tap('#dp-carry'); await phase(p, 'path'); assert.deepEqual(await night(), want, 'the same after a reload');
    // by the fire, with somebody to sit with
    let camp = null; for (let seed = 1; !camp && seed < 400; seed++) player.night({ seed, region: 'gumwood', helper: { id: 'gingi', nights: 9 }, kit: 'hygienist', depth: 2 }, { p: .9 }, { step(n) { if (!camp && n.stage === 'camp') camp = JSON.parse(JSON.stringify(n)); return n; } });
    const v = tonight.pack({ night: camp, q: queue.start(), asked: null, given: N.soFar(camp).total, missed: [] }); await put({ ...save, last: { night: { at: 1, v } } }); await phase(p, 'title'); await get(() => window.game.world.setSpeed(8)); await tap('#dp-carry'); await p.waitForSelector('[data-camp="talk"]'); await look('camp'); const had = await get(() => window.game.save.money); await tap('[data-camp="talk"]'); await p.waitForFunction(() => !document.querySelector('#dp-bubble').hidden); await phase(p, 'path', 'charm'); assert.equal(await get(() => window.game.save.money), had + 52, 'what it found and the stop, and the 8% more for each Depth');
    // the end of a night: one more together, which makes ten, and a Depth cleared
    let boss = null; for (let seed = 1; !boss && seed < 400; seed++) player.night({ seed, region: 'gumwood', helper: { id: 'gingi', nights: 9 }, kit: 'hygienist', depth: 2 }, { p: .95 }, { step(n) { if (!boss && n.stage === 'fight' && n.at === n.path.stops.length - 1) boss = JSON.parse(JSON.stringify(n)); return n; } }); boss.fight.phase = 'play'; Object.assign(boss.fight, { hand: [{ u: 1, id: 'scaler', up: 0 }], energy: 9, target: 0 }); boss.fight.foes.forEach((g, i) => Object.assign(g, { hp: i ? 0 : 1, down: !!i, tartar: 0, raged: true }));
    await put({ ...save, last: { night: { at: 1, v: tonight.pack({ night: boss, q: queue.start(), asked: null, given: N.soFar(boss).total, missed: [] }) } } }); await phase(p, 'title'); await get(() => window.game.world.setSpeed(8)); await tap('#dp-carry'); await phase(p, 'play'); await p.keyboard.press('1'); await phase(p, 'end'); await p.waitForTimeout(1200); await look('pay'); assert.match(await p.innerText('.dp-grew'), /Gingi got better at helping[^]*Block 7[^]*Depth 2 cleared[^]*Depth 3 is open/i); assert.deepEqual(await get(() => ['with:gingi', 'depth:gumwood:hygienist'].map(k => window.game.save.far(k))), [10, 2]);
    assert.deepEqual(bad, [], `packing at ${at}`); assert.deepEqual(errors, []); console.log(`${at}: a kit, a friend and a Depth chosen, taken down and kept; a sit by the fire; a friend who grew and a Depth cleared`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-packing-${width}.png`) }).catch(() => {}); console.error(at, 'packing', bad, errors); throw e; } finally { await ctx.close(); }
}
async function people(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-01-20', hour: 9.5 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a);
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 9000, fights: 14, wins: 9 } }, bought: Object.fromEntries(['steri', 'xray', 'hygiene', 'pharmacy', 'break', 'terrarium'].map(k => [k + ':1', 1]).concat([['s:rosa', 400], ['s:amara', 600]])), best: { level: 9, 'story:gumwood': 3, ...Object.fromEntries([1, 2, 3].map(i => [`told:gumwood:${i}:after`, 1])), 'seen:room': 1, 'season:winter': 2027, 'friend:trep': 1 }, last: {}, clinic: { rooms: {} } };
  const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(700); await p.screenshot({ path: path.join(shots, `people-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const bubble = () => p.waitForFunction(() => { const b = document.querySelector('#dp-bubble'); return !b.hidden && b.textContent.length > 1 && b.textContent; }).then(h => h.jsonValue());
  try {
    await p.goto(base + '#more/arcade'); await p.waitForSelector('[data-game="deep-pocket"]'); await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home');
    await p.waitForFunction(() => window.game.world.here('people') && window.game.world.here('rooms')); await p.waitForTimeout(600); const here = await get(() => window.game.chat.people()); assert.deepEqual(here.staff.slice().sort(), ['amara', 'rosa']); assert.equal(here.regulars.length, 3);
    // hired: once, for the money, and at their desk
    await p.click('#dp-build'); await phase(p, 'rooms'); await p.click('#dp-side2'); await phase(p, 'people'); await look('sheet'); assert.deepEqual(await get(() => [...document.querySelectorAll('[data-hire]')].filter(b => !b.disabled).map(b => b.dataset.hire).sort()), ['ines', 'kit', 'theo'], 'only those with a room to stand in'); const had = await get(() => window.game.save.money);
    await p.click('[data-hire="theo"]'); await phase(p, 'act'); const hello = await bubble(); assert.ok(hello.length > 10); await phase(p, 'people'); assert.equal(await get(() => window.game.save.money), had - 900); assert.ok(await get(() => window.game.save.staff.includes('theo') && !!window.game.world.desk('theo'))); assert.equal(await p.locator('[data-hire="theo"]').count(), 0);
    // a hello, on the card and over their head
    await p.click('[data-chat="theo"]'); assert.match(await p.innerText('[data-chat="theo"] span'), /^“.+”$/); await look('hello'); if (await p.locator('[data-chat="floss"]').count()) { await p.click('[data-chat="floss"]'); assert.equal(await get(() => window.game.save.tallied('pets')), 1); }
    await p.click('#dp-toPrac'); await phase(p, 'home'); await get(() => { const W = window.game.world; W.closer(W.desk('theo'), 3); }); await p.waitForTimeout(900); const hit = await get(() => { const W = window.game.world, o = W.over('theo').page, cv = document.querySelector('.dp-game canvas'); for (let y = o.y - 10; y < o.y + 90; y += 5) for (const x of [o.x, o.x - 8, o.x + 8]) if (W.who(x, y) === 'theo' && document.elementFromPoint(x, y) === cv) return { x, y }; return null; }); assert.ok(hit, 'Theo can be tapped'); await p.mouse.click(hit.x, hit.y); await bubble(); await look('tapped'); await get(() => window.game.world.rest());
    // tonight: Rosa's two, and the one picked is the one that's seen
    await p.click('#dp-tonight'); await phase(p, 'title'); assert.equal(await p.locator('[data-pair]').count(), 2); await p.click('[data-pair="1"]'); assert.equal(await p.getAttribute('[data-pair="1"]', 'aria-pressed'), 'true'); await look('two'); const mood = await p.innerText('[data-pair="1"] em'); await p.click('#dp-down'); await phase(p, 'path', 'pick'); if (await get(() => window.game.phase) === 'pick') { await p.click('#dp-skip'); await phase(p, 'path'); }
    assert.equal(await get(() => window.game.night.mood), Object.entries(require(src + 'data/moods.js')).find(([, m]) => m.name.toLowerCase() === mood.toLowerCase())[0]); assert.ok(await get(() => window.game.night.path.stops.flat().filter(s => s.kind === 'germ').every(s => s.who && s.who.length))); await look('map');
    // Theo keeps one, once
    const bag = await get(() => window.game.night.bag.length); await p.click('#dp-trim'); await p.click('[data-slot="0"]'); await look('trim'); await p.click('#dp-slotGo'); await phase(p, 'path'); assert.equal(await get(() => window.game.night.bag.length), bag - 1); assert.equal(await p.locator('#dp-trim').count(), 0); await p.reload(); await phase(p, 'title'); assert.equal(await get(() => window.game.save.tonight.night.bag.length), bag - 1, 'still so after a reload');
    // what was earned is on the wall
    assert.ok(await get(() => window.game.things.list.some(t => t.id === 'k-gumwood:1' && t.spot))); assert.deepEqual(bad, [], `people at ${at}`); console.log(`${at}: Theo hired and said hello, Rosa's two, Amara's germs, one left at home, and a keepsake on the wall`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-people-${width}.png`) }).catch(() => {}); console.error(at, 'people', bad, errors); throw e; } finally { await ctx.close(); }
}

/* the story's bones: The Harbor Molar, tapped on its table and opened from the sofa's list by key, the same issue twice; what answers a tap on the way down, by finger and by key; the wrapper, once;
   the postcard halfway, once, cut short by a tap; and on the smallest, a paper that never comes, which holds nothing up */
async function story(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2026-12-23', hour: 18.2 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a); let lost = width === 320, tries = 0;
  await p.route('**/more.js*', r => { tries++; return lost ? r.abort() : r.fallback(); }); const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(500); await p.screenshot({ path: path.join(shots, `story-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  // a night of Marlo's second story, one stop along the path. On the smallest, where the map takes the whole screen, choosing what to take from it
  const stands = width === 320 ? 'pick' : 'path'; let night; for (let seed = 1; !night && seed < 400; seed++) { const n = N.create({ seed, story: 2 }); for (let k = 0; k < 12 && !(n.stage === stands && n.at === 1); k++) { if (n.stage === 'path') N.go(n, N.ways(n)[0]); else if (n.stage === 'fight') { n.fight.over = 'win'; N.settle(n); } else if (n.stage === 'pick') N.take(n, null); else if (n.stage === 'charm') N.wear(n, null); else if (n.stage === 'camp') N.camp(n, 'rest'); else N.leave(n); } if (n.stage === stands && n.at === 1 && n.hp > 0) night = n; }
  const day = Math.floor(Date.UTC(2026, 11, 23) / 864e5), best = { level: 6, 'story:gumwood': 1, 'told:gumwood:1:before': 1, 'told:gumwood:1:after': 1e5 - day + 1, 'told:gumwood:2:before': 1, 'flowers:gumwood': 2, 'season:winter': 2026, climb: 1, ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])) };
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 4 } }, bought: { 'steri:1': 200 }, best, last: { eve: { at: Date.UTC(2026, 11, 23), v: { won: true, run: 1, who: 'patient5', friends: ['trep'], bloom: true, again: false } }, sound: { at: Date.UTC(2026, 11, 23, 19), v: false } }, clinic: { rooms: {} } };
  const put = async s => { await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); }, said = () => p.waitForFunction(() => { const b = document.querySelector('#dp-bubble'); return !b.hidden && b.textContent.length > 1 && b.textContent; }).then(h => h.jsonValue());
  try {
    assert.ok(night, 'a night to stand in'); await p.goto(base + '#more/arcade'); await p.waitForSelector('[data-game="deep-pocket"]'); await put(save); await phase(p, 'home'); await p.waitForFunction(() => window.game.world.here('people')); await p.waitForTimeout(700);
    if (lost) { await p.click('#dp-see'); await phase(p, 'waiting'); await p.click('#dp-paper'); await p.waitForFunction(() => /No paper today/.test(document.querySelector('#dp-shout').textContent)); assert.equal(await get(() => window.game.phase), 'waiting'); lost = false; await p.click('#dp-paper'); await phase(p, 'paper'); assert.ok(tries > 1, 'and asked for again'); await p.click('#dp-fold'); await phase(p, 'waiting'); await p.keyboard.press('Escape'); await phase(p, 'home'); }
    // on its table, under a finger
    await get(() => window.game.world.closer([45, 9, 165], 3)); await p.waitForTimeout(900); const spot = await get(() => { const W = window.game.world, o = W.over('molar').page, cv = document.querySelector('.dp-game canvas'); for (let y = o.y - 10; y < o.y + 50; y += 4) for (const x of [o.x, o.x - 8, o.x + 8]) if (W.who(x, y) === 'molar' && document.elementFromPoint(x, y) === cv) return { x, y }; return null; }); assert.ok(spot, 'the paper can be tapped');
    await p.mouse.click(spot.x, spot.y); await phase(p, 'paper'); await look('paper'); const text = () => p.innerText('.dp-molar'), one = await text(); assert.match(one, /The Harbor Molar[\s\S]*From the lighthouse[\s\S]*Small ads/i); assert.match(one, /Local germ changes sides/); assert.match(one, /Trep came home/); assert.ok(!/undefined|null|\{/.test(one), one); assert.equal(await p.locator('.dp-m-ads li').count(), 4);
    await p.click('#dp-fold'); await phase(p, 'home'); await get(() => window.game.world.rest()); await p.click('#dp-see'); await phase(p, 'waiting'); await look('waiting'); await p.focus('#dp-paper'); await p.keyboard.press('Enter'); await phase(p, 'paper'); assert.equal(await text(), one, 'the same issue'); await p.keyboard.press('Escape'); await phase(p, 'home', 'waiting');
    // on the way down
    await put({ ...save, last: { ...save.last, night: { at: 1, v: tonight.pack({ night, q: queue.start(), asked: null, given: N.soFar(night).total, missed: [] }) } } }); await phase(p, 'title'); await p.waitForTimeout(300); await p.click('#dp-carry'); await phase(p, stands); await p.waitForSelector('[data-hot="wrap"]'); await look('path');
    const hots = () => get(() => [...document.querySelectorAll('.dp-spy')].filter(b => !b.hidden).map(b => b.dataset.hot)), all = await hots(); assert.ok(all.length >= (height < 500 || width < 360 ? 2 : 4), `${all}`); assert.ok(all.includes('wrap')); assert.ok(await get(() => [...document.querySelectorAll('.dp-spy')].every(b => b.getAttribute('aria-label').length > 5)));
    const other = all.find(k => k !== 'wrap'); await p.click(`[data-hot="${other}"]`); const first = await said(); await p.focus(`[data-hot="${other}"]`); await p.keyboard.press('Enter'); await p.waitForFunction(t => document.querySelector('#dp-bubble').textContent !== t, first); await look('says'); assert.equal(await get(() => window.game.phase), stands, 'nothing else moves');
    const covered = await get(() => { const b = document.querySelector('#dp-bubble').getBoundingClientRect(); if (b.top < 0 || b.bottom > innerHeight) return true; const s = document.querySelector('#dp-panel').getBoundingClientRect(); if (b.right > s.left && b.top < s.bottom && b.bottom > s.top + 12) return true; const t = document.querySelector('#dp-tools').getBoundingClientRect(); return b.right > t.left && b.top < t.bottom && b.bottom > t.top; }); assert.ok(!covered, 'what is said is not under the buttons');
    await p.click('[data-hot="wrap"]'); assert.match(await p.innerText('#dp-about'), /A candy wrapper[\s\S]*kept/i); await look('wrapper'); await p.click('#dp-aboutClose'); assert.ok(!(await hots()).includes('wrap')); assert.ok(await get(() => window.game.save.has('wrap:gumwood')));
    // the path opens out, once a story night
    await get(() => { window.cards = 0; new MutationObserver(() => { if (document.querySelector('.dp-post')) window.cards++; }).observe(document.querySelector('.dp-game'), { attributes: true, attributeFilter: ['class'] }); }); if (stands === 'pick') { await p.click('#dp-skip'); await phase(p, 'path'); } await p.locator('#dp-panel .dp-go').click(); await p.waitForSelector('.dp-post'); await p.waitForTimeout(500); if (shots) await p.screenshot({ path: path.join(shots, `story-postcard-${width}.png`) }); await p.mouse.click(width / 2, height / 2); await p.waitForFunction(() => !document.querySelector('.dp-post')); await p.waitForFunction(() => window.game.phase !== 'act'); await look('after');
    assert.ok(await get(() => window.game.save.has('view:gumwood2') && window.cards > 0)); await p.reload(); await phase(p, 'title'); await p.click('#dp-carry'); await p.waitForFunction(() => !['act', 'title', 'load'].includes(window.game.phase)); assert.equal(await p.locator('.dp-post').count(), 0, 'and not again');
    assert.deepEqual(bad, [], `story at ${at}`); console.log(`${at}: the paper read twice, ${all.length} things to notice, a wrapper found, and one postcard`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-story-${width}.png`) }).catch(() => {}); console.error(at, 'story', bad, errors); throw e; } finally { await ctx.close(); }
}

/* the notice board: from its button, by finger and by key, and from the yard. A job collected and one swapped, the milestones that were reached while nobody was looking, every page of the almanac, what "I'm sure" is worth with
   too few answers and then with enough, its keepsake put up, and the first night after a while away. more: the second script never comes, once, and is asked for again */
async function board(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2026-12-23', hour: 10.5 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a); let lost = width === 320;
  await p.route('**/more.js*', r => lost ? r.abort() : r.fallback()); const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(400); await p.screenshot({ path: path.join(shots, `board-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const best = { level: 9, 'story:gumwood': 3, ...Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:gumwood:${k}:${w}`, 1]))), 'flowers:gumwood': 7, 'season:winter': 2026, climb: 4, 'friend:gingi': 3, 'friend:trep': 1, 'with:gingi': 5, 'met:gingi': 1, 'met:trep': 1, 'met:fuso': 1, 'beat:calculus': 1, 'wrap:gumwood': 1, 'tool:mirror': 1, 'tool:bridge': 1, 'depth:student': 1, 'kit:student': 1, 'kit:hygienist': 1, ...Object.fromEntries(Object.keys(LESSONS).filter(k => k !== 'board').map(k => ['seen:' + k, 1])) };
  const jobs = [{ id: 'pet', b: 0 }, { id: 'use:mirror', n: 0 }, { id: 'nights', b: 11 }], put = async s => { await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home'); };
  const save = { v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 2000, fights: 14, wins: 11, cases: 4, good: 3, pets: 5, back: 6, sure: 12, right: 10, maybe: 9, well: 4, jobs: 2 } }, bought: { 'steri:1': 200, 'xray:1': 1, 'hygiene:1': 1 }, best, met: { germ: 'b', charm: '15' }, last: { board: { at: 1, v: { jobs, was: [], day: '' } }, eve: { at: Date.UTC(2026, 11, 22), v: { won: true, run: 1, who: 'patient5', friends: [], bloom: false, again: false } } }, clinic: { rooms: {} } };
  try {
    await p.goto(base + '#more/arcade'); await p.waitForSelector('[data-game="deep-pocket"]'); await put(save); await p.waitForFunction(() => window.game.world.here('people'));
    if (lost) { await p.click('#dp-goals'); await p.waitForFunction(() => /Try again/.test(document.querySelector('#dp-shout').textContent)); assert.equal(await get(() => window.game.phase), 'home'); lost = false; await p.click('#dp-goals'); await phase(p, 'board'); await p.keyboard.press('Escape'); await phase(p, 'home'); }
    // what was reached some other way was noticed on the way in, and the job that's done has its number on the button
    await p.waitForFunction(() => window.game.save.far('a:nights') === 1 && document.querySelector('#dp-goals i')); await look('home'); assert.equal(await p.innerText('#dp-goals i'), '1');
    await p.focus('#dp-goals'); await p.keyboard.press('Enter'); await phase(p, 'board'); if (width === 320) assert.equal(await p.locator('.dp-new').count(), 0, 'explained once'); else assert.match(await p.innerText('.dp-new'), /jobs/i); assert.equal(await p.locator('.dp-note').count(), 3); await look('jobs');
    const money = () => get(() => window.game.save.money), had = await money(); await p.locator('[data-paid]').dblclick({ delay: 1 }).catch(() => {}); assert.equal(await money(), had + 40, 'paid, once'); assert.equal(await p.locator('.dp-note').count(), 3, 'and another one is up'); assert.equal(await get(() => window.game.save.tallied('jobs')), 3); assert.equal(await get(() => window.game.save.far('a:jobs')), 1, 'the third job is a milestone');
    assert.equal(await p.locator('[data-swap]').count(), 3, 'a double tap on Collect swaps nothing'); await p.waitForTimeout(650); const up = () => get(() => window.game.save.board.jobs.map(j => j.id)), was = await up(); await p.locator('[data-swap]').last().focus(); await p.keyboard.press('Enter'); const now = await up(); assert.equal(now.filter(id => !was.includes(id)).length, 1, 'one is swapped'); assert.equal(await p.locator('[data-swap]').count(), 0, 'one a day'); assert.ok(await get(() => document.activeElement.closest('.dp-game') && document.activeElement !== document.body), 'the keyboard has somewhere to be'); await look('swapped');
    // the milestones: twenty shelves, sixty of them, and what a far one waits for
    await p.focus('#dp-side1'); await p.keyboard.press('Enter'); assert.equal(await p.locator('.dp-goal').count(), 20); const total = await get(() => Object.entries(window.game.save.data.best).filter(([k]) => k.startsWith('a:')).reduce((n, [, v]) => n + v, 0)); assert.equal(await p.innerText('.dp-page .dp-says'), `${total} of 60`); assert.match(await p.innerText('[data-shelf="stories"]'), /Waits for The Canals/); await look('milestones'); await get(() => document.querySelector('[data-shelf="ideas"]').scrollIntoView()); await look('milestones-low');
    // the almanac, a page at a time
    await p.click('#dp-side2'); const leaf = async k => { await p.click(`[data-leaf="${k}"]`); assert.equal(await p.getAttribute(`[data-leaf="${k}"]`, 'aria-pressed'), 'true'); if (k === 'germs') await p.waitForFunction(() => document.querySelectorAll('.dp-germ img').length > 3); await look(k); return p.innerText('.dp-leaf'); };
    const germs = await leaf('germs'); assert.match(germs, /Gingi[\s\S]*Friends, 3 nights/); assert.match(germs, /Not met yet/); assert.ok(!/undefined|null|NaN/.test(germs), germs); assert.match(await leaf('tools'), /of \d+ found/); assert.match(await leaf('charms'), /3 of \d+ carried/); const b = p.locator('.dp-bits button:not(:disabled)').last(); await b.focus(); await p.keyboard.press('Enter'); assert.equal(await b.getAttribute('aria-pressed'), 'true');
    assert.match(await leaf('ideas'), /0 ideas met/); const sure = await leaf('sure'); assert.match(sure, /8 more times/); assert.equal((sure.match(/Not yet/g) || []).length, 2); assert.match(await leaf('wraps'), /kept/); await leaf('stories'); await p.locator('.dp-leaf summary').first().click(); assert.match(await p.innerText('.dp-tale'), /Marlo/); await look('story-open');
    await p.keyboard.press('Escape'); await phase(p, 'home');
    // the board itself, out in front of the practice, and a keepsake in the box beside it
    await get(() => { const W = window.game.world; W.closer([97, 9, 262], 3); }); await p.waitForFunction(() => { const o = window.game.world.over('board').page, was = window.dpWas; window.dpWas = o; return was && Math.hypot(o.x - was.x, o.y - was.y) < .05; }, null, { polling: 250 }); if (shots) await look('yard');
    // the middle of what can be tapped: at its edge, somebody walking by is nearer, and takes the tap (Marlo does)
    const spot = await get(() => { const W = window.game.world, o = W.over('board').page, cv = document.querySelector('.dp-game canvas'), on = []; for (let y = o.y - 10; y < o.y + 90; y += 4) for (let x = o.x - 40; x <= o.x + 40; x += 4) if (W.who(x, y) === 'board' && document.elementFromPoint(x, y) === cv) on.push([x, y]); return on.length ? { x: on.reduce((n, q) => n + q[0], 0) / on.length, y: on.reduce((n, q) => n + q[1], 0) / on.length } : null; }); assert.ok(spot, 'the board can be tapped'); await p.mouse.click(spot.x, spot.y); await phase(p, 'board').catch(async e => { throw new Error(`the tap on the board: ${await get(s => [window.game.world.who(s.x, s.y), window.game.phase, (document.querySelector('.dp-bubble') || {}).textContent].join(', '), spot)}\n${e.message}`); }); await p.click('#dp-toPrac'); await phase(p, 'home');
    await get(() => window.game.world.rest()); await p.click('#dp-look-pot'); await phase(p, 'place'); await look('box'); await p.keyboard.press('Escape'); await phase(p, 'home');
    // enough answers to say something, and back after a while
    await put({ ...save, best: { ...best, here: memory.today(Date.UTC(2026, 10, 20)) }, purse: { d: { ...save.purse.d, sure: 140, right: 121, maybe: 60, well: 31 } }, last: { ...save.last, eve: { ...save.last.eve, at: Date.UTC(2026, 10, 20) } } }); await p.evaluate(() => { localStorage['boards-pocket-v1:sure'] = JSON.stringify({ b: 0, u: { pharm: [30, 27, 12, 5], perio: [22, 15, 9, 6] } }); });
    await p.waitForFunction(() => window.game.save.far('a:honest') === 2); await p.click('#dp-goals'); await phase(p, 'board'); await p.click('#dp-side2'); assert.match(await leaf('sure'), /you’re right 86% of the time[\s\S]*52%[\s\S]*By subject/); await look('sure-enough'); await p.keyboard.press('Escape'); await phase(p, 'home');
    await p.click('#dp-tonight'); await phase(p, 'title'); assert.match(await p.innerText('.dp-sheet'), /Good to see you/); await look('back'); await p.click('#dp-down'); await p.waitForFunction(() => window.game.night); assert.equal(await get(() => window.game.night.gentle), true);
    assert.deepEqual(bad, [], `board at ${at}`); console.log(`${at}: the notice board by tap and by key, a job paid and one swapped, ${total} milestones, seven pages of the almanac, and a gentle first night back`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-board-${width}.png`) }).catch(() => {}); console.error(at, 'board', bad, errors); throw e; } finally { await ctx.close(); }
}

/* no WebGL: it says so, and the way back works */
async function noWebGL(browser) {
  const { ctx, p } = await open(browser, { width: 390, height: 844, before: () => { const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return /webgl/.test(k) ? null : get.call(this, k, ...a); }; } });
  try { await p.goto(GAME); await phase(p, 'stuck'); if (shots) await p.screenshot({ path: path.join(shots, 'no-webgl.png') }); await p.click('.dp-game #dp-load [data-back]'); await p.waitForSelector('[data-game="deep-pocket"]'); console.log('no WebGL: it says so and goes back to the arcade'); } finally { await ctx.close(); }
}

/* a sound file of the right length with next to nothing in it: a click where the player looks for one, then a hum */
function hum(seconds) {
  const n = Math.round(seconds * 8000), b = Buffer.alloc(44 + n, 128); b.write('RIFF', 0); b.writeUInt32LE(36 + n, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(8000, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(n, 40);
  for (let i = 0; i < n; i++) b[44 + i] = 128 + Math.round(6 * Math.sin(i / 6)); const c = 44 + Math.round(SOUND.click * 8000); b[c] = 250; b[c + 1] = 10; return b;
}
/* the sound, with made-up files: what's asked for, when, and what plays where. Nobody listens here; tools/pocket/music/ measures that */
async function sound(browser) {
  const size = { width: 320, height: 568 }, asked = [], ends = p => Math.max(...Object.values(SOUND.cues[p]).map(c => c.at(-2) + c.at(-1))) + .2, files = {}; let broken = '';
  const sounds = (route, f) => { const name = f.split('.')[0]; assert.equal(f, `${name}.${SOUND.files[name][0]}.mp3`); asked.push(name); if (broken && name.startsWith(broken)) return route.fulfill({ status: 404 }); return route.fulfill({ body: files[name] || (files[name] = hum(SOUND.cues[name] ? ends(name) : SOUND.airs[name] ? SOUND.airs[name].seconds + .6 : SOUND.songs[name.split('-')[0]].seconds + 2)), contentType: 'audio/wav' }); };
  const { ctx, p, errors, events } = await open(browser, { ...size, sounds, before: () => { window.DP_SOUND = '/sounds/'; } }), { answer } = hands(p, events, async () => {});
  const now = () => p.evaluate(() => { const { node, ac, ...s } = window.game.sound.state; return s; }), until = (what, f, ...a) => p.waitForFunction(f, a, { timeout: 15000 }).catch(async () => { throw new Error(`${what}: ${JSON.stringify(await now())}`); }), start = async () => { await phase(p, 'title'); await p.evaluate(() => window.game.world.setSpeed(8)); await p.waitForTimeout(400); };
  try {
    // quietly: nothing is downloaded, and it isn't asked twice
    await p.goto(GAME); await start(); await settled(p); assert.deepEqual(await wrong(p), []); if (shots) await p.screenshot({ path: path.join(shots, 'sound-title.png') });
    await p.click('#dp-hush'); await phase(p, 'question'); assert.deepEqual(asked, [], 'nothing is downloaded with sound off'); assert.equal(await p.getAttribute('#dp-mute', 'aria-pressed'), 'false');
    await p.reload(); await phase(p, 'title'); assert.equal(await p.locator('#dp-hush').count(), 0, 'asked once'); await start(); await p.click('#dp-carry'); await phase(p, 'question'); assert.equal((await now()).ctx, null);
    // the speaker turns it on where you are: the region's song, with its tune out of the way of the question
    await p.click('#dp-mute'); await until('it plays', () => { const s = window.game.sound.state; return s.ctx === 'running' && s.song === 'gumwood' && s.now && s.now.on.includes('fight') && s.air === 'gumwood' && s.packs.length === 2; }); assert.equal((await now()).asking, true); assert.equal(asked[0], 'fx', 'what a tap needs comes first'); assert.ok(!asked.some(f => /spark|theme|boss|rain|wind|birds|crickets/.test(f)), 'only what is playing');
    await answer(true, true, true); const s = await now(); assert.deepEqual([s.asking, s.streak, s.heat], [false, 1, 1]); assert.ok(s.voices.length <= 12);
    // off again: it all stops, and stays stopped
    await p.click('#dp-mute'); await until('it stops', () => window.game.sound.state.ctx === 'suspended' && !window.game.sound.state.now); const n = asked.length; await p.waitForTimeout(700); assert.equal(asked.length, n);
    // how loud each is, kept
    const says = async (what, re) => { await p.click('#dp-helpBtn'); await until(what, ([re]) => new RegExp(re).test(document.querySelector('#dp-doing').textContent), re); await p.click('#dp-helpClose'); }; await says('the help says it is off', '^Sound is off'); await p.click('#dp-mute'); await says('and that it plays', '^Sound is playing'); await p.click('#dp-helpBtn'); await p.locator('#dp-music').scrollIntoViewIfNeeded(); await p.locator('#dp-music').fill('40'); await p.locator('#dp-effects').fill('0'); if (shots) await p.screenshot({ path: path.join(shots, 'sound-mix.png') }); await p.click('#dp-helpClose'); await p.reload(); await start(); assert.deepEqual(await p.evaluate(() => [window.game.save.volume('music'), window.game.save.volume('effects'), document.querySelector('#dp-music').value]), [.4, 0, '40']);
    // music that never comes: the game goes on
    broken = 'gumwood'; await p.click('#dp-carry'); await phase(p, 'verdict', 'play', 'question', 'act'); await until('the effects still play', () => window.game.sound.state.packs.length === 2); assert.equal((await now()).now, null);
    // at the practice, what is outside is heard: a wet spring morning, which clears up; then a summer night
    broken = ''; const sky = w => p.evaluate(w => { window.DP_WHEN = w; }, w), heard = (what, f) => until(what, f); assert.deepEqual((await now()).outside, {}, 'no weather down in the burrow');
    await p.addInitScript(() => { window.DP_WHEN = { day: '2027-04-22', hour: 10, weather: { rain: 1, wind: .6 } }; localStorage.setItem('boards-pocket-v1', JSON.stringify({ v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 3 } }, bought: { 'steri:1': 200 }, best: { level: 4, 'story:gumwood': 1, 'told:gumwood:1:after': 1, 'seen:room': 1 }, last: { sound: { at: Date.now(), v: true } }, clinic: { rooms: {} } })); }); asked.length = 0; await p.reload(); await phase(p, 'home'); await p.mouse.click(160, 200); await heard('rain and wind', () => { const s = window.game.sound.state; return s.air === 'practice' && s.outside.rain === 1 && s.outside.wind && !s.outside.birds; }); assert.ok(!asked.includes('air-birds') && !asked.includes('air-crickets'), 'only what there is to hear');
    await sky({ day: '2027-04-22', hour: 10, weather: { rain: 0, wind: .6 } }); await heard('birds after the rain', () => { const s = window.game.sound.state.outside; return s.birds > .5 && !s.rain; }); await sky({ day: '2027-07-15', hour: 23, weather: { rain: 0, wind: .6 } }); await heard('crickets at night', () => { const s = window.game.sound.state.outside; return s.crickets > .9 && !s.birds; });
    if (await p.getAttribute('#dp-mute', 'aria-pressed') === 'true') { await p.click('#dp-mute'); await heard('off', () => { const s = window.game.sound.state; return !s.air && !Object.keys(s.outside).length; }); }
    assert.deepEqual(errors, []); await p.evaluate(() => window.game.close()); assert.equal((await now()).ctx, null); console.log('sound: asked once, silent until then, and the right song in the right place');
  } finally { await ctx.close(); }
}

const arg = k => process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : null, SIZES = [{ width: 1366, height: 768 }, { width: 844, height: 390 }, { width: 390, height: 844 }, { width: 320, height: 568, still: true, dark: true }];      // --only and --size: one part, while working on it
(async () => {
  const browser = await guard.launch(chromium, { executablePath: process.env.CHROMIUM_PATH, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const jobs = [...SIZES.filter(s => s.width !== 844).map(s => ['walk', s.width, () => walk(browser, s)]), ...SIZES.map(s => ['stops', s.width, () => stops(browser, s)]), ...SIZES.map(s => ['visits', s.width, () => visits(browser, s)]), ...SIZES.map(s => ['home', s.width, () => home(browser, s)]), ...SIZES.map(s => ['decor', s.width, () => decor(browser, s)]), ...SIZES.map(s => ['people', s.width, () => people(browser, s)]), ...SIZES.map(s => ['packing', s.width, () => packing(browser, s)]), ...SIZES.map(s => ['story', s.width, () => story(browser, s)]), ...SIZES.map(s => ['board', s.width, () => board(browser, s)]), ...SIZES.map(s => ['place', s.width, () => place(browser, s)]), ...SIZES.map(s => ['rooms', s.width, () => rooms(browser, s)]), ['longest', 320, () => longest(browser)], ['noWebGL', 390, () => noWebGL(browser)], ['quick', 390, () => quick(browser)], ['sound', 320, () => sound(browser)]].filter(([k, w]) => (!arg('--only') || k === arg('--only')) && (!arg('--size') || w === +arg('--size')));
  // three or so at a time: each draws its scene without a graphics card
  let bad = 0; const line = async () => { while (jobs.length) { const [k, w, job] = jobs.shift(), t = Date.now(); try { await job(); console.log(`  ${k} ${w}: ${Math.round((Date.now() - t) / 1000)} s`); } catch (e) { bad++; console.error(`${k} ${w} failed:`, e); } } };
  try { await Promise.all([line(), line(), line(), line()]); if (bad) process.exitCode = 1; } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
