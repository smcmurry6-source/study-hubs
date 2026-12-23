/* Where the practice's rooms stand, and what goes on in them. Rooms are 84 units square, five to a row and three rows deep, with the front yard and its
   path where the first of the third row would be. x runs down to the right and z down to the left; numbers here are inside the room, from its back corner.

     art     its sprite, one frame a level. The first two have their own first level in the first sheet, so `more` has only their second and third
     cell    column, row
     side    where its door to the room on its right is (z), if it has one; front: is there a door to the row in front (always at x 54)
     hub     where people stop on their way through; into, out: the way round the furniture, in from the left and out to the right
     lamps   [x, y, z, how far, how bright, color, halo, from which level, 1 for a fire], the one the room can't do without first
     ruin    which of the ruins it is before it's bought (`ruins`, tools/pocket/bake/t3.js)
     staff   who works there: [who, x, z, what they're doing, which way they face, their scrubs]
     visit   what a patient does there: { x, z, set, dir, y, ms }
   docs/boards/game/TECH.md has how it's drawn. */
'use strict';
const { C } = require('./kit.js'), day = [1.12, 1.06, 1], cool = [.86, 1, 1.25];
const ROOM = {
  op: { art: 'op', more: 'opx', cell: [0, 0], side: 60, front: 1, hub: [54, 60], lamps: [[31, 36, 46, 86, .85, C.warm, .1], [64, 30, 22, 60, .4, C.warm, 0], [13, 26, 34, 50, .5, C.fire, .14, 2]] },
  wait: { art: 'wait', more: 'waitx', cell: [0, 1], side: 28, front: 1, hub: [54, 22], lamps: [[14, 11, 44, 92, 1.05, C.fire, .22, 1, 1], [54, 32, 48, 78, .55, C.warm, 0], [6, 34, 33, 40, .4, C.fire, .1, 1, 1], [50, 28, 9, 56, .6, C.warm, .16, 2], [42, 44, 36, 70, .5, C.warm, .16, 3]], staff: [['folk1', 26, 59, 'work', 0, 3]] },
  steri: { art: 'steri', cell: [1, 0], ruin: 0, side: 60, front: 1, hub: [54, 60], lamps: [[34, 36, 40, 88, .8, day, .05], [19, 24, 18, 44, .5, C.warm, .1], [22, 18, 56, 40, .4, cool, .1, 2]], staff: [['folk0', 42, 17, 'work', 2, 52]] },
  xray: { art: 'xray', cell: [2, 0], ruin: 1, side: 40, front: 1, hub: [54, 60], out: [[64, 60], [64, 40]], lamps: [[38, 36, 44, 88, .7, cool, .05], [58, 32, 12, 50, .5, C.cool, .12], [12, 22, 50, 44, .4, C.cool, .12, 2]], staff: [['folk1', 72, 18, 'work', 2, 44]], visit: { x: 30, z: 53, set: 'idle', dir: 2, ms: [1900, 2800], zap: [24, 26, 44] } },
  surgery: { art: 'surg', cell: [3, 0], ruin: 2, side: 60, front: 1, hub: [54, 60], into: [[16, 40], [16, 57]], lamps: [[32, 34, 28, 90, .9, day, .1], [68, 26, 38, 40, .4, C.cool, .08], [55, 34, 28, 66, .5, day, .08, 3]], staff: [['folk0', 40, 60, 'work', 2, 7]] },
  library: { art: 'libr', cell: [4, 0], ruin: 0, front: 1, hub: [54, 66], lamps: [[36, 24, 44, 84, .85, C.warm, .1], [43, 34, 14, 60, .35, C.warm, 0], [72, 28, 66, 56, .6, C.warm, .18, 2], [41, 40, 44, 60, .5, C.fire, .18, 3]], staff: [['folk1', 18, 18, 'work', 2, 50]], visit: { x: 43, z: 13, y: 4, set: 'sit', dir: 0, by: [[56, 20], [43, 20]], ms: [5000, 9000] } },
  pharmacy: { art: 'pharm', cell: [1, 1], ruin: 3, side: 54, front: 1, hub: [54, 53], into: [[54, 28]], lamps: [[42, 34, 40, 88, .85, C.warm, .05], [75, 30, 75, 50, .75, [.6, 1.4, .7], .2], [56, 24, 20, 46, .6, [1.1, .7, 1.3], .2, 3]], staff: [['folk0', 26, 27, 'work', 0, 10]], visit: { x: 30, z: 53, set: 'idle', dir: 2, ms: [2000, 3600] } },
  hygiene: { art: 'hygi', cell: [2, 1], ruin: 4, side: 54, front: 1, hub: [54, 57], lamps: [[36, 36, 44, 88, .85, day, .06], [12, 18, 66, 46, .5, C.cool, .16, 2], [66, 28, 14, 44, .35, C.warm, 0]], staff: [['folk1', 28, 60, 'work', 2, 5]], visit: { x: 43, z: 44, y: 3, set: 'lie', dir: 0, by: [[54, 62], [46, 62]], ms: [9000, 16000], one: 1 } },
  op2: { art: 'opr2', cell: [3, 1], ruin: 5, side: 54, front: 1, hub: [54, 57], lamps: [[36, 36, 44, 88, .85, C.warm, .06], [70, 25, 36, 40, .4, [.7, 1.3, .8], .12, 2], [12, 18, 54, 60, .7, C.fire, .24, 3]], staff: [['folk0', 28, 60, 'work', 2, 19]], visit: { x: 43, z: 44, y: 3, set: 'lie', dir: 0, by: [[54, 62], [46, 62]], ms: [9000, 16000], one: 1 } },
  lab: { art: 'dlab', cell: [4, 1], ruin: 3, front: 1, hub: [54, 60], lamps: [[38, 36, 36, 88, .85, C.warm, .06], [18, 12, 38, 56, .8, C.fire, .24, 2], [66, 22, 50, 44, .5, C.cool, .14, 3]], staff: [['folk1', 26, 23, 'work', 2, 56]] },
  kids: { art: 'kidr', cell: [1, 2], ruin: 4, front: 1, hub: [54, 60], lamps: [[40, 36, 42, 90, .9, C.warm, .06], [68, 16, 54, 40, .5, C.warm, .16, 3]], staff: [['kid0', 40, 36, 'wave', 0], ['kid1', 22, 40, 'idle', 1]], visit: { x: 48, z: 52, set: 'wave', dir: 3, ms: [2500, 5000] } },
  break: { art: 'brkr', cell: [2, 2], ruin: 5, side: 54, front: 1, hub: [54, 66], lamps: [[42, 36, 44, 88, .85, C.warm, .06], [69, 17, 38, 46, .6, C.coral, .2, 2], [14, 12, 72, 44, .6, C.fire, .16, 3]], staff: [['folk2', 11, 48, 'sit', 1, 14]] },
  terrarium: { art: 'terr', cell: [3, 2], ruin: 6, side: 54, front: 1, hub: [54, 60], lamps: [[40, 34, 40, 90, .7, [.9, 1.2, .8], .06], [62, 8, 26, 34, .5, C.warm, .16], [36, 9, 68, 54, .7, [.7, 1, 1.3], .22, 3]], visit: { x: 52, z: 62, set: 'idle', dir: 2, ms: [3000, 6000] } },
  garden: { art: 'gard', cell: [4, 2], ruin: 7, front: 1, hub: [48, 50], lamps: [[44, 30, 44, 80, .55, C.warm, .05], [11, 20, 41, 54, .7, C.fire, .22, 3]], staff: [['folk2', 36, 52, 'work', 3, 9]], visit: { x: 50, z: 34, set: 'idle', dir: 2, ms: [3000, 6000] } },
};
for (const id in ROOM) { const r = ROOM[id]; r.x = r.cell[0] * 84; r.z = r.cell[1] * 84; }
/* the way from one room to another, through the ones that stand: [[x, z]] in the practice, ending in the middle of the other. null: there isn't one */
function way(from, to, stands) {
  const at = Object.keys(ROOM).filter(id => stands(id)), came = { [from]: null }, line = [from]; const put = (r, l) => l.map(([x, z]) => [r.x + x, r.z + z]);
  /* through a's door on its right, or in front, into b */
  const through = (a, b) => { const A = ROOM[a], B = ROOM[b]; return a === b || B.cell[1] - A.cell[1] + B.cell[0] - A.cell[0] !== 1 ? null : B.cell[1] === A.cell[1] ? A.side ? [...put(A, [A.hub, ...(A.out || [[A.hub[0], A.side]])]), ...put(B, [...(B.into || [[B.hub[0], A.side]]), B.hub])] : null : B.cell[0] === A.cell[0] && A.front ? [...put(A, [A.hub, [54, A.hub[1]]]), ...put(B, [[54, B.hub[1]], B.hub])] : null; };
  while (line.length && !(to in came)) { const a = line.shift(); for (const b of at) { if (b in came) continue; const go = through(a, b) || (through(b, a) || []).reverse(); if (go.length) { came[b] = [a, go]; line.push(b); } } }
  if (!(to in came)) return null; let l = []; for (let b = to; came[b]; b = came[b][0]) l = [...came[b][1], ...l]; return l;
}
module.exports = { ROOM, way };
