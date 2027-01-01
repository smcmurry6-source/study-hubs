#!/usr/bin/env node
/* What a hub's recordings are spoken from: { "<key>": html }, one entry for every recording the hub could have today
   (vault/how-to/publish-recordings.md). tools/narrate.py speaks these, tools/audio/push.mjs and tools/hub-next/build.mjs
   match a recording to them by the text's hash (textHash in site.mjs), and tools/ci/smoke.js fails a stale one, so all four
   read this one list.

   A hub records a lecture's level whole: "<lecture>-full", "-plain", "-hy", and "guide", a professor's study guide.

   A hub whose core.json says "recBy": "section" (the boards hub, which shows its notes a section at a time; Sam,
   2027-01-01) records each section by itself: "<section id>-<level>", and a unit's High-yield box (<aside class="hy">) as
   "<unit>-high-yield-<level>". Its source markers (<span class="ref" data-ref="...">, which hold no words) aren't part of
   the text, so citing another source never makes a recording stale; a changed word does.

   node tools/audio/texts.mjs <hub | its content folder>     prints them as JSON (tools/narrate.py, tools/ci/smoke.js) */
import { existsSync, readFileSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { guideSpoken } from "../hub-next/guide.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
export const LEVELS = ["full", "plain", "hy"];

export function parts(unit, html){
  const out = {}, add = (id, h) => { if (out[id]) throw new Error(`${unit}: two sections are ${id}`); out[id] = h.replace(/\s*<span class="ref" data-ref="[^"]*"><\/span>/g, ""); };
  const box = /<aside class="hy"[^>]*>[\s\S]*?<\/aside>/.exec(html);
  if (box) add(`${unit}-high-yield`, box[0]);
  for (const m of html.matchAll(/<section id="([^"]+)"[^>]*>[\s\S]*?<\/section>/g)) add(m[1], m[0]);
  return out;
}
export function spokenTexts(core, notes, study){
  const texts = {}, split = core.recBy === "section";
  for (const level of LEVELS) for (const [lec, html] of Object.entries(notes[level] || {}))
    for (const [id, h] of Object.entries(split ? parts(lec, html) : { [lec]: html })) texts[`${id}-${level}`] = h;
  if (((study || {}).guide || []).length) texts.guide = guideSpoken(core.lectures, study.guide);
  return texts;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2] || "", dir = existsSync(join(arg, "core.json")) ? arg : join(ROOT, "hubs", arg, "content");
  const read = (f) => JSON.parse(readFileSync(join(dir, f), "utf8"));
  process.stdout.write(JSON.stringify(spokenTexts(read("core.json"), read("notes.json"), read("study.json"))));
}
