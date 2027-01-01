---
type: how-to
tags: [audio]
---

# Narrate with Kokoro

Why this matters: [text-and-audio-never-drift](../rules/text-and-audio-never-drift.md).

**Don't commit what it writes** (Sam, 2026-11-22: [no-narration-in-the-repo](../rules/no-narration-in-the-repo.md)): it goes
to the hub's `hubs/<hub>/audio/`, which git ignores, and from there to the audio site with `node tools/audio/push.mjs <hub>
--wait` ([publish-recordings](publish-recordings.md), since 2026-12-01). The hub's `content/audio.json` is what you
commit.

**Kokoro installs itself.** `tools/narrate.py` and `tools/podcast/render_podcast.py` run `tools/kokoro-setup.sh`
the first time they find it missing: `pip install kokoro-onnx soundfile`, then the model files into `/tmp/kokoro`
(or `$KOKORO_DIR`), about a minute, once per machine. Sessions don't install it at start (Sam, 2026-11-06: most never
narrate, and a setup script made every one of them wait for the download). To install it by hand, or before your own
Python: `bash tools/kokoro-setup.sh`. The model is re-hosted on this repo's release `kokoro-model-v1.0`, because cloud
sessions can only download GitHub release files from repos attached to the session.

```python
from kokoro_onnx import Kokoro
k = Kokoro("/tmp/kokoro/kokoro-v1.0.onnx", "/tmp/kokoro/voices-v1.0.bin")
samples, sr = k.create(text, voice="af_heart", speed=1.0, lang="en-us")
```

Encode to mp3 (ffmpeg or lameenc). ~20–30 chars/sec on one CPU — for many
lectures, shard the job and skip files that already exist. Keep the job in the
foreground/polled; an idle cloud VM is reclaimed and background work is lost.

**`tools/narrate.py`** does the whole job for a hub on the engine (its notes are `hubs/<hub>/content/notes.json`: name the
hub), and for an old single-file hub whose notes sit in its page (give it `hubs/<hub>/index.html`): it turns each lecture's notes into
spoken text (the "What's tested" box, headings with a pause, tables read row by row, symbols, units and prescription
shorthand spelled out: mg, po, qd/bid/tid/qid, q6h),
uses Timmy Time's pronunciation lexicon (`tools/podcast/lexicon.json`) and writes both mp3s.

```bash
python3 tools/narrate.py occlusion --lec nccl --force
```

`--text` prints what it would say (check a new hub's hard words with it first), `--level full|plain|hy` picks one level,
`--jobs 4` runs lectures in parallel, and without `--force` it skips files that exist.

**A hub recorded a section at a time** (`core.json`'s `"recBy": "section"`, since 2027-01-01: the boards hub, whose pages show
one section of a unit) has one recording per section, `<section id>-<level>`, and one for each unit's High-yield box,
`<unit>-high-yield-<level>`. `tools/audio/texts.mjs` lists what every recording is spoken from, for `narrate.py`, `push.mjs`, the
build and the smoke test. `--lec anes-max-doses` is one section, `--lec anes` the whole unit:

```bash
python3 tools/narrate.py boards --level plain --lec anes-max-doses --force
```

**Getting words said right** (Sam, 2027-01-01: "Do an extra pass to make sure words are pronounced correctly"):

- `say()` in `tools/narrate.py` turns written forms into spoken ones: fractions and formulas ("over", "times"), ratios ("1 to
  100,000"), units, blood pressures, Roman numerals ("Class two", "cranial nerve seven"), slashes, hyphen-numbers ("MMP 8").
  The page's own words still show in Follow along.
- `heteronyms()` there settles words said two ways: espeak takes most for nouns, so "use the AED" and "record the depth" were
  said as nouns. A verb is passed on with its last letter a capital (`usE`), which the lexicon's `_exact` gives its sound.
- `tools/podcast/lexicon.json`: a word to its phonemes, case ignored, its `'s` form made by itself. `_letters` are acronyms
  read letter by letter (INR, CEJ); `_exact` are ones said some other way, matched with their capitals (IgA, CoA, NSAIDs).
- **To check a hub's words:** print them with `--text`, get Kokoro's phonemes for each distinct word (`to_phonemes` in
  `tools/podcast/render_podcast.py`), and compare them with misaki's American dictionaries and CMUdict (pip packages `misaki` and
  `cmudict`; don't add them here). Read every difference, small ones too: a wrong vowel scores as a small one ("LID-o-caine" for
  lidocaine, 2027-01-01). Read through the words neither has. Then transcribe the recordings with Whisper
  (`faster-whisper`, `small.en`) and compare with the script: a word it hears as another word is worth a listen, and one
  it only spells its own way ("mepivacane") is fine.

**High yield** (the third reading level, since 2026-11-12) is built into `hubs/<hub>/content/notes.json` (`hy`) by the
content build, so record it after that build and run the build again after recording:

```bash
python3 tools/narrate.py occlusion --level hy --jobs 4             # every lecture with High yield
python3 tools/narrate.py occlusion --level hy --lec nccl --force   # one, again
node tools/audio/push.mjs occlusion --wait                       # then publish them (it runs the build)
```

It writes `audio/<lecture>-hy.mp3` and its words file, which records which text it was spoken from (`"h"`, the first 12
hex digits of the SHA-1 of the lecture's High yield HTML; every level's words file has it). The build names the
recordings that match today's text in `notes.json`'s `rec`, and only those get the recording (and Follow along) on the
page; the rest read in the device's voice. A topic number is read "Topic 2." and the "·" in "A professor's hint · 4 questions in the bank" as a
pause. High yield changes whenever the lecture's notes, predicted topics, hints or questions do, so record it again then
([text-and-audio-never-drift](../rules/text-and-audio-never-drift.md)); the smoke lint names a lecture whose recording no
longer matches. One lecture on a 4-core machine speaks about 50 characters a second (10,000 characters in about 3
minutes); `--jobs 4` manages about 40 a second in all, and the 21 lectures of 2026-11-12 (270,000 characters, 148 MB) took
106 minutes.

**A professor's study guide** (since 2026-11-19; the first was Heme & Endo Exam 3's, whose page came down 2026-11-20) is one recording, `audio/guide.mp3`, spoken from the
page's readable part: `node tools/hub-next/guide.mjs <hub>` prints it (each lecture's heading, its items and its key terms;
not the badges, the question counts or the buttons, so a new question doesn't change it). "L17" is said "Lecture 17"
(`data-say` in that HTML: the attribute is spoken, the text inside is what the page shows). Record it, then build:

```bash
python3 tools/narrate.py <hub> --level guide --text   # what it will say
python3 tools/narrate.py <hub> --level guide --force
node tools/audio/push.mjs <hub> --only guide --wait   # then publish it (notes.json's rec names it)
```

Its words file says which text it was spoken from (`h`), as High yield's does. Exam 3's first guide (90,000 characters) took 26 minutes on 4 cores and
made a 112-minute recording (54 MB); the short one that replaced it the same evening, 43,000 characters, took 12 minutes (56 minutes, 27 MB). A change to how `widget/guide.js` draws the readable part needs the same change in
`guide.mjs`: the smoke test compares the page's text with it.

**Word timings for Follow along** (since 2026-11-12). The engine highlights each word as Listen reads it
(`widget/hub.js`), from a `<lecture>-<level>.words.json` beside each mp3: the words as the page shows them and when each is
spoken. `narrate.py` writes it with every mp3 it renders, from Kokoro's own timings (`create_timed`, kokoro-onnx 0.6.1 or
later, which `tools/kokoro-setup.sh` installs). For an mp3 made any other way, or before this, make it from the recording:

```bash
python3 tools/narration_words.py occlusion --lec nccl --level full   # one file; without --lec, every narrated lecture
python3 tools/narration_words.py occlusion --check                  # which are missing or stale (no Kokoro needed)
```

It reads the notes from `hubs/<hub>/content/notes.json`, predicts where each sound falls with Kokoro's duration model
(cut down to that output, about 20 times faster than speaking; it needs the `onnx` package, also installed by the setup
script), and aligns that to the mp3's loudness; nothing is re-spoken. A minute or two for a 35-minute lecture. Checked against
exact timings: median error 20-40 ms, 96-100% of words within 0.2 s (its docstring has the numbers). Each file it makes
prints how many words start on speech (about 99.5% when they line up); under 97% it says so. Then run it again with
`--render`: it speaks the notes afresh (about a fifth of the lecture's length) and lines the two recordings' spectra up,
which is exact wherever they say the same words, and it names any minutes of the recording that **don't** say today's notes.
Those minutes mean the notes changed after the narration was made: regenerate it with `narrate.py`
([text-and-audio-never-drift](../rules/text-and-audio-never-drift.md)). That is how Perio Session 5's drift was found
(2026-11-12). `tools/audio/push.mjs`
refuses a recording with no words file or one made from another recording of it, so a regenerated mp3 goes up with its
words file; `narrate.py` already wrote it.
