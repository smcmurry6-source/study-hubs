# Lore, callbacks and detail

Sam, 2026-12-23: "wanting to emphasize lots of lore and interesting storytelling, and callbacks and all that kind of stuff, so that it's
just really interesting and engaging, regardless of the actual studying. Just the storytelling and art and attention to detail. Like I
said, the GTA 6 of INBDE study review."

[WORLD.md](WORLD.md) has the regions, the cast and the plot, and [OUTLINE.md](OUTLINE.md) has all of it in order, with the brief that builds each part. This is what makes them worth caring about: a past, clues that pay off, and a town
that remembers you. **It gives the whole story away.** The history and threads are the agent's proposals from that line; Sam can change any.

## The bar

- **It has to work without the studying.** Someone who will never take the INBDE, handed only the script, should want to know what happens next.
- **Found, not told.** The limits stay: story scenes under 110 words, never over 45 seconds between you and a question. More lore means more to
  *notice*, by day and at the edges, never longer talks. All of it can be missed, and none of it is needed to win.
- **Everything planted pays off,** and everything that pays off was planted. Nothing is mysterious for its own sake.
- **Specific beats grand.** "Eleven a day, down from twenty. It's all in the logbook" is the standard: a small true thing, a joke, a little hurt.
- **Funny first,** then it gets you. No lore dumps, no chosen one, no villain.

## What happened in Crown Harbor

| When | What |
|---|---|
| Long ago | Ferrymen found the harbor by its cliffs, white and square like teeth. Every founding story disagrees about who bit whom |
| 51 years ago | Abe Linwood, just graduated, opens the practice with one chair. A tinker leaves a headlamp in payment. That night Linwood finds out what it does |
| The first year | Deep in a patient's mouth Linwood meets a small, sugary, very lonely germ, and names it Sweet. They go down together for forty years. Linwood hums it a tune of five notes so it can find the way back in the dark. Once they had a very small fair of their own, with both names on the poster: it's the older poster under the Night Fair's |
| 11 years ago, winter | Linwood tells **Maggie**, Dot's mother and the baker before her, that her sore tooth can wait. It couldn't. She is in the hospital for weeks, and gets better. Linwood never forgives himself. One last night, one goodbye, and the door is locked |
| That spring | Maggie writes to Linwood. The letter goes through the slot of a locked building, and lies there |
| Since | The town takes Juno's ferry to a dentist on the mainland, or doesn't go. The roof goes. Linwood is up in his attic, across the street, with the curtains shut. Rosa leaves soup on the step and tells nobody |
| This year | Sweet, waiting all this time, has built a fair so bright that someone would have to come |

## The threads

Each is planted early, seen again, and paid off. The brief that builds a stop places its part.

| Thread | Planted | Seen again | Pays off |
|---|---|---|---|
| **The unopened letter** | In the wreck, a drift of old mail behind the door. One envelope smells of bread. Rosa puts it in her drawer: "That one isn't ours to open" | Dot asks if any old post ever turned up, and changes the subject | Before the finale Timmy brings it to Linwood, who takes it at the door, shuts it, and reads it alone. It is eleven years old and four lines long: she is fine, she isn't angry, his seat by the oven is still his, come and eat something |
| **The five notes** | The first five of the title theme | Juno whistles them. Gus's clock chimes four. Quill picks up a calliope playing them backward at 3 am | They were Sweet's way home. Played the right way around, they get the Ringmaster to take off the mask |
| **The candy wrappers** | Striped candy on the doorsteps. One wrapper hidden in each region has a word inside | The almanac lines them up as you find them, in any order | All eight: *come and see me I kept your seat*. The same words Maggie used, by accident. Two lonely people wrote to the same man |
| **Two sets of initials** | A.L. scratched in the headlamp's band | Down below, A.L. on his notes, and always a tiny S. beside it. Quill has theories, all wrong | S. is Sweet. After the ending there is room on the band for a T. |
| **The stopped clock** | The waiting-room clock says ten past four. (It's over the fireplace, stopped, from the first day.) Gus fixes every clock in town and can't fix this one | He tries a new idea each act, each sillier. It's the only one that has ever beaten him | Nothing was wrong with it. Linwood stopped it by hand that day. He starts it again |
| **Where Mason goes** | Every evening the cat leaves by the same window | Fur on the soup bowl. A lit attic window across the street, on some nights only. A bell on the wind | The cat was Linwood's, and has been looking in on him all along. Mason walks Timmy to the door. **Linwood called the cat Floss:** Mason is Timmy's name (the opening). The crates in Gumwood say so already ("FLOSS ... in pencil: not the cat"), and nobody points at it or says the old name before Linwood does, in DP-18 |
| **Marlo's logbook** | "Weather, poor. Keeper, trying." | The count goes up, slips back and goes up again, all game long | On the last night the entry is about you, and the lighthouse blinks five times |

## The town remembers

Callbacks are the difference between a town and a menu. The game keeps small facts about what you did, and people bring them up later.

- **What it remembers:** choices in encounters, who you befriended, what you lost to and then beat, your longest climb, what you put where, who
  you treated first, how long you were away, what season it was.
- **Who brings it up:** regulars and staff by day, germs who have heard of you, former patients' letters, Quill's late show, and **The Harbor
  Molar**, a one-page newspaper on the waiting-room table with a headline about last night and small ads that tell little stories of their own.
- **How often:** about one real callback a visit. Never the same line twice until all that fit have been used. Nothing said about a miss is
  ever a tease, and nobody mentions a question or your score.
- **How many:** 200 lines at launch, 60 of them for things you did more than a week ago. Those land hardest.
- **How:** `data/callbacks.js`, one entry a line: who says it, what has to be true, the words. Conditions read the save's own counts, so most
  need nothing new; a remembered choice is one short key in `best` ([TECH.md](TECH.md)). A test proves each line can come up, and that nobody
  mentions something that hasn't happened.

**Running jokes,** eight at most, so they stay jokes. Each moves on every time it's seen:

1. Germs keep turning up with things people lost. It began with Marlo's toothbrush.
2. The two papillae have been arguing since Tuesday. They are in every region. In the last one they agree, and are horrified.
3. The germ with a résumé applies everywhere you go. After the ending, Rosa hires it.
4. The locked box wants a password. It has never been told what the password is.
5. Quill gives away the ending of everything, and is wrong about the only one that matters.
6. Things come off in Timmy's hand, beginning with the front door.
7. Pip is deciding between dentist and shark, with arguments for both.
8. The tooth fairy is always on her break.

## Things to notice

- **Tap anything.** Every room has at least five things that answer a tap with a line, a sound or a small movement, and a few change with the season
  or the story. No reward and no counter: the reward is that somebody thought of it.
- **Each region has a legend** the locals tell wrong, and something in its background that is the truth of it. Gumwood: the lantern nobody lights.
  Enamel Heights: the miner who never came up. The Canals: a gondola with no gondolier. Bridgeworks: the crown made for someone too big.
  Papilla Meadows: the mushroom that hums. Echo Caverns: an echo that answers before you speak. The Red Line: the stop left off the map. The Night
  Fair: the seat that is always saved. Several are Sweet, or Linwood. None of them says so.
- **Living signs:** shop windows, posters, the ferry timetable, the notice board and book spines are all real words, worth reading, and they
  keep up with the story.
- **Two things a night deeper than most look.** Past Depth 6, small wordless scenes from the forty years Linwood and Sweet went down together.

## The art tells it too

- ~~One postcard a region~~: built, then taken out (Sam, 2027-01-02: "take out the white border one"). Between two stops there is only the walk.
- **One staged moment at the end of each region's story,** with the real characters, light and camera moving, not two faces and a box of text. It is
  made of the region's own art, so it costs no new sheet: Gumwood already uses 685 KB of the 700 a region may.
- **People have business.** Marlo counts on his fingers, Dot dusts flour off everything, Gus winds whatever he's holding. Nobody just stands.
- **Things keep their marks:** the patch in the roof stays a different color, the chair keeps its tape until you replace it, the diploma hangs where
  you put it in every scene after.

## What each brief does with this

Before its PR, a brief that builds a place or a person lists in BUILD.md, in a line or two: which threads it placed, its ten small details, its
and callbacks. A region without them isn't finished. **DP-09b** writes the outline and builds the memory, and gives Gumwood, already built, its
share. (The postcard was part of it until 2027-01-02.) DP-10b plants the letter, the initials, the clock and the cat. **DP-18** pays everything off, and its reader checks two more things: that every
thread closes, and that they wanted to go on reading.

## As built (DP-09b, 2026-12-24)

- **What's remembered** is a short key in the save's `best`, whose number is the day it first happened, counted down so that the earlier day wins when two devices meet (`rules/memory.js`, whose top lists the keys). `facts()` in
  `rules/talk.js` turns the save and the sky into a set of words: `beat:calculus`, `old:beat:calculus` (a week ago or more), `climb:5`, `gave:plant`, `away`.
- **To add a callback:** a line in `data/callbacks.js`, `[who, what has to be true, the words]`. If nothing knows the thing yet, note it where it happens (`rules/memory.js`; for a trade, `keep` on its scene in `data/scenes.js`).
  `tools/ci/game-story.test.js` needs to know how the thing comes about (`HOW`), then plays the line into being.
- **When it's said:** the first person you tap (or who stops for a talk) each visit, if they have something; one small germ a night, as a fight begins; and in print. Older things first, and nothing twice until all of it has been said.
- **The Harbor Molar** lies on the waiting room's low table (tap it, or "Read The Harbor Molar" under the sofa's list). A new issue after every night and every day; opened again, it's the same one. Six stories run in its small ads, a
  part every third night. Words: `data/molar.js`; an issue: `rules/molar.js`.
- **Things to notice** are buttons nobody can see over the picture, on a night's quiet stops (`data/notice.js`, places in the burrow's own units). Look at them with `node tools/pocket/look.js <dir> story`, which marks each one.
- **In the practice** (DP-10b), `practice` in the same file has five for each of the two first rooms, by tap or by key. The other twelve rooms have none yet.
- **The wrapper** is `WRAPS` in `ui/notice.js`, one a region: a word, a place, and when. `postcard()` in `world/burrow.js` is still there for the tools that photograph a region (`tools/pocket/bake/card.js`, `trip.js`); the game never calls it.
- All these words are fetched (`game/talk.json`), and what prints them is a second script (`game/more.js`). If either doesn't come, the game goes on without it.
- **The staged ending** (DP-10d) is a film, one a region (Gumwood's in `world/ending.js`, the others in `world/<id>-film.js`, in the region's own script); how to make one is "A staged ending" in [ART_AND_SOUND.md](ART_AND_SOUND.md). Gumwood's has the letter going into Rosa's drawer and Mason's fur on the soup bowl.
