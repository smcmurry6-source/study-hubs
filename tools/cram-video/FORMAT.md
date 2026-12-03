# How a chapter is written

The cram video is one chapter per course of Review of Systems (the mocks' 14 courses), in the order of the hub's
`core.json` `groups`, between an intro and a sign-off. A chapter is one file, `chapters/<course id>.json`. The renderer
draws every scene from it and Timmy speaks every `say` line, so the file is the whole chapter: the picture, the words and
when each thing appears. `node tools/cram-video/check.mjs [<course>]` checks a file and prints its length.

Write it from the course's material only: `node tools/cram-video/extract.mjs <course>` writes `out/src/<course>.md` (its
High yield topics, the professors' High-yield points, the cram list and the High yield notes, part by part). Those notes
were vetted against the professors' slides and standard references, so a fact in the video says what they say. Don't
add facts from memory that the notes don't have; a memory trick may be new (and must be true to the facts it encodes).
Scope is the hub's: nothing from a course the mocks don't cover. No graded quiz or exam question, copied or reworded
(the lightning round's questions are new, written from the notes). American English.

## The file

```json
{
  "id": "hn",
  "title": "Head & Neck Anatomy",
  "intro": "One or two sentences Timmy says over the chapter card.",
  "scenes": [ { "type": "bullets", "title": "...", "say": ["...", "..."] , ... }, ... ],
  "outro": "Optional: one short line after the lightning round."
}
```

## Length

Aim for the course's word budget (spoken words, `say` lines, intro and outro together; `check.mjs` counts them):
about **30 words per mock question** in the course's blueprint (`core.json` `mock.blueprint`): HN 540, DA 480, F1 540,
F2 540, OM 420, NS 420, CR 480, RN 360, HE 480, MG 420, ET 300, EB 300, RD 420, EM 300 (within 10% either way). Timmy reads about
156 words a minute. That is the whole video at about 45 minutes, so spend the words on what is most tested: the High
yield topics and the professors' High-yield points first, and leave out the rest. Lean on the screen: a scene's items
can hold more than Timmy says aloud (he says the hook, the screen holds the details).

About 10 to 16 scenes a chapter, then a **lightning round** of 2 or 3 `quiz` scenes at the end (a short board-style
question each), and at least **3 memory tricks** a chapter (a `mnemonic` scene, or a `trick` on any scene). Good tricks:
acronyms and phrases, a vivid image, a rhyme, a pattern ("odd = ..."), a contrast pair, a number hook. Use the notes'
own mnemonics when they have them (SALFOPSM, C-A-B); make new ones that are easy to say and true. Don't make one that
needs another trick to remember.

## Scenes

Every scene has `type`, `say` (one or more lines Timmy speaks, in order) and, except `quiz` and `timmy`, a `title`
(up to 44 characters). Optional on any scene: `kicker` (a small label over the title, up to 40 characters, usually the
part: "HN-2 · Skull and cranial nerves") and `trick` (a memory trick on a sticky note, up to 90 characters, shown with
a sparkle at the `[*]` marker in a `say` line, or with the scene's last line if there is no marker).

**Steps and `[>]`.** A scene starts with its title showing. Each `[>]` in its `say` lines shows its next step at that
word (the next bullet, card, table row, letter, flow step, key item, curve or level). Put the marker right before the
words that name the step. **The number of `[>]` markers in a scene equals its number of steps** (check.mjs fails it
otherwise). A line with no marker shows nothing new.

| type | steps | fields |
|---|---|---|
| `bullets` | each item | `items`: 2-6 strings, up to 80 characters each |
| `cards` | each card | `cards`: 2-6 `{ "head": "...", "body": "..." }` (head up to 28, body up to 110 characters); `"big": true` on the scene draws each head large (numbers, doses: `"0.3 mg"`) |
| `table` | each row | `heads`: 2-4 column names; `rows`: 2-7 rows of the same number of cells, each up to 42 characters (the first column is the row's name) |
| `mnemonic` | each letter | `word`: the acronym, 2-10 capital letters (or a short word); `items`: one entry per letter, what it stands for (up to 60 characters, starting with that letter); `phrase`: optional, a sentence whose words start with the letters ("Some Anatomists Like Freaking Out Poor Medical Students"), shown at the `[*]` marker (or with the last letter when there is none) |
| `flow` | each step | `steps`: 2-7 strings, up to 46 characters; `layout`: `"row"` (left to right, up to 5 steps), `"col"` (top to bottom) or `"cycle"` (a loop, 3-6 steps); optional `labels`: one string per arrow (steps minus 1, or as many as steps in a cycle), up to 24 characters |
| `figure` | each key item | `fig`: one of the hub's drawn figures (below); `items`: 2-7 strings, each starting with the figure's letter and a colon ("C: Superior orbital fissure: III, IV, V1, VI"); the picture is on the left, the items on the right, and the letter an item names lights up in the picture when it shows |
| `curves` | each curve | `x`, `y`: axis names (up to 28 characters); `curves`: 1-4 `{ "label": "...", "kind": "sigmoid" | "hyperbola" | "line" | "decay", "a": n, "b": n }` on a 0-100 by 0-100 plot. `sigmoid`: a = midpoint x, b = steepness 1-10 (5 is typical), top at 100; `hyperbola`: a = Km (x at half max), b = Vmax (the top, up to 100); `line`: a = slope, b = y at x = 0; `decay`: a = half-life in x units, b = start y. Optional `marks`: up to 3 `{ "x": n, "label": "..." }` dashed lines (P50, Km) shown with the scene |
| `pyramid` | each level | `levels`: 3-7 strings, top first, up to 40 characters; `"build": "up"` shows them bottom first (markers then name the bottom one first) |
| `quiz` | none | `stem` (up to 220 characters), `choices`: 4 or 5 strings (up to 70 characters), `answer`: the index of the right one (0-based), `why` (up to 140 characters, shown with the answer). `say`: exactly 2 lines, no markers: the first reads the question (the stem, then "Is it" and the choices, or just the stem when the choices are long), the second gives the answer and why. A countdown with a ticking clock runs between them by itself |
| `timmy` | none | Timmy alone, full screen, for a word to camera. Optional `caption`: up to 60 characters in big letters beside him. Use sparingly (0-2 a chapter) |

Drawn figures (`fig`), each with its letters and key (read them in `out/src/<course>.md` and in the figure's key:
`node -e` over `hubs/review-of-systems/content/figures.js`, or ask): Head & Neck `hnSkullBase` (A-J: the cranial base
from above, the foramina), `hnTongue` (A-E: the tongue's nerves), `hnTrigeminal` (A-G: V1, V2, V3 and the great
auricular on the face, the three foramina), `hnItf` (A-H: V3's branches, chorda tympani, the middle meningeal and
maxillary arteries), `hnNeck` (A-F: the triangles); Dental Anatomy `daNumbering` (A-F: Universal, Palmer, FDI),
`daAnomalies` (A-F: gemination, fusion, concrescence, taurodontism, dilaceration, dens in dente), `daAngle` (A-C: Class
II, III, I), `daOcclusal` (A-F: six occlusal outlines); Radiology `rdErrors` (A-F: foreshortening, elongation, overlap,
cone cut, apices or crowns missing, blur), `rdMaxAnt` (A-E), `rdMaxMolar` (A-F), `rdMand` (A-G), `rdPano` (A-D: chin
down, correct, chin up, tongue off the palate). Only these: other pictures are a `flow`, `table`, `cards` or `curves`.

On screen text (titles, items, cells, cards): short, telegraphic, the way a cram sheet reads. `**word**` makes a word
stand out (the key term or number; one or two an item). Symbols and abbreviations are fine on screen (→, ↑, ↓, ≥, °,
Na⁺, Ca²⁺, CN VII, mg, IM, MI). Don't repeat the title in every item.

## How Timmy talks (`say`, `intro`, `outro`)

- **He is Timmy Tooth** (`tools/podcast/LORE.md`: read "Who he is" and "How he talks"): small, deep voice, warm, dry,
  quick. This is not a Timmy Time episode; it's a cram session. Jokes are rare and short (one a chapter at most, never
  in the way of a fact); number thirty-one may get one line in a chapter or two. Never "TIMMY" in capitals.
- **Spoken text is written for the voice** (Kokoro, `tools/podcast/README.md`, "Writing a script for Kokoro"): spell out
  numbers, units and symbols ("zero point three milligrams", "one hundred to one hundred twenty a minute", "three
  sodium out, two potassium in"); letters read as letters in capitals with hyphens (`A-T-P`, `I-G-G`, `C-A-B`, `S-L-O-B`,
  `H-I-P-A-A` is said "hippa", so write `HIPAA`); cranial nerves as "cranial nerve seven" or "C-N seven" (never "VII"
  aloud); "V-two" for V2; no parentheses, slashes or abbreviations in `say` ("intramuscular", "mill-equivalents" only if
  needed, "versus"). Watch heteronyms (live, close, use, lead, tear, wound, minute, present): reword.
- **One idea a line.** A `say` line is a sentence or three; a new line is a new breath. Short sentences read best.
- **Tell them what to know, and the trap.** "The trap: ..." when the notes name a common mix-up.
- The chapter's `intro` says the course and what's coming in a breath ("Head and neck. Foramina, the trigeminal, the
  neck's triangles."), no greetings (the video's intro does that). The lightning round needs no announcing beyond its
  first question's line ("Lightning round." can open it).

## A small example

```json
{
  "type": "mnemonic", "kicker": "HN-1 · The neck", "title": "External carotid branches",
  "word": "SALFOPSM",
  "items": ["Superior thyroid", "Ascending pharyngeal", "Lingual", "Facial", "Occipital", "Posterior auricular", "Superficial temporal", "Maxillary"],
  "phrase": "Some Anatomists Like Freaking Out Poor Medical Students",
  "say": [
    "The external carotid has eight branches. The internal carotid has none in the neck.",
    "[>] Superior thyroid, [>] ascending pharyngeal, [>] lingual, [>] facial,",
    "[>] occipital, [>] posterior auricular, and the two terminals, [>] superficial temporal and [>] maxillary.",
    "[*] Some anatomists like freaking out poor medical students."
  ]
}
```

```json
{
  "type": "quiz",
  "stem": "A patient has a droopy left eyelid, a small left pupil and a dry left forehead. Where is the lesion most likely?",
  "choices": ["Oculomotor nerve", "Cervical sympathetic chain", "Facial nerve", "Ciliary ganglion"],
  "answer": 1,
  "why": "Horner: partial ptosis, miosis, anhidrosis. A cut sympathetic chain, classically a Pancoast tumor.",
  "say": [
    "Droopy left lid, tiny left pupil, dry left forehead. Where's the lesion?",
    "The cervical sympathetic chain. That's Horner. A third nerve palsy droops the whole lid and blows the pupil wide."
  ]
}
```
