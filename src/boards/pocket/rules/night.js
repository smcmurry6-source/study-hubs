/* A night: the path, what you pick up on it, and the pay. Plain data, like a fight, so it can be saved at any point and picked up.

   stage says what it waits for:
     path     go(n, k)                    k is one of ways(n); polish(n, u) first, when the Hygiene bay has one free; trim(n, u) before the first stop, with Theo
     fight    the fight's own actions on n.fight, then settle(n) once it's over
     pick     take(n, k) or take(n, null); reroll(n)
     charm    wear(n, k)                  one to choose, or null
     camp     camp(n, 'rest' | 'polish' | 'talk', u)
     peddler  buy(n, k), sell(n, u), then leave(n)
     encounter  meet(n, k), then reply(n, right) if it asked, or pay it with offer(n, u) if it wants an instrument
     over     pay(n); n.offer is the charms the Surgery suite can keep one of, after a night that was won */
'use strict';
const { DEF, BAG } = require('../data/instruments.js'), { taught } = require('../data/lessons.js'), CHARMS = require('../data/charms.js'), KITS = require('../data/kits.js'), { GERMS, FIRST, byRegion } = require('../data/germs.js');
const MOODS = require('../data/moods.js'), DEPTHS = require('../data/depths.js'), ROOM = require('../data/night-rooms.js'), TRADES = require('../data/encounters.js'), { scenes } = require('../data/scenes.js'), B = require('../data/balance.js'), PATIENTS = require('../data/patients.js'), STAFF = require('../data/staff.js');
const fights = require('./fight.js'), path = require('./path.js'), { next, shuffle } = require('./rng.js'), LAST = 'finale';      // the region that isn't one: the night in Linwood's mouth (rules/dust.js). No map of it, and halfway a camp
const HEALTH = 60, CAMP = .3, GIFT = 25, PRICE = { instrument: 50, charm: 120, rare: 180, remove: 40 }, PAY = fights.PAY, PRIZE = 40;      // PRIZE: the boss's, on a night with a peddler. On one path he comes early, so less is spent, and this keeps what a night brings home where it was (RULES.md, "One path")

/* pool: the instruments found so far (all of them if it isn't said). story: 1, 2 or 3, a region's upper, middle and boss night; 0 later.
   solace: the free charm after a lost night. carried: a charm the Surgery suite kept. teach: which of the first ten nights this is
   (data/lessons.js), so it holds only what's been met; 0 holds everything. staff: who's been hired (data/staff.js). gentle: the first one after a week or more away: weaker germs, and a charm. want: the instrument a job on the notice board asks for, which turns up far more often. On the first there is no path: one germ, and that's the night */
function create({ seed = 1, region = 'gumwood', story = 0, kit = 'student', depth = 0, mood = null, rooms = {}, helper = null, pool = Object.keys(DEF), solace = false, carried = null, teach = 0, staff = [], gentle = false, want = null, mode = null } = {}) {
  const K = KITS[kit], n = {
    v: 1, seed: seed | 0, teach, region, story, kit, depth, mood, rooms: { ...rooms }, staff: staff.slice(), helper, pool: pool.slice(), charms: carried ? [carried] : [], uid: 0, bag: [], tally: {}, coin: 0,
    max: 0, hp: 0, stage: 'path', at: -1, way: 0, trail: [], path: null, fight: null, offer: null, shop: null, meeting: null, after: null, family: null,
    asked: 0, right: 0, best: 0, streak: 0, stops: 0, earned: { tips: 0 }, spent: 0, lost: 0, won: null, friends: [], polish: room({ rooms }, 'hygiene', 'polish'), rolls: room({ rooms }, 'kids', 'reroll'), trim: staff.includes('theo') ? STAFF.theo.n : 0, flowers: 0, swapped: false, met: null, read: null, tough: Math.imul(seed ^ 0x5bd1e995, 0x9e3779b1) >>> 31,
  };
  if (B.mode[mode]) n.mode = mode; if (want) n.want = want; if (gentle) n.gentle = true;      // only then: a night saved before there was any such thing has no line for it
  n.max = Math.min(K.health, depth >= 3 ? K.health - (HEALTH - DEPTHS[2].n) : K.health) + room(n, 'break', 'health'); n.hp = n.max;
  n.bag = (teach === 1 ? BAG : K.bag).map(id => card(n, id)); n.path = teach === 1 ? { stops: [[{ kind: 'boss', to: [] }]] } : region === LAST ? { stops: [[{ kind: 'tough', to: [0] }], [{ kind: 'camp', to: [0] }], [{ kind: 'boss', to: [] }]] } : path.make(n, { depth, mood, region, garden: rooms.garden || 0, teach });
  if (staff.includes('kit')) n.bag.push(card(n, STAFF.kit.tool)); if (staff.includes('amara')) for (const stop of n.path.stops.flat()) if (stop.kind === 'germ') stop.who = group(n);
  if (mood === 'family') n.family = ['scaling', 'handpiece', 'medicine', 'prevention', 'restoration'][Math.floor(next(n) * 5)];
  for (let i = room(n, 'lab', 'upgrade'); i > 0; i--) { const c = ripe(n)[0]; if (c) c.up = 1; }
  const gift = (solace || gentle || teach === GIFTED) && taught(teach, 'charm'), more = teach === 1 ? 0 : room(n, 'lab', 'starts');
  if (more) { n.offer = some(n, more); n.stage = 'pick'; if (gift) n.after = ['gift']; } else if (gift) charm(n, 3, 'common');
  return n;
}
const GIFTED = 4;      // the night charms are new starts with one to choose
const room = (n, id, what) => n.rooms[id] ? ROOM[id][what][Math.min(3, n.rooms[id]) - 1] : 0;
const card = (n, id, up = 0) => ({ u: ++n.uid, id, up });
const ripe = n => shuffle(n, n.bag.filter(c => !c.up)).sort((a, b) => (DEF[b.id][0].cost > 0) - (DEF[a.id][0].cost > 0));
const money = n => Math.max(0, earned(n) - n.spent);      // gremlins can take more than there is
const heal = (n, k) => { n.hp = Math.min(n.max, n.hp + Math.round(k)); };

/* instruments to choose from: the kit's family a bit more often, and no two the same */
function some(n, k) {
  const out = [], pool = n.pool.filter(id => DEF[id]); const kit = KITS[n.kit].family;
  while (out.length < k && pool.length) {
    const w = pool.map(id => { const f = DEF[id][0].family; return (f === kit ? 1.6 : 1) * (f === n.family ? 2 : 1) * (id === n.want ? 4 : 1) * (f === 'scaling' && room(n, 'hygiene', 'more') ? 1.5 : 1); });
    let r = next(n) * w.reduce((a, b) => a + b, 0), i = 0; while (i < w.length - 1 && (r -= w[i]) > 0) i++;
    out.push({ id: pool.splice(i, 1)[0], up: next(n) < .06 * Math.max(0, n.at) ? 1 : 0 });
  }
  return out;
}
/* is there anything tonight for a charm to work on? For the few that need something: a stop of a kind that's still ahead, or an instrument in the bag */
function useful(n) {
  const kinds = new Set(n.path.stops.slice(n.at + 1).flat().map(s => s.kind)), bag = f => n.bag.some(c => f(DEF[c.id][0], c.id));
  const need = { lunchbox: () => kinds.has('tough'), nametag: () => kinds.has('peddler'), mittens: () => kinds.has('camp'), twin: () => bag((d, id) => id === 'veneer'), living: () => n.kit === 'prosthodontist' || bag(d => d.kind === 'set') }; return id => !need[id] || need[id]();
}
function charmsFor(n, k, only) {
  const use = useful(n), left = Object.keys(CHARMS).filter(id => !n.charms.includes(id) && use(id) && (only !== 'common' || !CHARMS[id].rare)), rare = shuffle(n, left.filter(id => CHARMS[id].rare)), common = shuffle(n, left.filter(id => !CHARMS[id].rare)), out = [];
  while (out.length < k && (rare.length || common.length)) out.push((rare.length && (next(n) < .3 || !common.length) ? rare : common).pop());
  return out;
}
function charm(n, k, only) { const from = charmsFor(n, k, only); if (from.length) { n.offer = from; n.after = n.stage === 'charm' ? n.after : null; n.stage = 'charm'; } else if (n.stage !== 'path') { n.after = null; n.stage = 'path'; } }

/* ---------- the path ---------- */
/* one way down, so 0, and Bridgeworks' cable car: once a night, 1 is over the next stop to the one after. What it went over comes next */
function ways(n) { if (n.stage !== 'path') return []; const to = n.path.stops[n.at + 1]; return n.at < 0 ? to.map((_, k) => k) : n.path.stops[n.at][n.way].to.slice(); }
const cable = n => n.region === 'bridgeworks' && !n.swapped && n.stage === 'path' && n.at >= 0 && n.at + 3 < n.path.stops.length;
function go(n, k) {
  if (k === 1 && cable(n)) { const l = n.path.stops, i = n.at + 1; [l[i], l[i + 1]] = [l[i + 1], l[i]]; n.swapped = true; k = 0; } if (!ways(n).includes(k)) return n;
  n.at++; n.way = k; n.trail.push(k); const stop = n.path.stops[n.at][k];
  if (['germ', 'tough', 'boss'].includes(stop.kind)) { n.fight = begin(n, stop.kind); n.stage = 'fight'; }
  else if (stop.kind === 'camp') { n.stage = 'camp'; n.camps = (helperN(n, 'firsttooth') ? 1 : 0); if (n.mood === 'cleaning') n.free = 1; }
  else if (stop.kind === 'peddler') stock(n);
  else { n.meeting = someone(n); if (n.mood === 'lantern') n.earned.tips += MOODS.lantern.n; n.stage = 'encounter'; }
  return n;
}
/* who's there, and what they offer: someone new tonight, with two things on offer that have been met by now */
function someone(n) {
  const can = s => s.offers.filter(id => taught(n.teach, TRADES[id].after || 'path')), all = scenes(n.region).filter(s => can(s).length > 1), fresh = all.filter(s => !(n.met || []).includes(s.id));
  const rare = room(n, 'garden', 'rare') ? s => can(s).some(id => RARE(TRADES[id].win)) : () => false, k = room(n, 'garden', 'pair') ? 3 : 2, best = l => l.some(rare) ? l.filter(rare) : l;
  const s = shuffle(n, best(fresh.length ? fresh : all))[0], /* what he can take tonight comes first, so there's never nothing but what he can't */ mixed = shuffle(n, can(s)), got = [...mixed.filter(id => fair(n, id)), ...mixed.filter(id => !fair(n, id))], from = (rare(s) ? got.sort((a, b) => RARE(TRADES[b].win) - RARE(TRADES[a].win)) : got).slice(0, k); n.met = [...(n.met || []), s.id];
  return { scene: s.id, from: s.offers.filter(id => from.includes(id)), asked: null };
}
const RARE = w => w.charm || w.instrument ? 1 : 0;
function helperN(n, id) { return fights.helped({ helper: n.helper, mood: n.mood }, id); }
/* who's at the end of it: the region's boss, or one of its two tough germs on the first two nights of its story. And who's at a tough stop on the way, the i-th of the path: never the one at the end,
   and never the same one twice running (Sam, 2026-12-30). n.tough: which of the two is first, on a night with no story to say */
const first2 = n => (n.story === 1 || n.story === 2) && !!(PATIENTS[n.region] || {}).ends, last = n => first2(n) ? PATIENTS[n.region].ends[n.story - 1] : byRegion(n.region, 'boss')[0];
function tough(n, i) { const two = byRegion(n.region, 'tough'); if (first2(n)) return two.find(id => id !== last(n)); return two[((n.tough || 0) + n.path.stops.slice(0, i).filter(st => st[0].kind === 'tough').length) % two.length]; }
/* which germs, and how strong */
function foes(n, kind) {
  const own = id => ({ hp: 1, pow: 1, ...B.germ[id] }), R = B.rested, rested = Math.min(R.most, Math.max(R.least, 1 + (R.usual - n.asked / ((B.mode[n.mode] || {}).hp || 1)) * (n.depth ? R.depth : R.each))), deep = 1 + B.stop * n.at, tale = (n.story ? B.story[n.story - 1] : 1) * (B.teach[n.teach] || 1) * (n.gentle ? B.gentle : 1), M = B.mode[n.mode] || { hp: 1, pow: 1 }, one = (id, role, g = { hp: 1, pow: 1 }) => ({ id, scale: M.hp * B[role].hp * (role === 'boss' ? rested : 1) * own(id).hp * g.hp * tale * (role === 'boss' ? 1 : deep), pow: M.pow * B[role].pow * own(id).pow * g.pow * tale * (role === 'boss' ? 1 : deep) });
  if (n.teach === 1) return [{ ...FIRST }]; if (n.region === LAST) return [{ id: 'dust', n: kind === 'boss' ? 4 : 0 }];
  if (kind === 'tough') return [one(tough(n, n.at), 'tough')];
  if (kind === 'boss') {
    // a region's first two nights end with its tough germ, grown to a boss's size
    const end = last(n), list = first2(n) ? [{ ...one(end, 'tough'), scale: M.hp * rested * tale * own(end).hp * B.guest[n.story - 1].hp, pow: M.pow * tale * own(end).pow * B.guest[n.story - 1].pow }] : [one(end, 'boss')];
    if (n.depth >= 12) list.push(one(shuffle(n, byRegion(n.region, 'small')).find(id => id !== 'raft'), 'small', B.group[2])); return list;
  }
  const who = n.path.stops[n.at][n.way].who || group(n); return who.map(id => one(id, 'small', who.length > 1 ? B.group[who.length] : undefined));
}
/* who's at an ordinary stop: one, two or three of a region's small germs. With Amara it's known before the way down, and kept on the stop */
function group(n) {
  const small = shuffle(n, byRegion(n.region, 'small')), lots = n.mood === 'visitors' ? 2 : 1 + Math.floor(next(n) * 3), few = small.filter(id => id !== 'raft'); return lots === 1 ? [small[0]] : Array.from({ length: lots }, (_, i) => few[i % few.length]);
}
function begin(n, kind) {
  const s = fights.create({ seed: Math.floor(next(n) * 2 ** 31), kit: n.kit, charms: n.charms, rooms: n.rooms, staff: n.staff, depth: n.depth, mood: n.mood, region: n.region, helper: n.helper, hp: n.hp, max: n.max, bag: n.bag, tally: n.tally, coin: n.coin, shy: !taught(n.teach, 'friend'), foes: foes(n, kind) });
  s.streak = n.streak; if (room(n, 'pharmacy', 'free') && !n.dosed) s.f.med = 1;      // until it's been used
  if (kind === 'boss' && s.charms.includes('owl')) for (const f of s.foes) { f.hp = Math.round(f.hp * CHARMS.owl.n); f.x.owl = 1; }
  return s;
}
/* the fight is over: carry health, answers and money out of it, and see what was won */
function settle(n) {
  const s = n.fight; if (n.stage !== 'fight' || !s.over) return n; const kind = n.path.stops[n.at][n.way].kind;
  if (s.grew) n.max += s.grew; n.hp = Math.min(n.max, s.hp); n.asked += s.asked; n.right += s.right; n.best = Math.max(n.best, s.best); n.streak = s.streak; n.tally = s.tally; n.coin = s.coin; n.lost += s.stolen; n.earned.tips += s.tips; if (room(n, 'pharmacy', 'free') && !s.f.med) n.dosed = 1;
  s.friends.forEach(id => { if (!n.friends.includes(id)) n.friends.push(id); }); n.fight = null; n.offer = null; n.knew = { ...n.knew, ...Object.fromEntries(n.bag.filter(c => n.tally[c.u]).map(c => [c.u, c.id])) };      // what was played, by name, for the notice board: it may be left behind before the night's over
 
  if (s.over === 'lose') { n.won = false; n.stage = 'over'; return n; }
  cleared(n); if (n.region === LAST) { n.stops += 3; if (kind !== 'boss') { n.stage = 'path'; return n; } } if (kind === 'boss') { n.won = true; n.stage = 'over'; n.offer = room(n, 'surgery', 'carry') && n.charms.length ? n.charms.slice() : null; return n; }
  if (kind === 'tough' && n.charms.includes('lunchbox')) heal(n, CHARMS.lunchbox.n);
  n.offer = some(n, 3); n.stage = 'pick'; if (kind === 'tough') n.after = Array(n.mood === 'fullmoon' ? 2 : 1).fill('charm');
  return n;
}
function cleared(n) { n.stops++; const stop = n.path.stops[n.at][n.way]; if (stop.bleeding) n.flowers++; if (stop.side) { if (next(n) < .5) n.earned.tips += 40; else n.side = 1; } }
/* on to whatever is still owed, then the path */
function on(n) { n.offer = null; if (n.after && n.after.length) { const [what, ...keep] = n.after; if (what === 'gift') charm(n, 3, 'common'); else charm(n, 2 + room(n, 'surgery', 'charms')); n.after = keep; return n; } n.after = null; if (n.side) { n.side = 0; charm(n, 1); return n; } n.stage = 'path'; return n; }
function take(n, k) { if (n.stage !== 'pick' || (k !== null && !n.offer[k])) return n; if (k !== null) n.bag.push(card(n, n.offer[k].id, n.offer[k].up)); return on(n); }
function reroll(n) { if (n.stage === 'pick' && n.rolls > 0) { const up = n.offer.every(c => c.up); n.rolls--; n.offer = some(n, n.offer.length); if (up) n.offer.forEach(c => { c.up = 1; }); } return n; }      // a trade's are all upgraded, and stay so
/* the Hygiene bay's: one instrument, on the way down */
function polish(n, u) { const c = n.stage === 'path' && n.polish > 0 && n.bag.find(c => c.u === u && !c.up); if (c) { c.up = 1; n.polish--; } return n; }
/* Theo's: one instrument stays at home, before the first stop */
function trim(n, u) { const c = n.stage === 'path' && n.at < 0 && n.trim > 0 && n.bag.length > 5 && n.bag.find(c => c.u === u); if (c) { n.bag = n.bag.filter(x => x !== c); n.trim--; } return n; }
function wear(n, k) { if (n.stage !== 'charm' || (k !== null && !n.offer[k])) return n; if (k !== null) put(n, n.offer[k]); return on(n); }
function put(n, id) { n.charms.push(id); if (id === 'glass') { n.max = Math.min(n.max, CHARMS.glass.n); n.hp = Math.min(n.hp, n.max); } }

/* ---------- the quiet stops ---------- */
function camp(n, what, u) {
  if (n.stage !== 'camp') return n; const c = n.bag.find(c => c.u === u);
  if (what === 'clean') { if (n.free && c && n.bag.length > 5) { n.free = 0; n.bag = n.bag.filter(x => x !== c); } return n; }
  if (what === 'rest') { const part = n.charms.includes('mittens') ? CHARMS.mittens.n : n.depth >= 6 ? DEPTHS[5].n : CAMP; heal(n, n.max * part * (n.mood === 'dry' ? 2 / 3 : 1) + helperN(n, 'firsttooth')); }
  else if (what === 'polish') { if (!c || c.up) return n; c.up = 1; }
  else if (what === 'talk') { if (!n.helper) return n; n.earned.tips += GIFT; n.talked = true; heal(n, 6); }
  else return n;
  cleared(n); return on(n);
}
function stock(n) {
  const off = (n.charms.includes('nametag') ? 1 - CHARMS.nametag.n : 1) * (n.depth >= 9 ? 1 + DEPTHS[8].n : 1), at = p => Math.round(p * off / 5) * 5;
  n.shop = { remove: at(PRICE.remove), goods: [...some(n, 3 + helperN(n, 'ticket')).map(c => ({ ...c, what: 'instrument', price: at(PRICE.instrument * (c.up ? 1.5 : 1)) })), ...charmsFor(n, 2).map(id => ({ id, what: 'charm', price: at(CHARMS[id].rare ? PRICE.rare : PRICE.charm) }))] }; n.stage = 'peddler';
}
function buy(n, k) { const g = n.stage === 'peddler' && n.shop.goods[k]; if (!g || g.sold || g.price > money(n)) return n; n.spent += g.price; n.bought = 1; g.sold = true; if (g.what === 'charm') put(n, g.id); else n.bag.push(card(n, g.id, g.up)); return n; }
/* one off your hands */
function sell(n, u) { if (n.stage !== 'peddler' || n.shop.remove > money(n) || n.shop.gone || n.bag.length <= 5 || !n.bag.some(c => c.u === u)) return n; n.spent += n.shop.remove; n.shop.gone = true; n.bag = n.bag.filter(c => c.u !== u); return n; }
function leave(n) { if (n.stage !== 'peddler' && n.stage !== 'encounter') return n; n.shop = n.meeting = null; cleared(n); return on(n); }
/* can this trade be paid? */
function fair(n, id) { const c = TRADES[id].cost || {}; return !(c.health >= n.hp) && !(c.money > money(n)) && !((TRADES[id].win || {}).upgrade && n.bag.every(x => x.up)); }
function meet(n, k) {
  const id = n.stage === 'encounter' && !n.meeting.asked && !n.meeting.owes && n.meeting.from[k], t = id && TRADES[id]; if (!t || !fair(n, id)) return n;
  if (t.cost) { n.hp -= t.cost.health || 0; n.spent += t.cost.money || 0; }
  n.meeting.took = id; if (t.ask) { n.meeting.asked = id; return n; } return gain(n, t.win);
}
function reply(n, right) { const id = n.stage === 'encounter' && n.meeting.asked; if (!id) return n; n.meeting.asked = null; n.asked++; if (right) { n.right++; n.streak++; n.best = Math.max(n.best, n.streak); } else n.streak = 0; return gain(n, right ? TRADES[id].win : TRADES[id].lose); }
function gain(n, w) {
  if (w.heal) heal(n, w.heal); if (w.money) n.earned.tips += w.money;
  if (w.remove || w.upgrade) { n.meeting.owes = w; return n; }
  return finish(n, w);
}
/* the instrument a trade wanted: to leave behind, or to make better */
function offer(n, u) {
  const w = n.stage === 'encounter' && n.meeting.owes, c = n.bag.find(c => c.u === u); if (!w || (u !== null && !c)) return n;
  if (c && w.remove) n.bag = n.bag.filter(x => x !== c); if (c && w.upgrade) c.up = 1; if (u === null) n.spent -= (TRADES[n.meeting.took].cost || {}).money || 0; return finish(n, u === null ? {} : w);
}
function finish(n, w) {
  n.meeting = null; cleared(n); if (w.charm) { charm(n, 2); return n; }
  if (w.instrument) { n.offer = some(n, 3).map(c => ({ ...c, up: 1 })); n.stage = 'pick'; return n; } return on(n);
}
/* The Night Fair's stalls: a small bet with its odds printed on it, once a stop */
const STALLS = [{ odds: 1 / 2, stake: 20, pays: 42 }, { odds: 1 / 6, stake: 10, pays: 65 }, { odds: 3 / 4, stake: 30, pays: 38 }];
function bet(n, k) { const b = STALLS[k]; if (n.region !== 'fair' || n.stage !== 'path' || !b || n.betAt === n.at || money(n) < b.stake) return n; n.betAt = n.at; n.spent += b.stake; n.bet = next(n) < b.odds; if (n.bet) n.earned.tips += b.pays; return n; }

/* ---------- the pay ---------- */
const rate = n => B.mode[n.mode] ? B.mode[n.mode].pay : 1;
function earned(n) { const s = n.fight; return Math.round(((n.right + (s ? s.right : 0)) * PAY.right + n.stops * PAY.stop + n.earned.tips + (n.read ? n.read.sum : 0)) * rate(n)) - n.lost; }
/* a right answer from a unit read about in the Library tonight: n.read is { units, pay, sum }, set before the way down (main.js) */
function studied(n, unit) { if (n.read && n.read.units.includes(unit)) n.read.sum += n.read.pay; return n; }
function pay(n) {
  const more = (n.mood === 'payday' ? MOODS.payday.pay : 0) + .08 * n.depth + (n.charms.includes('change') ? CHARMS.change.n : 0), lines = [[`${n.right} right ${n.right === 1 ? 'answer' : 'answers'}`, n.right * PAY.right]];
  if (n.best >= 3) lines.push([`Best run of ${n.best}`, n.best * PAY.run]);
  if (n.stops && n.teach !== 1) lines.push([`${n.stops} ${n.stops === 1 ? 'stop' : 'stops'} cleared`, n.stops * PAY.stop]); if (n.won) lines.push(['Pocket cleared', taught(n.teach, 'peddler') && n.region !== LAST && n.mood !== 'lowtide' ? PRIZE : PAY.boss]); if (n.read && n.read.sum) lines.push(['From what you read', n.read.sum]); if (n.earned.tips) lines.push(['Found on the way', n.earned.tips]);
  const sum = lines.reduce((a, l) => a + l[1], 0); if (more) lines.push(['Tonight’s extra', Math.round(sum * more)]); if (n.mode) { const all = lines.reduce((a, l) => a + l[1], 0); lines.push([`${B.mode[n.mode].name} pays ${rate(n) > 1 ? 'more' : 'less'}`, Math.round(all * (rate(n) - 1))]); } if (n.lost) lines.push(['Taken by gremlins', -n.lost]); if (n.spent) lines.push(['Spent on the way', -n.spent]);
  return { lines, total: Math.max(Math.round(n.right * PAY.right * rate(n)) - n.spent, lines.reduce((a, l) => a + l[1], 0), 0) };
}
/* what it would pay if it ended now, the fight in progress and all: it goes in the save as it's earned */
function soFar(n) { const s = n.fight; return pay(s ? { ...n, right: n.right + s.right, best: Math.max(n.best, s.best), lost: n.lost + s.stolen, earned: { tips: n.earned.tips + s.tips } } : n); }
module.exports = { soFar, some, create, ways, cable, go, settle, take, reroll, polish, trim, studied, wear, camp, buy, sell, leave, fair, meet, reply, offer, bet, STALLS, money, pay, foes, last, tough };
