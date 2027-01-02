# The redesign's launch trailer

A 94 second video for the day the redesign went live (November 2026): it opens on the ON AIR lamp coming on in the dark Timmy Time
studio, drops to Timmy close up, and he narrates a tour of what was new.
[The task](../../../vault/tasks/done/2026-11-13-launch-trailer.md) has Sam's calls (a file to send the class, wide 16:9, new
music, a little longer so each feature is explained). How the tools work: [tools/trailer](../README.md).

**It can't be recorded again as it was:** its footage is of Occlusion, whose page came down on 2026-11-19. Its script, voice, music
and drawing are kept here and still run on the shared tools.

## How it is put together

1. **The cold open** (letterboxed): black, the lamp flickers on, the camera drops to Timmy as the lights come up, the
   wall soft behind him, then pulls back through the studio while he talks.
2. **The title card**, "Rebuilt.", on the music's first hit.
3. **Six chapters**. A chapter card wipes across (its number and name), then the recorded page plays on a screen the
   camera pushes in on, with Timmy talking in a round booth cam and his line in a bar beside him, only as wide as
   the words (Sam, on the second cut: "the subtitles gradient takes up too much of the screen").
4. **The sign-off** back in the studio; the lamp goes off; **the end card** on the last chord.

## What the footage shows, and what is staged

- **A preview, never the live site**: the high-XP test account on fixtures, with the clock set (`now` in `shots.mjs`)
  to the afternoon before the Occlusion final. It writes nothing to the class's data.
- **Names**: the preview's boards show made-up names. Sam said the class's real leaderboard names may be in the video
  (2026-11-14: "Its okay to use real usernames from the class. They arent real names"), so `record.mjs` swaps the
  made-up ones for the names in `names.local.json`, in the browser only: a JSON list of display names, read from the
  leaderboard with read-only SQL, kept on the machine that records and never committed. Leave out any that reads like
  a person's real name. Without the file, the made-up names stay.
- **The idea board's notes are made up**: the preview's fixture ideas, without their "Fixture idea:" labels, under
  made-up names (`IDEA_NAMES` in `shots.mjs`), never classmates' names, because nobody posted them. The top one
  carries no answer from Sam, which would read as a promise.
- **Ask Timmy's answer is staged**: the preview has no model behind it, so the recorder puts a two-sentence answer
  written from the hub's own notes (`ASK` in `shots.mjs`) where the preview's canned reply would be, with the real
  citation chip and the real jump to the paragraph. Keep it true to the notes if the question changes.
- **No course material**: what is on screen is the hubs' own notes and questions.
- A take is thrown away and recorded again when Timmy's random tap line would give away a secret (`K.retake`).
