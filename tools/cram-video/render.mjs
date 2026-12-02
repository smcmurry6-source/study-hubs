/* The cram video's picture and the finished file.

     node tools/cram-video/render.mjs                 every frame, in parallel, then out/cram-session.mp4
     node tools/cram-video/render.mjs --at 12,300.5   single frames to out/stills/ (to look at while drawing)
     node tools/cram-video/render.mjs --sheet         a contact sheet: one still of every scene, at its last step
     node tools/cram-video/render.mjs --from 60 --to 90 --preview    a stretch, to out/preview.mp4, with its sound
     options: --jobs 4 (pages at once), --chunk 90 (seconds a job)

   Each job opens out/stage.html (stage.mjs) in its own page, draws its stretch a frame at a time (draw(t) from the
   time alone), captures a frame only when something moved and pipes the frames to its own ffmpeg; the stretches are
   joined without re-encoding, and the sound (out/audio.wav), the chapters (out/chapters.txt) and the captions
   (out/captions.srt) are added. 1920 x 1080, 30 fps, H.264 and AAC. */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn, execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { write } from "./stage.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "out");
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch (e) { pw = createRequire("/opt/")("playwright"); }
const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1]; };
const has = (k) => process.argv.includes(k);

const { tl, file } = await write();
const FPS = tl.fps, N = Math.ceil(tl.dur * FPS);
const browser = await pw.chromium.launch({ args: ["--disable-gpu", "--font-render-hinting=none"] });

async function page(){
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  p.on("pageerror", (e) => console.error("page error:", e.message));
  await p.goto(pathToFileURL(file).href);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => window.ready === true);
  const cdp = await p.context().newCDPSession(p);
  const shot = async (q = 93) => Buffer.from((await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: q, optimizeForSpeed: true })).data, "base64");
  return { p, shot };
}

if (arg("--at") || has("--sheet")) {
  const dir = path.join(out, "stills");
  fs.mkdirSync(dir, { recursive: true });
  const { p, shot } = await page();
  let ts = arg("--at") ? arg("--at").split(",").map(Number) : [];
  if (has("--sheet")) ts = tl.scenes.map((s) => Math.min(s.t1 - 0.05, (s.quiz ? s.quiz.reveal + 1.2 : Math.max(s.t0 + 1.2, ...(s.steps.length ? [s.steps[s.steps.length - 1] + 0.9] : []), s.star ? s.star + 0.9 : 0))));
  if (has("--sheet")) ts = [2.5, tl.blocks.find((b) => b.kind === "title").t0 + 2.2, ...tl.cards.map((c) => c.t0 + 1.6), ...ts, tl.blocks.find((b) => b.kind === "end").t0 + 3];
  const files = [];
  for (const t of ts) {
    await p.evaluate((x) => { window.draw(x); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }, t);
    const f = path.join(dir, `at-${t.toFixed(2).padStart(8, "0")}.jpg`);
    fs.writeFileSync(f, await shot(88));
    files.push(f);
  }
  console.log(`${files.length} stills in ${dir}`);
  if (has("--sheet")) {
    /* tile them, 4 across, in pages of 16 */
    for (let i = 0; i < files.length; i += 16) {
      const part = files.slice(i, i + 16), list = path.join(dir, `sheet-${i / 16}.txt`);
      const sheet = path.join(out, `sheet-${String(i / 16).padStart(2, "0")}.jpg`);
      const inputs = part.flatMap((f) => ["-i", f]);
      const rows = Math.ceil(part.length / 4);
      const layout = part.map((_, k) => `${(k % 4) * 480}_${Math.floor(k / 4) * 270}`).join("|");
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...inputs, "-filter_complex", part.map((_, k) => `[${k}:v]scale=480:270[v${k}]`).join(";") + ";" + part.map((_, k) => `[v${k}]`).join("") + `xstack=inputs=${part.length}:layout=${layout}:fill=black[o]`, "-map", "[o]", "-frames:v", "1", "-q:v", "3", sheet]);
      console.log(sheet);
    }
  }
  await browser.close();
  process.exit(0);
}

/* ---------- the full render, or a stretch ---------- */
const from = arg("--from") ? Math.floor(+arg("--from") * FPS) : 0, to = arg("--to") ? Math.min(N, Math.ceil(+arg("--to") * FPS)) : N;
const JOBS = +(arg("--jobs") || Math.max(1, Math.min(4, os.cpus().length))), CH = Math.round(+(arg("--chunk") || 90) * FPS);
const segDir = path.join(out, "seg");
fs.mkdirSync(segDir, { recursive: true });
const preview = has("--preview") || from > 0 || to < N;
/* the full render is cut at the chapters (out/parts/parts.json, from audio.py): every chapter starts a stretch of its own,
   so each chapter's file is its stretches joined, and the whole video all of them */
const PARTS = preview ? null : JSON.parse(fs.readFileSync(path.join(out, "parts", "parts.json"), "utf8"));
const jobs = [];
if (PARTS) PARTS.forEach((p, pi) => { const b = pi === PARTS.length - 1 ? N : p.f1; for (let f = p.f0, k = 0; f < b; f += CH, k++) jobs.push({ a: f, b: Math.min(b, f + CH), part: pi, file: path.join(segDir, `p${String(pi).padStart(2, "0")}-${String(k).padStart(2, "0")}.mp4`) }); });
else for (let f = from; f < to; f += CH) jobs.push({ a: f, b: Math.min(to, f + CH), file: path.join(segDir, `s${String(jobs.length).padStart(3, "0")}.mp4`) });
const t0 = Date.now();
let done = 0, shots = 0;
async function work(){
  const { p, shot } = await page();
  for (;;) {
    const j = jobs.find((x) => !x.taken);
    if (!j) break;
    j.taken = true;
    if (has("--keep") && fs.existsSync(j.file) && fs.existsSync(j.file + ".ok")) { done += j.b - j.a; continue; }
    const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-tune", "animation", "-pix_fmt", "yuv420p", "-g", "120", "-r", String(FPS), j.file], { stdio: ["pipe", "inherit", "inherit"] });
    const ended = new Promise((res, rej) => ff.on("close", (c) => (c === 0 ? res() : rej(new Error("ffmpeg " + c)))));
    let last = null;
    for (let f = j.a; f < j.b; f++) {
      /* draw, and when something changed wait for the page to paint it: a capture taken at once can return the frame before */
      const changed = await p.evaluate((x) => window.draw(x) ? new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true)))) : false, f / FPS);
      if (changed || !last) { last = await shot(); shots++; }
      if (!ff.stdin.write(last)) await new Promise((r) => ff.stdin.once("drain", r));
      done++;
    }
    ff.stdin.end();
    await ended;
    fs.writeFileSync(j.file + ".ok", "");
    const el = (Date.now() - t0) / 1000;
    console.log(`${path.basename(j.file)} done · ${(100 * done / (to - from)).toFixed(1)}% · ${(done / el).toFixed(1)} fps, ${(100 * shots / done).toFixed(0)}% captured · ${(el / 60).toFixed(1)} min`);
  }
  await p.close();
}
await Promise.all(Array.from({ length: JOBS }, work));
await browser.close();
const list = path.join(segDir, "list.txt");
fs.writeFileSync(list, jobs.map((j) => `file '${path.basename(j.file)}'\n`).join(""));
if (PARTS) {
  /* one file per chapter, for the hub (tools/cram-video/publish.mjs): its stretches, its slice of the sound, faststart so a
     phone plays while it loads; and a poster, the chapter's card */
  const pdir = path.join(out, "parts");
  for (const [pi, p] of PARTS.entries()) {
    const mine = jobs.filter((j) => j.part === pi), pl = path.join(segDir, `list-${pi}.txt`);
    fs.writeFileSync(pl, mine.map((j) => `file '${path.basename(j.file)}'\n`).join(""));
    const a0 = (p.f0 / FPS).toFixed(3), d = ((mine[mine.length - 1].b - p.f0) / FPS).toFixed(3);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", pl, "-ss", a0, "-t", d, "-i", path.join(out, "audio.wav"),
      "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-movflags", "+faststart", "-shortest",
      "-metadata", `title=Cram Session: ${p.title}`, path.join(pdir, p.id + ".mp4")], { stdio: "inherit" });
  }
  const b2 = await pw.chromium.launch({ args: ["--disable-gpu"] });
  const pg = await b2.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto(pathToFileURL(file).href); await pg.evaluate(() => document.fonts.ready);
  const card = (p) => p.id === "intro" ? tl.blocks.find((b) => b.kind === "title").t0 + 2.4 : p.id === "signoff" ? tl.blocks.find((b) => b.kind === "end").t0 + 3.2 : tl.cards.find((c) => c.ch === p.id).t0 + 2.2;
  for (const p of PARTS) {
    await pg.evaluate((x) => { window.draw(x); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }, card(p));
    const big = path.join(pdir, p.id + ".full.png");
    await pg.screenshot({ path: big });
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", big, "-vf", "scale=1280:720", "-q:v", "4", path.join(pdir, p.id + ".jpg")]);
    fs.rmSync(big);
  }
  await b2.close();
  console.log(`${PARTS.length} chapter files in ${pdir}`);
}
const final = path.join(out, preview ? "preview.mp4" : "cram-session.mp4");
const ss = (from / FPS).toFixed(3), dur = ((to - from) / FPS).toFixed(3);
const audio = ["-ss", ss, "-t", dur, "-i", path.join(out, "audio.wav")];
const extra = preview ? [] : ["-i", path.join(out, "chapters.txt"), "-i", path.join(out, "captions.srt")];
const maps = preview ? ["-map", "0:v", "-map", "1:a"] : ["-map", "0:v", "-map", "1:a", "-map", "3:s", "-map_metadata", "2", "-map_chapters", "2", "-c:s", "mov_text", "-metadata:s:s:0", "language=eng"];
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, ...audio, ...extra, ...maps,
  "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", "-shortest", final], { stdio: "inherit" });
console.log(`${final}: ${(fs.statSync(final).size / 1e6).toFixed(0)} MB, ${((Date.now() - t0) / 60000).toFixed(1)} min`);
