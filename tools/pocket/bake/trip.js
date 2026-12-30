/* The pictures behind the rides (src/boards/pocket/trip.js): each region as the postcard shows it, with nobody in it, and Timmy as he stands and rides. Taken from the built game (node tools/build-boards.js first),
   a pixel to a pixel, behind the same guard as every test: nothing reaches the class's data.   node tools/pocket/bake/trip.js [gumwood enamel ...] && python3 tools/pocket/bake/trip.py */
'use strict';
const path = require('node:path'), fs = require('node:fs'), { chromium } = require('playwright'), root = path.resolve(__dirname, '../../..'), guard = require(root + '/tools/ci/no-leaks.js'), { REGIONS } = require(root + '/src/boards/pocket/data/regions.js');
const ALL = [...REGIONS.map(r => r.id), 'finale'], ask = process.argv.slice(2), out = path.join(__dirname, 'out/trip'), WIDE = 900, HIGH = 280; fs.mkdirSync(out, { recursive: true });
async function one(b, id) {
  const ctx = await b.newContext({ viewport: { width: WIDE, height: HIGH }, serviceWorkers: 'block' }); await guard(ctx); await ctx.routeWebSocket(/.*/, w => w.close());
  await ctx.route('**/*', r => {
    const u = new URL(r.request().url()); if (u.hostname !== '127.0.0.1') return r.fulfill({ json: [] }); const f = path.join(root, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : ''); if (!fs.existsSync(f)) return r.fulfill({ status: 404 });
    // he's a long way off, for the picture
    if (/game\/pocket\.js$/.test(u.pathname)) { const s = fs.readFileSync(f, 'utf8'), t = s.replace(/(more: ?150, ?x: ?0 ?\}; ?T\.x ?= ?)-52/, '$1-2000'); if (t === s) throw new Error('postcard() in world/burrow.js has changed'); return r.fulfill({ contentType: 'text/javascript', body: t }); } return r.fulfill({ path: f });
  });
  const p = await ctx.newPage(); p.on('pageerror', e => { console.error(id, e.message); process.exitCode = 1; });
  await p.addInitScript(() => { window.DP_WHEN = { day: '2026-10-20', hour: 21 }; let m; Object.defineProperty(window, 'BoardsPocket', { get: () => m && ((r, e, u) => window.game = m(r, e, u)), set: f => { m = f; } }); });
  await p.goto('http://127.0.0.1/hubs/boards/#more/arcade/deep-pocket'); await p.waitForSelector('#dp-new', { state: 'attached', timeout: 60000 }); await p.addStyleTag({ content: '.dp-game>*:not(#dp-view),.dpl,.hx-toast{visibility:hidden!important}' });
  await p.evaluate(async id => { const g = window.game, W = g.world; await g.fetched(id); W.go(id); W.well(0, 0); W.scene('fight'); W.reset(); W.postcard(true); }, id); await p.waitForTimeout(6000); await p.screenshot({ path: path.join(out, id + '.png') });
  if (id === 'gumwood') for (const [i, d] of (await p.evaluate(() => [0, 2, 4, 6, 8].map(f => window.game.world.still('timA', f, { amb: .24, tag: 'trip' })))).entries()) fs.writeFileSync(path.join(out, `tim-${i}.png`), Buffer.from(d.split(',')[1], 'base64'));
  await ctx.close(); console.log(id);
}
(async () => { const b = await guard.launch(chromium, { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), todo = ask.length ? ask : ALL.slice(); await Promise.all([0, 1, 2].map(async () => { for (let id; (id = todo.shift());) await one(b, id); })); await b.close(); })().catch(e => { console.error(e); process.exit(1); });
