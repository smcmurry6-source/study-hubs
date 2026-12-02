---
type: task
status: in-progress
hub: review-of-systems
created: 2026-12-02
requested-by: Sam
due: 2026-12-03
waiting-on:
agent: Claude Code
pr: https://github.com/smcmurry6-source/study-hubs/pull/609
---

# A cram video for the Review of Systems mocks, narrated by Timmy

## Goal

Sam, 2026-12-02, the day before Mock 1: "Make me a high yield, high production, high polish video to watch to cram. It
should use appropriate visualizations to illustrate points. It should sufficiently cover the high yield points and what
you need to know about them. Use timmy as the narrator. Use memorization tricks. Create all sound effects and
appropriate background music." Then, while it was being built: "Be sure to use diagrams and illustrations to explain
things better", and "Use outside sources and such to polish and improve illustrations. They should be polished,
professional, and accurate."

## Context

- The hub: [review-of-systems](../hubs/review-of-systems.md) (14 courses, two 200-question mocks, Dec 3 and Dec 10). The
  content comes from its own notes (`hubs/review-of-systems/content/`), already vetted against the professors' slides and
  standard references; its scope rules hold (only the intro deck's list, nothing a professor said to skip, no graded work).
- The tools: `tools/cram-video/` (its `README.md`), built on the launch trailer's pieces (`tools/trailer/`: Timmy and his
  studio) and Timmy Time's voice and instruments (`tools/podcast/`).
- Like the trailer, nothing is on the site and the video is never committed: it is a file for Sam.
- Defaults taken without asking, with the exam the next morning: wide 16:9 at 1080p, one chapter per course weighted by
  the mock's blueprint (`core.json` `mock.blueprint`), chapter marks and soft captions in the file. It came out at about 65
  minutes (the narration about 48, with the scene changes, countdowns and chapter cards around it).

## Done when

- [x] Every course has a chapter, written from the hub's notes, with memory tricks and a lightning round
  (`tools/cram-video/chapters/`, checked by `check.mjs`)
- [ ] Drawn diagrams for the courses the hub's figures don't cover, checked against outside sources and cited
  (`tools/cram-video/diagrams/`)
- [ ] Timmy's narration, the music and the sound effects, mastered
- [ ] The video rendered and sent to Sam
- [ ] **On the hub** (Sam, asked how the class gets a 45-minute video: "Im not sure how i would send people a 45 min
  video. Dont think groupme would let me"; Sam picked "On the hub"): the audio site carries a hub's video
  ([study-hubs-audio#1](https://github.com/smcmurry6-source/study-hubs-audio/pull/1), merged by Sam), one file per chapter is
  published there (`tools/cram-video/publish.mjs`), and More, Cram Session (`widget/video.js`) plays it, with a Home link and
  an About page entry
- [ ] `DEPLOY_NOTES.md`, this note's Outcome, and the note moved to `done/`

## Log

- 2026-12-02 (Claude Code). Built the format, the renderer and the sound; 14 chapters written in parallel from
  `extract.mjs`'s per-course text and checked (quiz keys, doses, tricks against the notes); diagrams added on Sam's
  ask; 29 words the voice misread added to the Timmy Time lexicon (`tools/podcast/lexicon.json`). Sam chose to put it on
  the hub: the audio site's Publish learned to carry a hub's video (study-hubs-audio#1), and the hub got its Cram Session
  page.

## Outcome

