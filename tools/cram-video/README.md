# The cram video: Review of Systems, with Timmy

A high-yield cram video for the Review of Systems mock boards, one chapter per course (the mocks' 14 courses, in the
order of the hub's `core.json` `groups`), narrated by Timmy in the Timmy Time voice. Each chapter is a run of scenes
(lists, cards, tables, flows, curves, a pyramid, the hub's drawn figures and the video's own diagrams, memory tricks
on sticky notes, mnemonics whose letters flip as he says them) and a lightning round of new board-style questions with a
four-second countdown. About 65 minutes (3 to 7 a course), 1920 x 1080, 30 fps, with chapter marks and captions. The class
watches it on the hub (More, Cram Session), one file per chapter on the audio site.
[The task](../../vault/tasks/done/2026-12-02-review-of-systems-cram-video.md) has Sam's asks.

**Nothing here is on the site.** The video and its working files (`out/`) are never committed (`.gitignore`): the site
publishes every file in `main`, and recordings stay out of the repo
([no-narration-in-the-repo](../../vault/rules/no-narration-in-the-repo.md)). The video goes to Sam as a file. This folder
is the script and the tools that make it again.

## How it is made

| File | What it does |
|---|---|
| `FORMAT.md` | How a chapter is written: the scene types, the `[>]` reveal markers, the spoken-text rules, the word budgets. |
| `extract.mjs` | One course of the hub as plain text (`out/src/<course>.md`): its High yield topics, the professors' High-yield points, the cram list and the High yield notes. The chapters are written from it. |
| `chapters/<course>.json` | The chapters. `show.json`: the cold open, the sign-off, the title and end cards. |
| `check.mjs` | Checks every chapter against FORMAT.md (fields, lengths, one `[>]` per step, nothing the voice can't read) and prints its length against its budget. |
| `diagrams/` | The video's own drawn diagrams (the nephron, the heart, the cascade, a cell wall...), one module each, with their sources cited at the top (`diagrams/README.md`; `preview.mjs` shows one as the video does). |
| `voice.py` | Speaks every line in Timmy Time's voice (Kokoro, the show's blend and lexicon, `tools/podcast/`) with Kokoro's own word timings, so each `[>]` lands on its word. Keeps a line's recording while its words and lexicon entries are the same. |
| `audio.py` | Lays out the timeline (`out/timeline.json`: every line, scene, step, card), synthesizes the music (a lo-fi bed for each course in its own key, from the show's instruments) and the sound effects, ducks them under the voice and masters to -16 LUFS (`out/audio.wav`); writes the captions (`.srt`, `.vtt`) and the chapter marks. |
| `stage.mjs`, `stage.js`, `stage.css` | The picture: one page that draws any moment of the video from the timeline alone (`draw(t)`), in the site's ink style, with Timmy (`widget/pet.js`, in the studio of `tools/trailer/studio.mjs`) in a booth cam, talking. |
| `render.mjs` | Draws every frame in parallel pages, captures a frame only when something moved, pipes them to ffmpeg, and puts the picture, the sound, the chapters and the captions together: `out/cram-session.mp4`, and one file per chapter with its captions and poster (`out/parts/`). |
| `teaser.mjs` | A short preview to share in a group chat: the first few minutes, cut at a scene's end, and a card that says where the rest is (`out/cram-session-preview.mp4`, 720p). It keeps only its picture and sound: with the full video's chapter track, phones read it as an hour long and showed black after the cut. |
| `guide.mjs` | The PDF version (Sam: "also give me a pdf study guide in the same style as the video but with everything written out. have that as a button next to the video to as a 'PDF version'"): every scene drawn by `stage.js` at the moment it is fully on screen and copied into a print page (vector, so sharp and searchable), with what Timmy says there written out under it (`written()` turns his spoken spellings, "G-F-R", back into GFR), each course opening on its chapter card, a contents page that links to them: `out/cram-guide.pdf`, about 120 Letter pages. |
| `publish.mjs` | Sends the chapter files and the PDF to the audio site (an upload branch and its Publish, as `tools/audio/push.mjs` does) and writes the hub's `core.json` `video`, which `widget/video.js` plays. |

## Make it again

Needs what a Timmy Time episode needs (`tools/podcast/README.md`: Kokoro and its model files, `scipy`, `ffmpeg`) and
Playwright with Chromium.

```bash
node tools/cram-video/check.mjs              # every chapter OK, and its length
python3 tools/cram-video/voice.py            # the lines (about 20 minutes on 4 cores the first time; only new lines after)
python3 tools/cram-video/audio.py            # the timeline, the music, the mix (a minute or two)
node tools/cram-video/render.mjs --sheet     # a contact sheet of every scene, to look at (out/sheet-*.jpg)
node tools/cram-video/render.mjs             # the video and one file per chapter (about 70 minutes on 4 cores)
node tools/cram-video/guide.mjs              # the PDF version (about a minute)
node tools/cram-video/publish.mjs --wait     # the chapters and the PDF to the audio site, and the hub's core.json video
                                             # (--replace also takes off an earlier cut no live page names yet)
```

`render.mjs --at 120,300.5` draws single frames to `out/stills/`; `--from 60 --to 90` renders a stretch with its sound
(`out/preview.mp4`); `audio.py --only et,eb` makes a test cut of a few chapters.

## Rules that apply

The content follows the hub's notes (vetted against the professors' slides and standard references): scope is the
hub's, no graded quiz or exam question is used, the lightning-round questions are new. The diagrams follow
[outside-sources-for-figures](../../vault/rules/outside-sources-for-figures.md) and
[figures-teach-the-lecture](../../vault/rules/figures-teach-the-lecture.md): checked against outside sources for how
things really look and work, labeled with what the course teaches. Timmy sounds like the show (`tools/podcast/LORE.md`);
this is not a Timmy Time episode. American English. If the video ever goes on the site, it needs an About page entry and
a place to live (the audio site, not this repo).
