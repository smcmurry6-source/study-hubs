/* What the harbor fund has done for the town, drawn by the yard (yard.js draw) once the second script is here. y: the yard's own ways to draw, { P, put, tree(i, kind), bush, boat, ground, sky, post(at): a lamp post, and where its light is }; done: the ones that are, by data/fund.js's ids */
'use strict';
const { PI, C } = require('./kit.js'), M = require('./atlas.js').mat, { TOWN } = require('../data/fund.js'), THINGS = require('../data/things.js');
/* what each looks like on its card (ui/fund.js): its sprite, and the colors a tree is lent */
const PIC = { lamps: 'lamp2', boats: 'boat', stall: 'd_cakes', trees: 'oak', benches: 'd_bench', telescope: 'd_telescope', play: 'd_slide', lens: 'lighth', fountain: 'd_fountain', gift: 'fence' };
const pic = (W, k) => W.still(PIC[k], 0, { amb: .36, map: k === 'trees' ? [[M.LEAF, 83], [M.TUFT, 82]] : null, tag: ':fund' });
function town(w, { P, put, tree, bush, boat, ground, sky, post }, done) {
  const { E, calm } = w, t = w.time;
  for (const k of done) if (TOWN[k]) TOWN[k].put.forEach(([n, x, z, f = 0, low = 0], i) => {
    if (n === 'lamp2') { const q = post([x, z], i + 7), p = P(x, ground(z).y, z), o = sky.lamp; if (o > .05) { E.fx(1, p[0], p[1], p[2] + 9, 52, 25, 0, 0, C.warm, .42 * o, true); E.fx(1, q[0], q[1], q[2] + 12, 15, 15, 0, 0, C.warm, .6 * o, true); } return; }      // its glow is painted: there are only so many real lights, and the rooms need them
    if (n === 'bush') return bush(x, z, i); if (n === 'boat') return boat('fish', x, z, i + 1);
    const g = ground(z), y = g.y - low, near = z > 224 ? g.near : 7.5; if (n === 'tree') { const a = tree(i + 30, f); return put(a.n, x, z, a.frame, { map: a.map }, y); } if (!E.on(n)) return;
    const { move, lamp } = THINGS[n.slice(2)]; put(n, x, z, move && !calm ? Math.floor(t * move[1] + i) % move[0] : 0, { sx: f ? -1 : 1, bias: .06 }, y, near); const p = P(x, y, z); if (!low) E.shadow(p[0], p[1], p[2] + near, 10);
    if (lamp && sky.lamp > .2) { const q = P(x, y + lamp[0], z); E.light(q[0], q[1], q[2] + near + 6, lamp[1], lamp[2] * sky.lamp * 1.4, lamp[3], lamp[4] * sky.lamp); }
  });
  // two beams, going round. It's as high up as the lamp in the lighthouse (yard.js)
  if (done.includes('lens') && sky.lamp > .3) { const q = P(-20, 51, 554), a = calm ? .5 : t * .4; for (const b of [a, a + PI]) { const c = Math.cos(b), d = Math.sin(b) * .4; E.fx(1, q[0] + c * 62, q[1] + d * 62, q[2] + 20 + d * 90, 70 * Math.hypot(c, d), 10, Math.atan2(d, c), 0, C.warm, .7 * sky.lamp, true); } }
}
module.exports = { town, pic };
