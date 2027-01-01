/* The practice by day: who's in the waiting room, and a visit from the sofa to the goodbye. The rules are learn/cases.js's; this keeps the
   save, the page (ui/day.js) and the practice (world/clinic.js) in step with them. main.js hands it what it has: g is
     { engine, page, save, sync, sound, world(), context(), record(q, pick, sure), phase(), to(phase), lesson(id), home(), things(): what stands about, drawn again, seen(units, rows): a visit is over } */
'use strict';
const cases = require('./learn/cases.js'), { person } = require('./data/people.js'), { REGULARS } = require('./data/town.js'), M = REGULARS.marlo, { friends } = require('./rules/memory.js'), THINGS = require('./data/things.js'), sheets = require('./ui/day.js');
const MOOD = { sore: 0, sorely: 1, calm: 2, glad: 3, gladly: 4 };      // the frames of `patients` in tools/pocket/bake/frames.js
module.exports = function days(g) {
  const { engine, page, save, sync, sound } = g; let ctx = null, d = null, v = null, now = null, people = new Map();
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), caseOf = id => ctx.cases.find(c => c.id === id) || null, seedOf = (id, day) => id + ':' + day;
  /* whoever is in the chair. The first patient of all is somebody everyone knows (ui/opening.js) */
  const whose = () => ({ ...person(v.case ? caseOf(v.case).box : [], v.who), ...(!v.case && v.who.name === M.name ? { build: M.build, map: M.map, look: M.map, sex: 'm', child: false, gift: null, thanks: M.thanks, later: M.later, stays: true } : {}) });
  /* today, from the save and the bank as they are now */
  function look() {
    ctx = g.context(); v = cases.load(save.chair, ctx); if (!v && save.chair) save.setChair(null);
    d = cases.day(save.day, ctx, { perDay: cases.perDay(save.levels), not: v && v.case ? [v.case] : [] }); if (!same([d.day, d.ids, d.seen], save.day ? [save.day.day, save.day.ids, save.day.seen] : null)) save.setDay(d);
    people = new Map(); const taken = v ? [v.who.name] : []; for (const id of d.ids) { const p = person(caseOf(id).box, { seed: seedOf(id, d.day) }, taken); taken.push(p.name); people.set(id, p); }
    if (v) people.set(v.case, whose());
  }
  const waiting = () => cases.waiting(d, ctx).filter(c => !v || c.id !== v.case);
  const face = p => mood => { const W = g.world(), s = W.here('people') && W.sprite('patients'); return s ? W.still('patients', s.a[p.build][0] + MOOD[mood], { map: p.map, tag: ':' + p.map.map(m => m[1]).join('.'), amb: .36 }) : ''; };
  const card = (p, c) => ({ name: p.name, face: face(p), about: c ? String(c.box[0][1]) : '', stays: p.stays }), small = (id, p) => ({ id, n: p.child ? p.sex === 'm' ? 'kid0' : 'kid1' : p.sex === 'm' ? 'folk0' : 'folk1', look: p.look });
  /* whose pocket it is tonight, lying in the chair till Timmy's back: he can't go down in somebody who has gone home */
  const pocket = who => REGULARS[who] ? { id: 'pocket', n: REGULARS[who].n, look: REGULARS[who].map } : null;
  /* for world/clinic.js: who is where. who: they're here for tonight already, on the sofa while somebody else has the chair */
  const floor = who => ({ waiting: [...(v && who ? [pocket(who)] : []), ...waiting().map(c => small(c.id, people.get(c.id)))], chair: v ? small(v.case, people.get(v.case)) : pocket(who), friends: friends(save), nap: save.eve && save.eve.pal });      // nap: who came along last night, asleep on Mason
  /* for the practice's sheet (ui/screens.js): the one in the chair first. null: this hub has no cases */
  function list() {
    if (!ctx.cases.length) return null; const next = v && cases.next(v, ctx), on = v && people.get(v.case);
    return { chair: v ? { ...card(on, caseOf(v.case)), age: on.age, text: v.end ? 'You were going over it together.' : `Still in the chair. ${next ? `Carry on at question ${next.num} of ${next.of}.` : ''}` } : null,
      waiting: waiting().map(c => { const p = people.get(c.id); return { id: c.id, ...card(p, c), age: p.age, says: String((c.box.find(r => /complaint/i.test(r[0])) || c.box[1] || ['', ''])[1]), n: c.items.length }; }), more: !!cases.more(d, ctx, v && v.case ? [v.case] : []) };
  }
  function more() { const m = cases.more(d, ctx, v && v.case ? [v.case] : []); if (m) save.setDay(d = m); return !!m; }

  /* ---------- a visit ---------- */
  function call(id) { const c = caseOf(id), p = people.get(id); if (!c || !p || v) return; seat(cases.visit(c, { seed: seedOf(id, d.day), name: p.name })); }
  /* anyone at all can be put in the chair, with a box or without */
  function seat(visit) { v = visit; if (!people.has(v.case)) people.set(v.case, whose()); save.setChair(v); sync.soon(); g.world().seat(v.case); show(); }
  function show() {
    const c = v.case && caseOf(v.case), p = people.get(v.case), who = card(p, c); page.quiet(); g.world().seat(v.case);
    if (v.end) return rounds(who, c); const next = cases.next(v, ctx); if (!next) return finish();
    if (c && !Object.keys(v.picks).length && g.phase() !== 'meet') { sheets.meet(page, engine, { g: who, c, n: next.of, lesson: g.lesson('patient'), onGo: () => { if (g.phase() !== 'meet') return; sound.play('page'); question(who, c, next); }, onBack: () => { if (g.phase() !== 'meet') return; sound.play('tap'); v = null; save.setChair(null); g.world().unseat(c.id); g.home(); } }); return g.to('meet'); }
    question(who, c, next);
  }
  function question(who, c, { q, num, of }) { now = sheets.ask(page, engine, { g: who, c, q, num, of, onPick: () => sound.play('pick'), onLock: (sure, pick, shown) => lock(q, sure, pick, shown) }); g.to('chart'); }
  /* another tab or device may have finished this very visit since: then it's over here too, and isn't recorded or paid again */
  function elsewhere() { save.reread(); const at = cases.load(save.chair, ctx); if (at && at.end && at.who.seed === v.who.seed) { v = at; return true; } return !!(save.day && v.case && save.day.day === d.day && (save.day.seen || []).includes(v.case)) && ((v = null), true); }
  function lock(q, sure, pick, shown) {
    if (g.phase() !== 'chart') return; g.to('act'); sound.play('lock'); if (elsewhere()) return v ? show() : g.home();
    cases.answer(v, q, { pick, sure, shown }); if (cases.next(v, ctx)) { save.setChair(v); show(); } else finish();
  }
  /* the last answer: all of it is kept in one go, then every answer goes in the hub's record in order, once */
  function finish() {
    const p = people.get(v.case), rows = cases.finish(v, ctx, p.gift, cases.rates(save.levels, save.mode)); if (v.case && !d.seen.includes(v.case)) d.seen.push(v.case); save.visited({ chair: v, day: d, pay: v.end.pay, gift: v.end.gift }); sync.soon();
    rows.forEach(r => g.record(r.q, r.pick, r.sure)); if (v.case) { keep(rows); g.seen(caseOf(v.case).units, rows); } show();
  }
  /* the hub's own Cases set (widget/case-sets.js) shows it as done, with these answers */
  function keep(rows) {
    const S = engine.state, all = S.cases && typeof S.cases === 'object' ? S.cases : (S.cases = {}); all[v.case] = { a: Object.fromEntries(rows.map(r => [r.q.id, { p: r.pick, f: r.shown }])), done: 1, res: Object.fromEntries(rows.map(r => [r.q.id, r.ok ? 1 : 0])), t: Date.now() }; engine.save();
  }
  /* one that was edited since has no answer to go over any more */
  function rounds(who, c) {
    const rows = cases.rows(v, ctx).filter(r => r.pick !== null), at = v.end.at; if (at >= rows.length) return bye(who); const row = rows[at], go = k => () => { if (g.phase() !== 'rounds') return; v.end.at = k; save.setChair(v); sound.play('page'); show(); };
    sheets.rounds(page, engine, { g: who, c, row, num: at + 1, of: rows.length, pay: v.end.each, last: at === rows.length - 1, onNext: go(at + 1), onBack: at ? go(at - 1) : null }); sound.play(row.ok ? 'right' : 'wrong', at, .12); g.to('rounds');
  }
  function bye(who) {
    const p = people.get(v.case), { end: e, case: id } = v, W = g.world(), s = e.gift && W.here('people') && W.sprite('thanks');
    sheets.bye(page, { g: who, e, says: e.well ? p.thanks : p.later, right: e.each, well: e.pay - e.right * e.each, art: s ? W.still('thanks', s.a[e.gift][0], { amb: .5 }) : '', boxed: !!e.gift && save.far('thanks:' + e.gift) > THINGS[e.gift].start.length, still: W.calm, onDone: () => { if (g.phase() !== 'bye') return; v = null; save.setChair(null); sync.soon(); sound.play('door'); g.things(); if (!p.stays) W.out(id, { gift: e.gift && `${e.gift}:${save.far('thanks:' + e.gift)}`, glad: e.well }); g.home(); } });
    sound.play(e.well ? 'heal' : 'set'); sound.play('pay', 0, .3); g.to('bye'); sync.rewards(page);
  }
  return { look, list, floor, pocket, face, more, call, seat, carry: show, get busy() { return !!v; }, get sheet() { return now; }, get visit() { return v; }, get asking() { const next = v && cases.next(v, ctx); return next && next.q; }, get today() { return d; }, /* what the ones still waiting came about */ get units() { return d ? [...new Set(waiting().flatMap(c => c.units))] : []; } };
};
