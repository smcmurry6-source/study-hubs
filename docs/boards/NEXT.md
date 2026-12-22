# Boards hub: what the next session does (handoff, updated 2026-12-22)

Every boards session reads this file, so it is kept short: where things stand, how a session runs, the open lists and the
next steps. What each session did is in `HISTORY.md` (this folder; grep it, don't read it whole).

**Not Claude?** (ChatGPT, Codex, Gemini...) Read `ANY_AGENT.md` (this folder) next: it says how the Claude-specific steps
below (checker agents, helper agents, effort, usage windows, branch names) work in any agent. The quality bar is the same.

## Now: one launch with all 19 units and Chairside (2026-12-05)

Sam, on the audit (`vault/tasks/2026-12-05-boards-audit.md` on `main`, which keeps the launch's twelve steps and ticks
them): **"merge, launch all at once. yes to all other recomendations"**, then **"launch all 19 at once with chairside"**
(`DECISIONS.md`, 2026-12-05). So:

- The hub goes live **once**, when **all 19 units** have their notes and checked questions and cases (`BUILD_SPEC.md` 3.1's
  sizes, about 1,200) and **Chairside** works on T-12's daily plan, with T-14's exam blocks. Not one unit at a time.
  The estimate is counted in 5-hour usage windows since 2026-12-09 (`BUILD_SPEC.md` 8.3).
- **The pipeline** (`PLAN_V2.md`'s note at the top; any agent since 2026-12-15, `ANY_AGENT.md`): the session drafts; a fresh-context checker agent that never saw the drafting checks each batch of about 10
  with `checker-prompt.md` (two passes on high-risk items; stage 4b, two fresh passes, on every changed item); code checks
  first; Sam spot-checks 10 items a unit. Give each agent its own scratch folder and forbid it everything else
  (Session 3's lesson).
- **INBDE formats only:** `core.json`'s `"itemStyle": "inbde"` (the converter writes it); `tools/ci/smoke.js`'s
  `inbdeProblems()` on `main` fails a true/false, two-statement, numbered, "which is false" or non-multiple-choice item and
  fewer than 3 or more than 5 options. The site's format minimums don't apply here.
- **At least 20% level 3, at most 20% level 1** in each unit (`BUILD_SPEC.md` 4.3).
- **The exam note:** "INBDE · Aug–Oct 2028 (expected)"; the page stays up through October 2028.


## How a boards session runs (Sam, 2026-12-09: "Make those changes")

Measured on 2026-12-08 and 09 (`BUILD_SPEC.md` 8.3): writing items and notes was 10 to 20% of a session's usage. The rest
was the context, 300,000 tokens and more, re-read on every step and written again after every stop. So:

1. **Default effort.** Don't start a boards session at extra-high or max. Anes part A at extra-high used 2.4 times what
   endo part A used at default effort, for half the items, and its first check found no fewer problems.
2. **One boards session at a time,** started soon after a usage reset, so a part fits in one 5-hour window. A stop leaves the
   session idle until the reset, its cache expires, and the resume writes the whole context again.
3. **The session merges its own PR** into `claude/boards-hub` when CI is green (the standing OK, 2026-12-05), with a merge
   commit when it brought `claude/boards-hub` or `main` in. No orchestrating session. `main` and PR #70 still wait for
   Sam's "merge".
4. **Keep the main session's context small,** under about 150,000 tokens:
   - Never read a file over about 20 KB whole: `BUILD_SPEC.md`, `HISTORY.md`, a unit's `items.js`,
     `src/boards/facts/*.json`. Grep it or read a line range. For an example item, grep one from another unit
     (`grep -n "id: 'b-pharm-0101'" -A14 src/boards/units/pharm/items.js`), not the file.
   - Get only the fact records a batch cites (a blueprint concept's or case row's `refs`), from every facts file:
     `node -e 'const fs=require("fs"),ids=new Set(process.argv.slice(1));for(const f of fs.readdirSync("src/boards/facts").filter(f=>f.endsWith(".json")&&f!=="sources.json")){const d=JSON.parse(fs.readFileSync("src/boards/facts/"+f));for(const r of (Array.isArray(d)?d:d.facts||Object.values(d)))if(ids.has(r.id))console.log(JSON.stringify(r))}' EN-94 AB-3`
   - **Drafting and fixes go through helper agents,** one per case or per batch of about 10 standalone items. Give each
     its blueprint rows, those fact records, `BUILD_SPEC.md` 4.1 and 4.4 (line ranges), one example item and the unit's
     open list below. It writes only its items, to its own scratch file. The main session lints them, puts them into
     `items.js` and commits. A fix round works the same way, with that batch's verdicts. Checkers already run one per
     batch (`check-items.mjs`).
   - Each agent gets its own scratch folder and is forbidden every other path (Session 3's lesson, `HISTORY.md`).
5. **Checkpoints:** commit and push after the draft and after each checking round. A cloud session also keeps one
   `send_later` to itself armed about 5 hours 15 minutes ahead ("resume from your last checkpoint if you stopped on a usage
   limit"), replaced at each checkpoint and deleted at the end.
6. **Write back briefly:** one entry at the top of `HISTORY.md` for what the session did; here, only what the next session
   needs (its unit's open list, the next steps).

**Starting the next session,** from a phone or another session, at default effort, on `claude/boards-hub`: "Do T-21 part A
for `<unit>`, as `docs/boards/NEXT.md` says. Read `AGENTS.md`, `docs/boards/NEXT.md` and `docs/boards/tasks/T-21.md` first."
For ChatGPT, Codex or another agent, add `docs/boards/ANY_AGENT.md` to what it reads first (its section 5 has the prompt).
**Starting a brief on Sam's computer** (#98): `node tools/boards/task.mjs T-NN` (`--dry-run` first to see the commands)
fetches `claude/boards-hub`, makes a `claude/boards-<slug>` branch and prints the prompt for the agent (any agent);
`--finish` runs the fast checks, pushes and opens the draft PR, for an agent that can't. A cloud session needs only the
prompt (it pushes its own branch).

## Open lists for the next unit sessions

**For opath part B (84 items, 42 in 10 cases, `BUILD_SPEC.md` 3.1),** from T-21 part A (2026-12-22; blueprint
`src/boards/units/opath/blueprint.json`, its limits in `plan.notes`; [fact fixes](verify/opath-facts/fixes.md)):
- Ids from `b-opath-0101`, cases `c-opath-0001` to `0010` (5/5, then 4 each); 42 standalones. Levels 8/54/22, ten negatives,
  all standalones. Each concept's `focus` gives the key and safe distractors; each case's `outline` says what its box must not say.
- **Write from the record's current `claim` and `conditions`, not a textbook.** 130 of 201 were corrected, often to remove
  what textbooks say. `partial`: DVC-6, OCA-6, FOB-9 and SGL-14 (cited, within their conditions), OPM-2 and OBR-7 (not cited).
- **Traps:** in the 2025 meta-analysis leukoplakia in smokers transformed more, not less (OPM-7); don't call dysplasia the
  strongest predictor; sources conflict on root resorption by a keratocyst; a ranula is mainly sublingual (LSN-8); a
  lichenoid reaction and lichen planus can't be told apart by look or microscope (WRL-16); two sources differ on aphthous
  prevalence (ULV-3); normal-looking and perilesional mucosa are both right for immunofluorescence (ULV-16).
- **Images:** eleven, each used once. `0012` shows lichen planus, so ask how to find the cause, never which disease; `0010`
  and `0004` need the box to settle the diagnosis. None found for oral cancer, erythroplakia, amalgam tattoo or periapical
  cemento-osseous dysplasia; fibrous dysplasia, torus and intraoral herpes were not searched. `img-opath-0008` doesn't exist.
- **For Sam:** no item asks about oral melanoma's sites (PGL-9, a high-yield line), tobacco and alcohol as risk factors
  (OCA-2) or the visual and tactile exam (OCA-15). The swaps to consider are compound-odontoma and lesion-base-and-surface.
  Biopsy or referral is the key of five items; if that is too many, change the last one of c-opath-0009.
- **Fact gaps** (no record, so key nothing on them): how a cancerous node feels against a reactive one; removing an irritant and
  rechecking at 2 weeks; incisional margin and excision size cutoffs; formalin volume; aspirating a lucency; recall after
  cancer; verrucous carcinoma and smokeless tobacco; N categories and stages III to IVB; erosion against ulcer; Tzanck
  cells; eye referral in mucous membrane pemphigoid; treatment of aphthae, pemphigus, pemphigoid and primary herpes; the
  linear IgA antigen; acute bacterial sialadenitis; the maxillary canine for dentigerous cysts; a keratocyst
  recurrence rate; the two-thirds rule for adenomatoid odontogenic tumor; alkaline phosphatase in Paget disease; the "Swiss
  cheese" pattern; an overextended flange behind epulis fissuratum; vital teeth beside a simple bone cyst.

**Rad Parts A and B complete** (U6, 2026-12-20). All 60 checked, 30 in seven cases.
For Sam's sample, keep the [source limits](verify/rad-notes/review.md). Review 0166 for persistent numbness
after implant placement and 0163 for the historical 2012 periodontal example. Figures are on.
The first three cases and questions 0145, 0147 and 0156 use six licensed radiographs.
At the next source review, add a direct citation for 0115 on why shape alone cannot identify a granuloma.
Next free ID is `b-rad-0167`.

**Image records built** (T-22). See `src/boards/images/README.md`. Rad supplied a caries bitewing and
a sharper alternative to `img-rad-0001`. The original remains available. Opath has eleven;
`img-opath-0002` is still small (374 px; no sharper one found). Images in notes are not supported.
T-15 writes the About page's `#image-credits` list.

**Gpath Parts A and B complete** (U4, 2026-12-19). All 36 checked, including 11 across three cases.
Next free ID is `b-gpath-0140`. Keep the [source limits](verify/gpath-notes/review.md) for Sam's sample.
Keep assay questions in their monitoring contexts. Avoid drug changes, clearance thresholds and
diagnoses from isolated oral signs. Separate grade from spread and use TNM components without assigning a stage group.
For coagulation, distinguish factor II (prothrombin) from IIa (thrombin). One excerpt in GHE-4
conflates them. The record's claim distinguishes them and the questions avoid the source's wording.

**Micro Parts A and B complete** (U3, 2026-12-18). All 60 checked, including 18 across five cases.
The next available ID is `b-micro-0165`. Keep the [source limits](verify/micro-notes/review.md) in mind for
Sam's ten-question spot check. The build now measures the combined gzip size of the content files (1.5 MB limit).

**Physio Parts A and B complete** (U2, 2026-12-18). All 36 checked, 11 across three cases.
The third case uses 0137 in place of retired 0111. Next free ID is `b-physio-0138`.
- Recheck 12 shared records online. Both sessions found all 74 citations unread across 19 endpoints.
  Run `node tools/boards/check-quotes.mjs --fact PK-3,PK-4,PK-6,EMB-10,PDL-5,PDL-6,PDL-7,PDL-8,PDL-9,CAR-1,CAR-5,CAR-6`.
  PK-6 and EMB-10 are high risk. Only 0132 cites a high-risk record (EMB-10). See
  [review notes](verify/physio-notes/review.md) for limits. Avoid exact ATP yields, dosing, lidocaine
  time estimates and salivary pH cutoffs. Use explicit parental genotypes for transmission.
- Sam's spot check is due. Run `node tools/boards/item-sheet.js physio --sample 10`. Consider whether
  0126 requires level 3 reasoning and check the clinical context for 0107 (FAD) and 0114 (proton leak).

**For anat part B (60 items, 18 in 5 cases, `BUILD_SPEC.md` 3.1),** from T-21 part A (2026-12-16; blueprint
`src/boards/units/anat/blueprint.json`, fact fixes `verify/anat-facts/fixes.md`, notes review `verify/anat-notes-draft/review.md`):
- Ids from `b-anat-0101`, cases `c-anat-0001` to `0005` (4/4/4/3/3 = 18 items; 42 standalones). Cog 6/38/16 (level 3 26.7%,
  level 1 10.0%), 8 standalone-only negatives (`7 except`, `1 least`), 50 concepts (10 `hy`, 1 per section, `siblings: 2`
  each). Foundation knowledge asked inside clinical stems (`FK1`, `FK4`, `FK2`; `CC3`, `CC5`, `CC19`, `CC33`).
- `refs` in `blueprint.json` are 100% `verified` records (zero `partial` records cited). Do **not** key on the 10 `partial`
  records (`FAC-9`, `MUS-6`, `JNT-1`, `JNT-2`, `VAS-3`, `VAS-6`, `LYM-1`, `LYM-2`, `LYM-3`, `SAL-2`) or past any record's
  `conditions` (all detailed in `blueprint.json`'s `plan.notes`).
- `stem_names` required when keying numbers/windows: `FAC-7` (`["CMAJ", "adult guidelines"]` for 48 h vs. 72 h Bell palsy
  steroids), `VAS-2` (`["meta-analysis", "CTA"]` for maxillary artery lateral/medial/intramuscular rates). Also keep
  population/study caveats on `EDP-10` (qualitative outward > inward hydrodynamic rule only; never key cat ~460 um/s
  velocities as human cutoffs), `ERP-3` / `ERP-7` (single-study rates), `MRP-4` (MB2 range), `MRP-8` (separate C-shaped
  prevalence from >20% all non-Vertucci RCCs in Chinese cohorts), and `MRP-10` (thin primary furcation floor qualitatively;
  never key 0.81 mm as a universal mean).
- Fact gaps (no record, so key nothing on them): condylar/fossa fibrocartilage vs. hyaline cartilage (`JNT-1`), explicit
  avascularity of the intermediate disc zone (`JNT-2`), first-part maxillary origin of the inferior alveolar artery (`VAS-3`),
  retromandibular vein/ECA layering inside parotid (`SAL-1`, `VAS-6`), surgical neck-level labels `IA`/`IB`/`III–V`
  (`LYM-1`..`3`), needle penetration into the parotid capsule during IANB (`FAC-9`), individual keratinized/non-keratinized
  epithelial strata names & Langerhans/Merkel cells (`MUC-1`), flared primary roots/cervical enamel bulge (`MRP-10`),
  tooth-by-tooth canine-to-canine palatal boundary (`CNV-4`), and morphodifferentiation stage anomalies (`TDV-11`).

**For oms to reach its 48 (`BUILD_SPEC.md` 3.1),** from T-21 part B (2026-12-16: 45 checked items, 23 in 7 cases; verdicts in
`verify/oms-r1` to `oms-r3`):
- **Write again, new ids from `b-oms-0149`, the three dropped items** (blueprint concept: what failed): incisional-vs-excisional
  in c-oms-0007 (0123, its second item: every version left a giveaway, three "Excisional" options against one incisional, then
  two excisional options a reader could strike as a pair; give four options of four different procedures, and don't key the
  wedge "from the ulcerated area": readers wanted the indurated edge, not the necrotic center, and no record says where to
  sample), third-molar-indications (0133, the NICE sibling: three rounds of readers called a 2000 UK appraisal off the US
  exam; write the second sibling on AAOMS instead, TMX-1/TMX-2, from an angle 0132 doesn't ask, e.g. a high-risk tooth),
  nerve-injury-classes (0137, the LEAST item: Seddon has only three classes, so three options were flagged, and a fourth
  description of the same class let readers strike a pair; ask another angle of NVI-4 that takes four distinct options).
  The count check's SIBLINGS, QUOTA and CASE-ORDER lines are short by exactly these.
- **c-oms-0007 has 2 items** (0122, 0124), under IDG p. 21's 3 to 6: the rewrite brings it back to 3.
- **Negatives:** 5 of 45 (11.1%); the 0137 rewrite should stay a LEAST or EXCEPT item. Level 3 is 11 of 45 (24.4%).
- **c-oms-0006's box changed in round 2** (the fracture moved between teeth 20 and 21 so the lip numbness fits MFX-6; the
  right-ear tenderness became the chin deviating to the right on opening): no record says the chin deviates toward a
  fractured condyle, so 0119 rests on MFX-5's pairing alone. Worth a look in Sam's spot check.
- **The extra refs** the count check lists (0115 and 0116 DSO-1, 0118 MFX-6, 0120 MFX-5 and MFX-1, 0135 OAC-6, 0145
  MFX-15): add them to the blueprint rows or leave them.
- **Copy warnings left** (8 or more words shared with a quote, lint warnings only): 0107 PXB-2, 0125 ASA-4, 0131 EXO-6,
  0132 TMX-1; worth rewording when those items are next touched.
- Still from part A: the `partial` records and fact gaps (contraindications to extraction, the flap-base rule, the
  inoculation/cellulitis/abscess table, the mylohyoid line tooth by tooth, canine and masticator spaces, formalin volume,
  MRONJ treatment by stage, Le Fort and ZMC treatment, bone wax): `verify/oms-notes-draft/`. No record supports clot
  protection or sinus precautions for a small oroantral communication, so 0135 keys letting it heal (a fact to add).
- Sam's spot check is due: `node tools/boards/item-sheet.js oms --sample 10`.

**Peds is complete at 60** (2026-12-15). Six cases of four, 36 standalones and eight negatives.
The next free ID is `b-peds-0161`. See `verify/peds-r1` through `peds-r3` for the checks.
- Recheck all 92 records with `node tools/boards/check-quotes.mjs` on a network that reaches the 45 sources.
  All 347 citations were still unread in Part B. Review the AAPD mepivacaine table (LA-5, 0155–0157),
  the 2018 ADA arrest priorities and AAPD guidance. Read full EN-84 and LA-75 passages before using their exceptions.
- Keep ABU-3 within its quoted suspicion threshold. No primary pulp medicament choice, relative pulp horn
  dimensions or athletic mouthguard design until sourced. LA-5 is specific to healthy schoolchildren here.
- Sam's spot check is still due. Use `node tools/boards/item-sheet.js peds --sample 10`.

**Pros is complete at 84** (2026-12-18). Nine cases cover 42 decisions. The new items are 0185–0188.
The next free ID is `b-pros-0189`. See `verify/pros-r4` through `pros-r8`.
- At the source review, keep 0141 about attachment design. IMP-27 does not give individual insert ratings.
  Keep 0188 away from the disputed boundary of 0.40. For 0127, distinguish the patient’s hypertension
  from drug interactions specific to nonselective beta blockers. Review 0129’s cognitive level with Sam.
- **For Sam's spot check** (`verify/pros-r3/adjudication.md`): b-pros-0112's key reads "Rest, proximal plate and an
  I-bar" without "mesial" (RPD-9's conditions: classic teaching puts it mesially; two round-3 readers flagged it as
  context); b-pros-0115 keys the altered cast (RPD-21), which one reader called defensible against the master cast;
  b-pros-0101 and b-pros-0159 keep three options (Newton's three types; retention, stability, support), ruled a pass in
  `verify/pros-r2/adjudication.md`.
- **CDN-15 fixed** in this part: its claim now says "incisal edges", as its quote does (the notes too).
- Still from part A: the partial records' conditions (RPD-15, CDN-20, IMP-11, OCC-19, FXP-6), IMP-17 never ranked, IMP-9's
  2 mm only as the traditional standard, and the fact gaps in the blueprint's plan notes. Sources a cloud session couldn't
  read: Felton 2011 (ACP denture care), McGill 2002, Albrektsson 1986, Tarnow 1992 (cited through later papers).

**Ortho is complete at 48** (2026-12-15). The first case uses 0149 in place of retired 0102. The next free ID is `b-ortho-0150`.
For the yearly source review, check the adult DC/TMD criteria (2014) and NHS trigeminal neuralgia page (reviewed 2023).

**For endo to reach its 72 (`BUILD_SPEC.md` 3.1),** from T-21 part B's stage 4b (#635: 66 checked items, 29 in 7 cases):
- **Write again, new ids from `b-endo-0172`, the six dropped concepts** (blueprint concept: the dropped item):
  no-antibiotics-for-pulpitis (0109, case 2, the review-visit EXCEPT item), cracked-tooth-diagnosis (0115, case 4's first
  item), trigeminal-neuralgia-mimic (0130, the anesthetic relief, and 0131, the next step: case 7), pulpotomy-hemostasis
  (0134, case 8), vpt-terms-and-material (0135, case 8). The count check's SIBLINGS, QUOTA and CASE-ORDER lines are short
  by exactly these. The flags (`verify/endo-r3/` to `endo-r5/`): 0109 and 0134 needed a stem fact that gave away an earlier
  key; later stems in case 4 named 0115's key; 0130's and 0131's distractors gave themselves away (all "dental", or each
  carrying a faulty reason); 0135's why lines leaned on the material comparison EN-57 rules out, so it needs a verified fact
  on why resin, glass ionomer and calcium hydroxide don't go over a vital pulp first.
- **c-endo-0007 is out:** stage 4b left it one item, so b-endo-0129 is a standalone with its box as `pbox` (MISSING-CASE in
  the count check). The case never shipped: rebuild it under that id with three distinct decisions (what it is, why the
  anesthetic misled, the next step) and move 0129 back in (a changed item: one more fresh check).
- **Cases now:** c-endo-0002 has 4 items, c-endo-0004 3 and c-endo-0008 3. c-endo-0005's box has no CBCT line since stage
  4b (it answered 0121); the blueprint row still has it.
- **The extra refs** the count check lists (43 lines, in #635) are facts an item's explanation or why lines lean on
  beyond its blueprint row; add them to the blueprint rows or leave them.
- Still: key nothing on EN-37 or EN-89; EN-2, EN-28, EN-70, EN-86 to EN-88 and EN-93 only within their `conditions`; EN-16
  is a `proposal`; AB-3 and AB-5 need "ADA" in the stem, EN-109 "Ng". Negatives are 10 of 66 (15.2%), level 3 27.3%.

**For anes to reach its 36 (`BUILD_SPEC.md` 3.1),** from T-21 part B's stage 4b (#637: 33 checked items, 10 in 3 cases):
- **Write again, new ids from `b-anes-0136`, the three dropped concepts** (blueprint concept: the dropped item and why):
  dose-planning-with-sedation (0107, c-anes-0002: the key "calculate his maximum from his weight" also covered the
  7 mg/kg distractor, so it never tested the AAPD's 4.4 mg/kg; put a number in every option), aspiration-false-negative
  (0113, c-anes-0003: the key was the only cautious statement in every wording tried; LA-37 is `partial`, so ask it
  another way, within its conditions), allergy-versus-psychogenic-reaction (0110, c-anes-0003: its
  toxicity distractor was ruled out "before any solution was deposited", which the box's "as the needle went in" doesn't
  give; say in the box that she reacted before the dentist began to inject, and put the item before 0111, whose
  all-amide options show that her "Novocaine" allergy doesn't rule out an amide). The count check's SIBLINGS, QUOTA and
  CASE-ORDER lines are short by exactly these.
- **c-anes-0003 has 2 items** (0111, 0112), under the guide's 3 to 6; its box keeps the 1998 episode for the rewrite.
- **The extra refs** the count check lists (10 lines, in #637): add them to the blueprint rows or leave them.
- Still: key nothing past the `conditions` of LA-71, LA-72, LA-75, LA-76, LA-80, LA-81, LA-9 and LA-78; `partial`: LA-37,
  LA-40, VC-4; AAPD records are pediatric (the teen case, or name the AAPD); nothing on levonordefrin being exaggerated
  "most" or the 0.05 mg figure (VC-5). Sources a cloud session can't read: `local-anesthesia-techniques` (LA-29 to LA-31)
  and `facial-palsy-dental` (LA-40); AAPD's table quotes match only through pypdf.

**Perio Part B complete** (2026-12-21). All 84 checked, 42 in 12 cases. Next ID is
`b-perio-0187`. Keep case 0010 in perio. For single-file checks use
`--items docs/boards/verify/perio-growth.cjs` to include its two medcx questions.
For Sam’s spot check, review 0102 on grade modifiers, 0167 on the EFP surgical endpoint
and 0168 on estimated attachment loss. Keep MG-3 and MG-4 out of answer keys.
At source review, complete the PT-4 excerpt on repeat instrumentation and the MG-1
excerpt on CEJ visibility. Add a direct citation on how the bone crest affects crown margin
placement in the explanation for 0179. See the [review history](HISTORY.md).

**Medcx Part B complete** (2026-12-20). All 84 checked, 42 in cases including the two shared with
`c-perio-0010`. Keep the shared case in perio. For single-file review of medcx’s own cases use
`--items docs/boards/verify/medcx-growth.cjs`. Retired 0113, 0115 and 0118. See the
[review history](HISTORY.md) and use `node tools/boards/item-sheet.js medcx --sample 10` for Sam’s spot check.

**Infect is complete at 36** (#641, 2026-12-11: every blueprint item checked, nothing dropped). If it grows, the
blueprint's `plan.notes` still hold its limits; five items lean on a fact beyond their blueprint row (the count check's
EXTRA-REF lines: 0104 SM-2, 0117 OS-1, 0125 IM-3, 0130 IM-2 and OS-4, 0132 IM-1): add them to the rows or leave them. The
readers' low notes (polish only) are in `verify/infect-r1/summary.json`.

**Pubh is complete at 72** (T-21 part B, 2026-12-12: every blueprint item checked, nothing dropped). If it grows:
- The blueprint's `plan.notes` still hold the limits (partial records, `stem_names`, the 2025-26 fluoridation and Medicare
  facts, CDC's 25% against Cochrane 2024). The lint doesn't recompute calculations: a drafter and a checker each work every
  number.
- **Fact gaps** part A found (no record, so nothing is keyed on them): post-test odds from a likelihood ratio, prevalence =
  incidence x duration as a formula, differential misclassification, Berkson bias, OCEBM 2011 levels, series vs parallel
  testing, levels of prevention, program planning steps, salt and milk fluoridation, quality charts, the OHI-S calculus
  criteria, the full PSR asterisk list, the TF index. No record covers the QMB rules either (c-pubh-0002's patient is dual
  eligible, so no item turns on what she owes).
- Four items lean on a fact beyond their blueprint row (the count check's EXTRA-REF lines: 0108 FIN-7, 0118
  SCR-4, 0134 BIA-3, BIA-6, BIA-7, 0159 OEP-10): add them to the rows or leave them.
- Low notes worth a look at the yearly review (`verify/pubh-r3/`): b-pubh-0109's why line for B says varnish is the only
  professional fluoride the ADA lists under 6, which is b-pubh-0104's key in the case before it; c-pubh-0002's distractors
  lean on the Part A hospital-stay rule three times. Re-check the CMS dental page (FIN-6, FIN-7) at each release.

**For prof to reach its 72 (`BUILD_SPEC.md` 3.1),** from T-21 part B's stage 4b (#643: 69 checked items, 20 in 5 cases):
- **Write again, new ids from `b-prof-0173`, the three dropped items** (blueprint concept: the dropped item and why,
  `verify/prof-r3/adjudication.md`): dental-anxiety-management in c-prof-0001 (0104: name AAPD in the stem only if every
  why line rests on an AAPD record, not the 2016 review LA-84, and make the box or stem rule out oral sedation for this
  patient, or ask it another way), disclosure-elements in c-prof-0003 (0110: four-element lists either drift into "one
  swap from the key" or drop the diagnosis ICR-2 lists; ask for the one element missing from a disclosure instead, and
  never fault a cost line, which many sources include), dental-neglect-definition, a standalone at cog 3 (0150: the key
  must not be the only option with all three AAPD elements; give each distractor two of the three, and the mother in
  the box has now brought the child, so key a long delay after a provider's alert). The count check's SIBLINGS, QUOTA and
  CASE-ORDER lines are short by exactly these.
- **Cases now:** c-prof-0001 has 3 items, c-prof-0003 4.
- **For Sam's spot check:** 0103 (c-prof-0001's assent item): one round-3 reader called the earlier item's explanation
  (a minor can't consent) a leak into it; not upheld (`verify/prof-r3/adjudication.md`).
- **The extra refs** the count check lists (0134 ICR-5, 0144 HPA-2, 0163 RM-1 and RM-6, 0164 RM-1, 0168 ETH-27): add
  them to the blueprint rows or leave them.
- **Recheck at each yearly review:** HPA-12's 30 plus 30 days (the 2021 proposal to shorten it was never final) and the
  2024 Section 1557 rule (parts are in court), both raised as low notes.
- Still from part A: the plan notes' "key nothing past" list; "ADA" is the American Dental Association, the disability
  law always written out (two stems put "ADA Code" next to "Americans with Disabilities Act", flagged low); no state-law
  number keyed.

**Oper is complete at 84** (2026-12-16). The five replacements use 0185–0189. Cases 0001 and 0007
have five and four questions respectively. Next free ID is `b-oper-0190`.
- When updating sources, add excerpts for glutaraldehyde contact allergy in LX-1 (0188) and the adolescent
  recall table in CAR-12 (0129). Both claims are in the records but the saved excerpts are incomplete.
- **For Sam's spot check:** b-oper-0150 (the fluoride dose tiers rest on one 2017 review, NRT-15; a checker asked for a
  Whitford or AAPD source, and noted that milk is often given on the way to the hospital, which the key leaves out because
  NRT-15 doesn't say it); b-oper-0123 (c-oper-0006 is now a nursing mother, not a pregnant patient: the composite key rests
  on FDA's 2020 advice for nursing women, AMG-8).
- **The extra refs** the count check lists (25 items, e.g. 0101 CAR-6, 0114 CDX-6 and CMP-5, 0133 IND-10, IND-11 and IND-14,
  0152 RST-1 and IDX-10): add them to the blueprint rows or leave them.
- Still from part A: the partial records (CDX-5, RST-7, PRP-8, EST-7, AMG-6, GIC-3, GIC-11, IND-15), each only within its
  `conditions`, and the fact gaps (amalgam preparation rules, cusp capping, matrices, polishing, hypersensitivity, shade
  terms, the eta phase, shrinkage figures, adhesive generations, peroxide strengths, alloy types, impression materials).

**Pharm Part B complete** (2026-12-21). All 84 checked, 38 in ten cases. Next ID is
`b-pharm-0181`. RX-5 now has both missing quotes. DI-4 covers repeated acetaminophen
doses with warfarin. For Sam’s spot check, compare the adult cephalexin dose in 0158
with the AHA table (IE-5) and review 0163 on naloxone with concurrent lorazepam.
The [history](HISTORY.md) links all rounds.

**Fact sources still to read:** `endo-outcomes-cos-2025` (EN-89) and `aap-mucogingival-2018` (MG-3), saved by Sam as
`.cache/boards-sources/<key>.local.pdf`, then a verifier pass (the inbox on `main`, T-21's table). Key nothing on them.

## Next (each one PR into `claude/boards-hub`, one session at a time)

1. **The October PRs** (`ENGINE_PLAN.md` section 6) have all landed: #110, #111, #94, #98 and #99 through #620, #87, #103,
   #104 and #106 through #621. #95 and #101 are in T-16. Every PR still brings `claude/boards-hub` in by a merge
   and reruns the build. Merging: rule 3 above.
2. **T-18, T-19 and T-20 are done** (pharm #624, perio #629, medcx #622: above): pharm, perio and medcx are `taught`
   (launch steps 4 and 5).
3. **T-21**, the other 16 units, two sessions each (part A facts, notes and blueprint; part B items and checks). Endo and
   anes are done (part A #631, #632, 2026-12-08; part B #635, 2026-12-09, and #637, 2026-12-10); infect's part A is
   done (#638, 2026-12-10) and so is its part B (#641, 2026-12-11); prof's part A and part B are done (#642, #643, 2026-12-11); pubh's part A and part B are done (#644, 2026-12-11; part B 2026-12-12); oper's part A and part B are done (all 84 checked as of 2026-12-16). **Ortho Parts A and B done** (2026-12-15), all 48 checked. **Pros Parts A and B done** (all 84 checked as of 2026-12-18). **Peds Parts A and B done** (2026-12-15), all 60 checked. **Oms Parts A and B done** (2026-12-16: 45 of 48, three to write again, its open list above). **Anat Part A done** (2026-12-16: notes, 146 facts, blueprint of 60; part B next, its open list above). **Physio Parts A and B done** (2026-12-18, all 36 checked, see above). **Micro Parts A and B done** (2026-12-18, all 60 checked). **Gpath Parts A and B done** (2026-12-19, all 36 checked). **Rad Parts A and B done** (2026-12-20, all 60 checked). **Opath Part A done** (2026-12-22, #677: 201 facts, notes, blueprint of 84; part B next, its open list above). Gemini is handling the remaining oms and anat work. Medcx, pharm and perio are complete at 84 each.
4. **T-12, T-14 blocks, T-16 and T-17 built** (2026-12-14, #95 and #101 included). Apply migration v110 at launch.
   Keep the full-length simulation for when all units are in. See `vault/hubs/boards.md` for the game checks.
5. **Sam's spot check** of 10 items a unit (190), from #94's review sheets: `node tools/boards/item-sheet.js <unit> --sample 10`.
6. **T-15, the wiring**, last (the art shown to Sam first): `hubs.js`, `sw.js` (with `facts.json`), `widget/ranks.js`,
   `review/`, `tools/publish-recap.js`, the budgets, Ask Timmy's exam note, the About page (the hub, Chairside, its source
   chips, EXCEPT / NOT / LEAST, and the line that the hub isn't affiliated with the ADA or the JCNDE and is written with AI
   from public sources). Then PR #70 out of draft, and Sam's "merge".
7. **Before the launch, on `main`:** the database backup (the site evaluation's first box, `vault/tasks/2026-11-27-site-evaluation.md`).

**After the launch:** the recovery code and the handover page (on `main`), the yearly outline re-check.

## Tools (details in `HISTORY.md`, "Landed 2026-12-05, the October tooling")

- `node tools/build-boards.js` writes `hubs/boards/content/` from `src/boards/` (`--check` in CI; `--unit <id>` validates
  one unit; `--include-drafts --out <dir>` for a preview that writes only to a folder). Never serve the page with
  `tools/preview/serve.js` (BUG-210: it reaches the live database).
- `node tools/boards/lint-items.mjs`, the item and fact lint; `node tools/boards/check-quotes.mjs`, the fact quotes against
  their sources (a `.local.pdf` in `.cache/boards-sources/` wins).
- `node tools/boards/check-items.mjs --unit <unit> --passes 2` (or `--ids <changed>` for stage 4b) writes the checker
  batches and prompts; `--collect <dir>` merges the verdicts into `summary.json`, kept under `docs/boards/verify/`.
- `node tools/boards/item-sheet.js <unit> --sample 10`, the review sheet for Sam's spot check (the same 10 every time).

## Still open (ask Sam when it matters, don't block on it)

- **How every unit's notes look** (seen while drawing opath's, 2026-12-22): each section ends with a "Sources:" line of raw record
  ids (LSN-2, ...) that mean nothing to a student, and a sub-heading is drawn larger than its section's title. Fix once in the
  converter or the hub's styles, in T-15.
- UAB course calendar from D2 spring to D4 (unit order, cram windows).
- A D4 or faculty member willing to look at high-risk questions.
- Names: "Chairside" and "Boards Hub: INBDE" are the working names.
