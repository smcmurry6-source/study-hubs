# Deploy Notes — the change log

This repo is edited from several different Claude Projects (one per hub, plus a
"hub index" / overarching project for cross-hub UI and shared functionality),
from Claude Code sessions and from other agents (Codex and others).
They don't share context with each other — a session in one Project has no idea
what a session in another Project just changed. **This file is the one place every
session can check for what shipped.** Add an entry whenever you make a non-trivial
change, and read the recent entries before you deploy.

## Start at AGENTS.md: the rules are notes in vault/ (2026-11-03)

Since 2026-11-03 the repo is a vault ([vault/rules/repo-is-the-vault.md](vault/rules/repo-is-the-vault.md)): start at
[`AGENTS.md`](AGENTS.md), then [vault/home.md](vault/home.md). The rules that used to open this file, and the sections of
`CLAUDE.md`, are notes now, one per rule, with the same titles. **Hub Projects and Cowork sessions: fetch and read them
the way you read this file; they are the rules.** Where they went:

| Was | Now |
|---|---|
| The core rule: GitHub is the source of truth | [vault/rules/github-is-the-source-of-truth.md](vault/rules/github-is-the-source-of-truth.md) |
| The About page lists everything | [vault/rules/about-page.md](vault/rules/about-page.md) |
| Shared infrastructure | [vault/reference/shared-infrastructure.md](vault/reference/shared-infrastructure.md) |
| Perio: the single file is the source | [vault/hubs/perio.md](vault/hubs/perio.md) |
| Archiving a hub = retrospective | [vault/rules/archiving-is-a-retrospective.md](vault/rules/archiving-is-a-retrospective.md) |
| Building a hub = diagram review | [vault/rules/diagram-review.md](vault/rules/diagram-review.md) |
| Ship it now; Home page; two-statement and true/false; numbered statements; High Likelihood; the Question Bank panel | their notes in `vault/rules/` (listed in [vault/home.md](vault/home.md)) |
| `CLAUDE.md` → "<section>" (in older entries below) | the note with that title in `vault/rules/`, `vault/how-to/` or `vault/reference/` |

Hub-specific knowledge (sources, build steps, quirks, what's pending) is in `vault/hubs/<hub-id>.md`; Sam's calls are in
[vault/decisions.md](vault/decisions.md); open work is in `vault/tasks/`. This file keeps the change log below.


## Recent major changes (newest first — add a line when you ship something)

- **2027-01-01 (INBDE Hub: the wiring, on `claude/boards-hub`).** The hub is on the dashboard, in the offline copy (`sw.js` `sh-v91`, with `facts.json`), on the admin page, in the speed budget (3.1 MB for a first visit, 312 KB before the page shows) and on the About page, with its real images credited there: `tools/build-boards.js` writes that list from `src/boards/images/`, so it can't drift. An exam note that only repeats the hub's name no longer draws "Dates aren't announced yet" (`bareNote()` in `widget/dash.js`; `tabNote` is the tab's second line). Review of Systems' page is out: its tests run on the INBDE Hub or on `tools/ci/plain-hub.js`, a made-up ordinary hub.
- **2027-01-01 (Boards branch only, before the launch)** — A photo or X-ray in a question opens large, with a tap or its new Enlarge button, in Crown Harbor too. Today's XP and crowns
  are held, like the score, until a full-length exam ends. Crown Harbor offers a way out if it ever stops answering (BUG-224), and the hub's motion layer leaves it alone (BUG-223).
  `main` was brought in, and `serve.js --dir` refuses a folder that isn't a built preview (BUG-210).
- **2026-12-31 (Boards branch only)** — The INBDE Hub's question bank is recounted and handed off (QB-26): 2,495 questions, "about 2,500" on the Coming soon card once the hub launches. 179 questions read by AI reviewers, 25 fixed, two added, no wrong key. New: `tools/boards/review-trail.mjs`. [Report](docs/boards/bank/reports/QB-26.md).
- **2026-12-31 (Boards branch only)** — The Boards Hub is now the **INBDE Hub** wherever students read it (Sam). Its id, folder and address stay `boards`, so no link or saved progress changes. `main`'s Coming soon card gets the new name at the launch.
- **2026-12-31 (Boards branch only)** — The whole question bank tested as an exam (QB-25). Practice exams take new cases first, then the ones met longest ago: before, about 36 of a Full's 52 patients
  came back in the next one after heavy practice. A question retired mid-exam or in Today's set no longer counts, and handing in a section no longer gives its score away. In shared code (`mock-exam.js`,
  `hub-bank.js`, `drill.js`, `hub-rewards.js`, `v3.js`), so every hub's Daily drill gets the fix when this branch merges. New: `tools/boards/exam-forms.mjs`, `tools/ci/boards-paths.js`. [Report](docs/boards/bank/reports/QB-25.md).
- **2026-12-31 (Boards branch only)** — Crown Harbor's card on the boards Home is a moving scene (Sam: "way cooler and animated ... seamlessley changing to dofferent arenas and the practice"). One unbroken shot: the practice at night, down in the lift with Timmy, on foot through three arenas and the tunnels between them, each one's germ beaten and its lights on, and back up; the next round takes the next three. A pause button; a still when motion is off. It stops off screen. Opening the game has its own animation (Sam: "a super cool animation for when you click to open crown harbor"): the ferry comes in over the page, Timmy jumps aboard from the card, night falls, and that boat is the loading screen; a tap or a key skips it. `hubs/boards/card.js`, `card.json`, `game/card-*.webp`, baked by `tools/pocket/bake/card.js`, `cardhome.js` and `card.py`; `pages.js`, `boards.css` ([the hub note](vault/hubs/boards.md)).
- **2026-12-31 (Boards branch only)** — The whole boards hub is redesigned (Sam). Home shows every unit with a drawn picture and a bar with a piece for each section of its notes, filled in as you get its questions right. Crown Harbor has its own tab and a card on Home, and its look stays there, and the arcade is gone from the hub. Notes go from every unit, to a unit, to one section at a time with its progress. The Question Bank opens on what to practice, with the filters folded. The expected exam date is gone: the hub gives no date until one is booked. New emblem, masthead, medals, tint and 19 unit pictures. `hubs/boards/pages.js`, `boards.css`, `tools/figures/site/units.mjs`; the engine's one new hook is `window.SH_HUB_EXT` (`widget/hub.js`), off for every other hub ([the hub note](vault/hubs/boards.md)).
- **2026-12-31 (Boards branch only, Crown Harbor)** — The Crown Harbor pieces had a polish round (Sam: "Mason is way too big and the canals piece looks odd"). Mason is the size of a cat, asleep on a stack of crates. The Canals' piece is a new gondola between two striped poles, with no bridge. In all 26, outlines go on over the shading (it covered half of them), line ends in the outfits are rounded and inked, Timmy's hands hold what he carries, and nothing is cut off by the edge of an outfit's picture. In the practice the string lights follow the walls, so none cross the room; the chimney passes in front of the wall's beam. Linwood's headlamp was drawn again as the game's Timmy wears it (a band round the brow, mittens, a fat scarf tied at the side), and the rowboat sits in the water (`tools/figures/site/packs/crownharbor.mjs`).
- **2026-12-31 (Boards branch only, Crown Harbor)** — The 26 Crown Harbor pieces for Timmy and his place are drawn again from nothing (Sam: "redo from scratch all the crown harbor unlockables cosmetics"). The 12 outfits each have their own outline and something in his hands; the 12 yard pieces are small pictures of their regions, taken from the game, with windows and lamps that light at night; the old practice has its roof off, as the game shows it; the scene is the town on its stilts at sundown, with the ferry and the lighthouse. Names, rarities, what earns each one and the server are unchanged (`tools/figures/site/packs/crownharbor.mjs`, then `build.mjs`).
- **2026-12-31 (Boards branch only, Crown Harbor)** — The menu under the operatory is remodeled (Sam: "I dont like the menu below the operatory"): the office's green drawers, tabs with pictures, tonight's patient on a clipboard and what to take on a steel tray. The places are framed pictures of themselves in place of the X-rays, and one that isn't open yet is dark with a question mark over it (Sam: "Lets use pictures of the arenas, not xrays"; `ui/cards.js`). Arrows and the mouse wheel go along them. The frames there and on the end of a night are drawn sharp on a phone (`ui/frame.js`): twice the pixels, each one a whole number of the screen's own. The finale's night end shows Timmy and the prizes again (BUG-226). `more.js` may be 106 KB (was 102).
- **2026-12-30 (Boards branch only, Crown Harbor)** — Sam's playtest. Going down starts in an operatory, with the patient in the chair and the places as X-rays (a check marks a finished one), and the headlamp shrinks Timmy to go in (`ui/tonight.js`, `ui/oper.js`). A night ends on a podium in the arena it was played in (`ui/pay.js`, `world/stand.js`). Between two stops Timmy walks on through the place itself (`onward.js`). Eight new tough germs, one more a region; each region's ending film is its own. The Red Complex floats, and a film that can't be drawn ends by itself (BUG-224, whose cause isn't known). Songs fade into each other. The hygiene bay is beside the sterilization room, so the pharmacy, the dental lab and the library moved along; everyone keeps the rooms they bought. Limits: `pocket.js` 181 to 184 KB, `more.js` 78 to 102 (`src/boards/config.js`).
- **2026-12-30 (Boards branch only, Crown Harbor)** — A night brings home what it did before the one-path map (Sam): the boss pays $40 instead of $100 on a night with a peddler (`PRIZE`, `rules/night.js`). The first six nights, Low tide and the last night never went up and keep $100.
- **2026-12-30 (Boards branch only, Crown Harbor)** — Looking around the practice glides (Sam: "The scrolling on the home screen is super choppy"). A notch of the mouse wheel jumped straight to its new size, 16% at a time, and an arrow key 60 pixels; both now move where the camera is going (`step` in `world/index.js`'s `pan` and `zoom`). A drag and a pinch still follow the hand exactly. Zooming out no longer makes the graphics buffers again every few frames. `game-play.js`'s home part checks that a notch glides. Also: a scene or film told at home waits for the ride home to open (`setting()` in `main.js`), where a film's first moments went by behind it; and CI plays the game in four jobs, not two (`game-play.js --part 1/4`), clicking rides along where they aren't what's tested. And a sheet takes no clicks until it has stopped sliding in, where a slow machine could lose one (BUG-221).
- **2026-12-30 (Boards branch only, Crown Harbor)** — New loading screens (Sam): a night boat to the harbor when the game opens, and a lantern lift down to each region and home again, each with that region's own walls, weather and view (`load.js`, `trip.js`, `tools/pocket/bake/trip.js`). A click hurries a ride. The supply bag is a full screen that bursts open and packs itself (`ui/bag.js`). Timmy's face shows when he talks. Also fixed: the practice's buttons turned white under the pointer on a computer. No migration.
- **2026-12-30 (Boards branch only, Crown Harbor)** — The way down is one path on an animated map (Sam), in place of two or three ways at each stop (`rules/path.js`, `ui/trail.js`). It draws itself, Timmy walks it, lamps come on behind him, and everyone ahead is standing there. Every path has a tough germ, Tangled roots is a longer night, and the cable car rides over the next stop. A night pays 10 to 14% more and is won about as often. A night saved with forks carries on as one path. `more.js` may be 70 KB (was 66).
- **2026-12-30 (Boards branch only, Crown Harbor)** — What people on the way down give you is said: each trade's words say what it's for, and once it's made a line at the top of the path says what you got (`ui/gave.js`). The box around the button to press next brightens in place and no longer hops or sheds pixels (`dp-ask`; `dp-nudge` is gone), and ivory frames have no hairlines at 125% and 150% zoom. `game-play.js` has a new part, `trades`, and fails on a button that moves while it's pointed out.
- **2026-12-30 (Boards branch only, Crown Harbor)** — An independent review of the whole game. Echo Caverns opens after the two places its story talks about, people stop saying things that are no longer true, and germs do what their cards show on every turn. A double click can't end a night or start over, a film seen again goes back to the almanac, the screen no longer jumps when a sheet opens, and every region fills an ultrawide window. Marlo is in the chair when Timmy puts the headlamp on, and the stopped clock is on the wall from the first day. Build has a Town page, the harbor fund, for when the rooms are finished; the last thing bought can go back for its full price; the break room gives twice the health for less; and the game says what the story is waiting for. [What changed](vault/tasks/2026-12-23-boards-game-deep-pocket.md).
- **2026-12-30 (Inbox, keyboard navigation and Boards)** — Inbox labels follow the hub and dashboard names.
  Tab stays in the name window, Settings and the phone chat. Tours return focus to Take the tour or the dashboard
  menu. Arcade links on hubs without games open More. The Boards card gives 2,500 questions as a goal.
  Check hubs validates new changelog messages with the After merge parser before they ship.

- **2026-12-29 (shared, Learn)** — A typed answer's numbers now have to be exact: typing "1.5" is no longer marked right where the answer is "15", and a minus sign or a ratio's order (2:3, not 3:2) counts (BUG-218).
- **2026-12-29 (Boards branch only)** — Made room for the 39 waiting boards questions without taking anything out (1,451,540 bytes), and raised the size limit from 1.5 to 2.2 MB for 2,500 questions (Sam). The question bank's list now follows the notes. `tools/boards/bank-size.mjs` checks that nothing is missing and estimates the size at 2,500: [report](docs/boards/bank/reports/QB-02.md).
- **2026-12-29 (Boards branch only)** — Published 475 checked second questions (1,678 in the hub), rewrote choices so their length no longer gives the answer away, and fixed questions the audit and check flagged (#775, #776). 39 passed questions wait for room under the size guard and 32 did not pass: [report](docs/boards/reviews/second-questions-2026-12-29.md).
- **2026-12-29 (Boards branch only, Crown Harbor)** — Sam's private play link has everything merged through #779, and every question the game asks there is answered right, for playtesting (`tools/boards/play-link.mjs`). No student-facing change.
- **2026-12-29 (Boards branch only)** — Added a [read-only question bank report](docs/boards/bank/reports/QB-01.md) that checks IDs and counts cases, concepts, images and exam coverage. No student-facing change.
- **2026-12-29 (Boards branch only)** — Added the [question bank expansion plan](docs/boards/bank/README.md) and ordered briefs. No student-facing changes.
- **2026-12-28 (Boards branch only, Deep Pocket)** — New pixel art, clinic shortcuts 1–4 and separate layouts for desktop and touch. Swipe through longer hands on narrow phones.
- **2026-12-28 (Boards branch only, Deep Pocket)** — Wider desktop questions, keyboard hints, a centered starter practice and car targets below the train. Extended the Red Line on ultrawide monitors and softened background lights in five regions.
- **2026-12-28 (Boards branch only, Deep Pocket)** — Walkers step aside in shared aisles. Hub notifications move below the health bars during fights.
- **2026-12-28 (Boards branch only, Deep Pocket)** — Simple graphics draws more often on devices with spare time. Heavy scenes can lower canvas resolution while keeping buttons and text sharp.
- **2026-12-28 (Boards branch only, Deep Pocket)** — Short phone screens leave room for enemy targets. Rotating keeps the last frame until the next draw. Background visitors arrive farther apart.
- **2026-12-27 (Boards branch only, Deep Pocket)** — Zoom stays on the spot you picked. Patients put their umbrellas away indoors, and large bosses fit more comfortably above the cards. On short phones, swipe sideways through the hand.
- **2026-12-27 (Boards branch only, Deep Pocket, DP-21)** — Simple graphics lets older phones play. Skip works from the keyboard, sound can start on the next tap, and the game warns you if your device cannot save.
- **2026-12-27 (Boards branch only, Deep Pocket, DP-20)** — Short routes now lead to a stronger boss and long routes to a weaker one at the usual depth. The harbor takes less work to draw on slow devices. Fixed two endings, revised dental advice and dialogue, and added the tape and buckets to Timmy’s first room.

- **2026-12-26 (Boards branch only, Deep Pocket, DP-19b)** — Earn 26 Crown Harbor pieces through Boards study and play. Your collections shows how. The Boards shelf gains 15 trophies and the main case gains two. Keep migration_v112.sql pending until main serves the drawings at launch.
- **2026-12-26 (Boards branch only, Deep Pocket, DP-19)** — Classmates opens visits, twelve doorstep gifts, a shared weekly challenge and the monthly class boss for players with leaderboard names. Ten stamps count toward the boards milestone. Tested with fixtures. No migration applied.
- **2026-12-26 (Boards branch only, Deep Pocket: room for what's next)** — Nothing a player would notice. What plays the sound is a script of its own (`game/sound.js`), fetched as the game opens, so the main one has 8.3 KB free of its 180; and the server's copy of a save is written closer (version 5), so the largest there can be is 26.9 KB of 31.7. Older saves load as before.

- **2026-12-26 (Boards branch only, Deep Pocket: friends)** — The eight regulars and six staff each have five short scenes of their own now, 70 in all: the first once you know them a little, the last after the story has ended. One comes up a day at most, when you open the practice. The almanac on the notice board has two new pages: People, with everyone you've met, how well you know them and every scene to read again, and Letters. This finishes the story's part of the plan (DP-18).
  Files: `rules/friends.js`, `data/friends.js`, `ui/board.js`, `ui/people.js`, `ui/tabs.js`, `main.js` in `src/boards/pocket/`, `tools/ci/game-friends.test.js`.
- **2026-12-26 (Boards branch only, Deep Pocket: the ending's songs and sounds)** — The last night has a song of its own: a piano that starts Timmy's five notes and stops one short, with more playing the more of the dust is gone, until the last two layers bring the fifth note. In the films, Dr. Linwood hums and a piano a long way off plays along, the clock ticks, the bakery's bell rings, the lighthouse blinks in the tune's own rhythm, and the street has the title's song back with every region's instrument in it. A knocker and a door handle that came off without a sound have one now. 5 songs and 5 effects, on the audio site; measured by script, not yet listened to. `tools/pocket/music/homeward.py`, `fx.py`, `sound/player.js`.

- **2026-12-26 (Boards branch only, Deep Pocket: eight pictures with no words)** — The first time you go past Depth 6 in a region, the first quiet stop has something else at it for a few seconds: a picture from the forty years Dr. Linwood and Sweet went down together, with nothing written on it. One for each of the eight regions, and gone when you look again. A screen reader is told what's in it. Also fixed: a tap on "Go down" that landed just as the game's second script arrived did nothing (BUG-217).
  Files: `world/quiet.js`, `regions/*-quiet.js`, `main.js`, `world/burrow.js` in `src/boards/pocket/`, `tools/pocket/bake/quiet.glsl`, `tools/pocket/deep.js`, `tools/boards/play-switch.js`.
- **2026-12-26 (Boards branch only, Deep Pocket: every window)** — How the story ends. The day after the last night, the clock is mended and somebody goes home ("Ten past four"). Then a talk a day, and on the third evening the whole street has a lamp lit ("Every window"). Seven more talks follow, one every few days. Dr. Linwood and Sweet come by the practice, the wrappers on the notice board spell out the whole message with Maggie's letter under it, whoever's turn it is has a light on while you're down, and all five films can be watched again from the almanac. Lines, notices and the paper catch up with what has happened.
  Files: `rules/finale.js`, `regions/every.js`, `data/every.js`, `world/every-film.js`, `ui/lamp.js`, `ui/board.js` in `src/boards/pocket/`, `tools/pocket/bake/every.glsl`.
- **2026-12-26 (Boards branch only, Deep Pocket: the last night)** — The night in Dr. Linwood's mouth. What you're up against is The Dust: it has no attack and can't be lost to, it settles on an instrument in your hand each turn, and a right answer blows it off. Eight small gray places, one for every region, each back in color once it's clear, with everybody you've met helping from above and three old germs pushing from below. A camp halfway, and a short film on the way home. After it, nights are nights again.
  Files: `rules/dust.js`, `last.js`, `world/linwood.js`, `regions/finale.js`, `data/finale.js` in `src/boards/pocket/`, `tools/pocket/bake/linwood.glsl`, `hums.glsl`, `tools/ci/game-last.test.js`.
- **2026-12-26 (Boards branch only, Deep Pocket: the end of the story begins)** — Once all eight places are healed, the people in the practice start looking across the street, and Rosa has her coat on. Two short films (who lives in the house opposite, and what was in the envelope), somebody small on the mat the day after, and a talk in the chair. The last night comes next (DP-18b). Also: the places to go open an act at a time instead of all seven at once (a save that was further on keeps what it had), and a slow double tap on Collect no longer uses up the notice board's swap. CI plays the game in two jobs, half in each.
  Files: `rules/finale.js`, `data/finale.js`, `world/finale-film.js`, `regions/finale.js` in `src/boards/pocket/`, `tools/pocket/bake/finale.glsl`.
- **2026-12-25 (Boards branch only, Deep Pocket: The Night Fair's sound, and how Pip's story ends)** — The Night Fair has two songs of its own on a calliope and a music box, with five notes that go backward until you put the first night right, voices for its five germs, a crowd that isn't there, and a short film after Pip's third night: a show with nobody at it, five notes whistled through a gap, every light stopping, what was behind the mask, and the eight candy wrappers read out at last.
  Files: `tools/pocket/music/fairground.py`, `src/boards/pocket/world/fair-film.js`, `regions/fair.js`.
- **2026-12-25 (Boards branch only, Deep Pocket: the cat is Mason)** — Timmy names the cat in the opening ("Mason. You look like a Mason."), and the cat has that name everywhere in the game. The film is as long as it was.
- **2026-12-25 (Boards branch only, Deep Pocket: The Night Fair)** — The eighth and last place to go at night, once Nell's story is told: a fair with every light on and nobody there. Five new germs (Toffee sticks two of your instruments together; the Mirror Maze gives back a fifth of what you did last turn; the Ringmaster has three acts, each a trick from a boss you've met), five people to meet, stalls that take one small bet a stop at the odds painted on the sign, Pip's three nights, and who has been leaving the candy. Its own music, sounds and film come next (DP-17b).
- **2026-12-25 (Boards branch only, Deep Pocket: The Red Line's sound, and how Nell's story ends)** — The Red Line has two songs of its own, voices for its six germs, wheels over the joints and a heartbeat, a train you can hear brake, whistle and leave, and a short film after Nell's third night: a runaway engine that has stopped, a bell, a swept platform with nobody on it, music up the hill, and a stop back on the map in crayon.
  Files: `tools/pocket/music/trains.py`, `src/boards/pocket/world/redline-film.js`, `regions/redline.js`.
- **2026-12-25 (Boards branch only, Deep Pocket: The Red Line)** — A seventh place to go at night, once Professor Quill's story is told: a night train through the bloodstream that keeps moving. Every third turn it pulls into a station, which gives you 1 more energy and makes each germ hit 1 harder. Five new germs (The Gauge minds how hard you hit it; The Storm is a runaway engine with three cars), five passengers to meet, Nell's three nights, and a stop somebody scratched off the map. Its own music, sounds and film come next (DP-16b).

- **2026-12-25 (Boards branch only, Deep Pocket: Echo Caverns' sound, and the end of Act 2)** — Echo Caverns has two songs of its own, voices for its five germs, drips and wings in the dark, a sound for the room lighting up and one for it going out, and a short film after Professor Quill's third night: a riddle in four pieces, somebody who says good night first, the last of A.L.'s notes, and a board with a pin for every candy wrapper.
  Files: `tools/pocket/music/caverns.py`, `src/boards/pocket/world/echo-film.js`, `regions/echo.js`.
- **2026-12-25 (Boards branch only, Deep Pocket: Echo Caverns)** — A sixth place to go at night, once Fern's story is told: a dark cathedral of bone hung with x-ray films. Each right answer in a row lights more of the room, and a wrong one puts it out. Five new germs (Echo hides its move until you light it; Old Wisdom comes apart a piece at a time), five people to meet, Professor Quill's three nights, and the last of the tidy notes. Its own music, sounds and film come next (DP-15b).

- **2026-12-25 (Boards branch only, Deep Pocket: Papilla Meadows' sound, and how Fern's story ends)** — Papilla Meadows has two songs of its own, voices for its five germs, crickets and frogs, and a short film after Fern's third night: a bath, a bench with nobody on it, five notes the whole meadow knows, and a light across the street.
  It can be skipped, is told in words if its pictures don't load, and plays again from the almanac.
- **2026-12-25 (Boards branch only, Deep Pocket: Papilla Meadows)** — A fifth place to go at night, once Gus's story is told: a pink meadow under a big moon, with mushrooms people live in. A mushroom grows beside Timmy and opens every third turn, to heal, Block or dose every germ. Five new germs (Candida, whose white coat wipes off,
  Fever, who sleeps until you're low, Lacework and her webs, the Crater, who mostly hurts itself, and Old Shaggy, who wants a bath), five new people to meet, and three nights with Fern, who prefers plants. Flowers come up as it heals.
- **2026-12-25 (Boards branch only, Deep Pocket: Bridgeworks' sound, and how Gus's story ends)** — Bridgeworks has two songs of its own, voices for its five germs, gulls and a tug in the distance, a bell on the cable car, and a short film after Gus's third night: who hums to Bruxa, what's in Rosa's bag, and a clock nobody came back for.
- **2026-12-25 (Boards branch only, Deep Pocket: Bridgeworks)** — A fourth place to go at night, once Captain Juno's story is told: a harbor of gold crowns at sunset, with cable cars that swap two stops on the map, five new germs (the Loose Screw, the Overbite, the Elastic, the Dentures and Bruxa, who grinds in her sleep), five new people to meet, and three nights with Gus, who mends clocks. The
  lights come on along the wharf as it heals.
- **2026-12-24 (Boards branch only, Deep Pocket: the Canals' sound, and the end of Act 1)** — The Canals have two songs of their own, voices for their five germs, the sound of the water, and a short film after Juno's third night: an arrow in the wall, two sets of initials, and somebody who has been down there before you.
- **2026-12-24 (Boards branch only, Deep Pocket: the Canals)** — A third place to go at night, once Dot's story is told: a flooded brick city under the tooth, five new germs (the Wisp, which zaps whoever touches it, E. faecalis, which gets up again, the Raft, four in one boat, the Fourth Canal, which hides, and the Old Lodger), five new people
  to meet, a map that bends out of sight with a side canal to look for, and three nights with Captain Juno, who runs the ferry. The water clears as it heals.
- **2026-12-24 (Boards branch only, Deep Pocket: Enamel Heights)** — A second place to go at night, once Marlo's story is told: a snowy mountain with an old sugar mine, five new germs (Mutans, Lacto, the Gremlin, White Spot and The Cavity), five new people to meet, snow that melts 2 of your
  Block a turn unless a Sealant is set, and three nights with Dot, the baker. It heals as Gumwood does, and tonight's sheet asks which of the two to go to. Its own songs and film come next (DP-11b). A region has its own script and pictures, fetched the first time a night goes there.
- **2026-12-24 (Boards branch only, Deep Pocket: how Marlo's story ends)** — After Gumwood's third night the story ends in a short film, not a talk: the raft goes, Marlo's last visit, Rosa's drawer, and the lighthouse. It can be skipped, is told in words if its pictures don't
  come, and can be watched again from the almanac's Stories page. Closing the game before a night's closing scene no longer leaves Continue stuck. `tools/pocket/reel.js` records such a film with its sound; `tools/pocket/sounds.mjs` fetches the game's sound from the audio site.
- **2026-12-24 (Boards branch only, Deep Pocket: music that listens)** — The music follows what's going on: it steps back while you read, builds as the last germ goes down, thins out when you're low, speeds up for a boss's last quarter, and plays you home after a loss. Camps,
  the peddler, strangers, stories and seasons each have their own version, a region gains an instrument as it heals, and there are two songs for Gumwood and three for each time of day. Finish a set of decorations and its tune joins the practice's radio, which has a page in the
  almanac. For agents: what sound there is moved to `sound/list.json`, served as `game/sound.json`; new test `tools/ci/game-music.js` ([ART_AND_SOUND.md](docs/boards/game/ART_AND_SOUND.md), DP-10c).
- **2026-12-24 (Boards branch only, Deep Pocket: the notice board and the almanac)** — A notice board out in front of the practice has three small jobs that pay a little and never run out, sixty milestones that give keepsakes and new
  instruments, and an almanac of the germs, instruments, charms, ideas and stories you've met, with how often you're right when you say you're sure. The first night after a week or more away is a gentle one. For agents: the save is
  version 4 (`met`); the Library's sheets, Build and the catalog are in `more.js` now ([BUILD.md](docs/boards/game/BUILD.md), DP-10a).
- **2026-12-24 (Boards branch only, Deep Pocket: what you take down with you)** — A small germ you've befriended can come along at night: it rides on Timmy, does one small thing, says something by the fire, and gets better with nights together. Friends
  live in the Terrarium. The kits have outfits, each of the sixteen moods has its own weather in the pocket, and once Gumwood's story is done you can go down deeper for more money, a step at a time. For agents: the save is version 3 (`put`); new game code goes
  in `more.js` ([BUILD.md](docs/boards/game/BUILD.md), DP-10).
- **2026-12-24 (Boards branch only, Deep Pocket: room to move)** — The practice's rooms are a third bigger each way, with people and furniture the same size. The letters, plants and drawings patients leave can be moved: "Move your
  things", then tap, drag or use the arrow keys, and turn them, put them in the yard or back in the box. Outside you can hear rain, wind, birds and, on summer nights, crickets, with the day's own weather.
- **2026-12-23 (Boards branch only, Deep Pocket's rooms)** — The practice has fourteen rooms, each at three levels. One you haven't bought is lawn with a few wildflowers, and buying it plays a short build. Every room changes the night or
  the day: more patients, a sharper bag, a charm kept for next time, and a Library where reading a section of the hub's notes makes that unit's right answers pay more that night.
  (`src/boards/pocket/{data/{rooms,day-rooms}.js,world/plan.js,learn/notes.js,ui/library.js}`, the `rooms` sheet; checks in `game-data`, `game-bank`, `game-rules`, `game-save` and `game-play.js --only rooms`)
- **2026-12-23 (Boards branch only, Deep Pocket by day)** — Patients come to the practice by day: the boards hub's cases, each with a face, a name and the patient box in the exam's
  layout. Answer all their questions with nothing said until the last, then go over them one by one (Rounds). $25 for each right answer, $60 more and a small thank-you for the
  wall when 60% or more are right; otherwise they come back in a few days. Two a day, more if you want them. (`src/boards/pocket/{day.js,ui/day.js,learn/cases.js,data/people.js}`,
  the `people` sheet; checks in `game-bank`, `game-save`, `game-data` and `game-play.js --only visits`)
- **2026-12-23 (Boards branch only, why Deep Pocket is quiet)** — On an iPhone or iPad, "Play with sound" says to turn off silent mode, which mutes the game, and the help's Sound part
  says what the sound is doing. A mute from before the game had real sound no longer counts as the answer to "Play with sound".
- **2026-12-23 (Boards branch only, Deep Pocket's sound)** — Deep Pocket has music and sound effects: a main theme, Gumwood's calm and fight music, the
  clinic in the morning, evening and at night, a boss theme, and 68 effects (every instrument, every germ's voice, footsteps, the right-answer note that climbs). The title asks "Play with
  sound" or "Play quietly", the speaker button is always on screen, and the help has a slider each for music and effects. Made from code in `tools/pocket/music/` and never committed: the
  files are on the audio site (study-hubs-audio #3, merged the same day). (`src/boards/pocket/sound/`, `tools/pocket/push.mjs`,
  `hubs/boards/content/game.json`; checks in `game-data`, `game-save` and `game-play.js --only sound`)
- **2026-12-23 (Boards branch only, Deep Pocket's Gumwood finished)** — Every germ in Gumwood now has its own look and moves, up to Old Calculus and The Red
  Complex on their raft. There are five people to meet on the way down, Marlo has a story over three nights, and the village heals for good as you clear it, with a
  flower wherever it used to bleed. The map has a picture of the way down. The game's pictures are about half the size they were (a sheet is two files,
  `<name>.webp` and `<name>-shape.webp`). `node tools/pocket/look.js` takes pictures of every move and screen; the recipe for the next seven regions is in
  `docs/boards/game/ART_AND_SOUND.md`.
- **2026-12-23 (Boards branch only, Deep Pocket's whole night)** — A night in Deep Pocket is now a path you choose: fights with one to three
  germs, an instrument to take after each, charms, a camp to sleep or polish at, a peddler, someone to meet, and a tough one at the end. It teaches
  one new thing a night for the first ten, finds you a new instrument for every night you clear, and picks up from any stop. All 60 instruments and 40
  charms have a picture. New checks: `tools/ci/game-data.test.js`, and `tools/ci/game-play.js` plays whole nights and opens every kind of stop at four sizes.
  **`migration_v111.sql` applied** (Sam: "Merge the migration"): the game's save now also goes to the server, with the weekly challenge, class boss, visits and
  gifts ready for their pages (DP-19). A job, `sh-game`, runs every 5 minutes. No existing function changed.
- **2026-12-23 (Boards branch only, Deep Pocket keeps your fight)** — Leave, close or reload Deep Pocket in the middle of a fight and
  it picks up at the same question or hand, with every answer and dollar kept. Two devices' saves are put together without losing
  money or rooms. `migration_v111.sql` (the save on the server, the weekly challenge, the class boss, visits and gifts; **not applied**), its suite
  `tools/release/game.js`, and `tools/ci/game-save.test.js`.
- **2026-12-23 (Boards branch only, Deep Pocket moves in)** — The boards hub's arcade now has Deep Pocket: Timmy fights a grumpy
  germ in a gum pocket, every turn starts with a question from the hub's whole bank, and the pay builds a small practice. Answers
  count toward progress and Today's set, once each. It replaces Chairside, whose code, tests and two trophies are gone (the site
  has 27 again). Source `src/boards/pocket/`, built by `tools/build-boards.js`; tests `tools/ci/game-{rules,bank}.test.js` and
  `game-play.js`. `migration_v110.sql` (still not applied) now names `deep-pocket` and no longer adds `get_today_reach`.
- **2026-12-23 (Boards branch only, the full-length exam)** — The mock's page on Boards now has the whole INBDE: 500 questions in
  six 105-minute sections, in the real proportions, taken a section at a time with scores held until the end; Mini (250) and Micro (125) are the same
  exam at half and a quarter the length. New engine files
  `widget/mock-exam.js` and `.css`, fetched only on a hub with `mock.exam` in its `core.json`; other hubs' mocks are unchanged.
- **2026-12-22 (Boards branch only, head and neck anatomy)** — Added 60 checked questions with explanations for every choice,
  including 18 in five patient cases. All 19 boards units now have their checked questions. The public site is unchanged.
- **2026-12-22 (Boards branch only, oral surgery)** — Added the last 3 checked questions (which biopsy to take, a third molar
  blocking the second molar, axonotmesis), so oral surgery has all 48. Reworded the explanations of one biopsy question.
- **2026-12-22 (Boards branch only, oral pathology and oral medicine)** — Added 87 checked questions with explanations for
  every choice, including 42 in ten patient cases, and eleven licensed images. The public site is unchanged.
  [Review history](docs/boards/HISTORY.md).

- **2026-12-22 (Boards branch only, T-21)** — Added 12 checked questions. Endodontics now has
  72, Anesthesia 36 and Professionalism 72. Restored a three-question facial pain case and
  clarified drug precautions, consent and interpreter access. [Review history](docs/boards/HISTORY.md).

- **2026-12-21 (Boards branch only, Periodontics)** — Added 26 checked questions for a total of 84.
  Two new cases cover implant care and recession. The notes explain how to estimate attachment loss
  and reassess implant treatment. [Review history](docs/boards/HISTORY.md).

- **2026-12-20 (Boards branch only, oral radiology and imaging)** — Added 60 checked questions,
  including 30 in seven patient cases. Six licensed radiographs appear with credits.
  Corrected the ADA caries source date. [Boards](vault/hubs/boards.md).

- **2026-12-19 (Boards branch only, oral radiology and imaging)** — Added U6 as upcoming with
  two levels of notes, five licensed radiographs and a plan for 60 questions. [Boards](vault/hubs/boards.md).

- **2026-12-19 (Boards branch only, general and systemic pathology)** — Added 36 checked questions
  with explanations for every option, including 11 in three cases. [Boards](vault/hubs/boards.md).

- **2026-12-19 (Boards branch only, general and systemic pathology)** — Added U4 as upcoming with Core
  and Deep dive notes for seven sections and a plan for 36 questions. [Boards](vault/hubs/boards.md).

- **2026-12-18 (Boards branch only, microbiology and immunology)** — Added U3 as upcoming with two levels
  of notes and a plan for 60 questions. The public site is unchanged. [Boards](vault/hubs/boards.md).
- **2026-12-18 (Boards branch only, physiology)** — Added 36 checked questions with explanations,
  including three patient cases. The public site is unchanged. [Boards](vault/hubs/boards.md).
- **2026-12-15 (Boards branch only, pediatric dentistry)** — Added U12 as upcoming with Core and Deep dive notes
  and a plan for six cases and 36 standalone questions. The public site is unchanged. [Boards](vault/hubs/boards.md).
- **2026-12-15 (Boards branch only, Chairside)** — The clinic now fills the viewport. Choose a shift in the
  treatment room, see the same illustrated patient from the day sheet through Rounds and review one question
  at a time. Practice record holds the weekly goal and unit windows. [Boards](vault/hubs/boards.md).
- **2026-12-14 (Boards branch only, Chairside T-17)** — Half and Full shifts end with an attending’s case.
  Added six protocols, unit windows, practice weeks, optional sound and two on-device trophies. Migration v110
  is pending. [First audit](vault/hubs/boards.md).
- **2026-12-14 (Boards branch only, Chairside T-16)** — Today's shift shares the drill. Quick visits give
  immediate feedback and booked cases end in Rounds. Added same-day resume and confidence scoring. The converter
  enables spaced review and both exam blocks. No launch or live database changes. [Boards](vault/hubs/boards.md).
- **2026-12-14 (Boards T-14, shared engine, Codex)** — Hubs can offer timed standalone and case blocks alongside
  the usual mock. Each case stays together. The countdown continues across a reload and submits at zero.
  Updated About and Ask Timmy's help. [Boards integration](vault/tasks/2026-11-22-boards-onto-the-engine.md)
  follows when the Boards branch takes the engine changes and rebuilds.

- **2026-12-14 (Boards T-12, shared engine, Codex, #649)** — Hubs can opt in to longer spaced review, Today's 12 and
  readiness by lecture. Home and Daily drill share the day's set. Review of Systems keeps its drill and review gaps.
  Added the About entry and rebuilt Ask Timmy's help and the bundles. The [engine task](vault/tasks/2026-11-22-boards-onto-the-engine.md)
  tracks enabling the settings in the Boards converter.

- **2026-12-10 (The dashboard: a "Coming soon" tab for boards, Claude Code)** — Sam, with no hub live after Review of Systems archived: "You can put and design a coming soon tab for boards to fill that space". `hubs.js` has a new `soon` list (id, title, note, when, desc, points as `[icon, text]`, foot); `widget/dash.js` draws each as a dashed tab after the live hubs' (alone when none is live) and `renderSoon()` draws its card in its own indigo: a drawing of a tooth being built (a crane lowering a checked question card, scaffolding, a "COMING SOON" sign; `SOON_ART`, with the tooth on the tab's emblem), the note and "INBDE · about August 2028", the title, a line, four tiles of what's coming and "It opens right here when it's ready". No link in. It hides itself once a hub with its id is live; the launch PR takes the entry out (inbox). Styles `.dx-soon*` in `widget/dash.css`; bundles rebuilt. `tools/ci/smoke.js` and `tools/release/matrix.js` walk the tab (and their dashboard checks now follow the live hubs: none today). About page: "Coming soon" under Your hubs; Ask Timmy's site help rebuilt.
- **2026-12-10 (Lessons refresh after Mock 2: the Review of Systems retrospective, its recap, archived with its page kept, Claude Code)** — Sam, the afternoon of Mock 2: "no need to fix anything in review of systems, but still look at everything in case theres anything to learn. the class is over so you can take the hub down", then "Archive now, page later" (its page is the last engine hub on `main`, and the engine's page tests run on it). **Review of Systems archived**: `archiveOn` 4 pm on 2026-12-10 in `hubs.js` (its Mock 2 check-in keeps going), the Cram Session video and its Study guide out (`video` out of `hubs/review-of-systems/content/core.json`, `content/cram.json` deleted; the audio site drops the video's files two weeks later by itself), `sw.js` `sh-v89` with no hub in `HUBS` or `NO_ARCADE`, Ask Timmy's two mock-day pg_cron jobs removed through the connector (`timmy_config.enabled` true; a note in `supabase/schema.sql`), the About page's Cram Session entry rewritten (it came off; no hub has one now) and Ask Timmy's site help rebuilt. **The page and content stay** until the boards hub reaches `main` (the inbox; the boards hub note). No question changed (this PR carries #615's two why lines from 12-04, which never merged). Its recap went on the dashboard (featured: `f1-adaptive-24`). `LESSONS.md`: the hub's retrospective (80 people, 324 h, 77% of it for Mock 1; first tries 62%, the lowest of any hub; the four systems courses 12% of first tries for 29% of the mock; for Mock 2 the Study guide took more time than the notes; the 200-question mock never finished; the Midnight Plaque stood both eves), Live signals and the game economy (median study day 475 crowns, the wallet test still "too fast"), and standing lessons on two-mock hubs, bank order in a many-course hub, statement items, lettered-figure questions and short mocks. BUG-210's stray row (a made-up visitor's first-visit badge from 12-06's boards preview) counted and removed after the merge by `tools/data-fixes/2026-12-10-preview-adopt-row.sql`; this branch's own quiet.js bug, numbered BUG-210 before `main` took that number, is BUG-211. Inbox: the mock jobs ticked; eleven Review of Systems calls dropped with the archiving; the page's take-down at the boards launch and the eve boss's size (Sam's call) added; BUG-207's retest moved to the next hub with a long mock; the price call read again.
- **2026-12-09 (The mock exam: any length, or from your filters; idea board #12, Claude Code)** — Sam: "implement the idea on the idea board for the review of systems mock exams". The idea (#12, from a Mock 1 check-in that afternoon): "Could we get practice tests with fewer questions. I'd love to take a test with 20 questions or 50, or whatever I'd like. Or, a mode that turns off immediate feedback on practice questions." The mock's start (`#questions/mock`, `mockIntro()` in `widget/hub-bank.js`) now asks **How many** (20, 50, 100, the whole mock or any number from 10; `STATE.ui.mockN`) and **Which questions** (every course or lecture the way the exam spreads them, or **What the filters pick**: the bank's panel above it, which works as the bank's there until a mock starts; `STATE.ui.mockFrom`). A mock is timed at the exam's own pace (`mock.limit` over its length: a minute a question on Review of Systems) and keeps its own clock (`STATE.mock.lim`); a shorter exam-style one keeps each blueprint key's share (`mockCounts()`), and a format mock (none live) each kind's. The results' By lecture and the results card list only the lectures it asked. In the bank, **Test me on these** beside "Showing n of N questions" opens the start on the filters: the no-feedback mode. Review of Systems' mock blurb rewritten. The full mock is what it was (the default). No server change: any length pays the +50 from 10 answers, and Mock Ace and Perfect Mock still need 20+ (Perfect Mock on a 20-question mock is a call for Sam, in the inbox). New feature events `mock:len=`, `mock:from=filters`, `bank:test`. About page entry; Ask Timmy's site help rebuilt. Checked on the preview's made-up data on a phone and a laptop: a 20-question mock drew from all 14 courses with a 20-minute clock, a 50-question Radiology-only one from the filters, the full one 200 in 200 minutes. After the merge, idea #12 is marked Shipped on the admin page (the inbox).

This list is intentionally short — it's an orientation aid, not a full
changelog (that's the Supabase `changelog` table / dashboard "What's New"
box) or a per-hub history (that's each hub's own manifest doc, kept in its
Claude Project).

## Why this file exists

Sam runs one Claude Project per hub plus a separate "hub index" Project for
cross-hub/UI work. A change made in the index Project (e.g. adding the Active
Recall tab and the shared widget) can silently collide with a change made the
same week in a single hub's own Project (e.g. mining a new lecture transcript
into Hepatobiliary), because neither session has any way to know the other
ran. There's no mechanism to make Claude Projects "talk to each other" — the
fix is procedural: treat this repo as the single source of truth, always
re-pull before you push, and put anything cross-hub here or in `widget/`
instead of copy-pasted into individual hubs.

Since 2026-11-03 the same fix covers knowledge, not just code: rules, decisions, hub notes and tasks live in
`vault/` as linked notes any agent can read and write back to (`vault/rules/repo-is-the-vault.md`).
