/* A made-up student who plays Deep Pocket: how often they know the answer, how honest "I'm sure" is, and a sensible but not
   perfect hand with the instruments. It looks one instrument ahead and no further. Used by sim.js and tools/ci/game-rules.test.js. */
'use strict';
const path = require('node:path'), src = path.join(__dirname, '../../src/boards/pocket');
for (const { id } of require(src + '/data/regions.js').REGIONS) require(src + '/regions/' + id + '.js');
const F = require(src + '/rules/fight.js'), N = require(src + '/rules/night.js'), { next } = require(src + '/rules/rng.js');
const { DEF } = require(src + '/data/instruments.js'), CHARMS = require(src + '/data/charms.js'), { of } = require(src + '/data/germs.js'), KITS = require(src + '/data/kits.js');
let RATING = { instruments: {}, charms: {} }; try { RATING = require('./ratings.json'); } catch (e) { /* sim.js --rate writes it */ }

const copy = s => ({ ...s, hand: s.hand.slice(), draw: s.draw.slice(), used: s.used.slice(), pile: s.pile.slice(), sets: s.sets.slice(), friends: s.friends.slice(), tally: { ...s.tally }, keep: { ...s.keep }, next: { ...s.next },
  f: { ...s.f, uses: { ...s.f.uses }, back: s.f.back ? s.f.back.slice() : null }, t: { ...s.t, families: s.t.families.slice() }, foes: s.foes.map(f => ({ ...f, x: { ...f.x } })) });
/* what a Set instrument is worth each turn it's there */
const STAY = { quick: 5, steady: 3, drip: 4, sealant: 4, homecare: 4, composite: 5, crown: 3.5, rehab: 7, postcore: 3 };
function worth(s) {
  if (s.over === 'win') return 1e4 + s.hp * 2; if (s.hp <= 0) return -1e4;
  let v = 0, left = 0, coming = 0;
  for (let i = 0; i < s.foes.length; i++) {
    const f = s.foes[i]; if (f.down) continue; const m = F.intent(s, 0, i), dose = Math.min(f.hp, f.dose * (f.dose + 2) / 4 * (f.tartar ? .6 : .95));
    left += f.hp + f.tartar * .8; v -= f.hp + f.tartar * .8 + 7 - dose * .9; coming += m.dmg * m.hits;
    if (f.numb > 1) v += 5; if (f.loose && s.energy > 0) v += 3 + s.energy * 1.5; if (f.id === 'whitespot') v += Math.min(s.block, f.hp) * .8; if (f.id === 'bruxa') v += Math.min(s.block, m.dmg * m.hits) * .7;
  }
  const taken = Math.max(0, coming - s.block), low = s.hp - taken; v -= taken * (low <= 0 ? 6 : low < s.max * .3 ? 1.8 : 1.05); v += s.hp * 1.1 + Math.min(4, Math.max(0, s.block - coming)) * .1;
  const turns = Math.min(6, left / 22); for (const c of s.sets) v += (STAY[c.id] || 3) * turns * (c.up ? 1.3 : 1);
  v += s.next.energy * 4 + s.next.draw * 2 + s.keep.bond * .7 + s.keep.spray * 3 + (s.keep.etch ? 3 : 0) + (s.keep.thorns ? Math.min(6, s.block, coming) * .7 : 0) + s.keep.hold; if (s.charged) v += 7 + s.energy;
  if (s.keep.linger) v += Math.max(0, s.block - coming) * .6;
  for (const c of s.hand) { const k = DEF[c.id][0].cost; if (k <= s.energy) v += c.free ? 5 : 1.2 + k; }
  return v + s.energy * .8;
}
/* one turn's instruments. wits: 1 plays what looks best, 0 plays anything */
function hand(s, r, wits = 1) {
  for (let g = 0; g < 40 && !s.over; g++) {
    if (s.choose) { const from = s.choose.from; let k = Math.floor(next(r) * from.length); if (wits) k = from.map((c, i) => [rate(c.id, null) + DEF[c.id][0].cost * 3 + (s.energy >= DEF[c.id][0].cost ? 3 : 0), i]).sort((a, b) => b[0] - a[0])[0][1]; F.choose(s, k); continue; }
    const can = []; for (let i = 0; i < s.hand.length; i++) if (F.canPlay(s, i)) can.push(i); if (!can.length) break;
    if (!wits) { const up = F.alive(s); F.play(s, can[Math.floor(next(r) * can.length)], s.foes.indexOf(up[Math.floor(next(r) * up.length)])); continue; }
    const now = worth(s); let best = null, top = now + .01; const up = s.foes.map((f, i) => f.down ? -1 : i).filter(i => i > -1), at = up.length > 1 ? up.sort((a, b) => s.foes[a].hp + s.foes[a].tartar - s.foes[b].hp - s.foes[b].tartar).slice(0, 2) : up;
    for (const i of can) for (const t of at) { const c = copy(s); F.play(c, i, t); if (c.choose) { c.choose = null; c.hand.push({ u: -1, id: 'scaler', up: 0 }); } const v = worth(c) + (next(r) - .5) * 5; if (v > top) { top = v; best = [i, t]; } }
    if (!best) break; F.play(s, best[0], best[1]);
  }
}
/* a question: known or not, and whether they say so. sure: 'honest', 'always' or 'never' */
function ask(r, p, sure, back) { const conf = Math.min(.98, Math.max(.05, p + (next(r) - .5) * .5)), c = back ? Math.max(p, .8) : conf; return { ok: next(r) < c, sure: sure === 'always' ? true : sure === 'never' ? false : c > .6 }; }
function fight(s, r, who) {
  let missed = who.missed || [];
  while (!s.over && s.turn < 60) {
    who.n = (who.n || 0) + 1; const back = missed.length && who.n - missed[0] > 2 && next(r) < .4; if (back) missed.shift(); const a = ask(r, who.p, who.sure || 'honest', back); if (!a.ok && !back) missed.push(who.n);
    F.answer(s, a.ok, a.sure, { comeback: !!back }); if (!s.over) hand(s, r, who.wits === undefined ? 1 : who.wits); F.endTurn(s);
  }
  if (!s.over) s.over = 'lose'; who.missed = missed; return s;
}
/* how good an instrument looks: what the simulator found it's worth, and whether the bag already leans its way */
function rate(id, n) { let v = (RATING.instruments[id] || 0); if (n) { const f = DEF[id][0].family; v += Math.min(4, n.bag.filter(c => DEF[c.id][0].family === f).length) * .5; if (DEF[id][0].kind === 'set' && n.bag.filter(c => c.id === id).length) v -= 3; } return v; }
const soft = (r, list, score, heat) => { const w = list.map(x => Math.exp(score(x) / heat)), sum = w.reduce((a, b) => a + b, 0); let k = next(r) * sum, i = 0; while (i < list.length - 1 && (k -= w[i]) > 0) i++; return i; };
const weakest = n => n.bag.filter(c => !c.up).sort((a, b) => rate(a.id) + (a.id === 'scaler' || a.id === 'dam' ? -2 : 0) - rate(b.id) - (b.id === 'scaler' || b.id === 'dam' ? -2 : 0))[0] || n.bag[0];
const strongest = n => n.bag.filter(c => !c.up).sort((a, b) => rate(b.id) + DEF[b.id][0].cost - rate(a.id) - DEF[a.id][0].cost)[0];

/* the charm a finished Surgery suite keeps from last night: the one worth most of three it might have worn, on the seven nights in ten that follow a win */
const carry = ({ rooms = {}, seed = 1 }) => rooms.surgery === 3 && seed % 10 < 7 ? [1, 2, 3].map(k => Object.keys(CHARMS)[(seed * 7 + k * 11) % 40]).sort((a, b) => (RATING.charms[b] || 0) - (RATING.charms[a] || 0))[0] : null;
/* how many points of the win rate each mood is worth at 60% right (sim.js --moods) */
const EASY = { fog: 0, payday: -10, sugar: 6, lowtide: 0, fullmoon: 9, tangled: -1, echo: 0, dry: 1, visitors: 0, cleaning: 3, lantern: 0, sleepy: 7, windy: -1, friends: 0, family: -1, tartar: 3 };
/* a whole night. who: { p, sure, wits, picks: 'random' to learn what things are worth }. log is told of every offer; log.step may hand back
   the night as a save would */
function night(opts, who, log) {
  // with Rosa there are two patients to pick from, each with a mood of their own: the likelier win, by what the simulator found each mood is worth
  if (opts.staff && opts.staff.includes('rosa') && !opts.mood && !who.planned) { const m = Object.keys(EASY), a = opts.seed % 16, b = (a + 1 + (opts.seed >> 4) % 15) % 16; opts = { ...opts, mood: EASY[m[a]] >= EASY[m[b]] ? m[a] : m[b] }; }
  const n = N.create({ carried: carry(opts), ...opts }), r = { seed: (opts.seed * 7919 + 13) | 0 }, dumb = who.picks === 'random' || who.wits === 0 && who.picks !== 'sensible'; who = { ...who, missed: [], n: 0 };
  const any = list => Math.floor(next(r) * list.length); let asks = 0, guard = 0; if (opts.wear) n.charms.push(...opts.wear);
  if (n.teach === 1) N.go(n, 0);      // the first night has no path
  while (n.stage !== 'over' && ++guard < 200) {
    if (log && log.step) Object.assign(n, log.step(n));
    const hurt = n.hp / n.max;
    if (n.stage === 'path') { if (n.trim && n.at < 0 && !dumb) N.trim(n, weakest(n).u); if (n.polish && !dumb) { const c = strongest(n); if (c) N.polish(n, c.u); } const w = N.ways(n), kind = k => n.path.stops[n.at + 1][k].kind; const like = k => ((n.path.stops[n.at + 1][k].who || [0]).length - 1) * .8 + ({ camp: hurt < .75 ? 4 : 2, tough: hurt > .6 ? 3.5 : 0, germ: 2, peddler: N.money(n) >= 100 ? 3 : 1, encounter: 2.5, boss: 0 })[kind(k)]; N.go(n, dumb ? w[any(w)] : w[soft(r, w, like, .7)]); if (n.stage === 'fight') n.kind0 = n.path.stops[n.at][n.way].kind; }
    else if (n.stage === 'fight') { fight(n.fight, r, who); if (log && log.fight) log.fight(n); N.settle(n); }
    else if (n.stage === 'pick') { while (n.rolls > 0 && !dumb && Math.max(...n.offer.map(o => rate(o.id, n))) < 1) N.reroll(n); const from = n.offer, k = dumb ? any(from) : soft(r, from, o => rate(o.id, n) + (o.up ? 1.5 : 0), 1.6); if (log && log.pick) log.pick(from.map(o => o.id), from[k].id); N.take(n, k); }
    else if (n.stage === 'charm') { const from = n.offer, k = dumb ? any(from) : soft(r, from, id => RATING.charms[id] || 0, 1.6); if (log && log.charm) log.charm(from, from[k]); N.wear(n, k); }
    else if (n.stage === 'camp') { if (n.free) N.camp(n, 'clean', weakest(n).u); const c = strongest(n); if (dumb ? next(r) < .5 : hurt < .7 || !c) N.camp(n, 'rest'); else if (c) N.camp(n, 'polish', c.u); else N.camp(n, 'rest'); }
    else if (n.stage === 'peddler') {
      const goods = n.shop.goods.map((g, i) => [i, g.what === 'charm' ? 3 + (RATING.charms[g.id] || 0) : rate(g.id, n)]).sort((a, b) => dumb ? 0 : b[1] - a[1]); for (const [i, v] of goods) if (v > 1 || dumb) N.buy(n, i); if (!dumb) N.sell(n, weakest(n).u); N.leave(n);
    } else if (n.stage === 'encounter') {
      const m = n.meeting;
      if (m.asked) { asks++; N.reply(n, ask(r, who.p, 'never').ok); } else if (m.owes) { const c = m.owes.remove ? weakest(n) : strongest(n); N.offer(n, c ? c.u : null); }
      else { const like = { rest: hurt < .7 ? 5 : 1, tip: 2, swap: 3, bargain: hurt > .5 ? 4 : 0, polish: 3, riddle: 4, drawer: 2 }, can = m.from.map((id, k) => k).filter(k => N.fair(n, m.from[k])); if (!can.length) N.leave(n); else N.meet(n, can[dumb ? any(can) : soft(r, can, k => like[m.from[k]], .8)]); }
    }
  }
  if (guard >= 200) throw new Error('a night that never ends: ' + JSON.stringify(opts)); return n;
}
module.exports = { night, fight, hand, ask, worth, rate, RATING, EASY };
