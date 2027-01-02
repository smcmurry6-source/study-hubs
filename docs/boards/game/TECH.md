# How it is built

## Shape

```
src/boards/pocket/
  rules/     fights, path, instruments, charms, kits, moods, Depths, money. Pure functions, no page, seeded
  data/      instruments.js charms.js germs.js regions.js encounters.js scenes.js story.js people.js rooms.js decor.js
             staff.js town.js talk.js  (words and numbers)
  learn/     which question next, which patient, comebacks, "I'm sure" record. Pure functions over the engine's plan
  world/     the renderer (engine.js), scenes, camera, animation
  ui/        sheets, hand, path, clinic panels, almanac. Real HTML over the canvas
  sound/     player.js (songs in layers and modes, effects, the mix), files.js (is it on, and where) and list.json (what there is; written by tools/pocket/music/render.py, served as game/sound.json and fetched with the first sound)
  save.js    one save, on the device and the server
  act.js     acts out what the rules say happened
  day.js     a patient by day, from the sofa to the goodbye
  chat.js    who is in the practice today, what they say, and hiring
  main.js    ties them together, the hub's side of it
tools/pocket/   bake/ (sprites), music/ (score and render), sim.js, player.js (made-up student), look.js (pictures of every move and screen)
```

- **Rules never touch the page.** Every action is a function from state to new state and a list of events; the page acts
  the events out. The prototype's `logic.js` already works this way. It is what makes the simulator, resuming, and the
  weekly challenge being the same for everyone possible.
- **The hub's own messages** (`widget/toast.js`) let taps through while the game is open, and its streak cheer stays out (`ui/pocket.css`): on a phone they cover the health bars. On a wide screen they stay behind the game.
- **Whatever follows the scene is kept clear of a sheet or the hand by its own place, not by the camera** (`follow()` in `ui/page.js`): the camera glides, and a slow phone draws that late. `game-play.js --only stops` checks it the moment each one comes.
- **The practice's clock** is `data/seasons.js` through `w.when()` (`world/index.js`), and `window.DP_WHEN = { day, hour, weather }` moves it: the tests, `look.js` and Sam's play link use
  that. `world/yard.js` looks at it once a second, and `main.js` changes the label and the song when the part of the day or the season does.
- **Seven picture sheets at once** in `world/engine.js` (`PLACE`): `pocket`, one shared by `burrow` and `rooms`, `clinic`, one shared by the region and `people`, `yard`, the season's own, and `decor`. `use(name)` says which of
  those that share a place is wanted. Sprites are found by name, so only the seasons may use one twice (`game-data.test.js`).
- **The rooms** (`world/plan.js`): five across and three deep, 112 units square (84 until DP-08c), with each one's picture, lamps, people, and doors; `way(from, to, stands)` is the walk between two through the ones
  that stand. `world/clinic.js` draws them: `showRooms(levels, who)`, `build(id, to)`, and `wreck({ op: [1, 2, 3, 4], wait: [...] })` for the opening. The view grows with what's built (`reach()`).
- **Things you can move** (DP-08c): `data/things.js` (kinds), `rules/place.js` (squares, and settling two on one), `world/free.js` (generated: free squares), `ui/things.js` (what's where, in the first script) and `ui/place.js` (moving them, in `more.js` since DP-12). In the save, each is a line of
  its own under `last`, `'at:plant:1': 'wait f 4 1 0'` or `'box'`, so two devices' moves merge like everything else there.
- **Decorations** (DP-09): `data/decor.js` is the list, and only the build reads it. `game/decor.json` is that list and where each picture is on the `decor` sheet; the page fetches it (`api.decor` in `world/index.js`) and
  `stock()` in `rules/place.js` adds the kinds to `data/things.js`'s. A bought one is `bought['d:crate:1']`, at its price; what a room is done up in is `last['paper:wait']` and `last['floor:wait']`.
- **A wallpaper or a floor** is one flat picture, laid over the wall or floor material of its room by the sprite shader (`FS_SPR`): a number from 128 up in the picture map's fourth channel is where on the sheet it starts (`E.tile()`), so the sheet must stay
  within 1,024 by 512.
- **People you know** (DP-09a): `world/people.js` moves them, `chat.js` is the page's side, `rules/talk.js` picks a line. `data/talk.js` is read only by the build, which writes `game/talk.json` (20 KB, fetched when the practice opens;
  without it nobody speaks and nothing else waits). Somebody hired is `bought['s:theo']`. `save.eve` is last night in a few words, used for two days. What each person has already said is on the device only (`boards-pocket-v1:said`).
- **Outside sounds** (DP-08c) are loops over the practice's air: `sound.air('practice', levels)`, asked once a second. One is downloaded the first time there's something of it to hear.
- **Forty lights and 24 shadows a picture,** and only those that reach it. The more rooms stand, the softer each lamp, or a full house washes out.
- **The lawn is flat and exact** (`show: 2`): a sheet's depth has too few steps for a picture that wide, so the shader works the ground's out from its material (lawn, street, water), and it sits 9
  units back so floors, feet and puddles are always over it. A new ground material needs a line there.
- **The sun's shadows** are found in the picture, pixel by pixel (`uSun`): what isn't on the screen throws none.
- **Six scripts** (and `dev.js`, 24 at most, for dev mode, which only its code fetches: [the hub note](../../../vault/hubs/boards.md))**:** `pocket.js` (185 KB at most, with its styles), `more.js` (106), `desk.js` (64, since 2027-01-01: the menus that are places of their own, fetched with `more.js` and after it: [ART_AND_SOUND.md](ART_AND_SOUND.md), "Menus"), `sound.js` (12: the sound's player, asked for as the game opens and never waited for; `sound/later.js` in the first script keeps what was asked of it until it's here) and, before the title, `open.js` (24): the title and the opening ([OPENING.md](OPENING.md), "As built"). `tools/build-boards.js` fails over a limit.
  And `guide.js` (18), is the guide (`ui/coach.js`, `ui/spot.js`, `data/guide.js`): asked for as the title comes up and never waited for ([OPENING.md](OPENING.md), "The guide").
- **Things to notice** (`data/notice.js`, `ui/notice.js`) are in the practice too, since DP-10b: places in a room's own units, asked after people and before rooms when the picture is tapped, with a button each for a keyboard.
- **Data is data.** A new instrument, germ, charm, encounter or room is an entry in `data/`, checked by a schema test, and only
  something truly new needs code. Every entry names its picture and sound; the test fails on a missing one.
- **Everything playable is HTML** (buttons, cards, text), with the canvas behind it as scenery. Keyboard and screen readers get
  the whole game that way.

## In the hub

- It is the boards hub's game: its own tab (`#harbor`, played at `#harbor/play`) and a card on Home since the redesign of 2026-12-31 ([OPENING.md](OPENING.md)). `SH_HUB.arcade` lists it; the skin file (`pocket/arcade.js`)
  loads the game on first use, so the hub itself gets no slower.
- **Questions** are drawn by the engine's own question card inside the game's panel, and recorded through the engine's one answer
  path (`HX.recordAnswer` with `ctx: "game"`): `src/boards/pocket/main.js`'s `lock()`.
- **The plan** comes from `shDrill` and the hub's review schedule: `readPlan()` and `context()` in the same file.
- **Chairside went** in DP-01 (2026-12-23), with its tests and its two trophies. `migration_v110.sql` (applied 2026-12-23) names `deep-pocket`.
- Until launch the About page and the dashboard's "Coming soon" card still say Chairside. DP-22 changes both.

## Files that aren't code

Sprite sheets and music would grow this repo with every redraw, and recordings may not be committed here at all
([no-narration-in-the-repo](../../../vault/rules/no-narration-in-the-repo.md)). They go on **the audio site**, which keeps no history
and is the same origin:

- `hubs/boards/game/<name>.<hash>.<webp|mp3|json>`, named by a committed `hubs/boards/content/game.json`, which `tools/build-boards.js` writes from `sound/list.json`.
  MP3, not M4A: every browser starts it at the same moment, near enough to measure, so the layers stay together.
- The audio repo's `tools/publish.mjs` takes that folder and prunes it by `game.json`, as its `video/` folder works ([its pull request](https://github.com/smcmurry6-source/study-hubs-audio/pull/3),
  merged 2026-12-23). While the hub isn't on the live site, it reads `game.json` from `claude/boards-hub`.
- **After changing a sound:** render (`tools/pocket/music/README.md`), then `node tools/pocket/push.mjs` uploads what's new, waits, sets `up` in `files.js` and
  rebuilds. While `up` is false the game asks for no sound and shows no sound button. `window.DP_SOUND` points it elsewhere (the tests, Sam's play link).
- **Only the sound is in `game.json` so far.** The picture sheets are still in this repo; moving them means naming both files of each there and in `world/`.
- Files are named by their content, so they're cached for good and an update downloads only what changed.
- **A sheet is two pictures** (DP-05): `<name>.webp` (material, shade, glow, exact) and `<name>-shape.webp` (surface direction and depth, half size, squeezed), so
  `game.json` names both. `pocket`, `burrow` and `clinic` load when the game opens, `gumwood` and the practice's `rooms` behind them; a night waits for its region.
  Every region has a script of its own, Gumwood too since DP-17 (`game/<id>.js`, at most 24 KB gzipped, from `src/boards/pocket/regions/`), run once when it's first needed. It has the region's film in it too (`world/<id>-film.js`, DP-15). A place can have things that happen by the turn (`sprout`: Papilla Meadows' mushroom, the Red Line's stations, DP-16). The main cast, people, Gumwood and the four seasons have their frames in `game/pocket.json`, `game/people.json`, `game/gumwood.json` and `game/<season>.json`, fetched with their pictures (`LATER` in `tools/boards/frames.cjs`).
- The frame loop estimates main-thread drawing time separately from GPU completion. On slow WebGL devices it waits for outstanding work to finish. `governor()` in `world/motion.js` picks a level from that estimate, one governor for the practice (three levels) and one for a fight (five, `REGION`: the same three, with two finer ones before them, below) (2027-01-02). A fight begins at `PLAIN`, as finely as its art is, and is given the finer two one at a time after 45 good frames each, only while nothing has been late: a machine that can't keep up is never asked for more than it was before they came. After about 15 late frames (over 22 ms) it goes down a level, and straight to the least when a frame takes over 60. Level 1 lights at most 450,000 samples of the practice and caps the canvas at 1.5 backing pixels per CSS pixel. Level 2 is 150,000 samples, 12 lights, no sun shadows and one backing pixel. It tries a level up again only after 600 good frames, and waits four times as long each time that fails: being fast at a lower level doesn't prove the higher one fits, and going back and forth is itself the stutter. Nothing is drawn while a full-screen menu (`.dk`) covers the world: `W.veil(on, by)`, from `layout()` in `ui/page.js`. The HUD, camera coordinates and hit tests stay in CSS pixels.
- **Nothing that pans is rounded to a whole pixel of the art** (2027-01-02). One is three or four of the screen's, so a slow pan went in jerks. A fight, a film and the start screen are drawn at a whole number of pixels to one of the art's (`E.fine()`: up to 4, as the screen has them, within `REGION`'s most), and whatever moves sideways by the camera is put down with `E.snap()`, on one of those. **Use `E.snap()`, never `Math.round()`, for a new layer's x.** The art looks the same: sparks and dithering still count in its own pixels. The flat canvases do the same with a factor `M` (`onward.js`, `load.js`, `hubs/boards/card.js`), which begins at 1 for the ferry and the card and goes up once frames come on time (back to 1 for good if that was too much); the walk starts finer only when the fight before it was drawn finer in time (`W.keeps`). The practice pans smoothly by another way: its picture is drawn a little wide and moved by what's left over.
- **A sheet is unpacked off the page's own thread** (`createImageBitmap`, `E.warm()`), then handed to the graphics chip. For a region that isn't tonight's, call `W.warm(id)` ahead of its first picture and `W.cool()` when it isn't wanted any more.
- [Profile the clinic](../verify/dp-21/README.md#rendering-performance).
- Simple graphics paints the clinic at scene resolution, comparing each visible pixel against the baked depth of furniture, rooms and people before nearest-neighbor scaling. It caches up to four megapixels of frames. Battle scenes keep the cheaper draw order.
- `prototype/` holds the first sheets (1 MB, once). It is deleted from the branch at launch.

## Saves

*Built in DP-03: `src/boards/pocket/save.js`, whose header has the shape.* One save for each player, at most 31 KB as the server writes it out (it takes none over 32; it was 24 KB until DP-09). *Version 5 (after DP-18e): the server's copy has `best` and `bought` folded together by what each name starts with (`tight`, `packed()`), which only `parse()` and the two calls to the server know of: the device's copy, the merge and the rules see the same lines as before, so a new `best` key needs nothing. A version 4 page never writes over one. The largest there can be is 26,945 bytes of 31,744; the test wants 2 KB free.* *Version 4 since DP-10a: `met` holds which germs were cured and which charms carried, a bit each, in the order of their data files. The largest there could be was 30,179 bytes then.* *Version 3 since DP-10: where a thing stands is a short line in `put`, not `last`. The largest there can be, eight regions, every decoration bought and placed, every friend and Depth and the longest night, was 28,518 of 31,744 bytes then; `game-save.test.js` prints it*: progress, clinic layout, collection, friendships, settings, and the night in progress.

- **The last thing bought** is held aside in `lent` (in memory, not in the save) until something else is done or Build is left, and can be given back until then (`lend()`, `keep()`, `giveBack()`; 2026-12-30). It's written, and sent, only once `keep()` has settled it. The harbor fund's keys are `bought['t:lamps']` and `best.jar`.
- **On the device** after every action. **On the server** at the end of each stop, after buying or building, and when
  the page is hidden, at most once every 20 seconds, never during a quiet spell (`shDb.busy()`).
- A save has a number that goes up. If another device saved first, the game keeps the one that is further along for anything that
  only grows (collection, rooms, friendships, story) and the newest for the rest, and never loses money spent or earned.
- **Link my devices** merges the two saves the same way.
- A save from any older version always loads: a version number, one small upgrade step for each change, and a test with a real save
  from every released version.

## Server

One migration, `migration_v111.sql` (DP-03; applied 2026-12-23), tested on a throwaway copy (`tools/release/pg.js`, its own
suite is `tools/release/game.js`, and `rls.js` checks what is closed).

| Table | Holds | Size |
|---|---|---|
| `game_saves` | visitor, save, number, time | A class of 100: under 3 MB |
| `game_weeks`, `game_week_scores` | the week's setup and 16 ids; one row a person a week | Tiny. A year, then a summary |
| `game_bosses` | the month's boss, its health, the total | Tiny. Counted once every few minutes from answers already stored |
| `game_gifts` | who left which of 12 gifts where | Tiny. 90 days |

- All through functions, no public table access, PL/pgSQL, each under 20 ms, and **nothing added to the answer save**.
- Visiting returns only the clinic's look and the chosen name, through the visit keys Timmy's place uses.
- The week's 16 questions are told only once you start. The first answer to each after that is the one that counts, so stopping and
  starting again changes nothing.
- Weekly scores are worked out on the server from the recorded answers, so they can't be typed in. Only the tiebreak (how
  well "I'm sure" matched) comes from the page, since the answer save doesn't keep it.
- What the game gives the rest of the site (pieces for Timmy's place, trophies) is a later migration that waits for the launch: [REWARDS.md](REWARDS.md).
- Ordinary nights start a private `deep-pocket` arcade session and keep its ID in the night save. A resumed night reuses it
  for up to six hours. Win or lose, finish once with a null score. The server decides whether the night lasted 20 seconds
  and earned the daily 50 XP and 25 crowns, plus 100 of each for the first qualifying arcade game that day. Boosts double
  only the 50 XP. The pay sheet uses the server's receipt. Weekly challenges have their own scoring path.

## Budgets

| | Limit |
|---|---|
| Code and words, gzipped | 185 KB, loaded when the game opens (181 until the second tough germs, 183 used; the numbers in `src/boards/config.js` are the ones checked). *About 177 used at DP-10c, with comments left out of the built file (`bare()` in `tools/boards/bundle.cjs`).* A second script, `more.js`, has 106 KB of its own (104 used on 2026-12-31, with the frames, `ui/frame.js`, and the places' pictures, `ui/cards.js`; 99.7 the day before: the harbor fund went in, then the animated map, `ui/trail.js`, the supply bag, `ui/bag.js`, and going down, `ui/tonight.js` on the operatory in `ui/oper.js`, and the end of a night, `ui/pay.js` on the podium in `world/stand.js`, and its words are packed like the first script's) and comes once the game is open: it takes shared modules from the first (`BoardsPocketParts`) |
| First open to playable, on a phone on 4G | 4 seconds, with a drawn loading scene |
| The loading screens | `load.js` 16 KB (the night crossing, first of all to arrive, and the frame the rides share) and `trip.js` 14 KB, fetched behind the practice, with `onward.js` in it: the walk from one stop to the next, through the region's own picture. A ride also needs its region's picture, 75 to 105 KB. If the script isn't there in 1.2 seconds, plain words show instead |
| Added to the hub's own first load | 0 |
| A region's art / the one song of its two that a night plays | 820 KB (700 until each had a sixth germ) / 1.6 MB, and up to 0.5 MB more for the parts that react, fetched when needed |
| Frame rate on a mid-range 2021 phone | 60, never under 40. Drops bloom, then half the lights, then resolution by itself (DP-21). In since DP-01: the engine asks when each frame is really drawn (a fence; the page's clock can't tell); over 30 ms, it draws fewer, and the fight's clock runs on |
| Graphics memory / decoded sound | 96 MB / 60 MB. A region is let go when you leave it. *Sound at its most, measured with the real files at DP-10c: 48 MB in a boss's fight, 55 in Gumwood with everything on, 58 at the practice. To fit, everything but a bed outside a fight is decoded at 32 kHz* |
| Battery | 30 frames a second when nothing moves for 5 seconds; stops when the page is hidden |

Old phones without WebGL2, and anyone who chooses **Simple graphics**, get reduced motion and simpler lighting, with drawing capped near 30 frames per second.

## For everyone

Keyboard for everything · read aloud in order, with fights described in words · 44 px targets · nothing by color alone ·
no flash over three a second · reduced motion turns off shake, zoom and weather · text sizes follow the hub · works from
320 px wide, portrait and landscape · pause anywhere, no clock.

## Tests

| Test | Checks | When |
|---|---|---|
| `game-rules.test.js` | Every rule, every instrument and charm, the targets in RULES.md | Every PR on the game, under a minute |
| `game-bank.test.js` | Adding, changing and retiring questions ([LEARNING.md](LEARNING.md)) | Every PR on the game or questions |
| `game-save.test.js` | Old saves, two devices, a save cut off halfway | Every PR on the game |
| `game-data.test.js` | Every entry complete, its picture and sound exist, spelling, no text over its box; every day of four years against the site's seasons | Every PR on the game |
| `game-story.test.js` | Every callback, line of the Molar and thing to notice is played into being on a real save, none comes up before it's true, and two players with different nights hear different things | Every PR on the game |
| `game-people.test.js` | Every path the people walk is clear, every line can come up and none before it's true, each member of staff's night perk, keepsakes | Every PR on the game |
| `game-play.js` | A scripted player: a story night, a case, a purchase, somebody hired, reload mid-fight, the practice looked around in every season, a room built and made better, a section read, a charm kept, on a phone and a laptop, and (`--only trades`) every trade an encounter can offer | Every PR on the game |
| `game-music.js` | The music's own player on plain tones, through a scripted night down every row of the table in [ART_AND_SOUND.md](ART_AND_SOUND.md), a day at the practice and the stories: every change on a bar, none over a question | Every PR on the game, under a minute |
| `tools/pocket/sim.js` | 2,000 nights at each setting, for balance (`--rate`, `--fit`, `--pairs`; the student is `player.js`) | By hand, after changing numbers |

The scripted player hides nothing from the site and never touches the class's data
([verify-before-pushing](../../../vault/how-to/verify-before-pushing.md), `tools/ci/no-leaks.js`).
