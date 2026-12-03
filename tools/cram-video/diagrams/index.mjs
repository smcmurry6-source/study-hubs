/* The cram video's own drawn diagrams, one module per diagram in this folder (<id>.mjs, default export
   { id, title, key: [[letter, text]...], svg }). A `figure` scene names one by its id, the same way it names one of the
   hub's figures (hubs/review-of-systems/content/figures.js): its lettered labels light up as Timmy names them.
   How to draw one: diagrams/README.md. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export async function diagrams(){
  const out = {};
  for (const f of fs.readdirSync(here).filter((x) => /^dx\w+\.mjs$/.test(x)).sort()) {
    const m = (await import(pathToFileURL(path.join(here, f)).href + "?v=" + fs.statSync(path.join(here, f)).mtimeMs)).default;
    if (!m || m.id !== f.replace(/\.mjs$/, "")) throw new Error(`diagrams/${f}: its default export's id must be ${f.replace(/\.mjs$/, "")}`);
    out[m.id] = m;
  }
  return out;
}
