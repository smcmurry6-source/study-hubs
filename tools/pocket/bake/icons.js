/* The jobs for the small pictures (icons.glsl), and their order on the sheet: every instrument, every charm, then the stops. The nine Timmy
   holds are his own tools (timmy.glsl).     node icons.js && python3 icons.py */
const path = require('path'), src = path.join(__dirname, '../../../src/boards/pocket/data/');
const ins = Object.keys(require(src + 'instruments.js').DEF), cha = Object.keys(require(src + 'charms.js')), STOPS = ['germ', 'tough', 'camp', 'peddler', 'encounter', 'boss'];
const HELD = ['scaler', 'drill', 'dam', 'lido', 'abx', 'mirror', 'beam', 'loupes', 'razor'], names = [...ins, ...cha, ...STOPS], cut = [12, 24, 36, 48, 60, 75, 87, 100, names.length];
/* long thin ones lean, so they fill their square */
const LEAN = new Set('curette sickle ultrasonic explorer probe polisher hoe roundbur diamond finishing highspeed handfile rotary implant slow carbide articaine gel floss toothbrush etch composite kazoo bentprobe golden quiet'.split(' '));
const jobs = cut.map((to, k) => { const from = k ? cut[k - 1] : 0, ids = names.slice(from, to).filter(n => !HELD.includes(n)); return { name: 'icons' + k, src: ['icons.glsl'], def: '#define PART ' + k, w: 64, h: 64, ox: 32, oy: 32, yaw: .3, pitch: .16, ids, frames: ids.map(n => [names.indexOf(n), LEAN.has(n) ? -.55 : 0]) }; });
module.exports = { jobs, names, HELD, STOPS };
if (require.main === module) {
  require('fs').writeFileSync(path.join(__dirname, 'out/icons.names.json'), JSON.stringify({ names, held: HELD, jobs: jobs.map(j => [j.name, j.ids]) }));
  const only = process.argv[2]; require('./bake.js')([require('./full.js').tools, ...jobs].filter(j => !only || only.split(',').includes(j.name)));
}
