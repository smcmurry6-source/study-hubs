# The prototype Sam approved (2026-12-23)

One fight and a glimpse of the clinic. The start of the game's code and the bar for its art. Deleted at launch (DP-22).

- `deep-pocket/`: the page itself. Serve the folder and open `index.html`. `logic.js` the rules, `world.js` the scenes,
  `engine.js` the renderer, `audio.js` the live synth sound (to be replaced), `questions.js` 42 perio questions copied from the bank
  (the real game never copies any), `art.js` and the three `.webp` sheets the baked sprites.
- `bake/`: the sprite baker. `node full.js <job>,<job>` renders jobs (the list is in `full.js`; run slow ones side by side), then
  `python3 pack.py pocket|burrow|clinic`, then `python3 pack.py` for `art.js`. After a color change in `mats.js`, only the last
  step. Needs Playwright's Chromium, Pillow and NumPy. Raw renders go to `bake/out/`, which git ignores.
- `t/`: `node t/look.js fight-d prac-p title-d` takes stills (`-d` laptop, `-p` phone); `node t/r2.js desk|phone|lose|keys|real|realp` and
  `node t/r3.js` play it through; `node t/sim2.js` measures balance.
- `lib/`: the two fonts for the tests (Jersey 10 and Nunito, SIL Open Font License).
