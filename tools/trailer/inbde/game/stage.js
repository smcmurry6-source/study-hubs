/* The game on a stopped clock. Opens the built INBDE Hub page behind the CI guard with a made-up save, and moves its time on by exactly one film frame
   (1/30 s) at a time: timers, the world, and every CSS animation. However long a frame takes to draw here, it's 1/30 s in the film.
   Nothing leaves this machine: every request that isn't a file of this checkout is answered here, with nothing. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const root = path.resolve(__dirname, '../../../..'), guard = require(path.join(root, 'tools/ci/no-leaks.js'));
const FPS = 30, GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

/* What's changed in the script the page is given. Every one has to be found: the game moves on, and a film of a game that wasn't patched is a slow, soft one. */
const PATCH = [
  // one picture to a step, and it's always drawn
  ['raf=requestAnimationFrame(frame);', 'if(!window.movie)raf=requestAnimationFrame(frame);else window.step=frame;'],
  ['if(!canDraw(now - drawn,cpu,w.E.simple,left,w.E.cost))return;', 'if(!window.movie&&!canDraw(now - drawn,cpu,w.E.simple,left,w.E.cost))return;'],
  // this machine is slow: the game would draw fewer pixels and fewer lights to keep up
  ['const level=w.E.level=(power[mode]||power.other)(w.E.cost),dpr=density(V.dpr,level);', 'const level=w.E.level=window.movie?0:(power[mode]||power.other)(w.E.cost),dpr=density(V.dpr,level);'],
  // a pixel of the game is a whole number of the film's. window.whole: which one, or the nearest
  ['V.ts=s;V.tax=', 's=window.DP_WHOLE?window.DP_WHOLE(s,fight):s;V.ts=s;V.tax='],
  // what's heard, and when: the film's sound is put together from this (mix.py)
  ["for(const k of KEPT)me[k]=(...a)=>{if(real)", "for(const k of KEPT)me[k]=(...a)=>{window.DP_HEARD&&window.DP_HEARD(k,a);if(real)"],
  ["for(const k of MISSED)me[k]=(...a)=>{if(real)", "for(const k of MISSED)me[k]=(...a)=>{window.DP_HEARD&&window.DP_HEARD(k,a);if(real)"],
];
/* the films and the title have lenses of their own (open.js): a whole number there too, one to a shot */
const LENS = [
  ['s = Math.max(Math.min(tall / h, W / Math.min(h * .84, 176), 5), W / (wide() * 1.96)), half', 's = (a => window.DP_LENS ? window.DP_LENS(a, beat) : a)(Math.max(Math.min(tall / h, W / Math.min(h * .84, 176), 5), W / (wide() * 1.96))), half'],
  ['const tall = H - low, [x, mid, h] = shot', 'const tall = H - low, [x, mid, h] = window.DP_SHOT ? window.DP_SHOT(shot, beat, w.time - since) : shot'],
  ['at = who == null ? x', 'at = who == null || window.DP_SHOT ? x'],
  ['const s = Math.max(height / 225, width / 405), ax', 'const s = Math.ceil(Math.max(height / 225, width / 405)), ax'],
];
/* the loading screen stays up as long as it's asked to (o.hold, in ms) */
const HOLD = ms => [['SHORTEST = 1500', `SHORTEST = ${ms}`]];
function script(file, body, hold) {
  for (const [a, b] of file.endsWith('pocket.js') ? PATCH : file.endsWith('load.js') ? HOLD(hold) : LENS) { if (body.split(a).length !== 2) throw new Error(`${path.basename(file)} has changed: ${a}`); body = body.replace(a, () => b); }
  return body;
}

/* o: { size: [w, h] in page pixels, dpr, save (localStorage's), when, css, seed, store: more of localStorage, hash: another page of the hub;
   near: a part of the page to film closer, { x, y, width, height }: what's written is drawn again that size, so it stays sharp;
   whole: how big the game's pixels are, lens: how big a film's are, shot: where a film's camera is (the last three as source, since they run in the page) } */
async function open(o) {
  const size = o.size || [1920, 1080], [width, height] = size, browser = await guard.launch(chromium, { args: GL });
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: o.dpr || 1, serviceWorkers: 'block', colorScheme: o.light ? 'light' : 'dark' });
  await guard(ctx); await ctx.routeWebSocket(/.*/, ws => ws.close());
  await ctx.route('**/*', r => {
    const u = new URL(r.request().url()); if (u.hostname !== '127.0.0.1') return r.fulfill({ json: [] });
    const f = path.join(root, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : ''); if (!f.startsWith(root) || !fs.existsSync(f)) return r.fulfill({ status: 404 });
    if (!(o.hold ? /\/game\/(pocket|open|load)\.js$/ : /\/game\/(pocket|open)\.js$/).test(f)) return r.fulfill({ path: f });
    try { return r.fulfill({ body: script(f, fs.readFileSync(f, 'utf8'), o.hold), contentType: 'application/javascript' }); } catch (e) { console.error(e.message); process.exit(1); }
  });
  const p = await ctx.newPage(), errors = []; p.on('pageerror', e => { errors.push(e.message); console.error('  page:', e.message); });
  const day = (o.when && o.when.day) || '2027-04-22';
  await p.clock.install({ time: new Date(day + 'T11:00:00') });
  await p.addInitScript(({ save, when, seed, store }) => {
    let a = seed >>> 0; Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    for (const k in store) localStorage.setItem(k, store[k]);
    for (const k of ['sh_pref_celebrate', 'sh_pref_pet']) localStorage.setItem(k, 'off'); localStorage.setItem('boards-pocket-tips', '0');
    if (save) localStorage.setItem('boards-pocket-v1', JSON.stringify(save)); window.DP_WHEN = when;
    window.heard = []; window.DP_HEARD = (k, args) => { try { window.heard.push([performance.now(), k, JSON.parse(JSON.stringify(args))]); } catch (e) { window.heard.push([performance.now(), k, []]); } };
    let made; Object.defineProperty(window, 'BoardsPocket', { get: () => made && ((r, e, u) => window.game = made(r, e, u)), set: f => { made = f; } });
  }, { save: o.save || null, when: o.when || null, seed: o.seed || 7, store: o.store || {} });
  if (o.whole) await p.addInitScript(`window.DP_WHOLE=${o.whole}`); if (o.lens) await p.addInitScript(`window.DP_LENS=${o.lens}`); if (o.shot) await p.addInitScript(`window.DP_SHOT=${o.shot}`);
  const s = { p, errors, size: [width, height], frame: 0, ms: 0, shot: null, close: () => browser.close() };
  const cdp = await ctx.newCDPSession(p);

  /* one film frame on. The clock is kept in whole milliseconds, and the thirds are made up as they fall due */
  const DRAW = async dt => { const M = window.MOVES = window.MOVES || new Map(), over = window.OVER = window.OVER || new WeakSet(); window.step && window.step(performance.now());
    for (const a of document.getAnimations()) { if (over.has(a)) continue; let t = M.get(a); if (t === undefined) { a.pause(); t = 0; } else t += dt; M.set(a, t); const end = a.effect.getComputedTiming().endTime; if (t >= end) { M.delete(a); over.add(a); try { a.finish(); } catch (e) { a.cancel(); } } else a.currentTime = t; }
    const c = document.querySelector('.dp-game canvas'), g = c && c.getContext('webgl2'); if (g) g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); };
  let owed = 0, moved = 0;
  s.next = async (n = 1) => { for (let i = 0; i < n; i++) { owed += 1000 / FPS; const ms = Math.round(owed - moved); moved += ms; s.ms += ms; await p.clock.runFor(ms); await p.evaluate(DRAW, ms); } };
  /* on, without a film of it: quick, and as the game would have it */
  s.skip = async ms => s.next(Math.max(1, Math.round(ms * FPS / 1000)));
  s.still = async file => { const down = o.hash ? await p.evaluate(() => scrollY) : 0, r = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true, clip: o.near ? { ...o.near, y: o.near.y + down, scale: size[0] * (o.dpr || 1) / o.near.width } : { x: 0, y: down, width, height, scale: o.dpr || 1 } }); fs.writeFileSync(file, Buffer.from(r.data, 'base64')); };
  /* film so many seconds, or until something's true (and then so many more frames) */
  s.to = dir => { fs.mkdirSync(dir, { recursive: true }); s.dir = dir; s.frame = 0; s.marks = []; s.taps = []; s.began = null; };
  s.roll = async (secs, until, each) => { const most = Math.round(secs * FPS); for (let i = 0; i < most; i++) { await s.next(); if (s.began === null) s.began = await p.evaluate(() => performance.now()); if (s.frame % (o.every || 1) === 0) await s.still(path.join(s.dir, String(s.frame).padStart(5, '0') + '.png')); s.frame++; if (each) await each(s.frame); if (until && await p.evaluate(until)) return true; } return !until; };
  s.mark = k => s.marks.push([s.frame, k]);
  /* until something's true, without filming it */
  s.until = async (f, most = 30, arg) => { for (let i = 0; i < most * FPS; i++) { if (await p.evaluate(f, arg)) return; await s.next(); } throw new Error('never: ' + f); };
  /* where something is, for the pointer the trailer draws (out of 1, across and down), and a tap on it there */
  s.point = async sel => { const at = await p.evaluate(q => { const b = [...document.querySelectorAll(q)].find(b => b.offsetParent !== null) || document.querySelector(q); if (!b) throw new Error('not there: ' + q); const r = b.getBoundingClientRect(); return [(r.left + r.width / 2) / innerWidth, (r.top + r.height / 2) / innerHeight, r.width / innerWidth, r.height / innerHeight]; }, sel); return at.map(v => +v.toFixed(4)); };
  s.click = async sel => { if (s.taps) s.taps.push([s.frame, ...await s.point(sel)]); await p.evaluate(q => ([...document.querySelectorAll(q)].find(b => b.offsetParent !== null) || document.querySelector(q)).click(), sel); };
  s.phase = (...w) => s.until(w => window.game && w.includes(window.game.phase), 60, w);
  s.done = async () => { const h = await p.evaluate(() => window.heard); fs.writeFileSync(path.join(s.dir, 'take.json'), JSON.stringify({ frames: s.frame, marks: s.marks, taps: s.taps, heard: h.map(([t, k, a]) => [+((t - s.began) / 1000 * FPS).toFixed(2), k, a]), errors })); };

  /* ---------- in ---------- */
  if (o.early) { await p.clock.pauseAt(new Date(day + 'T11:00:01')); await p.addInitScript(css => { window.movie = true; if (css) document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = css; document.head.append(s); }); }, o.css); }
  await p.goto(`http://127.0.0.1/hubs/boards/${o.hash || '#harbor/play'}`, { waitUntil: o.early ? 'commit' : 'load' });
  s.go = async () => { const t = await p.evaluate(() => Date.now()); await p.clock.pauseAt(t + 1500); await p.evaluate(() => { window.movie = true; }); await p.clock.runFor(40); };
  if (o.early) return s;
  if (!o.hash) { await p.waitForFunction(() => window.game && window.game.world, null, { timeout: 40000 }); await p.evaluate(() => document.fonts.ready); }
  if (o.css) await p.addStyleTag({ content: o.css });
  return s;
}
module.exports = { open, FPS, root };
