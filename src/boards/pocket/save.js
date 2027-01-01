/* What the game keeps: one save, on this device after every action and on the server now and then (docs/boards/game/TECH.md,
   "Saves"). It holds no question: only the ids of the ones in the night, or the visit, you're in the middle of.

   Two devices can each have played on without the other, so a save is made of parts that can always be put together, in any
   order and any number of times, with the same result:
     purse   { device: { n, earned, fights, wins,       each device writes only its own line; the line with the higher n is the newer.
                         cases, good } }           cases: patients finished by day; good: those with 60% or more right
                                                       back, sure, right, pets: misses that came back and were right, answers said to be sure, those of them that were, and how often Mason was petted;
                                                       maybe, well: answers said to be not sure, and those of them that were right; jobs: jobs off the notice board. For the
                                                       secret trophies, the milestones and "When you say you're sure" (rules/goals.js)
     bought  { 'steri:1': 200, 'steri:2': 400 }        each thing you own and what it cost; a room's levels are a thing each. Money is what was earned less this,
                                                       so a room bought on two devices is paid for once.
                                                       d:crate:2: the second crab crate, and what it cost; a wallpaper or a floor is one of those too. s:theo: somebody hired; t:lamps: something the harbor fund did for the town
     best    { level: 4, 'tool:hoe': 1 }               only grows: the higher one. tool: an instrument found; friend: nights a germ made
                                                       friends; story: how far a region's story is; seen: a thing that has been
                                                       explained (data/lessons.js); thanks: what patients have left, how many of each; won: a night cleared in that season;
                                                       kit: one cleared with that kit; a: how many of a shelf's three milestones are reached (data/milestones.js); jar: how many of the town's repairs were paid for, GIFT each: two devices apart that each paid for some keep the higher, and the rest of the money comes back. Those first two, and what the town remembers of you (rules/memory.js), hold the day it first happened
     last    { night: { at, v }, sound: { at, v } }    the newest one. sound: on or off, once it's been asked; mode: how hard it is (data/balance.js `mode`); tips: the tooltips, on unless they've been turned off; quick, shake: the fights hurried along, and the picture kept still (ui/settings.js); music, effects: how loud, 0 to 1; night: the night in progress (rules/tonight.js); solace: the last
                                                       night was lost, and the next starts with a charm; day: who has come in today, by
                                                       their cases' ids; chair: the patient in the chair, and what's been picked (learn/cases.js); eve: how the last night went, { won, who: which patient, friends: which
                                                       germs made friends, bloom: a bleeding place healed, again: won after losing with the same patient }; read: what
                                                       was read in the Library for the next night, { night, units, at: [sections] }; carry: the charm the Surgery suite kept for it;
                                                       paper:wait, floor:wait: what that room is done up in, or ''; first: who was seen first, its `at` counted down so that the
                                                       earlier of two stays; away: the last time nobody had played for a week or more, and how many days it was; pack: the kit, helper and Depth of the last night;
                                                       board: the three jobs on the notice board and the day one was last swapped (rules/goals.js)
     put     { 'letter:3': 'wait f 4 1 0 mjd0c2aa' }   where that one thing was put in the practice (rules/place.js), and when, in base 36: the newest. A line each, so two devices' moves go together; and short, for
                                                       there can be a hundred of them and the save has a most
     met     { germ: '1f', charm: '3' }                which germs have been cured and which charms carried: a bit for each, in the order of its data file, as hex. Two devices' are both kept
     born    { id: 0 }                                 which save this is, and how many times it was started over; linked devices
                                                       have both ids. A save from before a start-over loses to the one after it
                                                       (whole, so there the order can matter when three have been apart)
     clinic  { rooms: { steri: 1 } }                   what a visitor sees. Worked out from what's owned
   The server's copy is written closer, for it has a most (packed()): `best` and `bought` are left out, and their lines are in
     tight   { best: { '': 'level 4', told: 'gumwood:1:after 20813 gumwood:1:before 1' }, bought: { d: 'crate:1 60' } }
   by what each name starts with. Nothing else in the game sees that: parse() reads either, and what's on the device is as above.
   A new thing to keep goes in one of these. If the shape itself changes, raise V and add a step to STEPS and a real save of the
   old version to tools/ci/fixtures/game-saves/. */
'use strict';
const ROOMS = require('./data/rooms.js'), STAFF = require('./data/staff.js'), { GERMS } = require('./data/germs.js');
/* what one more repair costs the harbor fund. There's no end of those, and nobody can see them */
const GIFT = 500;
const KEY = 'boards-pocket-v1', V = 5, MOST = 31 * 1024, GAP = 20000;
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x), num = x => Number.isFinite(x) ? x : 0, count = x => Math.max(0, Math.floor(num(x)));
/* how long a save is as the server writes it out, a space after each comma and colon: it takes none over 32 KB (put_game_save) */
const size = x => { const t = JSON.stringify(x); return t.length + (t.match(/":|,/g) || []).length; };
/* the same text for the same save: the server's jsonb hands keys back in its own order */
const text = x => JSON.stringify(x, (k, v) => isObj(v) ? sorted(v) : v);
const code = () => { const a = new Uint32Array(2); if (globalThis.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else a.forEach((_, i) => { a[i] = Math.random() * 2 ** 32; }); return a[0].toString(36) + a[1].toString(36); };
const blank = () => ({ v: V, born: {}, purse: {}, bought: {}, best: { level: 1 }, last: {}, put: {}, met: {}, clinic: { rooms: {} } });
const fresh = () => ({ ...blank(), born: { [code()]: 0 } });

/* from each version to the next */
const STEPS = {
  // 1: money, rooms, level, fights and wins on one device (DP-01)
  1(s) {
    const rooms = [...new Set(Array.isArray(s.rooms) ? s.rooms : [])].filter(r => Object.hasOwn(ROOMS, r)), to = fresh(), spent = rooms.reduce((n, r) => n + ROOMS[r].cost[0], 0);
    to.purse[code()] = { n: 1, earned: count(s.money) + spent, fights: count(s.fights), wins: count(s.wins) };
    rooms.forEach(r => { to.bought[r + ':1'] = ROOMS[r].cost[0]; }); to.best.level = Math.max(1, count(s.level)); if (s.sound === false) to.last.sound = { at: 1, v: false };
    return to;
  },
  // 2: where each thing was put was a line of `last`, 'at:letter:3': { at, v } (DP-07)
  2(s) {
    const last = {}, put = {}; for (const [k, l] of Object.entries(isObj(s.last) ? s.last : {})) if (!k.startsWith('at:')) last[k] = l; else if (isObj(l) && l.at > 0) put[k.slice(3)] = spot(l.v, num(l.at));
    return { ...s, last, put };
  },
  // 3: nobody wrote down who was cured or what was carried (DP-10a). A tough germ or a boss that was beaten was cured
  3(s) { return { ...s, met: { germ: bits(Object.keys(GERMS).flatMap((id, i) => isObj(s.best) && (s.best['beat:' + id] || s.best['friend:' + id]) ? [i] : [])) } }; },
  // 4: the server's copy had a line for everything in `best` and `bought` (before DP-19). On the device it's as it was
  4(s) { return s; },
};
/* what goes to the server: the same save, with the lines of these two closer together */
const TIGHT = ['best', 'bought'];
function packed(s) {
  const to = { ...s, clinic: require('./rules/clinic.js').snapshot(s), tight: {} };
  for (const part of TIGHT) {
    const by = {}, left = {}; for (const [k, n] of Object.entries(s[part])) { const i = k.indexOf(':'), pre = i < 0 ? '' : k.slice(0, i); if (/\s/.test(k) || i === 0 || !Number.isFinite(n)) left[k] = n; else (by[pre] || (by[pre] = [])).push(k.slice(i + 1) + ' ' + n); }
    delete to[part]; if (Object.keys(left).length) to[part] = left; to.tight[part] = Object.fromEntries(Object.entries(by).map(([k, l]) => [k, l.join(' ')]));
  }
  return to;
}
/* and its lines again: [name, number] */
const loose = (s, part) => Object.entries(isObj(s.tight) && isObj(s.tight[part]) ? s.tight[part] : {}).flatMap(([pre, l]) => typeof l !== 'string' ? [] : [...l.matchAll(/(\S*) (\S+)(?: |$)/g)].map(m => [pre ? pre + ':' + m[1] : m[1], Number(m[2])]));
/* a bit for each of these numbers, as hex; what's in either of two; and is this one in it */
const bits = l => l.reduce((n, i) => n | 1n << BigInt(i), 0n).toString(16), hex = x => typeof x === 'string' && /^[\da-f]{1,64}$/.test(x) ? BigInt('0x' + x) : 0n, either = (a, b) => (hex(a) | hex(b)).toString(16), isIn = (x, i) => !!(hex(x) >> BigInt(i) & 1n);
/* where a thing was put, as it's kept, and as it's used: { at, v } */
const spot = (v, at) => `${v || ''} ${Math.round(at).toString(36)}`, spotted = x => { const i = x.lastIndexOf(' '); return { at: parseInt(x.slice(i + 1), 36), v: x.slice(0, i) }; };
const TALLY = ['back', 'sure', 'right', 'pets', 'maybe', 'well', 'jobs'], tallies = f => Object.fromEntries(TALLY.map(k => [k, f(k)]));
/* any save there has ever been, or a broken one, as today's; null when there's nothing in it. One from a newer version of the
   game than this page (another device updated first) is read as far as it's understood, and its v is kept: see ahead() */
function parse(raw) {
  if (!isObj(raw)) return null; let s = raw, v = Number.isInteger(raw.v) && raw.v > 0 ? raw.v : 1; if (v === 1 && isObj(raw.purse)) v = 2;
  for (; v < V; v++) s = STEPS[v](s);
  const to = blank(); to.v = Math.max(V, v);
  for (const [k, n] of Object.entries(isObj(s.born) ? s.born : {})) to.born[k] = count(n);
  for (const [k, p] of Object.entries(isObj(s.purse) ? s.purse : {})) if (isObj(p)) to.purse[k] = { n: count(p.n), earned: Math.round(num(p.earned)), fights: count(p.fights), wins: count(p.wins), cases: count(p.cases), good: count(p.good), ...tallies(k => count(p[k])) };
  for (const [k, n] of [...Object.entries(isObj(s.bought) ? s.bought : {}), ...loose(s, 'bought')]) to.bought[k] = count(n);
  for (const [k, n] of [...Object.entries(isObj(s.best) ? s.best : {}), ...loose(s, 'best')]) to.best[k] = Math.max(num(n), to.best[k] || 0);
  for (const [k, l] of Object.entries(isObj(s.last) ? s.last : {})) if (isObj(l) && l.at > 0 && 'v' in l) to.last[k] = { at: num(l.at), v: l.v };
  for (const [k, x] of Object.entries(isObj(s.put) ? s.put : {})) if (typeof x === 'string' && / [\da-z]{1,9}$/.test(x)) to.put[k] = x;
  for (const [k, x] of Object.entries(isObj(s.met) ? s.met : {})) if (hex(x)) to.met[k] = either(x);
  if (!Object.keys(to.born).length) to.born[code()] = 0; return look(to);
}
const read = raw => parse(raw) || fresh();
function look(s) {
  const rooms = {}; for (const k in s.bought) { const [id, l] = k.split(':'); if (l && Object.hasOwn(ROOMS, id)) rooms[id] = Math.max(rooms[id] || 0, count(+l)); }
  s.clinic = { rooms: sorted(rooms) }; return s;
}
const sorted = o => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
const join = (a, b, pick) => { const o = { ...a }; for (const k in b) o[k] = Object.hasOwn(a, k) ? pick(a[k], b[k]) : b[k]; return sorted(o); };
/* the same answer whichever comes first: ties go by what's in them */
const newer = by => (a, b) => a[by] !== b[by] ? (a[by] > b[by] ? a : b) : text(a) >= text(b) ? a : b;

/* one nobody has played or started over: it adds nothing, not even its id */
const unused = s => ![s.purse, s.bought, s.last, s.put].some(o => Object.keys(o).length) && s.best.level === 1 && Object.keys(s.best).length === 1 && !Object.values(s.born).some(Boolean);
/* two saves put together. Both are already read() */
function merge(a, b) {
  const a0 = unused(a), b0 = unused(b); if (a0 !== b0) { const s = a0 ? b : a; return look({ ...s, v: Math.max(a.v, b.v) }); }
  const born = join(a.born, b.born, Math.max), over = (x, y) => Object.keys(x.born).some(k => k in y.born && x.born[k] > y.born[k]);
  const v = Math.max(a.v, b.v), a1 = over(a, b), b1 = over(b, a);
  if (a1 !== b1) { const w = a1 ? a : b; return look({ ...w, v, born }); }      // one was started over since: it is the save
  return look({ v, born, purse: join(a.purse, b.purse, newer('n')), bought: join(a.bought, b.bought, Math.min), best: join(a.best, b.best, Math.max), last: join(a.last, b.last, newer('at')), put: join(a.put, b.put, (x, y) => { const p = spotted(x).at, q = spotted(y).at; return p > q || (p === q && x >= y) ? x : y; }), met: join(a.met, b.met, either), clinic: null });
}
const total = (s, k) => Object.values(s.purse).reduce((n, p) => n + p[k], 0), spent = s => Object.values(s.bought).reduce((n, p) => n + p, (s.best.jar || 0) * GIFT);
/* never shown below nothing: two devices apart can each spend the same money, and what's earned next makes it up */
const money = s => Math.max(0, total(s, 'earned') - spent(s));

/* when the game first had sound to ask about. A mute from before that was of the prototype's beeps, so it asks */
const SOUND = Date.UTC(2026, 11, 23, 18);
/* the save as the game uses it. store: localStorage. Every change starts from what the device holds now, so two tabs of the
   game don't undo each other. dev: this device's line in the purse, kept beside the save */
function open(store, now = Date.now, onFailure = () => {}) {
  const at = k => { try { return JSON.parse(store.getItem(k)); } catch (e) { return null; } }, put = (k, v) => { try { store.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  let s = read(at(KEY)), dev = at(KEY + ':me'), rev = 0; let saved = true, identified = typeof dev === 'string' && !!dev;
  if (!identified) dev = code();
  function persist() {
    if (!identified) identified = put(KEY + ':me', dev);
    const ok = identified && put(KEY, s);
    if (!ok && saved) onFailure();
    return saved = ok;
  }
  persist();
  /* what was bought a moment ago, { k, cost, name }: it's yours to use, and isn't in the save until something else is done with it. giveBack() is as if it had never been bought: once a thing is in the save, another
     device may have it too, and it can't be taken out again. t: the save with it in */
  let lent = null, t = s; const lend = l => { change(() => {}); lent = l; seen(); return true; }, seen = () => { t = lent ? look({ ...s, bought: { ...s.bought, [lent.k]: lent.cost }, clinic: null }) : s; };
  /* f: what changes. soft: without settling what was bought a moment ago */
  function change(f, soft) { const was = parse(at(KEY)); if (was) s = merge(s, was); if (f && !soft && lent) { s.bought[lent.k] = lent.cost; lent = null; } if (f) f(s); look(s); rev++; persist(); seen(); return s; }
  const mine = f => change(s => { const p = s.purse[dev] || (s.purse[dev] = { n: 0, earned: 0, fights: 0, wins: 0, cases: 0, good: 0, ...tallies(() => 0) }); p.n++; f(p, s); });
  const last = (k, v, soft) => change(s => { s.last[k] = { at: Math.max(now(), (s.last[k] || { at: 0 }).at + 1), v }; }, soft);
  const get = (k, d) => s.last[k] && s.last[k].v !== null ? s.last[k].v : d;
  return {
    get data() { return s; }, get rev() { return rev; }, get saved() { return saved; }, retry() { change(); return saved; }, take(other) { s = merge(s, other); return change(); },
    get lent() { return lent; }, keep() { if (lent) change(() => {}); }, giveBack() { lent = null; seen(); },
    get money() { return money(t); }, get level() { return s.best.level; }, get fights() { return total(s, 'fights'); }, get wins() { return total(s, 'wins'); }, get cases() { return total(s, 'cases'); }, get good() { return total(s, 'good'); },
    /* levels: every room that stands and how far along it is, { op: 1, wait: 1, steri: 2 }; rooms: the ones that were bought */
    get levels() { const at = t.clinic.rooms; return Object.fromEntries(Object.keys(ROOMS).map(r => [r, Math.min(3, Math.max(at[r] || 0, ROOMS[r].own || 0))]).filter(x => x[1])); },
    get rooms() { return Object.keys(ROOMS).filter(r => !ROOMS[r].own && t.clinic.rooms[r]); }, get sound() { return get('sound', true) !== false; }, get asked() { return get('sound', null) !== null && s.last.sound.at > SOUND; }, volume(k) { const v = get(k, 1); return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 1; }, get tonight() { return get('night', null); },
    earn(n) { if (n) mine(p => { p.earned += n; }); }, began() { mine(p => { p.fights++; }); }, won() { mine((p, s) => { p.wins++; s.best.level++; }); },
    /* who works here: hired once, and paid for once however many devices did it. Only the ones this version of the game knows */
    get staff() { return Object.keys(STAFF).filter(id => 's:' + id in s.bought); }, hire(id) { change(); if ('s:' + id in s.bought || money(t) < STAFF[id].cost) return false; change(s => { s.bought['s:' + id] = STAFF[id].cost; }); return true; },
    /* tallies: { sure: 1, right: 1 } more */
    tally(o) { mine(p => { for (const k in o) p[k] += o[k]; }); }, get pets() { return total(s, 'pets'); }, tallied(k) { return total(s, k); },
    get eve() { const v = get('eve', null); return isObj(v) ? { ...v, at: s.last.eve.at } : null; }, setEve(v) { last('eve', v); },
    /* which lines each of them has said (rules/talk.js), on this device alone: it isn't worth a line of the save */
    said(id) { const l = (at(KEY + ':said') || {})[id]; return Array.isArray(l) ? l.filter(Number.isInteger) : []; }, say(id, l) { put(KEY + ':said', { ...at(KEY + ':said'), [id]: l }); },
    /* what the room's next level is, and what it costs: { to, cost }, or null when it's finished */
    next(room) { const to = (this.levels[room] || 0) + 1; return to > 3 ? null : { to, cost: ROOMS[room].cost[to - 1] }; },
    /* to: the level that was offered. Bought in another tab since, it isn't paid for again, nor is the one after it bought by mistake */
    buy(room, to) { change(); const n = this.next(room); if (!n || (to && n.to !== to) || money(t) < n.cost) return false; return lend({ k: room + ':' + n.to, cost: n.cost, name: ROOMS[room].name }); },
    /* what was bought to put down, how many of each: { crate: 2 }. shop: one more, if there's the money and fewer than `most`: which one it is, or 0 */
    get goods() { const n = {}; for (const k in t.bought) if (k.startsWith('d:')) { const id = k.split(':')[1]; n[id] = (n[id] || 0) + 1; } return n; },
    shop(id, price, most, name) { change(); const n = (this.goods[id] || 0) + 1; return n > most || money(t) < price ? 0 : (lend({ k: `d:${id}:${n}`, cost: price, name }), n); },
    /* the harbor fund (data/fund.js): what it has done for the town, one more of those, and a repair nobody will see */
    get town() { return Object.keys(s.bought).filter(k => k.startsWith('t:')).map(k => k.slice(2)); }, fund(id, cost) { change(); if ('t:' + id in s.bought || money(t) < cost) return false; change(s => { s.bought['t:' + id] = cost; }); return true; }, give() { change(); if (money(t) < GIFT) return false; change(s => { s.best.jar = (s.best.jar || 0) + 1; }); return true; },
    /* what a room is done up in: part is 'paper' or 'floor'. '' is how it was built */
    wears: (part, room) => get(part + ':' + room, ''), dress(part, room, id) { last(part + ':' + room, id, true); },
    /* what was put somewhere by hand: { 'letter:3': { at, v } }. rest: the others as they stand, for any with no line yet: older than any move */
    get things() { return Object.fromEntries(Object.keys(s.put).map(k => [k, spotted(s.put[k])])); },
    place(id, v, rest = {}) { change(s => { for (const k in rest) if (!s.put[k]) s.put[k] = spot(rest[k], 1); s.put[id] = spot(v, Math.max(now(), (s.put[id] ? spotted(s.put[id]).at : 0) + 1)); }, true); },
    get read() { return get('read', null); }, setRead(v) { if (v || get('read', null)) last('read', v); }, get carry() { return get('carry', null); }, setCarry(v) { if (v !== get('carry', null)) last('carry', v || null); },
    /* what only grows: is it there, how far it is, and more of it */
    has(k) { return !!s.best[k]; }, far(k) { return s.best[k] || 0; }, mark(k, n = 1) { this.note({ [k]: n }); },
    /* several at once, in one change */
    note(o) { if (Object.keys(o).some(k => !(s.best[k] >= o[k]))) change(s => { for (const k in o) s.best[k] = Math.max(s.best[k] || 0, o[k]); }); },
    /* the same for the ones that are only a bit each. part: 'germ' or 'charm'; l: their places in the data file */
    meet(part, l) { if (l.some(i => !isIn(s.met[part], i))) change(s => { s.met[part] = either(s.met[part], bits(l)); }); }, met(part, i) { return isIn(s.met[part], i); },
    /* the notice board. A job that's done is paid, counted and taken down in one change, so it's never paid for twice */
    get board() { const v = get('board', null); return isObj(v) ? JSON.parse(JSON.stringify(v)) : null; }, setBoard(v) { if (text(v) !== text(this.board)) last('board', v); },
    paid(pay, v) { mine((p, s) => { p.earned += pay; p.jobs++; s.last.board = { at: Math.max(now(), (s.last.board || { at: 0 }).at + 1), v }; }); },
    /* who was seen first, by their first name, and when; and how many days it had been, the last time it was a week or more: { at, v } */
    get first() { return get('first', ''); }, get since() { return s.last.first ? 4e12 - s.last.first.at : 0; }, get away() { return s.last.away || null; }, setAway(n) { last('away', n); },
    /* by day. A visit that's over is one change: how it came out, its pay and what they left, so none of it is ever there without the rest */
    get day() { return get('day', null); }, setDay(v) { last('day', v); }, get chair() { return get('chair', null); }, setChair(v) { if (v || get('chair', null)) last('chair', v ? JSON.parse(JSON.stringify(v)) : null); }, reread() { change(); },
    visited({ chair, day, pay, gift }) { mine((p, s) => { p.earned += pay; if (chair.case) { p.cases++; if (chair.end.well) p.good++; if (!s.last.first && chair.who.name) s.last.first = { at: 4e12 - now(), v: chair.who.name }; } for (const [k, v] of [['chair', chair], ['day', day]]) s.last[k] = { at: Math.max(now(), (s.last[k] || { at: 0 }).at + 1), v: JSON.parse(JSON.stringify(v)) }; if (gift) s.best['thanks:' + gift] = (s.best['thanks:' + gift] || 0) + 1; }); },
    /* what was last packed: { kit, helper, depth } */
    get pack() { const v = get('pack', null); return isObj(v) ? v : {}; }, setPack(v) { if (text(v) !== text(this.pack)) last('pack', v); },
    get solace() { return get('solace', false) === true; }, setSolace(on) { if (on !== (get('solace', false) === true)) last('solace', !!on); },
    pref(k, d) { return get(k, d); }, setPref(k, v) { last(k, v); }, get mode() { return get('mode', 'normal'); }, setMode(v) { last('mode', v); }, get tips() { return get('tips', true) !== false; }, setTips(on) { last('tips', !!on); },
    setSound(on) { last('sound', !!on); }, setVolume(k, v) { last(k, v); }, night(v) { if (v || get('night', null)) last('night', v ? JSON.parse(JSON.stringify(v)) : null); },
    erase() { put(KEY + ':said', {}); change(s => { const born = {}; for (const k in s.born) born[k] = s.born[k] + 1; Object.assign(s, blank(), { born }, { last: Object.fromEntries(['sound', 'music', 'effects', 'mode', 'tips', 'quick', 'shake'].filter(k => s.last[k]).map(k => [k, s.last[k]])) }); }); },
  };
}

/* the save on the server. ask(fn, args): a call that answers its value, or null when it didn't get through. beacon(fn, args): one
   that outlives the page. busy(): the hub's quiet spell. Nothing here can stop the game: a call that fails is tried later. */
function sync(box, { ask, beacon, busy, who, now = Date.now, later = setTimeout, stop = clearTimeout, onTake = () => {} }) {
  let n = null, sent = -1, at = -Infinity, timer = null, going = null, shut = false, gap = GAP;      // gap: longer after each call that fails, up to 5 minutes
  const ahead = () => box.data.v > V;      // saved by a newer version of the game: this page mustn't write over what it can't read
  function took(r) { const was = text(box.data); [r.save, ...(Array.isArray(r.joined) ? r.joined : [])].forEach(x => { const o = parse(x); if (o) box.take(o); }); n = r.n; if (text(box.data) !== was) onTake(); }
  /* what was bought a moment ago goes too, when the page does */
  const fits = () => size(packed(box.data)) <= MOST;
  async function go() {
    for (let i = 0; i < 4; i++) {
      if (n === null) { const r = await ask('get_game_save', { p_visitor: who() }); if (!r || !r.ok) return false; took(r); if (r.save && !(r.joined || []).length && text(parse(r.save)) === text(box.data)) { sent = box.rev; return true; } }
      if (sent === box.rev || unused(box.data)) return true;      // nothing the server doesn't have
      if (ahead() || !fits()) return false;
      const rev = box.rev, r = await ask('put_game_save', { p_visitor: who(), p_save: packed(box.data), p_n: n }); at = now();
      if (!r) { n = null; return false; }                    // it may have been saved: read again before the next one
      if (r.ok) { n = r.n; sent = rev; return true; }
      if (r.error !== 'behind') return false; took(r);
    }
    return false;
  }
  /* ask for a save soon: now, or when 20 seconds have passed since the last */
  function soon() {
    if (shut || timer || sent === box.rev) return; const wait = Math.max(0, busy() ? GAP : 0, at + gap - now());
    timer = later(() => { timer = null; if (busy()) return soon(); flush(); }, wait);
  }
  function flush() { if (going) return going; at = now(); return going = go().catch(() => false).then(ok => { going = null; gap = ok ? GAP : Math.min(gap * 2, 300000); if (ok && sent !== box.rev && !shut) soon(); return ok; }); }
  /* the page came back: another device may have played meanwhile */
  function back() { if (!shut && !going && !busy() && now() - at >= gap) { n = null; flush(); } }
  /* the page is going away: one last save, if there's anything to say and it's clear what it goes over. It can't come twice in a
     row: the next one waits until a save has gone through the ordinary way */
  function leave() {
    box.keep(); if (n === null || sent === box.rev || going || busy() || ahead() || !fits()) return; at = now(); sent = box.rev;
    beacon('put_game_save', { p_visitor: who(), p_save: packed(box.data), p_n: n }); n = null;
  }
  // Wait for a save already in flight, then send the completed night or case.
  async function rewards(page) {
    const find = s => page.el.querySelector(s), sheet = find('.dp-pay')?.closest('.dp-sheet');
    if (going) await going; if (shut || busy() || !await flush()) return;
    // what's won goes at the top of what's open, once the night's own things have landed (ui/pay.js)
    for (let i = 0; i < 40 && find('.dp-lit1,.dp-fly'); i++) await new Promise(r => setTimeout(r, 200));
    window.shBoardsRewards?.(sheet?.querySelector('.dp-hold1:not([hidden])>*') || sheet?.querySelector('.dp-pay'));
  }
  return { start: flush, soon, back, leave, rewards, close() { leave(); shut = true; if (timer) stop(timer); timer = null; } };
}
module.exports = { GIFT, text, size, packed, KEY, V, MOST, fresh, read, parse, merge, money, open, sync };
