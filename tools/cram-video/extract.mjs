/* The material a chapter is written from: one course of Review of Systems as plain text, part by part (its High yield
   topics, the professors' High-yield points with their takeaways, the cram list and the High yield notes), from the hub's
   content JSON (hubs/review-of-systems/content/). Writes out/src/<course>.md.

     node tools/cram-video/extract.mjs            every course
     node tools/cram-video/extract.mjs hn rd      these courses */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const C = path.resolve(here, "../../hubs/review-of-systems/content");
const J = (f) => JSON.parse(fs.readFileSync(path.join(C, f), "utf8"));
const core = J("core.json"), notes = J("notes.json"), study = J("study.json");
const text = (h) => String(h || "")
  .replace(/<(h3|h4)[^>]*>/g, "\n### ").replace(/<\/(h3|h4)>/g, "\n")
  .replace(/<li[^>]*>/g, "\n- ").replace(/<\/?(p|ul|ol|div|table|tr)[^>]*>/g, "\n").replace(/<\/t[dh]>/g, " | ")
  .replace(/<b>|<\/b>|<strong>|<\/strong>/g, "**").replace(/<[^>]+>/g, "")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&#39;/g, "'").replace(/&quot;/g, '"')
  .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
const want = process.argv.slice(2);
fs.mkdirSync(path.join(here, "out/src"), { recursive: true });
for (const g of core.groups) {
  if (want.length && !want.includes(g.id)) continue;
  let s = `# ${g.title} (${g.code}): ${core.mock.blueprint[g.id]} of the mock's 200 questions (the hub's guess)\n`;
  for (const l of core.lectures.filter((x) => x.group === g.id)) {
    s += `\n\n## ${l.label} ${l.title} (part id ${l.id})\n`;
    const lt = core.likelyTopics.filter((x) => x.lec === l.id);
    if (lt.length) s += `\n### High yield topics\n` + lt.map((x) => `- ${x.t}`).join("\n") + "\n";
    const hs = Object.values(study.hints).filter((x) => x.lec === l.id);
    if (hs.length) s += `\n### High-yield points (the professor's words, then the takeaway)\n` + hs.map((x) => `- "${x.quote}" -> ${x.take}`).join("\n") + "\n";
    const cr = study.cram[l.id] || [];
    if (cr.length) s += `\n### Cram list\n` + cr.map((x) => `- ${x}`).join("\n") + "\n";
    const figs = (core.figByLec || {})[l.id];
    if (figs) s += `\n### Figures drawn for this part: ${JSON.stringify(figs)}\n`;
    s += `\n### High yield notes\n` + text(notes.hy[l.id]) + "\n";
  }
  fs.writeFileSync(path.join(here, "out/src", g.id + ".md"), s);
  console.log(g.id, s.length, "chars");
}
