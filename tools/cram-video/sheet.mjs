#!/usr/bin/env node
/* The cram video's study guide (Sam, 2026-12-03: "is there a way to condense the information into maybe 15 pages", then
   "dont make the button a pdf download, but it should open a page for this").

     node tools/cram-video/sheet.mjs           # hubs/review-of-systems/content/cram.json, the page's data (commit it)
     node tools/cram-video/sheet.mjs --check   # fails when cram.json is stale (a chapter changed since)
     node tools/cram-video/sheet.mjs --pdf     # and out/cram-sheet.pdf: the same, printed on 15 Letter pages (Playwright)

   cram.json is every slide of the video (chapters/<course>.json without Timmy's lines), each course with its colors and
   its lightning round, and the video's own diagrams (diagrams/), which the hub doesn't have; the hub's figures are named by
   key and drawn from its figures.js. The hub's study guide page (More, Cram Session, Study guide: #more/video/sheet) draws
   it with widget/cram-sheet.js, and core.json's video.sheet names the file. Rebuild it whenever a chapter changes.

   The PDF is the same slides through the same renderer (widget/cram-sheet.js, require()d here), on paper: a cover with the
   contents, then a page a course in three columns, its lightning round at the bottom with the answers written out. Each
   page is fitted in the browser: three columns, then two, the type shrinking from 11.5px until the page holds it. A course
   that won't fit at 8.4px goes on two pages; then, while the guide is over 15 pages, the two lightest neighboring courses
   share one. It isn't published anywhere (Sam asked for a page, not a download); send it by hand when someone wants paper.
   Never committed (the public-repo check refuses PDFs). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { COLORS } from "./stage.mjs";
import { timmy } from "../trailer/studio.mjs";
import { diagrams } from "./diagrams/index.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = path.join(here, "out");
const require = createRequire(import.meta.url);
const CS = require("../../widget/cram-sheet.js");
const args = process.argv.slice(2);
const show = JSON.parse(fs.readFileSync(path.join(here, "show.json"), "utf8"));
const HUB = path.join(root, "hubs/review-of-systems/content");
const core = JSON.parse(fs.readFileSync(path.join(HUB, "core.json"), "utf8"));
const col = (id) => COLORS[id] || COLORS._;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---------- the page's data: content/cram.json ---------- */
const figSrc = fs.readFileSync(path.join(HUB, "figures.js"), "utf8");
const RAW = JSON.parse(figSrc.match(/var RAW = (\{.*?\});\n/s)[1]);
const DX = await diagrams();
const strip = (s) => { const o = Object.assign({}, s); delete o.say; return o; };
/* A figure's key, every letter of it (Sam, 2026-12-03: "not all of them seem to have listed what the letters mean"): the
   video names only the letters Timmy talks through, so the guide lists each letter the drawing has, in order, in the
   slide's words where the slide has it and in the figure's own key where it doesn't, then the figure's legend (a note
   on what isn't a lettered part, like the autonomic diagram's N and M badges). */
const fullKey = (s) => {
  if (s.type !== "figure") return s;
  const F = RAW[s.fig] || DX[s.fig];
  if (!F) return s;
  const said = new Map(), rest = [];
  for (const x of s.items) { const m = x.match(/^([A-Z]):\s*/); if (m) said.set(m[1], x); else rest.push(x); }
  const key = F.key || [];
  const odd = [...said.keys()].filter((L) => !key.some((k) => k[0] === L));
  if (odd.length) throw new Error(`${s.fig}: the slide names ${odd.join(", ")}, which its figure's key doesn't have`);
  return Object.assign({}, s, { items: key.map(([L, t]) => said.get(L) || L + ": " + t).concat(rest, F.legend || []) });
};
const courses = core.groups.filter((g) => fs.existsSync(path.join(here, "chapters", g.id + ".json"))).map((g) => {
  const ch = JSON.parse(fs.readFileSync(path.join(here, "chapters", g.id + ".json"), "utf8"));
  return { id: ch.id, code: g.code, title: ch.title, c: col(ch.id),
    scenes: ch.scenes.filter((s) => s.type !== "quiz" && s.type !== "timmy").map(strip).map(fullKey),
    quiz: ch.scenes.filter((s) => s.type === "quiz").map((q) => ({ stem: q.stem, choices: q.choices, answer: q.answer, why: q.why })) };
});
const figs = [...new Set(courses.flatMap((c) => c.scenes.filter((s) => s.type === "figure").map((s) => s.fig)))];
const lost = figs.filter((k) => !RAW[k] && !DX[k]);
if (lost.length) throw new Error("no figure named " + lost.join(", "));
const dx = figs.filter((k) => !RAW[k]).sort();
/* a course or a diagram to a line, so a change shows as one line in a diff */
const json = '{\n"courses": [\n' + courses.map((c) => JSON.stringify(c)).join(",\n") + '\n],\n"dx": {\n' +
  dx.map((k) => JSON.stringify(k) + ": " + JSON.stringify(DX[k].svg)).join(",\n") + "\n}\n}\n";
const dest = path.join(HUB, (core.video && core.video.sheet) || "cram.json");
if (args.includes("--check")) {
  /* CI ("Check hubs"): only while the hub's core.json names the study guide (archiving takes video out) */
  if (!(core.video && core.video.sheet)) { console.log("✓ no study guide named in core.json's video: nothing to check"); process.exit(0); }
  const now = fs.existsSync(dest) ? fs.readFileSync(dest, "utf8") : "";
  if (now !== json) { console.error("✗ " + path.relative(root, dest) + " is stale: run node tools/cram-video/sheet.mjs and commit it"); process.exit(1); }
  console.log("✓ " + path.relative(root, dest) + " matches the chapters");
  process.exit(0);
}
fs.writeFileSync(dest, json);
console.log(`${path.relative(root, dest)}: ${courses.length} courses, ${courses.reduce((n, c) => n + c.scenes.length, 0)} slides, ${courses.reduce((n, c) => n + c.quiz.length, 0)} lightning-round questions, ${dx.length} of the video's diagrams, ${(json.length / 1024).toFixed(0)} KB`);
if (!args.includes("--pdf")) process.exit(0);

/* ---------- the PDF's pages ---------- */
const pw = require(process.env.PLAYWRIGHT_PATH || "playwright");
const figCss = fs.readFileSync(path.join(HUB, "figures.css"), "utf8");
let uid = 0;
const figSvg = (k) => (RAW[k] || DX[k]).svg.replace(/__U__/g, "sh" + (++uid) + "-");

function courseBlock(c, i, scenes, { lr, cont }){
  return `<div class="blk" ${cont ? "" : `id="ch-${c.id}"`} style="${CS.vars(c)}">
<header class="band"><span class="chip">${esc(c.code)}</span>${cont ? `<div class="nm">${esc(c.title)} <span class="ct">continued</span></div>` : `<h2 class="nm">${esc(c.title)}</h2>`}<span class="nn">${i + 1} of ${courses.length}</span></header>
<div class="cols">${CS.scenes(scenes, figSvg)}</div>${lr ? CS.lightning(c.quiz, true) : ""}</div>`;
}
const coursePage = (blocks, ids) => `<section class="pg course" data-ch="${ids.join("+")}">${blocks.join("")}</section>`;

function coverPage(pages){
  const rows = courses.map((c) => `<a class="tc" href="#ch-${c.id}" style="${CS.vars(c)}"><span class="chip">${esc(c.code)}</span><span class="tn">${esc(c.title)}</span><span class="tp">${pages[c.id] || ""}</span></a>`).join("");
  return `<section class="pg cover"><div class="hero"><div class="ht"><div class="k">${esc(show.kicker)} · ${esc(show.sub)}</div><h1>${esc(show.title)}</h1><div class="s">The video's slides, one page a course</div></div><svg class="tim" viewBox="0 -30 200 262" aria-hidden="true">${timmy("cv")}</svg></div>
<div class="how"><p>Every fact on the video's slides, condensed: each course on its own page, with the memory tricks on yellow notes and the course's lightning round at the bottom, answers and why included. Timmy's explanations are in the video (More, Cram Session on the Review of Systems hub).</p><p>Cover the bottom of a page and try its lightning round first.</p></div>
<div class="toc">${rows}</div>
<div class="ft">Study Hubs · Review of Systems · Cram Session</div></section>`;
}

const font = (f) => pathToFileURL(path.join(root, "assets/fonts", f)).href;
const CSS = `@font-face { font-family: "Nunito Sans"; src: url("${font("nunito-sans-normal.woff2")}") format("woff2"); font-weight: 200 1000; }
@font-face { font-family: "Fraunces"; src: url("${font("fraunces-italic.woff2")}") format("woff2"); font-style: italic; font-weight: 100 900; }
@font-face { font-family: "Fraunces"; src: url("${font("fraunces-normal.woff2")}") format("woff2"); font-style: normal; font-weight: 100 900; }
@page { size: Letter; margin: 0.35in 0.38in 0.55in; }
:root { --ink: #3B2E3A; --plum: #1b1330; --font: "Nunito Sans", sans-serif; }
* { box-sizing: border-box; }
html, body { margin: 0; background: #fff; color: var(--ink); font-family: "Nunito Sans", sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.pg { width: 7.74in; height: 10.08in; overflow: hidden; display: flex; flex-direction: column; break-after: page; position: relative; }
.pg:last-child { break-after: auto; }
.blk, .tc { --cs-cd: var(--cs-deep); --cs-cl: var(--cs-tint); --cs-ink2: var(--ink); }
.blk { flex: 1 0 auto; display: flex; flex-direction: column; }
.blk + .blk { margin-top: 0.9em; }
b { font-weight: 900; color: var(--cs-cd); }

/* a course */
.course { --fs: 10px; --n: 3; font-size: var(--fs); line-height: 1.22; }
.band { flex: none; display: flex; align-items: center; gap: 0.8em; padding: 0.55em 0.9em 0.55em 0.6em; background: var(--cs-c); border: 2px solid var(--ink); border-radius: 12px; color: #fff; margin-bottom: 0.7em; }
.chip { flex: none; font-weight: 1000; letter-spacing: 0.08em; background: #fff; color: var(--cs-cd); border: 2px solid var(--ink); border-radius: 30px; padding: 0.15em 0.65em 0.2em; font-size: 12px; }
.band .nm { flex: 1; margin: 0; font-family: "Fraunces", serif; font-weight: 800; font-size: 19px; line-height: 1.1; letter-spacing: -0.01em; color: #fff; text-shadow: 0 1px 0 rgba(0,0,0,.18); }
.band .ct { font-family: "Nunito Sans"; font-weight: 800; font-size: 11px; opacity: .85; }
.band .nn { flex: none; font-size: 10px; font-weight: 900; letter-spacing: .1em; text-transform: uppercase; opacity: .92; }
.cols { flex: none; column-count: var(--n); column-gap: 1.5em; column-rule: 1px solid #e8e0e6; }
.cs-sc { margin: 0 0 0.6em; }
.cs-pt, .cs-h { break-after: avoid; }
.cs-fig, tr, li, .cs-ky, .cs-cd, .cs-tr, .cs-mw, .cs-mi, .cs-ph, .cs-fl, .cs-py, .cs-cv, .cs-lg, thead { break-inside: avoid; }
.cs-pt { font-size: 0.82em; font-weight: 1000; letter-spacing: 0.1em; text-transform: uppercase; color: var(--cs-cd); border-bottom: 2px solid var(--cs-c); padding-bottom: 0.15em; margin: 0.2em 0 0.45em; }
.cs-h { font-weight: 1000; font-size: 1.12em; line-height: 1.15; margin-bottom: 0.25em; color: var(--ink); }
.cs-ul { margin: 0; padding: 0 0 0 0.95em; list-style: none; }
.cs-ul li { position: relative; margin: 0 0 0.12em; }
.cs-ul li::before { content: ""; position: absolute; left: -0.78em; top: 0.48em; width: 0.38em; height: 0.38em; border-radius: 1.5px; background: var(--cs-c); }
.cs-cd { margin: 0 0 0.16em; padding-left: 0.55em; border-left: 3px solid var(--cs-c); }
.cs-cds.big .cs-hd { font-size: 1.12em; }
.cs-tb { width: 100%; border-collapse: collapse; font-size: 0.93em; line-height: 1.2; }
.cs-tb thead th { background: var(--cs-c); color: #fff; font-weight: 900; text-align: left; padding: 0.22em 0.35em; }
.cs-tb tbody th { text-align: left; font-weight: 900; color: var(--cs-cd); padding: 0.22em 0.35em; vertical-align: top; }
.cs-tb td { padding: 0.22em 0.35em; vertical-align: top; }
.cs-tb th, .cs-tb td { overflow-wrap: break-word; }
.cs-tb tbody tr:nth-child(odd) { background: var(--cs-cl); }
.cs-mw { display: flex; flex-wrap: wrap; gap: 0.2em; margin: 0.15em 0 0.3em; }
.cs-mw i { font-style: normal; font-weight: 1000; color: #fff; background: var(--cs-c); border: 1.5px solid var(--ink); border-radius: 0.3em; width: 1.6em; height: 1.6em; display: grid; place-items: center; font-size: 1.05em; }
.cs-mi { display: flex; flex-wrap: wrap; gap: 0.1em 0.7em; }
.cs-L { font-size: 1.08em; }
.cs-ph { font-family: "Fraunces", serif; font-style: italic; font-weight: 700; margin-top: 0.25em; color: var(--cs-cd); }
.cs-fl { display: flex; flex-wrap: wrap; align-items: center; gap: 0.22em 0.25em; }
.cs-fl.col { flex-direction: column; align-items: flex-start; gap: 0.1em; }
.cs-fl.col .cs-ar { padding-left: 0.8em; }
.cs-sw { display: inline-flex; align-items: center; gap: 0.25em; }
.cs-st { background: var(--cs-cl); border: 1.5px solid var(--cs-c); border-radius: 0.4em; padding: 0.12em 0.4em; }
.cs-ar { font-weight: 1000; color: var(--cs-cd); display: inline-flex; align-items: baseline; gap: 0.2em; }
.cs-fl em { font-style: italic; font-weight: 700; font-size: 0.86em; color: #7d6f7a; }
.cs-fig { text-align: center; margin: 0.2em 0 0.3em; }
.cs-fig svg { display: inline-block; width: auto !important; height: calc(var(--fs) * 11.5); max-width: 100%; }
.cs-ky { display: flex; gap: 0.4em; margin: 0 0 0.06em; align-items: baseline; line-height: 1.22; }
.cs-ky i { flex: none; font-style: normal; font-weight: 1000; font-size: 0.86em; color: #fff; background: #6b46a8; border-radius: 50%; width: 1.36em; height: 1.36em; display: grid; place-items: center; transform: translateY(0.1em); }
.cs-cv { display: block; width: 100%; height: auto; font-family: "Nunito Sans"; }
.cs-cv .gr { stroke: #ece4ea; stroke-width: 1; } .cs-cv .ax { fill: none; stroke: var(--ink); stroke-width: 1.6; }
.cs-cv .cu { fill: none; stroke-width: 2.6; stroke-linecap: round; } .cs-cv .mk { stroke: #7d6f7a; stroke-dasharray: 3 3; }
.cs-cv .mkl { font-size: 9px; font-weight: 900; fill: #5b4e59; } .cs-cv .axl { font-size: 9.5px; font-weight: 800; fill: #5b4e59; }
.cs-lg { display: flex; flex-wrap: wrap; gap: 0.15em 0.8em; margin-top: 0.15em; }
.cs-lg i { display: inline-block; width: 1.4em; height: 0.3em; border-radius: 2px; margin-right: 0.35em; vertical-align: middle; }
.cs-py { display: flex; flex-direction: column; align-items: center; gap: 0.15em; }
.cs-py div { text-align: center; background: var(--cs-cl); border: 1.5px solid var(--cs-c); border-radius: 0.3em; padding: 0.1em 0.3em; }
.cs-py div:first-child { background: var(--cs-c); color: #fff; } .cs-py div:first-child b { color: #fff; }
.cs-tr { margin-top: 0.3em; background: #FFE68A; border: 1.5px solid var(--ink); border-radius: 0.5em 0.5em 0.5em 1em; padding: 0.25em 0.5em 0.3em; font-family: "Fraunces", serif; font-style: italic; font-weight: 600; line-height: 1.2; }
.cs-tr .cs-tl { font-family: "Nunito Sans"; font-style: normal; font-weight: 1000; font-size: 0.78em; letter-spacing: 0.1em; text-transform: uppercase; color: #9A6B00; margin-right: 0.25em; }
.cs-tr b { color: var(--ink); }
.cs-lr { flex: none; margin-top: auto; border: 2px solid var(--ink); border-radius: 12px; background: var(--cs-cl); padding: 0.5em 0.8em 0.55em; }
.cs-lrh { font-weight: 1000; font-size: 0.86em; letter-spacing: 0.12em; text-transform: uppercase; color: var(--cs-cd); margin-bottom: 0.25em; }
.cs-lr ol { margin: 0; padding-left: 1.4em; columns: 2; column-gap: 1.6em; }
.cs-lr li { break-inside: avoid; margin-bottom: 0.25em; }
.cs-lr li::marker { font-weight: 1000; color: var(--cs-cd); }
.cs-a { font-weight: 1000; color: var(--cs-cd); } .cs-a::before { content: "→ "; }
.cs-w { color: #5b4e59; }

/* the cover */
.cover { justify-content: flex-start; }
.hero { display: flex; align-items: center; gap: 0.2in; background: var(--plum); border: 2px solid var(--ink); border-radius: 18px; padding: 0.3in 0.35in; color: #fff; overflow: hidden; }
.hero .ht { flex: 1; }
.hero .k { font-size: 12px; font-weight: 1000; letter-spacing: 0.16em; text-transform: uppercase; color: #FFD95A; }
.hero h1 { margin: 0.06in 0 0.04in; font-family: "Fraunces", serif; font-weight: 900; font-size: 58px; line-height: 1; letter-spacing: -0.02em; }
.hero .s { font-size: 16px; font-weight: 700; opacity: 0.9; }
.hero .tim { width: 1.7in; height: auto; flex: none; }
.how { font-size: 13px; line-height: 1.45; margin: 0.25in 0.05in 0.12in; }
.how p { margin: 0 0 0.6em; }
.toc { display: grid; grid-template-columns: 1fr 1fr; gap: 0.08in 0.25in; margin-top: 0.1in; }
.tc { display: flex; align-items: center; gap: 0.12in; text-decoration: none; color: var(--ink); border: 2px solid var(--ink); border-radius: 12px; padding: 0.09in 0.14in; border-left: 0.14in solid var(--cs-c); }
.tc .chip { font-size: 11px; }
.tc .tn { flex: 1; font-weight: 900; font-size: 14px; line-height: 1.15; }
.tc .tp { font-weight: 1000; font-size: 13px; color: var(--cs-cd); }
.ft { margin-top: auto; text-align: center; font-size: 11px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: #9a8c97; }
` + figCss;

const doc = (pages) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Cram Session · Review of Systems</title><style>${CSS}</style></head><body>${pages.join("\n")}</body></html>`;

/* ---------- fit every page in the browser ---------- */
const FIT = () => {
  const res = [];
  for (const pg of document.querySelectorAll(".pg.course")) {
    /* a table whose words won't fit its column shrinks its own type a little (never a word broken in two) */
    const squeeze = () => pg.querySelectorAll("table").forEach((t) => {
      let k = 0.93; t.style.fontSize = "";
      while (t.offsetWidth > t.parentElement.clientWidth + 0.5 && k > 0.72) { k -= 0.03; t.style.fontSize = k.toFixed(2) + "em"; }
    });
    const over = () => { squeeze(); return pg.scrollHeight > pg.clientHeight + 0.5; };
    let best = null;
    for (const n of [3, 2]) {
      pg.style.setProperty("--n", n);
      let fs = 11.5; pg.style.setProperty("--fs", fs + "px");
      while (over() && fs > 8.4) { fs = Math.round((fs - 0.1) * 100) / 100; pg.style.setProperty("--fs", fs + "px"); }
      if (!over() && (!best || fs > best.fs + 0.25)) best = { n, fs };
    }
    if (best) { pg.style.setProperty("--n", best.n); pg.style.setProperty("--fs", best.fs + "px"); squeeze(); }
    /* a table wider than its column would be cut off */
    const wide = [...pg.querySelectorAll(".cs-sc")].filter((sc) => [...sc.children].some((x) => x.scrollWidth > sc.clientWidth + 1)).map((sc) => sc.querySelector(".cs-h").textContent);
    res.push({ chs: pg.dataset.ch, ok: !!best && !over(), n: best && best.n, fs: best && best.fs, wide: wide.join("; ") });
  }
  return res;
};

function layout(split, pairs){
  const pages = [], at = {};
  for (let i = 0; i < courses.length; i++) {
    const c = courses[i], sc = c.scenes;
    at[c.id] = 2 + pages.length;
    if (pairs.has(c.id)) {
      const d = courses[++i]; at[d.id] = at[c.id];
      pages.push(coursePage([courseBlock(c, i - 1, sc, { lr: true }), courseBlock(d, i, d.scenes, { lr: true })], [c.id, d.id]));
    } else if (!split.has(c.id)) pages.push(coursePage([courseBlock(c, i, sc, { lr: true })], [c.id]));
    else {
      /* two pages, split where the slides' text is half done */
      const w = sc.map((s) => JSON.stringify(s).length + (s.type === "figure" ? 1400 : 0));
      const tot = w.reduce((x, y) => x + y, 0); let acc = 0, k = 0;
      while (k < sc.length - 1 && acc + w[k] / 2 < tot / 2) acc += w[k++];
      pages.push(coursePage([courseBlock(c, i, sc.slice(0, k), { lr: false })], [c.id]), coursePage([courseBlock(c, i, sc.slice(k), { lr: true, cont: true })], [c.id]));
    }
  }
  return { pages, at };
}

/* ---------- the PDF ----------
   Fit every page; a course that won't fit goes on two pages; then, while the guide is over TARGET pages, the two lightest
   neighbors share one (each keeps its own band and lightning round), as long as their type stays at PAIR_MIN or more (the size the busiest single courses come to). */
const TARGET = 15, PAIR_MIN = 8.6;
const browser = await pw.chromium.launch({ args: ["--disable-gpu", "--font-render-hinting=none"] });
const page = await browser.newPage({ viewport: { width: 1000, height: 1200 } });
await page.emulateMedia({ media: "print" });
const htmlFile = path.join(out, "sheet.html");
const split = new Set(), pairs = new Set(), noPair = new Set();
let fits;
for (let pass = 0; ; pass++) {
  if (pass > 30) throw new Error("the layout doesn't settle");
  const { pages, at } = layout(split, pairs);
  fs.writeFileSync(htmlFile, doc([coverPage(at), ...pages]));
  if (!pass) fs.copyFileSync(htmlFile, path.join(out, "sheet-0.html"));   // every course on one page, for measuring
  await page.goto(pathToFileURL(htmlFile).href);
  await page.evaluate(() => document.fonts.ready);
  fits = await page.evaluate(FIT);
  const bad = fits.filter((f) => !f.ok || (f.chs.includes("+") && f.fs < PAIR_MIN));
  if (bad.length) {
    for (const f of bad) {
      const ids = f.chs.split("+");
      if (ids.length > 1) { pairs.delete(ids[0]); noPair.add(ids[0]); console.log(`(${f.chs} together would be ${f.ok ? f.fs + "px" : "too much"}: apart)`); }
      else if (!split.has(ids[0])) split.add(ids[0]);
      else throw new Error(ids[0] + " doesn't fit on two pages");
    }
    continue;
  }
  if (1 + fits.length <= TARGET) break;
  const alone = new Map(fits.filter((f) => !f.chs.includes("+") && !split.has(f.chs)).map((f) => [f.chs, f.fs]));
  let best = null;
  for (let i = 0; i + 1 < courses.length; i++) {
    const a = courses[i].id, b = courses[i + 1].id;
    if (noPair.has(a) || !alone.has(a) || !alone.has(b)) continue;
    const score = Math.min(alone.get(a), alone.get(b));
    if (score >= 10.5 && (!best || score > best.score)) best = { a, score };
  }
  if (!best) break;
  pairs.add(best.a);
}
for (const f of fits) console.log(`${f.chs.padEnd(6)} ${f.n} columns, ${f.fs}px${split.has(f.chs) ? " (two pages)" : ""}${f.wide ? "  WIDE: " + f.wide : ""}`);
const pdf = path.join(out, "cram-sheet.pdf");
await page.pdf({ path: pdf, format: "Letter", printBackground: true, preferCSSPageSize: true, outline: true, tagged: true,
  displayHeaderFooter: true, headerTemplate: "<span></span>",
  footerTemplate: `<div style="width:100%;font:700 8px 'Nunito Sans',sans-serif;color:#9a8c97;padding:0 0.38in;display:flex;justify-content:space-between"><span>Cram Session · Review of Systems · Study Hubs</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>` });
await browser.close();
console.log(`${path.relative(root, pdf)}: ${1 + fits.length} pages, ${(fs.statSync(pdf).size / 1048576).toFixed(1)} MB`);
