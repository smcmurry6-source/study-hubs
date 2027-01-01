/* Past Depth 6 (docs/boards/game/FINALE.md): one picture to a region, with no words, from the forty years Dr. Linwood and Sweet went down together. It's there the first time Timmy comes to a quiet stop that deep, and never again:
   main.js quiet() marks it as it's shown, and he only has to blink. The art is on the region's own sheet (tools/pocket/bake/quiet.glsl), what's below about each is in regions/<id>-quiet.js, and each region's script wraps its place in this, so nobody downloads one they can't come to.
     key      its picture      fps, order  which frame, and how fast. With motion reduced it's the first of them, still
     x, y     where it stands  light       [x, y, z, how far, how strong, color, halo], from where it stands: the first flickers
     z        how near, if something of the place grows in front of it
     say      what a screen reader is told is there: what's to be seen, and nothing about what it means
     more     what moves by itself: more(E, X, Y, t), from where it stands. Not with motion reduced, when t is 0 */
'use strict';
const { clamp } = require('./kit.js'), DIM = .42;
module.exports = (make, Q) => w => {
  const p = make(w), { draw, env, reset } = p; let on = false, since = 0;
  p.draw = o => {
    if (!on) return draw(o); const E = w.E, { light, spr } = E, near = o.X(Q.x), y0 = Q.y || 0, t = w.calm ? 0 : w.time - since; /* its own light is most of what there is, and nobody stands about in front of it */
    E.light = (x, y, z, r, k, c, h) => light(x, y, z, r, k * .3, c, h * .4); E.spr = (n, f, x, y, z, o) => { if (!/[a-z](A|B)$/.test(n) || Math.abs(x - near) > 105) spr(n, f, x, y, z, o); }; let well; try { well = draw(o); } finally { Object.assign(E, { light, spr }); }
    const X = x => o.X(Q.x + x), Y = y => o.Y(y0 + y), of = Q.order, k = w.calm ? 0 : Math.floor(t * (Q.fps || 0)), n = of ? of[k % of.length] : k % E.SPR[Q.key].f.length;
    E.spr(Q.key, n, X(0), Y(0), Q.z || 34, { bias: .04 }); E.shadow(X(0), Y(-2), 30, 60); Q.light.forEach(([x, y, z, r, a, c, h], i) => E.light(X(x), Y(y), z, r, a * (i ? 1 : o.fl(40)), c, h)); if (Q.more && !w.calm) Q.more(E, X, Y, t); return well;
  };
  /* everything else is further off, while it's there */
  p.env = (e, ...more) => { const v = env ? env(e, ...more) : e, dim = a => a.map(n => n * DIM); return on ? { ...v, amb: [v.amb[0] * .8, v.amb[1], v.amb[2], v.amb[3]], moon: [...v.moon.slice(0, 3), v.moon[3] * .6], bg0: dim(v.bg0), bg1: dim(v.bg1), fog: [v.fog[0], v.fog[1], clamp(v.fog[2] + .12, 0, 1), v.fog[3]], fogC: [...dim(v.fogC.slice(0, 3)), 1], vig: v.vig + .22 } : v; };
  p.reset = (...a) => { on = false; return reset(...a); };
  /* there it is, and what to tell whoever can't see it; or, off, it isn't */
  p.quiet = yes => { on = yes; since = w.time; return yes ? Q.say : ''; };
  return p;
};
