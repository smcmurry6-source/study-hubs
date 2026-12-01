#!/usr/bin/env node
/* Publish a hub's recordings to the audio site (vault/how-to/publish-recordings.md; tools/audio/site.mjs says where).

   After tools/narrate.py (or tools/podcast/produce.py) has written a hub's recordings to its gitignored hubs/<hub>/audio/
   (<key>.mp3 with <key>.words.json beside it; Timmy Time is timmy-time.mp3), this:

     1. checks each one: its words file was made from that very mp3, and it was spoken from today's text (a stale one is
        refused: it would never be offered);
     2. skips those content/audio.json already names (the same mp3, by its hash);
     3. clones the audio repo's `audio` branch, adds the new ones as hubs/<hub>/audio/<key>.<hash>.mp3 (+ .words.json),
        and pushes an upload branch: this session's claude/... branch name, or upload/<hub>-<time>; the recordings they
        replace stay on the site until the pull request that names the new ones has merged (and two weeks more);
     4. starts the audio repo's Publish workflow (gh api), and with --wait waits for it and checks the files are live;
     5. writes content/audio.json and runs the content build, so notes.json's rec offers them.

   Then commit content/audio.json and the rebuilt content with the text in one pull request (never the mp3s).

   node tools/audio/push.mjs <hub> [--only <key>,<key>] [--wait] [--dry] [--force] [--branch <name>]
   node tools/audio/push.mjs <hub> --drop <key>,<key>     take recordings out of the manifest (off the site 2 weeks after it merges)

   key: <lecture>-full, <lecture>-plain, <lecture>-hy, guide or timmy-time. --force pushes a recording that wasn't spoken
   from today's text (never needed for the site: the build won't offer it). */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync, readdirSync, statSync, mkdirSync, copyFileSync, rmSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { AUDIO_REPO, AUDIO_SITE, KEY, textHash } from "./site.mjs";
import { guideSpoken } from "../hub-next/guide.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const has = (k) => args.includes(k);
const hub = args[0];
const die = (m) => { console.error(m); process.exit(1); };
if (!hub || hub.startsWith("-")) die("usage: node tools/audio/push.mjs <hub> [--only <key>,...] [--wait] [--dry] [--force] [--branch <name>] | --drop <key>,...");
const CONTENT = join(ROOT, "hubs", hub, "content"), LOCAL = join(ROOT, "hubs", hub, "audio"), MANP = join(CONTENT, "audio.json");
if (!existsSync(join(CONTENT, "core.json"))) die(`${hub} is not a hub on the engine (no hubs/${hub}/content/core.json)`);
const read = (f) => JSON.parse(readFileSync(join(CONTENT, f), "utf8"));
const core = read("core.json"), notes = read("notes.json"), study = read("study.json");
const man = existsSync(MANP) ? JSON.parse(readFileSync(MANP, "utf8")) : { v: 1, files: {} };
man.files = man.files || {};
const run = (cmd, a, o = {}) => (execFileSync(cmd, a, { encoding: "utf8", maxBuffer: 64 << 20, ...o }) || "").trim();
const tryRun = (cmd, a, o = {}) => { try { return run(cmd, a, { stdio: ["ignore", "pipe", "pipe"], ...o }); } catch (e) { return null; } };
/* one key to a line, sorted, so a change is the lines it touched */
function writeMan(){
  const keys = Object.keys(man.files).sort();
  writeFileSync(MANP, '{\n "v": 1,\n "files": {' + (keys.length ? "\n" + keys.map((k) => "  " + JSON.stringify(k) + ": " + JSON.stringify(man.files[k])).join(",\n") + "\n " : "") + "}\n}\n");
}
const rebuild = () => { console.log(run("node", [join(ROOT, "tools", "hub-next", "build.mjs"), "--hub", hub])); };

if (has("--drop")) {
  const keys = (opt("--drop") || "").split(",").filter(Boolean);
  keys.forEach((k) => { if (man.files[k]) { delete man.files[k]; console.log(`dropped ${k}`); } else console.log(`${k}: not in content/audio.json`); });
  writeMan(); rebuild();
  console.log("Commit content/audio.json and the rebuilt content. The files leave the audio site two weeks after it merges.");
  process.exit(0);
}
if (core.audio === "off") die(`${hub}: core.json says "audio": "off" (archived, or a live hub with no recordings yet): an archived hub's recordings come off the site; for a live one, take the switch out first`);

/* ---------- 1. what was recorded here ---------- */
const texts = {};
for (const level of ["full", "plain", "hy"]) for (const [lec, html] of Object.entries(notes[level] || {})) texts[`${lec}-${level}`] = html;
if ((study.guide || []).length) texts.guide = guideSpoken(core.lectures, study.guide);
const only = opt("--only") ? new Set(opt("--only").split(",")) : null;
if (!existsSync(LOCAL)) die(`${hub}: nothing recorded (no hubs/${hub}/audio/; tools/narrate.py writes there)`);
const found = readdirSync(LOCAL).filter((f) => f.endsWith(".mp3")).map((f) => f.slice(0, -4)).filter((k) => KEY.test(k) && (!only || only.has(k))).sort();
if (only) for (const k of only) if (!found.includes(k)) die(`${k}: no hubs/${hub}/audio/${k}.mp3`);
const up = [], problems = [];
for (const key of found) {
  const mp3 = join(LOCAL, key + ".mp3"), bytes = statSync(mp3).size;
  const hash = createHash("sha1").update(readFileSync(mp3)).digest("hex").slice(0, 10), file = `${key}.${hash}`;
  const wf = join(LOCAL, key + ".words.json");
  let w = null; if (existsSync(wf)) try { w = JSON.parse(readFileSync(wf, "utf8")); } catch (e) {}
  const entry = { file, bytes };
  if (key === "timmy-time") {
    const meta = join(LOCAL, "timmy-time.mp3.json");   // tools/podcast/produce.py: duration and chapters
    try { const m = JSON.parse(readFileSync(meta, "utf8")); if (m.duration) entry.dur = Math.round(m.duration * 100) / 100; } catch (e) {}
    if (!core.podcast) problems.push(`timmy-time: core.json has no podcast (its id, title, chapters...): add it first (tools/podcast/README.md)`);
  } else {
    if (!(key in texts)) { problems.push(`${key}: the hub has no such text (a lecture's full, plain or hy, or the study guide)`); continue; }
    if (!w || w.v !== 1) { problems.push(`${key}: no readable ${key}.words.json beside it (python3 tools/narration_words.py ${hub} ...)`); continue; }
    if (w.bytes !== bytes) { problems.push(`${key}: its words file was made from another recording of it`); continue; }
    entry.dur = w.dur; entry.h = w.h;
    if (w.h !== textHash(texts[key]) && !has("--force")) { problems.push(`${key}: spoken from another version of its text (record it again; --force to push it anyway)`); continue; }
  }
  if (man.files[key] && man.files[key].file === file) { console.log(`${key}: already on the site (${file})`); continue; }
  up.push({ key, mp3, wf: w ? wf : null, entry });
}
if (problems.length) die(problems.map((p) => "  " + p).join("\n") + "\nNothing pushed.");
if (!up.length) { console.log("Nothing new to push."); process.exit(0); }
console.log(`to push: ${up.map((u) => u.entry.file).join(", ")} (${(up.reduce((s, u) => s + u.entry.bytes, 0) / 1048576).toFixed(1)} MB)`);

/* ---------- 2. the upload branch ---------- */
const REPO_URL = `https://github.com/${AUDIO_REPO}`;
const here = tryRun("git", ["-C", ROOT, "rev-parse", "--abbrev-ref", "HEAD"]) || "";
const stamp = new Date().toISOString().slice(0, 16).replace(/[-:]/g, "").replace("T", "-");
const branch = opt("--branch") || (here.startsWith("claude/") ? here : `upload/${hub}-${stamp}`);
const remote = run("git", ["ls-remote", "--heads", REPO_URL, "audio", branch]);
if (!/\trefs\/heads\/audio$/m.test(remote)) die(`${AUDIO_REPO} has no audio branch yet: run its Publish workflow once (Actions, Publish, Run workflow)`);
const dir = mkdtempSync(join(tmpdir(), "study-hubs-audio-"));
const g = (a, o) => run("git", ["-C", dir, ...a], o);
try {
  run("git", ["clone", "-q", "--depth", "1", "--single-branch", "--branch", "audio", REPO_URL, dir], { stdio: "inherit" });
  /* an upload of this branch's that Publish hasn't folded in yet: build on it, so neither is lost */
  if (remote.includes(`refs/heads/${branch}`)) { g(["fetch", "-q", "--depth", "50", "origin", `+refs/heads/${branch}:refs/remotes/origin/up`]); g(["checkout", "-q", "-B", "up", "origin/up"]); }
  else g(["checkout", "-q", "-B", "up"]);
  const to = join(dir, "hubs", hub, "audio"); mkdirSync(to, { recursive: true });
  for (const u of up) { copyFileSync(u.mp3, join(to, u.entry.file + ".mp3")); if (u.wf) copyFileSync(u.wf, join(to, u.entry.file + ".words.json")); }
  g(["add", "-A"]);
  const who = ["-c", `user.name=${tryRun("git", ["-C", ROOT, "config", "user.name"]) || "study hubs"}`, "-c", `user.email=${tryRun("git", ["-C", ROOT, "config", "user.email"]) || "noreply@github.com"}`];
  g([...who, "commit", "-q", "-m", `${hub}: ${up.map((u) => u.key).join(", ")}`]);
  if (!has("--dry")) {
    g(["-c", "push.negotiate=true", "push", "-q", "origin", `HEAD:refs/heads/${branch}`], { stdio: ["ignore", "inherit", "pipe"] });
    console.log(`pushed ${branch} to ${AUDIO_REPO}`);
  } else console.log(`(dry) would push ${up.length} recording(s) as ${branch} to ${AUDIO_REPO} and start Publish`);
} finally { rmSync(dir, { recursive: true, force: true }); }
if (has("--dry")) process.exit(0);

/* ---------- 3. Publish ---------- */
const started = Date.now();
const dispatched = tryRun("gh", ["api", "-X", "POST", `repos/${AUDIO_REPO}/actions/workflows/publish.yml/dispatches`, "-f", "ref=main"]) !== null;
if (!dispatched) console.log(`Couldn't start Publish (gh api): start it by hand (${REPO_URL}/actions/workflows/publish.yml, Run workflow), or the nightly run (2:41 am Central) publishes it.`);
for (const u of up) man.files[u.key] = u.entry;
writeMan(); rebuild();
if (dispatched && has("--wait")) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let runInfo = null;
  for (let i = 0; i < 90 && !(runInfo && runInfo.status === "completed"); i++) {
    await sleep(10000);
    const list = tryRun("gh", ["api", `repos/${AUDIO_REPO}/actions/workflows/publish.yml/runs?per_page=5`, "--jq", ".workflow_runs[] | [.id, .status, .conclusion, .created_at, .html_url] | @tsv"]) || "";
    const runs = list.split("\n").filter(Boolean).map((l) => l.split("\t")).filter((r) => Date.parse(r[3]) >= started - 60000);
    if (runs.length) runInfo = { id: runs[runs.length - 1][0], status: runs[runs.length - 1][1], conclusion: runs[runs.length - 1][2], url: runs[runs.length - 1][4] };
  }
  if (!runInfo || runInfo.status !== "completed") die(`Publish hasn't finished after 15 minutes${runInfo ? ` (${runInfo.url})` : ""}; content/audio.json is written, check the run before the pull request merges.`);
  if (runInfo.conclusion !== "success") die(`Publish ended "${runInfo.conclusion}": ${runInfo.url}. content/audio.json is written; fix the run before the pull request merges.`);
  /* the files on the live site (GitHub Pages' cache can take a few minutes) */
  let missing = up;
  for (let i = 0; i < 12 && missing.length; i++) {
    const m = tryRun("curl", ["-fsS", `${AUDIO_SITE}manifest.json?t=${Date.now()}`]);
    let site = null; try { site = JSON.parse(m).files; } catch (e) {}
    if (site) missing = missing.filter((u) => site[`hubs/${hub}/audio/${u.entry.file}.mp3`] !== u.entry.bytes);
    if (missing.length) await sleep(15000);
  }
  if (missing.length) die(`Publish passed but the site doesn't list ${missing.map((u) => u.entry.file).join(", ")} yet (${AUDIO_SITE}manifest.json): look again in a few minutes.`);
  console.log(`live on ${AUDIO_SITE}hubs/${hub}/audio/`);
}
console.log(`Now commit hubs/${hub}/content/audio.json and the rebuilt content with the text it was spoken from, in one pull request.`);
