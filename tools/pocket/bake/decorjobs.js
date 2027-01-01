/* The jobs for decor/<set>.glsl, a job for each thing in src/boards/pocket/data/decor.js: the same camera as the rooms. P[0] is the frame of what moves, P[1] 1 for its back.
   Each stands on its own foot, the middle of the squares it takes, facing +z; what hangs faces +x and is modeled in WQ's frame, x to the right, y up, z off the wall */
const D = require('../../../src/boards/pocket/data/decor.js'), J = {};
for (const set in D) for (const [id, , , on, w, d, , o = {}] of D[set].things) {
  const n = o.move ? o.move[0] : 1, frames = []; for (let b = 0; b <= (o.back ? 1 : 0); b++) for (let i = 0; i < n; i++) frames.push([i, b]);
  J['d_' + id] = { name: 'd_' + id, src: ['clinic.glsl', 'decor/kit.glsl', `decor/${set}.glsl`], def: '#define D_' + id, w: 96, h: 84, ox: 48, oy: on === 'r' ? 42 : 58, yaw: Math.PI / 4, pitch: Math.PI / 6, near: 90, z0: -70, z1: 70, step: .75, neps: .6, aos: .5, frames };
}
module.exports = J;
if (require.main === module) { const want = process.argv[2] ? process.argv[2].split(',') : Object.keys(J), list = want.flatMap(k => D[k] ? D[k].things.map(t => 'd_' + t[0]) : [k.replace(/^(d_)?/, 'd_')]); const bake = require('./bake.js'); Promise.all([0, 1, 2, 3].map(i => list.filter((_, j) => j % 4 === i)).filter(l => l.length).map(l => bake(l.map(k => J[k])))).catch(e => { console.error(e.message); process.exit(1); }); }
