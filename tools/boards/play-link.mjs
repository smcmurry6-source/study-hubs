// Sam's private play link (docs/boards/game/README.md): a sealed copy of the boards hub that opens on Deep Pocket, for publishing as
// that artifact's files. Nothing in it can reach the class's data: both database addresses are taken out of every script,
// and the page answers any outside request itself with nothing. Answers and the practice stay in the browser it's opened in.
// It has one thing the site doesn't: a Season button at the practice (play-switch.js), for any season, hour and weather.
// Its sound is beside its files, since the page can't reach the audio site: tools/pocket/music/render.py makes it first.
//   node tools/boards/play-link.mjs <empty dir>
import fs from 'node:fs'; import { createHash } from 'node:crypto'; import { createRequire } from 'node:module'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = process.argv[2] && path.resolve(process.argv[2]);
if (!out || out.startsWith(root + path.sep) || (fs.existsSync(out) && fs.readdirSync(out).length)) { console.error('Give an empty folder outside the repo.'); process.exit(1); }

const DB = /[a-z0-9]{20}\.supabase\.co/g, KEY = /sb_publishable_[\w-]+/g; let n = 0;
const put = (to, data) => { const f = path.join(out, to); fs.mkdirSync(path.dirname(f), { recursive: true }); if (/\.(js|css|json|html)$/.test(to)) data = String(data).replace(DB, 'play.invalid').replace(KEY, 'none'); fs.writeFileSync(f, data); n++; };
const copy = (from, to, keep = () => true) => { for (const e of fs.readdirSync(path.join(root, from), { withFileTypes: true })) { const f = `${from}/${e.name}`, t = `${to}/${e.name}`; if (e.isDirectory()) copy(f, t, keep); else if (keep(f)) put(t, fs.readFileSync(path.join(root, f))); } };

for (const d of ['content', 'game', 'img']) copy('hubs/boards/' + d, d);
copy('assets/fonts', 'assets/fonts');
for (const [name, [hash]] of Object.entries(createRequire(import.meta.url)(path.join(root, 'src/boards/pocket/sound/files.js')).files)) {
  const f = path.join(root, 'tools/pocket/music/out', name + '.mp3'), b = fs.existsSync(f) && fs.readFileSync(f); if (!b || createHash('sha1').update(b).digest('hex').slice(0, 10) !== hash) { console.error(`${name}.mp3 isn't rendered, or is another take: python3 tools/pocket/music/render.py`); process.exit(1); }
  put(`sound/${name}.${hash}.mp3`, b);
}
// what the page's bundles already hold, and what only other pages use, stays out
const held = new Set((fs.readFileSync(path.join(root, 'tools/bundle/bundles.json'), 'utf8').match(/"[\w./-]+\.(js|css)"/g) || []).map(f => f.slice(1, -1).replace(/^widget\//, '')).filter(f => !/\.bundle\./.test(f)));
copy('widget', 'widget', f => !held.has(f.slice(7)) && !/\/(sfx|vid|place|outfits)\/|\/vendor\/supabase-\d|dash|\.md$|LICENSE|\/(cram-sheet|video|guide|recap|podcast|archive|hub-art\/(review|class|eveboss|board))/.test(f));

const seal = `<script>
/* the sealed copy (tools/boards/play-link.mjs): no database, no outside requests, and it opens on the game */
{ const own = u => new URL(u, document.baseURI).origin === new URL(document.baseURI).origin, real = window.fetch.bind(window), none = () => new Response('[]', { headers: { 'content-type': 'application/json' } });
  window.fetch = (u, o) => own(u && u.url || u) ? real(u, o) : Promise.resolve(none());
  navigator.sendBeacon = () => true; window.WebSocket = class extends EventTarget { constructor() { super(); this.readyState = 3; } send() {} close() {} };
  window.DP_SOUND = new URL('./sound/', document.baseURI).href;
  if (!location.hash) location.hash = '#more/arcade/deep-pocket'; }
</script>
`;
const page = fs.readFileSync(path.join(root, 'hubs/boards/index.html'), 'utf8').replace(/<link rel="(icon|apple-touch-icon|manifest)".*\n/g, '').replace(/<meta (property="og|name="twitter).*\n/g, '').replaceAll('../../about/', '#home').replaceAll('../../', './')
  .replace('<title>Boards Hub</title>', '<title>Deep Pocket</title>\n<meta name="claude:search" content="Deep Pocket, a cozy pixel-art game inside a study hub for dental boards. Answer a board-style question each turn, play dental instruments to clear a grumpy green germ out of a gum pocket, and spend the pay on rooms for a small dental practice that follows the real seasons. Notes and a question bank sit around it.">').replace('<script>', seal + '<script>');
put('index.html', page.replace('</body>', '<script src="./switch.js"></script>\n</body>')); put('switch.js', fs.readFileSync(path.join(root, 'tools/boards/play-switch.js')));
if (!fs.readFileSync(path.join(out, 'index.html'), 'utf8').includes('./switch.js')) { console.error('the season switch found no place in the page'); process.exit(1); }
const left = fs.readdirSync(out, { recursive: true }).filter(f => /\.(js|html|json|css)$/.test(f) && /supabase\.co\b/.test(fs.readFileSync(path.join(out, f), 'utf8').replace(/https:\/\/supabase\.com\S*/g, '')));
if (left.length) { console.error('still names the database: ' + left.join(', ')); process.exit(1); }
console.log(`✓ ${n} files in ${out}`);
