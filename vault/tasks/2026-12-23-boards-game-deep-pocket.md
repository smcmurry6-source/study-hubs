---
type: task
status: in-progress
hub: boards
created: 2026-12-23
requested-by: Sam
due: 
waiting-on: 
agent: Claude Code
pr: https://github.com/smcmurry6-source/study-hubs/pull/684
---

# Crown Harbor: the boards hub's game, in place of Chairside

## Goal

Replace Chairside, the boards hub's game, with one that is "super high quality, addictive, satisfying, super fun, and
immersive" (Sam, 2026-12-23: "I really dont like the game we have made right now and i want to come up with something to
replace it"). By day you build a small dental practice; by night Timmy goes down into a patient's gum pocket and clears
the germs out. Only answering boards questions earns anything.

## Context

- Hub note: [boards](../hubs/boards.md). Chairside is on `claude/boards-hub`, never released.
- What Sam said, in order: "Would it be possible to do the dream practice and dungeon game?"; "yes build the one fight
  prototype with the practice glimpse"; then, while it was being built in 3D, "I would rather it be a super cozy pixel
  art vibe". So: pixel art, warm and lantern-lit, a grumpy germ rather than a monster.
- **The prototype** (private to Sam): https://claude.ai/artifact/USTAaojmsJ4qHvuRdFSsGV. Its files are the source
  (`logic.js` the rules, `world.js` the scenes, `engine.js` the renderer, `audio.js` the sound, `game.js` the page). It has
  42 perio questions from the boards bank and saves nothing outside the browser.
- **The art, second version** (Sam, 2026-12-23, on the first: "I think your pixel art design needs some work. It needs to
  look super triple a game level of design. Also the view of the dental clinic should be different"). Every character and
  room is sculpted as a 3D model in code, baked once into pixel sprites that keep their depth and surface direction, and
  lit as the game runs (WebGL2, no library). The clinic is seen from above at an angle, its rooms open, with patients and
  staff walking around; that view was the agent's pick, Sam hasn't confirmed it. The baker (GLSL models, a Playwright
  renderer, Python packing) is kept with the prototype as `baker-source.txt`, one file split by `=====FILE name=====` lines.
- **Size:** three sprite sheets, about 1 MB together, plus the code. The hub's limit for a game is 110 KB gzipped, so
  this needs Sam's OK or a cut, and must load only when the game opens.
- **How a fight goes:** each turn is one question. Right gives 3 energy and heals 3; wrong gives 1. "I'm sure" and right
  charges the next hit (double); "I'm sure" and wrong doubles the germ's next attack. Energy plays instruments (scaler,
  handpiece, rubber dam, lidocaine, antibiotic, mouth mirror). At half health it gets extra grumpy, and questions missed
  earlier in the fight come back, worth more. A lost fight keeps what the answers earned.
- **Balance**, from a simulation of the rules: about 41% of fights won at 40% right, 67% at 55%, 80% at 70%, 89% at 85%.
- Rules that matter most here: [arcade-skins](../rules/arcade-skins.md), [preview-and-release-test](../rules/preview-and-release-test.md)

## The plan

**The whole design and the build order are in [docs/boards/game/](../../docs/boards/game/README.md)** (2026-12-23): the rules, the
world and story, the clinic, how questions are used and added, art and sound, the technical plan, the opening, the rewards on the rest of the site, the lore, and the briefs
([BUILD.md](../../docs/boards/game/BUILD.md)). The prototype's source is in its `prototype/` folder. The next session starts
at the first unticked brief, on `claude/boards-hub`.

## Done when

- [x] One fight and a glimpse of the practice, playable (the prototype)
- [x] Sam has played it and said what to keep and change ("I like it"; "Clinic looks good"; "1mb is good")
- [x] Sam's call on the launch: "Boards hub should launch with the game", with all 8 regions finished
- [x] The full plan, with Sam's answers
- [x] DP-20 settled the route adjustment and kept branching. [Results](../../docs/boards/game/RULES.md#dp-20-on-the-finished-game).
- [x] ~~DP-21 time actual nights on phones. The 90% length goal is still open. Record whether the tails get in the way.~~ Dropped, not done (Sam, 2027-01-01: "Im not doing phone week").
- [x] Ordinary nights now finish a private arcade session for XP and crowns. Checked repeat claims and the first daily game in a disposable database.
- [x] `migration_v110.sql` applied (2026-12-23)
- [x] `migration_v111.sql` applied (2026-12-23, Sam in chat: "Merge the migration"), in `supabase/schema.sql` here; its job, `sh-game`, runs every 5 minutes
- [x] (Merged 2026-12-30.) Merge [schema PR #768](https://github.com/smcmurry6-source/study-hubs/pull/768) for v110's and v111's lines in `supabase/schema.sql` on `main` too (they're on `claude/boards-hub` only): until then a migration written from `main`'s copy of
      `submit_arcade_score` or `sh_session_start` would undo v110
- [x] Nights in a region other than Gumwood: `main.js`, `world/burrow.js` and `world/index.js` still name Gumwood (DP-11; the list is in ART_AND_SOUND.md). *Done in DP-11, 2026-12-24*
- [x] **Sam merges the audio site's pull request** ([study-hubs-audio #3](https://github.com/smcmurry6-source/study-hubs-audio/pull/3)), which lets it carry the game's sound (DP-06)
- [x] After that: `node tools/pocket/push.mjs`, and what it changes committed: the sound is on in the hub (2026-12-23)
- [x] The picture sheets are served from the audio site with a local fallback in `hubs/boards/game/` with both files of each named in `content/game.json`
- [x] Sam heard no sound on the play link at first, and does now (2026-12-23), after the update that says to turn silent mode off and asks again after an old mute. Which of the two
      it was isn't known
- [x] The two instrument libraries (FluidR3 GM, MuseScore General, both MIT) credited on the About page (DP-22; the names are in `tools/pocket/music/README.md`)
- [x] The game begins with the opening and at the practice, for a new player and a returning one ([OPENING.md](../../docs/boards/game/OPENING.md), DP-10b, 2026-12-24; Sam, 2026-12-23)
- [x] The practice is in the real world's season, all year (DP-08; Sam, 2026-12-23)
- [x] The other nine rooms, three levels and what each room does (DP-08b, 2026-12-23)
- [x] Placing and moving things on a grid, the thank-yous on it, and the seasons' own sounds outside (DP-08c, 2026-12-24)
- [x] Things that take more than one square, and the catalog: 120 decorations in ten sets (DP-09, 2026-12-24)
- [x] Staff, regulars and their routines, the cat, and keepsakes that can't be bought (DP-09a, 2026-12-24)
- [x] The game's code is within about 4 KB of its 180 KB: a second script, `more.js`, is fetched once the game is open (DP-09b), and new code goes there (DP-10, 2026-12-24)
- [x] Helpers, the Terrarium, all six kits' outfits, moods and Depths on screen (DP-10, 2026-12-24)
- [x] The almanac, the notice board, the milestones and "When you say you're sure", and a gentle first night after a break (DP-10a, 2026-12-24)
- [x] The almanac's pages for people and letters, which [WORLD.md](../../docs/boards/game/WORLD.md) lists (DP-18e, 2026-12-26). Songs are its Radio page (DP-10c, 2026-12-24)
- [x] Ten weekly challenge stamps count toward the third "boards" milestone (DP-19)
- [x] The opening is a script of its own, `open.js` (DP-10b, 2026-12-24), since `pocket.js` is nearly at its 180 KB: new code goes in `more.js`
- [x] Kept the six staff perks after measuring all six together. (Reviewed in DP-20.)
- [x] The ten radio tunes for finished sets of decorations (DP-10c, 2026-12-24)
- [ ] Someone listens to the rain, wind, birds and crickets: they were measured, not heard
- [x] Kept the level 3 perks after checking the full practice. (Reviewed in DP-20.)
- [ ] A practice with every room at level 3 was very full to look at: Sam called it "a bit cramped" (2026-12-24) and every room is a third bigger each way now (DP-08c). Sam's word on the new size
- [x] Build the Crown Harbor collection and Boards trophies ([REWARDS.md](../../docs/boards/game/REWARDS.md), DP-19b, 2026-12-26).
- [x] (2027-01-01) At launch, once main serves the Crown Harbor drawings, apply migration_v112.sql and update the pending list.
- [x] ~~How smoothly the practice runs on a real phone: only tried on a computer without a graphics chip, where it can't be told (Sam's play link, or DP-21)~~ Dropped, not done (Sam, 2027-01-01: "Im not doing phone week").
- [ ] The briefs in [BUILD.md](../../docs/boards/game/BUILD.md), ticked there
- [x] DP-21b. [Crown Harbor showcase](../../tools/pocket/showcase/README.md), eight minutes with the new start screen, all eight regions and the ending. The second cut adds the game’s dialogue boxes, character chatter and a louder effects mix. Both stay off the site.
- [x] The boards hub live with the game (2027-01-01)
- [ ] The lore, threads, callbacks and small details of [LORE.md](../../docs/boards/game/LORE.md) (DP-09b, every region, paid off in DP-18; Sam, 2026-12-23)
- [x] More than one song a place, cycling, and music that reacts to the game ([ART_AND_SOUND.md](../../docs/boards/game/ART_AND_SOUND.md), DP-10c, 2026-12-24; Sam, 2026-12-23)
- [x] Two songs with their reacting parts for each of the other seven regions, by ART_AND_SOUND.md's recipe (DP-11 to DP-18). *Enamel Heights (DP-11b), the Canals (DP-12b), Bridgeworks (DP-13b), Papilla Meadows (DP-14b), Echo Caverns (DP-15b) The Red Line (DP-16b) and The Night Fair (DP-17b) have theirs, 2026-12-25*
- [x] Room for the last films: `more.js` is at 53.9 of 60 KB with five of them, so give the films a file of their own, or each region its own (DP-15; BUILD.md, DP-14b's note). *Each is in its region's own script since DP-15, 2026-12-25: `more.js` is at 44.3*
- [x] More room for colors before DP-14 draws a region: five ramps are left, 123 to 127 (BUILD.md, DP-13's note). *DP-14 needed none of them, 2026-12-25: it shares older ramps, swapped when they're drawn, and the next regions can too*
- [ ] Sam's word on the whole of the music, from the recording of 2026-12-24 or by playing: only the first six songs were heard before the rest were written
- [x] Pan and zoom at the practice, in and out, with buttons to show it's there (Sam, 2026-12-23)
- [x] The practice starts as a boarded-up wreck, repaired with Timmy's last dollar, and only its two starting rooms are; the rest is lawn, with no markers (Sam, 2026-12-23): both drawn in DP-08b, the wreck in layers; DP-10b plays it (2026-12-24)

- [x] Gumwood's staged ending, done 2026-12-24, with the real characters and the camera moving ([LORE.md](../../docs/boards/game/LORE.md), "One staged moment"): its own brief since 2026-12-24, DP-10d, with Rosa's drawer and the fur on the soup bowl
- [x] Five things to tap in each of the two first rooms (LORE.md; DP-10b, 2026-12-24)
- [x] Five in each of the other twelve rooms in `data/notice.js`, available once built
- [x] The opening's theme arranged to its five scenes ([OPENING.md](../../docs/boards/game/OPENING.md)): done in DP-10c, 2026-12-24
- [x] The cat is named Mason, by Timmy, in the opening (Sam, 2026-12-25): DP-16c, 2026-12-25
- [x] Sam's yes or no: did Linwood call the cat Floss? Yes (2026-12-25)
- [x] Linwood calls the cat Floss in the finale (DP-18). (Reviewed in DP-20.)
- [x] **Sam reads the ending's script**, [FINALE.md](../../docs/boards/game/FINALE.md), and answers its six questions: yes to all six, 2026-12-26. Its five briefs, DP-18a to DP-18e, are in BUILD.md
- [x] Sam says go for DP-18a: "go, fix the Gumwood bug and build DP-18a", 2026-12-26
- [x] Sam says go for DP-18b, the last night: "go for dp-18b", 2026-12-26
- [x] Sam plays the last night (DP-18b's ▲), then says go for DP-18c: "Looks good", "Start c in a new session", 2026-12-26
- [x] The eight pictures with no words past Depth 6 (DP-18c2 in BUILD.md, split from DP-18c)
- [x] Sam says go for DP-18d (its songs and sounds): "Go for d", 2026-12-26
- [ ] Sam listens to DP-18d (nobody has: an agent can only measure sound)
- [x] Sam says go for DP-18e (the friendship scenes): "Start e in a new session", 2026-12-26
- [x] Before DP-19 adds anything to the save or to `pocket.js`: make room in both. Done 2026-12-26: 8.3 KB free in `pocket.js`, 4.8 KB in the largest save (BUILD.md, under DP-18e)
- [x] Before the ending is built: the acts open one after another (BUG-216), and a slow second tap on Collect (BUG-215), both in [the bug log](../release/bug-log.md)
- [x] American English pass through dialogue, encounters and films. (Reviewed in DP-20.)
- [x] Small scenes for each season after the ending in `data/every.js`, after Door
- [x] Tape on the chair and buckets in the corners, level 1 only. (Reviewed in DP-20.)
- [x] The almanac's page of eight gaps for the wrappers' words (DP-10a, 2026-12-24); Gumwood's is saved as `wrap:gumwood`
- [x] Room in the save: its very largest is 30,179 of 31,744 bytes at DP-10a, and the test stops at 31,109 (2026-12-24)
- [ ] Sam's word on the story's outline ([OUTLINE.md](../../docs/boards/game/OUTLINE.md), sent 2026-12-24): nothing waits for it

## Log

- 2026-12-23: written, with the prototype. Played through by script on laptop and phone sizes (wins, losses, keyboard
  only) with no errors; not yet tried on a real phone, and nobody has listened to the sound.
- 2026-12-23: the art redone and the clinic's view changed, after Sam's notes; the rules are the same. Played through by
  script again (laptop, phone, keyboard only, a loss, all rooms built) with no errors. Still not tried on a real phone, so
  how smoothly it runs there isn't known.
- 2026-12-23: Sam liked the second version, played it on a phone (smooth), and asked for the full plan. Sam's answers: all 8
  regions before launch; music composed for the game; clinic visits, a weekly challenge and a class boss; a real story with
  a cast; daytime cases plus building; nights of 10 to 15 minutes. Then: "be sure that when i add more questions to the
  boards hub they can be used easily in the game and it doesnt mess anything up" (LEARNING.md, "Adding questions").
- 2026-12-23: **DP-01 done**: the fight and the practice play inside the boards hub on its whole bank, and Chairside is out.
  Moving in turned up four bugs, all fixed with a check: the day's new-question limit never counted; the scene was cut short when the
  game opened from the arcade; a double tap on "I'm sure" could press something on the next sheet; a night could go over
  half reviews. Not tried on a real phone yet, and nobody has listened to it in the hub.
- 2026-12-23: **DP-02 done**: the whole of RULES.md as data and rules, a simulator, and a test of every instrument, charm, germ, kit, mood and Depth in
  CI. What changed from the plan to make the targets hold is in RULES.md, which now has the real numbers: chiefly, "I'm sure" and right heals 8
  (it was 3) and "Not sure" 1, so being honest about what you know wins at every level; and Charged doubles any instrument, not only attacks.
- 2026-12-23: **DP-03 done**: a fight is saved after every action and picked up at the same moment, two devices' saves are put together, and the
  server (`migration_v111.sql`) is written and tested on a copy, not applied. The calls for the weekly challenge, class boss, visits and gifts wait for DP-19's page.
  Not tried on two real devices, which needs the migration. Sam asked that each session launch the next (BUILD.md).
- 2026-12-23: **DP-04 done**: a whole night, from the path to the pay, with the first ten nights' teaching, resuming at any stop. The scenes between fights take about
  4 seconds a question and the stops about 25 seconds a night in all (measured by script). With 25 to 45 seconds to read, answer and read why, and 8 to choose
  instruments, the middle night (16 questions) is about 10 to 16 minutes; nobody has timed a real one. Looking at every screen at four sizes turned up, and fixed,
  a full hand that hid the germs on a phone. Still not heard by anyone, nor tried on a real phone since DP-01.
- 2026-12-23: **DP-05 done**: Gumwood is finished: its five germs, five people to meet, Marlo's three nights, the village healing, and the map. It weighs about 685 KB of the 700 a region
  may. The recipe for the other seven is in ART_AND_SOUND.md. Looked at move by move and at four screen sizes by script; not on a real phone. DP-06 (sound) is next, then Sam plays.
- 2026-12-23: **DP-06 done**: the music (the main theme, Gumwood, the clinic at three times of day, the boss) and 68 effects, "Play with sound" or "Play quietly" on the title, and
  sliders for each in the help. Measured, not heard: loudness, peaks, clicks, joins and balance, in a real browser. The audio site's pull request waits for Sam's "merge", so only Sam's play link
  has the sound for now. Then Sam: "Merge the audio and continue", so the sound is on in the hub, and DP-07 is next.
- 2026-12-23: **The opening is in the plan** (Sam asked for it): a new game starts with a title, a cutscene of Timmy's graduation and a tutorial in the practice. The plan had
  sent a new player straight into a fight and left the opening to DP-18; it is DP-10b now, before Sam's week of playing.
- 2026-12-23: **Rewards on the rest of the site are in the plan** (Sam asked for them): a 26-piece collection earned by boards progress and never sold, and 15 trophies on
  the boards shelf. The pieces and numbers are the agent's picks. A new brief, DP-19b; DP-10 has the save count what it needs.
- 2026-12-23: **DP-08 part 1 done**: the game opens in the practice, in the real season and hour, for everyone. DP-08 was too big for one session: the rooms, their levels and the grid are
  DP-08b, next. Looked at in all four seasons and their first weeks at morning, evening and night, on a phone and a laptop, by script.
- 2026-12-23: **DP-08b done**: fourteen rooms at three levels, lawn until they're bought, what each one does, and the Library. $106,500 in all. Moving things about and the seasons' sounds were split off as
  DP-08c, next. Looked at by script at each level, by day and night, on a phone and a laptop; not on a real phone.
- 2026-12-24: **DP-08c done**: bigger rooms, moving what patients leave, and the sounds outside. Looked at by script in every season, on a phone and a laptop; the sounds are measured, not heard; not on a real phone.
- 2026-12-24: **DP-09 done**: the catalog and its 120 decorations, furniture of any size, rugs, wallpapers and floors. The people were split off as DP-09a, next. Every piece looked at by script, on its own and in a room, by day and by
  night; not on a real phone. The set list, names and prices are the agent's picks.
- 2026-12-24: **DP-09a done**: six staff, eight regulars, Floss, and keepsakes. Looked at by script, on a phone and a laptop, by day and in the evening; not on a real phone. The staff's prices, who the regulars are drawn as and every line
  they say are the agent's picks.
- 2026-12-24: **DP-09b done**: the story's outline (sent to Sam), what the town remembers and 71 lines that bring it up, The Harbor Molar, and Gumwood's wrapper, unlit lantern, eleven things to tap and postcard. Looked at by script at
  phone and laptop sizes; not on a real phone. The outline and every line are the agent's writing.
- 2026-12-24: **DP-10 done**: a friend can come along at night and grows, friends live in the Terrarium, six kits each with a hat and colors, sixteen moods with their own air, and Depths to choose. The save is version 3, with room again.
  The almanac, notice board, milestones and "When you say you're sure" were split off as DP-10a, next. Looked at by script at four screen sizes; not on a real phone. The hats and the friends' lines are the agent's picks.
- 2026-12-24: **DP-10a done**: the notice board, sixty milestones (49 can be reached today), the almanac, "When you say you're sure" and the gentle first night back. The save is version 4. Looked at by script at four screen
  sizes; not on a real phone. The jobs, the keepsakes and every line are the agent's picks.
- 2026-12-24: **DP-10b done**: the title, the film, the repairs, the first day and ten things to tap in the first two rooms. Measured on a slowed computer, looked at by script at four sizes; not on a real phone, and nobody has listened to it with its sound. Gumwood's staged ending
  was split off as DP-10d, before Sam's week.
- 2026-12-24: **DP-10d done**: how Marlo's story ends, a film of 58 seconds, with the recipe for the other seven and a tool that records one with its sound. Found on the way: anyone who closed the game before a night's closing scene was stuck on Continue afterward (fixed). Looked at
  by script at four sizes and in four seasons; not on a real phone. The germs' and Rosa's lines are the agent's writing. **Next is Sam's week of play (the ▲ in BUILD.md).**
- 2026-12-24: **DP-11b done**: Enamel Heights has two songs of its own that react as Gumwood's do, its germs' voices, its air and effects, and a film of ten beats for how Dot's story ends. The tests for the songs and the endings walk every region now. Measured and looked at by
  script at four sizes, not on a real phone; an agent can't hear, so whether the songs are any good is Sam's to say. The germs' lines are the agent's writing. The two ▲ before DP-11 (Sam plays Gumwood, Sam plays a week) are still Sam's. **Next: DP-12, The Canals.**
- 2026-12-24: **DP-12 done**: the Canals, with five germs, five people to meet, a side canal hidden on the map, Captain Juno's three nights and how the city heals. Split as DP-11 was: its songs, sounds and staged ending, the end of Act 1, are DP-12b, and Gumwood's music plays there until then.
  Looked at by script at four sizes, not on a real phone. Juno's, the germs' and everyone else's lines are the agent's writing. **Next: DP-12b.**
- 2026-12-24: **DP-12b done**: the Canals have two songs of their own that react as the others do, their germs' voices, air and effects, and a film of 13 beats that ends Act 1. Measured and looked at by script at four sizes, not on a real phone; an agent can't hear, so whether the songs are any good is Sam's
  to say. The germs' and Rosa's lines in the film are the agent's writing. **Next: DP-13, Bridgeworks.**
- 2026-12-25: **DP-13 done**: Bridgeworks, with five germs, five people to meet, cable cars that swap two stops on the map, Gus's three nights and how the harbor heals. Split as the last two were: its songs, sounds and staged ending are DP-13b, and Gumwood's music plays there until then.
  Looked at by script at four sizes, not on a real phone. Gus's, the germs' and everyone else's lines are the agent's writing. **Next: DP-13b.**
- 2026-12-25: **DP-13b done**: Bridgeworks has two songs of its own that react as the others do, its germs' voices, air and effects, and a film of 12 beats that ends Gus's story. Measured and looked at by script at four sizes, not on a real phone; an agent can't hear, so whether the songs are any good is Sam's to say.
  The germs' and Rosa's lines in the film, and what the clock's label says, are the agent's writing; two of Gus's last lines got shorter to fit the film. **Next: DP-14, Papilla Meadows, with five color ramps left (123 to 127).**
- 2026-12-25: **DP-14 done**: Papilla Meadows, with five germs, five people to meet, a mushroom that opens every third turn, Fern's three nights and how the meadow heals. Split as the last ones were: its songs, sounds and staged ending are DP-14b, and Gumwood's music plays there until then.
  Looked at by script, not on a real phone. Fern's, the germs' and everyone else's lines are the agent's writing. **Next: DP-14b.**
- 2026-12-25: **DP-14b done**: Papilla Meadows has two songs of its own that react as the others do, its germs' voices, air and effects, and a film of 11 beats that ends Fern's story. Measured and looked at by script at four sizes and in four seasons, not on a real phone; an agent can't hear, so whether the songs are any good is Sam's to say.
  Timmy's and Old Shaggy's lines in the film are the agent's writing; Timmy's first line of Fern's last visit got shorter to fit it ("That wasn’t fur. It’s your tongue, grown long. Brush it every day."). **Next: DP-15, Echo Caverns.**
- 2026-12-25: **DP-15 done**: Echo Caverns, with five germs, five people to meet, a room that right answers light and a wrong one puts out, Professor Quill's three nights and how the caverns heal. Split as the last ones were: its songs, sounds and staged ending, the end of Act 2, are DP-15b, and Gumwood's music plays there until then.
  Looked at by script, not on a real phone. Quill's, the germs' and everyone else's lines are the agent's writing. **Next: DP-15b.**
- 2026-12-25: **DP-15b done**: Echo Caverns has two songs of its own that react as the others do, its germs' voices, air and effects, and a film of 11 beats that ends Quill's story and Act 2. Measured and looked at by script at four sizes and in four seasons, not on a real phone; an agent can't hear, so whether the songs are any good is Sam's to say.
  Old Wisdom's, the dark's and Timmy's lines in the film are the agent's writing. **Next: DP-16, The Red Line.**
- 2026-12-25: **DP-16 done**: The Red Line, with five germs, five passengers to meet, a train that pulls into a station every third turn, Nell's three nights and how the line heals. Split as the last ones were: its songs, sounds and staged ending are DP-16b, and Gumwood's music plays there until then.
  Looked at by script, not on a real phone. Nell's, the germs' and everyone else's lines are the agent's writing. **Next: DP-16b.**
- 2026-12-25: **DP-16b done**: The Red Line has two songs of its own that react as the others do, its germs' voices, air and effects, and a film of 10 beats that ends Nell's story. Measured and looked at by script, not on a real phone; an agent can't hear, so whether the songs are any good is Sam's to say.
  Timmy's, The Storm's and Nell's lines in the film are the agent's writing. **Next: DP-17, The Night Fair.**
- 2026-12-25: **DP-17 done**: The Night Fair, the last region, with five germs, the Ringmaster's three acts, five people to meet, stalls with true odds, Pip's three nights and how the fair fills up. Split as the last ones were: its songs, sounds and staged ending are DP-17b, and Gumwood's music plays there until then.
  Looked at by script, not on a real phone. Pip's, the germs' and everyone else's lines are the agent's writing, and so is telling S. is Sweet here (OUTLINE.md's plan). **Next: DP-16c, the cat is Mason, then DP-17b.**
- 2026-12-25: **DP-16c done**: Timmy names the cat in the opening ("Mason. You look like a Mason."), and every line, card and job says Mason. The film is 19 beats and exactly the 75 seconds it may be. The crates' "not the cat" is untouched, for DP-18. Looked at by script, not on a real phone. **Next: DP-17b.**
- 2026-12-25: **DP-17b done**: The Night Fair has two songs of its own that react as the others do (the calliope plays the five notes backward until the first night's won), its germs' voices, air and effects, and a film of 9 beats that ends Pip's story and fills the board of wrappers. All eight regions are finished. Measured and looked at by script, not on a real phone; an agent can't hear, so whether the songs are any good is Sam's to say.
  Sweet's and Pip's lines are the agent's writing. **Next: DP-18, The story whole, which is a ▲: Sam says go, its script is written first, and Sam reads it before anything is built.**
- 2026-12-25: **DP-18's script is written, and waits for Sam** (Sam, 2026-12-25: "go, write the DP-18 script"): [FINALE.md](../../docs/boards/game/FINALE.md), read start to finish by a fresh agent. Nothing is built.
  DP-18 stays unticked.
- 2026-12-26: **DP-18's script is settled.** Sam had Gemini read it, then said "Yes to both, put your picks in the script": all six questions are a yes, and the agent's picks from Gemini's review are in. The main ones: Linwood and Sweet
  had a small fair long before the big one; the clock was stopped with a wooden peg; film 5 comes after six talks, with four after it; plainer lines. Turned down: joining films 1 and 2, no lantern in film 5, cutting "nobody is running". Nothing is built.
- 2026-12-26: **Ten more changes to DP-18's script**, from Gemini's second review, which had the whole game to go on (Sam: "Sounds good"). They're listed in [decisions](../decisions.md) and are in
  [FINALE.md](../../docs/boards/game/FINALE.md). Nothing is built.
- 2026-12-26: **DP-18b done**: the last night, its camp and film 3 (BUILD.md has the notes). Found on the way: a layer cleared by a helper as the hand was dealt left a won fight waiting for End turn (fixed, with a test). The hum has no sound yet (DP-18d). **Next: ▲ Sam plays it,** then says go for DP-18c or DP-18e.
- 2026-12-26: **DP-18c done**, but for the eight wordless pictures, which are DP-18c2: films 4 and 5, the ten talks and everything after them (BUILD.md has the notes). Found on the way: with film 3 put off to the next day, film 4 would have played straight after it (fixed: it's counted from film 3).
  Looked at by script, not on a real phone.
- 2026-12-26: **DP-18c2 done**: the eight pictures past Depth 6 (BUILD.md has the notes). Looked at by script at four sizes and with motion reduced, not on a real phone. **Next: Sam says go for DP-18d or DP-18e.**
- 2026-12-26: **DP-18d done**: the last night's song, the films' music, and the sounds that land with a picture (BUILD.md has the notes). Measured, not listened to. **Next: Sam listens, and says go for DP-18e.**
- 2026-12-26: **DP-18e done**, and with it DP-18: the 70 friendship scenes, and the almanac's pages for people and letters (BUILD.md has the notes). Looked at by script at four sizes, not on a real phone. **Next: DP-19, Classmates.**

- 2026-12-26: **DP-19 built.** Visits, gifts, the weekly path and the class boss use the v111 calls. Browser tests use made-up classmates. Sam says v111 is pending, despite the older entry here. No database work in DP-19.
- [x] Confirm v111 deployment status with Sam before launch. (Applied 2026-12-23: `supabase/pending-migrations.txt`.) (The private Claude play link has DP-19 since 2026-12-29.)

- 2026-12-26. **DP-19b built.** Sent both contact sheets and redrew the set to match the others. Tested the migration on a copy.
  The first-night browser test puts the headlamp on from the pay sheet. The private Claude play link has the rewards since 2026-12-29.

- 2026-12-27. **DP-20 built.** [Review, measurements and listening list](../../docs/boards/verify/dp-20/README.md).
  Rechecked the corrected clinical lines independently. The private Claude play link has DP-20 since 2026-12-29.
- [x] Add sourced explanations to all 60 instrument cards. “In the clinic” opens in the bag and Almanac. The game-goals test checks the fact references.
- [x] Independent review checked all 60 instrument notes against their cited records. Tightened six explanations and rounded the blue light wavelength.
- [x] ~~DP-21 check the wide harbor view on real hardware and listen to the effects and music in the review.~~ Dropped, not done (Sam, 2027-01-01: "Im not doing phone week").

## Outcome

- 2026-12-27. DP-21 browser pass and [phone guide](../../docs/boards/verify/dp-21/README.md). The hosted fixture preview is the trial build. The separate Claude artifact update remains pending.
- [x] Sam completed the playtest and reported “Looks good.” No issues reported.
- [x] ~~Confirm friend coverage for the seven-day trial. Record dates, real screen-reader and iPhone results, issues and retests here. Fix findings before checking DP-21. Sam requested DP-21b during testing.~~ Dropped, not done (Sam, 2027-01-01: "Im not doing phone week").

- [x] 2026-12-27. Deep Pocket motion and clipping pass on synthetic saves. Fixed clinic paths and depth, camera drift, combat framing and timing.
  [Pictures, regression tests and remaining phone checks](../../docs/boards/verify/dp-21/README.md#motion-and-clipping). Keep DP-21 open.

- [x] 2026-12-28. Stress test rotation and crowded fights on short browser screens. [Test steps](../../docs/boards/verify/dp-21/README.md#short-screen-stress-test). Physical devices remain in DP-21.
- [x] ~~DP-21 phone week. Check opposing walkers at reception and on shared aisles, including when the clinic is full. Check for a blank frame after rotation and for achievement messages covering health bars.~~ Dropped, not done (Sam, 2027-01-01: "Im not doing phone week").
- [x] 2026-12-28. Measured and improved frame pacing in the crowded practice. [Results and repeatable test](../../docs/boards/verify/dp-21/README.md#rendering-performance). Check touch and display quality on hardware during DP-21.
- [x] Walkers step aside on shared paths. Hub messages move below the health bars during fights. Check the revised behavior on hardware with the other DP-21 retests.
- [x] Desktop audit pass. Address the train edges, car targets, question panels, clinic framing, regional lights and scrolling. See the [desktop checks](../../docs/boards/verify/dp-21/README.md#desktop-layout).
- [x] 2026-12-28. Renamed the game Crown Harbor. Keep the deep-pocket route, save keys and DP task numbers.
- [x] Redraw clinic actions and panels for desktop and touch. Add clinic keys 1–4 and swipe through longer hands on narrow phones. Hardware follow-up remains in DP-21.

- [x] Boards Home entrance, About, Ask Timmy, sound bank credits, privacy and event notes.

- [x] Replace the old title drawn at the end of the fifth film in `world/every-film.js` with Crown Harbor before launch (2026-12-30, the review).
- [x] The Canals' boat no longer has the quay and a pole showing through it, in the film and the Raft fight (Sam, 2026-12-29)
- [x] Looked through the game for the same fault: the Red Complex's raft no longer sinks into the bank, and no cable car crosses the Bridgeworks tea room (Sam, 2026-12-29)
- [ ] The showcase video still has the old Canals boat, and maybe the old Red Complex raft: shoot those shots again (`tools/pocket/showcase/`) if Sam wants a new cut

- [x] 2026-12-30. **An independent review of the whole game** (Sam: "make sure the story, game functions, and everything makes sense and is good"; "primarily played on desktop not phone").
  Read every line of the story and the rules, played every part on a laptop, and looked at every film, map, boss, room, season and germ's moves at desktop sizes. What it changed:
  - *Story:* Echo Caverns opens only after the Bridgeworks and Papilla Meadows, whose notes it talks about (`AFTER` in `data/regions.js`, [WORLD.md](../../docs/boards/game/WORLD.md)). Dozens of lines that went on being said after they stopped being true, or came before
    what they're about, know the story now; a few new ones for after the end.
  - *Rules:* a germ's next move is what's shown, on every turn; Sleepy means it does nothing; the free medicine, Bridge, Second chair, Loose, money and what's offered do what they say. Eight new tests in `tools/ci/game-rules.test.js`, which all fail on the old rules.
  - *Screens:* a double click can't end a night, start over or buy twice; Escape at home does nothing; tonight's choices are kept; a film seen again goes back to the almanac; no more 18 pixel jump when a sheet opens; the regions fill an ultrawide window; "click" where it said "tap".
- [x] 2026-12-30. **The rest of that review** (Sam: "You get the headlamp to go down in marlos pocket after he leaves. That doesnt make sense. Do all of your fixes and improvements too except for end this night being a loss"; then "Merge when ready"). PR #785.
  - *Marlo stays in the chair.* The headlamp goes on over him, and anyone Timmy goes down for by name is in the chair as he leaves ([OPENING.md](../../docs/boards/game/OPENING.md)). The same fault elsewhere: the clock everyone talks about is on the wall, stopped, from the first day.
  - *Late money:* the harbor fund, nine things for the town and $500 repairs without end ([CLINIC.md](../../docs/boards/game/CLINIC.md)).
  - *The break room* gives 2, 4 and 6 more health for $600, $1,200 and $2,100 ([RULES.md](../../docs/boards/game/RULES.md)).
  - *Undo:* the last purchase can be given back at full price until Build is left.
  - *Said on the screen:* what the story is waiting for, how to aim when there's more than one germ, and that a second Crown adds nothing.
- [x] 2026-12-30. **What you get from people on the way down, and the box that jumped** (Sam: "I dont understand what you get from the tooth fairy interaction or the mushroom picker. Also, the red box that goes around a button when its
  indicating you to click it kind of bugs out and makes some pixels float up and down with it"). Every trade says what it's for, says so when a rest would do nothing, and leaves a line at the top of the path with what came of it
  (`ui/gave.js`). End turn, Build and the path's stops brighten in place instead of hopping or growing; the loose pixels were End turn's yellow background at its frame's round corners. Hairlines in the cards' and sheets' frames at
  125% and 150% zoom are gone too. New part `game-play.js --only trades`, and every screen is checked for a button that moves while it's pointed out.
- [x] 2026-12-30. **One way down, on an animated map** (Sam: "Lets exchange the choose your own path for a super cool animated map that only has one path"). `rules/path.js` makes one stop after another, and `ui/trail.js` draws the map: it draws itself, Timmy
  walks it, lamps come on behind him, and whoever is ahead is standing there. What changed with the forks gone (a tough germ on every path, Tangled roots, the cable car; pay went up 10 to 14% and was put back the same day, on Sam's word, by the boss's prize): [RULES.md](../../docs/boards/game/RULES.md), "One path". The map: [ART_AND_SOUND.md](../../docs/boards/game/ART_AND_SOUND.md).
- [x] 2026-12-30. **Loading screens, the bag, and Timmy's face** (Sam: "make it way more epic like a AAA loading screen", "The loading screens should be specific to the loading situation", "I want the supply bag to be revamped", "when "you" are talking in dialogue, it should show timmy"). `load.js` is the night boat that opens the game, `trip.js` the ride down to each region and home from it, `ui/bag.js` the bag. A new region needs its own walls (`LANDS` in `trip.js`), words (`RIDES` in `data/loading.js`) and picture (`tools/pocket/bake/trip.js`): the unit tests fail without them. PR #806.
- [x] 2026-12-30. **Sam's playtest, twenty-odd things** (chat; the calls are in [decisions](../decisions.md)). PR #811.
  - *Got stuck:* the game stopped once on the Red Complex's raft. It never happened again in a replay of every ending, so the cause isn't known; a film that can't be drawn now ends by itself (BUG-224). Two germs' offers always include one Timmy can take, and one he can't says how much he's short. The job board counts instruments left behind later in the night, and shows how near the best night came.
  - *Remade:* going down (`ui/tonight.js`) is an operatory with the patient in the chair, where the headlamp shrinks Timmy (`ui/oper.js`), and the end of a night (`ui/pay.js`) is a podium that rises in the arena itself (`world/stand.js`), both in place of a first version with lanterns; going from one stop to the next is a walk through that place (`onward.js`); each region's ending film is its own; the Red Complex floats on a flooded pocket (`world/flood.js`); Captain Juno sleeps (`world/nap.json`).
  - *New:* a second tough germ in each region, eight in all ([WORLD.md](../../docs/boards/game/WORLD.md)).
  - *Fixed to look at:* daylight at the practice, "Go on" fading the whole screen, the freeze at the edge, the coins, lanterns and the raft that shimmered, houses and lamps that floated (the harbor's houses are on stilts to the water now), the rope home, the X beside a menu, who's standing on Enamel's map, the hygiene bay's place.
  - *Heard and read:* songs fade into each other with about a second between them; Marlo says plainly who he is and what he's worried about; thank-you letters say what they are.
  - *What Sam asked, answered in the chat:* a daytime patient's questions are about that patient; the night's come from the whole bank, leaning on the region's units. The Harbor Molar is extra: the story is all in the talks.
- [x] 2026-12-31. **The menu under the operatory** (Sam: "I dont like the menu below the operatory", "Lets use pictures of the arenas, not xrays"). PR #811. A clipboard, a steel tray and pictures of the places, a question mark over a locked one, and sharp frames there and on the end of a night (`ui/tonight.js`, `ui/cards.js`, `ui/frame.js`). The finale's night ends on its podium again (BUG-226).
- [x] 2027-01-01. **The guide** (Sam: "we need to make a like tooltips and tutorial like kind of stuff ... there's probably more parts of the game that aren't really explained as you unlock them"). 53 tips, each the first time its thing turns up, labels on the small things, and the ? page rewritten as a guide ([OPENING.md](../../docs/boards/game/OPENING.md), "The guide").
- [ ] Sam plays with the tips on and says whether any are too much, too late or missing.
- [x] Sam plays the operatory, the end of a night and the walks, and says whether they're there yet (2026-12-31, on the pictures and the menus: "Looks good. Merge when ready")
- [x] Sam's call: after a losing night, "End this night" from the practice drops it without counting as a loss. **Left as it is** (Sam, 2026-12-30)
