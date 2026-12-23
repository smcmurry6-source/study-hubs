# Art, music and sound

**The bar is the prototype.** Sam: "It needs to look super triple a game level of design", and then, on the second version, "I
like it". New art sits beside the prototype's Gumwood and clinic on one sheet and has to look like the same game.

## How the art is made

As in `tools/pocket/bake/` ([how to run it](../../../tools/pocket/bake/README.md)): every character, prop and room is sculpted in code as a 3D model (signed distance fields), rendered
once into pixel sprites that keep their depth, surface direction, material and glow, then lit as the game runs. No image
generators and no bought art. Lanterns, the headlamp and hits really light the scene.

- **One model, many frames.** A pose is a few numbers, so extra animation is cheap to write. A germ gets idle, talk, wind-up, two
  attacks, hurt, numb, angry, fall and befriended, about 40 frames. A boss gets about 90.
- **Read it at arm's length.** Every germ has its own silhouette and one color it owns in its region. Timmy is always the
  lightest thing on screen.
- **Palette:** 8-step ramps in `mats.js`. A region adds up to 12 ramps of its own. Kits, moods, numb and angry are ramp swaps.
- **Light tells the story:** warm is safe, cool is unknown. A region starts dim, and gains lights for good as it heals.
- **Depth:** five layers that move apart as the camera does, fog between them, weather in front.
- **Feel:** anticipation, contact, follow-through on every attack; a short freeze on contact; dust, sparks, squash. The number
  lands with the sound. A right answer is always the best-feeling thing in the game.
- **Text is real text** (Jersey 10 for display, Nunito for reading), never pixels in a picture.

## What has to be drawn

| | Pieces | Size, at most |
|---|---|---|
| Timmy | 14 animations, 6 kit outfits, 60 instruments in hand by family, headlamp | 200 KB |
| Each region (8) | Ground, houses, far and near layers, ceiling, weather, 12 props, healed version, 5 germs, map backdrop | 700 KB |
| Clinic | 14 rooms at 3 levels, yard, street, four seasons | 500 KB |
| People | 9 regulars, 6 staff, 16 patients from parts, Floss: walk, sit, lie, talk | 200 KB |
| Decorations | 120 pieces, 4 turns each | 300 KB, by set |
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
- **Twenty tracks at launch,** about 30 minutes: title; clinic by morning, evening and night; eight regions (two layers each);
  four boss themes (one for each act and the Ringmaster); the fair at 3 am; the finale; the pay and "Pocket cleared" stings.
  The ten radio tunes from decoration sets are short.
- **Not wearing out:** loops of 70 to 90 seconds, two different middles chosen as it plays, and quiet gaps with only the place's
  own sounds.
- **Made well:** human timing and loudness, real rooms (a small hall by region), no two instruments fighting for the same
  range, mastered to -16 LUFS with peaks under -1 dB, checked on phone speakers and headphones by measurement and by Sam's ears.
- **Sam approves** the main theme and Gumwood before the rest is written. An agent can't hear: it checks loudness, balance,
  clicks and loop points by measurement, and Sam is the judge of whether it's any good.

## Sound effects

About 90, each with three variations so nothing repeats exactly. Built the same way: layered from recorded and modeled
sources ahead of time, never raw beeps.

- **Families:** tap, card, coin and page; each instrument family; block, numb, dose, tartar cracking; every germ's voice (a
  few grumbles each, pitched by size); footsteps by ground; doors, kettle, cat, snow; each region's air.
- **The right-answer sound** climbs one note for each right answer in a row, in the key of whatever is playing.
- **The wrong-answer sound** is soft, low and short. Never a buzzer.
- **Mix:** the voice of the moment is loudest, at most 12 at once, music dips under big hits.

## Playing with sound

- The first time, the title asks: **Play with sound** or **Play quietly**. The speaker button is always on screen, and music and
  effects have separate sliders. The choice is kept.
- iPhones: the audio session is set so the silent switch and the student's own music are respected where the browser allows.
- **With sound off, no sound is downloaded.** Everything a sound says is also shown.
- The arcade's "No beeps" rule doesn't cover this game (Sam, 2026-12-23): [arcade-skins](../../../vault/rules/arcade-skins.md).
