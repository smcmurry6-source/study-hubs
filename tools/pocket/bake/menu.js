// the menu for going down (menu.glsl): node menu.js [part of a name] && python3 menu.py [look dir]
const J = [], s = (n, o) => J.push({ name: 'm_' + n.toLowerCase(), def: `#define ${n}\n#define ZOOM 2.`, src: ['menu.glsl'], yaw: 0, pitch: 0, near: 4000, step: .6, neps: .3, aos: .6, z0: -100, z1: 100, frames: [[0]], ...o });
for (const n of ['CHART', 'TRAY']) s(n, { w: 272, h: 216, ox: 136, oy: 108 });
s('CLIP', { w: 104, h: 52, ox: 52, oy: 28 }); for (const n of ['NOTE', 'PROBE', 'LAMP']) s(n, { w: 64, h: 64, ox: 32, oy: 32, pitch: n === 'LAMP' ? .12 : 0 });
require('./bake.js')(J.filter(j => !process.argv[2] || process.argv.slice(2).some(w => j.name.includes(w)))).catch(e => { console.error(e.message); process.exit(1); });
