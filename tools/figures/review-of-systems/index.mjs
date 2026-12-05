// Review of Systems' figures, in the order the build writes them (by course, then part). Each module here default-exports
// a function returning { id, lec, title, caption, svg, key } (shared.mjs draws them). A new figure: a module named after its
// id, a line in ORDER, its part in core.json's figByLec, and a line in PLACE if it belongs next to a paragraph.
import { readdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const NOT = new Set(["shared", "build", "index", "shoot", "head"]);
export const ORDER = [];
const names = readdirSync(HERE).filter((f) => f.endsWith(".mjs")).map((f) => f.slice(0, -4)).filter((n) => !NOT.has(n))
  .sort((a, b) => ((ORDER.indexOf(a) + 1 || 999) - (ORDER.indexOf(b) + 1 || 999)) || a.localeCompare(b));
const mods = [];
for (const name of names) {
  const f = (await import("./" + name + ".mjs")).default();
  if (f.id !== name) throw new Error(`tools/figures/review-of-systems/${name}.mjs builds a figure with id "${f.id}": name the file after its id`);
  mods.push(f);
}
export const FIGURES = mods;
/* where a figure sits inside its part's notes: the start of a heading's text at each reading level (full = As taught,
   plain = Plain English); the engine puts it at the end of that heading's section. A figure not placed here shows under
   the notes, in Diagrams. */
export const PLACE = {};
