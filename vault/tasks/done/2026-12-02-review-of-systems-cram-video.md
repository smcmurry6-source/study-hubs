---
type: task
status: done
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

- The hub: [review-of-systems](../../hubs/review-of-systems.md) (14 courses, two 200-question mocks, Dec 3 and Dec 10). The
  content comes from its own notes (`hubs/review-of-systems/content/`), already vetted against the professors' slides and
  standard references; its scope rules hold (only the intro deck's list, nothing a professor said to skip, no graded work).
- The tools: `tools/cram-video/` (its `README.md`), built on the launch trailer's pieces (`tools/trailer/`: Timmy and his
  studio) and Timmy Time's voice and instruments (`tools/podcast/`).
- The video is never committed. At first it was to be a file for Sam, like the trailer; then Sam put it on the hub (below).
- Defaults taken without asking, with the exam the next morning: wide 16:9 at 1080p, one chapter per course weighted by
  the mock's blueprint (`core.json` `mock.blueprint`), chapter marks and soft captions in the file. It came out at about 65
  minutes (the narration about 48, with the scene changes, countdowns and chapter cards around it).

## Done when

- [x] Every course has a chapter, written from the hub's notes, with memory tricks and a lightning round
  (`tools/cram-video/chapters/`, checked by `check.mjs`)
- [x] Drawn diagrams for the courses the hub's figures don't cover, checked against outside sources and cited
  (`tools/cram-video/diagrams/`)
- [x] Timmy's narration, the music and the sound effects, mastered
- [x] The video rendered, and a three-minute preview for the class's group chat sent to Sam (Sam: "When finished, send me
  the first few minutes as a preview that i can send in groupme"; `tools/cram-video/teaser.mjs`)
- [x] **On the hub** (Sam, asked how the class gets a 45-minute video: "Im not sure how i would send people a 45 min
  video. Dont think groupme would let me"; Sam picked "On the hub"): the audio site carries a hub's video
  ([study-hubs-audio#1](https://github.com/smcmurry6-source/study-hubs-audio/pull/1), merged on Sam's "Can you merge it"), one
  file per chapter is published there (`tools/cram-video/publish.mjs`), and More, Cram Session (`widget/video.js`) plays it,
  with a large card on Home ("so you cant miss it") and an About page entry
- [x] `DEPLOY_NOTES.md`, this note's Outcome, and the note moved to `done/`

## Log

- 2026-12-02 (Claude Code). Built the format, the renderer and the sound; 14 chapters written in parallel from
  `extract.mjs`'s per-course text and checked (quiz keys, doses, tricks against the notes); diagrams added on Sam's
  ask; 29 words the voice misread added to the Timmy Time lexicon (`tools/podcast/lexicon.json`). Sam chose to put it on
  the hub: the audio site's Publish learned to carry a hub's video (study-hubs-audio#1), and the hub got its Cram Session
  page and Home card. The render (64.7 minutes) took 51 minutes on 4 cores; the 16 chapter files (414 MB) went up at
  about 5:05 pm Central.

## Outcome

**The Cram Session**: a 64.7-minute video, one chapter per course (3 to 7 minutes each), narrated by Timmy in the Timmy Time
voice. Each chapter has lists, cards, tables, flows, curves and a pyramid; the hub's 14 figures (Head & Neck, Dental
Anatomy, Radiology); 17 new drawn diagrams, each checked against outside sources and cited at the top of its module (the
nephron and its diuretics, the conduction system, the clotting cascade and its drugs, the autonomic receptors, the
gram-positive and gram-negative walls, the spinal pathways, the nerve block, IgG, plaque, the Stephan curve, the x-ray tube
head, head tilt-chin lift, the HPA axis, the adrenal zones, the parietal cell, bone remodeling, the 2x2 table); memory
tricks on sticky notes and mnemonics whose letters flip in; and a lightning round of 2 or 3 new board-style questions with a
four-second countdown. Music and sound effects synthesized, mastered to -16 LUFS; captions on.

On the hub: a large card on Review of Systems' Home under the exam card, and More, Cram Session, playing one file per
chapter from the audio site (`hubs/review-of-systems/video/cram-<id>.<hash>.mp4`, with `.vtt` and `.jpg`), named by
`core.json`'s `video`. The full video with its chapter marks and the preview stay on the machine that made them (never in
a repo).

Left out on purpose: telling the AV blocks apart (ECG patterns, which the professors said not to learn). Left off the
screen when diagrams took their scenes: the Cushing signs (moon face, striae) and specificity's "e.g. before extracting".
**At archiving (Dec 10):** take `video` out of `core.json` with the rest; the files leave the audio site two weeks later
([archived-hubs-drop-their-audio](../../rules/archived-hubs-drop-their-audio.md)).
