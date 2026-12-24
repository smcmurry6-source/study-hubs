/* What Timmy has on down there, and who came along: his kit's color, its hat, and a friend on the back of his head (docs/boards/game/ART_AND_SOUND.md, "Hats and companions").
   It is drawn over whichever picture of him is up, at the place heads.js gives for that one. In more.js: without it he goes down as he always did. */
'use strict';
const LOOK = require('./looks.js'), HEADS = require('./heads.js');
/* his scarf and cap are baked in ramp 3. hat: which picture of `hats` */
const TEAL = 3, KITS = { student: null, hygienist: { hat: 0, ramp: 44 }, prosthodontist: { hat: 1, ramp: 52 }, pharmacist: { hat: 2, ramp: 21 }, surgeon: { hat: 3, ramp: 19 }, guardian: { hat: 4, ramp: 88 } };
const sheet = LOOK.pal, color = kit => KITS[kit] ? [[TEAL, KITS[kit].ramp]] : null;

/* kit: a kit's id; pal: a germ's, or null. Gives what world/index.js wear() wants: something that draws it, each frame, after Timmy */
const wear = (kit, pal) => w => {
  const K = KITS[kit], S = pal && sheet(pal), map = S && LOOK.of(pal).map; let up = 0, from = 0;
  return {
    map: color(kit),
    /* it does its bit, and says so */
    hop() { from = w.time; up = 1; },
    draw(X, Y, T, set, i) {
      const at = HEADS[set] || HEADS.idle, h = at[Math.min(at.length - 1, i)], rot = h[5] / 100, o = { sx: T.sx, sy: T.sy, rot, free: 1, flash: T.flash * .85 };
      if (K) w.E.spr('hats', K.hat, X(T.x + h[0] * T.sx), Y(T.y - 3 + h[1] * T.sy), T.z + h[2], { ...o, bias: .1 });
      if (!S) return; const t = (w.time - from) / .7; if (up && t > 1) up = 0; const k = up ? Math.abs(Math.sin(t * Math.PI * 2)) * (1 - t * .5) : 0, busy = set !== 'idle' && set !== 'blink' && set !== 'nap', still = w.calm && !up;
      w.E.spr(S, k > .25 || set === 'cheer' ? 2 : still ? 0 : Math.floor(w.time * (busy ? 7 : 1.8)) % 2, X(T.x + h[3] * T.sx), Y(T.y - 3 + h[4] * T.sy + k * 13), T.z + 18, { ...o, map, bias: .14 });
      if (up) w.E.light(X(T.x + h[3]), Y(T.y + h[4] + 10), 90, 60, .5 * (1 - t), LOOK.of(pal).glow, .2);
    },
  };
};
/* him in a kit, for a card: W is the world. Two pictures, one over the other, in a box of 62 by 62 */
function portrait(W, kit) {
  const K = KITS[kit], T = W.sprite('timA'), H = W.sprite('hats'); if (!T || !H) return ''; const r = T.f[0], x = r[4] - 29, img = (src, a, b, w, h) => src ? `<img src="${src}" alt="" style="left:${a / .62}%;top:${b / .62}%;width:${w / .62}%;height:${h / .62}%">` : '';
  const him = img(W.still('timA', 0, { crop: [x, 0, 62, r[3]], map: color(kit), tag: kit }), 0, 62 - r[3], 62, r[3]); if (!K) return him; const f = H.f[K.hat], [hx, hy] = HEADS.idle[0];
  return him + img(W.still('hats', K.hat), r[4] - x + hx - f[4], 62 - r[3] + r[5] - hy - f[5], f[2], f[3]);
}
/* a friend, for a card */
const face = (W, id) => W.still(sheet(id), 0, { map: LOOK.of(id).map, tag: id });
module.exports = { wear, portrait, face, sheet, KITS };
