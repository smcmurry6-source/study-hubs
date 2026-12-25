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

/* anything written down that small: three wide and five high, a letter every four */
const LETTERS = { A: [2, 5, 7, 5, 5], B: [6, 5, 6, 5, 6], C: [3, 4, 4, 4, 3], D: [6, 5, 5, 5, 6], E: [7, 4, 6, 4, 7], G: [3, 4, 5, 5, 3], H: [5, 5, 7, 5, 5], I: [7, 2, 2, 2, 7], K: [5, 5, 6, 5, 5], L: [4, 4, 4, 4, 7], M: [5, 7, 7, 5, 5], N: [6, 5, 5, 5, 5], O: [2, 5, 5, 5, 2], P: [6, 5, 6, 4, 4], R: [6, 5, 6, 5, 5], S: [3, 4, 2, 1, 6], T: [7, 2, 2, 2, 2], U: [5, 5, 5, 5, 7], W: [5, 5, 7, 7, 5], Y: [5, 5, 2, 2, 2], '.': [0, 0, 0, 0, 4], ',': [0, 0, 0, 2, 4] };
const word = (k, l, x, y, z, c, s = 1) => [...l].forEach((ch, n) => (LETTERS[ch] || []).forEach((row, q) => { for (let m = 0; m < 3; m++) if (row & 4 >> m) k.box(x + (n * 4 + m) * s, y - q * s, z, s / 2, s / 2, c, 1); }));
/* a note of music, in the air */
const note = (k, x0, y0, z, gold, o) => { const x = Math.round(x0) + .5, y = Math.round(y0) + .5; for (const [c, g] of [[[.2, .1, .24], 1], [gold ? [1, .87, .5] : [1, .98, .9], 0]]) { k.box(x, y, z - g, 2.5 + g, 1.5 + g, c, o); k.box(x + 2, y + 5, z - g, .5 + g, 5 + g, c, o); k.box(x + 4, y + 8.5, z - g, 1.5 + g, 1 + g, c, o); } };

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
/* ---------- The Canals, and the end of Act 1: the last boat out, Juno's last visit, the arrow in the wall, a question Rosa doesn't answer, and somebody who whistles ---------- */
const CREW = [['lodger', -52, 0], ['fourthcanal', -26, 2], ['wisp', 0, 1], ['faecalis', 28, 3], ['rafter', 56, 1]], CARVED = [-24, -26];
const canals = {
  song: 'story', heard: { quay: null, chair: 'funny', wall: 'uneasy', desk: 'sad', ferry: null }, air: { quay: 'canals', chair: 'practice', wall: 'canals', desk: 'practice', ferry: null },
  turns: { quay: ['burrow', 'canals', 'opening'], chair: ['rooms', 'people', 'decor'], wall: ['burrow', 'canals', 'opening'], desk: ['rooms', 'people', 'decor'], ferry: ['canals', 'opening'] }, wide: { quay: 250, wall: 250 },
  beats: [
    { s: 'quay', ms: 4200, fx: [[.4, 'oar'], [2.4, 'oar']], alt: 'The Canals at night. The water is clear, and there are lamps lit under it. Five small germs sit in one boat with everything they own. Timmy is on the quay.' },
    { s: 'quay', who: 'The Old Lodger', say: 'I’d have stayed. It’s all gone sweet down here.', ms: 4200 },
    { s: 'quay', who: 'Timmy', say: 'Did you cut that arrow in the wall?', ms: 3600 },
    { s: 'quay', who: 'The Old Lodger', say: 'That? It was here when I moved in.', ms: 4600, fx: [[2.5, 'oar']] },
    said('canals', 0, 4000, { alt: 'The practice, in the evening. Captain Juno is in the chair, lying down, and Timmy is beside her.' }), said('canals', 1, 5000), said('canals', 2, 4200),
    { s: 'wall', ms: 5000, still: 4.6, alt: 'The very bottom, where no patient could reach. Timmy’s headlamp finds the wall. There is a neat little arrow cut in it, with the letters A.L., and a very small S.' },
    { s: 'wall', who: 'Timmy', say: 'A.L. That’s on my headlamp.', ms: 3600 },
    { s: 'wall', who: 'Timmy', say: 'Somebody’s been down here before me.', ms: 3800 },
    { s: 'desk', who: 'Timmy', say: 'Rosa, who’s A.L.?', ms: 3200, alt: 'The front desk, late. Rosa is doing the books.' },
    { s: 'desk', who: 'Rosa', say: 'It’s late, Doctor. You’ve left your lamp on.', ms: 4600, fx: [[.4, 'page']] },
    { s: 'ferry', ms: 8600, still: 4.6, fx: [[.5, 'oar'], [2.2, 'whistled']], alt: 'The ferry is tied up, with a sign on it: Back soon. Captain Juno is flat on her back on the deck, asleep. A little boat goes by with a lamp and nobody in it, and somebody whistles five notes. It isn’t her.' },
  ],
  sets(k) {
    const { w, E, put, light, shade, X, Y, ease, now, stars, falling, sky, lamp, NIGHT, WARM, MOON } = k, inside = (folk, cat) => w.practice(0, { folk, cat }), flick = i => 1 + (k.still ? 0 : .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3)), bob = p => k.still ? 0 : Math.round(Math.sin(w.time * 1.2 + p) * 1.3);
    const city = late => { const at = w.land('canals'); w.crew = null; at.reset(); at.well(3); at.film(null, true); at.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick }); const env = at.env({ ...NIGHT, ray: [0, 0, 0, 0] }, 1, false); return late ? { ...env, amb: [env.amb[0] * (1 - late * .5), ...env.amb.slice(1)], moon: [...env.moon.slice(0, 3), env.moon[3] * (1 - late * .5)], vig: .5 } : env; };
    return {
      /* the Raft's own boat, and all five of them in it */
      quay(t, i) {
        const env = city(0), off = i === 3 ? ease(2.4, 4.6, t, 'in') * 54 : 0, x = 84 + off, up = bob(0), f = k.still ? 0 : Math.floor(w.time * 3) % 4; put('crewb', f, x, -12 + up, 2, { free: true });
        for (const [id, dx, p] of CREW) { const L = looks.of(id), says = (i === 1 || i === 3 && t < 2.4) && id === 'lodger' && !k.still; put(L.small, k.still ? 0 : Math.floor(w.time * (says ? 6 : 2.2) + p) % 4, x + dx, 1 + up + (says ? Math.abs(Math.sin(t * 7)) * 2 : 0), 74 + p, { map: L.map }); }
        put('crew', f, x, -12 + up, 92, { free: true }); light(x + 34, 66 + up, 60, 120, .5 * flick(3), C.warm, .12);
        const wave = i === 3 && t > 2.6; k.timmy(wave ? 'timC' : 'timA', wave ? 13 + (k.still ? 1 : Math.floor(t * 7) % 4) : k.still ? 0 : Math.floor(t * 5) % 3, -62, 0, 84); light(-46, 46, 96, 110, .3, [1.25, 1.1, .85], .04);
        const from = i === 2 ? 0 : 1, to = ease(0, .8, t), at = i === 0 ? ease(.6, 3.4, t) : i === 3 ? 1 - ease(2.6, 4, t) * .6 : from ? to : 1 - to; return { who: lerp(-52, 46, i === 0 ? 1 - at : at), cam: [i ? 36 : lerp(60, 36, at), i ? 48 : lerp(66, 48, at), i ? 188 : lerp(226, 188, at)], env };
      },
      chair(t, i) {
        const laugh = i === 6 && t < 2.8 && !k.still, env = inside([person(REGULARS.juno, 46, 50, 'lie', 0, { y: 3 + (laugh ? Math.abs(Math.sin(t * 9)) * 1.2 : 0) }), tim(32, 69, i === 5 ? 'work' : 'idle', 1)], BED), [x, y] = look(42, 16, 56);
        return { who: x, cam: [x, y, lerp(128, 100, (i - 4 + clamp(t / 5, 0, 1)) / 3)], env };
      },
      /* his headlamp goes along the wall, and stops */
      wall(t, i) {
        const first = i === 7, n = first ? ease(1.6, 3.2, t) : 1, env = city(1), lx = lerp(62, CARVED[0], n), ly = lerp(-14, CARVED[1], n) + (first && !k.still ? Math.sin(t * 2.3) * 3 * (1 - n) : 0); k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -66, 0, 84);
        light(lx, ly, 116, 84, 1.5 * flick(4), WARM, 0); E.fx(1, X(lx), Y(ly), 65, 42, 24, 0, 0, C.gold, .2, true); light(-58, 40, 96, 60, .4, WARM, .1);
        /* the letters are cut, so what light there is catches their edges */
        if (n > .9) { const s = (n - .9) * 10, g = k.still ? .5 : .5 + .5 * Math.sin(t * 2.4); E.fx(2, X(CARVED[0] + 9), Y(CARVED[1] + 9), 98, 4 * s * g + 1, 4 * s * g + 1, 0, 0, [1, .95, .8], .7 * s * g, true); }
        const close = first ? ease(2.4, 5, t) : 1; return { who: lerp(-30, -42, close), cam: [lerp(0, -32, close), lerp(28, 13, close), lerp(150, first ? 110 : 110 - (i - 8 + clamp(t / 3.6, 0, 1)) * 4, close)], env };
      },
      desk(t, i) {
        const env = inside([person(STAFF.rosa, ...ROSA, i === 10 || t < 1 ? 'work' : 'idle', 0), tim(56, 176, 'idle', 0)], { x: 14, y: 13, z: 199, set: 'sit', dir: 1 }), [x, y] = look(34, 14, 196); { const [a, b] = look(56, 14, 176); light(a, b, 700, 34, .5, WARM, .18); }
        return { who: x, cam: [x, y, i === 10 ? lerp(116, 100, ease(0, 3, t)) : lerp(100, 90, ease(0, 4, t))], env };
      },
      /* nobody rows it, and nobody ever has. Somebody whistles from 2.2 seconds in (tools/pocket/music/fx.py whistled) */
      ferry(t) {
        const s = sky(), f = k.still ? 0 : Math.floor(w.time * 2.4) % 4, b = bob(0), SEA = [[M.WATER, M.ASPH]]; stars(s.clear ? 1 : .6); put('harbor', 0, 90, -6, -300, { bias: -.08 }, .3); lamp(266, 79, .3, 1);
        for (let i = -2; i < 3; i++) { put('sea', (f + 1) % 4, i * 320 + 60 - (now() * 4) % 320, -18, -200, { map: SEA, bias: -.14 }, .5); put('sea', f, i * 320 - (now() * 6) % 320, -34, 70, { map: SEA }); } for (const [y, a] of [[-46, .5], [-54, .6], [-64, 1]]) k.box(w.V.x, y - 140, 125, E.vw, 140, [.055, .05, .14], a);
        put('ferry', 0, 0, b, 0); light(-52, 72, 50, 70, .5, WARM, .14); light(-28, 42, 50, 78, .7, WARM, .22); light(60, 50, 90, 110, .4, MOON);
        /* she's flat on her back. In the whole game she never was */
        const breath = k.still ? 0 : Math.round(Math.sin(t * 1.5) * .6); put('juno', 0, 70, 15 + b + breath, 30, { rot: -PI / 2, bias: .1 }); shade(34, 3 + b, 30, 34); if (!k.still) for (let j = 0; j < 3; j++) { const a = (t * .28 + j / 3) % 1, x = -4 - a * 12 + Math.sin(a * 7) * 3, y = 24 + b + a * 30, z = 1 + a * 1.2; for (const [dx, dy, p, q, r] of [[0, 2, 1.6, .5, 0], [0, 0, 1.9, .5, -.9], [0, -2, 1.6, .5, 0]]) E.fx(0, X(x) + dx * z, Y(y) - dy * z, 60, p * z, q * z, r, 0, [.8, .86, 1], .8 * Math.sin(a * PI), false); }
        /* BACK SOON, on a string */
        { const x = 98, y = 35 + b; k.box(x, y, 40, 11.5, 8, [.36, .22, .16], 1); k.box(x, y, 41, 10.5, 7, [.9, .82, .66], 1); for (const d of [-8, 8]) k.box(x + d, y + 10, 40, .5, 3, [.5, .4, .34], 1); ['BACK', 'SOON'].forEach((l, r) => word(k, l, x - 7.5, y + 5.5 - r * 7, 42, [.3, .16, .2])); }
        /* the boat, its lamp, and no one */
        const x = lerp(150, -40, k.still ? .52 : clamp(t / 8.6, 0, 1)), y = -36 + bob(2); put('gondola', k.still ? 0 : Math.floor(t * 2) % 4, x, y, 100, { sx: -1, bias: .06 }); light(x - 30, y + 18, 110, 74, .6 * flick(6), WARM, .24); falling(s, -50);
        return { who: lerp(34, 44, ease(0, 3, t)), cam: [lerp(20, 35, ease(0, 6, t)), lerp(44, 30, ease(1.4, 5, t)), lerp(150, 176, ease(1.4, 5, t))], env: NIGHT };
      },
    };
  },
};
/* ---------- The Bridgeworks: who hums to Bruxa, the note by her pillow, Gus's last visit, two bowls, and the clock nobody came back for ---------- */
const CHOIR = [['screw', -62, 0], ['overbite', -36, 2], ['elastic', -12, 1], ['dentures', 14, 3]], HUM = [[.05, 0], [.58, 5], [1.11, 7], [2.24, 12], [2.77, 9]];      // when each of the five notes is hummed, and how high (tools/pocket/music/fx.py hummed)
const DARKER = [.05, .03, .1], mix3 = (a, b, q) => a.map((v, i) => lerp(v, b[i], q)), PAPER = [.97, .94, .85], PEN = [.33, .29, .47], CORAL = [.93, .42, .42], WOOD = [[.2, .11, .14], [.3, .17, .17], [.42, .25, .2], [.58, .37, .26]], BRASS = [[.5, .3, .16], [.86, .58, .24], [1, .83, .46], [1, .96, .78]];
const bridgeworks = {
  song: 'story', heard: { wharf: null, note: 'sad', chair: 'funny', desk: 'uneasy', shelf: null }, air: { wharf: 'bridgeworks', note: 'bridgeworks', chair: 'practice', desk: 'practice', shelf: null },
  turns: { wharf: ['burrow', 'bridgeworks', 'opening'], note: ['burrow', 'bridgeworks', 'opening'], chair: ['rooms', 'people', 'decor'], desk: ['rooms', 'people', 'decor'], shelf: ['bridgeworks', 'opening'] }, wide: { wharf: 250 },
  beats: [
    { s: 'wharf', ms: 5400, still: 2.4, fx: [[.7, 'hummed']], alt: 'The Bridgeworks, with the sun going down and every lamp lit. Bruxa is fast asleep at the end of the wharf, and she isn’t grinding. Four small germs are humming to her. Timmy is listening.' },
    { s: 'wharf', who: 'Timmy', say: 'Who taught you that?', ms: 2900 },
    { s: 'wharf', who: 'All four', say: 'Two people. One of them was tiny.', ms: 3800 },
    { s: 'note', who: 'Timmy', say: '“Sleeps badly. We hum to her, and it helps.”', ms: 5200, fx: [[.4, 'page']], alt: 'A note is pinned to her pillow, in tidy handwriting. It’s signed A.L., with a very small S.' },
    said('bridgeworks', 0, 5400, { alt: 'The practice, in the evening. Gus is in the chair, and Timmy is beside him.' }), said('bridgeworks', 1, 3900), said('bridgeworks', 4, 5400),
    { s: 'desk', ms: 3400, still: .6, fx: [[1, 'page'], [2.3, 'page']], alt: 'The front desk, late. Rosa has two clean soup bowls on the counter. She puts one in her bag, and then the other.' },
    { s: 'desk', who: 'Timmy', say: 'That’s two bowls.', ms: 2700 },
    { s: 'desk', who: 'Rosa', say: 'I’m a hungry woman, Doctor.', ms: 3400 },
    { ...said('bridgeworks', 5, 5200), s: 'shelf', alt: 'Gus’s workshop, at night. There are clocks all along a shelf. One of them has an old label tied to it.' },
    { s: 'shelf', ms: 8200, still: 6, fx: [[.4, 'wound']], alt: 'He winds it, three turns, and it starts to tick. The label says: Runs slow. Good company, though. It’s the handwriting from the notes, and there’s a very small S in the corner.' },
  ],
  sets(k) {
    const { w, E, put, light, shade, box, X, Y, ease, now, lamp, stars, NIGHT, WARM, MOON } = k, inside = (folk, cat) => w.practice(0, { folk, cat }), flick = i => 1 + (k.still ? 0 : .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3));
    /* round things, a row at a time, so their edges are as square as everything else's */
    const disc = (x, y, z, r, c) => { for (let q = -r + .5; q < r; q++) box(x, y + q, z, Math.round(Math.sqrt(r * r - q * q)), .5, c, 1); };
    /* a piece of paper with writing on it, and the tiny S in its corner */
    const paper = (x, y, z, a, b, lines) => { box(x + 1, y - 1, z - 1, a, b, DARKER, .5); box(x, y, z, a, b, PAPER, 1); box(x, y - b + .5, z, a, .5, [.8, .74, .68], 1); lines.forEach((l, i) => word(k, l, Math.round(x - a) + 4.5, Math.round(y + b) - 5.5 - i * 7, z + 1, PEN)); word(k, 'S', Math.round(x + a) - 6.5, Math.round(y - b) + 7.5, z + 1, CORAL); };
    return {
      wharf(t, i) {
        const at = w.land('bridgeworks'); at.reset(); at.well(3); at.film(null, true); at.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick }); const env = at.env({ ...NIGHT, ray: [0, 0, 0, 0] }, 1, false), L = looks.of('bruxa'), hum = i ? 9 : t - .7;
        /* up and down with her breath, and that's all she does */
        const breath = k.still ? 0 : Math.sin(w.time * 1.1) * .012; put('bruxa', E.SPR.bruxa.a.numb[0], 96, 0, 40, { map: L.map, sy: 1 + breath, sx: 1 - breath * .5 }); shade(96, 0, 40, 62);
        CHOIR.forEach(([id, x, p], n) => { const G = looks.of(id), says = i === 2 && !k.still, sway = k.still ? 0 : Math.sin(w.time * 1.9 + n * .25) * 1.6; put(G.small, k.still ? 0 : Math.floor(w.time * (says ? 6 : 1.8) + p) % 4, x + sway, 0, 84 + p, { map: G.map, bias: .05 }); shade(x + sway, 0, 84 + p, 11); });
        /* what they're humming, where they're humming it */
        HUM.forEach(([s, up], n) => { const a = hum - s; if (a < 0 || a > 3) return; note(k, -46 + n * 24 + (k.still ? 0 : Math.sin(a * 2 + n) * 2), 36 + up * 1.4 + a * 7, 130, n % 2, Math.min(1, a * 6) * clamp((3 - a) * 1.4, 0, 1)); });
        k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -104, 0, 84); light(-88, 46, 96, 110, .3, [1.25, 1.1, .85], .04); light(-20, 30, 110, 120, .3 * flick(2), WARM);
        const to = ease(0, .8, t), pan = i ? 1 : ease(.6, 4.6, t); return { who: i === 0 ? lerp(-58, 76, pan) : i === 1 ? lerp(76, -84, to) : lerp(-84, -24, to), cam: [i ? 6 : lerp(-10, 6, pan), i ? 52 : lerp(66, 52, pan), i ? 180 : lerp(216, 180, pan)], env };
      },
      /* close up: a pillow, a pin, and a page of forty years ago. His headlamp finds it */
      note(t) {
        const y0 = k.still ? 0 : Math.round(Math.sin(w.time * 1.1) * .8), CLOTH = [[.5, .48, .68], [.72, .7, .88]]; for (let x = -200; x < 201; x += 4) { const q = (x + 400) % 24; box(x, 36, -60, 2, 200, mix3(CLOTH[0], CLOTH[1], .5 + .5 * Math.cos((x + 6) * .034)), 1); if (q < 5) box(x, 36, -59, 1, 200, [.5, .47, .7], .8); } for (const [x, y, a, r] of [[-44, 60, 34, -.35], [50, 8, 40, -.3], [-52, 4, 26, .4], [46, 66, 30, .42]]) { E.fx(1, X(x), Y(y + y0), -50, a, 5, r, 0, [.28, .25, .46], .55, false); E.fx(1, X(x), Y(y + y0 + 4), -49, a, 4, r, 0, [.95, .92, 1], .3, false); }
        paper(0, 34 + y0, 20, 25, 25, ['SLEEPS', 'BADLY. WE', 'HUM TO HER,', 'IT HELPS.']); word(k, 'A.L.', -20, 21 + y0, 21, PEN, 2); disc(0, 58 + y0, 30, 2.5, CORAL); box(-1, 59 + y0, 31, .5, .5, [1, .85, .8], 1);
        const n = ease(0, 1.1, t), lx = lerp(-60, 0, n), ly = lerp(6, 36, n); for (const [r, o] of [[78, .34], [62, .26], [50, .2]]) for (let q = -130; q < 131; q += 2) { const m = Math.abs(q) < r * .82 ? Math.round(r * Math.sqrt(1 - (q / r / .82) ** 2)) : 0; for (const d of [-1, 1]) box(lx + d * (m + 150), ly + q, 90, 150, 1, [.09, .06, .2], o); } E.fx(1, X(lx), Y(ly), 91, 70, 58, 0, 0, C.gold, .12, true); return { who: 0, cam: [0, 36, lerp(100, 88, ease(0, 5, t))], env: { ...NIGHT, vig: .7 } };
      },
      chair(t, i) {
        const glad = i === 5 && t < 2.6 && !k.still, env = inside([person(REGULARS.gus, 46, 50, 'lie', 0, { y: 3 + (glad ? Math.abs(Math.sin(t * 9)) * 1.2 : 0) }), tim(32, 69, i === 4 ? 'work' : 'idle', 1)], BED), [x, y] = look(42, 16, 56);
        return { who: x, cam: [x, y, lerp(128, 98, (i - 4 + clamp(t / 6, 0, 1)) / 3)], env };
      },
      desk(t, i) {
        const left = i > 7 ? 0 : t < 1.2 ? 2 : t < 2.5 ? 1 : 0, busy = i === 7 && (t > .8 && t < 1.5 || t > 2.1 && t < 2.8), env = inside([person(STAFF.rosa, ...ROSA, busy ? 'work' : 'idle', 0), tim(56, 176, 'idle', 0)], { x: 14, y: 13, z: 199, set: 'sit', dir: 1 }), [x, y] = look(34, 14, 196);
        const at = (px, pz, n) => (dx, dy, hw, hh, c) => { const [a, b] = look(px, 13, pz); E.fx(0, Math.round(X(a)) + dx, Math.round(Y(b)) - dy, 900 + n, hw, hh, 0, 0, c, 1, false); };
        for (let n = 0; n < left; n++) { const p = at(17 + n * 15, 207, n); p(0, 3, 5, .5, [.8, .86, .92]); p(0, 2, 5, .5, [.46, .6, .76]); p(0, 1, 4, .5, [.38, .5, .68]); p(0, 0, 3, .5, [.3, .4, .58]); p(0, 3, 3.5, .5, [.6, .7, .8]); }
        /* her bag, fuller each time */
        { const p = at(48, 204, 5), full = 2 - left, rows = [4, 5, 5.5, 5.5, 5, 4.5 + full * .5, 4 + full * .5, 3.5 + full * .5]; rows.forEach((a, q) => p(0, q, a + 1, 1, [.24, .1, .2])); for (const n of [-1, 1]) { p(n * 2, 10, .5, 2.5, [.24, .1, .2]); } p(0, 12, 2, .5, [.24, .1, .2]); rows.forEach((a, q) => p(0, q, a, .5, q > 6 ? [.93, .56, .54] : q < 2 ? [.55, .24, .34] : [.74, .35, .4])); p(-2.5, 4, .5, 1.5, [.93, .56, .54]); }
        return { who: x, cam: [x, y, i === 7 ? lerp(112, 94, ease(0, 3, t)) : 94], env };
      },
      /* his workshop. He winds it from .4 seconds in, and it goes from 2.45 (tools/pocket/music/fx.py wound) */
      shelf(t, i) {
        const last = i === 11, go = last ? t - 2.45 : -1, swing = a => k.still ? .5 : a < 0 ? 0 : Math.sin(a * 2 * PI) * Math.min(1, .4 + a), SHELF = 44;
        /* the window, with the harbor in it, and the wall round that */
        stars(.8); put('harbor', 0, -40, 44, -300, { bias: -.1, sx: .6, sy: .6 }, .7); lamp(-96, 96, .7, .9); for (const [x, y, a, b] of [[-240, 60, 118, 160], [170, 60, 210, 160], [-81, -70, 42, 120], [-81, 176, 42, 60]]) box(x, y, -60, a, b, WOOD[0], 1); for (let x = -300; x < 340; x += 26) if (x < -128 || x > -44) box(x, 60, -59, .5, 160, [.14, .07, .11], 1); else { box(x, -70, -59, .5, 120, [.14, .07, .11], 1); box(x, 176, -59, .5, 60, [.14, .07, .11], 1); }
        for (const x of [-123, -81, -39]) box(x, 83, -58, 1.5, 34, WOOD[2], 1); for (const y of [50, 83, 116]) box(-81, y, -57, 43, 1.5, WOOD[2], 1); box(-81, 48, -56, 47, 2, WOOD[3], 1);
        /* the shelf, and everything on it that has somewhere to be. x, how big, what shape, and how far round its hands are */
        box(60, SHELF - 2, -20, 150, 2, WOOD[2], 1); box(60, SHELF - .5, -19, 150, .5, WOOD[3], 1); box(60, SHELF - 6, -21, 150, 2.5, [.12, .06, .1], 1);
        const face = (x, y, z, r, a, b) => { disc(x, y, z, r + 1.5, BRASS[0]); disc(x, y, z + 1, r + .5, BRASS[1]); disc(x, y, z + 2, r - .5, [.98, .94, .84]); for (let q = 0; q < 4; q++) box(x + Math.round(Math.cos(q * PI / 2) * (r - 2)), y + Math.round(Math.sin(q * PI / 2) * (r - 2)), z + 3, .5, .5, BRASS[0], 1); for (const [ang, len] of [[a, r * .45], [b, r * .7]]) for (let d = 0; d <= len; d++) box(x + Math.round(Math.sin(ang) * d), y + Math.round(Math.cos(ang) * d), z + 4, .5, .5, PEN, 1); };
        const pend = (x, y, z, l, s) => { const a = s * .34; for (let d = 0; d < l; d++) box(x + Math.sin(a) * d, y - Math.cos(a) * d, z, .5, .5, BRASS[1], 1); disc(Math.round(x + Math.sin(a) * l), Math.round(y - Math.cos(a) * l), z + 1, 2, BRASS[2]); }, beat1 = p => k.still ? .5 : Math.sin(w.time * PI * 1.1 + p);
        /* a cuckoo's house */ { const x = -18; box(x, SHELF + 13, -16, 10, 13, WOOD[2], 1); for (let q = 0; q < 9; q++) box(x, SHELF + 26 + q, -15, 13 - q * 1.5, .5, WOOD[3], 1); face(x, SHELF + 17, -14, 6, 1, 4); box(x, SHELF + 5, -14, 4, 3.5, WOOD[0], 1); }
        /* an alarm clock */ { const x = 78, y = SHELF + 10; for (const s of [-1, 1]) { disc(x + s * 5, y + 9, -16, 3, BRASS[2]); box(x + s * 5, y - 9, -16, 1, 1.5, BRASS[0], 1); } face(x, y, -14, 7, 2.2, 5); }
        /* a tall one */ { const x = 104; box(x, SHELF + 22, -16, 9, 22, WOOD[1], 1); box(x, SHELF + 45, -15, 11, 1.5, WOOD[3], 1); box(x, SHELF + 11, -15, 5, 8, WOOD[0], 1); pend(x, SHELF + 18, -14, 9, beat1(1)); face(x, SHELF + 33, -14, 6, .6, 3.4); }
        /* and under a cloth */ { const x = 134; for (let q = 0; q < 20; q++) box(x, SHELF + q, -16, 11 - q * q * .02, .5, [.44 + q * .008, .42 + q * .008, .56 + q * .008], 1); }
        /* the one nobody came back for: polished more than the rest are */
        { const x = 38, y = SHELF; box(x, y + 1.5, -8, 15, 1.5, WOOD[2], 1); box(x, y + 18, -10, 12.5, 16, [.36, .16, .16], 1); box(x, y + 18, -9, 11.5, 15.5, [.56, .26, .22], 1); box(x - 11, y + 18, -8, .5, 15, [.78, .42, .32], 1); for (let q = 0; q < 8; q++) box(x, y + 34 + q, -9, Math.sqrt(64 - q * q) * 1.75, .5, q > 5 ? [.78, .42, .32] : [.56, .26, .22], 1); disc(x, y + 44, -8, 2, BRASS[2]); box(x, y + 10, -7, 7, 7, [.2, .08, .12], 1); pend(x, y + 17, -6, 9, swing(go)); face(x, y + 28, -7, 8, 3.9 + (go > 0 ? .02 : 0), 1.4);
          /* the key in its side, three turns */ const turn = last && t > .4 && t < 2.3 && !k.still ? Math.abs(Math.cos((t - .4) * PI / .62)) : 1; box(x + 14, y + 20, -8, 1.5, .5, BRASS[1], 1); box(x + 16.5, y + 20, -8, 1, .5 + 3.5 * turn, BRASS[2], 1); box(x + 16.5, y + 20, -7, .5, .5, BRASS[0], 1);
          /* its label, on a string over the edge of the shelf */ for (let q = 0; q < 7; q++) box(x - 9 + q * .6, y + 2 - q, -5, .5, .5, [.86, .76, .6], 1); const sway = k.still || go < 0 ? 0 : Math.round(Math.sin(go * 1.7) * .7 * Math.exp(-go * .3)); paper(x + sway, y - 21, -4, 24, 17, ['RUNS SLOW.', 'GOOD', 'COMPANY,', 'THOUGH.']); disc(x - 5 + sway, y - 5.5, -2, 1.5, BRASS[0]); }
        /* his bench, and what he was in the middle of */
        box(60, -106, 90, 320, 82, WOOD[1], 1); box(60, -25, 91, 320, 1.5, WOOD[3], 1); box(60, -27, 91, 320, .5, WOOD[2], 1); for (const [x, r] of [[12, 2.5], [28, 4], [70, 5]]) { box(x, -23, 92, r, .5, BRASS[1], 1); box(x, -22, 92, r - 1, .5, BRASS[2], 1); } box(46, -23, 92, 9, .5, IRON, 1); box(57, -23, 92, 3, 1, [.72, .3, .3], 1);
        const talk = !last && t < 3.6 && !k.still && Math.floor(t * 7) % 2; put('gus', last ? 4 : talk ? 1 : t > 3.6 ? 5 : 0, -20, 12, 60); light(20, 96, 80, 150, .8 * flick(1), WARM, .06); E.fx(1, X(40), Y(62), -30, 90, 70, 0, 0, C.gold, .2, true); light(-80, 80, 20, 70, .35, MOON);
        const n = last ? ease(.2, 3.2, t) : 0, near = last ? ease(3, 7.6, t) : 0; return { who: lerp(last ? 14 : -4, 38, n), cam: [lerp(14, 38, n), lerp(70, 52, n), lerp(lerp(150, 118, n), 104, near)], env: NIGHT };
      },
    };
  },
};
/* ---------- Papilla Meadows: somebody after his bath, a mushroom that has waited a long time, Fern's last visit, and the attic across the street ---------- */
const TOWELS = [['candida', -34, 0, [1, .96, .86]], ['fever', 44, 2, [.98, .72, .56]], ['lacework', 68, 1, [.82, .76, .95]]], CLEAN = [[15, 2], [16, 72], [17, 20]], JOINED = [[.05, 0], [.88, 5], [1.71, 7], [3.24, 12], [4.07, 9]];      // when each of the five is hummed, and how high (tools/pocket/music/fx.py meadowhum)
const papilla = {
  song: 'story', heard: { bath: null, hum: null, chair: 'funny', glass: 'uneasy', attic: 'sad' }, air: { bath: 'papilla', hum: 'papilla', chair: 'practice', glass: null, attic: null },
  turns: { bath: ['burrow', 'papilla', 'opening'], hum: ['burrow', 'papilla', 'opening'], chair: ['rooms', 'people', 'decor'], glass: ['papilla', 'opening'], attic: ['papilla', 'opening'] }, wide: { bath: 250, hum: 250 },
  beats: [
    { s: 'bath', ms: 5000, fx: [[.5, 'splash'], [1.9, 'shaggy']], alt: 'Papilla Meadows by moonlight, with every lamp lit. Old Shaggy has had a bath. He’s pale, and very fluffy, and there are bubbles. Three small germs have towels. Timmy has the brush.' },
    { s: 'bath', who: 'Timmy', say: 'How’s that?', ms: 2400 },
    { s: 'bath', who: 'Old Shaggy', say: 'I can see my feet. Hello, feet.', ms: 3700 },
    { s: 'hum', ms: 7500, still: 4.6, fx: [[.4, 'meadowhum']], alt: 'The tall mushroom hums five notes, and one after another the whole meadow joins in. Under it there’s a bench with two seats, one of them very small. Nobody’s sitting there.' },
    { s: 'hum', who: 'Timmy', say: 'It’s waiting for somebody.', ms: 3300 },
    said('papilla', 0, 5700, { alt: 'The practice, in the evening. Fern is in the chair, and Timmy is beside her.' }), said('papilla', 1, 2500), said('papilla', 2, 4500),
    { ...said('papilla', 4, 4700), s: 'glass', still: 4, alt: 'Fern is in her glasshouse at night, with her plants. Through the glass there’s a tall dark house across the street, and one window lit, right at the top.' },
    { ...said('papilla', 5, 6200), s: 'attic', still: 3, fx: [[1.5, 'light']], alt: 'The attic window goes dark.' },
    { s: 'attic', ms: 6400, still: 5, fx: [[1.1, 'light'], [3.2, 'cat']], alt: 'It comes on again. An orange cat gets up on the sill, inside, as if it lived there.' },
  ],
  sets(k) {
    const { w, E, put, light, shade, box, X, Y, ease, stars, lamp, sky, falling, NIGHT, WARM, MOON } = k, inside = (folk, cat) => w.practice(0, { folk, cat }), flick = i => 1 + (k.still ? 0 : .07 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3));
    const land = () => { const at = w.land('papilla'); at.reset(); at.well(3); at.film(null, true); at.draw({ X, Y, dt: k.still ? 0 : 1 / 60, heal: 0, fl: flick }); return at.env({ ...NIGHT, ray: [0, 0, 0, 0] }, 1, false); };
    /* everybody who was at the bath. h: where Old Shaggy is; a: how far they lean, to the music */
    const party = (h, a, busy) => {
      const L = looks.of('shaggy'), breath = k.still ? 0 : Math.sin(w.time * 1.3) * .012; put('shaggy', E.SPR.shaggy.a.gidle[0] + (k.still ? 0 : Math.floor(w.time * 2.4) % 4), h, 0, 40, { map: CLEAN, sx: 1.05 - breath * .5, sy: 1.02 + breath, rot: a * .02 }); shade(h, 0, 40, 66);
      TOWELS.forEach(([id, x, p, c], n) => { const G = looks.of(id), rub = busy && !k.still ? Math.sin(w.time * 9 + n * 2) : 0, at = h + x + a * 1.6 + rub * 1.4; put(G.small, k.still ? 0 : Math.floor(w.time * (busy ? 6 : 1.8) + p) % 4, at, 0, 90 + p, { map: G.map, bias: .06, sx: n ? 1 : -1 }); shade(at, 0, 90 + p, 11); if (busy) { const to = n ? -1 : 1, tx = Math.round(at + to * 13 + rub), ty = Math.round(18 + rub * 2); box(tx, ty, 100 + p, 5, 7, [.24, .12, .22], 1); box(tx, ty, 101 + p, 4, 6, c, 1); box(tx, ty - 4, 102 + p, 4, .5, [.85, .42, .46], 1); } });
      return L;
    };
    /* suds: on him, on the grass, and one or two on their way up */
    const suds = (h, t) => { for (let i = 0; i < 26; i++) { const a = i * 2.4, x = h + Math.cos(a) * (44 + i % 5 * 6), y = i % 3 ? i % 4 : 24 + i * 2.6, r = 2 + i % 3; E.fx(7, X(x), Y(y), 140, r, r, 0, 0, [.86, .94, 1], 1, false); E.fx(7, X(x) - r * .3, Y(y) - r * .3, 141, r * .4, r * .4, 0, 0, C.white, 1, false); } for (let i = 0; i < 9; i++) { const u = k.still ? i / 9 : (t * .16 + i * .37) % 1, x = h - 48 + i * 47 % 100 + Math.sin(u * 7 + i) * 6, y = 20 + u * 110, r = 2.5 + i % 3; E.fx(3, X(x), Y(y), 150, r, r, 0, .3, [.8, .95, 1], .9 * Math.min(1, (1 - u) * 4), false); E.fx(0, X(x) - r * .4, Y(y) - r * .4, 151, .5, .5, 0, 0, C.white, Math.min(1, (1 - u) * 4), false); } };
    /* the house across the street, all the way up. x, y: the middle of its attic window; s: how big; lit: 0 to 1; more: what's in the window */
    const WALL = [[.2, .17, .32], [.25, .21, .38], [.13, .1, .22]], ROOF = [[.12, .08, .19], [.2, .13, .27]], TRIM = [.46, .4, .56], house = (x, y, s, z, lit, more) => {
      const b = (dx, dy, dz, hw, hh, c, o = 1) => box(x + dx * s, y + dy * s, z + dz, hw * s, hh * s, c, o), half = d => Math.min(64, Math.max(0, (58 - d) * 1.05));
      const g = s < 1 ? 2 : 1; for (let q = -52; q < 58; q += g) b(0, q, 0, half(q) + 5, g * .55, ROOF[0]); b(0, -26, 1, 63, 25, WALL[0]); for (let q = -2; q < 52; q += g) b(0, q, 1, half(q) - 1, g * .55, WALL[0]); for (let q = -46; q < 50; q += 7) b(0, q, 1, half(q + 2) - 1, .5, WALL[2]); b(0, -122, 0, 64, 70, WALL[0]); for (let q = 0; q < 20; q++) b(0, -56 - q * 7, 1, 64, .5, WALL[2]);
      for (let q = -6; q < 58; q += g) for (const d of [-1, 1]) b(d * (half(q) + 3), q, 3, 2.5, g * .6, ROOF[1]); b(0, -52, 3, 69, 2, TRIM); b(0, -55, 3, 66, 1, WALL[2]); b(-34, 46, -2, 7, 24, WALL[2]); b(-34, 70, -1, 9, 2, ROOF[1]);
      /* the floors below: shutters to, every one of them */
      for (const q of [-38, 38]) { b(q, -92, 3, 15, 21, TRIM); b(q, -92, 4, 13.5, 19.5, [.17, .12, .25]); b(q, -92, 5, .5, 19.5, WALL[2]); for (let r = -17; r < 19; r += 4) b(q, -92 + r, 5, 12, .5, WALL[2]); }
      /* the window: round at the top, four panes, and curtains that have seen better days */
      const arch = d => d < 6 ? 15 : Math.sqrt(Math.max(0, 225 - (d - 6) ** 2)); const pane = [lerp(.06, 1, lit), lerp(.07, .76, lit), lerp(.17, .42, lit)]; b(0, -6, 4, 17.5, 12.5, TRIM); b(0, -6, 5, 15, 12.5, pane); for (let q = 7; q < 22; q += 1) { const r = arch(q); b(0, q, 4, r + 2.5, .55, TRIM); if (r > .5) b(0, q, 5, r, .55, pane); }
      if (lit > .1) E.fx(1, X(x), Y(y), z + 6, 30 * s, 32 * s, 0, 0, C.gold, .16 * lit, true); if (more) more(b); for (const d of [-1, 1]) for (let q = -18; q < 14; q += g) { const r = Math.min(arch(q), 15), wide = 4 + Math.abs(q + 4) * .14; b(d * (r - wide / 2), q, 9, wide / 2, g * .55, [lerp(.13, .8, lit), lerp(.1, .4, lit), lerp(.24, .36, lit)]); }
      b(0, 1, 10, .8, 20, TRIM); b(0, 1, 10, 15, .8, TRIM); b(0, -20, 11, 20, 2, TRIM); b(0, -18.5, 12, 20, .5, [.66, .58, .72]); if (lit > .1) light(x, y, z + 40, 90 * s, (more ? .3 : .7) * lit * flick(2), WARM, .06 * lit);
    };
    return {
      bath(t, i) {
        const env = land(); party(82, 0, true); suds(82, w.time); const rub = k.still ? 0 : Math.sin(w.time * 6) * (i === 1 ? 0 : 3); k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -8, 0, 84); light(8, 46, 96, 110, .3, [1.25, 1.1, .85], .04);
        /* the brush: a broom's worth of handle, and most of it is bristles */ { const bx = 14 + Math.round(rub), by = 30; for (let q = 0; q < 26; q++) box(bx - 13 + q, by - 13 + q * .5, 98, 1, 1, q % 6 < 1 ? [.6, .34, .24] : [.82, .5, .32], 1); box(bx + 15, by + 2, 99, 3, 8, [.3, .16, .2], 1); box(bx + 15, by + 2, 100, 2, 7, [.82, .5, .32], 1); for (let q = -6; q < 7; q += 2) box(bx + 20, by + 2 + q, 100, 3, .5, C.white, 1); }
        const to = ease(0, .8, t), pan = i ? 1 : ease(.6, 4, t); return { who: i === 0 ? lerp(4, 78, pan) : i === 1 ? lerp(78, 6, to) : lerp(6, 78, to), cam: [lerp(26, 42, pan), i ? 58 : lerp(76, 58, pan), i ? 172 : lerp(222, 172, pan)], env };
      },
      hum(t, i) {
        const env = land(), a = i === 3 ? t - .4 : 9, since = JOINED.filter(([s]) => a > s).length, sway = k.still ? 0 : Math.sin(w.time * 1.9) * (since > 3 ? 1 : 0); party(134, sway, false); k.timmy('timA', k.still ? 0 : Math.floor(t * 5) % 3, -54, 0, 84); light(-40, 46, 96, 110, .3, [1.25, 1.1, .85], .04);
        /* each note goes out from the cap as a ring, and what has joined in by then sends one up of its own */
        JOINED.forEach(([s, up], n) => { const q = a - s; if (q < 0 || q > 3.4) return; const o = clamp((3.4 - q) * .7, 0, 1) * Math.min(1, q * 6); for (const d of [0, .28]) if (q > d) E.fx(3, X(6, .8), Y(86, .95), 32, 28 + (q - d) * 46, 15 + (q - d) * 28, 0, .3, [.75, .93, 1], .34 * (1 - (q - d) / 3.4), true); light(6, 84, 60, 110, .16 * Math.exp(-q * 1.4), [.7, 1.1, 1.4], .05); note(k, -30 + n * 17, 96 + up * 1.5 + q * 8, 130, n % 2, o); if (n > 1) note(k, 22 + n * 24, 34 + n * 5 + q * 8, 131, !(n % 2), o * .9); if (n > 2) note(k, -100 + n * 9, 24 + n * 4 + q * 8, 131, n % 2, o * .9); });
        /* and then it's somebody else's turn */
        const n = i === 3 ? ease(5.4, 7.4, t) : 1; return { who: lerp(6, -16, n), cam: [lerp(14, -4, n), lerp(74, 38, n), lerp(i === 3 ? lerp(172, 204, ease(0, 4, t)) : 204, 118, n)], env };
      },
      chair(t, i) {
        const env = inside([person(REGULARS.fern, 46, 50, 'lie', 0, { y: 3 }), tim(32, 69, i === 6 ? 'work' : 'idle', 1)], BED), [x, y] = look(42, 16, 56); return { who: x, cam: [x, y, lerp(128, 98, (i - 5 + clamp(t / 6, 0, 1)) / 3)], env };
      },
      /* her glasshouse, and what she can see from it */
      glass(t) {
        const s = sky(); stars(s.clear ? 1 : .6); put('harbor', 0, -150, 30, -300, { bias: -.1, sx: .6, sy: .6 }, .7); house(48, 104, .62, -120, 1); falling(s, -60);
        /* iron and glass: the frame, and a shine across a pane or two */
        const IR = [.16, .24, .26], IS = [.34, .48, .46]; for (let x = -260; x < 300; x += 52) { box(x, 80, -20, 2, 160, IR, 1); box(x - 1, 80, -19, .5, 160, IS, 1); } for (const y of [22, 88, 154, 220]) { box(20, y, -18, 300, 1.5, IR, 1); box(20, y + 1, -17, 300, .5, IS, 1); } for (const [x, y] of [[-78, 60], [-26, 126], [130, 58], [182, 124]]) for (let q = 0; q < 3; q++) for (let r = 0; r < 22 - q * 6; r++) box(x - 12 + r + q * 7, y - 14 + r * 1.2 - q * 4, -21, .5, .8, [.7, .88, .92], .22);
        /* the bench, and things that shouldn't grow in pots */
        const pot = (x, h, c) => { for (let q = 0; q < 14; q += 2) box(x, 8.5 + q, 70, 7 + q * .22, 1, q > 10 ? [.82, .44, .34] : [.64, .3, .28], 1); box(x - 4, 14, 71, 1, 5, [.9, .56, .44], 1); return [x, 22]; }, leaf = (x, y, a, l, c) => { for (let q = 0; q < l; q += 2) { const u = q / l; box(x + Math.cos(a) * q, y + Math.sin(a) * q - u * u * 7, 69, 1 + Math.sin(u * PI) * 2.6, 1.3, c[q % 6 ? 0 : 1], 1); } }, G1 = [[.2, .46, .36], [.36, .66, .46]], G2 = [[.3, .28, .52], [.56, .5, .78]], still = k.still ? 0 : Math.sin(w.time * .9) * .04;
        for (const [x, c] of [[-92, G1], [96, G2], [148, G1]]) { pot(x); for (let q = 0; q < 7; q++) leaf(x, 22, .35 + q * .41 + still, 24 + q * 7 % 13, c); } for (const [x, f, m] of [[-62, 5, 27], [122, 3, 52], [74, 6, 13]]) { pot(x); put('sprout', f, x, 27, 69, { map: [[27, m]] }); light(x, 40, 90, 46, .4 * flick(x), m === 13 ? [.7, 1.1, 1.4] : m === 52 ? [1.1, .9, 1.4] : WARM, .06); }
        const wave = t > 2.5, talk = !wave && !k.still && Math.floor(t * 7) % 2; put('fern', wave ? 8 : talk ? 1 : 2, -22, 42, 60);
        /* and the hand she doesn't wave with */ if (wave || k.still) { const up = k.still ? 1 : ease(2.5, 3, t), hx = 16 + (k.still ? 0 : Math.round(Math.sin(t * 8) * 3)), hy = lerp(-4, 48, up), O = [.2, .1, .2], S1 = [.74, .5, .38], S2 = [.88, .66, .5]; for (let q = 0; q < 5; q++) { const x = lerp(10, hx, q / 4), y = hy - 34 + q * 6; box(x, y, 130, 6, 3.5, O, 1); box(x, y, 131, 5, 3.5, [.2, .42, .24], 1); box(x - 2, y, 132, .5, 3, [.36, .6, .3], 1); } box(hx, hy - 6, 132, 6, 2, [.62, .54, .78], 1); box(hx, hy, 132, 6, 5, O, 1); for (let f = 0; f < 4; f++) { const l = [4, 5.5, 5, 3.5][f]; box(hx - 4.5 + f * 3, hy + 4 + l, 131, 1.8, l, O, 1); } box(hx - 7, hy + 1, 131, 2, 4, O, 1); box(hx, hy, 133, 5, 4, S1, 1); box(hx - 1, hy + 1, 134, 3.5, 2.5, S2, 1); for (let f = 0; f < 4; f++) { const l = [4, 5.5, 5, 3.5][f]; box(hx - 4.5 + f * 3, hy + 3 + l, 134, 1, l, f % 2 ? S2 : S1, 1); } box(hx - 7, hy + 1, 134, 1, 3, S2, 1); }
        box(20, -40, 139, 300, 45, [.16, .1, .17], 1); box(20, 4, 140, 300, 4, [.44, .28, .26], 1); box(20, 7.5, 141, 300, .5, [.72, .48, .38], 1); light(-60, 90, 90, 130, .7 * flick(1), WARM, .04); light(40, 110, 60, 110, .4, MOON); return { who: lerp(-14, 14, ease(2.2, 4, t)), cam: [lerp(-4, 26, ease(1.6, 4.4, t)), lerp(62, 68, ease(1.6, 4.4, t)), lerp(168, 150, ease(0, 4.6, t))], env: NIGHT };
      },
      /* it goes out at 1.5 seconds. In the next beat it's on again at 1.1, and there's a cat at 3.2 */
      attic(t, i) {
        const s = sky(), lit = i === 9 ? t < 1.5 ? 1 : 0 : t < 1.1 ? 0 : 1; stars(s.clear ? 1 : .6); put('harbor', 0, -110, -34, -300, { bias: -.1, sx: .7, sy: .7 }, .6);
        house(0, 60, 1, -40, lit, b => { if (i !== 10) return; const up = ease(3, 3.5, t); if (t < 3) return; const f = k.still ? 0 : (t * .9) % 4 > 3.6 ? 2 : Math.floor(t * 1.4) % 2; put('catside', f, 1, lerp(24, 40.5, up), -32, { sx: .5, sy: .5, bias: 0 }); });
        falling(s, -110); light(-90, 100, 60, 170, .5, MOON); const n = i === 9 ? ease(0, 6, t) * .5 : .5 + ease(0, 6, t) * .5; return { who: 0, cam: [lerp(-8, 0, n), lerp(54, 60, n), lerp(172, 92, n)], env: { ...NIGHT, vig: .5 } };
      },
    };
  },
};
module.exports = { gumwood, enamel, canals, bridgeworks, papilla };
