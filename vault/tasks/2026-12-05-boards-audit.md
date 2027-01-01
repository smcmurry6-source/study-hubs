---
type: task
status: in-progress
hub: boards
created: 2026-12-05
requested-by: Sam
due:
waiting-on:
agent: Claude Code
pr:
---

# The boards audit of 2026-12-05: plan, progress, the INBDE's scope, and a launch after Review of Systems

## Goal

Sam, 2026-12-05: "audit the boards plan, progress, and long term outlook for the overall hub ecosystem. Make sure it is
accurate and focused to the scope and quality of the indbe. propose any changes needed. i was thinking of trying to make it
live after review of systems", and, in a later message, the ADA's Oral Health Topics "for context and potential content".
This note keeps the findings and proposals so they don't live only in that chat. Nothing here is decided: each box is a
proposal Sam can approve, change or drop.

## Context

- [The boards hub note](../hubs/boards.md), [the move onto the engine](done/2026-11-22-boards-onto-the-engine.md), and on
  `claude/boards-hub`: `docs/boards/NEXT.md`, `DECISIONS.md`, `PLAN_V2.md`, `ENGINE_PLAN.md`, `BUILD_SPEC.md` (sections
  3, 4, 7 and 8) and `research/inbde.md` (the INBDE's format, weights and units, from JCNDE's own documents).
- The Drive folder "Boards" holds JCNDE's documents (candidate guide, Domain of Dentistry, test specifications, item
  development guide and appendices, acronyms, sample questions), all added 2026-10-26 and already cited by
  `research/inbde.md`. No newer boards file was found there on 2026-12-05. UAB's 2026-27 academic calendar is in a
  classmate's shared Drive folder.
- The ADA's Oral Health Topics index (https://www.ada.org/resources/ada-library/oral-health-topics, read 2026-12-05):
  59 topics.
- [The whole-site evaluation](2026-11-27-site-evaluation.md) and [the plan for years](2026-11-22-sustainable-for-years.md),
  for the ecosystem findings.

## Where it stands (2026-12-05)

- **The engine side is mostly done.** T-07 (the converter, on the branch), T-08, T-09, T-10, T-11 and T-13 (on `main`).
  Not started: T-12 (spaced review settings, Today's 12, readiness), T-14 (mock case blocks), T-15 (art and wiring),
  T-16 and T-17 (Chairside). `claude/boards-hub` last brought `main` in on 2026-11-20 (#509), so T-08's boards side and the
  inbox's boards lines are still waiting.
- **The content side has not moved since 2026-10-14.** On the branch: no question is published (`questions.json` is
  empty; pharm and medcx show as coming), Core and Deep dive notes for pharm and medcx (about 20,600 words), and 337 fact
  records from 153 sources. Waiting in PRs, every one last touched 2026-10-14: 60 medcx draft items (#91: the checker
  found 44 to fix, 7 with a high flag; fixes pushed, stage 4b never run), perio notes and blueprint (#87, one small fix),
  endo, anesthesia and gap facts (#103, #104, #106), and the tooling (#94, #98, #99, #110, #111). The 20 benchmark items
  in `docs/boards/bench/` are verified but not in any unit.
- **The schedule has slipped a release.** `BUILD_SPEC.md` 8.2 put R1a (the hub and medcx) in November 2026 and R1c
  (Chairside) in December to January. November's boards work went into the engine, which was the right order, but it
  means the first question is still to be published with about 20 months to the exam.
- **The plan's division of labor never ran past its first two days.** `PLAN_V2.md` has Codex drafting, a non-Anthropic
  checker on OpenRouter and Sam dispatching tasks. Codex's PRs all date from 2026-10-13/14, no OpenRouter key was ever
  set, and every brief since has been built by a Claude Code session.

## Findings

### A. Accuracy

1. **UAB's INBDE window is August to mid-October, not "about August".** The 2026-27 academic calendar: "Monday, August
   3 – Sunday, October 11: D4 take INBDE within this timeframe." Sam's class is D2 this year, so its window is most likely
   August to October 2028 (the 2028-29 calendar isn't out). The hub note, `docs/boards/DECISIONS.md`, the storage plan
   (the inbox's "Boards' page coming down") and `config.EXAM_NOTE` ("INBDE ~Aug 2028") all say about August, so the page
   would come down two months early on that reading.
2. **ADEX lingers after "INBDE only"** (2026-11-26): PR #70's title ("INBDE + ADEX"), the Goal of
   [the engine task](done/2026-11-22-boards-onto-the-engine.md), the fact records' `exam: ["inbde", "adex"]` and #91's items'
   `exam` field.
3. **The site's question-format rules clash with the INBDE's format.** The 2026 candidate guide (p. 12): every INBDE item
   is multiple choice with three to five options and one correct or best answer, in four styles: completion, direct
   question, negatively worded (EXCEPT, LEAST, NOT) and patient box. Sam's site-wide rules
   ([two-statement-and-true-false](../rules/two-statement-and-true-false.md), [numbered-statements](../rules/numbered-statements.md),
   [which-statement-questions](../rules/which-statement-questions.md)) need, on a hub with course groups, at least 3
   two-statement, 5 true/false, 2 numbered-statement and one of each "which statement" item **per group**
   (`FORMAT_MIN`, `WHICH_MIN` in `tools/ci/smoke.js`). True/false has two options, which the INBDE never uses, and
   `BUILD_SPEC.md` 4.1 rules out two-statement items. The day medcx is published, CI fails boards unless it writes items
   in formats the exam doesn't use. Review of Systems kept the formats ("Mostly board-style", Sam, 2026-11-19), so this is
   Sam's call. A "which statement is true" item is an ordinary four-option item and fits the INBDE as it is.
4. **No reasoning-level items yet.** #91's 60 items are tagged 5 recall, 55 application and **0 reasoning** (cognitive
   level 3, IDG p. 28). Since the stricter standard of June 2024, 7.2% of first-time takers from accredited schools failed
   in 2025 (0.4% in 2023), and the check-ins on past hubs keep saying "the exam asked different things" or "the hub was
   easier" ([site evaluation](2026-11-27-site-evaluation.md), section 3). The blueprints set no share of level-3 items.
5. **Guideline versions:** the INBDE keys follow JCNDE's "Recent and Forthcoming Updates" list (2017 AAP/EFP perio
   classification, 2017 AHA blood pressure, 2021 AHA prophylaxis, 2020 ASA status, 2020 IADT trauma, cigarettes per day, no
   film processing). Newer guidelines than the list names exist for some (the 2025 AHA/ACC blood pressure guideline, which
   the facts already cite), and many ADA topic pages are dated 2021 to 2023. The verifier already checks older and newer
   versions; the list is the tie-breaker, and it should be read again before each release (`research/inbde.md` 1.8).
6. **No real images yet.** Items that ask you to read a diagnostic result should use a real clinical image (IDG p. 20).
   `PLAN_V2.md` approved openly licensed radiographs, photos and histology with a license record per image, but none has
   been sourced and the record's format isn't written. Radiology (U6) and oral pathology (U5), 12% of the bank, can't be
   done without it.

### B. Scope and order

7. **Practice and Profession comes last though it is 21.8% of the exam.** Behavioral science, ethics and practice
   management (U18) and research, biostatistics and community health (U19) are R6 (February to April 2028), infection
   control (U17) R3. FK9 and FK10 together are 20.4% of items. These units need no clinic experience, change slowly, have
   open primary sources (the ADA Code, CDC, OSHA) and are where a D2 can bank points early. Move them up.
8. Foundation knowledge (U1-U4) in R5 (November 2027 to January 2028) holds up: the INBDE asks it inside clinical items, and
   the bank rule (at least half of each clinical unit's items with a primary FK1-FK7) carries it meanwhile.
9. **The release dates in `BUILD_SPEC.md` 8.2 and 8.3 are stale.** Re-based on the window: every unit published by about
   May 2028 (the end of D3), the full-length exam blocks and the final quota balancing by June, a summer of review.
10. **The pace that needs:** 1,140 items and 17 units in about 18 months is about one unit (60 items, about 1M tokens) a
    month, steady. Nothing else in the plan is as close to the critical path.

### C. The pipeline

11. Either restart the plan's split (Codex drafting, an OpenRouter checker) or make the Claude-only mode of `NEXT.md` the
    standing one: fresh-context checker agents, two passes on high-risk items, and the 10-item spot check for Sam on each
    unit from the review sheets (#94). Recommended: Claude-only, written into `PLAN_V2.md`, with a non-Anthropic checker
    added if a key ever arrives.
12. Finish the October PRs as `ENGINE_PLAN.md` section 6 says, content first.

### D. The ADA's Oral Health Topics

13. **The 59 topics as a coverage list.** 19 are already fact sources (antibiotic prophylaxis, hypertension,
    anticoagulants, diabetes, pregnancy, medical emergencies, hepatitis, HIV, tuberculosis, tobacco, methamphetamine,
    cannabis, xerostomia, antibiotic stewardship, periodontitis, oral-systemic health, cardiac devices, cancer therapies,
    oral analgesics). The other 40, by unit (high yield first, patient-education pages last):

    | Unit | Topics |
    | --- | --- |
    | U9 operative, cariology, materials | Caries Risk Assessment and Management; Fluoride: Topical and Systemic Supplements; Dental Sealants; Silver Diamine Fluoride; Amalgam; Materials for Direct Restorations; Materials for Indirect Restorations; Dental Erosion; Dental Curing Lights; Whitening; Bisphenol A |
    | U17 infection control | Infection Control and Sterilization; Dental Unit Waterlines; Occupational Safety and Health Administration (OSHA); Amalgam Separators and Waste Best Management; Latex Allergy (also U16) |
    | U14 anesthesia | Anesthesia and Sedation; Nitrous Oxide (some facts already) |
    | U6 radiology | X-Rays/Radiographs |
    | U5 oral pathology and medicine | Cancer (Head and Neck); Sjögren Disease; Celiac Disease; Hypophosphatasia and X-Linked Hypophosphatemia; Genetics and Oral Health; Salivary Diagnostics; Oral Piercing/Jewelry |
    | U16 medcx, U15 pharm, U13 OMS | Oncology Agents and MRONJ; Osteoporosis Medications and MRONJ (MRONJ has facts from other sources); Sleep Apnea (Obstructive); Aging and Dental Health |
    | U10 prosthodontics | Denture Care and Maintenance (and Materials for Indirect Restorations) |
    | U12 pediatrics | Athletic Mouth Protectors (with fluoride, sealants and SDF above) |
    | U2 nutrition, U19 community health | Nutrition and Oral Health; community water fluoridation (in the fluoride page) |
    | U18 profession | Forensic Dentistry and Anthropology |
    | Prevention items (CC52), a few each | Home Oral Care; Toothbrushes; Toothpastes; Dental Floss/Interdental Cleaners; Mouthrinse (Mouthwash); Chewing Gum |

    How to use them: a topic page is the coverage map and an ADA source (the JCNDE is an ADA agency), but each key still
    traces to the primary guideline, label or position paper the page summarizes, under the version JCNDE's update list
    names (finding 5). Quotes stay short, as in the fact records today.

### E. The ecosystem, for a hub that runs to October 2028

14. **The database has room:** 273 MB of the free plan's 500 MB on 2026-12-02, with the packing that starts about
    2026-12-19 still to come, and boards bounded at about 40 MB by T-13. Fine.
15. **No backup** ([site evaluation](2026-11-27-site-evaluation.md), section 1): boards will hold two years of a class's
    progress. A scheduled dump and one practice restore before boards has real users.
16. **A student's progress hangs on one stored value** (`sh_visitor_id`). Safari deletes a site's storage after 7 days
    without a visit unless it's on the home screen (`PLAN_V2.md`), which on a two-year hub studied in bursts will happen.
    T-13 keeps the review schedule on the server, but only for the same id. A recovery code in Settings and
    `navigator.storage.persist()` (site evaluation, section 1).
17. **Say plainly what it is.** Not affiliated with or endorsed by the ADA or the JCNDE; INBDE is their registered
    trademark; the questions and notes are original, written with AI from public sources and checked, not official
    (site evaluation, section 7). On the About page and the hub's Home.
18. **A handover page** (site evaluation, section 7): boards will outlast the courses that fund Sam's attention now.

## The first proposal (superseded: Sam chose one launch with all 19 units and Chairside, below)

**A first release with one unit, live before spring term starts (Mon Jan 4, 2027),** earlier in the break if the art and
the checking go quickly. In order:

1. Merge `main` into `claude/boards-hub` (T-08's boards side, the inbox's T-09, T-10 and T-13 lines, `NEXT.md`).
2. medcx: rewrite some of #91's items to reasoning level, run stage 4b (two fresh checker passes on every changed item),
   merge, set `checked`; move the verified benchmark items into their units with new ids if they still pass the lint.
   That publishes about 60 to 70 questions and 8 case sets, with the pharm and medcx notes.
3. The format rule decision (finding 3), and its exemption or items, so CI passes with medcx published.
4. T-15, trimmed: the art (shown to Sam), `hubs.js` (`"exams": []` and the note), `sw.js`, the ranks' names, `review/`,
   the About page with the disclaimer (finding 17).
5. Then pharm's items (T-18) and perio (#87, then its items) in the weeks after, a unit a month from there.

Not at launch: T-12 (the engine's 1/2/4/7-day review works until it lands; aim for February), T-14 (once three units are
published), Chairside T-16 and T-17 (after three units: the arcades took about 1% of study minutes on past hubs, so the
bank and notes come first, as `BUILD_SPEC.md` 8.2 already ordered).

## Sam's answers (2026-12-05)

**"merge, launch all at once. yes to all other recomendations"**, then, the same afternoon, **"merge, and push the boards
work to a second branch. launch all 19 at once with chairside"** ([decisions](../decisions.md)). So:

1. **One launch, everything in it:** the hub goes live once, with **all 19 units** (each with its notes and its
   questions and cases at `BUILD_SPEC.md` 3.1's size: about 1,200 questions, every one checked) **and Chairside** (T-16
   and T-17, with T-12's daily plan and readiness, which Chairside needs, and T-14's exam blocks). The first reading
   (medcx, pharm and perio first) lasted an afternoon. The launch is when the last of it passes its checks.
   **An estimate:** about 25M tokens of work (±30%; `BUILD_SPEC.md` 8.1: about 0.9M per 60 checked questions with their
   notes, facts research for the 14 units that have none, Chairside's two slices, T-12, T-14, T-15), about six to seven
   weeks of the whole weekly budget; with half of it, a launch around March 2027. **Withdrawn 2026-12-09:** the sessions
   measured on 2026-12-08 and 09 used far more of the usage limit than these counts predict (`BUILD_SPEC.md` 8.3 on the
   branch), so the date waits for anes part B, measured in 5-hour windows under the new session rules (the log, 2026-12-09).
2. **Formats:** INBDE formats only. `core.json`'s `"itemStyle": "inbde"` (on `main` from this note's second PR) skips the
   special-format minimums and fails true/false, two-statement, numbered-statement and "which is false" items.
3. **Exam window:** "INBDE · Aug–Oct 2028 (expected)", and the page stays up through October 2028.
4. **Order:** no longer matters to students (everything launches together). Build what has facts first.
5. **Pipeline:** Claude-only is the standing mode: fresh-context checker agents (two passes on high-risk items), code
   checks first, Sam's 10-item spot check per unit (190 items in all).
6. **Chairside:** at launch (above).
7. **Spring courses:** no longer needed (it set the release order, and there is one release).

And the other proposals: at least 20% of each unit's items at cognitive level 3 (reasoning) and at most 20% at level 1
(the project's target; JCNDE publishes no shares), an image license record and the first openly licensed images before
opath and rad are written, the ADA topics map, a database backup, a recovery code, the not-affiliated line and a
handover page.

## The launch: all 19 units and Chairside at once (each step one PR or more)

**2026-12-23: Deep Pocket replaces Chairside, and the launch waits for it** (Sam: "Boards hub should launch with the game"):
[the plan](../../docs/boards/game/BUILD.md). Its DP-22 is the launch, with steps 9 to 12 below.

1. [x] Sam's answers recorded, and the `"itemStyle": "inbde"` check on `main` (this note's second PR).
2. [x] `main` into `claude/boards-hub`, with the boards side (#618): T-08's levels and `"hy": false`, T-09's `home.when` out,
   `"itemStyle": "inbde"` and the new exam note in the converter, `docs/boards/` brought up to date (`DECISIONS.md`,
   `NEXT.md`, `PLAN_V2.md`'s pipeline, `BUILD_SPEC.md` 4.3's level shares and 8.3's single launch, the briefs T-08 to
   T-11 and T-13 marked done, briefs T-18 to T-21), the ADA topics map in `docs/boards/research/`, and PR #70's title
   without ADEX.
3. [x] The October PRs finished as `ENGINE_PLAN.md` section 6 says: #87 (perio notes, its one fix), #103, #104 and #106
   (quote check and a verifier pass), #110, #111, #94, #98 and #99; #95 and #101 come in with T-16. (#620, the tooling, and
   #621, the content, both merged into `claude/boards-hub` 2026-12-06; of #621's 142 fact records 87 verified, 5 partial and
   50 not yet, whose sources block scripts: [the inbox](inbox.md). #627, fact check round 2 from Sam's PDFs, merged
   2026-12-08: of those, 43 verified, 6 partial, 3 still waiting for a source.)
4. [x] medcx (#91, T-20): reasoning-level rewrites to the shares above, the leftover `exam` fields out, stage 4b (two
   fresh checker passes on every changed item), `checked` set. The 20 verified benchmark items move into their units with
   their ids (T-06 reserved them); their case `c-perio-0001` becomes `c-perio-0010`, since #87's blueprint uses `0001`.
   (#622, merged into `claude/boards-hub` 2026-12-06: medcx taught with 55 checked items and 8 cases, 20% at level 3;
   12 items dropped in stage 4b and their ids retired, their concepts left for T-21. `b-perio-0001` to `0003`,
   `b-medcx-0006` and `0007` and `c-perio-0010` go in with T-19; the pharm and the other units' bench items with theirs.)
5. [x] pharm items (T-18) and perio items (T-19): 60 each, through stages 3 to 5 and 4b. (Pharm: #624, merged
   2026-12-06, 60 checked items and 7 cases, pharm taught. Perio: #629, merged 2026-12-08, 58 checked items (55 new and
   the bench's `b-perio-0001` to `0003`) and 10 cases, `c-perio-0010` with `b-medcx-0006` and `0007` in it, levels
   0/39/19; five items dropped in stage 4b, their ids retired. Step 6 covers the remaining work from this review.)
6. [ ] The other 16 units, each end to end (T-21: facts, notes, blueprint, items, checks), and medcx, pharm and perio
   topped up to 84 with sibling items. T-22 supplied the image records and starter images for opath and rad.
   - [x] U8 Endodontics Part B (2026-12-22). All 72 checked, 36 across eight cases.
   - [x] U14 Anesthesia Part B (2026-12-22). All 36 checked, 13 across three cases.
   - [x] U18 Professionalism Part B (2026-12-22). All 72 checked, 22 across five cases.
     See the [handoff](../../docs/boards/NEXT.md) for the ten-question samples and annual source checks.
   - [x] U5 oral pathology and oral medicine Part A (2026-12-22, #677). Twelve sections, 201 facts and an 87-question plan.
   - [x] U5 Part B (2026-12-22). All 87 checked, 42 across ten cases.
   - [ ] U5 source review. Add records for the lines the [handoff](../../docs/boards/NEXT.md) lists as general teaching.
   - [x] U12 pediatric dentistry Part A on the Boards branch (2026-12-15). Ten sections and a 60-question plan.
   - [x] U12 Part B. All 60 questions checked, including 24 in six cases (2026-12-15).
   - [ ] U12. Recheck the shared sources online.
   - [x] U2 physiology Part A (2026-12-18). Nine sections, 83 new and 12 shared facts, 36 planned questions.
   - [x] U2 Part B (2026-12-18). Independently checked all 25 standalone questions and 11 in three cases.
   - [ ] U2. Recheck 74 citations in 12 shared records online. The 19 endpoints were unreachable in both parts.
     See the [Boards handoff](../../docs/boards/NEXT.md) for scope and unsupported topics.
   - [x] U3 microbiology and immunology Part A (2026-12-18). Ten sections, 109 facts and a 60-question blueprint.
   - [x] U3 Part B (2026-12-18). Independently checked 42 standalones and 18 questions in five cases.
     See the [Boards handoff](../../docs/boards/NEXT.md) for source limits.
   - [x] U4 general and systemic pathology Part A (2026-12-19). Seven sections, 81 verified facts and a 36-question blueprint.
   - [x] U4 Part B (2026-12-19). Verified 25 standalone questions and 11 in three cases. See the [handoff](../../docs/boards/NEXT.md).
   - [x] U6 oral radiology Part A (2026-12-19). Ten sections, 83 new facts, five additional licensed images and a 60-question plan.
   - [x] U6 Part B. All 60 questions checked, 30 in seven cases (2026-12-20).
   - [x] Medcx and pharm Part B expansions. Both have 84 checked questions.
   - [x] U7 Periodontics Part B (2026-12-21). All 84 checked, 42 across 12 cases.
   - [ ] U7 source review. Complete PT-4 on repeat instrumentation and MG-1 on CEJ visibility.
     Add a direct source for the crown margin explanation in 0179.
     See the [handoff](../../docs/boards/NEXT.md).
7. [x] The full-length simulation (2026-12-23, `widget/mock-exam.js`; `docs/boards/HISTORY.md`).
   - [x] Enabled T-12 in the converter and checked both T-14 block types on the rebuilt Boards hub (2026-12-14).
   - [x] T-14 timed exam blocks in the shared engine. The [engine task](done/2026-11-22-boards-onto-the-engine.md) tracks the rebuild.
   - [x] T-12 in the shared engine (spaced review, Today's 12, readiness). The converter step is on the
     [engine task](done/2026-11-22-boards-onto-the-engine.md).
8. [x] Chairside T-17 (full shift, protocols, attending, readiness windows, practice weeks and trophies).
   - [x] T-16 shift loop, #95 core and #101 art sources (2026-12-14). See the [hub note](../hubs/boards.md).
   - [x] Before launch, apply the pending arcade migration, check the new game id on a test session and verify the live answer keys.
   - [x] Keep the mixed-shift confidence check for protocols. A uniformly high-accuracy player can tie always-Sure.
   - ~~Measure the Chairside exit gate after four study weeks outside exam eves.~~ Dropped 2026-12-23: Deep Pocket replaced it.
   - [x] The question bank through QB-26: **2,495 questions then, 2,540 with the [launch gaps](../../docs/boards/bank/reports/launch-gaps.md), "about 2,500" to students**, and no person has read them ([handoff](../../docs/boards/bank/reports/QB-26.md)) ([the bank task](2026-12-29-boards-bank.md)). Sam, 2026-12-29: "I want to launch once
     like all the questions are ready".
9. Sam's spot check: **dropped** (Sam, 2026-12-30: "Drop it too"). No person reads the questions.
10. [ ] T-15, trimmed: the art (emblem, masthead, medals, tint; shown to Sam), `hubs.js` (`"exams": []` and the note),
    `sw.js` (with `facts.json`), `widget/ranks.js`'s names and medal, `review/`, `tools/publish-recap.js`, the budgets, Ask
    Timmy's exam note (the inbox line), the About page (the hub, its source chips, EXCEPT / NOT / LEAST, Deep Pocket, and
    the not-affiliated line), `DEPLOY_NOTES.md` and a changelog line.
11. [ ] The database backup (part E of the last list below), before the class's progress starts building up on boards.
12. [ ] PR #70 out of draft; Sam says "merge"; the hub is live.

## The last list before the launch (2027-01-01)

Sam: "Lets go ahead get everything sorted now before launch. Id rather not have to keep adding to or changing this hub much once
launched". **This is the one list**: it replaces steps 10 to 12 above and QB-27's wait for the launch. Details stay where they are
linked. One PR at a time into `claude/boards-hub`, top to bottom.

**A. The phone week: dropped** (Sam, 2027-01-01: "Im not doing phone week")
- [x] `main` brought into `claude/boards-hub`, so #70 no longer conflicts
- [x] BUG-210: a preview of a hub that isn't in `hubs.js` can't reach the live database
- [x] The phone week's link and a short how-to sent to Sam ([DP-21](../../docs/boards/verify/dp-21/README.md))

**B. What students would notice**
- [x] A photo or X-ray in a question opens large
- [x] The full-length exam: no cheers or scores between sections (QB-25 did most; today's XP and crowns are held now too)
- [x] The notes (the redesign did it): readable sources in place of "Sources: LSN-2, ...", and sub-headings smaller than their section's title
- [x] Crown Harbor: BUG-223 and 235 fixed, and 224 has a way out. BUG-230 and 233 are tests that stall now and then on a busy runner; nobody has seen either in the game

**C. The wiring** ([T-15](../../docs/boards/tasks/T-15.md), [DP-22](../../docs/boards/game/BUILD.md))
- [x] `hubs.js` (the hub in, its Coming soon card out), `sw.js` with `facts.json`, `widget/ranks.js`, `review/`, `tools/publish-recap.js`, budgets
- [x] Ask Timmy: the exam note and the hub's tests, within his prompt's limit
- [x] The About page: the hub, Crown Harbor, trophies, image credits, not affiliated, written with AI
- [x] The changelog's test-week lines replaced by one launch line; #70's description rewritten
- [x] Review of Systems' page down with the launch, its tests moved onto boards ([the inbox](inbox.md))

**D. The questions** ([QB-26's open list](../../docs/boards/bank/reports/QB-26.md#whats-open-and-who-has-it))
- [x] The 37 partly verified facts that questions cite: each read against every question that cites it (2027-01-01). Every answer rests on the
  part its source supports, or on another fact that is fully checked (`b-pros-0239` rests on `CDN-31`), so no question changed.
  `PT-4`'s quotes were already whole, `MG-1` has its quote on the CEJ, and `b-perio-0179` cites `TPR-16` for the crown margin line
- [x] Every quote checked against its source again (2027-01-01, `check-quotes.mjs`, 11,385 quotes): 11,051 exact, 32 loose or in a
  table, **none missing**. Each unit's online recheck notes in [NEXT](../../docs/boards/NEXT.md) are done
- [ ] 16 sources still refuse a script (302 quotes): seven AAE papers, AHA endocarditis 2021, AAP mucogingival 2018, EFP peri-implant
  2023, endodontic outcomes 2025, the Glossary of Prosthodontic Terms, Japan's thyroid storm guideline, two HHS pages and Statistics
  Canada. Most of their facts are marked verified from an earlier session, and 19 questions rest on them alone (`HPA-25` now also quotes the
  regulation). A person can save a PDF from a browser as `.cache/boards-sources/<source>.local.pdf` and run the check. Doesn't hold the launch
- [x] Questions tied to a date reworded so they last (2027-01-01, each passed a fresh read, `verify/launch-hipaa`): `b-prof-0120` and `b-prof-0190` now ask about HIPAA's 30-day extension, which
  both rules share, and not the first deadline, which changes on July 19, 2027. Every other dated question names its guideline or its dates
- [x] The gaps: one question for each of the 45 plain decisions that had none (Sam, 2027-01-01: "Go ahead and do the 45 questions";
  [report](../../docs/boards/bank/reports/launch-gaps.md)). More cases can wait for what students' answers show

**E. Safety**
- [x] Where it lives: a private folder in Sam's Google Drive (Sam, 2027-01-01). The tools are built and a full restore passes on
  made-up rows: [how](../how-to/back-up-the-database.md)
- [x] `migration_v113.sql` applied, with Sam's OK (2027-01-01; read-only functions)
- [ ] Sam turns the backup on (5 minutes, the how-to's steps) and the first copy is in the folder
- [ ] One practice restore of a real copy, on a computer of Sam's

**F. Launch day, in this order**
- [ ] Sam: the sound and music heard, if Sam wants to (the phone week is dropped)
- [x] #70 out of draft, green, and Sam says "merge" (2027-01-01: "Merge"; `main` at dc3e53d7, with the 216 Core recordings of #892)
- [x] The After merge run is green: the answer keys are loaded (2,540), Ask Timmy is deployed (version 96), the changelog line is logged, the post-release check found 276 of 276 files live and no page errors
- [x] The live site serves `widget/hub-art/place/crownharbor.js`, the same file as `main`
- [x] `migration_v112.sql`, with Sam's OK (2027-01-01: "Apply it"; all 11 functions match the file)
- [x] One test session on the live hub's game id (`deep-pocket`: started, finished and paid, in a transaction that was rolled back), and the admin page lists the hub

After launch: the recovery code (the site evaluation) and the yearly outline re-check ([how](../how-to/keep-the-inbde-hub-running.md)). The handover page is done (2027-01-01).

## Done when

- [x] Sam answers the questions below (2026-12-05; question 7 dropped with the single launch).
- [x] The exam window: `config.EXAM_NOTE`, the hub note, `DECISIONS.md` and the storage plan's page-down date say
      August to October 2028 (finding 1; #617, #618).
- [x] ADEX wording out of PR #70's title, the engine task's Goal and #91's items; the fact records' `exam` tags dropped as
      they're next edited (finding 2). (#618, and #622 for #91's items; #621 dropped the tags on the 142 records it checked.)
- [x] The format rule for boards decided and in `tools/ci/smoke.js` and the rule notes (finding 3; `"itemStyle": "inbde"`,
      2026-12-05).
- [ ] A share of reasoning-level items set in `BUILD_SPEC.md` 4.3 and the lint, and #91 meets it (finding 4). (Set in 4.3,
      #618; #91 meets it, #622: 11 of 55 at level 3, 6 at level 1; pharm too, #624: 15 and 6. Left: the lint doesn't check
      the shares yet; `tools/build-boards.js` prints each unit's `cog` tally.)
- [x] An image record format and the first openly licensed radiographs before opath and rad (finding 6, T-22).
- [x] `BUILD_SPEC.md` 8.3 rewritten for the single launch (findings 7-9; #618).
- [x] The pipeline decided and written into `PLAN_V2.md` and `NEXT.md` (finding 11; #618).
- [x] The ADA topics table in `docs/boards/research/` on the branch, each topic with its unit, CC and primary source to
      read (finding 13; #618).
- [x] The launch steps above, each in its own PR; the hub live with all 19 units and Deep Pocket.
- [ ] A backup before launch and a recovery code soon after (findings 15, 16): the site evaluation's boxes.
- [x] The not-affiliated line on the About page and the hub's Home (finding 17; done 2027-01-01), and a handover page (finding 18; 2027-01-01: [hand over the site](../how-to/hand-over-the-site.md), [accounts and keys](../reference/accounts-and-keys.md), [keep the INBDE Hub running](../how-to/keep-the-inbde-hub-running.md)).

## Questions for Sam (answered 2026-12-05, above)

1. **Launch:** a first release with medcx (about 60 to 70 checked questions, 8 cases) and the pharm and medcx notes,
   live before Jan 4, then a unit a month? Or wait for pharm and perio too (late January or February)?
2. **Formats:** boards uses only the INBDE's formats (three to five options, one best answer, "which statement is true"
   allowed) and CI exempts it from the true/false, two-statement and numbered-statement minimums? Or boards keeps them,
   as Review of Systems did?
3. **Exam window:** show "INBDE · Aug-Oct 2028 (expected)" and keep the page up through October 2028?
4. **Order:** bring infection control, ethics and practice management, and biostatistics and community health
   (U17-U19) forward to the spring and summer of 2027?
5. **Pipeline:** Claude-only as the standing mode, or is Codex coming back?
6. **Chairside:** after three units are published (about spring 2027), not at launch?
7. **Spring courses:** which courses does the class take from January? The unit order follows them where it can
   (`BUILD_SPEC.md` 10, question 1, still open).

## Log

- 2026-12-05: written from the audit Sam asked for (Claude Code). Read: the branch's plan, decisions, engine plan, build
  spec and INBDE research, every open boards PR, the tasks and inbox on `main`, the Drive "Boards" folder, UAB's 2026-27
  calendar, the candidate guide's item formats (p. 12) and the ADA's Oral Health Topics index.
- 2026-12-05: #616 merged. Sam: "merge, launch all at once. yes to all other recomendations". Answers and the launch
  steps above; `"itemStyle": "inbde"` in `tools/ci/smoke.js`, the rule notes, [decisions](../decisions.md) and the hub
  note (this note's second PR).
- 2026-12-05, later: Sam: "merge, and push the boards work to a second branch. launch all 19 at once with chairside".
  The launch above rewritten for one release with everything (same PR, before its merge).
- 2026-12-05: #617 merged; #618 (step 2) merged into `claude/boards-hub` under Sam's new standing OK ("Standing merge is
  good"); PR #70 renamed without ADEX. Left on this note: ADEX out of #91's items and the level shares met (T-20), the
  image record's first licensed images, steps 3-12.
- 2026-12-05/06: Sam, in an orchestrating Claude Code session: "Use this chat to launch boards sessions at opus 5.5 extra
  effort. Handle merging from here too", then "Keep all four running". Four sessions at once (the October content PRs, the
  October tooling PRs, T-20, T-18) share one 5-hour usage allowance and use it up in 20 to 30 minutes, then wait for the
  reset. #620 and #621 merged (step 3); T-20 (#622) and T-18 at work.
- 2026-12-06: #624 (T-18, pharm) and #622 (T-20, medcx; #91 closed as landed) merged into `claude/boards-hub`. Sam: "You can
  launch t-19" (perio items, at work), and saved the AAE, EFP and other source PDFs the fact check couldn't fetch to the Drive
  folder Boards › Hubs. While checking its drafts, T-20 served the boards page through `tools/preview/serve.js`. That page
  reached the live database once (the bug log, BUG-210).
- 2026-12-07/08: both boards sessions (T-19 and fact check round 2) stopped at the account's weekly limit at 04:55 UTC on
  Dec 7 and were woken when it reset, 06:00 UTC on Dec 8. #627 (fact check round 2) merged into `claude/boards-hub`; two
  records still wait for a source ([the inbox](inbox.md)). T-19 at work.
- 2026-12-08: #629 (T-19, perio) merged into `claude/boards-hub`: step 5 done. pharm, medcx and perio are taught, with
  175 checked questions in the hub (with `b-medcx-0006` and `0007`); no boards session is running.
- 2026-12-08: Sam, in a status session: "You can launch the next session from here and handle merging from here", then
  "You can start anes at extra high". T-21 part A for endo (#631: 27 facts, notes, a 72-item blueprint) and anes (#632: 22
  facts, notes, a 36-item blueprint) merged into `claude/boards-hub`. Endo's part B started at extra-high effort and stopped at
  the 5-hour limit three times by 2026-12-09 10:00 UTC (72 items drafted, two check rounds done).
- 2026-12-09: Sam: "Is the plan and these sessions token efficient?" No: writing was 10 to 20% of each session's usage, and
  re-reading and re-caching a 300,000-token context the rest; extra-high effort cost more with no better first check, and the
  orchestrating session added about a tenth (`BUILD_SPEC.md` 8.3 on the branch). Sam: "Make those changes": boards sessions run
  at default effort, one at a time, with a small main context (helper agents draft and fix), and merge their own PRs; `NEXT.md`
  was cut to a short handoff with `HISTORY.md` beside it (#633, into `claude/boards-hub`), and the March 2027 date is withdrawn
  until anes part B is measured. Next session: anes part B, once endo's part B has merged.

## Outcome
