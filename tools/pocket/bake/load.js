/* The loading screen's pictures (src/boards/pocket/load.js): the crossing from the opening, each piece lit once by the game's own engine and laid in one sheet, hubs/boards/game/load.webp.
   They come before the game does, so they can't wait for its sheets or its graphics.   node tools/pocket/bake/load.js && python3 tools/pocket/bake/load.py
   It opens the built game (node tools/build-boards.js first), behind the same guard as every test: nothing reaches the class's data. */
'use strict';
const path = require('node:path'), fs = require('node:fs'), { chromium } = require('playwright'), root = path.resolve(__dirname, '../../..'), guard = require(root + '/tools/ci/no-leaks.js'), M = require(root + '/src/boards/pocket/world/atlas.js').mat;
const sheet = require(root + '/src/boards/pocket/world/opening.json'), out = path.join(__dirname, 'out/load'), night = { amb: .2 }, lit = { amb: .34 };
const LIST = [['harbor', 'harbor', [0], { amb: .16 }], ['sea', 'sea', [0, 1, 2, 3], { amb: .17, map: [[M.WATER, M.ASPH]] }], ['ferry', 'ferry', [0], night], ['juno', 'juno', [0, 1], lit], ['timmy', 'tplain', [0, 1, 15], lit], ['case', 'bits', [2, 3], lit]];
(async () => {
  const b = await guard.launch(chromium, { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), ctx = await b.newContext({ viewport: { width: 640, height: 400 }, serviceWorkers: 'block' });
  await guard(ctx); await ctx.routeWebSocket(/.*/, w => w.close());
  await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.hostname !== '127.0.0.1') return r.fulfill({ json: [] }); const f = path.join(root, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : ''); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.fulfill({ status: 404 }); });
  const p = await ctx.newPage(); p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
  await p.addInitScript(() => { let m; Object.defineProperty(window, 'BoardsPocket', { get: () => m && ((r, e, u) => window.game = m(r, e, u)), set: f => { m = f; } }); });
  await p.goto('http://127.0.0.1/hubs/boards/#more/arcade/deep-pocket'); await p.waitForSelector('#dp-new', { timeout: 60000 });
  const got = await p.evaluate(async ([list, sheet]) => { const W = window.game.world; await W.sheet('opening', sheet); return list.map(([name, from, frames, o]) => [name, frames.map(f => W.still(from, f, { ...o, tag: 'load' }))]); }, [LIST, sheet]);
  fs.mkdirSync(out, { recursive: true }); const at = {};
  for (const [name, from, frames] of LIST) at[name] = frames.map(f => sheet.s[from].f[f].slice(2, 6));
  for (const [name, pics] of got) pics.forEach((d, i) => { if (!d) throw new Error(`${name} ${i} is empty`); fs.writeFileSync(path.join(out, `${name}-${i}.png`), Buffer.from(d.split(',')[1], 'base64')); });
  fs.writeFileSync(path.join(out, 'at.json'), JSON.stringify(at)); console.log(JSON.stringify(at)); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
