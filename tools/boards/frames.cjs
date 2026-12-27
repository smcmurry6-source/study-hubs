// How the Boards game's atlas goes to a page (tools/build-boards.js). src/boards/pocket/world/atlas.js says where every frame
// sits in its sheet as [x, y, w, h, foot x, foot y], one after another. A page gets each sprite's six columns, each number as
// how far it is from what the frame before it would suggest (the next place along, the same size, the same foot): mostly
// zeros, which is a sixth of the download less. unpack() goes with it and puts them back. The frames in LATER aren't in it at all: a page
// fetches the main cast with its two sprite sheets, one season, and Gumwood only on a night there, and fetches them with their pictures (engine.js load).
'use strict';
const pack = frames => {
  let p = [0, 0, 0, 0, 0, 0]; const cols = [[], [], [], [], [], []];
  for (const f of frames) { [f[0] - (f[1] === p[1] ? p[0] + p[2] + 2 : 0), f[1] - p[1], f[2] - p[2], f[3] - p[3], f[2] - f[4] - p[2] + p[4], f[3] - f[5] - p[3] + p[5]].forEach((v, i) => cols[i].push(v)); p = f; }
  return cols.map(c => c.join(' ')).join();
};
const unpack = text => {
  const c = text.split(',').map(t => t.split(' ').map(Number)); let p = [0, 0, 0, 0, 0, 0];
  return c[0].map((x, i) => { const y = p[1] + c[1][i], w = p[2] + c[2][i], h = p[3] + c[3][i]; return p = [x + (c[1][i] ? 0 : p[0] + p[2] + 2), y, w, h, w - (c[4][i] + p[2] - p[4]), h - (c[5][i] + p[3] - p[5])]; });
};
const LATER = ['winter', 'spring', 'summer', 'fall', 'gumwood', 'people', 'pocket'];
/* the atlas as pocket.js has it, and a file for each of the others */
function atlas(A) {
  const sheets = {}, files = {};
  for (const n in A.sheets) {
    const { s, ...size } = A.sheets[n]; if (LATER.includes(n)) { sheets[n] = size; files[n + '.json'] = JSON.stringify(s).replace(/\},"/g, '},\n"') + '\n'; continue; }
    sheets[n] = { ...size, s: {} }; for (const k in s) { const f = pack(s[k].f); if (JSON.stringify(unpack(f)) !== JSON.stringify(s[k].f)) throw new Error(`the frames of ${n}'s ${k} don't come back the same`); sheets[n].s[k] = { ...s[k], f }; }
  }
  return { code: `const unpack = ${unpack};\nconst A = ${JSON.stringify({ ...A, sheets })};\nfor (const n in A.sheets) for (const k in A.sheets[n].s || {}) A.sheets[n].s[k].f = unpack(A.sheets[n].s[k].f);\nmodule.exports = A;`, files };
}
module.exports = { atlas, pack, unpack, LATER };
