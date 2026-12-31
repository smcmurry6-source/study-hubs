# Rewards outside the game: the Crown Harbor collection and the boards trophies

Sam, 2026-12-23: "I want to add to the deep pocket plan to add in cosmetics for timmys place, timmy and such. It can be a
collection that is linked to boards hub progression and not purchasable. There should be unique achievements and stuff too."

What you do in the boards hub shows up on the rest of the site: on Timmy, at Timmy's place (which classmates visit), and in the trophy
case. The pieces, names and numbers below are the agent's picks from that line; Sam can change any of them. Built in **DP-19b**
([BUILD.md](BUILD.md)).

## The rules

- **Earned, never sold.** No price, never on a shop shelf, a throwback day or in the daily picks. The rank sets already work this way.
- **Yours for good.** Once earned, a piece stays: through new questions, a worse week, a new game, or linking devices.
- **You can see how.** The Collections view shows every piece from the start, with what earns it and how far along you are.
- **Fixed numbers, no deadlines.** Never "every question", never a streak, a speed or a date, and nothing that needs other people.
- **Not only the game.** Five pieces and four trophies come from studying boards in any way, so someone who never plays still earns some.

## The collection: Crown Harbor, 26 pieces

**From the regions (16).** Finish a region's three story nights for the outfit. Clear Depth 3 there, with any kit, for the yard piece.
Five of the outfits are the game's own kits, drawn for the site's Timmy.

| Region | Outfit | Yard piece |
|---|---|---|
| Gumwood | The Hygienist: bouffant cap and two scalers | Lantern-lit tooth house, moss on its crown |
| Enamel Heights | Crystal climber: fur hood, goggles, rope and ice axe | Blue crystals under an aurora, with the mine mouth and its cart |
| The Canals | Gondolier: straw hat, striped shirt, oar and lantern | A gondola moored between two striped poles |
| Bridgeworks | The Prosthodontist: gold crown, apron, shade guide | A cable car leaving the crown station |
| Papilla Meadows | Firefly keeper: mushroom hat, leaf cape and glowing jar | Glowing mushrooms, one with a door, and a frog |
| Echo Caverns | The Surgeon: green scrubs, handpiece and a film | A bone chapel arch with a rose window and sleeping bats |
| The Red Line | The Pharmacist: mortar, flask and a belt of vials | The night train, by a clock shaped like a heart |
| The Night Fair | The Guardian: plumed helmet, shield and fair pole | A carousel with three horses |

**From the practice (5)**

| Piece | Kind | Earned by |
|---|---|---|
| Linwood's headlamp | Outfit | Clearing your first night. Everyone who plays gets one early |
| Crown Harbor at dusk | Scene | The end of Act 1 (Gumwood, Enamel Heights, The Canals) |
| The terrarium | Yard | Befriending 10 kinds of germ. A few of them wander about in it |
| Mason, asleep on a crate | Yard | Finishing 25 daytime cases |
| The old practice | Home | Finishing the story. Its roof is off, as in the game, and every light is on |

**From studying boards, in the bank or the game (5)**

| Piece | Kind | Earned by |
|---|---|---|
| Backpack of review books | Outfit | 250 different questions right |
| A leaning stack of textbooks | Yard | 3 strong units |
| Short white coat | Outfit | 8 strong units |
| Test-day desk, two sharp pencils | Yard | Finishing the full-length INBDE, at any score |
| Doctoral gown and hood | Outfit | 15 strong units |

A **strong unit**: 80% of its questions right on your latest try, as the server counts them.

Rarity is a frame color only: the first piece or two of each group Common to Rare, the home, the scene and the gown Legendary. Finishing
all 26 pays the same once-only 1,000 XP and 1,000 crowns as any other collection. Story nights and Depth 3 in every region come to
about 60 nights, so the whole set is a goal for a year or more, with the first piece on the first night.

## The trophies

**Two in the site's own case,** as planned: *Night Shift* (finish the story) and *Lights On* (heal all eight regions).

**Fifteen on the boards hub's own shelf,** beside its mastery medals. Only boards has them, and they don't count in the main case's
total. Each pays a trophy's usual 25 crowns.

| Trophy | For |
|---|---|
| First Descent | Clear your first night |
| All Six Hats | Clear a night with each of the six kits |
| Good Neighbor | Befriend 12 of the 24 helpers |
| Full House | Build all twelve rooms |
| Chairside Manner | Finish 50 daytime cases with 60% or more right |
| Comeback Kid | 50 comebacks: a missed idea, right later the same night |
| Honest Answer | Say "I'm sure" 200 times and be right 85% of them |
| Six Down | Clear a night at Depth 6 |
| Rock Bottom | Clear a night at Depth 12 |
| Regular | Finish 10 weekly challenges, in any weeks |
| Full Length | Finish the full-length INBDE |
| All-Rounder | A strong unit in each of the hub's four groups |
| *Secret:* Not a Scratch | Beat a boss without losing any health |
| *Secret:* Cat Person | Pet Mason 25 times |
| *Secret:* Same Time Tomorrow | Lose a night, then clear that same patient on your next one |

These are a few of the game's sixty milestones ([CLINIC.md](CLINIC.md)) that the rest of the site gets to see. The milestones keep their
own rewards inside the game. Secret ones sit inside `spoil` on the About page.

## How it feels

- A piece is given on the pay sheet or when the case ends, with the sheet saying what it is, and **Put it on** or **Put it out** right there.
  Pieces earned in the bank arrive on the hub's gold reward card. One card at a time, never between a question and its explanation.
- Timmy's place, the customizer and visitors' views show the pieces like any others. The Collections view has a Crown Harbor page in the
  three groups above.
- Someone who has never opened boards sees the collection too, locked, with "Earned in the Boards Hub" and a link.

## How it is built

- **The art** is the site's drawn style, not the game's pixels: a pack, `tools/figures/site/packs/crownharbor.mjs`, made as
  [draw-a-seasonal-set](../../../vault/how-to/draw-a-seasonal-set.md) says, with contact sheets for Sam. No candy at the Night Fair:
  Timmy is a tooth. The scene and the home stay as they are all year. **Drawn again from nothing on 2026-12-31** (Sam): each piece is taken
  from the game's own pictures (`hubs/boards/game/`), every outfit has its own outline and something in Timmy's hands, and each yard piece is
  a small picture of its region. Keep an outfit inside Timmy's box (x 0 to 200, y -30 to 232): the customizer's pictures are cut there.
- **The list** is a new one in `sets.mjs` (26 pieces doesn't fit `COLLECTIONS`, which is eight each). `shop_items` gets an `earned` mark:
  price 0, on no shelf, like `rank_tier` today. `buy_item` refuses these. Check every place that reads `rank_tier` for the same exception.
- **What you've earned is kept in a table of its own** (visitor, piece, when), which `sh_owned` reads. It is never worked out again from
  progress, which is what makes a piece permanent. Link my devices puts the two lists together.
- **One function gives them out,** `claim_boards_rewards(visitor)`: called when the hub opens, when a night or case ends, and when an exam is finished.
  Nothing is added to the answer save. It must work from `item_state` as well as recent answers, because boards folds answers after 30 days
  ([game-server](../../../vault/reference/game-server.md)).
- **What it trusts.** Studying pieces and trophies come from the server's own answers. The rest come from the game's save, which is the page's word
  ([TECH.md](TECH.md)), so each finished region also needs 30 boards answers on record for that person. That keeps an edited save
  from being worth much; it isn't proof against a determined one.
- **The save has to count these from the start:** the highest Depth cleared in each region, kits cleared with, cases finished, comebacks, "I'm sure"
  given and right, Mason petted, the patient last lost. They go in as each brief builds its part, in the shapes `save.js` allows. A count
  belongs to a device's own line, as money does, so two devices add up. Counted so far:
  cases finished, and those with 60% or more right (DP-07); comebacks, "I'm sure" given and right, Mason petted, seasons and kits won with (DP-09a); friends made (DP-04) and nights together,
  the hardest Depth cleared in each region with each kit (`depth:gumwood:student`), a boss beaten without losing health (`clean`), and a patient won the night after losing with them (`again`), all DP-10. Weekly challenges and the
  full-length exam are the server's to count.
- **Trophies:** `HUB_TROPHIES` in `widget/ranks.js` is the same for every hub today and needs entries for one hub only. `record_achievement`
  takes only the kinds it lists, and must not take these from the page: the function above writes them.
- **The migration waits for the launch,** unlike the game's others: applied early, it would show the live site pieces it can't draw. It stays in
  `supabase/pending-migrations.txt` until the drawings are live on `main`.
- **Tests:** `xp.js` (each piece earned at its number and not before, kept after a drop and a new game, linked devices, never sold, the
  finishing bonus once), `rls.js`, the place's art build, and the smoke test's list of set files that mustn't load with a page.
