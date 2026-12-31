/* Enamel Heights: snow on crystal, a sugar mine that's working with nobody in it, and the sky over it. As gumwood.js, it draws the place, and burrow.js draws whoever is in it.
   It heals from the front to the back, a layer for each story night: the snow turns from acid to white, the village lights its windows, and the aurora comes out. In the region's own script (regions/enamel.js).
     lamps     where lanterns hang, instead of the burrow's         dark  the one nobody lights: none here         glare  how far they're turned down once the snow is white
     env       the light over it, from the burrow's                 props where whoever you meet stands
     ways      how its germs attack (burrow.js WAYS): the ones only they have */
'use strict';
const { PI, TAU, clamp, lerp, rand, pick, hex, C, across } = require('./kit.js'), { candy } = require('./candy.js');
/* baked in snow, crystal and stone; sore, and well */
const SORE = [[32, 78], [13, 79]], HEALED = [[32, 109], [13, 110], [34, 111]];
const ACID = hex('#b9c069'), WHITE = hex('#f4f8ff'), SKY = ['#5ff0c0', '#54c8f0', '#9a8cf5', '#e48ad8'].map(hex), PETALS = ['#ffffff', '#dbeaff', '#cfe3ff', '#f3e6ff'].map(hex), WET = ['#d8e06a', '#a9c24a', '#f1f5a8'].map(hex), SUGAR = ['#ffffff', '#ffe9f0', '#ffd6e2'].map(hex);
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
module.exports = function enamel(w) {
  const twist = candy(w), wave = Array.from({ length: 5 }, () => rand(0, TAU));
  const STARS = Array.from({ length: 70 }, () => ({ x: rand(-330, 330), y: rand(70, 330), p: rand(0, TAU), s: Math.random() < .2 ? 1 : .5 })), FLAKES = Array.from({ length: 120 }, (_, i) => ({ x: rand(0, 640), y: rand(0, 300), z: i % 4 ? rand(.7, 1) : rand(1.1, 1.4), v: rand(13, 26), p: rand(0, TAU), s: Math.random() < .35 ? 1 : .5 }));
  const BLOOM = Array.from({ length: 84 }, (_, i) => ({ x: -290 + (i * 37 % 84) * 7 + rand(-5, 5), y: i % 3 ? rand(4, 10) : rand(-9, -3), z: i % 3 ? -8 : 66, s: rand(2.6, 4.4), c: pick(PETALS), d: rand(0, .55), r: rand(0, 6) })), GLINTS = [[-313, 24], [-195, 22], [-94, 8], [108, 16], [136, 9], [281, 28]];
  const LINES = [[-108, 120, 2], [116, 128, 2], [262, 122, 3], [-286, 118, 3]], FOLK = [[-150, 1, 0], [112, -1, 1], [220, -1, 0], [-20, 1, 1]].map(([x, dir, kind]) => ({ x, dir, kind, wait: 0, f: rand(0, 4) })), SEEN = [0, 1, 2, 4], FIRES = [[-152, 141], [-84, 107], [161, 157]];
  let level = 0, wrap = false, sky = 0, turn, asleep = false; const HUB = [62, 133], BRASS = [.62, .43, .26];
  const rise = x => 3.4 * Math.sin(x * .019 + 2) + 2 * Math.sin(x * .053 - 1.6);
  function draw({ X, Y, dt, heal, fl }) {
    const E = w.E, V = w.V, well = Math.max(heal, level * .24), t = w.calm ? 0 : w.time;
    const layer = across(E, V, (n, at, x, y, z, o) => { if (level >= at) return E.spr(n, 0, x, y, z, { ...o, map: HEALED }); E.spr(n, 0, x, y, z, { ...o, map: SORE }); if (heal > .02) E.spr(n, 0, x, y, z, { ...o, map: HEALED, show: clamp(heal * 1.5 - at * .15, 0, 1) }); });
    // the stars, and the aurora, which hardly shows until somewhere down here is well
    for (const s of STARS) E.fx(0, X(s.x, .12), Y(s.y, .15), -600, s.s, s.s, 0, 0, WHITE, .35 + .45 * Math.max(0, Math.sin(t * 1.3 + s.p)), true);
    sky = lerp(sky, clamp(.16 + well * .84, 0, 1), 1 - Math.exp(-1.2 * dt)); for (let b = 0; b < 3; b++) for (let i = 0; i < 34; i++) {
      const u = i / 33, x = (u - .5) * 520, a = Math.sin(u * 5 + t * .16 + wave[b]) + .6 * Math.sin(u * 11 - t * .11 + wave[b + 1]), y = 176 + b * 27 + a * 15, k = .55 + .45 * Math.sin(u * 17 + t * .5 + wave[b + 2]); E.fx(1, X(x, .18), Y(y, .2), -590 + b, 14, 34 + 16 * k, a * .12, 0, mix(SKY[b], SKY[b + 1], clamp(.5 + a * .4, 0, 1)), (.16 + .2 * k) * sky, true);
    }
    layer('efar', 3, X(0, .35), Y(30, .5), -560); layer('evillage', 2, X(0, .8), Y(0, .95), 0); layer('eground', 1, X(0), Y(0), 0); layer('eceil', 3, X(0, .62), Y(Math.max(178, V.top - 26), .8), -90); layer('efore', 1, X(0, 1.35), Y(-76, 1.3), 330, { bias: -.16 });
    // its wheel goes round, till the mine's stopped (turn: a film says how far round it is, or null, that it isn't turning. asleep: nobody is about)
    { const a = turn === undefined ? level > 2 ? null : t * 1.05 : turn, x = X(HUB[0], .8), y = Y(HUB[1], .95); if (a !== null) { for (const [p, q] of [[8.5, 4], [7, 6.5], [4, 8.5]]) E.fx(0, x, y, -60, p, q, 0, 0, [.09, .08, .17], 1, false); for (let i = 0; i < 4; i++) E.fx(0, x, y, -58, 9, .6, a + .3 + i * PI / 4, 0, BRASS, 1, false); E.fx(7, x, y, -56, 2.5, 2.5, 0, 0, BRASS, 1, false); } }
    // the mine is working: a light that comes and goes down there, the wheel's hum in the ground, and sugar on the air. Well, it's only a mine with a lamp left on
    { const x = X(20, .8), y = Y(24, .95), own = level > 1 ? 1 : 1 - heal, k = .55 + .45 * Math.sin(t * 2.1) * Math.sin(t * .7); E.light(x, y, 40, 96, level > 1 ? .5 * fl(3) : (.3 + .5 * k), level > 1 ? C.warm : [1.5, .8, 1.1], .15); if (own && !w.calm && level < 2 && Math.random() < dt * 5) w.bit({ k: 5, x: 20 + rand(-9, 9), y: 22, vx: rand(-10, 10), vy: rand(8, 20), s: 1.6, s1: 4, life: rand(1, 2), c: pick(SUGAR), z: -4, a: .5 }); }
    // the bakery's window, and smoke from the chimneys once people are home
    E.light(X(-145, .8), Y(30, .95), 34, 110, .5 * fl(8), C.warm, .14); if (!w.calm) FIRES.slice(0, 1 + level).forEach(([x, y]) => { if (Math.random() < dt * 2.4) w.bit({ k: 5, x: x + w.V.x * .2, y, vx: rand(3, 9), vy: rand(9, 15), s: 2, s1: 6, life: rand(1.6, 2.8), c: C.snow[2], z: -30, a: .35 }); });
    LINES.forEach(([x, y, at], i) => { if (level < at) return; E.spr('egarland', w.calm ? 0 : (w.time * 2.2 + i | 0) % 4, X(x, .86), Y(y, .9), -22); E.light(X(x, .86), Y(y - 20, .9), 30, 120, .34 * fl(i + 20), C.warm, .1); });
    for (const p of FOLK.slice(0, asleep ? 0 : SEEN[level])) {
      if (!w.calm) { if (p.wait > 0) p.wait -= dt; else { p.x += p.dir * dt * 8; p.f += dt * 6; if (Math.random() < dt * .12) p.wait = rand(1.5, 5); if (p.x > 270) p.dir = -1; if (p.x < -270) p.dir = 1; } }
      E.spr(p.kind ? 'snoB' : 'snoA', p.wait > 0 ? 0 : (p.f | 0) % 4, X(p.x, .97), Y(rise(p.x) + 5), -34, { sx: p.dir }); E.shadow(X(p.x, .97), Y(rise(p.x) + 3), -34, 9); if (!p.kind) E.light(X(p.x + p.dir * 8, .97), Y(rise(p.x) + 9), -16, 60, .3 * fl(p.x | 0), C.warm, .07);
    }
    // crystals give back what light there is
    GLINTS.forEach(([x, y], i) => { E.light(X(x), Y(y), 60, 62, .2 + well * .22, C.cool, .06); const k = Math.max(0, Math.sin(t * .8 + i * 2.2)) ** 14; if (k > .05) E.fx(2, X(x + 3), Y(y + 6), 40, 6 * k, 6 * k, 0, 0, WHITE, k, true); });
    // snowdrops, through the snow, once it's snow
    const kept = Math.min(BLOOM.length, level * 26); BLOOM.forEach((f, i) => { const k = i < kept ? 1 : clamp((heal - f.d) * 3, 0, 1); if (k > 0) E.fx(9, X(f.x), Y(f.y - 4), f.z, f.s * k, f.s * k, 0, f.r + (w.calm ? 0 : Math.sin(w.time + f.r) * .1), f.c, 1, false); });
    // what falls: acid while it's sore, which fizzes where it lands, and then only snow
    const pure = level ? 1 : clamp(heal * 1.4, 0, 1), c = mix(ACID, WHITE, pure);
    for (const f of FLAKES) { const x = ((f.x + t * 7 - V.x * f.z) % 640 + 640) % 640 - 320 + V.x * f.z, y = 262 - (f.y + t * f.v) % 300, front = f.z > 1; E.fx(0, X(x + Math.sin(t * 1.1 + f.p) * 6, f.z), Y(y, f.z), front ? 120 : -60 + f.z * 40, front ? f.s + .5 : f.s, front ? f.s + .5 : f.s, 0, 0, c, front ? .8 : .7, false); }
    if (pure < 1 && !w.calm && Math.random() < dt * 9) w.bit({ k: 5, x: V.x + rand(-130, 130), y: rand(-8, 6), vy: rand(5, 12), s: 1, s1: 3, life: rand(.4, .8), c: pick(WET), z: 60, a: .5 * (1 - pure) });
    if (wrap) { twist(X(101), Y(15), 30, 1.15, .5 + Math.sin(t * 1.7) * .1); const k = Math.max(0, Math.sin(t * .9)) ** 18; if (k > .05) E.fx(2, X(105), Y(18), 32, 5 * k, 5 * k, 0, 0, [1, .95, .8], k, true); }
    return well;
  }
  /* a cold night, with the snow lighting it from below; warmer as it heals */
  function env(e, well, mad) { return { ...e, amb: [.24 + well * .08, .12, 0, 0], moon: [.35, .72, -.6, .3 + well * .1], moonC: [.7, .92, 1.5, 1], fog: [-60, 560, .62, 0], fogC: [...(mad ? [.36, .16, .3] : mix([.2, .24, .4], [.3, .42, .62], well)), 1], bg0: mix([.05, .06, .15], [.05, .09, .22], well), bg1: mix([.13, .14, .27], [.14, .24, .4], well), ray: [.08 + well * .08, e.ray[1], e.ray[2], e.ray[3]], vig: .46 - well * .2 }; }
  /* its germs' own ways of doing things. g: what burrow.js lends */
  function ways({ T, on, pose, setA, frames, near, back, goo }) {
    const { wait, tween, bit, burst, ring, glow, puffs, shake, slash, sfx } = w;
    /* a drop of it, from x, y to Timmy */
    async function drop(x, y, c, ms, s = 1) { const at = { x, y }; await tween(ms, k => { at.x = lerp(x, T.home + 14, k); at.y = lerp(y, 34, k) + Math.sin(k * PI) * 30; bit({ k: 7, x: at.x, y: at.y, s: 5 * s, s1: 3 * s, life: .09, c: c[0], z: 82 }); if (!w.calm) bit({ k: 7, x: at.x + 4, y: at.y, s: 1.8 * s, life: .3, c: pick(c), g: 80, z: 40 }); }, 'lin'); sfx('splat', at.x); burst(at.x, at.y, 12 * s, { k: 7, c, v: 110, up: 40, s: 2.2, life: .7 }); ring(at.x, at.y, c[0], 26 * s, .28); fizz(6); }
    const fizz = n => { for (let i = 0; i < n; i++) bit({ k: 5, x: T.x + rand(-14, 16), y: rand(6, 40), vy: rand(10, 26), s: 1.4, s1: 3.6, life: rand(.4, .9), c: pick(WET), z: 92, a: .7 }); };
    /* down out of nowhere: icicles off the roof of it */
    const shards = (n, wide = 13) => { for (let j = 0; j < n; j++) { const x = T.home + (j - (n - 1) / 2) * wide + rand(-3, 3); const y = 190 + rand(0, 40), vy = -rand(360, 460); [[9, 4], [2, 3], [-3, 2], [-6, 1]].forEach(([up, half], i) => bit({ k: 0, x, y: y + up, vy, g: 300, dr: .01, s: half, life: .42, c: i > 1 ? C.white : C.blue, z: 88 })); w.later(() => burst(x, 10, 5, { k: 2, c: [C.blue, C.white], v: 110, up: 60, s: 2.6, s1: .5, life: .5, z: 90 }), 400 / w.pace); } };
    return {
      /* The Deep Groove has kept every crumb it ever got */
      async pelt(F, hits, land) { for (let i = 0; i < hits.length; i++) { pose(F, 'pelt', 0); await wait(80); F.f = 1; await wait(50); F.f = 2; sfx('throw', F.x); const x = F.x - 26, y = 50 * F.k - F.d, c = F.L.goo[i % 2]; await tween(210, k => { bit({ k: 0, x: lerp(x, T.home + 12, k), y: lerp(y, 36, k) + Math.sin(k * PI) * 34, s: 5, s1: 4, life: .07, c, spin: true, z: 92 }); if (!w.calm) bit({ k: 0, x: lerp(x, T.home + 12, k) + 5, y: lerp(y, 36, k) + Math.sin(k * PI) * 34, s: 1.4, life: .3, c: pick(F.L.goo), g: 120, z: 90 }); }, 'lin'); sfx('crunch', T.x); burst(T.x + 10, 36, 10, { k: 0, c: F.L.goo, v: 120, up: 60, s: 2.2, spin: true, life: .6, z: 94 }); shake(2.4); land(hits[i], i); await wait(70); } },
      /* Mutans flicks acid out of the pot, a spoonful at a time */
      async sling(F, hits, land) { await frames(F, 'wind', [0, 1], 80); for (let i = 0; i < hits.length; i++) { pose(F, 'splash', 0); await wait(50); F.f = 1; sfx('spit', F.x); await drop(F.x - 22, 44 * F.k - F.d, WET, 230); land(hits[i], i); F.f = 2; await wait(90); } },
      /* and this is what it was all for: round and round, then the whole pot */
      async brew(F, hits, land) { setA(F, 'brew', 9); for (let i = 0; i < 10; i++) { burst(F.x - 6, 40 * F.k - F.d, 3, { k: 7, c: WET, v: 46, up: 46, g: 160, s: 2, life: .6, z: 90 }); bit({ k: 5, x: F.x + rand(-14, 8), y: 48 * F.k, vy: rand(20, 40), s: 2, s1: 6, life: .8, c: pick(WET), z: 88, a: .6 }); shake(1.2); await wait(48); } glow(F.x, 40, WET[0], 60, .4); for (let i = 0; i < hits.length; i++) { pose(F, 'splash', 1); sfx('splash', F.x); for (let j = 0; j < 3; j++) w.later(() => drop(F.x - 20, 30 + j * 14, WET, 250, .8), j * 50 / w.pace); await drop(F.x - 22, 46, WET, 330, 1.7); shake(6); land(hits[i], i, true); F.f = 2; await wait(200); } },
      /* Lacto wakes up properly, and breathes out */
      async froth(F, hits, land) { await frames(F, 'awake', [0, 1], 130); for (let i = 0; i < hits.length; i++) { pose(F, 'awake', 2); sfx('spit', F.x); for (let j = 0; j < 9; j++) { const a = rand(.7, 1.1), s = rand(2, 5); bit({ k: 7, x: F.x - 20, y: 58 * F.k + rand(-8, 8), vx: -(F.x - T.home) / .55 * a, vy: rand(-26, 10), dr: .3, s, life: rand(.5, .7), c: pick(goo(F)), z: 84 }); await wait(16); } await wait(220); sfx('splat', T.x); burst(T.x + 8, 32, 12, { k: 7, c: goo(F), v: 60, up: 20, s: 2, life: .6, z: 90 }); land(hits[i], i); await wait(120); } },
      /* a hand in the lunchbox. What it took is said by the habit (act.js) */
      async snatch(F, hits, land) { for (let i = 0; i < hits.length; i++) { await frames(F, 'wind', [0, 1], 90); setA(F, 'run', 18); F.ghost = 1; sfx('dart', F.x); await tween(170, k => near(F, k, F.home, T.home + F.L.reach - 8, 10), 'in'); F.ghost = 0; pose(F, 'bite', 1); burst(T.x + 16, 34, 9, { k: 2, c: C.spark, v: 120, up: 60, s: 4, s1: .6, life: .6, add: true, z: 92 }); slash(T.x + 20, 34, PI, C.gold, 34, .22); land(hits[i], i); await wait(130); setA(F, 'run', 16); await back(F, 260); } },
      /* straight past him, and in again from behind the picture */
      async dash(F, hits, land) { await frames(F, 'wind', [0, 1, 1], 80); setA(F, 'run', 20); F.ghost = 1; sfx('dart', F.x); puffs(F.x + 14, 3, 6); const a = F.x; let hit = false; await tween(420, k => { F.x = lerp(a, T.home - 190, k); F.d = lerp(F.floor, 0, Math.min(1, k * 3)); if (!hit && F.x < T.home + 16) { hit = true; slash(T.x + 6, 36, PI, C.white, 46, .26); shake(6); hits.forEach((h, i) => land(h, i, true)); } if (Math.random() < .4) puffs(F.x + 8, 2, 1); }, 'lin'); F.ghost = 0; F.x = F.home + 150; await tween(320, k => { F.x = lerp(F.home + 150, F.home, k); F.d = F.floor; }, 'out'); },
      /* White Spot shakes, and it all comes off */
      async dust(F, hits, land) { setA(F, 'shake', 18); for (let i = 0; i < hits.length; i++) { sfx('rock', F.x); for (let j = 0; j < 10; j++) { bit({ k: 5, x: F.x + rand(-30, 20), y: rand(20, 86), vx: -rand(150, 260), vy: rand(-20, 14), dr: 1, s: 4, s1: 12, life: rand(.6, .9), c: pick(C.snow), z: 86, a: .8 }); await wait(22); } await wait(170); land(hits[i], i); shake(3); await wait(150); } },
      /* it goes out like a lamp, and it's right in front of him */
      async fade(F, hits, land) { for (let i = 0; i < hits.length; i++) { await frames(F, 'fade', [0, 1], 150); sfx('mirror', F.x); burst(F.x, 50, 24, { k: 5, c: C.snow, v: 50, g: -20, dr: 2, s: 4, s1: 9, life: .8, floor: null, z: 88 }); await tween(110, k => { F.sx = 1 - k * .9; F.sy = 1 + k * .3; }); F.x = T.home + F.L.reach; F.d = 0; await wait(260); burst(F.x, 50, 18, { k: 5, c: C.snow, v: 60, g: -20, dr: 2, s: 4, s1: 9, life: .6, floor: null, z: 88 }); F.sx = 1.2; F.sy = .85; pose(F, 'fade', 2); w.flash = .15; w.flashC = [.85, .93, 1]; slash(T.x + 18, 42, PI * .6, C.white, 50, .26); shake(8); land(hits[i], i, true); await wait(260); await back(F, 380); } },
      /* The Cavity doesn't go anywhere. It opens, and what's in it comes out */
      async gape(F, hits, land) { pose(F, 'gape', 0); await wait(160); for (let i = 0; i < hits.length; i++) { F.f = 1; for (let j = 0; j < 6; j++) { const a = rand(0, TAU); bit({ k: 0, x: F.x - 10 + Math.cos(a) * 70, y: 56 + Math.sin(a) * 50, vx: -Math.cos(a) * 180, vy: -Math.sin(a) * 130, s: 1.6, life: .36, c: pick(C.hot), z: 90, add: true }); } await wait(i ? 90 : 220); F.f = 2; sfx('grow', F.x); shake(4); for (let j = 0; j < 12; j++) bit({ k: 5, x: F.x - 34, y: 50 + rand(-16, 16), vx: -(F.x - T.home) / .42 * rand(.8, 1.2), vy: rand(-26, 16), dr: .8, s: 4, s1: 12, life: rand(.45, .7), c: pick([...WET, C.hot[0]]), z: 88, a: .85 }); await wait(230); F.f = 3; fizz(8); land(hits[i], i, !i && hits.length < 2); await wait(140); } },
      /* bits of roof */
      async crumble(F, hits, land) { setA(F, 'grind', 12); sfx('slam', F.x); shake(5); for (let i = 0; i < hits.length; i++) { shards(3); sfx('rocks', T.x); shake(3); await wait(400); puffs(T.x, 2, 6, { w: 26 }); land(hits[i], i); await wait(60); } },
      /* both fists on the floor of it, and it rings right through */
      async hollow(F, hits, land) { await frames(F, 'wind', [0, 1, 2], 110); await wait(120); for (let i = 0; i < hits.length; i++) { pose(F, 'slam', 0); await wait(60); F.f = 1; sfx('slam', F.x); shake(11); w.punch = Math.max(w.punch, .06); for (let j = 0; j < 3; j++) ring(F.x - 40, 12, C.gold, 60 + j * 60, .5 + j * .12); puffs(F.x - 40, 2, 14, { w: 50 }); shards(5, 16); await tween(300, k => { const x = lerp(F.x - 40, T.home, k); burst(x, 4, 2, { c: [C.blue, C.white], v: 80, up: 110, s: 2.4, spin: true, life: .5 }); }, 'lin'); land(hits[i], i, true); F.f = 2; await wait(280); } },
    };
  }
  return { draw, env, ways, lamps: [[-136, 104], [162, 108], [-262, 98], [284, 104]], dark: -1, glare: .55, props: { ropes: { x: 46, light: [0, 40], w: 52 }, hopeful2: { x: 42, light: [6, 44], w: 34 }, box2: { x: 46, light: [-4, 24], w: 46 }, yeti: { x: 50, light: [-20, 34], w: 52 }, canary: { x: 44, light: [14, 20], w: 46 } }, picture: n => ['emappic', [...HEALED.slice(0, n), ...SORE]],
    ride: () => 0, wrapper(v) { wrap = v; }, ribbon() { /* none */ }, tilt() { /* nothing floats here */ }, reset() { turn = undefined; asleep = false; }, film(a, night) { turn = a; asleep = night; }, cleared() { /* the snow does it, by itself */ }, well(l) { level = clamp(l | 0, 0, 3); }, bleed() { /* only in Gumwood */ } };
};
