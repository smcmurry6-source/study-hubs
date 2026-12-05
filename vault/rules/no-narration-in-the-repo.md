---
type: rule
tags: [audio, repo, site]
since: 2026-11-22
---

# No narration or Timmy Time in this repo

Sam's standing rule, 2026-11-22 ("Okay all that is good to me", agreeing to the plan in
[the sustainability task](../tasks/2026-11-22-sustainable-for-years.md)): **no recording a hub's narration or Timmy Time
produces is committed to this repo again.** That covers a lecture's `<lecture>-full.mp3`, `-plain.mp3` and `-hy.mp3`, a
study guide's `guide.mp3`, their `.words.json`, and `timmy-time.mp3`.

**Why:** git keeps every file it was ever given. Taking a hub's audio off the site
([archived-hubs-drop-their-audio](archived-hubs-drop-their-audio.md)) emptied the published site, but not the history: on
2026-11-21 GitHub counted the repo at about 2.4 GB, about 95% of it mp3s, over GitHub's 1 GB recommendation for a site's
repo and halfway to the 5 GB it "strongly recommends". Taking them out of the history means rewriting it, which changes
every commit id, breaks every pull request's diff and the vault's commit links, and would probably not shrink GitHub's
count anyway (merged pull requests keep read-only refs to the old commits, which GitHub removes only for leaked secrets).
Sam's call: leave the history as it is, and stop the growth.

- **Recordings live on the audio site** (since 2026-12-01, Sam: "i want to make another repo for audio"): the Pages site of
  a second repo, [smcmurry6-source/study-hubs-audio](https://github.com/smcmurry6-source/study-hubs-audio), served from
  the same address as the hubs (`smcmurry6-source.github.io/study-hubs-audio/`), so the page fetches its words files with
  no cross-site setup. Its `audio` branch is always one commit, rewritten by every publish, so its history never grows.
  `tools/narrate.py` and `tools/podcast/` write to the hub's `hubs/<hub>/audio/`, which `.gitignore` leaves out;
  `node tools/audio/push.mjs <hub> --wait` publishes them and writes `content/audio.json`, the manifest that is
  committed: [publish-recordings](../how-to/publish-recordings.md).
- **What stays out of git:** CI's public-repo check (`node tools/release/secrets.js`, in "Check hubs") fails a change that
  adds a file under `hubs/<hub>/audio/` or a `timmy-time.mp3` anywhere, even one added with `git add -f` (2026-11-22). A hub
  with no recordings (Review of Systems today) reads with the device's own voice and has no Timmy Time.
- **Not covered:** the widget's own fixed sounds and clips, the nuke egg's (`widget/sfx/` and `widget/vid/`), about 2.7 MB
  that don't change. They stay, and they are the only media the public-repo check allows outside a hub. The study-music
  loops that were in `widget/audio/` (9.7 MB) were deleted on 2026-11-26 (Sam: "Delete study music loops"): nothing had
  played them since the old Settings panel came out. Git keeps them: `git checkout f5daf2d0 -- widget/audio`, with `audio`
  put back in `MEDIA_OK` in `tools/release/secrets.js`.
- [Text and audio must never drift](text-and-audio-never-drift.md) still holds, wherever the recordings live.

Related: [archived-hubs-drop-their-audio](archived-hubs-drop-their-audio.md) ·
[narrate-with-kokoro](../how-to/narrate-with-kokoro.md) · [shared-infrastructure](../reference/shared-infrastructure.md) ·
[repo-is-the-vault](repo-is-the-vault.md)
