/* The way down: one path, a stop after another, and the boss at the end. All of it shows before you start, and nobody has to choose (Sam, 2026-12-30).
   A night is two or three fights and two or three quiet stops. Somewhere on it is a tough germ, and the last quiet stop is a camp. */
'use strict';
const { next } = require('./rng.js'), { taught } = require('../data/lessons.js');
const F = 'fight', Q = 'quiet', X = 'either', SHAPES = [[F, Q, F, X, Q], [F, X, Q, F, Q], [F, Q, X, F, Q]];

/* { stops: [[{ kind, to: [0] }]] }: a list in a list, from when there were two or three ways to go. kind: germ, tough, camp, peddler, encounter, boss */
function make(s, { depth = 0, mood = null, region = null, garden = 0, teach = 0 } = {}) {
  const roll = n => Math.floor(next(s) * n), shape = SHAPES[roll(SHAPES.length)].map(what => what === X ? [F, Q][roll(2)] : what);
  if (depth >= 4) shape.splice(3, 0, F);
  if (mood === 'tangled') shape.splice(2, 0, F, 'rest');        // the long way round
  if (garden) shape.splice(shape.length - 1, 0, 'extra');      // the Garden's: one more person to meet
  // the first nights hold only what's been met: a quiet stop is someone to meet until there are camps, then peddlers
  const camps = taught(teach, 'camp'), tough = taught(teach, 'tough'), kinds = (mood === 'lowtide' ? ['encounter'] : ['peddler', 'encounter']).filter(k => k === 'encounter' || taught(teach, k)), end = shape.lastIndexOf(Q);
  let fights = 0, bag = [], early = mood === 'lowtide'; const stops = shape.map((what, i) => {
    if (what === F) { fights++; return tough && (fights === 2 || fights === 3 && depth >= 11 || fights > 1 && mood === 'fullmoon') ? 'tough' : 'germ'; }
    if (what === 'extra') return 'encounter'; if (camps && (i === end || what === 'rest')) return 'camp';
    if (camps && early) { early = false; return 'camp'; }      // Low tide's other one
    if (!bag.length) bag = kinds.slice(); return bag.splice(roll(bag.length), 1)[0];
  }).concat('boss').map((kind, i, l) => [{ kind, to: i < l.length - 1 ? [0] : [] }]);
  // The Canals: one stop has a side canal you can't see from above
  if (region === 'canals') stops[roll(stops.length - 1)][0].side = true;
  // Gumwood: bleeding points, which heal into flowers for good once cleared
  if (region === 'gumwood') stops.forEach(([x]) => { if (x.kind !== 'boss' && next(s) < .35) x.bleeding = true; });
  return { stops };
}
/* a night saved when the path had forks: the way he came, and the first of the ways on */
function straight(n) {
  const { stops } = n.path; if (stops.every(st => st.length === 1)) return; let k = 0;
  n.path.stops = stops.map((st, i) => { if (i <= n.at) k = i === n.at ? n.way : n.trail[i]; else k = i ? stops[i - 1][k].to[0] : 0; return [st[k]]; });
  n.path.stops.forEach((st, i) => { st[0] = { ...st[0], to: i < stops.length - 1 ? [0] : [] }; }); n.trail = n.trail.map(() => 0); n.way = 0;
}
module.exports = { make, straight };
