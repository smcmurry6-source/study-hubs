// Plays Crown Harbor in the real boards hub, behind the CI guard: the title, the film and the first day, picked up again at every step; whole nights to the pay at three sizes at once, with reloads in
// the middle that carry on from the same moment, how Marlo's story ends, the practice, and Today's set shared with the Question Bank; every kind of stop
// opened from a save at four sizes, checked for anything off the screen or covered, and left and picked up again; two patients by
// day at the same sizes, from the sofa to the goodbye, with nothing said or recorded until the last question; the screen it opens on,
// the practice, looked around by hand and by key, in every season; its rooms: a plot tapped and built, one made better, a book read for the night, and a charm kept;
// what patients left, moved by hand and by key and still there after a reload; the catalog, with a sofa bought, a rug under it, a wallpaper and a floor; somebody hired, and everyone who works there by day and by night; the newspaper, what answers a tap on the way down, the wrapper and the postcard; the longest
// question in the bank and one half as long again, both timed blocks, opening it ten times, a browser with no WebGL, and the sound: on by default,
// nothing downloaded without it, the right song in the right place, and files that never come. The music's own night is in game-music.js.
//   node tools/ci/game-play.js [--shots <dir>] [--only entrance|opening|ending|finale|after|walk|home|place|decor|people|rides|packing|story|region|board|settings|classmates|rooms|stops|tips|trades|visits|longest|quick|noWebGL|sound] [--size 1366|844|390|320] [--region echo, with region or ending; or fight, down or home, with tips] [--part 1/11, every eleventh one of them, from the first: CI plays the eleven at once]
'use strict';
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const guard = require('./no-leaks.js');
const root = path.resolve(__dirname, '../..'), base = 'http://127.0.0.1/hubs/boards/', GAME = base + '#harbor/play';
const shots = process.argv.includes('--shots') && process.argv[process.argv.indexOf('--shots') + 1];
require('../../src/boards/pocket/regions/gumwood.js'); require('../../src/boards/pocket/regions/enamel.js'); require('../../src/boards/pocket/regions/canals.js'); require('../../src/boards/pocket/regions/bridgeworks.js'); require('../../src/boards/pocket/regions/papilla.js'); require('../../src/boards/pocket/regions/echo.js'); require('../../src/boards/pocket/regions/redline.js'); require('../../src/boards/pocket/regions/fair.js');
const CODAS = Object.values(require('../../src/boards/pocket/rules/finale.js').SEASONAL);
const ORDER = ['home1', 'mat', 'home2', 'seat', 'last', 'home3', ...Object.keys(require('../../src/boards/pocket/rules/finale.js').LATER)];      // the end of the story, in its order
const src = '../../src/boards/pocket/', F = require(src + 'rules/fight.js'), N = require(src + 'rules/night.js'), tonight = require(src + 'rules/tonight.js'), queue = require(src + 'learn/queue.js'), memory = require(src + 'rules/memory.js'), player = require('../pocket/player.js'), { DEF } = require(src + 'data/instruments.js'), { LESSONS } = require(src + 'data/lessons.js'), HARBOR = require(src + 'data/decor.js').harbor, SOUND = require(src + 'sound/list.json'), { FIX, ASKS } = require(src + 'data/firstday.js'), { BEATS: OPENING } = require(src + 'world/film.js'), ENDINGS = require(src + 'world/ending.js');
const { GERMS, PARTS } = require(src + 'data/germs.js'), { opened } = require(src + 'data/regions.js'), { ROOM } = require(src + 'world/plan.js'), { practice } = require(src + 'data/notice.js'), NOTICE = { practice };
/* Enamel Heights' story is over with too, for a part that wants a night in Gumwood with none of its own: they take turns then, by how many nights there have been */
const PAST = Object.fromEntries(['enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair'].flatMap(r => [[`story:${r}`, 3], ...[1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))]).concat([...ORDER, 'wait1'].map(k => [k, 1])));      // and all of the finale
const bank = new Map(require('../../hubs/boards/content/questions.json').map(q => [q.id, q]));

async function open(browser, { width, height, still, dark, before, sounds, guide, touch }) {
  const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', colorScheme: dark ? 'dark' : 'light', reducedMotion: still ? 'reduce' : 'no-preference', hasTouch: !!touch });
  await guard(ctx); if (ctx.routeWebSocket) await ctx.routeWebSocket(/.*/, ws => ws.close());
  await ctx.route('**/*', route => {
    const u = new URL(route.request().url()); if (u.hostname !== '127.0.0.1') return route.fulfill({ json: [] });
    if (sounds && u.pathname.startsWith('/sounds/')) return sounds(route, u.pathname.slice(8));
    const file = path.join(root, u.pathname, u.pathname.endsWith('/') ? 'index.html' : '');
    return fs.existsSync(file) ? route.fulfill({ path: file }) : route.fulfill({ status: 404 });
  });
  const p = await ctx.newPage(), errors = [], events = [];
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (/webgl context|whole game scrolled/i.test(m.text())) errors.push(m.text()); });
  p.setDefaultTimeout(60000);      // a minute, for a click or a wait of any kind: a crowded CI machine draws two or three pictures a second, and 20 s ran out on it (BUG-222). A real hang still fails, and says where
  await p.exposeFunction('observeAnswer', a => { events.push(a); });
  await p.addInitScript(() => {
    localStorage.setItem('sh_pref_celebrate', 'off'); localStorage.setItem('sh_pref_pet', 'off');
    const now = performance.now.bind(performance); window.readingTime = 0; performance.now = () => now() + window.readingTime;   // reading without waiting
    document.addEventListener('boards:answered', e => window.observeAnswer(e.detail));
    window.lastTaps = []; for (const t of ['pointerdown', 'pointerup', 'click']) addEventListener(t, e => { if (e.isTrusted) window.lastTaps = [...window.lastTaps.slice(-8), `${t} ${e.target.id || e.target.tagName} ${Math.round(e.timeStamp)}`]; }, true);
    document.addEventListener('scroll', e => { if (e.target.classList && e.target.classList.contains('dp-game')) console.error('the whole game scrolled'); }, true);      // a sheet finding its row takes nothing else with it
    // the game as it's made, so the test can read the fight, speed the scene up, or hand it another bank
    let made; Object.defineProperty(window, 'BoardsPocket', { get: () => made && ((r, e, u) => window.game = made(r, window.onlyThese ? { ...e, questions: window.onlyThese(e.questions) } : e, u)), set: f => { made = f; } });
  });
  // A floor tap must miss interactive props, including ones hidden from the keyboard by the toolbar.
  await p.addInitScript(points => {
    window.floorTap = W => {
      const centers = points.map(at => W.onPage(at)), [a,b] = W.onPage([0,0,0]), [c,d] = W.onPage([10,0,0]);
      const clearance = Math.max(9, Math.hypot(c-a,d-b) * .55) + 3;
      return (x,y) => !W.who(x,y) && centers.every(([u,v]) => Math.hypot(u-x,v-y) > clearance);
    };
  }, NOTICE.practice.filter(o => o.room).map(({ room, at: [x,y,z] }) => [ROOM[room].x+x,y,ROOM[room].z+z]));
  if (!guide) await p.addInitScript(() => localStorage.setItem('boards-pocket-tips', '0'));      // the guide has a part of its own (tips): everywhere else a new thing is the one line on its sheet
  if (before) await p.addInitScript(before);
  await p.addInitScript(() => { if (!window.keepTitle) setInterval(() => { const b = document.querySelector('#dp-continue'); if (b) { b.click(); } const r = document.querySelector('.dpl.is-trip'); if (r && !window.wholeRide) r.click(); const o = document.querySelector('.dpw'); if (o && !window.wholeRide) o.click(); }, 60); });      // past the title, which have their own test (opening), and a ride is clicked along, as anyone in a hurry does, but where it's the thing being tested (rides, packing)
  await p.clock.setFixedTime(new Date(2026, 11, 23, 18, 15));
  return { ctx, p, errors, events };
}
/* a new practice, the quick way: no film, no first day, and home before the first night. Then its sheet */
async function anew(p, loud = false) {
  await p.waitForSelector('#dp-new'); if (!loud && await p.getAttribute('#dp-mute', 'aria-pressed') === 'true') await p.click('#dp-mute'); await p.click('#dp-new'); await p.click('#dp-skip'); await p.click('#dp-know', { timeout: 30000 }); await p.click('#dp-around'); await phase(p, 'home'); await p.click('#dp-tonight'); await phase(p, 'title');
}
const phase = (p, ...want) => p.waitForFunction(w => window.game && w.includes(window.game.phase), want, { timeout: 60000 }).catch(async e => {      // and where it is instead, or that the page doesn't answer at all
  const more = ` It wanted ${want.join(' or ')}: ${await Promise.race([p.evaluate(() => `it’s at ${window.game ? window.game.phase : 'no game yet: ' + location.hash + ' ' + ((document.querySelector('.dp-stage') || document.body).innerText || '').slice(0, 120)}`), new Promise(r => setTimeout(r, 5000, 'the page doesn’t answer'))]).catch(x => x.message)}`; e.stack = e.stack.replace(e.message, e.message + more); throw e;
});      // a minute, not 20 s: a crowded CI machine can be fifteen times slower than this one, and a ride is a lot to draw (BUG-222)
/* setting off for the next stop: the map, the walk, whoever's there dropping in and saying so. About 7 seconds, and 17 at the 3 pictures a second a busy runner draws */
const arrive = p => p.waitForFunction(() => window.game && window.game.phase === 'question', null, { timeout: 60000 });
/* the camera has stopped, however slow the machine: the same place twice, a fifth of a second apart */
const parked = async (p, id) => { const at = () => p.evaluate(id => { const o = window.game.world.over(id).page; return `${Math.round(o.x * 4)},${Math.round(o.y * 4)}`; }, id); await p.waitForTimeout(400); for (let i = 0, was = ''; i < 60; i++) { const now = await at(); if (now === was) return; was = now; await p.waitForTimeout(200); } throw new Error(`the camera never stops at ${id}`); };

/* what slides in has slid in, however slow the machine (two animation frames, so one just added has started) */
// and until the glass that catches the end of a double click is gone (ui/page.js shield), and Timmy's headlamp has done its work and a night's end has settled (ui/oper.js, ui/pay.js), and a ride, or the boat in after a reload, has opened on it
const over = p => p.waitForFunction(() => { const g = document.querySelector('#dp-shield'); return (!g || g.hidden) && !document.querySelector('.dp-lit1, .dp-shrink, .dp-pays, .dpl'); }, null, { timeout: 60000 });
const settled = p => over(p).then(() => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))).then(() => Promise.race([new Promise(r => setTimeout(r, 15000)), Promise.all(document.getAnimations().filter(a => a.effect && a.effect.getComputedTiming().endTime !== Infinity).map(a => a.finished.catch(() => 0)))])).then(() => 0))).then(() => over(p));

/* what's on screen, whole and on top: null when it's fine. Everything outside a list that scrolls has to be in reach as it is */
const wrong = p => p.evaluate(() => {
  const out = [], stage = document.querySelector('#panel-arcade.dp-stage'), W = innerWidth, H = innerHeight; if (!stage) return ['no stage'];
  const r = stage.getBoundingClientRect(); if (r.top || r.left || r.width !== W || r.height !== H) out.push('the stage is not the whole screen');
  const v = stage.querySelector('canvas'); if (v.clientWidth !== W || v.clientHeight !== H || v.height !== Math.round(H * devicePixelRatio)) out.push(`the scene is ${v.clientWidth} by ${v.clientHeight}`);
  if (document.documentElement.scrollWidth > W) out.push('the page scrolls sideways');
  const dialog = document.querySelector('.dp-game dialog[open]');
  stage.querySelectorAll('button,#dp-panel,.dp-bar,#dp-intent,.dp-tag').forEach(b => {
    const q = b.getBoundingClientRect(), box = b.closest('.dp-body,.dp-side,dialog,.dp-lots,.dp-tray,.dp-sets,.dp-rope,.dp-hold1,.dk-main,.dk-says,.dk-sets'), name = b.id || b.getAttribute('aria-label') || b.className; if (!q.width || b.closest('dialog:not([open])')) return;
    if (!b.closest('.dp-lots,.dp-tray,.dp-sets,.dp-rope,.dk-sets,.dk-sheet,.dk-cards') && (q.left < -1 || q.right > W + 1) || (!box && (q.top < -1 || q.bottom > H + 1))) out.push(`${name} is off the screen`);
    // a button that's pointed out brightens where it is: one that hops, or whose ring grows, shears against what's next to it
    b.getAnimations().filter(a => a.effect.getComputedTiming().endTime === Infinity).forEach(a => { const was = a.currentTime, d = a.effect.getTiming().duration, seen = new Set([0, .3, .5, .7].map(k => { a.currentTime = k * d; const r = b.getBoundingClientRect(), s = getComputedStyle(b); return [r.left, r.top, r.width, r.height, s.outlineWidth, s.outlineOffset, s.boxShadow.replace(/rgba?\([^)]*\)/g, '')].join(' '); })); a.currentTime = was; if (seen.size > 1) out.push(`${name} moves while it’s pointed out`); });
    if (b.tagName !== 'BUTTON') return; const count = b.matches('#dp-home button,.dp-slots button') && b.querySelector('i'); if (count) count.hidden = true; const over = b.scrollWidth > b.clientWidth + 2; if (count) count.hidden = false; /* how many are waiting hangs over the corner */ if (over && !b.matches('.dp-stop,.dp-hot1,.dk-badge')) out.push(`${name} is wider than its box`);
    if (Math.min(q.width, q.height) < 43.5 && !b.closest('.qcard') && !b.matches('.dp-face')) out.push(`${name} is ${Math.round(q.width)} by ${Math.round(q.height)}`);
    if (box || dialog || getComputedStyle(b).pointerEvents === 'none' || getComputedStyle(b).visibility === 'hidden') return; const top = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (!b.contains(top)) out.push(`${name} is under ${top && (top.id || top.className)}`);
  });
  const now = stage.querySelector('#dp-now').getBoundingClientRect(); if (now.width) stage.querySelectorAll('.dp-tools button,#dp-tools button').forEach(b => { const q = b.getBoundingClientRect(); if (q.width && q.left < now.right + 3 && q.top < now.bottom && q.bottom > now.top) out.push(`the day and the money run under ${b.id}`); });
  const body = document.querySelector('.dp-game :is(.dp-body,.dp-hold1:not([hidden]))'); if (body && body.scrollWidth > body.clientWidth + 1) out.push('the sheet scrolls sideways');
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
    await p.waitForFunction(() => !['load', 'act', 'title'].includes(window.game.phase)); /* title: he's still on his way in (ui/oper.js go) */ const s = await state(p), at = s.phase, moved = () => p.waitForFunction(was => window.game.phase !== was, at), stop = s.night && s.night.stage;
    if (at === 'question') { await check(stop === 'encounter' ? 'riddle' : 'question'); await answer(n % 3 > 0, right(n), n % 2 === 0); return true; }
    if (at === 'verdict') { await check('verdict'); await p.locator('#dp-panel .dp-go').click(); await p.waitForFunction(() => window.game.phase !== 'verdict'); return true; }
    if (at === 'play') { await check(s.night.fight.foes.filter(f => !f.down).length > 1 ? 'cards-many' : 'cards'); await cards(); return true; }
    if (at === 'talk') { await check('talk'); await p.waitForTimeout(400); if (n % 2) await p.click('#dp-skipTalk'); else for (let i = 0; i < 8 && await p.evaluate(() => window.game.phase === 'talk'); i++) await p.keyboard.press('Enter'); await moved(); return true; }
    await check(at); const big = p.locator('#dp-panel .dp-big:not(:disabled)');
    if (at === 'path') { await p.locator(`[data-stop="${s.night.at + 1}"]`).click(); await p.locator('#dp-goThere').dblclick({ delay: 1 }).catch(() => {}); await moved(); }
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

    await p.goto(GAME); await anew(p); await fast(); await check('door');
    await p.click('#dp-gear'); await p.waitForSelector('#dp-settings[open]'); await check('settings'); await p.click('#dp-set1'); await check('how to play'); await p.keyboard.press('Escape'); await p.waitForSelector('#dp-settings', { state: 'detached' });
    await p.click('#dp-down'); await phase(p, 'question'); await check('question'); await answer(true, false, true); await check('missed'); const missed = events[0].qid;
    await p.click('#dp-fight'); await phase(p, 'play'); await check('first-cards');
    for (const [b, close] of [['bagBtn', 'bagClose'], ['aboutBtn', 'aboutClose']]) { await p.click('#dp-' + b); await check(b); await p.click('#dp-' + close); }
    await p.keyboard.press('Escape'); await p.waitForSelector('#dp-leave[open]'); await check('leave'); await p.click('#dp-stay');
    // the page goes away in the middle of a fight: the pay and the answers stand, once, and the fight goes on from the same moment
    const again = async name => { const was = await state(p), n = events.length; await p.reload(); await fast(); await p.waitForSelector('#dp-carry'); if (name) await check(name); assert.equal(await p.evaluate(() => window.game.save.money), was.money, 'the pay so far is kept'); await p.click('#dp-carry'); await phase(p, was.q ? 'question' : 'play'); assert.deepEqual(await state(p), was, 'the same moment'); assert.equal(events.length, n); };
    await again('waiting'); await p.keyboard.press('e'); await phase(p, 'question'); await again(); await answer(false, true, false); assert.equal((await state(p)).money, 25);
    await p.click('#dp-fight'); await phase(p, 'play'); await p.keyboard.press('1'); await again(); assert.equal(events.length, 2);
    // leaving by the button keeps it too, and it can be ended
    await p.click('#dp-exit'); await p.click('#dp-leave [data-back]'); await p.waitForSelector('[data-game="deep-pocket"]'); await p.click('[data-game="deep-pocket"]'); await p.waitForSelector('#dp-give'); await p.waitForTimeout(400); await p.dblclick('#dp-give'); assert.ok(await p.isVisible('#dp-carry'), 'a double click doesn’t end a night'); await p.waitForTimeout(800); await p.click('#dp-give'); await p.waitForSelector('#dp-down'); assert.equal(await p.evaluate(() => window.game.save.money), 25);
    const had = await p.evaluate(ids => ids.map(i => JSON.parse(localStorage['boards-state-v1']).seen[i].n), events.map(e => e.qid)); assert.deepEqual(had, [1, 1]);
    // nights to the end, until Today's set is done
    let wins = 0, played = 0, told = 0; for (let g = 0; g < 5; g++) {
      if (await p.evaluate(() => window.game.phase === 'home')) { await check('home'); await p.click('#dp-tonight'); } await phase(p, 'title'); await fast();
      const was = await p.evaluate(() => ({ money: window.game.save.money, wins: window.game.save.wins })); await p.waitForTimeout(400); await p.click('#dp-down'); await night(n => n !== 2); played++; await check('pay');
      const e = await p.evaluate(() => ({ won: window.game.ended.won, total: window.game.ended.pay.total, money: window.game.save.money, wins: window.game.save.wins, left: window.game.save.tonight })); assert.equal(e.money, was.money + e.total, 'the night is paid once'); assert.equal(e.wins, was.wins + (e.won ? 1 : 0)); assert.equal(e.left, null, 'a finished night is gone from the save'); if (e.won) wins++;
      await p.waitForTimeout(400); await p.locator('#dp-panel .dp-go').click(); await phase(p, 'home', 'talk', 'opening'); const days = async () => { if (g) return; await p.waitForSelector('.dp-day'); await check('days'); await p.click('#dp-next'); await phase(p, 'home'); assert.equal(await p.locator('#dp-build.dp-lit').count(), 1, 'what a day is, once, and where to build'); };
      // the end of the night's story: closing the game on it tells it again, once
      if (await p.evaluate(() => window.game.phase === 'talk')) { await check('talk-after'); if (!told++) { await p.reload(); await phase(p, 'talk'); } await p.waitForTimeout(400); await p.click('#dp-skipTalk'); if (g) await phase(p, 'home'); await days(); await fast(); } else await days();
      await check('home'); await p.click('#dp-build'); await phase(p, 'rooms'); await check('rooms');
      const room = p.locator('#dp-doBuild:not(:disabled)'); if (await room.count()) { const was = await p.evaluate(() => JSON.stringify(window.game.save.levels)); await p.waitForTimeout(400); await room.click(); await p.waitForFunction(was => JSON.stringify(window.game.save.levels) !== was && window.game.phase === 'rooms', was); await check('built'); }
      await p.waitForTimeout(400); await p.click('#dp-toPrac'); await phase(p, 'home');
      if ((await set()).done && wins && looked.has('path')) break;
    }
    assert.ok(wins, 'a night is won'); assert.ok(looked.has('path') && looked.has('pick'), 'a night with a path was played'); assert.ok(looked.has('talk'), 'Marlo came by');
    const today = await set(); assert.equal(today.done, true, 'Today’s set is done in the game'); assert.ok(!events.some(e => e.qid === first), 'the one answered in the bank is not asked again');
    today.items.forEach(i => assert.ok(i.id === first || events.some(e => e.qid === i.id)));
    assert.equal(await p.evaluate(() => Object.values(JSON.parse(localStorage['boards-state-v1']).seen).reduce((n, a) => n + a.n, 0)), events.length + 1, 'the hub holds every answer once');
    // closing gives the hub back, and ten more openings leave one scene, never ten (window.game is the last one's until the next is made, and the hub's own opening plays first: wait for the new stage)
    for (let i = 0; i < 10; i++) { await p.click('#dp-exit'); await p.waitForSelector('[data-game="deep-pocket"]'); assert.equal(await p.locator('.dp-game,.dp-stage').count(), 0); await p.click('[data-game="deep-pocket"]'); await p.waitForSelector('.dp-stage', { state: 'attached' }); if (i % 3) await phase(p, 'home'); }
    await phase(p, 'home'); await p.waitForSelector('.dpl', { state: 'detached' }); await p.waitForSelector('.dp-veil', { state: 'detached' }); assert.deepEqual(await p.locator('.dp-game canvas').evaluateAll(l => l.map(c => `${c.parentNode.id}.${c.parentNode.className}`)).then(l => l.length > 1 ? l : []), [], 'one scene'); assert.equal(await p.locator('.dp-game canvas').count(), 1); assert.deepEqual(errors, []); await p.click('#dp-exit');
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
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]');
    for (const [name, night] of Object.entries(all)) {
      const v = tonight.pack({ night, q: queue.start(), asked: null, given: N.soFar(night).total, missed: [] }); assert.ok(tonight.unpack(v), `${name} can be picked up`);
      const best = { level: 9, 'story:gumwood': 3 }; if (name !== 'path' && name !== 'peddler') for (const k in LESSONS) best['seen:' + k] = 1; if (name === 'full') delete best['seen:aim'];
      await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify({ v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 5000, fights: 12, wins: 8 } }, bought: { 'steri:1': 200 }, best, last: { night: { at: 1, v } }, clinic: { rooms: {} } })); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {});
      const carry = async () => { await phase(p, 'title'); await p.evaluate(() => window.game.world.setSpeed(8)); await p.waitForSelector('#dp-carry'); await p.waitForTimeout(400);
        // the germs' tags are in their places as they appear, not once the scene is next drawn, which a slow machine puts off
        await p.evaluate(() => {
          window.piled = 0;
          // A boss can be above a minion. Check actual rectangles in both axes, including
          // four pixels of clearance for the target border. Left edges alone miss wide tags.
          new MutationObserver(() => {
            const tags = [...document.querySelectorAll('.dp-tag')].map(b => b.getBoundingClientRect()).filter(r => r.width);
            const close = (a, b) => a.left < b.right + 4 && b.left < a.right + 4 && a.top < b.bottom + 4 && b.top < a.bottom + 4;
            if (tags.some((a, i) => tags.slice(i + 1).some(b => close(a, b)))) window.piled++;
          }).observe(document.querySelector('#dp-tags'), { childList: true });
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
        assert.equal(await p.innerText('#dp-hint'), LESSONS.aim.text, 'the first time there’s more than one, how to pick between them');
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

/* everything someone on the way down can offer, taken: what came of it is said, at the top of the path or on the sheet it leads to, and it's what the rules did (Sam, 2026-12-30: "I dont understand what you get") */
async function trades(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark }), at = `${width}px`, bad = [];
  const met = (() => { for (let seed = 1; seed < 4000; seed++) { const n = N.create({ seed, region: 'gumwood', story: 0 }); for (let k = 0; k < 40 && n.stage !== 'over'; k++) {
    if (n.stage === 'encounter' && n.at < n.path.stops.length - 3 && n.bag.length > 6) return n;
    if (n.stage === 'path') { const w = N.ways(n), st = n.path.stops[n.at + 1]; N.go(n, w.find(i => st[i].kind === 'encounter') ?? w[0]); } else if (n.stage === 'fight') { n.fight.over = 'win'; N.settle(n); } else if (n.stage === 'pick') N.take(n, null); else if (n.stage === 'charm') N.wear(n, null); else if (n.stage === 'camp') N.camp(n, 'rest'); else N.leave(n); } } })();
  const name = c => { const d = DEF[c.id][c.up ? 1 : 0].name; assert.ok(d); return d; };
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]');
    for (const [what, scene, id, hp, says] of [
      ['money', 'fairy', 'tip', 40, n => `You got $40. That makes $${N.money(n)} so far tonight.`], ['a rest', 'fairy', 'rest', 40, () => 'You got 12 health back.'], ['a rest at full health', 'picker', 'rest', 0, () => 'Timmy was at full health already.'],
      ['a lighter bag', 'picker', 'drawer', 40, (n, was) => `You left this behind: ${name(was.bag.find(c => !n.bag.some(x => x.u === c.u)))}. Your other ${n.bag.length} turn up more often tonight.`], ['a polish', 'fairy', 'polish', 40, n => `Better for the rest of tonight: ${name(n.bag.find(c => c.up))}.`],
      ['a bargain', 'fairy', 'bargain', 40, null], ['a swap', 'picker', 'swap', 40, null]]) {
      const night = JSON.parse(JSON.stringify(met)); night.meeting = { scene, from: [id], asked: null }; night.met = [scene]; night.hp = hp || night.max; night.earned.tips += 60; night.bag.forEach(c => { c.up = 0; }); const best = { level: 9, 'story:gumwood': 3 }; for (const k in LESSONS) best['seen:' + k] = 1;
      const v = tonight.pack({ night, q: queue.start(), asked: null, given: N.soFar(night).total, missed: [] });
      await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify({ v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 5000, fights: 12, wins: 8 } }, bought: { 'steri:1': 200 }, best, last: { night: { at: 1, v } }, clinic: { rooms: {} } })); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {});
      await phase(p, 'title'); await p.waitForFunction(() => window.BoardsPocketMore); await p.evaluate(() => window.game.world.setSpeed(8)); await p.waitForSelector('#dp-carry'); await p.waitForTimeout(400); await p.click('#dp-carry'); await phase(p, 'encounter'); await settled(p);
      if (shots) await p.screenshot({ path: path.join(shots, `trade-${what.replace(/ /g, '-')}-${width}.png`) }); bad.push(...(await wrong(p)).map(w => `${what}: ${w}`)); assert.equal(await p.locator('#dp-panel .dp-big').count(), 1);
      assert.equal(/full health already/.test(await p.innerText('#dp-panel .dp-big')), id === 'rest' && !hp, `${what}: a rest nobody needs says so`);
      await p.locator('#dp-panel .dp-big').click(); if (['drawer', 'polish', 'swap'].includes(id)) { await p.locator('.dp-slot').first().click(); await p.click('#dp-slotGo'); }
      await phase(p, says ? 'path' : id === 'bargain' ? 'charm' : 'pick'); await settled(p); const now = (await state(p)).night; if (shots) await p.screenshot({ path: path.join(shots, `gave-${what.replace(/ /g, '-')}-${width}.png`) }); bad.push(...(await wrong(p)).map(w => `after ${what}: ${w}`));
      if (says) { assert.ok(await p.evaluate(() => { const b = document.querySelector('.dp-mapbody').getBoundingClientRect(), s = document.querySelector('.dp-stop[aria-pressed=true]').getBoundingClientRect(), g = document.querySelector('#dp-gave').getBoundingClientRect(); return s.bottom <= b.bottom && s.top >= g.bottom && g.top >= b.top - 1; }), `${what}: the line and the next stop are both in view`); const line = await p.innerText('#dp-gave');  assert.ok(!/undefined|NaN/.test(line), line); assert.ok(line.includes(says(now, night)), `${what}: “${line}”`); await p.locator('#dp-goThere').click(); await p.waitForFunction(() => window.game.phase !== 'path'); } else { assert.equal(await p.locator('#dp-gave').count(), 0); assert.equal(await p.locator('#dp-panel .dp-big').count(), id === 'bargain' ? 2 : 3, `${what}: as many to pick from as it said`); }
    }
    assert.deepEqual(bad, [], `trades at ${at}`); assert.deepEqual(errors, []); console.log(`${at}: every trade says what came of it`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-trades-${width}.png`) }).catch(() => {}); console.error(at, 'trades', errors); throw e; } finally { await ctx.close(); }
}

/* the practice by day: a visit that goes well, with the page closed in the middle and at the end, and one that doesn't */
async function visits(browser, { width, height, still, dark }) {
  const { ctx, p, errors, events } = await open(browser, { width, height, still, dark }), at = `${width}px`, bad = [], looked = new Set();
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 3 } }, bought: { 'steri:1': 200 }, best: { level: 4, 'story:gumwood': 3, 'told:gumwood:3:after': 1, 'seen:room': 1, 'thanks:letter': 2, 'thanks:plant': 1, 'thanks:drawing': 3 }, last: {}, clinic: { rooms: {} } };
  const look = async name => { if (looked.has(name)) return; looked.add(name); await settled(p); if (shots) await p.screenshot({ path: path.join(shots, `day-${name}-${width}.png`) }); bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, []); };
  const money = () => p.evaluate(() => window.game.save.money), can = () => p.waitForFunction(() => document.querySelector('#dp-panel').style.pointerEvents !== 'none' && !document.querySelector('#dp-panel').hidden && !window.game.fresh /* Enter waits 50 ms longer than a tap */), hub = () => p.evaluate(() => JSON.parse(localStorage['boards-state-v1'] || '{}'));
  const ready = () => phase(p, 'home').then(() => p.click('#dp-see')).then(() => phase(p, 'waiting')).then(() => p.waitForSelector('.dp-someone img[src]')).then(() => p.evaluate(() => window.game.world.setSpeed(8))).then(can), again = async () => { await p.reload(); await ready(); };
  /* one question by day: nothing on the page says how it went, and nothing is recorded or paid */
  async function answer(right, sure, tap) {
    await phase(p, 'chart'); await can(); const { id, answer, choices } = await p.evaluate(() => window.game.question), n = events.length, was = await money(), pick = right ? answer : (answer + 1) % choices.length, b = p.locator(`#dp-panel [data-i="${pick}"]`); assert.ok(await p.isDisabled('#dp-sure'));
    if (tap === 'slow') { // the page stalls for half a second as the next sheet's put up, and the second tap lands as it comes back: it still isn't for that sheet (BUG-214)
      await b.click(); const s = await p.locator('#dp-sure').boundingBox(), xy = [s.x + s.width / 2, s.y + s.height / 2]; await p.evaluate(() => new MutationObserver((_, o) => { o.disconnect(); const t = performance.now(); while (performance.now() - t < 500); // Keep the simulated second tap inside the 350 ms guard even if the browser driver stalls.
        const clock = performance.now, after = clock();
        performance.now = () => Math.min(clock(), after + 60);
        window.resumeTapClock = () => { performance.now = clock; };
        window.stalled = 1; }).observe(document.querySelector('#dp-panel'), { childList: true }));
      await p.mouse.click(...xy); await p.waitForFunction(() => window.stalled && document.querySelector('#dp-round')); await p.waitForTimeout(60); const r = await p.locator('#dp-round').boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await p.evaluate(() => window.resumeTapClock()); await p.waitForTimeout(700);
    } else if (tap) { await b.click(); await p.locator(sure ? '#dp-sure' : '#dp-unsure').dblclick({ delay: 1 }).catch(() => {}); } else { await p.keyboard.press(String(1 + await b.evaluate(e => [...e.closest('.qc-choices').querySelectorAll('[data-i]')].indexOf(e)))); await p.keyboard.press(sure ? 's' : 'n'); await p.keyboard.press(sure ? 's' : 'n'); }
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
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {});
    await ready(); await look('waiting'); assert.equal(await p.locator('[data-call]').count(), 2); let n = await visit(k => k !== 1, { first: true });
    if (width === 390) { // the same visit in two tabs: whichever finishes it, it's recorded and paid once
      await p.locator('[data-call]').first().click(); await phase(p, 'meet'); await can(); await p.click('#dp-first'); await phase(p, 'chart'); const q = await p.evaluate(() => window.game.question), day = await p.evaluate(() => { const s = JSON.parse(localStorage['boards-pocket-v1']), v = s.last.chair.v, was = { m: window.game.save.money, v: JSON.stringify(s) }; s.last.day.v.seen.push(v.case); s.last.chair = { at: s.last.chair.at + 1, v: null }; s.last.day.at++; localStorage['boards-pocket-v1'] = JSON.stringify(s); return was; }), k = events.length;
      await can(); await p.click(`#dp-panel [data-i="${q.answer}"]`); await p.click('#dp-sure'); await phase(p, 'waiting'); assert.deepEqual([events.length, await money()], [k, day.m], 'finished in the other tab, so it’s over here too'); await can();
      // a visit with no box and one question, the way the tutorial's first patient will come in (DP-10b)
      const id = await p.evaluate(() => { const c = document.querySelector('[data-call]'); return c ? c.dataset.call : null; }); assert.equal(id, null); const one = q.id, had = await money(), m = events.length; await p.evaluate(id => window.game.day.seat({ v: 1, case: null, ask: [id], who: { seed: 'first', name: 'Marlo' }, picks: {}, end: null }), one);
      await phase(p, 'chart'); await look('alone'); assert.equal(await p.locator('#dp-side,#dp-boxBtn').count(), 0); assert.equal(await p.locator('#dp-panel h2').innerText(), 'Marlo'); const a = await answer(true, true, 'slow'); assert.ok(a.last, 'on its first page of Rounds'); await can(); await p.click('#dp-round'); await phase(p, 'bye'); await can(); await p.click('#dp-bye'); await phase(p, 'waiting'); await can(); assert.deepEqual([events.length, await money()], [m + 1, had + 85]);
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
  // Drags and zooms need a stable room coordinate. Only a tap needs bare floor.
  const find = (room, tap) => p.evaluate(({ room, tap }) => {
    const cv = document.querySelector('.dp-game canvas'), W = window.game.world, clear = window.floorTap(W);
    for (let y = 70; y < innerHeight; y += 6) for (let x = 6; x < innerWidth; x += 6) {
      if (document.elementFromPoint(x, y) === cv && [[0,0],[7,0],[-7,0],[0,7],[0,-7]].every(([a,b]) => W.spot(x+a,y+b) === room) && (!tap || clear(x,y))) return { x, y };
    }
    return null;
  }, { room, tap }), moved = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const steady = async (room, tap = false) => { let was = await find(room, tap), same = 0; for (let k = 0; k < 60; k++) { await p.waitForTimeout(150); const is = await find(room, tap); same = is && was && !moved(is, was) ? same + 1 : 0; if (same > 3) return is; was = is; } throw new Error(`${room} is not to be found, or never still`); };
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {});
    await phase(p, 'home'); await says('Summer day'); await p.evaluate(() => window.game.world.setSpeed(3)); assert.equal(await p.evaluate(() => window.game.save.far('season:summer')), 2027, 'summer is said hello to, once'); assert.equal(await p.innerText('#dp-now b'), '$700'); await look('summer');
    // its three ways on, each there and back, by tap and by Escape
    for (const [id, to] of [['tonight', 'title'], ['see', 'waiting'], ['build', 'rooms']]) { await p.click('#dp-' + id); await phase(p, to); assert.ok(!await p.isVisible('#dp-home')); await look(to); await p.waitForTimeout(400); if (id === 'see') await p.keyboard.press('Escape'); else await p.click('#dp-toPrac'); await phase(p, 'home'); assert.ok(await p.isVisible('#dp-home')); }
    for (const [i, to] of ['title', 'waiting', 'rooms', 'board'].entries()) {
      const key = String(i + 1);
      assert.equal(await p.locator('#dp-home button').nth(i).getAttribute('aria-keyshortcuts'), key);
      await p.keyboard.press(key); await phase(p, to); await p.keyboard.press('Escape'); await phase(p, 'home');
    }
    // a tap on a room opens what's in it; a drag, the arrow keys and the wheel look around, and are never a tap
    let a = await steady('steri', true); await p.mouse.click(a.x, a.y); await phase(p, 'rooms'); await p.waitForTimeout(400); await p.click('#dp-toPrac'); await phase(p, 'home'); a = await steady('wait', true); await p.mouse.click(a.x, a.y); await phase(p, 'waiting'); await p.waitForTimeout(400); await p.click('#dp-toPrac'); await phase(p, 'home');
    a = await steady('steri'); await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.mouse.move(a.x - 40, a.y - 10, { steps: 4 }); await p.mouse.up(); assert.equal(await p.evaluate(() => window.game.phase), 'home', 'a drag is not a tap'); let b = await steady('steri'); assert.ok(moved(a, b) > 12, 'a drag moves the practice');
    await p.keyboard.press('ArrowRight'); let c = await steady('steri'); assert.ok(moved(b, c) > 12, 'so do the arrow keys'); await p.mouse.move(a.x, a.y); for (let i = 0; i < 60; i++) await p.mouse.wheel(0, 400); await p.waitForTimeout(600); for (let i = 0; i < 80; i++) await p.keyboard.press(i % 2 ? 'ArrowDown' : 'ArrowRight'); await p.waitForTimeout(600); await look('far'); await p.click('#dp-build'); await phase(p, 'rooms'); await p.waitForTimeout(400); await p.click('#dp-toPrac'); await phase(p, 'home'); a = await steady('steri'); assert.ok(a, 'and it comes back by itself');
    // five things to tap in each of the two first rooms: each answers a tap on the picture, or its own button from the keyboard
    // stood: the camera has stopped, by its own frames and not by the clock, and every spot is over its thing. They're put there when a picture is drawn, which is seldom on a busy machine, and a tap before that lands where the chair was
    const things = Object.fromEntries(NOTICE.practice.map(o => [o.id, [ROOM[o.room].x + o.at[0], o.at[1], ROOM[o.room].z + o.at[2]]])), stood = () => p.evaluate(things => new Promise(r => {
      let was = '', same = 0; const on = window.game.world.onPage, cv = document.querySelector('.dp-game canvas').getBoundingClientRect(), up = () => [...document.querySelectorAll('.dp-spy')].filter(b => !b.hidden && things[b.dataset.hot]);
      const over = b => { const { left, top } = b.getBoundingClientRect(), [x, y] = on(things[b.dataset.hot]); return Math.abs(left + 26 - cv.left - x) < 2 && Math.abs(top + 26 - cv.top - y) < 2; };
      const at = () => { const is = on([50, 0, 50]).map(v => Math.round(v * 4)).join(), l = up(); same = is === was ? same + 1 : 0; was = is; if (same > 5 && l.length && l.every(over)) r(); else requestAnimationFrame(at); }; requestAnimationFrame(at);
    }), things);
    const rest = () => p.evaluate(() => window.game.world.rest()); await rest(); await steady('steri'); const spy = () => p.evaluate(() => { const cv = document.querySelector('.dp-game canvas'), W = window.game.world; return [...document.querySelectorAll('.dp-spy')].filter(b => !b.hidden).map(b => { const r = b.getBoundingClientRect(), x = r.left + 26, y = r.top + 26; return { id: b.dataset.hot, x, y, free: document.elementFromPoint(x, y) === cv && !W.who(x, y) }; }); }), told = async (k, act) => { await p.evaluate(() => { document.querySelector('#dp-bubble').textContent = ''; }); await act(); await p.waitForFunction(() => !document.querySelector('#dp-bubble').hidden && document.querySelector('#dp-bubble').textContent, null, { timeout: 4000 }).catch(() => { throw new Error(`${k} says nothing`); }); assert.ok(NOTICE.practice.find(o => o.id === k).says.flat().includes(await p.locator('#dp-bubble').textContent()), k); assert.equal(await p.evaluate(() => window.game.phase), 'home', `${k} opens nothing`); };
    const heard = new Set(); for (const [x, z] of [[56, 40], [50, 160]]) { await p.evaluate(at => { window.game.world.closer(at, 2.4); }, [x, 12, z]); await stood(); for (const o of await spy()) { if (!o.free || heard.has(o.id)) continue; heard.add(o.id); await told(o.id, () => p.mouse.click(o.x, o.y)); if (heard.size === 1 || heard.size === 6) await look('says-' + o.id); } }
    assert.ok(heard.size >= 8, `${[...heard]}`); const [last] = await spy(); await p.focus(`[data-hot="${last.id}"]`); await told(last.id, () => p.keyboard.press('Enter')); await p.evaluate(() => document.activeElement.blur()); await rest(); await p.waitForTimeout(900);
    // closer and further: the buttons, the wheel at a place, and two fingers, which hold what's between them; then back
    const scale = async () => { await steady('steri'); return p.evaluate(() => { const W = window.game.world, l = W.looked; return { ...l }; }); }, press = n => p.click('#dp-look-' + [0, 'closer', 'further', 'house'][n]); assert.equal((await scale()).moved, false); assert.ok(!await p.isVisible('#dp-look-house'), 'nowhere to go back from yet');
    a = await steady('steri'); await p.mouse.move(a.x, a.y); for (let i = 0; i < 4; i++) await p.mouse.wheel(0, -200); await p.waitForTimeout(500); assert.equal(await p.evaluate(({ x, y }) => window.game.world.spot(x, y), a), 'steri', 'the wheel comes closer to what is under it'); /* a notch glides there: it isn't a jump from one size to the next */ if (!still) { const seen = await p.evaluate(({ x, y }) => new Promise(done => { const W = window.game.world, out = new Set(); let n = 0; document.querySelector('.dp-stage canvas').dispatchEvent(new WheelEvent('wheel', { deltaY: 100, clientX: x, clientY: y, bubbles: true, cancelable: true })); (function look() { out.add(Math.round(W.near([[0, 0, 0]], 0, 0).far)); if (++n < 40) requestAnimationFrame(look); else done(out.size); })(); }), a); assert.ok(seen > 2, `the wheel glides: ${seen} places`); await p.mouse.wheel(0, -100); await p.waitForTimeout(400); } await press(3); await p.waitForTimeout(900); assert.ok(!(await scale()).moved, 'and back');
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
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home'); await get(() => window.game.world.setSpeed(3));
    await p.waitForSelector('#dp-look-pot:not([hidden])'); assert.equal(await where('barrel:1'), 'wait f 13 14 0'); assert.equal(await where('quilt:1'), null, 'one that was never put down waits in the box'); const had = await money();
    await p.click('#dp-build'); await phase(p, 'rooms'); await p.click('#dp-side1'); await phase(p, 'decor'); await p.waitForSelector('.dp-goods button'); assert.equal(await p.locator('.dp-goods button').count(), 12); await look('catalog'); const order = async k => { await p.click(`[data-good="${k}"]`); await p.click('#dp-doBuy'); await phase(p, 'place'); };
    for (const k of await get(() => [...document.querySelectorAll('[data-set]')].map(b => b.dataset.set))) { await p.click(`[data-set="${k}"]`); assert.equal(await get(() => [...document.querySelectorAll('.dp-goods img')].filter(i => i.src.startsWith('data:image')).length), 12, k); await settled(p); bad.push(...(await wrong(p)).map(w => `${k}: ${w}`)); }
    // a sofa: in the hand at once, round to its back, and down. Then a rug that goes under it
    await p.click('[data-set="harbor"]'); await order('dinghy'); assert.match(await held(), /^dinghy:1 /); assert.equal(await money(), had - 950); assert.equal(await where('dinghy:1'), null, 'not down yet'); await look('sofa'); await p.keyboard.press('r'); await p.keyboard.press('r'); await p.keyboard.press('ArrowDown'); const sofa = (await held()).slice(9); assert.match(sofa, /2$/, 'its back'); await p.click('#dp-put'); assert.equal(await where('dinghy:1'), sofa); await done();
    await order('ropemat'); assert.match(await held(), /^ropemat:1 \w+ r /); assert.ok(!await p.isVisible('#dp-turn'), 'a square rug has one way round'); const [room, , c, r] = sofa.split(' '), open = await get(([room, c, r]) => window.game.things.hand.all.some(s => s.room === room && s.c < c + 2 && s.c + 3 > c && s.r < r + 2 && s.r + 3 > r), [room, +c, +r]); assert.ok(open, 'a rug can go under it'); await p.click('#dp-put'); const rug = await where('ropemat:1'); await look('rug'); assert.equal(await where('dinghy:1'), sofa, 'and moves nothing'); await done();
    // left in the box, it's still yours
    await order('wheel'); assert.match(await held(), / [lb] /); await p.click('#dp-undo'); assert.equal(await where('wheel:1'), null); await p.waitForSelector('[data-thing="wheel:1"]'); await done();
    // walls and floors: one price, any rooms. The second time it only asks where
    await order('waves'); const paid = await money(); assert.deepEqual(await get(() => [...document.querySelectorAll('[data-wear]')].map(b => b.dataset.wear)), ['op', 'wait', 'steri', 'xray'], 'the rooms with a wall for it'); for (const k of ['wait', 'op']) await p.click(`[data-wear="${k}"]`); await look('paper'); await p.click('[data-wear="op"]'); assert.deepEqual(await get(() => ['wait', 'op'].map(r => window.game.save.wears('paper', r))), ['waves', '']); await done(); await order('waves'); assert.equal(await money(), paid, 'paid for once'); await done();
    await order('deck'); await p.click('[data-wear="steri"]'); await look('floor'); await done(); await look('yours');
    // the money runs out
    const left = await money(); assert.ok(left >= 0); if (await p.locator('.dp-goods .dp-poor').count()) { await p.locator('.dp-goods .dp-poor').first().click(); assert.ok(await p.isDisabled('#dp-doBuy')); assert.equal(await money(), left, 'looked at, and not bought'); }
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
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home'); await get(() => window.game.world.setSpeed(3));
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
/* the harbor fund: once the story's over, a fourth side of Build. The cheapest thing goes up in the picture, a repair or two, never more than there is; it's all there after a reload, and the button said so until it had been seen */
async function fund(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-07-15', hour: 21.5 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a), day = 1e5 - Math.floor(Date.now() / 864e5), best = { level: 40, 'season:summer': 2027, home3: day, last: day, ...PAST }; for (const k in LESSONS) best['seen:' + k] = 1; delete best['seen:fund'];
  const look = async name => { await settled(p); if (shots) await p.screenshot({ path: path.join(shots, `fund-${name}-${width}.png`) }); bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); }, tap = async s => { await p.waitForTimeout(400); await p.click(s); }, money = () => get(() => window.game.save.money);
  const all = Object.fromEntries(Object.keys(require(src + 'data/rooms.js')).flatMap(r => [1, 2, 3].map(l => [`${r}:${l}`, 1]))), save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 4000 + Object.keys(all).length, fights: 60, wins: 50 } }, bought: all, best, last: {}, clinic: { rooms: {} } };
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home', 'talk'); await get(() => window.game.world.setSpeed(8)); if (await get(() => window.game.phase === 'talk')) { await tap('#dp-skipTalk'); await phase(p, 'home'); }
    assert.equal(await money(), 4000); assert.match(await p.innerText('#dp-build'), /harbor fund/i); await tap('#dp-build'); await p.waitForSelector('#dp-side3'); await tap('#dp-side3'); await phase(p, 'fund'); await p.waitForFunction(() => window.game.world.here('decor')); await look('page'); assert.equal(await p.locator('[data-fund]:not(.dk-no,.dk-did)').count(), 7, 'what there’s money for, and a repair'); const give = async k => { await tap(`[data-fund="${k}"]`); await tap(k === 'gift' ? '#dp-doGive' : '#dp-doFund'); };
    await give('lamps'); await phase(p, 'fund'); await p.waitForFunction(() => window.game.save.town.includes('lamps') && document.querySelector('[data-fund="lamps"].dk-did')); assert.equal(await money(), 2500); await look('lamps'); await give('gift'); await p.waitForFunction(() => window.game.save.far('jar') === 1); await give('gift'); await p.waitForFunction(() => window.game.save.far('jar') === 2); assert.equal(await money(), 1500); assert.match(await p.innerText('#dp-mends'), /^2 repairs/); await look('repairs');
    await tap('[data-fund="fountain"]'); assert.ok(await p.isDisabled('#dp-doFund')); await p.keyboard.press('Escape'); await phase(p, 'home'); await look('town'); assert.doesNotMatch(await p.innerText('#dp-build'), /New/); await p.reload(); await phase(p, 'home', 'talk'); assert.deepEqual(await get(() => [window.game.save.town, window.game.save.far('jar'), window.game.save.money]), [['lamps'], 2, 1500], 'all there after a reload');
    assert.deepEqual(bad, [], `the fund at ${at}`); assert.deepEqual(errors, []); console.log(`${at}: the harbor fund: lamps on the quay, two repairs, and still there after a reload`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-fund-${width}.png`) }).catch(() => {}); console.error(at, 'fund', bad, errors, await get(() => window.game && window.game.phase).catch(() => '')); throw e; } finally { await ctx.close(); }
}
/* tonight's sheet and a night's end hold what there is to choose in slots: one of them, opened. The way in (the camera to the chair, what he found put up) is over first */
const slot = async (p, id) => { await p.waitForFunction(() => !document.querySelector('.dp-lit1, .dp-pays')); await p.click('#dp-slot-' + id); await p.waitForSelector(`#dp-in-${id}:not([hidden])`); };
/* the rooms: a plot tapped, built and made better, a section read in the Library for tonight, and the charm the Surgery suite keeps for the next night */
async function rooms(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-07-15', hour: 9.5 }; } }), at = `${width}px`, bad = [], best = { level: 9, 'story:gumwood': 3, 'told:gumwood:3:after': 1, 'season:summer': 2027, ...PAST }; for (const k in LESSONS) best['seen:' + k] = 1;
  const { boss } = nights(), v = tonight.pack({ night: boss, q: queue.start(), asked: null, given: N.soFar(boss).total, missed: [] }), save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 30000, fights: 12, wins: 8 } }, bought: { 'library:1': 1250, 'surgery:1': 2500, 'surgery:2': 5000, 'surgery:3': 8750, 'hygiene:1': 300 }, best, last: {}, clinic: { rooms: {} } };
  const look = async name => { await settled(p); if (shots) await p.screenshot({ path: path.join(shots, `rooms-${name}-${width}.png`) }); bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); }, get = f => p.evaluate(f), tap = async s => { await p.waitForTimeout(400); await p.click(s); };
  // the practice comes to rest, then the room is tapped where it is. Inside it, not at its edge: the glide ends so slowly that it looks still while the last pixel goes by, and the tap was the next room's (BUG-213)
  const touch = async room => { let was = null; for (let k = 0; k < 60; k++) { await p.waitForTimeout(150); await p.evaluate(async () => { for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame); }); const is = await p.evaluate(room => { const cv = document.querySelector('.dp-game canvas'), W = window.game.world; const clear = window.floorTap(W); for (let y = 70; y < innerHeight; y += 6) for (let x = 6; x < innerWidth; x += 6) if (document.elementFromPoint(x, y) === cv && [[0, 0], [8, 0], [-8, 0], [0, 8], [0, -8]].every(([a, b]) => W.spot(x + a, y + b) === room) && clear(x,y)) return { x, y }; return null; }, room); if (is && was && is.x === was.x && is.y === was.y && await p.evaluate(({ x, y, room }) => { const W = window.game.world, was = window.tapped = [x, y, W.spot(x, y), W.who(x, y)]; if (was[2] !== room) return false; window.addEventListener('pointerup', e => was.push(e.clientX, e.clientY, e.target.id || e.target.tagName, W.spot(e.clientX, e.clientY), window.game.phase), { capture: true, once: true }); return true; }, { ...is, room })) return p.mouse.click(is.x, is.y); was = is; } throw new Error(`${room} is not to be found, or never still`); };
  const put = async s => { await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); };
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await put(save); await phase(p, 'home'); await get(() => window.game.world.setSpeed(6)); await look('home');
    // a plot: tapped, it's the one the Build sheet shows. Tapped twice in a hurry, it's still bought once
    await touch('xray'); await phase(p, 'rooms'); assert.equal(await p.getAttribute('[data-room="xray"]', 'aria-pressed'), 'true', 'the plans open at the room that was tapped'); await look('build');
    const money = () => get(() => window.game.save.money), had = await money(); await p.waitForTimeout(400); await p.locator('#dp-doBuild').dblclick({ delay: 1 }).catch(() => {}); await phase(p, 'rooms'); await p.waitForFunction(() => window.game.save.levels.xray === 1); assert.equal(await money(), had - 450, 'bought once');
    // a room bought by mistake goes back for all of its money, until something else is done
    assert.match(await p.innerText('#dp-return'), /\$450/); await look('just-bought'); await tap('#dp-return'); await p.waitForFunction(() => !window.game.save.levels.xray && window.game.phase === 'rooms'); assert.equal(await money(), had, 'and nothing’s lost'); assert.equal(await p.locator('#dp-return').count(), 0); await tap('[data-room="xray"]'); await tap('#dp-doBuild'); await p.waitForFunction(() => window.game.save.levels.xray === 1 && window.game.phase === 'rooms');
    await tap('[data-room="xray"]'); await tap('#dp-doBuild'); await p.waitForFunction(() => window.game.save.levels.xray === 2 && window.game.phase === 'rooms'); assert.equal(await money(), had - 450 - 900, 'and made better, for twice as much'); assert.match(await p.innerText('#dp-return'), /\$900/, 'only the last thing'); await look('better'); await p.reload(); await phase(p, 'home'); assert.deepEqual(await get(() => window.game.save.levels), { op: 1, wait: 1, hygiene: 1, xray: 2, library: 1, surgery: 3 }, 'all there after a reload'); await get(() => window.game.world.setSpeed(6));
    // the Library: a unit, a section, read to its end. It counts for tonight, once, and a second one is only for its own sake
    await touch('library'); await phase(p, 'library'); await look('shelves'); const unit = await p.locator('[data-unit]').first().getAttribute('data-unit'); await tap('[data-unit]'); await p.waitForSelector('[data-sec]'); await look('sections'); await tap('[data-sec]'); await p.waitForSelector('#dp-readIt'); await look('book'); assert.equal(await p.locator('.dp-read .ref,.dp-read a').count(), 0, 'nothing in it leads out of the game');
    assert.equal(await p.innerText('#dp-readIt'), 'I’ve read it'); await p.waitForTimeout(400); await p.locator('#dp-readIt').click(); await phase(p, 'home'); assert.deepEqual(await get(() => window.game.save.read.units), [unit]); await touch('library'); await phase(p, 'library'); await tap('[data-unit]:not(.dp-done)'); await tap('[data-sec]'); await p.waitForSelector('#dp-readIt'); assert.equal(await p.innerText('#dp-readIt'), 'Close the book'); await p.keyboard.press('Escape'); await phase(p, 'home');
    await tap('#dp-tonight'); await phase(p, 'title'); await look('tonight'); assert.match(await p.innerText('.dp-book'), /pay \$5 more/); await tap('#dp-down'); await phase(p, 'path', 'talk', 'question'); if (await get(() => window.game.phase === 'talk')) { await tap('#dp-skipTalk'); await phase(p, 'path', 'question'); } assert.deepEqual(await get(() => { const r = window.game.night.read; return [r.units, r.pay]; }), [[unit], 5], 'and the night knows');
    // the boss's last hit, with three charms in the bag: one of them goes along next time
    await put({ ...save, last: { night: { at: 1, v } } }); await phase(p, 'title'); await get(() => window.game.world.setSpeed(8)); await tap('#dp-carry'); await phase(p, 'question', 'play', 'verdict'); if (await get(() => window.game.phase !== 'play')) { if (await get(() => window.game.phase === 'question')) { await tap('#dp-panel [data-i="0"]'); await p.click('#dp-unsure'); await phase(p, 'verdict'); } await get(() => { Object.assign(window.game.fight, { hand: [1, 2, 3].map(u => ({ u, id: 'scaler', up: 0 })), energy: 9 }); }); await tap('#dp-fight'); await phase(p, 'play'); }
    await get(() => { const f = window.game.fight; Object.assign(f, { hand: [1, 2, 3].map(u => ({ u, id: 'scaler', up: 0 })), energy: 9 }); f.foes.forEach((g, i) => Object.assign(g, { hp: i ? 0 : 1, down: !!i, tartar: 0, raged: true })); f.target = 0; document.body.dispatchEvent(new KeyboardEvent('keydown', { key: '1', bubbles: true })); });
    await phase(p, 'end'); await slot(p, 'charm'); await p.waitForTimeout(400); await look('keep'); const keeps = await p.locator('[data-keep]').evaluateAll(l => l.map(b => b.dataset.keep)); assert.equal(await get(() => window.game.save.carry), keeps[0], 'the first one, unless another is chosen'); await tap(`[data-keep="${keeps[1]}"]`); assert.equal(await p.getAttribute(`[data-keep="${keeps[1]}"]`, 'aria-pressed'), 'true');
    await p.locator('#dp-panel .dp-go').click(); await phase(p, 'home', 'talk'); if (await get(() => window.game.phase === 'talk')) { await tap('#dp-skipTalk'); await phase(p, 'home'); } assert.ok(await get(() => window.game.world.sprite('lawn')), 'the lawn is there after a night'); await tap('#dp-tonight'); await phase(p, 'title'); await look('kept'); await tap('#dp-down'); await phase(p, 'path'); assert.equal(await get(() => window.game.save.carry), null, 'only the once'); assert.ok((await get(() => window.game.night.charms)).includes(keeps[1]), 'it came along'); assert.deepEqual(bad, [], `rooms at ${at}`); assert.deepEqual(errors, []); console.log(`${at}: a room built and made better, a book read for the night, and a charm kept`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-rooms-${width}.png`) }).catch(() => {}); /* BUG-213: a tap on the Library once did nothing */ console.error(at, 'rooms', bad, errors, 'the last tap on a room, and what it was over before and as it landed:', await get(() => JSON.stringify([window.tapped, window.game.phase, document.querySelector('#dp-bubble').textContent])).catch(() => '')); throw e; } finally { await ctx.close(); }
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
    await p.goto(GAME); await anew(p); await p.evaluate(() => window.game.world.setSpeed(8)); await p.click('#dp-down');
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

/* the opening: the title, the film by its last picture or beat by beat, the five repairs, and the first day to the first night, with the page closed and opened again at every step of it. Then the title
   of somebody who has been here, the film watched again from the almanac, and a new practice over the old one. The narrowest has motion reduced; the laptop does it all without a mouse */
async function opening(browser, { width, height, still, dark }) {
  const { ctx, p, errors, events } = await open(browser, { width, height, still, dark, before: () => { window.keepTitle = true; window.DP_WHEN = window.DP_WHEN || { day: '2027-01-12', hour: 11 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a), keys = width === 1366;
  const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(500); await p.screenshot({ path: path.join(shots, `opening-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const far = () => get(() => window.game.save.far('open')), beat = () => get(() => window.game.intro.beat), fast = () => get(() => window.game.world.setSpeed(8));
  /* a button, by hand, or by Tab and Enter; and what it's for has the focus already */
  const tap = async (sel, focused) => { const b = p.locator(sel); await b.waitFor(); if (!keys) return b.click(); if (focused) assert.ok(await b.evaluate(e => e === document.activeElement), `${sel} has the focus`); for (let i = 0; i < 40 && !await b.evaluate(e => e === document.activeElement); i++) await p.keyboard.press('Tab'); assert.ok(await b.evaluate(e => e === document.activeElement), `${sel} is reached by Tab`); await p.keyboard.press('Enter'); };
  const back = async (first = '#dp-continue') => { await p.reload(); await p.waitForSelector(first); await fast(); }, resume = async want => { const was = await far(), m = await get(() => window.game.save.money); await back(); await tap('#dp-continue', true); await p.waitForSelector(want); assert.deepEqual([await far(), await get(() => window.game.save.money)], [was, m], `carries on at ${want}`); };
  try {
    // somebody new: New game, and nothing else to choose
    await p.goto(GAME); await p.waitForSelector('#dp-new'); await p.waitForSelector('#dp-shade[data-region]'); await look('title');
    assert.equal(await p.locator('#dp-tour, #dp-prevArena, #dp-nextArena').count(), 0);
    assert.equal(await p.locator('.dp-first button').count(), 1); assert.equal(await p.locator('.dp-name').innerText(), 'Crown Harbor'); await fast();
    if (width === 390 && !still && !await get(() => window.game.world.calm || navigator.connection?.saveData)) {
      // A real outgoing frame covers the swap. It should disappear once the incoming scene is visible.
      const result = await get(() => new Promise(resolve => {
        const shade = document.querySelector('#dp-shade'), from = shade.dataset.region;
        const observer = new MutationObserver(() => {
          const frame = shade.querySelector('canvas'), fade = shade.getAnimations()[0];
          if (!frame || !fade) return;
          observer.disconnect();
          fade.finished.then(() => resolve(from !== shade.dataset.region && !frame.isConnected));
        });
        observer.observe(shade, { attributes: true, attributeFilter: ['data-region'] });
        setTimeout(() => { observer.disconnect(); resolve(false); }, 20000);
      }));
      assert.ok(result, 'arena crossfade completed and released the outgoing frame');
    }
    assert.equal(await p.getAttribute('#dp-mute', 'aria-pressed'), 'true'); await tap('#dp-new', true);
    // the film: every line fits, is read out, and a scene is where it's picked up again
    await p.waitForSelector('#dp-line', { state: 'attached' }); const beats = OPENING.length, slow = () => get(() => window.game.world.setSpeed(.3)); let words = 0, closed = false; await slow();      // slowly, so a beat is still there while it's looked at
    for (let i = 0; i < beats; i++) {
      await p.waitForFunction(i => window.game.intro.beat >= i, i, { timeout: 30000 }); const b = await beat(); if (b > i) continue; const { say, alt } = OPENING[i];
      await p.waitForFunction(([i, t]) => window.game.intro.beat !== i || document.querySelector('#dp-said').textContent.includes(t), [i, alt || say || ''], { timeout: 3000 }).catch(() => { throw new Error(`beat ${i} is not read out`); }); await settled(p); const l = await get(() => { const e = document.querySelector('#dp-line'), b = e.parentNode.getBoundingClientRect(), r = e.getBoundingClientRect(); return { text: e.textContent, fits: e.scrollWidth <= e.clientWidth + 1 && r.top >= b.top - 1 && r.bottom <= b.bottom + 1 && [...e.parentNode.querySelectorAll('button')].every(x => { const q = x.getBoundingClientRect(); return q.top >= r.bottom - 1 || q.left >= r.right - 1; })}; });
      if (await beat() !== i) continue; assert.ok(l.fits, `${at}: the words of beat ${i} fit`); if (say) assert.ok(l.text.endsWith(say)); words++;
      if (shots || i === 0) await look(`film-${String(i).padStart(2, '0')}`);
      if (i === 7 && !closed) { closed = true; const s = await far(); assert.ok(s > .1 && s < 1); await back(); assert.equal(await p.locator('#dp-watch').count(), 0); await tap('#dp-continue', true); await p.waitForSelector('#dp-line', { state: 'attached' }); assert.equal(await far(), s); assert.equal(OPENING[await beat()].s, OPENING[i].s, 'from the start of the same scene'); await slow(); i = await beat() - 1; if (width === 844) { await p.keyboard.press('Escape'); break; } continue; }
      if (keys) await p.keyboard.press(['ArrowRight', 'Enter', ' '][i % 3]); else if (i % 2) await p.click('#dp-on'); else await p.locator('#dp-reel').click({ position: { x: 40, y: 120 } });
    }
    assert.ok(words > (width === 844 ? 4 : 12), `${words} beats seen`);
    // five repairs in any order: exactly five hundred dollars of his own, none of it the save's
    await p.waitForSelector('[data-fix]', { timeout: 30000 }); await fast(); await look('repairs'); let left = 500; const order = { 1366: [0, 1, 2, 3, 4], 844: [4, 2, 0, 3, 1], 390: [3, 4, 1, 0, 2], 320: [2, 0, 4, 1, 3] }[width];
    for (const [n, i] of order.entries()) { assert.equal(await p.locator('.dp-jar strong').innerText(), '$' + left); await tap(`[data-fix="${i}"]`, keys); left -= FIX[i].cost; await p.waitForFunction(n => document.querySelectorAll('.dp-fix:disabled').length === n || n === 5 && document.querySelector('.dp-out'), n + 1); if (n === 2) { await look('mended'); await resume('.dp-jar img[src]'); assert.equal(await p.locator('.dp-fix:disabled').count(), 3); } }
    assert.equal(left, 0); assert.equal(await p.locator('.dp-jar strong').innerText(), '$0'); assert.equal(await far(), 32); assert.equal(await get(() => window.game.save.money), 0); await look('paid-for'); await tap('#dp-next', true);
    // his diploma, hung with the same hands as everything else
    await p.waitForSelector('#dp-next'); await look('diploma'); await resume('#dp-next'); await tap('#dp-next', true); await phase(p, 'place'); assert.equal(await get(() => window.game.things.hand.id), 'k-diploma:1'); await look('in-hand'); if (keys) await p.keyboard.press('Enter'); else await p.click('#dp-put'); await p.waitForSelector('#dp-sign'); assert.equal(await far(), 33);
    // the sign, then who comes in by it
    await look('sign'); await resume('#dp-sign'); await tap('#dp-sign', true); await p.waitForSelector('#dp-next', { timeout: 30000 }); assert.equal(await far(), 34); await look('marlo'); await resume('#dp-next'); await tap('#dp-next', true);
    await phase(p, 'chart'); await look('question'); const q = bank.get(await get(() => window.game.question.id)), ok = width !== 844; assert.equal(q.id, ASKS[0]); await back(); await tap('#dp-continue', true); await phase(p, 'chart').catch(async () => { throw new Error('his question again: ' + await get(() => window.game.phase + document.querySelector('#dp-panel').innerText)); }); assert.equal(await get(() => window.game.question.id), q.id, 'he is still in the chair');
    await p.waitForFunction(() => document.querySelector('#dp-panel').style.pointerEvents !== 'none'); const pick = ok ? q.answer : (q.answer + 1) % q.choices.length; if (keys) { await p.keyboard.press(String(1 + await p.locator(`#dp-panel [data-i="${pick}"]`).evaluate(e => [...e.closest('.qc-choices').querySelectorAll('[data-i]')].indexOf(e)))); await p.keyboard.press('s'); } else { await p.click(`#dp-panel [data-i="${pick}"]`); await p.click('#dp-sure'); }
    await phase(p, 'rounds'); if (width === 390) { await back(); await tap('#dp-continue', true); await phase(p, 'rounds'); } await tap('#dp-round'); await phase(p, 'bye'); await p.waitForTimeout(500); await tap('#dp-bye'); await p.waitForSelector('.dp-jar'); assert.deepEqual(events.map(e => [e.qid, e.correct, e.ctx]), [[q.id, ok, 'game']], 'recorded once, like any other'); const money = await get(() => window.game.save.money); assert.equal(money, ok ? 85 : 20); assert.equal(await p.locator('.dp-jar strong').innerText(), '$' + money); await look('first-dollars'); await tap('#dp-next', true);
    // the headlamp, and down
    const his = () => get(() => window.game.world.seated()); assert.equal(await his(), 'pocket', 'Marlo stays in the chair: it’s his pocket tonight'); await p.waitForSelector('#dp-lamp'); await look('headlamp'); assert.equal(await far(), 35); assert.equal(await his(), 'pocket'); await resume('#dp-lamp img[src]'); await look('headlamp-again'); assert.equal(await his(), 'pocket', 'and he’s still in it after a break'); await tap('#dp-lamp', true); await phase(p, 'question'); assert.deepEqual(await get(() => [window.game.night.lessons !== undefined, window.game.night.path === undefined || !window.game.night.path]).then(l => l.length), 2); await look('first-night'); assert.equal(await get(() => window.game.save.money), money);
    // an older practice: home, never through any of it. Then it can be watched again
    const save = { v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 3 } }, bought: { 'steri:1': 200 }, best: { level: 4, 'story:gumwood': 1, 'told:gumwood:1:after': 1, ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])) }, last: {}, clinic: { rooms: {} } };
    await get(s => { window.game.close(); localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await p.waitForSelector('#dp-continue'); await look('returning'); assert.equal(await p.locator('.dp-first button').count(), 3); await tap('#dp-continue', true); await phase(p, 'home'); await p.waitForTimeout(300); assert.equal(await get(() => window.game.phase), 'home'); assert.equal(await far(), 36);
    await p.click('#dp-goals'); await phase(p, 'board'); const again = p.locator('#dp-again'); await p.click('#dp-side2'); await p.click('[data-leaf="stories"]'); await again.scrollIntoViewIfNeeded(); await look('almanac'); await slow(); await again.click(); await p.waitForSelector('#dp-line', { state: 'attached' }); assert.equal(await beat(), 0); await fast(); await p.click('#dp-skip'); await phase(p, 'board'); assert.ok(await p.locator('#dp-again').isVisible(), 'back on the page it was opened from'); assert.equal(await get(() => window.game.save.money), 700, 'nothing changes for having watched it');
    // a new practice asks first, and takes the place of the old one everywhere; answers are the hub's and stay
    await p.reload(); await p.waitForSelector('#dp-new'); const seen = await get(() => JSON.stringify(JSON.parse(localStorage['boards-state-v1']).seen)); await tap('#dp-new'); await p.waitForSelector('#dp-fresh'); await look('start-again'); await tap('#dp-keep', true); await p.waitForSelector('#dp-continue'); await tap('#dp-new'); await tap('#dp-fresh'); await p.waitForSelector('#dp-line', { state: 'attached' }); assert.deepEqual(await get(() => { const s = window.game.save; return [s.money, s.fights, s.rooms.length, s.far('story:gumwood')]; }), [0, 0, 0, 0]); assert.ok(await get(() => JSON.parse(localStorage['boards-pocket-v1']).born.t > 0), 'newer than the old one'); assert.equal(await get(() => JSON.stringify(JSON.parse(localStorage['boards-state-v1']).seen)), seen);
    // and a film that never comes is passed over (once this one has its picture: it would be passed over too, and never begin)
    await p.waitForFunction(() => window.game.save.far('open') > 0); await p.route('**/opening.webp*', r => r.abort()); await back(); await tap('#dp-new'); await tap('#dp-fresh'); await p.waitForSelector('[data-fix]', { timeout: 30000 }); assert.deepEqual(errors, []);
    assert.deepEqual(bad, [], `the opening at ${at}`); console.log(`${at}: the opening, ${words} beats, picked up at every step, ${ok ? 'right' : 'wrong'} for $${money}, watched again, and started over`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-opening-${width}.png`) }).catch(() => {}); console.error(at, 'opening', bad, errors, await get(() => [window.game.phase, window.game.intro && window.game.intro.on, window.game.save.far('open')]).catch(() => '')); throw e; } finally { await ctx.close(); }
}

/* how a region's story ends (Marlo's in Gumwood, Dot's in Enamel Heights, Juno's in the Canals): the film after the third night, every beat of it, closed in the middle and seen again from its start, never twice by itself, and once more from the almanac. On the phone it comes
   after the last fight is really won. On the smallest its pictures can't be fetched the first time, so it's told in words. The laptop does it by key */
const LAST = { gumwood: { who: 'Marlo', words: /I can hear the sea/, best: {} }, enamel: { who: 'Dot', words: /Cold water/, best: { level: 9, 'wrap:gumwood': 1 } }, canals: { who: 'Captain Juno', words: /I lay down/, best: { level: 12, 'wrap:gumwood': 1, 'wrap:enamel': 1 } }, bridgeworks: { who: 'Gus', words: /Your bridge is in/, best: { level: 15, 'wrap:gumwood': 1, 'wrap:enamel': 1, 'wrap:canals': 1 } }, papilla: { who: 'Timmy', words: /No fur\. Tiny bumps on your tongue grew long\. Brush it daily\./, best: { level: 18, 'wrap:gumwood': 1, 'wrap:enamel': 1, 'wrap:canals': 1, 'wrap:bridgeworks': 1 } }, echo: { who: 'Timmy', words: /four pieces/, best: { level: 21, 'wrap:gumwood': 1, 'wrap:enamel': 1, 'wrap:canals': 1, 'wrap:bridgeworks': 1, 'wrap:papilla': 1 } }, redline: { who: 'Timmy', words: /stuck on full steam/, best: { level: 24, 'wrap:gumwood': 1, 'wrap:enamel': 1, 'wrap:canals': 1, 'wrap:bridgeworks': 1, 'wrap:papilla': 1, 'wrap:echo': 1 } }, fair: { who: 'Pip', words: /No sugar gets in now/, best: { level: 27, 'wrap:gumwood': 1, 'wrap:enamel': 1, 'wrap:canals': 1, 'wrap:bridgeworks': 1, 'wrap:papilla': 1, 'wrap:echo': 1, 'wrap:redline': 1 } } };
/* everybody has had their say: whose scene comes when is friends()'s, and a free day in these would have one */
const FRIENDLY = { asked: 1, ...Object.fromEntries(require(src + 'rules/friends.js').IDS.map(id => ['f:' + id, 5e5 + 1])) };
async function ending(browser, { width, height, still, dark }, R = 'gumwood') {
  const ENDING = ENDINGS(R).beats, story = Object.keys(LAST), many = o => Object.fromEntries(story.slice(0, story.indexOf(R) + 1).flatMap(o));
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-04-22', hour: 10 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a), keys = width === 1366, AFTER = `told:${R}:3:after`, reel = () => p.waitForSelector('#dp-line', { state: 'attached', timeout: 40000 }), pace = x => get(x => window.game.world.setSpeed(x), x), beat = () => get(() => window.game.intro.beat), told = () => get(k => window.game.save.has(k), AFTER);
  const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(400); await p.screenshot({ path: path.join(shots, `ending-${R}-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const best = { asked: 1, level: 6, open: 36, 'season:spring': 9999, ...many(r => [[`story:${r}`, 3], [`flowers:${r}`, 9], ...[1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))]), ...LAST[R].best, ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])) }; delete best[AFTER];
  const save = { v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 3 } }, bought: { 'steri:1': 200 }, best, last: { sound: { at: Date.UTC(2026, 11, 23), v: false } }, clinic: { rooms: {} } };
  const put = async s => { await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); };
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]');
    if (still) { // no pictures: the same end, in words
      await p.route('**/opening.webp*', r => r.abort()); await put(save); await phase(p, 'talk'); assert.match(await p.innerText('.dp-talk'), LAST[R].words); await look('in-words'); await p.click('#dp-skipTalk'); await phase(p, 'home'); assert.ok(await told()); await p.unroute('**/opening.webp*');
    }
    if (width === 390) { // the last fight of the third night, won
      let n; for (let seed = 1; !n && seed < 4000; seed++) { const x = N.create({ seed, story: 3, region: R }); for (let k = 0; k < 40 && x.stage !== 'over' && !n; k++) { if (x.stage === 'path') { const ways = N.ways(x), st = x.path.stops[x.at + 1]; N.go(x, ways.find(i => st[i].kind === 'boss') ?? ways[0]); if (x.path.stops[x.at][x.way].kind === 'boss') n = x; } else if (x.stage === 'fight') { x.fight.over = 'win'; N.settle(x); } else if (x.stage === 'pick') N.take(x, null); else if (x.stage === 'charm') N.wear(x, null); else if (x.stage === 'camp') N.camp(x, 'rest'); else N.leave(x); } }
      assert.ok(n, 'the bottom of the third night'); n.hp = n.max; n.fight.foes.forEach(f => { f.hp = 1; f.tartar = 0; }); await put({ ...save, best: { ...best, ['story:' + R]: 2 }, last: { ...save.last, night: { at: 1, v: tonight.pack({ night: n, q: queue.start(), asked: null, given: N.soFar(n).total, missed: [] }) } } }); await phase(p, 'title'); await pace(8); await p.click('#dp-carry');
      for (let i = 0; i < 12; i++) { await phase(p, 'question', 'end'); if (await get(() => window.game.phase === 'end')) break; await p.waitForFunction(() => document.querySelector('#dp-panel').style.pointerEvents !== 'none'); await p.click(`#dp-panel [data-i="${await get(() => window.game.question.answer)}"]`); await p.click('#dp-sure'); await p.click('#dp-fight'); await phase(p, 'play', 'end'); const card = p.locator('#dp-hand button:not([disabled])'); while (await get(() => window.game.phase === 'play') && await card.count()) { await card.first().click().catch(() => {}); await p.waitForTimeout(250); } if (await get(() => window.game.phase === 'play')) await p.click('#dp-end'); }
      await phase(p, 'end'); assert.equal(await get(k => window.game.save.far(k), 'story:' + R), 3); await p.click('#dp-on');
    } else await put(save);
    // every beat: its words fit, and are read out. Closed in the middle, it's owed, and starts again
    await reel(); await pace(.3); assert.equal(await told(), false); let words = 0, closed = false;
    for (let i = 0; i < ENDING.length; i++) {
      await p.waitForFunction(i => window.game.intro.beat >= i, i, { timeout: 30000 }); if (await beat() > i) continue; const { say, alt } = ENDING[i]; await get(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); /* as in film() (BUG-233) */ await p.waitForFunction(([i, t]) => window.game.intro.beat !== i || document.querySelector('#dp-said').textContent.includes(t), [i, alt || say || ''], { timeout: 3000 }).catch(() => { throw new Error(`beat ${i} is not read out`); }); await settled(p);
      const l = await get(() => { const e = document.querySelector('#dp-line'), b = e.parentNode.getBoundingClientRect(), r = e.getBoundingClientRect(); return { text: e.textContent, fits: e.scrollWidth <= e.clientWidth + 1 && r.top >= b.top - 1 && [...e.parentNode.querySelectorAll('button')].every(x => { const q = x.getBoundingClientRect(); return q.bottom <= innerHeight && (q.top >= r.bottom - 1 || q.left >= r.right - 1); }) }; }); if (await beat() !== i) continue; assert.ok(l.fits, `${at}: the words of beat ${i} fit`); if (say) assert.ok(l.text.endsWith(say)); words++; if (shots || !i) await look(`film-${String(i).padStart(2, '0')}`);
      if (i === 5 && !closed) { closed = true; await p.reload(); await reel(); await pace(.3); assert.equal(await told(), false); i = -1; continue; }
      if (keys) await p.keyboard.press(['ArrowRight', 'Enter', ' '][i % 3]); else if (i % 2) await p.click('#dp-on'); else await p.locator('#dp-reel').click({ position: { x: 40, y: 120 } });
    }
    assert.ok(words > ENDING.length, `${words} beats seen`); await phase(p, 'home'); assert.ok(await told()); await look('home'); assert.equal(await get(() => window.game.intro.on), null); assert.equal(await p.locator('#dp-line').count(), 0);
    // told once. Then from the almanac, as often as anybody likes, and Skip shows its last picture
    await p.reload(); await phase(p, 'home'); await p.waitForTimeout(400); assert.equal(await get(() => window.game.phase), 'home', 'only once by itself'); const was = await get(() => [window.game.save.money, { ...window.game.save.data.best }]);
    await p.click('#dp-goals'); await phase(p, 'board'); await p.click('#dp-side2'); await p.click('[data-leaf="stories"]'); const again = p.locator(`[data-end="${R}"]`); await again.scrollIntoViewIfNeeded(); await look('almanac'); if (keys) { await again.focus(); await p.keyboard.press('Enter'); } else await again.click();
    await reel(); assert.equal(await beat(), 0); if (keys) await p.keyboard.press('Escape'); else await p.click('#dp-skip'); assert.equal(await beat(), ENDING.length - 1); await phase(p, 'board'); assert.ok(await p.locator(`[data-end="${R}"]`).isVisible(), 'back on the page it was opened from'); assert.deepEqual(await get(() => [window.game.save.money, { ...window.game.save.data.best }]), was, 'nothing changes for having watched it');
    // the opening is still the opening
    await p.click('#dp-again'); await reel(); await p.waitForFunction(t => document.querySelector('#dp-said').textContent.includes(t), OPENING[0].alt); await p.click('#dp-skip'); assert.equal(await beat(), OPENING.length - 1); await phase(p, 'board');
    assert.deepEqual(errors, []); assert.deepEqual(bad, [], `the ending of ${R} at ${at}`); console.log(`${at}: how ${LAST[R].who}'s story ends, ${words} beats, closed in the middle, once by itself and again from the almanac`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-ending-${R}-${width}.png`) }).catch(() => {}); console.error(at, 'ending', R, bad, errors, await get(() => [window.game.phase, window.game.intro && window.game.intro.on, window.game.intro && window.game.intro.beat]).catch(() => '')); throw e; } finally { await ctx.close(); }
}

const FINALE = { ...require(src + 'regions/finale.js').WORDS, ...require(src + 'regions/every.js').WORDS };
/* the end of the story (rules/finale.js): the evening after the eighth region, a day with a night in between, and the evening after that. Every beat of both films and every line of the talks, each part once by itself, and one closed in the middle is owed.
   On the smallest its pictures can't be fetched the first time, and it's a night like any other. The laptop does it by key. late: what comes after the last night instead, a day at a time */
async function finale(browser, { width, height, still, dark }, late) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-04-22', hour: 10 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a), keys = width === 1366, FILMS = ['finale', 'every'].flatMap(ENDINGS), pace = x => get(x => window.game.world.setSpeed(x), x), beat = () => get(() => window.game.intro.beat), has = k => get(k => window.game.save.has(k), k), seen = async () => (await get(o => o.filter(k => window.game.save.has(k)), ORDER)).join(' ');
  const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(400); await p.screenshot({ path: path.join(shots, `${late ? 'after' : 'finale'}-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); }, press = async (sel, key) => { if (keys && key) { if (key === 'Enter') await p.waitForFunction(() => !window.game.fresh); /* one held from before a sheet came up doesn't count */ await p.keyboard.press(key); } else await p.click(sel); }, down = () => p.click('#dp-tonight'), small = () => p.innerText('#dp-tonight');
  const best = { ...FRIENDLY, level: 30, open: 36, 'season:spring': 9999, 'story:gumwood': 3, ...PAST, ...Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:gumwood:${k}:${w}`, 1]))), ...Object.fromEntries(['gumwood', 'enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair'].map(r => ['wrap:' + r, 1])), ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])) }; [...ORDER, 'wait1'].forEach(k => delete best[k]);
  const save = { v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 60, wins: 40 } }, bought: { 'steri:1': 200 }, best, last: { sound: { at: Date.UTC(2026, 11, 23), v: false } }, clinic: { rooms: {} } };
  /* what's after the last night: it was won this evening. A day later is the clock a day on */
  let day = 23; if (late) { ORDER.slice(0, 6).forEach((k, i) => { best[k] = memory.first(Date.UTC(2026, 11, day)) + (i > 3 ? 0 : 5); }); best.wait1 = 1; delete best['wrap:echo']; delete best['wrap:fair']; }
  const later = async (n = 1) => { await p.clock.setFixedTime(new Date(2026, 11, day += n, 18, 15)); await p.reload(); };
  /* another night has been played */
  const again = async () => { await get(() => { const s = JSON.parse(localStorage['boards-pocket-v1']); Object.values(s.purse)[0].fights++; localStorage['boards-pocket-v1'] = JSON.stringify(s); }); await p.reload(); };
  const reel = () => p.waitForSelector('#dp-line', { state: 'attached', timeout: 40000 }); async function film(n, shut) {
    await reel(); await pace(.3); const B = FILMS[n].beats; let i = 0; for (; i < B.length; i++) {
      await p.waitForFunction(i => window.game.intro.beat >= i, i, { timeout: 30000 }); if (await beat() > i) continue; const { say, alt } = B[i]; await get(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); /* a busy machine can stop the page for seconds as a film's first picture is drawn: the clock below starts once it answers (BUG-233) */ await p.waitForFunction(([i, t]) => window.game.intro.beat !== i || document.querySelector('#dp-said').textContent.includes(t), [i, alt || say || ''], { timeout: 3000 }).catch(async () => { throw new Error(`${FILMS[n].id} beat ${i} is not read out: ` + await get(() => document.querySelector('#dp-said').textContent)); }); await settled(p);
      const l = await get(() => { const e = document.querySelector('#dp-line'), b = e.parentNode.getBoundingClientRect(), r = e.getBoundingClientRect(); return { text: e.textContent, fits: e.scrollWidth <= e.clientWidth + 1 && r.top >= b.top - 1 && [...e.parentNode.querySelectorAll('button')].every(x => { const q = x.getBoundingClientRect(); return q.bottom <= innerHeight && (q.top >= r.bottom - 1 || q.left >= r.right - 1); }) }; }); if (await beat() !== i) continue; assert.ok(l.fits, `${at}: the words of ${FILMS[n].id} ${i} fit`); if (say) assert.ok(l.text.endsWith(say), say); if (shots || !i) await look(`${n + 1}-${String(i).padStart(2, '0')}`);
      if (i === shut) return p.reload(); if (keys) await p.keyboard.press(['ArrowRight', 'Enter', ' '][i % 3]); else if (i % 2) await p.click('#dp-on'); else await p.locator('#dp-reel').click({ position: { x: 40, y: 120 } });
    }
  }
  /* the last night: eight layers, who helps with each, and the camp. Closed in the second layer and at the camp, it goes on from there. One in three is answered wrong */
  async function lastNight() {
    const layers = new Set(), looked = new Set(), once = async (k) => { if (!looked.has(k)) { looked.add(k); await look('last-' + k); } }, fight = () => get(() => { const n = window.game.fight, f = n && n.foes[0]; return f && f.x ? { layer: f.x.layer, on: f.x.on.length, hand: n.hand.length } : null; }), shut = async () => { const was = await fight(); await p.reload(); await p.waitForSelector('#dp-carry'); await look('last-carry-' + closed); await p.click('#dp-carry'); await pace(6); await p.waitForFunction(() => ['question', 'play', 'camp'].includes(window.game.phase), null, { timeout: 30000 }); return was; };
    let closed = 0; await p.click('#dp-down'); await pace(6);
    for (let n = 0; n < 200; n++) {
      await p.waitForFunction(() => ['question', 'play', 'camp', 'opening', 'verdict'].includes(window.game.phase), null, { timeout: 60000 }); const ph = await get(() => window.game.phase); if (ph === 'opening') break;
      const f = await fight(); if (f && ph !== 'camp') { layers.add(f.layer); if (f.layer === 1 && !closed) { closed = 1; assert.deepEqual(await shut(), await fight(), 'the same moment'); continue; } }
      if (ph === 'camp') { await once('camp'); if (closed < 2) { closed = 2; await shut(); assert.equal(await get(() => window.game.phase), 'camp'); continue; } await press('#dp-rest', 'Enter'); await p.waitForFunction(() => window.game.phase !== 'camp'); }
      else if (ph === 'question') { await p.waitForFunction(() => document.querySelector('#dp-panel').style.pointerEvents !== 'none'); await once('question'); const { a, n: many } = await get(() => ({ a: window.game.question.answer, n: window.game.question.choices.length })); await p.click(`#dp-panel [data-i="${n % 3 ? a : (a + 1) % many}"]`); await p.click('#dp-sure'); await p.waitForFunction(() => window.game.phase !== 'question'); }
      else if (ph === 'verdict') { await p.locator('#dp-panel .dp-go').click(); await p.waitForFunction(() => window.game.phase !== 'verdict'); }
      else {
        await p.waitForFunction(() => { const n = window.game.fight, x = window.game.phase === 'play' && !n.choose /* Juno's pick from the pile is there instead of the hand */ && n.foes[0].x; return !x || document.querySelectorAll('#dp-hand .dp-dusty').length === x.on.length; }, null, { timeout: 8000 }).catch(async () => { throw new Error('what the dust is on is shown: ' + await get(() => JSON.stringify([window.game.fight.foes[0].x, window.game.fight.hand, document.querySelector('#dp-hand').innerText]))); }); const dusty = await p.locator('#dp-hand .dp-dusty').count(); await once(await get(() => !!window.game.fight.choose) ? 'pick' : 'hand'); if (dusty) { await once('dusty'); assert.equal(await p.locator('#dp-hand .dp-dusty:not([disabled])').count(), 0, 'and can’t be played'); }
        const heard = await get(() => { const { song, grown } = window.game.sound.state, f = window.game.fight; return window.game.phase === 'play' && f ? [song, grown, f.foes[0].x.layer >> 1] : null; }); if (heard) { assert.equal(heard[0], 'linwood', 'its own song'); assert.equal(heard[1], heard[2], 'with more in it, the more is clean'); }
        const card = p.locator('#dp-hand button:not([disabled])'); for (let i = 0; i < 9 && await get(() => window.game.phase === 'play') && await card.count(); i++) { await card.first().click({ timeout: 1500 }).catch(() => {}); await p.waitForTimeout(120); }
        await p.waitForFunction(() => window.game.phase !== 'act' || !window.game.fight /* the night is over, and its film is on the way */ || window.game.fight.over, null, { timeout: 30000 }); if (await get(() => window.game.phase === 'play' && !window.game.fight.over)) { await press('#dp-end', 'e'); await p.waitForFunction(() => window.game.phase !== 'play'); }
      }
    }
    assert.deepEqual([...layers].sort(), [0, 1, 2, 3, 4, 5, 6, 7], 'all eight, one after another'); assert.ok(looked.has('camp') && looked.has('dusty')); await pace(1);
  }
  /* every line of a talk, and who's saying it */
  async function talk(k) { await phase(p, 'talk'); const { names, lines } = FINALE[k]; for (const [who, , words] of lines) { await p.waitForFunction(t => (document.querySelector('.dp-talk') || {}).textContent.includes(t), words, { timeout: 15000 }); const t = await p.innerText('.dp-talk'); if (names[who]) assert.ok(t.includes(names[who]), `${names[who]}: ${t}`); await look(`${k}-${lines.findIndex(l => l[2] === words)}`); await press('#dp-more', 'Enter'); } }
  /* film 4 the next day, before anything else; three talks, a day each; film 5 that evening, and then Gumwood; and the other talks */
  async function afterward() {
    const in1 = () => get(() => window.game.chat.people().regulars.filter(x => ['linwood', 'sweet'].includes(x)).join(' ')); assert.equal(await seen(), ORDER.slice(0, 6).join(' ')); assert.equal(await in1(), '', 'nobody new yet');
    await later(); await film(3); await phase(p, 'home'); assert.ok(await has('home4')); await p.reload(); await phase(p, 'home'); assert.equal(await in1(), 'linwood sweet'); await look('home');
    for (const k of ['polite', 'steps', 'lamps']) { await later(); await talk(k); await phase(p, 'home'); assert.ok(await has(k), k); }
    assert.match(await small(), /at the headlamp/); await down(); await film(4); await phase(p, 'title'); assert.ok(await has('home5')); await look('tonight'); await p.click('#dp-down'); await phase(p, 'path'); assert.equal(await get(() => window.game.region), 'gumwood', 'the lantern’s there'); await look('gumwood');
    await get(() => { const s = JSON.parse(localStorage['boards-pocket-v1']); delete s.last.night; localStorage['boards-pocket-v1'] = JSON.stringify(s); });      // that night is let go
    for (const [k, n] of [['pillow', 3], ['soup', 3], ['wound', 3], ['job', 3], ['sunday', 1], ['glass', 3], ['door', 3]]) { await later(n); if (k === 'sunday') { await phase(p, 'home'); assert.ok(!await has(k), 'not on a Saturday'); await later(); } await talk(k); await phase(p, 'home'); assert.ok(await has(k), k); }
    await later(9); await talk('tracks'); await phase(p, 'home'); assert.ok(await has('tracks'));
    await p.reload(); await phase(p, 'home'); // the winter scene plays only once
    assert.equal(await seen(), ORDER.join(' '), 'all of it');
    // the board of wrappers is whole, and the count is still only what was found; and any of the five films again
    const page = async k => { await p.click('#dp-goals'); await phase(p, 'board'); await p.click('#dp-side2'); await p.click(`[data-leaf="${k}"]`); };
    await page('wraps'); assert.equal(await p.locator('.dp-gaps .dp-low').count(), 2); assert.match(await p.innerText('.dp-leaf'), /6 wrappers with a word inside/); assert.equal(await p.locator('.dp-pencil').count(), 1); await look('wraps');
    await p.click('[data-leaf="stories"]'); assert.equal(await p.locator('[data-end^="home"]').count(), 5); await p.locator('[data-end="home1"]').scrollIntoViewIfNeeded(); await look('films');
    for (const [k, n] of [['home5', 4], ['home2', 1]]) { await p.click(`[data-end="${k}"]`); await reel(); await p.waitForFunction(t => document.querySelector('#dp-said').textContent.includes(t), FILMS[n].beats[0].alt); await p.click('#dp-skip'); await phase(p, 'board'); }
    await p.click('#dp-toPrac'); await phase(p, 'home');
    // whoever's turn it is has a lamp in the window, on the way down
    await down(); await phase(p, 'title'); await p.click('#dp-down'); await phase(p, 'path'); await p.waitForSelector('.dp-lamp').catch(() => { throw new Error('no lamp in a window'); }); assert.match(await p.innerText('.dp-lamp figcaption'), /^(SUN|MON|TUE|WED|THU|FRI|SAT): /); await look('lamp');
  }
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home');
    if (late) { await afterward(); assert.deepEqual(errors, []); assert.deepEqual(bad, [], `after the finale at ${at}`); return console.log(`${at}: after the last night, two films, ten talks and the winter scene, a day at a time, who comes by, the lamp, the wrappers and the films again`); }
    assert.match(await small(), /Rosa has her coat on/); await look('home'); if (still) { await p.route('**/finale.webp*', r => r.abort()); await down(); await phase(p, 'title'); assert.equal(await seen(), '', 'nothing was seen'); await p.unroute('**/finale.webp*'); await p.reload(); await phase(p, 'home'); }
    await down(); await film(0, 4); await phase(p, 'home'); assert.equal(await seen(), '', 'closed in the middle, it’s still to come'); await down(); await film(0); await phase(p, 'title'); assert.equal(await seen(), 'home1'); await look('tonight');
    // the same day it's all been said. A night later there's somebody on the mat, by day, and only once
    await p.reload(); await phase(p, 'home'); assert.doesNotMatch(await small(), /coat|light on/); await again(); await talk('mat'); await phase(p, 'home'); assert.equal(await seen(), 'home1 mat'); await p.reload(); await phase(p, 'home'); assert.match(await small(), /light on across the street/);
    // the letter, then the chair the same evening, and tonight is his
    await down(); await film(1); await talk('seat'); await phase(p, 'title'); assert.equal(await seen(), 'home1 mat home2 seat'); await p.reload(); await phase(p, 'home'); assert.match(await small(), /in the chair/); await down(); await phase(p, 'title'); assert.match(await p.innerText('#dp-panel'), /Linwood/); await look('tonight-last');
    await lastNight(); await film(2); await phase(p, 'end'); assert.equal(await seen(), 'home1 mat home2 seat last home3'); await look('pay'); await p.locator('#dp-panel .dp-go').click(); await phase(p, 'home');
    // after that every night is a night
    await p.reload(); await phase(p, 'home'); assert.doesNotMatch(await small(), /coat|light on|in the chair/); await down(); await phase(p, 'title'); assert.doesNotMatch(await p.innerText('#dp-panel'), /Linwood/);
    assert.deepEqual(errors, []); assert.deepEqual(bad, [], `the finale at ${at}`); console.log(`${at}: the end of the story so far, three films, both talks and the last night, each once, a night apart`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-finale-${width}.png`) }).catch(() => {}); console.error(at, 'finale', bad, errors, await get(() => [window.game.phase, window.game.intro && window.game.intro.on, window.game.intro && window.game.intro.beat]).catch(() => '')); throw e; } finally { await ctx.close(); }
}

/* two instruments tapped faster than they're acted out, the second one the winner: the fight ends after the last hit lands */
async function entrance(browser, width) {
  const { ctx, p, errors } = await open(browser, { width, height: 800, still: width === 320 });
  try {
    await p.goto(base);
    const link = p.locator('.hgo a.hb');
    await link.waitFor();
    await link.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    assert.ok(await link.evaluate(el => el.getBoundingClientRect().right <= innerWidth));
    await link.evaluate(el => Promise.all(el.getAnimations({ subtree: true }).map(a => a.finished)));
    if (shots) await link.screenshot({ path: path.join(shots, 'entrance-' + width + '.png') });
    // the opening (the ferry comes for Timmy: sail() in hubs/boards/pages.js), only with motion on: the browser's Back in the middle of it stays on Home, and a key goes straight on to the game
    const ferry = () => p.locator('.is-boarding').count(), clean = () => p.evaluate(() => !document.querySelector('.is-boarding') && !document.documentElement.classList.contains('hb-boarding')), ready = () => p.waitForFunction(() => window.BoardsPocketLoad && document.querySelector('.hb-cv.on')).then(() => p.waitForTimeout(600));
    if (width > 320) {
      await ready(); await link.press('Enter'); assert.equal(await ferry(), 1, 'the opening plays'); assert.equal(await p.evaluate(() => location.hash), '#harbor/play');
      await p.goBack(); await p.waitForFunction(() => !document.querySelector('.is-boarding')); await p.waitForSelector('.hb-cv.on'); assert.ok(await clean(), 'Back ends it'); await p.waitForTimeout(2200); assert.equal(await p.locator('.dp-stage').count(), 0, 'and no game opens');
      await ready(); await link.press('Enter'); await p.waitForSelector('.is-boarding'); await p.keyboard.press('Escape'); await p.waitForSelector('.dp-stage .dpl'); assert.ok(await clean(), 'a key skips it');
    } else { await link.press('Enter'); assert.equal(await ferry(), 0, 'no opening with motion off'); }
    await p.waitForSelector('#dp-new', { timeout: 60000 }).catch(async e => { console.error(errors, await p.locator('body').innerText().then(s => s.slice(-350))); throw e; });
    assert.deepEqual(errors, []);
  } finally { await ctx.close(); }
}
async function quick(browser) {
  const { ctx, p, errors } = await open(browser, { width: 390, height: 844 });
  try {
    await p.goto(GAME); await anew(p);
    // The first win has to reach the server before the pay sheet asks for its prize.
    await p.evaluate(() => {
      localStorage.setItem('sh_visitor_id', 'harbor-fixture');
      let won = false;
      window.shGame.ask = async (fn, args) => {
        if (fn === 'get_game_save') return { ok: true, n: 0 };
        if (fn === 'put_game_save') {
          won = Object.values(args.p_save.purse).some(d => d.wins === 1);
          return { ok: true, n: args.p_n + 1 };
        }
        if (fn === 'claim_boards_rewards' && won) return { ok: true, pieces: [{ id: 'ch-lamp', kind: 'outfit', name: 'Linwood’s headlamp' }], badges: ['dp-first:boards'], crowns: 25 };
        if (fn === 'get_my_shop') return { inventory: [{ id: 'ch-lamp', how: 'earned' }], equipped: {} };
        if (fn === 'equip_item') return { ok: true, equipped: window.worn = { [args.p_slot]: args.p_item } };
        return null;
      };
    });
    await p.evaluate(() => window.game.world.setSpeed(8)); await p.click('#dp-down'); await phase(p, 'question');
    const q = bank.get(await p.evaluate(() => window.game.question.id)); await p.click(`#dp-panel [data-i="${q.answer}"]`); await p.click('#dp-unsure'); await phase(p, 'verdict'); await p.waitForSelector('#dp-fight');
    await p.evaluate(() => { const f = window.game.fight; Object.assign(f, { hand: [1, 2].map(u => ({ u, id: 'scaler', up: 0 })), energy: 9 }); Object.assign(f.foes[0], { hp: 8, tartar: 0, raged: true }); });
    await p.click('#dp-fight'); await phase(p, 'play'); await p.evaluate(() => { const w = window.game.world, falls = w.foeDies; window.falls = []; w.foeDies = (...a) => { window.falls.push(document.querySelector('#dp-foeHp').textContent); return falls(...a); }; for (let i = 0; i < 2; i++) document.body.dispatchEvent(new KeyboardEvent('keydown', { key: '1', bubbles: true })); });
    assert.equal(await p.evaluate(() => window.game.fight.over), 'win'); await phase(p, 'end'); assert.deepEqual((await p.evaluate(() => window.falls)).map(t => t.split(' ')[0]), ['0'], 'the last hit lands, then the germ falls, once');
    const wear = p.getByRole('button', { name: 'Put it on' });
    await wear.waitFor();
    assert.match(await p.locator('#dp-panel').innerText(), /Linwood.s headlamp/i);
    if (shots) await p.screenshot({ path: path.join(shots, 'headlamp.png') });
    await wear.click(); await p.waitForFunction(() => window.worn?.outfit === 'ch-lamp');
    await p.click('#dp-on'); await phase(p, 'home', 'opening'); await p.waitForTimeout(1500); assert.ok(await p.evaluate(() => window.game.phase !== 'end'), 'the pay comes up once'); assert.deepEqual(errors, []); console.log('two quick instruments: the fight ends once, after the last hit');
  } finally { await ctx.close(); }
}

/* the people: somebody hired and seen at work, a hello from their card and in the practice, Mason, Rosa's two for tonight, Amara's germs on the map, one left with Theo, and a keepsake on the wall */
/* (840 nights: whoever has finished every story is sent to each place in turn, and that's Gumwood's turn however many there are, up to eight) */
/* what he takes down: a kit, a friend and how deep are chosen on tonight's sheet, go down with him, are there after a reload, and are what's offered next time */
/* the ride down is the region's own, says so to a screen reader too, and a click hurries it. When what it's waiting for never comes there's a way out, and coming back starts clean. (The ride home is in packing) */
async function rides(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => {
    // whether there's a way out is noted as the ride begins: it comes after 7 seconds, and a busy machine can take that long to look
    window.wholeRide = true; new MutationObserver((_, o) => { const b = document.querySelector('.dpl.is-trip [data-back]'); if (b) { o.disconnect(); window.outAtOnce = b.checkVisibility({ visibilityProperty: true }); } }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  } }), at = `${width}px`, name = () => p.locator('.is-trip .dpl-name').getAttribute('aria-label');
  try {
    await p.goto(GAME); await anew(p); await p.waitForFunction(() => window.BoardsPocketTrip); await p.click('#dp-down'); await p.waitForSelector('.dpl.is-trip'); assert.equal(await name(), 'Down to Gumwood'); assert.equal(await p.evaluate(() => window.outAtOnce), false, 'no way out is needed yet');
    if (shots) { await p.waitForTimeout(1600); await p.screenshot({ path: path.join(shots, `ride-down-${width}.png`) }); } await p.mouse.click(width / 2, height / 2); await phase(p, 'question'); await p.waitForSelector('.dpl', { state: 'detached' });
    // the supply bag: it opens, a click or an arrow key says what one is, and Escape puts it away
    await settled(p); await p.click('#dp-bagBtn'); await p.waitForSelector('#dp-bag[open]'); await p.keyboard.press('Enter'); await settled(p); assert.deepEqual(await wrong(p), [], 'the bag'); const tools = p.locator('.dpb-tool'), said = () => p.innerText('.dpb-card'); await tools.nth(0).click(); const one = await said(); assert.match(one, /\w{4}/); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); assert.notEqual(await said(), one); assert.equal(await p.locator('.dpb-tool[aria-pressed="true"]').count(), 1);
    if (shots) await p.screenshot({ path: path.join(shots, `bag-${width}.png`) }); await p.keyboard.press('Escape'); assert.equal(await p.locator('#dp-bag[open]').count(), 0);
    // a night in Enamel Heights, whose pictures never come
    const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 14, wins: 9 } }, bought: { 'steri:1': 200 }, best: { level: 9, 'story:gumwood': 3, ...Object.fromEntries([1, 2, 3].flatMap(i => ['before', 'after'].map(w => [`told:gumwood:${i}:${w}`, 1]))), 'told:enamel:1:before': 1 }, last: { night: { at: 1, v: tonight.pack({ night: N.create({ seed: 3, story: 1, region: 'enamel' }), q: queue.start(), asked: null, given: 0, missed: [] }) } }, clinic: { rooms: {} } };
    let stuck = []; await ctx.route(/\/game\/enamel\.webp/, r => stuck ? void stuck.push(r) : r.fallback()); await p.addInitScript(s => localStorage.setItem('boards-pocket-v1', s), JSON.stringify(save)); await p.reload(); await p.waitForSelector('#dp-carry'); await p.waitForFunction(() => window.BoardsPocketTrip); await p.click('#dp-carry'); await p.waitForSelector('.dpl.is-trip'); assert.equal(await name(), 'Back down to Enamel Heights');
    await p.waitForSelector('.is-trip [data-back]'); assert.deepEqual((await wrong(p)).filter(w => !/^dp-\w+ is under/.test(w)), [], 'waiting'); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); assert.ok(await p.evaluate(() => { const a = document.activeElement; return a.closest('.is-trip') || !a.closest('#dp-tools,.dp-hud'); }), 'nothing behind it takes the keyboard'); await p.click('.is-trip [data-back]'); await p.waitForSelector('[data-game="deep-pocket"]'); const late = stuck; stuck = null; for (const r of late) await r.fallback().catch(() => {}); await p.click('[data-game="deep-pocket"]'); await p.waitForSelector('#dp-carry'); assert.equal(await p.locator('.is-trip').count(), 0); await p.click('#dp-carry'); await phase(p, 'path'); assert.equal(await p.evaluate(() => window.game.region), 'enamel');
    assert.deepEqual(errors, []); console.log(`${at}: a ride down that is Gumwood's own, hurried by a click, and a way out when it's stuck`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-rides-${width}.png`) }).catch(() => {}); console.error(at, 'rides', errors); throw e; } finally { await ctx.close(); }
}
async function packing(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.wholeRide = true; window.DP_WHEN = { day: '2027-01-20', hour: 9.5 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a), best = { level: 9, 'story:gumwood': 3, ...PAST, ...Object.fromEntries([1, 2, 3].map(i => [`told:gumwood:${i}:after`, 1])), 'season:winter': 2027, 'friend:gingi': 3, 'friend:trep': 1, 'with:gingi': 9, 'depth:gumwood:hygienist': 1 };
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 840, wins: 9 } }, bought: {}, best, last: {}, clinic: { rooms: {} } }, look = async name => { await settled(p); if (shots) { await p.waitForTimeout(400); await p.screenshot({ path: path.join(shots, `packing-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); }, on = s => p.getAttribute(s, 'aria-pressed');
  const put = async s => { await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); }, tap = async s => { await p.locator(s).scrollIntoViewIfNeeded(); await p.waitForTimeout(400); await p.click(s); };
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await put(save); await phase(p, 'home'); await get(() => window.game.world.setSpeed(8)); await tap('#dp-tonight'); await p.waitForSelector('#dp-slot-kit'); await look('tonight'); assert.equal(await p.locator('.dp-new').count(), 4, 'each choice says what it is, the first time, and so does the mood'); await slot(p, 'kit'); await look('kit'); await slot(p, 'pal'); await look('pal'); await slot(p, 'depth'); await look('depth');
    assert.deepEqual([await on('[data-kit="student"]'), await on('[data-pal="gingi"]'), await on('[data-pal="trep"]')], ['true', 'true', 'false'], 'the friend made most often is the one who comes, until another is chosen'); assert.match(await p.innerText('#dp-deep'), /usual depth/i);
    // the student hasn't cleared a Depth, so only the first is open; the hygienist has, and may go one deeper
    await tap('#dp-deeper'); assert.match(await p.innerText('#dp-deep'), /Depth 1\b[^]*Clear it with this kit to open Depth 2/i); assert.ok(await p.isDisabled('#dp-deeper')); await slot(p, 'kit'); await tap('[data-kit="hygienist"]'); await slot(p, 'depth'); await tap('#dp-deeper'); assert.match(await p.innerText('#dp-deep'), /Depth 2\b/i); assert.equal(await p.locator('#dp-deepAll li').count(), 2); await slot(p, 'pal'); await tap('[data-pal="trep"]'); await tap('[data-pal="trep"]'); assert.deepEqual([await on('[data-pal="trep"]'), await on('[data-pal="gingi"]')], ['false', 'false'], 'tapped again, nobody comes'); await tap('[data-pal="trep"]'); await look('chosen');
    await tap('#dp-down'); await phase(p, 'path', 'pick'); const night = () => get(() => { const { kit, depth, helper } = window.game.night; return { kit, depth, helper }; }), want = { kit: 'hygienist', depth: 2, helper: { id: 'trep', nights: 0 } }; assert.deepEqual(await night(), want); assert.match(await p.innerText('.dp-sky'), /Depth 2/i); await look('map'); await p.click('#dp-bagBtn'); assert.match(await p.innerText('#dp-bagIn'), /Along with you[^]*Trep[^]*Depth 2/i); await look('bag'); await p.click('#dp-bagClose');
    await p.reload(); await phase(p, 'title'); await tap('#dp-carry'); await phase(p, 'path'); assert.deepEqual(await night(), want, 'the same after a reload');
    // by the fire, with somebody to sit with
    let camp = null; for (let seed = 1; !camp && seed < 400; seed++) player.night({ seed, region: 'gumwood', helper: { id: 'gingi', nights: 9 }, kit: 'hygienist', depth: 2 }, { p: .9 }, { step(n) { if (!camp && n.stage === 'camp') camp = JSON.parse(JSON.stringify(n)); return n; } });
    const v = tonight.pack({ night: camp, q: queue.start(), asked: null, given: N.soFar(camp).total, missed: [] }); await put({ ...save, last: { night: { at: 1, v } } }); await phase(p, 'title'); await get(() => window.game.world.setSpeed(8)); await tap('#dp-carry'); await p.waitForSelector('[data-camp="talk"]'); await look('camp'); const had = await get(() => window.game.save.money); await get(() => { const b = document.querySelector('#dp-bubble'); new MutationObserver(() => { if (!b.hidden) window.sat = 1; }).observe(b, { attributes: true, childList: true }); }); await tap('[data-camp="talk"]'); await p.waitForFunction(() => window.sat); await phase(p, 'path', 'charm'); assert.equal(await get(() => window.game.save.money), had + 52, 'what it found and the stop, and the 8% more for each Depth');
    // the end of a night: one more together, which makes ten, and a Depth cleared
    let boss = null; for (let seed = 1; !boss && seed < 400; seed++) player.night({ seed, region: 'gumwood', helper: { id: 'gingi', nights: 9 }, kit: 'hygienist', depth: 2 }, { p: .95 }, { step(n) { if (!boss && n.stage === 'fight' && n.at === n.path.stops.length - 1) boss = JSON.parse(JSON.stringify(n)); return n; } }); boss.fight.phase = 'play'; Object.assign(boss.fight, { hand: [{ u: 1, id: 'scaler', up: 0 }], energy: 9, target: 0 }); boss.fight.foes.forEach((g, i) => Object.assign(g, { hp: i ? 0 : 1, down: !!i, tartar: 0, raged: true }));
    await put({ ...save, last: { night: { at: 1, v: tonight.pack({ night: boss, q: queue.start(), asked: null, given: N.soFar(boss).total, missed: [] }) } } }); await phase(p, 'title'); await get(() => window.game.world.setSpeed(8)); await tap('#dp-carry'); await phase(p, 'play'); await p.keyboard.press('1'); await phase(p, 'end'); await p.waitForFunction(() => !document.querySelector('.dp-pays') && !document.querySelector('.dp-fly')); await look('pay'); assert.match(await p.innerText('.dp-loot'), /Gingi[^]*Block 7[^]*Depth 2[^]*Depth 3 is open/i); assert.deepEqual(await get(() => ['with:gingi', 'depth:gumwood:hygienist'].map(k => window.game.save.far(k))), [10, 2]);
    await p.locator('#dp-panel .dp-go').click(); await p.waitForSelector('.dpl.is-home'); assert.equal(await p.locator('.is-home .dpl-name').getAttribute('aria-label'), 'Home from Gumwood The Practice'); await phase(p, 'home'); await p.waitForSelector('.dpl', { state: 'detached' });
    assert.deepEqual(bad, [], `packing at ${at}`); assert.deepEqual(errors, []); console.log(`${at}: a kit, a friend and a Depth chosen, taken down and kept; a sit by the fire; a friend who grew and a Depth cleared`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-packing-${width}.png`) }).catch(() => {}); console.error(at, 'packing', bad, errors); throw e; } finally { await ctx.close(); }
}
async function people(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-01-20', hour: 9.5 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a);
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 9000, fights: 14, wins: 9 } }, bought: Object.fromEntries(['steri', 'xray', 'hygiene', 'pharmacy', 'break', 'terrarium'].map(k => [k + ':1', 1]).concat([['s:rosa', 400], ['s:amara', 600]])), best: { level: 9, 'story:gumwood': 3, ...Object.fromEntries([1, 2, 3].map(i => [`told:gumwood:${i}:after`, 1])), ...PAST, 'seen:room': 1, 'season:winter': 2027, 'friend:trep': 1 }, last: {}, clinic: { rooms: {} } };
  const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(700); await p.screenshot({ path: path.join(shots, `people-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const bubble = () => p.waitForFunction(() => { const b = document.querySelector('#dp-bubble'); return !b.hidden && b.textContent.length > 1 && b.textContent; }).then(h => h.jsonValue());
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home');
    await p.waitForFunction(() => window.game.world.here('people') && window.game.world.here('rooms')); await p.waitForTimeout(600); const here = await get(() => window.game.chat.people()); assert.deepEqual(here.staff.slice().sort(), ['amara', 'rosa']); { const over = require(src + 'rules/talk.js').neighbors(save.best, new Date(2026, 11, 23).getDay()); assert.ok(over.length, 'after the ending, one from across the street'); assert.deepEqual(here.regulars.slice(0, over.length), over); assert.equal(here.regulars.length, 3 + over.length); }
    // hired: once, for the money, and at their desk
    await p.click('#dp-build'); await phase(p, 'rooms'); await p.click('#dp-side2'); await phase(p, 'people'); await look('sheet'); assert.deepEqual(await get(() => [...document.querySelectorAll('[data-hire]')].filter(b => !b.classList.contains('dk-no')).map(b => b.dataset.hire).sort()), ['ines', 'kit', 'theo'], 'only those with a room to stand in'); const had = await get(() => window.game.save.money);
    await p.click('[data-hire="theo"]'); await p.click('#dp-doHire'); await phase(p, 'act'); const hello = await bubble(); assert.ok(hello.length > 10); await phase(p, 'people'); assert.equal(await get(() => window.game.save.money), had - 900); assert.ok(await get(() => window.game.save.staff.includes('theo') && !!window.game.world.desk('theo'))); assert.equal(await p.locator('[data-hire="theo"]').count(), 0);
    // a hello, on the card and over their head
    await p.click('[data-chat="theo"]'); assert.match(await p.innerText('.dk-quote'), /^“.+”$/); await look('hello'); if (await p.locator('[data-chat="floss"]').count()) { await p.click('[data-chat="floss"]'); assert.equal(await get(() => window.game.save.tallied('pets')), 1); }
    await p.click('#dp-toPrac'); await phase(p, 'home'); await get(() => { const W = window.game.world; W.closer(W.desk('theo'), 3); }); await p.waitForTimeout(900); const hit = await get(() => { const W = window.game.world, o = W.over('theo').page, cv = document.querySelector('.dp-game canvas'); for (let y = o.y - 10; y < o.y + 90; y += 5) for (const x of [o.x, o.x - 8, o.x + 8]) if (W.who(x, y) === 'theo' && document.elementFromPoint(x, y) === cv) return { x, y }; return null; }); assert.ok(hit, 'Theo can be tapped'); await p.mouse.click(hit.x, hit.y); await bubble(); await look('tapped'); await get(() => window.game.world.rest());
    // tonight: Rosa's two, and the one picked is the one that's seen
    await p.click('#dp-tonight'); await phase(p, 'title'); assert.equal(await p.locator('[data-pair]').count(), 2); await slot(p, 'pair'); await p.click('[data-pair="1"]'); assert.equal(await p.getAttribute('[data-pair="1"]', 'aria-pressed'), 'true'); await look('two'); const mood = await p.innerText('[data-pair="1"] em'); await p.click('#dp-down'); await phase(p, 'path', 'pick'); if (await get(() => window.game.phase) === 'pick') { await p.click('#dp-skip'); await phase(p, 'path'); }
    assert.equal(await get(() => window.game.night.mood), Object.entries(require(src + 'data/moods.js')).find(([, m]) => m.name.toLowerCase() === mood.toLowerCase())[0]); assert.ok(await get(() => window.game.night.path.stops.flat().filter(s => s.kind === 'germ').every(s => s.who && s.who.length))); await look('map');
    // Theo keeps one, once
    const bag = await get(() => window.game.night.bag.length); await p.click('#dp-trim'); await p.click('[data-slot="0"]'); await look('trim'); await p.click('#dp-slotGo'); await phase(p, 'path'); assert.equal(await get(() => window.game.night.bag.length), bag - 1); assert.equal(await p.locator('#dp-trim').count(), 0); await p.reload(); await phase(p, 'title'); assert.equal(await get(() => window.game.save.tonight.night.bag.length), bag - 1, 'still so after a reload');
    // what was earned is on the wall
    assert.ok(await get(() => window.game.things.list.some(t => t.id === 'k-gumwood:1' && t.spot))); assert.deepEqual(bad, [], `people at ${at}`); console.log(`${at}: Theo hired and said hello, Rosa's two, Amara's germs, one left at home, and a keepsake on the wall`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-people-${width}.png`) }).catch(() => {}); console.error(at, 'people', bad, errors); throw e; } finally { await ctx.close(); }
}

/* somebody has something to say that isn't about tonight (rules/friends.js): Rosa, on coming home, read to the end; the same day, nobody. It's in the almanac after, with the letters. Pip's on the last day before the end of the
   story, skipped, and kept all the same. Captain Juno's on the way down. On the smallest, words that never come hold nothing up */
async function friends(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2026-12-23', hour: 10.5 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a), WORDS = require(src + 'data/friends.js'), D = memory.today(Date.UTC(2026, 11, 23)), first = n => 1e5 - D + n; let lost = width === 320;
  await p.route('**/talk.json*', r => lost ? r.abort() : r.fallback()); const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(400); await p.screenshot({ path: path.join(shots, `friends-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const put = async s => { await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); }, far = k => get(k => window.game.save.far(k), k), tales = Object.fromEntries(Object.entries(PAST).filter(([k]) => !ORDER.includes(k) && k !== 'wait1').map(([k]) => [k, k.startsWith('told') ? first(20) : 3]));
  const best = { level: 9, 'story:gumwood': 3, ...tales, ...Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:gumwood:${k}:${w}`, first(20)]))), 'season:winter': 2026, asked: first(12), ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])) };
  const save = { v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 5000, fights: 34, wins: 21, cases: 4 } }, bought: { 'steri:1': 200, 'break:1': 1, 's:rosa': 400 }, best: { ...best, 'f:rosa': D - 4, 'f:marlo': 2e5 + D - 1 }, last: { sound: { at: 1, v: false } }, clinic: { rooms: {} } };
  async function read(id, n) { await phase(p, 'talk'); const { l } = WORDS[id][n - 1]; for (const [i, [who, words]] of l.entries()) { await p.waitForFunction(t => (document.querySelector('#dp-says') || {}).textContent === t, words, { timeout: 15000 }); assert.equal(await p.locator('#dp-who').isVisible(), !!who); assert.ok(await get(() => { const i = document.querySelector('.dp-face2'); return i.complete && i.naturalWidth > 20; }), 'there’s a face to it'); if (!i || shots) await look(`${id}${n}-${i}`); if (i % 2) await p.keyboard.press('Enter'); else await p.click('#dp-more'); } }
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await put(save); if (lost) { await phase(p, 'home'); assert.equal(await far('f:rosa'), D - 4, 'without its words it’s still to come'); lost = false; await p.reload(); }
    await read('rosa', 1); await phase(p, 'home'); assert.equal(await far('f:rosa'), 1e5 + D); await p.reload(); await phase(p, 'home'); assert.equal(await far('f:rosa'), 1e5 + D, 'one a day');
    // to read again, and the letters
    await p.click('#dp-goals'); await phase(p, 'board'); await p.click('#dp-side2'); await p.click('[data-leaf="people"]'); assert.ok(await p.locator('[data-soul]').count() > 5); assert.equal(await p.locator('[data-soul="linwood"]').count(), 0, 'not before his time'); await p.waitForFunction(() => [...document.querySelectorAll('[data-face]')].every(i => i.src && i.complete && i.naturalWidth)); assert.equal(await p.locator('[data-soul="rosa"] details').count(), 1); assert.equal(await p.locator('[data-soul="marlo"] details').count(), 2); assert.equal(await p.locator('[data-soul="pip"] details').count(), 1); await look('people'); assert.deepEqual(await get(() => { const i = document.querySelectorAll('[data-soul="marlo"] .dp-pips i'); return [i.length, document.querySelectorAll('[data-soul="marlo"] .dp-pips .dp-on').length, i[0].offsetWidth > 9]; }), [5, 2, true], 'how many of theirs there have been');
    await p.locator('[data-told="rosa:1"] summary').focus(); await p.keyboard.press('Enter'); const t = await p.innerText('[data-told="rosa:1"]'); for (const [, w] of WORDS.rosa[0].l) assert.ok(t.includes(w), w); await p.locator('[data-told="rosa:1"]').scrollIntoViewIfNeeded(); await look('told'); await p.click('[data-leaf="letters"]'); assert.match(await p.innerText('.dp-leaf'), /1 letter[\s\S]*Our dentist locked his door one winter/); assert.ok(!/Maggie/.test(await p.innerText('.dp-leaf'))); await look('letters'); await p.keyboard.press('Escape'); await phase(p, 'home');
    // the last day before the end of the story
    await put({ ...save, best: { ...save.best, asked: 0, 'f:rosa': 1e5 + D } }); await phase(p, 'talk'); assert.match(await p.innerText('.dp-talk'), /What do you do if your lamp goes out/); await p.click('#dp-skipTalk'); await phase(p, 'home'); assert.equal(await far('asked'), 1e5 - D, 'skipped, and kept');
    // after all of it, on the way down
    const all = Object.fromEntries([...ORDER, ...CODAS, 'wait1'].map(k => [k, first(9)])); await put({ ...save, best: { ...save.best, ...all, ...Object.fromEntries(Object.keys(WORDS).map(k => ['f:' + k, (k === 'juno' ? 4e5 : 5e5) + D - 2])) } }); await phase(p, 'home'); await p.click('#dp-tonight'); await read('juno', 5); await phase(p, 'title'); assert.equal(await far('f:juno'), 5e5 + D); await p.keyboard.press('Escape'); await phase(p, 'home');
    await p.click('#dp-goals'); await phase(p, 'board'); await p.click('#dp-side2'); await p.click('[data-leaf="people"]'); assert.equal(await p.locator('[data-told]').count(), 5 * await p.locator('[data-soul]:not([data-soul="linwood"],[data-soul="sweet"])').count()); assert.equal(await p.locator('[data-soul="linwood"],[data-soul="sweet"]').count(), 2); await p.locator('[data-soul="sweet"]').scrollIntoViewIfNeeded(); await look('everyone'); await p.click('[data-leaf="letters"]'); assert.match(await p.innerText('.dp-leaf'), /I kept your seat, by the oven[\s\S]*Maggie/); await look('letters-after');
    assert.deepEqual(bad, [], `friends at ${at}`); console.log(`${at}: Rosa's first by day, once, and in the almanac; the letters; Pip's skipped and kept; Captain Juno's on the way down`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-friends-${width}.png`) }).catch(() => {}); console.error(at, 'friends', bad, errors, await get(() => window.game.phase).catch(() => '')); throw e; } finally { await ctx.close(); }
}

/* the story's bones: The Harbor Molar, tapped on its table and opened from the sofa's list by key, the same issue twice; what answers a tap on the way down, by finger and by key; the wrapper, once;
   the postcard halfway, once, cut short by a tap; and on the smallest, a paper that never comes, which holds nothing up */
async function story(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2026-12-23', hour: 18.2 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a); let lost = width === 320, tries = 0;
  await p.route(/\/(more|desk)\.js/, r => { tries++; return lost ? r.abort() : r.fallback(); }); const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(500); await p.screenshot({ path: path.join(shots, `story-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  // a night of Marlo's second story, one stop along the path. On the smallest, where the map takes the whole screen, choosing what to take from it
  const stands = width === 320 ? 'pick' : 'path'; let night; for (let seed = 1; !night && seed < 400; seed++) { const n = N.create({ seed, story: 2 }); for (let k = 0; k < 12 && !(n.stage === stands && n.at === 1); k++) { if (n.stage === 'path') N.go(n, N.ways(n)[0]); else if (n.stage === 'fight') { n.fight.over = 'win'; N.settle(n); } else if (n.stage === 'pick') N.take(n, null); else if (n.stage === 'charm') N.wear(n, null); else if (n.stage === 'camp') N.camp(n, 'rest'); else N.leave(n); } if (n.stage === stands && n.at === 1 && n.hp > 0) night = n; }
  const day = Math.floor(Date.UTC(2026, 11, 23) / 864e5), best = { level: 6, 'story:gumwood': 1, 'told:gumwood:1:before': 1, 'told:gumwood:1:after': 1e5 - day + 1, 'told:gumwood:2:before': 1, 'flowers:gumwood': 2, 'season:winter': 2026, climb: 1, ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])) };
  const save = { v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 4 } }, bought: { 'steri:1': 200 }, best, last: { eve: { at: Date.UTC(2026, 11, 23), v: { won: true, run: 1, who: 'patient5', friends: ['trep'], bloom: true, again: false } }, sound: { at: Date.UTC(2026, 11, 23, 19), v: false } }, clinic: { rooms: {} } };
  const put = async s => { await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); }, said = () => p.waitForFunction(() => { const b = document.querySelector('#dp-bubble'); return !b.hidden && b.textContent.length > 1 && b.textContent; }).then(h => h.jsonValue());
  try {
    assert.ok(night, 'a night to stand in'); await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await put(save); await phase(p, 'home'); await p.waitForFunction(() => window.game.world.here('people')); await p.waitForTimeout(700);
    if (lost) { await p.click('#dp-see'); await phase(p, 'waiting'); await p.click('#dp-paper'); await p.waitForFunction(() => /No paper today/.test(document.querySelector('#dp-shout').textContent)); assert.equal(await get(() => window.game.phase), 'waiting'); lost = false; await p.click('#dp-paper'); await phase(p, 'paper'); assert.ok(tries > 1, 'and asked for again'); await p.click('#dp-fold'); await phase(p, 'waiting'); await p.keyboard.press('Escape'); await phase(p, 'home'); }
    // on its table, under a finger
    await get(() => window.game.world.closer([45, 9, 165], 3)); await parked(p, 'molar'); const spot = await get(() => { const W = window.game.world, o = W.over('molar').page, cv = document.querySelector('.dp-game canvas'); for (let y = o.y - 10; y < o.y + 50; y += 4) for (const x of [o.x, o.x - 8, o.x + 8]) if (W.who(x, y) === 'molar' && document.elementFromPoint(x, y) === cv) return { x, y }; return null; }); assert.ok(spot, 'the paper can be tapped');
    await p.mouse.click(spot.x, spot.y); await phase(p, 'paper'); await look('paper'); const text = () => p.innerText('.dp-molar'), one = await text(); assert.match(one, /The Harbor Molar[\s\S]*From the lighthouse[\s\S]*Small ads/i); assert.match(one, /Local germ changes sides/); assert.match(one, /Trep came home/); assert.ok(!/undefined|null|\{/.test(one), one); assert.equal(await p.locator('.dp-m-ads li').count(), 4);
    await p.click('#dp-fold'); await phase(p, 'home'); await get(() => window.game.world.rest()); await p.click('#dp-see'); await phase(p, 'waiting'); await look('waiting'); await p.focus('#dp-paper'); await p.keyboard.press('Enter'); await phase(p, 'paper'); assert.equal(await text(), one, 'the same issue'); await p.keyboard.press('Escape'); await phase(p, 'home', 'waiting');
    // on the way down
    await put({ ...save, last: { ...save.last, night: { at: 1, v: tonight.pack({ night, q: queue.start(), asked: null, given: N.soFar(night).total, missed: [] }) } } }); await phase(p, 'title'); await p.waitForTimeout(300); await p.click('#dp-carry'); await phase(p, stands); await p.waitForSelector('[data-hot="wrap"]');
    // the buttons go with the camera, which is still coming to rest: one by the edge is there for a moment, and then off the picture
    await get(async () => { const at = () => [...document.querySelectorAll('.dp-spy')].map(b => b.hidden || b.style.translate).join(); for (let was = '', same = 0; same < 6;) { await new Promise(r => setTimeout(r, 120)); const now = at(); same = now === was ? same + 1 : 0; was = now; } }); await look('path');
    const hots = () => get(() => [...document.querySelectorAll('.dp-spy')].filter(b => !b.hidden).map(b => b.dataset.hot)), all = await hots(); assert.ok(all.length >= (height < 500 || width < 360 ? 2 : 4), `${all}`); assert.ok(all.includes('wrap')); assert.ok(await get(() => [...document.querySelectorAll('.dp-spy')].every(b => b.getAttribute('aria-label').length > 5)));
    const other = all.find(k => k !== 'wrap'); await p.click(`[data-hot="${other}"]`); const first = await said(); await p.focus(`[data-hot="${other}"]`); await p.keyboard.press('Enter'); await p.waitForFunction(t => document.querySelector('#dp-bubble').textContent !== t, first); await look('says'); assert.equal(await get(() => window.game.phase), stands, 'nothing else moves');
    const covered = await get(() => { const b = document.querySelector('#dp-bubble').getBoundingClientRect(); if (b.top < 0 || b.bottom > innerHeight) return true; const s = document.querySelector('#dp-panel').getBoundingClientRect(); if (b.right > s.left && b.top < s.bottom && b.bottom > s.top + 12) return true; const t = document.querySelector('#dp-tools').getBoundingClientRect(); return b.right > t.left && b.top < t.bottom && b.bottom > t.top; }); assert.ok(!covered, 'what is said is not under the buttons');
    await p.click('[data-hot="wrap"]'); assert.match(await p.innerText('#dp-about'), /A candy wrapper[\s\S]*kept/i); await look('wrapper'); await p.click('#dp-aboutClose'); { const left = await hots(); assert.ok(!left.includes('wrap') && left.includes(other), `what's there to notice is still the region's: ${left}`); } assert.ok(await get(() => window.game.save.has('wrap:gumwood')));
    // the path opens out, once a story night
    await get(() => { window.cards = 0; new MutationObserver(() => { if (document.querySelector('.dp-post')) window.cards++; }).observe(document.querySelector('.dp-game'), { attributes: true, attributeFilter: ['class'] }); }); if (stands === 'pick') { await p.click('#dp-skip'); await phase(p, 'charm', 'path'); if (await get(() => window.game.phase === 'charm')) { await p.click('#dp-skip'); await phase(p, 'path'); } } await p.locator('#dp-panel .dp-go').click(); await p.waitForSelector('.dp-post'); await p.waitForTimeout(500); if (shots) await p.screenshot({ path: path.join(shots, `story-postcard-${width}.png`) }); await p.mouse.click(width / 2, height / 2); await p.waitForFunction(() => !document.querySelector('.dp-post')); await p.waitForFunction(() => window.game.phase !== 'act'); await look('after');
    assert.ok(await get(() => window.game.save.has('view:gumwood2') && window.cards > 0)); await p.reload(); await phase(p, 'title'); await p.click('#dp-carry'); await p.waitForFunction(() => !['act', 'title', 'load'].includes(window.game.phase)); assert.equal(await p.locator('.dp-post').count(), 0, 'and not again');
    assert.deepEqual(bad, [], `story at ${at}`); console.log(`${at}: the paper read twice, ${all.length} things to notice, a wrapper found, and one postcard`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-story-${width}.png`) }).catch(() => {}); console.error(at, 'story', bad, errors); throw e; } finally { await ctx.close(); }
}

/* a region after the first, for whoever has finished the one before: tonight's sheet goes there by itself and can be told not to, its script and pictures come with the first night, its person tells their story, and it's still
   there after a reload. On the phone its first night is really won, and the scene after it told; the boat's size opens on the one after the last, owed. On the smallest its script can't be fetched at first, which costs nothing.
   map: does the way bend out of sight, and how many stops have ripples by them */
const NEXT = {
  enamel: { name: /Enamel Heights/, tonight: /snow up there[\s\S]*Acid snow[\s\S]*2 of your Block/, first: /Dot[\s\S]*Buns first/, spots: ['mine', 'post', 'snowman', 'hut', 'fizz'], map: [false, 0], end: 'groove', better: /That tooth feels better/i, after: /arguing with the spoon/, second: /past the mine/ },
  canals: { name: /The Canals/, tonight: /Wisps on the water[\s\S]*Hidden canal[\s\S]*ripples/, first: /Captain Juno[\s\S]*not a patient/, spots: ['hump', 'signs', 'poles', 'belltower', 'washing'], map: [true, 1], end: 'brokenfile', better: /gone quiet/i, after: /hear the engine/, second: /Behind the wall/ },
  bridgeworks: { name: /The Bridgeworks/, tonight: /loose at the Bridgeworks[\s\S]*Cable car[\s\S]*over the next stop/, first: /Gus[\s\S]*not tired/, spots: ['pontic', 'clock', 'hook', 'tires', 'braces', 'gauge'], map: [false, 0], car: true, end: 'highspot', better: /jaw’s had a rest/i, after: /It isn’t the clocks/, second: /along the towers/ },
  papilla: { name: /Papilla Meadows/, tonight: /White coats[\s\S]*The mushroom[\s\S]*every third turn/, first: /Fern[\s\S]*didn’t plant it/, spots: ['hum', 'bench', 'pond', 'washing', 'stairs', 'sign'], map: [false, 0], end: 'crater', better: /weeding done/i, after: /It’s thrush\. Your steroid inhaler can help yeast grow\. Try these drops\. Rinse and spit after using the inhaler\./, second: /through the houses/i },
  echo: { name: /Echo Caverns/, tonight: /Dark tonight[\s\S]*The dark[\s\S]*right answer in a row/, first: /Professor Quill[\s\S]*I’ve seen this one/, spots: ['mast', 'horn', 'rose', 'organ', 'sign', 'dark', 'rail'], map: [false, 0], end: 'nerve', better: /ache gone/i, after: /Your teeth are fine/, second: /Between the churches/ },
  redline: { name: /The Red Line/, tonight: /All aboard\. The Gauge is in the last car\.[\s\S]*The train[\s\S]*every third turn/, first: /Nell[\s\S]*tackle box/, spots: ['map', 'cord', 'cases', 'gates', 'cells', 'wind'], map: [false, 0], end: 'gauge', better: /settled right down/i, after: /Your pressure was too high twice tonight, so cleaning can wait\. See your doctor about it and the pill\. Don’t stop it on your own\./, second: /Past Liver Junction/ },
  fair: { name: /The Night Fair/, tonight: /Every light’s on[\s\S]*The stalls[\s\S]*one bet/, first: /Pip[\s\S]*I’ve got a loose tooth\. Look\. LOOK\. I can do it with just my tongue\./, spots: ['bigwheel', 'cans', 'kept', 'poster', 'organ', 'barrel'], map: [false, 0], end: 'mirrormaze', better: /one very brave shark/i, after: /All clean/, second: /Head behind the stalls tonight\. The Jawbreaker’s at the end/ },
};
async function region(browser, { width, height, still, dark }, E = 'enamel') {
  const O = NEXT[E], done = Object.keys(NEXT).slice(0, Object.keys(NEXT).indexOf(E));
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2027-01-20', hour: 18.2 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a); let lost = width === 320, asked = 0;
  const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(500); await p.screenshot({ path: path.join(shots, `region-${E}-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const told = (r, n) => Object.fromEntries([1, 2, 3].filter(k => k <= n).flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))), best = { level: 9, open: 36, 'story:gumwood': 3, ...told('gumwood', 3), 'flowers:gumwood': 9, 'wrap:gumwood': 1, ...Object.assign({}, ...done.map(r => ({ [`story:${r}`]: 3, [`wrap:${r}`]: 1, ...told(r, 3) }))), 'season:winter': 9999, ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])) };
  const save = { v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 9, wins: 6 } }, bought: { 'steri:1': 200 }, best, last: { sound: { at: Date.UTC(2027, 0, 20), v: false } }, clinic: { rooms: {} } };
  const put = async s => { await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); }, sheet = () => p.innerText('#dp-panel'), far = k => get(k => window.game.save.far(k), k);
  let held = null; await p.route(/\/(more|desk)\.js/, r => lost && !held ? new Promise(go => { held = () => r.fallback().then(go); }) : r.fallback());      // at 320 the second script comes in late
  await p.route(`**/${E}.js*`, r => { asked++; return lost ? r.abort() : r.fallback(); });
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]');
    if (width === 844) { // closed before the last scene was told: it's owed, and there is something from her to keep
      await put({ ...save, best: { ...best, ['story:' + E]: 3, ...told(E, 3), [`told:${E}:3:after`]: 0 } }); await p.waitForSelector('#dp-line', { state: 'attached', timeout: 40000 }); await look('owed'); await p.click('#dp-skip'); await phase(p, 'home'); assert.ok(await far(`told:${E}:3:after`)); await p.reload(); await phase(p, 'home'); assert.ok(await get(() => window.game.things.list.some(t => t.id === 'k-enamel:1')));
    }
    await put(save); await phase(p, 'home'); assert.equal(asked - (width === 844 ? asked : 0), 0, 'nothing of it before it is needed'); await p.click('#dp-tonight');
    const whole = async () => { // the lamp menu, which comes with the second script
      await p.waitForSelector('#dp-at-' + E); assert.match(await sheet(), O.name); assert.match(await sheet(), O.tonight); assert.deepEqual(await get(() => [...document.querySelectorAll('[data-at]')].map(b => b.dataset.at)), opened(r => best['story:' + r] || 0), 'the acts open one after another'); await look('tonight');
      await p.click('#dp-at-gumwood'); await p.waitForFunction(() => /Red Complex has grown back/.test(document.querySelector('#dp-panel').innerText)); assert.equal(await get(() => window.game.region), 'gumwood'); await p.click('#dp-at-' + E); await p.waitForFunction(t => new RegExp(t).test(document.querySelector('#dp-panel').innerText), O.tonight.source);
    };
    if (lost) { assert.match(await sheet(), /^Night 10\n[\s\S]*Headlamp on, and in/, 'a plain sheet stands in until the second script is here'); await look('plain'); } else await whole();
    if (lost) { // the second script comes in while a finger is on the button: the sheet waits for it to lift, and the tap counts
      assert.ok(held, 'the second script was asked for');
      // a sheet still sliding in when a slow machine stops drawing takes no taps till it's there: the button would go from under the finger (BUG-221)
      await p.click('#dp-toPrac'); await phase(p, 'home');
      const early = await get(async () => { const hold = document.head.appendChild(document.createElement('style')); hold.textContent = '.dp-game #dp-panel{animation-play-state:paused!important}'; /* held from its first frame: a busy machine can look only once it's in (BUG-232) */ document.querySelector('#dp-tonight').click(); const s = document.querySelector('#dp-panel'); while (s.hidden || !document.querySelector('#dp-down')) await new Promise(r => setTimeout(r, 5)); const a = s.getAnimations(); a.forEach(x => x.pause()); await new Promise(r => setTimeout(r, 700)); const was = s.style.pointerEvents; a.forEach(x => x.finish()); hold.remove(); return [a.length > 0, was]; }); assert.deepEqual(early, [true, 'none'], 'a sheet on its way in takes no taps');
      await p.click('#dp-down', { trial: true }); await p.mouse.down(); held(); await p.waitForFunction(() => window.BoardsPocketMore); await p.waitForTimeout(600); await p.mouse.up();
    } else await p.click('#dp-down');
    if (lost) { await p.waitForFunction(t => new RegExp(t + ' couldn’t load').test(document.querySelector('.dp-game').innerText), O.name.source); lost = false; assert.equal(await get(k => JSON.parse(localStorage['boards-pocket-v1']).best[k] || 0, 'story:' + E), 0); await p.reload(); await phase(p, 'home'); await p.click('#dp-tonight'); await whole(); await p.click('#dp-down'); }
    await phase(p, 'talk'); assert.match(await sheet(), O.first); assert.ok(await get(() => { const i = document.querySelector('.dp-face2'); return i.complete && i.naturalWidth > 20; }), 'whoever it is has a face'); await look('talk'); await p.click('#dp-skipTalk'); await phase(p, 'path'); assert.equal(await get(() => window.game.night.region), E); await look('map');
    if (height > 500 && width > 360) await p.waitForFunction(l => [...document.querySelectorAll('.dp-spy')].some(b => !b.hidden && l.includes(b.dataset.hot)), O.spots);
    assert.deepEqual(await get(() => (l => [l.filter(t => /bend/i.test(t)).length > 2, l.filter(t => /ripples/.test(t)).length])([...document.querySelectorAll('.dp-stop')].map(b => b.getAttribute('aria-label')))), O.map, 'what the map keeps to itself');
    { const seen = () => get(() => document.querySelector('.dp-map canvas').toDataURL()), a = await seen(); await p.waitForTimeout(400); assert.equal(a === await seen(), !!still, still ? 'the map holds still for somebody who asked for that' : 'the map moves'); }
    await p.locator('#dp-panel .dp-go').click(); await arrive(p); const foes = await get(() => window.game.fight.foes.map(f => f.id)); assert.ok(foes.every(id => (GERMS[id] || GERMS[PARTS[id].of]).region === E), `${foes}`); await look('question');
    await p.reload(); await phase(p, 'title'); await p.click('#dp-carry'); await phase(p, 'question'); assert.deepEqual(await get(() => [window.game.region, window.game.night.region, window.game.fight.foes.map(f => f.id)]), [E, E, foes], 'the same night, in the same place'); await look('again');
    if (E === 'fair') { // a night with something in the pocket, and a bet: one a stop, and it still says so after a reload
      const x = N.create({ seed: 3, story: 1, region: E }); x.earned.tips = 60; await put({ ...save, best: { ...best, [`told:${E}:1:before`]: 1 }, last: { ...save.last, night: { at: 1, v: tonight.pack({ night: x, q: queue.start(), asked: null, given: 0, missed: [] }) } } }); await phase(p, 'title'); await p.click('#dp-carry'); await phase(p, 'path'); await p.click('#dp-stalls'); await p.waitForSelector('[data-bet]'); assert.equal(await p.locator('[data-bet]:not([disabled])').count(), N.STALLS.filter(b => b.stake <= 60).length); await look('stalls');
      await p.click('#dp-noBet'); await p.click('#dp-stalls'); await p.click('[data-bet="0"]'); await phase(p, 'path'); const [spent, bet, tips] = await get(() => [window.game.night.spent, window.game.night.bet, window.game.night.earned.tips]); assert.deepEqual([spent, tips], [N.STALLS[0].stake, 60 + (bet ? N.STALLS[0].pays : 0)]); assert.equal(await p.locator('#dp-stalls').count(), 0, 'one a stop'); await p.reload(); await phase(p, 'title'); await p.click('#dp-carry'); await phase(p, 'path'); assert.equal(await p.locator('#dp-stalls').count(), 0, 'and closing it doesn’t bring it back');
    }
    if (width === 390) { // the last fight of the first night, won
      let n; for (let seed = 1; !n && seed < 4000; seed++) { const x = N.create({ seed, story: 1, region: E }); for (let k = 0; k < 40 && x.stage !== 'over' && !n; k++) { if (x.stage === 'path') { const ways = N.ways(x), last = x.at + 2 === x.path.stops.length; N.go(x, ways[0]); if (last) n = x; } else if (x.stage === 'fight') { x.fight.over = 'win'; N.settle(x); } else if (x.stage === 'pick') N.take(x, null); else if (x.stage === 'charm') N.wear(x, null); else if (x.stage === 'camp') N.camp(x, 'rest'); else N.leave(x); } }
      assert.ok(n && n.fight && n.fight.foes.some(f => f.id === O.end), O.end + ' at the bottom of the first night'); n.hp = n.max; n.fight.foes.forEach(f => { f.hp = 1; f.tartar = 0; }); await put({ ...save, best: { ...best, [`told:${E}:1:before`]: 1 }, last: { ...save.last, night: { at: 1, v: tonight.pack({ night: n, q: queue.start(), asked: null, given: N.soFar(n).total, missed: [] }) } } }); await phase(p, 'title'); await get(() => window.game.world.setSpeed(8)); await p.click('#dp-carry');
      for (let i = 0; i < 12; i++) { await phase(p, 'question', 'end'); if (await get(() => window.game.phase === 'end')) break; await p.waitForFunction(() => document.querySelector('#dp-panel').style.pointerEvents !== 'none'); await p.click(`#dp-panel [data-i="${await get(() => window.game.question.answer)}"]`); await p.click('#dp-sure'); await p.click('#dp-fight'); await phase(p, 'play', 'end'); const card = p.locator('#dp-hand button:not([disabled])'); while (await get(() => window.game.phase === 'play') && await card.count()) { await card.first().click().catch(() => {}); await p.waitForTimeout(250); } if (await get(() => window.game.phase === 'play')) await p.click('#dp-end'); }
      await phase(p, 'end'); assert.deepEqual([await far('story:' + E), await far('story:gumwood')], [1, 3]); assert.match(await sheet(), O.better); await look('pay'); await p.click('#dp-on'); await phase(p, 'talk'); assert.match(await sheet(), O.after); await p.click('#dp-skipTalk'); await phase(p, 'home'); assert.ok(await far(`told:${E}:1:after`)); await p.click('#dp-tonight'); assert.match(await sheet(), O.second, 'and the second night is next');
    }
    if (width === 1366 && O.map[1]) { // whoever is met where the ripples are: there's a prize in the side canal, and it says so
      let n; for (let seed = 1; !n && seed < 4000; seed++) { const x = N.create({ seed, story: 0, region: E }); for (let k = 0; k < 40 && x.stage !== 'over' && !n; k++) { if (x.stage === 'path') { const ways = N.ways(x), st = x.path.stops[x.at + 1]; N.go(x, ways.find(i => st[i].side) ?? ways[0]); if (x.path.stops[x.at][x.way].side && x.stage === 'encounter') n = x; } else if (x.stage === 'fight') { x.fight.over = 'win'; N.settle(x); } else if (x.stage === 'pick') N.take(x, null); else if (x.stage === 'charm') N.wear(x, null); else if (x.stage === 'camp') N.camp(x, 'rest'); else N.leave(x); } }
      await put({ ...save, best: { ...best, ['story:' + E]: 3, ...told(E, 3) }, last: { ...save.last, night: { at: 1, v: tonight.pack({ night: n, q: queue.start(), asked: null, given: N.soFar(n).total, missed: [] }) } } }); await phase(p, 'title'); await p.click('#dp-carry'); await phase(p, 'encounter'); await p.click('#dp-walkOn'); await p.waitForFunction(() => /A side canal/.test(document.querySelector('#dp-shout').innerText)); await look('found');
    }
    if (width !== 320 && O.car) { // the cable car: once a night, over the next stop to the one after, by finger or by key
      let n, over; for (let seed = 1; !over && seed < 4000; seed++) { n = N.create({ seed, story: 0, region: E }); N.go(n, 0); n.fight.over = 'win'; N.settle(n); while (n.stage !== 'path') n.stage === 'pick' ? N.take(n, null) : N.wear(n, null); if (n.path.stops[2][0].kind === 'encounter') over = n.path.stops[1][0].kind; }
      await put({ ...save, best: { ...best, ['story:' + E]: 3, ...told(E, 3) }, last: { ...save.last, night: { at: 1, v: tonight.pack({ night: n, q: queue.start(), asked: null, given: N.soFar(n).total, missed: [] }) } } }); await phase(p, 'title'); await p.click('#dp-carry'); await phase(p, 'path'); assert.equal(await p.locator('.dp-stop.dp-car').count(), 1, 'one stop the car goes to');
      const picked = () => get(() => document.querySelector('.dp-stop[aria-pressed=true]').dataset.stop); if (width === 390) await p.click('[data-stop="2"]'); else await p.keyboard.press('ArrowRight'); assert.equal(await picked(), '2'); assert.match(await sheet(), /once a night/); assert.match(await p.innerText('#dp-goThere'), /cable car/); await look('car');
      await p.click('#dp-goThere'); await p.waitForFunction(() => /Up and over/.test(document.querySelector('#dp-shout').innerText)); await phase(p, 'encounter'); await look('rode'); assert.deepEqual(await get(() => [window.game.night.swapped, window.game.night.at, window.game.night.path.stops[2][0].kind]), [true, 1, over], 'and what it went over is next'); await p.reload(); await phase(p, 'title'); await p.click('#dp-carry'); await phase(p, 'encounter'); await p.click('#dp-walkOn'); await phase(p, 'path'); assert.equal(await p.locator('.dp-stop.dp-car').count(), 0, 'and not twice');
    }
    assert.deepEqual(bad, [], `region at ${at}`); console.log(`${at}: ${E} chosen, fetched, begun and picked up again${width === 390 ? ', and its first night won' : ''}`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-region-${E}-${width}.png`) }).catch(() => {}); console.error(at, 'region', E, bad, errors, await get(() => JSON.stringify({ phase: window.game && window.game.phase, taps: window.lastTaps, panel: (document.querySelector('#dp-panel') || {}).innerText?.slice(0, 200) })).catch(() => '')); /* BUG-221: a tap on Go down was lost, once or twice */ throw e; } finally { await ctx.close(); }
}

/* the notice board: from its button, by finger and by key, and from the yard. A job collected and one swapped, the milestones that were reached while nobody was looking, every page of the almanac, what "I'm sure" is worth with
   too few answers and then with enough, its keepsake put up, and the first night after a while away. more: the second script never comes, once, and is asked for again */
/* No database, even for reads. open() blocks external traffic and the only server here is this page's fixture. */
async function classmates(browser, size) {
  const { width } = size, { ctx, p, errors, events } = await open(browser, size);
  const ids = [...bank.values()].filter(q => !q.fig && !q.img && q.type === 'mcq').slice(0,16).map(q => q.id);
  const look = async name => {
    await settled(p);
    if (shots) await p.screenshot({ path: path.join(shots, name + '-' + width + '.png') });
    assert.deepEqual(errors, [], name); assert.deepEqual(await wrong(p), [], name);
  };
  try {
    await p.addInitScript(ids => {
      window.DP_WHEN = { day: '2027-04-22', hour: 10.5 };
      localStorage['boards-pocket-v1'] = JSON.stringify({ v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 2600, fights: 9, wins: 5 } }, bought: { 'steri:1': 200, 'hygiene:1': 300, 'xray:1': 450 }, best: { level: 6, 'story:gumwood': 1, 'told:gumwood:1:after': 1 }, last: {} });
      window.stubTown = () => {
        const guest = { name: 'Poppy', visit: 'a'.repeat(24) }, calls = window.calls = [];
        const week = { ok:true, week:{ week:'2026-12-21', seed:43, kit:'student', mood:'fog', region:'gumwood', n:ids.length, people:1 }, stamps:9, board:[{ rank:1, name:'<Poppy>', pct:88 }] };
        window.shGame.ask = async (fn,args) => {
          calls.push([fn,args]);
          switch (fn) {
            case 'get_game_town': return { ok:true, named:!!window.named, tonight:6, doors:[guest] };
            case 'get_game_gifts': return { ok:true, gifts:[{ ...guest, id:9, gift:1, d:'2026-12-22' }] };
            case 'get_game_clinic': return { ok:true, name:guest.name, clinic:{ rooms:{ wait:2, op:2, library:1, garden:2, lab:1, steri:2, hygiene:1 }, staff:['theo'] } };
            case 'leave_game_gift': return { ok:true, left:calls.filter(([k]) => k === fn).length === 1 };
            case 'get_game_boss': return { ok:true, boss:{ month:'2026-12-01', hp:4800, hits:3126, mine:82 }, last:{ month:'2026-11-01', hp:1000, hits:1000, mine:7, statue:true } };
            case 'start_game_week': week.you = { ids, started:'2026-12-22', done:false }; return week;
            case 'get_game_week': return week;
            case 'finish_game_week':
              if (calls.filter(([k]) => k === fn).length === 1) return { ok:false, error:'left', left:1 };
              week.stamps++; Object.assign(week.you, { done:true, right:4, of:16, pct:25 }); return { ok:true, ...week.you };
            default: return null;
          }
        };
      };
    }, ids);
    await p.goto(GAME); await phase(p,'home');
    await p.evaluate(() => { window.stubTown(); window.game.world.setSpeed(8); });
    await p.click('#dp-class'); await p.waitForSelector('#dp-name');
    assert.deepEqual(await p.evaluate(() => calls.map(x => x[0]).filter(x => !x.includes('save'))), ['get_game_town']);
    await p.evaluate(() => window.named = true); await p.click('#dp-retry'); await p.waitForSelector('#dp-round'); await look('town');
    await p.click('#dp-giant'); await p.waitForSelector('.dp-giant img[src]'); await p.waitForSelector('.dp-statues img[src]'); await look('boss');
    await p.click('#dp-return'); await p.click('#dp-mail'); await p.click('#dp-door0'); await phase(p,'visit'); await p.keyboard.press('+'); await look('clinic');
    await p.click('#dp-gift'); await look('gifts'); assert.equal(await p.locator('.dp-gifts button').count(),12);
    await p.click('#dp-gift4'); await p.waitForSelector('#dp-gift:disabled'); assert.deepEqual(await p.evaluate(() => calls.find(x => x[0] === 'get_game_clinic')[1]), { p_key:'a'.repeat(24) });
    assert.equal(await p.evaluate(() => calls.find(x => x[0] === 'leave_game_gift')[1].p_gift),5);
    await p.click('#dp-townBack'); await p.click('#dp-doors'); await p.click('#dp-door0'); await p.click('#dp-gift'); await p.click('#dp-gift0'); await p.waitForSelector('#dp-gift:disabled'); assert.match(await p.innerText('#dp-gift'), /Already/);
    await p.click('#dp-townBack'); await p.click('#dp-round'); await look('weekly'); assert.match(await p.innerText('#dp-panel'), /<Poppy>/);
    if (width !== 390) return;
    const normal = () => p.evaluate(() => { const s = window.game.save; return [s.money,s.fights,s.wins,s.tonight,s.levels]; }), before = await normal();
    await p.click('#dp-startWeek'); await phase(p,'path');
    assert.deepEqual(await p.evaluate(() => window.game.night.path), N.create({ seed:43, kit:'student', mood:'fog', region:'gumwood' }).path);
    const h = hands(p, events, async () => {});
    await h.night(i => i < 4);
    await p.click('#dp-check'); await p.waitForFunction(() => window.game.save.far('stamps') === 10);
    assert.deepEqual(events.map(a => a.qid),ids); assert.deepEqual(await normal(),before);
    const score = Math.round(100 * events.filter(a => a.correct === (a.conf === 'sure')).length / 16);
    assert.deepEqual(await p.evaluate(() => calls.find(x => x[0] === 'finish_game_week')[1].p_sure),score);
    assert.match(await p.innerText('#dp-panel'), /4 of 16 right/); assert.deepEqual(errors,[]);
  } catch (e) { console.error(errors, await p.evaluate(() => [window.game?.phase, document.body.innerText.slice(-350)])); throw e; }
  finally { await ctx.close(); }
}

async function board(browser, { width, height, still, dark }) {
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before: () => { window.DP_WHEN = { day: '2026-12-23', hour: 10.5 }; } }), at = `${width}px`, bad = [], get = (f, a) => p.evaluate(f, a); let lost = width === 320;
  await p.route(/\/(more|desk)\.js/, r => lost ? r.abort() : r.fallback()); const look = async name => { await settled(p); if (shots) { await p.waitForTimeout(400); await p.screenshot({ path: path.join(shots, `board-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const best = { level: 9, 'story:gumwood': 3, ...PAST, ...Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:gumwood:${k}:${w}`, 1]))), 'flowers:gumwood': 7, 'season:winter': 2026, climb: 4, 'friend:gingi': 3, 'friend:trep': 1, 'with:gingi': 5, 'met:gingi': 1, 'met:trep': 1, 'met:fuso': 1, 'beat:calculus': 1, 'wrap:gumwood': 1, 'tool:mirror': 1, 'tool:bridge': 1, 'depth:student': 1, 'kit:student': 1, 'kit:hygienist': 1, ...Object.fromEntries(Object.keys(LESSONS).filter(k => k !== 'board').map(k => ['seen:' + k, 1])) };
  const harbor = [...HARBOR.things, HARBOR.paper, HARBOR.floor], jobs = [{ id: 'pet', b: 0 }, { id: 'use:mirror', n: 0 }, { id: 'nights', b: 11 }], put = async s => { await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(s)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home'); };
  const save = { v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 2000 + harbor.reduce((n, t) => n + t[2], 0), fights: 14, wins: 11, cases: 4, good: 3, pets: 5, back: 6, sure: 12, right: 10, maybe: 9, well: 4, jobs: 2 } }, bought: { 'steri:1': 200, 'xray:1': 1, 'hygiene:1': 1, ...Object.fromEntries(harbor.map(t => [`d:${t[0]}:1`, t[2]])) }, best, met: { germ: 'b', charm: '15' }, last: { board: { at: 1, v: { jobs, was: [], day: '' } }, eve: { at: Date.UTC(2026, 11, 22), v: { won: true, run: 1, who: 'patient5', friends: [], bloom: false, again: false } } }, clinic: { rooms: {} } };
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await put(save); await p.waitForFunction(() => window.game.world.here('people'));
    if (lost) { await p.click('#dp-goals'); await p.waitForFunction(() => /Try again/.test(document.querySelector('#dp-shout').textContent)); assert.equal(await get(() => window.game.phase), 'home'); lost = false; await p.click('#dp-goals'); await phase(p, 'board'); await p.keyboard.press('Escape'); await phase(p, 'home'); }
    // what was reached some other way was noticed on the way in, and the job that's done has its number on the button
    await p.waitForFunction(() => window.game.save.far('a:nights') === 1 && document.querySelector('#dp-goals i')); await look('home'); assert.equal(await p.innerText('#dp-goals i'), '1');
    await p.focus('#dp-goals'); await p.keyboard.press('Enter'); await phase(p, 'board'); if (width === 320) assert.equal(await p.locator('.dp-new').count(), 0, 'explained once'); else assert.match(await p.innerText('.dp-new'), /jobs/i); assert.equal(await p.locator('.dp-slip').count(), 3); await look('jobs');
    const money = () => get(() => window.game.save.money), had = await money(); await p.locator('[data-paid]').dblclick({ delay: 1 }).catch(() => {}); assert.equal(await money(), had + 40, 'paid, once'); assert.equal(await p.locator('.dp-slip').count(), 3, 'and another one is up'); assert.equal(await get(() => window.game.save.tallied('jobs')), 3); assert.equal(await get(() => window.game.save.far('a:jobs')), 1, 'the third job is a milestone');
    assert.equal(await p.locator('[data-swap]').count(), 3, 'a double tap on Collect swaps nothing'); await p.waitForTimeout(650); const up = () => get(() => window.game.save.board.jobs.map(j => j.id)), was = await up(); await p.locator('[data-swap]').last().focus(); await p.keyboard.press('Enter'); const now = await up(); assert.equal(now.filter(id => !was.includes(id)).length, 1, 'one is swapped'); assert.equal(await p.locator('[data-swap]').count(), 0, 'one a day'); assert.ok(await get(() => document.activeElement.closest('.dp-game') && document.activeElement !== document.body), 'the keyboard has somewhere to be'); await look('swapped');
    // the milestones: twenty shelves, sixty of them, and what a far one waits for
    await p.focus('#dp-side1'); await p.keyboard.press('Enter'); assert.equal(await p.locator('.dp-goal').count(), 20); const total = await get(() => Object.entries(window.game.save.data.best).filter(([k]) => k.startsWith('a:')).reduce((n, [, v]) => n + v, 0)); assert.equal(await p.innerText('.dp-page .dp-says'), `${total} of 60`); await p.click('[data-shelf="stories"]'); assert.match(await p.innerText('.dk-card'), /All three[\s\S]*8 regions’ stories/); await look('milestones'); await get(() => document.querySelector('[data-shelf="ideas"]').scrollIntoView()); await look('milestones-low');
    // the almanac, a page at a time
    await p.click('#dp-side2'); const leaf = async k => { await p.click(`[data-leaf="${k}"]`); assert.equal(await p.getAttribute(`[data-leaf="${k}"]`, 'aria-pressed'), 'true'); if (k === 'germs') await p.waitForFunction(() => document.querySelectorAll('.dp-germ img').length > 3); await look(k); return p.innerText('.dp-leaf'); };
    const germs = await leaf('germs'); assert.match(germs, /Gingi[\s\S]*Friends, 3 nights/); assert.match(germs, /Not met yet/); assert.ok(!/undefined|null|NaN/.test(germs), germs); assert.match(await leaf('tools'), /of \d+ found/); assert.match(await leaf('charms'), /3 of \d+ carried/); const b = p.locator('.dp-bits button:not(:disabled)').last(); await b.focus(); await p.keyboard.press('Enter'); assert.equal(await b.getAttribute('aria-pressed'), 'true');
    assert.match(await leaf('ideas'), /0 ideas met/); const sure = await leaf('sure'); assert.match(sure, /8 more times/); assert.equal((sure.match(/Not yet/g) || []).length, 2); assert.match(await leaf('wraps'), /kept/); await leaf('radio'); await p.waitForSelector('[data-tune]'); await look('radio-tunes'); assert.match(await p.innerText('.dp-leaf'), /1 of 10 tunes[\s\S]*Harbor\s*Yours/); assert.equal(await p.locator('[data-tune]:not(:disabled)').count(), 1); await p.click('[data-tune="radio_harbor"]'); assert.match(await p.innerText('.dp-leaf .dp-lead'), /The sound is off|on next/); await leaf('stories'); await p.locator('.dp-leaf summary').first().click(); assert.match(await p.innerText('.dp-tale'), /Marlo/); await look('story-open');
    await p.keyboard.press('Escape'); await phase(p, 'home');
    // the board itself, out in front of the practice, and a keepsake in the box beside it
    await get(() => { const W = window.game.world; W.closer([97, 9, 262], 3); }); await p.waitForFunction(() => { const o = window.game.world.over('board').page, was = window.dpWas; window.dpWas = o; return was && Math.hypot(o.x - was.x, o.y - was.y) < .05; }, null, { polling: 250 }); if (shots) await look('yard');
    // the middle of what can be tapped: at its edge, somebody walking by is nearer, and takes the tap (Marlo does)
    await settled(p);      // the shield that stops a second tap is still up for a moment after the almanac closes, and nothing under it can be tapped
    const spot = await get(() => { const W = window.game.world, o = W.over('board').page, cv = document.querySelector('.dp-game canvas'), on = []; for (let y = o.y - 10; y < o.y + 90; y += 4) for (let x = o.x - 40; x <= o.x + 40; x += 4) if (W.who(x, y) === 'board' && document.elementFromPoint(x, y) === cv) on.push([x, y]); return on.length ? { x: on.reduce((n, q) => n + q[0], 0) / on.length, y: on.reduce((n, q) => n + q[1], 0) / on.length } : null; }); assert.ok(spot, 'the board can be tapped'); await p.mouse.click(spot.x, spot.y); await phase(p, 'board').catch(async e => { throw new Error(`the tap on the board: ${await get(s => [window.game.world.who(s.x, s.y), window.game.phase, (document.querySelector('.dp-bubble') || {}).textContent].join(', '), spot)}\n${e.message}`); }); await p.click('#dp-toPrac'); await phase(p, 'home');
    await get(() => window.game.world.rest()); await p.click('#dp-look-pot'); await phase(p, 'place'); await look('box'); await p.keyboard.press('Escape'); await phase(p, 'home');
    // enough answers to say something, and back after a while
    await put({ ...save, best: { ...best, here: memory.today(Date.UTC(2026, 10, 20)) }, purse: { d: { ...save.purse.d, sure: 140, right: 121, maybe: 60, well: 31 } }, last: { ...save.last, eve: { ...save.last.eve, at: Date.UTC(2026, 10, 20) } } }); await p.evaluate(() => { localStorage['boards-pocket-v1:sure'] = JSON.stringify({ b: 0, u: { pharm: [30, 27, 12, 5], perio: [22, 15, 9, 6] } }); });
    await p.waitForFunction(() => window.game.save.far('a:honest') === 2); await p.click('#dp-goals'); await phase(p, 'board'); await p.click('#dp-side2'); assert.match(await leaf('sure'), /you’re right 86% of the time[\s\S]*52%[\s\S]*By subject/); await look('sure-enough'); await p.keyboard.press('Escape'); await phase(p, 'home');
    await p.click('#dp-tonight'); await phase(p, 'title'); assert.match(await p.innerText('.dp-sheet'), /Good to see you/); await look('back'); await p.click('#dp-down'); await p.waitForFunction(() => window.game.night); assert.equal(await get(() => window.game.night.gentle), true);
    assert.deepEqual(bad, [], `board at ${at}`); console.log(`${at}: the notice board by tap and by key, a job paid and one swapped, ${total} milestones, eight pages of the almanac, and a gentle first night back`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-board-${width}.png`) }).catch(() => {}); console.error(at, 'board', bad, errors); throw e; } finally { await ctx.close(); }
}

/* no WebGL: play through the opening with the Canvas renderer */
/* Settings, from the gear: every switch and the dial, by click and by key, kept after a reload; how to play; a harder night; and starting over */
async function settings(browser, { width, height }) {
  const at = `${width}px`, { ctx, p, errors } = await open(browser, { width, height, guide: true }), bad = [], get = f => p.evaluate(f), look = async name => { await settled(p); if (shots) { await p.waitForTimeout(400); await p.screenshot({ path: path.join(shots, `settings-${name}-${width}.png`) }); } bad.push(...(await wrong(p)).map(w => `${name}: ${w}`)); assert.deepEqual(errors, [], name); };
  const shut = () => p.waitForSelector('#dp-settings', { state: 'detached' }), on = id => p.getAttribute('#dp-' + id, 'aria-checked'), save = { v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 5000, fights: 4, wins: 2 } }, bought: { 'steri:1': 200 }, best: { level: 9, 'story:gumwood': 3, ...PAST, ...Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:gumwood:${k}:${w}`, 1]))), 'season:winter': 2026, ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])) }, last: {}, met: { tip: 'f'.repeat(20) }, clinic: { rooms: {} } };
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]'); await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify(save)); await p.evaluate(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await phase(p, 'home'); await p.waitForFunction(() => window.game.tips);
    await p.click('#dp-gear'); await p.waitForSelector('#dp-settings[open]'); await look('first'); assert.equal(await p.getAttribute('[data-mode="normal"]', 'aria-checked'), 'true'); assert.deepEqual([await on('tips'), await on('quick'), await on('shake')], ['true', 'false', 'true']);
    await p.click('[data-mode="hard"]'); await p.keyboard.press('ArrowRight'); assert.equal(await p.getAttribute('[data-mode="super"]', 'aria-checked'), 'true'); assert.match(await p.innerText('.dk-read'), /Super hard[\s\S]*Questions[\s\S]*Money/); await look('super');
    for (const id of ['tips', 'quick', 'shake']) { const was = await on(id); await p.focus('#dp-' + id); await p.keyboard.press('Enter'); assert.notEqual(await on(id), was, id); }
    await p.click('#dp-set1'); await p.waitForSelector('#dp-how details'); assert.match(await p.innerText('.dk-manual'), /How to play[\s\S]*Eight words[\s\S]*Keys[\s\S]*About/i); await p.locator('#dp-how summary').nth(1).click(); await look('how'); await p.click('#dp-set0'); await p.keyboard.press('Escape'); await shut(); assert.equal(await get(() => document.activeElement.id), 'dp-gear', 'back where it was opened from');
    await p.reload(); await phase(p, 'home'); assert.deepEqual(await get(() => { const s = window.game.save; return [s.mode, s.tips, s.pref('quick', false), s.pref('shake', true)]; }), ['super', false, true, false], 'kept');
    await p.click('#dp-tonight'); await phase(p, 'title'); await p.click('#dp-down'); await p.waitForFunction(() => window.game.night); assert.equal(await get(() => window.game.night.mode), 'super'); await phase(p, 'path', 'question', 'talk'); await p.click('#dp-gear'); await p.waitForSelector('#dp-settings[open]'); assert.match(await p.innerText('.dk-read'), /Super hard/); assert.equal(await p.locator('#dp-erase').count(), 0, 'not in the middle of a night'); await look('night'); await p.click('[data-mode="easy"]'); assert.match(await p.innerText('.dk-read'), /From your next night/); await p.click('#dp-setDone'); await shut(); assert.equal(await get(() => window.game.night.mode), 'super', 'tonight stays as it was');
    await get(() => { window.game.save.keep(null); }).catch(() => {}); await p.evaluate(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify({ ...save, last: { mode: { at: 1, v: 'easy' } } })); await p.reload(); await phase(p, 'home'); await p.click('#dp-gear'); await p.click('#dp-erase'); await look('over'); await p.click('#dp-keepIt'); assert.equal(await get(() => window.game.save.money), 4800); await p.click('#dp-erase'); await p.click('#dp-eraseIt'); await shut(); await p.waitForFunction(() => window.game.save.money === 0); assert.deepEqual(await get(() => [window.game.save.mode, Object.keys(window.game.save.data.bought).length]), ['easy', 0], 'a new practice, as hard as it was');
    assert.deepEqual(bad, [], `settings at ${at}`); console.log(`${at}: the settings, every switch and the dial, kept; how to play; a harder night; and a new practice`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-settings-${width}.png`) }).catch(() => {}); console.error(at, 'settings', bad, errors); throw e; } finally { await ctx.close(); }
}
async function noWebGL(browser) {
  const { ctx, p } = await open(browser, { width: 390, height: 844, before: () => { const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return /webgl/.test(k) ? null : get.call(this, k, ...a); }; } });
  try {
    await p.goto(GAME); await p.waitForSelector('#dp-new');
    assert.ok(await p.locator('#dp-view').evaluate(c => !!c.getContext('2d')));
    await p.keyboard.press('Enter');
    await p.waitForFunction(() => document.activeElement.id === 'dp-on');
    await p.keyboard.press('Shift+Tab');
    assert.equal(await p.evaluate(() => document.activeElement.id), 'dp-skip');
    await p.keyboard.press('Enter');
    await p.waitForSelector('#dp-know'); await p.click('#dp-know');
    await p.click('#dp-around'); await phase(p, 'home'); await p.click('#dp-gear'); assert.equal(await p.getAttribute('#dp-simple', 'aria-checked'), 'true', 'and Settings says so'); await p.click('#dp-setDone');
    if (shots) await p.screenshot({ path: path.join(shots, 'no-webgl.png') });
    await p.click('#dp-tonight'); await phase(p, 'title');
    console.log('no WebGL: simple graphics through the first day');
  } finally { await ctx.close(); }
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
  {
    const { ctx, p } = await open(browser, { ...size, sounds, before: () => { window.DP_SOUND = '/sounds/'; } });
    try {
      // Delay the script past the first tap. A fresh gesture must start the player in the film.
      let release;
      const gate = new Promise(resolve => { release = resolve; });
      await p.route('**/game/sound.js*', async route => { await gate; await route.fulfill({ path: path.join(root, 'hubs/boards/game/sound.js') }); }, { times: 1 });
      await p.goto(GAME); await p.click('#dp-new');
      release();
      await p.waitForFunction(() => window.BoardsPocketSound && window.game.sound.doing === 'waiting');
      assert.equal(await p.evaluate(() => window.game.sound.state.ctx), null);
      await p.click('#dp-on');
      await p.waitForFunction( () => window.game.sound.state.ctx === 'running');
    } finally { await ctx.close(); }
    asked.length = 0;
  }
  const { ctx, p, errors, events } = await open(browser, { ...size, sounds, before: () => { window.DP_SOUND = '/sounds/'; } }), { answer } = hands(p, events, async () => {});
  const now = () => p.evaluate(() => { const { node, ac, ...s } = window.game.sound.state; return s; }), until = (what, f, ...a) => p.waitForFunction(f, a, { timeout: 15000 }).catch(async () => { throw new Error(`${what}: ${JSON.stringify(await now())}`); }), start = async () => { await phase(p, 'title'); await p.evaluate(() => window.game.world.setSpeed(8)); await p.waitForTimeout(400); };
  try {
    // Muting before starting persists across reloads.
    await p.goto(GAME); await p.waitForSelector('#dp-new'); assert.equal(await p.getAttribute('#dp-mute', 'aria-pressed'), 'true'); await p.click('#dp-mute'); await p.click('#dp-new'); await p.waitForSelector('#dp-skip'); await settled(p); assert.deepEqual(await wrong(p), []); if (shots) await p.screenshot({ path: path.join(shots, 'sound-title.png') });
    await p.click('#dp-skip'); await p.click('#dp-know', { timeout: 30000 }); assert.equal(await p.locator('#dp-hush').count(), 0); await p.click('#dp-lamp'); await phase(p, 'question'); assert.deepEqual(asked, [], 'nothing is downloaded with sound off'); assert.equal(await p.getAttribute('#dp-mute', 'aria-pressed'), 'false');
    await p.reload(); await phase(p, 'title'); assert.equal(await p.getAttribute('#dp-mute', 'aria-pressed'), 'false', 'mute survives reload'); await start(); await p.click('#dp-carry'); await phase(p, 'question'); assert.equal((await now()).ctx, null);
    // the speaker turns it on where you are: the region's song, with its tune out of the way of the question
    await p.click('#dp-mute'); await until('it plays', () => { const s = window.game.sound.state; return s.ctx === 'running' && s.song === 'gumwood' && s.now && s.now.on.includes('fight') && s.air === 'gumwood' && s.packs.length === 2; }); assert.equal((await now()).asking, true); assert.equal(asked[0], 'fx', 'what a tap needs comes first'); assert.ok(!asked.some(f => /spark|theme|boss|rain|wind|birds|crickets/.test(f)), 'only what is playing');
    await answer(true, true, true); const s = await now(); assert.deepEqual([s.asking, s.streak, s.heat], [true, 1, 1], 'it waits while he reads why, too'); assert.ok(s.voices.length <= 12);
    // off again: it all stops, and stays stopped
    await p.click('#dp-mute'); await until('it stops', () => window.game.sound.state.ctx === 'suspended' && !window.game.sound.state.now); const n = asked.length; await p.waitForTimeout(700); assert.equal(asked.length, n);
    // how loud each is, kept
    const says = async (what, re) => { await p.click('#dp-gear'); await until(what, ([re]) => new RegExp(re).test((document.querySelector('#dp-doing') || {}).textContent), re); await p.click('#dp-setDone'); }; await says('the help says it is off', '^Sound is off'); await p.click('#dp-mute'); await says('and that it plays', '^Sound is playing'); await p.click('#dp-gear'); await p.locator('#dp-music').scrollIntoViewIfNeeded(); await p.locator('#dp-music').fill('40'); await p.locator('#dp-effects').fill('0'); if (shots) await p.screenshot({ path: path.join(shots, 'sound-mix.png') }); await p.click('#dp-setDone'); await p.reload(); await start(); assert.deepEqual(await p.evaluate(() => [window.game.save.volume('music'), window.game.save.volume('effects')]), [.4, 0]); await p.click('#dp-gear'); assert.equal(await p.inputValue('#dp-music'), '40'); await p.click('#dp-setDone');
    // music that never comes: the game goes on
    broken = 'gumwood'; await p.click('#dp-carry'); await phase(p, 'verdict', 'play', 'question', 'act'); await until('the effects still play', () => window.game.sound.state.packs.length === 2); assert.equal((await now()).now, null);
    // at the practice, what is outside is heard: a wet spring morning, which clears up; then a summer night
    broken = ''; const sky = w => p.evaluate(w => { window.DP_WHEN = w; }, w), heard = (what, f) => until(what, f); assert.deepEqual((await now()).outside, {}, 'no weather down in the burrow');
    await p.addInitScript(() => { window.DP_WHEN = { day: '2027-04-22', hour: 10, weather: { rain: 1, wind: .6 } }; localStorage.setItem('boards-pocket-v1', JSON.stringify({ v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 3 } }, bought: { 'steri:1': 200 }, best: { level: 4, 'story:gumwood': 1, 'told:gumwood:1:after': 1, 'seen:room': 1 }, last: { sound: { at: Date.now(), v: true } }, clinic: { rooms: {} } })); }); asked.length = 0; await p.reload(); await phase(p, 'home'); await p.mouse.click(160, 200); await heard('rain and wind', () => { const s = window.game.sound.state; return s.air === 'practice' && s.outside.rain === 1 && s.outside.wind && !s.outside.birds; }); assert.ok(!asked.includes('air-birds') && !asked.includes('air-crickets'), 'only what there is to hear');
    await sky({ day: '2027-04-22', hour: 10, weather: { rain: 0, wind: .6 } }); await heard('birds after the rain', () => { const s = window.game.sound.state.outside; return s.birds > .5 && !s.rain; }); await sky({ day: '2027-07-15', hour: 23, weather: { rain: 0, wind: .6 } }); await heard('crickets at night', () => { const s = window.game.sound.state.outside; return s.crickets > .9 && !s.birds; });
    if (await p.getAttribute('#dp-mute', 'aria-pressed') === 'true') { await p.click('#dp-mute'); await heard('off', () => { const s = window.game.sound.state; return !s.air && !Object.keys(s.outside).length; }); }
    // and Enamel Heights has its own songs, its own air and its own effects
    await p.addInitScript(() => { const told = r => Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))), s = JSON.parse(localStorage.getItem('boards-pocket-v1')); s.best = { ...s.best, level: 9, 'story:gumwood': 3, 'wrap:gumwood': 1, ...told('gumwood'), 'told:enamel:1:before': 1 }; s.last.sound = { at: Date.now(), v: true }; localStorage.setItem('boards-pocket-v1', JSON.stringify(s)); }); asked.length = 0; await p.reload(); await phase(p, 'home'); await p.click('#dp-tonight'); await p.click('#dp-down'); await phase(p, 'path');
    await heard('Enamel Heights', () => { const s = window.game.sound.state; return /^enamel2?$/.test(s.song) && s.now && s.air === 'enamel' && s.packs.includes('fx-enamel'); }); assert.ok(!asked.some(f => /^gumwood|air-gumwood|air-enamel3/.test(f)), `${asked}`);
    // and so have the Canals
    await p.addInitScript(() => { const told = r => Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))), s = JSON.parse(localStorage.getItem('boards-pocket-v1')); s.best = { ...s.best, level: 12, 'story:enamel': 3, 'wrap:enamel': 1, ...told('enamel'), 'told:canals:1:before': 1 }; s.last = { sound: { at: Date.now(), v: true } }; localStorage.setItem('boards-pocket-v1', JSON.stringify(s)); }); asked.length = 0; await p.reload(); await phase(p, 'home'); await p.click('#dp-tonight'); await p.click('#dp-at-canals'); await p.click('#dp-down'); await phase(p, 'path');
    await heard('the Canals', () => { const s = window.game.sound.state; return /^canals2?$/.test(s.song) && s.now && s.air === 'canals' && s.packs.includes('fx-canals'); }); assert.ok(!asked.some(f => /^gumwood|^enamel|air-gumwood|air-enamel|air-canals3/.test(f)), `${asked}`);
    // and the Bridgeworks
    await p.addInitScript(() => { const told = r => Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))), s = JSON.parse(localStorage.getItem('boards-pocket-v1')); s.best = { ...s.best, level: 15, 'story:canals': 3, 'wrap:canals': 1, ...told('canals'), 'told:bridgeworks:1:before': 1 }; s.last = { sound: { at: Date.now(), v: true } }; localStorage.setItem('boards-pocket-v1', JSON.stringify(s)); }); asked.length = 0; await p.reload(); await phase(p, 'home'); await p.click('#dp-tonight'); await p.click('#dp-at-bridgeworks'); await p.click('#dp-down'); await phase(p, 'path');
    await heard('the Bridgeworks', () => { const s = window.game.sound.state; return /^bridgeworks2?$/.test(s.song) && s.now && s.air === 'bridgeworks' && s.packs.includes('fx-bridgeworks'); }); assert.ok(!asked.some(f => /^gumwood|^enamel|^canals|air-gumwood|air-enamel|air-canals|air-bridgeworks3/.test(f)), `${asked}`);
    // and Papilla Meadows
    await p.addInitScript(() => { const told = r => Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))), s = JSON.parse(localStorage.getItem('boards-pocket-v1')); s.best = { ...s.best, level: 18, 'story:bridgeworks': 3, 'wrap:bridgeworks': 1, ...told('bridgeworks'), 'told:papilla:1:before': 1 }; s.last = { sound: { at: Date.now(), v: true } }; localStorage.setItem('boards-pocket-v1', JSON.stringify(s)); }); asked.length = 0; await p.reload(); await phase(p, 'home'); await p.click('#dp-tonight'); await p.click('#dp-at-papilla'); await p.click('#dp-down'); await phase(p, 'path');
    await heard('Papilla Meadows', () => { const s = window.game.sound.state; return /^papilla2?$/.test(s.song) && s.now && s.air === 'papilla' && s.packs.includes('fx-papilla'); }); assert.ok(!asked.some(f => /^gumwood|^enamel|^canals|^bridgeworks|air-gumwood|air-enamel|air-canals|air-bridgeworks|air-papilla3/.test(f)), `${asked}`);
    // and Echo Caverns
    await p.addInitScript(() => { const told = r => Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))), s = JSON.parse(localStorage.getItem('boards-pocket-v1')); s.best = { ...s.best, level: 21, 'story:papilla': 3, 'wrap:papilla': 1, ...told('papilla'), 'told:echo:1:before': 1 }; s.last = { sound: { at: Date.now(), v: true } }; localStorage.setItem('boards-pocket-v1', JSON.stringify(s)); }); asked.length = 0; await p.reload(); await phase(p, 'home'); await p.click('#dp-tonight'); await p.click('#dp-at-echo'); await p.click('#dp-down'); await phase(p, 'path');
    await heard('Echo Caverns', () => { const s = window.game.sound.state; return /^echo2?$/.test(s.song) && s.now && s.air === 'echo' && s.packs.includes('fx-echo'); }); assert.ok(!asked.some(f => /^gumwood|^enamel|^canals|^bridgeworks|^papilla|air-gumwood|air-enamel|air-canals|air-bridgeworks|air-papilla|air-echo3/.test(f)), `${asked}`);
    // and the Red Line
    await p.addInitScript(() => { const told = r => Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))), s = JSON.parse(localStorage.getItem('boards-pocket-v1')); s.best = { ...s.best, level: 24, 'story:echo': 3, 'wrap:echo': 1, ...told('echo'), 'told:redline:1:before': 1 }; s.last = { sound: { at: Date.now(), v: true } }; localStorage.setItem('boards-pocket-v1', JSON.stringify(s)); }); asked.length = 0; await p.reload(); await phase(p, 'home'); await p.click('#dp-tonight'); await p.click('#dp-at-redline'); await p.click('#dp-down'); await phase(p, 'path');
    await heard('the Red Line', () => { const s = window.game.sound.state; return /^redline2?$/.test(s.song) && s.now && s.air === 'redline' && s.packs.includes('fx-redline'); }); assert.ok(!asked.some(f => /^gumwood|^enamel|^canals|^bridgeworks|^papilla|^echo|air-gumwood|air-enamel|air-canals|air-bridgeworks|air-papilla|air-echo|air-redline3/.test(f)), `${asked}`);
    // and the Night Fair
    await p.addInitScript(() => { const told = r => Object.fromEntries([1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))), s = JSON.parse(localStorage.getItem('boards-pocket-v1')); s.best = { ...s.best, level: 27, 'story:redline': 3, 'wrap:redline': 1, ...told('redline'), 'told:fair:1:before': 1 }; s.last = { sound: { at: Date.now(), v: true } }; localStorage.setItem('boards-pocket-v1', JSON.stringify(s)); }); asked.length = 0; await p.reload(); await phase(p, 'home'); await p.click('#dp-tonight'); await p.click('#dp-at-fair'); await p.click('#dp-down'); await phase(p, 'path');
    await heard('the Night Fair', () => { const s = window.game.sound.state; return /^fair2?$/.test(s.song) && s.now && s.air === 'fair' && s.packs.includes('fx-fair'); }); assert.ok(!asked.some(f => /^gumwood|^enamel|^canals|^bridgeworks|^papilla|^echo|^redline|air-gumwood|air-enamel|air-canals|air-bridgeworks|air-papilla|air-echo|air-redline|air-fair3/.test(f)), `${asked}`);
    assert.deepEqual(errors, []); await p.evaluate(() => window.game.close()); assert.equal((await now()).ctx, null); console.log('sound: sound on by default, silent until then, and the right song in the right place');
  } finally { await ctx.close(); }
}

/* past Depth 6, the first quiet stop in a region is a picture with no words, once (world/quiet.js). Two regions at each size, so all eight between them */
async function quiet(browser, { width, height, still, dark }) {
  const { REGIONS } = require('../../src/boards/pocket/data/regions.js'), deep = require('../pocket/deep.js'), { ctx, p, errors } = await open(browser, { width, height, still, dark }), get = (f, a) => p.evaluate(f, a), k = SIZES.findIndex(s => s.width === width), KINDS = ['camp', 'peddler', 'encounter'];
  const best = { level: 27, open: 36, ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])) }; for (const { id } of REGIONS) { best['story:' + id] = 3; best['wrap:' + id] = 1; for (const i of [1, 2, 3]) for (const w of ['before', 'after']) best[`told:${id}:${i}:${w}`] = 1; }
  /* he walks from the path to the stop. A picture that comes is held there (its 7 seconds are the game's own, so they're slowed), and everything about it noted the moment it does */
  const carry = async () => { await phase(p, 'title'); await get(() => { window.pic = null; new MutationObserver(() => { const el = document.querySelector('.dp-game'); if (!el || !el.dataset.quiet || window.pic) return; window.pic = { of: el.dataset.quiet }; window.game.world.setSpeed(.001); }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-quiet'] }); window.game.world.setSpeed(6); }); await p.locator('#dp-carry').click(); };
  const walk = async (R, depth, more = {}) => { const { night } = deep(R, { depth }); await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify({ v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 30, wins: 24 } }, bought: { 'steri:1': 200 }, best: { ...best, ...more }, last: { sound: { at: Date.now(), v: false }, night: { at: Date.now(), v: tonight.pack({ night, q: queue.start(), asked: null, given: N.soFar(night).total, missed: [] }) } }, clinic: { rooms: {} } }));
    await get(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await carry(); await phase(p, 'path'); await p.locator(`[data-stop="${night.at + 1}"]`).click(); await p.locator('#dp-goThere').click(); };
  const came = async (R, why) => { await phase(p, ...KINDS); assert.equal(await get(() => window.pic), null, `${R}: ${why}`); assert.ok(await p.locator('#dp-panel').isVisible(), `${R}: the stop is there`); };
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]');
    for (const [i, { id: R }] of REGIONS.filter((r, i) => i % 4 === k).entries()) {
      await walk(R, 7); await p.waitForFunction(() => window.pic); await settled(p); if (shots) await p.screenshot({ path: path.join(shots, `quiet-${R}-${width}.png`) });
      const now = await get(() => ({ of: window.pic.of, at: document.querySelector('.dp-game').dataset.quiet, said: document.querySelector('#dp-said').textContent, seen: ['hud', 'play', 'panel', 'bubble', 'tags'].filter(k => { const e = document.querySelector('#dp-' + k); return e && !e.hidden && e.getClientRects().length && e.innerText.trim(); }), kept: window.game.save.far('q:' + window.pic.of) }));
      assert.deepEqual(now, { of: R, at: R, said: require(`../../src/boards/pocket/regions/${R}-quiet.js`).say, seen: [], kept: 1 }, `${R}: its picture, told to a screen reader, with nothing written over it`);
      if (i) { await p.reload(); await carry(); await came(R, 'closed in the middle of it, it is gone'); }
      else { if (width === 1366) await p.keyboard.press('Enter'); else await p.mouse.click(40, height / 2); await get(() => window.game.world.setSpeed(6)); await phase(p, ...KINDS); assert.equal(await get(() => document.querySelector('.dp-game').dataset.quiet), undefined, `${R}: a tap or a key ends it`); }
      await walk(R, 7, { ['q:' + R]: 1 }); await came(R, 'only once'); if (!i) { await walk(R, 6); await came(R, 'not at Depth 6'); assert.equal(await get(R => window.game.save.far('q:' + R), R), 0); }
    }
    assert.deepEqual(errors, []); console.log(`quiet ${width}px: a picture past Depth 6, once, and nothing written on it`);
  } finally { await ctx.close(); }
}

/* the guide (ui/coach.js): every tip it has, each where the game really comes up with it. The card is whole, beside what it's about, and can be answered by hand and by key; nothing behind it can be
   played; each is shown once, and not again after a reload. Then the small labels, by hover, by key and by a finger that's held, and the book in Settings with its switch */
async function tips(browser, { width, height, still, dark }, part) {
  const { TIPS } = require(src + 'data/guide.js'), before = () => { 
    // a dialog's close event comes with the next frame, and when frames are slow the next tip can be up by then: every one is late here
    addEventListener('close', e => { if (e.target.id !== 'dp-coach' || e.late) return; e.stopImmediatePropagation(); setTimeout(() => e.target && document.getElementById('dp-coach').dispatchEvent(Object.assign(new Event('close'), { late: true })), 600); }, true);
    window.DP_WHEN = { day: '2027-01-20', hour: 18 }; window.stubTown = () => { window.shGame.ask = async fn => fn === 'get_game_town' ? { ok: true, named: true, tonight: 6, doors: [{ name: 'Poppy', visit: 'a'.repeat(24) }] } : fn === 'get_game_gifts' ? { ok: true, gifts: [] } : fn === 'get_game_boss' ? { ok: true, boss: { month: '2026-12-01', hp: 4800, hits: 3126, mine: 82 } } : fn === 'get_game_week' ? { ok: true, week: { week: '2026-12-21', seed: 43, kit: 'student', mood: 'fog', region: 'gumwood', n: 10, people: 1 }, stamps: 0, board: [] } : null; }; };
  const { ctx, p, errors } = await open(browser, { width, height, still, dark, before, guide: true, touch: true }), at = `${width}px`, get = (f, a) => p.evaluate(f, a), bad = [], seen = new Set(), up = () => get(() => window.game.tips && window.game.tips.now);
  const load = async (s, want = []) => { await get(([s, l]) => { localStorage['boards-pocket-v1'] = s; localStorage['boards-pocket-tips-again'] = l; }, [JSON.stringify({ ...s, met: { tip: 'f'.repeat(Math.ceil(TIPS.length / 4)) } }), want.join(' ')]); await get(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await p.waitForFunction(() => window.game && window.game.tips); };
  const settledAt = async k => { await phase(p, k); await over(p); };
  /* what's up now, looked at a step at a time and answered. key: by Enter, or by a click */
  let turns = 0;
  async function answer(id) {
    for (let i = 0; i < 9 && await up() === id; i++) {
      await p.waitForTimeout(still ? 380 : 520); await p.waitForFunction(() => !document.querySelector('#dp-coach').getAnimations({ subtree: true }).some(a => a.playState === 'running' && a.effect.getComputedTiming().endTime !== Infinity)); const key = ++turns % 3 === 0;
      const r = await get(() => { const c = document.querySelector('.dp-coached'), q = c.getBoundingClientRect(), rings = [...document.querySelectorAll('.dp-rings i')].map(x => x.getBoundingClientRect()), o = [], W = innerWidth, H = innerHeight, on = document.querySelector('#dp-coachOn').getBoundingClientRect();
        if (q.left < 0 || q.top < 0 || q.right > W || q.bottom > H) o.push(`the card is off the screen: ${[q.left, q.top, q.right, q.bottom].map(Math.round)}`); if ([...c.querySelectorAll('h2,p,button')].some(x => { const r = x.getBoundingClientRect(); return x.scrollWidth > x.clientWidth + 1 || r.width && (r.left < q.left || r.right > q.right || r.bottom > q.bottom); })) o.push('its words don’t fit'); if (!rings.length) o.push('it’s about nothing');
        for (const x of rings) { if (x.left < 0 || x.top < 0 || x.right > W || x.bottom > H) o.push('a ring is off the screen'); const a = Math.max(0, Math.min(q.right, x.right) - Math.max(q.left, x.left)) * Math.max(0, Math.min(q.bottom, x.bottom) - Math.max(q.top, x.top)); if (a > x.width * x.height * .5 && x.width * x.height < W * H * .2) o.push('the card is over what it’s about'); }
        if (on.height < 43.5) o.push('a small button'); if (!document.querySelector('#dp-coach').contains(document.activeElement)) o.push('the keyboard is somewhere else'); if (!document.querySelector('#dp-coach').matches(':modal')) o.push('the game can be played under it'); return o; });
      const title = await p.innerText('#dp-coachH'); bad.push(...r.map(w => `${id}, “${title}”: ${w}`)); if (shots) await p.screenshot({ path: path.join(shots, `tip-${id}-${i + 1}-${width}.png`) });
      if (key) await p.keyboard.press('Enter'); else await p.click('#dp-coachOn'); await p.waitForFunction(([id, t]) => window.game.tips.now !== id || document.querySelector('#dp-coachH').textContent !== t, [id, title]);
    }
    seen.add(id);
  }
  /* these, one after another: coming back to the screen is what brings up the next. Two people talking hold one up, and the game's clock falls behind under 8 frames a second: 11 seconds of talk were over 15 in CI */
  async function here(k, want) {
    await settledAt(k); for (let left = want.length; left > 0; left--) { const id = await p.waitForFunction(() => window.game.tips.now, null, { timeout: 60000 }).then(h => h.jsonValue(), () => null); if (!id) break; await answer(id); if (left > 1) await get(k => window.game.tips.at(k), k); }
    for (const w of want) if (!seen.has(w)) bad.push(`${k}: ${w} never came up`);
  }
  const base0 = { v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 5000, fights: 12, wins: 8 } }, bought: { 'steri:1': 200 }, best: { level: 9, 'story:gumwood': 3, 'season:winter': 2027 }, last: {}, clinic: { rooms: {} } };
  const copy = n => JSON.parse(JSON.stringify(n)), make = (o, ok) => { for (let seed = 1; seed < 600; seed++) { let out = null; player.night({ seed, kit: 'student', rooms: {}, ...o }, { p: .9 }, { step(n) { if (!out && ok(n)) out = copy(n); return n; } }); if (out) return out; } throw new Error('no such night'); };
  const down = async (night, want) => { await load({ ...base0, last: { night: { at: 1, v: tonight.pack({ night, q: queue.start(), asked: null, given: N.soFar(night).total, missed: [] }) } } }, want); await settledAt('title'); await get(() => window.game.world.setSpeed(8)); await p.click('#dp-carry'); }, stop = async (night, k, want) => { await down(night, want); await here(k, want); };
  try {
    await p.goto(base + '#harbor'); await p.waitForSelector('[data-game="deep-pocket"]');
    const all = part === 'home' ? {} : nights();
    if (part === 'fight') {      // its first question, an answer picked, the first hand, and everything that can be on either side
      const one = all.one; one.fight.turn = 8; await stop(one, 'question', ['turn', 'health', 'late']); await load({ ...base0, last: { night: { at: 1, v: tonight.pack({ night: one, q: queue.start(), asked: null, given: 0, missed: [] }) } } }, ['sure']); await settledAt('title'); await p.click('#dp-carry'); await settledAt('question');
      await p.waitForFunction(() => document.querySelector('#dp-panel').style.pointerEvents !== 'none'); await p.waitForTimeout(600); assert.equal(await up(), null, 'nothing about being sure until there’s an answer'); await p.locator('#dp-panel [data-i]').first().click(); await p.waitForFunction(() => window.game.tips.now === 'sure'); await answer('sure'); assert.ok(await p.isEnabled('#dp-sure'), 'what was picked is still picked');
      const full = all.full; full.fight.foes.forEach(g => { g.loose = g.raged = true; }); await stop(full, 'play', ['energy', 'exposed', 'charged', 'tartar', 'block', 'dose', 'numb', 'loose', 'set', 'streak', 'angry', 'about', 'aim', 'friend']);
      // small labels: the mouse, the keyboard, and a finger that stays
      const what = () => p.waitForSelector('#dp-what:not([hidden])').then(h => h.innerText()), away = async () => { await p.mouse.move(5, height / 2); await p.waitForSelector('#dp-what', { state: 'hidden' }); }; await over(p); await p.hover('#dp-mute'); assert.match(await what(), /^Sound/); await away(); await p.hover('#dp-myChips .dp-b'); assert.match(await what(), /^Block 24[\s\S]*damage/); if (shots) await p.screenshot({ path: path.join(shots, `label-${width}.png`) }); await away();
      await p.focus('#dp-gear'); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); assert.match(await what(), /^Settings/); await p.keyboard.press('Escape'); assert.deepEqual([await get(() => window.game.phase), await p.locator('.dp-game dialog[open]').count(), await p.isVisible('#dp-what')], ['play', 0, false], 'Escape only closes the label');
      for (const c of await p.locator('#dp-hud .dp-chip').all()) assert.match(await c.getAttribute('aria-label') || '', /\. .{12,}/, 'a chip says what it means');
      const hand = () => get(() => window.game.fight.hand.length), had = await hand(), card = p.locator('#dp-hand .dp-card:not(:disabled)', { hasText: /\b(Block|Dose|Numb)\b/ }).first(), b = await card.boundingBox(), touch = type => card.dispatchEvent(type, { pointerType: 'touch', clientX: b.x + 20, clientY: b.y + 20, bubbles: true, isPrimary: true });
      await touch('pointerdown'); assert.match(await what(), /\b(Block|Dose|Numb)\b/, 'held, a card says what its special words mean'); if (shots) await p.screenshot({ path: path.join(shots, `label-card-${width}.png`) }); await touch('pointerup'); await card.dispatchEvent('click'); assert.equal(await hand(), had, 'and isn’t played');
      await stop(all.boss, 'question', ['boss']);
    }
    if (part === 'down') {
      await stop(make({ region: 'gumwood', rooms: { hygiene: 3 }, staff: ['theo'], story: 1 }, n => n.stage === 'path' && n.at < 0 && n.path.stops[0][0].bleeding), 'path', ['path', 'bag', 'bleeding', 'freePolish', 'trim']);
      await stop(make({ region: 'canals' }, n => n.stage === 'path' && n.at === 0 && n.path.stops.some((s, i) => i > 0 && s[0].side)), 'path', ['ripples']); await stop(make({ region: 'bridgeworks' }, n => N.cable(n)), 'path', ['cable']);
      await stop(make({ region: 'fair' }, n => n.stage === 'path' && n.at > 0 && N.money(n) > 60), 'path', ['stalls']); await stop(make({ region: 'gumwood' }, n => n.stage === 'path' && n.path.stops[n.at + 1][0].kind === 'tough'), 'path', ['tough']);
      for (const k of ['pick', 'charm', 'camp', 'peddler', 'encounter']) await stop(all[k], k, [k]);
      const last = make({ region: 'gumwood' }, n => n.stage === 'fight' && n.at === n.path.stops.length - 1); Object.assign(last.fight, { phase: 'play', hand: [{ u: 1, id: 'scaler', up: 0 }], energy: 9, target: 0 }); last.fight.foes.forEach((g, i) => Object.assign(g, { hp: i ? 0 : 1, down: !!i, tartar: 0, raged: true })); await down(last, ['pay']); await settledAt('play'); await p.click('#dp-hand .dp-card'); await here('end', ['pay']);
    }
    if (part === 'home') {      // the practice, and every sheet of it
      const big = { ...base0, purse: { d: { n: 1, earned: 30000, fights: 14, wins: 11, cases: 4, good: 3 } }, bought: { 'steri:1': 200, 'library:1': 1, 'hygiene:1': 1, 'd:crate:1': 20 }, best: { level: 12, 'story:gumwood': 3, ...Object.fromEntries([1, 2, 3].map(i => [`told:gumwood:${i}:after`, 1])), ...PAST, 'season:winter': 2027, 'friend:trep': 1, 'with:trep': 3 } };
      const go = async (press, k, want) => { await load(big, want); await phase(p, 'home'); await p.waitForFunction(() => window.game.world.here('people')); for (const b of press) { await over(p); await p.waitForTimeout(150); await p.click(b); } await here(k, want); };
      await go([], 'home', ['look', 'goals', 'things', 'class', 'hard']); await go(['#dp-tonight'], 'title', ['places', 'mood', 'kit', 'helper', 'depth']); await go(['#dp-see'], 'waiting', ['waiting']); await go(['#dp-see', '[data-call]'], 'meet', ['patient']); await go(['#dp-build'], 'rooms', ['room']); await go(['#dp-build', '#dp-side1'], 'decor', ['decor']); await go(['#dp-build', '#dp-side2'], 'people', ['staff']); await go(['#dp-build', '#dp-side3'], 'fund', ['fund']); await go(['#dp-look-pot'], 'place', ['place']); await go(['#dp-goals'], 'board', ['board']); await go(['#dp-tonight', '#dp-read'], 'library', ['library']);
      await load(big, ['town']); await get(() => window.stubTown()); await phase(p, 'home'); await over(p); await p.click('#dp-class'); await p.waitForSelector('#dp-round'); await here('class', ['town']);
      // once each: it's in the save, so not after a reload, nor on another device
      await get(s => { localStorage['boards-pocket-v1'] = s; }, JSON.stringify({ ...base0, purse: { d: { n: 1, earned: 100, fights: 2, wins: 1 } } })); await get(url => { location.href = url; location.reload(); }, GAME).catch(() => {}); await p.waitForFunction(() => window.game && window.game.tips && window.game.tips.now === 'look', null, { timeout: 60000 }); await answer('look'); await p.waitForFunction(() => (JSON.parse(localStorage['boards-pocket-v1']).met || {}).tip); await p.reload(); await p.waitForFunction(() => window.game && window.game.tips); await settledAt('home'); await p.waitForTimeout(1500); assert.notEqual(await up(), 'look', 'once'); if (await up()) await answer(await up());
      // the book, and its switch
      const gear = async tab => { await p.click('#dp-gear'); await p.waitForSelector('#dp-settings[open]'); if (tab) await p.click('#dp-set1'); }, shut = async () => { await p.click('#dp-setDone'); await p.waitForSelector('#dp-settings', { state: 'detached' }); }, on = () => p.getAttribute('#dp-tips', 'aria-checked');
      await gear(1); await settled(p); bad.push(...(await wrong(p)).map(w => `the guide: ${w}`)); const few = await p.locator('#dp-how details').count(); assert.ok(few > 12); assert.ok(await p.locator('.dp-later').count(), 'what hasn’t been met is only counted'); await p.locator('#dp-how summary').nth(1).click(); if (shots) await p.screenshot({ path: path.join(shots, `guide-${width}.png`) });
      await p.click('#dp-set0'); assert.equal(await on(), 'true'); await p.click('#dp-tips'); assert.equal(await on(), 'false'); await shut(); assert.equal(await get(() => window.game.save.tips), false, 'it’s in the save'); await get(() => { localStorage['boards-pocket-tips-again'] = 'look'; }); await p.reload(); await p.waitForFunction(() => window.game && window.game.tips); assert.equal(await get(() => window.game.tips.on), false); await settledAt('home'); await p.waitForTimeout(1500); assert.equal(await up(), null, 'off is off');
      // turned off on this device before the switch was in the save: still off, and the switch turns it on
      await get(() => { window.game.save.setTips(true); localStorage['boards-pocket-tips'] = '0'; }); assert.equal(await get(() => window.game.tips.on), false); await gear(); assert.equal(await on(), 'false'); await p.click('#dp-tipsAgain'); assert.equal(await on(), 'true'); assert.equal(await up(), null, 'not over Settings'); await shut(); await p.waitForFunction(() => window.game.tips.now); await p.waitForTimeout(450); await p.keyboard.press('Escape'); await p.waitForFunction(() => !window.game.tips.now); assert.equal(await get(() => window.game.phase), 'home', 'Escape closes a tip and nothing else');
    }
    { const mine = { fight: ['question', 'play'], down: ['path', 'pick', 'charm', 'camp', 'peddler', 'encounter', 'end'] }, where = t => Object.keys(mine).find(k => mine[k].includes(t.at[0])) || 'home'; assert.deepEqual(TIPS.filter(t => where(t) === part && !seen.has(t.id)).map(t => t.id), [], 'every tip has somewhere it comes up'); }
    assert.deepEqual(bad, [], `tips at ${at}`); assert.deepEqual(errors, []); console.log(`${at}: ${seen.size} tips (${part}), each where it belongs and whole${part === 'fight' ? '; the labels by mouse, key and finger' : part === 'home' ? ', once; and the guide, switched off and asked for again' : ''}`);
  } catch (e) { if (shots) await p.screenshot({ path: path.join(shots, `failed-tips-${part}-${width}.png`) }).catch(() => {}); console.error(at, 'tips', part, bad, errors, [...seen].join(' ')); throw e; } finally { await ctx.close(); }
}

const arg = k => process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : null, SIZES = [{ width: 1366, height: 768 }, { width: 844, height: 390 }, { width: 390, height: 844 }, { width: 320, height: 568, still: true, dark: true }];      // --only and --size: one part, while working on it
(async () => {
  const jobs = [...[320, 1366].map(w => ['entrance', w, browser => entrance(browser, w)]), ...SIZES.map(s => ['classmates', s.width, browser => classmates(browser, s)]), ...SIZES.map(s => ['opening', s.width, browser => opening(browser, s)]), ...SIZES.map(s => ['ending', s.width, browser => ending(browser, s)]), ...['enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair'].flatMap(R => SIZES.filter(s => s.width < 800).map(s => ['ending', s.width, browser => ending(browser, s, R), R])), ...SIZES.filter(s => s.width !== 844).map(s => ['finale', s.width, browser => finale(browser, s)]), ...SIZES.filter(s => s.width !== 844).map(s => ['after', s.width, browser => finale(browser, s, true)]), ...SIZES.filter(s => s.width !== 844).map(s => ['walk', s.width, browser => walk(browser, s)]), ...SIZES.map(s => ['stops', s.width, browser => stops(browser, s)]), ...['fight', 'down', 'home'].flatMap(k => SIZES.map(s => ['tips', s.width, browser => tips(browser, s, k), k])), ...SIZES.filter(s => [1366, 320].includes(s.width)).map(s => ['trades', s.width, browser => trades(browser, s)]), ...SIZES.map(s => ['visits', s.width, browser => visits(browser, s)]), ...SIZES.map(s => ['home', s.width, browser => home(browser, s)]), ...SIZES.map(s => ['decor', s.width, browser => decor(browser, s)]), ...SIZES.map(s => ['people', s.width, browser => people(browser, s)]), ...SIZES.map(s => ['friends', s.width, browser => friends(browser, s)]), ...SIZES.map(s => ['rides', s.width, browser => rides(browser, s)]), ...SIZES.map(s => ['packing', s.width, browser => packing(browser, s)]), ...SIZES.map(s => ['story', s.width, browser => story(browser, s)]), ...SIZES.map(s => ['region', s.width, browser => region(browser, s), 'enamel']), ...Object.keys(NEXT).slice(1).flatMap(R => SIZES.filter(s => s.width !== 844).map(s => ['region', s.width, browser => region(browser, s, R), R])), ...SIZES.map(s => ['board', s.width, browser => board(browser, s)]), ...SIZES.map(s => ['place', s.width, browser => place(browser, s)]), ...SIZES.map(s => ['settings', s.width, browser => settings(browser, s)]), ...SIZES.map(s => ['rooms', s.width, browser => rooms(browser, s)]), ...SIZES.map(s => ['fund', s.width, browser => fund(browser, s)]), ...SIZES.map(s => ['quiet', s.width, browser => quiet(browser, s)]), ['longest', 320, browser => longest(browser)], ['noWebGL', 390, browser => noWebGL(browser)], ['quick', 390, browser => quick(browser)], ['sound', 320, browser => sound(browser)]].filter(([k, w, , r]) => (!arg('--only') || k === arg('--only')) && (!arg('--region') || r === arg('--region')) && (!arg('--size') || w === +arg('--size'))).filter((j, i) => { const [k, n] = (arg('--part') || '1/1').split('/').map(Number); return i % n === k % n; });
  // two at a time (three until 2027-01-01: a slow runner drew everything five times slower and waits ran out), each part in a browser of its own: parts that share one share its graphics process, and when that stalls they all wait. Each draws its scene without a graphics card, and four heavy ones at once ran past their waits on a slow runner
  const launch = () => guard.launch(chromium, { executablePath: process.env.CHROMIUM_PATH, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let bad = 0; const line = async () => { while (jobs.length) { const [k, w, job] = jobs.shift(), t = Date.now(); let browser; try { browser = await launch(); await job(browser); console.log(`  ${k} ${w}: ${Math.round((Date.now() - t) / 1000)} s`); } catch (e) { bad++; console.error(`${k} ${w} failed:`, e); } finally { if (browser) await browser.close(); } } };
  await Promise.all([line(), line()]); if (bad) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });
