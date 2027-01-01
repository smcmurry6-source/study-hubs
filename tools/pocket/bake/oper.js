// the going-down page's operatory (oper.glsl): node oper.js [names] && python3 oper.py
const J = {}, s = (name, def, o) => { J[name] = { name, def: '#define ' + def, src: ['oper.glsl'], yaw: 0, pitch: .08, near: 260, step: .7, neps: .6, aos: .6, z0: -120, z1: 120, frames: [[0]], ...o }; };
s('o_room', 'ROOM', { w: 640, h: 340, ox: 320, oy: 280 });
s('o_lamp', 'LAMPO', { w: 176, h: 150, ox: 82, oy: 116, pitch: .1, frames: [[0, 0], [0, 1], [-.5, 0], [-.25, 0], [.25, 0], [.5, 0], [.8, 0]] });
s('o_tray', 'TRAY', { w: 256, h: 62, ox: 128, oy: 30, pitch: .34 });
/* calm, a blink, glad, worried */
const POSE = [[0, .1], [0, .1, 1], [0, 1, 0, 0, 0, -.05], [0, -.8, 0, .4, -.4, .04]];
['gumwood', 'enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair', 'finale'].forEach((id, i) => s('o_' + id, 'SEAT\n#define WHO ' + i + '\n#define model under' + (i === 7 ? '\n#define SMALL' : ''), { src: ['cast.glsl', 'oper.glsl'], w: 152, h: 140, ox: 76, oy: 78, yaw: -.1, pitch: .06, frames: POSE }));
/* Timmy finds the switch (frames.js's order): a hand up to it, the click with his eyes shut, how it feels, and holding on to himself. His teal is left as it is baked, so the page can put his kit's color there */
const T = o => { const d = { sq: 0, lean: 0, l: 0, r: 0, hr: [21, 19, 12], ta: -.35, tool: -1, hl: [-20, 17, 9], face: 0, blink: 0, sc: 0, tilt: 0, y: 0, look: 1.5, ...o }; return [d.sq, d.lean, d.l, d.r, ...d.hr, d.ta, d.tool, ...d.hl, d.face, d.blink, d.sc, d.tilt, d.y, d.look]; };
s('o_tim', 'TIM', { src: ['timmy.glsl'], w: 100, h: 84, ox: 56, oy: 76, yaw: -.5, pitch: .2, near: 200, step: .85, neps: .7, aos: .7, z0: -100, z1: 100, frames: [T({ hr: [19, 32, 15], sc: 1 }), T({ hr: [11, 43, 18], sc: 1.8 }), T({ hr: [11, 42, 18], sq: .16, blink: 1, sc: 2.4 }), T({ hr: [22, 36, 11], hl: [-22, 34, 9], sq: -.16, y: 3, face: 1, sc: 3.2 }), T({ hr: [9, 22, 18], hl: [-6, 21, 18], sq: .3, blink: 1, sc: 4 })] });
module.exports = J;
if (require.main === module) { const want = process.argv.slice(2); require('./bake.js')(Object.values(J).filter(j => !want.length || want.some(w => j.name.startsWith('o_' + w)))).catch(e => { console.error(e.message); process.exit(1); }); }
