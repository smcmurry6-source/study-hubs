/* A trailer's picture: every frame drawn in one page and saved to out/<trailer>/frames/f00000.jpg (1920 x 1080).

     node tools/trailer/compose.mjs --trailer inbde                  every frame (after audio.py and record.mjs)
     node tools/trailer/compose.mjs --trailer inbde --at 3.2,14,61   only these seconds, to out/<trailer>/stills/ (while drawing)
     node tools/trailer/compose.mjs --trailer inbde --from 0 --to 13 a stretch of it
     node tools/trailer/compose.mjs --trailer inbde --same 60        is a frame the same whatever was drawn before it? 60 of them, each drawn twice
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
const fresh = async () => {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on("pageerror", (e) => { console.error("page error:", e.message); process.exitCode = 1; });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(`(${setup.toString()})(${args.map((a) => JSON.stringify(a)).join(", ")})`);
  return page;
};
/* Several pages draw the trailer a frame each in turn, so a frame that kept anything from the one drawn before it flickers (an eye, an arm
   left where another shot put it). --same draws frames from all over it in two orders and names the ones that came out different. */
const same = +(arg("--same") || 0);
if (same) {
  const times = Array.from({ length: same }, (_, i) => Math.round(((i + 0.37) / same) * (to - from) * TL.fps + from * TL.fps) / TL.fps), pages = await Promise.all([fresh(), fresh(), fresh(), fresh()]), got = pages.map(() => new Map());
  /* two pages go through the first half and the second in order, two jump about */
  const jump = times.map((_, i) => times[(i * 23 + 11) % times.length]).filter((t, i, a) => a.indexOf(t) === i), odd = times.filter((t) => !jump.includes(t)), orders = [times.filter((_, i) => i < same / 2), times.filter((_, i) => i >= same / 2), [...jump, ...odd].filter((_, i) => i % 2), [...jump, ...odd].filter((_, i) => !(i % 2))];
  await Promise.all(orders.map(async (ts, p) => { for (const t of ts) { await pages[p].evaluate((x) => window.draw(x), t); got[p].set(t, await pages[p].screenshot({ type: "png" })); } }));
  /* an edge can be smoothed a shade differently from one page to the next; what counts is a patch of picture that isn't the same */
  const find = (a, b, t) => got[a].get(t) || got[b].get(t), bad = [];
  for (const t of times) {
    const two = [find(0, 1, t), find(2, 3, t)]; if (two[0].equals(two[1])) continue;
    const n = await pages[0].evaluate(async (ab) => { const d = []; for (const b of ab) { const i = new Image(); i.src = "data:image/png;base64," + b; await i.decode(); const c = new OffscreenCanvas(1920, 1080).getContext("2d"); c.drawImage(i, 0, 0); d.push(c.getImageData(0, 0, 1920, 1080).data); } let k = 0; for (let i = 0; i < d[0].length; i += 4) if (Math.max(Math.abs(d[0][i] - d[1][i]), Math.abs(d[0][i + 1] - d[1][i + 1]), Math.abs(d[0][i + 2] - d[1][i + 2])) > 48) k++; return k; }, two.map((b) => b.toString("base64")));
    if (n > 12) bad.push(t);
  }
  for (const t of bad) for (const [n, b] of [["a", find(0, 1, t)], ["b", find(2, 3, t)]]) { fs.mkdirSync(path.join(out, "stills"), { recursive: true }); fs.writeFileSync(path.join(out, "stills", `same-${t.toFixed(2)}${n}.png`), b); }
  await browser.close();
  console.error(bad.length ? `${bad.length} of ${same} frames depend on what was drawn before them: ${bad.map((t) => t.toFixed(2)).join(", ")} (both versions are in stills/)` : `${same} frames, each the same both times`);
  process.exit(bad.length ? 1 : 0);
}
let next = 0, done = 0;
await Promise.all(Array.from({ length: Math.max(1, Math.min(6, os.cpus().length, frames.length)) }, async () => {
  const page = await fresh();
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
