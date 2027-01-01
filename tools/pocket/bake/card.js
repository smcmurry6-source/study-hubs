/* The moving card on the boards hub's Home (hubs/boards/card.js): each arena photographed from the built game in three depths,
   without its walkers, with where its lamps are, and its people and germ a frame each. Into out/card/, for card.py.
     node card.js [region ...]      (cardhome.js photographs the practice) */
'use strict';
const path = require('node:path'), fs = require('node:fs'), { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright'), root = path.resolve(__dirname, '../../..'), guard = require(root + '/tools/ci/no-leaks.js');
const ALL = ['gumwood', 'enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair'], ask = process.argv.slice(2), out = path.join(__dirname, 'out/card'), WIDE = 900, HIGH = 280; fs.mkdirSync(out, { recursive: true });
const HOOK = () => {
  /* the world, by way of what dresses Timmy */
  let w; window.game.world.wear(x => { w = x; return null; }); const E = w.E, { spr, fx, light, shadow } = E; window.PASS = 'all'; window.NOW = {}; window.MAPS = {}; const seen = []; let n = 0;
  const WALK = /^(gum|sno|can|bri|pap|cav|red|fai)[AB]$|^tim|^batling$|^rcell$|^[a-z]?garland$|^lamp$|^gondola$|^cablecar$|^f(wheel|car|legs)$/, group = z => z <= -400 ? 'far' : z > 200 ? 'fore' : 'mid', ok = z => PASS === 'all' || PASS === group(z);
  const KEY = [.62, 0, .62];
  E.spr = (name, f, x, y, z, o) => { if (WALK.test(name)) (NOW[name] = NOW[name] || []).push([Math.round(x), Math.round(y), f, +(o && o.sx || 1).toFixed(2), +(o && o.rot || 0).toFixed(3)]), MAPS[name] = o && o.map; if (!WALK.test(name) && ok(z)) spr(name, f, x, y, z, o); };
  /* no smoke, no snow and no glows: the card makes its own, so they needn't join up */
  E.fx = (k, x, y, z, hx, hy, rot, t, c, a, add) => { if (k === 5 || k === 2 || k === 0 && z === -12 && hx === .5 || k === 0 && hx === hy && hx <= 2 || PASS === 'mid' && (add || k === 1 && a < .9)) return; if (ok(z)) fx(k, x, y, z, hx, hy, rot, t, c, a, add); };
  /* lamps hold still in a picture that has to join up with itself. Where they are goes with it, and the card makes them flicker */
  window.LAMPS = []; E.light = (x, y, z, r, k, c, halo) => { const i = n++; if (seen[i] === undefined || Math.abs(seen[i] - k) > seen[i] * .3) seen[i] = k; LAMPS[i] = [Math.round(x), Math.round(y), r, +k.toFixed(2), c.map(v => +v.toFixed(2)), +(halo || 0).toFixed(2)]; light(x, y, z, r, seen[i], c, 0); };
  E.shadow = () => {}; const begin = E.begin, end = E.end; E.begin = (...a) => { n = 0; window.WAS = NOW; NOW = {}; begin(...a); };
  E.end = e => { LAMPS.length = n; end(PASS === 'all' ? e : PASS === 'far' ? { ...e, vig: 0, bloom: .3 } : { ...e, vig: 0, ray: [0, 0, 0, 1], bloom: 0, bg0: KEY, bg1: KEY, fog: [e.fog[0], e.fog[1], 0, 0] }); };
};
async function one(b, id) {
  const ctx = await b.newContext({ viewport: { width: WIDE, height: HIGH }, serviceWorkers: 'block' }); await guard(ctx); await ctx.routeWebSocket(/.*/, w => w.close());
  await ctx.route('**/*', r => {
    const u = new URL(r.request().url()); if (u.hostname !== '127.0.0.1') return r.fulfill({ json: [] }); const f = path.join(root, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : ''); if (!fs.existsSync(f)) return r.fulfill({ status: 404 });
    if (/game\/pocket\.js$/.test(u.pathname)) { const s = fs.readFileSync(f, 'utf8'), t = s.replace(/(more: ?150, ?x: ?0 ?\}; ?T\.x ?= ?)-52/, '$1-2000'); if (t === s) throw new Error('postcard() in world/burrow.js has changed'); return r.fulfill({ contentType: 'text/javascript', body: t }); } return r.fulfill({ path: f });
  });
  const p = await ctx.newPage(); await p.clock.install(); p.on('pageerror', e => { console.error(id, e.message); process.exitCode = 1; });
  await p.addInitScript(() => { window.DP_WHEN = { day: '2026-10-20', hour: 21 }; localStorage.setItem('boards-pocket-tips', '0'); let m; Object.defineProperty(window, 'BoardsPocket', { get: () => m && ((r, e, u) => window.game = m(r, e, u)), set: f => { m = f; } }); });
  await p.goto('http://127.0.0.1/hubs/boards/#harbor/play'); await p.waitForSelector('#dp-new', { state: 'attached', timeout: 60000 }); await p.addStyleTag({ content: '.dp-game>*:not(#dp-view),.dpl,.hx-toast{visibility:hidden!important}' });
  await p.evaluate(async id => { const g = window.game, W = g.world; await g.fetched(id); W.go(id); W.well(3, 0); W.scene('fight'); W.reset(); W.postcard(true); }, id); await p.waitForTimeout(4000);
  const GERM = { gumwood: 'trep', enamel: 'mutans', canals: 'wisp', bridgeworks: 'screw', papilla: 'candida', echo: 'echo', redline: 'platelets', fair: 'toffee' }, FOLK = { gumwood: 'gum', enamel: 'sno', canals: 'can', bridgeworks: 'bri', papilla: 'pap', echo: 'cav', redline: 'red', fair: 'fai' };
  const cast = await p.evaluate(([id, germ, folk]) => {
    const W = window.game.world; let w; W.wear(x => { w = x; return null; }); const E = w.E, L = W.look(germ), run = (n, a) => { const [f, k] = E.SPR[n].a[a]; return Array.from({ length: k }, (_, i) => f + i); }, all = n => E.SPR[n].f.map((_, i) => i), out = {};
    const take = (as, n, list, map) => { if (!E.SPR[n]) return; out[as] = list.map(f => { const r = E.SPR[n].f[f]; return { x: r[4], y: r[5], w: r[2], h: r[3], src: E.still(n, f, { amb: .3, map, tag: 'card' }) }; }); };
    take('folkA', folk + 'A', all(folk + 'A')); take('folkB', folk + 'B', all(folk + 'B')); take('germ', L.sheet, run(L.sheet, 'gidle'), L.map); take('ow', L.sheet, run(L.sheet, 'ghurt'), L.map); take('small', L.small, all(L.small), L.map);
    if (id === 'redline') take('cell', 'rcell', all('rcell')); if (id === 'echo') take('bat', 'batling', all('batling'));
    if (id === 'gumwood') { for (const a of ['idle', 'blink', 'run', 'scaler']) take(a, 'timA', run('timA', a)); take('cheer', 'timC', run('timC', 'cheer')); }
    return out;
  }, [id, GERM[id], FOLK[id]]);
  fs.writeFileSync(path.join(out, id + '-cast.json'), JSON.stringify(cast)); if (process.env.CAST) { await ctx.close(); return; }
  await p.evaluate(HOOK); await p.clock.pauseAt(await p.evaluate(() => Date.now() + 500)); const shot = n => p.screenshot({ path: path.join(out, `${id}-${n}.png`) }), run = ms => p.clock.runFor(ms);
  await run(400); await shot('all'); await p.evaluate(() => { PASS = 'fore'; }); await run(200); await shot('fore');
  for (const k of ['far', 'mid']) { await p.evaluate(k => { PASS = k; }, k); await run(200); await shot(k + '-0'); await run(125); }
  fs.writeFileSync(path.join(out, id + '.json'), JSON.stringify(await p.evaluate(() => {
    let w; window.game.world.wear(x => { w = x; return null; }); const E = w.E, props = {};
    for (const n of Object.keys(WAS)) if (/garland|^lamp|gondola|cablecar|^f(wheel|car|legs)/.test(n)) props[n] = { at: WAS[n], f: E.SPR[n].f.map((r, f) => ({ x: r[4], y: r[5], w: r[2], h: r[3], src: E.still(n, f, { amb: .42, map: MAPS[n], tag: 'card' }) })) };
    return { lamps: LAMPS, props };
  })));
  await ctx.close(); console.log(id);
}
(async () => { const b = await guard.launch(chromium, { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), todo = ask.length ? ask : ALL.slice(); await Promise.all([0, 1, 2].map(async () => { for (let id; (id = todo.shift());) await one(b, id); })); await b.close(); })().catch(e => { console.error(e); process.exit(1); });
