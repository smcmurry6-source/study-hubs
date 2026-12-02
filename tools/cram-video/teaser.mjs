/* A short preview of the cram video to share (a group chat): the first few minutes, cut at a scene's end, then a card
   that says where the rest is. 1280 x 720, small enough to send from a phone.

     node tools/cram-video/teaser.mjs [--minutes 3]      after render.mjs: out/cram-session-preview.mp4
     node tools/cram-video/teaser.mjs --card             the end card alone, to look at

   The card is drawn in the video's look (stage.css, Timmy from widget/pet.js); its sound is the video's own last chord. */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { timmy } from "../trailer/studio.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = path.join(here, "out");
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch (e) { pw = createRequire("/opt/")("playwright"); }
const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1]; };
const tl = JSON.parse(fs.readFileSync(path.join(out, "timeline.json"), "utf8"));
const full = path.join(out, "cram-session.mp4");
const cardOnly = process.argv.includes("--card");   // only the card, to out/stills/teaser-card.png (to look at)
if (!cardOnly && !fs.existsSync(full)) { console.error("No out/cram-session.mp4: run render.mjs first"); process.exit(1); }

/* where to cut: the scene change nearest the minutes asked for, so the last scene has finished */
const want = 60 * +(arg("--minutes") || 3);
const cuts = tl.scenes.map((s) => s.t0).filter((t) => t > 60);
const T = cuts.reduce((a, b) => (Math.abs(b - want) < Math.abs(a - want) ? b : a)) - 0.05;
const CARD = 7;

/* the card */
const font = (f) => pathToFileURL(path.join(root, "assets/fonts", f)).href;
let tiles = "";
for (let r = 0; r < 9; r++) for (let c = 0; c < 15; c++) tiles += `<rect x="${c * 128 + 4}" y="${r * 128 - 36}" width="120" height="120" rx="12" fill="${(r + c) % 2 ? "#3a2c68" : "#33265e"}" stroke="#160d2c" stroke-width="3"/>`;
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: "Nunito Sans"; src: url("${font("nunito-sans-normal.woff2")}") format("woff2"); font-weight: 200 1000; }
${fs.readFileSync(path.join(here, "stage.css"), "utf8")}
#card .k { font-size: 40px; font-weight: 1000; letter-spacing: 6px; color: var(--gold); text-transform: uppercase; }
#card .big { font-size: 150px; font-weight: 1000; letter-spacing: -4px; line-height: 1.02; text-align: center; text-shadow: 0 10px 0 rgba(8,3,20,.45); margin-top: 6px; }
#card .sub { font-size: 50px; font-weight: 900; margin-top: 26px; text-align: center; }
#card .sub b { color: var(--gold); }
#card .url { font-size: 38px; font-weight: 800; margin-top: 40px; padding: 16px 40px 18px; border-radius: 50px; background: rgba(255,255,255,.1); border: 3px solid rgba(255,255,255,.3); color: #fff; }
#card .tim { position: absolute; right: 50px; bottom: -120px; width: 400px; height: 524px; transform: rotate(-4deg); }
</style><body><div id="card" class="full cardbg"><svg class="tiles" viewBox="0 0 1920 1080">${tiles}</svg>
<div class="cw"><div class="k">Cram Session · Review of Systems</div><div class="big">All 14 courses,<br>about an hour</div>
<div class="sub">On the hub: <b>Review of Systems → More → Cram Session</b></div><div class="url">smcmurry6-source.github.io/study-hubs</div></div>
<svg class="tim" viewBox="0 -30 200 262">${timmy("tz")}</svg></div></body>`;
const page = path.join(out, "_teaser.html"), png = path.join(out, "_teaser.png");
fs.writeFileSync(page, html);
const b = await pw.chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto(pathToFileURL(page).href);
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: png });
await b.close();
if (cardOnly) { fs.mkdirSync(path.join(out, "stills"), { recursive: true }); fs.renameSync(png, path.join(out, "stills", "teaser-card.png")); fs.rmSync(page); console.log("out/stills/teaser-card.png"); process.exit(0); }

/* the cut, a cross-fade to the card, and the video's last chord under it */
const endT = tl.dur - 6.2;
const dst = path.join(out, "cram-session-preview.mp4");
execFileSync("ffmpeg", ["-y", "-loglevel", "error",
  "-t", String(T + 0.6), "-i", full,
  "-loop", "1", "-t", String(CARD), "-i", png,
  "-ss", String(endT), "-t", String(CARD), "-i", path.join(out, "audio.wav"),
  "-filter_complex",
  `[0:v]scale=1280:720,fps=30,format=yuv420p,setsar=1[v0];[1:v]scale=1280:720,fps=30,format=yuv420p,setsar=1[v1];` +
  `[v0][v1]xfade=transition=fade:duration=0.6:offset=${T.toFixed(3)}[v];` +
  `[0:a]atrim=0:${(T + 0.6).toFixed(3)},afade=t=out:st=${(T - 0.4).toFixed(3)}:d=1[a0];[2:a]afade=t=in:d=0.3,afade=t=out:st=${CARD - 1.5}:d=1.5[a1];[a0][a1]acrossfade=d=0.6[a]`,
  /* only the picture and the sound: the full video's chapter marks (a chapter track running 64 minutes) made a phone show
     the preview as over an hour long, black after the cut (Sam, on the first preview) */
  "-map", "[v]", "-map", "[a]", "-map_chapters", "-1", "-map_metadata", "-1", "-dn", "-sn", "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-ar", "48000",
  "-movflags", "+faststart", "-metadata", "title=Cram Session: a preview", dst], { stdio: "inherit" });
fs.rmSync(page); fs.rmSync(png);
const mb = fs.statSync(dst).size / 1048576;
console.log(`${dst}: ${((T + CARD) / 60).toFixed(1)} min, ${mb.toFixed(1)} MB (cut at ${Math.floor(T / 60)}:${String(Math.round(T % 60)).padStart(2, "0")})`);
