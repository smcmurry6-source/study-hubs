/* The last night (docs/boards/game/FINALE.md, "The last night: Linwood's"). What you're up against is The Dust, in eight layers, each of them a region in miniature. It has no attack, and it can't be lost to.

   Each turn it settles on an instrument in your hand, which can't be played until it's off. A right answer blows off all there was; a wrong one leaves it there, so it piles up, and one you were sure of lets more in.
   Block at the end of your turn is what it settles on instead, and Numb holds it in the air. Healing, and a right answer's own, counts as clearing (fight.js mend()).
   Somebody helps in every layer, from above: as you start on it, or once it's nearly half gone, and always before it's clear. In four of them somebody is down there as well, who comes second and pushes. Sweet does the last of it.

   A habit, as in habits.js. f.x: { layer, last, n (how much has settled), on (which of the hand, by u), kept, still (turns it can't settle), came, under, two (the next right answer counts twice), more (one of this run was such a one: it isn't paid for), swept, turns (in this layer) } */
'use strict';
const { V } = require('./verbs.js');
const ABOVE = ['marlo', 'dot', 'juno', 'gus', 'fern', 'quill', 'nell', 'pip'], BELOW = { 0: 'calculus', 3: 'bruxa', 5: 'wisdom', 7: 'sweet' }, HP = [58, 58, 60, 60, 62, 64, 66, 70], HALF = 4;
const clear = (s, f, ev, part, F, by) => { if (f.hp > 0) F.wound(s, f, Math.max(1, f.max * part), ev, { true: 1, pierce: 1, k: 'blow', family: by }); };
const off = x => { x.n = 0; x.on = []; };
/* he can't draw or spend yet: it's before his hand is dealt, or after it's gone */
const early = s => s.phase !== 'play' || !s.hand.length, more = (s, what) => { if (early(s)) s.next[what]++; else if (what === 'energy') s.energy++; else s.next.draw++; };
const HELP = {
  marlo: (s, f) => off(f.x),
  dot: (s, f, ev, F) => clear(s, f, ev, 1 / 3, F, 'dot'),
  juno(s, f, ev, F) { if (early(s) || s.choose) s.next.draw++; else V.look(s, null, null, ['look', 2]); },
  gus: (s, f) => { off(f.x); f.x.still = 1; },
  fern(s) { if (s.sets.length) s.f.twice = 1; else s.f.set++; },
  quill: (s, f) => { f.x.two = 1; },
  nell(s) { more(s, 'energy'); if (!early(s)) s.next.energy++; },
  pip(s, f, ev, F) { off(f.x); more(s, 'energy'); clear(s, f, ev, 1 / 6, F, 'pip'); },
  calculus: (s, f, ev, F) => clear(s, f, ev, 1 / 4, F, 'calculus'),
  bruxa(s, f, ev, F) { off(f.x); clear(s, f, ev, 1 / 4, F, 'bruxa'); },
  wisdom: (s, f, ev, F) => clear(s, f, ev, 1 / 4, F, 'wisdom'),
  sweet: (s, f, ev, F) => clear(s, f, ev, 1, F, 'sweet'),
};
function come(s, f, ev, i, F, who, from) { f.x[from === 'above' ? 'came' : 'under'] = 1; ev.push({ k: 'dust', what: from, who, foe: i, layer: f.x.layer }); HELP[who](s, f, ev, F); }
const above = (s, f, ev, i, F) => come(s, f, ev, i, F, ABOVE[f.x.layer], 'above'), below = (s, f, ev, i, F) => come(s, f, ev, i, F, BELOW[f.x.layer], 'below');

const dust = {
  start(s, f) { f.x = { layer: f.n, last: f.n + HALF - 1, n: 0, on: [], kept: 0, still: 0, came: 0, under: 0, two: 0, more: 0, swept: 0, turns: 0 }; f.hp = f.max = HP[f.n]; },
  move(s, f, m) { m.kept = s.block > 0 ? 'block' : f.numb ? 'numb' : ''; },
  /* the hand is dealt: what's on it */
  turn(s, f, ev, i, F) {
    const x = f.x, right = s.streak > 0, was = x.n; x.swept = 0; s.f.twice = 0;
    x.n = (right ? 0 : was) + (s.turn > 1 && !x.kept && !x.still ? 1 : 0) + (!right && s.exposed ? 1 : 0); if (right && was) ev.push({ k: 'dust', what: 'off', foe: i }); x.kept = 0; if (x.still) x.still--;
    // never so much that there's nothing to do: two are always left
    const all = s.hand.map(c => c.u); x.on = []; for (let k = Math.min(x.n, all.length - 2); k > 0; k--) x.on.push(all.splice(Math.floor(F.next(s) * all.length), 1)[0]); if (x.on.length) ev.push({ k: 'dust', what: 'on', n: x.on.length, foe: i });
    // a layer that's taking a while: whoever came from above lends a hand again, each turn from the third on
    if (++x.turns > 2 && x.came) clear(s, f, ev, 1 / 3, F, ABOVE[x.layer]);
    if (!x.came) { if (x.layer || s.turn > 1) above(s, f, ev, i, F); } else if (f.hp > 0 && !x.under && x.layer in BELOW && BELOW[x.layer] !== 'sweet') below(s, f, ev, i, F);
  },
  end(s, f) { f.x.on = []; f.x.kept = s.block > 0 || f.numb > 0 ? 1 : 0; },
  hurt(s, f, ev, i, F) { if (f.hp > 0 && !f.x.came && f.hp <= f.max * .6) above(s, f, ev, i, F); if (f.hp > 0 && !f.down && f.x.came && !f.x.under && f.x.layer in BELOW && f.hp <= f.max * .3) below(s, f, ev, i, F); },
  /* the last of a layer: nobody is left out, and the next one is under it. What cleared it does nothing to that */
  fall(s, f, ev, i, F) {
    const x = f.x; if (!x.came) above(s, f, ev, i, F); if (!x.under && x.layer in BELOW) below(s, f, ev, i, F); ev.push({ k: 'dust', what: 'clear', layer: x.layer, foe: i }); if (x.layer >= x.last) return false;
    x.layer++; f.hp = f.max = HP[x.layer]; f.dose = f.numb = 0; f.loose = false; x.came = x.under = x.turns = 0; x.swept = 1; off(x); ev.push({ k: 'dust', what: 'next', layer: x.layer, foe: i, hp: f.hp }); return true;
  },
};
/* it comes with the finale's script, so nobody else downloads it (regions/finale.js) */
require('./habits.js').dust = dust;
module.exports = { dust, ABOVE, BELOW, HP, HALF };
