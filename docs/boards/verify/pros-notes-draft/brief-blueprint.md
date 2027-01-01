# Brief: the blueprint for the boards hub's unit `pros` (prosthodontics: fixed, removable, implants)

Repo /home/user/study-hubs (no git). You write the plan the question writers follow next: `blueprint.json`.

READ (only these; never read a file over 20 KB whole):
- `docs/boards/tasks/T-01.md` lines 85-121 (the blueprint format) and `docs/boards/BUILD_SPEC.md` lines 405-436 (INBDE
  item style) and 452-472 (cog shares).
- The worked example: `node -e 'const b=require("./src/boards/units/pubh/blueprint.json");console.log(JSON.stringify({plan:b.plan,sections:b.sections,concepts:b.concepts.slice(0,4),case:b.cases[0]},null,1))'`
  Follow its shape exactly (unit, items_total, case_items, plan {cog, negatives, notes[]}, sections, concepts, cases).
- The records: `node -e 'const d=require("./src/boards/facts/pros.json");for(const r of d.facts)console.log(JSON.stringify({id:r.id,status:r.status,risk:r.risk,claim:r.claim,conditions:r.conditions,stem_names:r.stem_names}))'`
  Read every record's conditions. Records from other units you may cite: oper.json IND-1..IND-16 (ceramics, surface
  treatment, luting cements), MAT-1..MAT-11, ADH-*; perio.json PI-1..PI-10 (peri-implant diseases); medcx.json (get by id).

THE UNIT: 84 items, 42 of them in cases (8 to 11 cases of 3 to 6 items; IDG p. 21), the rest standalone. FK codes only from
FK3, FK1; CC codes only from CC29, CC31, CC56, CC36, CC37, CC38 (`docs/boards/research/inbde.md` line 561). Sections (ids,
in this order): pros-planning, pros-occlusion, pros-fixed-prep, pros-fixed-clinical, pros-rpd, pros-complete,
pros-implants, pros-lab. Weight toward what the INBDE asks most: treatment planning for missing teeth, fixed preparation
and materials choice, RPD design (Kennedy/Applegate, components), complete denture records and complaints, implant planning
and complications. Cases carry half the unit: plan them first (an edentulous older adult with dentures and complaints, a
Kennedy class I partially edentulous patient, a single missing tooth choosing implant vs FPD, an endodontically treated
tooth needing a post and crown, a failing crown margin or a lab remake, an implant with a complication, an immediate
denture...).
- cog: at least 20% level 3 (plan about 20-24 of 84) and at most 20% level 1 (plan about 8); most level 3 in cases.
- Negatives (EXCEPT, NOT, LEAST): 8 to 14 of 84, standalones on one-item concepts, with `fmt` on the concept.
- About 50-60 concepts; 10-14 marked `hy` with siblings 2-3.
- Every `refs` id exists; never key a concept on a `partial` record beyond its conditions (say how in plan.notes), never on
  an unverified one. Every case item's refs are records that carry its key.
- Cases: realistic patients (as listed above). Each case has `outline` (what each item
  asks, what the box gives and never gives away, the key's basis), `box` {patient, cc, hx[], findings[]} with every fact
  the items need and nothing that names a key, and `items` [{phase, concept, refs, cog, stem}] (stem: one line saying what
  the item asks). No later item's stem may name an earlier item's key.
- plan.notes: the cog and negatives tallies, which partial records are cited and how, records left uncovered, and any
  INBDE topic no record covers (a fact gap).

WRITE (only your folder): `<folder>/blueprint.json` and `<folder>/notes.md` (5-12 lines for the reviewer: the tallies,
the cases in one line each, choices a reviewer may question). Check before finishing with node: it parses, sections'
standalone + in_cases add to 84 and in_cases to 42, cases' items total 42, every refs id exists in the facts files, cog
counts over all 84 items. Final reply: those check results and notes.md. Nothing more.
