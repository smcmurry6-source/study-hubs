/* Night-only careers. No daytime income, milestone claims or calendar bonuses.
   Five kit/depth goals at each accuracy, with a separate, repeatable seed per night.
   Finish the acts in order, then revisit each region in turn. */
'use strict';
const P = require('./player.js'), src = '../../src/boards/pocket/';
const N = require(src + 'rules/night.js'), { REGIONS } = require(src + 'data/regions.js');
const STAFF = require(src + 'data/staff.js'), ROOMS = require(src + 'data/rooms.js'), KITS = require(src + 'data/kits.js');
const { DEF } = require(src + 'data/instruments.js'), { FOUND } = require(src + 'data/lessons.js');
const MOODS = require(src + 'data/moods.js');
require(src + 'regions/finale.js');

function career(p, goal, id) {
  const rooms = { op: 1, wait: 1 }, staff = [], friends = {}, depth = {};
  const pool = Object.keys(DEF).filter(k => DEF[k][0].first);
  const kit = Object.keys(KITS)[goal + 1], target = goal * 3;
  let cash = 0, wins = 0, stories = 0, finale = 0, full = 0, carried = null, solace = false;
  const rows = [];
  for (let i = 1; i <= 200; i++) {
    // Buy the least expensive available upgrade or hire, respecting desk and tutorial gates.
    while (i >= 3) {
      const buys = Object.keys(ROOMS).filter(k => rooms[k] !== 3).map(k =>
        ({ price: ROOMS[k].cost[rooms[k] || 0], buy() { rooms[k] = (rooms[k] || 0) + 1; } }));
      if (i >= 8) for (const [k, s] of Object.entries(STAFF)) {
        if (staff.includes(k) || !rooms[s.room] || (k === 'rosa' && stories < 3)) continue;
        buys.push({ price: s.cost, buy() { staff.push(k); } });
      }
      const item = buys.sort((a, b) => a.price - b.price)[0];
      if (!item || item.price > cash) break;
      cash -= item.price;
      item.buy();
      if (staff.length === 6 && !full) full = i;
    }
    const replay = !!finale, last = stories === 24 && !replay;
    const region = last ? 'finale' : REGIONS[replay ? (i - finale - 1) % 8 : Math.floor(stories / 3)].id;
    const story = i > 1 && !last && !replay ? stories % 3 + 1 : 0;
    const pal = i >= 6 && Object.keys(friends)[0];
    const moods = Object.keys(MOODS).filter(k => k !== 'friends' || pal);
    const a = (7 * i + 3) % moods.length, b = (a + 1 + i % (moods.length - 1)) % moods.length;
    const pick = staff.includes('rosa') && P.EASY[moods[b]] > P.EASY[moods[a]] ? b : a;
    const level = replay ? Math.min(target, (depth[region] || 0) + 1) : 0;
    const n = P.night({ seed: id * 1000 + i, region, story, teach: i <= 10 ? i : 0, rooms, staff, pool,
      kit: replay ? kit : 'student', depth: level, mood: replay ? moods[pick] : null,
      helper: pal ? { id: pal, nights: friends[pal] } : null, carried, solace: !last && solace },
    { p, planned: true });
    if (n.stage !== 'over' || !Number.isFinite(N.pay(n).total)) throw Error('Invalid night ' + i);
    cash += N.pay(n).total;
    if (pal) friends[pal]++;
    for (const k of n.friends) friends[k] ??= 0;
    carried = n.won && n.offer ? n.offer[0] : null;
    solace = !n.won;
    if (n.won) {
      if (wins < FOUND.length) pool.push(FOUND[wins]);
      wins++;
      if (story) stories++;
      if (last) finale = i;
      if (replay) depth[region] = level;
    }
    rows.push({ won: n.won, asked: n.asked, story, level });
  }
  return { p, kit, target, wins, finale, full, cash, rows };
}

module.exports = function report() {
  const players = [.4, .55, .7, .85].flatMap((p, j) => Array.from({ length: 5 }, (_, i) => career(p, i, j * 5 + i)));
  for (const { rows, ...summary } of players) console.log(JSON.stringify(summary));
  const all = players.flatMap(x => x.rows);
  for (const [label, rows] of Object.entries({ all, story: all.filter(r => r.story), last50: players.flatMap(x => x.rows.slice(-50)) })) {
    const q = rows.filter(r => r.won).map(r => r.asked).sort((a, b) => a - b);
    console.log(label, rows.length, 'wins', q.length, '14–18', q.filter(x => x >= 14 && x <= 18).length,
      '5/50/95%', [.05, .5, .95].map(f => q[Math.floor(q.length * f)]));
  }
};
