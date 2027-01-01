/* The last of the story, from the side (docs/boards/game/FINALE.md): who lives across the street. Film 1, Across the street, film 2, The mail, and film 3, The way home. Its pictures are its own sheet, finale (tools/pocket/bake/finjobs.js),
   and a few of the opening's. ending.js says what a film is and film.js lends it its tools. In the finale's script (regions/finale.js), so nobody else downloads it.
   The street, in both films: his house on the left, its door at DOOR; the practice on the right, its door at OURS. Everybody's drawn walking to the right, so going to see him is drawn turned round */
'use strict';
const { clamp, lerp, C } = require('./kit.js'), LOOK = require('./looks.js'), M = require('./atlas.js').mat, HOUSE = -150, DOOR = HOUSE + 24, TOP = 206, PRAC = 128, OURS = PRAC + 46;
const INK = [.28, .13, .28];
const say = (s, who, words, alt, more) => ({ s, who, say: words, ms: Math.ceil((1400 + 260 * words.split(' ').length) / 100) * 100, ...(alt && { alt }), ...more }), see = (s, ms, alt, more) => ({ s, ms, alt, ...more });
const ON = ['finale', 'opening'], DEEP = ['finale', 'burrow', 'opening'];

/* Maggie's hand: round, and nothing in it higher than it has to be. Seven rows to a letter, the last two for what hangs down; a row is a number, its highest bit on the left of four */
const HAND = { a: [0, 0, 6, 1, 7, 9, 7], b: [8, 8, 14, 9, 9, 9, 14], c: [0, 0, 6, 9, 8, 9, 6], d: [1, 1, 7, 9, 9, 9, 7], e: [0, 0, 6, 9, 15, 8, 6], f: [3, 4, 14, 4, 4, 4, 4], g: [0, 0, 7, 9, 9, 7, 1, 1, 6], h: [8, 8, 14, 9, 9, 9, 9], i: [4, 0, 4, 4, 4, 4, 4], k: [8, 8, 9, 10, 12, 10, 9], l: [4, 4, 4, 4, 4, 4, 2], m: [0, 0, 15, 11, 11, 11, 9], n: [0, 0, 14, 9, 9, 9, 9], o: [0, 0, 6, 9, 9, 9, 6], p: [0, 0, 14, 9, 9, 9, 14, 8, 8], r: [0, 0, 11, 12, 8, 8, 8], s: [0, 0, 7, 8, 6, 1, 14], t: [4, 4, 14, 4, 4, 4, 3], u: [0, 0, 9, 9, 9, 9, 7], v: [0, 0, 9, 9, 9, 6, 6], w: [0, 0, 9, 9, 11, 15, 6], y: [0, 0, 9, 9, 9, 7, 1, 1, 6],
  A: [6, 9, 9, 15, 9, 9, 9], C: [6, 9, 8, 8, 8, 9, 6], E: [15, 8, 8, 14, 8, 8, 15], I: [14, 4, 4, 4, 4, 4, 14], M: [9, 15, 15, 9, 9, 9, 9], Y: [9, 9, 9, 7, 1, 1, 6], L: [8, 8, 8, 8, 8, 8, 15], '.': [0, 0, 0, 0, 0, 4, 4], ',': [0, 0, 0, 0, 0, 4, 4, 8], '’': [4, 4, 8] };
/* a line of it, a pixel to a dot, so it can be read however small the picture is: each row of a letter in as few pieces as it takes */
const hand = (k, l, x, y, z, c, o) => { const x0 = Math.round(k.X(x)), y0 = Math.round(k.Y(y)); [...l].forEach((ch, n) => (HAND[ch] || []).forEach((row, q) => { for (let m = 0; m < 4; m++) if (row & 8 >> m) { let e = m; while (e < 3 && row & 8 >> e + 1) e++; k.E.fx(0, x0 + n * 5 + (m + e + 1) / 2, y0 + q + .5, z, (e - m + 1) / 2, .5, 0, 0, c, o, false); m = e; } })); };
/* the letter, a sentence or two to a beat (which: 0 to 3), and how its lines fall on the page */
const PAGE = [['I’m fine, Abe.', 0], ['I was never angry.', 0], ['It was one tooth.', 1], ['You looked after', 1], ['all the others.', 1], ['Come and see me.', 2], ['I kept your seat,', 2], ['by the oven.', 2], ['You’ll be thin by', 3], ['now. Eat something.', 3]];

/* the places and the people, for all the films */
const stage = k => {
  const { w, E, V, X, Y, put, light, shade, box, walks, timmy, idle, now, sky, stars, falling, lamp, ease, NIGHT, INDOORS, WARM, MOON } = k;
  const at = (n, a, i = 0) => E.SPR[n].a[a][0] + i, flick = i => k.still ? 1 : 1 + .05 * Math.sin(w.time * 9 + i * 7) * Math.sin(w.time * 5.3 + i * 3), chat = (t, from = .2, to = 2.4) => !k.still && t > from && t < to ? Math.floor(t * 6) % 2 : 1;
  /* somebody, and what they're doing. left: facing that way. A step is as long as Timmy's, so film.js's walks() fits them too */
  const one = (n, a, i, x, y, z, left, o) => { put(n, at(n, a, i), x, y, z, { bias: .05, ...o, sx: left ? -1 : 1 }); shade(x, y, z, 15); }, tim = (a, i, x, y, z, left, o) => timmy('tlamp', at('tlamp', a, i), x, y, z, { ...o, sx: left ? -1 : 1 }), glow = (x, y, left, r = 1) => light(x + (left ? -22 : 22), y + 34, 66, 74, .62 * r * flick(1), WARM, .06);
  const bit = (n, x, y, z, o) => put('fbits', n, x, y, z, o), mason = (a, b, from, to, t, y, z) => { const p = walks(a, b, from, to, t), left = b < a; put('catwalk', p.on ? Math.floor(Math.abs(p.x - a) / 2.25) % 8 : 2, p.x, y, z, { bias: .08, sx: left ? -1 : 1 }); shade(p.x, y, z, 12); return p.x; }, sits = (f, x, y, z, left) => put('catside', f, x, y, z, { bias: .08, sx: left ? -1 : 1 }), tail = t => k.still ? 0 : (t * .9) % 4 > 3.7 ? 2 : Math.floor(t * 1.4) % 2;

  /* the street, by night. up: how lit his attic is; stair: how far down the stairs a light has come, 0 to 3; his, ours: which picture of each door; peep: how far each curtain has moved, for the neighbors */
  function street({ up = 1, stair = 0, his = 1, ours = 0, peep = null }) {
    const s = sky(), snow = s.n === 'winter', g = [[M.LEAF, { winter: M.SNOW, spring: 81, summer: 92, fall: 88 }[s.n]]]; if (s.clear) stars(.8); put('harbor', 0, 40, 46, -300, { bias: -.1 }, .35); lamp(216, 131, .35, .7);
    /* the neighbors, further back: a lit window each, or two, and every one with a curtain */
    [[-262, 74, 116, 0], [-62, 44, 138, 1], [2, 46, 112, 2], [262, 60, 128, 3]].forEach(([x, a, h, n]) => { const c = [[.2, .15, .3], [.17, .14, .3], [.22, .15, .28], [.18, .14, .29]][n]; box(x, h / 2 - 20, -90, a / 2, h / 2 + 20, c, 1); for (let q = 0; q < a / 2 + 3; q += 1) box(x, h + q * .9, -90, a / 2 + 3 - q, .6, [.12, .08, .19], 1); for (let q = 8; q < h; q += 8) box(x, q, -89, a / 2, .5, [.13, .1, .22], 1);
      for (const [dx, y, m] of [[-a / 4 + 1, h - 26, 0], [a / 4 - 1, h - 26, 1], [n % 2 ? 4 : -5, h - 68, 2]]) { const lit = (n + m) % 3 !== 1 || peep, o = peep ? peep(x) : 0; box(x + dx, y, -88, 8, 11, [.42, .36, .54], 1); box(x + dx, y, -87, 6.5, 9.5, lit ? [.98, .74, .42] : [.1, .08, .2], 1); const c = lit ? [.78, .4, .38] : [.2, .13, .26]; for (const d of [-1, 1]) { const wide = d * (m - .5) > 0 ? 3.2 - 2.4 * o : 3.2; box(x + dx + d * (6.5 - wide / 2), y, -86, wide / 2 + .3, 9.5, c, 1); } if (peep && lit && o > .3 && m !== 1) { box(x + dx, y - 5, -86.5, 2.6, 4.6, [.2, .12, .2], 1); box(x + dx, y + .6, -86.5, 2, 2, [.2, .12, .2], 1); } box(x + dx, y, -85, .5, 9.5, [.42, .36, .54], 1); if (lit) E.fx(1, X(x + dx), Y(y), -84, 15, 17, 0, 0, C.gold, .12, true); } });
    /* his. The windows are holes in the drawing, with whatever light there is behind them */
    const pane = o => [lerp(.06, 1, o), lerp(.06, .78, o), lerp(.16, .44, o)], [H, T] = [HOUSE, TOP]; box(H, T + 1, -30, 16, 24, pane(up), 1); if (up > .05) { for (const d of [-1, 1]) box(H + d * 10.5, T, -28, 3.6, 24, [lerp(.13, .82, up), lerp(.1, .42, up), lerp(.24, .36, up)], 1); E.fx(1, X(H), Y(T), 30, 34, 36, 0, 0, C.gold, .2 * up, true); light(H, T, 46, 104, .75 * up * flick(2), WARM, .1 * up); }
    [[H - 2, 162], [H - 2, 113]].forEach(([x, y], i) => { const o = clamp(stair - i, 0, 1); box(x, y, -30, 8, 8, pane(o), 1); if (o > .05) { E.fx(1, X(x), Y(y), 30, 18, 18, 0, 0, C.gold, .26 * o, true); light(x, y, 40, 56, .6 * o, WARM, .08 * o); } }); { const o = clamp(stair - 2, 0, 1); box(DOOR, 86, -30, 15, 9, pane(o), 1); if (o > .05) light(DOOR, 86, 40, 62, .6 * o, WARM, .08); }
    put('house', 0, H, 0, 0, { map: snow ? null : g }); if (snow) put('housesnow', 0, H, 0, 1);
    put('hdoor', his, DOOR, 0, his ? -3 : -2);
    if (his > 1) { box(DOOR, 38, -44, 16, 40, [.42, .22, .24], 1); for (let q = 0; q < 6; q++) { box(DOOR + 6, 8 + q * 9, -42 - q * .3, 10 - q, .8, [.66, .4, .3], 1); box(DOOR + 6, 4 + q * 9, -42.4 - q * .3, 10 - q, 3.4, [.3, .15, .2], 1); } light(DOOR + 8, 66, 30, 70, .2 * flick(3), WARM, .1); }
    /* ours */
    box(PRAC - 41, 55, -40, 31, 24, [.9, .62, .38], 1); box(PRAC - 41, 44, -38, 31, 12, [.55, .32, .28], 1); box(PRAC - 28, 60, -37, 1, 10, [.5, .3, .2], 1); E.fx(1, X(PRAC - 41), Y(56), 30, 48, 34, 0, 0, C.gold, .16, true); light(PRAC - 41, 52, 52, 110, .62, WARM, .1); light(PRAC + 78, 64, 46, 64, .5 * flick(4), WARM, .3);
    put('prac', 0, PRAC, 0, 0, { map: snow ? null : g }); if (snow) put('pracsnow', 0, PRAC, 0, 1); put('pdoor', ours, OURS, 0, ours > 2 ? 4 : -2); if (ours > 1) { box(OURS, 38, -40, 16, 40, [.8, .5, .32], 1); light(OURS, 40, 24, 70, .5, WARM, .12); }
    for (const x of [-480, 0, 480]) put('cobbles', 0, x, -14, 20, { map: s.rain > .15 ? [[M.STONE, M.ASPH]] : null }); if (E.vh > 230) box(V.x, -146, 30, E.vw, 100, [.07, .045, .1], 1); { const x = 14; put('bits', 5, x, 0, 40); light(x, 83, 56, 128, .75 * flick(5), WARM, .3); }
    light(-60, 150, 160, 340, .34, MOON); falling(s);
  }
  /* the front of the practice, by night. door: which picture of it, seen from inside; open: the light from over the way that comes in with it */
  function lobby(door = 0, out = 0) {
    stars(.3); box(-44, 80, -160, 60, 40, [.09, .08, .22], 1); /* his house, through the window: a dark side of it, and the one light */ box(-52, 72, -150, 19, 44, [.17, .14, .3], 1); for (let q = 0; q < 20; q++) box(-52, 97 + q * .5, -150, 21 - q, .4, [.11, .08, .2], 1); box(-52, 94, -148, 3.4, 4.4, [1, .8, .46], 1); box(-52, 94, -147, .4, 4.4, [.4, .3, .4], 1); E.fx(1, X(-52), Y(94), -146, 14, 14, 0, 0, C.gold, .4, true);
    box(-150, 38, -160, 24, 44, [.1, .09, .24], 1); put('lobby', 0, 0, 0, 0); put('pdoor', door, -150, 0, door > 2 ? -42 : -46, { sx: -1 }); if (out) { light(-140, 40, -10, 110, .8 * out, MOON, .1); }
    bit(8, 146, 38, -4); light(146, 60, 26, 120, .95 * flick(1), WARM, .12); light(-44, 86, 0, 90, .34, MOON, .04); light(20, 128, 60, 210, .5, WARM, .04); light(110, 70, 60, 120, .3, WARM, .02);
  }
  /* his attic. chair and lamp are where the armchair is; across: our front, very small, in his window */
  function attic() {
    box(84, 84, -190, 40, 40, [.08, .08, .2], 1); put('prac', 0, 84, 57, -170, { sx: .3, sy: .3, bias: .1 }); box(84 - 12, 57 + 16, -180, 9, 6.5, [1, .76, .42], .8); box(84 + 14, 57 + 11, -180, 5, 12, [.2, .5, .46], 1); box(84 + 14, 57 + 7, -178, 2, .5, [1, .84, .5], 1); E.fx(1, X(72), Y(73), -150, 14, 11, 0, 0, C.gold, .4, true); light(84, 76, -130, 60, .7, WARM);
    put('attic', 0, 0, 0, 0); light(-46, 92, 0, 170, 1.05 * flick(1), WARM, .12); light(-30, 40, 60, 130, .55 * flick(2), WARM, .03); light(84, 90, -10, 84, .4, MOON, .03); light(-92, 40, 10, 40, .5, C.warm, .2); put('armchair', 0, -22, 0, 0); put('armchair', 1, 42, 0, 8, { sx: -1 }); shade(42, 0, 8, 10);
  }
  return { at, one, tim, glow, bit, mason, sits, tail, street, lobby, attic, chat };
};

module.exports = () => {
  const across = k => {
    const { E, light, shade, walks, idle, ease, NIGHT, INDOORS, put } = k, { at, one, tim, glow, bit, mason, sits, tail, street, lobby, chat } = stage(k);
    return {
      /* the practice, evening: 0 to 4 */
      desk(t, i) {
        lobby(); const giving = i > 2; bit(2, 78, 38, 8); if (i < 3) bit(2, 98, 38, 6); bit(7, i < 3 ? 122 : 62, i < 3 ? 38 : 0, i < 3 ? 2 : 24); sits(i === 1 ? 2 : tail(t), -44, 32, -20);
        const rosa = giving ? 34 : 48; if (i === 2) one('rosaside', 'talk', chat(t, .2, 4), rosa, 0, 20); else if (!giving) one('rosaside', 'stand', idle(t, 3), rosa, 0, 20); else if (i === 3) one('rosaside', t < .8 ? 'wry' : 'give', 0, rosa, 0, 20, true); else one('rosaside', t < 1.1 ? 'give' : 'talk', t < 1.1 ? 0 : chat(t, 1.2, 3), rosa, 0, 20, true);
        const p = i ? { x: i > 2 ? -14 : -12, on: false } : walks(-96, -12, 0, 2.2, t), has = i === 4 && t > 1.1; tim(p.on ? 'walk' : has ? 'hold' : i === 1 && t < 1.8 ? 'talk' : i > 1 && t > .5 ? 'up' : 'stand', p.on ? p.f : i === 1 || has || i > 1 ? 0 : idle(t, 0), p.x, 0, 28); if (has) bit(3, p.x + 14, 8 + (k.still ? 0 : 3 * Math.exp(-(t - 1.1) * 6)), 44); glow(p.x, 0, false);
        return { who: i ? 14 : p.x + 20, cam: i === 0 ? [lerp(-40, 14, ease(.4, 3, t)), 66, lerp(172, 158, ease(.4, 3, t))] : i === 1 ? [18, 56, 142] : i === 2 ? [lerp(18, 44, ease(0, 1, t)), 54, lerp(142, 122, ease(0, 2, t))] : [12, 50, lerp(122, 108, ease(0, 2, t))], env: INDOORS };
      },
      /* over the street: 5 */
      street(t) {
        street({ up: 1, his: 0, ours: t < 1.4 ? 3 : 0 }); mason(150, -108, 0, 3.7, t, -10, 60); const p = walks(176, -42, .5, 4.6, t), r = walks(226, 6, .6, 4.6, t); tim(p.on ? 'walk' : 'stand', p.on ? p.f : 0, p.x, -8, 50, true); bit(3, p.x - 12, 9, 66); glow(p.x, -8, true); one('rosaside', r.on ? 'walk' : 'stand', r.on ? r.f : 0, r.x, -8, 46, true); bit(7, r.x + 9, 6, 62, { sx: .8, sy: .8 });
        const up = ease(2.2, 4.4, t); return { who: lerp(p.x - 10, HOUSE + 6, up), cam: [lerp(120, HOUSE + 24, ease(.2, 3.8, t)), lerp(70, 136, up), lerp(200, 270, up)], env: NIGHT };
      },
      /* on his step: 6 to 9 */
      step(t, i) {
        const out = i === 7 ? 1 - ease(2.5, 2.56, t) : i === 8 ? 0 : i === 9 ? ease(1.7, 1.76, t) : 1, off = i > 7 || i === 7 && t > 1.5; street({ up: out, stair: i === 9 ? clamp((t - 2.5) / .75, 0, 3) : 0, his: off ? 1 : 0 });
        const X0 = DOOR + 34; bit(i > 6 || t > 1.5 ? 2 : 1, DOOR - 11, 4, 30); if (i === 6 && t > 1.5) bit(1, DOOR + 24, 4, 26); if (i > 6) bit(1, X0 + 47, 8, 62);
        if (i === 6) { const k = t > .9 && t < 1.7; one('rosaside', k ? 'bend' : 'talk', k ? 0 : chat(t, 1.7, 4), t < 1.7 ? DOOR + 2 : lerp(DOOR + 2, DOOR + 12, ease(1.7, 2.2, t)), 2, 36, t < 1.8); tim('up', 0, X0 + 22, -6, 50, true); glow(X0 + 22, -6, true); bit(3, X0 + 10, 11, 66); sits(tail(t), DOOR - 40, -8, 44); }
        else {
          const knock = i === 7 && t < 1.5; tim(i === 7 ? knock ? 'knock' : t < 2.6 ? 'got' : 'up' : i === 8 ? 'hide' : t > 1.8 ? 'up' : 'stand', knock ? k.still ? 0 : Math.floor(t * 5) % 2 : i === 8 ? t > 1.8 ? 1 : 0 : 0, X0 - 6, 2, 40, i !== 8 || t < .5); glow(X0 - 6, 0, true);
          if (off && i === 7) bit(0, X0 - 25, 34 + (k.still ? 0 : Math.abs(Math.sin(t * 16)) * 3 * Math.max(0, 2 - t)), 58, { sx: 1.2, sy: 1.2 }); one('rosaside', i === 8 ? 'talk' : i === 7 && t > 1.6 ? 'wry' : 'stand', i === 8 ? chat(t) : 0, X0 + 30, -6, 48, true); sits(i === 9 && t > 2.6 ? 2 : tail(t), DOOR - 36, -8, 44);
        }
        const look = i === 7 ? ease(2, 3, t) : i === 9 ? 1 - ease(2.4, 4.7, t) : 0; return { who: lerp(DOOR + (i > 6 ? 26 : 16), HOUSE + 6, look), cam: [lerp(DOOR + (i > 6 ? 12 : 4), HOUSE + 14, look), lerp(50, i === 9 ? 176 : 170, look), lerp(142, 150, look)], env: NIGHT };
      },
      /* and in it: 10 to 15 */
      door(t, i) {
        /* the door: 1 shut, 2 on its way (nobody's in it yet), 3 ajar, 4 open. It goes in, on the right, so he stands on the left of it, in front, and never in it */
        const shut = i === 15 ? t > 2.75 ? 1 : t > 2.6 ? 2 : t > 2.3 ? 3 : 4 : i === 13 && t > 1.2 ? 3 : i === 10 && t < 1.15 ? t < .6 ? 1 : t < .75 ? 2 : 3 : 4; street({ up: 1, stair: 3, his: shut }); const him = (a, n) => { if (shut > 2) put('abe', at('abe', a, n), DOOR - 6, 1, -12, { bias: .02 }); }, X0 = DOOR + 34;
        if (i === 10) { him('down', t > 1.4 ? chat(t, 1.4, 2.8) : 0); /* Mason: along the step, then in past his slippers, and round behind him */
          if (t < 1.8) mason(DOOR - 38, DOOR + 5, .4, 1.8, t, lerp(-7, 0, ease(.4, 1.7, t)), 36); else if (t < 3.1) { const q = ease(1.8, 2.8, t) , b = ease(2.6, 3.1, t); put('catin', Math.floor(t * 11) % 8, DOOR + lerp(6, 7, q) - 13 * b, lerp(0, 4, q), lerp(30, -27, q), { sx: lerp(1, .88, q), sy: lerp(1, .88, q) }); if (q < .5) shade(DOOR + 6, 0, 28, 9); } }
        else if (i === 11) him(t < 1 ? 'up' : 'talk', t < 1 ? 0 : chat(t, 1, 2.4)); else if (i === 13) him('talk', chat(t)); else if (i === 14) him(t > 1.7 ? 'down' : 'stand', 0); else if (i === 15) him(t < .9 ? 'reach' : t < 1.5 ? 'read' : 'smell', t > .5 && t < .9 ? 1 : 0); else him('stand', idle(t, 1));
        bit(2, DOOR - 11, 4, 30); const hold = i === 14, given = i === 15 && t > .5; tim(hold || i === 15 && !given ? 'got' : i === 12 ? 'talk' : i === 10 ? 'hide' : 'up', 0, X0, 2, 40, true); if (hold || i === 15 && !given) bit(3, X0 - 20, 34 + (hold ? 4 * ease(0, .4, t) - 4 : 0), 58); glow(X0, 0, true, .4); one('rosaside', i === 15 && t > 2.6 ? 'wry' : 'stand', i < 15 ? idle(t, 2) : 0, X0 + 36, -6, 48, true);
        const up = i === 15 ? ease(2.8, 4.4, t) : 0; return { who: lerp(DOOR + 14, HOUSE + 6, up), cam: [lerp(DOOR + 18, HOUSE + 16, up), lerp(46, 136, up), lerp(i === 10 ? lerp(124, 112, ease(0, 2, t)) : 112, 270, up)], env: NIGHT };
      },
    };
  };
  const mail = k => {
    const { w, E, V, X, Y, put, light, shade, box, walks, idle, ease, NIGHT, INDOORS, WARM, MOON } = k, { at, one, tim, bit, sits, tail, street, lobby, attic, chat } = stage(k), abe = (a, i) => put('abe', at('abe', a, i), -19, 2, 14, { bias: .05 });
    return {
      /* late, with one lamp lit: 0, 1 and 6 */
      attic(t, i) {
        /* Mason's in the same picture as the lap he's on. He turns the letter over, and there's nothing on the back; over again, and it's from the top */
        attic(); if (i < 6) abe('lap', i ? chat(t, .4, 4.6) ? 3 : 1 : !k.still && t % 1.9 > 1.5 ? 2 : 0); else { const edge = !k.still && [1, 2.7].some(s => t > s && t < s + .16); abe('sit', edge ? 1 : !k.still && t > 1.16 && t < 2.7 ? 2 : 0); }
        if (i === 0) { const f = 1 + (k.still ? 0 : .3 * Math.sin(w.time * 13) * Math.sin(w.time * 7)); E.fx(1, X(-92.6), Y(40), 40, 12, 9, 0, 0, C.gold, .5 * f, true); }
        const to = i === 1 ? ease(1, 3.4, t) : 0, near = i === 0 ? ease(.6, 3.6, t) : 1; return { who: i === 1 ? lerp(-14, 62, to) : i ? -2 : lerp(-84, -16, near), cam: i === 1 ? [lerp(-10, 44, to), lerp(50, 66, to), lerp(124, 118, to)] : i ? [2, 46, lerp(118, 104, ease(0, 3, t))] : [lerp(-70, -12, near), 50, lerp(112, 126, near)], env: { ...INDOORS, amb: [.15, .08, 0, 0] } };
      },
      /* what she wrote: 2 to 5. All of it's there; the lamp's on what he has got to */
      letter(t, i) {
        const n = Math.min(1, E.vw / 156), left = Math.max(-70 * n + 8, -48), Q = i - 2; attic(); box(V.x, 55, 90, E.vw, E.vh, [.07, .03, .09], .84); put('oldletter', 0, 0, 57, 130, { sx: n, sy: 1.04 }); light(-30, 100, 200, 240, .34, WARM);
        hand(k, 'April', left + 46 * n, 114, 240, INK, .6); PAGE.forEach(([l, m], r) => hand(k, l, left, 104 - r * 10 - m * 1, 240, INK, m === Q ? k.still ? 1 : lerp(.4, 1, ease(0, .5, t)) : m < Q ? .55 : .32));
        return { cam: [0, 57, 146], env: { ...INDOORS, amb: [.3, .1, 0, 0] } };
      },
      /* the next evening, and it's a narrow street: 7 */
      street(t) {
        const stop = 2.1, a = walks(DOOR, -36, .7, stop, t), b = walks(-36, OURS - 30, stop + .8, 5.5, t), x = a.x + b.x + 36, on = a.on || b.on; street({ up: 1, his: t < .8 ? 4 : 0, ours: 0, peep: q => k.still ? .8 : clamp(1 - Math.abs(q - x - 20) / 90, 0, 1) });
        one('coat', on ? 'walk' : t > stop && t < stop + .8 ? 'stop' : 'stand', on ? (a.on ? a.f : b.f) : 0, x, t < .7 ? 2 : lerp(2, -8, ease(.7, 1, t)), 48); light(x + 6, 40, 90, 80, .4, WARM, .02);
        return { who: x + 10, cam: [x + 16, 76, 196], env: NIGHT };
      },
      /* our door: 8 */
      door(t) {
        const off = t > 1; street({ up: 1, his: 0, ours: off ? 1 : 0 }); one('coat', off ? 'handle' : 'reach', off ? t > 1.5 ? 1 : 0 : 0, OURS - 16, 2, 44); light(OURS - 20, 60, 90, 80, .5, WARM, .02); return { who: OURS - 6, cam: [OURS - 12, 50, lerp(134, 116, ease(0, 2, t))], env: NIGHT };
      },
      /* and in: 9 to 11 */
      desk(t, i) {
        const open = i > 9 ? 1 : ease(1.2, 1.7, t); lobby(open < .1 ? 0 : open < .7 ? 2 : 3, open * (i > 10 ? .4 : 1)); if (i === 9 && open) light(20, 60, 60, 150, .55 * open, MOON, .05); const shut = i > 9 ? 1 : ease(2, 2.6, t), up = 38; bit(shut < .3 ? 6 : shut < .9 ? 5 : 4, 122, up, 8); if (shut < 1) light(122, 48, 40, 36, .3, WARM); sits(i > 9 ? 2 : tail(t), -44, 32, -20);
        one('rosaside', i === 11 ? 'talk' : 'stand', i === 11 ? chat(t, .3, 4) : idle(t, 2), 78, 0, -26, true); tim(i === 9 && t > 1.4 || i === 10 ? 'up' : 'stand', i < 10 ? idle(t, 0) : 0, 196, 0, 26, true); { const turned = i === 11 ? ease(.6, 1.2, t) : 0; bit(9, 84, up, 10, { sx: turned > 0 && turned < 1 ? Math.max(.3, Math.abs(1 - 2 * turned)) : 1 }); }
        if (i > 9) { const p = i === 11 ? walks(-60, 26, -.6, 1, t) : walks(-140, -112, 0, .6, t); one('coat', p.on ? 'walk' : i === 10 ? 'handle' : 'stand', p.on ? p.f : i === 10 ? chat(t, .8, 3) : 0, p.x, 0, 24); light(p.x + 10, 60, 90, 90, .4, WARM, .02); }
        /* the new book, near enough to read: his name, in pencil, on every page */
        if (i === 11 && t > 2) {
          const n = Math.min(1, E.vw / 176), cx = V.x, o = ease(2, 2.3, t), y0 = lerp(-70, 56, o), page = k.still ? 0 : Math.min(3, Math.floor(Math.max(0, t - 2.9) / .55)), flip = k.still ? 1 : clamp((t - 2.9 - page * .55) / .22, 0, 1), side = (d, wide, z, c) => box(cx + d * wide * n, y0, z, wide * n, 40, c, 1);
          box(cx, 55, 240, E.vw, E.vh, [.07, .03, .09], .72 * o); box(cx, y0 - 1, 241, 82 * n, 44, [.62, .26, .3], 1);
          for (const d of [-1, 1]) { side(d, 39, 242, [.93, .89, .8]); const mid = cx + d * 39 * n; box(mid, y0 + 31, 243, 33 * n, .5, [.8, .44, .42], 1); for (let q = 0; q < 6; q++) box(mid, y0 + 20 - q * 10, 243, 33 * n, .5, [.78, .74, .76], 1);
            const row = (page + (d > 0 ? 3 : 1)) % 5; for (let q = 0; q < 5; q++) if (q !== row) box(mid - 33 * n + (9 + (q * 7 + page * 5 + (d > 0 ? 4 : 0)) % 13) * n, y0 + 13.5 - q * 10, 244, (9 + (q * 7 + page * 5 + (d > 0 ? 4 : 0)) % 13) * n, .5, [.34, .24, .46], .7); hand(k, n < .72 ? 'Linwood' : 'A. Linwood', mid - (n < .72 ? 17 : 25), y0 + 18 - row * 10, 244, [.4, .37, .46], 1); }
          if (flip < 1 && page) { const c = Math.cos(flip * Math.PI), d = c > 0 ? 1 : -1; side(d, 39 * Math.abs(c), 245, [.99, .96, .88]); }
          box(cx, y0, 246, 1, 40, [.5, .4, .45], .4); light(cx, 90, 300, 220, .3, WARM);
        }
        return { who: i === 9 ? 112 : i === 10 ? -96 : 52, cam: i === 9 ? [lerp(118, 106, ease(.9, 1.6, t)), 52, lerp(92, 104, ease(.9, 1.6, t))] : i === 10 ? [-88, 52, lerp(134, 116, ease(0, 2, t))] : [54, 56, 132], env: { ...INDOORS } };
      },
    };
  };
  /* film 3. Where the way down ends, his surgery with the door open a crack, and Timmy's mitten from near by */
  const home = k => {
    const { w, E, V, X, Y, put, light, shade, box, walks, idle, ease, rnd, NIGHT, INDOORS, WARM, MOON } = k, { at, one, tim, tail, sits, lobby, chat } = stage(k), WHO = ['marlo', 'dot', 'juno', 'gus', 'fern', 'quill', 'nell', 'pip'];
    /* Gumwood, with nothing on it now, and next to no light. lit: how much his headlamp gives */
    const bottom = (lit, all) => { const o = { map: LOOK.HEALED }; put('far', 0, 0, 34, -560, o, .35); put('village', 0, 0, 0, -70, o, .8); put('ground', 0, 0, 0, 0, o); if (E.vh > 180) box(V.x, -170, 40, E.vw, 100, [.05, .03, .08], 1); return { ...NIGHT, amb: [all + lit * .05, all * .5, 0, 0], moon: [.35, .72, -.6, all * 1.4 + lit * .05], moonC: [.55, .85, 1.45, 1], fog: [-60, 520, 1, 0], fogC: [.02 + all * .5, .015 + all * .4, .04 + all * .9, 1], bg0: [.02, .012, .035], bg1: [.02, .012, .035], bloom: .8 }; };
    const small = (f, x, y, z, s, o) => put('sweets', f, x, y, z, { sx: s, sy: s, bias: .1, ...o });
    /* where he worked, at night: the lamp over the chair, a dark window, and out of the crack in the door the light they've left on, with whoever's nearest it. told: they've stopped reading */
    const surgery = told => {
      box(-150, 84, -160, 30, 28, [.08, .08, .2], 1); for (let n = 0; n < 9; n++) box(-174 + rnd(n) * 48, 62 + rnd(n + 20) * 30, -158, .5, .5, C.snow[1], .8); box(150, 40, -160, 18, 42, [.86, .56, .32], 1); put('rfern', told, 146, -2, -76, { bias: .1 }); put('rpip', told, 138, -3, -70, { bias: .1 }); light(142, 50, -40, 70, 1, WARM);
      put('oper', 0, 0, 0, 0); light(-14, 92, 60, 120, .85, [1.25, 1.1, .85], .1); light(-20, 30, 80, 130, .4, WARM); light(138, 26, 26, 62, .7, WARM, .1); light(-150, 70, 40, 90, .35, MOON, .03);
    }, chair = (a, n) => { put('recl', at('recl', a, n), -8, -5, 24, { bias: .04 }); for (const x of [-22, 0]) shade(x, -5, 24, 26); };
    const NIGHTLY = { ...INDOORS, amb: [.15, .08, 0, 0], moonC: [].concat(MOON, 1) };
    return {
      /* 0 to 3: the lamp goes, and after that there's only who's not afraid of it */
      below(t, i) {
        const on = i ? 0 : t < 2 ? 1 : t < 3.5 ? k.still ? .5 : [1, .2, .7, .1, .5, .05, .3][Math.floor(t * 7) % 7] : 0, env = bottom(on, i ? .004 : .035 * (1 - ease(3.4, 4.2, t))), sx = -6;
        /* and then nothing: not a window, nor him */
        const out = i ? 1 : ease(3.5, 3.9, t); if (out) box(V.x, 20, 290, E.vw, E.vh, [.016, .01, .03], out);
        if (!i) { put('sbench', 0, 40, -8, 6); shade(40, -8, 6, 30); tim(t > 2.2 ? 'up' : 'stand', t > 2.2 ? 0 : idle(t, 0), -40, -8, 44); small(at('sweets', 'stand', 0), sx, -9, 50, .6); } if (on) { light(-16, 26, 70, 84, .95 * on, WARM, .08 * on); light(36, 20, 60, 80, .75 * on, WARM, .02); }
        if (i) { const blink = !k.still && (t + i) % 2.9 < .13, down = i === 3 ? ease(.5, 1.1, t) : 0; for (const d of [-1, 1]) { box(sx + d * 4, 2.6 - down * 2, 300, 1.5, blink ? .5 : 2.5 - down * 1.5, C.white, 1); E.fx(1, X(sx + d * 4), Y(2.6 - down * 2), 299, 7, 8, 0, 0, C.snow[1], .16, true); } }
        /* something drips */
        if (i === 2) for (const s of [1.1, 3.3]) { const q = t - s; if (q > 0 && q < .5) box(34, 74 - 330 * q * q, 300, .5, 1.5, [.5, .7, 1], .8); else if (q >= .5 && q < 1.1 && !k.still) for (const d of [-1, 1]) box(34 + d * (q - .5) * 16, -8, 300, 1.6, .5, [.5, .7, 1], .7 * (1.1 - q) / .6); }
        return { who: i ? sx : -10, cam: i ? [sx, 12, 96] : [0, lerp(44, 34, ease(0, 3, t)), lerp(150, 126, ease(0, 3.4, t))], env };
      },
      /* 4 to 7: him, with his eyes shut in the end */
      late(t, i) {
        surgery(i || t > 1 ? 1 : 0); one('rosaside', i === 5 ? 'talk' : 'stand', i === 5 ? chat(t, .2, 1.8) : idle(t, 3), -68, -3, 14); const hum = Math.floor((t - .6) / .85);
        if (i === 4) chair('up', t > 1.7 ? 1 - chat(t, 1.7, 3.6) : 0); else if (i === 5) chair('up', 0); else if (i === 6) { if (t < 1.3) chair('up', 2); else chair('shut', 1 - chat(t, 1.5, 2.9)); } else chair('hum', k.still ? 0 : hum < 0 || hum > 4 ? 2 : hum % 2);
        /* five of them, the way around they go */
        if (i === 7) [0, 4, 2, 7, 5].forEach((up, n) => { const q = t - .6 - n * .85; if (q < 0 || q > 3.2) return; const x = -34 + n * 9 + q * 5, y = 66 + up * 1.6 + q * 9, a = Math.min(1, q * 5) * Math.min(1, (3.2 - q) * 1.2); box(x, y, 200, 1.5, 1, C.gold, a); box(x + 1.5, y + 3.5, 200, .5, 3.5, C.gold, a); box(x + 2.5, y + 6, 200, 1, .5, C.gold, a); E.fx(1, X(x), Y(y + 2), 199, 8, 8, 0, 0, C.gold, .22 * a, true); });
        const pan = i === 4 ? ease(.9, 2.3, t) : 1; return { who: lerp(140, i === 5 ? -56 : -34, pan), cam: i === 4 ? [lerp(118, -8, pan), 48, lerp(110, 132, pan)] : i === 5 ? [-30, 50, 126] : i === 6 ? [-16, 50, 108] : [-10, lerp(52, 62, ease(0, 5, t)), lerp(108, 134, ease(0, 5, t))], env: NIGHTLY };
      },
      /* 8: it knows the way */
      run(t) {
        const p = walks(-120, 96, -.4, 3.5, t), f = k.still ? 0 : p.f, env = bottom(0, .07), hop = k.still ? 0 : Math.abs(Math.sin(t * 13)) * 3; put('sbench', 0, -70, -8, 6); tim('led', f, p.x, -8, 44); small(at('sweets', 'lead', k.still ? 0 : Math.floor(t * 13) % 4), p.x + 35, -9 + hop, 50, .6); shade(p.x + 35, -9, 50, 8); light(p.x + 36, 10, 80, 74, .85, [1.3, 1.12, 1.05], .16); light(p.x, 20, 90, 60, .35, WARM);
        return { who: p.x + 20, cam: [p.x + 26, 34, 128], env };
      },
      /* 9 and 12: the two of them */
      visit(t, i) {
        surgery(1); const no = i === 12; chair('look', no ? t > .9 && t < 1.3 ? 3 : 2 : t < .8 ? 0 : 3 - chat(t, .9, 2.4)); one('rosaside', 'stand', 0, -68, -3, 14); tim('got', 0, 44, -17, 70, true); small(at('sweets', no ? 'stand' : 'up', 0), 21, 13, 82, .5, { sx: -.5 }); light(24, 36, 110, 60, .5, WARM, .04);
        return { who: no ? -16 : 14, cam: no ? [2, 42, 100] : [lerp(20, 12, ease(0, 2, t)), 44, lerp(104, 116, ease(0, 2, t))], env: NIGHTLY };
      },
      /* 10, 11, 14 and 15: as near as it gets */
      mitt(t, i) {
        put('oper', 0, 30, -70, -170, { sx: 2.2, sy: 2.2, bias: -.1 }); box(V.x, 30, -90, E.vw, E.vh, [.09, .07, .19], .72); const f = i === 10 ? 1 - chat(t, .2, 1.4) : i === 11 ? t > 2.5 ? 2 : (1 - chat(t, .2, 2.4)) * 3 : i === 14 ? t < .9 ? 2 : 4 : t < .9 ? 5 : t < 2.4 ? 6 - chat(t, .9, 2.2) : 7;
        put('palm', f, 0, k.still ? 0 : Math.sin(w.time * 1.5) * .6, 60, { bias: .05 }); light(-30, 70, 170, 190, .8, WARM, .05); light(20, 10, 190, 160, .4, [1.2, 1, .9]); return { who: null, cam: [i > 13 ? -18 : -8, 10, lerp(124, 114, ease(0, 2.4, t))], env: NIGHTLY };
      },
      /* 13: and all of them */
      out(t) {
        lobby(); sits(tail(t), -44, 32, -20); WHO.forEach((n, m) => { const x = -112 + m * 31, z = m % 2 ? 26 : 16; put('r' + n, t < .5 + m * .06 ? 0 : 1, x, m % 2 ? -7 : -3, z, { bias: .05 }); shade(x, m % 2 ? -7 : -3, z, 15); }); light(-60, 60, 90, 130, .4, WARM); light(60, 60, 90, 130, .4, WARM); const x = lerp(-62, 60, ease(.1, 3.3, t)); return { who: x, cam: [x, 44, 122], env: INDOORS };
      },
    };
  };
  return [{
    id: 'home1', song: 'homeward', heard: { desk: 'story', street: 'uneasy', step: 'uneasy', door: 'sad' }, air: { desk: 'practice', street: null, step: null, door: null }, turns: { desk: ON, street: ON, step: ON, door: ON }, wide: { desk: 236 }, sets: across,
    beats: [
      see('desk', 3600, 'The practice, evening. Timmy has his headlamp on, ready to go down. The window by the desk is open a crack, as it is every evening. For once Mason hasn’t gone out of it. Mason is sitting under it, looking at Timmy.', { fx: [[2.6, 'cat']] }),
      say('desk', 'Timmy', 'Two bowls, Rosa.', 'Rosa has her coat on, and her bag is open.'),
      say('desk', 'Rosa', 'One’s mine. The other goes across the street. It has for eleven years.', 'She doesn’t look up from the lids.'),
      say('desk', 'Rosa', 'I never put it in with the soup. What if he’d sent it back?', 'She takes the envelope from inside her coat.', { fx: [[.8, 'page']] }),
      say('desk', 'Rosa', 'It isn’t ours to open. We can carry it, though.', 'She puts it in his mitten.', { fx: [[1.1, 'page']] }),
      see('street', 4600, 'The street. Mason crosses it, tail straight up, without looking either way. Timmy follows with the envelope. The house opposite is dark but for one window at the very top.', { still: 4.4, fx: [[.1, 'door'], ...[.9, 1.6, 2.3, 3, 3.7].map(s => [s, 'step'])] }),
      say('step', 'Rosa', 'He washes the bowl. I’ve always counted that as talking.', 'On the front step there’s a bowl, upside down, clean. She puts the full one where it was.', { still: 3, fx: [[1.4, 'land']] }),
      see('step', 4200, 'Timmy knocks. The knocker comes off in his mitten. Upstairs, the light goes out.', { still: 3.6, fx: [[.2, 'lock'], [.6, 'lock'], [1, 'lock'], [1.5, 'cameoff'], [2.5, 'light']] }),
      say('step', 'Rosa', 'Give it a minute.', 'Timmy holds the knocker behind his back.', { still: 1 }),
      see('step', 5200, 'Nothing. The sea. Then the light comes on again, and there are feet on the stairs, a lot of stairs.', { still: 5, fx: [[1.7, 'light'], ...[2.4, 2.8, 3.2, 3.6, 4, 4.4, 4.8].map(s => [s, 'step'])] }),
      say('door', 'Dr. Linwood', 'There you are, Floss.', 'The door opens as wide as a cat. An old man in a cardigan is looking at the floor, because that’s where his visitors are. Mason walks in as if it were any other evening.', { ms: 3400, still: 1.6, fx: [[.6, 'door'], [1.9, 'cat']] }),
      say('door', 'Dr. Linwood', 'Oh. That’s my lamp.', 'He looks up, and sees the rest of them.'),
      say('door', 'Timmy', 'It was on the hook.'),
      say('door', 'Dr. Linwood', 'I don’t see patients.', 'He says it kindly. The door has started to close.', { fx: [[1.2, 'door']] }),
      say('door', 'Timmy', 'No. This came for you.', 'Timmy holds the envelope up as high as he can.'),
      see('door', 5000, 'Dr. Linwood takes it. He doesn’t read the front. He smells it. Then the door closes, very gently, and the light at the top of the house stays on.', { still: 4.8, fx: [[.6, 'page'], [2.6, 'door']] }),
    ],
  }, {
    id: 'home2', song: 'homeward', heard: { attic: 'sad', letter: 'sad', street: 'uneasy', door: 'funny', desk: 'story' }, air: { attic: null, letter: null, street: null, door: null, desk: 'practice' }, turns: { attic: ON, letter: ON, street: ON, door: ON, desk: ON }, wide: { attic: 232, letter: 232, desk: 236 }, sets: mail,
    beats: [
      say('attic', 'Quill, on the radio', 'It’s past three. If you’re awake, so am I.', 'An attic, late, lit by one lamp. A small old radio, and a telephone. An armchair, and beside it a very small chair, empty. The envelope is on his knee, still shut. Mason is on the envelope.', { still: 3.6 }),
      say('attic', 'Dr. Linwood', 'Every letter went in at that door. I thought I knew what they said.', 'He’s telling the cat. Out of the window, across the street, is the practice, and the slot in its front door.', { still: 3.6 }),
      say('letter', 'Maggie', 'I’m fine, Abe. I was never angry.', 'The letter fills the picture. It’s in a round, floury hand, and it’s dated the spring after he closed.', { fx: [[.1, 'page']] }),
      say('letter', 'Maggie', 'It was one tooth. You looked after all the others.'),
      say('letter', 'Maggie', 'Come and see me. I kept your seat, by the oven.'),
      say('letter', 'Maggie', 'You’ll be thin by now. Eat something.'),
      see('attic', 4800, 'He turns it over. There’s nothing on the back. He turns it over again, and starts from the top.', { still: 4.4, fx: [[1, 'page'], [2.7, 'page']] }),
      see('street', 5600, 'The next evening. Dr. Linwood is on his own front step in a tie, and a coat buttoned up wrong. It’s a narrow street. It takes him a while. Every curtain on it moves, and nobody comes out.', { still: 2.5, fx: [[.7, 'door'], ...[1, 1.5, 2, 3.1, 3.6, 4.1, 4.6, 5.1].map(s => [s, 'step'])] }),
      say('door', 'Dr. Linwood', 'It always did that.', 'He reaches for the practice’s front door, and the handle comes off in his hand.', { fx: [[1, 'cameoff']] }),
      see('desk', 3400, 'The front desk. A matchbox is standing open on it, under the lamp. The door swings in, and the matchbox slides shut, from the inside.', { still: 3, fx: [[1.2, 'door'], [2.1, 'lock']] }),
      say('desk', 'Dr. Linwood', 'I’d like to make an appointment.', 'He’s holding the door handle in one hand and his hat in the other.', { still: 1.6 }),
      say('desk', 'Rosa', 'You’re down for tonight. I’ve put you down for every night.', 'She turns the new book around so he can see. His name is in it, in pencil, on every page since the day Timmy opened.', { ms: 5200, still: 3, fx: [[.7, 'page'], [3.4, 'page'], [4, 'page'], [4.5, 'page']] }),
    ],
  }, {
    id: 'home3', song: 'homeward', heard: { below: 'quiet', late: 'quiet', run: 'again', visit: 'again', mitt: 'again', out: 'again' }, air: { below: null, late: 'practice', run: null, visit: 'practice', mitt: 'practice', out: 'practice' }, turns: { below: DEEP, run: DEEP, late: ON, visit: ON, mitt: ON, out: ON }, wide: { below: 200, run: 200, late: 236, visit: 236, mitt: 158, out: 236 }, sets: home,
    beats: [
      see('below', 4800, 'The very bottom. A bench with two seats, one of them very small, with a step up to it. Both of them are swept. Timmy’s headlamp flickers, and goes out. It’s completely dark.', { still: 1.6, fx: [[2.1, 'light'], [3.5, 'lock']] }),
      say('below', 'Sweet', 'It’s all right. This is when he hums.', 'Two small eyes.'),
      see('below', 4600, 'Nothing. It’s very quiet. Something drips.', { still: .8, fx: [[1.6, 'tap'], [3.8, 'tap']] }),
      say('below', 'Sweet', 'It used to be.', 'The two eyes look down.', { ms: 3000, still: 2 }),
      say('late', 'Dr. Linwood', 'How long have they been down there?', 'The practice, late. He’s in the chair, in a paper bib. The door to the waiting room is open a crack. They’re all out there behind magazines, not reading.', { ms: 4000, still: 3 }),
      say('late', 'Rosa', 'A good while.'),
      say('late', 'Dr. Linwood', 'It’ll be dark by now.', 'He looks at the ceiling. Then he shuts his eyes.', { ms: 3200 }),
      see('late', 5600, 'He hums. Five notes, the right way around, not very well, flat on his back. One piano, a long way off, plays them with him.', { still: 4, fx: [[.6, 'homehum']] }),
      see('run', 3600, 'Down below, somebody very small is already running. It doesn’t need a lamp. It has Timmy by the mitten.', { still: 1.6, fx: [.2, .6, 1, 1.4, 1.8, 2.2, 2.6, 3].map(s => [s, 'step']) }),
      say('visit', 'Dr. Linwood', 'You haven’t grown a bit.', 'Timmy, his usual size again, holds out one mitten. Sweet is standing in it.'),
      say('mitt', 'Sweet', 'I had stilts.', 'Sweet, up close, in a very big coat.'),
      say('mitt', 'Sweet', 'You said you couldn’t come tomorrow.'),
      say('visit', 'Dr. Linwood', 'No.', 'He looks at Sweet for a while.', { ms: 2400 }),
      say('out', 'Sweet', 'What about the day after?', 'Out in the waiting room, nobody turns a page.', { ms: 3600, still: 2 }),
      say('mitt', 'Dr. Linwood', 'I should have come the day after.', 'He puts one finger down on the edge of the mitten, the way you would for a bird.', { ms: 3600 }),
      say('mitt', 'Sweet', 'I kept your seat.', 'Sweet takes hold of the finger with both hands, and doesn’t let go of it.', { ms: 4400, still: 3 }),
    ],
  }];
};
/* what every-film.js, in the script after this one, makes films 4 and 5 with */
module.exports.lend = { stage, say, see, TOP };
