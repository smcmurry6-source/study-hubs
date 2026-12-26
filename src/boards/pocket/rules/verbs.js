/* What an instrument can do. An instrument's `fx` is a list of these (data/instruments.js): [verb, number, ...]. Each gets the fight,
   the played one ({ u, id, up }), its definition, its numbers, the events, and F (rules/fight.js). */
'use strict';
const { DEF } = require('../data/instruments.js'), { next, shuffle } = require('./rng.js');
const def = c => DEF[c.id][c.up ? 1 : 0];

/* how much one hit does, before Charged, Loose and the germ's own habit */
function size(s, c, d, [, n, , o = {}], F) {
  let v = n;
  if (o.by === 'played') v *= s.t.played + (c.waiting ? 1 : 0);
  if (o.by === 'hand') v *= s.hand.length - (c.waiting ? 1 : 0);
  if (o.by === 'run') v *= Math.min(8, s.streak);
  if (o.by === 'block') v = s.block + (c.waiting ? 3 : 0);
  if (o.plus) v += o.plus;
  if (o.broke && s.t.broke) v += o.broke;
  if (o.fight) v += o.fight * (s.f.uses[c.u] || 0);
  if (o.tonight) v += o.tonight * (s.tally[c.u] || 0);
  if (o.dose) { const f = F.aim(s); if (f && f.numb) v += f.dose; }
  v += F.run(s) * (o.run || 1) + F.sets(s, 'composite').reduce((a, x) => a + def(x).n, 0);
  if (d.family === 'scaling') v += F.room(s, 'hygiene', 'scaling');
  if (F.has(s, 'papercrown') && s.hp >= s.max) v += F.num('papercrown');
  if (F.has(s, 'collector') && !s.t.attacks) v += s.charms.length;
  v += F.helped(s, 'fever', s.hp < s.max / 2) + F.helped(s, 'lacto', s.turn >= 4) + (o.all ? F.helped(s, 'raft') : 0) + s.keep.bond;
  return v;
}
function count(s, d, [, , k = 1], F) {
  if (d.family !== 'handpiece') return k;
  return k + s.keep.spray + (F.has(s, 'sparebur') && s.turn === 1 ? 1 : 0) + F.helped(s, 'elastic', s.turn % 3 === 0);
}
/* Charged doubles the next instrument that does anything with a number. One that hits spends it on the hit; the rest spend it here,
   once for the whole instrument (rules/fight.js apply) */
const attacks = d => d.fx.some(x => x[0] === 'hit'), spends = d => attacks(d) || d.fx.some(x => ['block', 'dose', 'heal'].includes(x[0]));
const twice = (s, c, d, n, F) => s.charged && !attacks(d) ? Math.round(n * F.charge(s)) : n;
const V = {
  hit(s, c, d, fx, ev, F) {
    const [, , , o = {}] = fx, dmg = size(s, c, d, fx, F), k = count(s, d, fx, F), crit = s.charged, hits = [], then = [], first = F.aim(s); if (!first) return;
    let mult = crit ? F.charge(s) : 1; if (F.has(s, 'perfect') && !s.block) mult *= F.num('perfect');
    const at = o.all ? F.alive(s) : [first];
    for (let n = 0; n < k; n++) for (const f of at) {
      const to = f.down ? (o.all ? null : F.aim(s) !== first && F.has(s, 'bonemeal') ? F.aim(s) : null) : f; if (!to) continue;
      F.wound(s, to, dmg * mult, then, { into: hits, tar: o.tar, pierce: o.pierce, family: d.family, card: c.id, first: n === 0, spill: 1 });
      if (o.grow && to.down) { s.max += o.grow; s.hp += o.grow; s.grew += o.grow; }
    }
    ev.push({ k: 'attack', card: c.id, crit, hits, family: d.family }, ...then);      // the hits first, then what they brought about
    F.after(s, () => { for (const f of at) if (!f.down) F.hook(s, f, 'touched', ev); });
    if (crit && !o.hold && !(F.has(s, 'quiet') && d.family === 'handpiece' && !s.t.handpiece)) s.charged = 0;
    s.keep.bond = 0; if (d.family === 'handpiece') { s.keep.spray = 0; s.t.handpiece++; } s.t.attacks++;
  },
  block(s, c, d, [, n], ev, F) { F.guard(s, twice(s, c, d, n, F), ev, c.id); },
  draw(s, c, d, [, n, o = {}], ev, F) { if (!o.run || s.streak >= o.run) F.draw(s, n, ev); },
  look(s, c, d, [, n]) {
    if (!s.draw.length) s.draw = shuffle(s, s.pile.splice(0)); const from = s.draw.slice(-n).reverse();
    if (from.length) s.choose = { why: 'look', from };
  },
  loose(s, c, d, fx, ev, F) { const f = F.aim(s); if (f) { f.loose = true; ev.push({ k: 'loose', foe: s.foes.indexOf(f), card: c.id }); } },
  strip(s, c, d, [, part], ev, F) { const f = F.aim(s); if (!f || !f.tartar) return; const was = f.tartar; f.tartar = 0; F.broke(s, f, ev); F.wound(s, f, was * part, ev, { family: d.family }); },
  add(s, c, d, [, id, n, up = 0], ev, F) { for (let i = 0; i < n && s.hand.length < F.limit(s); i++) s.hand.push({ u: F.uid(s), id, up, free: 1, brief: 1 }); ev.push({ k: 'draw', cards: s.hand.slice(-n) }); },
  next(s, c, d, [, what, n]) { s.next[what] += n; },
  toss(s) { s.used.push(...s.hand.splice(0)); },
  set(s, c, d, fx, ev, F) {
    s.sets.push({ u: c.u, id: c.id, up: c.up }); ev.push({ k: 'set', card: c.id });
    for (const p of F.sets(s, 'postcore')) for (const f of F.alive(s)) F.wound(s, f, def(p).n, ev, { family: 'restoration' });
    const b = F.aid(s, 'lacework', ev); if (b) F.guard(s, b, ev, 'lacework');
    for (const f of F.alive(s)) F.hook(s, f, 'landed', ev);
  },
  keep(s, c, d, [, what, n]) { s.keep[what] = what === 'bond' ? s.keep.bond + n : Math.max(s.keep[what], n); },
  numb(s, c, d, [, n, o = {}], ev, F) {
    for (const f of o.all ? F.alive(s) : [F.aim(s)]) { if (!f) continue; const was = f.numb; f.numb = Math.max(f.numb, n); if (F.has(s, 'mints')) f.loose = true; ev.push({ k: 'numb', card: c.id, foe: s.foes.indexOf(f) }); if (!was) F.hook(s, f, 'numbed', ev); }
  },
  dose(s, c, d, fx, ev, F) { for (const f of (fx[2] || {}).all ? F.alive(s) : [F.aim(s)]) if (f) { f.dose += twice(s, c, d, V.much(s, d, fx, f, F), F); ev.push({ k: 'dose', card: c.id, foe: s.foes.indexOf(f), dose: f.dose }); } if ((fx[2] || {}).resist) s.f.abx++; },
  much(s, d, [, n, o = {}], f, F) { return (o.resist && s.f.abx >= 2 ? o.resist : o.bare && !f.tartar ? o.bare : n) + (f.dose ? 0 : F.start(s)); },
  double(s, c, d, fx, ev, F) { const f = F.aim(s); if (f && f.dose) { f.dose = Math.min(40, f.dose * 2); ev.push({ k: 'dose', card: c.id, foe: s.foes.indexOf(f), dose: f.dose }); } },
  heal(s, c, d, [, n], ev, F) { F.heal(s, twice(s, c, d, n, F), ev); },
  calm(s) { s.exposed = 0; },
  again(s, c, d, fx, ev, F) { if (s.last) F.apply(s, s.last, ev); },
  copy(s) { const from = s.hand.filter(x => x.id !== 'veneer'); if (from.length) s.choose = { why: 'copy', from }; },
  cast(s, c, d, [, n], ev, F) { const all = Object.keys(DEF).filter(k => k !== 'impression'), from = []; while (from.length < n) { const id = all.splice(Math.floor(next(s) * all.length), 1)[0]; from.push({ u: F.uid(s), id, up: 0, free: 1 }); } s.choose = { why: 'cast', from }; },
};
module.exports = { V, def, size, count, attacks, spends, twice };
