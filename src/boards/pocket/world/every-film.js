/* Films 4 and 5, the end of the end (docs/boards/game/FINALE.md, DP-18c): Ten past four, and Every window. Their pictures are a sheet of their own, `every` (tools/pocket/bake/every.glsl), up together with the finale's; the
   places and the people of the first three films are lent by finale-film.js, in the finale's script, which is always here before this one (regions/every.js) */
'use strict';
const { clamp, lerp, C } = require('./kit.js'), LOOK = require('./looks.js'), PLACES = require('./places.js');
const ON = ['finale', 'opening', 'every'], LANE = ['finale', 'burrow', 'opening', 'every'], PEN = [.3, .2, .42], ROPE = [.93, .42, .42], AT = [.9, 1.8, 2.7, 3.6, 4.5],      // when each window lights
  BLINKED = [0, .375, .75, 1.875, 2.25], LONG = [.3, .3, .9, .3, 1.5];      // when the lighthouse does, and for how long: his five notes, at the song's own pace (tools/pocket/music/fx.py)
/* Timmy's hand on a note, small and tidy, and Sweet's under it: a pixel to a dot, five high */
const TIDY = { B: ['110', '101', '110', '101', '110'], a: ['000', '011', '101', '101', '011'], c: ['00', '11', '10', '10', '11'], k: ['100', '101', '110', '101', '101'], t: ['010', '111', '010', '010', '011'], o: ['000', '111', '101', '101', '111'], m: ['00000', '11110', '10101', '10101', '10101'], r: ['00', '11', '10', '10', '10'], w: ['00000', '10101', '10101', '10101', '01010'], T: ['111', '010', '010', '010', '010'], S: ['011', '100', '010', '001', '110'], '.': ['0', '0', '0', '0', '1'], ' ': ['00', '00', '00', '00', '00'] };
/* the name of the game, seven high */
const BIG = { C: ['0111', '1000', '1000', '1000', '1000', '1000', '0111'], R: ['1110', '1001', '1001', '1110', '1100', '1010', '1001'], O: ['0110', '1001', '1001', '1001', '1001', '1001', '0110'], W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'], N: ['1001', '1101', '1101', '1011', '1011', '1001', '1001'], H: ['1001', '1001', '1001', '1111', '1001', '1001', '1001'], A: ['0110', '1001', '1001', '1111', '1001', '1001', '1001'], B: ['1110', '1001', '1001', '1110', '1001', '1001', '1110'] };

module.exports = () => {
  const { stage, say, see, TOP } = PLACES.finale.film.lend;
  const written = (k, font, l, x, y, z, s, c, o = 1) => { let at = x; for (const ch of l) { const rows = font[ch]; rows.forEach((r, q) => { for (let m = 0; m < r.length; m++) if (r[m] === '1') { let e = m; while (r[e + 1] === '1') e++; k.box(at + (m + (e - m + 1) / 2) * s, y - (q + .5) * s, z, (e - m + 1) * s / 2, s / 2, c, o); m = e; } }); at += (rows[0].length + 1) * s; } return at; }, wide = (font, l, s) => [...l].reduce((n, ch) => n + (font[ch][0].length + 1) * s, -s);

  const four = k => {
    const { w, E, V, X, Y, put, light, shade, box, walks, idle, ease, INDOORS, WARM } = k, { at, one, tim, glow, bit, sits, tail, chat } = stage(k);
    /* everybody but Gus, with an appointment, if you ask them */
    const HERE = [['pip', -78, 1], ['dot', -47, 0], ['fern', 74, 1], ['quill', 105, 0], ['marlo', 136, 1], ['nell', 167, 0], ['juno', 198, 1]];
    const DAY = { ...INDOORS, amb: [.32, .12, 0, 0], moon: [-.3, .7, .64, .34], moonC: [1.1, 1.05, 1, 1], vig: .36 };
    /* the front of the practice, by day. ajar: the front door's open */
    const room = (ajar, look) => {
      box(-44, 90, -160, 60, 40, [.6, .78, .9], 1); box(-150, 40, -165, 30, 46, [.6, .78, .9], 1); box(-52, 66, -150, 24, 40, [.62, .56, .72], 1); for (let q = 0; q < 24; q++) box(-52, 106 + q * .5, -150, 26 - q, .4, [.34, .36, .52], 1); for (const d of [-1, 1]) { box(-52 + d * 10, 84, -148, 4, 7, [.93, .9, .82], 1); box(-52 + d * 10, 84, -147, 3, 6, [.34, .4, .56], 1); }
      put('lobby', 0, 0, 0, 0); put('pdoor', ajar ? 3 : 0, -150, 0, ajar ? -42 : -46, ajar ? null : { sx: -1 }); if (ajar) light(-134, 50, 0, 90, .5, [1.1, 1.05, .9], .06); light(-44, 84, 10, 130, .55, [1.05, 1.05, 1], .05); light(20, 120, 70, 230, .6, WARM); light(130, 70, 80, 150, .35, WARM);
      sits(tail(w.time), -44, 32, -20); for (const [n, x, low] of HERE) { const y = low ? -6 : -3, z = low ? 26 : 16; put('r' + n, look ? 1 : 0, x, y, z, { bias: .05 }); shade(x, y, z, 15); }
    };
    const him = (a, n, x, left, y = 0, z = 34) => one('coatp', a, n, x, y, z, left), gus = (a, n, x, left) => one('gusf', a, n, x, -2, 32, left), ladder = x => { put('ladr', 0, x, -3, 22, { bias: .04 }); shade(x, -3, 22, 18); }, up = (a, n) => { put('gust', at('gust', a, n), 2, -3, 22, { bias: .05 }); shade(2, -3, 22, 18); };
    /* the bakery, with the day going. bell: how long since the door went */
    const bakery = bell => {
      box(86, 90, -160, 44, 44, [.93, .6, .5], 1); box(86, 70, -159, 44, 14, [.5, .36, .56], 1); put('harbor', 0, 60, 58, -150, { sx: .42, sy: .42, bias: -.05 }, 1); box(176, 44, -160, 26, 50, [.72, .46, .52], 1); box(176, 8, -158, 26, 12, [.42, .32, .46], 1); put('bakery', 0, 0, 0, 0);
      if (bell < 3 && !k.still) for (let q = 0; q < 2; q++) { const u = (bell * 1.6 + q / 2) % 1; for (const d of [-1, 1]) for (const e of [-1, 1]) box(160 + d * (8 + u * 7), 95 + e * 2 + (u - .5) * 2, 130, 1, 2.5, [1, .96, .74], (1 - u) * (1 - bell / 3)); }
      const f = 1 + (k.still ? 0 : .06 * Math.sin(w.time * 8) * Math.sin(w.time * 5)); light(-116, 48, 26, 120, 1 * f, [1.5, .86, .45], .1); light(-20, 118, 60, 180, .62, WARM, .03); light(90, 90, 30, 130, .5, [1.4, .9, .7], .04); light(170, 70, 40, 100, .4, WARM);
    }, SHUTTING = { ...INDOORS, amb: [.25, .11, 0, 0] }, TABLE = -15, plate = cup => { put('ebits', 1, TABLE - 5, 31, 4, { bias: .05 }); if (cup) put('ebits', 0, TABLE + 9, 31, 8, { bias: .06 }); };
    return {
      /* the waiting room: 0 to 5 */
      room(t, i) {
        room(i === 1 || i === 2, i > 0); const timx = -14;
        if (i < 3) { up(i === 2 && t < 2.4 ? 'talk' : 'fuss', i === 2 && t < 2.4 ? chat(t, .2, 2) : k.still ? 0 : Math.floor(t * 2.2) % 2); }
        else if (i === 3) { const s = Math.floor((t - .3) / .75); if (s < 0) up('talk', 1); else if (s < 3) up('down', s); else { ladder(2); gus('stand', idle(t, 1), 30, true); } }
        else { ladder(56); gus(i === 4 ? 'talk' : 'stand', i === 4 ? chat(t) : 0, 34, true); }
        if (i === 0) tim('up', 0, timx - 20, -9, 48);
        else if (i < 3) { him(i === 1 ? 'talk' : 'stand', i === 1 ? chat(t) : idle(t, 0), -143, false, 0, -8); tim('stand', idle(t, 2), timx - 20, -9, 48, true); }
        else { const p = i === 3 ? walks(-122, -28, 0, 3, t) : { x: -28 }; him(p.on ? 'walk' : i === 3 || i === 5 ? 'sorry' : 'stand', p.on ? p.f : i === 3 ? chat(t, 3, 5) : i === 5 ? chat(t, .3, 2.4) : 0, p.x, false, -6, 40); }
        const c = [[lerp(40, 6, ease(.2, 3.4, t)), lerp(66, 72, ease(.2, 3.4, t)), lerp(196, 162, ease(.2, 3.4, t))], [-132, 52, lerp(128, 116, ease(0, 2, t))], [4, 86, 112], [lerp(-26, -2, ease(.4, 3, t)), 62, 156], [20, 54, 112], [-12, 52, lerp(116, 104, ease(0, 2, t))]][i];
        return { who: [6, -132, 6, lerp(-20, 0, ease(1, 3, t)), 28, -20][i], cam: c, env: DAY };
      },
      /* and the clock, near to: 6 and 7. Its pendulum goes the way the time does, a second to a side */
      clock(t, i) {
        const go = t - 1.7, arm = Math.min(12, 82 - E.vw / 2); if (i === 7 && t > 4.6) { room(false, true); ladder(56); gus('ooh', 0, 38, true); him('listen', !k.still && t % 2.6 > 2 ? 1 : 0, 4, false, -6, 40); tim('stand', idle(t, 1), -34, -9, 48); return { who: 10, cam: [12, lerp(62, 66, ease(4.6, 7, t)), lerp(132, 172, ease(4.6, 7.2, t))], env: DAY }; }
        box(V.x, 0, -60, E.vw, E.vh, [.33, .55, .42], 1); for (let x = -6; x < 7; x++) { box(x * 30 + 8, 0, -59, 6, E.vh, [.4, .62, .45], 1); for (let y = -4; y < 5; y++) box(x * 30 - 7, y * 26 + (x & 1) * 13, -58, 1.5, 1.5, [.62, .76, .55], 1); } E.fx(1, X(0) + 7, Y(-8), -50, 62, 120, 0, 0, [.08, .16, .16], .5, false);
        const n = i === 6 ? t < .7 ? at('bclock', 'shut') : t < 1 ? at('bclock', 'open') : t < 1.9 ? at('bclock', 'open', 1) : at('bclock', 'peg') : t < .9 ? at('bclock', 'finger') : go < 0 ? at('bclock', 'finger', 1) : at('bclock', 'swing', k.still ? 2 : Math.floor(go * 4) % 8);
        put('bclock', n, 0, 0, 0); light(-40, 80, 150, 260, .95, [1.15, 1.08, .95], .02); light(60, -30, 160, 200, .5, WARM); return { who: i ? 8 : 0, cam: i === 6 ? [arm, lerp(-4, -24, ease(0, 2, t)), lerp(170, 126, ease(0, 2, t))] : [lerp(arm, 4, ease(1.7, 3, t)), lerp(-26, -2, ease(1.7, 3.4, t)), lerp(118, 188, ease(1.7, 3.4, t))], env: DAY };
      },
      /* Maggie's: 8 to 13 */
      bake(t, i) {
        bakery(i === 8 ? t > 3.9 ? t - 3.9 : 9 : i === 9 ? t : 9); const seat = -45, cutting = !k.still && t % 3 < 2.2 ? Math.floor(t * 5) % 3 : 0;
        if (i < 11) { one('maggieb', i === 9 && t < 1 || i === 8 && t > 3.9 ? 'still' : 'slice', i === 9 && t < 1 || i === 8 && t > 3.9 ? 0 : cutting, 84, -2, 20); if (i > 8) him('stand', idle(t, 0), i === 10 ? lerp(170, 164, ease(0, .6, t)) : 170, true, -2, 8); if (i === 9) him('talk', chat(t, .3, 1.8), 170, true, -2, 8.5); }
        else {
          const cup = i === 13 && t > 2.7, on = i === 13 && t > 4.5; one('coatp', on ? 'alone' : i === 12 ? 'sittalk' : 'sit', i === 12 ? chat(t, .3, 3.4) : on ? 0 : idle(t, 1), seat, 1, 6); plate(cup);
          const M = i === 11 ? ['ask', chat(t)] : i === 12 ? ['think', t > 2.6 ? 1 : 0] : t < 1.2 ? ['think', 0] : t < 2.1 ? ['cup', 0] : t < 2.8 ? ['cup', 1] : t < 4.2 ? ['dust', k.still ? 0 : Math.floor(t * 5) % 2] : ['think', 1]; if (M[0] === 'think' && M[1] && i === 13) one('maggie', 'wait', 0, 24, -3, 24, true); else one('maggiec', M[0], M[1], 24, -3, 24, true);
          if (on) put('sweets', at('sweets', t > 5.3 ? 'up' : 'stand', 0), TABLE + 9, 39 + (k.still ? 0 : 9 * Math.exp(-(t - 4.5) * 5)), 30, { sx: .46, sy: .46, bias: .1 });
        }
        const c = [[lerp(84, -30, ease(1, 3.4, t)), 52, lerp(148, 124, ease(1, 3.4, t))], [148, 54, 132], [lerp(140, 104, ease(0, 1, t)), 54, 134], [-16, 52, lerp(136, 122, ease(0, 2, t))], [-26, 50, 108], [-14, 50, lerp(116, 100, ease(1, 4, t))]][i - 8];
        if (i === 8 && t > 3.9) return { who: 160, cam: [150, 60, 140], env: SHUTTING }; return { who: [lerp(84, -36, ease(1, 3.4, t)), 164, lerp(158, 92, ease(0, 1, t)), -14, -34, -16][i - 8], cam: c, env: SHUTTING };
      },
    };
  };

  const five = k => {
    const { w, E, V, X, Y, put, light, shade, box, walks, idle, ease, rnd, sky, stars, falling, lamp, NIGHT, INDOORS, WARM, MOON } = k, { at, one, tim, glow, bit, sits, tail, lobby, chat } = stage(k), M = require('./atlas.js').mat;
    const wall = () => { box(V.x, V.y, -90, E.vw, E.vh, [.17, .11, .22], 1); for (let x = -8; x < 9; x++) box(x * 22 + 3, V.y, -89, .6, E.vh, [.12, .07, .17], 1); };
    const SEA = [[M.WATER, M.ASPH]];
    /* the whole street, down to the water, and who lives on it: [which picture, where, its windows: x, y, half as wide, half as high] */
    const ROW = [[0, -262, [[-22, 62, 7, 9], [22, 62, 7, 9], [-12, 32, 24, 16]]], [1, -166, [[-18, 76, 7, 9], [18, 76, 7, 9], [-10, 33, 19, 17]]], [2, 172, [[0, 48, 50, 36]]]], HX = 296;
    /* on: how lit each is. bakery, clock shop, glasshouse, ferry, attic */
    const row = on => {
      const s = sky(), g = [[M.LEAF, { winter: M.SNOW, spring: 81, summer: 92, fall: 88 }[s.n]]], snow = s.n === 'winter', dark = [.1, .08, .2], lit = [1, .78, .44]; if (s.clear) stars(.9); else stars(.35); put('harbor', 0, 60, 60, -300, { bias: -.1 }, .5); lamp(236, 145, .5, .8);
      const sea = 470; for (const x of [160, 480]) put('sea', k.still ? 0 : Math.floor(w.time * 2.4) % 4, sea + x - 100, 14, -120, { map: SEA });
      { const o = on[3], b = k.still ? 0 : Math.round(Math.sin(w.time * 1.1) * 1.4); put('ferry', 0, sea + 30, -6 + b, -100, { sx: .8, sy: .8 }); if (o > .02) { light(sea - 12, 52 + b, -60, 60, .9 * o, WARM, .25 * o); light(sea + 8, 28 + b, -60, 70, .9 * o, WARM, .3 * o); E.fx(1, X(sea + 6), Y(-2), -60, 60, 8, 0, 0, C.gold, .3 * o, true); } else box(sea + 30, 40, -90, 130, 70, [.04, .03, .1], .45); }
      for (const [n, x, wins] of ROW) { const o = on[n]; for (const [dx, y, a, b] of wins) { box(x + dx, y, -34, a + 1, b + 1, lit.map((c, q) => lerp(dark[q], c, o)), 1); if (o > .3 && n < 2 && a < 10) for (const d of [-1, 1]) box(x + dx + d * (a - 1.5), y, -33, 1.5, b, [.8, .42, .38], o); if (o > .02) { E.fx(1, X(x + dx), Y(y), 20, a * 2.2 + 8, b * 1.8 + 8, 0, 0, C.gold, .26 * o, true); light(x + dx, y - 6, 40, 50 + a, .75 * o, WARM, .1 * o); } } put('row', n, x, 0, 0, { map: snow ? null : g }); }
      { const o = on[4]; for (const d of [-1, 1]) box(HX + d * 30, d < 0 ? 52 : 128, -40, 13, 18, dark, 1); for (const y of [162, 113]) box(HX - 2, y, -30, 8, 8, dark, 1); box(HX, TOP + 1, -30, 16, 24, lit.map((c, q) => lerp(dark[q], c, o)), 1); if (o > .02) { for (const d of [-1, 1]) box(HX + d * 13.5, TOP, -28, 2, 24, [.82, .42, .36], o); box(HX - 2, TOP - 8, -27, 3, 7, [.3, .18, .26], o); box(HX - 2, TOP + 1, -27, 3.5, 3, [.3, .18, .26], o); E.fx(1, X(HX), Y(TOP), 30, 38, 40, 0, 0, C.gold, .32 * o, true); light(HX, TOP, 46, 116, .95 * o, WARM, .16 * o); } box(HX + 24, 86, -30, 15, 9, dark, 1); put('house', 0, HX, 0, -2, { map: snow ? null : g }); if (snow) put('housesnow', 0, HX, 0, -1); put('hdoor', 0, HX + 24, 0, -4); }
      box(-41, 55, -40, 31, 24, [.9, .62, .38], 1); box(-41, 44, -38, 31, 12, [.55, .32, .28], 1); E.fx(1, X(-41), Y(56), 30, 48, 34, 0, 0, C.gold, .18, true); light(-41, 52, 52, 110, .66, WARM, .1); light(78, 64, 46, 64, .5, WARM, .3); put('prac', 0, 0, 0, 0, { map: snow ? null : g }); if (snow) put('pracsnow', 0, 0, 0, 1); put('pdoor', 0, 46, 0, -2);
      for (const x of [-480, 0, 480]) put('cobbles', 0, x, -14, 20, { map: s.rain > .15 ? [[M.STONE, M.ASPH]] : null }); if (E.vh > 230) box(V.x, -146, 30, E.vw, 100, [.07, .045, .1], 1); for (const x of [-114, 112, 384]) { put('bits', 5, x, 0, 40); light(x, 83, 56, 112, .6, WARM, .26); } light(-60, 150, 160, 340, .3, MOON); light(300, 150, 160, 340, .3, MOON); falling(s);
    };
    /* Gumwood, well again. up: how lit the lane is, once there's a lantern in it; out: how far everybody has come out of doors */
    const HOMES = [[-140, 'gkinglet', 'gingi'], [-108, 'gtrepling', 'trep'], [-77, 'gpebble', 'calculus'], [-46, 'gfusling', 'fuso'], [76, 'gtrepling', 'trep'], [104, 'gtanling', 'tanny'], [134, 'gkinglet', 'gingi'], [162, 'gtrepling', 'trep'], [-124, 'gtanling', 'tanny'], [-92, 'gkinglet', 'gingi'], [-61, 'gtrepling', 'trep'], [90, 'gkinglet', 'gingi'], [119, 'gfusling', 'fuso'], [148, 'gtanling', 'tanny']];
    const lane = (up, out) => {
      const o = { map: LOOK.HEALED }; put('far', 0, 0, 34, -560, o, .35); put('village', 0, -26, 0, -70, o, .8); for (const [n, [x, y]] of [[-122, 30], [-84, 38], [32, 36], [72, 30], [110, 40]].entries()) if (out > n * .12) { const a = clamp((out - n * .12) * 3, 0, 1); E.fx(1, X(x, .85), Y(y, .85), -40, 22, 26, 0, 0, C.gold, .34 * a, true); light(x, y, -20, 60, .7 * a, WARM, .08 * a); } put('ground', 0, 0, 0, 0, o); if (E.vh > 180) box(V.x, -170, 40, E.vw, 100, [.05, .03, .08], 1);
      if (out > 0) HOMES.forEach(([x, n, id], q) => { const a = clamp(out * 2.4 - rnd(q) * 1.2, 0, 1), back = q > 7; if (a > 0) { const y = back ? 14 : 1, z = back ? -14 : 8; put(n, 0, x, y + (k.still ? 0 : Math.max(0, Math.sin(w.time * 2.2 + q * 2)) * 1.2), z, { map: id === 'gingi' ? null : LOOK.of(id).map, show: a, sx: (x < 10 ? 1 : -1) * (back ? .9 : 1), sy: back ? .9 : 1, bias: .02 + .1 * up }); shade(x, y, z, 9 * a); } });
      return { ...NIGHT, amb: [.13 + .09 * up, .06, 0, 0], moon: [.35, .72, -.6, .2 + .05 * up], moonC: [.7, .85, 1.3, 1], fog: [-60, 520, 1, 0], fogC: [.09 + .05 * up, .07 + .03 * up, .16, 1], bg0: [.06, .04, .11], bg1: [.06, .04, .11], bloom: .74 };
    }, L = 12, lantern = (n, on) => { put('glantern', n, L, -2, 14, { bias: .04 }); shade(L - 19, -2, 14, 12); if (on) { const f = 1 + (k.still ? 0 : .04 * Math.sin(w.time * 9)); E.fx(1, X(L + 8), Y(69), 60, 46 * on, 46 * on, 0, 0, C.gold, .42 * on, true); light(L + 8, 70, 50, 190 * on, 1.15 * on * f, WARM, .2 * on); light(L + 8, 24, 90, 150, .5 * on * f, WARM); } }, stool = (a, n) => { put('stool', at('stool', a, n), L + 36, -8, 34, { bias: .08, sx: -1 }); shade(L + 36, -8, 34, 12); };
    const water = y => { const f = k.still ? 0 : Math.floor(w.time * 2.4) % 4; for (let q = -2; q < 3; q++) { put('sea', (f + 1) % 4, q * 320 + 60, y, -200, { map: SEA, bias: -.14 }, .5); put('sea', f, q * 320 - (k.still ? 0 : w.time * 8 % 320), y - 18, 20, { map: SEA }); } box(V.x, y - 170, 60, E.vw, 140, [.055, .05, .14], 1); };
    const name = (o, y) => { const s = Math.min(4.6, E.vw / 38), step = s * 8.6; for (const [n, l] of ['CROWN', 'HARBOR'].entries()) { const x = V.x - wide(BIG, l, s) / 2 - (E.vh > E.vw && E.vh < E.vw * 1.9 ? E.vw * .09 : 0) /* clear of the buttons on the smallest phone */, yy = y - n * step; for (const [dx, dy] of [[-1.5, 0], [1.5, 0], [0, 1.5], [0, -1.5], [0, -3.5]]) written(k, BIG, l, x + dx, yy + dy, 880, s, [.17, .08, .16], o); written(k, BIG, l, x, yy - 1.5, 890, s, n ? [.93, .57, .22] : [.79, .65, .72], o); written(k, BIG, l, x, yy, 895, s, n ? [1, .85, .47] : [1, .97, .89], o); } };
    const NIGHTLY = { ...INDOORS, amb: [.17, .09, 0, 0] };
    return {
      /* what's in the band: 0 */
      hook(t) {
        wall(); const lift = ease(1.1, 1.5, t), turn = clamp((t - 2.1) / .4, 0, 1), sx = turn > 0 && turn < 1 ? Math.max(.12, Math.abs(1 - 2 * turn)) : 1, bob = k.still ? 0 : Math.sin(w.time * 1.4) * .6;
        if (lift < .3) { box(0, 52, -40, 24, 5, [.42, .25, .24], 1); box(0, 56, -39, 24, .6, [.62, .4, .32], 1); put('band', 0, 0, 14, 0); light(0, -10, 60, 80, .5, WARM, .2); } else put('band', turn < .5 ? 1 : 2, 0, 6 + bob - 40 * (1 - lift), 40, { sx }); light(-40, 80, 130, 220, .95, WARM, .02); light(40, 10, 120, 130, .3, MOON); return { who: 0, cam: [0, lerp(4, 32, ease(1.1, 1.7, t)), lerp(132, 150, ease(1.1, 1.7, t))], env: NIGHTLY };
      },
      /* and who did it: 1 */
      pin(t) { wall(); put('spin', t < .5 ? 3 : t < 3 ? k.still ? 1 : [1, 0][chat(t, .5, 2.6)] : 2, 0, 0, 0); light(-50, 70, 130, 200, 1, WARM, .02); light(50, 10, 130, 140, .3, MOON); return { who: 0, cam: [0, -2, lerp(122, 112, ease(0, 2, t))], env: NIGHTLY }; },
      /* the door of the back room: 2 */
      back(t) {
        box(150, 40, -160, 18, 42, [.86, .56, .32], 1); put('oper', 0, 0, 0, 0); light(142, 50, -30, 70, .9, WARM, .06); light(100, 110, 60, 170, .7, WARM, .03); light(40, 40, 80, 120, .3, WARM); const hunt = t < 1.2; one('abeg', hunt ? 'hunt' : t > 3.4 ? 'glad' : 'talk', hunt ? k.still ? 0 : Math.floor(t * 3) % 2 : t > 3.4 ? 0 : chat(t, 1.3, 3), 126, -2, 14, true); tim('stand', idle(t, 0), 74, -8, 40); glow(74, -8, false, .7);
        return { who: 116, cam: [108, 54, lerp(134, 118, ease(0, 2, t))], env: NIGHTLY };
      },
      /* and somebody staying in: 3 */
      desk(t) { lobby(); /* it goes, now: five to eight */ box(28, 106, 40, 6, 6, [.83, .74, .56], 1); box(28, 108, 41, .5, 3, PEN, 1); box(25.5, 105, 41, 2.5, .5, PEN, 1); put('ebits', 3, -95, 52, -22, { bias: .02 }); one('rosain', 'talk', chat(t, .3, 3), -52, -2, 20); tim(t > 2.4 ? 'glad' : 'up', 0, 2, -8, 32, true); glow(2, -8, true, .8); sits(tail(t), -44, 32, -20); light(-80, 70, 50, 100, .5, WARM); return { who: -34, cam: [-38, 54, lerp(138, 122, ease(0, 2, t))], env: INDOORS }; },
      /* 4 */
      street(t) {
        const on = AT.map(a => ease(a, a + .22, t)), x = lerp(-236, 440, ease(.2, 4, t)), up = ease(3.9, 5, t); row(on); return { who: lerp(x, HX, up), cam: [lerp(x, HX + 10, up), lerp(70, 130, up), lerp(186, 286, up)], env: NIGHT };
      },
      /* the top of the lighthouse, inside the glass: 5 */
      top(t) {
        stars(.9); put('harbor', 0, 96, 34, -300, { bias: -.1, sx: .7, sy: .7 }, .5); { const f = k.still ? 0 : Math.floor(w.time * 2.4) % 4; for (let q = -2; q < 3; q++) put('sea', f, q * 320 + 60, 18, -200, { map: SEA, bias: -.14 }, .5); }
        /* the lamp, behind him: brass, and glass as tall as he is */
        for (let q = 0; q < 46; q++) { const a = 14 + 5 * Math.sin(q / 45 * Math.PI); box(-52, 40 + q, -30, a, .5, q % 9 < 1 ? [.55, .34, .24] : [.98, .86, .56], 1); } box(-52, 37, -29, 18, 3, [.8, .52, .28], 1); box(-52, 40, -28, 18, .5, [1, .86, .5], 1); box(-52, 88, -29, 18, 3, [.8, .52, .28], 1); box(-52, 95, -29, 11, 4, [.62, .36, .24], 1); box(-52, 17, -29, 9, 17, [.4, .24, .24], 1); const p = k.still ? .8 : .6 + .4 * Math.sin(w.time * .8); E.fx(1, X(-52), Y(64), -20, 60, 56, 0, 0, C.gold, .4 * p, true); light(-52, 64, 30, 150, .95 * p, WARM, .2);
        for (const x of [-92, -10, 40, 90]) { box(x, 70, -26, 2, 70, [.2, .16, .28], 1); box(x - 1, 70, -25, .5, 70, [.42, .36, .56], 1); } for (const y of [18, 124]) { box(0, y, -24, 240, 2, [.2, .16, .28], 1); box(0, y + 1.5, -23, 240, .5, [.42, .36, .56], 1); }
        box(0, -62, -5, 260, 60, [.24, .14, .2], 1); box(0, -3, -4, 260, 2, [.5, .32, .27], 1); for (let x = -120; x < 130; x += 24) box(x, -30, -3, .5, 26, [.17, .1, .16], 1); const write = t < 4.6 && !k.still; put('mwrite', t > 4.8 ? 5 : write ? t % 1.4 < .9 ? Math.floor(t * 5) % 3 : 3 + Math.floor(t * 4) % 2 : 0, 14, -6, 20, { bias: .05 }); shade(16, -6, 20, 24); light(40, 80, 80, 100, .5, WARM, .03); return { who: 18, cam: [12, 52, lerp(140, 122, ease(0, 3, t))], env: { ...NIGHT, amb: [.2, .1, 0, 0] } };
      },
      /* and from over the water: 6. Five times, in time with the tune */
      blink(t) {
        const s = 1.1, x = -166 + 176 * s, y = 85 * s - 4; let on = 0; for (let q = 0; q < 5; q++) { const u = t - .5 - BLINKED[q], d = LONG[q]; if (u > 0 && u < d) on = Math.max(on, Math.min(1, u * 16) * Math.min(1, (d - u) * 8)); } if (k.still) on = 1; stars(1); put('harbor', 0, -166, -4, -300, { sx: s, sy: s, bias: -.06 }, 1); water(-16);
        light(x, y, -270, 90 + 130 * on, .3 + .9 * on, C.warm, .1 + .7 * on); if (on > .02) { E.fx(1, X(x), Y(y), -250, 34, 30, 0, 0, C.gold, .8 * on, true); for (const d of [-1, 1]) for (const [n, h, a] of [[1, 15, .2], [.7, 10, .26], [.42, 6, .34]]) E.fx(1, X(x + d * 92 * n), Y(y), -255, 100 * n, h, 0, 0, C.gold, a * on, true); E.fx(1, X(x), Y(-20), 40, 30, 26, 0, 0, C.gold, .4 * on, true); } falling(sky(), -50);
        return { who: x - 6, cam: [lerp(-20, 6, ease(0, 4, t)), 52, lerp(196, 180, ease(0, 4, t))], env: NIGHT };
      },
      /* the lantern: 7 to 9 */
      lane(t, i) {
        const lit = i === 9 ? ease(1, 1.25, t) : 0, out = i === 9 ? ease(1.5, 4, t) : 0, env = lane(lit, out); lantern(lit > .5 ? 2 : i === 7 && t < 3 ? 1 : 0, lit);
        if (i === 7) { stool(t < 3 ? 'tie' : 'talk', t < 3 ? k.still ? 0 : Math.floor(t * 4) % 2 : chat(t, 3, 5.4)); const p = walks(-86, -34, .2, 1.9, t); tim(p.on ? 'walk' : 'stand', p.on ? p.f : idle(t, 0), p.x, -10, 40); glow(p.x, -10, false, .9); }
        else { const near = i === 9 ? 1 - ease(1.1, 1.5, t) : 1, burn = i === 8 ? t > .3 : t < 1.2; stool(i === 9 && t > .3 ? 'up' : 'stand', i === 9 ? k.still ? 0 : Math.floor(t * 3) % 2 : idle(t, 1)); const x = i === 9 ? lerp(-14, -6, ease(0, .5, t)) : -14; if (near > .1 && burn || i === 8) { put('tlampe', at('tlampe', 'match', i === 8 ? 1 - chat(t, .3, 3.4) : 0), x, -10, 40, { bias: .07 }); shade(x, -10, 40, 14); if (burn) { put('ebits', 4, x + 22, 25, 60, { bias: .1 }); E.fx(1, X(x + 30), Y(34), 64, 14, 14, 0, 0, C.gold, .5, true); light(x + 30, 36, 70, 60, .7, WARM, .1); } } else tim('glad', 0, x, -10, 40); glow(x, -10, false, .7 * (1 - lit)); }
        return { who: i === 9 ? 6 : 8, cam: i === 7 ? [10, 46, lerp(150, 128, ease(0, 2.4, t))] : i === 8 ? [10, 42, 112] : [lerp(12, 4, ease(1.4, 4, t)), lerp(44, 58, ease(1.4, 4, t)), lerp(112, 198, ease(1.4, 4, t))], env };
      },
      /* the note, what it says, and then all of it: 10 */
      post(t) {
        const CUT = 3.2, END = 7;
        if (t < CUT && !k.still) { const env = lane(1, 1), go = walks(-32, 150, 1.4, 4.6, t); lantern(t > .7 ? 3 : 2, 1); if (t < 1.1) { put('tlampe', at('tlampe', 'pin', t < .7 ? Math.floor(t * 6) % 2 : 0), -34, -10, 40, { bias: .07 }); shade(-34, -10, 40, 14); } else tim(go.on ? 'walk' : 'stand', go.on ? go.f : 0, go.x, -10, 40); return { who: -8, cam: [4, 40, lerp(118, 108, ease(0, 2, t))], env }; }
        if (t < END) { box(V.x, V.y, 80, E.vw, E.vh, [.1, .06, .13], 1); E.fx(1, X(60), Y(70), 81, 120, 110, 0, 0, C.gold, .3, true); for (const [x, y, r] of [[-62, 38, 5], [-74, -8, 4], [70, 8, 6], [58, -44, 4], [-54, -50, 5]]) E.fx(1, X(x), Y(y), 82, r * 2, r * 2, 0, 0, C.gold, .5, true); put('gnote', 0, 0, 0, 130); light(40, 80, 250, 220, .95, WARM, .02); written(k, TIDY, 'Back tomorrow.', -Math.round(wide(TIDY, 'Back tomorrow.', 1) / 2), 9, 240, 1, PEN); written(k, TIDY, 'T.', 17, -1, 240, 1, PEN); written(k, TIDY, 'S.', 19, -10, 240, 1, ROPE); return { who: 0, cam: [0, 0, lerp(88, 74, ease(CUT, END, t))], env: { ...NIGHT, amb: [.24, .1, 0, 0] } }; }
        row([1, 1, 1, 1, 1]); name(ease(END + .5, END + 1, t), 247); return { who: null, cam: [k.still ? 20 : lerp(-190, 24, ease(END, END + 4.4, t)), 126, 262], env: NIGHT };
      },
    };
  };

  return [{
    id: 'home4', song: 'homeward', heard: { room: 'funny', clock: 'story', bake: 'again' }, air: { room: 'practice', clock: 'practice', bake: null }, turns: { room: ON, clock: ON, bake: ON }, wide: { room: 236, clock: 236, bake: 236 }, sets: four,
    beats: [
      see('room', 4000, 'The waiting room, full of people pretending to have appointments. Gus is up a stepladder at the clock, which says ten past four. He has a feather.', { still: 1 }),
      say('room', 'Dr. Linwood', 'There’s nothing wrong with it.', 'He’s in the doorway, with Sweet in his top pocket.', { fx: [[.1, 'door']] }),
      say('room', 'Gus', 'I sang to it.', '', { still: 1 }),
      say('room', 'Dr. Linwood', 'I stopped it. The day I locked the door.', 'Gus comes down the ladder, one step at a time.', { ms: 4600, still: 3.4, fx: [.3, 1.05, 1.8, 2.55].map(s => [s, 'step']) }),
      say('room', 'Gus', 'I said sorry to it.'),
      say('room', 'Dr. Linwood', 'That should have been me.'),
      say('clock', 'Gus', 'I saw that peg. I thought you had a reason.', 'He opens the glass, reaches in behind, and pulls out a wooden peg.', { ms: 4200, still: 2.6, fx: [[.7, 'lock'], [1.9, 'pick']] }),
      see('clock', 7600, 'He puts one finger on the pendulum, and lets it go. It ticks. Everybody listens to it, all of them, as if it were a very good song.', { still: 6.6, fx: [[1.7, 'ticked']] }),
      see('bake', 4900, 'The bakery, just before closing. An old woman with flour to the elbows has her back to the door. By the oven there are two chairs. One has a cushion on it, and nobody has sat on that cushion for eleven years.', { still: 3.4, fx: [[3.8, 'door'], [4, 'shopbell']] }),
      say('bake', 'Dr. Linwood', 'I’m late, Maggie.', 'The bell over the door is still going.', { still: 1 }),
      say('bake', 'Maggie', 'You’re thin. Sit down.', 'She hasn’t turned around. She’s already cutting the bread.'),
      say('bake', 'Maggie', 'And who’s this?', 'He’s in the seat by the oven, with his coat still on. She’s looking at his top pocket.'),
      say('bake', 'Dr. Linwood', 'This is Sweet. I should have said so years ago.'),
      see('bake', 6400, 'Maggie thinks about it. Then she turns an eggcup upside down beside his plate, and dusts it off, for a seat.', { still: 6, fx: [[2.7, 'land'], [4.6, 'friend']] }),
    ],
  }, {
    id: 'home5', song: 'homeward', heard: { hook: 'story', pin: 'funny', back: 'funny', desk: 'story', street: null, top: null, blink: null, lane: null, post: null }, air: { hook: 'practice', pin: 'practice', back: 'practice', desk: 'practice', street: null, top: null, blink: null, lane: 'gumwood', post: 'gumwood' }, turns: { hook: ON, pin: ON, back: ON, desk: ON, street: ON, top: ON, blink: ON, lane: LANE, post: LANE }, wide: { back: 236, desk: 236, street: 700, lane: 186 }, sets: five,
    beats: [
      see('hook', 4700, 'The headlamp on its hook. Timmy takes it down, and turns it over. A.L., in the band. And beside it, very new and rather wobbly, a tiny S. and a T.', { still: 4, fx: [[1.2, 'pick'], [2.2, 'page']] }),
      say('pin', 'Sweet', 'It was like that when I got here.', 'Sweet is on the desk, holding a pin behind its back.', { ms: 3700, still: 3.4 }),
      say('back', 'Dr. Linwood', 'Mine was crooked, too.', 'He’s in the doorway of the back room, with his glasses on his head, looking for his glasses.', { ms: 3500, still: 1.6 }),
      say('desk', 'Rosa', 'Off you go, Doctor. We’ll leave a light on.', 'She isn’t putting her coat on.'),
      see('street', 5900, 'The street from the very first evening. The same street, the same tune. The windows light, one after another, all the way down to the water: the bakery, the clock shop, the glasshouse, the ferry, the attic with its curtains open.', { still: 5.8, fx: AT.map(s => [s, 'light']) }),
      say('top', 'Marlo', '“Weather, clear. One small light, going down. Keeper, waiting up.”', 'The top of the lighthouse. He’s writing it down.', { ms: 5600 }),
      see('blink', 4200, 'The lighthouse blinks. Five times, in time with the tune.', { still: .7, fx: [[.5, 'blinked']] }),
      say('lane', 'Sweet', 'I left it dark, so he’d notice.', 'Gumwood. The lantern nobody lights. Sweet is on a stool beside it, tying the ribbon again. The wick is new.', { ms: 5400, still: 3.4 }),
      say('lane', 'Timmy', 'He noticed. Want to light it?', 'He holds out a match.', { still: 1 }),
      see('lane', 5200, 'It lights. All along the lane, doors open. There are a great many small people out there, and nobody is running.', { still: 5, fx: [[1, 'light'], [1.6, 'door'], [2, 'door'], [2.5, 'door']] }),
      see('post', 11800, 'Timmy pins a small, tidy note to the post, low down, and goes on along the path. The picture stays with the note. “Back tomorrow. T.” Under it there’s a tiny S. Then the name of the game, and every window lit.', { still: 11, fx: [[.7, 'tap'], [1.6, 'step'], [2, 'step'], [2.4, 'step'], [2.8, 'step']] }),
    ],
  }];
};
