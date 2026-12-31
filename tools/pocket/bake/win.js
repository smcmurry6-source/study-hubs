// the end of a night (win.glsl): node win.js [part of a name] && python3 win.py
const J = [], PLACES = ['gumwood', 'enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair', 'finale'], s = (name, def, o) => J.push({ name, def: '#define ' + def, src: ['win.glsl'], yaw: 0, pitch: .2, near: 220, step: .6, neps: .5, aos: .6, z0: -100, z1: 100, frames: [[0]], ...o });
PLACES.forEach((id, i) => { const W = '\n#define WHO ' + i; s('w_pod' + i, 'PODIUM' + W, { w: 124, h: 68, ox: 62, oy: 52 }); s('w_st' + i, 'STAND' + W, { w: 48, h: 40, ox: 24, oy: 30 }); s('w_fr' + i, 'FRAME' + W + '\n#define ZOOM 2.', { w: 272, h: 216, ox: 136, oy: 108, pitch: 0, near: 4000, neps: .3 }); });
s('w_tooth', 'TOOTH', { w: 24, h: 26, ox: 12, oy: 14, pitch: .05, frames: [[0], [1]] });
require('./bake.js')(J.filter(j => !process.argv[2] || process.argv.slice(2).some(w => j.name.includes(w)))).catch(e => { console.error(e.message); process.exit(1); });
