/* What stands about in the practice, as the save has it: where each of them is, and the pictures of them. Picking one up and putting it down is ui/place.js, which is in game/more.js: whoever starts that
   has fetched more.js first (main.js soon(), and the opening's diploma). g is what ui/place.js says it is */
'use strict';
const P = require('../rules/place.js'), THINGS = require('../data/things.js'), ROOMS = require('../data/rooms.js');
module.exports = function things(g) {
  const { save } = g, t = { list: [], hand: null }; let made = null; const mover = () => made || (made = window.BoardsPocketMore.placing(g, t));
  /* where everything is now, from the save. Every time the practice is shown */
  t.refresh = () => { t.list = P.settle(P.counts(save), save.levels, save.things).map(x => ({ ...x, metal: P.metal(save, x.kind) })); if (t.hand && !t.list.some(x => x.id === t.hand.id)) t.hand = null; g.world().things(t.list); g.world().dress(Object.fromEntries(Object.keys(ROOMS).map(r => [r, { paper: save.wears('paper', r), floor: save.wears('floor', r) }]))); };
  t.any = () => t.list.length > 0 && g.world().here('people') && (!Object.keys(save.goods).length || g.world().here('decor'));
  t.pic = kind => { const [n, a] = THINGS[kind].art, W = g.world(), m = P.metal(save, kind), s = W.sprite(n); return s ? `<img src="${W.still(n, a ? s.a[a][0] : 0, { amb: m !== undefined ? .12 : THINGS[kind].needs ? .3 : .5, ...(THINGS[kind].pal ? { map: W.tint(THINGS[kind].pal), tag: kind } : m ? { map: m, tag: m.join() } : {}) })}" alt="">` : ''; };
  for (const k of ['start', 'take', 'rolls', 'again']) t[k] = (...a) => mover()[k](...a);
  for (const k of ['tap', 'grab', 'drag', 'key']) t[k] = (...a) => made ? made[k](...a) : false;
  t.leave = () => { if (made) made.leave(); if (t.hand) { t.hand = null; g.world().hold(null); } };
  Object.defineProperty(t, 'holding', { get: () => !!t.hand }); return t;
};
