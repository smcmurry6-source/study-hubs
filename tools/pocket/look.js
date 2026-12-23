// Pictures of the game to look at, from the built hub behind the CI guard: nothing here reaches the class's data.
//   node tools/pocket/look.js <out dir> moves <germ id>...            every move, a fall and a new friend, frame by frame, one sheet a germ
//   node tools/pocket/look.js <out dir> <home|talk|map|meet|hello|boss|day>...  the screen it opens on, the story, the map at three levels, everyone you meet, a first hello, the bosses, a patient by day
//   node tools/pocket/look.js <out dir> seasons|firsts [spring,fall] [--size ...]   the practice in each season, and in each one's first week, by morning, evening and night
//   --size phone|small|side|laptop (more than one: phone,laptop)       --region gumwood       --scale 2, for one to send someone
// Build first (node tools/build-boards.js). A boss's parts come with it: `moves redcomplex` has all three.
'use strict';
const fs = require('node:fs'), path = require('node:path'), { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const root = path.resolve(__dirname, '../..'), src = path.join(root, 'src/boards/pocket/'), guard = require(path.join(root, 'tools/ci/no-leaks.js'));
const N = require(src + 'rules/night.js'), tonight = require(src + 'rules/tonight.js'), queue = require(src + 'learn/queue.js'), GERM = require(src + 'data/germs.js'), { LESSONS } = require(src + 'data/lessons.js'), { scenes } = require(src + 'data/scenes.js');
const args = process.argv.slice(2), flag = (k, d) => { const i = args.indexOf(k); return i < 0 ? d : args.splice(i, 2)[1]; }, sizes = flag('--size', 'phone').split(','), region = flag('--region', 'gumwood'), sharp = +flag('--scale', 1), only = (flag('--only', '') || 'winter,spring,summer,fall').split(','), out = args.shift(), what = args;
const SIZE = { phone: [390, 844], small: [320, 568], side: [844, 390], laptop: [1366, 768], scene: [560, 460] };
if (!out || !what.length) { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 6).join('\n')); process.exit(1); } fs.mkdirSync(out, { recursive: true });

/* a save with everything explained, and a night in it standing at the first stop of this kind */
const save = (best, night, nights = 6) => ({ v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: nights, wins: 1 } }, bought: { 'steri:1': 200 }, best: { level: 6, ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])), ...best }, last: night ? { night: { at: 1, v: tonight.pack({ night, q: queue.start(), asked: null, given: 0, missed: [] }) } } : {}, clinic: { rooms: {} } });
function at(kind, story = 0, scene) {
  for (let seed = 1; seed < 4000; seed++) {
    const n = N.create({ seed, region, story }); for (let k = 0; k < 40 && n.stage !== 'over'; k++) {
      if (n.stage === 'path') { const w = N.ways(n), st = n.path.stops[n.at + 1]; N.go(n, w.find(i => st[i].kind === kind) ?? w[0]); if (n.path.stops[n.at][n.way].kind === kind && (!scene || n.meeting.scene === scene)) return n; }
      else if (n.stage === 'fight') { n.fight.over = 'win'; N.settle(n); } else if (n.stage === 'pick') N.take(n, null); else if (n.stage === 'charm') N.wear(n, null); else if (n.stage === 'camp') N.camp(n, 'rest'); else N.leave(n);
    }
  }
  throw new Error(`no ${kind} ${scene || ''}`);
}
const phase = (p, ...w) => p.waitForFunction(w => w.includes(window.game.phase), w), met = Object.fromEntries(Object.keys(GERM.GERMS).map(id => ['met:' + id, 1])), tale = n => ({ ['story:' + region]: n, ['flowers:' + region]: n * 3 });
const done = n => Object.fromEntries([1, 2, 3].filter(k => k <= n).flatMap(k => ['before', 'after'].map(w => [`told:${region}:${k}:${w}`, 1])));
const DAYS = { winter: ['2026-12-03', '2027-01-20'], spring: ['2027-03-22', '2027-04-22'], summer: ['2027-06-03', '2027-07-15'], fall: ['2026-09-25', '2026-10-28'] }, HOURS = { morning: 9.5, evening: { winter: 16.4, spring: 18.7, summer: 19.3, fall: 17.6 }, night: 22 };
/* one page for each season, and the clock is moved in it */
const year = first => only.map(s => ({ save: { ...save({ ...tale(3), ...done(3), ...Object.fromEntries(only.map(s => ['season:' + s, 9999])) }), bought: { 'steri:1': 200, 'xray:1': 450, 'pharmacy:1': 600 } }, when: { day: DAYS[s][first ? 0 : 1], hour: 9.5 }, async run(p, shot) {
  await phase(p, 'home'); await p.evaluate(() => window.game.world.setSpeed(5)); await p.waitForTimeout(2500); await p.evaluate(() => window.game.world.setSpeed(1)); for (const h in HOURS) { await p.evaluate(h => { window.DP_WHEN = { ...window.DP_WHEN, hour: h }; }, HOURS[h][s] || HOURS[h]); await p.waitForTimeout(1500); await shot(`${s}-${first ? 'first-' : ''}${h}`); } } }));
const JOBS = {
  seasons: () => year(false), firsts: () => year(true),
  /* the screen the game opens on: the first time ever, a new practice, a night left in the middle, its sheets, the harbor, and the weather */
  home: () => { const T = { ...tale(1), ...done(3), 'season:winter': 9999, 'season:summer': 9999, 'season:spring': 9999, 'season:fall': 9999 }, all = { 'steri:1': 200, 'xray:1': 450, 'pharmacy:1': 600 }, summer = { day: '2027-07-15', hour: 9.5 }, still = async p => { await p.waitForTimeout(3000); await p.evaluate(() => window.game.world.setSpeed(1)); await p.waitForTimeout(500); }; return [
    { save: null, when: summer, async run(p, shot) { await still(p); await shot('home-first-ever'); } },
    { save: { ...save(T, at('germ')), bought: {} }, when: summer, async run(p, shot) { await still(p); await shot('home-resume'); } },
    { save: { ...save(T), bought: {} }, when: { day: '2027-01-20', hour: 9.5 }, async run(p, shot) { await phase(p, 'home'); await still(p); await shot('home-new'); await p.click('#dp-tonight'); await p.waitForTimeout(400); await shot('home-tonight'); await p.click('#dp-toPrac'); await p.click('#dp-see'); await p.waitForTimeout(900); await shot('home-waiting'); await p.click('#dp-toPrac'); await p.click('#dp-build'); await p.waitForTimeout(900); await shot('home-rooms'); } },
    ...['winter', 'summer'].map(s => ({ save: { ...save(T), bought: all }, when: { day: DAYS[s][1], hour: 9.5 }, async run(p, shot) { await phase(p, 'home'); await still(p); await p.evaluate(() => { const W = window.game.world; W.pan(-60, -420); }); await p.waitForTimeout(900); await shot('home-harbor-' + s); await p.evaluate(() => { const W = window.game.world; W.pan(500, 60); }); await p.waitForTimeout(900); await shot('home-harbor-west-' + s); } })),
    ...[['fog', 'fall', { fog: 1 }], ['rain', 'spring', { rain: 1 }], ['snow', 'winter', { snow: 1 }]].map(([k, s, weather]) => ({ save: { ...save(T), bought: all }, when: { day: DAYS[s][1], hour: 9.5, weather }, async run(p, shot) { await phase(p, 'home'); await still(p); await shot('home-' + k); } })),
  ]; },
  talk: () => [1, 2, 3].map(k => ({ save: save({ ...tale(k - 1), ...done(k - 1) }), async run(p, shot) { await p.click('#dp-tonight'); await p.click('#dp-down'); for (let i = 1; i < 9; i++) { await phase(p, 'talk', 'path'); if (await p.evaluate(() => window.game.phase === 'path')) return; await p.waitForTimeout(700); await shot(`talk-${k}-${i}`); await p.click('#dp-more'); await p.waitForTimeout(100); } } })),
  map: () => [0, 1, 3].map(k => ({ save: save({ ...tale(k), ...done(3) }), async run(p, shot) { await p.click('#dp-tonight'); await p.click('#dp-down'); await phase(p, 'path'); await p.waitForTimeout(900); await shot(`map-${k}`); } })),
  meet: () => scenes(region).map((s, i) => ({ save: save({ ...tale(i % 4), ...done(3) }, at('encounter', 0, s.id)), async run(p, shot) { await p.click('#dp-carry'); await phase(p, 'encounter'); await p.waitForTimeout(500); await shot(`meet-${s.id}`); await p.click('#dp-walkOn'); await p.waitForTimeout(500); await shot(`meet-${s.id}-bye`); } })),
  hello: () => [{ save: save({ ...tale(2), ...done(3) }, at('germ')), async run(p, shot) { await p.click('#dp-carry'); await p.waitForFunction(() => !document.querySelector('#dp-bubble').hidden); await p.waitForTimeout(400); await shot('hello'); } }],
  day: () => [{ save: save({ ...tale(3), ...done(3), 'thanks:letter': 3, 'thanks:plant': 2, 'thanks:drawing': 2, 'seen:patient': 0 }), async run(p, shot) {      // the practice, then a whole visit: right, wrong and sure, then right to the end
    const q = () => p.evaluate(() => window.game.question); await shot('day-0-home'); await p.click('#dp-see'); await p.waitForSelector('.dp-someone img[src]'); await p.waitForTimeout(3500); await shot('day-1-practice'); await p.click('[data-call]'); await phase(p, 'meet'); await p.waitForTimeout(3500); await shot('day-2-meet'); await p.click('#dp-first');
    for (let i = 0; i < 9; i++) { await phase(p, 'chart', 'rounds'); if (await p.evaluate(() => window.game.phase === 'rounds')) break; const { answer: a, choices } = await q(); if (!i) await shot('day-3-question'); if (!i && await p.isVisible('#dp-boxBtn')) { await p.click('#dp-boxBtn'); await shot('day-4-box'); await p.click('#dp-boxBtn'); } await p.click(`#dp-panel [data-i="${i === 1 ? (a + 1) % choices.length : a}"]`); if (!i) { await p.waitForTimeout(400); await shot('day-5-picked'); }; await p.click('#dp-sure'); await p.waitForTimeout(80); }
    for (let i = 0; i < 9; i++) { await phase(p, 'rounds', 'bye'); if (await p.evaluate(() => window.game.phase === 'bye')) break; await p.waitForTimeout(400); if (i < 2) await shot(`day-6-rounds-${i + 1}`); await p.click('#dp-round'); await p.waitForTimeout(80); }
    await p.waitForTimeout(1600); await shot('day-7-bye'); await p.click('#dp-bye'); await p.waitForTimeout(1200); await shot('day-8-out'); await p.waitForTimeout(4000); await shot('day-9-after'); } }],
  boss: () => [1, 3].map(k => ({ save: save({ ...tale(k - 1), ...done(3), ...met }, at('boss', k)), async run(p, shot) {
    await p.click('#dp-carry'); await phase(p, 'question'); await p.waitForTimeout(600); await shot(`boss-${k}-question`); await p.click(`#dp-panel [data-i="${await p.evaluate(() => window.game.question.answer)}"]`); await p.click('#dp-sure'); await p.waitForSelector('#dp-fight'); await p.waitForTimeout(500); await p.click('#dp-fight'); await phase(p, 'play'); await p.waitForTimeout(1200); await shot(`boss-${k}-cards`); } })),
};
/* one germ, move by move, half as fast as it plays: { move: [picture] } */
const moves = id => ({ size: 'scene', save: save(tale(0)), async run(p, shot, sheet) {
  const g = GERM.of(id), cast = [{ id, big: g.role !== 'small' }, ...(g.role === 'boss' ? g.parts || [] : []).map(id => ({ id }))], rows = {}; await p.addStyleTag({ content: '#dp-panel,#dp-hud,#dp-tools{visibility:hidden!important}' });
  const go = async (name, f, ...a) => { await p.evaluate(([f, a]) => { window.done = 0; const W = window.game.world; Promise.resolve(f === 'foeMove' ? W.foeMove(a[0], a[1], Array.from({ length: Math.max(1, a[1].hits) }, () => ({ dmg: a[1].dmg, hp: 50, block: 0, blocked: 0 })), () => {}, a[1].tartar || 0) : W[f](...a)).catch(e => console.error(String(e))).then(() => { window.done = 1; }); }, [f, a]); const r = rows[name] = [];
    for (let k = 0; k < 14; k++) { r.push(await p.screenshot({ clip: { x: 0, y: 40, width: 560, height: 210 } })); if (await p.evaluate(() => window.done)) break; await p.waitForTimeout(130); } await p.waitForFunction(() => window.done, null, { timeout: 30000 }); };
  const enter = () => p.evaluate(async c => { const W = window.game.world; await W.region(); W.setSpeed(4); await W.enter(c); W.setSpeed(.5); }, cast); await enter();
  for (const [i, c] of cast.entries()) { const d = GERM.of(c.id); for (const m of d.moves.concat(d.extra || [])) await go(`${d.name}: ${m.name}`, 'foeMove', i, m); }
  await go('falls', 'foeDies', cast.length - 1, cast.length === 1); await enter(); await go('makes friends', 'befriend', 0, cast.length === 1); await sheet(`moves-${id}`, rows);
} });

(async () => {
  const jobs = what[0] === 'moves' ? what.slice(1).map(moves) : sizes.flatMap(size => what.flatMap(k => JOBS[k]().map(j => ({ size, ...j }))));
  const b = await guard.launch(chromium, { executablePath: process.env.CHROMIUM_PATH, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  async function one(j) {
    const [width, height] = SIZE[j.size], ctx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: sharp, serviceWorkers: 'block' }); await guard(ctx); await ctx.routeWebSocket(/.*/, ws => ws.close());
    await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.hostname !== '127.0.0.1') return r.fulfill({ json: [] }); const f = path.join(root, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : ''); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.fulfill({ status: 404 }); });
    const p = await ctx.newPage(); p.on('pageerror', e => { process.exitCode = 1; console.error(e.message); }); p.on('console', m => { if (m.type() === 'error') console.error(m.text().slice(0, 300)); });
    await p.addInitScript(w => { if (w) window.DP_WHEN = w; }, j.when); await p.addInitScript(s => { localStorage.setItem('sh_pref_celebrate', 'off'); localStorage.setItem('sh_pref_pet', 'off'); if (s) localStorage.setItem('boards-pocket-v1', JSON.stringify(s)); let made; Object.defineProperty(window, 'BoardsPocket', { get: () => made && ((r, e, u) => window.game = made(r, e, u)), set: f => { made = f; } }); }, j.save);
    await p.goto('http://127.0.0.1/hubs/boards/#more/arcade/deep-pocket'); await p.waitForFunction(() => window.game && window.game.phase !== 'load', null, { timeout: 60000 }); await p.waitForTimeout(900); await p.evaluate(() => window.game.world.setSpeed(3));
    const file = n => path.join(out, `${n}${j.size === 'scene' ? '' : '-' + j.size}.png`), sheet = async (n, rows) => { const s = await ctx.newPage(); await s.setContent(`<body style="margin:0;background:#111;color:#fd6;font:14px sans-serif;display:inline-block;white-space:nowrap">${Object.entries(rows).map(([k, r]) => `<div>${k}<br>${r.map(x => `<img width=280 src="data:image/png;base64,${x.toString('base64')}">`).join('')}</div>`).join('')}`); await s.locator('body').screenshot({ path: file(n) }); };
    try { await j.run(p, n => p.screenshot({ path: file(n) }), sheet); } finally { await ctx.close(); }
  }
  const line = async () => { while (jobs.length) { const j = jobs.shift(); try { await one(j); } catch (e) { process.exitCode = 1; console.error(e.message); } } };
  await Promise.all([line(), line(), line()]); await b.close(); console.log(fs.readdirSync(out).filter(f => f.endsWith('.png')).length + ' pictures in ' + out);
})();
