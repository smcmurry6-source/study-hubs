---
type: task
status: in-progress
hub: boards
created: 2027-01-01
requested-by: Sam
due:
waiting-on:
agent: Claude Code (two sessions, one a trailer)
pr: https://github.com/smcmurry6-source/study-hubs/pull/902
---

# The INBDE Hub trailer, with Crown Harbor in it

## Goal

**One trailer since 2027-01-02** (Sam, after the first cut; the Log has it). What was asked first:

Sam, 2027-01-01, asked for two short trailers, paused them for two game updates (#899, the guide, and #900, the menus), then the
same day: "Go ahead and start the videos. Do them in separate session". One session a trailer:

1. **The INBDE Hub**, hosted by Timmy "as normal": how the questions were made, how they were checked and verified, and the
   sources behind them ("communicate that these are good questions"), a little about the hub, and very briefly Crown Harbor
   as part of it.
2. **Crown Harbor**, a gameplay trailer: what it is and how it works, where its questions come from, that you can keep
   playing, some gameplay, and a little of the story, "to kind of get you intrigued about what the heck is going on".

"It shouldn't be too long, but just enough to kind of get the idea."

## Context

- Hub note: [boards](../hubs/boards.md). Students see "INBDE Hub".
- **What the first trailer says about the questions** (Sam, 2027-01-01: "Dont say that no dentist has looked over them. Just say
  the stuff about how they were written and the sources used to determine question balance, type, topics etc."). Leave that line
  out, and still never say or suggest a person checked them. What it can say, each from the page linked:
  - **Balance:** the exam's own weights, from the JCNDE's candidate guide and test specifications, steer the mix of topics, and
    the practice exams use the exam's split ([COVERAGE](../../docs/boards/bank/COVERAGE.md)). How many questions each subject gets
    follows Bootcamp's proportions, so don't say the official documents set that. The bank is close to the exam's mix, not equal to it
    ([QB-26](../../docs/boards/bank/reports/QB-26.md)).
  - **Topics:** a map of over 1,800 decisions a general dentist makes, built from the JCNDE's Foundation Knowledge document, the
    exam's 56 clinical content areas and the ADA's Oral Health Topics ([TOPICS](../../docs/boards/bank/TOPICS.md)).
  - **Type:** the INBDE's own formats, standalone questions and patient cases
    ([what the exam is](../../docs/boards/research/inbde.md)).
  - **How they were written:** original, from fact records that each name their source, with a reason for every choice. No recalled
    exam questions and no prep company's questions ([fact records](../../src/boards/facts/README.md)).
  - **How they were checked:** separate AI reviewers who never saw the drafting, then an audit
    ([REVIEW](../../docs/boards/bank/REVIEW.md)).
  Take the counts from the bank as it is then.
- **Timmy's trailer tools:** [tools/trailer](../../tools/trailer/README.md) (the studio, the voice, the recorder, the cut). Since 2027-01-02 they
  make more than one trailer (`--trailer <folder>`); the hub's is `tools/trailer/inbde/`.
- **The game's footage and score:** [tools/pocket/showcase](../../tools/pocket/showcase/README.md) draws its films and fights a frame at a
  time, `tools/pocket/look.js` its screens, and `node tools/pocket/sounds.mjs` fetches its music. That showcase gives away the
  whole ending; this trailer should stay with the early mystery ([the story in order](../../docs/boards/game/OUTLINE.md)).
- The last trailer's calls were a file to send the class, wide 16:9, captions burned in
  ([the task](done/2026-11-13-launch-trailer.md)). Videos are never committed.

## Done when

- [x] Sam says to go ahead (2027-01-01)
- [ ] The INBDE Hub trailer is made, each claim matches the pages linked above, and Sam has said yes to it
- [x] ~~The Crown Harbor trailer is made from the updated game, without the ending, and Sam has said yes to it~~ (dropped 2027-01-02, Sam: it goes inside the INBDE Hub's)
- [x] Crown Harbor is in it: Timmy's computer, then a minute or two of the real game with its own sound (2027-01-02)
- [x] The end card's shaking eyes are fixed, and the opening is redone (2027-01-02)
- [ ] Vault written back (hub note, decisions, this note's Outcome)

## Log

- 2027-01-01 (Claude Code): read the tools and the sources above, then Sam paused it. No script, footage or video was made.
- 2027-01-01 (Claude Code): Sam said what the hub trailer should say about the questions (in Context).
- 2027-01-01 (Claude Code): Sam said go ahead, with the game updates merged. Started in two sessions.
- 2027-01-02 (Claude Code, the hub trailer): **made and sent to Sam**, 1:55. Sam had read the script first and given it its opening (Timmy asleep after
  New Year's Eve), then said "Make it". It follows one real question through the exam's weights, the map, its sources, the writing and the checks, then
  shows it answered, a case, an X-ray, the hub and a few seconds of Crown Harbor. Each claim, where it's backed and what is staged:
  [its README](../../tools/trailer/inbde/README.md). Checked: every number counted from the bank by `story.mjs`, the finished sound
  transcribed against the captions, every shot looked at. Not checked: how it sounds, which is Sam's to judge. Waiting on Sam's yes.
- 2027-01-02 (Claude Code): Sam approved the Crown Harbor trailer's script ("Sounds good. Make it") and it was made and sent, 2:05. Its tools are on its
  own branch, [#901](https://github.com/smcmurry6-source/study-hubs/pull/901).
- 2027-01-02 (Claude Code): **Sam watched the first hub trailer: one trailer, not two.** Timmy's eyes shook on the end card; the opening, keep the idea but try again; and Crown
  Harbor goes inside this one: Timmy plays it on his computer, the camera goes in, a minute or two of cozy play with the game's own sound and nobody talking over it,
  then back out to him for a quick wrap-up and the same kind of ending ([decisions](../decisions.md) has the words).
- 2027-01-02 (Claude Code): **version 2 made and sent**, 3:52, 1:45 of it the game. The eyes: four pages draw the frames in turn and each kept its own last pose; now every frame is
  posed from the time alone, and `compose.mjs --same` checks it. The opening counts down to midnight, then cuts to him asleep eleven hours later. Crown Harbor is one
  player's first day, filmed from the real game on made-up saves ([its README](../../tools/trailer/inbde/README.md): what is shown, what is staged). Checked as before, with the
  sound transcribed from the finished mix. Not checked: how it sounds. Waiting on Sam's yes.

## Outcome
