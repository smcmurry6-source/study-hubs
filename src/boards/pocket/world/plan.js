/* Where the practice's rooms stand, and what goes on in them. A room is SIZE units square, sixteen squares of 7 a side, and there are five to a row and three
   rows, with the front yard and its path where the first of the third row would be. x runs down to the right and z down to the left; numbers here are inside
   the room, from its back corner. Every room's doors are in the same two places, so the ways through run straight from one to the next and cross in each room
   at HUB; nothing stands in them (tools/pocket/bake/clinic.glsl has the same two numbers).

     art     its sprite, one frame a level. The first two have their own first level in the first sheet, so `more` has only their second and third
     cell    column, row
     side    has it a door to the room on its right? They all have one in front
     lamps   [x, y, z, how far, how bright, color, halo, from which level, 1 for a fire], the one the room can't do without first
     staff   who works there: [who, x, z, what they're doing, which way they face, their scrubs]
     visit   what a patient does there: { x, z, set, dir, y, ms }
     desk    the one of the staff who works here once they're hired (data/staff.js): [who, the way there from HUB, what they're doing at it, which way they face]. Until then, whoever `staff` says
     seat    where the regular who likes this room settles: [who, the way there, how they sit or stand, which way they face, and where somebody stops to talk to them]. Those are all in the
             ways through or on the furniture itself, so nothing a player puts down can be in anybody's way (tools/ci/game-people.test.js walks every one of them)
     guest   as `seat`, for somebody who came to the practice late, at the end of the story
     keep    the first two rooms' own ways: where people walk, or stand, besides (rules/place.js keeps things out of them, and out of the ways through)
     skin    what its tall walls and its floor are made of (atlas.js mat), for a wallpaper and another floor to go over. A room with only low walls has no first one, one outdoors neither
     breast  the chimney: from which wall square, two of them, and how far it stands out. A picture hangs on it too
   docs/boards/game/TECH.md has how it's drawn. */
'use strict';
const { C } = require('./kit.js'), day = [1.12, 1.06, 1], cool = [.86, 1, 1.25], SIZE = 112, HUB = [68, 84];
const ROOM = {
  op: { art: 'op', more: 'opx', skin: ['WALLG', 'FLOORW'], cell: [0, 0], side: 1, lamps: [[34, 36, 50, 108, .85, C.warm, .1], [90, 30, 24, 72, .45, C.warm, 0], [11, 26, 28, 60, .5, C.fire, .14, 2]], desk: ['ines', [[80, 84], [80, 20], [88, 20]], 'work', 2], keep: [[[68, 78], [32, 78], [32, 69]], [[68, 72], [49, 72]], [[80, 72], [60, 72]]] },
  wait: { art: 'wait', more: 'waitx', skin: ['WALLR', 'FLOORW'], cell: [0, 1], side: 1, lamps: [[14, 11, 58, 108, 1.05, C.fire, .22, 1, 1], [68, 34, 60, 100, .6, C.warm, 0], [6, 34, 47, 44, .4, C.fire, .1, 1, 1], [101, 28, 24, 66, .6, C.warm, .16, 2], [36, 44, 44, 84, .5, C.warm, .16, 3]], desk: ['rosa', [[48, 84], [48, 77], [28, 77], [28, 80]], 'work', 0], breast: { c: 7, x: 5.6, z: 58 }, keep: [[[46, 24], [46, 10]], [[19, 24], [68, 24]], [[84, 34], [50, 68], [86, 94], [86, 60]], [[27, 72], [48, 88]]] },
  steri: { art: 'steri', skin: ['WALLB', 'TILEB'], cell: [1, 0], side: 1, lamps: [[52, 36, 46, 112, .8, day, .05], [19, 24, 18, 48, .5, C.warm, .1], [22, 18, 54, 44, .4, cool, .1, 2]], staff: [['folk0', 56, 18, 'work', 2, 52]] },
  xray: { art: 'xray', skin: ['LILAC', 'TILEB'], cell: [2, 0], side: 1, lamps: [[50, 36, 50, 112, .7, cool, .05], [84, 32, 12, 60, .5, C.cool, .12], [14, 22, 44, 50, .4, C.cool, .12, 2]], staff: [['folk1', 98, 19, 'work', 2, 44]], desk: ['amara', [[68, 32], [98, 32], [98, 19]], 'work', 2], seat: ['quill', [[50, 84], [50, 76]], 'idle', 2, [64, 76]], visit: { x: 42, z: 58, set: 'idle', dir: 2, ms: [1900, 2800], zap: [36, 26, 48] } },
  surgery: { art: 'surg', skin: ['TEAL', 'TILE'], cell: [3, 0], side: 1, lamps: [[38, 34, 30, 112, .9, day, .1], [86, 26, 40, 46, .4, C.cool, .08], [61, 34, 30, 76, .5, day, .08, 3]], staff: [['folk0', 46, 62, 'work', 2, 7]] },
  library: { art: 'libr', skin: ['WALLW', 'FLOORW'], cell: [4, 0], lamps: [[42, 24, 46, 104, .85, C.warm, .1], [43, 34, 14, 64, .35, C.warm, 0], [94, 28, 66, 66, .6, C.warm, .18, 2], [46, 40, 47, 70, .5, C.fire, .18, 3]], staff: [['folk1', 18, 18, 'work', 2, 50]], visit: { x: 43, z: 13, y: 4, set: 'sit', dir: 0, by: [[65, 22], [43, 20]], ms: [5000, 9000] }, seat: ['linwood', [[68, 50], [60, 50]], 'idle', 3, [74, 50]] },
  pharmacy: { art: 'pharm', skin: ['', 'FLOORW'], cell: [2, 1], side: 1, lamps: [[44, 34, 50, 108, .85, C.warm, .05], [98, 30, 98, 56, .75, [.6, 1.4, .7], .2], [93, 24, 63, 52, .6, [1.1, .7, 1.3], .2, 3]], staff: [['folk0', 27, 34, 'work', 0, 10]], desk: ['kit', [[68, 32], [27, 32], [27, 34]], 'work', 0], seat: ['nell', [[68, 50], [60, 50]], 'idle', 3, [60, 66]], visit: { x: 30, z: 60, set: 'idle', dir: 2, ms: [2000, 3600] } },
  hygiene: { art: 'hygi', skin: ['', 'TILE'], cell: [1, 1], side: 1, lamps: [[36, 36, 48, 112, .85, day, .06], [93, 18, 14, 54, .5, C.cool, .16, 2], [88, 28, 46, 50, .35, C.warm, 0]], staff: [['folk1', 22, 63, 'work', 2, 5]], desk: ['theo', [[22, 84], [22, 63]], 'work', 2], seat: ['marlo', [[68, 28], [60, 28]], 'idle', 2, [74, 28]], visit: { x: 31, z: 46, y: 3, set: 'lie', dir: 0, by: [[34, 65]], ms: [9000, 16000], one: 1 } },
  op2: { art: 'opr2', skin: ['', 'FLOORW'], cell: [3, 1], side: 1, lamps: [[36, 36, 48, 112, .85, C.warm, .06], [96, 25, 38, 46, .4, [.7, 1.3, .8], .12, 2], [12, 18, 100, 68, .7, C.fire, .24, 3]], staff: [['folk0', 22, 63, 'work', 2, 19]], seat: ['juno', [[68, 58], [61, 58]], 'idle', 3, [74, 58]], visit: { x: 31, z: 46, y: 3, set: 'lie', dir: 0, by: [[34, 65]], ms: [9000, 16000], one: 1 } },
  lab: { art: 'dlab', skin: ['', 'TILEB'], cell: [4, 1], lamps: [[40, 36, 42, 108, .85, C.warm, .06], [18, 12, 38, 60, .8, C.fire, .24, 2], [92, 22, 52, 52, .5, C.cool, .14, 3]], staff: [['folk1', 30, 24, 'work', 2, 56]], desk: ['wes', [[68, 24], [30, 24]], 'work', 2], seat: ['gus', [[68, 60], [61, 60]], 'work', 3, [74, 60]] },
  kids: { art: 'kidr', skin: ['', 'FLOORW'], cell: [1, 2], lamps: [[54, 36, 54, 116, .9, C.warm, .06], [95, 16, 72, 50, .5, C.warm, .16, 3]], staff: [['kid0', 48, 50, 'wave', 0], ['kid1', 44, 76, 'idle', 1]], seat: ['pip', [[68, 40], [60, 40]], 'wave', 0, [74, 40]], visit: { x: 58, z: 64, set: 'wave', dir: 3, ms: [2500, 5000] } },
  break: { art: 'brkr', skin: ['', 'FLOORW'], cell: [2, 2], side: 1, lamps: [[40, 36, 50, 108, .85, C.warm, .06], [96, 17, 50, 54, .6, C.coral, .2, 2], [14, 12, 98, 48, .6, C.fire, .16, 3]], staff: [['folk2', 11, 56, 'sit', 1, 14]], seat: ['dot', [[25, 84], [25, 72], [11, 72]], 'sit', 1, [25, 80]] },
  terrarium: { art: 'terr', cell: [3, 2], side: 1, lamps: [[54, 34, 54, 112, .7, [.9, 1.2, .8], .06], [50, 8, 28, 40, .5, C.warm, .16], [40, 9, 100, 60, .7, [.7, 1, 1.3], .22, 3]], seat: ['fern', [[74, 84], [74, 66]], 'idle', 2, [74, 80]], guest: ['sweet', [[60, 84], [60, 88]], 'idle', 0, [74, 88]], visit: { x: 40, z: 71, set: 'idle', dir: 2, ms: [3000, 6000] } },
  garden: { art: 'gard', cell: [4, 2], lamps: [[56, 30, 56, 100, .55, C.warm, .05], [12, 20, 46, 60, .7, C.fire, .22, 3]], staff: [['folk2', 34, 68, 'work', 2, 9]], visit: { x: 58, z: 46, set: 'idle', dir: 3, ms: [3000, 6000] } },
};
for (const id in ROOM) { const r = ROOM[id]; r.x = r.cell[0] * SIZE; r.z = r.cell[1] * SIZE; }
/* A visitor retraces these same corners to get out. Taking x first in both directions
   cuts through furniture beside the aisle. Use this route to reserve the floor, too. */
function visitPath(v) {
  const path = [HUB];
  for (const [x, z] of v.by || [[v.x, v.z]]) {
    const [a, b] = path.at(-1);
    if (x !== a && z !== b) path.push([x, b]);
    path.push([x, z]);
  }
  return path;
}
/* the middle of a room's two ways, in the practice */
const hub = id => [ROOM[id].x + HUB[0], ROOM[id].z + HUB[1]];
/* the way from one room to another, through the ones that stand: [[x, z]], hub to hub. null: there isn't one */
function way(from, to, stands) {
  const at = Object.keys(ROOM).filter(id => stands(id)), came = { [from]: null }, line = [from];
  const door = (a, b) => { const [c, r] = ROOM[a].cell, [d, s] = ROOM[b].cell; return s === r ? d === c + 1 && ROOM[a].side : d === c && s === r + 1; };
  while (line.length && !(to in came)) { const a = line.shift(); for (const b of at) if (!(b in came) && (door(a, b) || door(b, a))) { came[b] = a; line.push(b); } }
  if (!(to in came)) return null; const l = []; for (let b = to; b; b = came[b]) l.unshift(hub(b)); return l;
}
/* where somebody who's known by name belongs: the way there from the middle of the room, in the practice, with { room, hub, set, dir, near: where one who comes to see them stands }. null: their
   room isn't there. Marlo comes in anyway, and stands by the way through until there's a bay to be seen in. Dr. Linwood has the end of the sofa until there's a library, and
   Sweet the end of the front desk until there's a glass house; y: how high up that is */
const RING = [[-8, -7], [8, -7], [-8, 7], [8, 7]], SPARE = { marlo: ['op', ['marlo', [[78, 84], [78, 96]], 'idle', 3, [62, 96]]], linwood: ['wait', ['linwood', [[68, 24], [45, 24], [45, 12]], 'sit', 0, [56, 26], 2]], sweet: ['wait', ['sweet', [[48, 84], [48, 95]], 'idle', 0, [58, 90], 14]] };
const places = r => [ROOM[r].desk, ROOM[r].seat, ROOM[r].guest];
function post(id, stands) {
  const r = Object.keys(ROOM).find(r => places(r).some(p => p && p[0] === id)), [room, p] = r && stands(r) ? [r, places(r).find(p => p && p[0] === id)] : SPARE[id] || []; if (!p) return null;
  const at = ([x, z]) => [ROOM[room].x + x, ROOM[room].z + z]; return Object.assign(p[1].map(at), { room, hub: at(HUB), set: p[2], dir: p[3], near: at(p[4] || [HUB[0] - 8, HUB[1] - 7]), y: p[5] || 0 });
}
/* the staff's errands: rooms they look in on, each with a corner of the way through to stand in (RING). And the front step */
const ERRANDS = { rosa: ['op', 'break', 'kids'], kit: ['op', 'hygiene', 'surgery'], amara: ['op', 'op2', 'surgery'], theo: ['wait', 'library', 'terrarium', 'garden'], ines: ['steri', 'wait', 'xray'], wes: ['op', 'op2', 'kids'] }, STEP = [[68, 240], [74, 240]];
module.exports = { visitPath, ROOM, SIZE, HUB, way, post, RING, ERRANDS, STEP };
