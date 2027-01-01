/* When each of the friendship scenes comes (docs/boards/game/FINALE.md, "Friendship"): 14 people, five each, in order. The words are data/friends.js's, main.js friend() plays one, and the almanac's People page has them after.
   A person is one short key in the save's `best`, `f:marlo`: how many of the five there have been, times 1e5, and the day of the last one (rules/memory.js today()). `best` keeps the higher of two, so two devices agree. Before
   the first it's only the day they were first in after their first night, or first here since they were hired. Pip's third isn't in turn, so it's a day of its own, `asked`.
     1   a regular: in on a second day after their first night. Staff: three days after they start        2   their second night, and they're in. Staff: ten patients
     3   the morning after a certain sort of night (NIGHT), or a week after the second         4   a week after that, and what ALSO says         5   after film 5 (rules/finale.js). Captain Juno's is on the way down
   One a day at most, whoever's it is, and none on a day that had a part of the ending in it, nor from film 1 until film 5: that's the ending's. But for Pip's third, on the last day before it, which can't be missed.
   What only makes sense before the ending (LOST) comes ahead of the rest once Act 3 begins; whatever's still to come then goes straight into the almanac.
   Pure but for the save it's handed. now: milliseconds. here: the ids of whoever is in */
'use strict';
const { TELLS } = require('./talk.js'), M = require('./memory.js'), END = require('./finale.js'), { STAFF, REGULARS } = require('../data/town.js'), { ACTS } = require('../data/regions.js'), WEEK = 7, STEP = 1e5;
const IDS = [...Object.keys(REGULARS), ...Object.keys(STAFF)], WHERE = { marlo: 'gumwood', ...Object.fromEntries(Object.entries(TELLS).slice(1).map(([r, id]) => [id, r])) };
const LOST = { gus: [3, 4], quill: [3, 4], dot: [4], rosa: [4], amara: [4] };
/* a night that was lost, won, or over past midnight, or that region's boss met again */
const NIGHT = { marlo: 'lost', rosa: 'lost', ines: 'lost', wes: 'lost', quill: 'won', theo: 'won', dot: 'late', fern: 'late', amara: 'late', kit: 'late', juno: 'boss', gus: 'boss', nell: 'boss' };
const step = (save, id) => Math.floor(save.far('f:' + id) / STEP), told = (save, id, n) => save.has(`told:${WHERE[id]}:${n}:after`), before = (id, n) => (LOST[id] || []).includes(n);
/* the days since: since the last of theirs, or since something in `best` first was (a long time, when nobody knows) */
const since = (save, id, now) => M.today(now) - save.far('f:' + id) % STEP, ago = (save, k, now) => save.has(k) ? M.ago(save.far(k), now) ?? 1e3 : -1;
/* can it be read in the almanac? */
const kept = (save, id, n) => id === 'pip' && n === 3 ? save.has('asked') || save.has('home1') : step(save, id) >= n || before(id, n) && save.has('home1');
/* the next of theirs, or 0 */
function next(save, id) { let n = step(save, id) + 1; while (id === 'pip' && n === 3 || before(id, n) && save.has('home1')) n++; return n > 5 ? 0 : n; }
const ALSO = { marlo: (s, been) => step(s, 'nell') > 1, dot: (s, been, now) => told(s, 'quill', 2) && ago(s, 'told:enamel:3:after', now) >= WEEK, fern: (s, been) => been('pip'), rosa: s => told(s, 'gus', 2), ines: (s, been) => been('pip'), wes: (s, been) => been('gus'), amara: s => told(s, 'nell', 1), pip: (s, been, now) => ago(s, 'asked', now) >= WEEK || !s.has('asked') && s.has('home1') };
const was = (save, id, now) => { const e = save.eve, k = NIGHT[id]; return !!e && now - e.at < 2 * 864e5 && (k === 'boss' ? !!e.boss && e.r === WHERE[id] : k === 'late' ? !!e.late : !!e.won === (k === 'won')); };
function ready(save, id, n, now, here) {
  const staff = !!STAFF[id], days = since(save, id, now), been = x => save.has('f:' + x) || here.includes(x); if (!save.has('f:' + id) || days < 1) return false;
  if (n === 5) return save.has('home5') && (id !== 'ines' || save.has('sunday')) && (id !== 'kit' || save.has('steps')); if (n === 1) return staff ? days > 2 : here.includes(id);
  if (n === 2) return staff ? save.cases > 9 : told(save, id, 2) && here.includes(id); if (n === 3) return (staff || told(save, id, 3)) && (days >= WEEK || was(save, id, now));
  return (id === 'pip' || id === 'dot' || days >= WEEK) && (!ALSO[id] || ALSO[id](save, been, now));
}
/* the one that comes now, { id, n }, or null. when: 'day', at the practice, or 'evening', on the way down */
function due(save, when, now, here) {
  if (END.told(save) && !save.has('home1') && !save.has('asked')) return { id: 'pip', n: 3 }; if (save.has('home1') && !save.has('home5')) return null;
  const day = M.today(now), today = k => ago(save, k, now) === 0; if (IDS.some(id => step(save, id) && save.far('f:' + id) % STEP >= day) || ['asked', 'home3', ...END.STEPS, ...Object.keys(END.LATER), ...Object.values(END.SEASONAL)].some(today)) return null;
  const can = IDS.map(id => ({ id, n: next(save, id) })).filter(({ id, n }) => n && (id === 'juno' && n === 5 ? 'evening' : 'day') === when && ready(save, id, n, now, here)), soon = !save.has('home1') && ACTS.slice(0, 3).flat().every(r => save.far('story:' + r) > 2);
  const rank = ({ id, n }) => (soon && LOST[id] && n <= Math.max(...LOST[id]) ? 2e4 : 0) + (n === 3 && was(save, id, now) ? 1e4 : 0) + Math.min(9e3, since(save, id, now)); return can.sort((a, b) => rank(b) - rank(a))[0] || null;
}
const mark = (save, { id, n }, now) => id === 'pip' && n === 3 ? save.mark('asked', M.first(now)) : save.mark('f:' + id, n * STEP + M.today(now));
/* who's in today, noticed: from here on their first is on its way */
function meet(save, now, here) { const l = [...save.staff.filter(id => STAFF[id]), ...here.filter(id => REGULARS[id] && told(save, id, 1))].filter(id => !save.has('f:' + id)); if (l.length) save.note(Object.fromEntries(l.map(id => ['f:' + id, M.today(now)]))); }
module.exports = { IDS, LOST, NIGHT, WHERE, step, next, kept, due, mark, meet };
