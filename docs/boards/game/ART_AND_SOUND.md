# Art, music and sound

**The bar is the prototype.** Sam: "It needs to look super triple a game level of design", and then, on the second version, "I
like it". New art sits beside the prototype's Gumwood and clinic on one sheet and has to look like the same game.

## How the art is made

As in `tools/pocket/bake/` ([how to run it](../../../tools/pocket/bake/README.md)): every character, prop and room is sculpted in code as a 3D model (signed distance fields), rendered
once into pixel sprites that keep their depth, surface direction, material and glow, then lit as the game runs. No image
generators and no bought art. Lanterns, the headlamp and hits really light the scene.

- **One model, many frames.** A pose is a few numbers, so extra animation is cheap to write. A germ gets idle, wind-up, its
  moves, hurt, numb, angry, fall and a small friendly self, about 35 frames, and so does a boss (the recipe below).
- **Read it at arm's length.** Every germ has its own silhouette and one color it owns in its region. Timmy is always the
  lightest thing on screen.
- **Palette:** 8-step ramps in `mats.js`. A region adds up to 12 ramps of its own. Kits, moods, numb and angry are ramp swaps.
- **Light tells the story:** warm is safe, cool is unknown. A region starts dim, and gains lights for good as it heals.
- **Depth:** five layers that move apart as the camera does, fog between them, weather in front.
- **Feel:** anticipation, contact, follow-through on every attack; a short freeze on contact; dust, sparks, squash. The number
  lands with the sound. A right answer is always the best-feeling thing in the game.
- **Text is real text** (Jersey 10 for display, Nunito for reading), never pixels in a picture.

## The recipe for a region

*Written in DP-05 from Gumwood, the first one finished. Copy it for the other seven; change it here first if Sam changes it at the ▲ after DP-06.*

**What a finished region has,** and where each part lives (paths are in `src/boards/pocket/` unless they start with `tools/`):

| Part | Gumwood's | Where |
|---|---|---|
| Ground, houses, far layer, ceiling, foreground | 5 layers | `tools/pocket/bake/env.glsl` |
| Six germs, each with its own silhouette and moves | Gingi, Trep, Fuso, Old Calculus, The Gumboil, and The Red Complex, whose third is Tanny | a `.glsl` each (every region's second tough germ is in `toughs.glsl`), poses in `frames.js`, looks in `world/looks.js` |
| What each turns into, beaten or befriended | 5 small ones, 4 frames each | the same model, smaller |
| Where the boss is fought | the raft and its pool | `raft.glsl`, `world/gumwood.js` |
| Five people to meet | picker, fairy, a hopeful germ, a locked box, two papillae | `props.glsl`, `PROPS` in `world/burrow.js`, words in `data/scenes.js` (another region's: `regions/<id>-scenes.js`) |
| Its person and their three nights | Marlo, 8 faces | `cast.glsl`, `data/story.js` |
| How its story ends | a film of under a minute, once: the raft, the chair, Rosa's desk, the lighthouse | Gumwood's `world/ending.js`, every other region's `world/<id>-film.js` (DP-15) |
| How it heals | 3 levels, front to back, with flags, lamps, people out walking and a flower where each sore place was | `world/gumwood.js`, ramps in `HEALED` |
| Its map picture | one tall drawing behind the path | `village.glsl` (`mappic`) |

**The order that worked:**

1. **Words first** (WORLD.md has the outline): five germs' `hello` lines and moves in `data/germs.js`, the scenes, the story. They say what has to be drawn.
2. **Model a germ standing still**, and look at it at game size beside Gingi and Timmy. Change the silhouette until you can tell who it is from the shadow
   alone. Only then pose it.
3. **Frames.** An ordinary germ has about 33: idle 6, blink 1, numb 3, wind-up 2 or 3, each move 2 to 4, hurt 3, roar 2, fall 4. A boss
   has about 35 to 37, not the 90 first planned: turning, squashing, light and dust in `burrow.js` do the rest. A germ in another's colors (`redtrep`) is free.
4. **Moves.** `moves` in `looks.js` ties each of a germ's moves to a way of doing it in `burrow.js` (`spin`, `dart`, `slam`, `link`, `chomp`...). Use one that's
   there before writing another; every one has anticipation, contact and follow-through.
5. **The place**, a file like `world/gumwood.js`: what moves, what heals at which level, where it bleeds, where the boss stands.
6. **People, person, map picture.**
7. **The staged ending** (below), once everything it's made of is drawn.
8. **Look at all of it** (below), then the tests, then the numbers.

**Healing.** A region's sheet is drawn sore. Its healed version is the same sprites with three ramps swapped (ground, moss, what grows), so it costs nothing to
download. One level comes for each story night, and the ground heals first, then the houses, then the far layer and ceiling. `best['flowers:<region>']`
counts every bleeding place ever cleared, and each one leaves a flower for good. Nothing ever gets sore again.

**Meeting people.** Each of the five can make three of the trades in `data/encounters.js` and offers two of them that night. The trade's numbers never change with
the person; only its name and wording do (a test compares them). Each has one parting line for every way it can end. One joke each, never about being ill.
The plain wording in `encounters.js` says what the trade is for (one instrument fewer means the others turn up more often), and once it's made `ui/gave.js` says what came of it at the top of
the path, until the next stop: what you got, and what that leaves you with. A charm, or an instrument traded for, is picked on a sheet of its own. It stays put while the map scrolls under it, so the next stops are always in view (`inView` in `ui/lamp.js`). `game-play.js --only trades` makes every trade.

**The map** (`ui/trail.js`, in the second script; since 2026-12-30). One path, drawn on a canvas over the region's map picture, which the night is multiplied over so that light brings its own colors back.
The stones light behind Timmy and the lamps come on as he passes them. Whoever is at each stop stands there, in their own frames: germs fidget, a tough germ and the boss tower over the rest, a camp has its fire, the peddler is a snail, and somebody to meet
is only a shape until you get there. It draws itself once a night (1.5 s), and he walks to the next stop (about a second) while the street above goes by. A cleared bleeding point comes up in flowers, the Canals keep what's round the bend under a "?", and Bridgeworks' cable car
flies him over a stop. What's in the air and the colors of each region are in `LOOK`. Motion reduced: the same picture, still. Without the second script it's a plain list of stops (`map` in `ui/screens.js`).
`look.js walk` shoots all of it moving.

**What's asked for next.** The button to press has a gold ring that brightens where it is (`dp-ask`, `dp-beckon` in `ui/pocket.css`). It never hops, and its ring never grows: that sheared against
whatever was next to it, and left loose pixels at the corners. `wrong()` in `game-play.js` fails on any button that moves while it's pointed out. Paper goes under every ivory frame, inside its gold,
because at 125% or 150% zoom the nine pieces of a frame leave hairlines between them.

**The story.** Two to six short lines before a story night and after it's won, 110 words at most a scene, always skippable, told once. A scene missed because the game was
closed is told the next time it opens. Real disease is never the joke.

**A staged ending** (DP-10d). After the third night a region's story ends in a film instead of a talk, made only of pictures the game already has: the region's, the practice's, and the opening's for the sea and the harbor. No new sheet.

- **Words first.** The third night's `after` in `data/story.js` stays the story, and the film takes its lines from there (`said()`), so nothing is written twice and the talk can stand in when the pictures don't come. Lines of its own are for who isn't in the talk: the
  germs, Rosa. At most 110 words and 60 seconds, with time to read each (`game-story.test.js` counts). Every scene starts with an `alt`, for whoever hears it.
- **Four places is enough:** what the germs do now, the patient's last visit, one thing at the practice that belongs to the larger story ([OUTLINE.md](OUTLINE.md) says which, a region), and a last picture with no words.
- **One file, `world/<id>-film.js`,** hung on the region's place in `regions/<id>.js` (`PLACES.<id>.film`, since DP-15: it comes with the region and counts toward its 24 KB). `world/ending.js` has Gumwood's and the tools they share, and its top says what each part is: the beats, what each scene sounds like, which sheets it's drawn from, and a picture of the seconds since the beat began. Nothing is remembered from one picture to the next, so any moment
  can be looked at alone, and `still` says which second stands for the beat when motion is off. `w.land('<region>')` is the region, to `reset()`, make `well()` and `draw()`, `street()` is the harbor's street, `w.practice(0, { folk, cat })` the practice with only the people you name and its front desk clear, `look(x, y, z)` turns a place there into the camera's. `word()` has the capitals and an apostrophe. `sets(k)` can ask the save with `k.has('wrap:<region>')` (since DP-15b): give it a picture for a save that has none of them, too. `desk(k, sweep, o, past)` is the front desk at night with the board of wrappers (since DP-16b): it asks the save which are pinned up, `past` draws what goes by the window, and `PINS` says where each pin is.
- **It comes on by itself:** once the region has a film and no `tune`, `main.js` plays it after the third night and the almanac's Stories page has a button for it. Nothing to add for either.
- **Look at it moving.** `look.js <dir> ending --size phone,small,side,laptop`, then `--moments 12 --beats 9,11 --size scene` for anything that jumps, falls or is handed over, and once in each season (`--only spring`): the practice puts things on its counters.
  A phone sees a third of what a laptop does, so give `who` for whoever has to stay in view. What looking caught in Papilla Meadows': Old Shaggy in front of the bench the scene is about, a bath that left him as brown as before, a glasshouse with no bench because the squares had run out, a hand that came up in front of the table, and a cat bleached white by its own window. What Sam caught in the finale's first films: a cat set down near a lap instead of on it (model the two together, in one picture: `lapcat()` in `finale.glsl`), somebody standing inside a half-open door (the leaf goes behind them, and nobody's in the gap until there is one), and a letter that was a blank square nobody was holding (at this size paper needs lines on it, and hands). Listening by numbers caught one more: a hum that ended 15 dB over where it began. In Bridgeworks': a tiny S that read as a C, A.L. hanging off the edge of its own note, a bag in front of the bowls that go in it, and Gus's coat ending in mid-air on a phone. In the Canals': half the crew behind a mooring pole and out of the picture, a tiny S that read as a comma, and Timmy cut off at the eyes. In Enamel Heights': a lamp nobody could see for its own light, footprints lost in white snow, and passersby walking through a night that was meant to be empty. In Echo Caverns': words smeared because each letter stood on half a pixel (round the place, then add), pins drawn over the words they hold up, a white building behind Timmy that read as a tooth of his, two bowls that read as one, a cat that shut its eyes when it should have opened them, and a lamp under a button at 320 px. In The Red Line's: a bell that broke into stripes when it swung (slide its rows, don't turn them), a folded coat that read as a box, blinds down over the night the scene is about, a hill as round as a bowl, and a rail that stopped in mid-air on a phone. In The Night Fair's: a red coat that came out black, because squares are painted in the order they're called and its outline came last (outline first, then fill), a tent whose stripes leaned the wrong way, a finale frame with the mask already off, a lamp so bright on the board that it washed out the words it was reading, a ribbon over half of a card that made two eyes of its letters, and, only in the recording, somebody out for a stroll who stopped in the one seat that's meant to be empty (`film()` in `world/fair.js` keeps them to the ends). In Gumwood's: the raft behind the grass, Timmy in front of Rosa, a bowl drawn over the spring flowers, a raft that hardly moved.
- **For Sam:** `node tools/pocket/sounds.mjs`, then `node tools/pocket/reel.js <out.mp4> --region <region>`, about three minutes. It has its sound, and doesn't stutter however slow the machine is.

**What it may weigh.** 700 KB for everything a region downloads. Gumwood is about 685: 563 for its own sheet and 122 for its layers, which are in a sheet of
their own (`burrow`). Every sheet is two pictures, which about halves it ([the baker's README](../../../tools/pocket/bake/README.md)). What makes a
sheet heavy is frames of big things: check with `python3 pack.py <sheet>`, which prints both sizes, before posing a second boss-sized germ. Fine texture weighs more
than size does.

**The renderer's limits.** At most 63 ramps can be baked in (`mats.js`); 64 and up are reached only by swapping as it's drawn, at most 4 swaps a
sprite. So bake a germ in the three slime ramps (15, 16, 17) and give it its own colors in `looks.js`: numb, angry and befriended then come free.

**Hats and companions** (DP-10). A kit is one hat and one swap of colors, not a second Timmy. The hats are in `hats.glsl`; `node heads.js` works out where Timmy's head is in every frame (`world/heads.js`), and
`world/wear.js` stands the hat there. A small germ who comes along is baked small, three pictures (sitting, breathing, a hop): `palG`, `palT` and `palF` for Gingi, Trep and Fuso, in
`frames.js` and `full.js`. `pal()` in `looks.js` finds the right one by the germ's sheet, and anybody without their own is a small Gingi in their colors (their `looks.js` entry). A region's brief bakes one for each of its three small germs whose shape is
its own, and gives each four fireside lines in `data/pals.js`.

**Look at it**, all of it, before calling it done:

```bash
node tools/build-boards.js
node tools/pocket/look.js <dir> moves <germ> <germ>...                       # every move, a fall and a new friend, frame by frame
node tools/pocket/look.js <dir> talk map meet hello boss --size phone,small,side,laptop --region <region>
node tools/pocket/look.js <dir> pack moods --size phone,laptop             # kits, companions, the three choices, Depths; and all sixteen moods
```

What looking caught in Gumwood and no test did: the map hid its own boss on a laptop, a goodbye swung the camera about, and a big portrait pushed the button off a short phone.

**What moves slowly mustn't shimmer** (Sam, 2026-12-30: "a weird scanning effect"). A sprite turned a degree or two is redrawn on the pixel grid, and its rows jump one after another as it swings. Lanterns, and the Red Complex's raft, move whole pixels and stay upright; only the rope bends.

**Then the tests.** `game-data.test.js` checks a region as soon as it has scenes or a story: everyone in it is drawn, five people with true numbers, the story's length,
and the weight, of its pictures and of its script.

**How a region is wired in** (DP-11, Enamel Heights; copy its lines). `main.js` and `burrow.js` name Gumwood only as the first one.

1. **What the game needs before the region is fetched** stays in the first script: its row in `data/regions.js`, its person in `data/patients.js` (`rule` is the box on tonight's sheet that says what's different there), its germs' numbers in `data/germs.js`, the small one who can come along (`PALS` in `world/looks.js`), its rule in `rules/fight.js` with an event `act.js` shows, and its `TELLS` in `rules/talk.js`.
2. **Everything else is the region's own script,** `regions/<id>.js`, built to `game/<id>.js` by itself because it's there: its place (`world/<id>.js`), how its germs look and move (`world/<id>-looks.js`, since DP-13), its frames (`regions/<id>.json`) and its five people (`regions/<id>-scenes.js`). At most 24 KB gzipped (`GAME_REGION_LIMIT`).
   A place may set `ways` (how its own germs move, beside the shared ones in `burrow.js`) and `glare` (how bright lamps burn there: snow is white, and Gumwood's washed it out).
3. **Its story, what there is to notice, headlines and callbacks** go in `data/`, which is in `more.js` or `talk.json`.
4. **Its sheet:** a function in `tools/pocket/bake/pack.py` and a line in its `REGIONS`, which writes `regions/<id>.json`. `engine.js` gives it Gumwood's slot in graphics memory (`PLACE`), so the last region is let go.
5. **To look at:** `look.js ... --region <id>` and `game-play.js --only region`. The tests load every script in `regions/` by themselves; `game-data.test.js`'s "a region that's built is whole" says what's missing.
6. **Its loading screen:** a row in `LANDS` (its walls, what's stuck in them, what's in the air) in `src/boards/pocket/trip.js`, three short lines in `data/loading.js`, and its picture from `tools/pocket/bake/trip.js`. Then `look.js ... trip --region <id>`. A loading screen has to be about where it's going (Sam, 2026-12-30).

What looking caught at the Night Fair: the Ringmaster's face behind the bubble on a phone, a fortune teller hidden by her own glass ball, a germ whose head was inside the cannon, a balloon cut off by its frame, and somebody small out for a stroll straight through the middle of a boss fight.

What looking caught on the Red Line: a bell cord that hung in front of Timmy's face, stations so pale they washed out the map, a jump that went off the top of a laptop, the tunnel's wall ending below its roof on a tall phone, and a boss filmed in the wrong region (`look.js moves` needs `--region`, too).

What looking caught in Echo Caverns: pillars cut off flat at the top of a tall phone, the pieces of Old Wisdom hanging in the air after they'd come off, rings that read as a chain, two garlands tied to the same mast, and a dark patch over a candle that smudged whoever stood in front of it.

What looking caught in Papilla Meadows: a mushroom that grew where nobody could see it (behind the ground, then inside Timmy's face), neighbors out for a walk behind the grass, a new function with the same name as Timmy's outfit, and things to tap that were behind his head.

What looking caught in Bridgeworks: a sun that read as a Christmas ornament until it was cut into stripes, a cable drawn as broken dashes (`Y()` points down, so a slope's turn is the other way round), a ride in the cable car that nobody would ever have seen, because arriving put everything back first, and notes pinned upside down.

What looking caught in the Canals: a portrait that was a blank square because the picture had another name than the person, lanterns on cords tied to nothing, and dark letters cut in dark stone.

What looking caught in Enamel Heights: lamps that burned holes in the snow, icicles that shattered into squares, germs off center in their squares on a laptop's map, and a rule nobody could see, two Block gone with no word about it.

## Menus

**Every menu is a place, not a box** (Sam, 2026-12-30 and 2027-01-01). Since 2027-01-01 that's all of them:

- **The drawing table** (`ui/scene.js`, `kind: 'wood'`): Build. Rooms is a blueprint of the practice you pick rooms on, and a built one is in color (`ui/rooms.js`); Decor is a catalog with color tabs (`ui/decorate.js`); People is a rack
  of badges (`ui/people.js`); Town is a jar and a board of postcards (`ui/fund.js`). One click looks, and the card beside it has the button that buys. So nothing is bought by a stray click, and what you can't afford can still be read.
- **Cork, shelves and steel**: the notice board (`ui/board.js`), the library's two shelves of spines (`ui/library.js`), and Settings, the operatory's control panel (`ui/settings.js`): a dial for how hard it is, a small screen that
  plays what that means, and switches with lights.
- **A board on two ropes** (`ui/signs.js`), in the region's own frame: the way down, the camp, the peddler, a stranger, the stalls. By day the waiting room is a steel tray of photographs. What you win is dealt as cards across the whole
  picture on a computer, and listed on the board on a phone.
- **How a sheet gets one:** a new one calls `scene(page, {...})`. A plain `page.sheet()` with one of the marks in `signs.js` (`SIGN`, `DAY`, `TOWN`, `[data-take]`) is dressed as it opens, with nothing to do. All of it is in `desk.js`.
- **The props** (hammer, jar, badge, stamp, dial, switch and the rest) are baked: `tools/pocket/bake/desk.glsl`, `menu-desk.webp`, used as `prop(name, size, frame)`. Whole pixels at every size, as with every frame.
- Ropes, cards and lamps arrive once, then hold still; with reduced motion they're simply there.

## What has to be drawn

| | Pieces | Size, at most |
|---|---|---|
| Timmy | 14 animations, 6 kit outfits, 60 instruments in hand by family, headlamp | 200 KB |
| Each region (8) | Ground, houses, far and near layers, ceiling, weather, 12 props, healed version, 6 germs, map backdrop | 820 KB |
| Clinic | 14 rooms at 3 levels, yard, street, four seasons. *DP-08b: the first two rooms, what grows on the lawn and everyone in them 38 KB, the other rooms and the wreck 156, the yard 112, a season 5 to 21, of which only one is ever fetched* | 500 KB |
| People | 9 regulars, 6 staff, 16 patients from parts, Mason the cat: walk, sit, lie, talk. *DP-07: eleven busts with five faces each, colored by `data/people.js`, two children and the thank-yous: 67 KB, fetched the first time by day. DP-09a: the staff and eight regulars are the town's builds in their own colors (`data/town.js`), with Mason (`floss`), the basket and the keepsakes on the same sheet, 72 KB in all* | 200 KB |
| The opening | Graduation hall, ferry and harbor, the dark practice; Timmy in cap and gown ([OPENING.md](OPENING.md)) | 400 KB, only if watched |
| Decorations | 120 pieces, 4 turns each. *DP-09: all of them are 63 KB on one sheet, a turn being the mirror of another, and 5 KB of words and numbers* | 300 KB, by set |
| Icons | 60 instruments, 40 charms, 16 moods, 12 rooms | 150 KB |

Only what is on screen is downloaded: about 1 MB for the clinic and the first fight, then each region the first time you go.
Finished, the game is about 7 MB in all, and nobody ever downloads it in one go.

## Music

Written for the game, note by note, as code, then rendered ahead of time through recordings of real instruments. **Checked
2026-12-23:** FluidSynth and the MuseScore General and FluidR3 instrument libraries install in a cloud session with `apt-get`
(both MIT-licensed; confirm and credit them on the About page). The FFmpeg in the image does the mastering.

- **One melody runs through everything:** five notes for Timmy, first heard on the title screen. Every region plays it in
  its own way, the bosses twist it, the finale gives it back whole on one piano.
- **Layers.** Each region has a calm track and a fight layer, the same length, tempo and key, playing together. The fight
  layer fades in with the first question, and a third touch of color comes with four right in a row. A question on screen
  turns everything down and takes out the melody, so you can think.
- **Thirty-five tracks at launch,** about 50 minutes: title; the opening (the main theme, arranged to its five scenes); clinic by morning, evening and night, three songs each; eight regions, two songs each,
  all with their fight layers; four boss themes (one for each act and the Ringmaster); the fair at 3 am; the finale; the pay and "Pocket cleared" stings.
  The ten radio tunes from decoration sets are short.
- **Not wearing out:** loops of 70 to 90 seconds, two different middles chosen as it plays, and quiet gaps with only the place's
  own sounds.
- **More than one song a place, and music that reacts:** the next section.
- **Made well:** human timing and loudness, real rooms (a small hall by region), no two instruments fighting for the same
  range, mastered to -16 LUFS with peaks under -1 dB, checked on phone speakers and headphones by measurement and by Sam's ears.
- **What there is** (DP-06, 2026-12-23): the main theme, Gumwood (calm and fight), the clinic's morning, evening and night, and the boss theme, each about a minute
  and a half with two middles, in [`tools/pocket/music/`](../../../tools/pocket/music/README.md), which is where a region's music and voices are added. `sound/player.js` plays a song in
  sections of eight bars, a file for each layer, so nothing loads until it's needed. One boss theme so far; the other acts' come with their regions.
- **Sam approves** the main theme and Gumwood before the rest is written. An agent can't hear: it checks loudness, balance,
  clicks and loop points by measurement, and Sam is the judge of whether it's any good.

## Fresh, and listening to you

Sam, 2026-12-23: "it would be good for it to have like a couple different options that just kind of cycle, just so things feel a little bit
more fresh, and kind of like soundtracks that respond to kind of what's going on in the game [...] change like pace or tone or that kind of thing."

**Cycling.** The clinic plays its three songs for that time of day in a shuffled order, never the same one twice running, with a quiet gap between.
A region has two, and a night picks the one you didn't hear there last time and keeps it, so a night still downloads one region song.

**Reacting.** All of it is in the game since DP-10c (2026-12-24), for Gumwood, the boss and the practice. *Name* is what the player calls it (`face()` in `sound/player.js`) and a song calls the part it plays it with.

| What's happening | What the music does | Name |
|---|---|---|
| A question is on screen | The melody steps out at once, and the drums drop to a third. It's back on the first bar after | `asking` |
| A fight starts | The fight layer joins | `fight` |
| Four right in a row | A bright extra part joins | `run` (`spark`) |
| A boss gets grumpy | Its fight layer comes in | `grumpy` |
| Eight in a row | The five notes ring out over the top, once | `five` |
| You're low on health | Drums drop to one soft, low pulse, and the harmony darkens. It lifts when you heal | `low` |
| The last germ is nearly down | The band builds, and the last hit lands on a chord | `build`, `end()` |
| A boss's last quarter | A faster section, about 10% up, in a higher key, with the whole band. It settles while a question is up | `last` |
| Winning, or losing | It resolves into the win, or thins to one instrument that plays you home. Never a sad trombone | `end()`, `home` |
| Camp, peddler, encounter | The same song on fewer instruments: a kalimba by the fire, a wheezy squeezebox for the snail | `camp`, `peddler`, `encounter` |
| A region heals | Its song gains an instrument for each story night, for good, as it gains lights | `grown()` (`grow`) |
| Story scenes | The scene names a mood (warm, uneasy, funny, sad) and the bed follows | `mood()` |
| Season and weather by day | A small color on top: sleigh bells and celesta, rain on wood, a lazy guitar, a low clarinet | `color` |

**The rules.**
- **Reading comes first.** While a question or explanation is up, nothing speeds up, builds or gets louder, whatever the fight is doing. The faster sections play
  only while you use instruments and the germs move. There is no clock in this game, and the music must never sound like one.
- **It never gives anything away:** nothing changes before the verdict that could hint whether an answer is right.
- **Changes are musical.** They land on the next bar, in key, and hold at least four bars, so health going up and down doesn't flap.
- **Pace is played, not stretched.** A faster part is its own rendered section. Speeding up a recording would raise its pitch and sound cheap.
- **Few at once:** the bed and at most three layers, within the memory limit in [TECH.md](TECH.md). When two things ask, the more urgent one wins: a
  boss's last quarter, then low health, then a run.

**As built** (DP-10c, 2026-12-24). 44 songs and parts, 309 files, 37 MB on the audio site, of which a night downloads about 2 MB.

- **Two ways to answer.** A *layer* plays with the song and comes in on a bar (`fight`, `spark`, `build`, a season's color, `bed0` to `bed3` for how healed a region is). A *mode* is a small song of its own in the same
  key and pace, cut to on a bar (`gumwood_low`, `gumwood_camp`, `boss_last`, `story_sad`...): that is how the pace can really change. `modes` in the song's entry names them, and a song without one hears the next thing down.
- **When.** The player works out the first bar it may land on, fetches what it needs first, and lands it there or on a later one. A change holds four bars. Only the boss's last quarter may settle while a question is up;
  a loss doesn't wait for the four, and the opening's cuts don't wait for a bar (`snap`).
- **The practice:** three songs for each time of day out of a shuffled bag, 18 seconds of quiet between, and a finished set's radio tune (`radio_<set>`) takes its turn with them: first right after the set is done, or when it's tapped
  in the almanac's Radio page. **Gumwood:** two songs, a night each (`heard:gumwood` in the save).
- **The opening** has the main theme arranged to its scenes: the hall, one piano for the mail, the ferry, the door, the desk (`HEARD` in `ui/opening.js`).
- **Checked by** `node tools/ci/game-music.js`: a scripted night down every row of the table, on plain tones, with what the player says it did held against what is heard. `python3 tools/pocket/music/check.py` measures the real ones. Nobody but Sam has listened.

**A region's music, from DP-11 on** (copy Gumwood's lines in `tools/pocket/music/`):

1. Two songs in `songs.py` or `others.py`, each with bed, tune, fight and spark in four sections, both under 1.6 MB for bed, tune and fight. Not the same key, or pace, or band.
2. In `moods.py`: `low`, `home`, `camp`, `peddler`, `encounter`, a `build` layer, `five`, and the four beds it grows through, for both songs; they stay under 0.5 MB a song. The boss's act theme has `low` and `last`.
3. `CYCLES` gets the region's two. Then `render.py`, `check.py` until nothing is surely wrong, `push.mjs`.
4. Its effects in `fx.py`, a pack `fx-<region>`: each germ's voice and its roar (named by `voice` in the region's `-looks.js`; list the roars in `BIG` in `player.js`), and what only that place does. Its air, `air-<region>`, a loop with nothing in it you'd notice twice, and
   `air-<region>3` if it's different once all three nights are won (the Heights' wheel stops). Nothing else has to be wired: `below()` in `main.js` asks for whatever has the region's name.

**Enamel Heights'** (DP-11b, `heights.py`): the first in E minor at 108, on glass, harp and a dulcimer; the second in F sharp minor, in six, a music box over a tower bell. A song may set `beats` (6 to a bar), and `fights()`, `stops()` and `heals()` in `moods.py` take the
players' names (`who`, `sings`, `band`) and the lonely tune, so a region sounds like itself in every mode. A bar of six is longer: watch the 1.6 MB, and let harps ring no longer than their chord.

**The Canals'** (DP-12b, `canals.py`): the first a tango that walks, in C minor at 116, on a bandoneon over a plucked bass, and Juno whistles its third section; the second a boat song in F minor, in six, on an oboe, which a fight turns into a tarantella. The water is an electric piano, high up, that never
plays two bars the same way. A strum of the same kind as the tune hides it (a mandolin under a mandolin): turn the strum down there.

**Bridgeworks'** (DP-13b, `bridges.py`): the first a march for a town that's always being mended, in C major at 126, on a clarinet, a cornet, a trombone and a banjo by turns, over a tuba and a banjo that goes round like gears; the drums are clock and workshop: blocks, an anvil, a tick that won't stay on the beat. The second is the
night shift, in B minor at 88: a hymn over wheels going over joins, which a fight turns into a gallop. A slow song's modes weigh more, since their bars are longer: `bridgeworks2_home` goes a little faster than the song to fit in the 512 KB.

**Papilla Meadows'** (DP-14b, `meadows.py`): the first a stroll with a swing to it, in E major at 102, on a flute, a recorder, a viola and a marimba by turns, over a marimba, blown bottles and a koto; frogs keep the time. The second is a waltz in six, in D flat at 136, on a panflute, which a fight turns into a frogs' jig. In six at that length
there's almost nothing to spare: 1,637 of 1,638 KB, so a note more means a tempo up. Low winds don't reach a phone's speaker: `papilla2_low` lost 7 dB there until its lonely tune went up an octave.

**Echo Caverns'** (DP-15b, `caverns.py`): the first is evensong, in E flat minor at 92: a choir over bowed metal and deep drums, and the back of the cave sings each phrase again; in the third section somebody is at the organ with the five notes upside down, and the echo gets there first. The second is what's on the radio at three in the morning, in A minor at 120, with a swing to it:
a bass that walks, somebody snapping their fingers, and bats. New in `band.py`: `ahhs`, `organ` and a room called `echo`. A slow song with a long echo runs out of room in its modes, not in the song: 1,467 of 1,638 KB, but 510 of 512 for what reacts.

**The Red Line's** (DP-16b, `trains.py`): the first is the train going, in B flat minor at 112: brushes that never stop, a bass that goes lub-dub instead of walking, and somebody two carriages along with a harmonica; in the third section it's in the long tunnel, and the bass has the tune. The second is the sleeping car, in A flat at 96, with a slow swing to it:
a tenor saxophone, a bass that climbs each chord and comes down again, and a heartbeat that goes twice as fast in a fight. New in `band.py`: `harmonica`, `jazz`, `slapbass`, `tenor` and a room called `redline`. The songs are 1,373 and 1,496 of 1,638 KB, and what reacts 419 and 458 of 512.

**The Night Fair's** (DP-17b, `fairground.py`): the first is the carousel, a waltz in A at 162, on a calliope, a music box and a fairground organ. The second is the show at eight, in C sharp minor at 132, on its toes, and off at a gallop in a fight. **The five notes are the point of it:** until the first of Pip's nights is won, the calliope in the bed has Timmy's five notes the wrong way round,
and the bulbs really are backward, each note swelling up out of nowhere and stopping dead (`flip` in `render.py`, the layer `sore`). After it they're the same notes, forward. New in `band.py`: `calliope`, `clapping` and a room called `fair`. The songs are 1,362 and 1,164 of 1,638 KB, and what reacts 423 and 357 of 512.

**The end of the story's** (DP-18d, `homeward.py`): `linwood`, the last night's, in F at 72 on a piano, a clarinet, a cello and a music box, which has four of the five notes until the last two layers are clean; and `homeward`, the films', whose own face is the title's tune with all eight regions in it. What has to land with a picture
(the hum, the clock, the lighthouse) is an effect in `fx-homeward`. The last night's song is 1,612 of 1,638 KB (`dusty` in `render.py` keeps it there).

## Sound effects

About 90, each with three variations so nothing repeats exactly. Built the same way: layered from recorded and modeled
sources ahead of time, never raw beeps.

- **Families:** tap, card, coin and page; each instrument family; block, numb, dose, tartar cracking; every germ's voice (a
  few grumbles each, pitched by size); footsteps by ground; doors, kettle, cat, snow; each region's air. *The practice also has rain, wind, birds and crickets, about 100 KB each (DP-08c).*
- **The right-answer sound** climbs one note for each right answer in a row, in the key of whatever is playing.
- **The wrong-answer sound** is soft, low and short. Never a buzzer.
- **Mix:** the voice of the moment is loudest, at most 12 at once, music dips under big hits.
- **68 are made** (DP-06), and a region's own with each region (Enamel Heights: five voices and roars, the fizz, the wheel, a step in snow; the Canals: five and their roars, the side canal, an oar, somebody whistling; Bridgeworks: five and theirs, the rattle and what it knocks out of your hand, rubber, a grind, the cable car, a clock being wound, somebody humming; Papilla Meadows: five and theirs, a coat coming up and wiped off, a sleeper struck, a web cut, the mushroom opening, the whole meadow humming; Echo Caverns: five and theirs, the room lit by an answer and put out by one, a film developing and fading, Nerve charged and spent, wings, a piece of Old Wisdom coming off, the dark saying good night, a calliope backward; The Red Line: six and theirs, the brakes, leaving on the dub, a whistle, a coupling let go, steam, a spill, the needle climbing and falling back, a bell rung for a stop, music up a hill, a crayon; the Night Fair: five and theirs, toffee pulled and let go, a ticket torn, a shutter down and up, a tooth wobbling and wailing, a mirror glinting and breaking, a whip that's only toffee, a fanfare for each act, clapping with nobody there, a stall won and lost, five notes through a gap in somebody's teeth, nine rows of lamps going out, a mask coming off, somebody very small, and a sentence read out). A germ that doesn't just vanish says how it goes with `frees` in its looks (a car of The Storm's is uncoupled). In the code: `sound.play('name')`, or `w.sfx('name', x)` from a scene, where x is how far left or right it comes from. `game-data.test.js` fails
  on a name nobody made.

## Playing with sound

- The first time, the title asks: **Play with sound** or **Play quietly**. The speaker button is always on screen, and music and
  effects have separate sliders. The choice is kept.
- iPhones: the audio session is set so the silent switch and the student's own music are respected where the browser allows. So a phone on silent hears nothing, and the game can't tell: on an iPhone or iPad the title's button says to
  turn silent mode off, and Settings says what the sound is doing (`doing` in `sound/player.js`: off, loading, held back, not downloaded, playing).
- **With sound off, no sound is downloaded.** Everything a sound says is also shown.
- The arcade's "No beeps" rule doesn't cover this game (Sam, 2026-12-23): [arcade-skins](../../../vault/rules/arcade-skins.md).
