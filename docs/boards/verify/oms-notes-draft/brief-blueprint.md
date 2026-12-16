# Brief: the blueprint for the boards hub's unit `oms` (oral and maxillofacial surgery, orofacial infection and trauma)

Repo /home/user/study-hubs (no git). You write the plan the question writers follow next: `blueprint.json`.

READ (only these; never read a file over 20 KB whole):
- `docs/boards/tasks/T-01.md` lines 85-121 (the blueprint format) and `docs/boards/BUILD_SPEC.md` lines 405-436 (INBDE
  item style) and 452-472 (cog shares).
- The worked example: `node -e 'const b=require("./src/boards/units/pubh/blueprint.json");console.log(JSON.stringify({plan:b.plan,sections:b.sections,concepts:b.concepts.slice(0,4),case:b.cases[0]},null,1))'`
  Follow its shape exactly (unit, items_total, case_items, plan {cog, negatives, notes[]}, sections, concepts, cases).
- The unit's notes, `src/boards/units/oms/notes.core.html` (grep a section at a time), which say which records each
  section rests on.
- The records: `node -e 'const d=require("./src/boards/facts/oms.json");for(const r of d.facts)console.log(JSON.stringify({id:r.id,status:r.status,risk:r.risk,claim:r.claim,conditions:r.conditions,stem_names:r.stem_names}))'`
  Read every record's conditions. Records from other units the notes reuse (get by id from their files): medcx.json
  ASA-*, BP-*, AC-*, BLD-*, IE-*, PJ-*, MR-*, ORN-*; pharm.json AB-1..AB-7; pros.json IMP-*; endo.json EN-117..EN-120;
  anes.json LA-40, LA-41.

THE UNIT: 48 items, 24 of them in cases (5 to 7 cases of 3 to 6 items; IDG p. 21), the rest standalone. FK codes only from
FK1, FK6, FK7; CC codes only from CC18, CC32, CC33, CC17, CC36 (`docs/boards/research/inbde.md` line 564). Sections (ids,
in this order): oms-preop, oms-exodontia, oms-third-molars, oms-complications, oms-infections, oms-biopsy,
oms-preprosthetic, oms-trauma, oms-mronj-orn, oms-implants. Weight toward what the INBDE asks most: the medically complex
extraction (anticoagulants, antiresorptives, radiation), third molar risk and nerve injury, complications (dry socket,
bleeding, oroantral communication), odontogenic infection and the airway, when and how to biopsy, facial fracture signs.
Cases carry half the unit: plan them first (a mandibular third molar near the canal; a patient on an anticoagulant or a
bisphosphonate needing extractions; a spreading odontogenic infection with airway signs; a post-extraction complication
visit; a facial trauma patient; a persistent oral lesion needing biopsy...).
- cog: at least 20% level 3 (plan about 11-13 of 48) and at most 20% level 1 (plan about 4-5); most level 3 in cases.
- Negatives (EXCEPT, NOT, LEAST): 5 to 9 of 48, standalones on one-item concepts, with `fmt` on the concept.
- About 32-40 concepts; 7-10 marked `hy` with siblings 2-3.
- Every `refs` id exists; never key a concept on a `partial` record beyond its conditions (say how in plan.notes), never on
  an unverified one. Every case item's refs are records that carry its key.
- Cases: realistic patients. Each case has `outline` (what each item asks, what the box gives and never gives away, the
  key's basis), `box` {patient, cc, hx[], findings[]} with every fact the items need and nothing that names a key, and
  `items` [{phase, concept, refs, cog, stem}] (stem: one line saying what the item asks). No later item's stem may name an
  earlier item's key. Items in a case show one at a time, so a later item's box line or stem must not give away an
  earlier key either.
- plan.notes: the cog and negatives tallies, which partial records are cited and how, records left uncovered, and any
  INBDE topic no record covers (a fact gap).

WRITE (only your folder): `<folder>/blueprint.json` and `<folder>/notes.md` (5-12 lines for the reviewer: the tallies,
the cases in one line each, choices a reviewer may question). Check before finishing with node: it parses, sections'
standalone + in_cases add to 48 and in_cases to 24, cases' items total 24, every refs id exists in the facts files, cog
counts over all 48 items. Final reply: those check results and notes.md. Nothing more.
