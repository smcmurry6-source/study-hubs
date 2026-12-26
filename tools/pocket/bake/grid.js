/* Which squares of each room's floor and tall walls are free at each of its levels, for putting things down (src/boards/pocket/rules/place.js). Looks at every
   room straight down and at its walls straight on, as they're baked, and writes src/boards/pocket/world/free.js:   node grid.js
   Run it after changing any room in clinic.glsl or rooms.glsl. A square is taken when furniture covers more than a corner of it; what hangs above head height isn't in the way.
   A wall is looked at twice: once with everything on it, and once without the room's own pictures, which something bigger may hang over */
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib'), bake = require('./bake.js'), T = require('./t3.js'), M = require('./mats.js');
const N = 16, S = 7, C = N * S, HEAD = 26, WALL = 48, ROWS = [[18, 30], [31, 40]], ROOMS = { op: ['op', 'opL'], wait: ['wait', 'waitL'], steri: ['steriL'], xray: ['xrayL'], surgery: ['surg'], library: ['libr'], pharmacy: ['pharmL'], hygiene: ['hygi'], op2: ['opr2'], lab: ['dlab'], kids: ['kidr'], break: ['brkr'], terrarium: ['terr'], garden: ['gard'] };
const { ROOM } = require('../../../src/boards/pocket/world/plan.js');
const VIEWS = { f: { yaw: 0, pitch: Math.PI / 2, w: C, h: C, ox: 0, oy: 0, near: HEAD, z0: -10, z1: 41 }, l: { yaw: Math.PI / 2, pitch: 0, w: C, h: WALL, ox: C, oy: WALL, near: 9, z0: -10, z1: 41 }, b: { yaw: 0, pitch: 0, w: C, h: WALL, ox: 0, oy: WALL, near: 9, z0: -10, z1: 41 } };
/* the picture of one frame: at(x, y) from the top left: [material, how far toward the viewer], or null where there's nothing */
const read = name => { const m = JSON.parse(fs.readFileSync(`${__dirname}/out/${name}.json`)), b = zlib.inflateSync(fs.readFileSync(`${__dirname}/out/${name}.raw`)), size = m.w * m.h * 4; return Array.from({ length: m.n }, (_, k) => (x, y) => { const i = ((m.h - 1 - y) * m.w + x) * 4, a = b[k * size + i], z = b[(m.n + k) * size + i + 2]; return a ? [a, z / 255 * (m.z1 - m.z0) + m.z0] : null; }); };
const hex = bits => (bits.join('').match(/.{4}/g) || []).map(b => parseInt(b, 2).toString(16)).join('');
(async () => {
  const jobs = []; for (const id in ROOMS) for (const k of ROOMS[id]) for (const v in VIEWS) jobs.push({ ...T[k], ...VIEWS[v], name: `grid-${k}-${v}` });
  if (!process.argv.includes('--again')) await Promise.all([0, 1, 2].map(i => bake(jobs.filter((_, j) => j % 3 === i))));
  const out = {}; for (const id in ROOMS) {
    const views = {}; for (const v in VIEWS) views[v] = ROOMS[id].flatMap(k => read(`grid-${k}-${v}`));
    out[id] = views.f.map((at, l) => {
      const f = []; for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) { let n = 0; for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) { const p = at(x * S + i, z * S + j); if (!p || p[1] > 1.3 || p[0] === M.BLUEG) n++; } f.push(n > 5 ? 1 : 0); }
      const br = ROOM[id].breast, wall = (v, far) => ROWS.map(([y0, y1]) => { const r = []; for (let c = 0; c < N; c++) { const on = v === 'l' && br && c >= br.c && c < br.c + 2; let n = on ? -5 : 0; for (let i = 0; i < S; i++) for (let y = y0; y < y1; y++) { const a = c * S + i, p = views[v][l](v === 'l' ? C - 1 - a : a, WALL - 1 - y); if (!p || Math.abs(p[1] - (on ? br.x : 0)) > far) n++; } r.push(n > 5 ? 1 : 0); } return hex(r); }).join('');
      return [hex(f), wall('l', .7), wall('b', .7), wall('l', 1.9), wall('b', 1.9)];
    });
  }
  fs.writeFileSync(path.join(__dirname, '../../../src/boards/pocket/world/free.js'), '/* Built by tools/pocket/bake/grid.js: the squares furniture covers, a bit each. Room: [level 1, 2, 3], each [the floor, a row at a time from the back corner; the left wall, low then high; the far wall; both again, without the pictures that hang flat on them] */\nmodule.exports = {\n' + Object.entries(out).map(([k, l]) => `  ${k}: ${JSON.stringify(l).replace(/"/g, "'")},`).join('\n') + '\n};\n');
  if (process.argv.includes('--show')) for (const id in out) { console.log(id); const f = out[id].map(l => l[0].split('').map(h => parseInt(h, 16).toString(2).padStart(4, '0')).join('').replace(/0/g, '·').replace(/1/g, '#').match(/.{16}/g)); for (let z = 0; z < N; z++) console.log(f.map(l => l[z]).join('  ')); console.log(out[id].map(l => l.slice(1).join(' ')).join('   ')); }
})();
