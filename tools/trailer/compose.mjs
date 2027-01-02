/* A trailer's picture: every frame drawn in one page and saved to out/<trailer>/frames/f00000.jpg (1920 x 1080).

     node tools/trailer/compose.mjs --trailer inbde                  every frame (after audio.py and record.mjs)
     node tools/trailer/compose.mjs --trailer inbde --at 3.2,14,61   only these seconds, to out/<trailer>/stills/ (while drawing)
     node tools/trailer/compose.mjs --trailer inbde --from 0 --to 13 a stretch of it
     node tools/trailer/compose.mjs --trailer inbde --keep           go on where a stopped run left off: frames already there stay

   One page, no clocks. The trailer's picture.mjs exports picture({ TL, CAMS, out }) -> { html, setup, args }: the page, and a function
   that runs in it once with those arguments and sets window.draw(t), which puts every moving part where it is at t seconds, from the
   time alone. So a frame is the same however often it is rendered, several pages can draw at once, and nothing can drift from the
   voice: TL is out/<trailer>/timeline.json (when each caption is spoken, when each shot is on, how loud Timmy is on each frame) and
   CAMS is where each recorded shot's camera looks (out/<trailer>/footage/<shot>.cam.json). The page is written to
   out/<trailer>/compose.html, so it names the footage as footage/<shot>/00001.jpg. cut.mjs adds the sound. */
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { trailer } from "./trailer.mjs";

const { dir: mine, out } = trailer();
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch (e) { pw = createRequire("/opt/")("playwright"); }
const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1]; };

const TL = JSON.parse(fs.readFileSync(path.join(out, "timeline.json"), "utf8"));
const CAMS = {}, foot = path.join(out, "footage");
if (fs.existsSync(foot)) for (const f of fs.readdirSync(foot)) if (f.endsWith(".cam.json")) CAMS[f.slice(0, -9)] = JSON.parse(fs.readFileSync(path.join(foot, f), "utf8"));
const { picture } = await import(pathToFileURL(path.join(mine, "picture.mjs")).href);
const { html, setup, args } = picture({ TL, CAMS, out });

const at = arg("--at"), from = +(arg("--from") || 0), to = +(arg("--to") || TL.dur), keep = process.argv.includes("--keep");
const dir = path.join(out, at ? "stills" : "frames");
fs.mkdirSync(dir, { recursive: true });
const file = path.join(out, "compose.html");
fs.writeFileSync(file, html);
const frames = at ? at.split(",").map(Number).map((t) => ({ t, name: "t" + t.toFixed(2).padStart(6, "0").replace(".", "_") + ".jpg" }))
  : Array.from({ length: Math.ceil(TL.dur * TL.fps) }, (_, i) => ({ t: i / TL.fps, name: "f" + String(i).padStart(5, "0") + ".jpg" })).filter((f) => f.t >= from && f.t < to && !(keep && fs.existsSync(path.join(dir, f.name))));
const browser = await pw.chromium.launch();
let next = 0, done = 0;
await Promise.all(Array.from({ length: Math.max(1, Math.min(6, os.cpus().length, frames.length)) }, async () => {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on("pageerror", (e) => { console.error("page error:", e.message); process.exitCode = 1; });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(`(${setup.toString()})(${args.map((a) => JSON.stringify(a)).join(", ")})`);
  while (next < frames.length) {
    const f = frames[next++], tmp = path.join(dir, f.name.replace(".jpg", ".part.jpg"));
    await page.evaluate((t) => window.draw(t), f.t);
    await page.screenshot({ path: tmp, type: "jpeg", quality: 95 });
    fs.renameSync(tmp, path.join(dir, f.name));            // a frame is there whole or not at all, so --keep can trust it
    if (++done % 150 === 0) console.error(`  ${done} / ${frames.length} frames`);
  }
  await page.close();
}));
await browser.close();
console.error(`${frames.length} frames -> ${dir}`);
