# Boards hub: what the next session does (handoff, updated 2026-12-31)

Every boards session reads this file, so it is kept short: where things stand, how a session runs, the open lists and the
next steps. What each session did is in `HISTORY.md` (this folder; grep it, don't read it whole).

**Not Claude?** (ChatGPT, Codex, Gemini...) Read `ANY_AGENT.md` (this folder) next: it says how the Claude-specific steps
below (checker agents, helper agents, effort, usage windows, branch names) work in any agent. The quality bar is the same.

## Question bank expansion (2026-12-29)

For bank work, start with [the plan](bank/README.md) and take the next available [QB brief](bank/BUILD.md).
The 19 original units are built and every drafted question is settled: 2,495 are published and none wait
([QB-03](bank/reports/QB-03.md), then [17 near-repeats out](bank/reports/near-repeats.md) and [the 14 pilot questions](bank/reports/QB-07.md) and [47 more](bank/reports/QB-19.md) and [64 in oral pathology](bank/reports/QB-20.md) and [cases B to H](bank/reports/QB-23.md), [professionalism](bank/reports/QB-13.md), [pharmacology](bank/reports/QB-08.md), [anesthesia](bank/reports/QB-09.md), [complex patients](bank/reports/QB-12.md), [infection control](bank/reports/QB-14.md), [microbiology and immunity](bank/reports/QB-11.md), [endodontics](bank/reports/QB-15.md), [prosthodontics](bank/reports/QB-16.md), [operative](bank/reports/QB-17.md), [oral surgery, perio, pediatrics and ortho](bank/reports/QB-18.md), [general pathology](bank/reports/QB-10.md) and [anatomy](bank/reports/QB-21.md) and [research](bank/reports/QB-22.md) in). [QB-24](bank/reports/QB-24.md) is done: all 25 cases and 50 standalones we wanted need their image. The original launch checklist still applies.

**The bank is done: tested ([QB-25](bank/reports/QB-25.md)), recounted and handed off ([QB-26](bank/reports/QB-26.md), which lists what is open and who has it).** No person has read the questions. Next are the [launch steps](../../vault/tasks/2026-12-05-boards-audit.md). QB-27 comes after the launch.

**Radiology and oral pathology are done. Codex finished QB-13, and the endo chain after QB-18.** Find your next brief in [your chain's row](bank/BUILD.md#one-chain-per-subject). [The pilot](bank/reports/QB-07.md) changed how an image question is
written and tested, so read [REVIEW](bank/REVIEW.md#images-and-cases) first. `node tools/boards/image-inventory.mjs`
lists the saved images and what is still missing. An image question passes only when [two readers can't settle it without the image](bank/REVIEW.md#images-and-cases).
[QB-05](bank/reports/QB-05.md) closed the audit's leftovers. Sam settled its two open calls ([what changed](bank/reports/near-repeats.md)). The [topic map](bank/TOPICS.md#using-it) is built:
`node tools/boards/topic-map.mjs --unit <unit>` lists what to write next, and every published question has to be on it. The size limit is 2.2 MB, enough for 2,500 ([QB-02](bank/reports/QB-02.md)). Run `node tools/boards/bank-report.mjs`
for current counts, `node tools/boards/guess-rate.mjs` for how often guessing works and `node tools/boards/bank-size.mjs --notes-pct 10` for the space left. Keep the size guard.
Once its PR merges, each bank session [launches the next](bank/BUILD.md#the-hand-off) (Sam, 2026-12-29).

## The game is Crown Harbor now (2026-12-28)

Sam replaced Chairside and wants the hub to launch **with** the new game, all eight regions finished. The plan and its briefs are
in [game/](game/README.md); a game session does the next unticked one in [game/BUILD.md](game/BUILD.md). Where anything here,
in `BUILD_SPEC.md` 6, `design/` or briefs T-15 to T-17 says Chairside, that plan wins: its code came out in DP-01 (2026-12-23). Unit work, the hub's art, Sam's spot
checks and the backup don't wait for it. Follow the [bank briefs](bank/BUILD.md) for second questions and new cases.

After the [clinic performance tests](verify/dp-21/README.md#rendering-performance), [short screen tests](verify/dp-21/README.md#short-screen-stress-test) and [motion and clipping pass](verify/dp-21/README.md#motion-and-clipping), DP-21 awaits the [phone week](verify/dp-21/README.md) and fixes. Sam requested the [showcase](../../tools/pocket/showcase/README.md) during testing. Both cuts are private and include the ending. The second adds dialogue boxes and character sounds. See the [review and listening list](verify/dp-20/README.md). Keep `migration_v112.sql` pending until the launch serves the Crown Harbor
drawings on main. Applying it earlier would give people pieces the live site cannot draw.

## One launch with all 19 units and the game (2026-12-05)

Sam, on the audit (`vault/tasks/2026-12-05-boards-audit.md` on `main`, which keeps the launch's twelve steps and ticks
them): **"merge, launch all at once. yes to all other recomendations"**, then **"launch all 19 at once with chairside"**
(`DECISIONS.md`, 2026-12-05). So:

- **Since 2026-12-29 the launch waits for the whole bank, about 2,500** (Sam: "I want to launch once like all the questions are ready";
  [the plan](bank/README.md)). The sizes below are the earlier ones.
- The hub goes live **once**, when **all 19 units** have their notes and checked questions and cases (`BUILD_SPEC.md` 3.1's
  sizes, about 1,200) and **the game** (Crown Harbor now) works on T-12's daily plan, with T-14's exam blocks. Not one unit at a time.
  The estimate is counted in 5-hour usage windows since 2026-12-09 (`BUILD_SPEC.md` 8.3).
- **The pipeline** (`PLAN_V2.md`'s note at the top; any agent since 2026-12-15, `ANY_AGENT.md`): the session drafts; a fresh-context checker agent that never saw the drafting checks each batch of about 10
  with `checker-prompt.md` (two passes on high-risk items; stage 4b, two fresh passes, on every changed item); code checks
  first. **Sam's spot check is dropped** (2026-12-30): no person reads the questions, so nothing may say one did; the "spot check" notes below are history. Give each agent its own scratch folder and forbid it everything else
  (Session 3's lesson). **Bank batches use fewer rounds** (2026-12-30): [the bank's review](bank/REVIEW.md#independent-checks).
- **INBDE formats only:** `core.json`'s `"itemStyle": "inbde"` (the converter writes it); `tools/ci/smoke.js`'s
  `inbdeProblems()` on `main` fails a true/false, two-statement, numbered, "which is false" or non-multiple-choice item and
  fewer than 3 or more than 5 options. The site's format minimums don't apply here.
- **At least 20% level 3, at most 20% level 1** in each unit (`BUILD_SPEC.md` 4.3).
- **The exam note:** "INBDE", with no date until one is booked (Sam, 2026-12-31); the page stays up through October 2028.


## How a boards session runs (Sam, 2026-12-09: "Make those changes")

Measured on 2026-12-08 and 09 (`BUILD_SPEC.md` 8.3): writing items and notes was 10 to 20% of a session's usage. The rest
was the context, 300,000 tokens and more, re-read on every step and written again after every stop. So:

1. **Default effort.** Don't start a boards session at extra-high or max. Anes part A at extra-high used 2.4 times what
   endo part A used at default effort, for half the items, and its first check found no fewer problems.
2. **One boards session at a time** (for the bank, [one chain per subject](bank/BUILD.md#one-chain-per-subject): three Claude chains and Codex, each on its own subjects), started soon after a usage reset, so a part fits in one 5-hour window. A stop leaves the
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
   limit"), replaced at each checkpoint and deleted at the end. **When Sam gives a reset time, set it for five minutes after that instead,**
   and near 90% of the window stop at a good point: commit, push, say where you stopped (Sam, 2026-12-24).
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

**Opath Parts A and B complete** (U5, 2026-12-22). All 87 checked, 42 in ten cases, nothing dropped ([history](HISTORY.md)). Figures are on. Second questions drafted (2026-12-28): 57 new text-only standalones (`b-opath-0188` to `b-opath-0244`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/opath-second-r1/`). Next free ID is `b-opath-0245`.
- **For Sam's sample,** look at: 0157 (Addison disease: it doesn't warn of adrenal crisis, because no record the unit may cite
  covers it), 0163 (multiple endocrine neoplasia type 2B: pheochromocytoma is mentioned only for before surgery), 0172 (tobacco with
  alcohol, on one National Cancer Institute sentence), 0174 (what the radiograph shows) and 0137 (antifungals with warfarin; the
  line on miconazole buccal tablets rests on the drug class).
- **At the next source review,** add records for lines that rest on general teaching: 0109 (when prednisone tablets or tacrolimus are
  used), 0110 (return sooner if a sore appears), 0127 (why hypothyroidism doesn't fit), 0129 (how the listed drugs act on saliva; it
  doesn't say when pilocarpine is unsafe). `partial` records in use, within their conditions: DVC-6, OCA-6, FOB-9, SGL-14.
- 25 items cite a fact beyond their blueprint row (the count check's EXTRA-REF lines, mostly for a wrong choice's why). Leave them.
- **Fact gaps** (no record, so nothing is keyed on them): how a cancerous node feels against a reactive one; removing an irritant and
  rechecking at 2 weeks; incisional margin and excision size cutoffs; formalin volume; aspirating a lucency; recall after
  cancer; verrucous carcinoma and smokeless tobacco; N categories and stages III to IVB; Tzanck cells; eye referral in mucous
  membrane pemphigoid; treatment of aphthae, pemphigus, pemphigoid and primary herpes; acute bacterial sialadenitis; a keratocyst
  recurrence rate; alkaline phosphatase in Paget disease; an overextended flange behind epulis fissuratum.
- **Images:** `node tools/boards/image-inventory.mjs` has what each decision still needs. None found for oral cancer, erythroplakia, amalgam tattoo or periapical cemento-osseous dysplasia. `img-opath-0008` doesn't exist.
- Next free ID is `b-opath-0188`, next case `c-opath-0011`.

**Rad Parts A and B complete** (U6, 2026-12-20). All 60 checked, 30 in seven cases.
For Sam's sample, keep the [source limits](verify/rad-notes/review.md). Review 0166 for persistent numbness
after implant placement and 0163 for the historical 2012 periodontal example. Figures are on.
The first three cases and questions 0145, 0147 and 0156 use six licensed radiographs.
At the next source review, add a direct citation for 0115 on why shape alone cannot identify a granuloma.
Second questions drafted (2026-12-26): 23 text-only standalones (`b-rad-0167` to `b-rad-0189`, no images, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/rad-second-r1/`).
Next free ID is `b-rad-0190`.

**Image records built** (T-22). See `src/boards/images/README.md`. Rad supplied a caries bitewing and
a sharper alternative to `img-rad-0001`. The original remains available. Opath has eleven;
`img-opath-0002` is still small (374 px; no sharper one found). Images in notes are not supported.
T-15 writes the About page's `#image-credits` list.

**Gpath Parts A and B complete** (U4, 2026-12-19). The unit has 129 standalones and 11 case questions, all checked. [QB-10](bank/reports/QB-10.md#qb-10-is-done) is done.
Next free ID is `b-gpath-0245`. Keep the [source limits](verify/gpath-notes/review.md) for Sam's sample.
Keep assay questions in their monitoring contexts. Avoid drug changes, clearance thresholds and
diagnoses from isolated oral signs. Separate grade from spread and use TNM components without assigning a stage group.
For coagulation, distinguish factor II (prothrombin) from IIa (thrombin). One excerpt in GHE-4
conflates them. The record's claim distinguishes them and the questions avoid the source's wording.

**Micro Parts A and B complete** (U3, 2026-12-18). All 60 checked, including 18 across five cases.
Second questions drafted (2026-12-26): 24 new standalones (`b-micro-0165` to `b-micro-0188`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/micro-second-r1/`). The next available ID is `b-micro-0206` (0189 to 0205 went to [QB-11](bank/reports/QB-11.md)). Keep the [source limits](verify/micro-notes/review.md) in mind for
Sam's ten-question spot check. The build now measures the combined gzip size of the content files (2.2 MB limit since QB-02).

**Physio Parts A and B complete** (U2, 2026-12-18). All 36 checked, 11 across three cases.
The third case uses 0137 in place of retired 0111.
[QB-21-03](bank/reports/QB-21.md#qb-21-03) added 16 standalones on 2026-12-31 (54 of 56; next free ID `b-physio-0170`). Second questions drafted (2026-12-26): 14 new standalones (`b-physio-0138` to `b-physio-0151`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/physio-second-r1/`). Next free ID is `b-physio-0152`.
- Recheck 12 shared records online. Both sessions found all 74 citations unread across 19 endpoints.
  Run `node tools/boards/check-quotes.mjs --fact PK-3,PK-4,PK-6,EMB-10,PDL-5,PDL-6,PDL-7,PDL-8,PDL-9,CAR-1,CAR-5,CAR-6`.
  PK-6 and EMB-10 are high risk. Only 0132 cites a high-risk record (EMB-10). See
  [review notes](verify/physio-notes/review.md) for limits. Avoid exact ATP yields, dosing, lidocaine
  time estimates and salivary pH cutoffs. Use explicit parental genotypes for transmission.
- Sam's spot check is due. Run `node tools/boards/item-sheet.js physio --sample 10`. Consider whether
  0126 requires level 3 reasoning and check the clinical context for 0107 (FAD) and 0114 (proton leak).

**Anat Parts A and B complete** (U1, 2026-12-22), the last of the 19 units. All 60 checked, 18 in five cases, levels 6/39/15, eight
negatives, nothing short ([history](HISTORY.md); `verify/anat-r1` to `anat-r7`). 0161 replaces the retired 0136. Second questions drafted (2026-12-27): 40 new standalones (`b-anat-0162` to `b-anat-0201`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/anat-second-r1/`). Those are published, and so are 31 more ([QB-21](bank/reports/QB-21.md)): 112 standalones of 112, so anatomy is done. Next free ID is `b-anat-0233`.
- **For Sam's spot check:** `node tools/boards/item-sheet.js anat --sample 10`. Look at 0147 (that electric testing stimulates A-delta fibers
  directly is standard physiology, but no record says it in so many words), 0145 (EMB-10's quotes don't tie the 22q11.2 deletion to the
  thymus and low calcium) and 0153 (the implant half rests largely on animal and histological studies, PDL-4).
- **At the next source review,** add quotes for those three.
- **FK tags:** ten questions tagged FK4 (genetic, congenital, developmental) became FK6 and one FK1; only 0145 is FK4. The other units'
  FK4 tags (47) weren't looked at.
- Do **not** key on the 10 `partial` records (`FAC-9`, `MUS-6`, `JNT-1`, `JNT-2`, `VAS-3`, `VAS-6`, `LYM-1`, `LYM-2`, `LYM-3`, `SAL-2`), or
  past any record's `conditions` (`blueprint.json`'s `plan.notes`). ODI-6 doesn't spell out which side of the buccinator is the buccal space.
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

**Oms Parts A and B complete** (U13, 2026-12-22). All 48 checked, 24 in seven cases, levels 4/32/12, six negatives. 0149 to 0151
replace the retired 0123, 0133 and 0137 ([history](HISTORY.md); `verify/oms-r1` to `oms-r5`). Second questions drafted (2026-12-27): 32 new standalones (`b-oms-0152` to `b-oms-0183`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/oms-second-r1/`). Those are published, and so are the four of `c-oms-0008` and [eleven more](bank/reports/QB-18.md#qb-18-01). Next free ID is `b-oms-0199`.
- **For Sam's spot check:** 0149 (its stem names the ADA, whose guidance covers prompt biopsy; incisional over excisional rests on
  BX-5's two reviews) and 0122 (readers' low note: some brushes reach deeper epithelium than "only surface cells" says; the
  key, lost tissue architecture, holds).
- **At the next source review,** add a quote to NVI-4 for axonotmesis recovering over months (0151's explanation; the claim has it).
- **c-oms-0006's box changed in round 2** (the fracture moved between teeth 20 and 21 so the lip numbness fits MFX-6; the
  right-ear tenderness became the chin deviating to the right on opening): no record says the chin deviates toward a
  fractured condyle, so 0119 rests on MFX-5's pairing alone. Worth a look in Sam's spot check.
- **The extra refs** the count check lists (0115 and 0116 DSO-1, 0118 MFX-6, 0120 MFX-5 and MFX-1, 0135 OAC-6, 0145
  MFX-15, 0149 BX-1, BX-2 and BX-10, 0150 TMX-12): add them to the blueprint rows or leave them.
- **Copy warnings left** (8 or more words shared with a quote, lint warnings only): 0107 PXB-2, 0125 ASA-4, 0131 EXO-6,
  0132 TMX-1; worth rewording when those items are next touched.
- Still from part A: the `partial` records and fact gaps (contraindications to extraction, the flap-base rule, the
  inoculation/cellulitis/abscess table, the mylohyoid line tooth by tooth, canine and masticator spaces, formalin volume,
  MRONJ treatment by stage, Le Fort and ZMC treatment, bone wax): `verify/oms-notes-draft/`. No record supports clot
  protection or sinus precautions for a small oroantral communication, so 0135 keys letting it heal (a fact to add).
- Sam's spot check is due: `node tools/boards/item-sheet.js oms --sample 10`.

**Peds is complete at 60** (2026-12-15). Six cases of four, 36 standalones and eight negatives.
Second questions drafted (2026-12-26): 30 new standalones (`b-peds-0161` to `b-peds-0190`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/peds-second-r1/`). Those are published, and so are the four of `c-peds-0007` and [three more](bank/reports/QB-18.md#qb-18-02): 69 standalones of 68, so pediatrics is done. The next free ID is `b-peds-0198`. See `verify/peds-r1` through `peds-r3` for the checks.
- Recheck all 92 records with `node tools/boards/check-quotes.mjs` on a network that reaches the 45 sources.
  All 347 citations were still unread in Part B. Review the AAPD mepivacaine table (LA-5, 0155–0157),
  the 2018 ADA arrest priorities and AAPD guidance. Read full EN-84 and LA-75 passages before using their exceptions.
- Keep ABU-3 within its quoted suspicion threshold. No primary pulp medicament choice, relative pulp horn
  dimensions or athletic mouthguard design until sourced. LA-5 is specific to healthy schoolchildren here.
- Sam's spot check is still due. Use `node tools/boards/item-sheet.js peds --sample 10`.

**Pros is complete at 84** (2026-12-18). Nine cases cover 42 decisions. The new items are 0185–0188.
Second questions drafted (2026-12-26): 30 new standalones (`b-pros-0189` to `b-pros-0218`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/pros-second-r1/`). Those are published, and so are 74 more ([QB-16](bank/reports/QB-16.md)). The next free ID is `b-pros-0295`. See `verify/pros-r4` through `pros-r8`.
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

**Ortho is complete at 48** (2026-12-15). The first case uses 0149 in place of retired 0102. Second questions drafted (2026-12-26): 30 new standalones (`b-ortho-0150` to `b-ortho-0179`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/ortho-second-r1/`). Those are published, and so are [three more](bank/reports/QB-18.md#qb-18-02): 61 standalones of 60, so ortho is done. The next free ID is `b-ortho-0183`.
For the yearly source review, check the adult DC/TMD criteria (2014) and NHS trigeminal neuralgia page (reviewed 2023).

**Endodontics Part B complete** (2026-12-22). All 72 checked, 36 across eight cases.
Second questions drafted (2026-12-26): 23 new standalones (`b-endo-0178` to `b-endo-0200`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/endo-second-r1/`). Next ID is `b-endo-0301` (0201 to 0204 went to the pilot, 0205 to 0300 to [QB-15](bank/reports/QB-15.md)). Case 0007 again includes 0129 with two new decisions. For Sam's
spot check, look at 0173 (EN-28 supports localization only), 0174 (EN-49 is a case report)
and 0176 (hemostasis, no fixed cutoff). Review the bite-test wording in 0173, the distinction
between seal and coverage in 0136 and the material tag on 0177. Keep EN-37 and EN-89 out
of keys. Use EN-2, EN-28, EN-70, EN-86 to EN-88 and EN-93 within their conditions. EN-16 is
a proposal. Name ADA for AB-3 and AB-5 and Ng for EN-109.

**Anesthesia Part B complete** (2026-12-22). All 36 checked, 13 across three cases.
Second questions drafted (2026-12-26): 32 new standalones (`b-anes-0139` to `b-anes-0170`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/anes-second-r1/`). Next ID is `b-anes-0198` (0171 to 0197 went to [QB-09](bank/reports/QB-09.md)). For Sam's spot check, review the low-dose tricyclic caveat in
0111, the two palatal distractors in 0112 and the 220 mg starting calculation in 0136.
Do not use 220 mg as the adjusted maximum. Keep LA-37, LA-40 and VC-4 within their partial
records. At source review recheck LA-29 through LA-31 and LA-40 online and use pypdf for
the AAPD tables. Do not rank levonordefrin or key the 0.05 mg proposal in VC-5.

**Perio Part B complete** (2026-12-21). All 84 checked, 42 in 12 cases. Second questions drafted (2026-12-26): 13 new standalones (`b-perio-0187` to `b-perio-0199`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/perio-second-r1/`). Those are published, and so are the four of `c-perio-0013` and
[four more](bank/reports/QB-18.md#qb-18-02): 59 standalones of 58, so perio is done. Next ID is `b-perio-0208`. Keep case 0010 in perio. For single-file checks use
`--items docs/boards/verify/perio-growth.cjs` to include its two medcx questions.
For Sam’s spot check, review 0102 on grade modifiers, 0167 on the EFP surgical endpoint
and 0168 on estimated attachment loss. Keep MG-3 and MG-4 out of answer keys.
At source review, complete the PT-4 excerpt on repeat instrumentation and the MG-1
excerpt on CEJ visibility. Add a direct citation on how the bone crest affects crown margin
placement in the explanation for 0179. See the [review history](HISTORY.md).

**Medcx Part B complete** (2026-12-20). All 84 checked, 42 in cases including the two shared with
`c-perio-0010`. Keep the shared case in perio. For single-file review of medcx’s own cases use
`--items docs/boards/verify/medcx-growth.cjs`. Retired 0113, 0115 and 0118. Second questions drafted (2026-12-27): 39 new standalones (`b-medcx-0191` to `b-medcx-0229`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/medcx-second-r1/`). Next free ID is `b-medcx-0264` (0234 to 0263 went to [QB-12](bank/reports/QB-12.md)). See the
[review history](HISTORY.md) and use `node tools/boards/item-sheet.js medcx --sample 10` for Sam’s spot check.

**Infect is complete at 36** (#641, 2026-12-11: every blueprint item checked, nothing dropped). Second questions drafted (2026-12-26): 20 new standalones (`b-infect-0137` to `b-infect-0156`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/infect-second-r1/`). Next free ID is `b-infect-0166` (0157 to 0165 went to [QB-14](bank/reports/QB-14.md)). If it grows, the
blueprint's `plan.notes` still hold its limits; five items lean on a fact beyond their blueprint row (the count check's
EXTRA-REF lines: 0104 SM-2, 0117 OS-1, 0125 IM-3, 0130 IM-2 and OS-4, 0132 IM-1): add them to the rows or leave them. The
readers' low notes (polish only) are in `verify/infect-r1/summary.json`.

**Pubh is complete at 72** (T-21 part B, 2026-12-12: every blueprint item checked, nothing dropped). Second questions drafted (2026-12-27): 39 new standalones (`b-pubh-0173` to `b-pubh-0211`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/pubh-second-r1/`). [QB-22](bank/reports/QB-22.md) checked nine more research questions into it (2026-12-31), which meets its goal. Next free ID is `b-pubh-0221`. If it grows:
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

**Professionalism Part B complete** (2026-12-22). All 72 checked, 22 across five cases.
[QB-13 is complete](bank/reports/QB-13.md#qb-13-07) with 143 standalones and 21 questions in five cases, none pending. Keep 0128, 0223, 0233 and 0268 retired. The next free ID is 0275. The Codex chain ends here.
At yearly review, recheck the HIPAA access deadlines in HPA-12 and the status of Section 1557.
Keep the disability law written out and state-specific limits out of keys.

**Oper is complete at 84** (2026-12-16). The five replacements use 0185–0189. Cases 0001 and 0007
have five and four questions respectively. Second questions drafted (2026-12-27): 38 new standalones (`b-oper-0190` to `b-oper-0227`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/oper-second-r1/`). Those are published, and so are 42 more ([QB-17](bank/reports/QB-17.md), done). Next free ID is `b-oper-0275`.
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

**Pharm Part B complete** (2026-12-21). All 84 checked, 38 in ten cases. Second questions drafted (2026-12-26): 7 new standalones (`b-pharm-0181` to `b-pharm-0187`, `checked: null`, stage 4 not run, prompts in `docs/boards/verify/pharm-second-r1/`). Next ID is
`b-pharm-0288` (0188 to 0287 went to [QB-08](bank/reports/QB-08.md)). RX-5 now has both missing quotes. DI-4 covers repeated acetaminophen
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
   done (#638, 2026-12-10) and so is its part B (#641, 2026-12-11); prof's part A and part B are done (#642, #643, 2026-12-11); pubh's part A and part B are done (#644, 2026-12-11; part B 2026-12-12); oper's part A and part B are done (all 84 checked as of 2026-12-16). **Ortho Parts A and B done** (2026-12-15), all 48 checked. **Pros Parts A and B done** (all 84 checked as of 2026-12-18). **Peds Parts A and B done** (2026-12-15), all 60 checked. **Oms Parts A and B done** (2026-12-22, all 48 checked). **Anat Parts A and B done** (2026-12-22, all 60 checked). **Physio Parts A and B done** (2026-12-18, all 36 checked, see above). **Micro Parts A and B done** (2026-12-18, all 60 checked). **Gpath Parts A and B done** (2026-12-19, all 36 checked). **Rad Parts A and B done** (2026-12-20, all 60 checked). **Opath Parts A and B done** (2026-12-22, all 87 checked). **All 19 units are done.** Medcx, pharm and perio are complete at 84 each. Endo, anes and prof are complete at 72, 36 and 72.
4. **T-12, T-14 blocks, T-16 and T-17 built** (2026-12-14, #95 and #101 included). Apply migration v110 at launch.
   **The full-length exam is built** (2026-12-23, `HISTORY.md`). See `vault/hubs/boards.md` for the game checks. Every engine
   piece is in: what is left is 5, 6 and 7.
5. ~~Sam's spot check~~ dropped (Sam, 2026-12-30).
6. **T-15, the wiring**, last (the art shown to Sam first): `hubs.js`, `sw.js` (with `facts.json`), `widget/ranks.js`,
   `review/`, `tools/publish-recap.js`, the budgets, Ask Timmy's exam note, the About page (the hub, Crown Harbor, its source
   chips, EXCEPT / NOT / LEAST, and the line that the hub isn't affiliated with the ADA or the JCNDE and is written with AI
   from public sources). Then PR #70 out of draft, and Sam's "merge".
7. **Before the launch, on `main`:** the database backup (the site evaluation's first box, `vault/tasks/2026-11-27-site-evaluation.md`).

**After the launch:** the recovery code and the handover page (on `main`), the yearly outline re-check.

## Tools (details in `HISTORY.md`, "Landed 2026-12-05, the October tooling")

- `node tools/build-boards.js` writes `hubs/boards/content/` from `src/boards/` (`--check` in CI; `--unit <id>` validates
  one unit; `--include-drafts --out <dir>` for a preview that writes only to a folder). `tools/preview/serve.js`
  shows the checkout on made-up data. It refuses a drafts folder (BUG-210).
- `node tools/boards/lint-items.mjs`, the item and fact lint; `node tools/boards/check-quotes.mjs`, the fact quotes against
  their sources (a `.local.pdf` in `.cache/boards-sources/` wins).
- `node tools/boards/check-items.mjs --unit <unit> --passes 2` (or `--ids <changed>` for stage 4b) writes the checker
  batches and prompts; `--collect <dir>` merges the verdicts into `summary.json`, kept under `docs/boards/verify/`.
- `node tools/boards/item-sheet.js <unit> --sample 10`, a review sheet (the same 10 every time). Nobody is due to read one.

## Still open (ask Sam when it matters, don't block on it)

- **How every unit's notes look** (seen while drawing opath's, 2026-12-22): each section ends with a "Sources:" line of raw record
  ids (LSN-2, ...) that mean nothing to a student, and a sub-heading is drawn larger than its section's title. Fix once in the
  converter or the hub's styles, in T-15.
- UAB course calendar from D2 spring to D4 (unit order, cram windows).
- Names: "Boards Hub: INBDE" is the working name.
