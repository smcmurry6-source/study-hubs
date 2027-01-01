/* Who says what (data/talk.js). Nobody ever mentions what hasn't happened: a line comes up only while everything in its list is true, and what's true is worked out here from the save and the
   sky. Nobody says the same thing twice until they have said everything that fits. Pure: nothing here draws or saves. */
'use strict';
const { REGULARS, STAFF, AFTER } = require('../data/town.js'), GERM = require('../data/germs.js'), M = require('./memory.js'), DAY = 864e5, LATELY = 2 * DAY, STEPS = [1, 3, 5, 10, 25, 50, 100];
/* what the nights of a region's story are called, once they've been told: told1 to told3 are Gumwood's */
const TELLS = { gumwood: 'told', enamel: 'dot', canals: 'juno', bridgeworks: 'gus', papilla: 'fern', echo: 'quill', redline: 'nell', fair: 'pip' };
/* save: save.js's. sky: world/yard.js look(), { s: the season, part, wet }. who: ids of whoever is in. Gives a Set of words */
function facts(save, sky, who = [], now = Date.now()) {
  const t = new Set(), on = (k, x) => { if (x) t.add(k); }, best = save.data.best, eve = save.eve, near = eve && now - eve.at < LATELY && now >= eve.at - DAY ? eve : null, any = p => Object.keys(best).some(k => k.startsWith(p) && best[k] > 0);
  if (sky) { t.add(sky.s.name); t.add(sky.part); for (const k of ['snow', 'rain', 'fog']) on(k, sky.wet[k] > .35); }
  if (near) { t.add(near.won ? 'won' : 'lost'); t.add('at:' + (near.r || 'gumwood')); on('again', near.again); on('made', near.friends && near.friends.length); on('bloom', near.bloom); }
  /* since film 4, in weeks, and whether any of the wrappers never turned up */ const since = best.home4 ? M.ago(best.home4, now) : null; for (let i = 1; i < 6; i++) on('weeks:' + i, since !== null && since >= i * 7); on('short', since !== null && Object.keys(TELLS).some(r => !best['wrap:' + r]));
  const run = near && near.won ? near.run || 0 : 0;
  for (const r in TELLS) for (const k of [1, 2, 3]) on(TELLS[r] + k, best[`told:${r}:${k}:after`]);
  /* friendship (rules/friends.js): f:rosa:5 once her fifth scene has been */ for (const k in best) if (k.startsWith('f:')) for (let i = 1; i <= best[k] / 1e5; i++) t.add(`${k}:${i}`);
  /* the day before the finale (rules/finale.js): all eight told, and nobody's been across the street */ on('across', !best.home1 && Object.keys(TELLS).every(r => best[`told:${r}:3:after`]));
  on('friends', any('friend:')); on('gifts', any('thanks:')); on('cases', save.cases); on('decor', Object.keys(save.goods).length); on('pets', save.pets);
  /* what's remembered, each under its own name, and old: once it's a week ago. got: beaten after it had won */
  for (const k in best) { const d = M.ago(best[k], now); if (d === null) continue; const w = k.replace(/^told:(\w+):(\d):after$/, (m, r, n) => (TELLS[r] || r) + n); t.add(w); on('old:' + w, d >= 7); if (k.startsWith('beat:')) on('got:' + k.slice(5), best['lost:' + k.slice(5)] >= best[k]); }
  /* how many, by steps: wins:10 is ten or more. run: nights won in a row, up to last night's; climb: the most there have ever been */
  const many = { run, wins: save.wins, nights: save.fights, cases: save.cases, pets: save.pets, climb: best.climb, flowers: best['flowers:gumwood'], gifts: 0 }; for (const k in best) { if (k.startsWith('friend:')) many[k] = best[k]; if (k.startsWith('thanks:')) { many.gifts += best[k]; on('gave:' + k.slice(7), best[k]); } }
  for (const k in many) for (const n of STEPS) on(k + ':' + n, many[k] >= n);
  on('first', save.first); on('old:first', save.first && now - save.since >= 7 * DAY); const away = save.away; if (away && now - away.at < LATELY) { t.add('away'); on('away:30', away.v >= 30); }
  for (const k in save.things) { const v = save.things[k].v; if (typeof v === 'string' && v) t.add(`put:${k.split(':')[0]}:${v.split(' ')[0]}`); }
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
/* and from film 4 on, who came back across the street, and who stayed. weekday: 0 is Sunday */
const neighbors = (best, weekday) => best.home4 ? !best.home5 || weekday === 0 || weekday === 2 ? ['linwood', 'sweet'] : ['sweet'] : [];
const fill = (text, save) => text.replace('{friend}', () => save.eve && save.eve.friends && save.eve.friends.length ? GERM.of(save.eve.friends[0]).name : 'somebody').replace('{first}', () => save.first || 'somebody');
/* ---------- bringing it up ---------- */
/* something somebody remembers about you, or null: { at, who, text, heard }. list: data/callbacks.js, [who, needs, words]. who: ids that could say it now; could: everyone who ever could, as things are.
   What was more than a week ago comes first: it lands hardest. Nothing twice until all of it has been brought up, by all of them; until then somebody with nothing new has nothing to bring up */
function recall(list, who, could, t, heard, n) {
  const can = ids => list.map((l, i) => i).filter(i => ids.includes(list[i][0]) && fits(list[i][1], t)), all = can(could); if (all.every(i => heard.includes(i))) heard = heard.filter(i => !all.includes(i));
  const left = can(who).filter(i => !heard.includes(i)); if (!left.length) return null; const old = left.filter(i => /\bold:/.test(list[i][1])), from = old.length ? old : left, at = from[n % from.length]; return { at, who: list[at][0], text: list[at][2], heard: [...heard, at] };
}
module.exports = { TELLS, facts, fits, pick, pair, recall, known, today, neighbors, words, needs, fill, IDS: [...Object.keys(STAFF), ...Object.keys(REGULARS), ...Object.keys(AFTER)] };
