# The night: rules of play

The shape of the rules is the decision; the numbers are tuned with the simulator (`node tools/pocket/sim.js`) against the targets at
the end. The numbers here are the ones in `src/boards/pocket/data/` since DP-02 (2026-12-23). That folder is their home: change them there.

## A turn

1. **A question.** Pick an answer, then lock it in with **I'm sure** or **Not sure**.

   | | Right | Wrong |
   |---|---|---|
   | **I'm sure** | 3 energy, heal 8, **Charged** | 1 energy, **Exposed** |
   | **Not sure** | 3 energy, heal 1 | 1 energy |

   Each right answer in a row adds 1 to every hit, up to 4. A miss starts the run again. After the verdict you see the
   explanation, then continue when you're ready. No clock, ever.
2. **Your instruments.** Draw 5. Play what your energy allows. Unplayed ones are put back.
3. **Their move.** Every germ shows what it is about to do, before you answer. From the end of the seventh turn, every germ hits 2 harder
   each turn, so a long fight ends. Instruments you play come back once the bag is empty, never in the same turn.

A question you miss comes back later the same night, as a different question on the same concept when the bank has one. Get
it right for a **comeback**: 1 extra energy, and you're Charged.

## The eight words

The only special words in the game. Tapping one anywhere explains it.

| Word | What it does |
|---|---|
| **Block** | Stops that much damage this turn |
| **Tartar** | A germ's armor. It has to be broken first |
| **Charged** | Your next instrument with a number does double: damage, Block, Dose or healing |
| **Exposed** | The front germ's next attack does double |
| **Numb** | Its next attack does half. With a number, its next few |
| **Dose** | Damage at the end of each turn. Fades by 2. Half through tartar |
| **Loose** | It takes half again as much damage this turn |
| **Set** | This instrument stays on the field for the whole fight |

## A night

Six stops on one path, and you can see all of it before you start. There's nothing to choose on the way: the choices are what you take, trade, buy and play. (Until 2026-12-30 there were two or three ways to go at each fork. Sam: "Lets exchange the choose your own path for a super cool animated map that only has one path".)

There's always a tough germ on it, once those have been met, and the last quiet stop is always a camp. How the map looks: [ART_AND_SOUND.md](ART_AND_SOUND.md), "The map".

| Stop | What happens | Questions |
|---|---|---|
| **Germ** | A fight with one to three small germs. Pick 1 of 3 instruments after | 2 to 3 |
| **Tough germ** | A harder fight. Drops a charm | 3 to 4 |
| **Camp** | Heal 30%, **or** upgrade an instrument, **or** talk to your helper (a small gift) | 0 |
| **Peddler** | Sells instruments and charms, and takes one off your hands | 0 |
| **Encounter** | A short scene with a choice (40 at launch, five a region). Some ask a question | 0 to 1 |
| **Boss** | Each region's own | 5 to 6 |

A night is always 2 or 3 fights, 2 or 3 quiet stops, then the boss: about 16 questions, and 14 to 18 in about 62% of cleared boss nights at 70% right (it was the same with forks). The boss has a little
more health after a quick way down, and less after a long one. A region's first two nights each end with one of its two tough germs, grown to a boss's size. Timmy starts with 60 health and
carries it from stop to stop.

**The one money decision:** the peddler takes the money you earned *tonight*. Spend it on the run, or take it home. An instrument is $50, a
charm $120, a rare one $180, and taking one away $40.

**Losing** is Timmy getting sleepy and floating home. You keep everything your right answers earned, and see the one or two
facts most worth remembering. The next night on that patient starts with one free charm to choose.

## Instruments: five families, sixty in all

Each family is a way to play. Mixing two is where good builds come from. ★ is in the starting kit. Every instrument can be
upgraded once (about 40% stronger, or 1 cheaper). All 60 instruments have a study note in the bag and Almanac. Open “In the clinic” to read it and follow its sources. Both levels share the same note.

**Scaling.** Many cheap instruments in one turn. Breaks tartar.

| Name | Cost | Does |
|---|---|---|
| Scaler ★ | 1 | Deal 6. Double against tartar. |
| Curette | 1 | Deal 7. Draw 1. |
| Sickle | 1 | Deal 8. 6 more if you broke tartar this turn. |
| Ultrasonic | 2 | Deal 4 to every germ, three times. |
| Explorer | 0 | Look at your next 3 instruments. Take 1. |
| Perio probe | 0 | Make it Loose. |
| Root planing | 2 | Deal 6, then break all its tartar. Half of that as damage. |
| Gracey set | 1 | Add two free Curettes to your hand for this turn. |
| Air polisher | 1 | Deal damage: 3 for each instrument you’ve played this turn. |
| Quick hands | 1 | Set. Every third instrument each turn does 8 damage. |
| Hoe | 1 | Deal 6. Next turn, draw 1 more. |
| Debridement | 3 | Deal damage: 7 for each instrument in your hand. Then discard them. |

**Handpiece.** Many hits. Loves long runs of right answers.

| Name | Cost | Does |
|---|---|---|
| Handpiece ★ | 2 | Deal 3, five times. |
| Round bur | 1 | Deal 4, twice. |
| Diamond bur | 2 | Deal 18. Counts your run of right answers twice. |
| Finishing bur | 1 | Deal 2, three times. 1 more each time you play it tonight. |
| Water spray | 1 | Your next handpiece hits 2 more times. Draw 1. |
| High speed | 3 | Deal 4, seven times. |
| Hand file | 1 | Deal 7. 3 more each time you play it this fight. |
| Rotary files | 2 | Deal damage: 8, and 4 for each right answer in a row, up to 8. |
| Steady hand | 1 | Set. Your first handpiece each turn costs 1 less. |
| Implant motor | 3 | Deal 26. If it finishes a germ, 2 more health for good tonight. |
| Slow speed | 1 | Deal 3, twice. Charged doesn’t run out on this one. |
| Carbide | 2 | Deal 5, three times. Ignores tartar. |

**Medicine.** Slow, sure damage, and weaker attacks against you.

| Name | Cost | Does |
|---|---|---|
| Lidocaine ★ | 1 | Numb it. Its next attack does half. |
| Antibiotic ★ | 1 | Dose 6. From the third one in a fight, only 3. |
| Rinse | 1 | Dose 5 to every germ. |
| Articaine | 2 | Numb it for two turns. Draw 1. |
| Epinephrine | 1 | 2 more energy next turn. |
| Ibuprofen | 1 | Heal 6. Once a fight. |
| Loading dose | 2 | Dose 3, then double its Dose. |
| Topical gel | 0 | Dose 2. Draw 1. |
| Drip line | 1 | Set. Dose 2 at the start of each turn. |
| Second opinion | 1 | Deal 4. If it’s Numb, deal its Dose as well. |
| Nitrous | 2 | Numb every germ. You draw 1 less next turn. |
| Antifungal | 1 | Dose 5. Dose 10 if it has no tartar. |

**Prevention.** Block, and turning Block into something.

| Name | Cost | Does |
|---|---|---|
| Rubber dam ★ | 1 | Block 8. |
| Fluoride varnish | 1 | Block 6. Block you don’t use stays for one more turn. |
| Sealant | 2 | Set. Block 4 now, and 4 at the start of each turn. |
| Floss | 1 | Deal 4 to every germ. Block 4. |
| Mouthguard | 2 | Block 16. Draw 1. |
| Bite block | 1 | Block 6. What it blocks hits back. |
| Toothbrush | 0 | Block 3. Draw 1 if you have 3 right in a row. |
| Recall card | 1 | Block 6. Comes back to your hand next turn. |
| Strong enamel | 1 | Block 3. Then deal your Block. |
| Home care | 1 | Set. At the end of a turn, Block 2, and 3 more for each energy you didn’t spend. |
| Night guard | 2 | Block 11. The front germ’s next attack does half if it’s 14 or more. |
| Checkup | 1 | You’re no longer Exposed. Block 6. |

**Restoration.** Instruments that stay, and tricks with your hand.

| Name | Cost | Does |
|---|---|---|
| Mouth mirror ★ | 0 | Draw 2 instruments. |
| Curing light | 1 | Deal 9 straight through tartar. |
| Etch | 0 | Your next Set instrument is free. Draw 1. |
| Bond | 1 | Block 5. Your next attack does 6 more on every hit. |
| Composite | 1 | Set. 2 more damage on every hit. |
| Crown | 2 | Set. The first hit against you each turn does half. |
| Bridge | 2 | Play your last instrument again. Not a Set one. It can't be the first. |
| Veneer | 1 | Copy an instrument in your hand for this turn. The copy is free. |
| Matrix band | 1 | Block 5. Keep up to 2 instruments for next turn. |
| Full rehab | 3 | Set. 1 more energy each turn. |
| Impression | 1 | Choose 1 of 3 instruments from any family for this fight. It’s free this turn. |
| Post and core | 2 | Set. When a Set instrument lands, this one too, deal 8 to every germ. |

**How they arrive.** Twenty-five are there from the first night. The rest are found one or two at a time by clearing regions,
meeting staff and filling the almanac, so there is something new to try for the first forty nights or so. *As built (DP-10a): 23 come one for each night cleared (`FOUND` in
`data/lessons.js`), and the other twelve from milestones (`data/milestones.js`).*

## Charms: forty

A charm changes a rule for the night. You find two to four a night. Common ones are small; rare ones shape a build.

| Common (24) | |
|---|---|
| Loupes: Charged hits do 2.5 times damage, not double. | Cotton rolls: Start each fight with Block 6. |
| Razor floss: Every instrument you play also does 2. | Coffee thermos: 1 more energy on the first turn of each fight. |
| Bib clip: Block 3 whenever you play a Scaling instrument. | Lucky molar: Heal 1 more for each right answer. |
| Spare bur: Handpieces hit once more on the first turn of a fight. | Sticky note: Keep 1 instrument each turn. |
| Pocket mirror: Draw 1 more on your first turn. | Tongue depressor: Small germs start Loose. |
| Tiny scale: Dose starts 2 higher. | Old textbook: A comeback gives 2 more energy, not 1. |
| Name tag: The peddler charges 20% less. | Warm mittens: Camps heal 45%. |
| Kazoo: Right answers do 2 damage. | Appointment card: See its next two moves. |
| Paper crown: 1 more damage on every hit while you’re at full health. | Tin lunchbox: Heal 6 after a tough germ. |
| Bent probe: Breaking tartar draws 1. | Glow stars: Charged lasts until you use it. |
| Gum wrapper: Exposed hits do a quarter less. | Pocket change: 10% more money tonight. |
| Rubber duck: The first hit you take each fight is halved. | Sugar-free mints: Numb also makes it Loose. |

| Rare (16) | |
|---|---|
| Curing beam: Every third right answer in a row fires a beam for 20. | Second chair: The first instrument each turn plays twice, then is gone for the fight. Not a Set one, and not your last five. |
| Golden handpiece: Runs of right answers add up to 7, not 4. | Glass heart: Block doesn’t go away, but you have 50 health at most. |
| Bottomless tray: Draw 7 each turn. You can hold 10. | Resident’s pager: 5 energy when you’re right, none when you’re wrong. |
| Living filling: Each Set instrument also Blocks 2 each turn. | Slow poison: Dose fades by 1, not 2. |
| Mirror twin: Veneer’s copies stay for the fight. | Bone meal: Damage beyond a germ’s health hits the next one. |
| Perfect bite: With no Block, your attacks do half again as much. | Quiet drill: Your first handpiece each turn doesn’t use up Charged. |
| Ferryman’s coin: Once a night, stand up again at 10 health. | Two-sided coin: “Not sure” and right gives Block 5. |
| Collector: Your first attack each turn does 1 more on every hit for each charm you carry. | Night owl: The boss starts at 85% health, but shows no moves on turn one. |

## Kits: six ways to start

A kit is Timmy's outfit, a starting set of ten and one built-in charm. Colors and hats come from palette swaps and one small
drawn piece each, so they're cheap to make and easy to tell apart.

| Kit | Found | Plays like |
|---|---|---|
| **Student** | From the start | A little of everything. Built in: the first miss each fight still gives 2 energy |
| **Hygienist** | Clear Gumwood | Scaling. Built in: the third instrument each turn is free |
| **Prosthodontist** | Clear Bridgeworks | Restoration. Built in: start each fight with a random Set in hand, free on the first turn |
| **Pharmacist** | Clear The Red Line | Medicine. Built in: when a dosed germ falls, its Dose jumps to the next |
| **Surgeon** | Clear Echo Caverns | Handpiece. 55 health. Built in: "I'm sure" and right is Charged times 3 |
| **Guardian** | Clear The Night Fair | Prevention. Built in: half your leftover Block stays |

**As built** (DP-10, 2026-12-24): "Pack your bag" is on tonight's sheet from the second kit on. A kit is yours when its region's story is finished (`plan()` in `main.js`), so the hygienist's is the only one that can be had until Bridgeworks.
All six are drawn: a hat and a change of colors, in the fights, at the camp and on the sheets (`world/wear.js`; [ART_AND_SOUND.md](ART_AND_SOUND.md), "Hats and companions").

## Helpers

A small germ can be **befriended** rather than beaten: get it under a quarter health, then answer "I'm sure" and be right.
Bring one helper each night. It cheers from Timmy's shoulder and does one small thing. They grow at 3, 10 and 25 nights
together. The 24 are in [WORLD.md](WORLD.md).

**As built** (DP-10, 2026-12-24): a germ who makes friends is in the save (`friend:<id>`) and can come along from night 6, picked on tonight's sheet under "Who comes along?"; a second tap leaves it at home. It hops
beside Timmy with its name over him each time it helps, sits by the fire at camp and says a line there (`data/pals.js`), and is in the bag with what it does. Nights together are `with:<id>`: one for each night it
came, won or lost, and one for each night it slept in the Terrarium. The pay sheet says when it got better, and the choice says how many nights are left. Two of its four steps are often the same number: then nothing is announced.

## Moods: every replay is a little different

From the second visit to a region, tonight's mood is shown on the patient's card. Sixteen at launch.

Fog (moves hidden on turn one) · Payday (half again as much money, germs hit 15% harder) · Sugar rush (1 more energy,
germs hit a third harder) · Low tide (no peddler, two camps) · Full moon (tough germs everywhere, two charms each) · Tangled roots
(the long way round: one more fight, and one more camp) · Echo (the first instrument each fight that isn't Set plays twice) · Dry mouth (camps heal less, Block 4 at the
start of each fight) · Visitors (germs come in pairs, each smaller) · Spring cleaning (one free removal at each camp) ·
Lantern festival (every encounter pays) · Sleepy (first turn of each fight, germs do nothing at all, and nothing on them wears off) · Windy (hand of 6, one is lost
each turn) · Old friends (helpers do double) · Family night (one family of instruments is offered twice as often; the path and the bag say which) · Heavy
tartar (tartar everywhere, breaking it heals 3)

**As built** (DP-10, 2026-12-24): each mood has its own air down in the pocket (`world/weather.js`): fog, falling coins, sugar, a moon, rings, lanterns, leaves and so on, drawn over the scene and never over a question; still when motion is
reduced. Its name is on the map, its rule on tonight's sheet and in the bag. "Old friends" is only offered to someone who has a friend to bring.

## Depth: twelve steps harder

Clear a region's story to open Depths there. Each step adds one line and keeps those before it. Tracked for each kit.
A Depth pays 8% more money for each step. It never hides or delays a question.

**As built** (DP-10, 2026-12-24): "How deep?" on tonight's sheet, once Gumwood's story is done, starts at the usual depth or where you last went. You may go one step past the hardest you've cleared there with that kit (`depth:<region>:<kit>`).
The bag lists every line that's on.

1 Germs have 25% more health · 2 Tough germs hit a third harder · 3 Start with 15 less health · 4 One more fight on the path · 5
Bosses have a new move · 6 Camps heal 15% · 7 Germs start with 6 more tartar · 8 Exposed lasts two turns · 9 The peddler
charges a quarter more · 10 Bosses start angry · 11 A second tough germ on the path · 12 The boss brings a friend

## Money

One kind, earned only by answering.

| Earned | |
|---|---|
| A right answer, at night or in the clinic | $25 |
| Best run of 3 or more tonight | $10 for each |
| A stop cleared | $20 |
| The boss | $40; $100 with no peddler about (the first six nights, Low tide, the last night) |
| A case finished by day, with 60% or more right | $60 |
| Moods, Depths and rooms | up to about half again |

A usual night brings home $400 to $500 before moods, Depths and rooms, and two daytime cases about $250. What it buys is in [CLINIC.md](CLINIC.md). Game money
is separate from the site's XP and Shiny Gold Crowns, and neither buys the other. Progress, not money, earns pieces for Timmy's place ([REWARDS.md](REWARDS.md)). Answers in the game pay the site's usual
XP, and a finished night pays the usual once-a-day arcade bonus, so a night in the game is never worth less than the bank.

## How hard it is

Since 2027-01-01 (Sam: "if you have it on like super hard, you're going to end up seeing throughout the entire playthrough of the game way more questions than if you had it on easy"), a dial in Settings. It changes how
much health germs have (so how many questions they take), how hard they hit, and what answers pay, at night and by day. Nothing else: the story, what's for sale, its prices and the questions themselves are the same, and what
was won on one setting stays won on another. A night keeps the setting it began with. The weekly challenge is the same for everybody, whatever the dial says. Numbers: `mode` in `data/balance.js`; Normal has no line there, so it is
the game as it was balanced below. `node tools/pocket/sim.js --modes` plays them.

| 70% right, a story night | Cleared | Questions | Money |
|---|---|---|---|
| Easy | 91% | 11 to 12 | about $540 |
| Normal | 80% | 16 to 17 | about $440 |
| Hard | 72% | 23 | about $360 |
| Super hard | 53% | 30 to 31 | about $240 |

## The first ten nights

Nothing is explained before it is needed. Each night adds one idea, in one sentence, on the thing itself. Since 2027-01-01 the guide
says it, with a ring around the thing ([OPENING.md](OPENING.md), "The guide"); the one line on the sheet is what's left without it.

1 the fight (this is the prototype's) · 2 the path and picking an instrument · 3 camp, and the first room · 4 charms · 5 tough
germs · 6 befriending · 7 the peddler · 8 staff · 9 kits · 10 moods. After that, only new things to find.

## Targets for the simulator

A sensible but not perfect simulated player, 2,000 nights at each setting.

| Right answers | Clears a story night | Depth 6 | Depth 12 |
|---|---|---|---|
| 40% | 40 to 50% | under 15% | under 3% |
| 55% | 62 to 72% | 30 to 40% | 8 to 15% |
| 70% | 80 to 88% | 50 to 60% | 20 to 30% |
| 85% | 92% or more | 70 to 80% | 40 to 50% |

And, checked in CI on every rules change:

- **Honesty pays.** For every kit and charm, saying "I'm sure" only when you are is never worse than always or never saying it.
- **No dead ends.** Every family can win at Depth 0 with 60% right. No instrument is taken under 5% of the time offered.
- **No runaway.** No pair of charms wins more than 97% at Depth 6 with 70% right.
- **Length.** 14 to 18 questions in 90% of nights.
- **Knowledge beats cleverness.** Going from 55% to 70% right helps more than going from random to sensible play.

### Where they stand (DP-02, 2026-12-23)

4,000 nights each. CI holds them within 2.5 points, which is what chance can do to its 2,000.

| Right answers | A story night | Depth 6 | Depth 12 |
|---|---|---|---|
| 40% | 50.8% | 15.1% | 2.9% |
| 55% | 63.8% | 29.9% | 8.2% |
| 70% | 81.0% | 53.2% | 21.3% |
| 85% | 91.2% | 75.7% | 46.2% |

- **Met:** the table, to within a point. Honesty, for all six kits (at 45% right it wins by 8 to 17 points, at 70% by 1.6 to 8) and every
  charm. Each family alone clears 59 to 73%. The least-taken instrument is taken 16% of the time. The best pair of charms (Loupes and Ferryman's coin) wins 83%.
- **Not met: length.** The middle night is 16 questions at 70% right and 18 at 55%, but only 57% and 51% of cleared nights are 14 to 18; nearly
  all are 11 to 24. Getting to 90% would mean the boss quietly stretching or shrinking to fit: a much stronger push of that kind was tried
  and only reached 65%. A path always the same length would be less of a choice.
- **About even: knowledge and cleverness.** Going from 55% to 70% right adds 16 points. Playing instruments sensibly rather than at random adds
  14, and about 25 if the path and the picks were random as well. The first number is fixed by the table above.
- **The rooms** (DP-08b, 6,000 story nights at 60% right, 70.9% without any) add 8.1 points when every one is at level 1, as planned, 9.6 at level 2 and 15.7 at level 3, which is more: the
  whole of level 3 is about $106,500 of play away. At level 3 each alone adds: dental lab 3.4, hygiene bay, break room, surgery suite and garden 2.3, sterilization 1.3, kids' corner 0.8,
  pharmacy 0.7, x-ray room 0 (the made-up student doesn't plan ahead; a person can). The test holds the total under 16. Look at it again in DP-20.
  *2026-12-30: the break room gives 2, 4 and 6 more health instead of 1, 2 and 3, for $600, $1,200 and $2,100 instead of $800, $1,600 and $2,800, so that you can feel it. Alone it now adds 1.5, 2.2 and 3.4 points; all the rooms together 9.3, 12.4 and 18.7 on today's rules
  (6,000 nights; 16.5 in the test's own 2,000, whose limit is 16 and 2.5 of slack). There's no room left under that limit for another room to get stronger.*
- **The staff** (DP-09a, 6,000 story nights at 60% right, 69.9% with nobody): Kit 3.1, Rosa 3.0 (when the better of her two is picked), Theo and Wes 2.4, Amara 1.2, Ines 0.8. All six 11.3; every room finished 17.0 in the same run; both together 23.7,
  which makes a late practice win about 94% of story nights at 60% right. Depths are what's hard by then. The test holds the staff without Rosa under 13. Look at it again in DP-20.

## DP-20 on the finished game

Measured December 27, 2026. The old simulator registered only Gumwood, so other regions borrowed its encounters. Both columns below use all eight regions and the same seeds. The first column uses the original game settings.

**Keep the forks** (Sam took them out on 2026-12-30: "One path", below). At Depth 0, each question short of nine before the boss adds 9.5% to its starting health, up from 6%. Each extra question subtracts the same amount. The 75% floor and 150% ceiling stay. Depths keep 6% because they add fights. Nothing changes health during the fight. The tutorial and finale still have their own rules.

| Right | Story boss clears before → after | Clears with 14–18 questions before → after | Questions after, 5th / median / 95th percentile |
|---|---|---|---|
| 40% | 49.1% → 50.5% | 32.8% → 33.8% | 15 / 20 / 27 |
| 55% | 64.7% → 64.5% | 51.4% → 53.0% | 13 / 18 / 24 |
| 70% | 80.6% → 78.8% | 57.7% → 61.7% | 12 / 16 / 21 |
| 85% | 92.3% → 90.7% | 44.0% → 52.0% | 10 / 14 / 19 |

2,000 nights per row with the regular simulator. The trade is a tighter spread at 70% and 85% for slightly fewer wins, within the existing tolerance. **The 90% length goal is still unmet.** Let strong builds finish early.

**One path** (2026-12-30). With the forks gone, no number was changed. 2,000 nights a cell, on the same seeds before and after:

| Right | Story boss | Depth 6 | Depth 12 | 14–18 questions | Pay a night |
|---|---|---|---|---|---|
| 40% | 50.1% → 51.1% | 15.8% → 13.0% | 3.3% → 2.7% | 34% → 28% | $348 → $382 |
| 55% | 67.2% → 66.5% | 32.7% → 29.1% | 9.3% → 8.2% | 53% → 49% | $396 → $440 |
| 70% | 78.1% → 80.0% | 53.4% → 54.8% | 22.8% → 20.6% | 65% → 62% | $430 → $490 |
| 85% | 91.3% → 90.5% | 76.6% → 75.0% | 46.1% → 45.9% | 50% → 55% | $476 → $530 |

All of it is within the targets above. The last column is before the boss's prize changed (below). The rooms add what they did (level 1, 9.4 points before and after; 6,000 nights, which is also what the test plays now, since 2,000 strayed too far).

**What a night brings home was put back** (Sam, later on 2026-12-30: "Bring night pay back to what it was before"). It had gone up 11 to 13% on usual nights. Only 2 to 3% of that was earning more. The rest was spending less: the peddler is met as often as before (3 nights in 4), but with the camp always last he comes earlier, before there's much to spend ($71 a night, from $117). So the boss's prize is $40 instead of $100 on a night with a peddler (`PRIZE` in `rules/night.js`). It's paid last, so nothing else about a night changes. The first six nights, Low tide and the last night have no peddler, never went up, and keep the $100. Forks, then one path at $100, then now, 6,000 nights each:

| Right | Story boss | Depth 6 | Depth 12 |
|---|---|---|---|
| 55% | $395, $440, **$400** | $604, $636, **$609** | $687, $673, **$664** |
| 70% | $433, $489, **$440** | $716, $786, **$738** | $852, $876, **$852** |
| 85% | $476, $532, **$477** | $820, $916, **$848** | $1,054, $1,134, **$1,080** |

Every mood is within about 2% of what it was, but for Tangled roots: $480 from $402, for a night three questions longer.

**A second tough germ** (2026-12-30). Eight new ones, tuned until each is about as hard as the one it stands beside. 1,000 nights a cell: the story's bosses are cleared 50, 66, 80 and 91% of the time at 40, 55, 70 and 85% right (51, 67, 80 and 91 before), and Depth 6 13, 27, 52 and 75% (13, 29, 55 and 75).

**Keep the six staff jobs and the level 3 benefits.** The historical `--staff` benchmark at 60% right, 6,000 seeds per condition, starts at 70.3% before and 69.9% after. All six add 10.9 → 11.1 percentage points, level 3 rooms add 17.0 → 16.6 and both together add 23.3 → 23.0. This benchmark gives Rosa her pick of two moods and estimates the Surgery suite's carryover. The actual game offers moods only on replays. The rooms are still slightly above the original 16-point aim. A complete practice is intentionally forgiving at the usual depth. The price and time to build it, plus optional Depths, make that a reasonable reward. Keep the tests and their existing tolerances.

**Story nights without mood choices.** On the same 6,000 seeds at 60% right, `--staff --story` leaves out replay moods. The Surgery suite still uses the same carryover estimate.

| Story condition | Before | After |
|---|---:|---:|
| No staff or rooms | 70.3% | 69.9% |
| Six staff | +9.1 points | +9.7 points |
| All level 3 rooms | +17.0 points | +16.6 points |
| Both | +22.2 points | +22.0 points |

One result to follow with players in DP-21 is Ines on her own. Giving the scripted player a sixth instrument on the first turn went from −0.5 to −1.8 points. Check how people use that extra choice.

**Long play.** `node tools/pocket/sim.js --careers` plays 200 consecutive nights for each of 20 students. Five at each accuracy aim for Depth 0, 3, 6, 9 or 12 with different kits. They finish the acts in order, then rotate regions. They buy the least expensive eligible rooms and hires from actual night pay, keep the first available charm, take the first helper and use win unlocks. The model excludes daytime income, calendar bonuses and milestone claims. It simulates answers, not study time.

| Across 4,000 starts | Before | After |
|---|---:|---:|
| Clears | 3,124 | 3,136 |
| Clears in 14–18 questions | 1,300 (41.6%) | 1,333 (42.5%) |
| Questions on clears, 5th / median / 95th percentile | 10 / 16 / 25 | 10 / 16 / 25 |
| Players reaching the finale | 20 | 20 |
| Median night of finale | 30 | 30 |
| Median night with all six staff | 47 | 46 |
| Wins over the last 50 nights per player, pooled | 754 / 1,000 | 740 / 1,000 |

The careers mix tutorial, story, finale and Depth runs. The small change in wins is descriptive. They branch after a different result, so later nights can differ in more than boss health.
