/* Crown Harbor's two places on one canvas: the burrow in the gums (burrow.js) and the practice from above (clinic.js).
   This file has what they share: time, tweens, the camera and the frame. open() draws until close(), which stops every
   loop and timer and gives the graphics memory back, so the game can be opened again on the same page. */
'use strict';
const { follow, advance, canDraw, governor, density, REGION, PLAIN } = require('./motion.js');
const Engine = require('./engine.js'), ART = require('./atlas.js');
const { clamp, lerp, rand, EASE } = require('./kit.js');
const sparks = require('./sparks.js'), burrow = require('./burrow.js'), clinic = require('./clinic.js'), { stock } = require('../rules/place.js'), seasons = require('../data/seasons.js');

/* o: { canvas, root (the box the game fills), url(file), onLost() } */
module.exports = async function open(o) {
  const cv = o.canvas, root = o.root; let calm = o.simple || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const V = { s: 3, ax: 160, ay: 160, x: 10, y: 0, ts: 3, tax: 160, tay: 160, tx: 10, ty: 0, dpr: 1, snap: true, near: 1, wide: false };
  const w = { E: null, V, calm, area: null, pace: 1, stopT: 0, shakeK: 0, flash: 0, flashC: [1, .97, .85], ab: 0, punch: 0, time: 0, span: null };
  let mode = 'fight', where = 'gumwood', last = 0, drawn = -Infinity, cpu = 0, owed = 0, tweens = [], raf = 0, closed = false, W = 1, H = 1;
  const power = { fight: governor(REGION.length - 1, PLAIN), other: governor() }, covers = new Set(); let keeps = false;
  const ticks = [], timers = new Set(), art = {};

  w.wait = ms => new Promise(r => { tweens.push({ t: 0, d: ms, f: null, r }); });
  w.tween = (ms, f, e = 'io') => new Promise(r => { f(0); tweens.push({ t: 0, d: ms, f: k => f(EASE[e](k)), r }); });
  w.later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); if (!closed) f(); }, ms); timers.add(t); };
  w.stop = ms => { w.stopT = Math.max(w.stopT, calm ? 0 : ms); };
  w.shake = k => { w.shakeK = Math.max(w.shakeK, calm || w.steady ? 0 : k); };
  /* a sound from somewhere in the scene, `late` milliseconds from now: onsound is the page's (main.js) */
  w.sfx = (name, x = V.x, late = 0) => { if (api.onsound && !closed) api.onsound(name, clamp((x - V.x) / 170, -1, 1), late / 1000 / w.pace); };
  /* the day and the hour. o.when: another one, for the play link's switch and the tests */
  w.when = () => ({ ...seasons.now(), ...(o.when && o.when()) }); w.ramps = ART.ramps;
  w.home = home;
  Object.assign(w, sparks(w));

  /* ---------- the camera ---------- */
  /* how small and how big the practice can be looked at, in page pixels to one of its own: all of it to the harbor, and one patient's face. base: as it opens */
  const FAR = () => Math.max(W / 900, .54), CLOSE = 4.5; let base = 1;
  /* how close it opens: all that's built, but nobody smaller than this. And where: the middle of it, with lawn to its right while there are only a few rooms, as long as the first ones' left wall is in the picture */
  const starter = (a, r) => a.home && a.w >= 1100 && r.w < 300;
  const box = () => w.area || { x: 0, y: 0, w: W, h: H }, opens = () => { const a = box(), r = K.reach(); return clamp(Math.min(a.w / Math.max(326, r.w + 34), a.h / Math.max(V.wide ? 232 : 186, r.h + 34)), .95, starter(a, r) ? 4.2 : 3.4); };
  const middle = () => { const r = K.reach(); if (starter(box(), r)) return [r.x, r.y]; return [Math.max(r.x, Math.min(38, r.x + (box().w / opens() - r.w) / 2 - 10)), Math.max(54, r.y)]; };
  function home() { if (mode === 'fight') { V.tx = w.span ? w.span.x : 10; V.ty = 0; } else [V.tx, V.ty] = middle(); V.near = 1; }
  function frameUp(hard) {
    const a = box(), fight = mode === 'fight', f = w.film && w.film.lens(W, H); if (f) { V.s = V.ts = f.s; V.ax = V.tax = f.ax; V.ay = V.tay = f.ay; V.x = V.tx = f.x; V.y = V.ty = 0; return; }
    const span = w.span || {}, feet = span.feet || 17, high = span.high || 0;
    const width = Math.max((a.w < 500 ? 212 : 238) + (span.more || 0), span.width || 0);
    let s = fight ? clamp(Math.min(a.w / width, a.h / Math.max(156, high + feet + 26)), 1, 3.4) : opens();
    if (!fight) { base = s; s = clamp(s * V.near, FAR(), 5); }
    if (!fight && V.close) s = Math.min(4, s * V.close);
    s = Math.max(s, W / 900);
    V.ts = s; V.tax = (a.x + a.w / 2) / s;
    V.tay = (a.y + a.h / 2) / s;
    if (fight) V.tay = Math.min((a.y + a.h) / s - feet, V.tay + Math.max(66, (high - feet) / 2 + 13));
    if (hard) follow(V, 1);
  }
  const lookAt = (x, y, s) => { V.tx = clamp(x, -200, 410); V.ty = clamp(y, -60, clamp(430 - H / s / 2, 80, 310)); };
  /* a place in the practice, on the page: where the middle of what stands there is */
  const onPage = at => { const p = K.foot(at); return [(p[0] + V.ax - V.x) * V.s, (p[1] - 4 + V.ay - V.y) * V.s]; };
  /* a point in the burrow, in page pixels: where it is now, or (t) where the camera is heading */
  const view = (p, t) => mode === 'fight' ? { x: ((t ? V.tax : V.ax) + p.x - (t ? V.tx : V.x)) * (t ? V.ts : V.s), y: ((t ? V.tay : V.ay) - p.y + (t ? V.ty : V.y)) * (t ? V.ts : V.s) } : { x: 0, y: 0 };
  function resize() {
    W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); V.dpr = w.E && w.E.simple ? 1 : Math.min(3, devicePixelRatio || 1);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    if (api.onresize) api.onresize(); frameUp(true);
  }

  /* ---------- one frame ---------- */
  function frame(now) {
    if (closed || w.E.dead) return;
    raf = requestAnimationFrame(frame);
    const real = clamp((now - last) / 1000, 0, .12); last = now;
    const dt = advance(w, real * w.pace); w.time += dt; owed += dt;
    if (mode === 'fight' && !w.film) B.advance(dt);
    for (let i = 0; i < tweens.length; i++) { const t = tweens[i]; t.t += dt * 1000; const k = t.d ? Math.min(1, t.t / t.d) : 1; if (t.f) t.f(k); if (k >= 1) { t.done = true; t.r(); } }
    tweens = tweens.filter(t => !t.done); w.moveBits(dt);
    frameUp(V.snap || calm); V.snap = false;
    if (!calm) follow(V, 1 - Math.exp(-(V.quick > 0 ? 18 : 7) * real * Math.max(1, w.pace * .6))); V.quick -= real;
    w.shakeK = Math.max(0, w.shakeK - real * 26 * Math.max(1, w.pace)); w.flash = Math.max(0, w.flash - real * 2.6 * w.pace); w.ab = Math.max(0, w.ab - real * 9); w.punch = lerp(w.punch, 0, 1 - Math.exp(-7 * real));
    V.jx = w.shakeK > .3 ? rand(-1, 1) * w.shakeK * .6 : 0; V.jy = w.shakeK > .3 ? rand(-1, 1) * w.shakeK * .6 : 0;
    // Simulation continues even when drawing is backlogged. Poll before reading
    // cost so a newly completed GPU frame counts toward this decision.
    const left = w.E.waiting(now);
    if (w.veiled && !w.film) { owed = 0; return; }      // a page is drawing over all of it (ui/oper.js)
    if (!canDraw(now - drawn, cpu, w.E.simple, left, w.E.cost)) return;
    const started = performance.now();
    try { paint(now); failed = 0; } catch (e) { if (!failed++) console.error(e); if (failed === 8 && w.film && api.onbroken) api.onbroken(); }      // a film that can't be drawn is over, not a picture that never changes
    cpu += (Math.min(80, performance.now() - started) - cpu) * .25;
  }
  let failed = 0;
  function paint(now) {
    // Resizing the backing store clears it. Keep the previous frame visible until
    // the renderer can replace it, especially while waiting for a slow GPU.
    const step = (power[mode] || power.other)(w.E.cost), [level, most] = mode === 'fight' ? REGION[step] : [step, 1], dpr = density(V.dpr, level); if (mode === 'fight') keeps = step < PLAIN;
    w.E.level = level; const width = Math.round(W * dpr), height = Math.round(H * dpr);
    if (cv.width !== width) cv.width = width;
    if (cv.height !== height) cv.height = height;
    const dt = owed; drawn = now; owed = 0;
    // whole-pixel drawing, with the leftover fraction of the camera handled when it's scaled up, so scrolling stays smooth
    const fx = V.ax - V.x, fy = mode === 'fight' ? V.ay + V.y : V.ay - V.y, rx = Math.floor(fx) - fx, ry = Math.floor(fy) - fy, k0 = [V.ax, V.ay, V.y];
    V.ax += rx + 1; V.ay += ry + 1; V.top = V.ay; V.right = Math.ceil(W / V.s) + 3; { const high = Math.ceil(H / V.s) + 3; w.E.begin(V.right, high, w.E.simple ? 1 : w.E.fine(V.right, high, V.s * dpr, most)); }
    if (mode !== 'fight' && K.sky().s.name !== dressing) season();
    let env; try { if (mode === 'fight') env = w.film ? w.film.draw(dt) : B.drawFight(dt); else { V.y = -V.y; env = K.drawPractice(dt); } } finally { [V.ax, V.ay, V.y] = k0; }
    const c = mode === 'fight' ? view({ x: B.middle(), y: 40 }) : { x: V.ax * V.s, y: V.ay * V.s };
    w.E.end({ ...env, gx: Math.floor(fx), gy: Math.floor(fy), t: w.time, scale: V.s * dpr, ox: 1 + rx, oy: 1 + ry, zoom: calm ? 1 : 1 + w.punch, zx: c.x * dpr, zy: c.y * dpr, ab: calm ? 0 : w.ab, flash: calm ? 0 : w.flash, flashC: w.flashC });
    w.E.sent(now); for (const f of ticks) f();
  }
  /* one place into the next, with no dark between: the last picture of this one lies over the new one and goes. Asked for twice in a row, it's one */
  let veil = null, veiled = -1e9;
  w.fade = (ms = 620) => {
    const now = performance.now(); if (calm || closed || !w.E || w.E.dead || w.E.simple || w.E.level > 1 || !drawn || drawn < 0 || now - veiled < 120 || document.hidden) return; veiled = now;
    try { const c = document.createElement('canvas'), k = Math.min(1, 1400 / Math.max(cv.width, cv.height)); paint(now); c.width = Math.round(cv.width * k); c.height = Math.round(cv.height * k); c.getContext('2d').drawImage(cv, 0, 0, c.width, c.height); c.className = 'dp-veil'; c.setAttribute('aria-hidden', 'true'); if (veil) veil.remove(); veil = c; cv.after(c); const go = c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms / Math.max(1, w.pace), easing: 'ease-in-out', fill: 'forwards' }), off = () => { c.remove(); if (veil === c) veil = null; }; go.finished.then(off, off); } catch (e) { /* it cuts, then */ }
  };

  const B = burrow(w), K = clinic(w); w.sky = K.sky; w.land = B.land; w.practice = K.drawPractice;      // the last two are for a film (ending.js)
  /* the season's own sheet, and the yard's: only the one it is. Without them the practice is still there, on a plain lawn */
  let dressing = null, glance = 0;
  function season() { const n = K.sky().s.name; if (dressing !== n) { dressing = n; w.E.use(n); } return Promise.all(['yard', n].map(x => w.E.load(x))).then(() => { if (dressing === n) w.E.use(n); }, () => { dressing = null; }); }
  // Take over a button glide at the view currently on screen. Pinch events may share one animation frame.
  function grab(step) {
    glance = 0;
    if (step) V.quick = .4; else if (!V.snap) { V.tx = V.x; V.ty = V.y; V.near = V.s / base; }
  }
  const api = {
    season, get sky() { return K.sky(); }, get film0() { return w.film; }, art, ...B.api,
    showRooms: K.showRooms, build: K.build, wreck: K.wreck, mended: K.mended, dress: K.dress, things: K.things, land: K.land, seat: K.seat, unseat: K.unseat, out: K.out, sprite: n => w.E.SPR[n], wait: w.wait, later: w.later, onresize: null, onsound: null, onbroken: null,
    /* a place in the burrow on the page, back: how far behind Timmy it is drawn (1 is where he stands) */
    at: (x, y, back = 1) => ({ page: view({ x: x + V.x * (1 - back), y: y - V.y * (1 - back) }) }),
    project: p => p.page || view(p), settle: p => view(p, true), free(r) { const [x, y] = middle(), still = mode !== 'fight' && V.near === 1 && (V.tx === x && V.ty === y || !box().home && starter(r, K.reach())); w.area = r; if (still) home(); },      // nobody has looked around yet: the middle of what's free now
    /* looking around the practice: by so many of the page's pixels; so much closer, holding still what's at x, y there (two fingers, the wheel),
       or gliding to it (a button); and what's there. A tap or a drag ends the look at the street.
       step: the wheel's notches and the arrow keys come in jumps, so each moves where the camera is going, and it gets there quickly */
    pan(dx, dy, step) { grab(step); const s = base * V.near; lookAt(V.tx - dx / s, V.ty - dy / s, s); if (!step) { V.x = V.tx; V.y = V.ty; } },
    zoom(k, x, y, step) {
      if (x !== undefined) grab(step); glance = 0; const was = base * V.near, s = clamp(was * k, FAR(), Math.max(CLOSE, base)), a = box(), held = x !== undefined, d = held ? 1 / was - 1 / s : 0; V.near = s / base;
      lookAt(V.tx + (held ? x - a.x - a.w / 2 : 0) * d, V.ty + (held ? y - a.y - a.h / 2 : 0) * d, s); if (held && !step || calm) V.snap = true;
    },
    /* back to how it opens. looked: can it come closer, go further, and has it been moved at all? */
    rest() { glance = 0; home(); if (calm) V.snap = true; }, get looked() { const [x, y] = middle(), s = base * V.near; return { closer: s < Math.max(CLOSE, base) - .01, further: s > FAR() + .01, moved: V.near !== 1 || V.tx !== x || V.ty !== y }; },
    /* the thing in your hand (ui/place.js), and finding a place for it. pts: [[x, y, z]] in the practice; near: which of them is closest to x, y on the page, and how far off */
    hold: K.hold, near(pts, x, y) { let i = -1, far = Infinity; pts.forEach((p, k) => { const [a, b] = onPage(p), d = Math.hypot(a - x, b - y); if (d < far) { far = d; i = k; } }); return { i, far }; },
    /* which of these things is at x, y on the page: [{ kind, side, turn, at }]. The smallest one whose picture is there, else the nearest, and how far off */
    hit(list, x, y) {
      let i = -1, far = Infinity, least = Infinity;
      list.forEach((t, k) => {
        const f = K.frame(t.kind, t.side, t.turn);
        if (!f) return;
        const r = w.E.SPR[f[0]].f[f[1]], p = K.foot(t.at);
        const dx = x / V.s - V.ax + V.x - Math.round(p[0]), dy = y / V.s - V.ay + V.y - Math.round(p[1]);
        const c = Math.cos(f[3]), s = Math.sin(f[3]);
        const d = V.s * w.E.distance(f[0], f[1], r[4] + (dx * c + dy * s) * f[2], r[5] + dy * c - dx * s, Math.min(27, far + .5) / V.s);
        const size = r[2] * r[3] + (t.side === 'r' ? 1e5 : 0);
        if (d < far - .5 || d < far + .5 && size < least) { far = d; least = size; i = k; }
      });
      return { i, far };
    },
    onPage, middle(pts) { const a = box(); return this.near(pts, a.x + a.w / 2, a.y + a.h / 2).i; }, nearest(pts, at) { const [x, y] = onPage(at); return this.near(pts, x, y).i; },
    /* come closer to it, as close as a finger needs; and keep it in the picture, clear of the buttons, while it's moved by key */
    closer(at, least = 2.4) { glance = 0; const s = clamp(Math.max(base * V.near, least), FAR(), Math.max(CLOSE, base)), p = K.foot(at); V.near = s / base; lookAt(p[0], p[1], s); if (calm) V.snap = true; },
    keep(at) { const a = box(), s = base * V.near, p = K.foot(at), x = (p[0] - V.tx) * s, y = (p[1] - V.ty) * s, w = Math.max(20, a.w / 2 - 60), h = Math.max(20, a.h / 2 - 50); lookAt(V.tx + (x - clamp(x, -w, w - 44)) / s, V.ty + (y - clamp(y, -h, h)) / s, s); if (calm) V.snap = true; },
    /* somebody known by name: over their head, for a bubble; who's under a finger; who's about; and a wave. The paper is a small thing in the middle of a room people tap, so it keeps to itself. meet, talk: what people.js asks when one of them goes to see another */
    seated: () => K.seated(), over: id => { const t = K.known.where(id); if (!t) return { page: { x: -999, y: -999 } }; const p = K.foot([t.x, t.y, t.z]); return { page: { x: (p[0] + V.ax - V.x) * V.s, y: (p[1] - t.h + V.ay - V.y) * V.s } }; },
    who(x, y) { let id = null, least = Infinity; for (const k of K.known.list()) { const t = K.known.where(k), p = t && K.foot([t.x, t.y, t.z]), wide = k === 'molar' ? 14 : 20; if (!p) continue; const dx = Math.abs((p[0] + V.ax - V.x) * V.s - x) / Math.max(wide, 10 * V.s), dy = Math.abs((p[1] - t.h / 2 + V.ay - V.y) * V.s - y) / Math.max(wide, (t.h / 2 + 3) * V.s), d = Math.hypot(dx, dy); if (dx < 1 && dy < 1 && d < least) { least = d; id = k; } } return id; },
    desk: id => { const t = K.known.where(id); return t && [t.x, t.y, t.z]; }, get about() { return K.known.list(); }, greet: K.known.greet, tint: K.tint, set meet(f) { w.meet = f; }, set talk(f) { w.talk = f; },
    spot: (x, y) => K.spot(x / V.s - V.ax + V.x, y / V.s - V.ay + V.y),
    wide(on) { V.wide = on; if (!on) { glance = 0; home(); } },
    /* the first visit of a season: one look at the street, then back */
    glance() { if (calm) return; const g = glance = {}, [x, y] = K.street(); V.tx = x; V.ty = y; V.near = 1.25; w.wait(3400).then(() => { if (glance === g && mode !== 'fight') { glance = 0; home(); } }); },
    /* what Timmy has on and who came along (wear.js), and tonight's mood (weather.js): each is given the world, or null. help: whoever came along does its bit */
    wear(f) { w.fit = f && f(w); }, weather(f) { w.air = f && f(w); }, help() { if (w.fit) w.fit.hop(); },
    /* the opening, or the end of a region's story, in place of both (film.js, from open.js): f makes it. Nothing: it's over, and a scene() comes next */
    film(f, covered) { if (!covered) w.fade(); mode = 'fight'; owed = w.stopT = w.shakeK = w.punch = w.ab = 0; w.clearBits(); w.film = null; w.film = f(w); w.E.use('opening'); return w.film; }, sheet(n, s) { w.E.add(n, s); return w.E.load(n); }, turn: n => w.E.use(n),
    fade: ms => w.fade(ms), /* something covers all of it (by: what), so there's nothing to draw until nothing does */ veil(on, by = 'walk') { if (on) covers.add(by); else covers.delete(by); w.veiled = covers.size > 0; }, scene(m) { if (m === mode && !w.film) return; w.fade(); if (w.film) { w.film = null; if (w.E.has('decor')) w.E.use('decor'); } mode = m; owed = w.stopT = w.shakeK = w.punch = w.ab = 0; w.E.use(m === 'fight' ? where : 'people'); w.E.use(m === 'fight' ? 'burrow' : 'rooms'); if (m !== 'fight') { if (w.stand) w.stand.stop(); w.stand = null; w.E.use('yard'); season(); api.cool(); } w.clearBits(); V.close = 0; home(); V.snap = true; w.flash = 0; },
    tick(f) { ticks.push(f); }, get pace() { return w.pace; }, get calm() { return calm; }, /* this machine has drawn a region finer than it had to, in time */ get keeps() { return keeps; }, setSpeed(s) { w.pace = s; }, set steady(v) { w.steady = v; },
    close() {
      if (closed) return; closed = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); timers.clear(); tweens = []; sized.disconnect();
      const E = w.E; if (E) { const lost = E.dead; E.dead = true; if (!lost) E.free(); }
    },
  };

  w.E = await Engine(cv, ART, o.url, () => { if (!closed) o.onLost(); }, o.simple);
  if (w.E.simple) w.calm = calm = true;
  api.simple = !!w.E.simple;
  if (o.gone && o.gone()) { api.close(); return api; }
  B.dress();
  { const r = w.E.SPR.timA.f[0]; art.timmy = w.E.still('timA', 0, { crop: [Math.max(0, r[4] - 24), 1, 46, 38] }); }
  /* a germ's portrait: cut round its face, wherever that is in its first frame */
  api.statue = id => {
    const L = B.api.look(id);
    return api.still(L.sheet || 'gerA', 0, { map: L.map, tag: 'class-' + id });
  };
  api.face = id => {
    if (art['face:' + id]) return art['face:' + id]; const L = B.api.look(id), n = L.sheet || 'gerA', s = w.E.SPR[n]; if (!s) return art.timmy;
    const r = s.f[0], [dx, dy, wide] = L.face, h = Math.round(wide * .83); return art['face:' + id] = w.E.still(n, 0, { crop: [r[4] + dx - (wide >> 1), r[5] - dy - (h >> 1), wide, h], map: L.map });
  };
  /* one frame of anything, as a picture for the page */
  api.still = (n, f, o) => { const k = 'still:' + n + f + (o && o.tag ? o.tag : ''); return art[k] || (w.E.SPR[n] ? art[k] = w.E.still(n, f, o) : ''); };
  /* the region's own sheet comes in behind the title: the first night needs none of it */
  const later = (n, get = () => w.E.load(n)) => { let coming = null; return () => coming || (coming = get().catch(e => { coming = null; throw e; })); };
  const regions = {}; api.region = (id = where) => (regions[id] || (regions[id] = later(id, () => { w.E.add(id, ART.sheets[id]); return w.E.load(id, () => id === where); })))(); /* on the graphics chip, ahead of its turn */ api.warm = id => w.E.warm(id); api.cool = () => { for (const k in regions) if (k !== where) w.E.rest(k); };
  /* which region the next night is in (its own script has been run: main.js), and its map, healed as far as n of 3 */
  api.go = id => { where = id; api.cool(); B.go(id); }; api.map = n => { const [s, map] = B.api.picture(n); return api.still(s, 0, { map, tag: 'h' + n, amb: .42 }); };
  /* and the practice's: its patients' faces, and what they leave. Asked for when it's first by day; without it they come without a picture */
  /* what everyone says (data/talk.js) */
  api.lines = later('talk', async () => { const r = await fetch(o.url('talk.json')); if (!r.ok) throw new Error('talk.json'); return r.json(); });
  api.people = later('people'); api.here = n => w.E.has(n);
  /* the practice's rooms, all but the two it starts with. Until they're in, the ones that stand are the lawn they were */
  api.rooms = later('rooms');
  /* what can be bought for it, and the pictures of that: fetched when some of it is owned, or the catalog is opened. Gives the sets */
  api.decor = later('decor', async () => { const r = await fetch(o.url('decor.json')); if (!r.ok) throw new Error('decor.json'); const d = await r.json(); w.E.add('decor', d.sheet); await w.E.load('decor'); w.E.use('decor'); stock(d.sets); return d.sets; });
  /* a room at one of its levels (0: before it's bought), as a picture for the page */
  api.room = (id, l) => { const k = 'room:' + id + l; return art[k] && art[k].in === w.E.has('rooms') ? art[k].src : (art[k] = { in: w.E.has('rooms'), src: K.picture(id, l) }).src; };
  // the stage's own size, not the window's: opened from inside the hub, it isn't full height yet when this runs
  const sized = new ResizeObserver(() => { if (root.clientWidth !== W || root.clientHeight !== H || !w.E.simple && V.dpr !== Math.min(3, devicePixelRatio || 1)) resize(); });
  resize(); B.api.reset(); sized.observe(root);
  raf = requestAnimationFrame(t => { last = t; frame(t); });
  return api;
};
