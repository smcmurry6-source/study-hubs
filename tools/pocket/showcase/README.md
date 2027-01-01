# Crown Harbor showcase (DP-21b)

Eight minutes with the ending, for Sam to share with friends. **Keep all media outside the repo and off the site.**
[Shot list](shots.md) · [Game brief](../../../docs/boards/game/BUILD.md). The title in the last scene of the original
build was still Deep Pocket. The camera leaves that layer out and the edit puts the Crown Harbor title over the same street. (The game has the right title since 2026-12-30: a new cut can keep the layer.)

## Rebuild

Use the boards branch and an empty work directory outside the checkout. This run used Node 24 with Playwright,
Chromium, FFmpeg with libass and x264, Open Sans, Python 3 with NumPy, Pillow, fontTools and Brotli.
Point MUSIC at the boards game directory from Sam’s connected audio library (audio branch at 379b3c1).
The mix matches recordings to the game's sound list. It does not need a live account or an audio server.

From the repo root, in Bash, with about 4 GB free:

```bash
work=$(mktemp -d)
export CHROMIUM_PATH=/usr/bin/chromium
tool=tools/pocket/showcase
python "$tool/fonts.py" "$work"
node "$tool/title.js" "$work/title"
node tools/pocket/look.js "$work/ui" day pack boss --size laptop --jobs 0,7
node tools/pocket/look.js "$work/ui" pack --size laptop --jobs 8 --still
node "$tool/shoot.js" "$work/rush" gingi redcomplex cavity lodger bruxa shaggy wisdom storm ringmaster finale day0 day1 day2 day3 day4
node "$tool/shoot.js" "$work/rush" calculus
node "$tool/shoot.js" "$work/rush"
node "$tool/board.js" "$work/board"
python "$tool/sheet.py" "$work" "$work"
python "$tool/mix.py" "$work" "$MUSIC"
python "$tool/edit.py" "$work"
python "$tool/finish.py" "$work" "$work"
```

The title shot uses the first automatic transition from Gumwood to Enamel Heights on the New game screen.
The menus are actual screens from look.js on fictional saves. The selected patient, question, loadout and rewards can
change. Check those pictures against the captions before encoding. The night is a montage of separate game states.
The boss payout fixture starts near the end of a fight. The story, fights and practice use the game's scene functions,
drawing one frame at a time with its WebGL engine. Only the in-memory camera clock and final title layer change.
The fight poses, attacks, walks, desk visits and lighting come from the game. No change goes into a player's save.

The edit uses 12 unique frames per second at the game's pixel scale, doubled to 24 fps for the 1080p export.
The first render can take several minutes. Reuse the work directory to continue a stopped render. Start a new one
after changes to timing or pictures. Each section in cut.py lasts a number of bars of a song. The mix plays the
matching parts and times the effects to those sections. finish.py writes the MP4 with chapter markers, checks the
decoded streams and makes contact sheets across the whole cut. Read the pictures in order. Check the sound with

```bash
ffmpeg -nostats -i "$work/Crown-Harbor.mp4" -vn -af 'silencedetect=n=-55dB:d=0.4,ebur128=peak=true:framelog=verbose' -f null -
```

Check the door handle, the hand, the five notes, the clock, the bakery bell and the last note in particular.
The MP4 is the deliverable. Only the tools and shot list belong in version control.

## Dialogue edition

Use the capture steps above through sheet.py. In a fresh work directory, with SciPy and pyloudnorm available
for the game’s voice model, replace the last three commands with the following.

```bash
python "$tool/dialogue.py" "$work"
python "$tool/mix.py" "$work" "$MUSIC" --dialogue
python "$tool/edit.py" "$work" --dialogue
python "$tool/finish.py" "$work" "$work"
```

The same 25 chapters use 51 film panels rendered from the game’s text, font and CSS. The pictures move up to
leave space for the panel. The game’s **Skip** and advance buttons are part of the picture. The story cards at
the start of Maggie’s letter still explain the history a new viewer needs. The other changes are marked in the
[shot list](shots.md). Keep the two edits in separate work directories because the encoder reuses finished chapters.

The original cat, creature calls, Sweet’s first words, the reply in the dark and Linwood’s hum come from the
game’s effects packs. For other lines, chatter.py uses the same voice function as the creatures to make short
vowel sounds specific to each speaker. This added chatter is only in the movie. The score dips under voices,
attacks and key sounds. Check the first two speakers, Mason, the coins, a fight, the letter and the clock.
