# The opening: how a new game begins

Sam, 2026-12-23: "I want to be sure that once its built, the game will begin at the practice and have a little intro and tutorial.
I want a whole cool thing to start it out and maybe an opening cutscene where timmy graduates dental school and goes to open his
own practice. I want this to feel like a whole game, not just some mini game you click into."

Built in **DP-10b** ([BUILD.md](BUILD.md)), once the practice, days and people it shows exist. The order for a new player is:
**title, cutscene, the practice, a short tutorial there, the first night.** Never straight into a fight.

## The title

The whole screen, nothing of the hub showing. The practice from the street at dusk, in the season it really is: boarded windows, a sagging sign, the harbor
behind, the main theme starting on its five notes. The name, then **New game**. Someone with a save sees *their own* practice as they left it,
lit, with **Continue** first. "Play with sound" or "Play quietly" is asked here, before the cutscene, so the music is there for it.

## The cutscene

About 70 seconds in five scenes, in the game's own pixel art and lighting, with camera moves, played by the real characters.
At most 110 words in all; each line waits for a tap, or moves on by itself for someone who only watches.

| | Scene | What happens |
|---|---|---|
| 1 | **Graduation** | A warm hall, caps, a crowd. Timmy's name is called. He crosses the stage, trips on his gown, gets the diploma. Caps go up |
| 2 | **The letter** | The hall empties. Everyone else is off to a job. In Timmy's mail is a letter from a town he has never heard of, signed by all of it, with a key taped inside: Crown Harbor's only dentist locked the door one winter, and the whole town has toothache |
| 3 | **The way there** | Night ferry, a lighthouse, whatever the season brings: snow, rain, stars or fog. Timmy at the rail with one suitcase and the diploma under his arm. The title melody grows |
| 4 | **The door** | The street from the title, and the place is a wreck. Planks over the windows, the sign hanging by one chain, slates gone. The key sticks, then turns, and the handle comes off in his hand. Inside: cobwebs, a hole in the roof with the sky in it, fallen plaster, one broken chair, a clock stopped at ten past four, a drift of old mail behind the door, a cat who was clearly here first |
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
- **It works, and that is all.** The chair is patched with tape, buckets wait in the corners, and the rest of the lawn is only plots
  with a plus on a board ([CLINIC.md](CLINIC.md), "Rooms"): the wreck is these two rooms and nothing else (Sam, 2026-12-23). Everything good about the place later is something you earned.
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
