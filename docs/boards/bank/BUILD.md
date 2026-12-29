# Building the question bank

## How a session runs

1. Use the [starter prompt](README.md) and [Boards instructions](../ANY_AGENT.md). Fetch `claude/boards-hub`.
   Look for an open PR, a handoff here and a [vault task](../../../vault/tasks/2026-12-29-boards-bank.md).
   Resume your own open batch. Leave another session's work alone. Start a fresh branch from the Boards tip for new work.
2. Take the first unticked brief whose inputs are ready. QB-01 can proceed during #776. If a decision, review or PR
   is pending, record the dependency and continue independent work. Respect [one Boards session at a time](../NEXT.md).
3. One session and PR per **batch**. For large briefs work one unit at a time. Start with its fact and blueprint pass,
   then take about ten items or one complete case per writing batch. Follow [REVIEW](REVIEW.md).
   Track batches in `reports/QB-NN.md`. Give each a stable suffix such as `QB-08-01`. Leave the parent open
   until every batch is accounted for. Never count a draft as checked.
4. Run the [checks and write-back](REVIEW.md#finish-a-batch). Tick completed work here in the same PR.
   Under the brief add a dated handoff with the report, counts and next step. Merge into `claude/boards-hub`
   once CI passes per the Boards rules. If unable to merge, leave the PR and its status. A later session resumes
   from the merged branch. Only Sam releases to `main`.

**Handoff format** (one row per batch in the report, including blocked batches)

| Batch and date | Base SHA and PR | Unit and reserved IDs | Added / changed / retired / pending | Review and checks | Next exact action or blocker |
|---|---|---|---|---|---|
| Example QB-08-01 | commit and link | pharm, IDs from registry | counts of each | verdict path and build bytes | next unfilled decision |

## Part 1 · Establish the numbers and protect existing work

- [x] **QB-00 · Plan and baseline.** [Comparison and allocations](COVERAGE.md) at `eacaec4`.
  *December 29, 2026.* The normal build passed. Including all drafts measured 1,558,221 bytes against
  1,500,000. [PR #776](https://github.com/smcmurry6-source/study-hubs/pull/776) was checking the drafts.
  **Start with QB-01**, even if that PR is still open.
- [x] **QB-01 · Make the count repeatable.** Add a read-only Node report under `tools/boards/` and tests.
  Read `src/boards/config.js`, unit sources and the checked build. Follow [the counting rules](COVERAGE.md).
  Show checked, pending and retired separately, cases, concepts by unit and globally, images, levels,
  all 56 CCs, primary and secondary coverage separately, FK totals and the 3 × 10 primary matrix.
  *Done when* the command, commit and output are in `reports/QB-01.md`. Test a shared case, an item image,
  a case image, a patient box alone, a duplicate ID, a missing case member and an unchecked item.
  Explain drift from the snapshot. Fail on double counting or mismatched checked IDs.
  *December 29, 2026.* [QB-01 report and tests](reports/QB-01.md) match the snapshot across 19 units.
  1,203 checked, 547 pending and 60 retired IDs. Next is QB-02. Check #776 first, then reproduce the
  58,221-byte all-drafts overage and model growth to 2,500.
- [ ] **QB-02 · Make room.** #776 did not make room: 39 checked questions wait for it ([report](../reviews/second-questions-2026-12-29.md)),
  and the build is 1,495,674 of 1,500,000 bytes. Check what #776 already solved. Reproduce the [size measurements](REVIEW.md#size-check).
  Model growth through 2,500 with notes and facts. Compare measured savings from removing redundant output
  and loading material on demand. Include first load, total offline bytes, cache updates, old saves, slow phones and game use.
  Prefer changes that preserve existing formats. If a limit or loading policy needs to change, bring Sam the figures and tradeoffs.
  *Done when* the agreed approach is tested, checked and all-draft builds fit, and a repeatable growth test
  reports remaining space. Keep the guard. Record any shared engine work in its own PR per [the hub note](../../../vault/hubs/boards.md).
- [ ] **QB-03 · Reconcile the 547 drafts.** [The existing task](https://github.com/smcmurry6-source/study-hubs/pull/776)
  owns verification. Read the [December audit](../reviews/audit-2026-12-29.md) and its follow-ups.
  #776 landed: each draft's result is in the [report](../reviews/second-questions-2026-12-29.md).
  Compare the original draft IDs to current checked, rejected, retired and unresolved IDs after that work lands.
  Resume only uncovered IDs if work was handed off. Reviews can proceed while QB-02 is open. Publication must fit the budget.
  *Done when* each original ID has a final disposition and evidence, any missing second question is assigned,
  the checked build passes and the report gives actual remaining counts per unit. Count distinct concepts across units.
  The 547 unit-level singles covered 543 global singles plus two concepts shared across two units each.

## Part 2 · Decide what each new question should teach

- [ ] **QB-04 · Audit the blueprint.** Use QB-01 and [the alignment table](COVERAGE.md#exam-alignment).
  Start on the current build, then refresh after QB-03. Check each task against actual decisions and both notes levels.
  Crosswalk prevention, developmental disorders, dental anatomy, occlusion, TMD and practice management across units.
  *Done when* every CC has evidence IDs or a named gap, the five untagged tasks have owners, all FK cells are measured
  and each proposed batch has a unit, a decision, a primary CC/FK, a format and a reason. Rebalance the proposed
  allocations here if needed. Record where the practice pool differs from the exam and why.
- [ ] **QB-05 · Check answer cues and source issues.** Reconcile the [audit's open findings](../reviews/audit-2026-12-29.md#left-to-check)
  with #776. Include the ten guessable items, the three late edits, dated guidance, blocked sources and changed facts.
  Compare key length, shortest and longest choice success and fixed positions by unit, option count and ties.
  *Done when* each finding has a disposition, evidence and owner for any dated recheck. Show Sam unresolved judgment
  calls from the audit. Pilot approved rewrites, recheck both key and distractors, and compare before and after.
  Preserve meaningful order and avoid padding answers for statistics.
- [ ] **QB-06 · Inventory images.** Follow [image review](REVIEW.md#images-and-cases). Inspect the seven cases and ten
  standalones and source the missing visual decisions. Reserve a modality, license, unit, case or item and reviewer for each.
  *Done when* the inventory separates linked from interpretation-dependent items, assigns the shortfall to QB-07–24
  and records rejected or blocked assets and safe replacements.
- [ ] **QB-07 · Pilot the workflow.** After QB-02–06, take one batch from QB-08 and case A from QB-23.
  Test the same material in study, a timed block and Crown Harbor. Ask a fresh reviewer to solve it blind.
  *Done when* the full review trail, working phone and desktop views, build cost and any process fixes are recorded.
  Credit the results to their parent rows once. Use the observed cost to size subsequent batches.

## Part 3 · Expand the standalones

Use [the unit table](COVERAGE.md#standalone-assignments) and the revised QB-04 map. Each number below is provisional
net growth if all drafts pass. **Each row is done when** its batches pass [REVIEW](REVIEW.md), the subject report
lists actual new decisions, IDs and remaining gaps, and the checked count meets the revised goal or has a documented
quality-based exception. Recount after each group. Reassign time to uncovered decisions before writing variants.

### Medicine, drugs and the practice

- [ ] **QB-08 · Pharmacology (+90).** Build outward from the pilot. Compare systemic drug classes, interactions,
  adverse effects, antibiotic stewardship and medication histories. Check overlap with anesthesia and medcx.
- [ ] **QB-09 · Anesthesia and pain (+27).** Test technique selection, dose reasoning, risk assessment and complications.
  Independently recompute every numeric answer and check units, assumptions and rounding.
- [ ] **QB-10 · General pathology (+90).** Map systemic disease mechanisms, inherited and developmental conditions,
  repair and lab interpretation. Count existing FK6 coverage outside gpath before choosing topics.
- [ ] **QB-11 · Microbiology and immunity (+30).** Emphasize host defense, transmission, prevention and interpretation
  of clinical findings. Separate immune mechanisms from office infection control.
- [ ] **QB-12 · Complex patients (+25).** Reconcile patient, clinician and chart histories, chief concerns, referral,
  medical emergencies and treatment timing. Cover CC2 and CC11 explicitly.
- [ ] **QB-13 · Professionalism (+60).** Use consent, capacity, communication, supervision, records, quality improvement,
  referral and self-assessment (CC50). Distinguish national standards from local requirements.
- [ ] **QB-14 · Infection control (+20).** Include catastrophe planning (CC48), equipment failures, exposure management
  and practice audits. Verify the source date and scope of each rule.

### Clinical dentistry

- [ ] **QB-15 · Endodontics (+80).** Vary conflicting test results, imaging, pain localization, sequencing, trauma,
  prognosis and retreatment decisions. Include visual evidence and uncertainty about restorability.
- [ ] **QB-16 · Prosthodontics (+65).** Cover comprehensive planning (CC12), fixed and removable design,
  implant maintenance, occlusion, material selection, failures and patient preferences.
- [ ] **QB-17 · Operative and prevention (+30).** Distinguish caries risk, prevention, repair and replacement,
  isolation and material failure. Include preventive decisions shared with pediatrics and public health.
- [ ] **QB-18 · Smaller gaps (+20).** Separate batches for surgery (+10, imaging and referral), perio (+5, charting),
  pediatrics (+3, development and prevention) and ortho (+2, growth, occlusion or TMD).
  Check for repeated concepts across pediatric and orthodontic questions.

### Images, foundations and evidence

- [ ] **QB-19 · Radiology (+65).** Include image quality, normal anatomy, landmarks, artifacts, pathology and
  next imaging decisions. Aim for 25 new image-dependent standalones across modalities.
- [ ] **QB-20 · Oral pathology (+55).** Include clinical photos and films, lesion descriptions, differential diagnoses,
  surveillance and referral. Aim for 15 new visual standalones. Check for repeated answer cues.
- [ ] **QB-21 · Anatomy (+30) and physiology (+24).** Map dental morphology, cranial nerves, embryology,
  developmental risk, acid-base reasoning, systems and relevant physics or chemistry. Separate the two units.
- [ ] **QB-22 · Research (+7).** Interpret graphs, bias, screening performance and applicability.
  Place additional FK10 decisions in other subjects where interpreting evidence is central. Verify all calculations.

## Part 4 · Cases, testing and follow-up

- [ ] **QB-23 · Eight linked cases (+32 questions including the pilot).** Use the [case list](REVIEW.md#images-and-cases).
  One patient per batch. Track A–H with case IDs, evidence and counts in the report.
  *Done when* each linked set passes intact and contributes once to the checked case total.
- [ ] **QB-24 · Improve existing visual practice.** Close the [image gaps](COVERAGE.md#case-and-image-targets).
  Include the ten visual standalones outside rad and opath from Part 3. Recheck altered cases as complete sets.
  *Done when* the inventory shows the measured totals, interpretation tests, license records and screenshots.
  Explain any shortfall and assign follow-up. No credit for decorative pictures.
- [ ] **QB-25 · Test the whole experience.** Run [integration checks](REVIEW.md#integration). Draw repeated Full,
  Mini and Micro exams, including a heavily practiced account made from fixtures.
  *Done when* a report gives section counts, primary mix, FK spread, image exposure, repeated cases across forms,
  and results for device, study, review and game paths. Fix failures and rerun the affected checks.
- [ ] **QB-26 · Independent assessment and handoff.** Recount, reconcile the remaining blueprint differences,
  seek independent clinical feedback through Sam and prepare the existing ten-per-unit spot check.
  *Done when* the review packet distinguishes automated results, reviewer findings and outstanding human checks,
  unresolved items have owners, and the [launch task](../../../vault/tasks/2026-12-05-boards-audit.md)
  has the accurate student-facing count. Preserve the existing release decision.
- [ ] **QB-27 · After launch.** At the first useful aggregate sample, use [question health](../../../vault/reference/question-health.md)
  and Sam's feedback to review ambiguous questions, missed concepts and repeated cases. Revisit the official specifications,
  time-sensitive facts and image rights at the yearly check.
  *Done when* the first review has a dated summary, Sam's decisions, retest results for fixes and a next review date
  in the vault. Record insufficient evidence honestly. Keep individual learner data out of the repo.
