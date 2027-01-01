/* The practice for the same card, on a spring night with every room built and everyone about: 72 frames, an eighth of a second
   apart, into out/card/. card.py keeps the first and what moves after it.
     node cardhome.js */
'use strict';
const path = require('node:path'), fs = require('node:fs'), { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright'), root = path.resolve(__dirname, '../../..'), guard = require(root + '/tools/ci/no-leaks.js');
const out = path.join(__dirname, 'out/card'), FRAMES = +process.env.FRAMES || 72, HOUR = +process.env.HOUR || 22, DAY = process.env.DAY || '2027-04-22', TAG = process.env.TAG || 'home', WIDE = 900, HIGH = 520;
(async () => {
  const b = await guard.launch(chromium, { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: WIDE, height: HIGH }, serviceWorkers: 'block' }); await guard(ctx); await ctx.routeWebSocket(/.*/, w => w.close());
  await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.hostname !== '127.0.0.1') return r.fulfill({ json: [] }); const f = path.join(root, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : ''); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.fulfill({ status: 404 }); });
  const p = await ctx.newPage(); await p.clock.install(); p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
  await p.addInitScript(([day, hour]) => { window.DP_WHEN = { day, hour, weather: { rain: 0, snow: 0, fog: 0 } }; localStorage.setItem('boards-pocket-tips', '0'); localStorage.setItem('boards-pocket-v1', JSON.stringify({ v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 9, wins: 6 } }, bought: { 'steri:1': 200, 'xray:1': 450, 'pharmacy:1': 600 }, last: {}, clinic: { rooms: {} }, best: { level: 6, open: 36, 'season:winter': 9999, 'season:spring': 9999, 'season:summer': 9999, 'season:fall': 9999 } })); let m; Object.defineProperty(window, 'BoardsPocket', { get: () => m && ((r, e, u) => window.game = m(r, e, u)), set: f => { m = f; } }); }, [DAY, HOUR]);
  await p.goto('http://127.0.0.1/hubs/boards/#harbor/play'); await p.waitForSelector('#dp-continue', { state: 'attached', timeout: 60000 }); await p.addStyleTag({ content: '.dp-game>*:not(#dp-view),.dpl,.hx-toast{visibility:hidden!important}' });
  await p.evaluate(async () => {
    const W = window.game.world, get = window.BoardsPocketParts; await Promise.all([W.people(), W.rooms(), W.decor()]); W.scene('home');
    const levels = Object.fromEntries(Object.keys(get('world/plan.js').ROOM).map(id => [id, 3])), { STAFF, REGULARS } = get('data/town.js');
    W.showRooms(levels, { staff: Object.keys(STAFF), regulars: Object.keys(REGULARS).slice(0, 5), waiting: [{ id: 'a', n: 'folk0' }, { id: 'b', n: 'folk1' }], friends: ['gingi', 'trep', 'fuso'] });
    W.things(get('rules/place.js').settle({ plant: 7, letter: 5, drawing: 4 }, levels, {})); W.rest();
    let w; W.wear(x => { w = x; return null; }); window.NAMES = {}; const spr = w.E.spr, end = w.E.end; w.E.spr = (n, f, x, y, z, o) => { NAMES[n] = (NAMES[n] || 0) + 1; if (!/^tim/.test(n)) spr(n, f, x, y, z, o); };
    const lights = w.E.light; let t0; window.LAMPS = []; const begin = w.E.begin; w.E.begin = (...a) => { LAMPS.length = 0; begin(...a); }; w.E.light = (x, y, z, r, k, c, halo) => { LAMPS.push([Math.round(x), Math.round(y), r, +k.toFixed(2), c.map(v => +v.toFixed(2)), +(halo || 0).toFixed(2)]); lights(x, y, z, r, k, c, halo); }; w.E.end = e => end({ ...e, vig: 0, t: t0 = t0 || e.t }); w.tickCard = W.tick(() => { w.V.near /= w.V.s; w.V.snap = true; }); window.WW = w;
  });
  await p.waitForTimeout(5000); console.log(await p.evaluate(() => [WW.V.s, WW.V.x, WW.V.y, Object.keys(NAMES).join(' ')].join(' ')));
  await p.clock.pauseAt(await p.evaluate(() => Date.now() + 500)); await p.clock.runFor(300);
  for (let i = 0; i < FRAMES; i++) { await p.screenshot({ path: path.join(out, `${TAG}-${i}.png`) }); await p.clock.runFor(125); }
  if (FRAMES > 1) fs.writeFileSync(path.join(out, TAG + '.json'), JSON.stringify({ lamps: await p.evaluate(() => LAMPS) }));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
