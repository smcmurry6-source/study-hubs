---
type: how-to
tags: [audio, narration, podcast]
---

# Publish a hub's recordings (the audio site)

A hub's narration (As taught, Plain English, High yield), its study guide's recording and its Timmy Time episode play
from **the audio site**: the Pages site of a second repo, [smcmurry6-source/study-hubs-audio](https://github.com/smcmurry6-source/study-hubs-audio),
at `https://smcmurry6-source.github.io/study-hubs-audio/hubs/<hub>/audio/`. Never from this repo
([no-narration-in-the-repo](../rules/no-narration-in-the-repo.md)). Set up 2026-12-01 (Sam: "i want to make another repo
for audio"; [the sustainability task](../tasks/2026-11-22-sustainable-for-years.md), package 5).

## How it fits together

- **The audio repo keeps no history.** Its `audio` branch is always one commit with no parent; its Publish workflow folds
  each upload in, rewrites that one commit and deploys the site. Uploads are branches (`claude/...` from a cloud session,
  `upload/...` otherwise), never pull requests. Its README says the rest.
- **The hub's manifest is `hubs/<hub>/content/audio.json`**, committed here with the text. Each recording has a key
  (`<lecture>-full`, `-plain`, `-hy`, `guide`, `timmy-time`; on a hub with `"recBy": "section"`, `<section>-plain`:
  `tools/audio/texts.mjs`), its file on the site named by its content's hash
  (`<key>.<10 hex>`), its size and length, and `h`, which text it was spoken from (`tools/narrate.py`'s `text_hash`).
  `tools/audio/site.mjs` says where the site is and how the build reads it.
- **The build offers what still matches.** `node tools/hub-next/build.mjs` writes `notes.json`'s `rec` (key to file) and
  `recBase` with only the recordings spoken from today's text, and `core.json`'s `podcast.src` while there is an episode.
  `widget/hub.js` plays only what `rec` names; anything else reads in the device's voice, so a stale recording is never
  heard ([text-and-audio-never-drift](../rules/text-and-audio-never-drift.md)). The smoke lint fails on a stale one.
- **A re-recording is a new file.** The live page keeps playing the file its own manifest names until the pull request
  with the new text and manifest merges. The audio site drops a file once the live hub's manifest hasn't named it for 14
  nights, and a hub's whole folder the night its `core.json` says `"audio": "off"` (archived).
- CI's `node tools/audio/check.mjs` ("Check hubs") fails when a manifest names a file the site doesn't have.

## Record and publish

1. Take `"audio": "off"` out of the hub's `core.json` if it is there and the hub is live (a hub built without recordings
   has it).
2. Record ([narrate-with-kokoro](narrate-with-kokoro.md)); `tools/narrate.py` writes to the hub's `hubs/<hub>/audio/`,
   which git ignores:

   ```bash
   python3 tools/narrate.py <hub> --level hy --jobs 4
   ```

   A Timmy Time episode: `tools/podcast/README.md` (its mp3 goes to `hubs/<hub>/audio/timmy-time.mp3`, and the hub's
   `core.json` needs its `podcast` entry first).
3. Publish them, and wait for the site:

   ```bash
   node tools/audio/push.mjs <hub> --wait
   ```

   It refuses a recording that wasn't spoken from today's text, skips the ones already up, pushes the upload, starts
   Publish (`gh api`), waits for it and checks the files are live, then writes `content/audio.json` and runs the build.
   `--only <key>,<key>` sends some, `--dry` shows what it would do. If it couldn't start Publish, start it by hand
   (the audio repo's Actions, Publish, Run workflow); the nightly run (2:41 am Central) does it otherwise.
4. Commit `content/audio.json` and the rebuilt content (never the mp3s) in the same pull request as the text they were
   spoken from.

**Taking one off:** `node tools/audio/push.mjs <hub> --drop <key>` takes it out of the manifest; the file leaves the site
two weeks after that merges. **Archiving a hub:** `"audio": "off"` in its `core.json`
([archived-hubs-drop-their-audio](../rules/archived-hubs-drop-their-audio.md)); its folder leaves the site that night.

**On the boards hub's branch:** until it launches, Publish reads the hub's `core.json` and `audio.json` from `claude/boards-hub`,
and a hub whose `core.json` there still says `"audio": "off"` loses its folder. So the pull request that takes the switch out
merges first, then the recordings go up.

## A hub's video

Since 2026-12-02 the audio site also carries a hub's video, under `hubs/<hub>/video/`: the Review of Systems cram
session, one mp4 per chapter with its `.vtt` captions and `.jpg` poster, each named by its content's hash
(`cram-<id>.<hash>`). `node tools/cram-video/publish.mjs --wait` sends them as an upload branch, starts Publish and writes
the hub's `core.json` `video` (`base` and `parts`), which `widget/video.js` plays from More, Cram Session
(`tools/cram-video/README.md`). The site keeps a video file while the live `core.json` names it, and drops it two weeks
after it stops (archiving takes `video` out: [archived-hubs-drop-their-audio](../rules/archived-hubs-drop-their-audio.md));
`"audio": "off"` takes only a hub's audio folder. The video's Study guide isn't on the audio site: it's the hub's own
`content/cram.json`, drawn as a page (`tools/cram-video/sheet.mjs`).

## A hub's game

Deep Pocket's sound (the boards hub, on `claude/boards-hub`) goes under `hubs/boards/game/`, named by `content/game.json`: `node tools/pocket/push.mjs`, after
`python3 tools/pocket/music/render.py` ([its README](../../tools/pocket/music/README.md)).

## When something goes wrong

- **Publish failed:** the audio repo's Actions, Publish, the run's first step names the upload and why (one that
  touches anything but `hubs/<hub>/audio/*.mp3` or `.words.json` is never published; delete that branch). A failed
  deploy leaves the last good site up; the next run deploys again. **Start a new run** (Actions, Publish, Run workflow), never
  "Re-run failed jobs": a re-run uploads a second `github-pages` artifact and its deploy fails ("Multiple artifacts named
  github-pages"). GitHub's own "Deployment failed, try again later" (the very first deploy, 2026-12-02) went through on the
  next new run.
- **The site's size:** Publish refuses a site over 950 MB and warns from 750 MB (GitHub Pages stops at 1 GB). Its
  `index.html` lists each hub's size.
- **Pages needs the repo public** (a free account) with Settings, Pages, Source "GitHub Actions": Sam's one-time setup,
  in the audio repo's README, done 2026-12-02. If the repo ever goes private, the site goes down.

Related: [narrate-with-kokoro](narrate-with-kokoro.md) · [no-narration-in-the-repo](../rules/no-narration-in-the-repo.md) ·
[text-and-audio-never-drift](../rules/text-and-audio-never-drift.md) ·
[archived-hubs-drop-their-audio](../rules/archived-hubs-drop-their-audio.md) · [shared-infrastructure](../reference/shared-infrastructure.md)
