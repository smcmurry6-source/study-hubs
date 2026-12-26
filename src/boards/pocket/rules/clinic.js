/* The public part of a server save. No timestamps, answer history, money or visitor IDs. Append to these lists only:
   two base-36 digits for a kind, then room, side, column, row, turn and metal. Placement order breaks ties as at home. */
'use strict';
const T = require('../data/things.js'), R = require('../data/rooms.js'), staff = Object.keys(require('../data/staff.js')), P = require('./place.js');
const rooms = 'op wait steri hygiene xray pharmacy break op2 library lab terrarium kids surgery garden yard'.split(' ');
const kinds = 'drawing letter plant k-gumwood k-enamel k-canals k-bridgeworks k-papilla k-echo k-redline k-fair k-winter k-spring k-summer k-fall k-clock k-diploma k-jar pal-gingi pal-trep pal-fuso pal-mutans pal-lacto pal-gremlin pal-wisp pal-faecalis pal-raft pal-screw pal-overbite pal-elastic pal-candida pal-fever pal-lacework pal-echo pal-crack pal-bats pal-platelets pal-mixup pal-highlow pal-toffee pal-ticket pal-firsttooth a-nights a-stories a-deep a-run a-friends a-flowers a-cases a-good a-rooms a-decor a-wrappers a-secrets a-hats a-cured a-jobs a-boards dinghy crate barrel buoy anchor tank wheel oars net ropemat cakes oven cafe cafechair flour racks menu pans pretzel gingham fig bench fountain cacti dome orchid trellis ferns pressed mossrug grandfather geartable rivet musicbox pipelamp robot cuckoo gears gauges clockrug telescope moon orrery daybed charts starlamp starchart comet phases skyrug horse popcorn bigtop drum striker balloons masks marquee bunting bigtoprug stove rocker logs canoe stump bear snowshoes walllamp quilt plaid couch egg glasstable arc snake records ring abstract ledge whiterug oldchair cabinet treadle molar jars banker toothchart shopsign photos runner slide blocks teddy shark train nightlight mural growth kite hopscotch'.split(' ');
const digit = n => n.toString(36), parts = ['paper', 'floor'];
function snapshot(s) {
  const clinic = { rooms: s.clinic.rooms }, put = [], skin = [];
  for (const id of Object.keys(R)) for (const part of parts) {
    const v = s.last[part + ':' + id]?.v;
    if (typeof v === 'string' && /^[a-z0-9]+$/.test(v)) skin.push(id + ':' + part + ':' + v);
  }
  const team = staff.filter(id => s.bought['s:' + id] != null);
  if (team.length) clinic.staff = team;
  if (skin.length) clinic.skin = skin.join(' ');
  for (const [i, k] of kinds.entries()) {
    const t = T[k], need = t?.needs, tier = need && s.best[need[0]] || 0;
    const count = !t || t.set ? 0 : need ? +(tier >= need[1]) : Math.min(t.most, s.best['thanks:' + k] || 0);
    for (let n = 1; n <= count || s.bought['d:' + k + ':' + n] != null; n++) {
      const id = k + ':' + n, line = s.put[id], words = (line || t?.start?.[n - 1] || '').split(' ');
      const [room, side, c, r, turn = 0, when] = words;
      if (!rooms.includes(room) || !/^[flbr]$/.test(side) || ![c, r, turn].every(x => /^\d+$/.test(x) && +x < 36)) continue;
      const metal = k.startsWith('a-') ? Math.min(tier, 3) : 0;
      put.push({ id, at: line ? parseInt(when, 36) : Infinity, code: digit(i).padStart(2, '0') + digit(rooms.indexOf(room)) + side + digit(+c) + digit(+r) + digit(+turn) + metal });
    }
  }
  if (put.length) clinic.layout = put.sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1)).map(x => x.code).join('');
  return clinic;
}
/* Called only after the catalog arrives. A clinic can be old (only rooms) or malformed. */
function visit(c, sets) {
  const levels = {}, dress = {}, counts = {}, lines = {}, metals = {};
  for (const id of Object.keys(R)) {
    const n = c.rooms?.[id];
    if (R[id].own || n) levels[id] = Number.isInteger(n) && n >= 1 && n <= 3 ? n : R[id].own || 1;
  }
  for (const item of typeof c.skin === 'string' ? c.skin.split(' ') : []) {
    const [room, part, v] = item.split(':');
    if (Object.hasOwn(levels, room) && parts.includes(part) && Object.values(sets).some(s => s[part][0] === v)) (dress[room] ||= {})[part] = v;
  }
  let at = 0;
  for (const code of typeof c.layout === 'string' ? c.layout.match(/.{8}/g) || [] : []) {
    const [a, b, room, , x, y, turn, m] = [...code].map(x => parseInt(x, 36)), k = kinds[a * 36 + b];
    if (!T[k] || !rooms[room] || !/^[a-z0-9]{3}[flbr][a-z0-9]{2}[0-3]{2}$/.test(code) || counts[k] >= T[k].most) continue;
    const n = counts[k] = (counts[k] || 0) + 1;
    lines[k + ':' + n] = { at: ++at, v: [rooms[room], code[3], x, y, turn].join(' ') };
    metals[k] = P.metal({ far: () => m }, k);
  }
  return { levels, dress, staff: staff.filter(k => Array.isArray(c.staff) && c.staff.includes(k)), list: P.settle(counts, levels, lines).map(t => ({ ...t, metal: metals[t.kind] })) };
}
module.exports = { snapshot, visit, kinds };
