// Where the top of Timmy's head is in every one of his pictures, and the back cusp somebody sits on: node heads.js, after changing a pose of his in frames.js. Writes src/boards/pocket/world/heads.js.
// It's the same sum timmy.glsl does to the body (model0): squash, lean, how high he is; then main.glsl's camera.
'use strict';
const F = require('./frames.js'), fs = require('node:fs'), path = require('node:path'), yaw = -.5, pitch = .2, cy = Math.cos(pitch), sy = Math.sin(pitch), ca = Math.cos(yaw), sa = Math.sin(yaw);
const seen = ([x, y, z]) => { const f = [sa * cy, sy, ca * cy], r = [ca, 0, -sa], up = [f[1] * r[2] - f[2] * r[1], f[2] * r[0] - f[0] * r[2], f[0] * r[1] - f[1] * r[0]], dot = v => v[0] * x + v[1] * y + v[2] * z; return [dot(r), dot(up), dot(f)]; };
const at = (P, q) => { const sq = P[0], a = P[1], x = q[0] * (1 + sq * .14), z = q[2] * (1 + sq * .14), y = 29 + q[1] * (1 - sq * .22), c = Math.cos(a), s = Math.sin(a); return seen([c * x - s * y, s * x + c * y + P[16], z]).map(v => Math.round(v)); };
const out = {}; for (const k of ['timA', 'timB', 'timC']) for (const n in F[k]) out[n] = F[k][n].map(P => [...at(P, [4, 19.5, 0]), ...at(P, [-15.5, 18.5, 5]).slice(0, 2), Math.round(P[1] * 100)]);
fs.writeFileSync(path.join(__dirname, '../../../src/boards/pocket/world/heads.js'), `/* Built by tools/pocket/bake/heads.js: in each of Timmy's pictures, from his feet: the top of his head [x, y, how near], the back of it where somebody sits [x, y], and how far he leans, in hundredths. */\n'use strict';\nmodule.exports = ${JSON.stringify(out)};\n`);
