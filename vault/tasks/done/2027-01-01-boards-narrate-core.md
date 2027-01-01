---
type: task
status: done
hub: boards
created: 2027-01-01
requested-by: Sam
due:
waiting-on:
agent: Claude Code
pr: https://github.com/smcmurry6-source/study-hubs/pull/892
---

# Narrate the boards hub's Core notes, a section at a time

## Goal

Listen on the INBDE Hub plays a Kokoro recording, with Follow along, for every section of the **Core** notes in all 19
units. Sam, 2027-01-01, asked whether narrating all the notes was feasible now that there is an audio site, or whether it
"would make everything run super slow". Shown the answer below and the pick (Core first, recorded section by section, once
the notes settle), Sam said: "Yes add it to the to do".

**The launch doesn't wait for this.** Until it's done, Listen reads boards in the device's voice, as it does today.

## Context

- [The boards hub note](../../hubs/boards.md) (the work goes on `claude/boards-hub` until it launches),
  [publish-recordings](../../how-to/publish-recordings.md), [narrate-with-kokoro](../../how-to/narrate-with-kokoro.md),
  [text-and-audio-never-drift](../../rules/text-and-audio-never-drift.md),
  [no-narration-in-the-repo](../../rules/no-narration-in-the-repo.md).
- **It doesn't slow the page.** The player asks for an mp3 only when someone taps Listen, and `sw.js` never caches one. All
  a page load gains is the list of file names in `notes.json`.
- **Space is the limit**, measured 2027-01-01 on `claude/boards-hub` at 65f7a982: the notes through `tools/narrate.py`'s
  `spoken()`, and sizes from the recordings in [narrate-with-kokoro](../../how-to/narrate-with-kokoro.md). The audio site held
  128 MB, all of it Crown Harbor's; Publish warns at 750 MB and refuses over 950 MB.

  | Level | Spoken text | Listening | Added | Site's total |
  |---|---|---|---|---|
  | Core (`plain`) | 403,000 characters | about 8.5 hours | 220-250 MB | 350-380 MB |
  | Deep dive (`full`) | 739,000 characters | about 15.5 hours | 400-465 MB | 530-590 MB |
  | Both | 1,143,000 characters | about 24 hours | 630-720 MB | 750-850 MB |

  Both would fit but leave little room for another hub's narration (100-180 MB each). A replaced recording also stays up 14
  days, so recording a lot again at once counts twice. **Deep dive is not part of this task**: it is Sam's call later, from
  how much Core is played.
- **Time:** about 3 hours of rendering for Core on a 4-core machine (`--jobs 4`, about 40 characters a second).
- **Why a section at a time:** `hubs/boards/pages.js` shows one section of a unit and gives Listen only that section
  (`shTTS.speak(part, button)` in `notesDrawn()`, with no recording's address, so always the device's voice). One file per
  section, about 1 MB each, starts quickly, and an edit means recording one section again, not the unit. Core has 197
  sections and a High-yield box in each of the 19 units: 216 recordings.
- **When:** the notes were still changing (`notes.json` changed four times on 2026-12-31) and source checks are open in
  [the launch list](../2026-12-05-boards-audit.md). Every edit makes that section's recording stale and fails the smoke test
  until it's recorded again, so record last. The code can be built sooner.

## Done when

- [x] The tools know a section's recording: a key per section (`<unit>-<section>-plain` fits `KEY` in `tools/audio/site.mjs`)
      in `tools/narrate.py`, `tools/audio/push.mjs`, `tools/hub-next/build.mjs` (`notes.json`'s `rec`) and
      `tools/ci/smoke.js`'s stale check, each hashed on that section's own HTML. Other hubs still record a whole lecture.
- [x] `hubs/boards/pages.js` gives Listen the open section's recording when there is one, and Follow along highlights it; the
      device's voice still reads Deep dive and any section without one.
- [x] `"audio": "off"` comes out of what `tools/build-boards.js` writes, and its build keeps `content/audio.json` and `rec`.
      (The audio site's Publish removes the hub's narration while the switch is there.)
- [x] A sample from a few units checked with `--text` and by ear for hard words (drug names, organisms, abbreviations) and
      added to `tools/podcast/lexicon.json`, before the full run.
- [x] The notes are finished (Sam, 2027-01-01: "The notes should be done"), then all 216 are recorded and published, and the audio site stays under 750 MB.
- [x] The boards how-to for editing notes says to record the section again in the same PR.
- [x] The About page says the INBDE Hub's Core notes are narrated.
- [x] CI passes (`node tools/ci/syntax.js`, `node tools/ci/vault.js`, `node tools/ci/smoke.js`, `node tools/audio/check.mjs`)
- [x] Vault written back (the boards hub note, this note's Outcome)

## Log

- 2027-01-01: written, with the sizes measured. Nothing recorded or built.
- 2027-01-01: started the same day (Sam: "The notes should be done. Lets go ahead and start narration", then "just leave out
  deep dive right now" and "Do an extra pass to make sure words are pronounced correctly"). The tools, the page and the
  pronunciation pass are in the first pull request; recordings can only go up once it has merged, because Publish drops the
  hub's folder while the branch's `core.json` says `"audio": "off"`. The second carries `content/audio.json`.

## Outcome

Done 2027-01-01, in [#890](https://github.com/smcmurry6-source/study-hubs/pull/890) (the tools, the page, the pronunciations)
and [#892](https://github.com/smcmurry6-source/study-hubs/pull/892) (the recordings). All 216 are on the audio site: 8.4 hours,
230 MB, which puts the site at about 358 MB. Rendering took about 2 hours on 4 cores.

The pronunciation pass had two halves. Every distinct word was checked against two dictionaries before recording, and every
recording was then transcribed by a speech model and compared with its text. The second half caught what the first had filed as
small differences ("lidocaine" said LID-o-caine), so those are read now too ([narrate-with-kokoro](../../how-to/narrate-with-kokoro.md)).
No person has listened to all of them: a word a student hears wrong goes in `tools/podcast/lexicon.json`, and its section is
recorded again. Deep dive is in [the inbox](../inbox.md), as Sam's call.
