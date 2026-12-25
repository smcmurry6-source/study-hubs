# Building it: the order and the briefs

The briefs, in order. The order gets one region perfect first, then everything around it, then the other seven, so a mistake in the
recipe is made once. **Each brief is one session and one PR into `claude/boards-hub`,** never `main`. A region may take two sessions.

## How a session runs

1. Read `AGENTS.md`, `docs/boards/NEXT.md` ("How a boards session runs"), this folder's README, and your brief with the notes it
   names. Nothing else whole.
2. Build it. Look at it: screenshots on a phone and a laptop, and moving frames for animation, beside the prototype's.
   Fix what looks off before showing anyone.
3. Run the tests your brief names, `node tools/build-boards.js --check`, `node tools/ci/syntax.js`, `node tools/ci/vault.js`, and the
   smoke test once.
4. **Update Sam's private play link** (the artifact in README.md) with what now works, and send screenshots.
5. In the PR: tick the box here, write two or three lines under the brief on what the next session must know, and put
   anything left over on the to-do list.
6. **Once the PR is merged, launch the next brief in a new session** (Sam, 2026-12-23: "Once this session is merged, launch dp-04 in a
   new session"; "Have dp-04 do the same for dp-05 and so on"; "Launch all of the next sessions at high effort level"): `create_session`
   on this repo, from `claude/boards-hub`, `effort: high`, titled with the brief, with the prompt below, and when Sam's usage window next resets if
   you know it (NEXT.md, "Checkpoints"). **Launch nothing past a ▲:** tell Sam it is their
   turn, and what to look at; the next brief starts when Sam says go. Nor when the PR couldn't merge.

**Stop for Sam** at the briefs marked ▲. Everything else merges into `claude/boards-hub` when CI is green (Sam's standing OK of 2026-12-09).

**To start any session:**

> Do the next unticked brief in `docs/boards/game/BUILD.md` on `claude/boards-hub`. Read `AGENTS.md`, `docs/boards/NEXT.md` and
> `docs/boards/game/README.md` first. Follow BUILD.md's "How a session runs" to the end: a PR into `claude/boards-hub`, merged when CI
> is green, then the next brief launched in a new session at high effort, unless a ▲ comes first. Apply a finished, tested
> migration once its PR is merged (Sam's standing OK, 2026-12-23, `vault/decisions.md`).

## Part 1: one perfect region

- [x] **DP-01 Move in.** The prototype becomes `src/boards/pocket/`, split as TECH.md says, built by `tools/build-boards.js` and opened
  from the hub. Questions come from the hub's bank, through its card and answer path. Chairside comes out.
  *Done when:* the prototype's fight plays inside the hub on the whole bank, each answer is recorded once, `game-bank.test.js`
  passes, and nothing in the repo names Chairside except history, the About page and the "Coming soon" card.
  *Done 2026-12-23. For the next session:* the folders and checks are in [the hub note](../../../vault/hubs/boards.md). `rules/fight.js` is the
  prototype's fight as plain data with a seed, which is what DP-02 grows and DP-03 saves; until DP-03 the save is on the device and leaving
  ends the fight (the pay is kept). The sheets sit in `hubs/boards/game/` until DP-06 moves them to the audio site, and the
  baker moved to `tools/pocket/bake/` in DP-04. The game doesn't pay XP for a finished
  fight yet (answers pay as always). The site has 27 trophies again; the About page still says 29, for DP-22.
- [x] **DP-02 The rules.** All of RULES.md with no art: path, 60 instruments, 40 charms, kits, moods, Depths, money, all 40 germs,
  bosses included, as data, and the simulator. *Done when:* the targets hold and `game-rules.test.js` runs them in CI.
  *Done 2026-12-23. For the next session:* `rules/night.js` is a whole night as plain data (its header lists every action by stage), and it
  round-trips through JSON at any step, which is what DP-03 saves. The hub still plays one fight, on the new rules; `path`, picks, camp and the
  rest have no page until DP-04. Who clears what is on target; night length and finished rooms aren't ([RULES.md](RULES.md), "Where they stand").
  After changing a number: `node tools/pocket/sim.js`; after a new instrument or charm, `--rate` first, so the pretend student knows its worth.
- [x] **DP-03 Saves and the server.** The one save, two devices, resume mid-fight, and the migration in full, weekly, boss and gifts included.
  *Done when:* the database suites pass on a copy. **The migration is applied only after Sam's "merge".**
  *Done 2026-12-23. For the next session:* `save.js` holds the save (its header says which part a new thing goes in, so two devices can always be put
  together) and the talk with the server. The fight in progress is `last.night`, packed and checked by `rules/tonight.js` after every action and
  picked up by `carry()` in `main.js`. DP-04 puts the whole `rules/night.js` night there instead: raise `v` in `tonight.js`, check it the same way,
  and keep `given`, which is what stops the pay being paid twice. `migration_v111.sql` was applied on
  2026-12-23, after DP-04. The weekly, boss, visit and gift calls have no page until DP-19.
- [x] **DP-04 The night, playable.** Path, picking instruments, camp, peddler, encounters, charms, upgrades, the pay, in Gumwood with
  the germ we have. The first ten nights' teaching. *Done when:* a whole night takes 10 to 15 minutes and resumes anywhere.
  *Done 2026-12-23. For the next session:* `main.js` runs a night (`STAGE` has one entry a stop, `plan()` decides what tonight is), `act.js` acts out what
  the rules say happened, `ui/screens.js` draws the sheets. The story is counted, not told: `best['story:gumwood']` goes 1, 2, 3, one for each
  cleared night from night 2; Marlo's scenes go there. Every germ but Gingi is Gingi in its own colors (`skin()` in `world/burrow.js`), whoever you meet
  is the mushroom picker with the plain trades in `data/encounters.js`, and healed ground is flowers and light. The baker is in
  [`tools/pocket/bake/`](../../../tools/pocket/bake/README.md). A new instrument or charm needs its small picture: `game-data.test.js` fails without one.
  Befriended germs are counted and named on the pay sheet, and help from DP-10. The lesson about staff waits for DP-09a.
- [x] **DP-05 Gumwood, finished.** Trep, Fuso, Old Calculus and The Red Complex drawn and animated, five encounters, Marlo's three
  nights, the healed village, the map. *This sets the recipe for every region: write it down in ART_AND_SOUND.md.*
  *Done 2026-12-23. For the next session:* the recipe is in [ART_AND_SOUND.md](ART_AND_SOUND.md), with what the first new region still has to change in the code. For
  sounds: `act.js` acts out every event a fight has, `world/burrow.js` every move (contact is where the freeze and the dust are), and `ui/page.js`'s `bubble()` is where
  someone speaks; `sound/` holds only the prototype's beeps. A sheet is two files now, so the audio site's `game.json` has to name both. Old saves still load.
  How far the healing goes is `story:gumwood` (0 to 3) and `flowers:gumwood`. The almanac (DP-10) can retell the story from `data/story.js`.
- [x] **DP-06 Sound.** The score tools, the main theme, Gumwood's two layers, the clinic's three, the boss theme, the first 45
  effects, the player and the mix. The audio site's change ([TECH.md](TECH.md)).
  *Done 2026-12-23. For the next session:* six songs and 68 effects, written as code in [`tools/pocket/music/`](../../../tools/pocket/music/README.md) (its README says how to
  add a region's), played by `sound/player.js`. Sam hears it on the play link (2026-12-23); whether the music is *good* is still the ▲'s question, so ask before more is written.
  The sound is on the audio site and on in the hub since 2026-12-23 (Sam: "Merge the audio and continue"; [its pull request](https://github.com/smcmurry6-source/study-hubs-audio/pull/3)). After changing a sound, render and run
  `node tools/pocket/push.mjs`. The picture sheets still sit in `hubs/boards/game/`; they can move there now.
- [ ] **▲ Sam plays Gumwood** on a phone, with sound, for a few nights. Is it fun on the third night? Too easy? Is the music good?
  Change the recipe here, before seven more regions copy it. *Sam said "continue" on 2026-12-23, before answering these, so Part 2 goes on; ask again before DP-11, the first
  region that copies Gumwood. On 2026-12-24 Sam wrote "Start dp-11", without answering them: they're still open.*

## Part 2: everything around it

- [x] **DP-07 Days.** Case patients, the patient box, Rounds, thank-yous, the waiting room, cases on the review schedule.
  *Done 2026-12-23. For the next session:* `learn/cases.js` is the rules (who's in today, a visit, how it comes out), `day.js` runs a visit, `ui/day.js` draws its
  sheets and `data/people.js` makes up the patient. The second operatory passes `perDay: 3` to `cases.day()` in `day.js`. **DP-10b's first patient** is
  `day.seat(cases.visit(null, { seed, name }, [one question id]))`: no box, one question, then Rounds and the goodbye; a drawn face of Marlo's own is still to add, since
  `people.js` makes one from the seed. Thank-yous are counted in the save (`best['thanks:letter']`) and stand in fixed places (`SPOTS` in `world/clinic.js`), eleven at most:
  the grid can take over there. Finished cases, and those with 60% or more right, are counted for [REWARDS.md](REWARDS.md) (`save.cases`, `save.good`). The fourth sheet slot
  in `world/engine.js` is shared by the region and the patients (`people`): the one that's needed is loaded back in.
- [x] **DP-08 The practice, part 1: outdoors, and where the game opens.** Day and night outside, and the four seasons by the real date
  ([CLINIC.md](CLINIC.md)). From here the game opens in the practice, for everyone, not in Gumwood.
  *Seasons are done when:* each one, and the first week of each, looks right at morning, evening and night in screenshots; a test walks every day
  of a year against the site's own seasons; Sam's play link can show any of them (a switch only it has), and Sam has a picture of all four.
  *Done 2026-12-23. For the next session:* CLINIC.md's "As built" has how it works; TECH.md has the renderer's side. `data/seasons.js` is the calendar, the sun and
  the weather, `world/yard.js` everything outdoors, `ui/around.js` looking around. `window.DP_WHEN = { day, hour, weather }` moves the clock, for the tests, `look.js`
  and the play link's Season button (`tools/boards/play-switch.js`). `main.js`'s phases by day are `home`, `title` (tonight's sheet), `waiting` and `rooms`; `practice` is gone.
- [x] **DP-08b The practice, part 2: the rooms.** All fourteen rooms at three levels, lawn and wildflowers where the rooms you haven't bought would stand, buying and making better, what every
  room does by night and by day, the Library, and the two starting rooms as a wreck in layers for DP-10b.
  *Done 2026-12-23. For the next session:* CLINIC.md's "As built" under Rooms has what each room does. `data/rooms.js` has prices and words, `data/night-rooms.js` and
  `data/day-rooms.js` the numbers, `world/plan.js` where each stands, who works there and the way between them. `save.levels` is `{ id: 1 to 3 }`. The other rooms' pictures are a
  sheet of their own (`rooms`), which shares a place with the burrow's: never give two sheets a sprite with the same name (a test says so). For DP-10b, `W.wreck({ op: [1, 2, 3, 4],
  wait: [...] })` says what is still wrong with the two rooms, and `node tools/pocket/look.js <out> rooms --jobs 10` shows each layer. A full house is very busy to look at.
- [x] **DP-08c The practice, part 3: placing things, and the seasons' sounds.** Bigger rooms (Sam: "a bit cramped"), what patients leave can be put anywhere, and rain, wind, birds and crickets outside.
  *Done 2026-12-24. For the next session:* CLINIC.md's "As built" under Decorating has how it works. A room is 112 units, 16 squares of 7. **A new kind of thing** is an entry in `data/things.js` (wall or
  floor, how many turns, how many at most), a sprite, and something that counts how many you have; the grid, the save and the "Your things" sheet take it from there. It takes one square today: a sofa needs more, which is the first
  thing DP-09 adds to `rules/place.js`. **After changing any room's model** run `node tools/pocket/bake/grid.js`, which works out the free squares again (`world/free.js`). DP-10b's diploma can be the first thing a player hangs.
- [x] **DP-09 Decorations.** The catalog: 120 pieces in ten sets, furniture that takes more than one square, rugs, wallpapers and floors. (It was "Decorations and people"; the people were too much for one session and are DP-09a.)
  *Done 2026-12-24. For the next session:* CLINIC.md's second "As built" under Decorating has how it works. **A new thing to buy** is a line in `data/decor.js`, a model in `tools/pocket/bake/decor/`, and
  `python3 pack.py decor`; its words, numbers and sprite places are `game/decor.json`, fetched with its sheet and not counted in the code. **About 15 KB of the 180 KB for code is left,** for people, helpers, the opening and
  the rest: words belong in a fetched file like that one. `save.goods` is what was bought, `save.wears(part, room)` what a room is done up in, `P.stock(sets)` adds the kinds to `data/things.js`'s. A keepsake for a wall can be
  given a `set` in `THINGS` to hang over a room's own pictures. A set's radio tune is DP-10c's.
- [x] **DP-09a People and keepsakes.** The rest of "People" and "Decorating" in [CLINIC.md](CLINIC.md): the six staff, hired once, each with a desk, a routine and one night perk ("The lesson about staff" waits for it); the
  regulars, who drop in, sit in favorite seats, talk to each other and say something about the season, the story and last night; Mason, the cat; and keepsakes that can't be bought, for what there is to earn one from today
  (the boss, a friendship, a season), with the rest counted in the save for later. Split it again if it is too much.
  *Done when:* each member of staff can be hired, is seen at work and does their perk at night, with the simulator run again for what they add to the win rate; what people say is never about something that
  hasn't happened; everyone walks round furniture a player has put down or is seen not to need to; every keepsake can be placed.
  *Done 2026-12-24. For the next session:* CLINIC.md's "As built" under People has how it works. **Only about 4 KB of the 180 KB for code is left:** DP-09b's callbacks and anything else in words go in a fetched file, and DP-10 will
  need code taken out first or a second script fetched later. What people say is `data/talk.js` (fetched as `game/talk.json`); a line with a condition is `[text, 'needs']`, and `facts()` in `rules/talk.js` is the list of what
  can be known, which is where `data/callbacks.js` can start. `save.eve` is what last night was like. The purse counts `right`, `sure`, `back` and `pets`, and `best` has `won:<season>` and `kit:<id>`, for DP-10 (LORE.md's and REWARDS.md's lists); Depths
  aren't counted yet, because none can be played. **Story threads placed:** the cat leaves by the same window each evening and is back in the morning; Rosa steps out to the front step each evening; Gus and the stopped clock; Marlo counts.
- [x] **DP-09b The story's bones.** [LORE.md](LORE.md): the whole story as a two-page outline, every thread with the brief that plants, repeats and pays it
  off; the memory and `data/callbacks.js` with its first 60 lines; The Harbor Molar; Gumwood's wrapper, legend, postcard and details. It comes before
  the opening because the opening plants half the clues. Send Sam the outline, and go on building.
  *Done when:* a test shows every callback can come up and none speaks of what hasn't happened; two made-up players with different nights hear different things.
  *Done 2026-12-24. For the next session:* LORE.md's "As built" has how the memory, the paper and the tap spots work, and the recipe for a callback. **Code: about 4 KB of `pocket.js`'s 180 KB is left, but there is now a second
  script,** `more.js` (4 KB of its 60 used; `src/boards/pocket/more.js`), fetched once the game is open: DP-10's almanac, notice board and milestones belong there. **The save is nearly full at its very largest** (31,058 of
  31,744 bytes with all eight regions, the whole catalog and the longest night): anything DP-10 counts needs room made first, and the `at:` lines (where each thing stands) are the ones to shorten. One callback about once a visit by day and
  one a night from a small germ; 71 so far, 16 of them about something more than a week old.
  **Gumwood's list.** *Threads placed:* the first wrapper word (*kept*, in the brush fence once Marlo's first story is told); the lantern nobody lights, with a striped ribbon on it and everyone wrong about why; a line from Marlo's
  logbook and "KEPT: one seat, front row" in every few issues of the Molar. *Eleven details to tap:* lantern, signpost, fence, round window, chimney, dentist's sign, crates, glowing mushroom, doorknob, flags, flowers.
  *Callbacks:* the four trades that count, Old Calculus, the raft and the wrapper. *Postcard:* halfway down on a story night, once each.
- [x] **DP-10 Long play, part 1: what you take down with you.** Helpers and befriending, the terrarium, kits' outfits, moods and Depths on screen. The save gets room, and counts what [REWARDS.md](REWARDS.md) needs. (It was all of "Long
  play"; the almanac, the notice board and the milestones were too much for one session and are DP-10a.)
  *Done 2026-12-24. For the next session:* the "As built" notes under Kits, Helpers, Moods and Depth in [RULES.md](RULES.md) have how each works. `ui/pack.js` is the three choices on tonight's sheet, `world/wear.js` what Timmy has on, `world/weather.js`
  a mood's air, `data/pals.js` what a friend says by the fire. **`pocket.js` has only about 2 KB of its 180 left: everything new goes in `more.js`** (11 of its 60 used), and `main.js` reaches it by `more2()`, which is null until it's fetched.
  **The save has 3.2 KB left at its very largest** (28,518 of 31,744 bytes). What it counts for milestones is in the headers of `save.js` and `rules/memory.js`. A kit is open once its region's `story:` is 3, so a region's brief gets its
  kit for nothing; it adds its three small germs' fireside lines, and a small model for any with a shape of its own (ART_AND_SOUND.md, "Hats and companions").
- [x] **DP-10a Long play, part 2: what you look back on.** The almanac (germs met, cured and befriended; instruments and charms found; the hub's facts met; the wrappers' page of eight gaps; the stories so far, told again from `data/story.js`), the
  notice board with its three small goals, the sixty milestones, and "When you say you're sure": [CLINIC.md](CLINIC.md), "Goals, without pressure", [LEARNING.md](LEARNING.md) and [LORE.md](LORE.md). All of it in `more.js`, words in a fetched file if
  they're long. Nothing may expire, nag or count days away. The same list has "Coming back after a break": people already notice (DP-09b), the gentle first night isn't built.
  *Done when:* each is reached from the practice by tap and by keyboard and looked at on a phone and a laptop; a test works out every milestone and goal from a made-up save, and each can be reached with what is built today or says plainly which
  region it waits for; the chart is right for made-up answers and says so when there are too few; the save's very largest still fits.
  *Done 2026-12-24. For the next session:* CLINIC.md's "As built" under Goals has how it works. **Code: `pocket.js` has about 1.8 KB left of its 180, after the Library's sheets, Build and the catalog moved to `more.js` (about 27 KB of its 60).**
  A sheet that lives there opens through `soon()` in `main.js`, which waits for the script or says it won't open. **The save's very largest is 30,179 of 31,744 bytes** (version 4), and the test stops at 31,109: a new thing to
  keep has to be small. OPENING.md wants the opening watched again from the almanac: its Stories page (`ui/board.js` `LEAF.stories`) is the place. **A new region** adds five facts to `data/almanac.js`, each from a checked record, and its wrapper; its
  milestones open by themselves. `game-goals.test.js` fails until it has. Milestones: 49 of the 60 can be reached today, and each of the other 11 names what it waits for.
- [x] **DP-10b The opening.** Everything in [OPENING.md](OPENING.md): the full-screen title with New game and Continue, the cutscene (graduation, the
  letter, the ferry, the door, the headlamp), the wreck and the repairs that take Timmy's last dollar, the tutorial played in the practice, then the first night. It comes here because it shows
  the practice, its people and its days, which have to exist first. Send Sam the script and a picture of each scene as soon as they exist, and go on
  building; the ▲ below is where Sam plays it.
  *Done when:* a new player goes title, cutscene, practice, tutorial, first night, and a returning one always lands in the practice; it can be
  skipped, stopped at any step and picked up, and watched again; it works with motion reduced, by keyboard, at 320 px and in
  landscape, with sound and without; the limits in OPENING.md are measured; Sam has a recording of it.
  *Done 2026-12-24. For the next session:* "As built" in [OPENING.md](OPENING.md) has how it works. It is the game's third script, `open.js` (24 KB allowed, 18 used), fetched before the title. The film plays the `theme` and `night` songs as they are:
  **an arrangement of the theme to its five scenes is DP-10c's**, one line in `show()` of `ui/opening.js` to switch on. `game-play.js` gets past the title by itself; a test that wants it sets `window.keepTitle`.
  *Lore placed:* the unopened letter (one more in the post behind the door), A.L. in the headlamp's band, the clock at ten past four, the cat who was there first, and "our dentist locked his door one winter". Running jokes begun: the door handle, Juno's tooth. Ten things to tap in the two
  first rooms (`practice` in `data/notice.js`: chair, sink, poster, window, stool, bell, pens, hearth, bookshelf, plant). No postcard or callbacks of its own. *Not placed:* Rosa's drawer and the fur on the soup bowl (on the list for DP-10d).
- [x] **DP-10c Music that listens.** "Fresh, and listening to you" in [ART_AND_SOUND.md](ART_AND_SOUND.md): the cycling, the new reactions in `sound/player.js`, a second song for
  Gumwood, two more for each time of day in the practice, the ten short radio tunes a finished set of decorations earns (DP-09), and the reacting parts of Gumwood's, the boss's and the practice's songs. It comes before Sam's week so that Sam hears it
  before seven regions copy it. Ask Sam first what's good and bad about the six songs there are, if that hasn't been answered; don't write more in a style Sam doesn't like.
  *Done when:* a scripted night goes through every row of the table and a log shows each change landing on a bar, none while a question or explanation is up; the memory
  and download limits hold; Sam has a two-minute recording that walks through the reactions, each named.
  *Done 2026-12-24. For the next session:* "As built" and the recipe for a region's music are under the table in [ART_AND_SOUND.md](ART_AND_SOUND.md). Sam heard six songs first ("Sounds good"), then the rest were written in that style. **A staged scene** (DP-10d) gets
  its music from `sound.song('story')` and `sound.mood('uneasy' | 'funny' | 'sad' | null)`, as `tell()` in `main.js` does, and a scene cut with the picture can use `snap` as the opening does. **Changing any sound:** `render.py`, `check.py`, then
  `node tools/pocket/push.mjs`, which needs the audio repo attached. `sound/list.json` is fetched as `game/sound.json`, so it isn't in the code's 180 KB: `pocket.js` with its CSS is at 177.4, `more.js` at 28.7 of 60, `open.js` at 17.8 of 24.
- [x] **DP-10d Gumwood's staged ending.** Split from DP-10b, which had the opening to fill it. "One staged moment at the end of each region's story" in [LORE.md](LORE.md): after Marlo's third night, the real characters, light and camera, in Gumwood's own art and
  the practice's, no new sheet. The film's player (`world/film.js`: sets, cues and a camera) is what to build it on; it is in `open.js`, so either that script is fetched for it or the player moves to `more.js`. With it, the two bits of lore DP-10b left:
  Rosa puts the unopened letter in her drawer, and there is fur on the soup bowl.
  *Done when:* it plays once after the third night, can be skipped and seen again from the almanac's Stories page, works with motion reduced, by keyboard and at 320 px, and Sam has a recording. It's the pattern for the other seven, so say how in ART_AND_SOUND.md's recipe.
  *Done 2026-12-24. For the next session:* "A staged ending" in [ART_AND_SOUND.md](ART_AND_SOUND.md) is the recipe. A region's film is one entry in `world/ending.js` (in `more.js`), played by the opening's own player (`staged()` in `ui/opening.js`), so `open.js` is
  fetched for it. It takes the place of the third night's closing talk, and a region without an entry, or one whose pictures can't be fetched, still has the talk. Gumwood's is 14 beats, 58 seconds. *Lore placed:* the letter goes in Rosa's drawer, there's orange fur on the soup
  bowl, and Mason leaves by the window. `reel.js` makes the recording with its sound. Sizes: `pocket.js` with its CSS 177.5 of 180, `more.js` 32.8 of 60, `open.js` 18.3 of 24.
- [ ] **▲ Sam plays a week,** from New game: the opening, the clinic, days, helpers, two kits. From here the game is whole, with one region. *Sam wrote "Start dp-11" on 2026-12-24, right
  after DP-10d, without saying how a week of playing went, so Part 3 has begun and this box stays open.*

## Part 3: the world

Each region: its look, five germs, five encounters, its own rule, its person's three nights, its healed version, its two songs
with the parts that react ([ART_AND_SOUND.md](ART_AND_SOUND.md), "Fresh, and listening to you") and its sounds, and its share of [LORE.md](LORE.md): threads, legend, postcard, staged ending, callbacks and ten small details. Each ends with a contact sheet and a short recording for Sam, who can say "change this" while the next one
is being built.

- [x] **DP-11 Enamel Heights:** the place, its five germs, five people to meet, acid snow, Dot's three nights, how it heals, and its share of the lore. Split in two: its songs, sounds and staged ending are DP-11b.
  *Done 2026-12-24. For the next session:* how a region is added now is in the recipe ([ART_AND_SOUND.md](ART_AND_SOUND.md), "How a region is wired in"): it has a script of its own (`game/enamel.js`, 9.0 of 24 KB), fetched with its pictures (669 of 700 KB) the first
  time a night goes there. Tonight's sheet has a button for each region once there are two open; a region the student hasn't finished is picked for them. Until DP-11b it plays Gumwood's songs and air (`tune` in `data/patients.js`), and Dot's third night ends in a talk.
  Sizes: `pocket.js` with its CSS 177.7 of 180 KB, `more.js` 34.6 of 60, `open.js` 18.3 of 24. DP-12's five germs won't fit in what's left of the first: a region's looks (`world/looks.js`) can move to
  its own script first, and the map and almanac ask for the script before they draw one.
  CI plays the game in a job of its own now, `smoke (game)`: with a second region it no longer fit in the desktop job's 20 minutes.
  *Placed.* Threads: the wrapper word *your* (on a crystal, after Dot's first night), the wheel over the mine that turns with nobody there, rails that go TO THE FAIR, Dot asking after old post, and Rosa promising to say. Legend: the miner who never came up. Postcard: the Heights'.
  Ten details and two more, in `data/notice.js`: the way into the mine, the wheel, the rails, the signpost, the snowman, the skis, the crystal, the icicles, the lit window, the snow that fizzes (ordinary snow once Dot's first night is won) and the paper snowflakes. Callbacks: 14 in `data/callbacks.js`
  (the yeti's mitten, the germ in a hard hat, the box, the canary, the boss, White Spot's letter, Dot's tastes, cold water, both wrappers on the radio), with headlines and small ads in `data/molar.js`. A keepsake: sugar from the old mine.
- [x] **DP-11b Enamel Heights' songs, sounds and staged ending.** Split from DP-11, which left Gumwood's music standing in.
  *Songs:* two, as "A region's music" in [ART_AND_SOUND.md](ART_AND_SOUND.md) says: glass bells, harp, wind ([WORLD.md](WORLD.md)), each with its fight, spark, modes and the four beds it grows through; not Gumwood's keys, pace or band. Then take `tune: 'gumwood'` out of `data/patients.js`.
  *Sounds:* the five germs' voices, the region's air (wind, the wheel's one squeaking note, icicles), and the snow's fizz, which borrows `splat` in `act.js` `melt()`. `sound/player.js` still asks for `fx-gumwood` whatever the region.
  *Staged ending:* `ENDINGS.enamel` in `world/ending.js`, from Dot's third `after` in `data/story.js`; `staged` in `ui/opening.js` still draws Gumwood's region (`W.region('gumwood')`), so give it the region's, and take `enamel` out of `WAITS` in `game-story.test.js`.
  *Needs* the repo `smcmurry6-source/study-hubs-audio` attached (`add_repo`) to publish the sound.
  *Done when:* a night there has its own two songs, which react as Gumwood's do (`game-music.js` walks its table there too), at most 1.6 MB a song and 0.5 for its reacting parts; the film plays once after Dot's third night, with motion reduced and at 320 px too, and again from the almanac; Sam has a
  short recording of the region with its sound (`reel.js --region enamel`).
  *Done 2026-12-24. For the next session:* a region's sound is named after it and nothing else has to be told: `CYCLES[<id>]`, a pack `fx-<id>` and an air `air-<id>` (and `air-<id>3` if it sounds different once it's well), and the player asks for them. A song can be in six (`beats`), and
  `fights()`, `stops()` and `heals()` take the players' names, so no two regions need the same band. The film's `sets` get the region from `w.land('<id>')`, the harbor street from `street()`, and the practice as before; `at.film()` in `world/enamel.js` is how a film stops its wheel and sends everyone home.
  Tests that walk every region by themselves now: `game-data`, `game-story` (every region has an ending), `game-music.js`; add a line to `LAST` in `game-play.js` for the new ending. Sizes: `pocket.js` with its CSS 177.8 of 180 KB, `more.js` 36.6 of 60, `open.js` 18.3 of 24, `enamel.js` 9.2 of 24.
  *Placed.* The lamp hung very low in the mine, the letter in Rosa's drawer again, very small footprints along the rails, and somebody a long way off with a light. The germs heard humming. Nobody is named.
- [x] **DP-12 The Canals:** the place, its five germs, five people to meet, the hidden canal, Captain Juno's three nights, how it heals, and its share of the lore. Split in two, as DP-11 was: its songs, sounds and staged ending, which is the end of Act 1, are DP-12b.
  *Done 2026-12-24. For the next session:* added by the recipe, with four things new to it. **What a germ can do** beyond its moves: `rise` (gets up again), `found` (hidden until it's found) and `crew` (several in one boat, `SPOTS.crew`), in `world/burrow.js`, any region may use them. **The map can keep things back:**
  `BEND` in `ui/screens.js` hides stops round a bend, and `RIPPLES` marks the stop with the side canal (`side` on the stop, from the rules). **A person's portrait** can have another name than their id (`pic` in `data/patients.js`). **The first script was full,** so what draws the things you can move is
  `ui/things.js` there and the moving itself, `ui/place.js`, is in `more.js`. Until DP-12b it plays Gumwood's songs and air (`tune`), and Juno's third night ends in a talk. `node --check hubs/boards/game/pocket.js` after a build: the build itself doesn't notice a name declared twice.
  Sizes: `pocket.js` with its CSS 179.0 of 180 KB, `more.js` 41.1 of 60, `open.js` 18.6 of 24, `canals.js` 9.7 of 24, its pictures 635 of 700. DP-13's five looks won't fit in the first script: move a region's looks to its own script first (DP-11's note says how).
  *Placed.* Threads: the wrapper word *see* (on a mooring pole), Juno's five notes, and an arrow scratched in the quay with A.L. and a tiny S. Legend: a gondola with no gondolier. Postcard: the Canals'. Twelve details in `data/notice.js`: the gondola, the bridge, the washing, a striped pole, the signpost, the bell tower, some steps, a light under the
  water, the water before and after it clears, the church, and the paper boat. Callbacks: 16 in `data/callbacks.js`, two headlines in `data/molar.js`. A keepsake: the ferry's spare lifebuoy.
- [x] **DP-12b The Canals' songs, sounds and staged ending,** and the end of Act 1. Split from DP-12, which left Gumwood's music standing in.
  *Songs:* two, as "A region's music" in [ART_AND_SOUND.md](ART_AND_SOUND.md) says, in the band [WORLD.md](WORLD.md) gives the Canals, each with its fight, spark, modes and the four beds it grows through; not Gumwood's or Enamel Heights' keys, pace or band. Then take `tune: 'gumwood'` out of `data/patients.js` (`game-data.test.js` leaves a region with one out of
  its sound checks, and `game-music.js` walks its table there once it's gone).
  *Sounds:* the five germs' voices (they borrow Gumwood's), the region's air (water, an oar, a bell a long way off), and the hidden canal, being found and getting up again, which borrow the shared effects.
  *Staged ending:* `ENDINGS.canals` in `world/ending.js`, from Juno's third `after` in `data/story.js`. It's also **the end of Act 1**: read "Act 1" in [LORE.md](LORE.md) and [OUTLINE.md](OUTLINE.md) for what it has to leave the player with. Take `canals` out of `WAITS` in `game-story.test.js` and add its line to `LAST` in `game-play.js`.
  *Needs* the repo `smcmurry6-source/study-hubs-audio` attached (`add_repo`) to publish the sound.
  *Done when:* a night there has its own two songs, which react as the others do, at most 1.6 MB a song and 0.5 for its reacting parts; the film plays once after Juno's third night, with motion reduced and at 320 px too, and again from the almanac; Sam has a short recording of the region with its sound (`reel.js --region canals`).
  *Done 2026-12-24. For the next session:* Bridgeworks borrows Gumwood's songs again (`tune: 'gumwood'`) unless it brings its own. New players in `band.py`: a bandoneon, a mandolin and a reed organ; a room for the Canals, stone over water. `getup` and `reveal` (a germ gets up again, a hidden one is found) are in `fx-gumwood`, which
  is always there, so any region may use them. The film shares `CARVING` in `world/canals.js` with the game: the arrow and the initials are a pixel to a letter now, because in the first try the S was a comma. `WAITS` in `game-story.test.js` is empty: put a region in it if its film comes a session after its pictures.
  Sizes: `pocket.js` with its CSS 179.0 of 180 KB, `more.js` 43.3 of 60, `open.js` 18.5 of 24, `canals.js` 9.8 of 24. The songs 1.29 and 1.61 of 1.64 MB, what reacts 401 and 474 of 512 KB, the effects 234 KB. DP-13's five looks won't fit in the first script: move a region's looks to its own script first (DP-11's note says how).
  *Placed.* The end of Act 1: the arrow was there before the Old Lodger, A.L. is on Timmy's headlamp, somebody has been down here before him, and Rosa doesn't answer. The gondola with nobody in it is seen in the harbor, where somebody whistles the five notes, and it isn't Juno. BACK SOON on the ferry, from Juno's third night. Nobody is named.
- [x] **DP-13 Bridgeworks:** the place, its five germs, five people to meet, the cable cars that swap two stops on the map, Gus's three nights, how it heals, and its share of the lore. Split in two, as DP-11 and DP-12 were: its songs, sounds and staged ending are DP-13b.
  *Done 2026-12-25. For the next session:* **a region's looks are in its own script now,** `world/<id>-looks.js` beside `world/<id>.js`, so the first script has room again; only the small germs who come along stay in it (`PALS` in `world/looks.js`), because one can come to any region. **The map can carry you:** `dp-car` stops and the `dp-wire` between them in
  `ui/screens.js`, and `W.car()` in the world plays the ride when the rules swap two stops (`rode()` in `main.js`); a region without cables says nothing. Until DP-13b it plays Gumwood's songs and air (`tune`), its germs borrow voices (`voice` in `world/bridgeworks-looks.js`), and Gus's third night ends in a talk (`WAITS` in `game-story.test.js`).
  **For DP-14: colors run out.** A ramp is a row of colors; 1 to 122 are used, 128 and up mean wallpapers and floors, so **five are left, 123 to 127,** and a region has taken 10 to 15. Either share older ones, or give wallpapers and floors a range of their own first (`RAMPS` in `world/engine.js`, `mats.js`, `decorpaper.py`).
  Sizes: `pocket.js` with its CSS 173.8 of 180 KB, `more.js` 43.7 of 60, `open.js` 17.9 of 24, `bridgeworks.js` 10.7 of 24, its pictures 598 of 700.
  *Placed.* Threads: the wrapper word *seat* (between the rails, after Gus's first night), forty years of notes signed A.L. with a tiny S., Gus's hymn and his apology to the stopped clock, and a second clock, left with him to mend eleven years ago and never fetched, whose label is in the same handwriting (Gus says so himself, and can't put a name to it: DP-18 should say whose it is); two bowls in Rosa's bag. Legend: the big gold crown, made for
  somebody too big, who went off to grow into it. Postcard: Bridgeworks'. Twelve details in `data/notice.js`: the crown, the stump, the clock, a hook, the braces, the tires, the gauge, a bollard, the tooth that hangs from its neighbors, the tug, something sunken, and a note. Callbacks: 16 in `data/callbacks.js`, two headlines and two small ads in `data/molar.js`. A keepsake: a cable car on its tower.
- [x] **DP-13b Bridgeworks' songs, sounds and staged ending.** Split from DP-13, which left Gumwood's music standing in.
  *Songs:* two, as "A region's music" in [ART_AND_SOUND.md](ART_AND_SOUND.md) says, in the band [WORLD.md](WORLD.md) gives Bridgeworks (clarinet, ticking percussion, brass), each with its fight, spark, modes and the four beds it grows through; not the keys, pace or band of the regions before it (Enamel Heights: E minor at 108, F sharp minor in six; the Canals: a C minor
  tango at 116, F minor in six; Gumwood's are in `songs.py`). Then take `tune: 'gumwood'` out of `data/patients.js` (`game-data.test.js` leaves a region with one out of its sound checks, and `game-music.js` walks its table there once it's gone).
  *Sounds:* the five germs' voices (the Loose Screw borrows Trep's, the Overbite Fuso's, the Elastic Tanny's, the Dentures Gingi's and Bruxa Calculus's: `voice` in `world/bridgeworks-looks.js`), the region's air (gulls, a rail, a tug a long way off, a hammer while it's sore), the cable car, which borrows `ripple` in `rode()` in `main.js`, and the Loose Screw's knock.
  *Staged ending:* `ENDINGS.bridgeworks` in `world/ending.js`, from Gus's third `after` in `data/story.js`: the clock nobody came back for, and its label in the notes' handwriting. Nobody is named. Take `bridgeworks` out of `WAITS` in `game-story.test.js`, add its line to `LAST` in `game-play.js` and the region to the ending jobs there.
  *Needs* the repo `smcmurry6-source/study-hubs-audio` attached (`add_repo`, access: push) to publish the sound.
  *Done when:* a night there has its own two songs, which react as the others do, at most 1.6 MB a song and 0.5 for its reacting parts; the film plays once after Gus's third night, with motion reduced and at 320 px too, and again from the almanac; Sam has a short recording of the region with its sound (`reel.js --region bridgeworks`).
  *Done 2026-12-25. For the next session:* every region that's built has its own songs, air and film, so nobody has a `tune` and `WAITS` in `game-story.test.js` is empty: put Papilla Meadows in both if its film comes a session after its pictures. New players in `band.py`: a banjo, a baritone sax, a brass section and steel bells; a room for the harbor. In `world/ending.js`
  anything written down that small goes through `word()` (three wide, five high; add a letter to `LETTERS` when one's missing), a scene can be drawn from squares alone (the pillow, Gus's shelf), and `game-play.js`'s `LAST` wants the first line of the third `after`, whoever says it. **Until the sound is pushed, `look.js ending` stops at a button that isn't there:** publish first (`push.mjs`), then look.
  Sizes: `pocket.js` with its CSS 174 of 180 KB, `more.js` 48 of 60, `open.js` 18 of 24, `bridgeworks.js` 11 of 24. The songs 1.24 and 1.57 of 1.6 MB, what reacts 393 and 510 of 512 KB, the effects 305 KB.
  *Placed.* The five notes, hummed by the small germs to Bruxa: two people taught them, and one was tiny. A.L.'s note by her pillow, with the S. Two soup bowls going into Rosa's bag. The clock nobody came back for, on Gus's shelf, wound and ticking: its label says "Runs slow. Good company, though.", as A.L.'s first note there did of the screw. Nobody is named, and Gus doesn't see the S.
- [x] **DP-14 Papilla Meadows:** the place, its five germs, five people to meet, the mushroom that opens every third turn, Fern's three nights, how it heals, and its share of the lore. Split in two, as DP-11 to DP-13 were: its songs, sounds and staged ending are DP-14b.
  *Done 2026-12-25. For the next session:* **no new color ramp was needed.** Everything is baked in older ones and swapped at draw, so 123 to 127 are still free. **A germ can show what the rules say of it,** besides its health: `wear` in `rules/habits.js` gives 0 or 1, and `seems()` in `world/burrow.js` turns it into a look (`hides`, and `bare` or a second set of
  pictures, in the region's looks). Any region may use it. (`W.wear` was taken: it's Timmy's outfit.) **A place can have something growing on the field:** `W.sprout()`, from `act.js`, drawn by the place's `sprout`. What stands on the ground beside Timmy needs a `z` over 0 and a `bias`, or the ground covers it; he stands at about x -62. **The bundler now drops comments
  in the middle of a line too** (`bare` in `tools/boards/bundle.cjs`), which gave the first script 1.6 KB back; it's still the tightest. Until DP-14b it plays Gumwood's songs and air (`tune`), its germs borrow voices (`voice` in `world/papilla-looks.js`), and Fern's third night ends in a talk (`WAITS` in `game-story.test.js`).
  `game-play.js --only region` walks every region in its `NEXT` table now, without being told.
  Sizes: `pocket.js` with its CSS 178.7 of 180 KB, `more.js` 50.3 of 60, `open.js` 18.2 of 24, `papilla.js` 11.2 of 24 (thousands of bytes), its pictures 678 of 700.
  *Placed.* Threads: the wrapper word *and* (in the clover, after Fern's first night), A.L.'s notes with an S. that gets bigger, a bench with two seats, one very small with a step, the light in the attic across the street (Fern waves; it goes out, and comes on again), and Rosa's envelope, dried on her sleeve and moved somewhere warmer. Legend: the mushroom that hums. Everyone says it's the
  wind; two people sat there and taught it five notes. Postcard: the Meadows'. Twelve details in `data/notice.js`: the mushroom, the bench, a note, the moon, a hill that wants a haircut, somebody asleep, three frogs, a washing line, a house with a stair, a signpost, a fence and some bulbs. Callbacks: 16 in `data/callbacks.js`, two headlines and two small ads in `data/molar.js`. A keepsake: a cutting off the one that hums.
- [x] **DP-14b Papilla Meadows' songs, sounds and staged ending.** Split from DP-14, which left Gumwood's music standing in.
  *Songs:* two, as "A region's music" in [ART_AND_SOUND.md](ART_AND_SOUND.md) says, in the band [WORLD.md](WORLD.md) gives the Meadows (flute, marimba, frogs), each with its fight, spark, modes and the four beds it grows through; not the keys, pace or band of the regions before it (Enamel Heights: E minor at 108, F sharp minor in six; the Canals: a C minor tango at 116,
  F minor in six; Bridgeworks: a C major march at 126, B minor at 88; Gumwood's are in `songs.py`). Then take `tune: 'gumwood'` out of `data/patients.js`.
  *Sounds:* the five germs' voices (Candida borrows Gingi's, Fever Trep's, Lacework Tanny's, the Crater and Old Shaggy Calculus's), the region's air (crickets, frogs, a wind in the caps, the hum a long way off), the mushroom, which borrows `grow` when it opens, and a coat wiped off or grown back, which borrow `splat` and `grow`.
  *Staged ending:* `ENDINGS.papilla` in `world/ending.js`, from Fern's third `after` in `data/story.js`: Old Shaggy after his bath, the whole meadow humming the five notes, and Fern waving at the attic, whose light goes out and comes on again. Nobody is named. Take `papilla` out of `WAITS` in `game-story.test.js`, add its line to `LAST` in `game-play.js` and the region to the ending jobs there.
  *Needs* the repo `smcmurry6-source/study-hubs-audio` attached (`add_repo`, access: push) to publish the sound. Publish before `look.js ending`.
  *Done when:* a night there has its own two songs, which react as the others do, at most 1.6 MB a song and 0.5 for its reacting parts; the film plays once after Fern's third night, with motion reduced and at 320 px too, and again from the almanac; Sam has a short recording of the region with its sound (`reel.js --region papilla`).
  *Done 2026-12-25. For the next session:* every region that's built has its own songs, air and film again, so nobody has a `tune` and `WAITS` in `game-story.test.js` is empty: put Echo Caverns in both if its film comes a session after its pictures (split it: DP-15 and DP-15b, which is then the end of Act 2). New players in `band.py`: a koto, a blown bottle and a shakuhachi; a room for the
  meadow. **A germ with two looks can sound its own way when it changes:** `heard: [once it's on, once it's off]` in the region's looks. **A frame of the world holds 1,400 drawn squares** (`fx` in `world/engine.js`), and what comes after them isn't drawn, with no word about it: the attic and the plants together lost Fern's whole bench. Draw a wall as one square with lines over it. A line a film uses is
  at most 70 characters, so write a third `after` that short from the start. **Render one thing at a time:** two `render.py` at once each write `list.json`, and the one that started first can drop the other's effects from it (`render.py list` puts it right; `game-data.test.js` says so).
  Sizes: `pocket.js` with its CSS 178.8 of 180 KB, `more.js` 53.9 of 60, `open.js` 18.2 of 24, `papilla.js` 11.2 of 24 (thousands of bytes). **`more.js` has room for one more film, not four:** move the films to a file of their own, or each to its region's, in DP-15. The songs 1.53 and 1.60 of 1.6 MB, what reacts 464 and 503 of 512 KB, the effects 289 KB.
  *Placed.* The five notes, hummed by the tall mushroom and then by the whole meadow. The bench with its two seats, and Timmy says it's waiting for somebody. The attic: Fern waves, the light goes out, and when it comes on again there's an orange cat on the sill, inside, as if it lived there. Nobody is named, and nobody says whose cat it is.
- [x] **DP-15 Echo Caverns:** the place, its five germs, five people to meet, the dark that right answers light, Professor Quill's three nights, how it heals, and its share of the lore. Split in two, as DP-11 to DP-14 were: its songs, sounds and staged ending, the end of Act 2, are DP-15b.
  *Done 2026-12-25. For the next session:* **each region's film is in the region's own script now.** `world/<id>-film.js` is a function of the shared tools (`module.exports = ({ said, look, person, tim, word, note, ROSA, SEA … }) => ({ song, heard, air, turns, wide, beats, sets })`), hung on its place in `regions/<id>.js` (`PLACES.<id>.film`). `world/ending.js` keeps the tools and Gumwood's,
  and exports a function: `endings('<id>')`, or null before the region's script has come, so fetch that first (`fetched(r)` in `main.js`). The almanac offers a film for a region with no `tune`. **`more.js` went from 53.9 to 44.3 KB,** and a film counts toward its region's 24. **Gumwood's frames are `game/gumwood.json`,** fetched with its pictures like a season's (`LATER` in
  `tools/boards/frames.cjs`), which gave the first script back 2.2 KB; it's still the tightest, and the next thing to move is Gumwood's own place and looks. No new color ramp again: 123 to 127 are free. **A place can answer to a streak:** `W.sprout(S.streak)` for this region in `act.js`, drawn by the place's `sprout`, and `wear` in `rules/habits.js` can go by it. **A boss can come
  apart:** `deep()` in `burrow.js` passes `left`, how much of it there is. `pack.py`'s `dx` moves a sprite's middle. `look.js dark` lights the room an answer at a time. Fog hardly dims what glows, so a window goes dark by a patch over it (`PANES` in `world/echo.js`).
  (Its own songs, voices and film came with DP-15b.)
  Sizes: `pocket.js` with its CSS 177.8 of 180 KB, `more.js` 44.3 of 60, `open.js` 18.2 of 24 (thousands of bytes); the regions, with their films: `enamel.js` 12.4, `canals.js` 13.2, `bridgeworks.js` 15.5, `papilla.js` 15.8 of 24, and `echo.js` 11.6 without one.
  Fixed on the way: once a wrapper was found, the region's things to notice became the practice's until the next stop, in every region. Open: BUG-213 in [the bug log](../../../vault/release/bug-log.md), a test that failed once and says more if it does again.
  *Placed.* Threads: A.L.'s last note ("I can't come tomorrow. I'm sorry. It wasn't you."), and Quill, who tells everybody the ending of everything, says "He never comes back", and Timmy shakes his head; a calliope at 3 am, five notes, backward; Rosa's second bowl, back and washed; Quill's numbered theories about who A.L. and S. were, all wrong (nine is a lobster and his sister); Gus tries a tuning fork on the stopped clock; the wrapper word *come* (after
  Quill's first night). Legend: the echo that answers before you speak. Everyone explains it; the music on the organ is upside down. Postcard: the Caverns'. Twelve details in `data/notice.js`: the dark, a note, the mast, the horn, the rose window, the organ, a sign, a family on a film, a line of films, a crystal, a rail and a film by itself. Callbacks: 18 in `data/callbacks.js`, two headlines and two small ads in
  `data/molar.js`. Running jokes moved on: the two papillae, the germ with a résumé, the locked box, Quill's endings. A keepsake: an echo, in a shell.
- [x] **DP-15b Echo Caverns' songs, sounds and staged ending: the end of Act 2.** Split from DP-15, which left Gumwood's music standing in.
  *Songs:* two, as "A region's music" in [ART_AND_SOUND.md](ART_AND_SOUND.md) says, in the band [WORLD.md](WORLD.md) gives the Caverns (choir, bowed metal, deep drums, long echoes), each with its fight, spark, modes and the four beds it grows through; not the keys, pace or band of the regions before it (Enamel Heights: E minor at 108, F sharp minor in six; the Canals: a C minor tango at 116,
  F minor in six; Bridgeworks: a C major march at 126, B minor at 88; Papilla Meadows: E major at 102, a D flat waltz; Gumwood's are in `songs.py`). Then take `tune: 'gumwood'` out of `data/patients.js`, which is also what puts the film in the almanac.
  *Sounds:* the five germs' voices (Echo borrows Tanny's, Crack and Half Gingi's, Sinus Bats Trep's, Nerve Fuso's, Old Wisdom Calculus's), the region's air (drips a long way off, wings, a hum of films), the room lighting up, which borrows `mirror`, and going dark, `poof`; and what a changed look sounds like (`heard`: Echo `['poof', 'reveal']`, Nerve `['poof', 'light']`).
  *Staged ending:* `world/echo-film.js`, hung on `PLACES.echo.film` in `regions/echo.js`, from Quill's third `after` in `data/story.js`: Old Wisdom asleep in four pieces, the last note, Quill saying how it ends and Timmy shaking his head. **It ends Act 2** ([OUTLINE.md](OUTLINE.md)): the wrappers so far say *come and see … kept your seat*, and the two words missing are the ones that say who. Nobody is named.
  Take `echo` out of `WAITS` in `game-story.test.js`, add its line to `LAST` in `game-play.js` and the region to the ending jobs there.
  *Needs* the repo `smcmurry6-source/study-hubs-audio` attached (`add_repo`, access: push) to publish the sound. Publish before `look.js ending`. Render one thing at a time.
  *Done when:* a night there has its own two songs, which react as the others do, at most 1.6 MB a song and 0.5 for its reacting parts; the film plays once after Quill's third night, with motion reduced and at 320 px too, and again from the almanac; `echo.js` is under 24 KB with it; Sam has a short recording of the region with its sound (`reel.js --region echo`).
  *Done 2026-12-25. For the next session:* every region that's built has its own songs, air and film again, so nobody has a `tune` and `WAITS` in `game-story.test.js` is empty: put The Red Line in both if its film comes a session after its pictures (split it, as the last five were: DP-16 and DP-16b; the bell in DP-16 is Act 3's first). **A film can read the save:** `k.has('wrap:<region>')` in `sets(k)`, and
  `WORDS`, the eight wrappers in order, is among the tools. Look at such a scene with everything found and with nothing. `look.js ending` and `reel.js` use a save that has every wrapper. **A small word needs whole pixels:** round where it stands first. **A frame still holds 1,400 drawn squares.** Publish the sound before `look.js ending`, which waits for it. `game-music.js` and the 5,000-question timing test in
  `game-bank.test.js` fail on a machine that's busy with a browser suite: run them by themselves. New players in `band.py`: `ahhs`, `organ`, and a room, `echo`.
  Sizes: `pocket.js` with its CSS 177.9 of 180 KB, `more.js` 44.3 of 60, `open.js` 18.3 of 24, `echo.js` 17.7 of 24 (thousands of bytes). The songs 1,467 and 1,313 of 1,638 KB, what reacts 510 and 421 of 512, the effects 442 KB, an air 121.
  *Placed.* The wrappers on a board at the front desk, one pin each, two of them empty. The five notes backward on the radio, with nobody touching it: Mason looks up, as if they were for somebody Mason knows. The lighthouse's light stops on the gap. The last note, folded in four, signed A.L. and by nobody else. Two soup bowls, washed. The clock at ten past four. The legend of the echo: the dark says good night before Timmy does. Quill says "He never comes back", and Timmy shakes his head. Nobody is named.
- [x] **DP-16 The Red Line:** the place, its five germs, five passengers to meet, the stations, Nell's three nights, how the line heals, and its share of the lore. The first region of Act 3. Split in two, as DP-11 to DP-15 were: its songs, sounds and staged ending are DP-16b.
  *Done 2026-12-25. For the next session:* **the place moves.** `world/redline.js` is a train that never stops scrolling: `roll` is how far it has gone, `loop` puts a thing back at the other end, and with motion off it stands still. `act.js` calls its `sprout(turn, fast)` as each turn starts, and every third turn it slows into a station and says which (`says`); the rules' own event is `{ k: 'station', turn }`. `look.js ride` rides it three stations.
  **A boss can come aboard:** `w.train` and `aboard` in `burrow.js` (The Storm and its cars), and `SPOTS.train` is where they stand. A tall phone sees above the pipe, so the far wall is drawn twice there, the second upside down. **The color ramps are all used now:** 123 the pipe and 125 the carpet while they're sore, 124 and 126 healed, 127 the Storm's iron. DP-17 bakes in older ones and swaps, as DP-14 and DP-15 did.
  **Pictures:** the first pack came to 837 KB against 700. Fewer shades in the big layers and smaller cars brought it to 641; look at the size before drawing more. `game-play.js` has `--region <id>` with `--only region` or `--only ending`: under a minute instead of ten.
  (Its own songs, voices and film came with DP-16b.)
  Sizes: `pocket.js` with its CSS 178.9 of 180 KB, `more.js` 46.1 of 60, `open.js` 18.3 of 24, `redline.js` 11.3 of 24 without its film (thousands of bytes). The first script is the tightest; the next thing to move out of it is Gumwood's own place and looks.
  *Placed.* Threads: the stop scratched off the map, a bell rung for it by somebody who had to stack three suitcases to reach, and Nell, who stops there on the third night: a swept platform, music up the hill, and the stop back on the map in crayon. Three more of A.L.'s notes, from before the last one ("S. always wants the window seat"); a seat with a coat on it, folded very small, and a card that says KEPT; a bell about the right size for a collar, walking toward the music; the wrapper word *me* (after
  Nell's first night). Legend: the stop left off the map. Everyone explains it. Postcard: the Red Line's. Twelve details in `data/notice.js`, 19 callbacks in `data/callbacks.js`, two headlines and two small ads in `data/molar.js`. Running jokes moved on: the two papillae (both want the window), the germ with a résumé (the tea trolley), the locked box (it's luggage now). A keepsake: a bell pull.
- [x] **DP-16b The Red Line's songs, sounds and staged ending.** Split from DP-16, which left Gumwood's music standing in.
  *Songs:* two, as "A region's music" in [ART_AND_SOUND.md](ART_AND_SOUND.md) says, in the band [WORLD.md](WORLD.md) gives the line (upright bass, brushes, a heartbeat), each with its fight, spark, modes and the four beds it grows through; not the keys, pace or band of the regions before it (Enamel Heights: E minor at 108, F sharp minor in six; the Canals: a C minor tango at 116, F minor in six;
  Bridgeworks: a C major march at 126, B minor at 88; Papilla Meadows: E major at 102, a D flat waltz; Echo Caverns: E flat minor at 92, A minor at 120 with a walking bass, so this one's bass has to walk differently; Gumwood's are in `songs.py`). Then take `tune: 'gumwood'` out of `data/patients.js`, which is also what puts the film in the almanac.
  *Sounds:* the six germs' voices (Platelets borrow Gingi's, Mix-up Trep's, Highs and Lows Tanny's, The Gauge and The Storm Calculus's, a car Fuso's), the region's air (wheels over joints, lub and dub, a carriage creaking), the train slowing into a station and leaving on the dub, a whistle, a coupling let go; and what a changed look sounds like (`heard`: Highs and Lows and The Gauge borrow `poof` and `grow`).
  *Staged ending:* `world/redline-film.js`, hung on `PLACES.redline.film` in `regions/redline.js`, from Nell's third `after` in `data/story.js`: The Storm stood still in a siding, the bell, the train stopping where it never has, a swept platform with nobody on it, music up the hill, and the stop back on the map in crayon. *Me* is the seventh wrapper, so the board has one gap left. **Nobody is named, and nobody is seen:** that's DP-17's.
  Take `redline` out of `WAITS` in `game-story.test.js`, add its line to `LAST` in `game-play.js` and the region to the ending jobs there.
  *Needs* the repo `smcmurry6-source/study-hubs-audio` attached (`add_repo`, access: push) to publish the sound. Publish before `look.js ending`. Render one thing at a time.
  *Done when:* a night there has its own two songs, which react as the others do, at most 1.6 MB a song and 0.5 for its reacting parts; the film plays once after Nell's third night, with motion reduced and at 320 px too, and again from the almanac; `redline.js` is under 24 KB with it; Sam has a short recording of the region with its sound (`reel.js --region redline`).
  *Done 2026-12-25. For the next session:* every region that's built has its own songs, air and film again, so nobody has a `tune` and `WAITS` in `game-story.test.js` is empty: put The Night Fair in both if its film comes a session after its pictures (split it, as the last six were: DP-17 and DP-17b). **The board of wrappers is shared:** `desk()` in `world/ending.js` draws the front desk at night with a pin for each,
  and DP-17's film fills the last one (*I*). **A germ that doesn't vanish** says how it goes with `frees` in its looks. After rendering any sound again, run `node tools/pocket/push.mjs` before `look.js ending` or `game-music.js`: rendering marks the sound as not on the site. `game-play.js`'s sound part walks each region by itself (add a block for the Fair), and `game-music.js` plays a night there. New players in `band.py`: `harmonica`, `jazz`, `slapbass`, `tenor`, and a room, `redline`.
  Sizes: `pocket.js` with its CSS 178.9 of 180 KB, `more.js` 47.4 of 60, `open.js` 18.3 of 24, `redline.js` 18.3 of 24 (thousands of bytes). The songs 1,373 and 1,496 of 1,638 KB, what reacts 419 and 458 of 512, the effects 518 KB, an air 113. **The first script has about 1 KB left:** move Gumwood's own place and looks out of it at the start of DP-17.
  *Placed.* The bell for the stop that isn't on the map, with nobody near it and three suitcases stacked under the cord; a coat folded very small on the seat beside it. A swept platform: a broom, a heap of leaves, a lamp with a wrapper's pink on it, a sign scratched out. Music up the hill. The stop back on the map in crayon, the crayon on the ledge. *Me* on the board, one pin with nothing on it, and the night train going by the practice's window. Nobody is named, and nobody is seen.
- [x] **DP-16c The cat is Mason, and Timmy names the cat.** Sam, 2026-12-25: "For the deep pocket game, lets name the cat mason. Have timmy do it in the opening cutscene". Small, and before DP-17 so the Fair and the finale are written with the right name. If DP-17 is already under way, do it straight after, its lines included.
  *The opening:* right after the cat's "Mrow." (scene 4, `inside`), Timmy names the cat out loud. The line, which Sam said yes to (2026-12-25): "Mason. You look like a Mason." The cat reacts (`catside` has the pictures). It's a new beat in `data/opening.js`, so **every beat after it moves up one**: `world/film.js` picks its pictures by beat number (`i > 12` in `inside()`, 14 to 17 in `desk()`), and so may `game-play.js`'s opening job.
  The film is at 73.4 of the 75 seconds `game-story.test.js` allows and 77 of 110 words: a six-word beat needs about 3 seconds, so take about 1.5 from the quiet ones (the ferry's last, the headlamp's) and leave the limit alone. Look at it again as Sam did (OPENING.md, "After Sam watched it"), with motion reduced and at 320 px too.
  *Whoever skips it, or began before it,* still has to learn the name: the cat's card in "Here today" (`chat.js`) says Mason, and that Timmy picked it.
  *Everywhere else, Floss the cat becomes Mason:* `data/talk.js` (what the cat "says", the basket, the whisker count, "Floss Two" the worm), `data/callbacks.js`, `data/jobs.js`, `data/help.js`, `chat.js`, the cast's names in `game-people.test.js`, and these notes (WORLD, LORE, OUTLINE, CLINIC, REWARDS with its "asleep on a crate" piece and Cat Person, ART_AND_SOUND). `git grep -nw Floss` and read each one.
  *What stays Floss:* the instrument, the Guardian kit's bag, every "floss" that means floss (the papillae, the round window, the poster, the bank's questions). The code's id `floss` for the cat stays too (the sprite, `data-chat`, `greet`): nobody sees it.
  *The story:* the cat was Linwood's and still is (LORE.md, "Where Floss goes": that thread becomes "Where Mason goes"). Mason is Timmy's name for the cat, so nobody in town uses it before the opening. **Linwood called the cat Floss** (the agent's idea; Sam said yes, 2026-12-25). So the crates' "FLOSS ... in pencil: not the cat" stays word for word, as a clue nobody points at, and DP-18 pays it off when Linwood says the old name. Until then nobody says it. Put it in LORE.md's thread.
  *Done when:* a new game has Timmy naming the cat, inside the film's limits; no line, card or job calls the cat Floss, but for the crates' clue; `game-story`, `game-people` and `game-play.js --only opening` pass; Sam has a recording of the scene, and the play link has it.
  *Done 2026-12-25. For the next session:* the new beat is 14 of 19 (counted from 0): Timmy walks over while the cat's being looked at, looks up at it on the broken chair, and it shuts its eyes, slowly. **The film is at its 75 seconds exactly.** The time came from the ferry's last beat (3.8 to 2.6) and "Mrow." (2.6 to 2.4), not the headlamp's: the desk's song comes home 12.0 seconds in, on "Well. It's mine." No sound was rendered.
  The cat is never "he" or "she". Who skipped the film has the name from its card, from How to play and from what it "says". In The Night Fair only one line changed (Pip's third night: "Mason sat straight up"); Dot, Fern, Marlo and the paper still say "the cat", as people do. `look.js opening --beats` and `--still`, and `reel.js --region opening`, are new.
- [x] **DP-17 The Night Fair:** the place, its five germs and the Ringmaster's three acts, five people to meet, the stalls, Pip's three nights, how the fair heals, and its share of the lore. The last region. Split in two, as DP-11 to DP-16 were: its songs, sounds and staged ending are DP-17b.
  *Done 2026-12-25. For the next session:* **Gumwood has a script of its own too** (`regions/gumwood.js`, with `world/gumwood.js`, its looks and `candy.js`), so the first script has about 4 KB again. **The stalls:** `bet` and `STALLS` in `rules/night.js`, one a stop, on a sheet from the path (`stalls` in `ui/screens.js`); the odds on each sign are the real ones, and `game-rules.test.js` holds them to a fair game. **Two cards stuck together** are `s.stuck` and the class `dp-stuck`.
  **No new color ramps:** `SORE` and `HEALED` in `world/fair.js` swap four older ones, a layer at a time. The big wheel is two pictures, `fwheel` turned freely and twelve `fcar`s that stay upright. The moon, the organ's notes, the carousel's bulbs and the fireworks are squares, not pictures. Everything turns backward until the first night's put right (`spin`). Whoever's strolling about keeps to the ends of a fight.
  **A very tall germ's face goes behind the bubble** that says what it does next, on a phone: the Ringmaster was baked at .78 and then .66 for it. `SIZE` in `full.js` is the way; `k` in the looks moves the bubble, not the germ.
  Sizes: `pocket.js` with its CSS 176.0 of 180 KB, `more.js` 49.0 of 60, `open.js` 18.3 of 24, `fair.js` 11.9 of 24 without its film (thousands of bytes). The pictures are 528 of 700 KB.
  *Placed.* **It's told outright here that S. is Sweet, and that Sweet was lonely.** The seat with the ribbon and its card, KEPT, dusted today; an older poster with two names on it, one folded over; stilts with trousers sewn on; WAY OUT painted over, and painted back in at three inches high; A.L.'s last note ("S. is for Sweet. I should have said so on the first one"); the wrapper word *I* (after Pip's first night), so the eight say *come and see me I kept your seat*. The music goes into the organ backward and comes out forward. Pip whistles the five notes through the gap where a tooth was, first for a hat to fall off, then for the mask. "You're not him." **Linwood isn't named before his time,** and the cat only as "the cat" (DP-16c gives the cat a name).
  Twelve details in `data/notice.js`, callbacks in `data/callbacks.js`, headlines and small ads in `data/molar.js`. Running jokes moved on: the two papillae agree and can't bear it, the germ with a résumé is in a cannon, the locked box is first prize, the fairy's break is a carousel horse. A keepsake: a very small carousel.
- [ ] **DP-17b The Night Fair's songs, sounds and staged ending.** Split from DP-17, which left Gumwood's music standing in. The end of Act 3's road, before the finale.
  *Songs:* two, as "A region's music" in [ART_AND_SOUND.md](ART_AND_SOUND.md) says, in the band [WORLD.md](WORLD.md) gives the fair (calliope, music box, a crowd), each with its fight, spark, modes and the four beds it grows through; not the keys, pace or band of the regions before it (the list is in DP-16b's brief; the Red Line's are B flat minor at 112 and A flat, a slow swing).
  **The five notes are the point of it:** the calliope plays them backward, and forward once the fair's put right (the title's first five; `songs.py`). A bed that turns around at level 1 would say it better than any line. Then take `tune: 'gumwood'` out of `data/patients.js`, which is also what puts the film in the almanac.
  *Sounds:* the five germs' voices (Toffee borrows Gingi's, the Ticket Taker Trep's, First Tooth Tanny's, the Mirror Maze Calculus's, the Ringmaster Fuso's), the region's air (a crowd that isn't there, bulbs, the wheel creaking), a whip that's only toffee, a shutter, a mirror breaking, a stall won and lost; and what a changed look sounds like (`heard`: the Ticket Taker borrows `card` and `light`, the Ringmaster `poof`, `clang` and `grow`).
  *Staged ending:* `world/fair-film.js`, hung on `PLACES.fair.film` in `regions/fair.js`, from Pip's third `after` in `data/story.js`: the big tent and one spotlight; five notes the right way round, whistled through a gap in somebody's teeth; every light stopping; the mask coming off; Sweet, small, and sugar all through; "You're not him."; the front row, a seat with a ribbon on it. *I* is the eighth wrapper and fills the last pin of `desk()` (`world/ending.js`): the whole sentence, read once, slowly.
  **What it doesn't say:** who the seat's for. Nobody names Linwood; the finale (DP-18) does. Sweet isn't beaten, it's stopped, and it's left somewhere warm.
  Take `fair` out of `WAITS` in `game-story.test.js`, add its line to `LAST` in `game-play.js`, the region to the ending jobs there, and a block for it to the sound part.
  *Needs* the repo `smcmurry6-source/study-hubs-audio` attached (`add_repo`, access: push) to publish the sound. Publish before `look.js ending`. Render one thing at a time.
  *Done when:* a night there has its own two songs, which react as the others do, at most 1.6 MB a song and 0.5 for its reacting parts; the film plays once after Pip's third night, with motion reduced and at 320 px too, and again from the almanac; `fair.js` is under 24 KB with it; Sam has a short recording of the region with its sound (`reel.js --region fair`).
- [ ] **DP-18 The story whole.** The finale in Linwood's mouth, after the ending, 70 friendship scenes, letters, the
  radio. **Linwood calls the cat Floss,** the one time anyone does (LORE.md, "Where Mason goes"). Every thread in [LORE.md](LORE.md) paid off, and 200 callbacks in all. Read start to finish by a fresh agent for sense, tone, spelling, and whether they wanted to go on. **▲ Sam reads the script before it is built.**

## Part 4: together, and out the door

- [ ] **DP-19 Classmates.** Visiting, gifts, the weekly challenge, the class boss, on the server from DP-03.
- [ ] **DP-19b The Crown Harbor collection.** Everything in [REWARDS.md](REWARDS.md): 26 pieces for Timmy and Timmy's place, earned by boards
  progress and never sold, and 15 trophies on the boards shelf. It comes here because it needs all eight regions, the story and the weekly
  challenge to exist. May take two sessions, the drawings first. Send Sam the contact sheets, light and dark, and go on building.
  *Done when:* each piece and trophy is earned at its number in a test and can't be bought; a piece stays after progress drops, a new game
  or a device link; Timmy wears and places all of them, on a visit too; someone who only uses the bank earns the studying ones. **Its
  migration is not applied after the PR merges: it waits for the launch** (REWARDS.md says why).
- [ ] **DP-20 Balance and feel.** The simulator on the finished game, 20 scripted long-term players over 200 nights, every animation and
  sound looked at again, the slowest screen made fast, dental facts on cards and germs checked by a fresh-context checker.
- [ ] **DP-21 Everyone and every phone.** Keyboard, screen reader, reduced motion, 320 px, landscape, simple graphics, a slow phone, a lost
  connection, a full device. **▲ Sam and a few friends play it on their own phones** for a week, on a preview.
- [ ] **DP-21b The showcase video.** Sam, 2026-12-24: "When deep pocket is done, make a roughly 5-10 minute video showcasing the game, art, and vibes". It comes here because the game is
  finished once what DP-21's players found is fixed, and the video is then ready for launch day. **Don't film it sooner:** a cut without all eight regions isn't what Sam asked for.
  *Must show:* the game (a night from the path to the pay, a day at the practice), the art (all eight regions, the germs and bosses, the practice from wreck to finished, the seasons and hours) and the vibes
  (its own music and sounds, the town and its people, quiet shots left long enough to enjoy).
  *Who it's for:* Sam's friends who will never play it, not classmates. **The finale and the late story twists go in** (Sam, 2026-12-24: "dont worry about spoilers"). It has to make sense to someone who has never seen the
  game or a boards question, so it says early what the game is, and tells the story from the graduation to the ending clearly enough that the twists land.
  *The agent's picks, which Sam said sound good:* 7 to 8 minutes, wide 16:9, 1080p; the game's own songs carry it, with short captions and no narrator.
  Send Sam the shot list and a picture of each scene as soon as they exist, and go on building.
  *How:* real play of the finished game on a made-up save, never the live site or a classmate's name or practice. `tools/pocket/reel.js` already films an ending with its sound, a picture at a time so nothing stutters: widen it to
  nights, days and camera moves. `tools/trailer/` has the captions, the cut and what Sam said about the last trailer ("professional and polished"; no jittery scrolling; small captions).
  *Done when:* it runs 5 to 10 minutes; it was watched start to finish as pictures and its sound measured (no silence, clicks or clipping, cuts on the music); every region and the finale are in it; Sam has the file. The video and its working files are never
  committed; the shot list and tools are. It's a file for Sam to share: it doesn't go on the site or to the class, where it would give the ending away.
- [ ] **DP-22 Launch with the hub.** The way in on Home, a large moving picture of the practice ([OPENING.md](OPENING.md)), the About page, the "Coming soon" card without Chairside, the two site trophies and their count, the Crown Harbor collection and the boards trophies (About page, then its migration once the drawings are live), Ask
  Timmy's help, the event list and privacy lines, `prototype/` deleted, and the rest of the
  [boards launch list](../../../vault/tasks/2026-12-05-boards-audit.md). Sam says "merge".

**What doesn't wait for the game:** Sam's 10-question check of each unit, the hub's own art, the database backup, and writing second questions
for the 543 concepts that have one. They can happen in other sessions between briefs.

**If the launch ever needs to come sooner:** after DP-12 and DP-19 to DP-22, the game is whole with Act 1, and the other regions could follow as
updates. Sam chose all eight, so that is only a way out, not the plan.

## After launch

| When | What |
|---|---|
| Every week | The weekly challenge makes itself |
| Every month | A class boss, from a list of twelve drawn at launch |
| Each season | A small set of decorations, two encounters and a scene. They come back each year |
| Twice a year, to summer 2028 | A larger update: a mood set, ten instruments, a new germ in each region, whatever players ask for |
| August to October 2028 | **The Big Night:** the whole town sees the class off to the INBDE, with longer mixed nights at exam pace |
| Each lessons audit | The four measures in [LEARNING.md](LEARNING.md), and the money against the clinic's prices |

## Risks

| Risk | What we do |
|---|---|
| Eight regions is a lot, and the hub waits for them | One recipe, proved in Gumwood; Act 1 is a natural stopping place |
| It is pretty but not fun | Sam plays at four points, the first before most of the work |
| It outgrows what one person can follow | Eight words, one kind of money, one new idea a night. A new rule has to replace one |
| Questions run out for daily players | Second questions for single-question concepts; reviews on the hub's schedule |
| Phones get hot or slow | Budgets tested at every brief; quality steps down by itself |
| Music sounds cheap | Real instruments, Sam's ears on the first tracks before the rest |
| Dental mistakes in jokes and card backs | Facts come from the hub's checked records, and a checker reads every line in DP-20 |
