---
type: task
status: review
hub: boards
created: 2026-12-23
requested-by: Sam
due: 
waiting-on: Sam (playing the prototype)
agent: Claude Code
pr: https://github.com/smcmurry6-source/study-hubs/pull/684
---

# Deep Pocket: the boards hub's game, in place of Chairside

## Goal

Replace Chairside, the boards hub's game, with one that is "super high quality, addictive, satisfying, super fun, and
immersive" (Sam, 2026-12-23: "I really dont like the game we have made right now and i want to come up with something to
replace it"). By day you build a small dental practice; by night Timmy goes down into a patient's gum pocket and clears
the germs out. Only answering boards questions earns anything.

## Context

- Hub note: [boards](../hubs/boards.md). Chairside is on `claude/boards-hub`, never released.
- What Sam said, in order: "Would it be possible to do the dream practice and dungeon game?"; "yes build the one fight
  prototype with the practice glimpse"; then, while it was being built in 3D, "I would rather it be a super cozy pixel
  art vibe". So: pixel art, warm and lantern-lit, a grumpy germ rather than a monster.
- **The prototype** (private to Sam): https://claude.ai/artifact/USTAaojmsJ4qHvuRdFSsGV. Its files are the source
  (`logic.js` the rules, `world.js` the scenes, `engine.js` the renderer, `audio.js` the sound, `game.js` the page). It has
  42 perio questions from the boards bank and saves nothing outside the browser.
- **The art, second version** (Sam, 2026-12-23, on the first: "I think your pixel art design needs some work. It needs to
  look super triple a game level of design. Also the view of the dental clinic should be different"). Every character and
  room is sculpted as a 3D model in code, baked once into pixel sprites that keep their depth and surface direction, and
  lit as the game runs (WebGL2, no library). The clinic is seen from above at an angle, its rooms open, with patients and
  staff walking around; that view was the agent's pick, Sam hasn't confirmed it. The baker (GLSL models, a Playwright
  renderer, Python packing) is kept with the prototype as `baker-source.txt`, one file split by `=====FILE name=====` lines.
- **Size:** three sprite sheets, about 1 MB together, plus the code. The hub's limit for a game is 110 KB gzipped, so
  this needs Sam's OK or a cut, and must load only when the game opens.
- **How a fight goes:** each turn is one question. Right gives 3 energy and heals 3; wrong gives 1. "I'm sure" and right
  charges the next hit (double); "I'm sure" and wrong doubles the germ's next attack. Energy plays instruments (scaler,
  handpiece, rubber dam, lidocaine, antibiotic, mouth mirror). At half health it gets extra grumpy, and questions missed
  earlier in the fight come back, worth more. A lost fight keeps what the answers earned.
- **Balance**, from a simulation of the rules: about 41% of fights won at 40% right, 67% at 55%, 80% at 70%, 89% at 85%.
- Rules that matter most here: [arcade-skins](../rules/arcade-skins.md), [preview-and-release-test](../rules/preview-and-release-test.md)

## Done when

- [x] One fight and a glimpse of the practice, playable (the prototype)
- [ ] Sam has played it and said what to keep and change
- [ ] Sam's call: does the boards launch wait for this game, launch without a game, or launch with Chairside for now
      (the decision of 2026-12-05 was "launch all 19 at once with chairside")
- [ ] Sam's OK for the art's size (about 1 MB, loaded only when the game opens; the limit is 110 KB)
- [ ] A full run: a map of rooms, instruments and relics to pick up on the way, a boss
- [ ] The practice, with about five rooms, each changing the runs
- [ ] More germs, rooms and class features; befriending the germs you clear comes after that
- [ ] On the engine, into `claude/boards-hub`: the hub's own questions, answers recorded the usual way, progress saved to
      the student's account, played on a real phone, Chairside taken out, and the dashboard's "Coming soon" card
      (`hubs.js`'s `soon`, which names Chairside) and the About page updated

## Log

- 2026-12-23: written, with the prototype. Played through by script on laptop and phone sizes (wins, losses, keyboard
  only) with no errors; not yet tried on a real phone, and nobody has listened to the sound.
- 2026-12-23: the art redone and the clinic's view changed, after Sam's notes; the rules are the same. Played through by
  script again (laptop, phone, keyboard only, a loss, all rooms built) with no errors. Still not tried on a real phone, so
  how smoothly it runs there isn't known.

## Outcome
