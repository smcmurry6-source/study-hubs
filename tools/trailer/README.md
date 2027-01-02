# The trailers

Videos hosted by Timmy from the Timmy Time studio, made to send to the class. Each one is a folder here, and the tools take
its name (`--trailer <folder>`):

| Trailer | Folder | What it is |
|---|---|---|
| The INBDE Hub | [`inbde/`](inbde/README.md) | 3:52, January 2027 ([the task](../../vault/tasks/2027-01-01-inbde-trailers.md)): how its questions are made, the hub, and a minute and three quarters of Crown Harbor. |
| The redesign | [`redesign/`](redesign/README.md) | 1:34, November 2026 ([the task](../../vault/tasks/done/2026-11-13-launch-trailer.md)): a tour of what was new. |

**Nothing here is on the site.** The videos, their working files (`out/<trailer>/`) and a list of leaderboard names, if one
is used (`names.local.json`), are never committed (`.gitignore`): the site publishes every file in `main`, and per-person
names stay out of the repo ([learner-data-privacy](../../vault/rules/learner-data-privacy.md)).

## The shared tools

| File | What it does |
|---|---|
| `voice.py` | Speaks each caption of the trailer's `script.md` in the show's voice (Kokoro, the show's blend and lexicon). |
| `listen.py` | Listens back with a speech recognizer: which lines it heard differently, and when each word starts, so a tap or a cut can land on a word. It only listens to lines that changed. |
| `audio.py` | Lays the lines end to end, plays the trailer's `music.py` under them, masters `audio.wav` (-14 LUFS) and writes `timeline.json`. Everything else is cut to that file. |
| `record.mjs` | Plays the trailer's `shots.mjs` in a preview (`tools/preview/serve.js`, made-up data, production blocked) and records each shot at 2560 x 1440, **a frame at a time**: the page's clock is stopped and moved exactly 1/30 s a frame, so scrolls, taps and animations land evenly. |
| `compose.mjs` | Draws every frame of the picture from the timeline alone, with the trailer's `picture.mjs`. Four pages draw in turn, so a frame may depend on nothing but its time: `--same 60` draws 60 frames twice, in two orders, and says whether any differ. |
| `cut.mjs` | Puts the frames and the sound together: the mp4 (1920 x 1080, 30 fps), with `.vtt` and `.srt` captions beside it. |
| `studio.mjs` | The studio's inside, drawn in layers with its light, and the Timmy who can talk. |
| `trailer.mjs` | Finds the trailer's folder and its `out/` folder. |

## What a trailer's folder holds

| File | What it is |
|---|---|
| `trailer.json` | The video's file name, title and artist; how fast Timmy reads (`speed`); spellings he says letter by letter that the captions show plain (`shown`); how loud the music is under his voice (`under`). |
| `script.md` | His lines, in the Timmy Time script format. A `##` heading is a shot; each paragraph is one caption. |
| `music.py` | Its music and sound effects, and where its shots and key moments fall. |
| `shots.mjs` | What is on screen in the recorded shots: taps and scrolls timed to his words, and where the camera looks (`K.cam`). |
| `picture.mjs` | Everything drawn: the page and the `draw(t)` that puts each part where it is at `t` seconds. |

## Make one

Needs what a Timmy Time episode needs (`tools/podcast/README.md`: Kokoro and its model files, `ffmpeg`), Playwright with
Chromium, `pip install faster-whisper` for `listen.py` and, for the INBDE Hub's, `pip install pyloudnorm` and the game's music
(`node tools/pocket/sounds.mjs`).

```bash
python3 tools/trailer/voice.py --trailer inbde      # the lines                     (a minute)
python3 tools/trailer/listen.py --trailer inbde     # were they heard right, and when is each word (a minute)
python3 tools/trailer/audio.py --trailer inbde      # the sound and the timeline    (under a minute)
node tools/trailer/record.mjs --trailer inbde       # the footage                   (--shot answer,hub for some, --sheet for a contact sheet)
node tools/trailer/inbde/game/takes.js              # the INBDE Hub's only: Crown Harbor    (<take>,<take> for some, --every 15 for a quick look)
node tools/trailer/compose.mjs --trailer inbde      # every frame                   (2 minutes of drawing for 15 s of trailer on 4 cores)
node tools/trailer/cut.mjs --trailer inbde          # the video                     (a minute and a half)
```

Change a line in `script.md` and run all six again: the timeline moves, so the picture is cut again to the voice.
`compose.mjs --at 3.2,14` draws single frames to `out/<trailer>/stills/` while working on the drawing, `--from 64 --to 78.4`
draws a stretch, and `--keep` leaves the frames that are already there.

**Look before sending it:** a contact sheet of the whole cut, a full-size frame of every shot, and the finished mp4's own
loudness and peak (`ffmpeg -i <file> -af ebur128=peak=true -f null -`). What an agent can't check is how it sounds: the
balance of voice, music and effects is Sam's to judge by ear.

## Rules that apply

Timmy sounds like the show (`tools/podcast/LORE.md`), and a trailer is not an episode: no number, no likes, no comments. The
captions are his words exactly. American English. What Sam has asked of every trailer: "professional and polished like it could
have been released as a real trailer", even scrolling, small captions that don't cover the page, no gradient across the
bottom. If a video ever goes on the site, it needs an About page entry, a still with a Play button for reduced motion, and the
size check (`node tools/ci/size.js`).
