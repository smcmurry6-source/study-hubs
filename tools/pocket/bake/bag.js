/* The supply bag's frames (bag.glsl), shut to wide open: shut, squashed as it lands, the clasp sprung, and five of it opening. */
const job = { name: 'bag', src: ['bag.glsl'], w: 168, h: 172, ox: 84, oy: 106, yaw: .34, pitch: .42, step: .7,
  frames: [[0, 0, 0, 0], [0, 0, 1, 0], [0, 1, -.35, 0], [.22, 1, -.5, 0], [.55, 1, -.2, .45], [.9, 1, .25, .95], [1, 1, .1, 1.08], [1, 1, 0, 1]] };
module.exports = job;
if (require.main === module) require('./bake.js')([job]);
