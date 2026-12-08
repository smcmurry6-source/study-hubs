# Boards hub: what the next session does (handoff, updated 2026-12-05: one launch, all 19 units and Chairside)

## Now: one launch with all 19 units and Chairside (2026-12-05)

Sam, on the audit (`vault/tasks/2026-12-05-boards-audit.md` on `main`, which keeps the launch's twelve steps and ticks
them): **"merge, launch all at once. yes to all other recomendations"**, then **"launch all 19 at once with chairside"**
(`DECISIONS.md`, 2026-12-05). So:

- The hub goes live **once**, when **all 19 units** have their notes and checked questions and cases (`BUILD_SPEC.md` 3.1's
  sizes, about 1,200) and **Chairside** works on T-12's daily plan, with T-14's exam blocks. Not one unit at a time.
  An estimate: about 25M tokens of work, a launch around March 2027 with about half the weekly budget (`BUILD_SPEC.md` 8.3).
- **Claude-only** (`PLAN_V2.md`'s note at the top): Claude drafts; a fresh-context Claude agent checks each batch of about 10
  with `checker-prompt.md` (two passes on high-risk items; stage 4b, two fresh passes, on every changed item); code checks
  first; Sam spot-checks 10 items a unit. Give each agent its own scratch folder and forbid it everything else
  (Session 3's lesson).
- **INBDE formats only:** `core.json`'s `"itemStyle": "inbde"` (the converter writes it); `tools/ci/smoke.js`'s
  `inbdeProblems()` on `main` fails a true/false, two-statement, numbered, "which is false" or non-multiple-choice item and
  fewer than 3 or more than 5 options. The site's format minimums don't apply here.
- **At least 20% level 3, at most 20% level 1** in each unit (`BUILD_SPEC.md` 4.3).
- **The exam note:** "INBDE · Aug–Oct 2028 (expected)"; the page stays up through October 2028.

**Done 2026-12-06 (facts round 2, `claude/boards-facts-r2`):** the 52 records round 1 left `unverified` or `partial`
(the endo records citing aae.org, LA-29 to LA-31, LA-37, LA-40, PI-7 to PI-10 and MG-3 to MG-5) were read against the PDFs
Sam saved to Drive ("Boards" › "Hubs"), with the quote check, a verifier pass and a re-check of every rewrite
(`verify/facts-r2/README.md`, which maps each file to its key): **43 verified, 6 partial (EN-86 to EN-88, LA-37, LA-40, MG-4),
3 unverified (EN-37, a duplicate of EN-8; EN-89, `endo-outcomes-cos-2025`; MG-3, `aap-mucogingival-2018`)**. The AAE
Treatment Standards executive summary is its own key (`DECISIONS.md`, 2026-12-06). `check-quotes.mjs` falls back to NCBI's
efetch when Europe PMC fails, and a `.local.pdf` wins over a cached copy. **Still to read:** `endo-outcomes-cos-2025` (an
aae.org page: save it as a PDF) and `aap-mucogingival-2018` (Wiley), each as `.cache/boards-sources/<key>.local.pdf`, then a
verifier pass on EN-89 and MG-3; optionally the full `aae-retreatment-2019`, which would let EN-86 to EN-88 lose `partial`.

**Done 2026-12-08 (T-21 part A, endo):** endo is in `config.UNITS` as `preview` (its title shows as coming) with
`src/boards/units/endo/`: `unit.js`, Core notes (3,235 words) and Deep dive (5,529), twelve sections in the outline's
order (`endo-biology`, `-tests`, `-pulpal-dx`, `-apical-dx`, `-cracks`, `-nonodontogenic`, `-planning`, `-emergency` (with
trauma, CC17), `-access`, `-errors`, `-outcomes`, `-restoration`), and `blueprint.json`: 72 items, 36 in 8 cases of 3 to 5,
45 concepts, cog 7/40/25 (level 3 34.7%, level 1 9.7%), 12 negatives (16.7%). New facts EN-94 to EN-120 (27, all
`verified`, 0 quotes missing), from seven open BDJ 2025 papers (`endo-*-bdj-2025` keys, one of them the ESE authors'
summary of their S3 guideline) and the IADT avulsion guideline; a fresh checker agent read the 9 riskiest against their
sources: 7 ok, 2 fixed (EN-116's "buccal" dentin, EN-120's rigid splint for an alveolar fracture).

**For T-21 part B (endo items):**
- The blueprint's `note` says how to read it: a concept's `siblings` count all its items, case uses included; `cog` is
  for its standalone items, a case row's `cog` for that item; `neg` (on a concept) and `fmt` (on a case row) plan the
  negatives. The count check's QUOTA line reads the sections as planned.
- Key nothing on EN-37 or EN-89 (`unverified`); EN-2, EN-28, EN-70, EN-86 to EN-88 and EN-93 only within their
  `conditions`; EN-16 is a `proposal`. AB-3 and AB-5 need "ADA" in the stem (`stem_names`); EN-109 needs "Ng".
- Stage 4b's lessons, planned around: the cases keep the answer out of the box (c-endo-0001 gives the cold and
  percussion findings, not the diagnosis; c-endo-0005's CBCT names an unfilled canal but not "MB2" or the treatment;
  c-endo-0006 says only that the tooth was in milk 40 minutes); the antibiotic items need three options that are each
  plausibly "cautious", not one cautious key among "prescribe" options; avoid a hedge ("may", "case by case") only in
  the key, since several new records (EN-100, EN-101, EN-105, EN-113, EN-115) are suggestions, and key them as what
  the guideline suggests, naming the ESE.
- c-endo-0007 has 3 items, all on one concept (trigeminal neuralgia): its siblings are 3; write them as three distinct
  decisions (what it is, why the anesthetic misled, the next step), or the second will look like the first.

**Done 2026-12-08 (T-21 part A, anes):** anes is in `config.UNITS` as `preview` after endo, with `src/boards/units/anes/`:
`unit.js` (U14), Core notes (3,495 words) and Deep dive (6,941), eight sections (`anes-mechanism`, `-amides-esters`,
`-vasoconstrictors`, `-max-doses`, `-techniques`, `-complications`, `-nitrous-sedation`, `-anxiety-pain`), and
`blueprint.json`: 36 items, 13 in 3 cases (c-anes-0001 an adult hot tooth 30, 4 items; c-anes-0002 a 15-year-old with
nitrous oxide, `anes`+`peds`, 5; c-anes-0003 a 66-year-old's "Novocaine allergy" on nortriptyline, 4), 34 concepts, cog
2/23/11 (level 3 31%, level 1 6%), 5 negatives (14%). New facts LA-64 to LA-85 (22, all `verified`, 9 high risk, 0 quotes
missing) and source key `appukuttan-2016`; LA-3 (the bitartrate salt is not the epinephrine base), LA-9 and LA-11
corrected. Two fresh checker agents read the high-risk records: the first 11 (2 ok, 9 fixed), the second the fixed ones and
LA-3 (5 ok, 5 small fixes). No published item cites a changed record.

**For T-21 part B (anes items):**
- Ids: b-anes-0101 on and c-anes-0001 to 0003; `b-anes-0001` to `0003` are the benchmark's (two on `la-max-dose-calc`,
  one on the beta-blocker interaction). The blueprint's `plan.notes` list the overlaps with published pharm and medcx
  items (b-pharm-0107, 0111, 0130, 0131; b-medcx-0007, 0135, 0136, 0142, 0150): ask the clinical angle, not their key.
- Key nothing past the `conditions` the checkers tightened (the blueprint's last plan note): LA-71 (an articaine IANB is
  second line), LA-72 (no dose), LA-75, LA-76, LA-80, LA-81, LA-9 (name the label or the AAPD) and LA-78 (staff avoidance
  is the ADA's line, PG-5). `partial`: LA-37 (key only aspiration and false negatives), LA-40, VC-4 (the mechanism is a
  teaching paraphrase). AAPD records are pediatric: the teen case, or name the AAPD.
- Sources this cloud session could not read (Europe PMC 503, efetch gives the abstract only): `local-anesthesia-techniques`
  (LA-29 to LA-31), `facial-palsy-dental` (LA-40), and endo's and perio's `endo-working-length-2016` and `cal-indirect-2022`.
  Their quotes were checked in facts round 2; `check-quotes` counts them missing until the source answers again. AAPD's
  table quotes (LA-6, LA-14, LA-23, VC-10) match only when the PDF is read by pypdf, not poppler's `pdftotext` 24.02.

**Done 2026-12-08 (#629, T-19: launch step 5, perio):** perio is `taught`: 58 checked items (27 standalone, 31 in 10
cases), levels 0/39/19 (level 3 33%, no level 1), 5 negatives. That is 55 new items (`b-perio-0101` to `0160`) in the
blueprint's 9 cases and 26 standalones, the three benchmark items (`b-perio-0001` to `0003`) and their case
`c-perio-0010`, which also holds `b-medcx-0006` and `0007` (the build publishes those two now). Stage 4 on all 60 (two
readers on the 32 high-risk items), stage 5, and stage 4b in three rounds of fresh checker agents
(`verify/perio-r1` to `perio-r4`). Five items failed a second check after one fix round and were dropped, their ids
retired in `tools/question-ids/boards.txt`: `b-perio-0104`, `0117`, `0118`, `0138`, `0153`. New fact PT-12 (the EFP
stage IV guideline) and quotes on PI-6, PH-4, PS-11 and PS-9. `tasks/T-19.md`'s outcome has the details.

**For T-21 when perio grows to 84 (part B),** from stage 4b:
- **Write again, new ids, the four dropped concepts** (blueprint concept: the dropped item): surgical-hygiene-readiness
  (0117, case 5), radiographic-assessment-limits (0104 case 1, 0138 standalone), prognosis-prediction-limits (0153),
  supportive-care-interval (0118, case 5). The count check's SIBLINGS, QUOTA and CASE-ORDER lines are short by exactly
  these. The flags, in `verify/perio-r3/` and `perio-r4/`: 0104 a mirror pair in a NOT item (one absolute option against
  one "case by case"); 0118 a stem that named the surgery 0116 asks about (case items also show one at a time); 0153 "every
  system" overreach and a sensitivity/predictive-value mix-up; 0138 a hedge only the key had; 0117 a timeline that
  contradicted 0116's.
- **`c-perio-0005` has 2 items** (0116, 0119), under IDG p. 21's 3 to 6: give it a third decision that doesn't name the
  surgery's type.
- **Negatives:** 5 of 58 (8.6%, lint's 10 to 20%): add at least 4 EXCEPT, NOT or LEAST items as perio grows.
- **The extra refs** the count check lists (19 lines, in the PR) are facts an item's explanation or why lines lean on
  beyond its blueprint row; add them to the blueprint rows or leave them.

**Done 2026-12-06 (#622, T-20: launch step 4, medcx finished):** #91 landed with its commits (T-06's 60 items and 8
cases), then: `exam` and `ov.adex` out; stage 4a's 44 fixes confirmed applied (`verify/medcx-r2/README.md`); 13 of #91's items
rewritten to level 3 (4 of them later dropped); the seven medcx benchmark items moved in (`b-medcx-0001` to `0005`, `0008`, `0009`; `0006` and
`0007` stay in the bench for T-19, which wires them into `c-perio-0010` with `b-perio-0002` and `0003`); stage 4b in three
rounds of fresh checker agents (`verify/medcx-r2/`). **medcx is `taught`: 55 checked items (31 standalone, 24 in 8
cases), levels 6/38/11 (level 3 20.0%, level 1 10.9%), 6 negatives;** the build publishes them. Twelve items failed a
second check after one fix round and were dropped, their ids retired in `tools/question-ids/boards.txt`: `b-medcx-0102`,
`0103`, `0110`, `0116`, `0117`, `0129`, `0131`, `0132`, `0141`, `0148`, `0152`, `0155`.

**For T-21 when medcx grows to 84 (part B),** from stage 4b:
- **Write again, new ids, the twelve dropped concepts** (blueprint concept: the dropped item): ie-prophylaxis-high-risk-cardiac-history
  (0103, case 1), ada-dental-bp-action (0102 case 1, 0110 case 3, 0132 standalone), local-hemostasis (0116, case 4),
  seizure-first-aid (0129, case 8), history-conditions-and-current-function (0131), doac-dental-management (0141),
  cirrhosis-hemostasis-and-labs (0148), antiresorptive-risk-and-drug-holiday (0152), pregnancy-dental-care-and-medications
  (0155), cancer-treatment-blood-counts (0117, case 5). The count check's SIBLINGS, QUOTA and CASE-ORDER lines are short by
  exactly these. Each failed on a giveaway or a second defensible answer: the round tables in `verify/medcx-r2/` say how,
  so a rewrite starts from the flag. The BP items: a key that isn't the one cautious option among three "Proceed" or
  "Treat now" options. 0117: the archived NIDCR 75,000/mm³ line was flagged three times; key a platelet item on a
  current source or on the consult, not on one number.
- **Enrich three explanations** (correct as they are; round 3 asked for more): `b-medcx-0126`, say why epinephrine is
  fine in stable sickle cell disease (SCD-5's conditions: the older advice to avoid vasoconstrictors isn't supported);
  `b-medcx-0130`, tie the stroke signs to his sickle cell disease and say to tell EMS about the earlier episode;
  `b-medcx-0118`, rewrite the stem around counts drawn 3 days ago ("today's blood draw" points to "within 24 hours").
  Each edit is a changed item: one more fresh check.
- **The blueprint:** the seven benchmark items' concepts aren't in medcx's blueprint (the count check's UNKNOWN-CONCEPT
  lines); add them. Two overlap #91 items: `b-medcx-0113` with bench `0003`, and `0124` with bench `0009`. Keep one
  angle each.
- **The extra refs** the count check lists (0101 ASA-4, 0115 AC-5, 0120 RES-9, 0122 RES-8, 0126 SCD-4, 0128 SYN-3,
  0140 AC-5) are facts the item's explanation or why lines lean on beyond its blueprint row; add them to the blueprint
  rows or leave them.

**Done 2026-12-06 (#621, launch step 3's content half):** #87, #103, #104 and #106 landed with their commits. Perio
is in `config.UNITS` as coming (after pharm and medcx), through the converter, with no `exam` tag and no practice buttons in
its notes; Session 7's two fixes were already in #87's last commit; its blueprint plans 17 of 60 items at level 3 and 1 at
level 1. The 142 fact records the three fact PRs added or changed went through the quote check, a verifier pass and a
re-check of every rewrite (`verify/facts-r1/README.md`): 87 verified, 5 partial, 50 unverified, almost all because their
sources can't be read from a cloud session (aae.org, Wiley, five abstract-only PMC papers). Three source entries got
their real author or date; `exam` tags are gone from every record touched.

**Done 2026-12-05 (#618):** `main` merged in (T-08 to T-11 and T-13 are on `main`; their briefs say done); T-08's boards
side (`notes.levels` Core and Deep dive, `"hy": false`, the old practice buttons out of the converted notes, `LIKELY_SKIP`
gone); T-09's `home.when` out; `figures: false` on the settings page; the exam note; `"itemStyle": "inbde"`; `BUILD_SPEC.md`
4.3 (level shares), 4.8 (the image record) and 8.3 (the single launch); the ADA's Oral Health Topics mapped in
`research/ada-oral-health-topics.md`; briefs T-18 to T-21.

**Landed 2026-12-05, the October tooling** (launch step 3's tooling half; #620, from `claude/boards-october-tooling`,
which merged #111, #110, #94, #98 and #99 with their commits, then their fixes from `reviews/session-7b.md`):

- **#111** (T-05): the plan core clears a final-review mark when a plan runs while the item is below the last step
  (`finalClear`), with the climb-back test Session 7b asked for. Its old generated page was dropped (the settings page is
  hand-written since T-07). T-12 carries the core into `widget/plan.js`, and its brief now also drops the mark on a miss
  in the answer path.
- **#110**: the Deep notes' "rampant caries, often called meth mouth" (pharm), and the Session 7 history notes.
- **#94, the review sheets**: `node tools/boards/item-sheet.js <unit>` (default output `.cache/item-sheet/<unit>/`):
  under each item its fact ids and their status; every cited fact once per file, in full, in a Facts appendix with a
  numbered Sources list; flags for a missing or unverified ref, an item with no verified ref, a why-line count that
  doesn't match, an empty why line and a key that is the longest choice. On #91's 60 medcx items: 129 flags became 8 and
  298 KB became 230 KB (the review's 120 KB target can't be met without cutting claims or quotes, which it also forbids).
  **For Sam's spot check:** `node tools/boards/item-sheet.js <unit> --sample 10` (the same 10 every time; `--seed` for
  another draw): one file, about 40 KB.
- **#98, the task helper**: below ("Starting a brief on Sam's computer").
- **#99, the checker**, for the Claude-only loop, no key needed:
  `node tools/boards/check-items.mjs --unit <unit> --passes 2` (or `--ids <changed>` for stage 4b) runs `lint-items`
  first, then writes batches of about 10 and one `prompt-*.md` per batch to `.cache/boards-check/<unit>-<run>/`; give each
  prompt to its own fresh-context checker agent (it reads only its batch and writes only its verdicts file), then
  `node tools/boards/check-items.mjs --collect <dir>` validates and merges the verdicts into `summary.json` (keep that in
  the PR, under `docs/boards/verify/`). `--bench` does the same on the run-1 benchmark and now scores "flagged the planted
  defect" apart from "flagged anything". With `OPENROUTER_API_KEY` and a `--model` OpenRouter lists, it sends the batches
  to that model itself (no default model; the id is checked against OpenRouter's list first).
- CI's fast job runs the checker, item sheet and task helper tests ("Boards tools").

**Done 2026-12-06, T-18 (#624):** pharm is `taught`, with 60 checked items (32 standalone, 28 in 7 cases; cog
6/39/15) through stage 4, stage 5 and four 4b rounds (`verify/pharm-r1` to `pharm-r5`), nothing dropped. The brief's
outcome has the details. Spot check: `node tools/boards/item-sheet.js pharm --sample 10`. **Left for pharm's growth to
84 (T-21):** a quote for RX-5's corticosteroid claim (0132 keys around it), and a fact record for acetaminophen raising
the INR with warfarin at sustained doses (0102 is silent on it).

**Next (each one PR into `claude/boards-hub`; sessions on different units can run at once):**

1. **The October PRs** (`ENGINE_PLAN.md` section 6) have all landed (above): #110, #111, #94, #98 and #99 through #620,
   #87, #103, #104 and #106 through #621. Every PR still brings `claude/boards-hub` in by a merge and reruns the build.
   Merging into this branch: **a standing OK** (Sam, 2026-12-05: "Standing merge is good"): when CI is green, the session
   that opened a PR into `claude/boards-hub` merges it (a merge commit, not a squash, when it brings `main` in). `main`
   and PR #70 still wait for Sam's "merge".
2. **T-18, T-19 and T-20 are done** (pharm #624, perio #629, medcx #622: above): pharm, perio and medcx are `taught`
   (launch steps 4 and 5).
3. **T-21**, the other 16 units, two sessions each (part A facts, notes and blueprint; part B items and checks): endo and
   anes first (their facts are checked: facts round 2 left 2 endo records `unverified`, none in anes: T-21's table), opath and rad
   after the image record (`BUILD_SPEC.md` 4.8); then medcx, pharm and perio grow to 84.
4. **T-12** (spaced review, Today's 12, readiness) and **T-14** (exam blocks; the full-length simulation once every unit
   is in), then **Chairside**: T-16 (with #95 and #101) and T-17.
5. **Sam's spot check** of 10 items a unit (190), from #94's review sheets: `node tools/boards/item-sheet.js <unit> --sample 10`.
6. **T-15, the wiring**, last (the art shown to Sam first): `hubs.js`, `sw.js` (with `facts.json`), `widget/ranks.js`,
   `review/`, `tools/publish-recap.js`, the budgets, Ask Timmy's exam note, the About page (the hub, Chairside, its source
   chips, EXCEPT / NOT / LEAST, and the line that the hub isn't affiliated with the ADA or the JCNDE and is written with AI
   from public sources). Then PR #70 out of draft, and Sam's "merge".
7. **Before the launch, on `main`:** the database backup (the site evaluation's first box, `vault/tasks/2026-11-27-site-evaluation.md`).

**After the launch:** the recovery code and the handover page (on `main`), the yearly outline re-check.

**Starting a brief on Sam's computer** (#98): `node tools/boards/task.mjs T-NN` (`--dry-run` first to see the commands)
fetches `claude/boards-hub`, makes a `claude/boards-<slug>` branch and prints the prompt for a Claude Code session;
`--finish` runs the fast checks, pushes and opens the draft PR, for an agent that can't. A cloud session needs only the
prompt (it pushes its own branch).


## First: the move onto the engine (2026-11-22)

Sam said yes to moving boards onto the hub engine before it ships (`vault/decisions.md` on `main`, 2026-11-22; the task is
`vault/tasks/2026-11-22-boards-onto-the-engine.md` on `main`). **The plan is `ENGINE_PLAN.md`** (this folder): how every
part of `src/boards/` maps onto `widget/hub.js` and `hubs/boards/content/`, what the engine gains, what
`tools/build-boards.js` becomes (a converter into `content/`), the storage bound, what becomes of the 16 open PRs, and the
build as briefs `tasks/T-07.md` to `tasks/T-17.md`, one PR each. **Sam approved it on 2026-11-22, keeping Chairside**
(T-16 and T-17 build it on the engine). Order: T-07 first, then T-08 to T-12 and T-14 in any order, T-13 with package 2
of the sustainability task, T-16 and T-17 once their dependencies are in, T-15 last.
Content work (items, notes, facts) goes on alongside; the next content brief is T-18 (the `items-pharm` brief Session 7's
step 5 called T-07).

**T-07 is done (2026-11-24):** `hubs/boards/` is a hub on the engine. `tools/build-boards.js` writes `hubs/boards/content/`
from `src/boards/` (run it after any change there and commit both; CI runs `--check`), `hubs/boards/index.html` is a
hand-written settings page, and `tools/ci/smoke.js` walks boards as an engine hub. `config.UNITS` lists pharm and medcx
(still preview: their titles show as coming), and `config.GROUPS` puts each unit under its INBDE component; anat, physio,
micro and gpath, with no home CC, are a fourth group, Foundation knowledge (Sam, 2026-11-26). Until T-08 and T-09
the engine shows Core and Deep dive as "Plain English" and "As taught", and the dateless exam card counts down "NaN";
until T-15 the masthead is blank. Next: T-08 to T-12 and T-14, in any order.

**INBDE only (2026-11-26):** Sam: "Lets do inbde only" (`DECISIONS.md`). One exam, the INBDE: units, items and cases carry
no `exam` tags (the lint warns on one left over, and on an `ov.adex`), an item's `ov` is `{ inbde: 'DoD2018/CG2026' }`,
T-09 has no exam filter, and the ADEX formats, the Lab Bench and the Gauntlet's ADEX stations are dropped.
`research/adex.md` is background only. The fact records still carry `exam: ["inbde", "adex"]`, which nothing reads; they
lose it when next edited.

What follows is the earlier handoff (2026-10-14, after Session 7); where it talks about rebuilding
`hubs/boards/index.html`, the generated page, read it as rebuilding `hubs/boards/content/` (T-07).


Start here. Branch `claude/boards-hub`, draft PR #70. Read, in order: `DECISIONS.md`, `PLAN_V2.md` (approved), then
only the parts of `BUILD_SPEC.md` and `research/*.md` the current step needs (grep headings; never read big files
whole). Nothing on the live site has changed yet.

## Interim mode: Claude only

Sam will set up Codex and opencode later. Until then Claude does every role in `PLAN_V2.md`, keeping its principles:

- **Be frugal.** This account hit its weekly limit during planning. One drop per session; short, fresh sessions; no
  multi-agent research sweeps; batch shell commands; effort `high` for judgment, `medium` for routine edits.
- **Keep checking independent.** The writer never checks its own questions in the same context:
  - If `OPENROUTER_API_KEY` is set in the environment, run the scripted adversarial checker on a non-Anthropic model
    (Qwen or another family on OpenRouter; pick by the benchmark).
  - Otherwise use a separate Claude subagent with the adversarial prompt from `PLAN_V2.md` item 4 as the interim
    checker (weaker on independence; say so in the PR).
- **Code checks first:** never spend model tokens on what a script can prove.
- When Codex/opencode arrive, switch drafting and building to them per `PLAN_V2.md` "Who does what".

## Session 1 (done 2026-10-11)

- `DEPLOY_NOTES.md` trimmed: entries from 2026-09-26 and earlier moved to `DEPLOY_HISTORY.md` (not imported).
  Root `AGENTS.md` written for Codex/opencode.
- **Fact records:** `src/boards/facts/` (`sources.json` + `pharm`, `medcx`, `anes`, `perio`, `endo`; schema in its
  README), 152 facts with 266 verbatim quotes confirmed in their sources by `tools/boards/check-quotes.mjs`. Not yet
  quoted: the AHA 2021 statement (ahajournals blocks scripts; 10 cites). Errata: LA-11 (phentolamine age), FM-4
  (Miller grade 2, marked partial). New: EM-1 to EM-3 (EpiPen, nitroglycerin, naloxone labels).
- **Scripts:** `tools/boards/check-quotes.mjs` (fetch, cache, verify quotes; `--grep`/`--propose` to add new ones),
  `tools/boards/lint-items.mjs` (PLAN_V2 item 9 + BUILD_SPEC 4.7 checks, fact schema), `tools/boards/bench.mjs`.
- **Benchmark:** `docs/boards/bench/REPORT.md`. Sonnet subagent checker caught 19/20 planted defects (code checks got
  the 20th), 0 false alarms; my first-pass item quality was 55-70%; 9 real defects found, 8 fixed. Sam said **go** on 2026-10-11.

## Session 2 (done 2026-10-11)

- Sam said **go**. Repaired bench items re-checked twice (two passes each, `bench/REPORT.md`): 8 verified;
  `b-pharm-0003` fixed a third time but not counted (failed two rounds); `b-medcx-0008` open (archived NIDCR source).
- Lint: `stem_names` (BP-3 ADA, CH-2 NIDCR, AB-3/AB-5 ADA) and the hedged-key warning.
- **33 new facts, 185 in all, 338 quotes confirmed**, from 27 new open sources: perio therapy (EFP S3 2020),
  abscess / necrotizing disease / endo-perio lesions and drug-influenced enlargement (2017 World Workshop papers,
  mirrored at umw.edu.pl), perio-systemic; emergencies (ADA, Red Cross CPR, CDC stroke and seizure, albuterol,
  diphenhydramine, NHLBI); hepatitis, HIV, TB, cardiac devices; tobacco cessation, methamphetamine, xerostomia,
  stewardship, CYP3A interactions (FDA table).

## Session 3 (done 2026-10-13)

- **132 new facts, 317 in all, 1,076 cites (1,063 exact, 0 missing)**, from 67 new open sources: asthma and COPD
  (RES), syncope (SYN), kidney disease (CKD), liver disease (LIV), inherited bleeding disorders (BLD), thyroid and
  adrenal (END), sickle cell (SCD), transplant (TX), opioids and opioid use disorder (OPI), periodontal prognosis (PR),
  osteoradionecrosis (ORN-4 to 9), chemotherapy thresholds from current sources (CH-5 to 14, AAPD 2022 and NCI).
  Pipeline: a drafter per topic group, an independent verifier per group (40 records rewritten, none dropped), then a
  third check of every rewrite (9 more fixes: missing supporting quotes, two dropped qualifiers, `stem_names` on
  SYN-9 and END-2). Weak sources the verifiers flagged are named in each record's `conditions`.
- **int-build done:** `tools/build-boards.js`, the `src/boards/` skeleton (five modes, minimal MCQ card), the lint
  refactor into `tools/boards/lint-core.cjs`, CI wiring; three independent reviews (spec, robustness, integration),
  8 findings fixed. Build `--check`, syntax and the full smoke test pass locally. `--unit <id>` now validates a unit
  folder that isn't in `UNITS` yet (writes nothing).
- **Bench:** `b-medcx-0009` verified (two passes). `b-medcx-0008` rewritten to key the AAPD 2022 counts for a
  15-year-old (the archived NIDCR guide is gone from it), repaired once more after recheck 4 and passed both recheck-5 passes. **All 20 bench items are
  now verified** (`bench/REPORT.md`).
- **Codex connected** (DECISIONS 2026-10-13). First brief: `docs/boards/tasks/T-01.md` (medcx notes + blueprint).
- **Lesson:** two reviewer agents deleted the whole scratchpad while "cleaning up" and took unverified drafts with
  them (rebuilt by replaying the drafters' commands). Every agent prompt now names its own scratch subfolder and forbids
  touching anything else.

## Session 4 (done 2026-10-13)

- **T-01 reviewed** (Codex PR #78, medcx notes + blueprint). Every cited sentence of Core (3,356 words) and Deep
  (6,834) was read against its fact: no wrong facts. Fixed on `claude/eloquent-cerf-7v4iqg` (PR into
  `claude/boards-hub`, which carries Codex's commit too, so merging it also lands #78): about 25 author-facing
  phrases ("the fact record says", "not verified") rewritten for students; missing `stem_names` (WFH, Endocrine
  Society, NIDCR/AAPD, BTS); 5 near-verbatim phrases; three claims pulled back inside their facts (prilocaine
  "relatively" contraindicated, the HIV lab values and unit, no "do not restrain" in seizure first aid). Blueprint:
  section quotas didn't match concept siblings in 10 of 14 sections; one case used the ADA table's self-contradicting
  diastolic range; one keyed pediatric AAPD counts for a 59-year-old. All fixed; still 60 items, 30 in 8 cases.
- **Briefs out:** T-02 pharm notes + blueprint (with the T-01 lessons and two check scripts as acceptance), T-03
  perio notes + blueprint (**blocked on `facts-perio`**), T-04 `int-cards`, T-05 `int-plan`. T-02, T-04 and T-05
  can run in parallel.
- **Fact gaps found:** seizure first aid has no "do not restrain / nothing in the mouth" fact (EM-7 is CDC's short
  list); pharm has only PK-1/PK-2 for pharmacokinetics; perio lacks the healthy periodontium, biofilm and calculus,
  radiographs, surgery, local delivery and host modulation. Codex's T-01 fact problems (BP-2 crisis numbers, HIV-2
  units, IE-5 doses, DM-6, PG-2, ORN-3) are all already in those facts' `conditions`; nothing to change.

## Session 5 (done 2026-10-13, #82)

- **`facts-perio` done (step 2):** 15 new perio facts (`BF-1`-`BF-5`, `RAD-1`-`RAD-2`, `PT-8`-`PT-11`, `SX-1`-`SX-2`,
  `LD-1`-`LD-2`), plus `EM-11` (CDC seizure "what to avoid") and `PK-3`-`PK-6` (half-life, bioavailability and first
  pass, protein binding, liver/kidney and the lidocaine label). 337 facts, 1,179 cites (0 missing). 6 new sources (Arestin and
  PerioChip labels, ADA/FDA 2012 radiograph guide, 2025 J Clin Periodontol imaging review, 2024 calculus review, OpenStax
  *Pharmacology* 2.2). Pipeline: drafted by Claude; an independent verifier (5 pass, 15 fixed: dropped qualifiers,
  causal links no source states, missing pregnancy/abscess/kidney warnings); a third check of the rewrites (14 pass, 6
  fixed: BF-2 menstrual-cycle caution, BF-4/BF-5 wording, RAD-2 leaned on one study's table cell, LD-2 abscess
  caution, PK-5 "some drugs"); quote check 105/105 exact on the new records. Weaknesses are in each record's
  `conditions`.
- **Gaps left (no open source good enough):** probing technique and the CAL arithmetic (CAL from probing depth and
  recession; NCBI Bookshelf/PMC copies block scripts), peri-implant treatment (the EFP 2023 peri-implant S3 guideline
  is not open on Europe PMC). Listed in T-03.
- **Quote check fix:** fda.gov now answers Node's fetch with HTTP 401 (it serves curl), and the headless-browser
  fallback dropped the FDA CYP table, so `PK-1`/`PK-2` showed 9 missing quotes. `check-quotes.mjs` now retries with
  `curl` before the browser; both FDA sources read fine again.
- **T-03 unblocked.** Follow-ups: when reviewing T-02, check the notes use `PK-3`-`PK-6` (they arrived after the brief);
  the medcx notes' seizure paragraph can now cite `EM-11` (T-01 had to drop "do not restrain").
- **Codex at the end of Session 5:** T-02 pharm notes = draft #83, T-04 cards = draft #81, T-05 readiness/plan =
  draft #80 (all into `claude/boards-hub`, none reviewed or merged). T-03 perio notes sent to Codex 2026-10-13 (expect
  a draft PR from `codex/boards-perio-t03`). #80 and #81 both regenerate `hubs/boards/index.html`: merge one, then
  have Codex rebase the other and rerun `node tools/build-boards.js` instead of resolving that file by hand.

## Session 6 (done 2026-10-13)

- **Reviews, no merges** (fix prompts for Codex, verbatim, in `reviews/session-6.md`; check the revised PRs against
  them). All three PRs were branched before #82/#86 and are behind `claude/boards-hub`; merged together with it they
  build, pass `--check`, `syntax.js`, the plan tests and the full `smoke.js`. The only conflict is the generated page.
  - **#83 (T-02 pharm):** scripted acceptance passes and no fact is wrong, but ~10 author-facing sentences, 13
    claims pushed past their facts (END-11 "routine dental care" instead of procedures under local anesthesia, AC-4
    implying antiplatelets may be stopped, "weak / very low quality" attached to the wrong END advice, CDC on
    benzodiazepines inverted, a dropped "probably", "meth mouth" discouraged...), no PK-3-PK-6 yet, and Deep gaps
    (codeine/tramadol in children, AB-5 doses, SSRIs vs epinephrine). Blueprint: a duplicated PG-7 concept, no PK,
    MME or codeine-in-children concepts, and 5 of 7 cases with a problem (an allergy that rules out the AB-3 key, a
    pregnant patient whose allergy key rests on facts we don't have, a dose-ceiling item at 26 weeks, a dry-mouth
    item with no dry-mouth finding, two same-concept items that give each other away).
  - **#81 (T-04 cards):** Playwright walk-through (desktop and 390 px phone, fixture build). Works: reshuffle with
    authored-index recording, "Recorded" only until Rounds, resume at item 3, one event per item, Cover options.
    Bugs: Practice jumps into Cases on a case item and then can't get back; New only skips the next item; Missed is
    read-only; a done case can't be redone and a first attempt skips items answered elsewhere; on phones the open
    chart pushes question 1 to ~1,300 px down.
  - **#80 (T-05 plan):** 10 tests pass, core pure, CI step added. Logic fixes: retirement skips the 120-day review;
    new case items are planned piecemeal; the monthly sample only fires on the 1st; band "Started" with nothing seen;
    ability replays only the latest try; same-day plans can differ (async class stats).
  - **Merge order:** #80, then #81 (Codex merges `claude/boards-hub` and reruns the build instead of resolving the
    page). #83 and #87 touch only their unit folders and can merge any time after their fixes. Each only after its
    fix round.
- **#87 (T-03 perio, arrived during the session):** reviewed the same way (`tools/boards/notes-sheet.js`). Scripted
  checks pass and the notes keep their qualifiers, but one statement is wrong (Cairo recession types "do not predict
  root coverage"), ~15 author-facing lines, and overlapping concepts (three on PH-5). Cases: two outlines where an
  item keyed on access flap or one furcation technique conflicts with EFP's regeneration rule for mandibular molars
  with Class II furcations (SX-1/SX-2/PR-6), an abscess and necrotizing disease in one box, a gingivitis case keyed on
  the periodontitis steps, a missing enlargement finding. Fix prompt in `reviews/session-6.md`. Branched from current
  `claude/boards-hub`; touches only `src/boards/units/perio/`, so it merges any time after its fixes.
- **T-06 brief written** (`tasks/T-06.md`): the 60 medcx items from the merged blueprint, cases first, ids
  `b-medcx-0101`-`0160` (0001-0009 are the benchmark's), `checked: null`, a count-check script for quotas, siblings,
  case order, extra refs and key spread.
- **Fact and spec notes:** the medcx blueprint's `warfarin-simple-extraction` cites `AC-2` (partial: the 2-3 range is
  verified, INR-check timing is not; T-06 says so). `PG-5`'s nitrous oxide advice still has no quote (Codex flagged
  it; add one). `DM-7` now lists `perio` in its `units` (T-03 assigns it to perio-systemic; done in Session 6). A
  mucogingival fact on Cairo types and expected root coverage (open source) would let the notes say what #87 had to
  delete. If #80's fix keeps `likely` averaged over practiced items, update BUILD_SPEC 6.4 to say so.

## Session 7 (done 2026-10-14)

- **Re-reviews** (verdicts and fix prompts, verbatim, in `reviews/session-7.md`):
  - **#83 (T-02 pharm): ready to merge.** Every Session 6 point done, acceptance passes, the new PK paragraphs stay
    inside PK-3 to PK-6. Two leftovers for Claude after merge: Deep's methamphetamine line still lacks "rampant caries,
    often called meth mouth"; the c-pharm-0005 TX-6 note goes into the T-07 brief (the blueprint has no note field).
  - **#80 (T-05):** all 7 points done, 12 tests pass; one new bug, reproduced: a stale `finalReview` mark (left after
    a missed final review) retires the item the moment it climbs back to the last step. One small fix.
  - **#81 (T-04):** all 6 points done; Codex's walk-through 10/10, plus Claude's phone check of question 2 (chart
    collapsed, summary shows the patient). One small fix: Practice and Missed share `bankAt`.
  - **#87 (T-03):** all points done; new giveaway in c-perio-0005's box ("After regenerative surgery") and one
    subjectless Deep sentence. One small fix.
- **#91 (T-06, 60 medcx items), stage 4a done:** code checks pass; checker = fresh Sonnet agent per batch of 10, two
  passes on all six batches (`verify/medcx-r1/`), union of flags, every medium/high flag adjudicated. 16 clean, 44 to
  fix, 7 with a high flag (two defensible keys on 0124, box states the key on 0140/0159/0124, an anaphylaxis box with
  an "elective care" stem on 0120, 0132 in BP-3's forbidden diastolic band, 0144 hinging on 70 vs 72 mg/dL). Main
  pattern: throwaway distractors in ~30 items (T-06 rule 6). Fix prompt sent via Sam. **Budget note:** the 12 agents
  hit the account's session limit right after writing their files; 2 passes x 60 items is about the most one session
  can run.
- **PG-5:** nitrous oxide quote added (ADA, exact), conditions updated.
- **Merged 2026-10-14:** #80 (before its stale-mark fix; the fix goes in a follow-up PR) and #83 (Deep "meth mouth"
  leftover fixed on the Session 7 branch).
- **#94-#106** are Codex tasks Sam asked for, reviewed in Session 7b (below), not here.

## Session 8: merge what's ready, stage 4b

1. The #80 follow-up PR (stale `finalReview` fix), revised #81 and #87: check only the fix in `reviews/session-7.md`;
   merge #80's fix, then #81 (rebuild the page), then #87.
2. Revised #91: rerun lint/build/count check, then **stage 4b**: two fresh checker passes on every changed item only
   (`bench.mjs render --ids <changed>`; batches of ~10). Items clean in 4a and unchanged are done. Then T-06 can merge.
3. Briefs: T-07 `items-pharm` (after #83; add the c-pharm-0005 TX-6 note), `int-notes-home` (after #80 and #81).
   `int-mock` may already be #102: check before writing it.

## Session 7b (2026-10-14, parallel Claude session; details in `reviews/session-7b.md`)

- Sam asked for #94-#106 (Codex prompts from this session), so step 4's "ask Sam" is answered: review them.
- Scripted checks on every branch; walk-throughs for #81 (10/10) and #102 (pass, desktop and phone); reads of #97,
  #99, #94. #95, #100, #101 fail `--check` (generated bundles not committed; rebuild only).
- **#80 was merged by this session** (39db637) before it saw Session 7's stale-`finalReview` bug. Follow-up prompt
  in `session-7b.md`; don't revert. Merges now need Sam's OK per PR (auto-mode flagged the merge).
- #97: renumber to v35 (main has v34); `upsert_srs` drops same-day changes (`>` should be `>=`); cap game-save slots.
- #99: bench catch rate counts any flag as a catch; must count the planted defect. #94: drop the inline-citation flag
  (spec puts cites in `refs`), stop truncating facts, print each fact once.
- Not yet read: #98 and #102's code; facts PRs #103, #104, #106 (step 4 applies).

## Release 1

R1a, R1b, R1c as in `BUILD_SPEC.md` 8.2, with the `PLAN_V2.md` changes (local-first storage with server backup,
review page for Sam, risk-tiered checking, item provenance). Before shipping each drop: About page entry, dashboard
card (`exams: []` plus the "~Aug 2028" note, no auto-archive), DEPLOY_NOTES line, PR description in student-facing
words, CI green, then PR #70 out of draft for Sam to merge.

## Still open (ask Sam when it matters, don't block on it)

- UAB course calendar from D2 spring to D4 (unit order, cram windows).
- A D4 or faculty member willing to look at high-risk questions.
- Names: "Chairside" and "Boards Hub: INBDE" are the working names.
