#!/usr/bin/env node
/* The cram video's written guide (Sam, 2026-12-03: "also give me a pdf study guide in the same style as the video but with
   everything written out. have that as a button next to the video to as a 'PDF version"): out/cram-guide.pdf.

   It is the video on paper, drawn by the video's own page: every scene is drawn by stage.js at the moment it is fully on
   screen (every step in, the trick pinned, a lightning round's answer shown) and copied into a print page as it is, so the
   slides look exactly as they do in the video and stay sharp and searchable (vector, not pictures). Under each one, what
   Timmy says there, written out: his lines are spelled for his voice ("G-F-R", "C-D-twenty-eight"), and written() turns
   them back into the way they're written (GFR, CD28). Each course opens on its chapter card with the course's opening
   line; the cover is the title card with Timmy's opening, the contents link to every course, and the end card closes it.

     node tools/cram-video/guide.mjs            # after audio.py (it reads out/timeline.json), about a minute

   Then tools/cram-video/publish.mjs puts it on the audio site with the chapters, and the hub's core.json names it
   (video.pdf), which the Home card's and the Cram Session page's "PDF version" buttons open. Never committed (the
   public-repo check refuses PDFs). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { write, COLORS } from "./stage.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "out");
const require = createRequire(import.meta.url);
const pw = require(process.env.PLAYWRIGHT_PATH || "playwright");
const show = JSON.parse(fs.readFileSync(path.join(here, "show.json"), "utf8"));
const chapterFile = (id) => JSON.parse(fs.readFileSync(path.join(here, "chapters", id + ".json"), "utf8"));

/* ---------- Timmy's lines, written ---------- */
const SPOKEN = {
  "V-one": "V1", "V-two": "V2", "V-three": "V3", "V-max": "Vmax", "B-six": "B6", "B-seven": "B7", "B-twelve": "B12",
  "T-four": "T4", "T-ten": "T10", "E-six": "E6", "E-seven": "E7", "C-one": "C1", "C-three": "C3", "C-three-a": "C3a",
  "C-three-b": "C3b", "C-five": "C5", "C-five-a": "C5a", "C-D-four": "CD4", "C-D-eight": "CD8", "C-D-twenty-eight": "CD28",
  "T-H-one": "Th1", "T-H-two": "Th2", "T-H-seventeen": "Th17", "I-L-four": "IL-4", "I-L-ten": "IL-10", "I-L-seventeen": "IL-17",
  "L-F-A-one": "LFA-1", "I-CAM-one": "ICAM-1", "fox-P-three": "FOXP3", "T-regs": "Tregs", "F-A-D-H-two": "FADH2",
  "G-L-P-one": "GLP-1", "S-G-L-T-two": "SGLT2", "A-one-C": "A1C", "H-S-V-one": "HSV-1", "H-H-V-eight": "HHV-8",
  "P-C-O-two": "PCO2", "F-E-V-one": "FEV1", "M-B-two": "MB2", "I-P-three": "IP3", "P-four-fifty": "P450", "P-F-K-one": "PFK-1",
  "P-fifty-three": "p53", "cox-one": "COX-1", "C-diff": "C. diff", "three-A-four": "3A4", "M-three": "M3", "H-two": "H2",
  "F-G-F-R-three": "FGFR3", "anti-C-C-P": "anti-CCP", "H-L-A-B-twenty-seven": "HLA-B27", "G-P-three-forty": "gp340",
  "rank-L": "RANKL", "jack-stat": "JAK-STAT", "Rho-gam": "RhoGAM", "C-PAP": "CPAP", "nine-one-one": "911", "Ex-linked": "X-linked",
  "one-B": "Ib", "two-B": "IIb", "three-A": "IIIa", "ten-A": "Xa", "three-six": "36", "four-six": "46", "six-four": "64",
  "eight-three": "83", "alpha-one": "alpha-1", "beta-one": "beta-1"
};
const KEYS = Object.keys(SPOKEN).sort((a, b) => b.length - a.length);
const RE_SPOKEN = new RegExp("(^|[^A-Za-z0-9-])(" + KEYS.map((k) => k.replace(/[-]/g, "\\-")).join("|") + ")(?![A-Za-z0-9-])", "g");
export function written(s){
  return String(s).replace(/\[[>*]\]\s*/g, "")
    .replace(RE_SPOKEN, (m, pre, w) => pre + SPOKEN[w])
    .replace(/\b((?:[A-Z]-)+[A-Z])(?=s?\b|')/g, (m) => m.replace(/-/g, ""))   // G-F-R -> GFR, N-S-A-I-Ds -> NSAIDs
    .replace(/\bC-Y-P /g, "CYP").replace(/\bCYP 3A4/g, "CYP3A4").replace(/two-B three-A|IIb IIIa/g, "IIb/IIIa")
    .replace(/\s+/g, " ").trim();
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

/* ---------- the slides, drawn by the video's page ---------- */
const { tl, file } = await write();
const browser = await pw.chromium.launch({ args: ["--disable-gpu", "--font-render-hinting=none"] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto(pathToFileURL(file).href);
await page.evaluate(() => document.fonts.ready);
const grab = (t, sel) => page.evaluate(([t, sel]) => { window.draw(t); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => {
  const els = document.querySelectorAll(sel), el = els[els.length - 1];
  if (!el) return r(null);
  const c = el.cloneNode(true);
  c.querySelectorAll(".spark, .clock").forEach((x) => x.remove());
  c.classList.remove("hide");
  r(c.outerHTML);
}))); }, [t, sel]);
const block = (k) => tl.blocks.find((b) => b.kind === k);
const cover = await grab(block("title").t0 + 2.6, "#title");
const endCard = await grab(block("end").t0 + 3.4, "#end");
const cards = {};
for (const c of tl.cards) cards[c.ch] = await grab(c.t1 - 0.1, "#chaps .chap");
const slides = [];
for (const s of tl.scenes) slides.push({ s, html: await grab(s.t1 - 0.08, "#scenes .scene") });
const missing = slides.filter((x) => !x.html).map((x) => x.s.id);
if (missing.length) throw new Error("not drawn: " + missing.join(", "));
const timmySvg = await page.evaluate(() => window.G.timmy("gd"));
const css = fs.readFileSync(file, "utf8").match(/<style>([\s\S]*?)<\/style>/)[1];

/* ---------- the guide ---------- */
const W = 680;                                   // the column's width, CSS px: two slides and their lines to a Letter page
const frame = (html, w, h, cls, at) => { at = at || W; return `<div class="frame ${cls || ""}" style="width:${at}px;height:${(at * h / w).toFixed(2)}px"><div class="inner" style="width:${w}px;height:${h}px;zoom:${(at / w).toFixed(5)}">${html}</div></div>`; };
/* his lines as paragraphs: a line the video split mid-sentence (for timing) joins the one before it */
const paras = (lines) => lines.map(written).filter(Boolean).reduce((ps, l) => { if (ps.length && !/[.?!:;"”)]$/.test(ps[ps.length - 1])) ps[ps.length - 1] += " " + l; else ps.push(l); return ps; }, []);
const says = (lines, ch) => lines.length ? `<div class="says"${ch ? ` style="--c:${(COLORS[ch] || COLORS._)[0]};--cd:${(COLORS[ch] || COLORS._)[1]};--cl:${(COLORS[ch] || COLORS._)[2]}"` : ""}><div class="who"><svg viewBox="0 -30 200 262">${timmySvg}</svg><span>Timmy</span></div><div class="tx">${paras(lines).map((l) => `<p>${fmt(l)}</p>`).join("")}</div></div>` : "";
const mins = (a, b) => Math.max(1, Math.round((b - a) / 60));
const chs = tl.blocks.filter((b) => b.kind === "chapter");
let body = `<section class="cover">${frame(cover, 1920, 1080, "big", 520)}
<h1>Cram Session: the written guide</h1>
<p class="lede">Timmy's video review of the mocks' 14 courses on paper: every slide, in order, with everything he says written out under it, the memory tricks, and each course's lightning round with its answers.</p>
${says(show.intro)}
<h2 class="toc-h">The courses</h2>
<ol class="toc">${tl.cards.map((c) => { const k = COLORS[c.ch] || COLORS._; return `<li><a href="#ch-${c.ch}"><i style="background:${k[0]}">${esc(c.code)}</i><b>${esc(c.title)}</b><span>${c.parts.length} parts</span></a></li>`; }).join("")}</ol>
<p class="note">Written from the hub's own notes. Watch the video on the hub: Review of Systems, More, Cram Session. Tap a course above to jump to it.</p></section>`;
for (const c of tl.cards) {
  const ch = chapterFile(c.ch), blk = chs.find((b) => b.id === c.ch), mine = slides.filter((x) => x.s.ch === c.ch);
  const k = COLORS[c.ch] || COLORS._;
  body += `<section class="chapter" id="ch-${c.ch}" style="--c:${k[0]};--cd:${k[1]};--cl:${k[2]}">
<h2><i>${esc(c.code)}</i>${esc(c.title)}<span>Chapter ${c.n} of ${tl.cards.length} · ${mine.length} slides · about ${mins(blk.t0, blk.t1)} minutes in the video</span></h2>
<div class="open">${frame(cards[c.ch], 1920, 1080, "big", 300)}${says(ch.intro ? [ch.intro] : [], c.ch)}</div></section>`;
  for (const { s, html } of mine) {
    const d = s.data, lines = d.say || [];
    const lab = d.type === "quiz" ? `Lightning round · ${c.code}` : d.kicker || c.title;
    body += `<section class="slide${d.type === "quiz" ? " quiz" : ""}" style="--c:${k[0]};--cd:${k[1]};--cl:${k[2]}"><div class="lab"><span>${esc(lab)}</span><b>${s.i + 1} / ${s.of}</b></div>${frame(html, 1728, 800)}${says(lines, c.ch)}</section>`;
  }
  if (ch.outro) body += `<section class="slide tail" style="--c:${k[0]};--cd:${k[1]};--cl:${k[2]}">${says([ch.outro], c.ch)}</section>`;
}
body += `<section class="chapter end">${frame(endCard, 1920, 1080, "big", 520)}${says(show.outro)}</section>`;

const print = `
@page { size: Letter; margin: 0.5in 0.5in 0.62in; }
html, body { width: auto; height: auto; overflow: visible; background: #fff; }
body { margin: 0 auto; width: ${W}px; color: var(--ink); font-family: "Nunito Sans", sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.frame { position: relative; overflow: hidden; border-radius: 14px; }
.cover > .frame, .chapter.end > .frame { margin: 0 auto; }
.chapter .open { display: grid; grid-template-columns: 300px 1fr; gap: 12px; align-items: center; }
.chapter .open .says { margin: 0; align-self: stretch; align-content: center; }
.frame > .inner { position: absolute; left: 0; top: 0; }   /* zoom, not a scale: Chrome printed a scaled slide at two-thirds its size, and dropped a table's rows */
.frame > .inner > .scene { left: 0 !important; top: 0 !important; transform: none !important; opacity: 1 !important; }
.frame .card { box-shadow: none !important; }
.frame .trick { opacity: 1 !important; transform: rotate(-2.5deg) !important; }
.frame .zoom { transform: none !important; }
.frame .hlring { display: none; }
.frame .full, .frame .chap { position: absolute; inset: 0; }
.frame.big { border-radius: 16px; }
.cover h1 { font-family: "Fraunces", serif; font-size: 30px; font-weight: 800; margin: 20px 0 6px; letter-spacing: -.2px; }
.cover .lede { font-size: 15px; line-height: 1.5; margin: 0 0 14px; }
.toc-h { font-size: 13px; font-weight: 1000; letter-spacing: 1.6px; text-transform: uppercase; color: #6b46a8; margin: 18px 0 8px; }
.toc { list-style: none; margin: 0; padding: 0; columns: 2; column-gap: 18px; }
.toc li { break-inside: avoid; margin: 0 0 9px; }
.toc a { display: grid; grid-template-columns: 40px 1fr auto; align-items: center; column-gap: 8px; color: inherit; text-decoration: none; }
.toc i { font-style: normal; font-size: 11px; font-weight: 1000; color: #fff; text-align: center; padding: 3px 0; border-radius: 10px; border: 1.5px solid var(--ink); }
.toc b { font-size: 13px; font-weight: 900; }
.toc span { font-size: 10px; line-height: 1.3; color: #6f6470; }
.note { font-size: 11px; color: #6f6470; margin-top: 14px; }
.chapter { break-before: page; }
.chapter h2 { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; font-size: 22px; font-weight: 1000; margin: 0 0 10px; }
.chapter h2 i { font-style: normal; font-size: 14px; color: #fff; background: var(--c); border: 2px solid var(--ink); border-radius: 20px; padding: 2px 12px 3px; }
.chapter h2 span { flex-basis: 100%; font-size: 11.5px; font-weight: 800; color: #6f6470; letter-spacing: .3px; }
.chapter.end { break-before: page; }
.slide { break-inside: avoid; margin: 18px 0 0; }
.slide .lab { display: flex; justify-content: space-between; font-size: 10.5px; font-weight: 1000; letter-spacing: 1.2px; text-transform: uppercase; color: var(--cd); margin: 0 4px 5px; }
.slide .lab b { color: #8b8090; font-weight: 900; }
.slide.tail { margin-top: 10px; }
.says { display: grid; grid-template-columns: 44px 1fr; gap: 10px; margin: 9px 0 0; padding: 9px 12px 10px 8px; border-left: 4px solid var(--c, #8C62D6); background: var(--cl, #EEE6FA); border-radius: 0 12px 12px 0; break-inside: avoid; }
.says .who { display: flex; flex-direction: column; align-items: center; gap: 1px; }
.says .who svg { width: 38px; height: 50px; }
.says .who span { font-size: 9px; font-weight: 1000; letter-spacing: 1px; text-transform: uppercase; color: var(--cd, #5E3FA3); }
.says .tx { font-size: 12.6px; line-height: 1.42; }
.says .tx p { margin: 0 0 4px; }
.says .tx p:last-child { margin: 0; }
`;
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Cram Session: the written guide · Review of Systems</title><style>${css}\n${print}</style></head><body>${body}</body></html>`;
const htmlPath = path.join(out, "guide.html");
fs.writeFileSync(htmlPath, html);
const pg = await browser.newPage();
await pg.goto(pathToFileURL(htmlPath).href);
await pg.evaluate(() => document.fonts.ready);
const pdf = path.join(out, "cram-guide.pdf");
await pg.pdf({ path: pdf, format: "Letter", printBackground: true, preferCSSPageSize: true, outline: true, tagged: true,
  displayHeaderFooter: true, headerTemplate: "<span></span>",
  footerTemplate: `<div style="width:100%;padding:0 0.5in;display:flex;justify-content:space-between;font:700 8px sans-serif;color:#8b8090"><span>Cram Session · Review of Systems · Study Hubs</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>` });
await browser.close();
console.log(`${pdf}: ${(fs.statSync(pdf).size / 1048576).toFixed(1)} MB, ${slides.length} slides, ${tl.cards.length} courses`);
