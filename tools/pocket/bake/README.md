# The sprite baker

Every character, prop and place in Deep Pocket is a 3D model written in code (signed distance fields in the `.glsl` files), rendered
here into pixel sprites that keep their depth, surface direction, material and glow. The game lights them as it runs
([ART_AND_SOUND.md](../../../docs/boards/game/ART_AND_SOUND.md)). Needs Playwright's Chromium, Pillow and NumPy; nothing here runs in CI.

| To change | Edit | Then |
|---|---|---|
| Timmy, Gingi, the camp, the peddler, the mushroom picker | `timmy.glsl`, `germ.glsl`, `props.glsl`; poses in `frames.js` | `node full.js <job>,<job>`, `python3 pack.py pocket`, `python3 pack.py` |
| Gumwood's own germs | `trep.glsl`, `fuso.glsl`, `tanny.glsl`, `calculus.glsl`, and The Red Complex in `germ.glsl` (`KING`); their eyes in `eyes.glsl`, smaller ones through `size.glsl` | the same, with `gumwood` |
| The six kits' hats, and where Timmy's head is in each frame to stand one on | `hats.glsl`; after any change to Timmy's poses, `node heads.js`, which writes `world/heads.js` | the same, with `pocket`; `python3 hatsheet.py out.png` to look at them on him |
| The small germs who come along (`palG`, `palT`, `palF`) | the germ's own file, with its pose in `frames.js` and its job in `full.js` | the same, with `pocket` |
| The raft, the other people to meet, Marlo, the flags and the map picture | `raft.glsl`, `props.glsl`, `cast.glsl`, `village.glsl` | the same, with `gumwood` |
| Enamel Heights: its five germs; its layers and map picture; Dot; the people to meet there | `mutans.glsl`, `lacto.glsl`, `gremlin.glsl`, `whitespot.glsl`, `cavity.glsl`; `enamel.glsl`; `WHO 1` in `cast.glsl`; `props.glsl` | the same, with `enamel`, which writes `regions/enamel.json` (`REGIONS` in `pack.py`; every later region's does the same) |
| Bridgeworks: its five germs; its layers and map picture; Gus; the people to meet there | `screw.glsl`, `overbite.glsl`, `elastic.glsl`, `dentures.glsl`, `bruxa.glsl`; `bridgeworks.glsl`; Gus in `cast.glsl`; `props.glsl` | the same, with `bridgeworks`, which writes `regions/bridgeworks.json` |
| Papilla Meadows: its five germs; its layers, map picture and the mushroom on the field; Fern; the people to meet there | `candida.glsl`, `fever.glsl`, `lacework.glsl`, `crater.glsl`, `shaggy.glsl`; `papilla.glsl`; Fern in `cast.glsl`; `props.glsl` | the same, with `papilla`, which writes `regions/papilla.json` |
| Echo Caverns: its five germs; its layers and map picture; Professor Quill; the people to meet there | `echo.glsl`, `crack.glsl`, `bats.glsl`, `nerve.glsl`, `wisdom.glsl`; `caverns.glsl`; Quill in `cast.glsl`; `props.glsl` | the same, with `echo`, which writes `regions/echo.json` |
| The Red Line: its five germs (The Storm is an engine and a car); its layers and map picture; Nell; the passengers and the bell pull | `platelets.glsl`, `mixup.glsl`, `highlow.glsl`, `gauge.glsl`, `storm.glsl`; `redline.glsl`; Nell in `cast.glsl`; `props.glsl`; `clinic.glsl` | the same, with `redline`, which writes `regions/redline.json` |
| The Night Fair: its five germs; its layers, the big wheel and its seats, and the map picture; Pip; the people to meet, the two who stroll about, and the paper horse | `toffee.glsl`, `ticket.glsl`, `firsttooth.glsl`, `mirrormaze.glsl`, `ringmaster.glsl` (with `sweet.glsl`, for who's under the mask); `fair.glsl`; Pip in `cast.glsl`; `props.glsl`; `clinic.glsl` | the same, with `fair`, which writes `regions/fair.json` |
| The end of the story: Dr. Linwood's house and the practice from the street, its front desk, his attic and Maggie's bakery; Dr. Linwood in his cardigan and in his coat, Rosa in hers, Maggie; Mason walking; Timmy with the lamp lit; Sweet on the mat; the letter, the bowls, the matchbox and the rest | `finale.glsl`, jobs in `finjobs.js`; the last night's eight small places and its dust in `linwood.glsl`; the end of film 3, Sweet on the mitten, in `hums.glsl`; Dr. Linwood's nine faces in `cast.glsl` (`full.js linwood`) | the same, with `finale`, which writes `regions/finale.json` (the build makes `game/finale.json` of it, fetched with the pictures) |
| Films 4 and 5: the bakery's shop, the clock close up, the lit street, the lantern and the rest; Sweet by day at the practice (`sweetd`) | `every.glsl`, jobs in `finjobs.js`; `finale.glsl` | the same, with `every`, which writes `regions/every.json`; `sweetd` is on the sheet `people` |
| The eight pictures past Depth 6, one a region: Dr. Linwood, younger and older, and Sweet, each picture one model | `quiet.glsl`, jobs in `quietjobs.js`; `finale.glsl`, `sweet.glsl` (with `HANDS`, its hands go where a picture wants them) | `node quietjobs.js [q_can]`, then `python3 pack.py <region>` for each region changed and `python3 pack.py` |
| Gumwood's layers; the first two rooms and the people in them | `env.glsl`; `clinic.glsl` | the same, with `burrow` or `clinic` |
| The other rooms, each at three levels, the plot a room would stand on, and the wreck's layers | `rooms.glsl` (`P[0]` is the level), jobs in `t3.js` | the same, with `rooms`, or `clinic` for the plot |
| Which squares of a room are free to put things on | nothing by hand: any change to a room's model | `node grid.js` (`--again` keeps its renders, `--show` prints the squares), which writes `world/free.js` |
| The yard, street, harbor, trees and boats | `yard.glsl`, jobs in `yardjobs.js` | the same, with `yard` |
| What a season brings: snow caps, a snowman, blossom, flowers, pumpkins, and people dressed for it | `seasons.glsl`; `GARB` in `clinic.glsl` for clothes; jobs in `yardjobs.js` | the same, with `winter`, `spring`, `summer` or `fall` |
| The patients' faces | `patients.glsl` (hair, glasses and beards by build; five faces each) | the same, with `people` |
| The two children, what patients leave, Mason (`floss`) and the basket, keepsakes | `clinic.glsl` (`KID`, `THANKS`, `FLOSS`, `KEEP`) | the same, with `people` |
| What milestones earn, and the notice board in the yard | `clinic.glsl` (`AWARD`, `NOTICE`) | the same, with `people`; `python3 awardsheet.py out.png` shows all sixteen in copper, silver and gold |
| The 100 things in the catalog | `decor/<set>.glsl`, with `decor/kit.glsl` for what they share; jobs from `src/boards/pocket/data/decor.js` (`decorjobs.js`) | `node decorjobs.js <set or id>,...`, `python3 decorsheet.py out.png <set>` to look at them, `python3 pack.py decor` |
| The ten wallpapers and ten floors | `decorpaper.py`, which draws them flat | `python3 pack.py decor` |
| The opening's own pictures: the hall, the ferry, the front of the practice, the letter, the headlamp, the jar | `opening.glsl`, jobs in `openjobs.js`; the diploma and jar you keep are `KEEP` in `clinic.glsl` (sheet `people`) | `node openjobs.js`, `python3 pack.py opening`, which writes `world/opening.json` |
| Each region's second tough germ | `toughs.glsl`, all eight; poses in `frames.js` | `node full.js <job>`, then `python3 pack.py grow <region> <quality> <shape quality>`, which adds to a sheet without the rest of its renders, and `python3 pack.py` |
| The operatory he goes down from: the room, the lamp and tray, each region's patient in the chair, Timmy at his headlamp | `oper.glsl` (with `cast.glsl`, `timmy.glsl`) | `node oper.js && python3 oper.py`, into `game/oper*.webp` and `chair-<region>.webp`; the pictures of the places he picks from, cut from the rides': `python3 places.py`, after `trip.py`, into `game/places.webp` |
| The end of a night, in the arena: a podium and pedestals for each region, and its sign | `win.glsl` | `node win.js [part of a name] && python3 win.py`, into `game/stands.webp`, `sign-<region>.webp` and `world/stands.json`. A sign is rendered at two pixels a unit (`ZOOM` in `main.glsl`) and kept lossless; `frame()` in `ui/frame.js` draws it around a box |
| The menu under the operatory: the clipboard, the steel tray, and the tabs' small pictures | `menu.glsl` | `node menu.js [chart] [tray] && python3 menu.py`, into `game/menu-*.webp` |
| Captain Juno asleep on the ferry | `nap.py`, from Juno's own renders | `node openjobs.js nap && python3 nap.py`, into `world/nap.json` |
| Only colors | `mats.js` | `python3 pack.py` |
| A small picture of an instrument, a charm or a stop | `icons.glsl`, a new one's name comes from `data/` | `node icons.js [icons3,...]`, `python3 icons.py --sheet out.png` to look at them |
| The supply bag as it opens, eight frames | `bag.glsl` | `node bag.js && python3 bag.py`, into `game/bag.webp` |
| The loading screen's harbor, boat and lighthouse | `load.js` | `node load.js && python3 load.py`, into `game/load.webp` and `world/load.json` |
| Timmy's face when he talks | `timmy.glsl` | `node timtalk.js && python3 timtalk.py`, into `game/timmy.webp` |
| What the menus are made of: the plans, sofa, badge, jars, hammer, gear, stamp, knob, switch and the rest | `desk.glsl` | `node desk.js`, `python3 desk.py [look dir]`, which writes `menu-desk.webp` and `src/boards/pocket/ui/props.json` |
| The place behind each ride down or home, and Timmy on the lift | nothing by hand: it's photographed from the built game. Run it again when a region's look changes | `node trip.js [region ...] && python3 trip.py`, into `game/trip-<region>.webp` and `trip.webp` |
| The moving card on the hub's Home (`hubs/boards/card.js` draws it): the eight places in three depths, the practice with everyone about, and who's in them | nothing by hand: photographed from the built game too. Run it again when a region or the practice looks different | `node card.js [region ...]`, `node cardhome.js`, `python3 card.py`, into `game/card-<region>.webp`, `card-home.webp`, `card-timmy.webp` and `hubs/boards/card.json` |

The jobs are listed in `full.js` and `icons.js`; run slow ones side by side. `pack.py <sheet>` writes `hubs/boards/game/<sheet>.webp` and `<sheet>-shape.webp` and prints their sizes; `pack.py decor` writes `src/boards/pocket/world/decor.json` too; with no
name it writes `src/boards/pocket/world/atlas.js`. `icons.py` writes `hubs/boards/game/icons.webp` and `src/boards/pocket/data/pictures.js`. Then
`node tools/build-boards.js`, and `node --test tools/ci/game-data.test.js` says which pictures are missing.

**A sheet is two pictures.** `<sheet>.webp` keeps material, shade and glow exactly, a pixel each. `<sheet>-shape.webp` has surface direction x and y and depth side by side, in
gray, at half the size and squeezed like a photo: the light falls the same to the eye, and a sheet weighs about half. That is why `pack.py` puts every sprite on an even
pixel with two between them and carries its shape on past its edge. Don't squeeze the first picture: its numbers are names of colors.
A sprite's `dx` in `pack.py` says how far right of its own middle it's drawn, for what's longer behind than in front (Old Wisdom).

**To see it in the game:** `node tools/pocket/look.js` ([the recipe for a region](../../../docs/boards/game/ART_AND_SOUND.md)).

**Raw renders go to `out/`, which git ignores,** all but the `.meta` files that say where each frame is. Every `pack.py <sheet>` and `icons.py` read
every job of their sheet from there, so a fresh clone has to render them all once.
