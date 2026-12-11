# The Semester in Review

A two-minute Christmas video for the class at the end of fall 2026, narrated by Timmy: the semester's eleven hubs in
numbers, what the class's study time adds up to, the nukes, and the hall of fame. Like the launch trailer
(`tools/trailer/`), it is a file Sam sends the class. [The task](../../vault/tasks/done/2026-12-10-semester-in-review.md)
has Sam's calls (16:9 with captions beside it, the real leaderboard names, Christmas throughout, the opening by the
fire, the dives into the tree's ornaments, "super epic" nukes, a school drawn from Sam's photos).

**Nothing here is on the site.** The video, the frames and the working files (`out/`) and the leaderboard names with
their per-person facts (`names.local.json`) are never committed (`.gitignore`): the site publishes every file in
`main`, and names next to per-person numbers stay out of the repo
([learner-data-privacy](../../vault/rules/learner-data-privacy.md)). This folder is the script and the tools that make
the video again. `facts.json` holds class totals only; `names.example.json` holds made-up names in the same shape, so
everything runs without the real file.

## How it is put together

One camera and no cuts (Sam: "Make the transitions seamless and super cool"). The room is one drawing the camera moves
over, and each section is a scene inside one of the tree's ornaments: the camera pushes into an ornament until its
glass fills the frame and the scene inside is the whole picture, pulls back to the tree between sections, and at the end
pulls out to Timmy by the fire.

1. **The fire**: Timmy in his armchair with a cocoa, the fire crackling, the tree beside him.
2. **The title** inside the star on the tree.
3. **The hubs**: a gift tag lists the eleven hubs while their ornaments light up one by one; the answers and the
   percent right count up.
4. **Part 1, the hours** (the gold ornament): 3,822 hours, as the UAB School of Dentistry at night with a window lighting
   for each stretch of hours, then a push through one window into a lecture hall (159 days with no sleep), then a strip
   of five more comparisons, each a scene of its own (a Christmas movie a day, brushing, the walk to the North Pole,
   the sleigh to the Moon, and the day before the exam).
5. **Part 2, the nukes** (the red ornament): the war room, the streak counter, the launches on a calendar, the roll call,
   a drawn countdown and the blast, then the three who armed one and never launched, and the longest run.
6. **Part 3, the hall of fame** (the silver ornament): the top three on a stage, then the quick hits.
7. **Back by the fire**, and the end card.

## What is in it

| File | What it does |
|---|---|
| `script.md` | Timmy's lines: a `##` heading is a section, each paragraph one caption, `[pause N]` and `[mark id]` for the picture, `{key}` for a name from `names.local.json`. |
| `facts.json` | The class totals the script and the picture use, read from the database on 2026-12-10, and the comparisons' arithmetic. |
| `names.example.json` | Made-up names in the shape of `names.local.json` (never committed): what Timmy says (`say`), the launches, the unlocks, the top three, the longest run. |
| `voice.py` | Each caption in Timmy Time's voice (Kokoro, the show's blend and lexicon, at 1.08 speed to fit two minutes), to `out/voice/`. |
| `audio.py` | Lays the lines out, writes the new music cue (sleigh bells and celesta over the show's own synthesized instruments), the fire's crackle and the nukes' sounds (the alarm, the beeps, the riser, the blast; all new), masters `out/audio.wav` and writes `out/timeline.json`, the times everything else is cut to. |
| `timmy.mjs` | Timmy from `widget/pet.js`, with a Santa hat, a scarf, a mug of cocoa, a headset and a beard, and a mouth that can talk. |
| `kit.mjs` | The shared drawing helpers: ink, snow, stars, string lights, the stat lines, a clock, a desk. |
| `room.mjs` | The room: the fire, the armchair, the window, the tree with the eleven hub ornaments and the three doors. |
| `school.mjs` | The UAB School of Dentistry, drawn from Sam's photos (the brick wings, the limestone tower, the glass lobby and canopy, the sign and the 1919 plaque, the lamp posts' banners), a lecture hall and the lobby, all at Christmas. |
| `panels.mjs` | Part 1's scenes, side by side on one strip: the school and the lecture hall, the movie nights, the brushing, the walk, the sleigh, the lobby. |
| `blast.mjs` | The blast: a fireball that rolls into a mushroom cloud of shaded billows that boil, the stem, the dust along the ground, the shockwave, the condensation ring, embers, and Timmy in the snow in front with sunglasses and his cocoa. Its frame-by-frame drawing runs in the page. |
| `scenes.mjs` | The rest: the title, the hubs' tag, the war room and countdown, what came after, the hall of fame, the gift tags, the end card. |
| `compose.mjs` | Draws every frame in Playwright from the timeline alone (a browser per worker) to `out/frames/`; `--sheet t1,t2,...` for a contact sheet, `--at` for stills, `--from`/`--to` for a stretch. |
| `cut.mjs` | The frames and the sound in one file: `out/semester-in-review.mp4` (1920 x 1080, 30 fps), with `.vtt` and `.srt` captions beside it. |

## Make it again

Needs what a Timmy Time episode needs (`tools/podcast/README.md`: Kokoro and its model files, `bash tools/kokoro-setup.sh`;
`ffmpeg`; `scipy`) and Playwright with Chromium. Put `names.local.json` next to this file first (the class's leaderboard
names, read with read-only SQL; its shape is `names.example.json`'s), or the made-up names are used.

```bash
python3 tools/semester-review/voice.py       # the lines             (a minute)
python3 tools/semester-review/audio.py       # the sound, the timeline
node tools/semester-review/compose.mjs       # every frame           (about 7 minutes on 4 cores)
node tools/semester-review/cut.mjs           # the video and its captions
```

Change a line in `script.md` and run all four again: the timeline moves and the picture is cut again to the voice.

## Rules that apply

Timmy sounds like the show (`tools/podcast/LORE.md`; this is not an episode, and he never says what he is wearing).
The captions are his words exactly, with figures where he says numbers (`SHOWN` in `voice.py`). Every number is a class
total, except the per-person ones in `names.local.json`. American English. If the video ever goes on the site, it needs
an About page entry and the size check (`node tools/ci/size.js`).
