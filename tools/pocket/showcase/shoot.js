const {
  run,
  src,
  regions
} = require('./camera'), fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2]),
  fps = 12;
regions.forEach(s => require(src + s));
const end = require(src + 'world/ending'),
  films = {
    opening: require(src + 'data/opening'),
    ...Object.fromEntries(Object.keys(require(src + 'data/patients')).map(id => [id, end(id).beats])),
    ...Object.fromEntries(['finale', 'every'].flatMap(end).map(f => [f.id, f.beats]))
  };
// Render only the story beats used in the edit. The street before graduation is beat -1.
const clips = new Set(require('child_process').execFileSync('python', ['-c',
  'from cut import shots;print(" ".join(s[2] for s in shots))'
], {
  cwd: __dirname,
  encoding: 'utf8'
}).trim().split(' '));
const takes = Object.fromEntries(Object.entries(films).map(([id, beats]) => [id, [-1, ...beats.keys()].filter(i => clips.has(
  id + i))]));
fs.mkdirSync(dir, {
  recursive: true
});
fs.writeFileSync(dir + '/beats.json', JSON.stringify(films));
const frame = (id, i) => dir + '/' + id + '_' + i + '.jpg';
async function take(p, id, seconds, draw) {
  const n = Math.ceil(seconds * fps);
  if (fs.existsSync(frame(id, n - 1))) return;
  console.log(id, n, new Date().toISOString());
  for (let j = 0; j < n; j++) fs.writeFileSync(frame(id, j), Buffer.from(await p.evaluate(draw, j), 'base64'));
}
run(async p => {
  if (process.argv[3]) return require('./action')(p, take, dir, process.argv.slice(3));
  for (let [id, beats] of Object.entries(takes))
    for (let i of beats) {
      await p.evaluate(([id, i]) => {
        window.when.hour = id === 'home4' ? 14 : 20;
        roll(id, i);
        step(clock += 1);
        read()
      }, [id, i]);
      await take(p, id + i, i < 0 ? 9 : films[id][i].ms / 1000, async j => {
        await tick(1000 / 12);
        return read()
      });
    }
});
