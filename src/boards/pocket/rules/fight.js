/* The rules of a fight (docs/boards/game/RULES.md). Nothing here draws or knows about a page, so it runs in Node too. The state is
   plain data with its own seeded chance. Every action changes it and returns a list of events for the page to act out in order.

   A turn: answer(), then play() as often as energy allows (choose() when one asks for a pick), then endTurn(). */
'use strict';
const { BAG } = require('../data/instruments.js'), GERM = require('../data/germs.js'), CHARMS = require('../data/charms.js'), KITS = require('../data/kits.js');
const MOODS = require('../data/moods.js'), DEPTHS = require('../data/depths.js'), ROOM = require('../data/night-rooms.js'), HABITS = require('./habits.js'), STAFF = require('../data/staff.js');
const { V, def, size, count, attacks, spends, twice } = require('./verbs.js'), { next, shuffle } = require('./rng.js');
const HAND = 5, HOLD = 8, RUN = 4, ENERGY = 3, HEAL = { sure: 8, unsure: 1 }, BIG = 14, RAGE = 2, LATE = 7;      // LATE: a long fight. From the end of this turn every germ is 2 angrier each turn, so it always ends
const depthN = id => DEPTHS[DEPTHS.findIndex(d => d.id === id)].n;

/* foes: [{ id, scale, pow, ... }]: a germ's id, how much of its health and strength it comes with, and anything to change on it */
function create({ seed = 1, kit = null, charms = [], rooms = {}, staff = [], depth = 0, mood = null, region = null, helper = null, level = 1, hp, max = 60, bag, tally = {}, coin = 0, stay = 0, shy = false, foes = [{ ...GERM.FIRST }] } = {}) {
  if (Array.isArray(rooms)) rooms = Object.fromEntries(rooms.map(r => [r, 1]));
  const s = {
    seed: seed | 0, uid: 1000, kit, charms: charms.slice(), rooms: { ...rooms }, staff: staff.slice(), depth, mood, region, helper, level, turn: 1, phase: 'question', over: null, choose: null,
    max, hp: hp || max, block: 0, energy: 0, streak: 0, charged: 0, exposed: 0, right: 0, asked: 0, best: 0, biggest: 0, dealt: 0, dealing: 0, stolen: 0, tips: 0, grew: 0, coin, stay, shy, friends: [],
    draw: [], hand: [], used: [], pile: [], sets: [], last: null, stuck: null, foes: [], target: 0, tally: { ...tally },
    keep: { bond: 0, spray: 0, etch: 0, linger: 0, thorns: 0, guard: 0, hold: 0 }, next: { draw: 0, energy: 0 },
    f: { abx: 0, uses: {}, missed: 0, hurt: 0, slip: 0, thrown: 0, lost: 0, less: 0, free: 0, echo: 0, given: 0, set: staff.includes('wes') ? STAFF.wes.n : 0 }, t: null,
  };
  if (has(s, 'glass')) { s.max = Math.min(s.max, num('glass')); s.hp = Math.min(s.hp, s.max); }
  s.t = fresh(); s.draw = shuffle(s, (bag || BAG.map((id, u) => ({ u, id, up: 0 }))).slice());
  foes.forEach(o => { join(s, o.id, o); const g = GERM.of(o.id); (o.parts || g.parts || []).forEach(p => join(s, p, { scale: o.scale, pow: o.pow })); });
  s.block = room(s, 'steri', 'block') + (has(s, 'cotton') ? num('cotton') : 0) + (mood === 'dry' ? MOODS.dry.n : 0) + helped(s, 'platelets');
  s.f.less = helped(s, 'fuso'); s.f.free = helped(s, 'toffee');
  if (kit === 'prosthodontist') s.f.given = 1;
  if (has(s, 'depressor')) s.foes.forEach(f => { if (GERM.of(f.id).role === 'small') f.loose = true; });
  if (depth >= 10) alive(s).filter(f => isBoss(f)).forEach(f => { f.anger += RAGE; f.raged = true; });
  s.foes.forEach(f => hook(s, f, 'start', []));
  return s;
}
const fresh = () => ({ played: 0, broke: 0, attacks: 0, handpiece: 0, medicine: 0, families: [], struck: 0 });
const isBoss = f => { const g = GERM.of(f.id); return g.role === 'boss' || (g.of && GERM.of(g.of).role === 'boss'); };
/* one more germ in the fight */
function join(s, id, o = {}) {
  const g = { ...GERM.of(id), ...o }, scale = (o.scale || 1) * (1 + .12 * (s.level - 1)) * (1 + (s.depth >= 1 ? depthN('health') : 0));
  const max = o.hp && !o.moves ? o.hp : Math.max(1, Math.round(g.hp * scale)), boss = GERM.of(id).role === 'boss';
  const f = { id, name: g.name, hp: max, max, tartar: (g.tartar || 0) + (s.depth >= 7 ? depthN('crust') : 0) + (s.mood === 'tartar' ? MOODS.tartar.n : 0), dose: 0, numb: 0, loose: false, raged: false, down: false, anger: s.level - 1, move: 0, last: null,
    pow: (o.pow || 1) * (s.mood === 'payday' ? MOODS.payday.n : 1) * (s.mood === 'sugar' ? 1.33 : 1) * (g.role === 'tough' && s.depth >= 2 ? 1 + depthN('tough') : 1), n: g.n || 0, rage: g.rage || (boss && !g.parts ? 6 : 0), x: {} };
  if (o.moves) f.moves = o.moves; else if (boss && s.depth >= 5 && g.extra) f.moves = [...g.moves, g.extra];
  s.foes.push(f); return f;
}

/* ---------- what the rest asks ---------- */
const has = (s, id) => s.charms.includes(id), num = id => CHARMS[id].n;
const room = (s, id, what) => s.rooms[id] ? ROOM[id][what][Math.min(3, s.rooms[id]) - 1] : 0;
/* the ones that are Set; each of them twice over, the turn Fern helps (dust.js) */
const there = s => s.f.twice ? s.sets.concat(s.sets) : s.sets, sets = (s, id) => there(s).filter(c => c.id === id);
const alive = s => s.foes.filter(f => !f.down);
const aim = s => { const f = s.foes[s.target]; return f && !f.down ? f : alive(s)[0]; };
const run = s => Math.min(has(s, 'golden') ? num('golden') : RUN, s.streak);
const charge = s => Math.max(has(s, 'loupes') ? num('loupes') : 2, s.charged === 2 ? KITS.surgeon.n : 2);
const limit = s => has(s, 'tray') ? 10 : HOLD;
const start = s => (has(s, 'scale') ? num('scale') : 0) + room(s, 'pharmacy', 'dose') + helped(s, 'mixup');
const uid = s => ++s.uid;
/* the same, where the page can show it: the helper hops as it does its bit */
function aid(s, id, ev, when) { const n = helped(s, id, when); if (n) ev.push({ k: 'help', id }); return n; }
/* what the helper on Timmy's shoulder adds: by how many nights they've had together (3, 10 and 25) */
function helped(s, id, when = true) {
  if (!when || !s.helper || s.helper.id !== id) return 0; const k = s.helper.nights || 0;
  return GERM.of(id).help.n[k >= 25 ? 3 : k >= 10 ? 2 : k >= 3 ? 1 : 0] * (s.mood === 'friends' ? 2 : 1);
}
/* the last night's (dust.js, which comes with the finale's script and is a habit from then on): the one there is, and whether it's on this instrument, which can't be played */
const dusty = s => { const f = s.foes[0]; return f && f.id === 'dust' && !f.down ? f : null; }, covered = (s, c) => { const f = dusty(s); return !!f && f.x.on.includes(c.u); };
function hook(s, f, name, ev, ...more) { const h = HABITS[f.id]; return h && h[name] ? h[name](s, f, ev, s.foes.indexOf(f), F, ...more) : undefined; }
const after = (s, fn) => fn();

const asleep = s => s.mood === 'sleepy' && s.turn === 1;
/* a germ's move as it stands. ahead: 1 is the one after, as it will be then if nothing else changes */
function intent(s, ahead = 0, i) {
  const f = i === undefined ? aim(s) || s.foes[0] : s.foes[i], moves = f.moves || GERM.of(f.id).moves, m = { hits: 1, tartar: 0, ...moves[(f.move + ahead) % moves.length] };
  if (ahead === 0 && asleep(s)) return { ...m, id: 'sleep', name: 'Asleep', dmg: 0, hits: 0, tartar: 0 };
  m.dmg *= f.pow; const h = HABITS[f.id]; if (h && h.move) h.move(s, f, m, ahead); if (!m.hits) return m;
  const anger = f.anger + 2 * Math.max(0, Math.min(ahead, s.turn + ahead - LATE)); m.dmg = Math.round(m.dmg) + (m.hits > 1 ? Math.ceil(anger / 2) : anger); m.dmg = Math.max(1, m.dmg) + (s.region === 'redline' && (s.turn + ahead) % 3 === 0 ? 1 : 0); m.big = m.dmg * m.hits >= BIG;
  if (ahead === 0) {
    if (s.exposed && f === alive(s)[0]) m.dmg = Math.round(m.dmg * (has(s, 'gum') ? num('gum') : 2));
    if (f.numb) m.dmg = Math.floor(m.dmg / 2);
    if (s.keep.guard && m.big && f === alive(s)[0]) m.dmg = Math.floor(m.dmg / 2);
  } else if (f.numb > ahead) m.dmg = Math.floor(m.dmg / 2);
  return m;
}
/* how many moves ahead you can see: 0 is none */
function sees(s, i) {
  const f = s.foes[i === undefined ? s.foes.indexOf(aim(s)) : i], g = GERM.of(f.id), lvl = s.rooms.xray || 0;
  if (s.turn === 1 && (s.mood === 'fog' || (has(s, 'owl') && (isBoss(f) || f.x.owl)))) return 0;
  if ((f.id === 'echo' || s.region === 'echo') && !s.streak) return 0;
  return Math.max(has(s, 'appointment') ? num('appointment') : 1, (lvl && g.role === 'tough') || (lvl > 1 && !isBoss(f)) || lvl > 2 ? 2 : 1) + helped(s, 'echo') + (s.region === 'echo' && s.streak > 2 ? 1 : 0);
}

/* ---------- the small steps ---------- */
function draw(s, n, ev) {
  const got = [];
  while (n-- > 0 && s.hand.length < limit(s)) { if (!s.draw.length) { if (!s.pile.length) break; s.draw = shuffle(s, s.pile.splice(0)); } const c = s.draw.pop(); s.hand.push(c); got.push(c); }
  ev.push({ k: 'draw', cards: got });
}
function guard(s, n, ev, card) { s.block += n; ev.push({ k: 'block', card, block: s.block }); }
function heal(s, n, ev) { if (mend(s, n, ev)) return; const was = s.hp; s.hp = Math.min(s.max, s.hp + n); if (s.hp > was) ev.push({ k: 'heal', n: s.hp - was, hp: s.hp }); }
/* the last night there's nobody to patch up: healing clears dust instead */
function mend(s, n, ev) { const f = dusty(s); if (f) wound(s, f, n, ev, { true: 1, pierce: 1, k: 'blow', family: 'heal' }); return !!f; }
const swept = s => { const f = dusty(s); if (f) f.x.swept = 0; };
/* damage to Timmy that no Block stops */
function sting(s, n, ev) { s.f.lost += Math.min(s.hp, n); s.hp = Math.max(0, s.hp - n); ev.push({ k: 'sting', n, hp: s.hp }); stand(s, ev); }
function stand(s, ev) {
  if (s.hp > 0) return; let to = 0;
  if (has(s, 'coin') && !(s.coin & 1)) { s.coin |= 1; to = num('coin'); } else if (helped(s, 'faecalis') && !(s.coin & 2)) { s.coin |= 2; to = aid(s, 'faecalis', ev); }
  if (to) { s.hp = Math.min(s.max, to); ev.push({ k: 'stand', hp: s.hp }); }
}
function broke(s, f, ev) {
  s.t.broke = 1; hook(s, f, 'broke', ev); if (has(s, 'bentprobe') && s.phase === 'play') draw(s, num('bentprobe'), ev); if (s.mood === 'tartar') heal(s, 3, ev);
}
/* one hit on a germ: its habit, Loose, then tartar, then health. pierce: straight through tartar. true: nothing changes the number */
function wound(s, f, dmg, ev, o = {}) {
  if (f.down || dmg <= 0 || f.x.swept) return null; const i = s.foes.indexOf(f), h = { foe: i, tar: 0, dmg: 0, broke: false };
  if (!o.true) { const hab = HABITS[f.id]; if (f.loose) dmg *= 1.5; if (hab && hab.hit) dmg = hab.hit(s, f, dmg, o); }
  dmg = Math.round(dmg);
  if (f.tartar > 0 && !o.pierce && dmg > 0) {
    const vs = o.tar || 1, soak = Math.min(f.tartar, Math.round(dmg * vs)); f.tartar -= soak; h.tar = soak; dmg -= Math.ceil(soak / vs); h.broke = f.tartar === 0;
  }
  h.dmg = Math.min(f.hp, Math.max(0, dmg)); const over = dmg - h.dmg; f.hp -= h.dmg; h.hp = f.hp; h.tartar = f.tartar; s.dealing += h.dmg; s.biggest = Math.max(s.biggest, h.dmg + h.tar);
  if (o.into) o.into.push(h); else ev.push({ k: o.k || 'hurt', foe: i, hit: h, family: o.family });
  if (h.broke) broke(s, f, ev); if (h.dmg) hook(s, f, 'hurt', ev, h.dmg, o.family); fallen(s, f, ev, o.family);
  if (over > 0 && f.down && o.spill && has(s, 'bonemeal')) { const to = aim(s); if (to) wound(s, to, over, ev, { ...o, spill: 1, into: o.into }); }
  return h;
}
function fallen(s, f, ev, family) {
  if (f.hp > 0 || f.down) return; if (hook(s, f, 'fall', ev, family)) return;
  f.down = true; f.hp = 0; ev.push({ k: 'down', foe: s.foes.indexOf(f) }); s.tips += aid(s, 'gremlin', ev);
  if (f.id === 'storm') s.foes.forEach(o => { if (!o.down) { o.hp = 0; o.down = true; ev.push({ k: 'down', foe: s.foes.indexOf(o) }); } });
  for (const o of alive(s)) hook(s, o, 'friend', ev);
  const to = aim(s); if (!to) return;
  if (s.kit === 'pharmacist' && f.dose) { to.dose += f.dose; ev.push({ k: 'dose', card: null, foe: s.foes.indexOf(to), dose: to.dose }); }
  const n = aid(s, 'crack', ev); if (n) wound(s, to, n, ev);
}
/* has it been decided? A germ at half health gets angry, if it's the kind that does */
function check(s, ev) {
  if (s.over) return true;
  if (s.hp <= 0) { s.over = 'lose'; ev.push({ k: 'lose' }); return true; }
  if (!alive(s).length) { s.over = 'win'; const n = aid(s, 'candida', ev, s.hp < s.max); if (n) heal(s, n, ev); ev.push({ k: 'win' }); return true; }
  for (const f of alive(s)) if (f.rage && !f.raged && f.hp <= f.max / 2) { f.raged = true; f.anger += RAGE; f.tartar += f.rage; ev.push({ k: 'rage', foe: s.foes.indexOf(f), tartar: f.tartar }); }
  return false;
}

/* ---------- a turn ---------- */
/* rushed: locked in faster than it can be read. It counts, but it doesn't Charge. */
function answer(s, correct, sure, { comeback = false, rushed = false } = {}) {
  if (s.phase !== 'question' || s.over) return []; const ev = [], dust = dusty(s), two = correct && dust && dust.x.two ? 2 : 1; s.asked++; s.dealing = 0; swept(s); if (dust && !correct) dust.x.more = 0; if (two > 1) { dust.x.two = 0; dust.x.more = 1; }
  const more = sets(s, 'rehab').reduce((n, c) => n + def(c).n, 0) + s.next.energy + (s.mood === 'sugar' ? MOODS.sugar.n : 0) + (has(s, 'thermos') && s.turn === 1 ? num('thermos') : 0) + (s.region === 'redline' && s.turn % 3 === 0 ? 1 : 0);
  s.next.energy = 0;
  if (correct) {
    s.right++; s.streak += two; s.best = Math.max(s.best, s.streak - (dust ? dust.x.more : 0));
    s.energy = (has(s, 'pager') ? num('pager') : ENERGY) + (comeback ? 1 + (has(s, 'textbook') ? num('textbook') : 0) : 0) + more;
    if (!rushed && (sure || comeback)) s.charged = s.kit === 'surgeon' && sure ? 2 : 1; else if (!has(s, 'stars')) s.charged = 0;
    const well = (sure && !rushed ? HEAL.sure : HEAL.unsure) + (has(s, 'molar') ? num('molar') : 0); if (!dust) s.hp = Math.min(s.max, s.hp + well);
    ev.push({ k: 'right', sure, comeback, streak: s.streak, energy: s.energy, charged: !!s.charged, hp: s.hp }); if (dust) mend(s, well * two, ev);
    if (!sure && has(s, 'twosided')) guard(s, num('twosided'), ev, 'twosided');
    const melt = aid(s, 'mutans', ev, alive(s).some(f => f.tartar)); if (melt) for (const f of alive(s)) f.tartar = Math.max(0, f.tartar - melt);
    if (sure && !rushed) befriend(s, ev);
    if (has(s, 'kazoo') && aim(s)) wound(s, aim(s), num('kazoo'), ev);
    if (has(s, 'beam') && s.streak % 3 === 0 && aim(s)) wound(s, aim(s), num('beam'), ev, { k: 'beam' });
    check(s, ev);
  } else {
    s.streak = 0; if (!has(s, 'stars')) s.charged = 0; s.exposed = sure ? (s.depth >= 8 ? 2 : 1) : s.exposed;
    s.energy = (has(s, 'pager') ? 0 : s.kit === 'student' && !s.f.missed ? 2 : 1) + more; s.f.missed++;
    ev.push({ k: 'wrong', sure, energy: s.energy, exposed: !!s.exposed });
  }
  s.phase = 'play';
  if (!s.over) {
    if (s.turn === 1 && s.f.given) { const all = Object.keys(require('../data/instruments.js').DEF).filter(id => def({ id }).kind === 'set' && def({ id }).cost < 3); s.hand.push({ u: uid(s), id: all[Math.floor(next(s) * all.length)], up: 0, free: 1, once: 1 }); }
    const windy = s.mood === 'windy', n = (has(s, 'tray') ? num('tray') : windy ? 6 : HAND) + s.next.draw + (s.turn === 1 ? (has(s, 'pocketmirror') ? num('pocketmirror') : 0) + aid(s, 'screw', ev) + (s.staff.includes('ines') ? STAFF.ines.n : 0) : 0); s.next.draw = 0;
    draw(s, Math.max(1, n), ev); if (windy && s.hand.length > 1) { const [gone] = s.hand.splice(Math.floor(next(s) * s.hand.length), 1); s.used.push(gone); ev.push({ k: 'blown', card: gone }); }
    for (const f of alive(s)) hook(s, f, 'turn', ev);
    if (dust) check(s, ev);      // whoever helped just now may have cleared the last of it
  }
  return ev;
}
/* a small germ under a quarter health, and an answer you were sure of */
function befriend(s, ev) {
  if (s.shy) return;
  const f = alive(s).find(f => GERM.of(f.id).role === 'small' && f.hp < f.max / 4); if (!f) return;
  f.down = true; if (!s.friends.includes(f.id)) s.friends.push(f.id); ev.push({ k: 'friend', foe: s.foes.indexOf(f), id: f.id }); for (const o of alive(s)) hook(s, o, 'friend', ev);
}
function cost(s, c) {
  const d = def(c); let n = d.cost; if (c.free) return 0;
  if (d.kind === 'set') { if (s.keep.etch || s.f.set) return 0; n += alive(s).filter(f => f.id === 'lacework' && f.x.web).length ? 1 : 0; }
  if (s.kit === 'hygienist' && s.t.played === 2) return 0;
  if (d.family === 'handpiece' && !s.t.handpiece) n -= sets(s, 'steady').length;
  if (d.family === 'medicine' && s.f.med) n = 0;
  return Math.max(0, n - s.f.less - (s.f.free && n < 2 ? n : 0));
}
/* Toffee's: the other one it's stuck to, still in hand */
const twin = (s, c) => s.stuck && s.stuck.includes(c.u) && s.foes.some(f => f.id === 'toffee' && !f.down) ? s.hand.find(x => x.u !== c.u && s.stuck.includes(x.u)) : null;
function canPlay(s, i) {
  const c = s.hand[i]; if (s.phase !== 'play' || s.over || s.choose || !c || covered(s, c) || c.id === 'bridge' && !s.last) return false; const t = twin(s, c); return cost(s, c) + (t ? def(t).cost : 0) <= s.energy;
}
function play(s, i, target) {
  if (!canPlay(s, i)) return []; swept(s); if (Number.isInteger(target) && s.foes[target] && !s.foes[target].down) s.target = target;
  const ev = [], c = s.hand[i], t = twin(s, c); s.stuck = null; one(s, c, ev); if (t && !s.over && !s.choose && s.hand.includes(t)) one(s, t, ev, true); return ev;
}
function one(s, c, ev, stuck) {
  const d = def(c), n = stuck ? Math.min(s.energy, d.cost) : cost(s, c); s.hand.splice(s.hand.indexOf(c), 1);
  if (!stuck) { if ((s.f.less && d.cost || s.f.free && d.cost === 1) && !c.free) ev.push({ k: 'help', id: s.helper && s.helper.id }); if (s.f.less && d.cost && !c.free) s.f.less = Math.max(0, s.f.less - d.cost); else if (s.f.free && d.cost === 1 && !c.free) s.f.free--; }
  if (d.kind === 'set' && d.cost && !c.free) { if (s.keep.etch) s.keep.etch = 0; else if (s.f.set) s.f.set--; } s.energy -= n;
  s.t.played++; if (!s.t.families.includes(d.family)) s.t.families.push(d.family); if (d.family === 'medicine') { s.t.medicine++; if (d.cost && !c.free) s.f.med = 0; }
  const second = has(s, 'second') && s.t.played === 1; let twice = d.kind !== 'set' && (second || s.mood === 'echo' && !s.f.echo);
  apply(s, c, ev); if (twice && !s.choose) { s.f.echo = 1; if (!s.over) apply(s, c, ev); } else twice = false;      // one that asks for a pick doesn't, and doesn't use it up
  const gone = twice && second && s.draw.length + s.hand.length + s.used.length + s.pile.length >= 5;
  s.f.uses[c.u] = (s.f.uses[c.u] || 0) + 1; s.tally[c.u] = (s.tally[c.u] || 0) + 1;
  if (d.kind !== 'set' && !d.once && !c.brief && !c.once && !gone) (d.back ? s.f.back || (s.f.back = []) : s.used).push(c);
  if (d.kind !== 'set' && c.id !== 'bridge') s.last = { u: c.u, id: c.id, up: c.up };
  if (!s.over) {
    for (const f of alive(s)) hook(s, f, 'played', ev, c.id && d);
    if (d.family === 'scaling' && has(s, 'bib')) guard(s, num('bib'), ev, 'bib');
    if (has(s, 'razor') && aim(s)) wound(s, aim(s), num('razor'), ev, { k: 'floss' });
    if (s.t.played % 3 === 0) for (const q of sets(s, 'quick')) if (aim(s)) wound(s, aim(s), def(q).n, ev, { family: 'scaling' });
  }
  check(s, ev);
}
function apply(s, c, ev) { const d = def(c); for (const fx of d.fx) { if (!alive(s).length) break; V[fx[0]](s, c, d, fx, ev, F); } if (s.charged && !attacks(d) && spends(d)) s.charged = 0; }
/* the pick an Explorer, a Veneer or an Impression asked for. k: which of s.choose.from */
function choose(s, k) {
  const q = s.choose; if (!q || !q.from[k]) return []; const c = q.from[k], ev = []; s.choose = null;
  if (q.why === 'look') { s.draw.splice(s.draw.findIndex(x => x.u === c.u), 1); if (s.hand.length < limit(s)) s.hand.push(c); else s.used.push(c); ev.push({ k: 'draw', cards: [c] }); }
  else if (s.hand.length < limit(s)) { const got = q.why === 'copy' ? { u: uid(s), id: c.id, up: c.up, free: 1, ...(has(s, 'twin') ? {} : { brief: 1 }) } : c; s.hand.push(got); ev.push({ k: 'draw', cards: [got] }); }
  return ev;
}
function endTurn(s) {
  if (s.phase !== 'play' || s.over) return []; const ev = []; s.choose = null; swept(s);      // a pick never made is a pick passed up
  // what stays in hand: brief ones go for good, then the dearest you were allowed to keep
  let hold = s.keep.hold + (has(s, 'sticky') ? num('sticky') : 0); const stay = [], left = s.hand.splice(0).filter(c => !c.brief).map(c => c.free ? { ...c, free: 0 } : c);
  left.sort((a, b) => def(b).cost - def(a).cost).forEach(c => (hold-- > 0 ? stay : s.used).push(c)); ev.push({ k: 'discard' });
  for (const h of sets(s, 'homecare')) guard(s, 2 + s.energy * def(h).n, ev, 'homecare');
  s.pile.push(...s.used.splice(0));
  for (const f of alive(s)) if (f.dose > 0) {
    const n = Math.min(f.hp, f.tartar > 0 ? Math.ceil(f.dose / 2) : f.dose), hit = { foe: s.foes.indexOf(f), tar: 0, dmg: n }; f.hp -= n; s.dealing += n; hit.hp = f.hp; hit.tartar = f.tartar;
    f.dose = Math.max(0, f.dose - (has(s, 'poison') ? num('poison') : 2)); ev.push({ k: 'tick', foe: hit.foe, hit, dose: f.dose }); fallen(s, f, ev, 'medicine');
  }
  if (s.region === 'enamel' && s.block && !sets(s, 'sealant').length) { const n = Math.min(2, s.block); s.block -= n; ev.push({ k: 'melt', n, block: s.block }); }
  for (const f of alive(s)) if (!f.down && (!asleep(s) || f.id === 'whitespot')) hook(s, f, 'end', ev);      // its own doing, all but the white spot's, which your Block does to it
  if (!check(s, ev)) {
    for (const f of alive(s)) { if (s.hp <= 0 || f.down) break; act(s, f, ev); }
    check(s, ev);
  }
  if (s.over) return ev;
  for (const f of alive(s)) { f.loose = false; if (s.turn >= LATE) f.anger += 2; }
  const keep = has(s, 'glass') || s.keep.linger ? s.block : s.kit === 'guardian' ? Math.floor(s.block / 2) : 0; s.block = keep;
  s.keep = { ...s.keep, bond: 0, linger: 0, thorns: 0, guard: 0, hold: 0 }; if (!has(s, 'stars')) s.charged = 0; s.energy = 0; s.exposed = Math.max(0, s.exposed - 1); s.stuck = null; s.dealt = s.dealing; s.t = fresh(); s.turn++; s.phase = 'question';
  s.hand = stay; if (s.f.back) { s.hand.push(...s.f.back); s.f.back = null; } while (s.hand.length > limit(s)) s.used.push(s.hand.pop());
  ev.push({ k: 'turn', turn: s.turn, block: s.block }); begin(s, ev); check(s, ev); return ev;
}
/* the start of a turn, before its question */
function begin(s, ev) {
  for (const c of there(s)) { if (c.id === 'sealant') guard(s, def(c).n, ev, 'sealant'); if (has(s, 'living')) s.block += num('living'); }
  for (const c of sets(s, 'drip')) { const f = aim(s); if (f) { f.dose += def(c).n + (f.dose ? 0 : start(s)); ev.push({ k: 'dose', card: 'drip', foe: s.foes.indexOf(f), dose: f.dose }); } }
  const third = s.turn % 3 === 0; if (third && s.region === 'redline') ev.push({ k: 'station', turn: s.turn }); guard0(s, aid(s, 'gingi', ev, third), ev); heal(s, aid(s, 'highlow', ev, third && s.hp < s.max), ev);
  if (alive(s).some((f, i) => intent(s, 0, s.foes.indexOf(f)).big)) guard0(s, aid(s, 'overbite', ev), ev);
  if (s.region === 'papilla' && third && aim(s)) { const k = (s.turn / 3) % 3; ev.push({ k: 'mushroom', what: ['block', 'heal', 'dose'][k] }); if (k === 1) heal(s, 5, ev); else if (k === 2) alive(s).forEach(f => { f.dose += 4; ev.push({ k: 'dose', card: 'drip', foe: s.foes.indexOf(f), dose: f.dose }); }); else guard(s, 6, ev, 'mushroom'); }
}
const guard0 = (s, n, ev) => { if (n) guard(s, n, ev, 'helper'); };
/* a germ takes its turn */
function act(s, f, ev) {
  const i = s.foes.indexOf(f), m = intent(s, 0, i), hits = [], up = []; let stopped = 0;
  if (asleep(s)) { ev.push({ k: 'foe', foe: i, move: m, hits, tartar: f.tartar }); f.last = m; f.move++; return; }      // nothing it does otherwise, and nothing on it wears off
  for (let n = 0; n < m.hits && s.hp > 0; n++) {
    let d = m.dmg;
    if (!s.t.struck && sets(s, 'crown').length) d = Math.ceil(d / 2); s.t.struck = 1;
    if (!s.f.hurt && has(s, 'duck')) d = Math.ceil(d * num('duck')); if (!s.f.hurt) d = Math.max(0, d - aid(s, 'trep', ev, d > 0)); s.f.hurt = 1;
    if (!s.f.slip && d && d <= helped(s, 'bats')) { s.f.slip = 1; d = 0; aid(s, 'bats', ev); }
    const b = Math.min(s.block, d); s.block -= b; stopped += b; d -= b; const took = Math.min(s.hp, d); s.hp -= took; s.f.lost += took; hits.push({ blocked: b, dmg: took, hp: s.hp, block: s.block }); stand(s, up);
  }
  if (m.tartar) (m.share ? alive(s) : [f]).forEach(o => { o.tartar += m.tartar; });
  ev.push({ k: 'foe', foe: i, move: m, hits, tartar: f.tartar }, ...up); if (f === alive(s)[0] && s.exposed) s.exposed = s.depth >= 8 ? s.exposed : 0; f.last = m; f.move++; f.numb = Math.max(0, f.numb - 1);
  if (s.keep.thorns && stopped) wound(s, f, Math.min(stopped, s.keep.thorns), ev, { family: 'prevention' }); const zap = aid(s, 'wisp', ev, !f.down && hits.some(h => h.dmg)); if (zap) wound(s, f, zap, ev);
  if (stopped && !f.down) hook(s, f, 'blocked', ev, stopped); if (s.hp > 0 && !f.down) hook(s, f, 'after', ev);
}

/* ---------- for the page ---------- */
/* an instrument's words with its numbers as they'd be if it were played now */
function words(s, c, mark = x => x) {
  if (c.id === 'crown' && sets(s, 'crown').length) return `${def(c).text} One is set already, and a second adds nothing.`;      // the only Set that isn't worth having twice
  const d = def(c), hit = d.fx.find(x => x[0] === 'hit'), dose = d.fx.find(x => x[0] === 'dose'), f = aim(s); let dmg = 0;
  if (hit) { dmg = size(s, { ...c, waiting: 1 }, d, hit, F) * (s.charged ? charge(s) : 1); if (has(s, 'perfect') && !s.block) dmg *= num('perfect'); if (f && f.loose) dmg *= 1.5; }
  // Charged doubles a Block or a heal too, so the words say so before it's played
  const text = s.charged && !hit && spends(d) ? d.text.replace(/\b(Block|Heal) (\d+)/, (_, w, n) => `${w} ${mark(Math.round(n * charge(s)))}`) : d.text;
  return text.replace('{d}', mark(Math.round(dmg))).replace('{m}', dose && f ? mark(twice(s, c, d, V.much(s, d, dose, f, F), F)) : '');
}
const PAY = { right: 25, run: 10, stop: 20, boss: 100 };
/* what one fight on its own pays (the first night, before the path) */
function pay(s) {
  const lines = [[`${s.right} right ${s.right === 1 ? 'answer' : 'answers'}`, s.right * PAY.right]];
  if (s.best >= 3) lines.push([`Best run of ${s.best}`, s.best * PAY.run]);
  if (s.over === 'win') lines.push(['Pocket cleared', PAY.boss]);
  return { lines, total: lines.reduce((n, l) => n + l[1], 0) };
}
const F = { create, answer, canPlay, twin, play, choose, endTurn, intent, sees, cost, words, spends, pay, PAY, def, has, num, room, sets, alive, aim, run, charge, limit, start, uid, helped, aid, hook, after, draw, guard, heal, sting, broke, wound, apply, join, count, next, covered };
module.exports = F;
