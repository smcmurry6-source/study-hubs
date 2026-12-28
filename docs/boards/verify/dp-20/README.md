# Deep Pocket review, December 27, 2026

See the [balance results](../../game/RULES.md#dp-20-on-the-finished-game), [phone screenshot](phone.png) and [laptop screenshot](laptop.png). The screenshots use a test balance to show the two starter rooms.

## Motion and the practice

Sampled sequences at multiple points in each animation using the game's own scene functions and sprite sheets. Reviewed 272 combat sequences including entrances, moves, falls, friendships, revivals and instrument actions. Also sampled all 178 beats of the opening, eight region endings and five finale films, plus 124 sequences including the 40 encounters, all six kits, 16 moods, building, camp, travel and the eight final layers. These contact sheets checked staging and motion. They omit shader lighting and some particle and text overlays. Also inspected all ten CSS animations on isolated elements at five points in Chromium. Only selected views were checked in the browser. Check the feel on real phones in DP-21.

The Canals and Bridgeworks both used Rosa's position without taking it from the film tools. Both now draw the desk and have a regression test. In the opening, two pails and silver tape on the secondhand chair disappear with the first upgrade. Ines stops four units earlier to avoid a pail. Rebuilt the operatory's placement grid.

The costliest view was the full practice zoomed out over the harbor. When the GPU fence averages over 30 ms, practice rendering now targets 150,000 internal pixels, uses the first 12 prioritized lights and skips cast shadows. Full quality returns below 18 ms. Camera coordinates, taps and CSS text stay at the original scale.

| Median draw on software WebGL | Before | After |
|---|---:|---:|
| Starter practice | 400 ms | 203 ms |
| Fully built practice | 1,738 ms | 323 ms |
| Wide harbor | 4,315 ms | 267 ms |

I replayed identical captured draw calls in Chromium with SwiftShader on a 390 × 844 canvas. One warmup draw, then seven draws per view, each synchronized by reading one pixel. I set the GPU cost estimate to 100 ms to exercise the slow-device path. The idle-machine harbor time fell 93.8%. Under concurrent test load it fell 89.8% (13,693 → 1,395 ms). Software rendering is still slow. Phone frame rates and the appearance of reduced lighting need a hardware check.

The main script and CSS grew from 177,300 to 177,491 bytes gzipped against 180,000. The second script grew from 59,418 to 59,506 against 60,000. No size limits changed.

## Sound

Levels for every file and effect variant are unchanged because no audio was edited. Verified sizes and hash prefixes for all 883 MP3s from the connected audio library at `336288d` against `src/boards/pocket/sound/list.json`. Decoded native channels as floating point with libsndfile, also cross-checked decoding with FFmpeg. Measured duration, absolute sample peak and RMS across all channels, plus samples reaching full scale. The 853 music parts, 20 ambience loops and 10 effect banks total 19,630.842 seconds. Also measured each slice of those banks, 214 named cues with 574 variants. Zero silent files, empty cues, nonfinite samples or full-scale samples. These are file measurements. Overlapping sounds, crossfades, perceived loudness and phone speakers need ears.

### Listen on headphones and a phone

- Check the Red Line's Storm roar (second take, −0.95 dBFS peak), the critical hit (third take, −1.06), the curing beam (−1.26) and the Old Lodger's roar (second take, −1.28) over the loudest music. These four effects have the least headroom.
- Compare birds and crickets (−48.75 and −52.29 dBFS RMS) to rain and wind (−40.99 and −39.95). Check that you can hear the first pair and that the loops join smoothly.
- Listen for the night train, the bakery bell and coins under the music. Check Papilla Meadows’ low melody and the mix when a fight starts.
- Play the last night through the final films. Listen for the fifth note, Linwood's hum, the clock, the handle, the bakery bell and the lighthouse rhythm.

## Dental review

An independent checker with no drafting history reviewed 40 germ facts against 38 verified records, the companion and opening enemies, germ jokes, moves, helper lines, charms and 60 instruments in both states. The first pass flagged clinical and wording problems. The checker passed the corrections to 14 facts, the connected dialogue and the final shortened lines. Important changes include counting acetaminophen from all products, calling Poison Control promptly for possible overdose, using mg/dL, rechecking high blood pressure before elective care and identifying risk for thyroid storm.

All 120 instrument states describe game effects. There were no real-world card backs to verify. The backs were added after this review. Follow their independent check on the [task list](../../../../vault/tasks/2026-12-23-boards-game-deep-pocket.md). The question bank was unchanged.
