# Building the question bank

## How a session runs

1. Use the [starter prompt](README.md) and [Boards instructions](../ANY_AGENT.md). Fetch `claude/boards-hub`.
   Look for an open PR, a handoff here and a [vault task](../../../vault/tasks/2026-12-29-boards-bank.md).
   Resume your own open batch. Leave another session's work alone. Start a fresh branch from the Boards tip for new work.
2. Take the first unticked brief **in the order below** whose inputs are ready. The numbers are names, not the order. If a
   decision, review or PR is pending, record the dependency and continue independent work. Follow [one chain per subject](#one-chain-per-subject).
3. One session and PR per **batch**. For large briefs work one unit at a time. Start with its rows on the
   [topic map](TOPICS.md) and its fact pass, then take about ten items or one complete case per writing batch. Follow [REVIEW](REVIEW.md).
   Track batches in `reports/QB-NN.md`. Give each a stable suffix such as `QB-08-01`. Leave the parent open
   until every batch is accounted for. Never count a draft as checked.
4. Run the [checks and write-back](REVIEW.md#finish-a-batch). Tick completed work here in the same PR.
   Under the brief add a dated handoff with the report, counts and next step. Merge into `claude/boards-hub`
   once CI passes per the Boards rules. If unable to merge, leave the PR and its status. A later session resumes
   from the merged branch. Only Sam releases to `main`.
5. **Launch the next session once your PR has merged** (Sam, 2026-12-29, from QB-03 on). See [the hand-off](#the-hand-off).

### The hand-off

Sam, 2026-12-29: "have each session launch the next ... upon merge". This is standing permission for one next session at a time in your own chain.

- **When:** your PR is merged into `claude/boards-hub`, its write-back is in, and no other session or PR **of your own
  chain** is open. Another chain's session or PR doesn't count. Never before the merge.
- **What:** the next batch of your brief, or the next brief in [your chain's row](#one-chain-per-subject). One session, one batch.
- **How (Claude Code):** `create_session` with `source_url` this repo, `source_revision` `claude/boards-hub`, `effort` `high`, and
  the model Sam named, which the prompt that started you gives. Pass that model on by name and repeat it in the prompt.
  Keep model names out of the repo. The prompt is the [starter prompt](README.md#start-a-session) with the brief and
  batch named, what your report leaves for it, anything Sam still has to answer, and this hand-off.
- **Don't launch, and tell Sam why,** when every ready brief waits on Sam, the PR isn't merged, something is broken that the next
  session would inherit, or QB-26 is done. Releasing the hub is never part of the chain.
- **Launching can be refused.** Sessions started by sessions can only go so many deep (`get_session` shows `lineage`, 8 on
  2026-12-29). At the limit, or if it fails, don't look for a way around it: give Sam the prompt to start a new chain.
- **Other agents** that can't start a session give Sam the prompt.
- Tell Sam in a line what you launched, with its link.

### One chain per subject

Sam, 2026-12-30: three Claude chains and Codex write bank questions at the same time, each on its own subjects ("The
sessions are taking forever"; "Yes, set up both").

| Chain | Takes, in this order | About |
|---|---|---:|
| Claude, pharm | QB-08, QB-09, QB-12, QB-14, QB-11 | 176 |
| Claude, endo | QB-15, QB-16, QB-17, QB-18. Done December 31, 2026. | 224 |
| Claude, gpath | QB-10, QB-21, QB-22, then QB-23's cases and QB-24 | 175 and QB-24 |
| Codex | QB-13 only. Complete through QB-13-07. The chain has stopped. | 0 |

- **This table replaces [the order](#the-order)** for who takes what. A chain's "next brief" is the next one in its own
  row. When its row is done it stops and tells Sam; it never takes another chain's.
- **Your unit's files are yours:** its items, facts, notes, IDs and report. IDs are numbered by unit, so they don't collide.
  The topic map, sources, ID list, built hub files, this file and the vault notes are shared, so add only your own rows and lines.
- **`NEXT.md` has no single "Next is" line.** Leave your next step in your report and under your brief.
- **Before you merge,** fetch `claude/boards-hub`. If another chain merged since you branched, merge it in and keep both
  sides' rows. Never merge the built files by hand: rebuild them with `node tools/build-boards.js`. Then rerun the
  [finishing checks](REVIEW.md#finish-a-batch), push, and wait for CI.
- **Helpers and scratch folders are per chain.** Name verify folders after your batch.
- **QB-24 and QB-23's cases touch other chains' units.** Skip a unit whose chain has a batch open on it.
- Another writer, or a chain moving to another row, needs Sam's OK.

**Handoff format** (one row per batch in the report, including blocked batches)

| Batch and date | Base SHA and PR | Unit and reserved IDs | Added / changed / retired / pending | Review and checks | Next exact action or blocker |
|---|---|---|---|---|---|
| Example QB-08-01 | commit and link | pharm, IDs from registry | counts of each | verdict path and build bytes | next unfilled decision |

## The order

**Fewer review rounds since December 30, 2026** (Sam). Follow [REVIEW](REVIEW.md#independent-checks). QB-19-06 was the trial:
[8 helpers and one check round](reports/QB-19.md#the-trial), against 21 or more helpers and five or more rounds before. Add each batch to
[the cost table](reports/QB-07.md#what-a-batch-costs).

*Revised December 29, 2026.* Sam set the direction: about 2,500 questions, close to Bootcamp's proportions, nothing good
taken out, today's outline, and the best questions we can write.

| Step | Briefs | Passed questions after it |
|---|---|---:|
| 1. Make room, finish the drafts | QB-02, QB-03 | 1,748 |
| 2. Choose the content | QB-04, QB-05, QB-06 | 1,731 |
| 3. Pilot | QB-07 | 1,745 |
| 4. Images and cases | QB-19, QB-20, QB-23, QB-24 | about 1,880 |
| 5. The practice, patients and drugs | QB-12, QB-13, QB-14, QB-08, QB-09 | about 2,090 |
| 7. Foundations, then clinical dentistry | QB-10, QB-11, QB-21, QB-22, QB-15, QB-16, QB-17, QB-18 | about 2,480 |
| 8. Test the whole bank | QB-25, QB-26 | |
| 9. Each year, and after launch | QB-27 | |

**What it takes.** 752 new questions is about 75 writing batches. Expect rework: of the 547 second questions, 219 passed
their first check, and 33 never passed. [The pilot](reports/QB-07.md#what-a-batch-costs) measured one:
about 17% of a 5-hour window, so about 13 to 19 windows for the rest, or 1.5 to 2.2 weekly allowances. Each report adds its row there. The second batch took about 11%.

## Part 1 · Make room and finish what is drafted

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
- [x] **QB-02 · Make room.** The build is 1,495,674 of 1,500,000 bytes, and 39 questions that passed wait for room
  ([report](../reviews/second-questions-2026-12-29.md)). At about 600 bytes a question, 2,500 needs about **2.0 MB**, before
  new notes and facts. Reproduce the [size measurements](REVIEW.md#size-check). Compare measured savings from removing
  redundant output and loading material on demand. Include first load, total offline bytes, cache updates, old saves, slow
  phones and game use. Prefer changes that preserve existing formats.
  **Make room without deleting anything important** (Sam, 2026-12-29). Store it smaller, load it later, or drop a copy
  the build can remake. Questions, choices, explanations, whys, cues, notes, cases, images, facts, sources, credits and
  question IDs all stay, and so does everyone's saved progress. If something looks safe to delete, list it with its
  size and what would be lost, and ask Sam first. If a limit or loading policy needs to change, bring
  Sam the figures and tradeoffs.
  *Done when* a before-and-after comparison shows no content missing, the agreed approach is tested, today's 1,717 fit, and a repeatable growth test reports the space left at
  2,500. Keep the guard. Record any shared engine work in its own PR per [the hub note](../../../vault/hubs/boards.md).
  *December 29, 2026.* [The report](reports/QB-02.md): 1,451,540 bytes with nothing missing, and the 39 fit. Sam raised the limit to
  2,200,000, loading as before, with `core.json` held under 80,000. At 2,500 that leaves about 200,000 to 290,000. Next is QB-03.
- [x] **QB-03 · Finish the drafts.** #776 gave every draft a result. Publish the 39 that wait once QB-02 makes room.
  Fix each of the 32 that did not pass and check it again (two passes), or drop it with a reason and retire its ID. A
  repaired one counts toward its unit's new questions.
  *Done when* no original draft is unresolved and the report gives the passed count per unit.
  *December 30, 2026.* [The report](reports/QB-03.md): the 39 are published, 31 of the 32 were fixed and published, and one was
  dropped. The hub has 1,748 questions and no drafts. Next is QB-04.

## Part 2 · Decide what each new question should teach

- [x] **QB-04 · Build the topic map.** Follow [TOPICS](TOPICS.md). Read the passed questions and place each on a decision.
  Then add the decisions the sources name and we lack. Cover all 41 foundation subtopics, all 56 clinical tasks and the 59
  ADA topics, whose status column needs refreshing. Look across units for prevention, developmental disease, occlusion, TMD
  and practice management before calling anything missing.
  *Done when* `src/boards/topics.json` exists with a test (known units, CCs, FK subtopics, fact and question IDs; no
  passed question left off), every subtopic and CC has evidence or a named gap, each unit has a ranked list long enough
  for its [additions](COVERAGE.md#by-unit), and Sam has seen the top 30 decisions. Correct the splits in COVERAGE if
  the map shows they can't be met with good questions.
  *December 30, 2026.* [The report](reports/QB-04.md): 1,804 decisions, every passed question on one, 674 decisions with no question yet. COVERAGE's splits moved 31
  additions out of general pathology. Sam gets the top 30 in chat. Next is QB-05.
- [x] **QB-05 · Close the audit's leftovers.** The ten guessable questions and the answer lengths are done (#776). Left:
  the eleven published questions that are still guessable or awkward, the audit's
  [left to check](../reviews/audit-2026-12-29.md#left-to-check) list, and fixed-order questions that key B or C far more than A or D.
  Reorder choices only where the order means nothing, and only once Sam agrees (it's on the inbox).
  *Done when* each has a fix or an owner. Add a report line per unit for how often the shortest, longest and each fixed
  position is right, so new batches are watched for the same patterns.
  *December 30, 2026.* [The report](reports/QB-05.md): 61 questions reworded, 461 tags corrected, no wrong key found. `guess-rate.mjs`
  prints the report line. Sam then answered both open calls:
  [17 near-repeats came out and 22 questions now shuffle](reports/near-repeats.md), which leaves 1,731. Next is QB-06.
- [x] **QB-06 · Inventory images.** Follow [image review](REVIEW.md#images-and-cases). Inspect the seven cases and ten
  standalones, then source licensed images for the visual decisions on the topic map. Reserve a modality, license, unit,
  case or item and reviewer for each. Stop at enough for the pilot and the first radiology batches; keep sourcing alongside step 4.
  *Done when* the inventory separates linked from interpretation-dependent items, assigns the shortfall
  and records rejected or blocked assets and safe replacements.
  *December 30, 2026.* [The report](reports/QB-06.md): only 4 of the 27 questions that show an image need it. 18 checked images are saved, 17 for
  radiology and one for case A, with 9 spares. 44 image slots are still open, each with an owner. Next is QB-07.
- [x] **QB-07 · Pilot.** Start from the [images saved for it](reports/QB-06.md#for-the-pilot). One batch of ten from QB-19 (images) and case A from QB-23, taken through the whole of
  [REVIEW](REVIEW.md), the batch audit included. Test them in study, a timed block and Crown Harbor.
  **Ask Sam for a dentist or faculty member to read these 14** before the big batches copy their habits. If no one is
  available, say so and carry on.
  *Done when* the review trail, phone and desktop views, bytes per question and usage per batch are recorded, the time for
  the rest is worked out from them, and process fixes are in REVIEW. Credit the results to their parent rows once.
  *December 30, 2026.* [The report](reports/QB-07.md): 14 published, 1,745 in all, and every one that reads an image needs it. A batch took about 17% of a 5-hour window.
  QB-19 is credited with ten and QB-23 with case A. No dentist or faculty reader is available (Sam), so the bank carries on without one. Next is QB-19-02.

## Part 3 · Images and cases first

**Every writing brief below:** take the highest-ranked open decisions on the [topic map](TOPICS.md), and meet the unit's
[goal and P&P share](COVERAGE.md#by-unit). It is done when its batches pass [REVIEW](REVIEW.md), the report lists the
decisions, IDs and remaining gaps, and the count meets the goal or has a quality reason. Recount after each unit, and put the
unit's `node tools/boards/guess-rate.mjs` row in the report. While it is open, settle its [remaining near-repeats](reports/near-repeats.md#the-rest)
and move answers off the middle of its number scales.

- [x] **QB-19 · Radiology (+57).** At least 25 that need the image: normal anatomy, landmarks, artifacts, image quality,
  caries, bone and lesions, then the next imaging decision. The saved images are used up and 12 rows still [need one](reports/QB-19.md#for-the-next-session-qb-20-01). Include laser caries detection (3.3) and quality checks (CC55).
  *December 30, 2026 (QB-19-01, the pilot).* [Ten added](reports/QB-07.md), all needing their image: 62 of 109 standalones.
  *December 30, 2026 (QB-19-02).* [Nine added](reports/QB-19.md), four needing their image: 71 of 109, and 14 of the 25 image questions. Two image questions were dropped over doubtful pictures.
  *December 30, 2026 (QB-19-03).* [Ten added](reports/QB-19.md#qb-19-03), two needing their image: 81 of 109, and 16 of the 25 image questions.
  *December 30, 2026 (QB-19-04).* [Ten added](reports/QB-19.md#qb-19-04), two needing their image: 91 of 109, and 18 of the 25 image questions.
  *December 30, 2026 (QB-19-05).* [Ten added](reports/QB-19.md#qb-19-05), three needing their image: 101 of 109, and 21 of the 25 image questions.
  *December 30, 2026 (QB-19-06).* [Eight added](reports/QB-19.md#qb-19-06), four needing their image: 109 of 109, and all 25 image questions. **QB-19 is done. Next: QB-20-01**, [from here](reports/QB-19.md#for-the-next-session-qb-20-01).
- [x] **QB-20 · Oral pathology (+63).** At least 15 that need the photo or film. Lead with inherited and developmental disease (4.1,
  4.2) and immune disease (5.1), then differentials, surveillance and referral (CC42).
  *December 30, 2026 (QB-20-01).* [Ten added](reports/QB-20.md), three needing their image: 112 of 165, and 3 of the 15 image questions.
  *December 30, 2026 (QB-20-02).* [Eleven added and three repeats retired](reports/QB-20.md#qb-20-02), two needing their image: 120 of 165, and 5 of the 15 image questions.
  *December 30, 2026 (QB-20-03).* [Eleven added](reports/QB-20.md#qb-20-03), two needing their image: 131 of 165, and 7 of the 15 image questions.
  *December 30, 2026 (QB-20-04).* [Twelve added](reports/QB-20.md#qb-20-04), three needing their image: 143 of 165, and 10 of the 15 image questions.
  *December 30, 2026 (QB-20-05).* [Eleven added](reports/QB-20.md#qb-20-05), four needing their image: 154 of 165, and 14 of the 15 image questions.
  *December 30, 2026 (QB-20-06).* [Twelve added](reports/QB-20.md#qb-20-06), two needing their image: 166 of 165, and 16 of the 15 image questions. **QB-20 is done. Next: QB-23, case B**, [from here](reports/QB-20.md#for-the-next-session-qb-23-case-b).
- [x] **QB-23 · Eight linked cases (+32 questions including the pilot).** Use the [case list](REVIEW.md#images-and-cases).
  One patient per batch, each built around an image. Track A–H with case IDs, evidence and counts in the report.
  *Done when* each linked set passes intact and contributes once to the checked case total.
  *December 30, 2026 (the pilot).* Case A is done: [`c-endo-0009`](reports/QB-07.md), four questions. Seven cases to go, starting with B.
  *December 30, 2026 (QB-23-B).* Case B is done: [`c-medcx-0012`](reports/QB-23.md#qb-23-b), four questions, one needing its photo. Six cases to go.
  *December 31, 2026 (QB-23-D).* Case D is done: [`c-perio-0013`](reports/QB-23.md#qb-23-d), four questions, one needing its radiograph. Five cases to go. C and H wait until the endo chain is done in `pros` and `oper`.
  *December 31, 2026 (QB-23-E).* Case E is done: [`c-opath-0011`](reports/QB-23.md#qb-23-e), four questions, two needing their photo. Four cases to go.
  *December 31, 2026 (QB-23-F).* Case F is done: [`c-peds-0007`](reports/QB-23.md#qb-23-f), four questions, one needing its radiograph. Three cases to go.
  *December 31, 2026 (QB-23-G).* Case G is done: [`c-oms-0008`](reports/QB-23.md#qb-23-g), four questions, one needing its radiograph. Two cases to go, C (pros) and H (oper), each once the endo chain has no batch open on that unit.
  *December 31, 2026 (QB-23-H).* Case H is done: [`c-oper-0009`](reports/QB-23.md#qb-23-h), four questions, one needing its bitewing. Only case C (pros) is left.
  *December 31, 2026 (QB-23-C).* Case C is done: [`c-pros-0010`](reports/QB-23.md#qb-23-c), four questions, one needing its radiograph. **All eight cases and 32 questions are in.**
- [x] **QB-24 · Improve existing visual practice.** Start with the [image questions the text gives away](reports/QB-06.md#for-qb-24): rewording them is quicker than finding new images. Add images to existing text cases where reading one is the real task, until the
  [image goals](COVERAGE.md#cases-and-images) are met. The ten visual standalones outside rad and opath come from
  Part 4. Recheck altered cases as complete sets.
  *Done when* the inventory shows the measured totals, interpretation tests, license records and screenshots.
  Explain any shortfall and assign follow-up. No credit for decorative pictures.
  Also settle the [pilot's small notes](reports/QB-07.md#the-review), with two fresh passes for each changed question.
  *December 31, 2026 (QB-24-01).* [Six more questions need their image](reports/QB-24.md#qb-24-01), by rewording. Standalones 48 of 50, cases 11 of 25.
  *December 31, 2026 (QB-24-02).* [Three published cases got a picture they need](reports/QB-24.md#qb-24-02). Cases 14 of 25, standalones still 48 of 50.
  *December 31, 2026 (QB-24-03).* [Two more cases and one more standalone need their image](reports/QB-24.md#qb-24-03), and the pilot's small notes are done. Cases 16 of 25, standalones 49 of 50. With case C of QB-23 in, cases are 17 of 25.
  *December 31, 2026 (QB-24-04).* [Four more cases and the last standalone need their image](reports/QB-24.md#qb-24-04). Cases 21 of 25, standalones 50 of 50.
  *December 31, 2026 (QB-24-05).* [The last four cases need their image](reports/QB-24.md#qb-24-05). **Cases 25 of 25, standalones 50 of 50: both goals are met.** The gpath chain's row is done, except physiology's last 2 (`t-physio-043` and `t-physio-046`).

## Part 4 · The rest of the subjects

### The practice, patients and drugs

- [x] **QB-12 · Complex patients (+29).** 43 questions already manage an emergency, so write only the untested ones the map lists:
  adrenal crisis, thyroid storm, very high blood pressure with symptoms. Then sleep apnea, heart failure, cancer care and HIV. Chief concern and conflicting history (CC2, CC11) come from cases A and B.
  *December 31, 2026 (QB-12-01).* [Fourteen added](reports/QB-12.md#qb-12-01): 93 of 108.
  *December 31, 2026 (QB-12-02).* [Sixteen added](reports/QB-12.md#qb-12-02): 109 of 108. **QB-12 is done. Next in this chain: QB-14-01**, [from here](reports/QB-12.md#for-the-next-session-qb-14-01).
- [x] **QB-13 · Professionalism (+53).** Consent, capacity, communication, supervision (CC49), records, quality (CC55),
  referral, self-assessment (CC50) and ergonomics (2.5). Distinguish national standards from local requirements.
  - [x] 2026-12-30 · [QB-13-01](reports/QB-13.md). Nine added (eight CC39–56), one draft dropped, one repeat retired, one scale revised. Now 98/143 standalones.
  - [x] 2026-12-30 · [QB-13-02](reports/QB-13.md). 9 added (7 CC39–56). Now 107/143 standalones.
  - [x] 2026-12-31 · [QB-13-03](reports/QB-13.md). Ten added (nine CC39–56). Now 117/143 standalones.
  - [x] 2026-12-31 · [QB-13-04](reports/QB-13.md). Ten added (nine CC39–56). Now 127/143 standalones.
  - [x] 2026-12-31 · [QB-13-05](reports/QB-13.md). Ten added, all CC39–56. Now 137/143 standalones.
  - [x] 2026-12-31 · [QB-13-06](reports/QB-13.md#qb-13-06). Five added, four in Practice and Profession. Retired 0268. 142/143 standalones.
  - [x] 2026-12-31 · [QB-13-07](reports/QB-13.md#qb-13-07). One added in Practice and Profession. **QB-13 is complete at 143/143 standalones. The Codex chain ends here.**
- [x] **QB-14 · Infection control (+8).** Disaster planning (CC48), equipment failures, exposure management.
  *December 31, 2026 (QB-14-01).* [Nine added](reports/QB-14.md): 56 of 55. **QB-14 is done. Next in this chain: QB-11-01**, [from here](reports/QB-14.md#for-the-next-session-qb-11-01).
  Verify the source date and scope of each rule.
- [x] **QB-08 · Pharmacology (+97).** Systemic drug classes, interactions, adverse effects, stewardship, medication
  histories, and judging drug claims and approvals (8.2, CC41). Check overlap with anesthesia and medcx.
  *December 30, 2026 (QB-08-01).* [Thirteen added](reports/QB-08.md): 65 of 149.
  *December 30, 2026 (QB-08-02).* [Fourteen added, two repeats retired](reports/QB-08.md#qb-08-02): 77 of 149.
  *December 30, 2026 (QB-08-03).* [Fourteen added](reports/QB-08.md#qb-08-03): 91 of 149.
  *December 31, 2026 (QB-08-04).* [Thirteen added, one draft dropped](reports/QB-08.md#qb-08-04): 104 of 149.
  *December 31, 2026 (QB-08-05).* [Fourteen added](reports/QB-08.md#qb-08-05): 118 of 149.
  *December 31, 2026 (QB-08-06).* [Fourteen added](reports/QB-08.md#qb-08-06): 132 of 149.
  *December 31, 2026 (QB-08-07).* [Sixteen added, one draft dropped](reports/QB-08.md#qb-08-07): 148 of 149. The last rows repeat published questions in other units. **QB-08 is done. Next in this chain: QB-09-01**, [from here](reports/QB-08.md#for-the-next-session-qb-09-01).
- [x] **QB-09 · Anesthesia and pain (+26).** Technique, dose, risk, complications and emergencies.
  Independently recompute every numeric answer and check units, assumptions and rounding.
  *December 31, 2026 (QB-09-01).* [Twelve added, one draft dropped](reports/QB-09.md#qb-09-01): 66 of 80.
  *December 31, 2026 (QB-09-02).* [Fourteen added](reports/QB-09.md#qb-09-02): 80 of 80. **QB-09 is done. Next in this chain: QB-12-01**, [from here](reports/QB-09.md#for-the-next-session-qb-12-01).

**QB-28, a checkpoint at 2,000, is dropped** (Sam, December 30, 2026: "Lets take out the checkpoint. Im not going to read the
questions"). Nothing stops at 2,000.

### Foundations and evidence

- [x] **QB-10 · General pathology (+90).** Genetic and developmental disease, host defense, cancer biology (1.6) and
  blood chemistry (2.1). The bank already has more plain pathology than the exam, so check FK6 coverage in other units first.
  - [x] 2026-12-30 · [QB-10-01](reports/QB-10.md). Thirteen added, one of them FK6. Now 52/129 standalones.
  - [x] 2026-12-30 · [QB-10-02](reports/QB-10.md#qb-10-02). Thirteen added, one of them FK6. Now 65/129 standalones.
  - [x] 2026-12-31 · [QB-10-03](reports/QB-10.md#qb-10-03). Thirteen added, none of them FK6. Now 78/129 standalones.
  - [x] 2026-12-31 · [QB-10-04](reports/QB-10.md#qb-10-04). Thirteen added, none of them FK6. Now 91/129 standalones.
  - [x] 2026-12-31 · [QB-10-05](reports/QB-10.md#qb-10-05). Thirteen added, none of them FK6. Now 104/129 standalones.
  - [x] 2026-12-31 · [QB-10-06](reports/QB-10.md#qb-10-06). Twelve added, none of them FK6, and one dropped. Now 116/129 standalones.
  - [x] 2026-12-31 · [QB-10-07](reports/QB-10.md#qb-10-07). Thirteen added, none of them FK6. Now 129/129 standalones. Done.
- [x] **QB-11 · Microbiology and immunity (+16).** Vaccines (5.3), normal flora (7.3), resistance and transmission.
  Separate immune mechanisms from office infection control.
  *December 31, 2026 (QB-11-01).* [Sixteen added](reports/QB-11.md): 82 of 82. **QB-11 is done, and so is the pharm chain's row.**
- [x] **QB-21 · Anatomy (+31) and physiology (+18).** Tooth morphology, occlusion, embryology, cranial nerves; blood gases, acid-base,
  fluids and pressure change (2.2). Separate the two units.
  - [x] 2026-12-31 · [QB-21-01](reports/QB-21.md#qb-21-01), anatomy. Sixteen added. Now 97/112 standalones.
  - [x] 2026-12-31 · [QB-21-02](reports/QB-21.md#qb-21-02), anatomy. Fifteen added. Now 112/112 standalones. Anatomy is done.
  - [x] 2026-12-31 · [QB-21-03](reports/QB-21.md#qb-21-03), physiology. Sixteen added, two drafts dropped. Now 54/56 standalones:
    rows `t-physio-043` and `046` stay empty after their drafts failed the last read.
    **QB-21 is done. Next in this chain: QB-22**, [from here](reports/QB-21.md#for-the-next-session-qb-22).
- [x] **QB-22 · Research (+8).** Health informatics (10.4), searching (10.3) and misleading charts. Other research decisions (FK10) are written in clinical units,
  where the evidence is about a treatment. Verify all calculations.
  - [x] 2026-12-31 · [QB-22](reports/QB-22.md). Nine added. Now 102/101 standalones. Done.
    **Next in this chain: QB-23, case D**, [from here](reports/QB-22.md#for-the-next-session-qb-23-case-d); case C waits until the endo chain is done in `pros`.

### Clinical dentistry

- [x] **QB-15 · Endodontics (+93).** Vary conflicting test results, imaging, pain localization, sequencing, trauma,
  prognosis, retreatment and referral. Include visual evidence and uncertainty about restorability.
  *Done December 31, 2026 (QB-15-01 to QB-15-08).* [Ninety-three added](reports/QB-15.md), one with an image: 151 of 151. **Next in this chain: QB-16-01**, [from here](reports/QB-15.md#for-the-next-session-qb-16-01).
- [x] **QB-16 · Prosthodontics (+73).** Comprehensive planning (CC12), fixed and removable design, implant maintenance, occlusion,
  materials, lab communication (CC56), failures and patient preferences.
  - [x] 2026-12-31 · [QB-16-01](reports/QB-16.md#qb-16-01). Thirteen added. Now 85/145 standalones.
  - [x] 2026-12-31 · [QB-16-02](reports/QB-16.md#qb-16-02). Twelve added, one dropped. Now 97/145 standalones.
  - [x] 2026-12-31 · [QB-16-03](reports/QB-16.md#qb-16-03). Thirteen added, one dropped. Now 110/145 standalones.
  - [x] 2026-12-31 · [QB-16-04](reports/QB-16.md#qb-16-04). Twelve added. Now 122/145 standalones.
  - [x] 2026-12-31 · [QB-16-05](reports/QB-16.md#qb-16-05). Twelve added. Now 134/145 standalones.
  - [x] 2026-12-31 · [QB-16-06](reports/QB-16.md#qb-16-06). Twelve added. Now 146/145 standalones.

  *Done December 31, 2026 (QB-16-01 to QB-16-06).* [Seventy-four added](reports/QB-16.md), none with an image. Next was [QB-17-01](reports/QB-17.md#qb-17-01).
- [x] **QB-17 · Operative and prevention (+41).** Caries risk, prevention (CC52), erosion and wear (2.3), repair or
  replacement, isolation, lasers (3.3) and material failure. Share prevention with pediatrics and public health.
  - [x] 2026-12-31 · [QB-17-01](reports/QB-17.md#qb-17-01). Twelve added. Now 96/125 standalones.
  - [x] 2026-12-31 · [QB-17-02](reports/QB-17.md#qb-17-02). Eleven added. Now 107/125 standalones.
  - [x] 2026-12-31 · [QB-17-03](reports/QB-17.md#qb-17-03). Eleven added. Now 118/125 standalones.
  - [x] 2026-12-31 · [QB-17-04](reports/QB-17.md#qb-17-04). Eight added. Now 126/125 standalones.

  *Done December 31, 2026 (QB-17-01 to QB-17-04).* [Forty-two added](reports/QB-17.md), none with an image. Next was [QB-18-01](reports/QB-18.md#qb-18-01).
- [x] **QB-18 · Smaller gaps (+17).** Separate batches for surgery (+10), ortho (+2, TMD or growth), perio (+3, charting)
  and pediatrics (+2, development and prevention). Check for repeated concepts across units.
  - [x] 2026-12-31 · [QB-18-01](reports/QB-18.md#qb-18-01), oral surgery. Eleven added. Now 66/65 standalones.
  - [x] 2026-12-31 · [QB-18-02](reports/QB-18.md#qb-18-02), perio, pediatrics and ortho together. Four, three and three added. Now 59/58, 69/68 and 61/60 standalones.

  *Done December 31, 2026 (QB-18-01 and QB-18-02).* [Twenty-one added](reports/QB-18.md), none with an image. The endo chain stops here.

## Part 5 · Test, hand off, keep it current

- [x] **QB-25 · Test the whole experience.** Run [integration checks](REVIEW.md#integration). Draw repeated Full,
  Mini and Micro exams, including a heavily practiced account made from fixtures.
  *Done when* a report gives section counts, primary mix, FK spread, image exposure, repeated cases across forms,
  and results for device, study, review and game paths. Fix failures and rerun the affected checks.
  *December 31, 2026.* [The report](reports/QB-25.md): 3,000 papers drawn, every count right. Practice exams repeated patients far too soon, fixed with four smaller bugs. No question changed. Next is QB-26.
- [x] **QB-26 · Independent assessment and handoff.** Recount, reconcile the remaining blueprint differences,
  and write the handoff. No one reads the questions: there is no dentist or faculty reader, and Sam dropped their own spot check
  (December 30, 2026). The handoff says so plainly. If one turns up, send them `reader-packet.js`'s PDF.
  *Done when* the handoff gives the automated results and reviewer findings, says no person has read the questions,
  unresolved items have owners, and the [launch task](../../../vault/tasks/2026-12-05-boards-audit.md)
  has the accurate student-facing count. Preserve the existing release decision.
  *December 31, 2026.* [The report and handoff](reports/QB-26.md): 2,495 questions, about 2,500 to students. No person has read them. No key was wrong; 25 questions fixed, two added. Next is the launch, then QB-27.
  *January 1, 2027.* Sam asked for the [45 plain decisions nobody had tested](reports/launch-gaps.md): 2,540 questions.
- [ ] **QB-27 · After launch, and yearly.** The hub launches once, after QB-26 (Sam, 2026-12-29). The yearly check runs before then
  too. After launch, at the first useful aggregate sample, use [question health](../../../vault/reference/question-health.md)
  and Sam's feedback to review ambiguous questions, missed concepts and repeated cases. At the yearly check,
  reread the JCNDE's updates page and annual report for a new outline, and recheck time-sensitive facts and image rights.
  *Done when* the first review has a dated summary, Sam's decisions, retest results for fixes and a next review date
  in the vault. Record insufficient evidence honestly. Keep individual learner data out of the repo.
