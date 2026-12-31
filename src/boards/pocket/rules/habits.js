/* What each germ does that no other does, by id. Every hook gets the fight, the germ and the list of events, and may change both.
     start    as the fight begins                    turn     as each turn begins, after the answer's hand is dealt
     hit      a hit on its way: returns the damage   touched  an attack instrument has hit it
     played   any instrument was played              blocked  its attack was blocked, by b
     end      your turn is over, before the germs move    after  it has moved
     move     its move as it will be, `ahead` turns from now: changes m      fall     its health is gone: true if it gets up
     wear     how it looks, besides its health: 0, or 1 once its coat is off, it's awake, its web is cut (world/burrow.js seems) */
'use strict';
const { next } = require('./rng.js');
const say = (ev, f, i, note, more) => ev.push({ k: 'habit', foe: i, id: f.id, note, ...more });
const grown = (s, f, n) => { f.tartar += n; };
/* health passes two thirds, then one third */
const third = f => f.hp <= f.max / 3 ? 2 : f.hp <= f.max * 2 / 3 ? 1 : 0;

const H = {
  trep: { turn(s, f) { f.x.dodge = 1; }, hit(s, f, d) { if (!f.x.dodge) return d; f.x.dodge = 0; return 0; } },
  calculus: { turn(s, f) { f.x.broke = 0; }, broke(s, f) { f.x.broke = 1; }, end(s, f, ev, i) { if (!f.x.broke) { grown(s, f, f.n); say(ev, f, i, 'grew', { tartar: f.tartar }); } } },
  redcomplex: { friend(s, f) { f.anger += f.n; } }, redtrep: { friend(s, f) { f.anger += f.n; } }, redtan: { friend(s, f) { f.anger += f.n; } },
  mutans: { after(s, f, ev, i) { const n = Math.floor(s.block / 2); if (n) { f.hp = Math.min(f.max, f.hp + n); s.block = 0; say(ev, f, i, 'ate your Block', { hp: f.hp }); } } },
  lacto: { move(s, f, m, ahead) { m.dmg += f.n * (s.turn + ahead - 1); } },
  gremlin: { after(s, f, ev, i) { f.x.took = (f.x.took || 0) + f.n; say(ev, f, i, 'stole', { money: f.n }); if (f.move >= 3) { f.hp = 0; f.down = f.gone = true; s.stolen += f.x.took; ev.push({ k: 'left', foe: i }); } } },
  whitespot: { hit: (s, f, d) => d * f.n, end(s, f, ev, i, F) { if (s.block) { say(ev, f, i, 'turning back to enamel'); F.wound(s, f, s.block, ev, { pierce: 1, true: 1, family: 'prevention' }); } } },
  cavity: { move(s, f, m) { m.dmg += f.n * Math.max(0, third(f) - (f.x.plug || 0)); }, landed(s, f, ev, i, F) { f.x.plug = (f.x.plug || 0) + 1; say(ev, f, i, 'plugged'); F.wound(s, f, 10, ev, { pierce: 1, true: 1, family: 'restoration' }); } },
  wisp: { touched(s, f, ev, i, F) { if (!f.numb && f.hp > 0) { say(ev, f, i, 'zapped'); F.sting(s, f.n, ev); } } },
  faecalis: { fall(s, f, ev, i) { if (f.x.up) return false; f.x.up = 1; f.hp = Math.round(f.max * f.n); f.dose = 0; say(ev, f, i, 'got up again', { hp: f.hp }); return true; } },
  fourthcanal: { hit: (s, f, d) => f.x.found ? d : d * f.n, played(s, f, ev, i) { if (!f.x.found && s.t.families.length > 1) { f.x.found = 1; say(ev, f, i, 'found it'); } if (f.x.found) f.loose = true; }, turn(s, f) { if (f.x.found) f.loose = true; } },
  lodger: { hit: (s, f, d, o) => f.x.shrugs && o.family === f.x.shrugs ? d * f.n : d, fall(s, f, ev, i, F, family) { if ((f.x.ups || 0) >= 2) return false; f.x.ups = (f.x.ups || 0) + 1; f.x.shrugs = family || null; f.hp = f.max = Math.round(f.max * .8); f.dose = 0; f.tartar += 4; say(ev, f, i, 'came back', { hp: f.hp, shrugs: f.x.shrugs }); return true; } },
  screw: { after(s, f, ev, i) { if (f.last && f.last.knock) { s.next.draw -= f.n; say(ev, f, i, 'knocked one loose'); } } },
  elastic: { move(s, f, m, ahead) { if (m.grow) m.hits += Math.floor((f.move + ahead) / 2); } },
  dentures: { after(s, f, ev, i) { if (s.block) { grown(s, f, s.block); s.block = 0; say(ev, f, i, 'wears your Block', { tartar: f.tartar }); } } },
  bruxa: { move(s, f, m, ahead) { m.dmg += Math.floor(f.n * Math.max(0, s.turn + ahead - 1 - (f.x.calm || 0)) / (m.hits > 1 ? 2 : 1)); }, numbed(s, f, ev, i, F) { f.x.calm = (f.x.calm || 0) + 2; say(ev, f, i, 'calmer'); F.wound(s, f, 10, ev, { pierce: 1, true: 1, family: 'medicine' }); }, blocked(s, f, ev, i, F, b) { F.wound(s, f, b, ev, { pierce: 1, true: 1, family: 'prevention' }); } },
  candida: { start(s, f) { f.x.coat = f.n; }, hit(s, f, d) { if (!f.x.coat) return d; f.x.coat--; if (!f.x.coat) f.x.back = 3; return d * .5; }, touched(s, f, ev, i) { if (!f.x.coat && !f.x.bare && f.hp > 0) { f.x.bare = 1; say(ev, f, i, 'coat wiped off'); } }, turn(s, f, ev, i) { if (!f.x.coat && f.x.back-- <= 0) { f.x.coat = f.n; f.x.bare = 0; say(ev, f, i, 'coat grew back'); } }, wear: (s, f) => f.x.coat ? 0 : 1 },
  fever: { move(s, f, m) { if (s.hp < s.max / 2) m.dmg = Math.round(m.dmg * f.n); }, turn(s, f, ev, i) { const up = s.hp < s.max / 2; if (up !== !!f.x.up) { f.x.up = up; say(ev, f, i, up ? 'wide awake' : 'nodded off'); } }, wear: s => s.hp < s.max / 2 ? 1 : 0 },
  lacework: { start(s, f) { f.x.web = 1; }, played(s, f, ev, i, F, c) { if (f.x.web && c.family === 'scaling') { f.x.web = 0; say(ev, f, i, 'webs cut'); } }, wear: (s, f) => f.x.web ? 0 : 1 },
  crater: { end(s, f, ev, i, F) { F.wound(s, f, f.n, ev, { pierce: 1, true: 1 }); if (f.hp > 0) F.sting(s, 3, ev); if (f.hp > 0 && s.turn >= 7) { f.hp = 0; f.down = true; say(ev, f, i, 'healed over'); ev.push({ k: 'down', foe: i }); } } },
  shaggy: { broke(s, f) { f.anger--; }, hurt(s, f, ev, i) { const t = third(f); if (t > (f.x.t || 0)) { f.x.t = t; grown(s, f, f.n); say(ev, f, i, 'more fur', { tartar: f.tartar }); } } },
  crack: { fall: () => false, hurt(s, f, ev, i, F) { if (!f.x.split && f.hp > 0 && f.hp <= f.max / 2) { f.x.split = 1; const half = Math.ceil(f.hp / 2) + 2; f.hp = half; F.join(s, 'half', { hp: half, pow: f.pow }); say(ev, f, i, 'split in two', { hp: f.hp }); } } },
  echo: { wear: s => s.streak ? 1 : 0 },
  nerve: { glows: s => s.turn % 3 === 0, wear: s => s.turn % 3 === 0 ? 1 : 0, touched(s, f, ev, i, F) { if (s.turn % 3 === 0 && !f.numb) { say(ev, f, i, 'shocked you'); F.sting(s, f.n, ev); } } },
  wisdom: { hit(s, f, d, o) { const piece = f.max / f.n, edge = Math.ceil((Math.ceil(f.hp / piece) - 1) * piece); return Math.min(d, (o.pierce ? 0 : Math.ceil(f.tartar / (o.tar || 1))) + f.hp - edge); } },
  platelets: { after(s, f) { f.tartar += Math.min(8, f.n * s.turn); } },
  mixup: { end(s, f, ev, i, F) { if (s.t.medicine > 1 && f.dose) { say(ev, f, i, 'mixed them up'); F.sting(s, Math.min(10, f.dose), ev); } } },
  highlow: { wear: (s, f) => f.move % 2 ? 0 : 1 },
  gauge: { wear: (s, f) => f.x.needle || 0, hurt(s, f, ev, i, F, n) { if (n >= f.n) { f.x.needle = (f.x.needle || 0) + 1; say(ev, f, i, 'needle up', { needle: f.x.needle }); if (f.x.needle >= 3) { f.x.needle = 0; F.sting(s, 12, ev); } } } },
  storm: { hit: (s, f, d) => d * (1 - .1 * s.foes.filter(o => o.id === 'car' && o.hp > 0).length), move(s, f, m, ahead) { if (s.turn + ahead >= f.n) m.dmg *= 2; } },
  toffee: { turn(s, f) { s.stuck = s.hand.length > 1 && f.hp > 0 ? [s.hand[0].u, s.hand[1].u] : null; } },
  ticket: { hit(s, f, d, o) { if (o.first) f.x.found = next(s) < f.n; return f.x.found ? d : d * .5; }, wear: (s, f) => f.x.found ? 1 : 0 },
  firsttooth: { hit: (s, f, d, o) => o.card ? d * ((f.x.seen || []).includes(o.card) ? f.n : .75) : d, played(s, f, ev, i, F, c) { f.x.seen = [...new Set([...(f.x.seen || []), c.id])]; } },
  /* what it gives back later isn't known yet: more */
  mirrormaze: { move(s, f, m, ahead) { if (ahead) m.more = 1; else m.dmg += Math.min(9, Math.floor((s.dealt || 0) * f.n / m.hits)); } },
  gumboil: { turn(s, f) { f.x.got = 0; }, hurt(s, f, ev, i, F, n) { f.x.got = (f.x.got || 0) + n; if (f.x.got >= f.n && f.x.full && f.hp > 0) { f.x.full = 0; say(ev, f, i, 'drained'); } }, end(s, f, ev, i, F) { if ((f.x.got || 0) >= f.n) return; f.x.full = (f.x.full || 0) + 1; if (f.x.full < 3) return say(ev, f, i, f.x.full > 1 ? 'about to burst' : 'filling up'); f.x.full = 0; say(ev, f, i, 'burst!'); F.sting(s, 12, ev); }, wear: (s, f) => f.x.full || 0 },
  groove: { end(s, f, ev, i) { const n = f.n - s.block; if (n > 0) { grown(s, f, n); say(ev, f, i, 'food packed in', { tartar: f.tartar }); } else say(ev, f, i, 'sealed'); }, wear: (s, f) => f.tartar ? 1 : 0 },
  brokenfile: { hit: (s, f, d, o) => o.card && s.t.played < 2 ? d * f.n : d, played(s, f, ev, i, F, c) { if (s.t.played === 1 && f.hp > 0 && c.fx.some(x => x[0] === 'hit')) say(ev, f, i, 'it got stuck'); } },
  highspot: { move(s, f, m, ahead) { m.dmg += Math.floor(f.n * Math.min(6, (f.x.tall || 0) + ahead) / m.hits); }, after(s, f) { f.x.tall = Math.min(6, (f.x.tall || 0) + 1); }, played(s, f, ev, i, F, c) { if (c.family === 'handpiece' && f.x.tall && f.hp > 0) { f.x.tall = 0; say(ev, f, i, 'ground down'); } }, wear: (s, f) => Math.min(2, f.x.tall || 0) },
  blister: { start(s, f) { f.x.full = f.n; }, hit(s, f, d) { const n = Math.min(f.x.full, d); f.x.full -= n; if (n && !f.x.full) f.x.back = 2; return d - n; }, touched(s, f, ev, i) { if (!f.x.full && !f.x.flat && f.hp > 0) { f.x.flat = 1; say(ev, f, i, 'popped'); } }, turn(s, f, ev, i) { if (!f.x.full && f.x.back-- <= 0) { f.x.full = f.n; f.x.flat = 0; say(ev, f, i, 'filled up again'); } }, wear: (s, f) => f.x.full ? 0 : 1 },
  drysocket: { played(s, f, ev, i, F, c) { if (c.family === 'medicine' && s.t.medicine === 1 && f.hp > 0) say(ev, f, i, 'packed'); }, end(s, f, ev, i, F) { if (!s.t.medicine) { say(ev, f, i, 'aches'); F.sting(s, f.n, ev); } }, wear: s => s.t.medicine ? 1 : 0 },
  clot: { end(s, f, ev, i) { if (s.energy > 0) { grown(s, f, f.n * s.energy); say(ev, f, i, 'thickened', { tartar: f.tartar }); } } },
  jawbreaker: { hit: (s, f, d) => Math.min(d, f.n) },
  ringmaster: {
    wear: (s, f) => f.x.act || 0,
    move(s, f, m, ahead) { if (third(f) === 0) m.dmg += Math.floor((s.turn + ahead - 1) / m.hits); },
    hurt(s, f, ev, i, F, n, family) { const t = third(f); if (t > (f.x.act || 0)) { f.x.act = t; if (t === 1) f.x.shrugs = family || null; f.tartar += 6; say(ev, f, i, t === 1 ? 'Act two' : 'Act three', { tartar: f.tartar }); } },
    hit: (s, f, d, o) => f.x.act === 1 && f.x.shrugs && o.family === f.x.shrugs ? d * .6 : d,
    end(s, f, ev, i, F) { if (f.x.act === 2) { F.wound(s, f, 6, ev, { pierce: 1, true: 1 }); F.sting(s, f.n, ev); } },
  },
};
module.exports = H;
