/* The path down: a list of stops, two or three ways to go at each, and the boss at the end. All of it shows before you start.
   Whatever way you take, a night is two or three fights and two or three quiet stops: each stop is all fights or all quiet, except
   one, which can be either. */
'use strict';
const { next } = require('./rng.js'), { taught } = require('../data/lessons.js');
const F = 'fight', Q = 'quiet', X = 'either', SHAPES = [[F, Q, F, X, Q], [F, X, Q, F, Q], [F, Q, X, F, Q]];

/* { stops: [[{ kind, to: [index in the next stop] }]] }. kind: germ, tough, camp, peddler, encounter, boss */
function make(s, { depth = 0, mood = null, region = null, garden = 0, teach = 0 } = {}) {
  const roll = n => Math.floor(next(s) * n), shape = SHAPES[roll(SHAPES.length)].slice();
  if (depth >= 4) shape.splice(3, 0, F);
  if (garden) shape.splice(shape.length - 1, 0, 'extra');      // the Garden's: one more encounter on every way down
  // the first nights hold only what's been met: a quiet stop is someone to meet until there are camps, then peddlers
  const camps = taught(teach, 'camp'), tough = taught(teach, 'tough'), kinds = (mood === 'lowtide' ? ['camp', 'encounter'] : ['camp', 'peddler', 'encounter']).filter(k => k === 'encounter' || taught(teach, k));
  let fights = 0; const stops = shape.map((what, i) => {
    const n = mood === 'tangled' ? 3 : 2 + roll(2), last = i === shape.length - 1; let out;
    if (what === 'extra') out = Array(n).fill('encounter');
    else if (what === F) { fights++; out = Array(n).fill('germ'); if (fights === 2 || mood === 'fullmoon') { const at = roll(n); if (tough) out[at] = 'tough'; } if (fights === 2 && depth >= 11) out = out.map(() => 'tough'); else if (fights === 3 && depth >= 11) out[roll(n)] = 'tough'; }
    else {
      const bag = kinds.slice(); out = Array.from({ length: n }, () => bag.length ? bag.splice(roll(bag.length), 1)[0] : kinds[roll(kinds.length)]);
      if (what === X) { out[roll(n)] = 'germ'; if (out.every(k => k === 'germ')) out[0] = kinds[0]; }
      if (camps && (last || mood === 'lowtide') && !out.includes('camp')) out[out.findIndex(k => k !== 'germ')] = 'camp';
    }
    if (mood === 'fullmoon' && i) out = out.map(k => k === 'germ' ? 'tough' : k);
    return out.map(kind => ({ kind, to: [] }));
  });
  stops.push([{ kind: 'boss', to: [] }]);
  for (let i = 0; i + 1 < stops.length; i++) {
    const a = stops[i], b = stops[i + 1];
    a.forEach((node, x) => { const at = a.length > 1 ? x * (b.length - 1) / (a.length - 1) : (b.length - 1) / 2; b.forEach((_, y) => { if (mood === 'tangled' || Math.abs(at - y) <= 1) node.to.push(y); }); });
  }
  // The Canals: one stop has a side canal you can't see from above
  if (region === 'canals') { const i = roll(stops.length - 1); stops[i][roll(stops[i].length)].side = true; }
  // Gumwood: bleeding points, which heal into flowers for good once cleared
  if (region === 'gumwood') stops.forEach(st => { if (st[0].kind !== 'boss' && next(s) < .5) st[roll(st.length)].bleeding = true; });
  return { stops };
}
module.exports = { make };
