---
name: podcast
description: Make a Timmy Time episode for a study hub, end to end. Timmy Tooth hosts a last-minute audio review of the hub's exam, written from the hub's own notes, exam hints, cram sheet and review items, with a few new bits of Timmy lore. The skill writes the script, fixes pronunciations, renders the Kokoro voice, mixes the music, wires the episode into the hub, dashboard and About page, verifies everything and ships a PR. Use when Sam says "podcast", "Timmy Time", "/podcast", "make an episode" or "a podcast for <hub>".
---

# Timmy Time: make an episode

Read first: `vault/rules/graded-coursework.md` (it applies to scripts too), `vault/rules/podcast-intro.md` and
`vault/rules/podcast-reactions.md` (on demand: `CLAUDE.md` doesn't load them, `tools/podcast/CLAUDE.md` does), the hub's note in `vault/hubs/`, `tools/podcast/README.md` (how the tooling
works and how to write for Kokoro), `tools/podcast/LORE.md` (the canon), and the most recent `tools/podcast/*/script.md`
as the model for voice and pacing. Every rule in `vault/rules/` applies (`CLAUDE.md` loads the rest); where this skill and
the vault disagree, the vault wins: follow it and fix this file. The argument, if any, names the hub (`/podcast heme-endo-exam1`); otherwise take the
live hub with the next exam from `hubs.js`, and say which.

## 0. Set up and ask

- `git fetch origin main` and branch from `origin/main`.
- Ask Sam (one AskUserQuestion call, before writing anything):
  - **Length.** Default about 45-50 minutes, never an hour or more. Rough size, music and lightning-round pauses
    included: 145 words of script per finished minute for plain prose (Occlusion), nearer 125 when the material is full
    of spelled-out letters like T-S-H and A-C-T-H (Heme & Endo: 6,600 words, 53 minutes).
  - **Lore** (multiSelect): offer 3-4 short tidbits that tie Timmy to this hub's material (a disease his neighbor thinks
    he has, a fact about teeth that fits a lecture, the current holiday) and continue `LORE.md`. Never contradict it,
    and never contradict what `widget/pet.js` shows (outfits, the house, the scared face after TIMMY).
- Start the Kokoro setup in the background now (`vault/how-to/narrate-with-kokoro.md`: pip install, then
  `gh release download` or the curl fallback into `/tmp/kokoro`); ffmpeg is preinstalled.

## 1. Gather the material

```bash
node tools/podcast/extract_hub.js <hub> <scratch>/src
```

That writes each lecture's As taught notes (with its exam count), `exam.txt` (`EXAM_INFO`, counts, course dates),
`hints.txt` (the professors' quotes; an older hub's may still have deemphasize ones: leave those out), `cram.txt` and `likely.txt`. Read all of it. Also read
the hub's in-class review items if it has them (its `"src":"review"` questions in `hubs/<hub>/content/questions.json`) and `LESSONS.md`'s live signals for the hub (what the class misses).

Never use graded quiz, take-home or exam content, or anything still open (Canvas quizzes): same rule as the hub.

## 2. Write `tools/podcast/<hub>/script.md`

Copy the header comment from the last script and update it (sources, the exam, the lore added). Structure:

1. **Cold open** (~1-2 min): the greeting, a lore beat, the exam and the day, the lectures and professors it covers, and
   how the episode is ordered. **No minutiae** (`vault/rules/podcast-intro.md`): no question counts per lecture, no exact
   exam time or window, no LockDown Browser or other logistics.
2. **One segment per lecture or per gland/topic** (`## N. Title`, these become the chapters), 3-6 minutes each, with
   time roughly in proportion to the exam counts. Each one: what the professor said to know (quote `hints.txt` word for
   word and say it's a quote), the facts behind every `likely.txt` topic, the review items' answers explained, the
   look-alikes the class mixes up. Nothing a professor said to skip, not even to say it's skipped (Sam, 2026-11-23:
   `vault/rules/dont-ask-what-professors-skip.md`). Hooks and mnemonics from the notes.
3. **Lightning round**: 25-35 one-line questions, `Question? [pause 2.5] Answer.` on one paragraph each (the inline pause
   cues the bell). Cover every lecture.
4. **Sign-off**: the plan for the night before and the morning of, a lore callback, the exam day (not the time), and
   "This has been Timmy Time. I'm Timmy. Brush, floss, and ..." with a new ending.

Writing for Kokoro (more in the README): letters read as letters are hyphenated capitals (`T-S-H`, `A-C-T-H`, `G-S`,
`I-G-F one`, never a plain `TSH`); spell out numbers, units, symbols and subscripts (`T-four`, `one alpha hydroxylase`,
`five prime deiodinase`); no parentheses, slashes or abbreviations; short sentences. A hyphenated compound
(`prolactin-releasing`) hides its words from the lexicon, so drop the hyphen or add the whole compound.

Content follows the hub's own notes. Where two sources in the notes disagree (slides vs recording), say both or leave
the detail out; don't pick one. Lore lines must be true too (a tooth fact Timmy says about himself gets checked like any
other fact).

## 3. Pronunciation

```bash
python tools/podcast/render_podcast.py tools/podcast/<hub>/script.md --words
```

It lists every hard word the lexicon doesn't cover with espeak's phonemes, then every sentence holding a heteronym
(close, live, read, use, wound, bow...) with its phonemes in context. For each wrong one, add the exact phonemes to
`tools/podcast/lexicon.json` (copy the style of the entries there: espeak symbols, `ˈ`/`ˌ` stress) or reword the
sentence (`close` the verb read as the adjective: "shut", "have closed"; `use` the verb read as the noun: "bind",
"burn"). Watch drug and hormone names, eponyms (`Chvostek's`, `Trousseau's`), letters that come out as "uh" (`D-H-E-A`
needs a lexicon entry), and words like `GLUT`, `JAK`, `zona` that espeak spells or links. Run it again until clean.

## 4. Fact check, then render

Read the whole script once against the notes: every number, every count, every quote, every lightning-round answer, the
exam facts. Fix before rendering; a re-render costs minutes.

```bash
python tools/podcast/render_podcast.py tools/podcast/<hub>/script.md <scratch>/stems     # ~2.5x faster than real time on 4 CPUs
python tools/podcast/produce.py <scratch>/stems hubs/<hub>/audio/timmy-time.mp3 \
  --script tools/podcast/<hub>/script.md --title "Timmy Time: <exam>"
```

Run the render with `run_in_background` and keep working (wiring, About page); it reads the script once at the start,
so after any later edit re-render just that segment with `--only N --force`, then run `produce.py` again. Don't end your
turn and leave it running unattended: an idle cloud machine is reclaimed and the job dies with it
(`vault/how-to/narrate-with-kokoro.md`). Check the
result: `ffprobe` duration under the limit Sam gave, `<mp3>.json` chapters in order. Don't commit the json.

## 5. Wire it in

- **Hub** (on the engine): `"podcast": { id, show: "Timmy Time", title, duration, blurb, chapters, fans }` in
  `hubs/<hub-id>/content/core.json` (copy `duration` and `chapters` from the json; chapter titles are the `##` titles
  without numbers), then publish the episode to the audio site: `node tools/audio/push.mjs <hub-id> --only timmy-time
  --wait` (`vault/how-to/publish-recordings.md`). It writes `content/audio.json` and runs the build, which sets
  `podcast.src` to the episode's address there; without it the hub shows no Timmy Time. Commit `content/audio.json`, never
  the mp3. `fans` is the episode's lore
  comments (`vault/rules/podcast-reactions.md`): roll 1-3 at random, write each in character about this episode, from
  `LORE.md`'s characters (or a new one added there). The engine draws the rest itself: the animated Timmy Time card among
  Home's quick links, the big tile in More (`#more/timmy`) and the player with its likes, dislikes and comments
  (`widget/podcast.js`); the lore comments sit above the class's.
- **Dashboard** (`hubs.js`, the hub's entry): `"podcast": { "name": "Timmy Time", "sub": "The last-minute review, NN min" }`.
- **About page** (`about/index.html`, the Timmy Time entry): where the card sits and the episode list with lengths.
- **`tools/podcast/LORE.md`**: the new tidbits and a row in "Episodes so far". **`DEPLOY_NOTES.md`**: a "Recent major
  changes" line (what, length, sources, lexicon words added, where the card is).
- **The hub's note** (`vault/hubs/<hub-id>.md`): that it has an episode, where its script is
  (`tools/podcast/<hub-id>/script.md`), and that a notes change means fixing the script and rebuilding the episode.
- If the hub has narration, nothing else changes; the podcast is separate from Listen.
- **After the merge, the server learns about the episode by itself** so listening earns XP (10 a minute, +100 for
  finishing; `vault/reference/game-server.md`): the After merge workflow registers a new `podcast` id or length from
  `content/core.json` (`vault/how-to/after-a-merge.md`). Until it has, the episode plays but pays nothing. By hand, only
  if that run failed: `select admin_set_podcast_episode('<admin secret>', '<hub-id>', '<episode id>', <seconds>);`.

## 6. Verify

- `node tools/ci/syntax.js`, `node tools/ci/vault.js` and the smoke test (`node tools/ci/smoke.js`, Playwright
  preinstalled: set `PLAYWRIGHT_PATH` to the global module) all pass.
- In a scripted browser with the class's data stubbed (the way `tools/ci/smoke.js` does it), on
  `hubs/<hub>/#more/timmy`: the episode card shows the title, length and chapters, and pressing play loads the mp3
  (check `audio.duration`). Screenshot it at 390 px and desktop for the PR.
- Grep that the old episode list on the About page and the dashboard `sub` text match the real length.
- In the preview (`node tools/preview/serve.js`), `hubs/<hub-id>/#more/timmy` shows the
  card with its chapters, likes, dislikes and the lore comments, and Home shows the Timmy Time quick start.

## 7. Ship

**Never commit the mp3** (Sam, 2026-11-22: `vault/rules/no-narration-in-the-repo.md`; `.gitignore` leaves it out and CI's
public-repo check fails one added anyway): until the audio repo that rule describes exists, an episode is for a local listen,
and wiring it into a hub waits for that repo (package 5 of `vault/tasks/2026-11-22-sustainable-for-years.md`). Never commit
stems or the json either. Commit the script, lexicon, hub, dashboard, About page,
LORE.md, the hub's vault note and DEPLOY_NOTES.md. Push, open a draft PR (student-facing summary, the length, the chapters, the lore added,
the pronunciation fixes), subscribe to it, and fix CI until green. Merge only if Sam said to; otherwise Sam merges.
For the site changelog, add a line to `tools/after-merge/changelog.txt` in the PR (`<hub> | <message>`); the After merge
workflow logs it after the merge. Read that workflow's result on `main`.
