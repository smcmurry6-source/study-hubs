/* What's saved of the night in progress, and whether a saved one can still be played: the game may have changed since, and an
   instrument, a charm or a germ it holds may be gone. Then it's dropped, and what it had earned was already paid. */
'use strict';
const { DEF } = require('../data/instruments.js'), { GERMS, PARTS } = require('../data/germs.js'), CHARMS = require('../data/charms.js'), TRADES = require('../data/encounters.js'), KITS = require('../data/kits.js'), MOODS = require('../data/moods.js'), PATIENTS = require('../data/patients.js'), { SCENES, scene } = require('../data/scenes.js');
const fights = require('./fight.js'), nights = require('./night.js'), path = require('./path.js'), queue = require('../learn/queue.js');
const V = 2, isObj = x => !!x && typeof x === 'object' && !Array.isArray(x), own = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), whole = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
const FIGHT = fights.create(), NIGHT = nights.create(), KINDS = ['germ', 'tough', 'camp', 'peddler', 'encounter', 'boss'];
/* asked: the question on the sheet, { id, comeback, why, of }, or null between questions. given: what's been paid so far */
const pack = ({ night, q, asked, given, missed }) => JSON.parse(JSON.stringify({ v: V, night, q, asked, given, missed }));
/* the same kind of thing in every place a new one has something */
const like = (model, x) => { for (const k in model) { const a = model[k], b = x[k]; if (a !== null && (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b) || b === null || (typeof a === 'number' && !Number.isFinite(b)))) return false; } return true; };
const tool = c => isObj(c) && own(DEF, c.id), held = c => tool(c) && Number.isFinite(c.u);

function fightOk(f) {
  if (!isObj(f) || !like(FIGHT, f) || f.over || f.hp <= 0 || !['question', 'play'].includes(f.phase) || !f.foes.length || !f.foes.some(g => isObj(g) && !g.down)) return false;
  if (!['draw', 'hand', 'used', 'pile', 'sets'].every(k => f[k].every(held)) || !f.charms.every(c => own(CHARMS, c))) return false;
  if (!f.foes.every(g => isObj(g) && (own(GERMS, g.id) || own(PARTS, g.id)) && isObj(g.x) && ['hp', 'max', 'tartar', 'dose', 'anger', 'pow', 'move'].every(k => Number.isFinite(g[k])) && g.max > 0)) return false;
  if (f.choose !== null && !(isObj(f.choose) && Array.isArray(f.choose.from) && f.choose.from.length && f.choose.from.every(held))) return false;
  f.foes.forEach((g, i) => { if (!g.down) { const m = fights.intent(f, 0, i); if (!Number.isFinite(m.dmg) || !m.name) throw 0; fights.sees(f, i); } }); f.hand.forEach(c => { fights.words(f, c); fights.cost(f, c); }); return true;
}
/* what each stage waits for is there to choose from. A region's own script has the words of who you meet there, and may not have come yet (main.js fetched) */
const STAGE = {
  path: n => nights.ways(n).length > 0,
  fight: n => fightOk(n.fight),
  pick: n => Array.isArray(n.offer) && n.offer.length > 0 && n.offer.every(tool),
  charm: n => Array.isArray(n.offer) && n.offer.length > 0 && n.offer.every(c => own(CHARMS, c)),
  camp: () => true,
  peddler: n => isObj(n.shop) && Number.isFinite(n.shop.remove) && Array.isArray(n.shop.goods) && n.shop.goods.every(g => isObj(g) && Number.isFinite(g.price) && (g.what === 'charm' ? own(CHARMS, g.id) : tool(g))),
  encounter: n => isObj(n.meeting) && Array.isArray(n.meeting.from) && n.meeting.from.length > 0 && n.meeting.from.every(id => own(TRADES, id)) && (!SCENES[n.region] || [undefined, scene(n.meeting.scene).id].includes(n.meeting.scene)) && (!n.meeting.asked || own(TRADES, n.meeting.asked)) && (!n.meeting.owes || isObj(n.meeting.owes)),
};
function nightOk(n) {
  n.staff = n.staff || []; n.trim = n.trim || 0; n.tough = n.tough || 0; if (n.fight) { n.fight.staff = n.fight.staff || []; if (isObj(n.fight.f)) { n.fight.f.set = n.fight.f.set || 0; n.fight.f.lost = n.fight.f.lost || 0; } }      // a night from before anyone could be hired
  for (const x of [n, n.fight]) if (x && x.helper && !(isObj(x.helper) && own(GERMS, x.helper.id) && GERMS[x.helper.id].help && whole(x.helper.nights, 0, 1e6))) x.helper = null;      // the helper isn't in the game any more: the night goes on without it
  if (!like(NIGHT, n) || !own(STAGE, n.stage) || !(n.hp > 0 && n.hp <= n.max) || !own(KITS, n.kit) || (n.mood !== null && !own(MOODS, n.mood)) || !own(PATIENTS, n.region)) return false;
  if (!whole(n.teach, 0, 99) || !whole(n.story, 0, 3) || !whole(n.depth, 0, 12) || !n.bag.length || !n.bag.every(held) || !n.charms.every(c => own(CHARMS, c))) return false;
  const at = n.path && n.path.stops; if (!Array.isArray(at) || !at.length || !whole(n.at, -1, at.length - 1)) return false;
  if (!at.every((stop, i) => Array.isArray(stop) && stop.length && stop.every(s => isObj(s) && KINDS.includes(s.kind) && (!s.who || Array.isArray(s.who) && s.who.length > 0 && s.who.length < 4 && s.who.every(id => own(GERMS, id))) && Array.isArray(s.to) && s.to.every(k => whole(k, 0, (at[i + 1] || []).length - 1))))) return false;
  if (n.at >= 0 && !at[n.at][n.way]) return false; path.straight(n);
  if (n.met !== undefined && n.met !== null && !Array.isArray(n.met)) return false; if (n.read && !(Array.isArray(n.read.units) && Number.isFinite(n.read.pay) && Number.isFinite(n.read.sum))) return false; n.pool = n.pool.filter(id => own(DEF, id)); if (!STAGE[n.stage](n)) return false; return Number.isFinite(nights.soFar(n).total);
}
function unpack(raw) {
  if (!isObj(raw) || raw.v !== V || !isObj(raw.night) || /[<>]/.test(JSON.stringify(raw.night))) return null;                    // some of it is drawn as it is
  const v = JSON.parse(JSON.stringify(raw)), n = v.night; try { if (!nightOk(n)) return null; } catch (e) { return null; }
  const asks = n.stage === 'fight' ? n.fight.phase === 'question' : n.stage === 'encounter' && !!n.meeting.asked;
  return { night: n, q: queue.load(v.q), given: Number.isFinite(v.given) ? v.given : nights.soFar(n).total, missed: Array.isArray(v.missed) ? v.missed.filter(i => typeof i === 'string') : [],
    asked: isObj(v.asked) && typeof v.asked.id === 'string' && asks ? { id: v.asked.id, comeback: !!v.asked.comeback, why: String(v.asked.why || ''), of: typeof v.asked.of === 'string' ? v.asked.of : undefined } : null };
}
module.exports = { pack, unpack };
