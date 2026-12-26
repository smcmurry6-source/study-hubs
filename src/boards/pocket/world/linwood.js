/* The last night's place (docs/boards/game/FINALE.md, "The last night: Linwood's"): a small, dusty copy of everywhere there is, in his own mouth. Gumwood's path all the way round it, without its color; along it stand
   eight models, a region each, and the dust is on them. What's cleared has its color back, for the rest of the night. The germ here is the drift itself (LOOKS dust): burrow.js draws it, and Timmy.
   last.js acts the night out and asks for what happens here by sprout(what, more). In the finale's script (regions/finale.js), so nobody else downloads it. */
'use strict';
const { TAU, PI, clamp, lerp, rand, pick, hex, C } = require('./kit.js'), LOOK = require('./looks.js');
const MODELS = ['lgum', 'lcliffs', 'lcanal', 'lwharf', 'lmeadow', 'lcave', 'lstation', 'lfair'], AT = 50, GAP = 250, GRAY = ['#d9d6de', '#b9b5c2', '#f0eef2', '#9d98a8'].map(hex);
LOOK.LOOKS.dust = { sheet: 'ldrift', k: .72, w: 1.05, map: [[32, 38]], gray: 1, mute: 1, goo: GRAY, chips: GRAY, glow: [.7, .7, .8], face: [0, 26, 70], reach: 60, moves: { settle: 'settle' } };
/* who comes up out of it: their own regions' pictures, a few of each, in the colors they're met in. walk: how they come over */
const FOLK = { calculus: { n: 'lcalc', map: [[20, 73]], x: 112, heavy: 1, h: 92 }, bruxa: { n: 'lbruxa', map: [[15, 121], [16, 121], [17, 122]], x: 116, h: 104, asleep: 1 }, wisdom: { n: 'lwise', map: [[15, 107], [16, 24], [17, 41]], x: 114, h: 90 } };
/* the lights on the models, once there's color: x and y from the model's middle, and how far */
const LIT = [[[-2, 40, 60]], [], [[-34, 26, 40], [30, 28, 40]], [[41, 44, 50]], [], [[-2, 20, 46]], [[-64, 44, 40], [58, 48, 40]], [[4, 45, 34], [22, 42, 34], [42, 44, 34], [-30, 14, 40]]];
const RUGS = [[[56, 48]], [[56, 21]], [[56, 7]], [[56, 40]], [[56, 52]], [[56, 11]], [[56, 49]]];

module.exports = function linwood(w) {
  const { bit, burst, ring, glow, puffs, tween, wait, shake, sfx, calm, V } = w, color = Array(8).fill(0), MOTES = Array.from({ length: 70 }, () => ({ x: rand(0, 460), y: rand(0, 200), z: Math.random() < .3 ? 120 : rand(-60, 60), v: rand(3, 9), p: rand(0, TAU), s: Math.random() < .25 ? 1 : .5 }));
  let at = 0, G = null, who = null, sweet = null, camp = null, above = 0, up = false, held = 0, air = 0, songs = 0;
  const drift = () => G().find(g => g.id === 'dust'), sum = () => color.reduce((a, b) => a + b, 0), spot = i => AT + (i - at) * GAP;

  /* one of Gumwood's layers, as often as the way is long: every other one is turned round, so the ends always meet. need: how many models have their color before this does */
  function along(n, X, Y, p, y, z, need, o) {
    const E = w.E, r = E.SPR[n].f[0], W = r[2] - 1, left = V.x * p - V.ax + r[4] + at * GAP * p, k = clamp(sum() - need, 0, 1);
    for (let i = Math.floor(left / W); i * W - left < E.vw; i++) for (const under of n === 'far' ? [0, 1] : [0]) { const x = Math.round(X(i * W - at * GAP * p + (i % 2 ? r[2] - 2 * r[4] : 0), p)), yy = Math.round(y), q = { ...o, sx: i % 2 ? -1 : 1, ...(under && { sy: -1 }) }, at1 = under ? yy - r[5] * 2 + 1 : yy; if (under && yy - r[5] <= 0) continue; if (k < 1) E.spr(n, 0, x, at1, z - under, { ...q, gray: 1 }); if (k > 0) E.spr(n, 0, x, at1, z - under, { ...q, map: LOOK.HEALED, show: k }); }
  }
  function model(i, X, Y, fl) {
    const E = w.E, x = X(spot(i)), y = Y(-6), k = color[i]; if (x < -100 || x > E.vw + 100) return; const n = MODELS[i], f = n === 'lmeadow' && k > .6 && songs > w.time ? (w.time * 4 | 0) % 2 : 0;
    if (i === 1) E.spr('llost', 0, x, y, -31, { gray: 1 }); if (k < 1) E.spr(n, f, x, y, -30, { gray: 1 }); if (k > 0) { E.spr(n, f, x, y, -30, { show: k }); if (i === 2) E.spr('lwater', calm ? 0 : (w.time * 5 | 0) % 4, x, y, -30, { show: k }); }
    if (k > .3) for (const [a, b, r] of LIT[i]) E.light(x + a, y - b, 0, r * 1.7, .75 * k * fl(i + a), C.warm, .3 * k); if (k > .3 && !camp) E.light(x, y - 50, 70, 130, .32 * k, C.warm, 0);
  }
  function draw({ X, Y, dt, fl }) {
    const E = w.E, all = sum(), t = calm ? 0 : w.time; air += dt * (held > 0 ? .06 : 1); held = Math.max(0, held - dt);
    along('far', X, Y, .35, Y(34, .5), -560, 6); along('village', X, Y, .8, Y(0, .95), -70, 4); along('ground', X, Y, 1, Y(0), 0, 2); along('ceil', X, Y, .62, Y(Math.max(176, V.top - 34), .8), -90, 5); along('fore', X, Y, 1.35, Y(-74, 1.3), 330, 3, { bias: -.16 });
    for (let i = 0; i < 8; i++) model(i, X, Y, fl);
    // the dust in the air: less of it, the more is cleared
    MOTES.slice(0, Math.round(70 - all * 7)).forEach(m => { const x = ((m.x + Math.sin(air * .5 + m.p) * 7 - at * GAP + 4600) % 460) - 215 + V.x, y = (m.y - air * m.v) % 200; E.fx(0, X(x), Y(y < 0 ? y + 200 : y), m.z, m.s, m.s, 0, 0, GRAY[2], held > 0 ? .95 : .6, false); });
    // a voice from a long way up, and the light it comes with
    above = lerp(above, up ? 1 : 0, 1 - Math.exp(-5 * dt)); if (above > .03) { E.light(X(-6), Y(150), 70, 210, .6 * above, C.warm, .1 * above); for (const [a, r] of [[.16, 34], [.12, 58]]) E.fx(1, X(-6), Y(120), 60, r, 128, 0, 0, C.gold, a * above, true); }
    if (who) { const F = FOLK[who.id], y = who.y || 0; E.spr(F.n, who.f, X(who.x), Y(y - 6), 44, { map: F.map, sx: who.back ? -1 : 1, sy: 1 + (calm ? 0 : Math.sin(t * 2.4) * .008), bias: .05 }); E.shadow(X(who.x), Y(-6) + 2, 42, 46); }
    if (sweet) { const S = sweet, [a, n] = E.SPR.sweets.a[S.set], f = S.set === 'stand' ? (t % 3.6 > 3.4 ? 2 : (t * 1.4 | 0) % 2) : S.set === 'talk' ? (t * 6 | 0) % 2 : S.set === 'run' ? (w.time * 11 | 0) % 4 : (t * 5 | 0) % n; E.spr('sweets', a + f, X(S.x), Y(S.y - 11), 66, { sx: S.left ? -1 : 1, bias: .09 }); E.shadow(X(S.x), Y(-11) + 1, 64, 10); }
    if (camp) camp.forEach((p, i) => { const h = calm ? 0 : Math.max(0, Math.sin(t * 2.1 + i * 1.7)) ** 12 * 3; E.spr(LOOK.pal(p.id), (t * 1.6 + i * .7 | 0) % 2, X(p.x), Y(p.y + h), p.z, { map: p.id === 'gingi' ? null : LOOK.worn(p.id), sx: p.x > 30 ? 1 : -1, bias: -.12 }); E.spr('lcosy', 0, X(p.x), Y(p.y + h - 1), p.z + 7, { map: RUGS[i % 7], sx: p.x > 30 ? .72 : -.72, sy: .66, bias: -.06 }); E.shadow(X(p.x), Y(p.y) + 1, p.z - 1, 11); });
    return .1 + all * .09;
  }
  /* one cloud of it, from here to there in so many seconds */
  const cloud = (x, y, x1, y1, life, n = 1) => { for (let i = 0; i < n; i++) { const a = rand(-6, 6), b = rand(-6, 6), up1 = rand(30, 70); bit({ k: 5, x: x + a, y: y + b, vx: (x1 - x + rand(-7, 7)) / life, vy: (y1 - y) / life + up1, g: up1 * 2 / life, s: rand(2, 4), s1: rand(4, 7), life, c: pick(GRAY), a: .85, z: 92 }); } };
  const run = async (o, to, ms) => { const a = o.x; o.left = to < a; o.set = 'run'; await tween(ms, k => { o.x = lerp(a, to, k); }, 'lin'); o.left = false; o.set = 'stand'; };

  let T = null, setA = null, rest = null, pose = null;
  const DO = {
    /* which model it is, at once: the night begins here, or was left here */
    layer(n) { at = n; for (let i = 0; i < 8; i++) color[i] = i < n ? 1 : 0; who = null; camp = null; if (n) sweet = { x: -30, y: 0, set: 'stand' }; },
    /* halfway: between two of them, with a fire. pals: who's come, each with a blanket */
    camp(pals) { DO.layer(4); at = 3.5; sweet = { x: 47, y: 0, set: 'stand', left: true }; camp = pals.slice(0, 21).map((id, i) => {
      // a row in front of the fire, from the middle out, and then whoever's left on either side. Nobody sits in anybody's light
      const n = Math.floor((i + 1) / 2) * (i % 2 ? 1 : -1), j = i - 11, m = Math.floor(j / 2); return i < 11 ? { id, x: 30 + n * 19, y: n % 2 ? -21 : -18, z: n % 2 ? 108 : 100 } : j % 2 ? { id, x: -66 - m * 20, y: -6, z: 30 } : { id, x: 106 + m * 20, y: -6, z: 30 };
    }); },
    over: k => k === 'above' ? { x: 0, y: Math.min(128, V.top - 58) } : k === 'sweet' && sweet ? { x: sweet.x, y: Math.abs(sweet.x - T.x) < 40 ? 58 : 26 } : who && k === who.id ? { x: who.x - 8, y: FOLK[k].h } : { x: T.x, y: 66 },
    says(k) { up = k === 'above'; if (sweet && ['stand', 'talk'].includes(sweet.set)) sweet.set = k === 'sweet' ? 'talk' : 'stand'; if (who && !FOLK[who.id].asleep) who.f = k === who.id ? 2 : 0; },
    /* Sweet, out of the bag */
    async out() { if (sweet) return; sweet = { x: T.x - 8, y: 34, set: 'up' }; sfx('page', T.x); const S = sweet; await tween(420, k => { S.x = lerp(T.x - 8, -30, k); S.y = 34 * (1 - k * k) + Math.sin(k * PI) * 12; }, 'lin'); S.set = 'stand'; S.y = 0; sfx('step', S.x); puffs(S.x, -8, 3, { s: 2, s1: 4, z: 60 }); },
    /* it's hit by something nobody's holding */
    blow(by) { const F = drift(); if (!F) return; const c = by === 'heal' ? C.mint : GRAY; F.flash = .5; F.sx = 1.05; F.sy = .92; shake(2); burst(F.x - 10, 22, 16, { k: 5, c: GRAY, v: 80, up: 34, g: -20, dr: 1.8, s: 3, s1: 7, life: .8, floor: null, z: 90, a: .8 }); if (by === 'heal') burst(F.x - 10, 26, 10, { k: 2, c, v: 60, up: 30, g: -20, s: 4, s1: .5, life: .7, add: true, floor: null, z: 94 }); },
    async come(id) {
      const F = FOLK[id]; w.span = { more: 40, x: 32 }; w.home(); who = { id, x: 236, f: 0 }; const V1 = who; if (F.asleep) sfx('snore', 120); const n = F.asleep ? 5 : 4;
      for (let i = 0; i < n; i++) { const a = V1.x, b = lerp(236, F.x, (i + 1) / n); await tween(F.asleep ? 250 : 210, k => { V1.x = lerp(a, b, k); V1.y = Math.sin(k * PI) * (F.asleep ? 2 : 6); }); if (F.heavy) { sfx('land', 90); shake(4); } else sfx('step', 90); puffs(V1.x, 0, F.heavy ? 6 : 2, { w: 30 }); } V1.y = 0;
    },
    /* a shoulder to it. Whoever's asleep only turns over */
    async push() { const V1 = who; if (!V1) return; const F = FOLK[V1.id], d = drift(), x = V1.x; for (const f of F.asleep ? [3, 4] : [3, 4, 5]) { V1.f = f; await wait(F.asleep ? 260 : 110); } if (F.asleep) sfx('snore', V1.x); sfx('land', 60); shake(6); await tween(150, k => { V1.x = x - 16 * k; }, 'in'); if (d) { d.flash = .6; d.sx = .9; d.sy = 1.08; } burst(66, 24, 22, { k: 5, c: GRAY, v: 120, dir: PI * .8, arc: .8, up: 20, g: 10, dr: 1.8, s: 4, s1: 9, life: .9, floor: null, z: 92, a: .85 }); await wait(160); await tween(260, k => { V1.x = lerp(x - 16, x, k); }); V1.f = F.asleep ? 1 : 0; },
    async leave() { const V1 = who; if (!V1) return; V1.back = true; const x = V1.x; await tween(900, k => { V1.x = lerp(x, 270, k); V1.y = Math.abs(Math.sin(k * PI * 4)) * 4; }, 'lin'); if (who === V1) who = null; w.span = null; w.home(); },
    /* the last of it is Sweet's to do */
    async sweep() { await DO.out(); const S = sweet; await run(S, 4, 380); for (let i = 0; i < 3; i++) { S.set = 'push'; await tween(200, k => { S.x = lerp(4 + i * 7, 11 + i * 7, k); }, 'in'); sfx('set', S.x); DO.blow('sweet'); await wait(110); } S.set = 'stand'; },
    /* a model's clean: the drift goes, and the color comes back */
    async clear(n) {
      const F = drift(), all = n === 7; if (F) { sfx('throw', F.x); for (let i = 0; i < 26; i++) bit({ k: 5, x: F.x + rand(-56, 56), y: rand(0, 34), vx: rand(20, 120), vy: rand(10, 70), g: -14, dr: 1, s: rand(3, 5), s1: rand(7, 12), life: rand(.7, 1.3), c: pick(GRAY), a: .85, z: rand(20, 95) }); await tween(420, k => { F.sy = 1 - k * .9; F.sx = 1 + k * .14; F.x = F.home + k * 16; }, 'in'); F.on = false; F.x = F.home; }
      sfx('bloom', AT); if (n === 4) songs = w.time + 2.6; if (all) { w.flash = .3; w.flashC = [1, .96, .84]; } for (let i = 0; i < 14; i++) bit({ k: 2, x: AT + rand(-66, 66), y: rand(4, 60), vy: rand(6, 22), s: rand(3, 6), s1: .5, life: rand(.7, 1.6), c: pick(C.spark), add: true, z: 70 }); ring(AT, 30, C.gold, 84, .6); await tween(all ? 1800 : 900, k => { color[n] = k; }); color[n] = 1;
    },
    /* on to the next */
    async walk(n) {
      const from = at, F = drift(); if (F) { F.on = true; F.deep = 0; rest(F); } if (sweet) sweet.set = 'run'; setA(T, 'run', 13); for (let i = 0; i < 9; i++) sfx('step', T.x, i * 170);
      await tween(1600, k => { at = lerp(from, n, k); if (F) { F.home = 56; F.x = 56 + (n - at) * GAP; } if (Math.random() < .25) puffs(T.x - 8, 2, 1, { s: 2.4, s1: 4.5, c: GRAY }); }); at = n; if (F) F.x = F.home; if (sweet) sweet.set = 'stand'; rest(T);
    },
    /* the good ones, while something's covered */
    held(n) { held = n; },
  };
  return {
    draw, still: true, lamps: [], dark: -1, ride: () => 0, picture: () => ['mappic', []], wrapper() { /* none here */ }, ribbon() { /* no lanterns */ }, tilt() { /* it's quiet */ }, bleed() { /* nor sore */ }, cleared() { /* a model at a time */ }, well() { /* it's how tonight goes */ }, reset() { up = false; who = null; },
    sprout: (k, what) => DO[k] ? DO[k](what) : undefined,
    env(e, well) { const all = sum() / 8; return { ...e, amb: [.23 + all * .07, .12, 0, 0], moon: [.35, .72, -.6, .22 + all * .14], moonC: [lerp(.8, 1.1, all), lerp(.82, .95, all), lerp(1, .85, all), 1], fogC: [lerp(.3, .46, all), lerp(.29, .32, all), lerp(.36, .42, all), 1], fog: [-60, 520, .8, 0], bg0: [.1, .09, .13], bg1: [.09, .08, .12], warm: [1 + all * .05, 1 + all * .03, 1], vig: .5 - all * .2, bloom: .62 }; },
    ways(k) {
      G = () => k.all; ({ T, setA, rest, pose } = k);
      return {
        /* it settles: on an instrument, on his Block, or nowhere yet, held up in the air */
        async settle(F, hits, land, m) {
          const on = m.kept; sfx('throw', F.x); F.sx = 1.05; F.sy = .95; for (let i = 0; i < 5; i++) { if (on === 'numb') cloud(F.x - 20, 30, rand(-30, 60), rand(70, 100), 1, 2); else cloud(F.x - 26, 28, T.x + (on ? 28 : 12), on ? 36 : 46, .55, 3); await wait(90); }
          if (on === 'numb') { held = 2.4; ring(20, 80, C.blue, 60, .6); return wait(420); } await wait(330); if (on) { pose(T, 'dam', 2); ring(T.x + 24, 34, C.mint[0], 40, .35); burst(T.x + 26, 34, 10, { k: 5, c: GRAY, v: 60, up: 20, g: -10, dr: 2, s: 3, s1: 6, life: .6, floor: null, z: 92 }); } else { T.flash = .35; T.sy = .94; T.sx = 1.05; burst(T.x + 10, 46, 9, { k: 5, c: GRAY, v: 40, up: 16, g: -8, dr: 2, s: 3, s1: 6, life: .7, floor: null, z: 92 }); } await wait(260); rest(T);
        },
      };
    },
  };
};
