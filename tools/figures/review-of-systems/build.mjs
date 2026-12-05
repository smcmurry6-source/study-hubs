// Builds Review of Systems' drawn figures into its content: hubs/review-of-systems/content/figures.js and figures.css,
// both whole (nothing in them is edited by hand: the figures are the modules here, where each one sits in the notes is
// PLACE in index.mjs). The engine (widget/hub.js) fetches them the first time a page needs a figure.
//   node tools/figures/review-of-systems/build.mjs            rebuild them from the files here
//   node tools/figures/review-of-systems/build.mjs --check    exit 1 if they are out of date (CI, "Check hubs")
//   node tools/figures/review-of-systems/build.mjs --preview  also write dist/sheet-light.html and dist/sheet-dark.html:
//                                                             every figure at a question's width and a phone's, with its key
// Each figure is a still SVG with lettered parts (shared.mjs); a question shows the letters above its stem and the key
// after answering ("img" in questions.json), the notes show it with the key folded (core.json's figByLec).
// Standing rules: tools/figures/CLAUDE.md (the figure rules) and vault/hubs/review-of-systems.md.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { baseCss, esc } from "./shared.mjs";
import { FIGURES, PLACE } from "./index.mjs";

const HERE = dirname(fileURLToPath(import.meta.url)), HUB = join(HERE, "../../../hubs/review-of-systems/content");
const JS = join(HUB, "figures.js"), CSS = join(HUB, "figures.css");

/* every figure checked before it's written: a key for every letter drawn, no letter drawn twice, ids only as __U__ */
for (const f of FIGURES) {
  const drawn = [...f.svg.matchAll(/<g class="rsf-lab[^"]*">(?:<path[^>]*\/><circle[^>]*\/>)?<circle[^>]*\/><text[^>]*>([^<]+)<\/text><\/g>/g)].map((m) => m[1]);
  const keyed = f.key.map((k) => k[0]);
  const dup = drawn.filter((l, i) => drawn.indexOf(l) !== i);
  if (dup.length) throw new Error(`${f.id}: letter ${dup[0]} is drawn twice`);
  for (const l of drawn) if (!keyed.includes(l)) throw new Error(`${f.id}: letter ${l} is drawn but not in the key`);
  for (const l of keyed) if (!drawn.includes(l)) throw new Error(`${f.id}: the key has ${l}, which isn't drawn`);
  if (/\sid="(?!__U__)/.test(f.svg)) throw new Error(`${f.id}: an SVG id that isn't __U__-prefixed (copies would share it)`);
  if (!f.lec || !f.title || !f.caption) throw new Error(`${f.id}: lec, title and caption are needed`);
}

const RAW = {};
for (const f of FIGURES) RAW[f.id] = { title: f.title, caption: f.caption, lec: f.lec, key: f.key, svg: f.svg };

const js = `/* Review of Systems' drawn figures for the engine (widget/hub.js). Built whole by
   node tools/figures/review-of-systems/build.mjs from the modules in tools/figures/review-of-systems/: edit those, then
   run the build (CI's --check fails on a stale copy). FIGS are still pictures with lettered parts and a key: a question
   names one in "img" (the letters above the stem, the key after answering), and core.json's figByLec puts it under its
   part's notes, placed next to the paragraph it teaches by FIG_PLACE (the start of a heading's or paragraph's text at each
   reading level). Each copy drawn gets its own SVG ids (the svg getter), so two copies on a page never share a clip. */
window.SH_FIGURES = function(env){
'use strict';
var UID = 0;
var RAW = ${JSON.stringify(RAW)};
var FIGS = {};
Object.keys(RAW).forEach(function(k){
  var f = RAW[k];
  FIGS[k] = { title: f.title, caption: f.caption, lec: f.lec, key: f.key, get svg(){ var n = "rsf" + (++UID) + "-"; return f.svg.replace(/__U__/g, n); } };
});
var FIG_PLACE = ${JSON.stringify(PLACE)};
var ANIMA = { html: function(){ return ""; }, mount: function(){}, meta: function(){ return null; } };
return { OD: null, FIGS: FIGS, FIG_PLACE: FIG_PLACE, CASE_IMG: {}, caseImgHTML: function(){ return ""; }, cuspMapHTML: function(){ return ""; }, wireCuspMaps: function(){}, CUSP_GAME: { mount: function(){} }, ANIMA: ANIMA };
};
`;
/* no label under 11px on the engine (the taste skill's floor) */
const css = "/* Built by tools/figures/review-of-systems/build.mjs from the figures in tools/figures/review-of-systems/. Do not edit: change those and rebuild. */\n" +
  baseCss().replace(/font-size:\s*(?:9|9\.5|10|10\.5)px/g, "font-size:11px") +
  ".fig-card .rsf{margin:10px auto 0}\n.qfig .rsf{margin:0 auto}\n";

if (process.argv.includes("--check")) {
  const stale = [[JS, js], [CSS, css]].filter(([f, s]) => !existsSync(f) || readFileSync(f, "utf8") !== s).map(([f]) => f.split("/").pop());
  if (stale.length) { console.error(`hubs/review-of-systems/content/${stale.join(" and ")} ${stale.length > 1 ? "are" : "is"} stale; run node tools/figures/review-of-systems/build.mjs`); process.exit(1); }
  console.log(`review-of-systems' ${FIGURES.length} figures are up to date`);
} else {
  writeFileSync(JS, js); writeFileSync(CSS, css);
  console.log(`wrote figures.js and figures.css (${FIGURES.length}: ${FIGURES.map((f) => f.id).join(", ")})`);
}

if (process.argv.includes("--preview")) {
  /* a contact sheet on the engine's stylesheet: each figure as a question shows it above the stem (440 wide) and as the
     explanation shows it after answering, at a phone's width (330), its key open, in both themes */
  mkdirSync(join(HERE, "dist"), { recursive: true });
  const only = process.argv.find((a) => a.startsWith("--only="));
  const ids = only ? only.slice(7).split(",") : null;
  for (const theme of ["light", "dark"]) {
    let n = 0;
    const cards = FIGURES.filter((f) => !ids || ids.includes(f.id)).map((f) => {
      const one = () => f.svg.replace(/__U__/g, "p" + (++n) + "-");
      return `<section class="sheet" id="${f.id}"><h2>${esc(f.title)} <small>${f.id} · ${f.lec}</small></h2><p class="cap">${esc(f.caption)}</p>` +
        `<div class="row"><figure class="qfig">${one()}</figure><figure class="qfig qfig-after phone">${one()}</figure></div>` +
        `<dl class="key">${f.key.map((k) => `<dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd>`).join("")}</dl></section>`;
    }).join("");
    writeFileSync(join(HERE, "dist", `sheet-${theme}.html`), `<!doctype html><html lang="en" class="shx" data-hx-hub="review-of-systems" data-theme="${theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Review of Systems figures</title><link rel="stylesheet" href="../../../../widget/site.bundle.css"><style>
body{background:var(--ground);color:var(--text);font-family:var(--font)}
main{max-width:900px;margin:16px auto;padding:0 16px}
.sheet{margin:0 0 28px;padding:16px;border-radius:16px;background:var(--panel)}
.sheet h2{font-size:18px;margin:0}.sheet h2 small{font-weight:400;color:var(--muted);font-size:13px}
.cap{color:var(--muted);font-size:14px;margin:6px 0 0}
.row{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}
.row .qfig{width:440px;box-sizing:border-box}.row .qfig.phone{width:330px}
.key{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;font-size:13px;margin:10px 0 0}.key dt{font-weight:700}
${css}</style></head><body><main>${cards}</main></body></html>`);
  }
  console.log("wrote dist/sheet-light.html and dist/sheet-dark.html");
}
