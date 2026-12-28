// What there is to aim for in Deep Pocket (docs/boards/game/CLINIC.md, "Goals, without pressure"): the sixty milestones, each one reached here from a made-up save or saying which region it waits for; the notice board's
// jobs, each of them done, paid once and taken down; the almanac's facts, looked up in the hub's checked records; "When you say you're sure", with enough answers and with too few; and the gentle first night back.
//   node --test tools/ci/game-goals.test.js
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), eq = assert.deepEqual, ok = assert.ok, fs = require('node:fs'), path = require('node:path'), root = path.join(__dirname, '../..');
require('../../src/boards/pocket/regions/gumwood.js');      // who you meet there: its own script brings them
const src = '../../src/boards/pocket/', G = require(src + 'rules/goals.js'), saves = require(src + 'save.js'), N = require(src + 'rules/night.js'), M = require(src + 'rules/memory.js'), queue = require(src + 'learn/queue.js'), P = require('../pocket/player.js'), PLACE = require(src + 'rules/place.js');
const { SHELVES, METAL, METALS, HAD } = require(src + 'data/milestones.js'), JOBS = require(src + 'data/jobs.js'), { TRUE, WORDS } = require(src + 'data/almanac.js'), { WRAPS } = require(src + 'ui/notice.js'), { REGIONS } = require(src + 'data/regions.js'), { GERMS } = require(src + 'data/germs.js'), CHARMS = require(src + 'data/charms.js'), KITS = require(src + 'data/kits.js'), STAFF = require(src + 'data/staff.js'), ROOMS = require(src + 'data/rooms.js'), THINGS = require(src + 'data/things.js'), DECOR = require(src + 'data/decor.js'), { DEF, FAMILIES } = require(src + 'data/instruments.js'), { FOUND, LESSONS } = require(src + 'data/lessons.js'), B = require(src + 'data/balance.js');
const store = () => ({ m: {}, getItem(k) { return k in this.m ? this.m[k] : null; }, setItem(k, v) { this.m[k] = String(v); } }); let clock = Date.UTC(2027, 0, 1); const box = st => saves.open(st || store(), () => ++clock), clone = x => JSON.parse(JSON.stringify(x));
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647, keys = Object.keys, shelf = id => SHELVES.find(s => s.id === id), germs = keys(GERMS), small = r => germs.filter(id => GERMS[id].role === 'small' && (!r || r.includes(GERMS[id].region)));
const hub = o => ({ ideas: 0, inbde: false, round: false, kits: ['student', 'hygienist'], pals: ['gingi'], units: ['perio', 'pharm'], waiting: ['oms'], cases: true, night: 0, deep: true, read: true, name: id => 'Unit ' + id, day: '2027-01-01', ...o });
const line = t => { ok(/^[A-Z“]/.test(t) && /[.”]$/.test(t) && t.length <= 150 && !/[{}<>'"]|undefined|NaN|null/.test(t), t); };

/* how a save gets to a number on each shelf: n is what's asked for, r the regions there are */
const seen = (s, good = false) => s.visited({ chair: { case: 'c', who: { name: 'Someone' }, end: { well: good } }, day: { on: 1 }, pay: 0 });
const LIFE = {
  wins: (s, n) => { for (let i = 0; i < n; i++) s.won(); }, cases: (s, n) => { for (let i = 0; i < n; i++) seen(s); }, good: (s, n) => { for (let i = 0; i < n; i++) seen(s, true); },
  regions: (s, n, r) => r.slice(0, n).forEach(id => s.mark('story:' + id, 3)), depth: (s, n) => s.mark('depth:gumwood:student', n), climb: (s, n) => s.mark('climb', n), friends: (s, n, r) => small(r).slice(0, n).forEach(id => s.mark('friend:' + id)), flowers: (s, n) => s.mark('flowers:gumwood', n),
  rooms: (s, n) => { s.earn(1e6); keys(ROOMS).filter(id => !ROOMS[id].own).slice(0, n).forEach(id => ok(s.buy(id))); }, staff: (s, n) => { s.earn(1e6); for (const id in ROOMS) while (s.next(id)) s.buy(id); keys(STAFF).slice(0, n).forEach(id => ok(s.hire(id), id)); },
  decor: (s, n) => { s.earn(1e6); let k = 0; for (const set of Object.values(DECOR)) for (const [id, , price, , , , most] of set.things) for (let i = 0; i < most && k < n; i++, k++) ok(s.shop(id, price, most)); eq(k, n); },
  wraps: (s, n, r) => r.slice(0, n).forEach(id => s.mark('wrap:' + id)), secrets: (s, n) => { s.mark('clean'); if (n > 1) s.mark('again'); if (n > 2) s.tally({ pets: 25 }); }, kits: (s, n, r) => keys(KITS).filter(k => !KITS[k].region || r.includes(KITS[k].region)).slice(0, n).forEach(k => s.mark('kit:' + k)),
  cured: (s, n, r) => s.meet('germ', germs.map((id, i) => i).filter(i => r.includes(GERMS[germs[i]].region)).slice(0, n)), jobs: (s, n) => s.tally({ jobs: n }), back: (s, n) => s.tally({ back: n }), honest: (s, n) => s.tally({ sure: n, right: Math.ceil(n * .85) }), ideas: () => {}, boards: (s, n) => s.mark('stamps', n === 3 ? 10 : 9),
};
test('twenty shelves of three: sixty milestones, always the same number, with a fixed one for each', () => {
  eq([SHELVES.length, SHELVES.flatMap(s => s.at).length, new Set(SHELVES.map(s => s.id)).size, new Set(SHELVES.map(s => s.name).filter(Boolean)).size], [20, 60, 20, 16]);
  for (const s of SHELVES) { ok(G.COUNT[s.of], s.id); ok(s.at.length === 3 && s.at.every((n, i) => Number.isInteger(n) && n > (s.at[i - 1] || 0)), s.id); ok(!!s.keep !== !!s.tools, `${s.id} gives a keepsake or instruments`); s.at.forEach((n, i) => { const t = G.words(s, i); ok(t.length < 175 && /^[A-Z].*\.$/.test(t) && !/[{}]|\ball\b(?! four groups)/i.test(t), t); }); }
  // these are in people's saves: a shelf can be added to nothing, and neither its name nor its numbers may move
  eq(SHELVES.map(s => `${s.id} ${s.at.join(' ')}`), ['nights 1 25 100', 'stories 1 3 8', 'deep 1 6 12', 'run 3 5 10', 'friends 1 5 12', 'flowers 3 25 75', 'cases 1 25 100', 'good 5 25 50', 'rooms 3 8 12', 'decor 5 30 75', 'wrappers 1 4 8', 'secrets 1 2 3', 'hats 2 4 6', 'cured 3 10 25', 'jobs 3 15 50', 'boards 1 2 3', 'ideas 100 300 600', 'staff 1 3 6', 'back 5 20 50', 'honest 20 80 200']);
  const tools = SHELVES.flatMap(s => s.tools || []); eq([tools.length, new Set(tools).size, tools.filter(id => !DEF[id] || DEF[id][0].first || FOUND.includes(id))], [12, 12, []]); eq([METAL.length, METALS.length], [4, 4]);
  const drawn = require(src + 'world/atlas.js').sheets.people.s.award.a; for (const s of SHELVES) if (s.keep) { ok(drawn[s.keep], s.keep); const t = THINGS['a-' + s.id]; eq([t.art, t.needs], [['award', s.keep], ['a:' + s.id, 1]]); }
});
test('every milestone is reached from a made-up save, once, or says which region it waits for', () => {
  let now = 0, later = 0; const every = REGIONS.map(r => r.id), late = [];
  for (const s of SHELVES) for (const [i, n] of s.at.entries()) {
    const why = G.waits(s, i), get = (built, h = {}) => { const b = box(); LIFE[s.of](b, n, built); return [b, G.check(b, hub({ ideas: s.of === 'ideas' ? n : 0, inbde: s.of === 'boards', round: s.of === 'boards' && n > 1, ...h })).filter(x => x.shelf === s)]; };
    if (!why) { now++; const [b, got] = get(G.BUILT); eq(got.map(x => x.i), [...Array(i + 1).keys()], `${s.id} ${n}`); eq(b.far('a:' + s.id), i + 1); if (s.keep) eq(PLACE.metal(b, 'a-' + s.id), METAL[i + 1]); eq(G.check(b, hub({ ideas: 9999, inbde: true, round: true })).filter(x => x.shelf === s && s.of !== 'ideas' && s.of !== 'boards'), [], 'only once'); if (s.tools) ok(b.has('tool:' + s.tools[i])); else { ok(PLACE.kept(b).includes('a-' + s.id), s.id); } }
    else { later++; late.push(`${s.id} ${n}: ${why}`); ok(REGIONS.some(r => r.name === why), why); const [b, got] = get(G.BUILT); ok(got.length <= i && b.far('a:' + s.id) <= i, `${s.id} ${n} can't be reached yet`); const upTo = every.slice(0, 1 + REGIONS.findIndex(r => r.name === why)); eq(G.waits(s, i, upTo), null, `${s.id} ${n} is there with ${why}`); ok(G.waits(s, i, upTo.slice(0, -1)), 'and not before'); eq(get(every)[1].length, i + 1, `${s.id} ${n} with every region`); }
  }
  eq(now + later, 60); ok(now >= 45, `${now} can be reached today`); eq(SHELVES.flatMap(s => s.at.map((_, i) => G.waits(s, i, every))).filter(Boolean), [], 'none waits for ever'); console.log(`# ${now} milestones can be reached today; ${late.join(', ')}`);
});
test('reached stays reached, one just short isn’t, and an instrument already found is paid for', () => {
  for (const s of SHELVES.filter(s => !['ideas', 'boards', 'secrets', 'staff'].includes(s.of))) { const b = box(); if (s.at[0] > 1) { LIFE[s.of](b, s.at[0] - 1, G.BUILT); eq(G.check(b, hub()).filter(x => x.shelf === s), [], `${s.id}, one short`); } }
  const a = box(); eq(G.check(a, hub()), []); eq(G.reached(a), 0); a.tally({ sure: 20, right: 16 }); eq(G.check(a, hub()), [], '80% isn’t 85'); a.tally({ sure: 20, right: 20 }); eq(G.check(a, hub()).map(x => x.tool), ['steady']); a.tally({ sure: 40 }); eq(G.check(a, hub()), []); eq(a.far('a:honest'), 1, 'and slipping takes nothing back');
  const b = box(); b.mark('tool:recall'); const m = b.money; b.tally({ back: 20 }); eq(G.check(b, hub()).map(x => [x.tool, x.had]), [['recall', true], ['veneer', false]]); eq(b.money - m, HAD); ok(b.has('tool:veneer')); eq(G.reached(b), 2);
  // on two devices at once, it's one milestone
  const c = box(), d = box(); d.take(clone(c.data)); for (const x of [c, d]) { x.tally({ back: 5 }); G.check(x, hub()); } c.take(clone(d.data)); eq([c.far('a:back'), G.reached(c)], [1, 1]);
});

/* a night with nothing wrong with it, and what to change in it for each job. right: { unit: n } */
const night = o => ({ won: true, tally: {}, bag: [], trail: [], path: { stops: [] }, kit: 'student', charms: [], hp: 40, max: 70, at: 0, spent: 0, friends: [], helper: null, depth: 0, read: null, best: 0, ...o }), stops = (...k) => ({ trail: k.map(() => 0), path: { stops: k.map(kind => [{ kind }]) }, at: k.length - 1 });
const DO = {
  use: (s, x) => G.night(s, night({ bag: [{ u: 1, id: x }], tally: { 1: 2 } }), {}), family: (s, x) => G.night(s, night({ bag: [{ u: 1, id: keys(DEF).find(k => DEF[k][0].family === x) }], tally: { 1: 8 } }), {}), kit: (s, x) => G.night(s, night({ kit: x }), {}), charms: s => G.night(s, night({ charms: ['a', 'b', 'c'] }), {}), healthy: s => G.night(s, night({ hp: 35 }), {}),
  tough: s => G.night(s, night(stops('germ', 'tough', 'boss')), {}), meet: s => G.night(s, night({ won: false, ...stops('encounter') }), {}), buy: s => G.night(s, night({ won: false, spent: 30 }), {}), pal: (s, x) => G.night(s, night({ helper: { id: x } }), {}), befriend: s => G.night(s, night({ won: false, friends: ['gingi'] }), {}), deep: s => G.night(s, night({ depth: 1 }), {}), read: s => G.night(s, night({ read: { units: ['perio'] } }), {}),
  see: (s, x) => G.visit(s, { units: [x], right: {}, ok: 0, of: 3 }), seen: s => { for (let i = 0; i < 3; i++) seen(s); }, well: s => { for (let i = 0; i < 2; i++) seen(s, true); }, whole: s => G.visit(s, { units: ['oms'], right: {}, ok: 3, of: 3 }), pet: s => s.tally({ pets: 3 }), right: (s, x) => { G.night(s, night({ won: false }), { [x]: 5 }); G.visit(s, { units: [], right: { [x]: 3 }, ok: 0, of: 4 }); },
  streak: s => G.night(s, night({ won: false, best: 5 }), {}), back: s => s.tally({ back: 2 }), bloom: s => s.mark('flowers:gumwood', 9), nights: s => { for (let i = 0; i < 3; i++) s.won(); },
};
test('every job can be done, and is paid once and taken down', () => {
  eq(keys(DO).sort(), keys(JOBS).sort());
  for (const id in JOBS) {
    const J = JOBS[id], b = box(), h = hub(); b.mark('tool:hoe'); b.mark('flowers:gumwood', 7); b.tally({ pets: 4, back: 3 }); b.won(); const l = G.could(b, h, id); ok(l.length, id); line(J.says + '.'); ok(J.pay >= 40 && J.pay <= 90, id);
    for (const full of l) { const o = J.of ? { id: full, b: G.COUNT[J.of](b, h) } : { id: full, n: 0 }; b.setBoard({ jobs: [o], was: [], day: '' }); const j = G.job(b, h, o); line(j.text); eq([j.done, j.n, j.of], [false, 0, J.n], full); eq(G.collect(b, h, full), 0, 'not before it’s done'); }
    const full = l[0], x = full.slice(id.length + 1); b.setBoard({ jobs: [J.of ? { id: full, b: G.COUNT[J.of](b, h) } : { id: full, n: 0 }], was: [], day: '' }); G.board(b, h, rng(3)); G.night(b, night({ won: false }), {}); eq(b.board.jobs[0].n || 0, 0, `${id}: a night lost with nothing in it does nothing`); DO[id](b, x); ok(G.job(b, h, b.board.jobs[0]).done, id); ok(G.ready(b, h) >= 1, id);
    const m = b.money, n = b.tallied('jobs'); eq(G.collect(b, h, full, rng(5)), J.pay); eq([b.money - m, b.tallied('jobs') - n], [J.pay, 1]); eq(G.collect(b, h, full, rng(5)), 0, 'once'); eq(b.money - m, J.pay); eq(b.board.jobs.length, 3); ok(!b.board.jobs.some(j => j.id === full), 'another one went up');
  }
});
test('the board: three different kinds, only what has been explained, one swap a day, and no clock on it', () => {
  for (let teach = 3; teach <= 11; teach++) for (let seed = 1; seed < 40; seed++) { const b = box(), h = hub({ night: teach > 10 ? 0 : teach, kits: ['student'], pals: [], waiting: [], cases: false, deep: false, read: false }), o = G.board(b, h, rng(seed * 97)); eq(o.jobs.length, 3); const kinds = o.jobs.map(j => j.id.split(':')[0]); eq(new Set(kinds).size, 3); kinds.forEach(k => { ok(!JOBS[k].from || h.night === 0 || JOBS[k].from <= h.night, `${k} on night ${teach}`); ok(!['deep', 'read', 'seen', 'well', 'whole', 'see', 'pal', 'kit'].includes(k), k); }); }
  for (const id in JOBS) if (JOBS[id].from) ok(Object.values(LESSONS).some(l => l.from <= JOBS[id].from), id);
  const b = box(), h = hub(), was = G.board(b, h, rng(7)); eq(G.board(b, h, rng(99)), was, 'they stay up'); ok(G.canSwap(b, h)); const id = was.jobs[1].id; ok(G.swap(b, h, id, rng(8))); const now = b.board; eq([now.jobs[0], now.jobs[2]], [was.jobs[0], was.jobs[2]]); ok(now.jobs[1].id.split(':')[0] !== id.split(':')[0]); ok(!G.canSwap(b, h)); ok(!G.swap(b, h, now.jobs[0].id, rng(9))); eq(b.board, now); ok(G.canSwap(b, hub({ day: '2027-01-02' }))); eq(G.board(b, hub({ day: '2029-09-09' }), rng(1)).jobs, now.jobs, 'years later, they’re still up');
  // a job that isn't in the game any more, or a board nobody can read, is only put right
  for (const bad of [{ jobs: [{ id: 'gone' }, { id: 'constructor' }, 7], was: 'x' }, {}, [], { jobs: 'x' }]) { const c = box(); c.setBoard(bad); eq(G.ready(c, h), 0); G.night(c, night({}), {}); eq(G.board(c, h, rng(3)).jobs.length, 3); }
  // two tabs: what one has taken down can't be paid for by the other
  const st = store(), x = box(st); x.setBoard({ jobs: [{ id: 'charms', n: 1 }], was: [], day: '' }); const y = box(st); eq(G.collect(x, h, 'charms', rng(2)), 60); eq(G.collect(y, h, 'charms', rng(2)), 0); eq(y.money, x.money);
  ok(![...Object.values(JOBS).map(j => j.text), ...SHELVES.flatMap(s => [s.text, s.one || '']), LESSONS.board.text].some(t => /\bday left|expire|before it|hurry up|last chance|streak|tomorrow/i.test(t)), 'nothing hurries');
});
test('nights that were really played move the board along', () => {
  let done = 0; for (let seed = 1; seed < 25; seed++) { const b = box(), h = hub(); b.setBoard({ jobs: [{ id: 'meet', n: 0 }, { id: 'family:scaling', n: 0 }, { id: 'healthy', n: 0 }], was: [], day: '' }); const n = N.create({ seed, region: 'gumwood' }); P.night({ seed, region: 'gumwood' }, { p: .8, sure: 'honest', wits: 1 }, { step: m => { Object.assign(n, m); return m; } }); G.night(b, n, {}); const t = b.board.jobs.map(j => j.n); eq(t[0], +n.trail.map((k, i) => n.path.stops[i][k].kind).includes('encounter')); if (!n.won) eq(t.slice(1), [0, 0]); done += t.reduce((a, x) => a + x, 0); } ok(done > 9, `${done}`);
});

test('“When you say you’re sure”: right for made-up answers, and it says so when there are too few', () => {
  const h = (...a) => G.honest(a); let r = h(0, 0, 0, 0); eq([r.sure.enough, r.not.enough, r.sure.pc], [false, false, 0]); assert.match(r.says, /20 more times/); assert.match(h(19, 19, 50, 40).says, /1 more time,/); ok(!/%/.test(h(19, 1, 0, 0).says + h(19, 1, 0, 0).tip), 'no number out of too few');
  r = h(20, 17, 3, 0); eq([r.sure, r.not.enough, r.says], [{ n: 20, right: 17, pc: 85, enough: true }, false, 'When you say you’re sure, you’re right 85% of the time.']); assert.match(r.tip, /well judged/); assert.match(h(100, 95, 40, 32).tip, /more than you let on/); assert.match(h(100, 72, 40, 10).tip, /^Close/); assert.match(h(100, 50, 40, 19).tip, /about the same/); assert.match(h(100, 50, 40, 5).tip, /get away/);
  for (let i = 0; i < 400; i++) { const R = rng(i + 1), n = Math.floor(R() * 300), k = Math.floor(R() * (n + 1)), m = Math.floor(R() * 300), w = Math.floor(R() * (m + 1)), o = h(n, k, m, w); eq([o.sure.pc, o.not.pc], [n && Math.round(k / n * 100), m && Math.round(w / m * 100)]); line(o.says.replace(/“|”/g, '')); line(o.tip.replace(/“|”/g, '')); }
});

test('the almanac: every region that’s built has a true line for each of its germs, from a checked record, and the wrappers agree', () => {
  const records = new Map(fs.readdirSync(path.join(root, 'src/boards/facts')).filter(f => f.endsWith('.json') && f !== 'sources.json').flatMap(f => { const d = JSON.parse(fs.readFileSync(path.join(root, 'src/boards/facts', f))), l = Array.isArray(d) ? d : d.facts || Object.values(d).find(Array.isArray); return (l || []).map(x => [x.id, x]); }));
  const backs = require(src + 'data/backs.js'), back = require(src + 'ui/back.js');
  eq(keys(backs).sort(), keys(DEF).sort());
  for (const [id, { ref, text }] of Object.entries(backs)) {
    const fact = records.get(ref);
    eq(fact.status, 'verified', ref); ok(fact.cites.length, ref); line(text);
    ok(back(id, refs => '<a>' + refs.join() + '</a>', { backs }).includes('<a>' + ref + '</a>'), id);
  }
  eq(keys(TRUE).sort(), germs.filter(id => G.BUILT.includes(GERMS[id].region)).sort()); for (const id in TRUE) { const r = records.get(TRUE[id].ref); ok(r, `${TRUE[id].ref} is a record`); eq(r.status, 'verified', TRUE[id].ref); line(TRUE[id].text); }
  eq(WORDS.map(x => x[1]).join(' '), 'come and see me I kept your seat'); eq(WORDS.map(x => x[0]).sort(), REGIONS.map(r => r.id).sort()); for (const r in WRAPS) eq(WORDS.find(x => x[0] === r)[1], WRAPS[r].word, r); eq(keys(WRAPS).sort(), G.BUILT.slice().sort(), 'every region that’s built has its wrapper');
  // a bit each in the save, by their order here: a new one goes at the end
  eq(germs.slice(0, 5).join(' '), 'gingi trep fuso calculus redcomplex'); ok(germs.length <= 256 && keys(CHARMS).length <= 256); eq([keys(CHARMS)[0], keys(CHARMS).length], ['loupes', 40]);
  const b = box(); M.fought(b, { foes: [{ id: 'gingi' }], over: 'lose', f: {} }, clock); ok(!G.cured(b, 'gingi')); M.fought(b, { foes: [{ id: 'gingi' }, { id: 'trep' }], over: 'win', f: {} }, clock); eq(germs.filter(id => G.cured(b, id)), ['gingi', 'trep']); ok(!G.cured(b, 'constructor'));
});

test('back after a while: the first night is a gentle one, on what’s most likely to have gone, and only the first', () => {
  const b = box(); b.setEve({ won: true, run: 1, who: 'patient1', friends: [], bloom: false, again: false }); ok(!M.returned(b)); b.setAway(9); ok(M.returned(b)); b.setEve({ won: false, run: 0, who: 'patient2', friends: [], bloom: false, again: false }); ok(!M.returned(b), 'one night, won or lost'); const c = box(); c.setAway(9); ok(!M.returned(c), 'nobody comes back who was never here');
  for (let seed = 1; seed < 12; seed++) { const at = o => { const n = N.create({ seed, region: 'gumwood', ...o }); while (n.stage === 'path') N.go(n, N.ways(n)[0]); return n; }, soft = at({ gentle: true }), hard = at({}); eq([soft.gentle, hard.gentle], [true, undefined]); if (soft.stage !== 'fight' || hard.stage !== 'fight') continue; soft.fight.foes.forEach((f, i) => ok(f.max < hard.fight.foes[i].max && f.max >= hard.fight.foes[i].max * B.gentle - 2, `${f.max} of ${hard.fight.foes[i].max}`)); }
});
