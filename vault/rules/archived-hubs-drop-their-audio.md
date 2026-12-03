---
type: rule
tags: [archiving, audio, site]
since: 2026-11-12
---

# An archived hub's audio comes off the site

Since 2026-11-22 no new recording goes into this repo at all ([no-narration-in-the-repo](no-narration-in-the-repo.md)); since
2026-12-01 a hub's recordings are on the audio site ([publish-recordings](../how-to/publish-recordings.md)), where
`"audio": "off"` (step 2) takes the hub's folder off that night, by itself. Step 1 is only for a hub that still has files in
this repo (none on `main` now).

Sam's standing rule, 2026-11-12: **when a hub is archived, its narration and Timmy Time come off the site.** Its page
stays up, as decided 2026-10-20 ([decisions](../decisions.md)): notes, questions, the mock, the arcade and everything else
stay, Listen reads with the device's own voice, and Timmy Time is gone.

**Why:** GitHub Pages stops publishing a site over 1 GB, and big publishes are the slow ones. On 2026-11-12 the site was
958 MB, and 909 MB of it was mp3s: 100-180 MB a hub. With only the live hubs' audio up, the site stays around 400-600 MB.
`node tools/ci/size.js` (in "Check hubs") prints the size and the hubs that still carry audio; it warns from 750 MB and
fails from 900 MB.

**Bitrates stay as they are** (Sam, 2026-11-12, after hearing samples at 48, 40 and 32 kbps): narration 64 kbps mono
24 kHz (`tools/narrate.py`), Timmy Time 96 kbps stereo (`tools/podcast/produce.py`). Don't re-encode to save room.

## How, at each archiving

When: once the hub's last exam is over, its archiving hour passed (10 pm on exam day, `ARCHIVE_HOUR`), or, for a take-home
open past the day its card came down, once it's due. `/lessons-audit` does it with the hub's retrospective; any session
that sees an archived hub in `size.js`'s list does it too. No need to ask Sam.

1. Only if the hub has recordings in this repo (none on `main` now): `git rm hubs/<hub>/audio/*.mp3` (and any
   `*.words.json` there).
2. **A hub on the engine:** add `"audio": "off"` to `hubs/<hub>/content/core.json`, then `node tools/hub-next/build.mjs --hub
   <hub>` (it empties `notes.json`'s `rec` and drops `core.json`'s `podcast.src`). The audio site takes the hub's folder off
   that night (its Publish reads the live `core.json`); leave `content/audio.json` as it is. The engine then offers no recording (Listen reads in the device's voice), no Follow
   along and no Timmy Time (Home's card and More's tile go), and tells `widget/v3.js` the same.
   Leave `core.json`'s `podcast` and `tools/podcast/<hub>/` as they are. **A hub with a video** (`core.json`'s `video`, the
   cram session, since 2026-12-02): take `video` out of `core.json` in the same change (its Study guide goes with it; delete
   `content/cram.json`, which `video.sheet` named); its files leave the audio site two
   weeks after that merges (the audio site keeps a hub's video only while the live `core.json` names it). Take the hub out of `HUBS` in `sw.js` too (and
   bump `VERSION`), so nobody's device keeps precaching an archived hub.
   **An old single-file hub:** add `data-audio="off"` to its `<script ... src="../../widget/v3.js" ...>` tag. `widget/v3.js`
   then sends Listen to the device's voice instead of the missing files, doesn't load Timmy Time, and `widget/v3.css`
   hides the hub's "Timmy Time" links (`[data-sh-podcast-open]`). Leave the hub's own code as it is.
3. `node tools/ci/smoke.js` for the hub: it fails if audio is marked off and the build still offers a recording.
4. A line in the hub's note and in `DEPLOY_NOTES.md`.

**To bring audio back** (Sam asks): take `"audio": "off"` out, record again and publish
([publish-recordings](../how-to/publish-recordings.md)); the audio site keeps no history, so a recording that came off it
is made again. A hub whose recordings were in this repo before 2026-11-22: `git checkout <the commit before they came off>
-- hubs/<hub>/audio` puts them back locally to publish (never to commit), as they were.

Related: [archiving-is-a-retrospective](archiving-is-a-retrospective.md) · [repo map](../reference/repo-map.md) ·
[shared-infrastructure](../reference/shared-infrastructure.md) · [narrate-with-kokoro](../how-to/narrate-with-kokoro.md) ·
[the to-do for the archivings through Perio (done)](../tasks/done/2026-11-12-audio-off-at-archiving.md)
