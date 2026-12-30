# The world: regions, germs, cast and story

## The idea underneath

Real mouths are never germ-free. Disease starts when the balance tips and a few kinds take over. That is modern dentistry,
and it is the whole story: **Timmy isn't wiping the germs out, he's putting things back in balance.** So germs are grumpy,
funny and lost, never evil. Many end up living in a glass terrarium in the waiting room.

**Tone:** warm, dry, a bit silly. Moomins and Studio Ghibli, not a hospital drama. Real disease is never the joke: no cancer
boss, no jokes about addiction, weight, disability or who gets sick. Names and faces are picked separately from conditions.

## Crown Harbor

A small harbor town, where the seasons are the real ones ([CLINIC.md](CLINIC.md)). Dr. Abe Linwood kept its only dental practice for forty years. One winter he locked the door,
left his headlamp on the hook, and stopped answering letters. The building has been falling down ever since. Now the whole town has toothache at once,
and Timmy has the keys. The headlamp is a little odd. Switch it on at night and you get very, very small.

## The eight regions

All 19 INBDE units have a home. Gumwood comes first; after it, the regions of an act can be played in any order, except Echo Caverns, which opens once the Bridgeworks and Papilla Meadows are well (2026-12-30): its three nights talk about the notes found in those, and the one down there is the last of them. A region leans toward its units; it never locks a question away ([LEARNING.md](LEARNING.md)).

| # | Region | Looks and sounds like | Units | Questions today |
|---|---|---|---|---|
| 1 | **Gumwood** | A lantern-lit village of tooth houses under mossy gums. Fiddle, kalimba, crickets | Periodontics, Infection control | 120 |
| 2 | **Enamel Heights** | Blue crystal peaks, aurora, an abandoned sugar mine. Glass bells, harp, wind | Operative | 84 |
| 3 | **The Canals** | A sunken city of winding waterways, gondolas, moonlight. Accordion, plucked bass, water | Endodontics, Anesthesia | 108 |
| 4 | **Bridgeworks** | A harbor of gold crowns, porcelain towers, wire cable cars, sparks. Clarinet, ticking percussion, brass | Prosthodontics, Orthodontics and occlusion | 132 |
| 5 | **Papilla Meadows** | Rolling pink meadows, giant mushrooms, fireflies, spores. Flute, marimba, frogs | Oral pathology, Microbiology | 147 |
| 6 | **Echo Caverns** | Bone cathedrals that glow like radiographs, bats, long echoes. Choir, bowed metal, deep drums | Radiology, Anatomy, Oral surgery | 168 |
| 7 | **The Red Line** | A night train through the bloodstream: Heart Central, Liver Junction, Kidney Falls. Upright bass, brushes, a heartbeat | Pharmacology, Medically complex, Physiology, Pathology | 240 |
| 8 | **The Night Fair** | A carnival on the edge of town that gives out free candy. Calliope, music box, crowd | Pediatrics, Professional practice, Public health | 204 |

Each region has three story nights (upper, middle, boss), six germs (three small, two tough, a boss), five encounters, its own light, weather, music and one
thing that only happens there:

| Region | Only here |
|---|---|
| Gumwood | Bleeding points glow on the path. Clear them and flowers grow there for good |
| Enamel Heights | Acid snow: Block melts by 2 at the end of a turn, except under a Sealant |
| The Canals | The path bends out of sight. One extra canal is hidden each night, with a prize in it |
| Bridgeworks | Cable cars: once a night, ride over the next stop to the one after. What you rode over comes after that |
| Papilla Meadows | Things grow: a mushroom on the field does something new every third turn |
| Echo Caverns | It is dark. Each right answer in a row lights more of the room, and more of what a germ will do |
| The Red Line | The train keeps moving: every third turn a station gives both sides something |
| The Night Fair | Stalls: small wagers with the odds printed on them. The maths is real biostatistics |

## The germs

Every germ asks your build a question of its own. Moves are drawn from its real habits, so meeting it is a memory aid.
Small ones can be befriended. "Helps" is what a helper does on your shoulder.
A region has two tough germs since 2026-12-30 (Sam: "so you dont just get that one over and over"): one ends the first story night, the other the second (`ends` in `data/patients.js`), and on the way down they take turns (`tough()` in `rules/night.js`).

**1. Gumwood**

| Germ | What it does | Helps |
|---|---|---|
| **Gingi** (P. gingivalis) | The grumpy one from the prototype. Bites, spits, hardens | Every third turn, Block 4 |
| **Trep** (T. denticola) | A corkscrew. Wriggles out of your first hit each turn | The first hit on you each fight misses |
| **Fuso** (F. nucleatum) | The bridge builder. Holds hands with other germs and shares tartar | Your first two instruments each fight cost 1 less in total |
| Tough: **Old Calculus** | A tartar golem. Grows a layer every turn you don't break one | |
| Tough: **The Gumboil** | Fills up every turn and bursts on the third, past your Block. A big turn drains it | |
| **Boss: The Red Complex** | Three on one mossy raft, each with its own mood. When one falls, the other two sulk harder. Order matters | |

**2. Enamel Heights**

| Germ | What it does | Helps |
|---|---|---|
| **Mutans** (S. mutans) | Brews acid. Whatever Block you have left, it eats | Right answers melt 2 tartar |
| **Lacto** (Lactobacillus) | A late arrival. Weak at first, stronger each turn | 1 more damage from the fourth turn on |
| **Gremlin** | Steals tonight's money and tries to leave in three turns | $5 more for each germ |
| Tough: **White Spot** | A chalky ghost. Hitting does little. Your **Block** heals it back to enamel, as fluoride does | |
| Tough: **The Deep Groove** | Food packs into it when your turn ends. Block keeps it out, as a sealant does | |
| **Boss: The Cavity** | A cave that gets deeper: enamel, dentin, nearly the pulp. Each stage hits harder. Set instruments plug it | |

**3. The Canals**

| Germ | What it does | Helps |
|---|---|---|
| **Pulp wisp** | A jumpy nerve spirit. Zaps back when touched, unless Numb | Attacks on you sometimes zap back for 3 |
| **Faecalis** (E. faecalis) | Lies down, waits, gets up once more | Once a night, stay up at 1 health |
| **Raft** | Four tiny ones in a slimy boat. Hits to all sink it | Damage to every germ does 1 more |
| Tough: **The Fourth Canal** | Hidden. Play two different families to find it, then it's fragile | |
| Tough: **The Broken File** | Your first instrument each turn gets stuck in it, and an attack does half | |
| **Boss: The Old Lodger** | Has lived here for years. Comes back twice, and each time shrugs off the family that beat it | |

**4. Bridgeworks**

| Germ | What it does | Helps |
|---|---|---|
| **Loose Screw** | Rattles. Knocks an instrument out of your hand | Once a fight, swap an instrument for a new one |
| **Overbite** | One huge bite every other turn. Time your Block | Block 6 on its biggest attack |
| **Elastic** | Pulls back, then snaps: more hits the longer you leave it | Handpieces hit once more every third turn |
| Tough: **The Dentures** | A floating, chattering set. Steals your Block and wears it | |
| Tough: **The High Spot** | Grows taller each turn and hits harder for it. A Handpiece takes it down | |
| **Boss: Bruxa** | Grinds in her sleep, harder every turn. Wake her gently: Numb and Block calm her faster than hitting | |

**5. Papilla Meadows**

| Germ | What it does | Helps |
|---|---|---|
| **Candida** | A mushroom whose white coat wipes off with many small hits, then grows back | Heal 2 after each fight |
| **Fever** | A firefly that sleeps until you're low, then wakes up blazing | 2 more damage when you're under half health |
| **Lacework** | Spins webs: your Set instruments cost 1 more until you cut them | Set instruments Block 3 when they land |
| Tough: **The Crater** | A sore little volcano that burns everyone. It heals by itself in seven turns, if you can wait | |
| Tough: **The Big Blister** | A bubble soaks up the first damage. Popped, it's back two turns later | |
| **Boss: Old Shaggy** | A vast, furry, misunderstood beast. Layers of fur to scrape. All it wanted was a bath | |

**6. Echo Caverns**

| Germ | What it does | Helps |
|---|---|---|
| **Echo** | An x-ray ghost. You can't see its move until you light it with a right answer | See one move further ahead |
| **Crack** | Splits in two at half health | When a germ falls, 4 damage to another |
| **Sinus bats** | A swarm. Block each small bite, or sweep them | Once a fight, cancel one small hit |
| Tough: **The Nerve** | A lightning eel. On the turn it glows, don't touch it | |
| Tough: **The Dry Socket** | Aches past your Block when your turn ends, unless a Medicine packed it | |
| **Boss: Old Wisdom** | An enormous third molar lying on its side, ancient and bored. Taken in four pieces. Trades riddles between them | |

**7. The Red Line**

| Germ | What it does | Helps |
|---|---|---|
| **Platelets** | A work crew that piles up a wall. Stop them early | Start each fight with Block 5 |
| **Mix-up** | A pill imp. Turns your Dose against you if you play two medicines in one turn | Dose starts 1 higher |
| **Highs and Lows** | Swings between huge and tiny attacks. Eat between them | Heal 2 every third turn |
| Tough: **The Gauge** | Its needle climbs with every big hit you land. Keep it out of the red | |
| Tough: **The Clot** | Thickens when things stand still: tartar for each energy you don't spend | |
| **Boss: The Storm** | The body's own alarm, stuck on: a runaway train with four cars. Calm the engine before the eighth turn | |

**8. The Night Fair**

| Germ | What it does | Helps |
|---|---|---|
| **Toffee** | Sticks two of your instruments together. Play both or neither | Once a fight, play two instruments as one |
| **Ticket Taker** | Hides behind one of three curtains and tells you the odds, truthfully | The peddler offers one more thing |
| **First Tooth** | Small and frightened. Show it an instrument first, then use it, and it calms down | Camps let you do two things |
| Tough: **Mirror Maze** | Plays your own last turn back at you | |
| Tough: **The Jawbreaker** | Layer under layer: no hit does more than 12 | |
| **Boss: The Ringmaster** | Three acts, each borrowing a trick from a boss you have met. Then the mask comes off | |

## The cast

Regular patients are people you see in the clinic, on the street and in the story. Each has a room they care about. Any room
can be bought from the start; healing its person takes half off that room's next level, and they start turning up in it.

| Who | About them | Region | Their room |
|---|---|---|---|
| **Marlo** | Keeps the lighthouse. Counts everything. Trying to quit smoking, and it's going badly, then less badly | Gumwood | Hygiene bay |
| **Dot** | The baker. Tastes as she works, forty times a day. Has opinions about everyone | Enamel Heights | Break room |
| **Captain Juno** | Runs the ferry on no sleep, thanks to one tooth. Won't admit it hurts | The Canals | Second operatory |
| **Gus** | Mends clocks. Grinds his teeth all night and wonders why he's tired | Bridgeworks | Dental lab |
| **Fern** | Grows impossible plants in a glasshouse. Prefers them to people. Warms up slowly | Papilla Meadows | Terrarium |
| **Professor Quill** | Studies caves and hosts the late radio show. Tells you the ending of everything | Echo Caverns | X-ray room |
| **Nell** | The night train's conductor. Carries her pills in a tackle box and trades travel stories | The Red Line | Pharmacy |
| **Pip** | Dot's kid, seven. Wants to be a dentist, or a shark | The Night Fair | Kids' corner |
| **Dr. Linwood** | He's in his attic. It's a long story | Finale | Library |

**Staff** you hire: **Rosa** (front desk, already there), **Theo** (hygienist), **Ines** (assistant), **Wes** (lab), **Amara**
(imaging), **Kit** (pharmacist). And **Mason**, the cat, who came with the building and is named by Timmy in the opening (Sam, 2026-12-25). *`floss` in the code, and Linwood's name for the cat ([LORE.md](LORE.md)).*

**Also:** the **Peddler**, a snail with a shop on its shell, in every region. The **Lamplighter**, who runs the camps and says
very little.

## The story

The town's past, the clues and where each pays off, and how people remember what you did: [LORE.md](LORE.md).

It begins with Timmy's graduation and the key to Linwood's old practice: [OPENING.md](OPENING.md). After that it is
told in scenes of two to six lines, always skippable, always readable again in the almanac. Never more than 45 seconds
between you and a question, except in the opening.

- **Act 1 (Gumwood, Enamel Heights, The Canals).** The whole town got toothache the same week. The germs aren't invading.
  They're *running*: something is making every mouth sweet, and the loud ones are pushing the rest out of their homes. Each
  patient mentions the same striped candy, left on doorsteps.
- **Act 2 (Bridgeworks, Papilla Meadows, Echo Caverns).** You find another dentist's marks down there: tidy little notes,
  forty years old, signed A.L. Linwood used to do this. He befriended germs too. In the last note he is saying goodbye to one
  of them, and he's sorry. Quill has heard calliope music on the radio at 3 am.
- **Act 3 (The Red Line, The Night Fair).** The train goes to a fair that isn't on any map. Behind the Ringmaster's mask is
  **Sweet**, the first germ Linwood ever befriended, left behind when he got too sad to come back. Sweet isn't cruel. Sweet
  was lonely, and thought that if every mouth were sugar, nobody would have to leave home again.
- **The finale.** The last patient is Dr. Linwood. He hasn't seen a dentist in eleven years, because he was ashamed. He once
  missed something in a patient, and couldn't forgive himself. The last night is in his mouth, a small, dusty copy of every
  region you've healed. You take Sweet with you. No boss: a long, quiet fight against his own neglect, with every friend you
  made helping one turn each.
- **After.** Linwood teaches in the library on Sundays. Sweet runs the terrarium. The town puts a lamp in the window every
  night you go down. Then the endless game: Depths, moods, weekly challenges, and small new scenes with the seasons.

What it is really about: asking for help, making a mistake and going on being a good dentist, and that caring for people
isn't winning. Worth saying to a class two years from boards.

## Small stories that keep going

- **Friendship.** Each regular and staff member has five short scenes, opened by treating them, talking by day, or meeting
  what they're worried about at night. That is 8 regulars and 6 staff, 70 scenes at launch. Linwood has the finale instead.
- **Encounters.** Forty, five for each region: a tooth fairy on her break, a germ who wants career advice, a locked box, a
  debate between two papillae. Each has a choice with a real trade and at least two outcomes.
- **Letters.** Now and then a former patient writes. Quill's radio comments on what you did last night. These use the player's
  own milestones, so they feel noticed.
- **Real time.** Morning, evening and night outside the clinic windows follow the clock. Seasons and holidays are the real
  ones, by the site's calendar: snow in winter, blossom in spring ([CLINIC.md](CLINIC.md)), Mardi Gras lights, a Tooth Fairy week. All of it returns each year.
- **The almanac.** Every germ, instrument, charm, helper, person, letter and song, with a drawing and a true fact. Filling it
  is a goal of its own and shows what is left to find.
