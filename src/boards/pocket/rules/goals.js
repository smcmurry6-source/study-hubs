/* What there is to aim for, and nothing that hurries (docs/boards/game/CLINIC.md, "Goals, without pressure"): the sixty milestones, the notice board's three jobs, and "When you say you're sure". Everything is
   worked out from the save and what `hub` says; nothing here draws anything. In more.js.

     hub    what the save doesn't know: { ideas: how many of the hub's ideas have been met, inbde: the full-length one is finished, round: a Solid unit in all four groups, kits, pals, units, waiting: what a job can be about,
            night: which night it is to teach (0: everything), deep: is there a Depth to choose, read: is there a library, name(unit), day }
     built  the regions there are, in order. A milestone that needs more of them than that says which one it waits for */
'use strict';
const { SHELVES, HAD } = require('../data/milestones.js'), JOBS = require('../data/jobs.js'), { REGIONS } = require('../data/regions.js'), { STORY } = require('../data/story.js'), { GERMS } = require('../data/germs.js'), CHARMS = require('../data/charms.js'), KITS = require('../data/kits.js'), { DEF, FAMILIES } = require('../data/instruments.js'), { taught } = require('../data/lessons.js');
const ORDER = REGIONS.map(r => r.id), BUILT = ORDER.filter(id => STORY[id]), best = (save, pre) => Object.keys(save.data.best).filter(k => k.startsWith(pre) && save.data.best[k] > 0), sum = (save, pre) => best(save, pre).reduce((n, k) => n + save.far(k), 0);
const PETS = 25, SURE = .85, germs = Object.keys(GERMS), charms = Object.keys(CHARMS), small = id => GERMS[id].role === 'small';
/* which small ones have been cured, and what has been carried */
const cured = (save, id) => save.met('germ', germs.indexOf(id)), carried = (save, id) => save.met('charm', charms.indexOf(id));

/* ---------- milestones ---------- */
/* how far along each number is */
const COUNT = {
  wins: s => s.wins, cases: s => s.cases, good: s => s.good, pets: s => s.pets, back: s => s.tallied('back'), jobs: s => s.tallied('jobs'), climb: s => s.far('climb'),
  regions: s => ORDER.filter(id => s.far('story:' + id) > 2).length, depth: s => Math.max(0, ...best(s, 'depth:').map(k => s.far(k))), friends: s => germs.filter(id => small(id) && s.has('friend:' + id)).length, flowers: s => sum(s, 'flowers:'),
  rooms: s => s.rooms.length, staff: s => s.staff.length, decor: s => Object.values(s.goods).reduce((a, b) => a + b, 0), wraps: s => ORDER.filter(id => s.has('wrap:' + id)).length, kits: s => Object.keys(KITS).filter(k => s.has('kit:' + k)).length, cured: s => germs.filter(id => cured(s, id)).length,
  secrets: s => +s.has('clean') + +s.has('again') + +(s.pets >= PETS), ideas: (s, hub) => hub.ideas, boards: (s, hub) => +!!hub.inbde + +!!hub.round + +(s.far('stamps') >= 10),
  honest: s => s.tallied('sure'),
};
/* a number that isn't enough by itself: right 85% of the time, too. Slipping under it later takes nothing back */
const ALSO = { honest: s => s.tallied('right') >= s.tallied('sure') * SURE };
/* the most there could be, with these regions built */
const MOST = {
  regions: b => b.length, wraps: b => b.length, friends: b => germs.filter(id => small(id) && b.includes(GERMS[id].region)).length, cured: b => germs.filter(id => b.includes(GERMS[id].region)).length, kits: b => Object.values(KITS).filter(k => !k.region || b.includes(k.region)).length,
};
/* why it can't be reached yet: a region’s name. Null when it can */
function waits(shelf, i, built = BUILT) {
  const most = MOST[shelf.of], n = shelf.at[i]; if (!most || most(built) >= n) return null; const b = built.slice();
  for (const r of REGIONS) { if (b.includes(r.id)) continue; b.push(r.id); if (most(b) >= n) return r.name; } return null;
}
const words = (shelf, i) => shelf.at[i] === 1 && shelf.one ? shelf.one : shelf.text.replace('{n}', shelf.at[i]);
/* one shelf as it stands: { shelf, tier (0 to 3, reached), now, next: { i, n, text, waits }, or null when it's full } */
function stands(save, hub, shelf) {
  const tier = Math.min(3, save.far('a:' + shelf.id)), now = COUNT[shelf.of](save, hub); return { shelf, tier, now, next: tier > 2 ? null : { i: tier, n: shelf.at[tier], text: words(shelf, tier), waits: waits(shelf, tier) } };
}
const all = (save, hub) => SHELVES.map(s => stands(save, hub, s)), reached = save => SHELVES.reduce((n, s) => n + Math.min(3, save.far('a:' + s.id)), 0);
/* whatever has been reached since this was last asked, kept: [{ shelf, i, tool, had }]. An instrument that was found before it came to this is worth $100 */
function check(save, hub) {
  const got = []; for (const shelf of SHELVES) {
    const was = save.far('a:' + shelf.id), now = COUNT[shelf.of](save, hub), ok = !ALSO[shelf.of] || ALSO[shelf.of](save); let to = was; while (to < 3 && ok && now >= shelf.at[to]) to++; if (to === was) continue; const o = { ['a:' + shelf.id]: to }; let pay = 0;
    for (let i = was; i < to; i++) { const tool = shelf.tools && shelf.tools[i], had = !!tool && save.has('tool:' + tool); if (had) pay += HAD; else if (tool) o['tool:' + tool] = 1; got.push({ shelf, i, tool, had, text: words(shelf, i) }); } save.note(o); save.earn(pay);
  }
  return got;
}

/* ---------- the notice board ---------- */
const uses = n => Object.entries(n.tally || {}).map(([u, k]) => [(n.bag.find(c => c.u === +u) || {}).id || (n.knew || {})[u], k]).filter(x => x[0]), kinds = n => n.trail.map((k, i) => n.path.stops[i][k].kind);
/* what a night did for a job: n is the night, over; x: what the job is about; right: { unit: how many } */
const NIGHT = {
  use: (n, x) => n.won && FAR.use[1](n, x) >= 2, family: (n, x) => n.won && FAR.family[1](n, x) >= 8, kit: (n, x) => n.won && n.kit === x, charms: n => n.won && n.charms.length > 2, healthy: n => n.won && n.hp * 2 >= n.max,
  tough: n => kinds(n).some((k, i) => (k === 'tough' || k === 'boss' && (n.story === 1 || n.story === 2)) && (n.won || i < n.at)), meet: n => kinds(n).includes('encounter'), buy: n => !!n.bought, pal: (n, x) => n.won && !!n.helper && n.helper.id === x, befriend: n => n.friends.length > 0, deep: n => n.won && n.depth > 0, read: n => n.won && !!n.read, streak: n => n.best > 4, right: (n, x, right) => right[x] || 0,
};
/* how near a night came to one of those that's done in a single night: out of how many, and how many it was. The best of them is kept on the board, so it never looks as if nothing was counted */
const FAR = {
  use: [2, (n, x) => uses(n).reduce((a, [id, k]) => a + (id === x ? k : 0), 0)], family: [8, (n, x) => uses(n).reduce((a, [id, k]) => a + (DEF[id][0].family === x ? k : 0), 0)], charms: [3, n => n.charms.length], streak: [5, n => n.best],
};
/* and a patient. units: what they were about; ok: how many were right, of how many */
const DAY = { see: (v, x) => v.units.includes(x), whole: v => v.ok === v.of, right: (v, x) => v.right[x] || 0 };
const split = id => { const i = id.indexOf(':'); return i < 0 ? [id, ''] : [id.slice(0, i), id.slice(i + 1)]; }, real = j => !!j && typeof j.id === 'string' && Object.hasOwn(JOBS, split(j.id)[0]);
/* what each kind can be about today */
const EACH = {
  tools: s => Object.keys(DEF).filter(id => s.has('tool:' + id)), families: () => Object.keys(FAMILIES), kits: (s, hub) => hub.kits.filter(k => k !== 'student'), pals: (s, hub) => hub.pals, units: (s, hub) => hub.units, waiting: (s, hub) => hub.waiting,
};
const NEEDS = { deep: (s, hub) => hub.deep, read: (s, hub) => hub.read, seen: (s, hub) => hub.cases, well: (s, hub) => hub.cases, whole: (s, hub) => hub.cases };
function could(save, hub, id) { const J = JOBS[id]; if (hub.night && hub.night < (J.from || 0) || NEEDS[id] && !NEEDS[id](save, hub)) return []; return J.each ? EACH[J.each](save, hub).map(x => id + ':' + x) : [id]; }
/* another job of that sort: not the same kind as one that's up, nor as the ones that were lately, unless there's nothing else */
function another(save, hub, what, up, lately, rnd) {
  const no = new Set(up.map(id => split(id)[0])), late = new Set(lately), of = w => Object.keys(JOBS).filter(id => (!w || JOBS[id].what === w) && !no.has(id)).map(id => [id, could(save, hub, id)]).filter(x => x[1].length), one = l => l[Math.floor(rnd() * l.length)];
  for (const l of [of(what).filter(x => !late.has(x[0])), of(what), of(null).filter(x => !late.has(x[0])), of(null)]) if (l.length) { const id = one(one(l)[1]), J = JOBS[split(id)[0]]; return J.of ? { id, b: COUNT[J.of](save, hub) } : { id, n: 0 }; }
  return null;
}
const SLOTS = ['day', 'night', 'learn'], LATELY = 5;
/* the board, with three on it: { jobs: [{ id, n: how far, or b: where the count stood }], was: the kinds lately up, day: when one was last swapped }. It's only written when something changes */
function board(save, hub, rnd = Math.random) {
  const b = save.board || {}, jobs = SLOTS.map((_, i) => real((b.jobs || [])[i]) ? b.jobs[i] : null), was = Array.isArray(b.was) ? b.was.filter(x => typeof x === 'string') : [], o = { jobs, was, day: b.day || '' };
  SLOTS.forEach((what, i) => { if (jobs[i]) return; jobs[i] = another(save, hub, what, jobs.filter(Boolean).map(j => j.id), was, rnd); }); o.jobs = jobs.filter(Boolean); save.setBoard(o); return o;
}
/* what it's about, by name. A kit's is said in the middle of a line */
const about = (id, x, hub) => ({ tools: () => (DEF[x] || [{}])[0].name, families: () => FAMILIES[x], kits: () => (KITS[x] || { name: '' }).name.toLowerCase(), pals: () => (GERMS[x] || {}).name })[JOBS[id].each] || (() => hub.name(x));
/* a job as it stands: { id, what, text, says, pay, n, of, done } */
function job(save, hub, j) {
  const [id, x] = split(j.id), J = JOBS[id], n = Math.max(0, J.of ? COUNT[J.of](save, hub) - (j.b || 0) : j.n || 0); return { id: j.id, art: [id, x], text: J.text.replace('{x}', J.each ? about(id, x, hub)() || '' : ''), says: J.says, pay: J.pay, n: Math.min(J.n, n), of: J.n, done: n >= J.n, what: J.what, best: FAR[id] ? [Math.min(FAR[id][0], j.m || 0), FAR[id][0]] : null, tried: j.t || 0, clear: /^Clear a night|then clear/.test(J.text) };
}
/* how many are done and waiting to be taken down */
const pinned = save => { const b = save.board; return b && Array.isArray(b.jobs) ? b.jobs : []; }, ready = (save, hub) => pinned(save).filter(j => real(j) && job(save, hub, j).done).length;
function add(save, f) { const b = save.board; if (!b || !Array.isArray(b.jobs)) return; for (const j of b.jobs) if (real(j)) { const [id, x] = split(j.id); if (JOBS[id].of) continue; const n = +f(id, x) || 0; if (n) j.n = (j.n || 0) + n; } save.setBoard(b); }
/* a night is over. right: how many were right in each unit */
function night(save, n, right) {
  const b = save.board; if (b && Array.isArray(b.jobs)) { for (const j of b.jobs) if (real(j)) { const [id, x] = split(j.id); if (JOBS[id].what === 'day') continue; j.t = (j.t || 0) + 1; if (FAR[id]) j.m = Math.max(j.m || 0, FAR[id][1](n, x)); } save.setBoard(b); }
  add(save, (id, x) => NIGHT[id] && NIGHT[id](n, x, right));
}
const visit = (save, v) => add(save, (id, x) => DAY[id] && DAY[id](v, x));
/* where one sits on the board now, by its id: another tab may have taken it down */
function find(save, id) { save.reread(); const b = save.board; return b && Array.isArray(b.jobs) ? [b, b.jobs.findIndex(j => real(j) && j.id === id)] : [null, -1]; }
const down = (b, i) => ({ ...b, jobs: b.jobs.map((j, k) => k === i ? null : j), was: [split(b.jobs[i].id)[0], ...(b.was || [])].slice(0, LATELY) });
/* paid, and another one goes up. Gives what it paid, or 0 */
function collect(save, hub, id, rnd) { const [b, i] = find(save, id); if (i < 0) return 0; const j = job(save, hub, b.jobs[i]); if (!j.done) return 0; save.paid(j.pay, down(b, i)); board(save, hub, rnd); return j.pay; }
const canSwap = (save, hub) => (save.board || {}).day !== hub.day;
function swap(save, hub, id, rnd) { const [b, i] = find(save, id); if (i < 0 || b.day === hub.day) return false; save.setBoard({ ...down(b, i), day: hub.day }); board(save, hub, rnd); return true; }

/* ---------- when you say you're sure ---------- */
const FEW = 20;
/* how honest "I'm sure" is, in whole percents: { sure: { n, right, pc }, not: the same, enough, says }. Under twenty of either, it says so and draws no conclusion */
function honest([sure, right, maybe, well]) {
  const one = (n, r) => ({ n, right: r, pc: n ? Math.round(r / n * 100) : 0, enough: n >= FEW }), a = one(sure, right), b = one(maybe, well), left = FEW - sure;
  if (!a.enough) return { sure: a, not: b, says: `Say “I’m sure” ${left} more ${left === 1 ? 'time' : 'times'}, and this will tell you how often you’re right.`, tip: 'It takes twenty before the number means anything.' };
  const says = `When you say you’re sure, you’re right ${a.pc}% of the time.`, gap = b.enough ? a.pc - b.pc : null;
  const tip = a.pc >= 85 ? b.enough && b.pc >= 75 ? 'You know more than you let on. Try “I’m sure” a little more often.' : 'That’s well judged. When you feel sure on exam day, trust it and move on.' : a.pc >= 70 ? 'Close. When you feel sure, take one more look at the choice you like second best.' : gap !== null && gap < 8 ? 'Sure and not sure come out about the same. Before you lock one in, say to yourself why the others are wrong.' : 'A good few of the sure ones get away. Before you lock one in, say to yourself why the others are wrong.';
  return { sure: a, not: b, says, tip };
}
module.exports = { BUILT, COUNT, cured, carried, waits, words, stands, all, reached, check, board, job, ready, night, visit, collect, canSwap, swap, honest, could, FEW, SLOTS };
