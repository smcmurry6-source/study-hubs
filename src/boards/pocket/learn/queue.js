/* Which question comes next in a night (docs/boards/game/LEARNING.md, "Which question comes next"). A night is plain data
   and holds only ids. Every pick looks at the bank as it is now, so a retired id is passed over and an edited question
   comes as its new version.

   What a pick needs to know (ctx):
     bank      learn/bank.js make()
     today     'YYYY-MM-DD'
     planned   ids still open in the hub's Today's set
     srs       { id: { b, due, t } }, the hub's review schedule
     last(id)  the latest try: true, false, or null if it was never answered
     ready     { unit: 0 to 1 }, how ready each unit is; a missing one counts as least ready
     newLeft   how many unseen questions the day's plan still allows
     back      the first night after a week or more away: most of it is review, and nothing is new
     home      the units that live in this region, with those that have no region yet
     random()  0 to 1 */
'use strict';
const SHARE = { review: .5, region: .4, weak: .1 }, BACK = { review: .9, region: .08, weak: .02 }, RUN = 4, NEW_DAYS = 14, NEW_EXTRA = 2, SOON = 3, REST = 3;      // REST: a miss comes back three questions later at the soonest

const start = ({ units = null } = {}) => ({ v: 1, units: units && units.length ? units.slice() : null, asked: [], misses: [], count: { review: 0, region: 0, weak: 0 }, extra: 0, unit: null, run: 0, concept: null });
/* a night from a save: anything that doesn't read as one starts a new one */
function load(raw) {
  const n = start(); if (!raw || typeof raw !== 'object' || raw.v !== 1) return n;
  const ids = a => Array.isArray(a) ? a.filter(x => typeof x === 'string') : [];
  n.units = Array.isArray(raw.units) && ids(raw.units).length ? ids(raw.units) : null; n.asked = ids(raw.asked); n.misses = ids(raw.misses);
  for (const k in n.count) n.count[k] = Math.max(0, +(raw.count || {})[k] || 0);
  n.extra = Math.max(0, +raw.extra || 0); n.run = Math.max(0, +raw.run || 0);
  n.unit = typeof raw.unit === 'string' ? raw.unit : null; n.concept = typeof raw.concept === 'string' ? raw.concept : null;
  return n;
}
function dayOf(date, off) { const p = date.split('-').map(Number), d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + off)); return d.toISOString().slice(0, 10); }
const words = q => q.stem.length + (q.pbox ? JSON.stringify(q.pbox).length : 0) + (q.case ? 600 : 0);

/* { q, why, comeback } or null (an empty bank). It changes nothing: asked() does, once the question is on the sheet */
function next(night, ctx) {
  const { bank, today } = ctx, share = ctx.back ? BACK : SHARE, newLeft = ctx.back ? 0 : ctx.newLeft, srs = ctx.srs || {}, rnd = ctx.random || Math.random, asked = new Set(night.asked), planned = new Set(ctx.planned || []);
  const since = dayOf(today, -NEW_DAYS), soon = dayOf(today, SOON), only = night.units && new Set(night.units), home = new Set(ctx.home || []);
  const weakest = bank.units.filter(u => !only || only.has(u)).sort((a, b) => ((ctx.ready || {})[a] || 0) - ((ctx.ready || {})[b] || 0)).slice(0, 3);
  const P = { open: [], due: [], missed: [], soon: [], fresh: [], planNew: [], again: [], weak: [], added: [], other: [] }, any = [];
  for (const q of bank.list) {
    if (only && !only.has(q.lec)) continue; any.push(q); if (asked.has(q.id)) continue;
    const r = srs[q.id], last = ctx.last(q.id), seen = last !== null && last !== undefined, own = planned.has(q.id), here = only ? true : home.has(q.lec);
    if (r && r.t === today && !own) continue;                         // answered today already
    if (own) P[seen ? 'open' : 'planNew'].push(q);
    else if (r && r.due && r.due <= today) P.due.push(q);
    else if (seen && last === false) P.missed.push(q);
    else if (r && r.due && r.due <= soon) P.soon.push(q);
    else if (q.case) P.other.push(q);                                 // a case's question alone only when it's due, or nothing else is left
    else {
      if (!seen && q.added && q.added > since && q.added <= today) P.added.push(q);
      if (here) P[seen ? 'again' : 'fresh'].push(q);
      if (weakest.includes(q.lec)) P.weak.push(q);
      P.other.push(q);
    }
  }
  const fits = (q, strict) => strict > 1 ? !(q.concept && q.concept === night.concept) && !(q.lec === night.unit && night.run >= RUN) : strict ? !(q.concept && q.concept === night.concept) : true;
  const draw = (list, strict) => {
    const ok = list.filter(q => fits(q, strict)); if (!ok.length) return null;
    // the opening two are short, so a night gets moving
    if (night.asked.length < 2) { let best = null; for (let i = 0; i < 10; i++) { const q = ok[Math.floor(rnd() * ok.length)]; if (!best || words(q) < words(best)) best = q; } return best; }
    return ok[Math.floor(rnd() * ok.length)];
  };
  const late = (list, strict) => { const ok = list.filter(q => fits(q, strict)); ok.sort((a, b) => srs[a.id].due < srs[b.id].due ? -1 : srs[a.id].due > srs[b.id].due ? 1 : 0); return draw(ok.slice(0, 6), 0); };
  const pick = {
    review: s => draw(P.open, s) || late(P.due, s) || draw(P.missed, s) || late(P.soon, s),
    region: s => draw(P.planNew, s) || (newLeft > 0 ? draw(P.fresh, s) || draw(P.again, s) : draw(P.again, s) || draw(P.fresh, s)),
    weak: s => draw(P.weak, s),
  };
  const n = night.asked.length, order = Object.keys(share).sort((a, b) => (share[b] * (n + 1) - night.count[b]) - (share[a] * (n + 1) - night.count[a]));
  for (const s of [2, 1, 0]) {
    if (s === 2 && !ctx.back && night.extra < NEW_EXTRA && n >= 3 + night.extra * 5) { const q = draw(P.added, s); if (q) return { q, why: 'added', comeback: false }; }
    // reviews are up to half, or nine in ten coming back: past that they only fill in when nothing else is left
    const full = night.count.review >= Math.ceil((n + 1) * share.review);
    for (const k of order) { if (k === 'review' && full) continue; const q = pick[k](s); if (q) return { q, why: k, comeback: false }; }
    const q = draw(P.other, s); if (q) return { q, why: 'other', comeback: false };
    if (full) { const r = pick.review(s); if (r) return { q: r, why: 'review', comeback: false }; }
  }
  // a bank smaller than the night: the ones asked longest ago come round again
  const left = any.sort((a, b) => night.asked.lastIndexOf(a.id) - night.asked.lastIndexOf(b.id));
  if (left.length) return { q: left[0], why: 'again', comeback: false };
  return only ? next({ ...night, units: null }, ctx) : null;          // every chosen unit is gone from the bank
}
/* a miss coming back: another question on the same concept when the bank has one, else the same one again. null when
   nothing missed can come back yet */
function comeback(night, ctx) {
  const asked = new Set(night.asked), rnd = ctx.random || Math.random;
  for (const id of night.misses) {
    const was = ctx.bank.byId.get(id); if (!was) continue;            // retired since
    if (night.asked.length - night.asked.lastIndexOf(id) < REST) continue;      // time to forget it a little
    if (was.lec === night.unit && night.run >= RUN) continue;         // nor as a fifth in a row from one unit (its twin below can be from another unit, so that is checked too)
    const twins = (ctx.bank.byConcept.get(was.concept) || []).filter(q => !asked.has(q.id) && !(q.lec === night.unit && night.run >= RUN)), alone = twins.filter(q => !q.case), from = alone.length ? alone : twins;
    return { q: from.length ? from[Math.floor(rnd() * from.length)] : was, why: 'comeback', comeback: true, of: id };
  }
  return null;
}
/* the picked question is on the sheet */
function asked(night, p) {
  night.asked.push(p.q.id); if (p.of) night.misses = night.misses.filter(x => x !== p.of);
  if (p.why in night.count) night.count[p.why]++; if (p.why === 'added') night.extra++;
  night.run = p.q.lec === night.unit ? night.run + 1 : 1; night.unit = p.q.lec; night.concept = p.q.concept || null;
}
/* a missed question comes back once in a night */
function answered(night, p, correct) { if (!correct && !p.comeback && !night.misses.includes(p.q.id)) night.misses.push(p.q.id); }
module.exports = { start, load, next, comeback, asked, answered };
