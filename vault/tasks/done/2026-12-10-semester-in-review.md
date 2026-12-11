---
type: task
status: done
hub: site
created: 2026-12-10
requested-by: Sam
due:
waiting-on:
agent: Claude Code
pr: https://github.com/smcmurry6-source/study-hubs/pull/640
---

# The Semester in Review: a Christmas video for the class, narrated by Timmy

## Goal

Sam's plan, approved 2026-12-10 in another session, which started this one: a video of about two minutes for the end of
the fall semester, Christmas-themed and narrated by Timmy. It's a file Sam sends the class, like the
[launch trailer](2026-11-13-launch-trailer.md). It covers the semester's hubs in numbers, what the class's study time
adds up to, the nukes and the hall of fame.

## Context

- The tools are in `tools/semester-review/` (its `README.md`). They reuse the trailer's pipeline (`tools/trailer/`: the
  show's voice, the timeline the picture is cut to, frames drawn in Playwright, the cut with ffmpeg). Every shot is
  drawn; nothing is a screen recording.
- [learner-data-privacy](../../rules/learner-data-privacy.md): the video may show the class's leaderboard names, but names
  next to per-person numbers are never committed. The committed script and code use placeholders (`{key}`). The names,
  with their per-person facts, live in `tools/semester-review/names.local.json`, which is gitignored. Its shape is
  `names.example.json`'s, with made-up names. The video, the frames and the working files (`out/`) are never committed.
  Class totals are in `facts.json`.
- The numbers were read on 2026-12-10 with read-only SQL, one short query at a time under a 5-second statement timeout.
  They are the sums over the eleven published hub recaps, the nuke launches, the egg catches, Timmy's messages and the
  shipped ideas.
- Timmy sounds like the show (`tools/podcast/LORE.md`). He never says what he is wearing.

## Sam's calls

- 16:9, 1920 x 1080, 30 fps, "captions beside it": burned into the picture and as `.vtt` and `.srt` files.
- "Real names should appear": the leaderboard names, from the gitignored file.
- Don't mention the boards hub. Leave Special Patient Care out, so it's "eleven hubs".
- "a gentle crackling cozy fire in the opening shot with timmy in a chair with a hot chocolate and a Christmas tree".
- "The Christmas tree can be used to transition each scene zooming into ornaments. Make the transitions seamless and
  super cool."
- The look: snow, string lights, Timmy in a Santa hat and scarf, gift-tag section cards, and a new music cue with sleigh
  bells and celesta.
- Comparisons for the total time, with Timmy animated doing them. The nukes "super epic".
- While it was being built:
  - "You can animate the countdown instead of using the actual video that plays"
  - "Countdown and blast. Create new audio too"
  - "If you need to trim any section. Spend less time on the nuke section". The first launch's time and the two
    launches on the eve of the Perio final are shown on the screen, not spoken.
  - After the first contact sheet: "The nuke blast looks bad and the comparison shots should be more detailed and such.
    Actually draw the dental school from reference videos. Overall the video needs a lot of visual polish and
    refinement. This should look professional".
  - Then three photos of the UAB School of Dentistry: "Here are some better reference photos of the building". The
    school is drawn from them. The photos and the UAB site's images used for reference are not in the repo.
- Before the full render, a contact sheet of stills goes to Sam. Then the full render, and the mp4 with its captions.

## Done when

- [x] The script, voice, sound and timeline, and every scene drawn (the fire, the star's title, the hubs, the hours and
      their comparisons, the nukes with a drawn countdown and blast, the hall of fame, the end card)
- [x] The school drawn from Sam's photos, the blast redrawn, the comparison scenes detailed (Sam's feedback)
- [x] A contact sheet sent to Sam before the full render
- [x] The full render, the mp4 and its `.vtt` / `.srt` sent to Sam
- [x] Nothing per-person committed: `names.local.json` and `out/` gitignored, the task note with no name beside a number
- [x] `node tools/ci/syntax.js`, `node tools/ci/vault.js`, `node tools/release/secrets.js`
- [x] Vault written back (this note, `DEPLOY_NOTES.md`)

## Log

- 2026-12-10: written from Sam's approved plan. Built the voice, sound and timeline, the room, the scenes and the
  ornament dives. Sent the first contact sheet.
- 2026-12-10: the countdown and blast drawn, with new sounds. The nukes section trimmed.
- 2026-12-11: Sam's polish feedback and photos:
  - The UAB School of Dentistry drawn from the photos, with its windows lighting up as the hours count, then a push
    through a window into a lecture hall.
  - Part 1's scenes redrawn with more detail (a living room for the movies, a bathroom for the brushing, a parallax walk
    to the North Pole, a sleigh and reindeer to the Moon, the school's lobby the night before an exam).
  - The blast redrawn: a fireball rolling into a boiling mushroom cloud, a shockwave, a condensation ring, a town and
    pines on the horizon, and Timmy in sunglasses in front.
  - A polished countdown, a vignette, motion blur on the strip's slides, and a header after the white flash.
  - Second contact sheet sent, then the full render and the cut.

## Outcome

`tools/semester-review/` makes the video from the script: `voice.py`, `audio.py`, `compose.mjs` and `cut.mjs`, about
ten minutes in all. The video runs 2:05 (124.7 s), 1920 x 1080 at 30 fps, with 27 captions burned in and as `.vtt` /
`.srt` files beside it. It went to Sam as a file, not on the site, so there is no About page entry.

What to know for next time:

- **The voice** runs at 1.08 speed to fit two minutes; the show's episodes run at 0.95.
- **The art:** the hubs' ornaments carry their medal emblems (`widget/ranks.js`), the one set that has all eleven.
- **The sound:** the fire's crackle, the countdown's beeps and the blast are synthesized here. Nothing is taken from the
  site's nuke sounds.
- **The facts:**
  - The walk line is "to the North Pole... and back... and almost there again". That's 11,466 miles at 3 mph, against
    3,900 miles each way: 2.94 legs.
  - The sleigh line is "Four times": 1.9 million miles at 500 mph, against a 477,800-mile round trip to the Moon.
- **Rendering:** a browser per worker. Pages in one browser share its compositor and render one at a time (100 frames a
  minute against 550).
