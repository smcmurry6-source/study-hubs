# Brief: the blueprint for the boards hub's unit `opath` (oral pathology and oral medicine)

Repo /home/user/study-hubs (no git). You write the plan the question writers follow next: `blueprint.json`.

READ (only these; never read a file over 20 KB whole):
- `docs/boards/tasks/T-01.md` lines 85-121 (the blueprint format) and `docs/boards/BUILD_SPEC.md` lines 405-436 (INBDE
  item style) and 452-472 (cog shares).
- The worked example: `node -e 'const b=require("./src/boards/units/oms/blueprint.json");console.log(JSON.stringify({plan:b.plan,sections:b.sections,concepts:b.concepts.slice(0,4),case:b.cases[0]},null,1))'`
  Follow its shape exactly (unit, items_total, case_items, plan {cog, negatives, notes[]}, sections, concepts, cases).
- The records: `node -e 'const d=require("./src/boards/facts/opath.json");for(const r of d.facts)console.log(JSON.stringify({id:r.id,status:r.status,risk:r.risk,claim:r.claim,conditions:r.conditions,stem_names:r.stem_names}))'`
  in chunks by prefix. Read every record's conditions: many say "don't key ...". Records homed elsewhere that list `opath` in
  `units` may be used too (oms BX-*, PPS-*; micro VRL-*, MYC-*; anat SAL-6, SAL-7; pharm AF-*, AV-*, XE-1; pubh OEP-14/15).
- The images: `src/boards/images/img-opath-*.json` (`shows`, `alt`). There is no 0008.
- The gaps the fact writers named: `docs/boards/verify/opath-notes-draft/facts-f1-notes.md` to `-f4-notes.md`.

THE UNIT: 84 items, 42 of them in cases (9 or 10 cases of 3 to 6 items; IDG p. 21), the rest standalone. FK codes only
from FK6, FK4, FK5, FK7; CC codes only from CC3, CC4, CC5, CC23, CC10, CC14 (`docs/boards/research/inbde.md` line 556).
Sections (ids, in this order): opath-describe, opath-developmental, opath-white-red, opath-ulcer, opath-pigmented,
opath-soft-tissue, opath-cancer, opath-odontogenic, opath-bone, opath-salivary, opath-biopsy, opath-lookalikes. Weight toward what
the INBDE asks most: a persistent red, white or ulcerated lesion and what to do next, look-alikes told apart by site, history
and one test, cancer risk and referral, vesiculobullous disease, jaw lucencies, salivary swellings. No item is homed in
opath-lookalikes unless it truly compares across sections (0 to 3).
- cog: at least 20% level 3 (plan 20 to 24 of 84) and at most 20% level 1 (plan 7 to 10); most level 3 in cases.
- Negatives (EXCEPT, NOT, LEAST): 9 to 13 of 84, standalones on one-item concepts, with `fmt` on the concept.
- About 60-70 concepts; 10-14 marked `hy` with siblings 2-3.
- Every `refs` id exists; never key a concept on a `partial` record beyond its conditions (say how in plan.notes), never on
  an unverified one, never on what a record's conditions say not to key. Every item's refs carry its key AND rule out the
  look-alikes it will be offered against (put the look-alike's record in refs).
- Images: put `img` on the concept or case item (or `stim` on the case) that reads one: 8 to 11 items across the eleven images, each image used for one
  decision, and only where the picture really shows what the item asks. A stem must say what the photo can't (it doesn't
  wipe off, how long it's been there). img-opath-0002 is small (374 px) and 0012 is small: use each only if the question works
  with the finding visible at that size. No image exists for oral cancer, erythroplakia or an amalgam tattoo: describe those.
- Cases: realistic patients of varied age, sex and background. Each case has `outline` (what each item asks, what the box gives
  and never gives away, the key's basis), `box` {patient, cc, hx[], findings[]} with every fact the items need and nothing that
  names a key, and `items` [{phase, concept, refs, cog, stem}] (stem: one line saying what the item asks). Items show one at a
  time, in order: no later item's stem or box line may name an earlier item's key.
- plan.notes: the cog and negatives tallies, the image plan, which partial records are cited and how, records left
  uncovered, any INBDE topic no record covers (a fact gap), and the standing cautions a writer must not miss.

WRITE (only your folder): `<folder>/blueprint.json` and `<folder>/notes.md` (5-12 lines for the reviewer: the tallies,
the cases in one line each, choices a reviewer may question). Check before finishing with node: it parses; sections'
standalone + in_cases add to 84 and in_cases to 42; the cases' items total 42 and match the sections' in_cases; concepts'
siblings summed equal 84; every refs and img id exists; cog counts over all 84. Final reply: those results and notes.md.
