---
type: task
status: blocked
hub: boards
created: 2027-01-01
requested-by: Sam
due:
waiting-on: Sam (a couple more updates to Crown Harbor first)
agent:
pr:
---

# Two trailers: the INBDE Hub and Crown Harbor

## Goal

Sam, 2027-01-01, asked for two short trailers, then paused them the same day: "I think I'm going to make a couple more
updates to the game first." **Don't start until Sam says so**, so the footage shows the updated game.

1. **The INBDE Hub**, hosted by Timmy "as normal": how the questions were made, how they were checked and verified, and the
   sources behind them ("communicate that these are good questions"), a little about the hub, and very briefly Crown Harbor
   as part of it.
2. **Crown Harbor**, a gameplay trailer: what it is and how it works, where its questions come from, that you can keep
   playing, some gameplay, and a little of the story, "to kind of get you intrigued about what the heck is going on".

"It shouldn't be too long, but just enough to kind of get the idea."

## Context

- Hub note: [boards](../hubs/boards.md). Students see "INBDE Hub".
- **What the first trailer may say about the questions.** AI wrote them from public sources and AI reviewers checked them.
  **No dentist, professor or other person has read them, so it can't say or suggest one has**
  ([QB-26](../../docs/boards/bank/reports/QB-26.md)); the About page's "How it was made" has the wording students see. What can
  be shown: every question cites its sources, a reason for every choice, the source chips under an explanation, the
  separate reviewers and the audit. Take the counts from the bank as it is then.
- **Timmy's trailer tools:** [tools/trailer](../../tools/trailer/README.md) (the studio, the voice, the recorder, the cut). `shots.mjs`
  and `record.mjs` still point at Occlusion, whose page is gone, so the footage scripts need writing for this hub.
- **The game's footage and score:** [tools/pocket/showcase](../../tools/pocket/showcase/README.md) draws its films and fights a frame at a
  time, `tools/pocket/look.js` its screens, and `node tools/pocket/sounds.mjs` fetches its music. That showcase gives away the
  whole ending; this trailer should stay with the early mystery ([the story in order](../../docs/boards/game/OUTLINE.md)).
- The last trailer's calls were a file to send the class, wide 16:9, captions burned in
  ([the task](done/2026-11-13-launch-trailer.md)). Videos are never committed.

## Done when

- [ ] Sam says the game updates are in and to go ahead
- [ ] The INBDE Hub trailer is made, its claims match QB-26 and the About page, and Sam has said yes to it
- [ ] The Crown Harbor trailer is made from the updated game, without the ending, and Sam has said yes to it
- [ ] Vault written back (hub note, decisions, this note's Outcome)

## Log

- 2027-01-01 (Claude Code): read the tools and the sources above, then Sam paused it. No script, footage or video was made.

## Outcome
