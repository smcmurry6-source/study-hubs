# The day: the practice

The angled view from above that Sam approved ("Clinic looks good"). The day is calm. Nothing runs out, nobody is ever
unhappy with you, and you can leave at any time.

## Opening the game

You always land in the clinic. Three things are possible, and the first is one tap:

1. **Tonight** (the big button): tonight's patient, their region, mood and what they pay.
2. **See a patient**: someone is in the waiting room, with a case.
3. **Build**: spend, place, move, talk.

A new game begins with the opening: Timmy graduates, comes to Crown Harbor and unlocks the door of his own practice, a boarded-up wreck
that takes every dollar he has to get working. The tutorial is played
there, and the first night comes after it, never before (Sam, 2026-12-23: [OPENING.md](OPENING.md)).

**As built** (DP-08, 2026-12-23): it opens on the practice itself with nothing over it but the day, the money and three buttons; each opens a sheet, and Escape or
"Back to the practice" closes it. The very first time, and when a night was left in the middle, tonight's sheet is already open. Drag, pinch, the wheel and the arrow keys
look around, and a tap on a room opens what it's for. Since the same day there are + and − buttons too, and a house that goes back to how it opened (Sam: "i want to be able to
pan and zoom in and out"): from all of it to the harbor, to one patient's face. A pinch and the wheel hold what's under them (`zoom()` in `world/index.js`).

## Daytime patients are INBDE cases

The bank has 124 cases with 493 questions: a patient box, then 2 to 6 linked questions. That is a large part of the real exam,
and it suits a chair better than a dungeon.

- The patient walks in, sits down, and their box opens in the INBDE's layout, always to hand while you answer.
- **No verdict until the last question,** as on the exam. Then **Rounds**: every question, your answer, why, and the box
  beside it.
- 60% or more right: the case is a success, $60 on top of $25 for each right answer, and the patient leaves a small thank-you
  (a letter, a plant, a drawing for the wall).
- Under 60%: they're referred and come back another day. Nothing is lost.
- Two are waiting each day. More come if you want them. A case you've done comes back months later on the review schedule,
  with a new face and name, so you learn the medicine and not the person.

**As built** (DP-07): the box is beside the question on a laptop and behind a button (or B) on a phone. A visit is kept after every question and opens again where it was. Its
answers are recorded and paid together, after the last one, once. Who comes in, in this order: someone referred at least 3 days ago, someone last seen 60 days ago,
a case added in the last 14 days, then the units you're least ready in. A case gone through in the Question Bank counts too, and whether it went well is read from your
record, so one you've started missing at night comes back sooner.

## Rooms

Two to start, twelve to buy, three levels each. A room shows its level: better tools, more light, more people, more life.
Every room changes the night in one way you can feel. They're offered in the order of the table, and each touches one that's already there, so the practice grows outward from the first two (`cell` in `world/plan.js`; Sam, 2026-12-30: the hygiene bay "goes diagonal to the sterilization room and isnt really connected").

**A room you haven't bought is lawn,** with whatever grows there by itself: a few wildflowers, a small shrub, stones, a stump. No signs or outlines. A tap on the spot opens Build at that room,
the Build button says how many you can afford, and buying one plays a short build. Sam, 2026-12-23, on seeing them all drawn as ruins: "Dont have the entire layout be in ruins to start with. To begin with it should
only be the first two or so tiles. The rest where you can expand should just be indicated another way", and then, of boards with a plus and chalked corners: "The indicators are too much. Needs to be more subtle or just nature or something." So **only the two starting rooms are ever a wreck** ([OPENING.md](OPENING.md)),
and once they're put right they are patched and plain. The sign out front straightens with the first room you add.
The two starting rooms' wrecked state is in layers that come off one at a time (planks, webs, the hole in the roof, rubble), which the opening's repairs take off (DP-10b). The path and the road are lower than the practice's floor: whoever is outside is drawn at `yard.js`'s `ground(z)`, height and depth, with their shadow there too, or they float.

| Room | First level | Second | Third | Prices |
|---|---|---|---|---|
| Your operatory | (yours) | Right answers in the chair pay $5 more | $10 more | $1,200, $2,450 |
| Waiting room | (yours) Two patients a day | One more | Two more | $700, $1,400 |
| Sterilization room | Start every fight with Block 3 | 4 | 5 | $200 |
| Hygiene bay | Scaling does 1 more | Offered more often | Polish an instrument for free, once a night | $300 |
| X-ray room | See a tough germ's next two moves | Every germ's | The boss's too | $450 |
| Pharmacy | Medicine starts 1 stronger | The first one each night is free | 2 stronger | $600 |
| Break room | Set out with 2 more health | 4 | 6 | $600 |
| Second operatory | One more patient a day | Two more | Every visit pays 25% more | $1,000 |
| Dental lab | Choose one more instrument, of three, before you go | One you carry sets out polished | Choose of five | $1,250 |
| Library | Read a section of the notes first, and its unit's right answers pay $5 more tonight | $8 | Two sections, two units | $1,500 |
| Terrarium | A home for two germs who made friends | Four, and a waterfall | Six, and a house in a tree | $1,800 |
| Kids' corner | See other instruments to choose from, once a night | Twice | Three times | $2,100 |
| Surgery suite | Tough germs drop three charms to choose from, not two | Four | Win, and keep one for the next night | $2,500 |
| Garden | One more person to meet on every path | Everyone has something rare to offer | Three offers each, not two | $3,000 |

One price is the first level's: the second costs twice it and the third three and a half times it. All of it comes to $105,200: something new
nearly every night at first, and about 130 days of steady play to finish. Rooms make a night richer; what they add to the win rate is in [RULES.md](RULES.md).

**Giving a purchase back** (2026-12-30). The last thing you bought can go back for all of its money, from a line at the top of Build, until you buy another, leave Build or close the game. Until then nothing has been charged: `save.js` holds it aside as `lent`, shows the purse and the rooms as if it were paid for,
and `keep()` settles it. It covers rooms and their levels, decorations, wallpaper and floors. Hiring somebody isn't covered, and nor is the harbor fund.

**As built** (DP-08b, 2026-12-23):

- **The Build sheet** lists what you haven't bought, then "Make one better", then what's finished. A tap on a room or a plot opens it at that room. Buying shows it going up, or a shorter build
  for a room made better.
- **What changed from the plan:** the Surgery suite works on tough germs' charms, since a boss ends the night and its charm would be no use. The Garden's third level gives three offers. The
  Terrarium only houses germs who made friends until helpers exist (DP-10: they live in it, best friends first, and each night there counts as one together). The two starting rooms' levels got prices and jobs of their own.
- **The Library** is the hub's own notes, a section at a time, with the units tonight's region asks about first. A section counts once its last button is tapped, for that unit and the next
  night, and that night the unit can turn up as if it were the region's own. Reading more is always possible and pays nothing. Nothing in it leads out of the game: source chips and links stay in the hub.
- **More patients** come in with the waiting room and the second operatory: up to six a day.
- **People** work in each room, and whoever passes through visits rooms they can walk to. A room with no way in yet is lived in all the same.
- **The other rooms are a sheet of their own** (156 KB), fetched as the game opens and drawn when it's here.
- **Bigger rooms** (DP-08c): Sam, 2026-12-24: "The practice looks a bit cramped. Could you make things at a larger scale so theres les cramping". Every room is a third longer each way, 112 units
  where it was 84, with people and furniture the size they were, so there is about three quarters more floor. A house with everything at level 3 is still small on a phone until you pinch in.

## The seasons are the real ones

Sam, 2026-12-23: "I also want the seasons to reflect the real world, so when its spring, it will be spring time at the practice."
Today's date decides, for everyone, always. There is no season to pick or unlock, and playing more never moves it on.

| Season | Days | Outside | Inside |
|---|---|---|---|
| **Winter** | December 1 to March 19 | Snow on the roofs and falling, bare trees, a frozen edge to the harbor, dark by late afternoon | Coats on the hooks, boots by the door, the heater glowing |
| **Spring** | March 20 to May 31 | The snow is gone. Blossom, puddles, rain showers, birds, the first boats out | Windows open, cut flowers, umbrellas in the stand |
| **Summer** | June 1 to September 21 | Deep green, long bright evenings, sails, fireflies after dark | Fans turning, sun hats, Mason flat on the cool tiles |
| **Fall** | September 22 to November 30 | Orange trees, leaves that drift and pile up, fog on the water | Scarves, a pumpkin on the desk, warmer lamps |

- The days are the site's own (`seasonOn()` in `widget/place.js`, by the Central day), so Timmy's place and the practice always agree.
- **It turns gradually:** the first week of a season is a mix (snow melting in patches, the first leaves turning), and the first visit of
  each season opens with one short look at the street, never blocking.
- It reaches the street, yard, trees, sky, light, weather, clothes, what people talk about, and the sounds outside. The days get longer and
  shorter with it. Holidays (WORLD.md, "Real time") go on top.
- **Built as layers:** ground, trees, roofs and weather are separate from the buildings, so nothing has snow baked into it, and only the
  season it is gets downloaded.
- What you placed stays where you put it, in every season. The night regions keep their own weather.

**As built** (DP-08, 2026-12-23): `data/seasons.js` is all of it that isn't drawn. Season by the Central day; the hour is the player's own clock.

- **The first week:** every tree, bush, patch of lawn and roof has its own moment to turn, so the two seasons stand side by side and each day has more of the new one.
- **The sun** is where it would be over Birmingham at that date and hour, a little further south so the back walls never shade the rooms: long shadows and gold light in the evening,
  short ones at noon in June. The windows, lamps, lanterns and indoor light follow it, and so does the music (morning, evening, night).
- **The weather** is the same for everyone at the same hour: snow most of winter, showers in spring (umbrellas come out, puddles fill), clear summers with fireflies at dusk, fog on fall mornings
  and evenings. With motion turned off nothing falls, drifts or flies.
- **Clothes:** the people outside and in the waiting room are drawn again for winter, summer and fall; spring has raincoats and umbrellas.
- **Downloads:** the yard once (about 113 KB) and only the season it is (5 to 21 KB). Without them the practice still opens, on a plain lawn.
- **What you hear** (DP-08c) follows the same weather: rain, wind, birds by day (most in spring, none in winter, quiet in a downpour) and crickets on warm nights. `heard()` in `data/seasons.js` says how loud
  each is.
- What people say about the season is under People.

## The harbor fund

*2026-12-30, on Sam's word ("Do all of your fixes and improvements too").* One of everything costs about $151,000, and after it there was nothing to earn for. The fund is a jar on Rosa's desk, for the town, and nothing in it helps at night.

- **When:** a fourth side of Build, "Town", once every room is finished or the story is over (film 3), whichever is first. The Build button says "New: the harbor fund" until it's been looked at.
- **Nine things, once each,** $35,500 in all: lamps along the quay, two more moorings, a bread stall, trees, three benches, a telescope, somewhere to climb, a lens for the lighthouse and a fountain. Somebody in town asked for each, in their own words, and has something to say once it's there.
  All of them stand where you can see them from the practice, in every season, day and night.
- **A repair,** $500, as often as you like: each is a line about something small that got mended, seventeen or so, round and round. The page counts them. So money is never no use.
- **Where it is:** `data/fund.js` (what each costs, and what stands where), `data/fund-words.js`, `ui/fund.js` (the page, in `more.js`), `world/town.js` (drawing them; the lamps' glow is painted, not one of the scene's lights). In the save, `bought['t:lamps']` and `best.jar`, how many repairs.
- **To look at it:** `node tools/pocket/look.js <dir> fund`. Its test: `game-play.js --only fund`.

## Decorating

- **Free placing.** Every room and the yard have a grid. Pick up, turn, put down. Nothing can be placed wrongly for good.
- **120 pieces at launch,** in ten sets of twelve: Harbor, Bakery, Botanical, Clockwork, Observatory, Carnival, Cabin, Clean
  Modern, Old Practice, Kids. Wallpaper and floors for each. $50 to $1,200.
- **Keepsakes,** which can't be bought: something from each boss, each friendship, each Depth 12, each season. The wall of a
  two-year player tells its own story.
- Finishing a set changes the music on the radio to that set's tune.

**A stopped clock hangs over the fireplace** from the first day (2026-12-30): ten past four, until film 4 starts it. Everyone in the story talks about it, and before this it was only on the wall for people who had finished.

**As built** (DP-08c, 2026-12-24), for the letters, plants and drawings patients leave, and everything DP-09 adds:

- **The grid** is 7-unit squares, 16 by 16 a room, the same squares up its two back walls, and a stretch of lawn by the gate. `world/free.js` says which are free at each level: `tools/pocket/bake/grid.js` renders
  each room from above and from the front and works it out. The ways through, the places people stand and a strip by each door are left out, so nothing can block one.
- **Moving something:** "Move your things" opens the list. Pick one, or tap it in the room; free squares show as small dots. Tap or drag to move it, then Put down, Turn, In the box or Cancel. By key: arrows, R, Enter,
  Delete, Escape.
- **New ones** place themselves up to a handful, as before; after that they wait in the box. A room made better, or two devices that used the same square, never lose anything: the one put there first keeps the square and
  the other goes to the nearest free one (`settle()` in `rules/place.js`), the same on every device.

**As built** (DP-09, 2026-12-24), the catalog:

- **Build has two sides,** Rooms and Decorations (four since 2026-12-30: Rooms, Decor, People and, late on, Town). Decorations has the ten sets, each with ten things, a wallpaper and a floor. All of it is for looks: nothing here helps by night. Buying a thing puts it in your hand
  at once; how many there are of each is on its card (one to four). The whole catalog, every copy included, is about $51,000.
- **Furniture** takes the squares it covers, turned or not. Pieces with a back have four turns, others two; a square rug and anything for a wall has one. **A rug** goes under furniture and through the walkways, but not under
  what is built into the room. Lamps, fires, the fish tank and signs light the room at night.
- **For the walls:** a finished room's walls are nearly full, so a piece you bought may hang over the room's own pictures (not over a window with depth, a shelf or a cabinet). With all fourteen rooms finished, about 21 of
  the 30 kinds hang at once; the rest wait in the box. A letter or a drawing still goes beside things, never on top.
- **Wallpaper and floors** are bought once and worn by as many rooms as you like. Wallpaper goes on the six rooms with tall walls; a floor in every room but the Garden and the Terrarium. A tap on the room, or its
  button, puts it on or takes it off.
- **What it costs to download:** 79 KB, once, the first time the practice opens. Until it's here, or if it never comes, the practice stands without them and nothing is lost.
- **The radio** (DP-10c): a finished set's tune comes on the radio at once, then takes turns with the practice's songs. The almanac's Radio page lists the ten and how far along each set is; a tap plays one next.

**Looked at, then bought** (2027-01-01): a click on a thing, a room, a person or a postcard shows it on the card beside it, and the button there buys it ([how it looks](ART_AND_SOUND.md)).

**As built** (DP-09a, 2026-12-24), keepsakes: one from the end of Gumwood's story, one for each season with a night won in it, and a clay figure of every small germ you've made friends with. Each is a line in `data/things.js` with
`needs`: what the save has to have counted, and how far. They hang on a wall like anything else, some over the room's own pictures, and the pay sheet says when there's a new one. There is no price and nothing to buy one with.
Each later region adds one for its boss; Depth 12's wait for Depths.

## People

- **Staff** are hired once ($400 to $1,500), have their own desk and routine, and one night perk each: Theo lets you remove an
  instrument at the start, Ines opens with a full first hand of 6, Wes makes your first Set free, Amara shows the whole path's
  stops, Kit starts you with a Topical gel, Rosa books a second choice of patient each night.
- **Regulars** drop in, sit in favorite seats, talk to each other. What they say follows the story and last night.
- **Helpers** live in the terrarium, wander, nap on the cat.
- The scene never freezes: patients read, Theo waters the plants, snow slides off the roof, Mason judges you.

**As built** (DP-09a, 2026-12-24):

- **Hiring** is the third side of Build, People, from night 8. Each of the six needs their room first (their desk is in it); Rosa also waits until Marlo's story is done. $400 Rosa, $500 Kit, $600 Amara, $900 Theo, $1,200 Ines,
  $1,500 Wes, once. What each adds to the win rate is in [RULES.md](RULES.md).
- **By day** each has a desk (`desk` in `world/plan.js`) and leaves it now and then for an errand in another room that stands. Kit, Amara, Theo and Wes have a room of their own to come back to; Ines works at the chair.
- **By night:** Kit's gel is in the bag; Ines's sixth instrument comes on the first turn; Wes makes the first Set of a fight free; Amara's names are on the map under each germ stop; "Leave one at home with Theo" is on the map before the first
  stop; Rosa's two patients, each with a mood, are on the Tonight sheet.
- **Regulars:** Marlo, Dot, Juno, Gus, Fern, Quill, Nell and Pip. Up to three a day, the same three all day, each only once the room with their favorite seat stands (`T.today()`). They visit each other and talk.
- **What they say:** about 20 KB of words in `data/talk.js`. A line can need something to be true (a season, the weather, how last night went, a part of the story, a room, a person who works there), and is never said otherwise. Nobody
  repeats a line until they've said the rest. Tap someone, or "Say hello" on their card.
- **Mason**, the cat (`floss` in the code), sleeps in the basket by the front desk, wanders, sits, and leaves by the waiting room's window in the evening. The basket is empty then.
- **Getting about:** every path, desk, seat and errand is on squares nobody can put furniture on, at every level of every room; `game-people.test.js` walks them all. A rug can go under anyone.
- **Helpers** (DP-10): the friends who live in the Terrarium are seen in it, and the one who came along last night naps on Mason the next day.
- Linwood and Sweet are in by day after film 4 (DP-18c), and everybody has five friendship scenes (DP-18e, `rules/friends.js`).

## Classmates

Everything here is off until you choose a name, uses the site's existing opt-in and visit keys, and carries no typed messages.
Fixed choices only.

- **Visit a clinic.** Walk around a classmate's practice as they left it. Leave one of twelve small gifts, which shows up on
  their doorstep. One gift to a person a day.
- **Weekly challenge.** Monday to Sunday, everyone gets the same patient, path, kit, mood and the same 16 questions. Your first
  full try counts. **The score is how many you got right**, then how well "I'm sure" matched reality. Never speed, never
  number of tries. Everyone who finishes gets that week's stamp, and the board shows the names of people who opted in.
- **Class boss.** One enormous germ on the edge of town, for a month. Every right answer anyone gives in the boards hub, in
  the game or in the bank, takes one off its health. Its health is set from the class's own last four weeks, so it is always
  close. When it falls, everyone who helped gets its statue. If it doesn't, it wanders off and comes back. No one's share is
  shown, only the total and your own.
- **In the window.** "Six classmates are down there tonight." A number, never who.

## Goals, without pressure

- **Notice board.** Three small jobs at a time ("clear a night using Bridge twice", "see a pharmacology patient"). No time
  limit. Swap one a day.
- **Sixty milestones** with a keepsake or a new instrument. Always a fixed number, never "all of them", so new content can't
  take one back.
- **Site trophies:** two in the site's own case: *Night Shift* (finish the story) and *Lights On* (heal all eight regions). Fifteen more
  on the boards hub's own shelf, and a collection for Timmy and Timmy's place that only boards progress earns: [REWARDS.md](REWARDS.md).
- **Coming back after a break:** everyone is pleased to see you, the paths are swept, and the first night is a gentle one on
  what you're most likely to have forgotten.

**As built** (DP-10a, 2026-12-24), one sheet with three sides, opened from "Notice board" at the practice from the third night on, or by tapping the board out in front (`ui/board.js`, `rules/goals.js`):

- **Jobs:** 22 kinds (`data/jobs.js`), three up at once: one for the night, one for the day, one that's either. They pay $40 to $90, stay up until they're done, and one can be swapped a day. One that's done waits to be collected, and the button
  at the practice has the count. Nothing is offered that hasn't been explained yet or can't be done.
- **Milestones:** twenty shelves of three (`data/milestones.js`). Sixteen give a keepsake, copper, then silver, then gold, to put up in the practice; four give an instrument each time, twelve in all, found nowhere else (one you
  already had pays $100). What a night finished is on the pay sheet. One that needs a region that isn't built says which. Ten weekly stamps count as one of the three goals on the boards shelf (DP-19).
- **The almanac:** germs (with one true line each from a checked record, `data/almanac.js`), instruments, charms, the hub's ideas (each question's own cue, only once it's been answered), how sure, stories and wrappers. Since DP-18e, people too (everybody met, how well you know them, and their scenes to read again) and letters.
- **"When you say you're sure"** counts this game's answers, shows nothing under twenty of either kind, and gives one line of advice. By subject, it's counted on the device alone (`boards-pocket-v1:sure`), since the save has no room for it.
- **The first night back** after a week or more: germs at 80% of their health, a charm to start with, no mood, Depth or double patient, nine questions in ten from the ones that are due, and nothing new. It never says how long it was.
