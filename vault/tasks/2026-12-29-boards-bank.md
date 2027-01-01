---
type: task
status: in-progress
agent: Codex, Claude Code
pr: https://github.com/smcmurry6-source/study-hubs/pull/790
hub: boards
created: 2026-12-29
requested-by: Sam
---

# Expand and verify the INBDE question bank

## Goal

Give students more distinct clinical decisions, more images to interpret and better coverage of the exam blueprint.
The working goal is about 2,500 checked questions. Sam asked for the plan in the repo so any AI agent can continue it.

## Context

Start with the [Boards hub](../hubs/boards.md), the [plan](../../docs/boards/bank/README.md)
and its [ordered briefs](../../docs/boards/bank/BUILD.md) on `claude/boards-hub`.
The [audit](../../docs/boards/reviews/audit-2026-12-29.md) came first.
[PR #776](https://github.com/smcmurry6-source/study-hubs/pull/776) owns the original 547 drafts.
Use its evidence and the review task, wherever filed, before touching those IDs.
The [launch checklist](2026-12-05-boards-audit.md) stays separate.

## Done when

- [x] QB-00. The plan, counts, work order, review process and resume prompt are in the repo.
- [x] QB-01. [Reproducible inventory](../../docs/boards/bank/reports/QB-01.md) and tests.
- [x] QB-02. [Tested size solution](../../docs/boards/bank/reports/QB-02.md) and growth estimate through 2,500 questions (#783).
- [x] QB-03. The 39 waiting questions published and the 32 that did not pass resolved: 31 fixed, one dropped ([report](../../docs/boards/bank/reports/QB-03.md)).
- [x] QB-04. The [topic map](../../docs/boards/bank/reports/QB-04.md): 1,804 decisions, 674 of them not tested yet.
- [x] QB-05. The [audit's leftovers](../../docs/boards/bank/reports/QB-05.md): 61 questions reworded, 461 tags corrected, each leftover fixed or owned.
- [x] QB-06. The [image inventory](../../docs/boards/bank/reports/QB-06.md): 18 checked images saved, 44 open image slots with owners.
- [x] QB-07. [The pilot](../../docs/boards/bank/reports/QB-07.md): 14 published, a batch costs about 17% of a 5-hour window.
- [x] QB-19. [Radiology](../../docs/boards/bank/reports/QB-19.md): 57 added, 25 of them needing their image.
- [x] [QB-13-01](../../docs/boards/bank/reports/QB-13.md). Nine new professionalism standalones, one duplicate retired and the remaining prof pairs settled.
- [x] [QB-13-02](../../docs/boards/bank/reports/QB-13.md) ([#817](https://github.com/smcmurry6-source/study-hubs/pull/817)). 9 new professionalism standalones, 7 in Practice and Profession.
- [x] [QB-13-03](../../docs/boards/bank/reports/QB-13.md) ([#835](https://github.com/smcmurry6-source/study-hubs/pull/835)). Ten new professionalism standalones, nine in Practice and Profession.
- [x] [QB-13-04](../../docs/boards/bank/reports/QB-13.md) ([#839](https://github.com/smcmurry6-source/study-hubs/pull/839)). Ten new professionalism standalones, nine in Practice and Profession.
- [x] [QB-13-05](../../docs/boards/bank/reports/QB-13.md). Ten more professionalism standalones, all in Practice and Profession.
- [x] [QB-13-06](../../docs/boards/bank/reports/QB-13.md#qb-13-06). Five new professionalism standalones, four in Practice and Profession. Retired 0268.
- [x] [QB-13-07](../../docs/boards/bank/reports/QB-13.md#qb-13-07). Added the final professionalism standalone in Practice and Profession.
- [x] QB-20. [Oral pathology](../../docs/boards/bank/reports/QB-20.md): 67 added and three repeats retired, 16 of them needing their image.
- [x] QB-23. [Eight linked cases](../../docs/boards/bank/reports/QB-23.md), 32 questions with the pilot. ([#867](https://github.com/smcmurry6-source/study-hubs/pull/867) was the last.)
- [x] QB-24. Images for the questions and cases we have: all 25 cases and all 50 standalones need theirs. (So far: [QB-24-01](../../docs/boards/bank/reports/QB-24.md), six more questions that need their image, [QB-24-02](../../docs/boards/bank/reports/QB-24.md#qb-24-02), three more cases, and [QB-24-03](../../docs/boards/bank/reports/QB-24.md#qb-24-03), two more cases and the loose ends, and [QB-24-04](../../docs/boards/bank/reports/QB-24.md#qb-24-04), four more cases and the last standalone, and [QB-24-05](../../docs/boards/bank/reports/QB-24.md#qb-24-05), the last four cases.)
- [x] (Done in QB-26: `b-physio-0170` and `b-physio-0171`.) Physiology's last two questions, `t-physio-043` (why a nitrous oxide gauge can't be trusted) and `t-physio-046` (reading a plaque pH curve). Both drafts failed their last read ([QB-21-03](../../docs/boards/bank/reports/QB-21.md#qb-21-03)), so each needs a new idea. No chain has them now.
- [x] QB-08. [Pharmacology](../../docs/boards/bank/reports/QB-08.md): 98 added in seven batches, 148 of 149 planned.
- [x] QB-12, QB-13, QB-14, QB-09. The practice, patients and drugs. ([QB-09](../../docs/boards/bank/reports/QB-09.md) is done: 26 of 26. [QB-12](../../docs/boards/bank/reports/QB-12.md) is done: 30, one over its 29. [QB-14](../../docs/boards/bank/reports/QB-14.md) is done: 9, one over its 8. [QB-13](../../docs/boards/bank/reports/QB-13.md#qb-13-07) gained all 53, including a net 47 in Practice and Profession.)
- [x] Trial the leaner review on the next batch and tell Sam its cost, rounds and helpers against earlier batches ([how it compares](../../docs/boards/bank/reports/QB-19.md#the-trial)).
- QB-28, the checkpoint at 2,000: **dropped** (Sam, 2026-12-30: Sam is not going to read the questions).
- [x] QB-10, QB-11, QB-21, QB-22. Foundations and evidence. (QB-10 is done, 2026-12-31. [QB-11](../../docs/boards/bank/reports/QB-11.md) is done: 16. QB-21 so far: [all 31 in anatomy](../../docs/boards/bank/reports/QB-21.md); physiology has 16 of its 18, [QB-21-03](../../docs/boards/bank/reports/QB-21.md#qb-21-03); QB-22 is done: [nine in research](../../docs/boards/bank/reports/QB-22.md).)
- [x] (Done in QB-09-02, #846.) Fact `LA-23` (anesthesia): its AAPD quote is broken up by a table in the PDF's text, so `check-quotes.mjs --fact LA-23` says missing. The claim is right. Swap in the sentence `ERP-14` quotes from the same page (found in QB-21-02; the pharm chain owns the unit, so QB-09 can do it).
- [x] (Done in QB-12-02, #856.) Facts `LA-6`, `LA-14`, `LA-29` and `LA-30` (anesthesia): a full `check-quotes.mjs` run also calls quotes of theirs missing (found in QB-21-03, not looked into; the pharm chain owns the unit).
- [x] (`FIN-14` was done in QB-26: the pages moved on to 2025 data, so the fact and notes did too.) (Only `FIN-14` was left: `EM-6`, `LA-31` and `VC-10` were repaired in QB-12-02, #856.) Four more facts whose quotes a full `check-quotes.mjs` run on 2026-12-31 calls missing (found in QB-22, not looked into; each belongs to its unit's chain): `FIN-14` (public health: CMS and ADA spending pages), `EM-6` (medically complex: CDC stroke page), `LA-31` and `VC-10` (anesthesia). First see whether the page changed or its text is only broken up by a table, then whether the claim still holds. (A sixth, `MG-5` in perio, was repaired in QB-23-D, [#851](https://github.com/smcmurry6-source/study-hubs/pull/851).)
- [x] [QB-15-01](../../docs/boards/bank/reports/QB-15.md). Twelve endodontics questions, text only.
- [x] [QB-15-02](../../docs/boards/bank/reports/QB-15.md#qb-15-02). Twelve more, one of them needing its image.
- [x] [QB-15-03](../../docs/boards/bank/reports/QB-15.md#qb-15-03). Eleven more, text only. One was dropped.
- [x] [QB-15-04](../../docs/boards/bank/reports/QB-15.md#qb-15-04). Twelve more, text only.
- [x] [QB-15-05](../../docs/boards/bank/reports/QB-15.md#qb-15-05). Eleven more, text only. One was dropped.
- [x] [QB-15-06](../../docs/boards/bank/reports/QB-15.md#qb-15-06). Twelve more, text only.
- [x] [QB-15-07](../../docs/boards/bank/reports/QB-15.md#qb-15-07). Thirteen more, text only.
- [x] [QB-15-08](../../docs/boards/bank/reports/QB-15.md#qb-15-08). Ten more, text only. One was dropped. **QB-15 is done.**
- [x] [QB-16-01](../../docs/boards/bank/reports/QB-16.md#qb-16-01). Thirteen prosthodontics questions, text only.
- [x] [QB-16-02](../../docs/boards/bank/reports/QB-16.md#qb-16-02). Twelve more, text only. One was dropped.
- [x] [QB-16-03](../../docs/boards/bank/reports/QB-16.md#qb-16-03). Thirteen more, text only. One was dropped.
- [x] [QB-16-04](../../docs/boards/bank/reports/QB-16.md#qb-16-04). Twelve more, text only. None was dropped.
- [x] [QB-16-05](../../docs/boards/bank/reports/QB-16.md#qb-16-05). Twelve more, text only. None was dropped.
- [x] [QB-16-06](../../docs/boards/bank/reports/QB-16.md#qb-16-06). Twelve more, text only. None was dropped. **QB-16 is done.**
- [x] [QB-17-01](../../docs/boards/bank/reports/QB-17.md#qb-17-01). Twelve operative and prevention questions, text only. None was dropped.
- [x] [QB-17-02](../../docs/boards/bank/reports/QB-17.md#qb-17-02). Eleven more, text only. One was dropped.
- [x] [QB-17-03](../../docs/boards/bank/reports/QB-17.md#qb-17-03). Eleven more, text only. None was dropped.
- [x] [QB-17-04](../../docs/boards/bank/reports/QB-17.md#qb-17-04). Eight more, text only. None was dropped. **QB-17 is done.**
- [x] [QB-18-01](../../docs/boards/bank/reports/QB-18.md#qb-18-01). Eleven oral surgery questions, text only. None was dropped.
- [x] [QB-18-02](../../docs/boards/bank/reports/QB-18.md#qb-18-02). Four perio, three pediatrics and three ortho questions, text only. None was dropped. **QB-18 is done, and the endo chain with it.**
- [x] (Done in QB-26.) Make `tools/boards/lint-core.cjs` fail a question whose `fmt` isn't exactly `except`, `not` or `least`. One was saved as `EXCEPT`, and the question bank's EXCEPT filter missed it (fixed in QB-17-02).
- [x] [QB-25](../../docs/boards/bank/reports/QB-25.md). Repeated exams, and the study, review, game and device checks. Five bugs in the hub's code fixed; no question changed.
- [x] [QB-26](../../docs/boards/bank/reports/QB-26.md). The recount, the remaining blueprint differences and the launch handoff. 2,495 questions.
- [x] [The launch gaps](../../docs/boards/bank/reports/launch-gaps.md) (Sam, 2027-01-01). One question for each of the 45 plain decisions that had none. 2,540 questions.
- [ ] QB-27. First aggregate review and dated follow-up, after the launch. It also has what [QB-26 left open](../../docs/boards/bank/reports/QB-26.md#whats-open-and-who-has-it):
  the 75 untested decisions, new questions for FK4, FK5, FK2 and FK10 first, 37 partly verified facts, three perio sources, the readers' wording notes, and more cases.
- [x] Sam's two calls from QB-05 ("Go with your recommendation on answer order. Near repeats can be removed"): 17 near-repeats
  retired and 22 questions shuffle ([report](../../docs/boards/bank/reports/near-repeats.md)).
- [ ] The other 57 near-repeats, and answers in the middle of number scales: each writing brief settles its unit's. (Radiology's four pairs stay.)
- [x] Sam's calls: the size limit is 2.2 MB (2026-12-29), and no dentist or faculty reader is available, so the work goes on without one (2026-12-30).
- [x] The pilot's [small notes](../../docs/boards/bank/reports/QB-07.md#the-review), with QB-24. (#863; `b-rad-0199` stays as it is, right at the 65% limit.)
- [x] (Done by #70 at the launch, 2027-01-01: the card is gone and the live one says "About 2,500 questions".) On `main`, the dashboard's Coming soon tab (`hubs.js`, `soon`) says about 1,200 questions and "Boards (INBDE)". Update it to the 2,500 goal and "INBDE Hub" (this branch's `hubs.js` has the name). **At the launch, not before** (Sam, 2026-12-31: "Leave it for the launch"): #70's merge does it, or it goes with the card.

## Log

- 2026-12-29. Codex added the plan and measured both builds. Follow BUILD for the next available batch.
- 2026-12-29. Codex completed QB-01 in [#779](https://github.com/smcmurry6-source/study-hubs/pull/779). The checked inventory agrees with the snapshot.
  QB-02 starts with #776 and the all-drafts size failure.
- 2026-12-29. Sam asked Claude Code to review and revise the plan: Bootcamp's proportions at about 2,500, nothing good taken out,
  a topic map from the exam's own documents, a batch audit, images first and a checkpoint at 2,000. No question changed.

- 2026-12-29. Claude Code did QB-02's room and growth test in [#783](https://github.com/smcmurry6-source/study-hubs/pull/783) ([report](../../docs/boards/bank/reports/QB-02.md)). Nothing was taken out and
  the 39 fit. Sam raised the size limit to 2.2 MB for 2,500. Next is QB-03.
- 2026-12-30. Claude Code finished the drafts in [#784](https://github.com/smcmurry6-source/study-hubs/pull/784) ([report](../../docs/boards/bank/reports/QB-03.md)): 70 more published, 1,748 in all. Next is QB-04.
- 2026-12-30. Claude Code built the topic map in [#786](https://github.com/smcmurry6-source/study-hubs/pull/786) ([report](../../docs/boards/bank/reports/QB-04.md)) and moved 31 planned
  additions out of general pathology. Next is QB-05.
- 2026-12-30. Claude Code closed the audit's leftovers in [#787](https://github.com/smcmurry6-source/study-hubs/pull/787) ([report](../../docs/boards/bank/reports/QB-05.md)). No answer key was wrong. Next is QB-06.
- 2026-12-30. Claude Code retired 17 near-repeats in [#788](https://github.com/smcmurry6-source/study-hubs/pull/788) on Sam's OK. 1,731 published.
- 2026-12-30. Claude Code did the image inventory in [#789](https://github.com/smcmurry6-source/study-hubs/pull/789) ([report](../../docs/boards/bank/reports/QB-06.md)). Only 4 of the 27 image questions need their image. Next is QB-07.
- 2026-12-30. Claude Code did the pilot in [#790](https://github.com/smcmurry6-source/study-hubs/pull/790) ([report](../../docs/boards/bank/reports/QB-07.md)): 14 published, 1,745 in all. Next is QB-19-02.
- 2026-12-30. Claude Code did QB-19-02 in [#791](https://github.com/smcmurry6-source/study-hubs/pull/791) ([report](../../docs/boards/bank/reports/QB-19.md)): nine radiology questions, 1,754 in all. Next is QB-19-03.
- 2026-12-30. Claude Code did QB-19-03 in [#792](https://github.com/smcmurry6-source/study-hubs/pull/792) ([report](../../docs/boards/bank/reports/QB-19.md)): ten radiology questions, 1,764 in all. Next is QB-19-04.
- 2026-12-30. Claude Code did QB-19-04 in [#794](https://github.com/smcmurry6-source/study-hubs/pull/794) ([report](../../docs/boards/bank/reports/QB-19.md)): ten radiology questions, 1,774 in all. Next is QB-19-05.
- 2026-12-30. Claude Code did QB-19-05 in [#796](https://github.com/smcmurry6-source/study-hubs/pull/796) ([report](../../docs/boards/bank/reports/QB-19.md)): ten radiology questions, 1,784 in all. QB-19-06 is on hold: Sam is having the plan rewritten.

- 2026-12-30. Sam asked for fewer review rounds, same 2,500 goal. REVIEW changed; the next batch is the trial (compare its cost).

- 2026-12-30. The pause is over: the new review is in (#797) and the chain restarts at QB-19-06.
- 2026-12-30. Claude Code did QB-19-06 in [#798](https://github.com/smcmurry6-source/study-hubs/pull/798) ([report](../../docs/boards/bank/reports/QB-19.md#qb-19-06)): eight radiology questions, 1,792 in all. QB-19 is done. Next is QB-20-01.
- 2026-12-30. Claude Code did QB-20-01 in [#800](https://github.com/smcmurry6-source/study-hubs/pull/800) ([report](../../docs/boards/bank/reports/QB-20.md)): ten oral pathology questions, 1,802 in all. Next is QB-20-02.
- 2026-12-30. Claude Code did QB-20-02 in [#804](https://github.com/smcmurry6-source/study-hubs/pull/804) ([report](../../docs/boards/bank/reports/QB-20.md#qb-20-02)): eleven oral pathology questions and three repeats retired, 1,810 in all. Next is QB-20-03.
- 2026-12-30. Claude Code did QB-20-03 in [#805](https://github.com/smcmurry6-source/study-hubs/pull/805) ([report](../../docs/boards/bank/reports/QB-20.md#qb-20-03)): eleven oral pathology questions, 1,821 in all. Next is QB-20-04.
- 2026-12-30. Claude Code did QB-20-04 in [#807](https://github.com/smcmurry6-source/study-hubs/pull/807) ([report](../../docs/boards/bank/reports/QB-20.md#qb-20-04)): twelve oral pathology questions, 1,833 in all. Next is QB-20-05.
- 2026-12-30. Claude Code did QB-20-05 in [#808](https://github.com/smcmurry6-source/study-hubs/pull/808) ([report](../../docs/boards/bank/reports/QB-20.md#qb-20-05)): eleven oral pathology questions, 1,844 in all. Next is QB-20-06.
- 2026-12-30. Claude Code did QB-20-06 in [#809](https://github.com/smcmurry6-source/study-hubs/pull/809) ([report](../../docs/boards/bank/reports/QB-20.md#qb-20-06)): twelve oral pathology questions, 1,856 in all. QB-20 is done. Next is QB-23, case B.
- 2026-12-30. Claude Code did case B of QB-23 in [#812](https://github.com/smcmurry6-source/study-hubs/pull/812) ([report](../../docs/boards/bank/reports/QB-23.md)): four linked questions about two drug lists that disagree, 1,868 in all with QB-13-01. Case C is next, at the end of the general pathology chain.

- 2026-12-30. Sam said Codex may do QB-13 alongside the Claude chain ([one chain per subject](../../docs/boards/bank/BUILD.md#one-chain-per-subject)).
- 2026-12-30. Claude Code did QB-15-01 in [#816](https://github.com/smcmurry6-source/study-hubs/pull/816) ([report](../../docs/boards/bank/reports/QB-15.md)): twelve endodontics questions, 1,893 in all. Next in that chain is QB-15-02.
- 2026-12-30. The pharm chain did QB-08-01 in [#815](https://github.com/smcmurry6-source/study-hubs/pull/815) ([report](../../docs/boards/bank/reports/QB-08.md)): thirteen pharmacology questions, 1,881 in all. Next in its row is QB-08-02.
- 2026-12-30. Claude Code (the gpath chain) did QB-10-01 in [#814](https://github.com/smcmurry6-source/study-hubs/pull/814) ([report](../../docs/boards/bank/reports/QB-10.md)): thirteen general pathology questions, 1,915 in all. Next is QB-10-02.
- 2026-12-30. Claude Code did QB-15-02 in [#820](https://github.com/smcmurry6-source/study-hubs/pull/820) ([report](../../docs/boards/bank/reports/QB-15.md#qb-15-02)): twelve endodontics questions, 1,927 in all. Next in that chain is QB-15-03.
- 2026-12-30. The pharm chain did QB-08-02 in [#819](https://github.com/smcmurry6-source/study-hubs/pull/819) ([report](../../docs/boards/bank/reports/QB-08.md#qb-08-02)): fourteen pharmacology questions, two repeats out, 1,939 in all. Next in its row is QB-08-03.
- 2026-12-30. Claude Code (the gpath chain) did QB-10-02 in [#821](https://github.com/smcmurry6-source/study-hubs/pull/821) ([report](../../docs/boards/bank/reports/QB-10.md#qb-10-02)): thirteen general pathology questions, 1,952 in all. Next is QB-10-03.
- 2026-12-30. Claude Code did QB-15-03 in [#822](https://github.com/smcmurry6-source/study-hubs/pull/822) ([report](../../docs/boards/bank/reports/QB-15.md#qb-15-03)): eleven endodontics questions, one dropped, 1,963 in all. Next in that chain is QB-15-04.
- 2026-12-30. The pharm chain did QB-08-03 in [#823](https://github.com/smcmurry6-source/study-hubs/pull/823) ([report](../../docs/boards/bank/reports/QB-08.md#qb-08-03)): fourteen pharmacology questions, 1,977 in all. Next in its row is QB-08-04.
- 2026-12-31. Claude Code (the gpath chain) did QB-10-03 in [#824](https://github.com/smcmurry6-source/study-hubs/pull/824) ([report](../../docs/boards/bank/reports/QB-10.md#qb-10-03)): thirteen general pathology questions, 1,990 in all. Next is QB-10-04.
- 2026-12-31. Claude Code did QB-15-04 in [#826](https://github.com/smcmurry6-source/study-hubs/pull/826) ([report](../../docs/boards/bank/reports/QB-15.md#qb-15-04)): twelve endodontics questions, 2,002 in all. Next in that chain is QB-15-05.
- 2026-12-31. The pharm chain did QB-08-04 in [#825](https://github.com/smcmurry6-source/study-hubs/pull/825) ([report](../../docs/boards/bank/reports/QB-08.md#qb-08-04)): thirteen pharmacology questions, one draft dropped, 2,015 in all. Next in its row is QB-08-05.
- 2026-12-31. Claude Code (the gpath chain) did QB-10-04 in [#827](https://github.com/smcmurry6-source/study-hubs/pull/827) ([report](../../docs/boards/bank/reports/QB-10.md#qb-10-04)): thirteen general pathology questions, 2,028 in all. Next is QB-10-05.
- 2026-12-31. Claude Code (the gpath chain) did QB-10-05 in [#830](https://github.com/smcmurry6-source/study-hubs/pull/830) ([report](../../docs/boards/bank/reports/QB-10.md#qb-10-05)): thirteen general pathology questions, 2,052 in all. Next is QB-10-06.
- 2026-12-31. Claude Code did QB-15-05 in [#828](https://github.com/smcmurry6-source/study-hubs/pull/828) ([report](../../docs/boards/bank/reports/QB-15.md#qb-15-05)): eleven endodontics questions, one dropped, 2,039 in all. Next in that chain is QB-15-06.
- 2026-12-31. The pharm chain did QB-08-05 in [#829](https://github.com/smcmurry6-source/study-hubs/pull/829) ([report](../../docs/boards/bank/reports/QB-08.md#qb-08-05)): fourteen pharmacology questions, 2,066 in all. Next in its row is QB-08-06.
- 2026-12-31. Claude Code did QB-15-06 in [#831](https://github.com/smcmurry6-source/study-hubs/pull/831) ([report](../../docs/boards/bank/reports/QB-15.md#qb-15-06)): twelve endodontics questions, 2,078 in all. Next in that chain is QB-15-07.
- 2026-12-31. Claude Code (the gpath chain) did QB-10-06 in [#832](https://github.com/smcmurry6-source/study-hubs/pull/832) ([report](../../docs/boards/bank/reports/QB-10.md#qb-10-06)): twelve general pathology questions, 2,090 in all. Next is QB-10-07.
- 2026-12-31. The pharm chain did QB-08-06 in [#833](https://github.com/smcmurry6-source/study-hubs/pull/833) ([report](../../docs/boards/bank/reports/QB-08.md#qb-08-06)): fourteen pharmacology questions, 2,104 in all. Next in its row is QB-08-07.
- 2026-12-31. Claude Code did QB-15-07 in [#834](https://github.com/smcmurry6-source/study-hubs/pull/834) ([report](../../docs/boards/bank/reports/QB-15.md#qb-15-07)): thirteen endodontics questions, 2,117 in all. Next in that chain is QB-15-08.
- 2026-12-31. Claude Code (the gpath chain) did QB-10-07 in [#836](https://github.com/smcmurry6-source/study-hubs/pull/836) ([report](../../docs/boards/bank/reports/QB-10.md#qb-10-07)): thirteen general pathology questions, 2,140 in all. General pathology is done. Next is QB-21-01, anatomy.
- 2026-12-31. Claude Code did QB-15-08 in [#838](https://github.com/smcmurry6-source/study-hubs/pull/838) ([report](../../docs/boards/bank/reports/QB-15.md#qb-15-08)): ten endodontics questions, one dropped, 2,150 in all. **QB-15 is done.** Next in that chain is QB-16-01.
- 2026-12-31. Claude Code (the gpath chain) did QB-21-01 in [#840](https://github.com/smcmurry6-source/study-hubs/pull/840) ([report](../../docs/boards/bank/reports/QB-21.md#qb-21-01)): sixteen anatomy questions, 2,166 in all. Next is QB-21-02.
- 2026-12-31. The pharm chain did QB-08-07 in [#837](https://github.com/smcmurry6-source/study-hubs/pull/837) ([report](../../docs/boards/bank/reports/QB-08.md#qb-08-07)): sixteen pharmacology questions, 2,182 in all. QB-08 is done, and next in its row is QB-09-01.
- 2026-12-31. Claude Code (the endo chain) did QB-16-01 in [#841](https://github.com/smcmurry6-source/study-hubs/pull/841) ([report](../../docs/boards/bank/reports/QB-16.md#qb-16-01)): thirteen prosthodontics questions, 2,195 in all. Next in that chain is QB-16-02, which Sam has to start: this was the last session the chain could launch.
- 2026-12-31. Claude Code (the gpath chain) did QB-21-02 in [#842](https://github.com/smcmurry6-source/study-hubs/pull/842) ([report](../../docs/boards/bank/reports/QB-21.md#qb-21-02)): fifteen anatomy questions, 2,210 in all. Anatomy is done. Next is QB-21-03, physiology.
- 2026-12-31. The pharm chain did QB-09-01 in [#843](https://github.com/smcmurry6-source/study-hubs/pull/843) ([report](../../docs/boards/bank/reports/QB-09.md#qb-09-01)): twelve anesthesia questions, one draft dropped, 2,222 in all. Next in its row is QB-09-02.
- 2026-12-31. Claude Code (the endo chain) did QB-16-02 in [#844](https://github.com/smcmurry6-source/study-hubs/pull/844) ([report](../../docs/boards/bank/reports/QB-16.md#qb-16-02)): twelve prosthodontics questions, one dropped, 2,234 in all. Next in that chain is QB-16-03.
- 2026-12-31. The pharm chain did QB-09-02 in [#846](https://github.com/smcmurry6-source/study-hubs/pull/846) ([report](../../docs/boards/bank/reports/QB-09.md#qb-09-02)): fourteen anesthesia questions, 2,248 in all. QB-09 is done, and next in its row is QB-12-01.
- 2026-12-31. Claude Code (the gpath chain) did QB-21-03 in [#845](https://github.com/smcmurry6-source/study-hubs/pull/845) ([report](../../docs/boards/bank/reports/QB-21.md#qb-21-03)): sixteen physiology questions, two drafts dropped, 2,264 in all. QB-21 is done. Next is QB-22.
- 2026-12-31. The pharm chain did QB-12-01 in [#848](https://github.com/smcmurry6-source/study-hubs/pull/848) ([report](../../docs/boards/bank/reports/QB-12.md#qb-12-01)): fourteen questions on complex patients, 2,332 in all. Next in its row is QB-12-02.
- 2026-12-31. Claude Code (the endo chain) did QB-16-03 in [#847](https://github.com/smcmurry6-source/study-hubs/pull/847) ([report](../../docs/boards/bank/reports/QB-16.md#qb-16-03)): thirteen prosthodontics questions, one dropped, 2,277 in all. Next in that chain is QB-16-04.
- 2026-12-31. Claude Code (the gpath chain) did QB-22 in [#849](https://github.com/smcmurry6-source/study-hubs/pull/849) ([report](../../docs/boards/bank/reports/QB-22.md)): nine research questions, 2,286 in all. QB-22 is done. Next is QB-23, case D, because case C's unit is busy.
- 2026-12-31. Claude Code (the endo chain) did QB-16-04 in [#850](https://github.com/smcmurry6-source/study-hubs/pull/850) ([report](../../docs/boards/bank/reports/QB-16.md#qb-16-04)): twelve prosthodontics questions, none dropped, 2,298 in all. Next in that chain is QB-16-05.
- 2026-12-31. Claude Code (the gpath chain) did case D of QB-23 in [#851](https://github.com/smcmurry6-source/study-hubs/pull/851) ([report](../../docs/boards/bank/reports/QB-23.md#qb-23-d)): four linked questions about bone loss read against age, 2,302 in all. Case E is next.
- 2026-12-31. Claude Code (the endo chain) did QB-16-05 in [#852](https://github.com/smcmurry6-source/study-hubs/pull/852) ([report](../../docs/boards/bank/reports/QB-16.md#qb-16-05)): twelve prosthodontics questions, none dropped, 2,314 in all. It also repaired `EN-72`. Next in that chain is QB-16-06.
- 2026-12-31. Claude Code (the gpath chain) did case E of QB-23 in [#853](https://github.com/smcmurry6-source/study-hubs/pull/853) ([report](../../docs/boards/bank/reports/QB-23.md#qb-23-e)): four linked questions about a suspicious patch, 2,318 in all. Case F is next.
- 2026-12-31. Claude Code (the gpath chain) did case F of QB-23 in [#854](https://github.com/smcmurry6-source/study-hubs/pull/854) ([report](../../docs/boards/bank/reports/QB-23.md#qb-23-f)): four linked questions about a child's late and missing teeth, 2,336 in all. Case G is next.
- 2026-12-31. The pharm chain did QB-12-02 in [#856](https://github.com/smcmurry6-source/study-hubs/pull/856) ([report](../../docs/boards/bank/reports/QB-12.md#qb-12-02)): sixteen questions on complex patients, 2,352 in all. QB-12 is done, and next in its row is QB-14-01.
- 2026-12-31. Claude Code (the gpath chain) did case G of QB-23 in [#857](https://github.com/smcmurry6-source/study-hubs/pull/857) ([report](../../docs/boards/bank/reports/QB-23.md#qb-23-g)): four linked questions about a wisdom tooth near the nerve, 2,356 in all. Cases C and H are left, then QB-24.
- 2026-12-31. The pharm chain did QB-14-01 in [#858](https://github.com/smcmurry6-source/study-hubs/pull/858) ([report](../../docs/boards/bank/reports/QB-14.md)): nine questions on infection control, 2,365 in all. QB-14 is done, and next in its row is QB-11-01.
- 2026-12-31. Claude Code (the gpath chain) did case H of QB-23 in [#859](https://github.com/smcmurry6-source/study-hubs/pull/859) ([report](../../docs/boards/bank/reports/QB-23.md#qb-23-h)): four linked questions about two spots of early decay on a bitewing, 2,369 in all. Case C is left, then QB-24.
- 2026-12-31. Claude Code (the gpath chain) did QB-24-01 in [#861](https://github.com/smcmurry6-source/study-hubs/pull/861) ([report](../../docs/boards/bank/reports/QB-24.md)): twelve questions reworded, six of which now need their image, 2,369 in all. Case C or QB-24-02 is next.
- 2026-12-31. Claude Code (the gpath chain) did QB-24-02 in [#862](https://github.com/smcmurry6-source/study-hubs/pull/862) ([report](../../docs/boards/bank/reports/QB-24.md#qb-24-02)): three published cases got a picture that one of their questions needs, ten questions changed, 2,369 in all. Case C or QB-24-03 is next.
- 2026-12-31. The pharm chain did QB-11-01 in [#860](https://github.com/smcmurry6-source/study-hubs/pull/860) ([report](../../docs/boards/bank/reports/QB-11.md)): sixteen questions on microbiology and immunity, 2,385 in all. QB-11 is done, and with it the whole pharm row (QB-08, QB-09, QB-12, QB-14, QB-11).
- 2026-12-31. Claude Code (the endo chain) did QB-16-06 in [#855](https://github.com/smcmurry6-source/study-hubs/pull/855) ([report](../../docs/boards/bank/reports/QB-16.md#qb-16-06)): twelve prosthodontics questions, none dropped, 2,397 in all. **QB-16 is done.** Next in that chain is QB-17-01.
- 2026-12-31. Claude Code (the gpath chain) did QB-24-03 in [#863](https://github.com/smcmurry6-source/study-hubs/pull/863) ([report](../../docs/boards/bank/reports/QB-24.md#qb-24-03)): two more published cases and one standalone need their image, fifteen questions changed, 2,407 in all. Case C is next, then QB-24-04.
- 2026-12-31. Claude Code (the endo chain) did QB-17-01 in [#865](https://github.com/smcmurry6-source/study-hubs/pull/865) ([report](../../docs/boards/bank/reports/QB-17.md#qb-17-01)): twelve operative and prevention questions, none dropped, 2,419 in all. Next in that chain is QB-17-02.
- 2026-12-31. Claude Code (the gpath chain) did case C of QB-23 in [#867](https://github.com/smcmurry6-source/study-hubs/pull/867) ([report](../../docs/boards/bank/reports/QB-23.md#qb-23-c)): four linked questions about the teeth that would hold a bridge, 2,433 in all. **QB-23 is done.** Next in that chain is QB-24-04.
- 2026-12-31. Claude Code (the endo chain) did QB-17-02 in [#868](https://github.com/smcmurry6-source/study-hubs/pull/868) ([report](../../docs/boards/bank/reports/QB-17.md#qb-17-02)): eleven operative and prevention questions, one dropped, 2,444 in all. Next in that chain is QB-17-03.
- 2026-12-31. Claude Code (the gpath chain) did QB-24-04 in [#869](https://github.com/smcmurry6-source/study-hubs/pull/869) ([report](../../docs/boards/bank/reports/QB-24.md#qb-24-04)): four more published cases and one standalone need their image, one question added and fifteen changed, 2,445 in all. Next in that chain is QB-24-05.
- 2026-12-31. Claude Code (the endo chain) did QB-17-03 in [#870](https://github.com/smcmurry6-source/study-hubs/pull/870) ([report](../../docs/boards/bank/reports/QB-17.md#qb-17-03)): eleven operative and prevention questions, none dropped, 2,456 in all. Next in that chain is QB-17-04, and Sam starts it: the chain reached the limit on sessions starting sessions.
- 2026-12-31. Claude Code (the gpath chain) did QB-24-05 in [#873](https://github.com/smcmurry6-source/study-hubs/pull/873) ([report](../../docs/boards/bank/reports/QB-24.md#qb-24-05)): the last four cases need their image, two questions added and nine changed, 2,458 in all. **QB-24 is done, and the gpath row with it,** except two physiology questions.
- 2026-12-31. Claude Code (the endo chain) did QB-17-04 in [#874](https://github.com/smcmurry6-source/study-hubs/pull/874) ([report](../../docs/boards/bank/reports/QB-17.md#qb-17-04)): eight operative and prevention questions, none dropped, 2,466 in all. **QB-17 is done.** Next in that chain is QB-18-01.
- 2026-12-31. Claude Code (the endo chain) did QB-18-01 in [#875](https://github.com/smcmurry6-source/study-hubs/pull/875) ([report](../../docs/boards/bank/reports/QB-18.md#qb-18-01)): eleven oral surgery questions, none dropped, 2,477 in all. Next in that chain is QB-18-02, perio.
- 2026-12-31. Claude Code (the endo chain) did QB-18-02 in [#877](https://github.com/smcmurry6-source/study-hubs/pull/877) ([report](../../docs/boards/bank/reports/QB-18.md#qb-18-02)): ten perio, pediatrics and ortho questions, none dropped, 2,492 in all. **QB-18 is done.** The endo chain stops here.
- 2026-12-31. Claude Code did QB-25 in [#879](https://github.com/smcmurry6-source/study-hubs/pull/879) ([report](../../docs/boards/bank/reports/QB-25.md)): 3,000 practice exams drawn, cases no longer come back too soon, and four smaller bugs fixed. Next is QB-26.

## Outcome

The plan, inventory, room, drafts, topic map, image inventory and pilot are done. Follow BUILD for the rest.
- 2026-12-31. Codex completed [QB-13-05](../../docs/boards/bank/reports/QB-13.md). Professionalism reached 137 of 143 standalones. The next free ID is b-prof-0268.
- 2026-12-31. Codex finished QB-13-06 with 142 standalones and 21 case questions. One standalone remained.
- 2026-12-31. Sam reopened the last slot. Codex completed QB-13-07 at 143 standalones and 21 case questions. The Codex chain stops here.
- 2026-12-31. Claude Code did QB-26 in [#882](https://github.com/smcmurry6-source/study-hubs/pull/882) ([report](../../docs/boards/bank/reports/QB-26.md)): recounted at 2,495, 179 questions read, 25 fixed, two added, no wrong key. Only QB-27 is left, after the launch.
