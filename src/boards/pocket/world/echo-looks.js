/* What Echo Caverns' germs look like, by id (looks.js says what each line is). In the region's own script, which puts them with the rest.
   hides: how it looks isn't how much of it is left, but what the rules say of it (rules/habits.js wear): whether the Echo is lit, whether the Nerve is glowing. Old Wisdom has no such thing, so his is always 0:
   what's behind his face is drawn by the place, by how much of him is left (web, world/echo.js) */
'use strict';
const { swap, colors, worn } = require('./looks.js'), CRACK = { voice: 'crack', map: worn('crack'), goo: colors(['#fffcf4', '#e2d3c6', '#ffbb4d', '#a894a5']), glow: [1.3, 1.1, .8], chips: colors(['#f8f0e8', '#e2d3c6', '#ffd977']) };
module.exports = {
  echo: { voice: 'echo', heard: ['faded', 'shown'], sheet: 'echo', small: 'echoling', k: .92, w: .66, hides: 1, map: worn('echo'), goo: colors(['#bfe6f3', '#8fc9e4', '#ffffff', '#3f73a8']), glow: [.7, 1, 1.5], face: [-4, 56, 64], reach: 50, plates: [.62, .85], moves: { ping: 'pinging', ring: 'ringing', boom: 'booming' } },
  crack: { ...CRACK, sheet: 'crack', small: 'crackling', k: .66, w: .72, face: [-4, 40, 66], reach: 54, plates: [.75, .6], moves: { split: 'parting', snap: 'snapping', chip: 'chipping' } },
  half: { ...CRACK, sheet: 'crackh', small: 'crackling', k: .54, w: .46, face: [-8, 32, 46], reach: 42, plates: [.4, .5], moves: { snap: 'snapping', chip: 'chipping' } },
  bats: { voice: 'bats', sheet: 'bats', small: 'batling', k: .86, w: .84, map: worn('bats'), goo: colors(['#a873a3', '#83508c', '#eccbd4', '#43205c']), glow: [1.1, .8, 1.3], face: [-6, 42, 78], reach: 58, plates: [.8, .75], moves: { flit: 'fluttering', swarm: 'sneezing', swoop: 'swooping' } },
  nerve: { voice: 'nerve', heard: ['spent', 'charged'], sheet: 'nerve', small: 'nerveling', k: 1.06, w: .8, hides: 1, map: swap(90, 110, 88), goo: colors(['#ffe883', '#f7cf5c', '#ffffff', '#94e2f8']), glow: [1.5, 1.3, .7], face: [2, 72, 66], reach: 62, plates: [.85, 1], moves: { coil: 'coiling', arc: 'arcing', surge: 'surging' } },
  wisdom: { voice: 'wisdom', sheet: 'wisdom', small: 'wisling', k: 1.12, w: 1.1, hides: 1, web: 1, map: swap(107, 24, 41), goo: colors(['#d2c0ae', '#b59e94', '#fbf5e6', '#e88e8f']), glow: [1.3, 1.1, .8], face: [-28, 58, 96], reach: 84, plates: [1, .95], chips: colors(['#d2c0ae', '#b59e94', '#fbf5e6']), moves: { yawn: 'yawning', roll: 'rollover', press: 'pressing', riddle: 'riddling' } },
  drysocket: { voice: 'wisdom', heard: ['grow', 'heal'], sheet: 'drysocket', small: 'socketling', k: 1, w: 1.08, hides: 1, map: swap(57, 30, 20), goo: colors(['#efe3c4', '#c0a883', '#fffaf0', '#a0566a']), glow: [1.2, 1, .9], face: [-6, 56, 90], reach: 74, plates: [1.05, .85], moves: { draft: 'howl', splinter: 'bite', throb: 'slam' } },
};
