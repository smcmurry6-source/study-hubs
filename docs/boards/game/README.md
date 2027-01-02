# Crown Harbor: start here

The boards hub's game. By day you run a small dental practice in a small harbor town. By night Timmy puts on a headlamp,
shrinks, and goes down into a patient's mouth to settle the germs. Every turn of every fight is one INBDE question.

Planned with Sam on 2026-12-23. It replaces Chairside. The boards hub launches **with** it.

## Read, by job

| You are doing | Read |
|---|---|
| Any session on the game | This file, then your brief in [BUILD.md](BUILD.md) |
| Fights, instruments, charms, money, difficulty | [RULES.md](RULES.md) |
| The title, the opening cutscene, the tutorial | [OPENING.md](OPENING.md) |
| Regions, germs, bosses, the cast, the story | [WORLD.md](WORLD.md) |
| The town's past, clues and payoffs, callbacks, small details | [LORE.md](LORE.md) |
| The whole story in order, and which brief builds each clue | [OUTLINE.md](OUTLINE.md) |
| The ending, word for word: DP-18's script, settled 2026-12-26. The five films, the talks, the last night, the eight pictures, the songs and the 70 friendship scenes are built (DP-18a to DP-18e) | [FINALE.md](FINALE.md) |
| The practice, daytime cases, staff, decorating, classmates | [CLINIC.md](CLINIC.md) |
| Which question comes next, what is recorded, **adding questions** | [LEARNING.md](LEARNING.md) |
| What you earn for Timmy, Timmy's place and the trophy case | [REWARDS.md](REWARDS.md) |
| Sprites, lighting, music, sound effects | [ART_AND_SOUND.md](ART_AND_SOUND.md) |
| Code, saves, the server, budgets, tests | [TECH.md](TECH.md) |

`prototype/` is the one fight Sam approved ("I like it"), with its sprite baker and test scripts. It is the bar for quality
and the start of the code.

**Sam's private play link**, https://claude.ai/artifact/USTAaojmsJ4qHvuRdFSsGV, is the game as it is now, inside a sealed copy of the hub (no database;
answers stay in that browser). Update it with `node tools/boards/play-link.mjs <empty folder>` (`node tools/pocket/sounds.mjs` first, for its sound), then publish what changed in that folder over it with
mode `patch`. The sound goes up in packs, a file or a few to a song (DP-10c). Compare with
`list_files` and send only what changed: everything at once is close to what one publish takes, 256 files. Its **Season, story** button at the practice jumps to the end of the story, or to a picture past Depth 6, on a copy of the practice (`tools/boards/play-switch.js`; "My own practice" puts it back): add a line there for each later part. **On it, every question the game asks is answered right, whatever is tapped and however fast** (Sam, 2026-12-29, to playtest: "make it to where every question i answer is correct no matter what"): `RIGHT` in `play-link.mjs`, never in the hub. So a wrong answer, a missed question coming back and "too quick to charge" can't be seen there. **"Defeat this germ"**, at the top in every fight, puts down the germ you point at, by the game's own rules (its fall, the pay and the story follow; on the last night a click is a layer), at a question or mid-turn (Sam, the same reason: "a button in the artifact that insta defeats an enemy so i can play through faster"): `ZAP` in `play-link.mjs`, the button in `play-switch.js`. Not in the weekly challenge. *Up to date with `main` through #900 (2027-01-02: the new menus, Settings with a difficulty, the guide, the redrawn opening): 512 files, **the most one version holds**, so the next file the game adds needs room made first (put more of the sound in one pack, `kind` in `play-link.mjs`, which stops past 512). The spare pictures no question shows, and the notes' recordings (the page can't reach the audio site, so Listen uses the device's voice), stay out. The link was public when it was last updated (anyone with it can open it; Sam changes that from its Share menu), so publishing takes `shared_live: public`. Only what changed went up, with mode `patch`, which keeps the rest; name what's gone in `remove`. All of it at once is now over the 64 MB one publish takes, so never `replace` it in one go. A session that changed no sound doesn't have to render any: download the files `sound/list.json` names from the audio site into `tools/pocket/music/out` (each is `<name>.<hash>.mp3` there), a few seconds for all of them. A region's songs are about 22 files: past 256, more than one call.*

## What Sam decided (2026-12-23)

- "It needs to be fully fledged with lots of details. Quality over quantity, but there needs to be a lot of depth and
  content/material. Overall just needs to be very thought out and thorough while not overly complicated. You need to be able
  to play this for years and it not get old. It should be the Gta vi of inbde pixel art games. It should have high quality
  music and sound effects. Clinic looks good. 1mb is good. Boards hub should launch with the game."
- "Also be sure that when i add more questions to the boards hub they can be used easily in the game and it doesnt mess
  anything up." See [LEARNING.md](LEARNING.md), "Adding questions".
- **All 8 regions** are finished before launch.
- **Music** is composed for the game and rendered ahead of time with recordings of real instruments. Sam approves tracks.
- **Classmates:** visit each other's clinics, a weekly challenge, and a class boss. Opt-in names.
- **A real story with a cast**, chapters and an ending, then endless play. "Lots of lore and interesting storytelling, and callbacks", so it's
  "really interesting and engaging, regardless of the actual studying". See [LORE.md](LORE.md).
- **Daytime:** INBDE cases plus building and decorating. About half the game.
- **A night takes 10 to 15 minutes.** Stop after any question and pick up on any device.
- **The opening:** "I want to be sure that once its built, the game will begin at the practice and have a little intro and tutorial. I want a whole
  cool thing to start it out and maybe an opening cutscene where timmy graduates dental school and goes to open his own practice. I want this to
  feel like a whole game, not just some mini game you click into." The practice starts "completely run down and dilapidated", and fixing it takes
  "every last dollar he has". See [OPENING.md](OPENING.md).
- **The cat is Mason** (2026-12-25): "lets name the cat mason. Have timmy do it in the opening cutscene". Done in DP-16c. The code's id is still `floss`, and **nobody says that name of the cat before Linwood does** (DP-18, [LORE.md](LORE.md)).
- **Seasons:** "I also want the seasons to reflect the real world, so when its spring, it will be spring time at the practice." See [CLINIC.md](CLINIC.md).
- **Rewards on the rest of the site:** "add in cosmetics for timmys place, timmy and such. It can be a collection that is linked to boards hub
  progression and not purchasable. There should be unique achievements and stuff too." See [REWARDS.md](REWARDS.md).
- The prototype ran smoothly on Sam's phone. Sam hasn't played enough to judge difficulty, so tune it in playtests.

## The seven promises

Every change is checked against these. If a feature breaks one, the feature goes.

1. **One question, one turn.** Knowing dentistry is the power. Nothing makes a question easier, skippable or timed.
2. **No two nights alike.** Your instruments, charms, route, helpers and the region's mood combine differently each time.
3. **A place that is yours.** Every night leaves something behind in the clinic that you can see.
4. **The world heals.** A region you clear stays healed: lights on, flowers out, people back.
5. **Depth from combinations, not from rules.** Eight words to learn in the whole game, one kind of money, and one new idea a
   night. If something needs a paragraph to explain, simplify it.
6. **Kind.** No streaks to lose, no countdowns, nothing for sale for real money, no random boxes, no guilt. A lost night
   still pays. Seasonal things come back every year.
7. **Finished.** Every tap answers with movement and sound. Nothing ships at "good enough for now".

## The whole game on one page

**The start.** Timmy graduates, gets a letter with a key in it, and opens the door of his own practice: a boarded-up wreck.
You learn by spending his last dollar to get it working, then the headlamp lights by itself, and it is your first night.

**Night (10 to 15 minutes, 14 to 18 questions).** Pick a patient. Follow a lantern-lit path of six stops down through their
mouth: small fights, a tough one, a camp, a peddler, a strange encounter, then a boss. After each fight, pick one of three new
instruments. Tough germs drop charms. By the boss you have a build that never existed before. Then the pay, and home.

**Day (as long as you like).** One or two patients in the chair, each a real INBDE case with a patient box and 2 to 6 linked
questions. Spend your money on rooms, staff and decorations. Talk to the regulars. Feed the germs you befriended.

**Over weeks.** Eight regions and their stories. Six kits that each play differently. Sixty instruments, forty charms and
twenty-four germ helpers to find.

**Over years.** Twelve Depths of difficulty for each kit, a new weekly challenge, a class boss, seasons, a full almanac, a
clinic that keeps growing, and new questions that turn up as new patients by themselves.

## Why it should last, and where it might not

- A night combines 6 kits, 8 regions, 16 moods, 60 instruments, 40 charms and 24 helpers. The same build on the same path is
  very unlikely to come up twice.
- **Questions are what will run out first.** On 2026-12-23 the bank has 1,203: 710 standalones and 493 in 124 cases. A night
  uses about 16, so someone who plays every night meets every standalone in about 45 nights. After that the game serves
  spaced reviews, which is right for learning but feels less new. **543 of the bank's 845 concepts have only one question.**
  A second question for each is the most useful content to write over the next two years, and nothing in the game changes
  when it arrives.
- Past arcades got under 2% of study time ([LESSONS.md](../../../LESSONS.md)). The difference here is that game time *is*
  study time: the same questions, the same daily plan, the same review schedule. BUILD.md says how we check that it works.
