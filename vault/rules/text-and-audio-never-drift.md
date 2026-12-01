---
type: rule
tags: [audio, notes]
---

# Text and audio must never drift

Since 2026-11-22 no new recording is committed to this repo ([no-narration-in-the-repo](no-narration-in-the-repo.md)); since
2026-12-01 they live on the audio site ([publish-recordings](../how-to/publish-recordings.md)). This rule holds wherever
they live.

Hubs with pre-generated narration (a hub's `content/audio.json` names its recordings): editing a lecture's text at any
level (As taught / Plain English / High yield) means recording that level again, publishing it and committing the new
manifest in the same PR. Each recording says which text it was spoken from (`h`), and the build offers the page only the
ones that still match (`notes.json`'s `rec`), so a stale one is never played: Listen reads that level in the device's
voice until it's recorded again, and `node tools/ci/smoke.js` fails and names it.

**High yield** (the third reading level, `<lecture>-hy.mp3`, narrated since 2026-11-12) is never edited by hand:
`tools/hub-next/build.mjs` rebuilds it from the lecture's notes, predicted topics, Exam Hints and questions, so a change to
any of those can change it (a question added to a topic changes its "4 questions in the bank"). When a lecture's `hy` in
`hubs/<hub>/content/notes.json` changes, record it again in the same PR, then publish it (that runs the build):

```bash
python3 tools/narrate.py <hub> --level hy --lec <id> --force
node tools/audio/push.mjs <hub> --wait
```

`node tools/ci/smoke.js` fails and names each recording that no longer matches its text.

**A professor's study guide** (`#notes/guide`, since 2026-11-19) has one recording, `audio/guide.mp3`, spoken from the page's
readable part as `tools/hub-next/guide.mjs` writes it. It works like High yield: its words file says which text it was spoken
from, the build offers it to the page only while that matches (`notes.json`'s `rec`), and the smoke test fails when
it doesn't. Editing the guide in `study.json` means recording it again in the same PR:

```bash
python3 tools/narrate.py <hub> --level guide --force
node tools/audio/push.mjs <hub> --only guide --wait
```

If you can't regenerate the audio (no Kokoro, no time), don't edit the text: say so in the PR or the task note instead.
How: [narrate-with-kokoro](../how-to/narrate-with-kokoro.md). The same goes for a hub's Timmy Time episode: when the
notes change, fix the script and rebuild the episode in the same PR (`tools/podcast/README.md`).
