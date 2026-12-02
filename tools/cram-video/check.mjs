/* Checks the cram video's chapter files (FORMAT.md) and prints each one's length.
     node tools/cram-video/check.mjs            every chapter in chapters/
     node tools/cram-video/check.mjs hn rd      these
   Fails (exit 1) on anything the renderer can't draw or the voice can't read. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const core = JSON.parse(fs.readFileSync(path.resolve(here, "../../hubs/review-of-systems/content/core.json"), "utf8"));
import { diagrams } from "./diagrams/index.mjs";
const DX = await diagrams();
const FIGS = ["hnSkullBase", "hnTongue", "hnTrigeminal", "hnItf", "hnNeck", "daNumbering", "daAnomalies", "daAngle", "daOcclusal",
  "rdErrors", "rdMaxAnt", "rdMaxMolar", "rdMand", "rdPano", ...Object.keys(DX)];
const BUDGET = Object.fromEntries(Object.entries(core.mock.blueprint).map(([k, v]) => [k, v * 30]));
const WPM = 156;
const want = process.argv.slice(2);
const files = fs.readdirSync(path.join(here, "chapters")).filter((f) => f.endsWith(".json") && (!want.length || want.includes(f.replace(/\.json$/, ""))));
let bad = 0, total = 0, totalSec = 0;
const words = (s) => String(s || "").replace(/\[[>*]\]/g, " ").split(/\s+/).filter(Boolean).length;

export function stepsOf(sc) {
  switch (sc.type) {
    case "bullets": case "figure": return sc.items.length;
    case "cards": return sc.cards.length;
    case "table": return sc.rows.length;
    case "mnemonic": return sc.items.length;
    case "flow": return sc.steps.length;
    case "curves": return sc.curves.length;
    case "pyramid": return sc.levels.length;
    default: return 0;
  }
}

function checkScene(sc, where, err) {
  const len = (v, n, what) => { if (typeof v !== "string" || !v.trim()) err(`${what} is missing`); else if (v.length > n) err(`${what} is ${v.length} characters (at most ${n}): "${v}"`); };
  const arr = (v, lo, hi, what) => { if (!Array.isArray(v)) { err(`${what} must be a list`); return false; } if (v.length < lo || v.length > hi) err(`${what} has ${v.length} (${lo}-${hi})`); return true; };
  if (!Array.isArray(sc.say) || !sc.say.length) err("say must be a non-empty list");
  const say = (sc.say || []).join(" ");
  const bare = say.replace(/\[[>*]\]/g, " ");
  if (/[()\/]/.test(say)) err(`say has parentheses or a slash: "${say.match(/.{0,30}[()\/].{0,30}/)[0]}"`);
  if (/\b(I{2,3}|IV|VI{1,3}|IX|XI{0,2})\b/.test(say.replace(/\bI\b/g, ""))) err(`say has a Roman numeral (say "cranial nerve seven"): "${say.match(/.{0,25}\b(I{2,3}|IV|VI{1,3}|IX|XI{0,2})\b.{0,25}/)[0]}"`);
  if (/\d/.test(say)) err(`say has a digit (spell numbers out): "${say.match(/.{0,25}\d.{0,25}/)[0]}"`);
  if (/[%&+=<>→↑↓°]/.test(bare)) err(`say has a symbol: "${bare.match(/.{0,25}[%&+=<>→↑↓°].{0,25}/)[0]}"`);
  if (/TIMMY/.test(say)) err("TIMMY in capitals");
  const markers = (say.match(/\[>\]/g) || []).length, stars = (say.match(/\[\*\]/g) || []).length;
  if (sc.kicker !== undefined) len(sc.kicker, 40, "kicker");
  if (sc.trick !== undefined) len(sc.trick, 90, "trick");
  if (stars > 1) err("more than one [*]");
  if (stars && !sc.trick && !sc.phrase) err("[*] with no trick or phrase");
  if (!["quiz", "timmy"].includes(sc.type)) len(sc.title, 44, "title");
  switch (sc.type) {
    case "bullets": if (arr(sc.items, 2, 6, "items")) sc.items.forEach((x, i) => len(x, 80, `items[${i}]`)); break;
    case "cards": if (arr(sc.cards, 2, 6, "cards")) sc.cards.forEach((c, i) => { len(c.head, 28, `cards[${i}].head`); len(c.body, 110, `cards[${i}].body`); }); break;
    case "table": if (arr(sc.heads, 2, 4, "heads") && arr(sc.rows, 2, 7, "rows")) sc.rows.forEach((r, i) => { if (!Array.isArray(r) || r.length !== sc.heads.length) err(`rows[${i}] has ${r && r.length} cells, heads ${sc.heads.length}`); else r.forEach((c, j) => len(c, 42, `rows[${i}][${j}]`)); });
      sc.heads.forEach((h, i) => len(h, 42, `heads[${i}]`)); break;
    case "mnemonic": {
      if (typeof sc.word !== "string" || !/^[A-Z0-9][A-Za-z0-9-]{1,11}$/.test(sc.word)) err(`word "${sc.word}" (2-10 capital letters)`);
      if (arr(sc.items, 2, 10, "items")) {
        const letters = String(sc.word || "").replace(/[^A-Za-z0-9]/g, "");
        if (letters.length !== sc.items.length) err(`word has ${letters.length} letters, items ${sc.items.length}`);
        sc.items.forEach((x, i) => { len(x, 60, `items[${i}]`); if (letters[i] && x[0] && x[0].toUpperCase() !== letters[i].toUpperCase()) err(`items[${i}] "${x}" doesn't start with ${letters[i]}`); });
      }
      if (sc.phrase !== undefined) len(sc.phrase, 90, "phrase");
      break;
    }
    case "flow": {
      if (!["row", "col", "cycle"].includes(sc.layout)) err(`layout "${sc.layout}" (row, col, cycle)`);
      if (arr(sc.steps, 2, 7, "steps")) sc.steps.forEach((x, i) => len(x, 46, `steps[${i}]`));
      if (sc.layout === "row" && sc.steps.length > 5) err("a row holds up to 5 steps");
      if (sc.layout === "cycle" && (sc.steps.length < 3 || sc.steps.length > 6)) err("a cycle holds 3-6 steps");
      if (sc.labels) { const n = sc.layout === "cycle" ? sc.steps.length : sc.steps.length - 1; if (sc.labels.length !== n) err(`labels: ${sc.labels.length}, need ${n}`); sc.labels.forEach((x, i) => len(x, 24, `labels[${i}]`)); }
      break;
    }
    case "figure":
      if (!FIGS.includes(sc.fig)) err(`fig "${sc.fig}" isn't one of the hub's figures`);
      if (arr(sc.items, 2, 7, "items")) sc.items.forEach((x, i) => { len(x, 90, `items[${i}]`); if (!/^[A-J]: /.test(x)) err(`items[${i}] must start with its letter and a colon: "${x}"`); });
      break;
    case "curves":
      len(sc.x, 28, "x"); len(sc.y, 28, "y");
      if (arr(sc.curves, 1, 4, "curves")) sc.curves.forEach((c, i) => { len(c.label, 40, `curves[${i}].label`); if (!["sigmoid", "hyperbola", "line", "decay"].includes(c.kind)) err(`curves[${i}].kind "${c.kind}"`); if (typeof c.a !== "number" || typeof c.b !== "number") err(`curves[${i}] needs numbers a and b`); });
      if (sc.marks) { arr(sc.marks, 0, 3, "marks"); sc.marks.forEach((m, i) => { if (typeof m.x !== "number") err(`marks[${i}].x`); len(m.label, 24, `marks[${i}].label`); }); }
      break;
    case "pyramid": if (arr(sc.levels, 3, 7, "levels")) sc.levels.forEach((x, i) => len(x, 40, `levels[${i}]`)); break;
    case "quiz":
      len(sc.stem, 220, "stem");
      if (arr(sc.choices, 4, 5, "choices")) sc.choices.forEach((x, i) => len(x, 70, `choices[${i}]`));
      if (!Number.isInteger(sc.answer) || sc.answer < 0 || sc.answer >= (sc.choices || []).length) err(`answer ${sc.answer}`);
      len(sc.why, 140, "why");
      if ((sc.say || []).length !== 2) err("a quiz has exactly 2 say lines");
      break;
    case "timmy": if (sc.caption !== undefined) len(sc.caption, 60, "caption"); break;
    default: err(`unknown type "${sc.type}"`);
  }
  const need = stepsOf(sc);
  if (["quiz", "timmy"].includes(sc.type)) { if (markers) err(`a ${sc.type} has no [>] markers`); }
  else if (markers !== need) err(`${markers} [>] markers for ${need} steps`);
}

for (const f of files) {
  const id = f.replace(/\.json$/, "");
  let ch; try { ch = JSON.parse(fs.readFileSync(path.join(here, "chapters", f), "utf8")); } catch (e) { console.log(`${id}: not JSON: ${e.message}`); bad++; continue; }
  const errs = [];
  if (ch.id !== id) errs.push(`id "${ch.id}" should be "${id}"`);
  if (!ch.title) errs.push("title is missing");
  if (!ch.intro) errs.push("intro is missing");
  for (const k of ["intro", "outro"]) if (ch[k] && /[\d()\/]|\[[>*]\]/.test(ch[k])) errs.push(`${k} has a digit, parenthesis, slash or marker`);
  let w = words(ch.intro) + words(ch.outro), quiz = 0, tricks = 0, n = 0;
  (ch.scenes || []).forEach((sc, i) => {
    n++;
    checkScene(sc, i, (m) => errs.push(`scene ${i + 1} (${sc.type}${sc.title ? ` "${sc.title}"` : ""}): ${m}`));
    w += (sc.say || []).reduce((a, s) => a + words(s), 0);
    if (sc.type === "quiz") quiz++;
    if (sc.type === "mnemonic" || sc.trick) tricks++;
  });
  if (quiz < 2 || quiz > 3) errs.push(`${quiz} quiz scenes (2-3)`);
  if (tricks < 3) errs.push(`${tricks} memory tricks (at least 3)`);
  const sec = (w / WPM) * 60 + quiz * 5 + n * 0.8 + 5;
  total += w; totalSec += sec;
  const b = BUDGET[id];
  const off = b ? Math.round((100 * (w - b)) / b) : 0;
  console.log(`${id}: ${n} scenes, ${w} words${b ? ` (budget ${b}, ${off >= 0 ? "+" : ""}${off}%)` : ""}, ${quiz} quiz, ${tricks} tricks, about ${(sec / 60).toFixed(1)} min${errs.length ? "" : "  OK"}`);
  for (const e of errs) console.log("   - " + e);
  if (errs.length) bad++;
}
if (files.length > 1) console.log(`all: ${total} words, about ${(totalSec / 60).toFixed(1)} min`);
process.exit(bad ? 1 : 0);
