#!/usr/bin/env node
/* Puts Deep Pocket's rendered sound (tools/pocket/music/out/, never committed) on the audio site, then turns it on in the game.

     node tools/pocket/push.mjs           upload what the site doesn't have, publish, wait until it's all there, set `up`, rebuild
     node tools/pocket/push.mjs --dry     say what it would do

   The files go to hubs/boards/game/<name>.<hash>.mp3 in smcmurry6-source/study-hubs-audio, as an upload branch on top of its
   `audio` commit, the way tools/audio/push.mjs does it for narration (vault/how-to/publish-recordings.md): never a pull request.
   A cloud session needs that repo attached (add_repo, push). Commit what it changes: sound/files.js, sound/list.json and the built hub. */
import { createHash } from "node:crypto"; import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { dirname, join, resolve } from "node:path"; import { fileURLToPath } from "node:url";
import { AUDIO_REPO, AUDIO_SITE } from "../audio/site.mjs";
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../.."), LIST = join(ROOT, "src/boards/pocket/sound/files.js"), OUT = join(ROOT, "tools/pocket/music/out"), DRY = process.argv.includes("--dry"), URL_ = `https://github.com/${AUDIO_REPO}`;
const die = m => { console.error(m); process.exit(1); }, run = (c, a, o = {}) => (execFileSync(c, a, { encoding: "utf8", maxBuffer: 64 << 20, ...o }) || "").trim(), attempt = (c, a) => { try { return run(c, a, { stdio: ["ignore", "pipe", "pipe"] }); } catch (e) { return null; } };

const { files } = JSON.parse(readFileSync(join(dirname(LIST), "list.json"), "utf8")), all = Object.entries(files).map(([n, [hash, bytes]]) => ({ from: join(OUT, n + ".mp3"), name: `${n}.${hash}.mp3`, hash, bytes }));
// Picture sheets are built locally, including each companion shape map.
for (const [key, { file, bytes }] of Object.entries(JSON.parse(readFileSync(join(ROOT, 'hubs/boards/content/game.json'), 'utf8')).files)) {
  if (!key.endsWith('.webp')) continue;
  const from = join(ROOT, 'hubs/boards/game', key), data = readFileSync(from);
  if (data.length !== bytes || file !== key.replace('.webp', '.' + createHash('sha256').update(data).digest('hex').slice(0, 10) + '.webp')) die('Rebuild Boards before publishing ' + key);
  all.push({ from, name: file, bytes });
}
for (const f of all) { if (!f.hash) continue; let b; try { b = readFileSync(f.from); } catch (e) { die(`${f.from} isn't there: python3 tools/pocket/music/render.py`); } if (createHash("sha1").update(b).digest("hex").slice(0, 10) !== f.hash) die(`${f.from} isn't the one sound/list.json names: render again, and commit list.json`); }
const site = () => { const t = attempt("curl", ["-fsS", "--max-time", "30", `${AUDIO_SITE}manifest.json?t=${Date.now()}`]); return t ? JSON.parse(t).files : null; }, lacks = s => all.filter(f => s[`hubs/boards/game/${f.name}`] !== f.bytes);
const there = site(); if (!there) die(`${AUDIO_SITE}manifest.json can't be read`);
const up = lacks(there); console.log(`${all.length - up.length} of ${all.length} files are on the site; ${up.length} to upload (${(up.reduce((n, f) => n + f.bytes, 0) / 2 ** 20).toFixed(1)} MB)`); if (DRY) process.exit(0);

if (up.length) {
  if (!/game\\\/|\|game/.test(attempt("curl", ["-fsS", `https://raw.githubusercontent.com/${AUDIO_REPO}/main/tools/publish.mjs`]) || "")) die(`${AUDIO_REPO}'s Publish doesn't take a game's files yet: its pull request has to merge first`);
  const branch = `upload/boards-game-${new Date().toISOString().slice(0, 16).replace(/[-:]/g, "").replace("T", "-")}`, dir = mkdtempSync(join(tmpdir(), "pocket-sound-")), g = (...a) => run("git", ["-C", dir, ...a]);
  try {
    run("git", ["clone", "-q", "--depth", "1", "--single-branch", "--branch", "audio", URL_, dir]); g("checkout", "-q", "-B", "up"); const to = join(dir, "hubs/boards/game"); mkdirSync(to, { recursive: true }); up.forEach(f => copyFileSync(f.from, join(to, f.name))); g("add", "-A");
    const who = k => attempt("git", ["-C", ROOT, "config", "user." + k]); g("-c", `user.name=${who("name") || "study hubs"}`, "-c", `user.email=${who("email") || "noreply@github.com"}`, "commit", "-q", "-m", `boards: Deep Pocket's sound, ${up.length} files`); g("push", "-q", "origin", `HEAD:refs/heads/${branch}`); console.log(`pushed ${branch}`);
  } finally { rmSync(dir, { recursive: true, force: true }); }
  if (attempt("gh", ["api", "-X", "POST", `repos/${AUDIO_REPO}/actions/workflows/publish.yml/dispatches`, "-f", "ref=main"]) === null) console.log(`Start Publish by hand: ${URL_}/actions/workflows/publish.yml`);
  let left = up; for (let i = 0; i < 60 && left.length; i++) { await new Promise(r => setTimeout(r, 15000)); left = lacks(site() || {}); }
  if (left.length) die(`after 15 minutes the site still lacks ${left.length} files: look at ${URL_}/actions, then run this again`);
}
writeFileSync(LIST, readFileSync(LIST, "utf8").replace("up: false", "up: true")); console.log(run("node", [join(ROOT, "tools/build-boards.js"), "--quiet"]).split("\n").at(-1).slice(0, 120)); console.log("The sound is on. Commit src/boards/pocket/sound/ and hubs/boards/.");
