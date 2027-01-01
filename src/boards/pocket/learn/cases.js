/* The practice by day (docs/boards/game/CLINIC.md, "Three things to do there"): who's in the waiting room, the one in the chair, and
   how a visit comes out. A patient is one of the hub's cases: a patient box and its two to six questions. Like the queue, everything
   here looks at the bank as it is now: a save holds only ids and what was picked, so a case that was added, edited or retired
   since needs no work here (docs/boards/game/LEARNING.md, rule 3).

   What a pick needs to know (ctx):
     bank      learn/bank.js make()
     cases     the hub's cases that can be asked, from cases(): [{ id, units, box, stim, items, added, from: the hub's own }]
     today     'YYYY-MM-DD'
     srs       { id: { t } }, the hub's review schedule: t is the last day a question was answered
     last(id)  the latest try: true, false, or null if it was never answered
     ready     { unit: 0 to 1 }, how ready each unit is */
'use strict';
const { day: room } = require('../data/day-rooms.js'); const { mode: MODES } = require('../data/balance.js');
const PER_DAY = 2, RIGHT = 25, WELL = 60, PASS = .6;      // two are waiting each day; $25 a right answer, $60 more when 60% of them are (CLINIC.md, "What things cost")
const BACK = 60, AGAIN = 3, NEW_DAYS = 14;                // days: a finished case comes back with a new face, one that was referred comes back, how long a new case goes first
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const daysFrom = (a, b) => { const n = s => { const p = s.split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2]) / 864e5; }; return n(b) - n(a); };
/* the same number for the same words, on every device */
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); return (h ^ h >>> 15) >>> 0; }
/* what a question says: a pick made before it was edited isn't a pick of it any more */
const words = q => hash(q.stem + '\n' + q.choices.join('\n'));

/* the cases that can be asked: whatever is left of each. One with nothing left is gone, and one whose picture couldn't load isn't asked blind */
function cases(list, bank, pictures = true) {
  return (Array.isArray(list) ? list : []).filter(c => isObj(c) && typeof c.id === 'string' && Array.isArray(c.box) && c.box.length && Array.isArray(c.items) && (pictures || !(c.stim || []).length))
    .map(c => ({ id: c.id, units: c.units || [], box: c.box, from: c, added: c.added || '', stim: c.stim || [], items: c.items.map(id => bank.byId.get(id)).filter(Boolean) })).filter(c => c.items.length);
}
/* how a case stands in the student's own record, answered here or in the Question Bank: the day it was last gone through (null: it
   hasn't been, whole), and how much of it is right now */
function stands(c, { srs = {}, last }) {
  const tried = c.items.filter(q => last(q.id) !== null && last(q.id) !== undefined), days = tried.map(q => (srs[q.id] || {}).t).filter(Boolean).sort();
  return { done: tried.length === c.items.length ? days[0] || null : null, right: c.items.filter(q => last(q.id) === true).length / c.items.length };
}
/* who else could come in today, best first: one who was referred and is back, one whose months are up, then new ones (the newest cases
   first, then from the units that need it most), then whoever was seen longest ago */
function order(ctx, not = []) {
  const { today } = ctx, no = new Set(not), all = ctx.cases.filter(c => !no.has(c.id)).map(c => ({ c, r: hash(c.id + today) / 2 ** 32, ...stands(c, ctx) }));
  const need = c => c.units.length ? Math.min(...c.units.map(u => (ctx.ready || {})[u] || 0)) : 1, since = x => x.done ? daysFrom(x.done, today) : Infinity, oldest = (a, b) => since(b) - since(a) || a.r - b.r;
  const back = all.filter(x => x.done && x.right < PASS && since(x) >= AGAIN).sort(oldest), due = all.filter(x => x.done && x.right >= PASS && since(x) >= BACK).sort(oldest);
  const fresh = all.filter(x => !x.done), added = fresh.filter(x => { const d = x.c.added && daysFrom(x.c.added, today); return x.c.added && d >= 0 && d <= NEW_DAYS; }).sort((a, b) => a.r - b.r);
  const rest = fresh.filter(x => !added.includes(x)).sort((a, b) => need(a.c) + a.r * .35 - need(b.c) - b.r * .35), seen = all.filter(x => x.done && since(x) > 0).sort(oldest);
  return [...new Set([...back.slice(0, 1), ...due.slice(0, 1), ...added, ...rest, ...back, ...due, ...seen])].map(x => x.c);
}
/* two in a row from one unit only when there's nobody else */
function some(ctx, n, not) {
  const from = order(ctx, not), got = []; while (got.length < n && from.length) { const used = new Set(got.flatMap(c => c.units)), i = from.findIndex(c => !c.units.some(u => used.has(u))); got.push(...from.splice(Math.max(0, i), 1)); } return got;
}
/* the day as it's saved: { day, ids: everyone who has come in today, seen: those who've been in the chair }. The same all day and on every
   device. raw: what's in the save, from today, another day, or not a day at all. not: who can't be waiting, since they're in the chair */
function day(raw, ctx, { perDay = PER_DAY, not = [] } = {}) {
  const ids = a => Array.isArray(a) ? [...new Set(a.filter(x => typeof x === 'string'))] : [], have = new Map(ctx.cases.map(c => [c.id, c]));
  const d = isObj(raw) && raw.day === ctx.today ? { day: ctx.today, ids: ids(raw.ids).filter(id => have.has(id)), seen: ids(raw.seen) } : { day: ctx.today, ids: [], seen: [] };
  if (d.ids.length < perDay) d.ids.push(...some(ctx, perDay - d.ids.length, [...d.ids, ...d.seen, ...not]).map(c => c.id));      // a new day, or someone's case was retired since this morning
  return d;
}
/* still in the waiting room: not seen here, nor gone through in the Question Bank today */
const waiting = (d, ctx) => d.ids.filter(id => !d.seen.includes(id)).map(id => ctx.cases.find(c => c.id === id)).filter(c => c && stands(c, ctx).done !== ctx.today);
/* one more, for a student who wants one. null: everyone there is has been in today */
function more(d, ctx, not = []) { const [c] = some(ctx, 1, [...d.ids, ...d.seen, ...not]); return c ? { ...d, ids: [...d.ids, c.id] } : null; }

/* ---------- the one in the chair ----------
   { v, case, ask: [question ids], who: { seed, name }, picks: { id: { p, s, w, f } }, end }
     case   the case's id; null for a visit with no box, which is any list of questions (the first patient of all has one: DP-10b)
     who    says which face and name they have (data/people.js), so they keep them until they've gone
     picks  p the choice, s sure or not, w what the question said then, f how its choices were laid out
     end    null until the last question; then { right, of, well, pay, each, gift, at }: each is what a right answer paid, at how far through Rounds */
const visit = (c, who, ask = c.items.map(q => q.id)) => ({ v: 1, case: c ? c.id : null, ask, who, picks: {}, end: null });
/* a visit from a save, or null when there's nothing of it left to ask or go over */
function load(raw, ctx) {
  if (!isObj(raw) || raw.v !== 1 || !Array.isArray(raw.ask) || !isObj(raw.picks) || !isObj(raw.who) || typeof raw.who.seed !== 'string') return null;
  if (raw.case !== null && !ctx.cases.some(c => c.id === raw.case)) return null;
  const v = { v: 1, case: raw.case, ask: raw.ask.filter(id => typeof id === 'string'), who: { seed: raw.who.seed, name: String(raw.who.name || '') }, picks: {}, end: null }, on = asked(v, ctx); if (!on.length) return null;
  for (const id in raw.picks) { const k = raw.picks[id]; if (v.ask.includes(id) && isObj(k) && Number.isInteger(k.p)) v.picks[id] = { p: k.p, s: k.s ? 1 : 0, w: k.w, f: isObj(k.f) ? k.f : null }; }
  const e = raw.end; if (isObj(e) && ['right', 'of', 'pay', 'at'].every(k => Number.isInteger(e[k]) && e[k] >= 0)) v.end = { right: e.right, of: e.of, well: !!e.well, pay: e.pay, each: Number.isInteger(e.each) ? e.each : RIGHT, gift: typeof e.gift === 'string' ? e.gift : null, at: e.at };
  return v;
}
/* the questions of a visit that are in the bank today, in order */
const asked = (v, ctx) => v.ask.map(id => ctx.bank.byId.get(id)).filter(Boolean);
/* what was picked, if the question still says what it did then */
const picked = (v, q) => { const k = v.picks[q.id]; return k && k.w === words(q) && k.p >= 0 && k.p < q.choices.length ? k : null; };
/* the next one to ask: { q, num, of }, or null once they've all been answered */
function next(v, ctx) { const on = asked(v, ctx), i = on.findIndex(q => !picked(v, q)); return i < 0 ? null : { q: on[i], num: i + 1, of: on.length }; }
function answer(v, q, { pick, sure, shown }) { v.picks[q.id] = { p: pick, s: sure ? 1 : 0, w: words(q), f: shown || null }; }
/* every question with what was picked, for Rounds and for the record. One that was edited after the visit ended is still gone over, as it is now, without the pick */
const rows = (v, ctx) => asked(v, ctx).map(q => { const k = picked(v, q); return { q, pick: k ? k.p : null, sure: !!k && !!k.s, shown: k ? k.f : null, ok: !!k && k.p === q.answer }; });
/* the last one is in: how it came out. gift: what they leave if it went well; rates: what a visit pays in this practice (rates()) */
function finish(v, ctx, gift = null, rates = { right: RIGHT, well: WELL }) {
  const r = rows(v, ctx), right = r.filter(x => x.ok).length, well = right / r.length >= PASS; v.end = { right, of: r.length, well, pay: right * rates.right + (well ? rates.well : 0), each: rates.right, gift: well ? gift : null, at: 0 }; return r;
}
/* what the rooms do by day: who comes in, and what a right answer and a visit that went well pay. levels: save.js's */
const perDay = levels => PER_DAY + room(levels, 'wait', 'patients') + room(levels, 'op2', 'patients');
const rates = (levels, mode) => { const k = (1 + room(levels, 'op2', 'more')) * (MODES[mode] ? MODES[mode].pay : 1); return { right: Math.round((RIGHT + room(levels, 'op', 'right')) * k), well: Math.round(WELL * k) }; };
module.exports = { perDay, rates, PER_DAY, RIGHT, WELL, PASS, BACK, AGAIN, hash, cases, stands, day, waiting, more, visit, load, asked, next, answer, rows, finish };
