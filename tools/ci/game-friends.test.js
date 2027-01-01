// The friendship scenes of Deep Pocket (docs/boards/game/FINALE.md, "Friendship"), with no page: every word is the script's, and each comes when the script says, once, one a day.
//      node --test tools/ci/game-friends.test.js
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), eq = assert.deepEqual, ok = assert.ok;
const src = '../../src/boards/pocket/', WORDS = require(src + 'data/friends.js'), F = require(src + 'rules/friends.js'), M = require(src + 'rules/memory.js'), E = require(src + 'rules/finale.js'), saves = require(src + 'save.js'), { STAFF, REGULARS, AFTER } = require(src + 'data/town.js'), { REGIONS } = require(src + 'data/regions.js');
const DAY = 864e5, T0 = Date.UTC(2027, 0, 4, 18), at = d => T0 + d * DAY;      // a Monday
/* a player. day: moves the clock; told: that night of theirs told, today; on: played a day, coming home, and gives who had something to say */
function player() {
  let d = 0; const m = {}, save = saves.open({ getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = String(v); } }, () => at(d)), p = {
    save, get now() { return at(d); }, day(n = 1) { d += n; return p; }, told(id, ...ns) { for (const n of ns) save.mark(`told:${F.WHERE[id]}:${n}:after`, M.first(at(d))); if (ns.includes(3)) save.mark('story:' + F.WHERE[id], 3); return p; }, all() { for (const id in F.WHERE) p.told(id, 1, 2, 3); return p; },
    eve(o) { save.setEve({ won: true, run: 1, who: 'patient2', friends: [], ...o }); return p; }, mark(...ks) { for (const k of ks) save.mark(k, M.first(at(d))); return p; }, had(id, n) { F.mark(save, { id, n }, at(d)); return p; },
    due: (here = [], when = 'day') => { const x = F.due(save, when, at(d), here); return x && x.id + x.n; }, meet(...here) { F.meet(save, at(d), here); return p; }, on(here = [], when = 'day') { const x = F.due(save, when, at(d), here); if (x) F.mark(save, x, at(d)); F.meet(save, at(d), here); return x && x.id + x.n; } }; return p;
}

test('every word is the script’s', () => {
  const ID = { You: 'you', Quill: 'quill', 'Professor Quill': 'quill', ...Object.fromEntries(Object.entries({ ...REGULARS, ...AFTER }).map(([k, x]) => [x.name, k])), ...Object.fromEntries(Object.keys(STAFF).map(k => [k[0].toUpperCase() + k.slice(1), k])) };
  const text = fs.readFileSync(path.join(__dirname, '../../docs/boards/game/FINALE.md'), 'utf8'), part = text.slice(text.indexOf('\n## Friendship'), text.indexOf('\n## What people bring up later')), out = {}; let who, s;
  for (const l of part.split('\n')) { let m; if (m = l.match(/^### (.+)$/)) out[who = ID[m[1]]] = []; else if (m = l.match(/^\*\*(\d)\. (.+?)\.?\*\* /)) { out[who].push(s = [m[2]]); eq(out[who].length, +m[1]); } else if (m = l.match(/^- \*\*(.+?):\*\* (.+)$/)) { ok(ID[m[1]], m[1]); s.push([ID[m[1]], m[2]]); } else if (m = l.match(/^- \*(.+)\*$/)) s.push([null, m[1]]); else ok(!l.startsWith('- '), l); }
  eq(Object.fromEntries(Object.entries(WORDS).map(([k, l]) => [k, l.map(x => [x.t, ...x.l])])), out); eq(Object.keys(WORDS).sort(), F.IDS.slice().sort()); eq(F.IDS.length, 14);
  for (const [id, l] of Object.entries(WORDS)) { eq(l.length, 5); for (const x of l) { ok(x.l.length > 1 && x.l.length < 7, x.t); ok(x.l.map(y => y[1]).join(' ').split(' ').length < 110, `${x.t}: nobody is more than 45 seconds from a question`); ok([undefined, 'sad', 'funny', 'uneasy'].includes(x.m)); ok(x.l.some(y => y[0] === id), `${id} speaks in ${x.t}`); for (const [, t] of x.l) ok(!/["']/.test(t), t); } }
});
test('a regular: twice in after the first night, another day after the second, and the third on the right morning or a week later', () => {
  const p = player(); eq(p.on(['dot']), null); p.told('dot', 1); eq(p.on(['dot']), null, 'the first time they’re in'); eq(p.due(['dot']), null, 'and not again the same day'); p.day(); eq(p.due([]), null, 'not when they aren’t in'); p.day(); eq(p.on(['dot']), 'dot1'); eq(p.on(['dot']), null, 'once');
  p.day(); eq(p.due(['dot']), null, 'the second waits for the second night'); p.told('dot', 2); eq(p.due(), null); eq(p.on(['dot']), 'dot2'); p.day().told('dot', 3); eq(p.due(['dot']), null); p.eve({ won: false }); eq(p.due(['dot']), null, 'not that sort of night'); p.eve({ late: true }); eq(p.due(), 'dot3'); p.day(3); eq(p.due(), null, 'and it’s gone by then'); p.day(3); eq(p.on(), 'dot3', 'a week later all the same');
  p.day(8); eq(p.due(), null, 'the fourth waits for Quill'); p.told('quill', 1, 2); eq(p.on(), 'dot4'); p.day(30); eq(p.due(['dot']), null, 'the fifth waits for the end of the story');
});
test('the staff: a few days after they start, after ten patients, then the same', () => {
  const p = player(); p.save.earn(9000); for (const r of ['steri', 'xray', 'hygiene', 'pharmacy', 'lab']) p.save.buy(r); p.save.mark('story:gumwood', 3); ok(p.save.hire('wes')); p.meet(); p.day(2); eq(p.due(), null); p.day(); eq(p.on(), 'wes1'); p.day(); eq(p.due(), null); for (let i = 0; i < 10; i++) p.save.visited({ chair: { case: 'x', end: { well: true }, who: { name: 'Ann' } }, day: { v: 1 }, pay: 1 });
  eq(p.save.cases, 10); eq(p.on(), 'wes2'); p.day().eve({ won: true }); eq(p.due(), null); p.eve({ won: false }); eq(p.on(), 'wes3'); p.day(7); eq(p.due(), null, 'Gus hasn’t been'); eq(p.due(['gus']), 'wes4');
});
test('each third has its own sort of night', () => {
  const SORT = { lost: { won: false }, won: { won: true }, late: { won: true, late: true } }; for (const id of F.IDS) { if (id === 'pip') continue; const p = player(); if (REGULARS[id]) p.told(id, 1, 2, 3); p.had(id, 2).day(); eq(p.due(), null, id); const k = F.NIGHT[id]; p.eve(k === 'boss' ? { boss: true, r: F.WHERE[id] } : SORT[k]); eq(p.due(), id + 3); p.eve(k === 'boss' ? { boss: true, r: 'gumwood' } : k === 'won' ? { won: false } : { won: k === 'lost' }); eq(p.due(), null, id + ' on another sort'); p.day(6); eq(p.due(), id + 3, 'a week'); }
});
test('one a day, whoever it is, and whoever has waited longest first', () => {
  const p = player(); p.told('marlo', 1).told('juno', 1).meet('juno').day().meet('marlo').day(); eq(p.on(['marlo', 'juno']), 'juno1'); eq(p.on(['marlo', 'juno']), null); p.day(); eq(p.on(['marlo', 'juno']), 'marlo1');
});
test('Pip’s third is on the last day before the end of the story, whatever else there’s been, and can’t be missed', () => {
  const p = player(); p.all().had('dot', 1); eq(p.due(), 'pip3', 'even after another that day'); eq(p.due([], 'evening'), 'pip3', 'and on the way down, if home hadn’t'); eq(p.on(), 'pip3'); eq(p.due([], 'evening'), null); ok(p.save.has('asked') && F.kept(p.save, 'pip', 3) && !F.kept(p.save, 'pip', 1)); eq(F.next(p.save, 'pip'), 1);
  const q = player(); q.all(); q.on(); q.had('pip', 2); eq(F.next(q.save, 'pip'), 4); q.day(6); eq(q.due(), null); q.day(); eq(q.due(), 'pip4', 'a week after');
  const old = player(); old.all().mark('home1'); eq(old.due(), null, 'the end had begun before there was such a scene'); ok(F.kept(old.save, 'pip', 3), 'so it’s in the almanac');
});
test('nothing from film 1 until film 5, nor on a day that had some of the ending in it', () => {
  const p = player(); p.all(); p.on(); for (const id of F.IDS) p.had(id, 4); p.day(9).mark(...E.STEPS, 'last', 'home3', 'home4', 'polite', 'steps', 'lamps'); p.day(9); eq(p.due(F.IDS), null); p.mark('home5'); eq(p.due(F.IDS), null); eq(p.due(F.IDS, 'evening'), null); p.day(); ok(p.due()); const had = [], down = [];
  for (let i = 0; i < 20; i++) { const x = p.on(); if (x) had.push(x); p.day(); } eq(had.sort(), F.IDS.filter(id => !['ines', 'juno'].includes(id)).map(id => id + 5).sort(), 'the fifths, a day each: Ines’s waits for Sunday’s class'); p.day().mark('sunday'); eq(p.due(), null); p.day(); eq(p.on(), 'ines5'); p.day(); eq(p.due(), null, 'Juno’s is in the evening'); down.push(p.on([], 'evening')); eq(down, ['juno5']); for (const id of F.IDS) for (let n = 1; n < 6; n++) ok(F.kept(p.save, id, n)); p.day(50); eq(p.due(F.IDS), null); eq(p.due(F.IDS, 'evening'), null);
});
test('what only makes sense before the end comes first once Act 3 begins, and is in the almanac if it never came', () => {
  const p = player(); for (const id of ['marlo', 'dot', 'juno', 'gus', 'fern']) p.told(id, 1, 2, 3); p.had('marlo', 2).had('gus', 2).day(8); eq(p.due(), 'marlo3'); p.told('quill', 1, 2, 3); eq(p.due(), 'gus3', 'Act 3');
  p.told('nell', 1, 2, 3).told('pip', 1, 2, 3).mark('asked', 'home1'); eq([3, 4].map(n => F.kept(p.save, 'gus', n)), [true, true]); ok(!F.kept(p.save, 'marlo', 3) && !F.kept(p.save, 'gus', 5) && !F.kept(p.save, 'quill', 1)); eq([F.next(p.save, 'gus'), F.next(p.save, 'quill'), F.next(p.save, 'marlo')], [5, 1, 3]); p.had('dot', 3); eq(F.next(p.save, 'dot'), 5);
  eq(Object.values(F.LOST).flat().length, 7); p.had('marlo', 5).day().mark('home2', 'home5').day(2); eq(p.on(), 'gus5'); const seen = []; p.had('quill', 2); for (let i = 0; i < 60; i++) { const x = p.on(F.IDS); if (x && x.startsWith('quill')) seen.push(x); p.day(); } eq(seen, ['quill5']);
});
test('all 70 come to somebody who keeps playing, from a new practice to the end', () => {
  const p = player(), had = []; p.save.earn(1e5); for (const r of ['steri', 'xray', 'hygiene', 'pharmacy', 'lab', 'library', 'break', 'op2', 'terrarium', 'kids']) p.save.buy(r); for (let i = 0; i < 12; i++) p.save.visited({ chair: { case: 'x', end: { well: true }, who: { name: 'Ann' } }, day: { v: 1 }, pay: 1 });
  const regions = REGIONS.map(r => Object.keys(F.WHERE).find(id => F.WHERE[id] === r.id)); const go = () => { for (const when of ['day', 'evening']) { const x = p.on(p.day0 % 2 ? regions : [], when); if (x) had.push(x); } p.day(); p.day0 = (p.day0 || 0) + 1; };
  for (const id of regions) for (const n of [1, 2, 3]) { p.told(id, n); if (id === 'marlo' && n === 3) for (const s of Object.keys(STAFF)) ok(p.save.hire(s), s); if (id !== 'pip' || n < 3) for (let i = 0; i < 14; i++) go(); } go(); p.mark('home1'); go(); p.mark('mat', 'home2', 'seat', 'last', 'home3', ...Object.keys(E.LATER)); for (let i = 0; i < 40; i++) go();
  eq(had.length, new Set(had).size); for (const id of F.IDS) { const l = had.filter(x => x.startsWith(id) && x !== 'pip3').map(x => +x.at(-1)); eq(l, l.slice().sort(), id + ' in order'); ok(l.includes(1) && l.includes(5), id); } ok(had.includes('pip3')); ok(had.length > 60, `${had.length} of 70 were played, not only filed`); for (const id of F.IDS) for (let n = 1; n < 6; n++) ok(F.kept(p.save, id, n), id + n);
});
test('two devices agree, and a scene never reads as a day something happened', () => {
  const a = player(), b = player(); a.had('marlo', 2); b.day(3).had('marlo', 1); const x = JSON.parse(JSON.stringify(a.save.data)); b.save.take(x); eq(F.step(b.save, 'marlo'), 2); const T = require(src + 'rules/talk.js').facts(b.save, null, [], b.now); ok(T.has('f:marlo:2') && !T.has('f:marlo:3') && !T.has('old:f:marlo')); b.meet('dot'); ok(![...T].some(w => w === 'f:marlo'));
});
