/* Looks at diagrams the way the video shows them: the picture in its white panel on the left, the key on the right,
   at 1920 x 1080, with one key item lit (the label's disc turns gold, the way it does when Timmy names it).
     node tools/cram-video/diagrams/preview.mjs dxNephron            -> tools/cram-video/out/dx/dxNephron.png
     node tools/cram-video/diagrams/preview.mjs dxNephron --lit C    with label C lit
     node tools/cram-video/diagrams/preview.mjs --all                every diagram */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { diagrams } from "./index.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../../..");
const out = path.resolve(here, "../out/dx");
fs.mkdirSync(out, { recursive: true });
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch (e) { pw = createRequire("/opt/")("playwright"); }
const D = await diagrams();
const args = process.argv.slice(2);
const lit = args.includes("--lit") ? args[args.indexOf("--lit") + 1] : null;
const ids = args.includes("--all") ? Object.keys(D) : args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--lit");
const font = (f) => pathToFileURL(path.join(root, "assets/fonts", f)).href;
const css = `@font-face { font-family: "Nunito Sans"; src: url("${font("nunito-sans-normal.woff2")}") format("woff2"); font-weight: 200 1000; }` +
  fs.readFileSync(path.resolve(here, "../stage.css"), "utf8") + fs.readFileSync(path.join(root, "hubs/review-of-systems/content/figures.css"), "utf8");
const b = await pw.chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
for (const id of ids) {
  const d = D[id];
  if (!d) { console.log("no diagram " + id); continue; }
  const keys = d.key.map(([L, t]) => `<div class="ky"><div class="hl" style="opacity:${L === lit ? 1 : 0}"></div><div class="L">${L}</div><div class="tx">${t}</div></div>`).join("");
  const html = `<!doctype html><meta charset="utf-8"><style>${css} body{background:#261a47}</style>
  <div class="scene" style="--fs:34px;--c:#6b46a8;--cd:#4a2d80;--cl:#eee6fa"><div class="card"><div class="kick">Preview</div><div class="ttl">${d.title}</div>
  <div class="body"><div class="fg"><div class="pic"><div class="zoom">${d.svg.replace(/__U__/g, "p-")}</div></div><div class="keys">${keys}</div></div></div></div></div>`;
  const page = path.join(out, "_preview.html");
  fs.writeFileSync(page, html);
  await p.goto(pathToFileURL(page).href);
  await p.evaluate(() => document.fonts.ready);
  /* the key's type shrinks until it fits, as in the video */
  await p.evaluate(() => { const sc = document.querySelector(".scene"), keys = document.querySelector(".keys"); let fs = 37; sc.style.setProperty("--fs", fs + "px"); while (fs > 22 && keys.scrollHeight > keys.clientHeight + 2) { fs -= 1.5; sc.style.setProperty("--fs", fs + "px"); } });
  if (lit) await p.evaluate((L) => { document.querySelectorAll(".rsf-lab").forEach((g) => { const t = g.querySelector("text"); if (t && t.textContent.trim() === L) g.classList.add("hl"); }); }, lit);
  const f = path.join(out, id + (lit ? "-" + lit : "") + ".png");
  await p.screenshot({ path: f });
  const labs = await p.evaluate(() => [...document.querySelectorAll(".rsf-lab text")].map((t) => t.textContent.trim()));
  const want = d.key.map((k) => k[0]);
  const miss = want.filter((L) => !labs.includes(L));
  console.log(f + (miss.length ? `   MISSING labels in the drawing: ${miss.join(", ")}` : ""));
}
await b.close();
