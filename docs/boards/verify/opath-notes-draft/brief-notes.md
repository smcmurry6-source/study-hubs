# Brief: write study notes for the boards hub, unit `opath` (oral pathology and oral medicine; INBDE licensure exam study hub)

Repo /home/user/study-hubs (no git). You write HTML fragments for some sections of the unit's notes, at two levels.
Fact records are the ONLY authority for what is true: every sentence a question could rest on must be carried by a
record, and ends with `<span class="ref" data-ref="ID"></span>` (one span per id).

READ:
- `/home/user/study-hubs/docs/boards/BUILD_SPEC.md` lines 680-727 only (notes format and markup).
- An example section: `sed -n '/<section id="prof-records"/,/<\/section>/p' /home/user/study-hubs/src/boards/units/prof/notes.core.html`
  and the same section in notes.deep.html. Follow that markup exactly, BUT do not add the `<button class="practice">` line.
- Your records: `cd /home/user/study-hubs && node -e 'const d=require("./src/boards/facts/opath.json");for(const r of d.facts.filter(r=>new RegExp("^("+process.argv[1]+")-").test(r.id)))console.log(JSON.stringify({id:r.id,status:r.status,claim:r.claim,conditions:r.conditions,stem_names:r.stem_names,data:r.data}))' 'LSN|DVC'`
  (put your prefixes in the regex). Records your sections reuse from other units (listed in your task) come the same way from their files. Read each record's `conditions` before using it. You may also cite records from other
  prefixes if a cross-link helps (get them the same way); never invent an id.

RULES:
- Never cite an `unverified` record; use a `partial` one only within what its conditions say; when a record has
  `stem_names`, name that source in the sentence ("CDC's glossary defines...", "Eke and colleagues, NHANES 2009-2014...").
  Where sources disagree, say so and give both.
- Your own words: never 8 or more consecutive words copied from a quote or a claim. Plain, clear American English.
  No questions or answer keys in the notes.
- Core: what the exam asks, plain words: definitions, decision rules, formulas, numbers to know, look-alike tables.
  About 230-290 words per section. Deep dive: mechanisms, the reasoning and evidence behind each rule, pitfalls,
  worked examples (worked numbers for formulas: build a 2x2 table and compute), about 450-560 words per section.
  SAME section ids, titles and order in both files.
- Each section: `<section id="<id>" data-sec="<id>">`, `<h2>Title</h2>`, paragraphs, and at least one review table
  (`<table class="rt" data-rt="<id>-<name>">` with a caption and `class="rt-hide"` on the answer columns) for each set of
  look-alikes or numbers to know (Core needs at least one table per section; Deep may repeat or extend them; data-rt
  values must be unique across both files, so suffix Deep's with `-deep`). End with
  `<footer class="sources">Sources: ID, ID, ...</footer>` listing every id the section cites.
- Formulas: write them in text, e.g. "sensitivity = a / (a + c)"; no MathML or images.

WRITE (only your folder): `<folder>/core.html` and `<folder>/deep.html`, each holding only your sections, in the order
given; and `<folder>/hy.txt`: 3-4 candidate high-yield lines (one sentence each, with their ref spans) for the unit's
top box. Then `<folder>/notes.md`: word counts per section per level, and any point the notes needed but no record
carried (a "fact gap").
Your final reply: word counts and the fact gaps. Nothing more.

OPATH SPECIFICS:
- The unit's records are in `src/boards/facts/opath.json` (prefixes LSN, DVC, WRL, ULV, PGL, STM, OPM, OCA, OBR, OCY, OTU,
  FOB, SGL). Records homed elsewhere that list `opath` in their `units` (oms BX-*, PPS-*; micro VRL-*, MYC-*; anat SAL-*,
  LYM-*; pharm AF-*, AV-*; medcx HEP-2...) may be cited too: list them with
  `node -e 'const fs=require("fs");for(const f of fs.readdirSync("src/boards/facts").filter(f=>f.endsWith(".json")&&f!=="sources.json")){const d=require("./src/boards/facts/"+f);for(const r of d.facts)if((r.units||[]).includes("opath")&&!/^(LSN|DVC|WRL|ULV|PGL|STM|OPM|OCA|OBR|OCY|OTU|FOB|SGL)-/.test(r.id))console.log(f,r.id,r.status,r.claim.slice(0,120))}'`
- Example markup: use `src/boards/units/gpath/notes.core.html` (its first section) instead of prof's.
- Section ids are `opath-<name>` (your task lists them). Look-alike groups are this unit's heart: a review table for each
  set a board asks you to tell apart (columns: the lesion, who/where, how it looks, how it behaves or what tells it apart,
  with the deciding column `rt-hide`).
- Images inside the notes are not built: no `<img>` or `<figure>`.
