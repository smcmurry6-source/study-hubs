---
type: task
status: in-progress
hub: boards
created: 2026-12-29
requested-by: Sam
due: 
waiting-on: 
agent: Claude Code
pr: 
---

# Check the 547 unpublished boards drafts

## Goal

Run the first check (stage 4) on the drafted second questions (`checked: null`, all 19 units), fix what it finds, and
add the ones that pass to the boards hub. Sam, 2026-12-29, after the audit of the published questions, asked whether to
do this next: "yes, check the drafts after this PR".

## Context

- Hub note: [boards](../hubs/boards.md). The work is on `claude/boards-hub`; how a session runs: `docs/boards/NEXT.md`
  there.
- The audit that came first: `docs/boards/reviews/audit-2026-12-29.md`. Its "Left to check" lists the drafts that carry
  an error it fixed in published questions, or cite a fact it changed. Check those against the fact as it reads now.
- Prompts already written under `docs/boards/verify/<unit>-second-r1/` were rendered before the audit changed facts:
  prepare them again with `tools/boards/check-items.mjs`.
- The audit also found three answer patterns to watch in drafts: the longest choice is rarely the answer, the shortest
  often is, and fixed-order questions key B or C far more than A or D.

## Done when

- [ ] Every draft checked (two passes on high-risk ones), fixed or dropped, with its verdicts under `docs/boards/verify/`
- [ ] Passing drafts marked `checked` and built into the hub
- [ ] CI passes
- [ ] Vault written back (`docs/boards/HISTORY.md` and `NEXT.md`, hub note, this note's Outcome)

## Log

- 2026-12-29: written.
- 2026-12-29: started. Fixed eight drafts the audit had flagged, then prepared the batches again (93 batches, 766 item
  checks) in `docs/boards/verify/<unit>-second-r1/`.

## Outcome
