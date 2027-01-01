// A recording of how a region's story ends (world/ending.js), of the opening, or of one of the finale's films (home1 to home5), with its sound, to send someone. Kept out of the repo: give a path outside it.
//   node tools/pocket/reel.js <out.mp4> [--region gumwood|opening|home1] [--beats 12-15] [--size phone|laptop] [--day 2027-04-22] [--fps 15]
// It plays twice. Once as it is, for the sound and the second each beat began; then again with the clock stopped, a picture at a time, so nothing in it stutters however slow this machine is.
// The sound has to be there first: python3 tools/pocket/music/render.py, or, if nothing in it changed, the files the audio site has, into tools/pocket/music/out/ (tools/pocket/sounds.mjs).
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { execFileSync } = require('node:child_process'), { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const root = path.resolve(__dirname, '../..'), src = path.join(root, 'src/boards/pocket/'), guard = require(path.join(root, 'tools/ci/no-leaks.js')), { LESSONS } = require(src + 'data/lessons.js');
const args = process.argv.slice(2), flag = (k, d) => { const i = args.indexOf(k); return i < 0 ? d : args.splice(i, 2)[1]; }, region = flag('--region', 'gumwood'), size = flag('--size', 'phone'), day = flag('--day', '2027-04-22'), fps = +flag('--fps', 15), some = flag('--beats', ''), out = args[0] && path.resolve(args[0]);
if (!out || out.startsWith(root + path.sep)) { console.error('Give a file outside the repo, like /tmp/ending.mp4'); process.exit(1); }
const { files } = JSON.parse(fs.readFileSync(src + 'sound/list.json', 'utf8')), OUT = path.join(root, 'tools/pocket/music/out/'), gone = Object.keys(files).filter(n => !fs.existsSync(OUT + n + '.mp3')); if (gone.length) { console.error(`${gone.length} sounds aren't in ${OUT}`); process.exit(1); }
for (const f of fs.readdirSync(src + 'regions')) if (/^[a-z]+\.js$/.test(f)) require(src + 'regions/' + f);      // each brings its own film
const start = region === 'opening', finale = ['finale', 'every'].flatMap(require(src + 'world/ending.js')), part = finale.findIndex(f => f.id === region), beats = start ? require(src + 'data/opening.js') : (finale[part] || require(src + 'world/ending.js')(region)).beats, [first, final] = some ? some.split('-').map(Number) : [0, beats.length - 1], cuts = beats.map((b, i) => i).filter(i => !i || beats[i].s !== beats[i - 1].s), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-')), before = Object.keys(require(src + 'data/patients.js')), done = part < 0 ? before.slice(0, before.indexOf(region) + 1) : before, told = done.flatMap(r => [1, 2, 3].flatMap(k => ['before', 'after'].map(w => [`told:${r}:${k}:${w}`, 1]))).slice(0, part < 0 ? -1 : undefined);      // the regions before it are over with
/* some days ago, as the save writes a day: what comes after the last night counts them */
const AGO = require(src + 'rules/memory.js').first(Date.now()) + 5;
/* the opening is somebody's who has nothing yet, but has said yes to the music */
const save = () => start ? { v: 4, born: { t: 0 }, last: { sound: { at: Date.UTC(2026, 11, 24), v: true } } } : ({ v: 4, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 9, wins: 6 } }, bought: { 'steri:1': 200, 'xray:1': 450, 'pharmacy:1': 600 }, last: { sound: { at: Date.UTC(2026, 11, 24), v: true } }, clinic: { rooms: {} },
  best: { level: 6, open: 36, ...Object.fromEntries(done.flatMap(r => [['story:' + r, 3], ['flowers:' + r, 9], ['wrap:' + r, 1]])), ...Object.fromEntries(['winter', 'spring', 'summer', 'fall'].map(s => ['season:' + s, 9999])), ...Object.fromEntries(told), ...(part > 0 && { home1: 1, mat: 1, wait1: 1 }), ...(part > 1 && { home2: 1, seat: 1, last: 1 }), ...(part > 2 && { home3: AGO }), ...(part > 3 && { home4: AGO, polite: AGO, steps: AGO, lamps: AGO }), ...Object.fromEntries(Object.keys(LESSONS).map(k => ['seen:' + k, 1])) } });
/* the finale's first two begin on the way down, and so does the fifth; the third and fourth as soon as the practice opens */
const BEGIN = start ? '#dp-new' : part < 0 || part === 2 || part === 3 ? '#dp-continue' : '#dp-tonight', [width, height] = size === 'laptop' ? [1366, 768] : [390, 844];

async function open(b, loud) {
  const ctx = await b.newContext({ viewport: loud ? { width: 320, height: 300 } : { width, height }, deviceScaleFactor: loud || size === 'laptop' ? 1 : 2, serviceWorkers: 'block' }); await guard(ctx); await ctx.routeWebSocket(/.*/, ws => ws.close());
  await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.hostname !== '127.0.0.1') return r.fulfill({ json: [] }); const f = u.pathname.startsWith('/sounds/') ? OUT + path.basename(u.pathname).replace(/\.[0-9a-f]{10}(?=\.mp3$)/, '') : path.join(root, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : ''); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.fulfill({ status: 404 }); });
  const p = await ctx.newPage(); p.on('pageerror', e => { process.exitCode = 1; console.error(e.message); }); if (!loud) await p.clock.install();
  await p.addInitScript(([s, when, loud]) => {
    window.DP_WHEN = when; window.DP_SOUND = '/sounds/'; localStorage.setItem('sh_pref_celebrate', 'off'); localStorage.setItem('sh_pref_pet', 'off'); localStorage.setItem('boards-pocket-tips', '0'); localStorage.setItem('boards-pocket-v1', JSON.stringify(s));
    let made; Object.defineProperty(window, 'BoardsPocket', { get: () => made && ((r, e, u) => window.game = made(r, e, u)), set: f => { made = f; } }); if (!loud) return;
    const to = AudioNode.prototype.connect; window.tapes = new Map(); AudioNode.prototype.connect = function (d, ...a) { if (d instanceof AudioDestinationNode) { let m = window.tapes.get(this.context); if (!m) window.tapes.set(this.context, m = this.context.createMediaStreamDestination()); to.call(this, m); } return to.call(this, d, ...a); };
  }, [save(), { day, hour: 11, weather: { rain: 0, snow: 0, fog: 0 } }, loud]);
  await p.goto('http://127.0.0.1/hubs/boards/#harbor/play'); if (BEGIN === '#dp-tonight') { await p.waitForSelector('#dp-continue', { timeout: 60000 }); await p.click('#dp-continue'); } await p.waitForSelector(BEGIN, { timeout: 60000 }); return { ctx, p };
}
/* as it is, for its sound: when each beat began, in seconds since the tape did */
async function listen(b) {
  const { ctx, p } = await open(b, true); await p.click(BEGIN); await p.waitForFunction(() => window.tapes.size);
  const { starts, tape } = await p.evaluate(async ([n, first]) => {
    const rec = new MediaRecorder([...window.tapes.values()].pop().stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 192000 }), bits = [], starts = []; rec.ondataavailable = e => bits.push(e.data); const began = new Promise(r => { rec.onstart = () => r(performance.now()); }); rec.start(); const zero = await began, I = window.game.intro; while (I.on !== 'film' || !I.film) await new Promise(r => setTimeout(r, 10)); /* only some of it: from three beats before, so the song is well under way */ while (I.beat < first - 3) I.key('arrowright');
    while (I.on === 'film' || starts.length < n) { if (I.on === 'film' && document.querySelector('#dp-line') && document.querySelector('#dp-said').textContent && I.film && starts[I.beat] === undefined) starts[I.beat] = (performance.now() - zero) / 1000; await new Promise(r => setTimeout(r, 10)); }
    const end = (performance.now() - zero) / 1000; starts.push(end); await new Promise(r => setTimeout(r, 1500)); await new Promise(r => { rec.onstop = r; rec.stop(); }); const f = new FileReader(); await new Promise(r => { f.onload = r; f.readAsDataURL(new Blob(bits)); }); return { starts, tape: f.result.split(',')[1] };
  }, [beats.length, first]); /* a beat that was over before the tape ran, or was skipped, began that long before the next */ for (let i = beats.length - 1; i >= 0; i--) if (starts[i] == null) starts[i] = Math.max(0, starts[i + 1] - beats[i].ms / 1000);
  fs.writeFileSync(path.join(dir, 'sound.webm'), Buffer.from(tape, 'base64')); await ctx.close(); return starts;
}
/* one scene, a picture at a time. (The sound is on here too, so the button for it is right) */
async function draw(b, from, to) {
  const { ctx, p } = await open(b, false), n = {}; await p.waitForTimeout(1500); await p.clock.pauseAt(await p.evaluate(() => Date.now()) + 1000); await p.click(BEGIN);
  /* the drawing is on its way when the clock stops: wait for it, or the picture is an older one */ const step = async ms => { await p.clock.runFor(ms); await p.evaluate(() => { const g = document.querySelector('.dp-game canvas').getContext('webgl2'); if (g) g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); }); }, beat = () => p.evaluate(() => { const I = window.game.intro; return I.on === 'film' && I.film && document.querySelector('#dp-said').textContent ? I.beat : -1; });
  for (let i = 0; i < 600 && await beat() < 0; i++) { await step(20); await p.waitForTimeout(20); } /* from the end of the scene before, so the cut is the one a player sees */ while (await beat() < from - 1) await p.evaluate(() => window.game.intro.key('arrowright')); while (await beat() < from) await step(1000 / 60);
  /* the game skips a picture while the last one is still being drawn, so the first that counts is once this scene has been drawn, with the fade held at its start until then */
  await p.evaluate(() => { const f = window.game.intro.film, d = f.draw; f.draw = x => { window.drew = (window.drew || 0) + 1; return d.call(f, x); }; document.getAnimations().forEach(a => { a.pause(); a.currentTime = a.mine = 0; }); });
  for (let i = 0; i < 60 && !(await p.evaluate(() => window.drew > 2)); i++) { await step(4); await p.waitForTimeout(25); } for (let i = 0; i < 3; i++) { await p.waitForTimeout(100); await p.screenshot(); }
  /* on to a moment of the beat, and then until it has been drawn: a few thousandths of a second more, taken off the next */
  let at = 0, of = -1; const on = async (i, to) => { if (of !== i) { at = 0; of = i; } const was = await p.evaluate(() => window.drew); if (to > at) { await step(to - at); at = to; } for (let k = 0; k < 40 && await p.evaluate(() => window.drew) === was; k++) { await p.waitForTimeout(8); await step(3); at += 3; } };
  for (let i; (i = await beat()) >= from && i < to;) {
    n[i] = (n[i] || 0) + 1; await p.evaluate(ms => document.getAnimations().forEach(a => { if (a.playState !== 'finished') { a.pause(); a.currentTime = (a.mine = a.mine === undefined ? 0 : a.mine + ms); } }), 1000 / fps);
    await on(i, Math.round(1000 / fps * n[i])); if (await beat() !== i) { n[i]--; continue; } await p.screenshot({ path: path.join(dir, `${i}-${n[i]}.jpg`), type: 'jpeg', quality: 94, animations: 'allow' });
  }
  await ctx.close(); return n;
}
(async () => {
  const b = await guard.launch(chromium, { executablePath: process.env.CHROMIUM_PATH, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const starts = await listen(b), n = {}; console.log('the sound: ' + starts.map(s => s.toFixed(1)).join(' ')); const jobs = cuts.map((c, i) => [c, cuts[i + 1] || beats.length]).filter(([a, z]) => z > first && a <= final), line = async () => { while (jobs.length) { const [a, z] = jobs.shift(); Object.assign(n, await draw(b, a, z)); } }; await Promise.all([line(), line(), line()]); console.log('the pictures: ' + JSON.stringify(n));
    const list = []; for (let f = 0; f / fps < starts[final + 1] - starts[first]; f++) { const t = starts[first] + f / fps, i = Math.min(final, starts.findLastIndex(s => s <= t + 1e-6)); list.push(`file '${path.join(dir, `${i}-${Math.max(i ? 1 : 2 /* the very first still has the page before it */, Math.min(n[i], Math.round((t - starts[i]) * fps) + 1))}.jpg`)}'\nduration ${(1 / fps).toFixed(5)}`); }
    fs.writeFileSync(path.join(dir, 'list.txt'), list.join('\n')); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'), '-ss', String(starts[first]), '-i', path.join(dir, 'sound.webm'), '-vf', `fps=${fps * 2},format=yuv420p`, '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out]);
    console.log(`✓ ${out}, ${(fs.statSync(out).size / 2 ** 20).toFixed(1)} MB, ${(starts[final + 1] - starts[first]).toFixed(1)} s`);
  } finally { await b.close(); fs.rmSync(dir, { recursive: true, force: true }); }
})().catch(e => { console.error(e); process.exit(1); });
