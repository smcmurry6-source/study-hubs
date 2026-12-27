/* The opening, filmed from the side: the title's street, and the five scenes (docs/boards/game/OPENING.md; the words are data/opening.js). Its pictures are a sheet of their
   own, game/opening.webp, which only somebody who watches it downloads (tools/pocket/bake/openjobs.js). In open.js, the game's third script; index.js film() puts it on the canvas.
   The end of a region's story is filmed by the same camera (ending.js): it hands film() a reel of its own, { beats, wide, turns, sets(kit) }, and draws with what's in the kit.

   Every beat is a picture of the seconds since it began, and nothing carries over from the last one. So a tap that jumps ahead, coming back to it, and standing still for
   whoever asked their device for less motion are all the same thing: another number of seconds. x is right, y is up from the ground, z toward you, as in the burrow. */
'use strict';
const { PI, clamp, lerp, C, EASE } = require('./kit.js'), M = require('./atlas.js').mat, SHEET = require('./opening.json'), BEATS = require('../data/opening.js');
const ease = (a, b, t, e = 'io') => EASE[e](clamp((t - a) / (b - a), 0, 1)), rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }, mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
/* where each frame is on Timmy's two sheets (openjobs.js) */
const T = { stand: 0, blink: 1, walk: 2, reach: 10, pull: 11, got: 12, glad: 13, tired: 14, up: 15, bent: 16, back: 17 }, G = { stand: 0, blink: 1, walk: 2, trip: 10, fly: 11, down: 12, got: 13, glad: 14, wave: 15, read: 16 }, STEP = 3.42, DARK = [.03, .015, .06];
const LEAF = { winter: M.SNOW, spring: 81, summer: 92, fall: 88 }, WARM = [1.35, 1.04, .7], MOON = [.6, .82, 1.4], NIGHTFALL = [[.2, .17, .36], [.06, .06, .17]];

module.exports = { BEATS, SHEET, film: (w, reel) => {
  const { V, calm } = w, E = w.E, list = reel ? reel.beats : BEATS; let set = reel ? list[0].s : 'street', beat = -1, since = 0, low = 0, still = false;
  /* what the season brings to the crossing and the street: whatever is out there now, or else what it's known for */
  const sky = () => { const k = w.sky(), n = k.s.name, wet = k.wet; return { n, snow: Math.max(wet.snow, n === 'winter' ? .4 : 0), rain: wet.snow > .1 ? 0 : Math.max(wet.rain, n === 'spring' ? .3 : 0), fog: Math.max(wet.fog, n === 'fall' ? .5 : 0), clear: n === 'summer' && wet.rain < .1 && wet.fog < .2 }; };
  const X = (x, p = 1) => V.ax + x - V.x * p + V.jx, Y = (y, p = 1) => V.ay - y + V.y * p + V.jy;
  const put = (n, f, x, y, z, o, p) => E.spr(n, f, X(x, p), Y(y, p), z, o), light = (x, y, z, r, k, c, h = 0, p) => E.light(X(x, p), Y(y, p), z, r, k, c, h), shade = (x, y, z, r, up = 0) => { const k = 1 / (1 + up * .06); E.fx(1, X(x), Y(y) + .5, z - 2, r * 1.15 * k, 4.5, 0, 0, DARK, .85 * k, false); E.fx(1, X(x), Y(y) + .5, z - 3, r * 1.8, 7, 0, 0, DARK, .5 * k, false); }, box = (x, y, z, a, b, c, k) => E.fx(0, X(x), Y(y), z, a, b, 0, 0, c, k, false);
  /* somebody walking from a to b between two seconds: where they are, and which of the eight pictures of a step: by how far they've gone, not by the clock, so their feet don't slide */
  const walks = (a, b, from, to, t) => { const k = clamp((t - from) / (to - from), 0, 1); return { x: lerp(a, b, k), on: k > 0 && k < 1, f: Math.floor(Math.abs(b - a) * k / STEP) % 8 }; };
  /* his shadow is painted right under his feet and stays on the floor when he jumps (the engine's own, worked out from depth, fell in front of him, and he looked as if he floated) */
  const timmy = (n, f, x, y, z, o) => { const up = o && o.up || 0; put(n, f, x, y + up, z, { bias: .07, ...o }); shade(x, y, z, 14, up); }, idle = (t, s) => !still && (t * .8 + s) % 3.4 < .14 ? 1 : 0, now = () => still ? 0 : w.time;
  const NIGHT = { up: [0, .98, .2], amb: [.24, .1, 0, 0], moon: [-.42, .72, .55, .26], moonC: [...MOON, 1], fog: [-60, 520, .5, 0], fogC: [.12, .11, .26, 1], bg0: NIGHTFALL[0], bg1: NIGHTFALL[1], warm: [1, 1, 1.02], vig: .42, bloom: .62 };
  const INDOORS = { ...NIGHT, amb: [.2, .1, 0, 0], moon: [-.3, .7, .64, .2], moonC: [1, .9, .95, 1], fog: [-1000, 1, 0, 0], bg0: [.07, .03, .09], bg1: [.07, .03, .09], vig: .5 };

  function stars(k) { for (let i = 0; i < 70; i++) { const x = rnd(i) * E.vw, y = rnd(i + 90) * E.vh * .62, a = (.35 + .65 * Math.abs(Math.sin(now() * (.4 + rnd(i + 5)) + i))) * k; E.fx(0, x, y, -400, rnd(i + 9) > .86 ? 1 : .5, rnd(i + 9) > .86 ? 1 : .5, 0, 0, C.snow[1], a, false); } }
  /* foot: where the picture ends, below the street or the water. Nothing falls past it */
  function falling(s, foot = -44) {
    const t = now(), end = Y(foot); if (s.snow > .04) for (let i = 0; i < 130 * Math.min(1, s.snow * 1.4); i++) { const v = .5 + rnd(i + 400), x = (rnd(i) * E.vw + t * 9 * v + Math.sin(t + i) * 5) % E.vw, y = (rnd(i + 200) * E.vh + t * 19 * v) % E.vh, r = v > 1.15 ? 1 : .5; if (y < end) E.fx(0, x, y, 900, r, r, 0, 0, C.white, v > 1 ? .85 : .5, false); }
    if (s.rain > .06 && !still) for (let i = 0; i < 120 * s.rain; i++) { const v = 250 * (.8 + rnd(i + 400) * .5), y = (rnd(i + 200) * E.vh + t * v) % E.vh; if (y < end) E.fx(0, ((rnd(i) * E.vw - t * v * .22) % E.vw + E.vw) % E.vw, y, 900, .5, 3 + rnd(i) * 2, .22, 0, [.55, .68, .95], .42, false); }
    if (s.fog > .1) for (let i = 0; i < 14; i++) { const x = ((rnd(i) * 900 + t * (3 + rnd(i + 9) * 4)) % 900) - 450; E.fx(1, X(x, .8), Y(-6 + rnd(i + 5) * 46), i % 3 ? 90 : -40, 90 + rnd(i + 2) * 60, 13 + rnd(i + 3) * 12, 0, 0, [.34, .34, .5], Math.min(.4, s.fog * .5), false); }
  }

  /* ---------- the places ---------- */
  /* one row of the crowd, from behind. up: arms in the air. gone: how long since they got up to go */
  function rows(up, gone) {
    for (const [y, z, dim] of [[-62, 60, 0], [-92, 72, -.16]]) for (let i = 0; i < 15; i++) {
      const n = i + (y < -80 ? 40 : 0), side = i < 7 ? -1 : 1, off = gone > 0 ? Math.max(0, gone - rnd(n) * 1.4) * 92 * side : 0, x = -262 + i * 37 + (n > 20 ? 18 : 0) + off; if (gone > 0 && Math.abs(x) > 330) continue;
      const hop = up && !still ? Math.abs(Math.sin(now() * 7 + n * 1.9)) * 3 : off ? Math.abs(Math.sin(now() * 9 + n)) * 2 : Math.sin(now() * 1.3 + n) * .5; put('grad', (up ? 4 : 0) + n % 4, x, y + hop, z, { bias: dim });
    }
  }
  function hall(dim) { put('hall', 0, 0, 0, -20); for (const x of [-105, 104]) light(x, 110, 30, 150, .55 * dim, WARM, .16 * dim); light(0, 96, 40, 120, .5 * dim, WARM, .05 * dim); for (const x of [-150, -50, 50, 150]) light(x, -2, 46, 92, .5 * dim, C.warm, .04 * dim); }
  /* bare: without the practice, which was a wreck then */
  function street(s, dusk, bare) {
    const t = now(), winter = s.n === 'winter', g = [[M.LEAF, LEAF[s.n]]];
    put('harbor', 0, 40, 46, -300, { bias: -.1 }, .35); put('street', 0, 0, 0, -60, { bias: -.04 }); if (!bare) { put('front', 0, 0, 0, 0, { map: winter ? null : g }); if (winter) put('front', 1, 0, 0, 1); put('bits', 1, -14, 74, 46, { rot: still ? .16 : .16 + .05 * Math.sin(t * 1.3) }); }
    for (const x of [-480, 0, 480]) put('cobbles', 0, x, -14, 20, { map: s.rain > .15 ? [[M.STONE, M.ASPH]] : null }); if (E.vh > 230) box(V.x, -46 - 100, 30, E.vw, 100, [.07, .045, .1], 1);
    for (const [x, k] of [[-152, 0], [168, 2]]) { const at = winter ? 8 : s.n === 'fall' && k ? 7 : 6; put('bits', at, x, 0, 16, { map: [[M.LEAF, s.n === 'spring' ? 86 : LEAF[s.n]]], sx: k ? -1 : 1 }); }
    for (const x of [-112, 118]) { const f = still ? 1 : 1 + .06 * Math.sin(t * 11 + x) * Math.sin(t * 7); put('bits', 5, x, 0, 40); light(x, 83, 56, 128, .8 * f, WARM, .3 * f); } light(-240, 40, 20, 80, .3, WARM, .08); light(236, 44, 20, 80, .3, WARM, .08);
    lamp(216, 131, .35, dusk ? .45 : .8);
  }
  /* the lighthouse, wherever it's drawn: its light goes around */
  function lamp(x, y, p, k) { const a = still ? .8 : Math.sin(w.time * .8), on = Math.max(0, a); light(x, y, -280, 130, .5 * k, C.warm, (.2 + .5 * on) * k, p); const far = 120 * Math.abs(a), to = still || Math.cos(w.time * .8) > 0 ? -1 : 1; for (const [n, h] of [[1, 9], [.7, 6], [.45, 4]]) E.fx(1, X(x + to * far * n, p), Y(y, p), -310, Math.max(6, far * n), h, 0, 0, C.gold, .3 * k, true); }
  function inside() { put('inside', 0, 0, 0, -20); const f = still ? 1 : 1 + .03 * Math.sin(now() * 1.1); light(44, 150, 50, 170, .8 * f, MOON, .2); light(44, 40, 60, 100, .5 * f, MOON, .05); light(-62, 92, 30, 60, .35, WARM, .12); for (let i = 0; i < 16; i++) { const y = (rnd(i) * 150 - now() * (2 + rnd(i + 4) * 3)) % 150; E.fx(0, X(18 + rnd(i + 8) * 54 + Math.sin(now() * .5 + i) * 4), Y(y < 0 ? y + 150 : y), 50, .5, .5, 0, 0, MOON, .5, true); } }
  const cat = (f, x, y, left) => { put('catside', f, x, y, 34, { bias: .08, sx: left ? -1 : 1 }); }, tail = t => still ? 0 : (t * .9) % 4 > 3.7 ? 2 : Math.floor(t * 1.4) % 2;

  /* ---------- what happens, a picture for each: { cam: [x, middle, how tall], env } ---------- */
  const SETS = reel ? reel.sets({ has: reel.has, w, E, V, X, Y, put, light, shade, box, walks, timmy, idle, now, sky, stars, falling, lamp, street: s => street(s, false, true), ease, rnd, NIGHT, INDOORS, WARM, MOON, get still() { return still; } }) : {
    street(t) { const s = sky(); street(s, true); put('fdoor', 0, 34, 4, 14); falling(s); if (s.clear) stars(.5); const dusk = { ...NIGHT, amb: [.27, .1, 0, 0], moon: [.62, .4, .55, .36], moonC: [1.5, .92, .66, 1], fogC: [.5, .3, .4, 1], fog: [-60, 520, .5, 0], bg0: [.93, .55, .46], bg1: [.3, .22, .47], vig: .34 }; return { cam: [lerp(-26, 6, still ? 1 : ease(0, 14, t)), 74, 236], env: dusk }; },
    hall(t, i) {
      let cam = [0, 60, 212], dean = 0, who = 40; hall(1);
      if (i === 0) { cam = [lerp(0, 14, ease(0, 2.6, t)), lerp(78, 58, ease(0, 2.6, t)), lerp(150, 206, ease(0, 2.6, t))]; dean = Math.floor(now() * 3) % 2 && !still ? 1 : 0; rows(false, 0); }
      if (i === 1) {
        const p = walks(-176, 16, .3, 3.3, t), k = clamp((t - 3.3) / .9, 0, 1); cam = [lerp(14, 26, ease(0, 3, t)), 56, lerp(206, 176, ease(.5, 3.6, t))]; dean = t < 1.4 ? 1 : t > 3.4 ? 3 : 0; rows(false, 0); who = p.x + clamp((t - 3.3) / .9, 0, 1) * 22;
        if (!k) timmy('tgown', p.on ? G.walk + p.f : G.stand, p.x, 0, 20); else { const f = k < .5 ? G.trip : G.fly; timmy('tgown', f, 16 + k * 22, 0, 20, { up: Math.sin(k * PI) * 10 }); }
      }
      if (i === 2) {
        const up = t > 1.5; cam = [28, 54, 168]; dean = t > 1.6 ? 0 : 3; rows(false, 0); timmy('tgown', up ? t > 2.3 ? G.stand + idle(t, 0) : G.wave : G.down, 40, 0, 20, { up: up ? Math.sin(clamp((t - 1.5) / .3, 0, 1) * PI) * 7 : 0 });
        { const k = clamp(t / 1.5, 0, 1); if (k < 1 && !still) put('capfly', Math.floor(t * 11) % 4, 52 + 34 * k, 26 + Math.sin(k * PI) * 58, 40); else if (!up) put('capfly', 0, 86, 6, 40); }
      }
      if (i === 3) { cam = [lerp(30, 0, ease(.9, 3.6, t)), lerp(54, 74, ease(.9, 3.6, t)), lerp(168, 236, ease(.9, 3.6, t))]; dean = t < .8 ? 2 : 4; const up = t > .9; rows(up, 0); timmy('tgown', t < .6 ? G.got : up ? G.glad + (still ? 0 : Math.floor(t * 4) % 2) : G.got, 46, 0, 20, { up: up && !still ? Math.abs(Math.sin(t * 6)) * 5 : 0 }); put('bits', 3, up ? 62 : 58, up ? 32 : 40, 26, { rot: -.3 });
        if (up) for (let n = 0; n < 22; n++) { const k = still ? .5 : clamp((t - .9 - rnd(n) * .7) / (1.7 + rnd(n + 3) * .6), 0, 1); if (k > 0 && k < 1) put('capfly', (still ? n : Math.floor(t * (7 + rnd(n) * 5)) + n) % 4, -240 + n * 23 + (rnd(n + 7) - .5) * 30 * k, -20 + Math.sin(k * PI) * (110 + rnd(n + 11) * 60), 78); } }
      put('dean', dean, 96, 0, 12, { bias: .04 }); shade(96, 0, 12, 20); if (i < 1) timmy('tgown', G.stand, -176, 0, 20); return { cam, who: i ? who : null, env: INDOORS };
    },
    empty(t) { const d = lerp(1, .3, ease(.4, 3, t)); hall(d); rows(false, still ? 9 : t + .01); light(0, 70, 60, 90, .75, WARM, .1); const read = t > 2.5; timmy('tgown', read ? G.read : G.stand + idle(t, 2), 0, 0, 20); if (read) put('letter', 0, 1, 19 + Math.sin(clamp((t - 2.5) / .3, 0, 1) * PI) * 4, 40, { sx: .16, sy: .16 }); return { cam: [0, 54, lerp(236, 150, ease(.4, 4.2, t))], env: { ...INDOORS, amb: [lerp(.2, .13, 1 - d), .1, 0, 0] } }; },
    letter(t, i) { hall(.25); timmy('tgown', G.read, 0, 0, 20); box(V.x, 55, 90, E.vw, E.vh, [.07, .03, .09], .82); const open = i > 5 || t > .8, k = i > 5 ? 1 : ease(open ? .8 : 0, open ? 1.3 : .5, t, 'out'), n = Math.min(1, E.vw / 156); put('letter', open ? 1 : 0, 0, lerp(open ? 46 : 0, 55, k), 130, { sx: n, sy: n }); light(-30, 90, 190, 230, .85, WARM); return { cam: [0, 55, 146], env: { ...INDOORS, amb: [.3, .1, 0, 0] } }; },
    /* the boat goes up and down by whole pixels, all of it at once. Tipped by a degree, a drawing this wide slips a row at a time, and it looks like a line running along it */
    ferry(t, i) {
      const s = sky(), all = still ? 6 : [0, 3.4, 8.6][i - 7] + t, bob = still ? 0 : Math.round(Math.sin(w.time * 1.1) * 2.4), near = lerp(.62, .95, ease(0, 11.3, all)), hx = lerp(150, 62, ease(0, 11.3, all)), f = still ? 0 : Math.floor(w.time * 2.4) % 4;
      stars(s.clear ? 1 : .35); put('harbor', 0, hx, -6, -300, { sx: near, sy: near, bias: -.08 }, .3); lamp(hx + 176 * near, -6 + 85 * near, .3, 1); for (let k = -2; k < 3; k++) { put('sea', (f + 1) % 4, k * 320 + 60 - (now() * 4) % 320, -18, -200, { map: [[M.WATER, M.ASPH]], bias: -.14 }, .5); put('sea', f, k * 320 - (now() * 14) % 320, -34, 70, { map: [[M.WATER, M.ASPH]] }); }
      if (E.vh > 200) for (const [y, a] of [[-46, .5], [-54, .6], [-64, 1]]) box(V.x, y - 140, 125, E.vw, 140, [.055, .05, .14], a);
      put('ferry', 0, 0, bob, 0); light(-52, 72, 50, 70, .7, WARM, .2); light(-86, 25, 40, 74, .7, WARM, .12); light(-28, 42, 50, 78, .9, WARM, .34); light(60, 50, 90, 110, .3, MOON);
      const talk = i === 8, juno = talk ? t < 1.3 ? Math.floor(now() * 6) % 2 ? 1 : 0 : t < 2.6 ? 1 : t < 3.5 ? 2 : 3 : 0; put('juno', still && talk ? 3 : juno, 26, 4 + bob, 30, { bias: .05, sx: i === 8 || i === 7 ? 1 : -1 }); put('bits', 2, 74, 4 + bob, 34); timmy('tplain', talk && t > .3 && t < 4 ? T.stand + idle(t, 1) : i === 9 && t > 1.4 ? T.up : T.stand + idle(t, 0), 102, 4 + bob, 32, { sx: talk ? -1 : 1 }); put('bits', 3, 74, 26 + bob, 36, { rot: .1 });
      if (!still) for (let k = 0; k < 5; k++) { const a = (w.time * .5 + k / 5) % 1; E.fx(5, X(-128 - a * 40), Y(104 + a * 34 + bob), 2, 5 + a * 11, 5 + a * 11, 0, a, [.5, .48, .62], .5 * (1 - a), false); }
      falling(s, -50); return { who: i === 8 ? 64 : 102, cam: [lerp(i === 7 ? -20 : 40, i === 9 ? 86 : 62, ease(0, 3, t)), lerp(i === 7 ? 44 : 36, i === 9 ? 46 : 36, ease(0, 3, t)), i === 8 ? lerp(196, 168, ease(0, 2, t)) : i === 9 ? lerp(168, 206, ease(0, 2.4, t)) : 200], env: NIGHT };
    },
    door(t, i) {
      const s = sky(); if (s.clear) stars(.8); street(s, false); falling(s); const p = walks(-120, i === 10 ? -2 : -2, .4, 3, t), at = i === 10 ? p.x : 16, y = i === 10 ? -8 : lerp(-8, 3, ease(0, .3, t)); let f = 0, door = 0; const jig = x => still ? 0 : x;
      if (i === 10) { timmy('tplain', p.on ? T.walk + p.f : t > 3.2 ? T.up : T.stand, at, y, 48); put('bits', 2, at - 15, y, 47); }
      else {
        const off = t > 1.5, open = ease(2.8, 3.5, t); f = off ? t < 2.7 ? T.got : T.stand : T.reach + (Math.floor(t * 7) % 2 && t < 1.3 ? 1 : 0); door = !off ? 0 : open < .1 ? 1 : open < .7 ? 2 : 3; const pop = off ? clamp((t - 1.5) / .3, 0, 1) : 0;
        timmy('tplain', f, lerp(at, 10, pop) + (open > .5 ? 6 * ease(3.3, 4, t) : 0), y, 48, { up: Math.sin(pop * PI) * 5 }); put('bits', 2, -6, -8, 47); if (off && t < 2.75) put('bits', 0, 27 + jig(Math.sin(t * 20) * Math.max(0, 1.8 - t)), 34, 56, { sx: 1.3, sy: 1.3 }); if (open > .2) light(34, 30, 20, 60, .3 * open, MOON);
      }
      put('fdoor', door, 34 + (i === 11 && t < 1.4 && t > .3 ? jig(Math.sin(t * 60) * .7) : 0), 4, 14);
      return { who: i === 10 ? at : 20, cam: i === 10 ? [lerp(-34, 6, ease(0, 4, t)), lerp(48, 66, ease(2, 4.6, t)), lerp(166, 206, ease(1, 4.6, t))] : [24, 44, lerp(150, 126, ease(0, 2, t))], env: NIGHT };
    },
    inside(t, i) {
      /* he comes in, the cat has something to say, and he goes over to it and gives it a name (Sam's: Mason). He sets off while the cat's being looked at, so he's nearly there when that's over */
      inside(); const look = i > 12, named = i === 14, p = named ? walks(-64, -6, 0, 1, t) : look ? walks(-150, -64, .9, 2.4, t) : walks(-200, -150, .2, 1.4, t); put('bits', 2, -178, 0, 26);
      timmy('tplain', p.on ? T.walk + p.f : named ? t > 2.1 ? T.glad : t > 1.1 ? T.up : T.stand : look ? T.stand + idle(t, 1) : t > 2 ? T.up : T.stand, p.x, 0, 30); cat(named ? t < .7 ? tail(t) : t < 1.9 ? 3 : 2 : look ? t < 1.1 ? 4 : t > 1.9 ? 2 : 1 : tail(t), 38, 26, named && t > .7); light(-196, 40, 40, 90, .4, MOON, .05); light(38, 50, 70, 60, .4, MOON);
      return { who: look ? null : p.x, cam: named ? [lerp(30, 17, ease(0, 1, t)), lerp(48, 42, ease(0, 1.2, t)), lerp(118, 112, ease(0, 1.4, t))] : look ? [lerp(-120, 30, ease(0, .9, t)), lerp(56, 48, ease(0, .9, t)), lerp(176, 118, ease(0, 1.2, t))] : [lerp(-190, -120, ease(0, 3, t)), 56, 176], env: { ...INDOORS, moonC: [...MOON, 1] } };
    },
    desk(t, i) {
      inside(); const p = walks(86, 142, .1, 1.5, t), flick = i === 15 && t > 2 && t < 2.9 ? still ? 1 : [1, 0, 1, 1, 0, 1, 0, 0, 1][Math.floor((t - 2) * 10) % 9] : 0, tip = i === 16 ? t : i > 16 ? 9 : 0, up = i === 17 && t > .5;
      put('hlamp', flick ? 1 : 0, 196, 83, 12, { bias: .04 }); if (flick) light(190, 74, 50, 120, 1, C.warm, .5); else light(196, 76, 50, 46, .4, WARM); light(150, 60, 70, 90, .5, WARM, .03);
      put('jar', !tip ? 0 : tip < .5 ? 1 : tip < 1 ? 2 : 3, 176, 35, 30, { rot: tip > .2 && tip < 1.6 && !still ? .5 * Math.sin(clamp((tip - .2) / 1.4, 0, 1) * PI) : 0 }); if (tip > .5) put('bits', 4, 156, 35, 32, { show: 1 });
      if (tip > .4 && tip < 1.8 && !still) for (let n = 0; n < 6; n++) { const k = (tip * 2.4 + n / 6) % 1; E.fx(7, X(174 - k * 14 - n), Y(44 - k * 9), 40, 1.4, 1.4, 0, 0, C.gold, 1, false); }
      const f = i === 15 ? p.on ? T.walk + p.f : t > 2.05 ? T.up : T.stand : i === 16 ? t < 1.5 ? T.reach : Math.floor(t * 2.5) % 2 && !still ? T.reach : T.stand : up ? T.up : i === 18 ? t > 1 && t < 2.6 ? T.glad : T.stand + idle(t, 0) : T.stand; timmy('tplain', f, i === 15 ? p.x : i === 18 ? 128 : 136, 0, 26, { sx: i === 18 || up ? -1 : 1 });
      cat(i > 16 && t > .8 ? 3 : tail(t), 38, 26);
      const back = i === 18 ? ease(.4, 3.8, t) : 0; return { who: i === 15 ? p.x : i === 17 ? 112 : 128, cam: i === 15 ? [lerp(112, 152, ease(0, 1.8, t)), 52, lerp(166, 134, ease(.6, 2, t))] : i === 16 ? [154, 48, lerp(134, 112, ease(0, 2, t))] : i === 17 ? [lerp(152, 82, ease(.4, 1.6, t)), lerp(48, 74, ease(.4, 1.6, t)), lerp(112, 168, ease(.4, 1.6, t))] : [lerp(82, 30, back), lerp(70, 62, back), lerp(168, 250, back)], env: { ...INDOORS, moonC: [...MOON, 1] } };
    },
  };
  /* how far each place goes, for the edges of the picture */
  const WIDE = reel ? reel.wide : { hall: 278, empty: 278, letter: 278, ferry: 9999, inside: 249, desk: 249, street: 278, door: 278 }; const wide = () => WIDE[set] || 9999; let cut = true, shot = [0, 60, 200], who = null, env = NIGHT;
  const api = {
    /* the camera: as much as it was told to show, never past the end of the place, and on a narrow screen it goes with whoever it's about */
    lens(W, H) {
      // A set returns its lens with its drawing. On a cut, measure the new shot before the
      // engine clears the queue and draws it, so the first frame never uses the previous lens.
      if (cut && E.vw) { cut = false; api.draw(0); }
      const tall = H - low, [x, mid, h] = shot, s = Math.max(Math.min(tall / h, W / Math.min(h * .84, 176), 5), W / (wide() * 1.96)), half = W / s / 2, e = wide() - 2, at = who == null ? x : clamp(x, who + 30 - half, who - 30 + half);
      return { s, x: half > e ? 0 : clamp(at, half - e, e - half), ax: half, ay: tall / 2 / s + mid };
    },
    draw(dt) { void dt; const t = still ? list[beat] && list[beat].still || 99 : w.time - since; const r = SETS[set](t, beat); shot = r.cam; who = r.who; env = r.env; return env; },
    /* i: which beat, or -1: the title's street. quiet: for whoever asked for less motion, the picture as it ends */
    go(i) { cut = true; beat = i; set = i < 0 ? 'street' : list[i].s; if (reel) reel.turns[set].forEach(n => { if (E.has(n)) E.use(n); }); since = w.time; still = calm; w.clearBits(); },
    /* one second of it, for the tests and for looking at it */
    at(i, t) { this.go(i); since = w.time - t; }, set low(v) { low = v; }, get beat() { return beat; }, get set() { return set; },
  };
  return api;
} };
