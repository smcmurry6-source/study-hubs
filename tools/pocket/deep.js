// A night standing just above a quiet stop, for whatever wants to see the picture past Depth 6 there (src/boards/pocket/world/quiet.js):
// deep('echo') is { night, way }, way being which of the next stops is the quiet one. Every way on is quiet if it can be. look.js, tools/ci/game-play.js and play-link.mjs use it
'use strict';
const N = require('../../src/boards/pocket/rules/night.js'), QUIET = ['camp', 'peddler', 'encounter'];
module.exports = (region, { depth = 7, kind, seed = 1 } = {}) => {
  let some = null;
  for (const last = seed + 1500; seed < last; seed++) {
    const n = N.create({ seed, region, story: 3, depth }); let went = 0;
    for (let k = 0; k < 40 && n.stage !== 'over' && went < 2; k++) {
      if (n.stage === 'path') { const w = N.ways(n), st = n.path.stops[n.at + 1], q = w.filter(i => (kind ? [kind] : QUIET).includes(st[i].kind)); if (q.length) { const found = { night: n, way: q[0] }; if (q.length === w.length) return found; some ||= found; break; } N.go(n, w[0]); went++; }
      else if (n.stage === 'fight') { n.fight.over = 'win'; N.settle(n); } else if (n.stage === 'pick') N.take(n, null); else if (n.stage === 'charm') N.wear(n, null); else break;
    }
  }
  if (!some) throw new Error(`no quiet stop in ${region}`); return some;
};
