// the lamp page's lanterns (lamps.glsl): node lamps.js && python3 lamps.py
require('./bake.js')([{ name: 'lamps', src: ['lamps.glsl'], w: 60, h: 84, ox: 29, oy: 49, yaw: .12, pitch: .16, near: 200, step: .75, neps: .6, aos: .6, z0: -60, z1: 60, frames: [[0], [1]] }]).catch(e => { console.error(e.message); process.exit(1); });
