---
type: task
status: in-progress
agent: Codex
pr: https://github.com/smcmurry6-source/study-hubs/pull/779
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
- [ ] QB-02. Tested size solution and growth estimate through 2,500 questions.
- [ ] QB-03. Dispositions for all original drafts.
- [ ] QB-04–07. Blueprint and answer-pattern review, source and image inventory, verified pilot.
- [ ] QB-08–14. Medicine, drugs, complex patients and professional practice.
- [ ] QB-15–18. Endodontics, prosthodontics, operative and the smaller clinical gaps.
- [ ] QB-19–22. Radiology, oral pathology, anatomy, physiology and research.
- [ ] QB-23–24. Linked cases, visual interpretation and license checks.
- [ ] QB-25–26. Repeated exams, study and game checks, clinical review packet and launch handoff.
- [ ] QB-27. First aggregate review and dated follow-up.

## Log

- 2026-12-29. Codex added the plan and measured both builds. Follow BUILD for the next available batch.
- 2026-12-29. Codex completed QB-01 in [#779](https://github.com/smcmurry6-source/study-hubs/pull/779). The checked inventory agrees with the snapshot.
  QB-02 starts with #776 and the all-drafts size failure.

## Outcome

The plan and inventory are complete. Follow BUILD for QB-02 through QB-27.
