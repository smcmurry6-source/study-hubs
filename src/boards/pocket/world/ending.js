/* How each region's story ends: a film of under a minute, once, after the third night, with the region's own art and the practice's (docs/boards/game/ART_AND_SOUND.md, "A staged ending", is the recipe). The
   opening's player shows it (ui/opening.js staged) with the opening's camera (film.js), so it's skipped, tapped through and read out the same way. In more.js: its words are the story's, and there's room for eight.

   One for each region: { beats, song, heard, air, turns, wide, sets(kit) }
     beats  as data/opening.js has them, its limits too. What the patient and Timmy say is the story's own third night (data/story.js), so the almanac has the same words
     heard  how each scene feels, a mood of the song `story`      air  what's heard round it: 'gumwood', 'practice' or null
     turns  the sheets each scene is drawn from, of those that take turns (world/engine.js)
     wide   how far a scene goes to each side of its middle, for one that has an end
     sets   a picture of the seconds since the beat began, for each scene, with film.js's own tools. x is right and y is up. In the practice, look() and at() turn a place in its rooms into that
   A picture is only ever a number of seconds. Nothing carries over from the last one */
'use strict';
const { PI, clamp, lerp, C } = require('./kit.js'), M = require('./atlas.js').mat, looks = require('./looks.js'), { STORY } = require('../data/story.js'), { STAFF, REGULARS } = require('../data/town.js');
const said = (r, i, ms, more) => { const [who, , say] = STORY[r].nights[2].after[i]; return { s: 'chair', who: who === 'you' ? 'Timmy' : STORY[r].name, say, ms, ...more }; };
const R2 = Math.SQRT1_2, look = (x, y, z) => [(x - z) * R2, y * .866 - (x + z) * R2 * .5];      // a place in the practice, as the camera has it

/* who's in the practice, for w.practice() */
const person = (p, x, z, set, dir, more) => ({ n: p.n, look: p.map, x, z, y: 0, set, dir, p: 0, room: 1, ...more }), tim = (x, z, set, dir) => person({ n: 'tims', map: null }, x, z, set, dir), BED = { x: 27, y: 0, z: 184, set: 'bed', dir: 0 };

/* ---------- Gumwood: the raft goes, Marlo's last visit, Rosa's drawer, and the lamp ---------- */
const KIDS = [['redtan', 22, 0], ['redcomplex', 60, 2], ['redtrep', 98, 1]], ROSA = [28, 192], RAIL = [.16, .13, .24], RIM = [.42, .36, .56], SEA = [[M.WATER, M.ASPH]];      // the sea by night, as the ferry had it
const gumwood = {
  song: 'story', heard: { raft: null, away: 'uneasy', chair: 'funny', desk: 'sad', rail: null, lamp: null }, air: { raft: 'gumwood', away: 'gumwood', chair: 'practice', desk: 'practice', rail: null, lamp: null },
  turns: { raft: ['burrow', 'gumwood', 'opening'], away: ['burrow', 'gumwood', 'opening'], chair: ['rooms', 'people', 'decor'], desk: ['rooms', 'people', 'decor'], rail: ['gumwood', 'opening'], lamp: ['gumwood', 'opening'] }, wide: { raft: 250 },
  beats: [
    { s: 'raft', ms: 3000, fx: [[.5, 'splash']], alt: 'Gumwood at night, with its lamps lit and flowers on the path. Three small germs are on their raft, packed to go. Timmy is on the bank.' },
    { s: 'raft', who: 'Timmy', say: 'Where will you go?', ms: 2800 },
    { s: 'raft', who: 'All three', say: 'Away from the sweet.', ms: 3400, fx: [[2.1, 'rocks']] },
    { s: 'away', ms: 4600, fx: [[.3, 'splash']], alt: 'The raft slides away over dark water, with its lantern lit. The smallest one waves.' },
    said('gumwood', 0, 4800, { alt: 'The practice, in the evening. Marlo is in the chair, and Timmy is beside him.' }), said('gumwood', 1, 3000), said('gumwood', 2, 4800), said('gumwood', 3, 5000),
    { s: 'desk', who: 'Rosa', say: 'This was in with the old post. It smells of bread.', ms: 4600, fx: [[.5, 'page']], alt: 'The front desk. Rosa holds an old envelope that nobody has opened.' },
    { s: 'desk', who: 'Rosa', say: 'That one isn’t ours to open.', ms: 4000, fx: [[2.2, 'lock']] },
    { s: 'desk', who: 'Timmy', say: 'Is that fur on your soup bowl?', ms: 3600 },
    { s: 'desk', who: 'Rosa', say: 'Good night, Doctor.', ms: 3400, still: 1, fx: [[1.4, 'cat']] },
    { ...said('gumwood', 5, 5200), s: 'rail', alt: 'Marlo is at the rail of the lighthouse, over the sea.' },
    { s: 'lamp', ms: 5600, still: 3.1, fx: [[.4, 'light']], alt: 'The light goes round over the water, and passes a very small raft.' },
  ],
  sets(k) {
    const { w, E, put, light, X, Y, ease, now, stars, NIGHT, WARM, MOON } = k, inside = (folk, cat) => w.practice(0, { folk, cat }), flick = i => 1 + (k.still ? 0 : .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3)), bob = p => k.still ? 0 : Math.round(Math.sin(w.time * 1.35 + p) * 1.4);
    /* the raft with who's on it, its lantern lit. n: how big. wave: which of them is waving */
    const crew = (x, y, z, n, wave) => { const up = bob(0) * n; put('raft', k.still ? 0 : Math.floor(w.time * 3) % 4, x, y + up, z, { sx: n, sy: n }); for (const [id, dx, p] of KIDS) { const L = looks.of(id), hop = wave === id && !k.still ? Math.abs(Math.sin(w.time * 7)) * 4 : 0; put(L.small, k.still ? 0 : Math.floor(w.time * (wave === id ? 6 : 2.2) + p) % 4, x + (dx - 60) * n, y + (7 + hop) * n + up, z + 2 + p, { map: L.map, sx: -n, sy: n }); } light(x + 50 * n, y + 84 * n, z + 58, 130 * n, .6 * flick(3), C.warm, .16); };
    const BELOW = { ...NIGHT, amb: [.26, .12, 0, 0], moon: [.35, .72, -.6, .34], moonC: [.55, .85, 1.45, 1], fog: [-60, 520, .74, 0], fogC: [.46, .32, .44, 1], bg0: [.13, .055, .16], bg1: [.12, .05, .15], warm: [1.06, 1.05, 1], vig: .34 };
    /* rows of water, one in front of the other, each at its own pace */
    const water = (map, up = 0) => { const f = k.still ? 0 : Math.floor(w.time * 2.4); for (let i = -2; i < 3; i++) { put('sea', (f + 1) % 4, i * 320 + 60 - (now() * 4) % 320, up - 6, -200, { bias: -.14, map }, .5); put('sea', f % 4, i * 320 - (now() * 11) % 320, up - 26, 40, { map }); } for (const [y, a] of [[-46, .5], [-54, .6], [-64, 1]]) k.box(w.V.x, y - 140, 125, E.vw, 140, map ? [.055, .05, .14] : [.1, .05, .17], a); };
    /* the bowl on the counter: soup's gone, and there's orange fur on the rim */
    const bowl = (x, y, z) => { const [a, b] = look(x, y, z), at = (dx, dy, hw, hh, c, n) => E.fx(0, Math.round(X(a)) + dx, Math.round(Y(b)) - dy, 900 + n, hw, hh, 0, 0, c, 1, false); at(0, 3, 5, .5, [.8, .86, .92], 1); at(0, 2, 5, .5, [.46, .6, .76], 1); at(0, 1, 4, .5, [.38, .5, .68], 1); at(0, 0, 3, .5, [.3, .4, .58], 1); at(0, 3, 3.5, .5, [.36, .2, .2], 2); at(-4, 4, .5, 1, [1, .62, .28], 3); at(3, 4, .5, 1.5, [1, .7, .36], 3); at(4, 5, 1, .5, [.95, .55, .22], 3); };
    return {
      raft(t, i) {
        w.raft = null; const gum = w.land('gumwood'); gum.reset(); gum.well(3, 24); gum.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick }); put('pool', k.still ? 0 : Math.floor(w.time * 3) % 4, 66, -14, 76);
        const wave = i === 2 && t > 1.7; crew(60, -11, 80, 1, i === 2 && t < 1.8 ? 'redcomplex' : null); k.timmy(wave ? 'timC' : 'timA', wave ? 13 + (k.still ? 1 : Math.floor(t * 7) % 4) : k.still ? 0 : Math.floor(t * 5) % 3, -54, 0, 84); light(-38, 46, 96, 120, .3, [1.25, 1.1, .85], .04);
        const to = i === 2 ? ease(0, 1, t) : 0; return { who: i ? lerp(-54, 60, to) : lerp(-40, 60, ease(.4, 2.6, t)), cam: [i ? lerp(-30, 34, to) : lerp(20, 34, ease(0, 3, t)), 50, i ? 164 : lerp(204, 168, ease(0, 3, t))], env: BELOW };
      },
      away(t) {
        const x = -24 + 14 * t + 7 * t * t;      // slowly, then with the tide
         put('far', 0, 0, -8, -400, { map: looks.HEALED }, .35); water(null); crew(x, -14, 20, 1, 'redtan'); light(x + 40, -20, 90, 90, .5 * flick(5), C.warm, .1);
        return { who: Math.min(x, 90), cam: [lerp(0, 70, ease(0, 4.6, t)), 40, lerp(168, 196, ease(0, 4.6, t))], env: { ...BELOW, vig: .5 } };
      },
      chair(t, i) {
        const laugh = i === 4 && t < 2.2 && !k.still, tell = i === 5 || i === 6, env = inside([person(REGULARS.marlo, 46, 50, 'lie', 0, { y: 3 + (laugh ? Math.abs(Math.sin(t * 9)) * 1.2 : 0) }), tim(32, 69, i === 5 ? 'wave' : i > 5 ? 'idle' : 'work', i > 4 ? 1 : 2)], BED), [x, y] = look(42, 16, 56), n = i - 4 + clamp(t / 6, 0, 1);
        return { who: x, cam: [x, y, lerp(128, 100, n / 4)], env };
      },
      desk(t, i) {
        const shut = i > 9 || i === 9 && t > 2.2, down = i === 9 ? ease(1.3, 2.2, t) : 0, off = i === 11 ? ease(1.5, 2.1, t, 'lin') : 0, cat = i < 11 ? { x: 14, y: 13, z: 199, set: 'sit', dir: 1 } : off < 1 ? { x: lerp(14, 2, off), y: lerp(13, 20, off) + Math.sin(off * PI) * 9, z: lerp(199, 205, off), set: off ? 'walk' : 'sit', dir: 3 } : { set: 'gone' };
        const env = inside([person(STAFF.rosa, ...ROSA, i === 9 && t > 1.2 && t < 2.6 ? 'work' : 'idle', 0), tim(56, 176, i === 11 && t > .8 ? 'wave' : 'idle', 0)], cat);
        if (!shut) { const [x, y] = look(ROSA[0] + 4, 15 - down * 9, ROSA[1] + 4); put('thanks', 0, x + 5, y, 800, { bias: .1 }); } bowl(30, 13, 206);
        const [x, y] = look(34, 14, 196); return { who: x, cam: [x, y, i === 8 ? lerp(120, 96, ease(0, 4, t)) : 96], env };
      },
      rail(t) {
        const a = k.still ? .4 : Math.sin(t * 1.1 - .9), talk = t < 3.6 && !k.still && Math.floor(t * 7.4) % 2; stars(.9); put('harbor', 0, 120, 26, -300, { bias: -.1, sx: .6, sy: .6 }, .6); water(SEA, 24); put('marlo', talk ? 1 : t > 3.6 ? 5 : 0, -8, 42, 60);
        /* the gallery he's leaning on: two rails and their posts, and the tower under them */
        for (let x = -180; x < 200; x += 36) { k.box(x, 11, 92, 1.5, 9, RAIL, 1); k.box(x - 1, 11, 93, .5, 9, RIM, 1); } for (const y of [20, 11]) { k.box(0, y, 94, 260, 1.5, RAIL, 1); k.box(0, y + 1, 95, 260, .5, RIM, 1); }
        k.box(0, 2 - 3, 96, 260, 3, [.52, .47, .6], 1); k.box(0, 1.5, 97, 260, .5, [.8, .74, .82], 1); k.box(0, -4 - 8, 96, 260, 8, [.34, .1, .18], 1); k.box(0, -20 - 90, 96, 260, 90, [.2, .06, .14], 1);
        light(-8 + a * 120, 110, 120, 170, .9, C.warm, .1); light(-60, 60, 80, 120, .4, MOON);
        return { who: -8, cam: [lerp(-4, 8, ease(0, 5, t)), 63, lerp(144, 132, ease(0, 5, t))], env: NIGHT };
      },
      /* where the light falls on the water goes from left to right, and is on the raft at 3.1 seconds */
      lamp(t) {
        const x = 60 + (k.still ? 0 : t * 1.6), u = k.still ? t : Math.min(t, 7), sx = x + (u - 3.1) * 92, sy = 2, on = Math.max(0, 1 - Math.abs(sx - x) / 90), show = clamp(1.4 - Math.abs(sx - x) / 260, 0, 1); stars(1); put('harbor', 0, -170, -6, -300, { bias: -.08 }); water(SEA);
        light(6, 80, -280, 130, .7, C.warm, .5); const a = Math.atan2(-(sy - 80), sx - 6), d = Math.hypot(sx - 6, sy - 80); for (let j = 0; j < 14; j++) { const q = (j + .5) / 14; E.fx(1, X(6 + (sx - 6) * q), Y(80 + (sy - 80) * q), -190, d / 14 * 1.7, 3 + q * 13, a, 0, C.gold, (.3 - q * .15) * show, true); }
        E.fx(1, X(sx), Y(-8), 60, 52, 15, 0, 0, C.gold, .32 * show, true); light(sx, 14, 90, 110, .5 * show, WARM, .05);
        crew(x, -10, 30, .3, on > .5 ? 'redtan' : null); light(x, 12, 80, 70, .15 + .5 * on, WARM, .1 * on); return { who: 44, cam: [lerp(16, 40, ease(0, 5, t)), 44, lerp(150, 190, ease(0, 5, t))], env: NIGHT };
      },
    };
  },
};
/* ---------- Enamel Heights: the mine stops, Dot's last visit, the street, the drawer, and somebody's footprints ---------- */
const SHIFT = [['cavity', 60, 0], ['whitespot', 84, 1], ['mutans', 103, 3], ['lacto', 121, 2], ['gremlin', 139, 1]], LAMP = [15, 11], IRON = [.2, .15, .14], SPIN = 1.05, PRINT = [.1, .13, .4];
const enamel = {
  song: 'story', heard: { mine: null, lamp: 'uneasy', chair: 'funny', street: 'sad', desk: 'sad', prints: null }, air: { mine: 'enamel', lamp: 'enamel', chair: 'practice', street: 'wind', desk: 'practice', prints: 'enamel' },
  turns: { mine: ['burrow', 'enamel', 'opening'], lamp: ['burrow', 'enamel', 'opening'], chair: ['rooms', 'people', 'decor'], street: ['enamel', 'opening'], desk: ['rooms', 'people', 'decor'], prints: ['burrow', 'enamel', 'opening'] }, wide: { mine: 250, lamp: 250, prints: 250 },
  beats: [
    { s: 'mine', ms: 3600, fx: [[.7, 'crunch'], [1.3, 'crunch'], [1.9, 'crunch']], alt: 'Enamel Heights at night, with clean snow and green light in the sky. The wheel over the mine is still turning. Five small germs have come out, one behind the other. Timmy is waiting for them.' },
    { s: 'mine', who: 'Timmy', say: 'So who’s been running it?', ms: 3200 },
    { s: 'mine', who: 'All five', say: 'We never saw anyone. We heard humming.', ms: 4200 },
    { s: 'lamp', ms: 5600, still: 4.4, fx: [[.2, 'wheel']], alt: 'The wheel goes round once more, and stops. In the way into the mine a lamp is still lit, hung very low.' },
    said('enamel', 0, 5000, { alt: 'The practice, in the evening. Dot is in the chair, and Timmy is beside her.' }), said('enamel', 1, 4700), said('enamel', 2, 5000),
    { ...said('enamel', 4, 5200), s: 'street', alt: 'The street by the harbor, late. Dot has stopped on her way home, and looks back.' },
    { s: 'desk', ms: 4800, still: 2.4, fx: [[1.2, 'page'], [3.6, 'lock']], alt: 'The front desk. Rosa opens a drawer, looks at the old envelope in it, and shuts it again. She doesn’t say anything.' },
    { s: 'prints', ms: 6600, still: 5.8, fx: [[.5, 'crunch'], [1.3, 'crunch'], [2.1, 'crunch'], [2.9, 'crunch'], [3.7, 'crunch']], alt: 'Outside the mine, very small footprints go away along the rails. A long way off, somebody is carrying a light.' },
  ],
  sets(k) {
    const { w, E, put, light, shade, X, Y, ease, now, street, falling, sky, NIGHT, WARM } = k, inside = (folk, cat) => w.practice(0, { folk, cat }), flick = i => 1 + (k.still ? 0 : .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3));
    /* the hill, well. turn: how far round the wheel is, or null once it has stopped. lit: how bright the lamp in the way in is, 0 while nobody has seen it. late: nobody is about, and there's less light */
    const hill = (turn, lit, late) => {
      const at = w.land('enamel'); at.reset(); at.well(3); at.film(turn, !!late); at.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick }); const x = X(LAMP[0], .8), y = Y(LAMP[1], .95), sway = k.still ? 0 : Math.round(Math.sin(w.time * 1.7) * .8);
      if (lit) { const dot = (dx, dy, a, b, c, n) => E.fx(0, x + dx, y + dy, n, a, b, 0, 0, c, 1, false); dot(0, -17, .5, 13, [.5, .36, .24], 60); dot(sway, -3.5, 1.5, .5, IRON, 61); dot(sway, 0, 2.5, 3, IRON, 61); dot(sway, 0, 1.5, 2, [1.0, .82, .42], 62); dot(sway, .5, .5, 1, [1, .97, .8], 63); dot(sway, 3.5, 2.5, .5, IRON, 61); E.light(x + sway, y, 70, 40, lit * flick(4), WARM, .3 * lit); } const env = at.env({ ...NIGHT, ray: [0, 0, 0, 0] }, 1, false); return late ? { ...env, amb: [env.amb[0] * (1 - late * .5), ...env.amb.slice(1)], moon: [...env.moon.slice(0, 3), env.moon[3] * (1 - late * .45)], vig: .4 } : env;
    };
    const small = ([id, x, p], dx, f, up = 0) => { const L = looks.of(id); put(L.small, f, x + dx, 1 + up, 90 + p * 3, { map: L.map, bias: .06 }); shade(x + dx, 1, 90 + p * 3, 11, up); };
    return {
      mine(t, i) {
        const env = hill(k.still ? .2 : now() * SPIN, 0); SHIFT.forEach((g, n) => { const k1 = i ? 1 : ease(n * .25, 2.2 + n * .3, t, 'lin'), hop = i === 2 && t > .3 && t < 2.6 && !k.still ? Math.abs(Math.sin(t * 7 + n * 1.3)) * 3 : 0; small(g, lerp(150 + n * 6, 0, k1), k.still ? 0 : Math.floor(t * (k1 < 1 ? 8 : 2.4) + n) % 4, hop); });
        k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -28, 0, 60); light(-12, 46, 80, 120, .3, [1.25, 1.1, .85], .04); return { who: i === 1 ? lerp(60, -24, ease(0, .7, t)) : i ? lerp(-24, 118, ease(0, 1, t)) : 60, cam: [lerp(30, 42, i ? 1 : ease(0, 3, t)), i ? 62 : lerp(88, 62, ease(0, 3.2, t)), i ? 178 : lerp(236, 178, ease(0, 3.2, t))], env };
      },
      /* three squeaks, slower and slower, and it's done at 3.5 seconds (tools/pocket/music/fx.py wheel). Then down to the lamp */
      lamp(t) { const left = Math.max(0, 1 - t / 3.5), env = hill(left ? -left * left * 3.4 : null, lerp(.15, .4, ease(3, 4.6, t)), .5 + .5 * ease(2.6, 4.6, t)), n = ease(2.6, 4.6, t); return { who: lerp(52, 18, n), cam: [lerp(50, 22, n), lerp(116, 26, n), lerp(112, 78, n)], env }; },
      chair(t, i) {
        const laugh = i === 6 && t < 2.6 && !k.still, env = inside([person(REGULARS.dot, 46, 50, 'lie', 0, { y: 3 + (laugh ? Math.abs(Math.sin(t * 9)) * 1.2 : 0) }), tim(32, 69, i === 5 ? 'work' : 'idle', 1)], BED), [x, y] = look(42, 16, 56);
        return { who: x, cam: [x, y, lerp(128, 100, (i - 4 + clamp(t / 6, 0, 1)) / 3)], env };
      },
      street(t) {
        const s = sky(), snow = s.snow > .1, talk = t < 3.8 && !k.still && Math.floor(t * 7) % 2; street(s); falling(s); put('dot', talk ? 3 : 8, -6, 44, 70);
        k.box(-6, -40, 90, 300, 42, [.26, .22, .34], 1); k.box(-6, 1, 91, 300, 1.5, snow ? [.82, .88, 1] : [.46, .4, .54], 1); for (let x = -290; x < 290; x += 22) for (let r = 0; r < 4; r++) k.box(x + r % 2 * 11, -8 - r * 9, 91, .5, 4, [.17, .14, .24], 1); for (let r = 0; r < 4; r++) k.box(-6, -3.5 - r * 9, 91, 300, .5, [.17, .14, .24], 1);
        light(-40, 70, 100, 110, .6, WARM); return { who: -6, cam: [lerp(-2, 6, ease(0, 5, t)), 50, lerp(132, 120, ease(0, 5, t))], env: NIGHT };
      },
      desk(t) {
        const up = ease(1.2, 1.7, t) - ease(3.1, 3.6, t), env = inside([person(STAFF.rosa, ...ROSA, t > .9 && t < 1.7 || t > 3 && t < 3.8 ? 'work' : 'idle', 0)], { x: 14, y: 13, z: 199, set: 'sit', dir: 1 }), [x, y] = look(31, 13, 196); if (up > .1) { const [a, b] = look(ROSA[0] + 2, 4 + up * 9, ROSA[1] + 10); put('thanks', 0, a, b, 800, { bias: .1 }); } return { who: x, cam: [x, y, lerp(110, 72, ease(0, 2.4, t))], env };
      },
      prints(t) {
        const env = hill(null, .3, 1), step = k.still ? 99 : Math.floor((t - .4) / .27); for (let n = 0; n < Math.min(step, 22); n++) { const x = 4 - n * 7.4, y = -3 + 1.6 * Math.sin(n * .5) + (n % 2 ? 1.5 : -.5); k.box(x, y, 110, 1.5, 1, PRINT, 1); k.box(x - 2.5, y + .5, 110, .5, .5, PRINT, 1); }
        /* a light a long way off, between the houses, going away */
        const u = k.still ? .6 : clamp(t / 6.6, 0, 1), x = X(lerp(-60, -80, u), .35), y = Y(52 + 9 * u + (k.still ? 0 : Math.abs(Math.sin(t * 5)) * 1.2), .5); E.fx(0, x, y, -300, 1, 1.5, 0, 0, [1, .9, .6], 1, false); E.fx(1, x, y, -299, 9, 9, 0, 0, C.gold, .5, true); E.light(x, y, -280, 40, .5, WARM, .2); return { who: lerp(10, -110, ease(.4, 5.4, t)), cam: [lerp(6, -104, ease(.4, 5.4, t)), 34, lerp(120, 156, ease(.4, 5.4, t))], env };
      },
    };
  },
};
module.exports = { gumwood, enamel };
