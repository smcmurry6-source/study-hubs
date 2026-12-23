#!/usr/bin/env node
/*
 * The content step for the hubs on the engine (widget/hub.js).
 *
 * A hub on the engine keeps its content in hubs/<hub>/content/, and since the redesign's release (2026-11) those files
 * are where the content is edited: there is no single-file hub to copy from any more. The one exception is the boards
 * hub (on the claude/boards-hub branch): its content is written by tools/build-boards.js from src/boards/, through
 * buildFrom() below, so it is edited there and never here.
 *
 *   core.json       the hub's facts for Home: lectures, exam info, course dates, likely topics, mock blueprint, the
 *                   podcast, and a compact question index ([id, lec, likely, src]) so Home draws before the bank loads
 *                   ("audio": "off" once the hub is archived and its mp3s came off the site: the engine then offers
 *                   no Timmy Time and Listen reads in the device's voice; vault/rules/archived-hubs-drop-their-audio.md)
 *   questions.json  every question in its final shape, its whys on it
 *   notes.json      the notes at both reading levels (full, plain), the High yield level built from them (hy), and
 *                   rec and recBase: the recordings the page may play (below)
 *   audio.json      (optional) the hub's recordings on the audio site, written by tools/audio/push.mjs, never by hand
 *                   (tools/audio/site.mjs; vault/how-to/publish-recordings.md)
 *   study.json      hints, the cram sheet, the Review tables and processes (Side by side), the arcade's sort sets
 *   figures.js/.css the hub's drawings (built by its figure build, tools/figures/<hub>/build.mjs, where it has one)
 *   arcade.js/.css  the hub's arcade (its games list and skin)
 *   variants.json   (optional) a question's other wordings, shown on later tries: checked here (checkVariants) and
 *                   counted in core.json's "variants"
 *
 * This script rebuilds the two parts that are worked out from the rest, so nobody edits them by hand:
 *
 *   core.json's index   from questions.json
 *   notes.json's hy     from the As taught notes, core.json's likelyTopics, study.json's hints and the questions
 *                       (tools/hub-next/high-yield.mjs; Sam, 2026-11-12); not on a hub with core.json's "hy": false
 *                       (High yield off, which then has no likelyTopics either)
 *   notes.json's rec    from audio.json: each lecture's level and the study guide (tools/hub-next/guide.mjs) whose
 *                       recording was spoken from today's text, by its file on the audio site (recBase); and core.json's
 *                       podcast.src, Timmy Time's address there, while audio.json names an episode
 *
 * and writes the four JSON files in one layout (a question, a lecture, a hint, a topic to a line), so a change shows up
 * in a diff as the lines it touched. Edit the JSON (by hand or with a script), then run this.
 *
 *   node tools/hub-next/build.mjs              rebuild every hub on the engine
 *   node tools/hub-next/build.mjs --check      fail if a file isn't what this would write (CI runs this)
 *   node tools/hub-next/build.mjs --hub perio
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { guideSpoken } from "./guide.mjs";
import { highYield } from "./high-yield.mjs";
import { recordings, hubBase } from "../audio/site.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
/* the hubs on the engine: every hub with content beside its page */
export const engineHubs = () => readdirSync(join(ROOT, "hubs")).filter((h) => existsSync(join(ROOT, "hubs", h, "content", "core.json"))).sort();

/* The recordings (vault/how-to/publish-recordings.md): on the audio site, a second repo's Pages site, never in this repo
   (vault/rules/no-narration-in-the-repo.md). content/audio.json names each with "h", which text it was spoken from (the
   first 12 hex digits of the SHA-1 of the HTML: narrate.py's text_hash). The notes change, and High yield changes whenever
   the notes, predicted topics, hints or questions do, so the page is offered a recording only while it was spoken from
   today's text (tools/audio/site.mjs, recordings()); otherwise Listen reads it in the device's voice, and tools/ci/smoke.js
   fails until it's recorded again (vault/rules/text-and-audio-never-drift.md). Record it, push it
   (node tools/audio/push.mjs <hub>), then run this build again. */

/* One layout for the four files. questions.json: a question to a line. The others: a key to a line, and under it a
   line for each item of a list of things (lectures, topics, hints) or each key of a map (a lecture's notes); the
   question index stays on one line (it is rebuilt, never read by a person). */
const one = (v) => JSON.stringify(v);
function layout(name, d){
  if (name === "questions.json") return "[\n" + d.map(one).join(",\n") + "\n]\n";
  const val = (k, v) => {
    if (k !== "index" && Array.isArray(v) && v.some((x) => x && typeof x === "object")) return "[\n" + v.map((x) => "  " + one(x)).join(",\n") + "\n ]";
    if (v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length) return "{\n" + Object.keys(v).map((x) => "  " + one(x) + ": " + one(v[x])).join(",\n") + "\n }";
    return one(v);
  };
  return "{\n" + Object.keys(d).map((k) => " " + one(k) + ": " + val(k, d[k])).join(",\n") + "\n}\n";
}

/* A question's other wordings (content/variants.json: { id: { stem, choices, why[, ex] } or a list of them; Perio since
   2026-11-18, vault/tasks/done/2026-11-17-reworded-question-variants.md). A later try shows the next wording, so each must be
   the same question: choice k is choice k reworded (the key, the server's answer keys, XP and the mock's scoring are the
   original's), a why for every choice, a statement question keeps its labels and its statements, and the reworded key may
   not be the longest choice in more than 40% of the hub's wordings. Nothing in it feeds High yield. Returns the problems. */
export function checkVariants(questions, V){
  const by = new Map(questions.map((q) => [q.id, q])), bad = [], LABELS = new Set(["2stmt", "tf", "numbered"]);
  const stm = (s) => String(s).split("\n").filter((l) => /^\s*\d+\.\s+/.test(l)).length;
  let mc = 0, longest = 0;
  for (const [id, raw] of Object.entries(V)) {
    const q = by.get(id); if (!q) { bad.push(`${id}: no such question`); continue; }
    for (const [k, v] of (Array.isArray(raw) ? raw : [raw]).entries()) {
      const at = `${id} (wording ${k + 2})`;
      if (!v || typeof v.stem !== "string" || !v.stem.trim()) { bad.push(`${at}: no stem`); continue; }
      if (v.stem.trim() === String(q.stem).trim()) bad.push(`${at}: the stem is the original's`);
      if (q.fmt === "2stmt" && !/^read the two statements/i.test(v.stem)) bad.push(`${at}: a two-statement stem starts "Read the two statements."`);
      if (q.fmt === "tf" && !/^true or false/i.test(v.stem)) bad.push(`${at}: a true/false stem starts "True or false:"`);
      if ((q.fmt === "2stmt" || q.fmt === "numbered") && stm(v.stem) !== stm(q.stem)) bad.push(`${at}: ${stm(v.stem)} statements, the original has ${stm(q.stem)}`);
      if (!Array.isArray(q.choices)) { if (v.choices || v.why) bad.push(`${at}: the question has no choices to reword`); continue; }
      if (!Array.isArray(v.choices) || v.choices.length !== q.choices.length) { bad.push(`${at}: ${(v.choices || []).length} choices, the original has ${q.choices.length}`); continue; }
      if (v.choices.some((c) => !String(c).trim())) bad.push(`${at}: an empty choice`);
      const low = v.choices.map((c) => String(c).trim().toLowerCase()); if (new Set(low).size !== low.length) bad.push(`${at}: duplicate choices`);
      if (LABELS.has(q.fmt) && JSON.stringify(v.choices) !== JSON.stringify(q.choices)) bad.push(`${at}: a ${q.fmt} question keeps its choice labels`);
      if (!Array.isArray(v.why) || v.why.length !== q.choices.length || v.why.some((w) => !String(w || "").trim())) bad.push(`${at}: needs a why for every choice`);
      if (q.type === "mcq" && q.choices.length >= 3) { mc++; const len = v.choices.map((c) => String(c).length); if (len[q.answer] > Math.max(...len.filter((_, i) => i !== q.answer))) longest++; }
    }
  }
  if (mc && longest / mc > 0.4) bad.push(`the reworded key is the longest choice in ${Math.round(100 * longest / mc)}% of MCQ wordings (keep it under 40%)`);
  return bad;
}

/* Case sets (core.json's cases, the engine's Cases set: widget/case-sets.js; T-10 on claude/boards-hub): each
   { id, box: [[label, value], ...], items: [qid, ...] }, optionally title, pcase (a drawn dental case in core.json's
   pcases) and stim (figure keys); 2 to 6 questions on one patient, in the order of the visit, each carrying the case's id
   as `case` and answered by a pick (multiple choice or select all), so the set can hold its answers until the last one.
   A question is in one case at most, and a question that names a case is in it. Returns the problems. */
export function checkCases(core, questions){
  const cases = core.cases, bad = [];
  if (cases === undefined) { questions.filter((q) => q.case).forEach((q) => bad.push(`${q.id}: names the case "${q.case}", and core.json has no cases`)); return bad; }
  if (!Array.isArray(cases)) return ["cases is not a list"];
  const byQ = new Map(questions.map((q) => [q.id, q])), ids = new Set(), inCase = new Map();
  const str = (v) => typeof v === "string" && v.trim().length > 0;
  for (const [k, c] of cases.entries()) {
    const at = `case ${c && c.id ? c.id : "#" + (k + 1)}`;
    if (!c || typeof c !== "object") { bad.push(`${at}: not an object`); continue; }
    if (!/^[a-z0-9][a-z0-9_-]{0,63}$/i.test(String(c.id || ""))) bad.push(`${at}: its id is letters, digits, - and _ (it goes in the page's address)`);
    if (ids.has(c.id)) bad.push(`${at}: two cases have this id`); ids.add(c.id);
    if (c.title !== undefined && !str(c.title)) bad.push(`${at}: an empty title`);
    const box = c.box === undefined ? [] : c.box;
    if (!Array.isArray(box) || box.some((r) => !Array.isArray(r) || r.length !== 2 || !str(r[0]) || typeof r[1] !== "string")) bad.push(`${at}: box is a list of [label, value] rows`);
    else if (!box.length && !c.pcase) bad.push(`${at}: an empty box (a case shares its patient box)`);
    if (c.pcase !== undefined && !(core.pcases && core.pcases[c.pcase])) bad.push(`${at}: pcase "${c.pcase}" is not in core.json's pcases`);
    if (c.stim !== undefined && (!Array.isArray(c.stim) || c.stim.some((s) => !str(s)))) bad.push(`${at}: stim is a list of figure keys`);
    if (!Array.isArray(c.items)) { bad.push(`${at}: items is a list of question ids`); continue; }
    if (c.items.length < 2 || c.items.length > 6) bad.push(`${at}: 2 to 6 questions (items), not ${c.items.length}`);
    if (new Set(c.items).size !== c.items.length) bad.push(`${at}: a question twice`);
    for (const id of c.items) {
      const q = byQ.get(id);
      if (!q) { bad.push(`${at}: ${id} is not a question`); continue; }
      if (inCase.has(id) && inCase.get(id) !== c.id) bad.push(`${at}: ${id} is in the case ${inCase.get(id)} too`); inCase.set(id, c.id);
      if (q.case !== c.id) bad.push(`${at}: ${id} says its case is ${q.case ? `"${q.case}"` : "none"} (a question in a case carries its id as case)`);
      if (q.type !== "mcq" && q.type !== "multi") bad.push(`${at}: ${id} is ${q.type}; a case's questions are multiple choice or select all`);
    }
  }
  questions.filter((q) => q.case && !inCase.has(q.id)).forEach((q) => bad.push(`${q.id}: names the case "${q.case}", which doesn't list it`));
  return bad;
}

const FILES = ["core.json", "questions.json", "notes.json", "study.json"];
function build(hub){
  const dir = join(ROOT, "hubs", hub, "content");
  const cur = {}, D = {};
  for (const f of FILES) {
    const path = join(dir, f);
    if (!existsSync(path)) throw new Error(`hubs/${hub}/content/${f} is missing`);
    cur[f] = readFileSync(path, "utf8");
    try { D[f] = JSON.parse(cur[f]); } catch (e) { throw new Error(`hubs/${hub}/content/${f} is not valid JSON: ${e.message}`); }
  }
  /* the recordings on the audio site, read only (tools/audio/push.mjs writes it) */
  if (existsSync(join(dir, "audio.json"))) {
    try { D["audio.json"] = JSON.parse(readFileSync(join(dir, "audio.json"), "utf8")); } catch (e) { throw new Error(`hubs/${hub}/content/audio.json is not valid JSON: ${e.message}`); }
  }
  const vPath = join(dir, "variants.json");
  if (existsSync(vPath)) {
    cur["variants.json"] = readFileSync(vPath, "utf8");
    try { D["variants.json"] = JSON.parse(cur["variants.json"]); } catch (e) { throw new Error(`hubs/${hub}/content/variants.json is not valid JSON: ${e.message}`); }
  }
  /* the hub's scripts parse */
  for (const f of ["figures.js", "arcade.js"]) if (existsSync(join(dir, f))) new vm.Script(readFileSync(join(dir, f), "utf8"), { filename: `hubs/${hub}/content/${f}` });
  return Object.assign({ dir, cur }, buildFrom(hub, D));
}
/* The same build on content held in memory ({ "core.json": data, ... }, as parsed JSON): what each file should say, laid
   out. tools/build-boards.js uses it to write the boards hub's content from src/boards/ and to check it (--check). */
/* T-14. Boards' converter supplies the two paces keyed by kind. A hub may also
   list its own presets. Write one format so the browser can use it directly. */
function mockBlocks(raw, hub){
  const names = { standalone: "Standalone block", cases: "Case block" };
  const list = Array.isArray(raw) ? raw : Object.entries(raw || {}).map(([id, block]) => ({ ...block, id }));
  const seen = new Set();
  if (!raw || typeof raw !== "object") throw new Error(hub + ": invalid mock.blocks");
  return list.map(block => {
    const { id, sec, n = 30, label = names[id] } = block || {};
    if (!Object.hasOwn(names, id) || seen.has(id) || !Number.isSafeInteger(sec) || sec <= 0 ||
        !Number.isSafeInteger(n) || n <= 0 || typeof label !== "string" || !label.trim())
      throw new Error(hub + ": invalid or duplicate mock.blocks preset " + id);
    seen.add(id);
    return { id, label, sec, n };
  });
}

/* The full-length exam (core.json's mock.exam, widget/mock-exam.js): its sections in order, and the shares its questions
   keep by content area. The bank must hold enough for one paper without a repeat. */
function checkExam(E, core, questions, hub){
  const bad = (why) => { throw new Error(hub + ": mock.exam " + why); }, whole = (n) => Number.isSafeInteger(n) && n > 0;
  const text = (t) => typeof t === "string" && t.trim();
  if (!E || !Array.isArray(E.sizes) || !E.sizes.length) bad("needs its sizes");
  if (new Set(E.sizes.map((z) => z.id)).size !== E.sizes.length) bad("has two sizes with one id");
  if (E.mix) {
    if (!E.mix.length || Math.abs(E.mix.reduce((a, g) => a + g.share, 0) - 1) > 0.001) bad("has shares that don't add up to 1");
    for (const g of E.mix) if (!g.label || !(g.share > 0) || !Array.isArray(g.cc) || !(g.cc[0] <= g.cc[1])) bad("has a share without a label or cc range");
  }
  /* what the page can draw: multiple choice from a taught lecture, and only whole cases (eligible() in the module) */
  const taught = new Set(core.lectures.filter((l) => !l.status || l.status === "taught").map((l) => l.id));
  const ok = new Map(questions.filter((q) => q.type === "mcq" && taught.has(q.lec)).map((q) => [q.id, q]));
  const have = { standalone: [...ok.values()].filter((q) => !q.case).length,
    cases: (core.cases || []).filter((c) => c.items.every((id) => ok.has(id))).reduce((a, c) => a + c.items.length, 0) };
  for (const z of E.sizes) {
    if (!/^[a-z]+$/.test(z.id || "") || !text(z.name) || !text(z.label) || !Array.isArray(z.sections) || !z.sections.length) bad("has a size without an id, name, label or its sections");
    for (const s of z.sections) if (!["standalone", "cases"].includes(s.kind) || !whole(s.n) || !whole(s.min)) bad("has a section without a kind, n or min");
    for (const kind of ["standalone", "cases"]) {
      const need = z.sections.filter((s) => s.kind === kind).reduce((a, s) => a + s.n, 0);
      if (have[kind] < need) bad(`${z.id} needs ${need} ${kind} questions and the bank has ${have[kind]}`);
    }
  }
}

export function buildFrom(hub, D){
  const core = D["core.json"], questions = D["questions.json"], notes = D["notes.json"], study = D["study.json"];
  /* a hub with no taught lecture yet (boards, before its first unit is published) may have no questions */
  const building = (core.lectures || []).every((l) => l.status && l.status !== "taught");
  if (!Array.isArray(questions) || (!questions.length && !building)) throw new Error(`hubs/${hub}/content/questions.json has no questions`);
  if (core.hub !== hub) throw new Error(`hubs/${hub}/content/core.json says its hub is "${core.hub}"`);
  /* a question's High likelihood flag (likely: the first predicted topic that lists it, which the bank's filter and tag,
     the mock's share and the drill read) is worked out from core.json's likelyTopics, so it can't fall behind them
     (BUG-164: re-ranking Exam 3's topics left 77 questions in a topic unflagged). Set in place, so its key keeps its spot. */
  /* High yield off (core.json's "hy": false, the boards hub: Sam, 2026-11-21, no High Likelihood for now): no predicted
     topics, so no question is High likelihood, and notes.json has no third reading level (no hy, no hyAudio) */
  const hyOff = core.hy === false;
  if (hyOff && (core.likelyTopics || []).length) throw new Error(`hubs/${hub}/content/core.json says "hy": false but lists ${core.likelyTopics.length} likelyTopics: take them out, or drop the switch`);
  const firstTopic = {};
  /* a topic's picks (Sam, 2026-11-20, Heme & Endo Exam 3: "can we make it higher yield with less redundant questions"): the
     questions a bank toggle with a basis shows from it (SH_HUB.bank.only's { basis }), each point the topic names asked
     once; its ids stay High likelihood and keep writing High yield. Picks are some of the topic's own ids, and a question's
     likely flag carries the topic without them, so picking changes nothing in questions.json. */
  for (const t of core.likelyTopics || []) {
    if (!t.picks) continue;
    const bad = t.picks.filter((id) => !(t.ids || []).includes(id));
    if (bad.length || new Set(t.picks).size !== t.picks.length) throw new Error(`hubs/${hub}/content/core.json: the topic "${t.t.slice(0, 60)}" picks ${bad.length ? bad.join(", ") + ", not among its ids" : "a question twice"}`);
  }
  (core.likelyTopics || []).forEach((t) => (t.ids || []).forEach((id) => { if (!firstTopic[id]) firstTopic[id] = t; }));
  const flag = (t) => { if (!t.picks) return t; const { picks, ...rest } = t; return rest; };
  questions.forEach((q) => { if (firstTopic[q.id]) q.likely = flag(firstTopic[q.id]); else delete q.likely; });
  /* the other wordings: checked, laid out a question to a line, and counted in core.json (the engine fetches the file only
     when the count is there) */
  if (D["variants.json"]) {
    const bad = checkVariants(questions, D["variants.json"]);
    if (bad.length) throw new Error(`hubs/${hub}/content/variants.json:\n  ` + bad.join("\n  "));
    core.variants = Object.keys(D["variants.json"]).length;
  } else delete core.variants;
  /* the case sets: checked (the engine draws them as they are) */
  const badCases = checkCases(core, questions);
  if (badCases.length) throw new Error(`hubs/${hub}/content/core.json's cases:\n  ` + badCases.join("\n  "));
  if (core.mock && core.mock.blocks !== undefined) core.mock.blocks = mockBlocks(core.mock.blocks, hub);
  if (core.mock && core.mock.exam !== undefined) checkExam(core.mock.exam, core, questions, hub);
  /* Only hubs with a plan need difficulty, sibling and case information before the bank loads. */
  if (core.srs) {
    const { steps, fuzz = 0 } = core.srs;
    if (!Array.isArray(steps) || !steps.length || !steps.every(n => Number.isSafeInteger(n) && n > 0) ||
        !Number.isFinite(fuzz) || fuzz < 0 || fuzz >= 1) throw new Error(hub + ": invalid spaced review steps or fuzz");
  }
  if (core.plan && (!Number.isSafeInteger(core.plan.daily) || core.plan.daily < 1))
    throw new Error(hub + ": plan.daily must be a positive integer");
  core.index = questions.map((q) => {
    const row = [q.id, q.lec, q.likely ? 1 : 0, q.src || ""];
    if (core.plan) row.push(q.cog || 2, q.concept || "", q.case || "");
    return row;
  });
  /* High yield, the third reading level: each lecture's predicted topics with the paragraphs of its notes that teach them */
  let notesOut;
  if (hyOff) { notesOut = Object.assign({}, notes); delete notesOut.hy; }
  else notesOut = Object.assign({}, notes, { hy: highYield({ notes: notes.full, topics: core.likelyTopics, hints: study.hints, questions }) });
  /* the recordings the page may play: each lecture's level and the study guide (widget/guide.js) spoken from today's text,
     and Timmy Time; none on a hub with "audio": "off" (hyAudio and guideAudio were this before 2026-12-01) */
  ["hyAudio", "guideAudio", "rec", "recBase"].forEach((k) => delete notesOut[k]);
  const texts = {};
  for (const level of ["full", "plain", "hy"]) for (const [lec, html] of Object.entries(notesOut[level] || {})) texts[lec + "-" + level] = html;
  if ((study.guide || []).length) texts.guide = guideSpoken(core.lectures, study.guide);
  const R = recordings(hub, texts, D["audio.json"] || null, core.audio === "off");
  if (Object.keys(R.rec).length) { notesOut.rec = R.rec; notesOut.recBase = hubBase(hub); }
  if (core.podcast) { if (R.pod) core.podcast.src = R.pod; else delete core.podcast.src; }
  const out = {
    "core.json": layout("core.json", core),
    "questions.json": layout("questions.json", questions),
    "notes.json": layout("notes.json", notesOut),
    "study.json": layout("study.json", study)
  };
  if (D["variants.json"]) { const V = D["variants.json"]; out["variants.json"] = "{\n" + Object.keys(V).map((id) => one(id) + ": " + one(V[id])).join(",\n") + "\n}\n"; }
  /* the layout never changes what a file says */
  for (const f of ["core.json", "questions.json", "study.json", "variants.json"]) if (out[f] && one(JSON.parse(out[f])) !== one(D[f])) throw new Error(`hubs/${hub}/content/${f}: the layout changed its data (tools/hub-next/build.mjs, layout)`);
  return { out, n: questions.length };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  const CHECK = args.includes("--check");
  const only = args.includes("--hub") ? args[args.indexOf("--hub") + 1] : null;
  const hubs = engineHubs();
  if (only && !hubs.includes(only)) { console.error(`${only} is not a hub on the engine (no hubs/${only}/content/core.json); the hubs on it: ${hubs.join(", ")}`); process.exit(1); }
  let stale = 0;
  for (const hub of hubs) {
    if (only && hub !== only) continue;
    const { dir, cur, out, n } = build(hub);
    for (const [name, text] of Object.entries(out)) {
      if (cur[name] === text) continue;
      if (CHECK) { stale++; console.error(`stale: hubs/${hub}/content/${name} (run: node tools/hub-next/build.mjs)`); }
      else { writeFileSync(join(dir, name), text); console.log(`wrote hubs/${hub}/content/${name} (${(text.length / 1024).toFixed(0)} KB)`); }
    }
    console.log(`${hub}: ${n} questions${CHECK ? "" : ", content up to date"}`);
  }
  if (stale) { console.error(`${stale} file(s) stale: the content changed since its High yield and question index were built (or content/audio.json changed since, or a file was saved in another layout).`); process.exit(1); }
}
