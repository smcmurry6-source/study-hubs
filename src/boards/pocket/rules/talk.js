/* Who says what (data/talk.js). Nobody ever mentions what hasn't happened: a line comes up only while everything in its list is true, and what's true is worked out here from the save and the
   sky. Nobody says the same thing twice until they have said everything that fits. Pure: nothing here draws or saves. */
'use strict';
const { REGULARS, STAFF } = require('../data/town.js'), GERM = require('../data/germs.js'), DAY = 864e5, LATELY = 2 * DAY;
/* save: save.js's. sky: world/yard.js look(), { s: the season, part, wet }. who: ids of whoever is in. Gives a Set of words */
function facts(save, sky, who = [], now = Date.now()) {
  const t = new Set(), on = (k, x) => { if (x) t.add(k); }, best = save.data.best, eve = save.eve, near = eve && now - eve.at < LATELY && now >= eve.at - DAY ? eve : null, any = p => Object.keys(best).some(k => k.startsWith(p) && best[k] > 0);
  if (sky) { t.add(sky.s.name); t.add(sky.part); for (const k of ['snow', 'rain', 'fog']) on(k, sky.wet[k] > .35); }
  if (near) { t.add(near.won ? 'won' : 'lost'); on('again', near.again); on('made', near.friends && near.friends.length); on('bloom', near.bloom); }
  for (const k of [1, 2, 3]) on('told' + k, best[`told:gumwood:${k}:after`]);
  on('friends', any('friend:')); on('gifts', any('thanks:')); on('cases', save.cases); on('decor', Object.keys(save.goods).length); on('pets', save.pets);
  for (const r in save.levels) t.add('room:' + r); for (const id of save.staff) t.add('staff:' + id); for (const id of who) t.add('in:' + id); return t;
}
const fits = (need, t) => !need || need.split(' ').every(w => w[0] === '!' ? !t.has(w.slice(1)) : t.has(w)), words = l => Array.isArray(l) ? l[0] : l, needs = l => Array.isArray(l) ? l[1] : '';
/* the one to say now, from a list: { at, text }. heard: the numbers of the ones said since they last ran out, and it gives the new list back. What's about today comes before what's always true. n: any number */
function pick(lines, t, heard, n) {
  const can = lines.map((l, i) => i).filter(i => fits(needs(lines[i]), t)); let left = can.filter(i => !heard.includes(i)); if (!left.length) { left = can.filter(i => i !== heard.at(-1)); heard = heard.slice(-1); if (!left.length) left = can; }
  if (!left.length) return null; const now = left.filter(i => needs(lines[i])), from = now.length && n % 3 ? now : left, at = from[n % from.length]; return { at, text: words(lines[at]), heard: [...heard.filter(i => i !== at), at] };
}
/* what two of them have to say to each other, or null: { at, lines }. a stopped by b */
const pair = (pairs, a, b, t, heard) => { const can = pairs.map((p, i) => i).filter(i => pairs[i][0] === a && pairs[i][1] === b && fits(pairs[i][2], t)), at = can.find(i => !heard.includes(i)) ?? can[0]; return at === undefined ? null : { at, lines: pairs[at].slice(3), heard: [...heard.filter(i => i !== at), at].slice(-24) }; };
/* the same for everyone on the same day, and somebody else tomorrow */
const dice = (day, k) => { let x = 2166136261; for (const c of day + k) x = Math.imul(x ^ c.charCodeAt(0), 16777619); x ^= x >>> 15; return (Math.imul(x, 2246822519) >>> 0) / 2 ** 32; };
/* which regulars could come by at all, and which three of them are in today */
const known = (levels, best) => Object.keys(REGULARS).filter(id => id === 'marlo' ? best['told:gumwood:1:after'] : levels[REGULARS[id].room]);
const today = (levels, best, day) => known(levels, best).sort((a, b) => dice(day, a) - dice(day, b)).slice(0, 3);
const fill = (text, eve) => text.replace('{friend}', () => eve && eve.friends && eve.friends.length ? GERM.of(eve.friends[0]).name : 'somebody');
module.exports = { facts, fits, pick, pair, known, today, words, needs, fill, IDS: [...Object.keys(STAFF), ...Object.keys(REGULARS)] };
