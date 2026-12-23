/* Everything around the practice: the lawn, the trees, the street and the harbor, the light of the hour and the weather. Which season it is,
   and how far it has turned, comes from data/seasons.js; this draws it. Nothing here has a season baked in: the ground and the trees change color, and
   what only one season has is on that season's own sheet (tools/pocket/bake/seasons.glsl). */
'use strict';
const { PI, TAU, lerp, clamp, rand, pick, hex, C } = require('./kit.js'), S = require('../data/seasons.js'), M = require('./atlas.js').mat;
const step = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)), rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
/* the palette's own numbers for outdoors (tools/pocket/bake/mats.js, 80 on) */
const LAWN = { winter: [M.SNOW, M.SNOW, 95], spring: [81, 80, 81], summer: [83, 82, 83], fall: [85, 84, 85] };
/* a tree's two greens: spring's are in blossom at first, fall's each have their own */
const LEAVES = { bloom: [[86, 87], [87, 86], [86, 86]], spring: [81, 80], summer: [92, 93], fall: [[88, 90], [89, 88], [90, 93], [91, 88], [88, 89]] };
const TREES = [[-44, 18, 0], [-78, 74, 1], [-38, 118, 2], [-70, 172, 'pine'], [-30, 226, 1], [-112, 128, 'pine'], [-120, 30, 0], [-52, -48, 'pine'], [28, -44, 2], [92, -58, 0], [152, -36, 'pine'], [214, -62, 1], [280, -40, 'pine'], [346, -52, 2], [70, -112, 'pine'], [170, -110, 2], [-20, -100, 1], [262, -116, 0],
  [452, 34, 1], [446, 116, 'pine'], [470, 196, 0], [446, 262, 2], [-150, 220, 0], [-96, 252, 2]];
const BUSHES = [[-12, 196], [28, 186], [-52, 196], [24, 262], [88, 262], [-20, 60], [-16, 146], [186, 262], [290, 260], [430, 160], [-80, 262]], POSTS = [[-92, 290], [18, 290], [92, 290], [210, 290], [330, 290], [36, 206], [73, 240]];
/* light for each season's day, and what the edge of the world fades to */
const DAY = { winter: { bg: [.75, .82, .93], warm: [.97, 1, 1.05] }, spring: { bg: [.72, .87, .88], warm: [1.01, 1.01, .99] }, summer: { bg: [.6, .83, .87], warm: [1.05, 1.01, .94] }, fall: { bg: [.88, .81, .72], warm: [1.07, .98, .9] } }, NIGHT = [.1, .12, .27], DUSK = [.82, .52, .54];

module.exports = function yard(w) {
  const { V, calm } = w, FALL = Array.from({ length: 170 }, (_, i) => [rnd(i), rnd(i + 200), .5 + rnd(i + 400), rnd(i + 600) * TAU]);
  let sky = null, read = -1, walkers = [], drops = [];
  /* the hour, looked at again every second. w.when: the clock (index.js) */
  function look() {
    const tick = Math.floor(w.time); if (sky && read === tick) return sky; read = tick;
    const at = w.when(), s = S.season(at.day), sun = S.sun(at.day, at.hour), wet = { ...S.weather(at.day, at.hour), ...at.weather }, high = sun.high, light = step(-7, 9, high), gold = clamp(1 - Math.abs(high - 3) / 13, 0, 1), dull = Math.max(wet.snow * .45, wet.rain, wet.fog * .7);
    return sky = { ...at, s, wet, high, light, gold: gold * (1 - dull * .7), dull, dir: sun.dir, lamp: 1 - light, part: S.part(at.day, at.hour) };
  }
  /* how far this one thing has turned: each has its own moment in the season's first week */
  const turned = (o, n = sky.s.turned) => o <= n;
  function tree(i, kind) {
    const { name, was, turned: k, day, of } = sky.s, o = (rnd(i + 3) * .86) + .1, mine = turned(o), at = mine ? name : was, f = { frame: 0, map: null, bare: false }, snowy = name === 'winter' ? mine : was === 'winter' && !mine;
    if (kind === 'pine') return { n: 'pinet', frame: i % 2, map: snowy ? null : [[M.SNOW, M.PINE]] };
    f.frame = kind; const far = day / of;
    if (at === 'winter') return { n: name === 'winter' ? 'baresnow' : 'bare', frame: kind, bare: true };
    if (at === 'fall' && (name === 'winter' ? o > .5 : far > .55 + o * .42)) return { n: 'bare', frame: kind, bare: true };      // the last leaves are down before the snow
    const c = at === 'spring' ? (rnd(i + 40) < .62 && far < .35 + o * .4 && name === 'spring' ? LEAVES.bloom[i % 3] : LEAVES.spring) : at === 'summer' ? LEAVES.summer : LEAVES.fall[i % 5];
    return { n: 'oak', frame: kind, map: [[M.LEAF, c[0]], [M.TUFT, c[1]]], c };
  }
  const color = c => { const r = w.ramps[c]; return hex('#' + r.substr(5 * 6, 6)); };

  /* what grows in the ruins, the garden and the wreck, as the lawn is now */
  const greens = () => { const { s } = look(), at = o => turned(o) ? s.name : s.was, g = LAWN[at(.1)], b = at(.45); return [[M.MOSS, g[0]], [M.LEAF, b === 'winter' ? M.SNOW : b === 'fall' ? 90 : LEAVES[b][0]], [M.TUFT, b === 'winter' ? 95 : b === 'fall' ? 88 : b === 'spring' ? 87 : M.TUFT]]; };

  /* P(x, y, z): a place in the practice, in the picture. begun: the first room has been bought, and somebody put the sign up straight */
  function draw(P, dt, begun) {
    const E = w.E, { s, wet } = look(), t = w.time, on = n => E.on(n), put = (n, x, z, f = 0, o, y = 0) => { const p = P(x, y, z); if (p[0] > -90 && p[0] < E.vw + 90 && p[1] > -40 && p[1] < E.vh + 120) E.spr(n, f, p[0], p[1], p[2], o); };
    const snow = s.name === 'winter' ? s.turned : s.was === 'winter' ? 1 - s.turned : 0, cap = (o, to) => (s.name === 'winter' ? turned(o) : s.was === 'winter' && !turned(o)) ? null : [[M.SNOW, to]];
    { const p = P(0, 0, 0), now = LAWN[s.name], old = LAWN[s.was], k = i => turned([.1, .45, .8][i]) ? now[i] : old[i]; E.spr('lawn', 0, p[0], p[1], p[2] - 9, { show: 2, map: [[M.LEAF, k(0)], [M.MOSS, k(1)], [M.PINE, k(2)], wet.rain > .15 ? [M.ASPH, 96] : sky.light > .35 ? [M.BLUEG, 94] : null].filter(Boolean) }); }
    TREES.forEach(([x, z, kind], i) => {
      const a = tree(i, kind); put(a.n, x, z, a.frame, { map: a.map });
      if (s.name === 'fall' && s.turned > .4 && a.c && on('leaves')) put('leaves', x + 5, z + 8, 0, { map: [[M.LEAF, a.c[0]], [M.TUFT, a.c[1]], [M.AMBERG, a.c[0]]] }, .4); if (s.name === 'winter' && s.turned < 1 && i % 2 && kind !== 'pine' && on('leaves')) put('leaves', x + 4, z + 6, 0, { map: [[M.LEAF, 91], [M.TUFT, 88], [M.AMBERG, 91]] }, .4);
      if (s.name === 'spring' && a.c && a.c !== LEAVES.spring && s.day > 9 && on('petals')) put('petals', x + 4, z + 7, 0, { map: [[M.LEAF, 86], [M.TUFT, 86], [M.AMBERG, 87]] }, .4);
      if (!calm && w.area && Math.random() < dt * (.03 + .1 * wet.wind) && a.c && (s.name === 'fall' || a.c[0] > 85 && a.c[0] < 88)) { const p = P(x, 34, z); drops.push({ x: p[0] - V.ax + V.x + rand(-16, 16), y: p[1] - V.ay - V.y, z: p[2] + 14, t: 0, l: rand(3, 5), c: color(pick(a.c)), p: rand(0, 6) }); }
    });
    BUSHES.forEach(([x, z], i) => { const c = turned(.2 + rnd(i) * .7) ? s.name : s.was, g = c === 'winter' ? [M.PINE, M.SNOW] : c === 'spring' ? LEAVES.spring : c === 'summer' ? LEAVES.summer : [[92, 90], [90, 93], [93, 88]][i % 3]; put('bush', x, z, i % 2, { map: [[M.LEAF, g[0]], [M.TUFT, g[1]]] }); });
    for (let i = 0; i < 9; i++) { const x = -212 + i * 63 + (i > 3 ? 29 : 0); if (i !== 3 || x + 63 < 44) put('fence', x, 278, 0, { map: cap(.15 + rnd(i) * .7, M.WHITE) }); }
    const lamps = POSTS.map(([x, z], i) => { put('lamp2', x, z, 0, { map: cap(.3 + rnd(i) * .5, M.INK), bias: sky.lamp * .1 }); return P(x, 40, z); });
    put('sign', 80, 214, 0, { map: cap(.5, M.WOOD), rot: begun ? 0 : .13 }); put('mailbox', 38, 270, 0, { map: cap(.4, M.CORAL) });
    /* the harbor */
    { const p = P(-40, -27, 470), up = 78; E.spr('lighth', 0, p[0], p[1], p[2], { map: cap(.6, M.CORAL) }); if (sky.lamp > .3) { const q = P(-40, up - 27, 470); E.light(q[0], q[1], q[2] + 8, 120, (.6 + .6 * Math.max(0, Math.sin(t * .8))) * sky.lamp, C.warm, .5 * sky.lamp); } }
    const boat = (kind, x, z, i) => { const a = E.SPR.boat && E.SPR.boat.a[kind]; if (a) put('boat', x, z, a[0] + Math.floor(t * 1.6 + i) % a[1], { map: [[M.CORAL, [M.CORAL, M.TEAL, M.BLUEG][i % 3]]] }, -27); }, along = (v, i) => ((t * v + i * 290) % 900) - 260;
    boat('fish', 214, 398, 0); if (s.name !== 'winter' && wet.fog < .7) boat('fish', along(4, 1), 440, 1); if (s.name === 'summer' || (s.name === 'spring' && s.day > 6)) { boat('sail', along(6, 2), 476, 2); if (s.name === 'summer') { boat('sail', 420 - along(5, 0), 520, 4); boat('sail', along(3, 1.4), 560, 5); } }
    if (on('ice')) for (let i = 0; i < 4; i++) if (turned(.3 + i * .2)) put('ice', -190 + i * 126 + (i > 2 ? 34 : 0), 357, 0, null, -26.5);
    /* what the season leaves about */
    const has = (n, x, z, o = 0, f = 0, more) => { if (on(n) && turned(o)) put(n, x, z, f, more); };
    if (s.name === 'winter') { has('snowman', -26, 244, .7); has('sled', 14, 222, .5); has('lantern', 40, 176); has('lantern', 68, 176); }
    if (snow > 0 && snow < 1 && on('drift')) [[-20, 176], [84, 262], [180, 266], [-60, 226], [-40, 190], [-30, 30], [20, 236], [330, 268], [110, 264], [-90, 100], [66, -30], [200, -30], [434, 180], [440, 80]].forEach(([x, z], i) => { if (rnd(i + 70) * .95 < snow) put('drift', x, z, 0, null, .2); });
    if (s.name === 'spring') { has('tulips', 72, 176, .5); has('tulips', -10, 176, .7); const daisy = [[120, 264], [-40, 262], [250, 264], [4, 238], [76, 240], [340, 262], [-80, 200]]; daisy.forEach(([x, z], i) => { if (s.day > 5 + i * 5) put('daisies', x, z, 0, { map: [[M.LEAF, 81]] }); }); if (wet.rain > .02 || s.turned < 1) [[24, 312], [150, 322], [-70, 316], [268, 310], [58, 254], [78, 194]].forEach(([x, z], i) => has('puddle', x, z, i / 7, 0, { map: sky.light > .4 ? [[M.GLASS, 97]] : null })); }
    if (s.name === 'summer') { has('sunflowers', -14, 176, .8); has('sunflowers', 128, 264, .6); has('parasol', -24, 238, .4); if (!turned(.55)) has('tulips', 72, 176); [[4, 238], [190, 264], [250, 264], [-60, 226], [340, 262]].forEach(([x, z], i) => put('daisies', x, z, 0, { map: [[M.LEAF, 83]] })); }
    if (s.name === 'fall') { const c = LEAVES.fall; has('leafpile', -26, 240, .6, 0, { map: [[M.LEAF, c[0][0]], [M.TUFT, c[2][0]], [M.AMBERG, c[1][0]]] }); has('barrow', 14, 226, .75, 0, { map: [[M.LEAF, 88], [M.TUFT, 90], [M.AMBERG, 89]] }); if (s.day > 5) { has('pumpkins', 76, 178); has('lantern', 40, 176); } if (s.turned < .8) [[190, 264], [250, 264]].forEach(([x, z]) => has('daisies', x, z, 0, 0, { map: [[M.LEAF, 83]] })); }
    /* birds on the grass, and gulls over the water */
    const B = E.SPR.bird; if (B && sky.light > .3) { if (s.name !== 'winter' && wet.rain < .4) [[146, 262], [156, 258], [-10, 250]].forEach(([x, z], i) => { if (s.name === 'spring' || i === 0) put('bird', x, z, B.a.peck[0] + (Math.sin(t * 5 + i * 2) > .55 && Math.sin(t * .7 + i) > 0 ? 1 : 0), i === 1 ? { sx: -1 } : null); }); for (let i = 0; i < (s.name === 'winter' ? 1 : 3); i++) { const x = ((t * (14 + i * 3) + i * 330) % 760) - 260, z = 390 + i * 46 + 22 * Math.sin(t * .4 + i * 2); put('bird', x, z, B.a.fly[0] + [0, 1, 2, 1][Math.floor(t * 6 + i) % 4], null, 46 + 8 * Math.sin(t * .6 + i)); } }
    passers(dt, put);
    for (const q of lamps) E.light(q[0], q[1], q[2] + 6, 92, .95 * sky.lamp, C.warm, .26 * sky.lamp);
  }
  /* people on their way past */
  function passers(dt, put) {
    const E = w.E; if (walkers.length < 2 && Math.random() < dt * .25) { const d = Math.random() < .5 ? 1 : -1; walkers.push({ n: pick([0, 1, 2]), x: d > 0 ? -250 : 470, z: d > 0 ? 324 : 310, d, v: rand(20, 28), look: w.someone(), p: rand(0, 6) }); }
    for (const f of walkers) { f.x += f.d * f.v * dt; const n = dressed('folk' + f.n), a = E.SPR[n].a[f.d > 0 ? 'walkF' : 'walkB']; put(n, f.x, f.z, a[0] + Math.floor((w.time + f.p) * 9) % a[1], { sx: f.d > 0 ? -1 : -1, map: f.look, bias: .06 }, -9); brolly(put, f, -9); } walkers = walkers.filter(f => f.x > -270 && f.x < 490);
  }
  /* someone outdoors: dressed for the season, where it has clothes of its own; under an umbrella when it rains */
  const dressed = n => { const o = 'out' + n.replace('folk', '').replace('kid', 'k'); return w.E.on(o) ? o : n; };
  function brolly(put, f, y = 0) { if (look().wet.rain > .15) put('brolly', f.x, f.z, 0, { map: [[M.CLOTH1, (f.look && f.look[0] && f.look[0][1]) || M.CORAL]], bias: .06 }, y + 21); }

  /* what falls, drifts and glows. On top of everything, in the picture's own pixels. None of it when motion is off */
  function weather(dt, P) {
    if (calm) return; const E = w.E, { wet, s } = look(), t = w.time, gone = (k, i) => i / FALL.length > k, X = V.ax - V.x, Y = V.ay + V.y;
    if (wet.snow > .04) FALL.forEach((f, i) => { if (gone(wet.snow, i)) return; const x = (f[0] * E.vw + t * 7 * f[2] + Math.sin(t + f[3]) * 5 + X + 4000) % E.vw, y = (f[1] * E.vh + t * 17 * f[2] + Y + 4000) % E.vh; E.fx(0, x, y, 900, f[2] > 1.15 ? 1 : .5, f[2] > 1.15 ? 1 : .5, 0, 0, C.white, f[2] > 1 ? .8 : .5, false); });
    if (wet.rain > .06) { const c = sky.light > .4 ? [.86, .94, 1] : [.5, .62, .9]; FALL.forEach((f, i) => { if (gone(wet.rain * 1.1, i)) return; const v = 250 * (.8 + f[2] * .4), x = (f[0] * E.vw - t * v * .22 + X + 9e5) % E.vw, y = (f[1] * E.vh + t * v + Y + 4000) % E.vh; E.fx(0, x, y, 900, .5, 3 + f[2] * 2, .22, 0, c, .42, false); }); for (let i = 0; i < 7; i++) { const k = (t * 1.7 + rnd(i)) % 1, n = Math.floor(t * 1.7 + rnd(i)), x = -150 + rnd(n + i * 31) * 560, p = P(x, 0, (x > 84 ? 256 : 176) + rnd(n + i * 57) * (x > 84 ? 70 : 150)); E.fx(3, p[0], p[1], p[2] + 1, 5 * k + 1, 2.4 * k + .5, 0, k, c, .5 * (1 - k), false); } }
    // banks of it: over the harbor, along the street and the front lawn, and out behind the trees
    if (wet.fog > .1) for (let i = 0; i < 26; i++) { const back = i % 5 === 4, x = ((rnd(i) * 900 + t * (3 + rnd(i + 9) * 4)) % 900) - 300, p = P(x, back ? 14 : rnd(i + 5) * 12, back ? -60 - rnd(i + 20) * 120 : 205 + rnd(i + 20) * 330); E.fx(1, p[0], p[1], back ? p[2] : 880, 100 + rnd(i + 2) * 70, 17 + rnd(i + 3) * 14, 0, 0, mix([.2, .23, .4], [.95, .93, .9], sky.light), Math.min(.62, wet.fog * .7), false); }
    drops = drops.filter(d => (d.t += dt) < d.l); for (const d of drops) { d.x += (9 + 14 * wet.wind) * dt + Math.sin(t * 2.4 + d.p) * 11 * dt; d.y += (11 + 3 * Math.sin(t * 3 + d.p)) * dt; E.fx(0, d.x + X, d.y + Y, d.z + d.t * 6, 1.5, .5 + .7 * Math.abs(Math.sin(t * 3 + d.p)), d.p + t * 1.6, 0, d.c, Math.min(1, (d.l - d.t) * 2), false); } if (drops.length > 60) drops.splice(0, drops.length - 60);
    if (s.name === 'summer' && sky.high < 1 && sky.high > -40) for (let i = 0; i < 26; i++) { const a = Math.sin(t * (.7 + rnd(i) * .6) + i * 3), x = -130 + rnd(i) * 540, p = P(x + 12 * Math.sin(t * .5 + i), 6 + 7 * Math.sin(t * .8 + i * 2), (x > 70 ? 262 : 178) + rnd(i + 50) * (x > 70 ? 40 : 96) + 9 * Math.sin(t * .37 + i)); if (a > 0) { E.fx(1, p[0], p[1], p[2] + 10, 3.4, 3.4, 0, 0, [.85, 1, .45], a * .6, true); E.fx(0, p[0], p[1], p[2] + 11, .5, .5, 0, 0, [1, 1, .75], a, true); } }
  }

  /* the light of the hour, for the renderer. c: the middle of what's lit up, in the picture; far: how soon it fades to nothing */
  function light(c, far) {
    const { light: k, gold, dull, dir, s, high } = look(), day = DAY[s.name], was = DAY[s.was], tone = f => mix(was[f], day[f], s.turned), v = [(dir[0] - dir[2]) * Math.SQRT1_2, dir[1] * .866 - (dir[0] + dir[2]) * .3536, (dir[0] + dir[2]) * .6124 + dir[1] * .5], sunny = .47 * step(-4, 11, high) * (1 - .62 * dull), byDay = sunny > .12;
    const bg = mix(mix(NIGHT, tone('bg'), k), DUSK, gold * .55), warm = mix([1, 1, 1], tone('warm'), k), grade = mix(warm, [1.17, .97, .84], gold * .8), gray = dull * k * .5;
    return { up: [0, .866, .5], amb: [lerp(.13, .25 + gray * .16, k) + gold * .035, .07, 0, 0], moon: byDay ? [...v, sunny] : [-.45, .72, .53, .13 + .06 * gold], moonC: byDay ? [...mix([1.1, 1.02, .86], [1.6, .92, .5], gold), 1] : [...mix([.6, .8, 1.35], [1.3, .75, .8], gold), 1], sun: byDay ? [.72 * (1 - dull * .8), 70, 0, 0] : [0, 0, 0, 0],
      fog: [-1000, 1, 0, 0], fogC: [0, 0, 0, 1], bg0: bg, bg1: bg, edge: [c[0] + 8, w.E.vh - c[1] + 4, far, 1], warm: mix(grade, [.93, .97, 1.02], gray), vig: lerp(.42, .16, k), bloom: lerp(.55, .3, k) };
  }
  return { look, greens, draw, weather, light, dressed, brolly };
};
