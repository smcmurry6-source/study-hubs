const fs = require('fs'),
  path = require('path'),
  {
    chromium
  } = require('playwright'),
  guard = require('../../ci/no-leaks');
const root = path.resolve(__dirname, '../../..'),
  src = root + '/src/boards/pocket/',
  assets = root + '/hubs/boards/game/';
const regions = fs.readdirSync(src + 'regions').filter(f => /^[a-z]+\.js$/.test(f)).map(f => 'regions/' + f);
const files = {};
// Load the same CommonJS modules as the game without rewriting the hub bundle.
function add(id) {
  if (id in files) return;
  let c = fs.readFileSync(src + id, 'utf8');
  if (id.endsWith('.json')) c = 'module.exports=' + c;
  // Offline camera clock. Draw once per recorded frame, even on a busy GPU.
  // Leave the last street clean for the current Crown Harbor title in post.
  if (id === 'world/every-film.js') c = c.replace('name(ease(END + .5, END + 1, t), 247);', '');
  if (id === 'world/index.js') c = c.replace('if (!canDraw(now - drawn, cpu, w.E.simple, left, w.E.cost))',
    'if (window.skip)').replace('raf = requestAnimationFrame(frame);', '').replace(
    'raf = requestAnimationFrame(t => { last = t; frame(t); });', 'window.step=frame;window.state=w;');
  if (id === 'world/index.js' && !c.includes('window.step=frame')) throw Error('Update camera clock for changed engine');
  if (id === 'world/every-film.js' && c.includes('name(ease(')) throw Error('Check title in closing shot');
  files[id] = c.replace(/require\(['"]([^'"]+)['"]\)/g, (_, f) => 'require(' + JSON.stringify(path.join(path.dirname(id),
    f)) + ')');
  for (let m of files[id].matchAll(/require\("([^"]+)"\)/g)) add(m[1]);
}
for (let n of [...regions, 'world/index.js', 'world/film.js', 'world/ending.js', 'data/town.js', 'data/germs.js']) add(n);
async function run(job) {
  const b = await guard.launch(chromium, {
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--use-gl=angle', '--use-angle=' + (process.env.GL || 'swiftshader'), '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist'
    ]
  });
  try {
    const ctx = await b.newContext({
      viewport: {
        width: 640,
        height: 360
      },
      serviceWorkers: 'block'
    });
    await guard(ctx);
    await ctx.route('**/*', r => {
      const n = path.basename(new URL(r.request().url()).pathname);
      return !n ? r.fulfill({
        contentType: 'text/html',
        body: '<body style="margin:0"><canvas></canvas></body>'
      }) : r.fulfill({
        path: assets + n
      })
    });
    const p = await ctx.newPage();
    p.on('pageerror', e => console.error(e.stack));
    await p.goto('http://127.0.0.1/');
    await p.evaluate(async ({
      files,
      regions
    }) => {
      let seed = 814;
      Math.random = () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296);
      const cache = {},
        get = window.get = id => {
          if (!cache[id]) {
            cache[id] = {
              exports: {}
            };
            new Function('module', 'require', files[id] + '\n//# sourceURL=' + id)(cache[id], get)
          }
          return cache[id].exports
        };
      regions.forEach(get);
      const canvas = window.cv = document.querySelector('canvas'),
        url = n => '/' + n;
      url.sheet = (i, n) => i.src = url(n);
      window.when = {
        day: '2027-04-22',
        hour: 20,
        weather: {
          rain: 0,
          snow: 0,
          fog: 0
        }
      };
      const W = window.W = await get('world/index.js')({
        root: document.body,
        canvas,
        url,
        when: () => when,
        simple: false
      });
      if (W.simple) throw Error('WebGL missing');
      const film = get('world/film.js'),
        end = get('world/ending.js');
      await Promise.all([W.sheet('opening', film.SHEET), W.rooms(), W.people(), W.decor(), W.season(), ...regions
        .map(r => W.region(r.slice(8, -3)))
      ]);
      W.showRooms({
        op: 1,
        wait: 1,
        steri: 1,
        xray: 1,
        pharmacy: 1
      }, {
        waiting: []
      });
      window.clock = 0;
      window.tick = async (dt, skip = false) => {
        window.skip = skip;
        step(window.clock += dt);
        await Promise.resolve()
      };
      window.roll = (id, i, t = 0) => {
        let reel = id === 'opening' ? null : ['finale', 'every'].flatMap(end).find(x => x.id === id) || end(id);
        const f = W.film(w => film.film(w, reel && {
          ...reel,
          has: () => true
        }));
        f.at(i, t);
        return f;
      };
      window.read = () => cv.toDataURL('image/jpeg', .97).split(',')[1];
    }, {
      files,
      regions
    });
    await job(p);
  } finally {
    await b.close()
  }
}
module.exports = {
  run,
  src,
  regions
};
