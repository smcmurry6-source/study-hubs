/* What's saved of a fight in progress, and whether a saved one can still be played: the game may have changed since, and an
   instrument, a charm or a germ it holds may be gone. Then it's dropped, and what it had earned was already paid. */
'use strict';
const { DEF } = require('../data/instruments.js'), { GERMS, PARTS } = require('../data/germs.js'), CHARMS = require('../data/charms.js'), fights = require('./fight.js'), queue = require('../learn/queue.js');
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x), MODEL = fights.create();
/* asked: the question on the sheet, { id, comeback, why, of }, or null between questions. given: what's been paid so far */
const pack = ({ fight, night, asked, given, missed }) => JSON.parse(JSON.stringify({ v: 1, fight, q: night, asked, given, missed }));
function unpack(raw) {
  if (!isObj(raw) || raw.v !== 1 || !isObj(raw.fight)) return null; const v = JSON.parse(JSON.stringify(raw)), f = v.fight;
  if (/[<>]/.test(JSON.stringify(f))) return null;                    // some of it is drawn as it is
  for (const k in MODEL) { const a = MODEL[k], b = f[k]; if (a !== null && (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b) || b === null)) return null; }
  if (f.over || f.hp <= 0 || !['question', 'play'].includes(f.phase) || !f.foes.length || !f.foes.some(g => isObj(g) && !g.down)) return null;
  if (!['draw', 'hand', 'used', 'pile', 'sets'].every(k => f[k].every(c => isObj(c) && Object.hasOwn(DEF, c.id)))) return null;
  if (!f.foes.every(g => isObj(g) && (Object.hasOwn(GERMS, g.id) || Object.hasOwn(PARTS, g.id)) && ['hp', 'max', 'tartar', 'dose', 'anger', 'pow', 'move'].every(k => Number.isFinite(g[k])) && g.max > 0) || !f.charms.every(c => Object.hasOwn(CHARMS, c))) return null;
  try { const m = fights.intent(f); if (!Number.isFinite(m.dmg) || !m.name) return null; f.hand.forEach(c => { fights.words(f, c); fights.cost(f, c); }); fights.pay(f); } catch (e) { return null; }
  return { fight: f, night: queue.load(v.q), given: Number.isFinite(v.given) ? v.given : fights.pay(f).total, missed: Array.isArray(v.missed) ? v.missed.filter(i => typeof i === 'string') : [],
    asked: isObj(v.asked) && typeof v.asked.id === 'string' && f.phase === 'question' ? { id: v.asked.id, comeback: !!v.asked.comeback, why: String(v.asked.why || ''), of: typeof v.asked.of === 'string' ? v.asked.of : undefined } : null };
}
module.exports = { pack, unpack };
