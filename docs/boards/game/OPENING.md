# The opening: how a new game begins

Sam, 2026-12-23: "I want to be sure that once its built, the game will begin at the practice and have a little intro and tutorial.
I want a whole cool thing to start it out and maybe an opening cutscene where timmy graduates dental school and goes to open his
own practice. I want this to feel like a whole game, not just some mini game you click into."

Built in **DP-10b** ([BUILD.md](BUILD.md)), once the practice, days and people it shows exist. The order for a new player is:
**title, cutscene, the practice, a short tutorial there, the first night.** Never straight into a fight.

## The title

The camera tours all eight arenas behind the title, starting in Gumwood. A molar with a gold crown sits above the title. The camera moves automatically without a scene selector. Reduced motion and data saver start paused. New players see **New game** and returning players see **Continue** first. Sound defaults on at the first gesture. The speaker button remembers mute across visits.

## The cutscene

About 70 seconds in five scenes, in the game's own pixel art and lighting, with camera moves, played by the real characters.
At most 110 words in all; each line waits for a tap, or moves on by itself for someone who only watches.

| | Scene | What happens |
|---|---|---|
| 1 | **Graduation** | A warm hall, caps, a crowd. Timmy's name is called. He crosses the stage, trips on his gown, gets the diploma. Caps go up |
| 2 | **The letter** | The hall empties. Everyone else is off to a job. In Timmy's mail is a letter from a town he has never heard of, signed by all of it, with a key taped inside: Crown Harbor's only dentist locked the door one winter, and the whole town has toothache |
| 3 | **The way there** | Night ferry, a lighthouse, whatever the season brings: snow, rain, stars or fog. Timmy at the rail with one suitcase and the diploma under his arm. The title melody grows |
| 4 | **The door** | The street from the title, and the place is a wreck. Planks over the windows, the sign hanging by one chain, slates gone. The key sticks, then turns, and the handle comes off in his hand. Inside: cobwebs, a hole in the roof with the sky in it, fallen plaster, one broken chair, a clock stopped at ten past four, a drift of old mail behind the door, a cat who was clearly here first. **Timmy names the cat Mason** (Sam, 2026-12-25; DP-16c) |
| 5 | **The headlamp** | It hangs on its hook, an old A.L. scratched in the band. It flickers once, by itself. Timmy tips his savings jar out on the desk and counts: $500, all he has. He looks up at the hole in the roof. The camera pulls back, and it's yours |

- The mail, the clock, the cat and the A.L. are clues the story pays off much later ([LORE.md](LORE.md)). Nobody points at them.
- It gives away nothing of Linwood's story beyond what [WORLD.md](WORLD.md) says at the start. The finale answers it: the same
  street, the same melody, every window lit.
- **Skip** is always on screen, one tap, and lands at scene 5's last picture. It can be watched again from the almanac.
- With motion reduced: five still pictures and the same words. A screen reader gets the words and a line for each picture.

- **Scenes 3 to 5 are in today's real season** ([CLINIC.md](CLINIC.md)), so the town you arrive in is the one you then play in. Scenes 1 and 2 are indoors.

## A wreck, and every last dollar

Sam, 2026-12-23: "when Timmy first gets to the practice, it's like completely run down and dilapidated [...] boarded up, cobwebs falling
down, and you have to use like every last penny that he has to get it back up and functioning [...] he's starting out from nothing."

- **You do the repairs.** Each is one tap or drag, in any order, and the building changes as you watch: planks come off and light falls in,
  webs come down in a puff of dust, slates go on and the drip stops. The jar empties a little each time, with a sound you can hear getting hollow.

  | Repair | Cost |
  |---|---|
  | Patch the roof | $150 |
  | Take the planks down and fix the glass | $80 |
  | Clear the cobwebs and plaster | $20 |
  | Get the power and water back on | $100 |
  | One secondhand chair | $150 |

- **It comes to exactly $500.** The last coin pays for the last repair, whichever that is, and the jar stands empty on the desk. Nothing can be
  bought wrong, and nobody can get stuck: the prices are fixed and there is nothing else to spend on. Then the first patient walks in.
- **It works, and that is all.** The chair is patched with tape, buckets wait in the corners, and the rest is only lawn
  with wildflowers on it ([CLINIC.md](CLINIC.md), "Rooms"): the wreck is these two rooms and nothing else (Sam, 2026-12-23). Everything good about the place later is something you earned.
- **The jar stays** as a keepsake that can't be sold. The finale's lit street is this same view.
- It is worn out, not frightening, and it's funny about it. Timmy is tired and hopeful, never pitied.
- **The $500 is part of the scene, not of the save's money**, which starts at $0 as it does now. So starting over, or a second device, can't make or lose any.

## The tutorial: your first day

Played in the practice, about four minutes, by doing. One thing is lit at a time and one sentence says why. No pages of help, and
nothing to read twice. It teaches only what the first night needs; the first ten nights teach the rest, one idea each ([RULES.md](RULES.md)).

1. **Fix the place up,** with every dollar Timmy has (above). The lights come on and the room wakes up (moving around, tapping things, spending).
2. **Hang the diploma** wherever you like, over a crack if you want. It is the first thing you place, and it stays yours (decorating).
3. **Turn the sign to Open.** Rosa is at the desk by the time you turn around, with her own broom: she never left.
4. **Marlo comes in** with a sore jaw. One question in the chair, in the hub's own card: answer, "I'm sure", the why. Right or wrong, Marlo puts the first
   dollars in the empty jar.
5. **It is evening.** The answer isn't on the surface. The headlamp is glowing on its hook. Tap it.
6. **The first night**: Gumwood, one small germ, energy and instruments explained as they are first used. Win or lose, you are paid.
7. **Home.** Your pay buys the first thing for the practice, and the three choices of every day are there from now on ([CLINIC.md](CLINIC.md)).

It can be stopped at any step and picks up at the same one, on any device. "I know how this works" skips to the evening, with the repairs done and the jar empty. The tutorial's
questions are real ones, recorded like any other.

## Everyone after that

- **A returning player always lands in the practice**, never in a fight or a menu, with a night in progress offered first.
- A save from before the opening existed isn't sent through it: the title offers "Watch the opening". New game asks before replacing a
  save, and never touches the answers, which are the hub's. Two devices' saves are put together (`save.js`), so a new game has to
  be marked as newer, or the old one comes back from the other device.
- **It feels like a game from the first tap in the hub, too:** the way in is a large, moving picture of the practice with its name
  on Home, not a tile in a list of small games. It opens to the full screen with a short fade, and Back leaves the same way.

## Limits

- At most 400 KB of new pictures, downloaded only by someone who watches it. The wreck is drawn over the practice in layers (planks, webs, holes, rubble),
  each coming off by itself; those are the practice's pictures, not the opening's. The music is the main theme arranged to the five scenes.
- Tap New game to the practice: under 5 seconds on a mid-range phone if skipped. To the first question: under 4 minutes if watched, and
  under 90 seconds with the cutscene skipped, repairs included.
- No graduation details from any real school, and nobody real in the crowd.

## As built (DP-10b, 2026-12-24)

- **Where it is.** `ui/opening.js` (the title, the film's words, the first day), `world/film.js` (its pictures, camera and cues), `data/opening.js` (the words, a beat to a line) and `data/firstday.js` (each step, the repairs). Together they are `open.js`,
  the game's third script. `main.js` asks `intro.at(phase)` before every change of phase, and the opening takes it from there or doesn't.
- **Where somebody is** is one number in the save, `best.open`, that only grows, so two devices agree: the top of `ui/opening.js` lists it. The film is picked up at the start of the scene, the first day at the same step, repairs included.
- **The film** is 19 beats in five scenes: 83 words, 75 seconds untouched, which is all the test allows: a new beat needs its time from an old one. Each beat has a still for reduced motion and is read out for a screen reader. Skip shows the last picture first. If its pictures can't be fetched it's passed over.
- **The $500 isn't the save's.** The jar is worked out from which repairs are done; Marlo's visit pays the first real dollars: $85 if right, $20 if not.
- **Marlo's question** is one of three easy ones about a sore lower tooth (`ASKS`), recorded like any other; after those, any short easy one in Gumwood's units.
- **Marlo stays in the chair** (2026-12-30; Sam: "You get the headlamp to go down in marlos pocket after he leaves. That doesnt make sense"). He pays for the look, and it still hurts; "The answer is further down" is said about the man who's lying there, and the headlamp goes on over him. Any night you go down for somebody known by
  name, they are in the chair as you leave, and a night left half done has them in it still (`floor()` in `day.js`, `seat()` in `world/clinic.js`). `game-play.js --only opening` checks who's in the chair at the headlamp.
- **"I know how this works"** is under every step to the evening. "Look around first" at the headlamp goes to the practice. The three choices of a day are explained after the first night, even if the game was closed in it.
- **New game over an old practice** asks first, marks the new save as newer (`born`), and leaves every answer. An older practice goes home, and can watch the opening from the title or the almanac's Stories page.
- **Measured** at 390 px on a CPU slowed four times and 8 Mbps, by script: New game to the practice, skipped, 2.5 seconds (limit 5); to the first question, skipped, 73 seconds (limit 90), and watched, 144 (limit 240); new pictures, 136 KB (limit 400). The title itself is there
  about 4 seconds after a cold start. Not tried on a real phone.
- **After Sam watched it** (2026-12-24, four things that looked wrong, all fixed). Keep them so: a walk's picture is picked by how far somebody has gone (`walks()`, `STEP`), so feet don't slide, and the shadow is painted right under
  the feet and stays on the floor in a jump (`shade()`; the engine's own, worked out from depth, fell in front of him). A wide drawing is never tipped: by a degree it slips a row at a time, which reads as a line running along it. The
  strip of sea ends in wave tops, in front of the hull, so no straight edge shows through it. In the gown his hands are bare; the mittens belong to the scarf.
- **The music** is the main theme arranged to the scenes (DP-10c): the hall, one piano for the mail, the ferry, the door, the desk, each cut in with the picture (`HEARD` in `ui/opening.js`). It comes to rest on "Well. It's mine.", exactly 12 seconds after the scene at the desk begins, so **take no time from that scene's first three beats** (DP-16c took it from the ferry's last and the cat's).
- **DP-20:** the first chair has a strip of silver tape, with a pail in each corner of the operatory by the shelves and plant. The remodel takes them away. "Power and water" changes little to look at by day. The large moving picture on Home is DP-22's.
- **To look at it:** `node tools/pocket/look.js <dir> opening`, with `--beats 13,14 --moments 6` for some of it and `--still` for reduced motion; `node tools/pocket/reel.js <out.mp4> --region opening --beats 12-18` records it with its sound. Its test: `game-play.js --only opening`, which closes and reopens the page at every step.

## The guide (2027-01-01)

Sam: "we need to make a like tooltips and tutorial like kind of stuff for all of the for Crown Harbor ... something that explains you know, how to do combat and all that kind of stuff ... there's
probably more parts of the game that aren't really explained as you unlock them."

- **Tips** (`data/guide.js` `TIPS`, drawn by `ui/coach.js`): a card with Timmy on it and a ring around the real thing, the first time that thing is on the screen. One at a time, one a visit to a screen and one a turn in a fight, in one to three steps,
  never timed. It is a modal dialog, so nothing under it can be played by mistake; Enter goes on, Escape or Skip closes it, and a click on the lit thing goes on too. It waits until the sheet has settled and nobody is talking.
- **The first fight** is taught on itself: the question and the germ's next move; how sure you are, once an answer is picked; energy, instruments and End turn with the first hand; health and the gear on the second turn. Then each
  word (Tartar, Block, Charged, Exposed and the rest) the first time it's on somebody.
- **`until`** keeps the basics from anyone with that many nights behind them. **`lesson`** ties a tip to a line of `data/lessons.js`: `lesson()` in `main.js` hands it over, so the line isn't on the sheet as well. **`calm`** ones, by day,
  come one a night.
- **Seen** is a bit in the save, `met.tip`, by the tip's place in the list: **a new tip goes at the end, and none is moved or taken out** (`game-data.test.js`). On or off is the Tips switch in Settings, in the save (`save.tips`), so it follows somebody to their other devices. "Show me the tips again", under it, is this device's (`boards-pocket-tips-again`), and `boards-pocket-tips` at `0` turns them off on one device whatever the save says (the tests' way).
- **Labels** (`HELP`): what a chip, a health bar, energy, a germ's move or a small button is, on hover, with the keyboard, or by holding it on a phone; a card says what the special words on it mean. A held card isn't played.
- **The guide itself** (`TOPICS`) is Settings' How to play page (`tips.book()`): how everything works, in five parts. What hasn't been found yet is only counted, never named.
- **Anything new in the game gets a tip** at the end of `TIPS`, and a page in `TOPICS`, in the same change. Short, kind, "click" or "pick" (never "tap"), and nothing that says an answer.
- **To look at it:** `node tools/ci/game-play.js --only tips --region fight --size 390 --shots <dir>` (or `down`, `home`): a picture of every one. Every other test sets `boards-pocket-tips` to `0`.
