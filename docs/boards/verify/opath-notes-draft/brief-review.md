# Brief: fresh review of the `opath` notes against their fact records

You did not write these notes. Read `src/boards/units/opath/notes.core.html` and `notes.deep.html` (section by section:
`sed -n '/<section id="opath-describe"/,/<\/section>/p' <file>`), and the `<aside class="hy">` at the top of Core, and, for
each section, the records it cites (get them by id from every facts file:
`node -e 'const fs=require("fs"),ids=new Set(process.argv.slice(1));for(const f of fs.readdirSync("src/boards/facts").filter(f=>f.endsWith(".json")&&f!=="sources.json")){const d=require("./src/boards/facts/"+f);for(const r of d.facts)if(ids.has(r.id))console.log(JSON.stringify(r))}' ID1 ID2`;
never read a facts file whole). Also read `docs/boards/verify/opath-notes-draft/brief-notes.md` (the rules the writers followed).

Flag: a sentence that says more than (or contradicts) the record its ref span points to; a number that differs; a
`partial` record used beyond its conditions; a `convention` record given as the reason for a rule; a `stem_names` source
left unnamed; a key point with no ref span; a copied run of 8+ words from a claim or quote; Core and Deep disagreeing; a
review table answer that is wrong or not carried by a cited record; markup problems (section ids, data-rt unique, footer ids
matching the refs). Your task names the sections you review.

WRITE only your folder: `review.md` (one line per problem: section, level, severity high/medium/low, the problem, the exact
fix: the old text and the new text). Do NOT write corrected copies of the notes. Final reply: problem counts by severity,
and the high ones in one line each.
