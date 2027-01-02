// The people of Deep Pocket's practice (docs/boards/game/CLINIC.md, "People" and "Keepsakes"), with no page: where they walk, what they say and when, what the staff do by night, and
// what can only be earned.      node --test tools/ci/game-people.test.js
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), eq = assert.deepEqual, ok = assert.ok;
const src = '../../src/boards/pocket/', data = f => require(src + 'data/' + f), STAFF = data('staff.js'), { STAFF: FACE, REGULARS, AFTER } = data('town.js'), TALK = data('talk.js'), THINGS = data('things.js'), ROOMS = data('rooms.js'), GERM = data('germs.js'), PEOPLE = data('people.js');
const PLAN = require(src + 'world/plan.js'), FREE = require(src + 'world/free.js'), ART = require(src + 'world/atlas.js'), P = require(src + 'rules/place.js'), T = require(src + 'rules/talk.js'), N = require(src + 'rules/night.js'), F = require(src + 'rules/fight.js'), tonight = require(src + 'rules/tonight.js'), queue = require(src + 'learn/queue.js'), saves = require(src + 'save.js');
const keys = Object.keys, every = l => Object.fromEntries(keys(ROOMS).map(id => [id, l])), all = () => true, clone = x => JSON.parse(JSON.stringify(x));
const store = (was = {}) => ({ m: { ...was }, getItem(k) { return k in this.m ? this.m[k] : null; }, setItem(k, v) { this.m[k] = String(v); } }); let clock = Date.UTC(2027, 0, 1); const box = st => saves.open(st || store(), () => ++clock);

/* ---------- where they walk ---------- */
const S = PLAN.SIZE / 16, points = l => { const out = []; for (let i = 1; i < l.length; i++) { const [a, b] = l[i - 1], [c, d] = l[i], n = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / 3)); ok(a === c || b === d, `one way at a time: ${l[i - 1]} to ${l[i]}`); for (let k = 0; k <= n; k++) out.push([a + (c - a) * k / n, b + (d - b) * k / n]); } return out; };
const roomAt = ([x, z]) => keys(PLAN.ROOM).find(id => { const r = PLAN.ROOM[id]; return x >= r.x && x < r.x + PLAN.SIZE && z >= r.z && z < r.z + PLAN.SIZE; });
/* the stepping stones in the middle of the two gardens are for stepping on. The floor there: is it bare at this level, and is it out of bounds for whatever a player puts down? */
function walk(l, why, seat) {
  for (const level of [1, 2, 3]) { const b = P.board(every(level)); points(l).forEach((p, i, line) => { const id = roomAt(p); if (!id) return; const r = PLAN.ROOM[id], c = Math.floor((p[0] - r.x) / S), q = Math.floor((p[1] - r.z) / S), bits = [...FREE[id][level - 1][0]].flatMap(h => [8, 4, 2, 1].map(k => +!!(parseInt(h, 16) & k)));
    ok(!b.fits({ room: id, side: 'f', c, r: q, turn: 0 }, 'plant'), `${why}: a plant could stand in the way at ${p} in ${id}, level ${level}`); if (!(seat && i >= line.length - seat) && !(['garden', 'terrarium'].includes(id) && Math.hypot(p[0] - r.x - 68, p[1] - r.z - 84) < 8)) ok(!bits[q * 16 + c], `${why}: furniture at ${p.map(Math.round)} (square ${c}, ${q}) in ${id}, level ${level}`); }); }
}
test('everyone gets to their desk, their seat and each other without walking through anything, wherever a player puts things', () => {
  for (const id of T.IDS) for (const stands of id === 'marlo' || AFTER[id] ? [all, r => ['op', 'wait'].includes(r)] : [all]) { const p = PLAN.post(id, stands); ok(p, id); ok(p.length && [0, 1, 2, 3].includes(p.dir), id); const sit = p.set === 'sit' ? 6 : p.y > 9 ? 12 : 0; walk([p.hub, ...p], id, sit); walk([p.hub, [p.near[0], p.hub[1]], p.near], `whoever comes to see ${id}`); ok(Math.hypot(p.near[0] - p.at(-1)[0], p.near[1] - p.at(-1)[1]) > 7, `${id}: not on their toes`); }
  for (const id in PLAN.ROOM) { const h = [PLAN.ROOM[id].x + PLAN.HUB[0], PLAN.ROOM[id].z + PLAN.HUB[1]]; for (const [a, b] of PLAN.RING) walk([h, [h[0] + a, h[1]], [h[0] + a, h[1] + b]], 'an errand to ' + id); }
  const at = PLAN.post('ines', all).hub; walk([at, [at[0], at[1] - 12], [at[0] - 8, at[1] - 12]], 'Ines at the chair'); walk([[68, 196], ...PLAN.STEP], 'the front step');
});
test('their desks are where they say, one each, and nobody is without their room but Marlo, and the two who come after the end of the story', () => {
  eq(keys(STAFF).sort(), keys(FACE).sort()); for (const id in STAFF) { eq(PLAN.ROOM[STAFF[id].room].desk[0], id); ok(PLAN.ERRANDS[id].every(r => PLAN.ROOM[r]), id); } for (const id in REGULARS) eq(PLAN.ROOM[REGULARS[id].room].seat[0], id);
  for (const id of T.IDS) eq(!!PLAN.post(id, r => r === 'op' || r === 'wait'), ['rosa', 'ines', 'marlo', ...keys(AFTER)].includes(id), id);
  for (const k of [...Object.values(FACE), ...Object.values(REGULARS), AFTER.linwood]) { ok(ART.sheets.people.s.patients.a[k.build], k.build); ok(k.map.every(m => m.every(Number.isInteger))); }
  const cast = [...keys(STAFF).map(k => STAFF[k].name), ...Object.values(REGULARS).map(r => r.name.split(' ').at(-1)), 'Mason']; eq(new Set(cast).size, cast.length); const names = Object.values(PEOPLE.NAMES).flat(2); eq(cast.filter(n => names.includes(n)), [], 'a patient with the name of somebody who works here');
});

/* ---------- what they say ---------- */
const lines = [...keys(TALK.staff).flatMap(id => TALK.staff[id].lines.map(l => [id, l])), ...keys(TALK.regulars).flatMap(id => TALK.regulars[id].map(l => [id, l])), ...TALK.floss.map(l => ['floss', l]), ...TALK.gone.map(l => ['gone', l])], spoken = [...lines.map(([id, l]) => [id, T.words(l), T.needs(l)]), ...TALK.pairs.flatMap(([a, b, need, ...l]) => l.map((t, i) => [i % 2 ? b : a, t, need, b]))];
/* the end of the story, in its order (rules/finale.js): each part of it is true from then on. weeks:1 to weeks:5, how long Dr. Linwood has been coming by; short, the best time up the lighthouse */
const LAST = ['home1', 'home2', 'home3', 'home4', 'home5', 'polite', 'steps', 'lamps', 'pillow', 'soup', 'wound', 'job', 'sunday', 'glass', 'door', 'weeks:1', 'weeks:2', 'weeks:3', 'weeks:4', 'weeks:5', 'short', 'f:rosa:5', 'dot2', 'juno1', 'juno3', 'gus3', 'pip2', 'pip3', 'f:marlo:5', 'f:pip:5'];
const KNOWN = new Set(['winter', 'spring', 'summer', 'fall', 'snow', 'rain', 'fog', 'morning', 'evening', 'night', 'won', 'lost', 'again', 'made', 'bloom', 'told1', 'told2', 'told3', 'friends', 'gifts', 'cases', 'decor', 'pets', 'fern1', ...LAST]);
test('everybody has things to say, short enough to read over a head, and each of them once', () => {
  eq(keys(TALK.staff).sort(), keys(STAFF).sort()); eq(keys(TALK.regulars).sort(), [...keys(REGULARS), ...keys(AFTER)].sort()); for (const id in TALK.staff) ok(TALK.staff[id].hello && TALK.staff[id].lines.length > 10, id); for (const id in TALK.regulars) ok(TALK.regulars[id].length > (AFTER[id] ? 7 : 12), id);
  const texts = spoken.map(s => s[1]).filter(t => t.length > 12); eq(texts.filter((t, i) => texts.indexOf(t) !== i), []); for (const [id, t] of spoken) ok(t.length < 111 && !/["']/.test(t), `${id}: ${t}`); for (const [a, b, , ...l] of TALK.pairs) ok(T.IDS.includes(a) && T.IDS.includes(b) && a !== b && l.length > 1 && l.length < 6, a + b);
  for (const [id, , need] of spoken) for (const w of need.split(' ').filter(Boolean).map(w => w.replace('!', ''))) { const [k, v] = w.split(':'); ok(KNOWN.has(w) || k === 'room' && ROOMS[v] || k === 'staff' && STAFF[v] || k === 'in' && T.IDS.includes(v), `${id}: ${w}`); }
});
/* the words that say something has happened, or is so, and what has to be true for that. them: rooms the speaker is only ever in once they stand */
const SAYS = [[/\{friend\}/, ['made']], [/\bsnow|plow/i, ['snow', 'winter']], [/\brain|dripping|drying/i, ['rain', 'won']], [/\bfog\b/i, ['fog']], [/\bspring (has|is)|tulip|blossom|lambs|pollen|strawberry/i, ['spring']], [/pumpkin|\bleaf in|leaves (fall|in)|raked|geese/i, ['fall']], [/too hot|too much sun|sun hats|fan on/i, ['summer']],
  [/Timmy (came|win)|came back grinning|last night, were|rough one|that you.d win|good night, was/i, ['won', 'lost']], [/\braft\b/i, ['told3']], [/logbook|toothbrush/i, ['told2']], [/thank-you on|left (us )?a (plant|note)/i, ['gifts']], [/came up down there|they flower/i, ['bloom']], [/terrarium|glass house/i, ['room:terrarium', 'friends']], [/new furniture|done the place up/i, ['decor']], [/second (try|time)/i, ['again']], [/that garden|on the garden/i, ['room:garden']]];
test('nobody speaks of what hasn’t happened', () => {
  for (const [id, t, need, b] of spoken) { const on = need.split(' '); for (const [says, any] of SAYS) if (says.test(t)) ok(any.some(w => on.includes(w)), `${id}: "${t}" needs one of ${any}`);
    for (const s in STAFF) if (s !== 'rosa' && s !== id && s !== b && new RegExp(`\\b${STAFF[s].name}\\b`).test(t)) ok(on.includes('staff:' + s), `${id}: "${t}" needs staff:${s}`); if (id !== 'marlo' && b !== 'marlo' && /\bMarlo/.test(t)) ok(/told/.test(need) || on.some(w => LAST.includes(w)), t); for (const [a, x] of [['pip', /Pip’s about/], ['gus', /Gus has been/], ['quill', /Quill wants/]]) if (x.test(t)) ok(on.includes('in:' + a), t); ok(!/question|percent|score|streak/i.test(t), t); if (/Linwood/.test(t)) ok(on.some(w => LAST.includes(w)), `nobody says whose house it is before the end of the story: ${t}`); }
  for (const [a, b, need] of TALK.pairs) for (const s of [a, b]) { if (STAFF[s] && s !== 'rosa') ok(need.includes('staff:' + s), `${a} and ${b}`); if (s === 'marlo') ok(/told/.test(need) || need.split(' ').some(w => LAST.includes(w)) || AFTER[a] || AFTER[b], `${a} and ${b}`); }
});
test('the day before the end of the story, everybody has one thing to say about the house across the street, and nobody says whose it is', () => {
  const told = r => [1, 2, 3].map(n => [`told:${r}:${n}:after`, 1]), all = keys(T.TELLS), of = best => { const a = saves.open(store(), () => NOW); for (const k in best) a.mark(k, best[k]); return T.facts(a, sky('spring'), [], NOW).has('across'); }; eq(all.length, 8);
  eq(keys(TALK.across).sort(), [...all.filter(r => r !== 'gumwood').map(r => T.TELLS[r]), 'marlo', 'rosa'].flat().sort()); for (const [id, t] of Object.entries(TALK.across)) ok(t.length < 111 && !/["']|Linwood|Floss\b/.test(t), `${id}: ${t}`);
  ok(!of({})); ok(!of(Object.fromEntries(all.slice(1).flatMap(told)))); ok(of(Object.fromEntries(all.flatMap(told)))); ok(!of({ ...Object.fromEntries(all.flatMap(told)), home1: 1 }), 'only until somebody has gone');
});
const sky = (name, part = 'morning', wet = {}) => ({ s: { name }, part, wet: { snow: 0, rain: 0, fog: 0, ...wet } }), NOW = Date.UTC(2027, 0, 2);
test('what is true is read from the save and the sky, and a night is talked about for two days', () => {
  const a = saves.open(store(), () => NOW); eq([...T.facts(a, sky('winter'), [], NOW)].sort(), ['morning', 'room:op', 'room:wait', 'winter']);
  a.earn(5000); a.buy('hygiene'); ok(a.hire('theo')); a.mark('friend:trep', 1); a.mark('told:gumwood:1:after', 1); a.tally({ pets: 1 }); a.setEve({ won: true, who: 'patient2', friends: ['trep'], bloom: true, again: true });
  const on = T.facts(a, sky('fall', 'evening', { rain: 1 }), ['dot'], NOW + 1000); for (const w of ['fall', 'evening', 'rain', 'won', 'again', 'made', 'bloom', 'told1', 'friends', 'pets', 'room:hygiene', 'staff:theo', 'in:dot']) ok(on.has(w), w); for (const w of ['lost', 'told2', 'gifts', 'decor', 'snow', 'cases']) ok(!on.has(w), w);
  const later = T.facts(a, sky('fall'), [], NOW + 3 * 864e5); for (const w of ['won', 'lost', 'again', 'made', 'bloom']) ok(!later.has(w), w); eq(T.fill('{friend}!', a), 'Trep!'); a.setEve({ won: false, who: 'x', friends: [], bloom: false, again: false }); const lost = T.facts(a, sky('fall'), [], NOW + 1000); ok(lost.has('lost') && !lost.has('won') && !lost.has('made'));
});
test('every line comes up sometime, none while its list isn’t true, and nothing twice until the rest has been said', () => {
  const worlds = []; for (const s of ['winter', 'spring', 'summer', 'fall']) for (const part of ['morning', 'evening', 'night']) for (const wet of ['', 'snow', 'rain', 'fog']) for (const end of ['won', 'lost', 'won again made bloom']) for (const last of [['fern1'], LAST]) worlds.push(new Set([s, part, ...last, wet, ...end.split(' '), 'told1', 'told2', 'told3', 'friends', 'gifts', 'cases', 'decor', 'pets', ...keys(ROOMS).map(r => 'room:' + r), ...keys(STAFF).map(r => 'staff:' + r), ...T.IDS.map(r => 'in:' + r)]));
  const bare = new Set(['spring', 'morning', 'told1', 'room:op', 'room:wait']), lists = { ...Object.fromEntries(keys(TALK.staff).map(k => [k, TALK.staff[k].lines])), ...TALK.regulars, floss: TALK.floss, gone: TALK.gone };
  for (const k in lists) { const l = lists[k], came = new Set(); for (const t of [...worlds, bare]) { let heard = []; const can = l.filter(x => T.fits(T.needs(x), t)).length; ok(can > 1, `${k} has ${can} things to say`); const run = []; for (let n = 0; n < can * 2; n++) { const got = T.pick(l, t, heard, n * 7 + 1); ok(T.fits(T.needs(l[got.at]), t)); if (n) ok(got.at !== run.at(-1), k); run.push(got.at); heard = got.heard; came.add(got.at); } eq(new Set(run.slice(0, can)).size, can, k); } eq(l.filter((x, i) => !came.has(i)).map(T.words), [], k); }
  eq(T.pick([['x', 'snow']], bare, [], 0), null); const met = new Set(); for (const t of worlds) for (const p of TALK.pairs) { let heard = []; for (let i = 0; i < 3; i++) { const got = T.pair(TALK.pairs, p[0], p[1], t, heard); if (got) { ok(T.fits(TALK.pairs[got.at][2], t)); met.add(got.at); heard = got.heard; } } } eq(met.size, TALK.pairs.length); eq(T.pair(TALK.pairs, 'dot', 'dot', bare, []), null);
});
test('up to three regulars a day, only once the room they like stands, and not the same three every day', () => {
  eq(T.today({ op: 1, wait: 1 }, {}, 'a'), []); eq(T.today({ op: 1, wait: 1 }, { 'told:gumwood:1:after': 1 }, 'a'), ['marlo']); eq(T.today({ op: 1, wait: 1, break: 1 }, {}, 'a'), ['dot']); const seen = new Set(), sets = new Set();
  for (let d = 0; d < 60; d++) { const t = T.today(every(1), { 'told:gumwood:1:after': 1 }, '2027-02-' + d); eq(t.length, 3); eq(t, T.today(every(1), { 'told:gumwood:1:after': 1 }, '2027-02-' + d)); t.forEach(x => seen.add(x)); sets.add(t.slice().sort().join()); } eq(seen.size, keys(REGULARS).length); ok(sets.size > 20);
});

/* ---------- what the staff do by night ---------- */
test('each of the staff does one thing by night, and it is what their card says', () => {
  const n = (...staff) => N.create({ seed: 9, staff }), bag = x => x.bag.map(c => c.id); eq(bag(n('kit')).filter(i => i === 'gel').length, bag(n()).filter(i => i === 'gel').length + 1); ok(STAFF.kit.text.includes('Topical gel'));
  const t = n('theo'), size = t.bag.length, u = t.bag[2].u; N.trim(t, u); eq([t.bag.length, t.bag.some(c => c.u === u), t.trim], [size - 1, false, 0]); N.trim(t, t.bag[0].u); eq(t.bag.length, size - 1, 'only one'); const late = n('theo'); N.go(late, 0); N.trim(late, late.bag[0].u); eq(late.bag.length, size, 'and only before the first stop'); const none = n(); N.trim(none, none.bag[0].u); eq(none.bag.length, size);
  for (let seed = 1; seed < 60; seed++) { const a = N.create({ seed, staff: ['amara'] }), germs = a.path.stops.flat().filter(s => s.kind === 'germ'); ok(germs.every(s => s.who.length > 0 && s.who.every(id => GERM.GERMS[id])), 'who is there'); eq(N.create({ seed }).path.stops.flat().some(s => s.who), false); const k = N.ways(a).find(i => a.path.stops[0][i].kind === 'germ'); if (k === undefined) continue; const who = a.path.stops[0][k].who.slice(); N.go(a, k); eq(a.fight.foes.map(f => f.id), who, 'and it is them'); }
  const hands = staff => { const s = F.create({ seed: 3, staff, foes: [{ id: 'gingi', hp: 400, tartar: 0 }] }), l = []; for (let k = 0; k < 2; k++) { F.answer(s, true, false); l.push(s.hand.length); F.endTurn(s); } return l; }; eq([hands([]), hands(['ines'])], [[5, 5], [6, 5]]); ok(STAFF.ines.text.includes('6 instruments'));
  const w = F.create({ seed: 3, staff: ['wes'] }); F.answer(w, true, false); w.energy = 9; const DEF = data('instruments.js').DEF, set = keys(DEF).find(id => DEF[id][0].cost > 0 && /\bSet\b/.test(JSON.stringify(DEF[id][0]))); if (set) { w.hand.unshift({ u: 901, id: set, up: 0 }, { u: 902, id: set, up: 0 }); F.play(w, 0); eq(w.energy, 9, 'the first is free'); F.play(w, 0); ok(w.energy < 9, 'the second is not'); }
  const all6 = N.create({ seed: 4, staff: keys(STAFF) }), back = tonight.unpack(clone(tonight.pack({ night: all6, q: queue.start(), given: 0, missed: [], asked: null }))); eq([back.night.staff, back.night.trim, back.night.path], [keys(STAFF), 1, all6.path]);
});
test('somebody is hired once, on one device or two, only with the money for it, and is not a room', () => {
  const a = box(), b = box(); eq([a.staff, a.hire('theo')], [[], false]); a.earn(1000); b.take(clone(a.data)); ok(a.hire('theo')); ok(!a.hire('theo')); eq([a.staff, a.money, a.rooms, keys(a.levels)], [['theo'], 100, [], ['op', 'wait']]); ok(b.hire('theo')); a.take(clone(b.data)); eq([a.staff, a.money], [['theo'], 100], 'paid for once');
  a.tally({ sure: 1, right: 1 }); b.tally({ sure: 1, right: 0 }); a.take(clone(b.data)); eq([a.tallied('sure'), a.tallied('right'), a.tallied('back')], [2, 1, 0]); const st = store(), c = box(st); c.say('rosa', [1, 2]); eq([c.said('rosa'), c.said('kit')], [[1, 2], []]); ok(!JSON.stringify(c.data).includes('said')); eq(box(st).said('rosa'), [1, 2]);
});

/* ---------- what can't be bought ---------- */
test('a keepsake is there once it’s earned, never before, once, and can be put on any wall with room', () => {
  const kept = keys(THINGS).filter(k => THINGS[k].needs); ok(kept.length > 5); eq(kept.filter(k => THINGS[k].price), []); for (const s of ['winter', 'spring', 'summer', 'fall']) ok(kept.includes('k-' + s)); for (const r in data('story.js').STORY) ok(kept.includes('k-' + r), `${r}: something from its boss`); for (const id in GERM.GERMS) eq(kept.includes('pal-' + id), GERM.GERMS[id].role === 'small', id);
  // the two from the opening came later than the rest: a practice that had everything already finds each thing where it was
  const had = Object.fromEntries(kept.filter(k => k !== 'k-diploma' && k !== 'k-jar').map(k => [k, 1])); for (const l of [1, 3]) { const was = P.settle(had, every(l), {}), now = P.settle({ ...had, 'k-diploma': 1, 'k-jar': 1 }, every(l), {}); for (const t of was) eq(now.find(n => n.id === t.id).spot, t.spot, t.id); ok(now.find(n => n.id === 'k-diploma:1').spot && now.find(n => n.id === 'k-jar:1').spot); }
  const none = box(); eq(P.kept(none), []); ok(kept.every(k => !P.counts(none)[k])); for (const k of kept) { const a = box(), [what, far] = THINGS[k].needs; if (far > 1) { a.mark(what, far - 1); eq(P.kept(a), [], k); } a.mark(what, far); eq(P.kept(a), kept.filter(x => THINGS[x].needs[0] === what && THINGS[x].needs[1] <= far)); eq(P.counts(a)[k], 1); a.mark(what, far + 4); eq(P.counts(a)[k], 1, 'one of it');
    for (const l of [1, 2, 3]) { const list = P.settle(P.counts(a), every(l), {}); ok(P.open(list, k + ':1', every(l), 0).length > 20, `${k} at level ${l}`); } const two = P.settle(P.counts(a), { op: 1, wait: 1 }, {}); eq(!!two[0].spot, THINGS[k].start.length > 0, k); ok(P.open(two, k + ':1', { op: 1, wait: 1 }, 0).length > 5, k); ok(ART.sheets.people.s[THINGS[k].art[0]].a[THINGS[k].art[1]], k); }
});

test('each visit retraces the reserved aisle instead of cutting across movable furniture', () => {
  for (const [id, room] of Object.entries(PLAN.ROOM)) {
    if (!room.visit) continue;
    const route = PLAN.visitPath(room.visit);
    eq(route.at(-1), room.visit.by?.at(-1) || [room.visit.x, room.visit.z]);
    for (const level of [1, 2, 3]) {
      const floor = P.board(every(level));
      for (const [x, z] of points(route.concat(route.slice().reverse()))) {
        const s = { room: id, side: 'f', turn: 0, c: Math.floor(x / S), r: Math.floor(z / S) };
        ok(!floor.fits(s, 'plant'), id + ' level ' + level + ' at ' + x + ', ' + z);
      }
    }
  }
});

test('a changing zoom keeps its anchor and the camera covers the same ground at 30, 60 and 120 Hz', () => {
  const { follow } = require(src + 'world/motion.js');
  for (const hz of [30, 60, 120]) {
    const v = { s: .6, ts: 4, ax: 325, tax: 48.75, ay: 500, tay: 75, x: -50, tx: 130, y: 20, ty: 200 };
    for (let i = 1; i <= hz; i++) {
      follow(v, 1 - Math.exp(-7 / hz));
      const t = 1 - Math.exp(-7 * i / hz);
      ok(Math.abs(v.ax * v.s - 195) < 1e-9 && Math.abs(v.ay * v.s - 300) < 1e-9, 'center at ' + hz);
      ok(Math.abs((v.x + 50) * v.s - 720 * t) < 1e-9 && Math.abs((v.y - 20) * v.s - 720 * t) < 1e-9, 'pan at ' + hz);
    }
  }
});

test('a contact pause ends inside the frame and sparks bounce consistently even after a dropped frame', () => {
  const { advance } = require(src + 'world/motion.js'), sparks = require(src + 'world/sparks.js');
  for (const hz of [10, 30, 60, 120]) {
    const w = { stopT: 55 }; let time = 0;
    for (let i = 0; i < hz; i++) time += advance(w, 1 / hz);
    ok(Math.abs(time - .9472) < 1e-10 && w.stopT === 0);
  }
  function at(hz) {
    let pos;
    const world = sparks({ E: { fx(k, x, y) { pos = [x, y]; } } });
    world.bit({ x: 1, y: 14, vx: 90, vy: -250, floor: 0, g: 200, dr: 1 });
    for (let i = 0; i < hz / 10; i++) world.moveBits(1 / hz);
    world.drawBits(b => b.x, b => b.y);
    ok(pos[1] > 0 && pos[1] < 14);
    return pos;
  }
  for (const hz of [10, 30, 60]) eq(at(hz), at(120));
});

test('drawing follows main-thread load and GPU completion without slowing the game clock', () => {
  const { canDraw } = require(src + 'world/motion.js');
  for (const hz of [30, 60, 90, 120]) {
    let frames = 0, last = 0;
    for (let i = 1; i <= hz; i++) {
      const now = i * 1000 / hz;
      if (canDraw(now - last, 4, true, 0, 0)) { frames++; last = now; }
    }
    eq(frames, 30);
    ok(canDraw(1000 / hz, 2, false, 1, 12));
  }
  ok(!canDraw(40, 25, true, 0, 0));
  ok(canDraw(50, 25, true, 0, 0));
  ok(!canDraw(120, 4, false, 1, 80));
  ok(canDraw(81, 4, false, 0, 80));
  ok(!canDraw(100, 4, false, 3, 12));
});

test('the picture gets simpler only under lasting GPU pressure, and never goes back and forth', () => {
  const { governor, density, REGION, PLAIN } = require(src + 'world/motion.js'), run = (g, n, cost) => { let l; for (let i = 0; i < n; i++) l = g(typeof cost === 'function' ? cost(l) : cost); return l; };
  const g = governor(); eq(run(g, 14, 30), 0); eq(run(g, 1, 17), 0); eq(run(g, 15, 30), 1);      // one stall is nothing; fifteen late frames are
  eq(run(g, 30, 30), 2); eq(run(g, 599, 17), 2); eq(run(g, 12, 17), 1);
  eq(run(governor(), 1, 61), 2);      // far too much: the least at once
  // a GPU that only keeps up with less: it tries for more again, but ever more rarely
  const h = governor(); let level = 0, changes = 0;
  for (let i = 0; i < 36000; i++) { const l = h(level ? 17 : 34); if (l !== level) changes++; level = l; }
  ok(changes <= 9, `${changes} changes in ten minutes`);
  // a fight has two finer steps to give up before its lights: each is less to draw than the one before, and the last is the practice's least
  // a region begins as its art is. It's drawn finer soon, if nothing was ever late; a slow machine is never given more than that
  const from = () => governor(REGION.length - 1, PLAIN); eq(REGION[PLAIN].join(), '0,1'); eq(run(from(), 44, 17), PLAIN); eq(run(from(), 400, 17), 0);
  let least = 9; const slow = from(); run(slow, 3000, l => { least = Math.min(least, l === undefined ? 9 : l); return 30; }); eq(least, PLAIN);
  // where finer is too much, it's tried once and taken back by one step, even when it's far too much
  let tries = 0, was = PLAIN; const most = []; run(from(), 3000, l => { if (l < was) tries++; if (l !== undefined) { was = l; most.push(l); } return l < PLAIN ? 70 : 17; }); ok(tries <= 3, tries + ' tries'); ok(Math.max(...most) === PLAIN, 'never under plain');
  const f = governor(REGION.length - 1); eq(run(f, 15, 30), 1); eq(run(f, 30, 30), 2); eq(run(f, 200, 30), 4); eq(REGION.map(r => r[0]).join(), '0,0,0,1,2'); ok(REGION.every((r, i) => !i || r[1] <= REGION[i - 1][1]));
  eq(density(3, 0), 3); eq(density(3, 1), 1.5); eq(density(3, 2), 1); eq(density(.8, 2), .8);
});
