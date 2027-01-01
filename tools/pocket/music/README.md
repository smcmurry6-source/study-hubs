# Deep Pocket's music and effects

What the game plays, made from code: [ART_AND_SOUND.md](../../../docs/boards/game/ART_AND_SOUND.md) is the brief,
[player.js](../../../src/boards/pocket/sound/player.js) plays it. **Nothing rendered is ever committed**
([no-narration-in-the-repo](../../../vault/rules/no-narration-in-the-repo.md)): `out/` is ignored, and `python3 render.py` makes all of
it again, the same to the byte with the same versions of the tools (the seeds are fixed).

```bash
apt-get update && apt-get install -y fluidsynth fluid-soundfont-gm musescore-general-soundfont lame
pip install numpy scipy pyloudnorm
python3 render.py                    # everything, some minutes; or name songs or packs (`fx-enamel air-enamel`), or `fx` for all the effects and the air; `list` writes the list only
python3 check.py gumwood             # what can be measured of a song: loudness, peaks, spectrum, the tune over the bed, joins, rubs
node ../../build-boards.js           # render.py rewrote src/boards/pocket/sound/list.json, which the game is built with
node ../push.mjs                     # puts it on the audio site and turns it on (its pull request there has to have merged)
```

| File | |
|---|---|
| `band.py` | The notation, the players (recordings of real instruments, through FluidSynth), their timing and touch, the rooms, the mix |
| `songs.py` | The score. A song is four sections of eight bars (a, b, and c or d), each played by the parts in its `mix` |
| `heights.py` | Enamel Heights' two songs |
| `canals.py` | The Canals' two songs |
| `bridges.py` | Bridgeworks' two songs |
| `meadows.py` | Papilla Meadows' two songs |
| `caverns.py` | Echo Caverns' two songs |
| `trains.py` | The Red Line's two songs |
| `fairground.py` | The Night Fair's two songs |
| `homeward.py` | The end of the story: the last night's song, and the films' |
| `others.py` | Gumwood's second song, two more for each time of day at the practice, and the ten radio tunes |
| `moods.py` | What makes the songs listen: the modes (low health, a boss's last quarter, home, the camp...), the build and season layers, the beds a region grows through, the stories and the opening; and `CYCLES`, which songs share a place |
| `fx.py` | The effects, each made three times (`EFFECTS`: how loud, which file, how much echo), the air of a place, and what's outside the practice (rain, wind, birds, crickets) |
| `render.py` | Plays it all, masters it (bed and tune at -16 LUFS), writes `out/*.mp3` and `sound/list.json`. `kind()` picks each file's quality and rate, which is what keeps a night's song under 1.6 MB |
| `check.py` | The measurements |

- **Layers.** `bed` always; `tune`, which steps back while a question is up; `fight`; `spark` at four right in a row. In the boss's song
  the fight layer waits until it's grumpy.
- **Backward:** a part marked `flip` is played as a tape is, each note swelling up and stopping dead, where it's written. The layer `sore` is only in the bed of a place that isn't well yet (`bed0`): the Night Fair's calliope.
- **A new region** (from DP-11): two songs and their reacting parts, as the recipe in ART_AND_SOUND.md ("A region's music") says; its
  germs' voices, each with a roar, in a pack of their own in `fx.py` (`fx-<region>`), named by `voice` in `world/looks.js`; its air (`air-<region>`).
  The player asks for each by the region's name. `fx-gumwood` always loads too: the shared moves and the boss are in it.
- **One render at a time.** Each run writes `list.json` when it ends, from the code it started with. `python3 render.py list` writes it again from what's in `out/`.
- **Timmy's five notes** are C F G C A over F. Every region has them somewhere.
- **A new effect** is played as `sound.play('name')`, or `w.sfx('name', x)` from the scene. `tools/ci/game-data.test.js` fails on one that
  is played and not made, and on one that is made and never played.
- **Changing no sound, but needing the files** (the play link, a recording): `node tools/pocket/sounds.mjs` fetches them from the audio site. A second render isn't the same to the last byte.
- **What nobody has checked** is how it sounds: an agent can measure, not hear. Sam's ears decide.

**Credits** (both fonts are under the MIT license; the About page names them when the game goes live, DP-22): FluidR3 GM by Frank Wen;
MuseScore General by S. Christian Collins. The music is written for the game.
