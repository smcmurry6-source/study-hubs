#!/usr/bin/env node
/* Puts the cram video on the hub: each chapter's file (out/parts/<id>.mp4, its .vtt captions and .jpg poster, from
   render.mjs) goes to the audio site as hubs/<hub>/video/cram-<id>.<hash>.mp4 (and .vtt, .jpg), the same way
   tools/audio/push.mjs sends a hub's recordings (vault/how-to/publish-recordings.md): an upload branch on top of the audio
   repo's `audio` commit, then its Publish workflow. Then it writes the hub's core.json `video` (the parts in order, each
   with its file name and length), which widget/video.js plays, and runs the content build.

     node tools/cram-video/publish.mjs [--hub review-of-systems] [--wait] [--dry] [--branch <name>] [--replace]

   --replace takes the hub's earlier cut off the audio site in the same upload: only while no live page names it.
   The written guide (out/cram-guide.pdf, from guide.mjs) goes with them when it's there, as cram-guide.<hash>.pdf, and the
   hub's core.json names it in video.pdf (the "PDF version" buttons).

   The file names carry their content's hash, so a new cut is a new file: the live page keeps playing the one its own
   core.json names until the pull request that names the new one merges, and the audio site drops a file two weeks after
   the live core.json stops naming it. Commit core.json (never the video) in the pull request. */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync, statSync, mkdirSync, copyFileSync, rmSync, mkdtempSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { AUDIO_REPO, AUDIO_SITE } from "../audio/site.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(here, "../..");
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const has = (k) => args.includes(k);
const die = (m) => { console.error(m); process.exit(1); };
const hub = opt("--hub") || "review-of-systems";
const PARTS = join(here, "out", "parts");
const run = (cmd, a, o = {}) => (execFileSync(cmd, a, { encoding: "utf8", maxBuffer: 64 << 20, ...o }) || "").trim();
const tryRun = (cmd, a, o = {}) => { try { return run(cmd, a, { stdio: ["ignore", "pipe", "pipe"], ...o }); } catch (e) { return null; } };
const corePath = join(ROOT, "hubs", hub, "content", "core.json");
if (!existsSync(corePath)) die(`${hub} is not a hub on the engine`);
if (!existsSync(join(PARTS, "parts.json"))) die("No out/parts/parts.json: run audio.py and render.mjs first");
const parts = JSON.parse(readFileSync(join(PARTS, "parts.json"), "utf8"));
const show = JSON.parse(readFileSync(join(here, "show.json"), "utf8"));
const BASE = `${AUDIO_SITE}hubs/${hub}/video/`;

/* ---------- 1. the files, named by their content ---------- */
const up = parts.map((p) => {
  const f = (x) => join(PARTS, p.id + x);
  for (const x of [".mp4", ".vtt", ".jpg"]) if (!existsSync(f(x))) die(`missing ${f(x)}: render.mjs writes it`);
  const h = createHash("sha1");
  for (const x of [".mp4", ".vtt", ".jpg"]) h.update(readFileSync(f(x)));
  const dur = Number(run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f(".mp4")]));
  return { p, f, file: `cram-${p.id}.${h.digest("hex").slice(0, 10)}`, dur: Math.round(dur * 10) / 10, bytes: statSync(f(".mp4")).size };
});
const guide = join(here, "out", "cram-guide.pdf");
const pdf = existsSync(guide) ? { path: guide, file: `cram-guide.${createHash("sha1").update(readFileSync(guide)).digest("hex").slice(0, 10)}`, bytes: statSync(guide).size } : null;
if (pdf) console.log(`the written guide: ${pdf.file}.pdf, ${(pdf.bytes / 1048576).toFixed(1)} MB`);
else console.log("no out/cram-guide.pdf (guide.mjs): the video goes without its written guide");
const MB = up.reduce((s, u) => s + u.bytes, 0) / 1048576;
console.log(`${up.length} chapters, ${MB.toFixed(0)} MB: ${up.map((u) => u.file).join(", ")}`);
const big = up.filter((u) => u.bytes > 95 * 1048576);
if (big.length) die(`over GitHub's 100 MB a file: ${big.map((u) => u.file).join(", ")}`);

/* ---------- 2. the upload branch ---------- */
const REPO_URL = `https://github.com/${AUDIO_REPO}`;
const cur = tryRun("git", ["-C", ROOT, "rev-parse", "--abbrev-ref", "HEAD"]) || "";
const stamp = new Date().toISOString().slice(0, 16).replace(/[-:]/g, "").replace("T", "-");
const branch = opt("--branch") || (cur.startsWith("claude/") ? cur : `upload/${hub}-video-${stamp}`);
const remote = run("git", ["ls-remote", "--heads", REPO_URL, "audio", branch]);
if (!/\trefs\/heads\/audio$/m.test(remote)) die(`${AUDIO_REPO} has no audio branch yet`);
const dir = mkdtempSync(join(tmpdir(), "study-hubs-video-"));
const g = (a, o) => run("git", ["-C", dir, ...a], o);
try {
  run("git", ["clone", "-q", "--depth", "1", "--single-branch", "--branch", "audio", REPO_URL, dir], { stdio: "inherit" });
  g(["checkout", "-q", "-B", "up"]);
  const to = join(dir, "hubs", hub, "video"); mkdirSync(to, { recursive: true });
  /* --replace: take the hub's earlier cut off at once (only while no live page names it, as before the pull request that
     first names a video merges); otherwise it stays until two weeks after the live core.json stops naming it */
  if (has("--replace")) for (const f of readdirSync(to)) if (!up.some((u) => f.startsWith(u.file + ".")) && !(pdf && f === pdf.file + ".pdf")) rmSync(join(to, f));
  for (const u of up) for (const x of [".mp4", ".vtt", ".jpg"]) copyFileSync(u.f(x), join(to, u.file + x));
  if (pdf) copyFileSync(pdf.path, join(to, pdf.file + ".pdf"));
  g(["add", "-A"]);
  const who = ["-c", `user.name=${tryRun("git", ["-C", ROOT, "config", "user.name"]) || "study hubs"}`, "-c", `user.email=${tryRun("git", ["-C", ROOT, "config", "user.email"]) || "noreply@github.com"}`];
  g([...who, "commit", "-q", "-m", `${hub}: the cram video, ${up.length} chapters`]);
  if (!has("--dry")) {
    /* a branch of this name left from a merged pull request into main isn't an upload: the push replaces it */
    g(["-c", "push.negotiate=true", "push", "-q", "--force", "origin", `HEAD:refs/heads/${branch}`], { stdio: ["ignore", "inherit", "pipe"] });
    console.log(`pushed ${branch} to ${AUDIO_REPO}`);
  } else console.log(`(dry) would push ${up.length} chapters as ${branch} to ${AUDIO_REPO} and start Publish`);
} finally { rmSync(dir, { recursive: true, force: true }); }

/* ---------- 3. the hub's core.json names them ---------- */
const core = JSON.parse(readFileSync(corePath, "utf8"));
core.video = {
  title: show.title,
  sub: "Timmy's video review of the mocks' 14 courses: the high-yield points, the tricks to keep them, and a lightning round at the end of each. Pick a course, or play it straight through.",
  base: BASE,
  parts: up.map((u) => ({ id: u.p.id, title: u.p.title, code: u.p.code, file: u.file, dur: u.dur })),
  ...(pdf ? { pdf: pdf.file } : (core.video && core.video.pdf ? { pdf: core.video.pdf } : {}))
};
writeFileSync(corePath, JSON.stringify(core));
console.log(run("node", [join(ROOT, "tools", "hub-next", "build.mjs"), "--hub", hub]));
if (has("--dry")) process.exit(0);

/* ---------- 4. Publish, and the files on the live site ---------- */
const started = Date.now();
const dispatched = tryRun("gh", ["api", "-X", "POST", `repos/${AUDIO_REPO}/actions/workflows/publish.yml/dispatches`, "-f", "ref=main"]) !== null;
if (!dispatched) console.log(`Couldn't start Publish (gh api): start it by hand (${REPO_URL}/actions/workflows/publish.yml, Run workflow).`);
if (dispatched && has("--wait")) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let info = null;
  for (let i = 0; i < 120 && !(info && info.status === "completed"); i++) {
    await sleep(10000);
    const list = tryRun("gh", ["api", `repos/${AUDIO_REPO}/actions/workflows/publish.yml/runs?per_page=5`, "--jq", ".workflow_runs[] | [.id, .status, .conclusion, .created_at, .html_url] | @tsv"]) || "";
    const runs = list.split("\n").filter(Boolean).map((l) => l.split("\t")).filter((r) => Date.parse(r[3]) >= started - 60000);
    if (runs.length) info = { status: runs[0][1], conclusion: runs[0][2], url: runs[0][4] };
  }
  if (!info || info.status !== "completed") die(`Publish hasn't finished after 20 minutes${info ? ` (${info.url})` : ""}`);
  if (info.conclusion !== "success") die(`Publish ended "${info.conclusion}": ${info.url}`);
  let missing = pdf ? [...up, { file: pdf.file, x: ".pdf", bytes: pdf.bytes }] : up;
  for (let i = 0; i < 16 && missing.length; i++) {
    const m = tryRun("curl", ["-fsS", `${AUDIO_SITE}manifest.json?t=${Date.now()}`]);
    let site = null; try { site = JSON.parse(m).files; } catch (e) {}
    if (site) missing = missing.filter((u) => site[`hubs/${hub}/video/${u.file}${u.x || ".mp4"}`] !== u.bytes);
    if (missing.length) await sleep(15000);
  }
  if (missing.length) die(`Publish passed but the site doesn't list ${missing.map((u) => u.file).join(", ")} yet: look again in a few minutes`);
  console.log(`live on ${BASE}`);
}
console.log(`Now commit hubs/${hub}/content/core.json (its video) in the pull request.`);
