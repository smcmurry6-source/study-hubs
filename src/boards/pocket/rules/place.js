/* Where things stand in the practice. The floor of every room is sixteen squares by sixteen, 7 units each; its tall walls are sixteen across and two rows high; and there's
   a piece of the front yard. What furniture covers at each level is world/free.js (the baker works it out); the ways through, and wherever somebody walks or works, are kept clear here.

   A place is { room, side, c, r, turn }. side: 'f' the floor, 'r' a rug on it, which goes under everything and in the ways through, 'l' the left wall, 'b' the far one. c, r: the first square it covers, from the back corner; r on a wall is its row, 0 the low
   one. In the save it's a line of its own for each thing (save.js), 'wait l 4 1 0', or 'box' when it's put away.

   settle() is the same on every device, whatever order it hears of things in: the one put down first keeps its square, and one that finds its square taken, by another thing or by new
   furniture, stands on the nearest free one in the same room. The save isn't touched by that, so it goes back when there's room again. Nothing here draws anything */
'use strict';
const THINGS = require('../data/things.js'), { METAL } = require('../data/milestones.js'), FREE = require('../world/free.js'), { ROOM, SIZE, HUB } = require('../world/plan.js'), { taken: yardTaken, YARD } = require('../world/lawn.js');
const N = 16, S = SIZE / N, SIDE = { f: [0, N], r: [0, N], l: [1, 2], b: [2, 2] }, ON = { floor: ['f'], rug: ['r'], wall: ['l', 'b'] }, HANG = [18, 31], OVER = 2, ORDER = { f: 0, l: 1, b: 2, r: 3 };
const across = s => s.room === 'yard' ? YARD.w : N, down = s => s.room === 'yard' ? YARD.d : SIDE[s.side][1];
/* OVER: a square of wall with one of the room's own pictures on it. What was bought for a wall, or earned, may be hung over it; a letter goes beside it */
/* what can be bought (game/decor.json, from data/decor.js), once it's here: a kind each, like the ones that are always there */
function stock(sets) {
  for (const set in sets) for (const [id, name, price, where, w, d, most, { back, move, lamp } = {}] of sets[set].things) {
    const on = { f: 'floor', w: 'wall', r: 'rug' }[where]; THINGS[id] = { name, on, w, d, most, price, set, turns: on === 'wall' || on === 'rug' && w === d ? 1 : back ? 4 : 2, art: ['d_' + id], back: back ? move ? move[0] : 1 : 0, move, lamp };
  }
}
/* ---------- what's taken before anyone puts anything down ---------- */
const memo = new Map();
/* the squares within `near` of a walk: [[x, z], ...] in the room, one way at a time as people here walk */
function walked(on, pts, near) { let [x, z] = pts[0]; for (const [X, Z] of pts) { for (const [a, b] of [[X, z], [X, Z]]) { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const cx = (c + .5) * S, cz = (r + .5) * S; if (cx > Math.min(x, a) - near && cx < Math.max(x, a) + near && cz > Math.min(z, b) - near && cz < Math.max(z, b) + near) on[r * N + c] = 1; } x = a; z = b; } } }
function base(room, level, side) {
  const key = room + level + side; if (memo.has(key)) return memo.get(key); let on;
  if (room === 'yard') on = side === 'f' || side === 'r' ? yardTaken(S) : null; else {
    const r = ROOM[room], at = FREE[room] && FREE[room][level - 1]; if (!r || !at) return null; const bits = h => [...h].flatMap(h => [8, 4, 2, 1].map(b => +!!(parseInt(h, 16) & b))), n = SIDE[side][0], bare = n && bits(at[n + 2]);
    on = Uint8Array.from(bits(at[n]), (x, i) => x && n && !bare[i] ? OVER : x);
    if (side === 'f') {
      const [x, z] = HUB, top = !r.cell[1], last = r.cell[0] === 4, first = !r.cell[0], v = r.visit; walked(on, [[x, top ? z : 0], [x, SIZE]], 12); walked(on, [[first ? x : 0, z], [last ? x : SIZE, z]], 12);
      for (const w of r.keep || []) walked(on, w, 8); for (const [, a, b] of r.staff || []) walked(on, [[a, b]], 6); for (const at of [r.desk, r.seat]) if (at) walked(on, [HUB, ...at[1]], 6); if (v) walked(on, [HUB, ...(v.by || [[v.x, v.z]])], 6);
    }
  }
  memo.set(key, on); return on;
}
const size = (kind, turn) => { const t = THINGS[kind]; return t.on !== 'wall' && turn % 2 ? [t.d, t.w] : [t.w, t.d]; };
/* everything out, as squares: { 'wait:f': Uint8Array }, for asking what's free */
function board(levels) {
  const on = {}, get = s => { const k = s.room + ':' + s.side; if (k in on) return on[k]; const b = s.room === 'yard' || levels[s.room] ? base(s.room, levels[s.room] || 1, s.side) : null; return on[k] = b && b.slice(); };
  const each = (s, kind, f) => { const [w, d] = size(kind, s.turn), W = across(s); if (s.c < 0 || s.r < 0 || s.c + w > W || s.r + d > down(s)) return false; for (let r = s.r; r < s.r + d; r++) for (let c = s.c; c < s.c + w; c++) if (f(r * W + c) === false) return false; return true; };
  return { fits(s, kind, over) { if (!ON[THINGS[kind].on].includes(s.side)) return false; const b = get(s); const no = over || THINGS[kind].set || THINGS[kind].needs ? 1 : 1 | OVER; return !!b && each(s, kind, i => !(b[i] & no)); }, put(s, kind) { const b = get(s); each(s, kind, i => { b[i] = 1; }); }, rooms: [...Object.keys(ROOM).filter(id => levels[id]), 'yard'] };
}
/* ---------- a place, in the save and in the practice ---------- */
const pack = s => s ? [s.room, s.side, s.c, s.r, s.turn].join(' ') : 'box';
/* null: it isn't one, so the thing is where it would be if nobody had touched it */
function unpack(v, kind) { if (typeof v !== 'string') return null; const [room, side, ...n] = v.split(' '), [c, r, turn = 0] = n.map(Number); return (room === 'yard' || Object.hasOwn(ROOM, room)) && Object.hasOwn(SIDE, side) && [c, r, turn].every(x => Number.isInteger(x) && x >= 0 && x < 64) ? { room, side, c, r, turn: turn % THINGS[kind].turns } : null; }
/* where its foot is: [x, y, z] in the practice's own units */
function at(s, kind) {
  const [w, d] = size(kind, s.turn), o = s.room === 'yard' ? YARD : ROOM[s.room], m = (s.c + w / 2) * S; if (s.side === 'f' || s.side === 'r') return [o.x + m, 0, o.z + (s.r + d / 2) * S];
  const b = o.breast, y = HANG[s.r]; if (s.side === 'l' && b && s.c < b.c + 2 && s.c + w > b.c) return [b.x + 1, y, o.z + b.z]; const off = THINGS[kind].set || THINGS[kind].needs ? 2.2 : 1.6; return s.side === 'l' ? [o.x + off, y, o.z + m] : [o.x + m, y, o.z + off];
}
/* the same as squares over the whole practice, for the arrow keys. A wall goes on round the back corner: left of it is less than nothing */
const flat = (s, kind) => { const [w, d] = size(kind, s.turn), [x, , z] = at(s, kind); return s.side === 'l' ? [-z / S, -s.r] : s.side === 'b' ? [x / S, -s.r] : [x / S - (w - 1) / 2, z / S - (d - 1) / 2]; };
/* every place of a room it could go, the same order everywhere */
function spots(b, kind, turn, room, over) { const out = []; for (const side of ON[THINGS[kind].on]) for (let r = 0, s0 = { room, side }; r < down(s0); r++) for (let c = 0; c < across(s0); c++) { const s = { room, side, c, r, turn }; if (b.fits(s, kind, over)) out.push(s); } return out; }
const rank = (a, b) => ORDER[a.side] - ORDER[b.side] || a.r - b.r || a.c - b.c;
function nearest(b, kind, s) { if (b.fits(s, kind)) return s; const [x, y] = flat(s, kind), far = p => { const [u, v] = flat(p, kind); return Math.round(((u - x) ** 2 + (v - y) ** 2) * 16); }; return spots(b, kind, s.turn, s.room).map(p => [far(p), p]).sort((p, q) => p[0] - q[0] || rank(p[1], q[1])).map(p => p[1])[0] || null; }

/* how many of each kind there are, from the save: bought, left by patients, or earned. A keepsake is there once, for good, as soon as what it's for has been done */
const counts = save => { const goods = save.goods; return Object.fromEntries(Object.entries(THINGS).map(([k, t]) => [k, t.price ? goods[k] || 0 : t.needs ? +(save.far(t.needs[0]) >= t.needs[1]) : save.far('thanks:' + k)])); }, kept = save => Object.keys(THINGS).filter(k => THINGS[k].needs && save.far(THINGS[k].needs[0]) >= THINGS[k].needs[1]);
/* what there is to put down: counts, how many of each kind there have ever been: { letter: 2 }. [{ id: 'letter:1', kind, n }] */
const owned = counts => Object.keys(THINGS).flatMap(kind => Array.from({ length: Math.min(THINGS[kind].most, Math.max(0, Math.floor(counts[kind] || 0))) }, (_, i) => ({ id: `${kind}:${i + 1}`, kind, n: i + 1 })));
/* all of them, each with where it stands, or null: it's in the box. levels: the rooms that stand; lines: { 'letter:1': { at, v } }, the save's. own: it's been put there by hand */
function settle(counts, levels, lines) {
  const b = board(levels), all = owned(counts).map(t => { const l = lines[t.id], v = l && l.v, s = unpack(v, t.kind); return { ...t, when: l ? l.at : 0, s, own: v === 'box' || !!s, spot: null }; }), later = [];
  const stand = (t, s) => { let p = nearest(b, t.kind, s); for (const over of [false, true]) for (const room of b.rooms) p = p || spots(b, t.kind, s.turn, room, over)[0]; if (p) { b.put(p, t.kind); t.spot = p; } };      // a room with nowhere left at all: next door, not lost. And with every wall full, a letter may cover a picture too
  for (const t of all.filter(t => t.s && (t.s.room === 'yard' || levels[t.s.room])).sort((p, q) => p.when - q.when || (p.id < q.id ? -1 : 1))) stand(t, t.s);
  for (const t of all) if (!t.own) { const { start: first } = THINGS[t.kind], start = first && first[t.n - 1]; if (start) later.push([t, unpack(start, t.kind)]); } for (const [t, s] of later) stand(t, s);
  return all.map(({ id, kind, n, own, spot }) => ({ id, kind, n, own, spot }));
}
/* everywhere this one could go now: the rest stay where they are */
function open(list, id, levels, turn) { const b = board(levels), me = list.find(t => t.id === id); for (const t of list) if (t !== me && t.spot) b.put(t.spot, t.kind); return b.rooms.flatMap(room => spots(b, me.kind, turn, room)); }
/* the next one that way: dir is [1, 0] right, [0, 1] down, and so on. Straight on if it can. Stays where it is when there's nothing that way */
function step(all, s, kind, [dx, dy]) { const [x, y] = flat(s, kind); let best = s, least = Infinity; for (const p of all) { const [u, v] = flat(p, kind), on = (u - x) * dx + (v - y) * dy, off = Math.abs((u - x) * dy) + Math.abs((v - y) * dx); if (on < .5) continue; const far = on + off * 3; if (far < least - 1e-6) { least = far; best = p; } } return best; }
/* what a room's tall walls and its floor are made of: [walls, floor], '' where there's nothing a wallpaper or a floor could go on. And its middle, for the camera */
const skin = room => ROOM[room].skin || ['', ''], middle = room => [ROOM[room].x + SIZE / 2, 14, ROOM[room].z + SIZE / 2];
/* what a milestone's keepsake is made of so far: the ramps to swap (data/things.js METAL), or undefined */
const metal = (save, kind) => { const k = THINGS[kind].needs; return k && k[0].startsWith('a:') ? METAL[Math.min(3, save.far(k[0]))] : undefined; };
const same = (a, b) => pack(a) === pack(b);
module.exports = { S, metal, stock, counts, kept, settle, open, step, at, pack, unpack, owned, same, board, nearest, skin, middle };
