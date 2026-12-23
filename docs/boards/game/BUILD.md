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
   on this repo, from `claude/boards-hub`, `effort: high`, titled with the brief, with the prompt below. **Launch nothing past a ▲:** tell Sam it is their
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
  Befriended germs are counted and named on the pay sheet, and help from DP-10. The lesson about staff waits for DP-09.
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
  region that copies Gumwood.*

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
- [ ] **DP-08b The practice, part 2: the rooms.** The nine rooms not drawn yet, all fourteen at three levels, buying and moving, the grid, and what the rooms do.
  Split from DP-08 on 2026-12-23, too big for one session. What was worked out for it, as a proposal, not a rule:
  - **The floor plan.** Rooms are 84 units square, at x = 84 × column, z = 84 × row; tall back walls only on row 0 and column 0. Row 0: operatory, sterilization, x-ray,
    surgery, library. Row 1: waiting room, pharmacy, hygiene bay, second operatory, dental lab. Row 2: the front path and yard, kids' corner, break room, terrarium,
    garden. A room not built yet is the `lot` sprite. `TREES` in `world/yard.js` name the cell they stand in as their 4th item, so they go when it's built or offered.
    The home view (`home()`, `frameUp()` and `pan()`'s limits in `world/index.js`) fits today's five rooms and has to grow with it.
  - **Levels.** `data/night-rooms.js`, `rules/night.js` and `rules/fight.js` already do levels 1 to 3; `begin()` in `main.js` passes 1 for every room, and `save.buy(room)`
    buys only level 1. Prices are CLINIC.md's: the first, twice it, three and a half times it. The waiting room and operatory need two prices of their own.
  - **Perks with no screen yet:** the hygiene bay's free upgrade (`n.polish`), the surgery suite's choice of charm and the one it keeps, the lab's, the kids' corner's, the garden's.
    By day: the second operatory (`perDay` in `day.js`; at level 3 cases pay 25% more), the library (from `engine.readings`), the terrarium (its growth waits for DP-10).
  - **The grid.** 7-unit squares, 12 by 12 a room, with the free ones worked out by the baker; each placed thing its own line in the save, so two devices' moves merge;
    two on one square settled the same way everywhere. The thank-yous move onto it from `SPOTS`. The 120 pieces are DP-09's.
  - **Also:** the seasons' own sounds outside (rain, birds, wind; the practice has one air today), and `node tools/pocket/sim.js` again, since every room at level 3 adds
    about 13 points against 8 planned.
- [ ] **DP-09 Decorations and people.** 120 pieces in ten sets, keepsakes, staff, regulars and their routines, Floss.
- [ ] **DP-09b The story's bones.** [LORE.md](LORE.md): the whole story as a two-page outline, every thread with the brief that plants, repeats and pays it
  off; the memory and `data/callbacks.js` with its first 60 lines; The Harbor Molar; Gumwood's wrapper, legend, postcard and details. It comes before
  the opening because the opening plants half the clues. Send Sam the outline, and go on building.
  *Done when:* a test shows every callback can come up and none speaks of what hasn't happened; two made-up players with different nights hear different things.
- [ ] **DP-10 Long play.** Helpers and befriending, the terrarium, kits' outfits, moods and Depths on screen, the almanac, the notice
  board, milestones, "When you say you're sure". The save starts counting what [REWARDS.md](REWARDS.md) needs (its "The save has to count" line lists it;
  a brief before this one that builds a counted thing counts it then).
- [ ] **DP-10b The opening.** Everything in [OPENING.md](OPENING.md): the full-screen title with New game and Continue, the cutscene (graduation, the
  letter, the ferry, the door, the headlamp), the wreck and the repairs that take Timmy's last dollar, the tutorial played in the practice, then the first night. It comes here because it shows
  the practice, its people and its days, which have to exist first. Send Sam the script and a picture of each scene as soon as they exist, and go on
  building; the ▲ below is where Sam plays it.
  *Done when:* a new player goes title, cutscene, practice, tutorial, first night, and a returning one always lands in the practice; it can be
  skipped, stopped at any step and picked up, and watched again; it works with motion reduced, by keyboard, at 320 px and in
  landscape, with sound and without; the limits in OPENING.md are measured; Sam has a recording of it.
- [ ] **DP-10c Music that listens.** "Fresh, and listening to you" in [ART_AND_SOUND.md](ART_AND_SOUND.md): the cycling, the new reactions in `sound/player.js`, a second song for
  Gumwood, two more for each time of day in the practice, and the reacting parts of Gumwood's, the boss's and the practice's songs. It comes before Sam's week so that Sam hears it
  before seven regions copy it. Ask Sam first what's good and bad about the six songs there are, if that hasn't been answered; don't write more in a style Sam doesn't like.
  *Done when:* a scripted night goes through every row of the table and a log shows each change landing on a bar, none while a question or explanation is up; the memory
  and download limits hold; Sam has a two-minute recording that walks through the reactions, each named.
- [ ] **▲ Sam plays a week,** from New game: the opening, the clinic, days, helpers, two kits. From here the game is whole, with one region.

## Part 3: the world

Each region: its look, five germs, five encounters, its own rule, its person's three nights, its healed version, its two songs
with the parts that react ([ART_AND_SOUND.md](ART_AND_SOUND.md), "Fresh, and listening to you") and its sounds, and its share of [LORE.md](LORE.md): threads, legend, postcard, staged ending, callbacks and ten small details. Each ends with a contact sheet and a short recording for Sam, who can say "change this" while the next one
is being built.

- [ ] **DP-11 Enamel Heights**
- [ ] **DP-12 The Canals**, and the end of Act 1
- [ ] **DP-13 Bridgeworks**
- [ ] **DP-14 Papilla Meadows**
- [ ] **DP-15 Echo Caverns**, and the end of Act 2
- [ ] **DP-16 The Red Line**
- [ ] **DP-17 The Night Fair** and the Ringmaster
- [ ] **DP-18 The story whole.** The finale in Linwood's mouth, after the ending, 70 friendship scenes, letters, the
  radio. Every thread in [LORE.md](LORE.md) paid off, and 200 callbacks in all. Read start to finish by a fresh agent for sense, tone, spelling, and whether they wanted to go on. **▲ Sam reads the script before it is built.**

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
