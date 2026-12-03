/* Builds the cram video's page, out/stage.html: stage.css, stage.js and the drawings it needs (Timmy from widget/pet.js
   in the Timmy Time headphones and his studio, both from tools/trailer/studio.mjs; the hub's own figures from
   hubs/review-of-systems/content/figures.js), with the timeline (out/timeline.json). render.mjs opens it and calls
   window.draw(t) for every frame. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { studio, timmy, mouth, FACE } from "../trailer/studio.mjs";
import { INK } from "../figures/site/style.mjs";
import { diagrams } from "./diagrams/index.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = path.join(here, "out");

/* each course's color: [fill, deep (text on paper), light (a tint behind a line)] */
const BASE = { hn: "#EA7A2B", da: "#E0AC0C", f1: "#86B12A", f2: "#2FA65B", om: "#1FA08B", ns: "#1E9BCB", cr: "#E64D72",
  rn: "#4776E0", he: "#B8323F", mg: "#A7713F", et: "#8C62D6", eb: "#B946B9", rd: "#5A62AA", em: "#E8402F", _: "#6b46a8" };
function hsl(hex){
  let [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; }
  return [h * 360, s, l];
}
function hex(h, s, l){
  const f = (n) => { const k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); const c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(c * 255).toString(16).padStart(2, "0"); };
  return "#" + f(0) + f(8) + f(4);
}
export const COLORS = Object.fromEntries(Object.entries(BASE).map(([k, c]) => { const [h, s] = hsl(c); return [k, [c, hex(h, Math.min(0.75, s), 0.33), hex(h, Math.min(0.7, s), 0.93)]]; }));

function tiles(op){
  let s = "";
  for (let r = 0; r < 9; r++) for (let c = 0; c < 15; c++) s += `<rect x="${c * 128 + 4}" y="${r * 128 - 36}" width="120" height="120" rx="12" fill="${(r + c) % 2 ? "#3a2c68" : "#33265e"}" stroke="#160d2c" stroke-width="3"/>`;
  return `<svg class="tiles" viewBox="0 0 1920 1080" width="1920" height="1080" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
}
const letters = (w) => w.split("").map((c) => `<span>${c === " " ? "&nbsp;" : c.replace("'", "&#39;")}</span>`).join("");

export function build(tl, DX){
  const font = (f) => pathToFileURL(path.join(root, "assets/fonts", f)).href;
  const figSrc = fs.readFileSync(path.join(root, "hubs/review-of-systems/content/figures.js"), "utf8");
  const RAW = JSON.parse(figSrc.match(/var RAW = (\{.*?\});\n/s)[1]);
  const used = new Set(tl.scenes.filter((s) => s.type === "figure").map((s) => s.data.fig));
  const figs = Object.fromEntries([...used].map((k) => [k, RAW[k] ? { svg: RAW[k].svg, key: RAW[k].key } : { svg: DX[k].svg, key: DX[k].key }]));
  const figCss = fs.readFileSync(path.join(root, "hubs/review-of-systems/content/figures.css"), "utf8");
  const tpl = timmy("__TID__");
  const G = { colors: COLORS, timmyTpl: tpl, mouthSrc: mouth.toString(), INK, FACE, figs, tiles: tiles() };
  const lean = Object.assign({}, tl, { lines: undefined, sfx: undefined });
  const show = tl.title;
  const chips = tl.cards.map((c) => `<i style="background:${(COLORS[c.ch] || COLORS._)[0]}">${c.code}</i>`).join("");
  const css = `@font-face { font-family: "Nunito Sans"; src: url("${font("nunito-sans-normal.woff2")}") format("woff2"); font-weight: 200 1000; }
@font-face { font-family: "Fraunces"; src: url("${font("fraunces-italic.woff2")}") format("woff2"); font-style: italic; font-weight: 100 900; }
@font-face { font-family: "Fraunces"; src: url("${font("fraunces-normal.woff2")}") format("woff2"); font-style: normal; font-weight: 100 900; }
` + fs.readFileSync(path.join(here, "stage.css"), "utf8") + "\n" + figCss;
  const body = `
<div id="bg" class="full hide">${tiles()}<div class="glow"></div><div class="glow2"></div></div>
<div id="head" class="hide"></div>
<div id="scenes" class="full"></div>
<div id="prog" class="hide"></div>
<div id="studio" class="full hide"><svg viewBox="0 0 1920 1080"><g class="cam">${studio()}</g></svg><div class="vig"></div><div class="blk"></div></div>
<div id="title" class="full cardbg hide">${tiles()}<div class="conf"></div><div class="cw"><div class="k">${show.kicker}</div><div class="big">${letters(show.title)}</div><div class="ul"></div><div class="sub">${show.sub}</div></div><svg class="tim" viewBox="0 -30 200 262">${timmy("ti")}</svg></div>
<div id="chaps" class="full" style="pointer-events:none"></div>
<div id="booth" class="hide"><div class="ring"><svg viewBox="0 -30 200 262">${timmy("bo")}</svg></div><div class="live"></div></div>
<div id="end" class="full cardbg hide">${tiles()}<div class="conf"></div><div class="cw"><div class="big">${letters(show.end)}</div><div class="sub">Good luck on the mocks.</div><div class="chips">${chips}</div></div><div class="foot">Study Hubs · Review of Systems · Cram Session</div><svg class="tim" viewBox="0 -30 200 262">${timmy("en")}</svg></div>
<div id="fade" class="full" style="opacity:0"></div>`;
  const js = fs.readFileSync(path.join(here, "stage.js"), "utf8");
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}
<script>window.TL = ${JSON.stringify(lean)}; window.G = ${JSON.stringify(G)}; window.G.timmy = function(id){ return window.G.timmyTpl.replace(/__TID__/g, id); };</script>
<script>${js}</script></body></html>`;
}

export async function write(){
  const tl = JSON.parse(fs.readFileSync(path.join(out, "timeline.json"), "utf8"));
  const html = build(tl, await diagrams());
  const p = path.join(out, "stage.html");
  fs.writeFileSync(p, html);
  return { tl, file: p };
}
