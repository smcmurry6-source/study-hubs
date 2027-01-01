# Crown Harbor phone week

**Dropped** (Sam, 2027-01-01: "Im not doing phone week"). The launch doesn't wait for it. The browser checks below were done. The
steps that need real phones were not, so use them when a phone problem is reported.

Check the title against the [phone](crown-harbor-390.png) and [desktop](crown-harbor-1366.png) captures. Check that the gold-crowned molar clears the controls. Watch the camera advance through all eight arenas and return to Gumwood. Check for a smooth dissolve without a dark frame or a jump. Start the game during a transition. Check that reduced motion starts paused. On a [return visit](crown-harbor-return.png), choose New game and then Keep this one to check that Continue comes back.

**Start it:** open https://pr-70.study-hubs-preview.pages.dev/hubs/boards/#harbor on a phone (PR #70 has the `preview` label, so
the link always has the newest build). Look for the Preview badge. Use the same browser and the same link each day: switching
test accounts or adding a persona to the link clears browser storage. Use only made-up names. No class account is needed, and
nothing played there reaches the class's data.

- Hold a menu button, drag off it and release. The menu should stay put. Try a quick tap and keyboard activation. Check that the sparks disappear and that Reduce Motion skips them.
- Play a day and time a night from choosing the path through pay. Pause during a fight, close and reopen, then check your answers, money and place.
- Turn the phone sideways. Zoom out over the harbor and check the lighting and responsiveness. In **?**, choose **Simple graphics**, then reopen the game. Compare readability and speed. Try Reduce Motion and VoiceOver or TalkBack.
- On iPhone, turn off silent mode, tap New game and check that the film starts with sound. Mute, reload and check that the speaker stays off. Try headphones and the phone speaker. Listen for missing, harsh or looping sounds, especially coins, bells and the train. See the [listening list](../dp-20/README.md#listen-on-headphones-and-a-phone).
- After loading, briefly disconnect and reconnect. No need to fill your phone. If saving fails, keep the tab open, free space and retry.

Report phone, OS, browser, orientation, settings, screen, steps, expected and actual result, night duration and whether it happened twice. Include a cropped screenshot if useful. Tell Sam right away if the preview reports a blocked production request or progress disappears.

## Before the week

Chromium with WebGL disabled, reduced motion and 4× CPU throttling reached the practice on preview fixtures. Inspected the accessibility tree and tried keyboard navigation, delayed sound activation, simulated quota failure and retry, and opening Tonight after going offline. Checked 320 × 568, 568 × 320, [390 × 844](phone.png) and [1280 × 800](laptop.png). The screenshots show the storage warning. The simple renderer uses the portrait painter and compares individual pixel depths in the clinic. It omits dynamic lighting, particle effects and custom floor and wall patterns. Check overlap on furnished practices.

Record the seven days and anonymized findings in the game task. Leave DP-21 open until the week and fixes are complete. Real device speed, spoken feedback, Safari sound and night lengths remain unverified.

## Motion and clipping

[Before and after at 390 × 844](motion.png). The rows show the Cavity, a rainy clinic in Simple graphics and the Storm.
Compare the right edge of each boss and the umbrella that used to cover a seated visitor. The people and weather are randomized.

- Ran a furnished, staffed practice with all 14 rooms at level three, waiting visitors, zoomed rooms and a wide harbor. Checked both graphics modes. The scripted walks now reserve the same corners on the way out and back. People may briefly pass in front of one another in shared aisles.
- Captured drill sequences against bosses in all eight regions and sampled the opening, Gumwood ending and finale. Checked the Storm on short phones with reduced motion and on desktop. On a short phone the hand scrolls sideways. Test tapping the last card and turning the phone while targeting a car.
- `node --test tools/ci/game-people.test.js tools/ci/game-data.test.js` checks visit paths at all three levels, the camera anchor, hit pause, bouncing sparks and atlas bounds. The timing checks feed 30, 60 and 120 Hz steps, plus a 100 ms stall for sparks and hit pause. These are simulated frame intervals. Measure real frame pacing and input lag during the phone week.
- Checked 3,527 sprite rectangles on 22 sheets. Every pair has at least two pixels of separation. A separate read of the lossless material images found no nonzero material indices outside the frames. Kept the existing outlines, lighting ramps and pixel density. The dither pattern follows the scene during pans.
- The fights resolve by card and target. Attacks and thrown items have scripted contact times. Spark bounces use small movement steps. No changes to damage, timing rules or saves.

## Short screen stress test

[Question at 480 × 320](storm-landscape.png) · [Cards at 320 × 568](storm-portrait.png)

Run `node tools/pocket/look.js /tmp/storm tight --region redline` with Chromium. A synthetic save starts the Storm fight.
The test rotates the same question and hand through seven layouts. It checks the center of each target and the last
card after scrolling. The screenshots also catch blank frames after a resize. Look at the area behind the labels.

Before the fix, the question covered all four targets at 320 × 480 and 480 × 320. In landscape the hint also
covered the targets when the hand arrived. Now the panel moves beside the fight at 480 pixels in short landscape
windows, with smaller answer buttons and no portraits through 560 pixels. On short portrait screens the question
scrolls below the target row. The canvas keeps its previous frame until a new one can be drawn.

The browser uses software graphics. On a phone, repeat with touch, a long question, large text, and both graphics modes.
Check the last card and the four targets after each turn of the phone. Include the shortest screen with browser controls visible.

### Clinic traffic

The stress scene used a rainy 390 × 844 practice with 14 level-three rooms, staff, regulars, two waiting patients,
decorations and three friends. With the game clock at 3×, alternate between the waiting room and the back rooms
every 2.5 seconds for ten seconds, then repeat with 4× CPU throttling. Measure intervals between world ticks after
drawing, excluding the first interval. Traffic is randomized, so these short samples help find stalls and cannot
predict phone performance.

Walk-ins used to catch up to one another before reaching reception. Incoming regulars and walk-ins now share
a 2.4-second spacing on the game clock and a common pace on the street. Cases keep their own timing.
Instruments used for the check sampled walking positions before drawing. Check the shared aisles during the phone week.
People going opposite ways can still cross at the same point, especially near reception.

| Chromium graphics | CPU | Median interval | 95th percentile |
|---|---|---|---|
| Simple | Normal | 83 ms | 92 ms |
| Simple | 4× slowdown | 85 ms | 120 ms |
| WebGL on SwiftShader | Normal | 116 ms | 233 ms |
| WebGL on SwiftShader | 4× slowdown | 139 ms | 168 ms |

Across 385 sampled frames no two walkers heading in on the street at x = 68 beyond z = 200 were within six world
units. Elsewhere 12 frames included a walker within one unit of another character. These counts include offscreen
people and repeated frames. They measure proximity, not distinct visible collisions.

### Rendering performance

Run the guarded browser alone. Use `node tools/pocket/look.js /tmp/clinic profile` from the repository root.
Add `--simple` for the canvas renderer or `--scale 2` for a double-density viewport. Each run visits the same
two rooms four times in total and reports frame intervals for normal and throttled CPU speed. Check the
reported mode and canvas width. Capture cost is outside the timing windows.

In a before-and-after run on the two-core cloud computer, the rainy clinic had all rooms at level three,
visitors and staff, and the game clock at 3×. Each row covers approximately ten seconds per version.
Lower times mean smoother motion. These are intervals between submitted frames, not phone display measurements.

| Renderer | CPU | Median before → after | 95th percentile before → after |
|---|---|---|---|
| Simple | Normal | 83 → 33 ms | 91 → 46 ms |
| Simple | 4× slowdown | 87 → 40 ms | 151 → 79 ms |
| WebGL via SwiftShader | Normal | 134 → 81 ms | 349 → 91 ms |
| WebGL via SwiftShader | 4× slowdown | 249 → 102 ms | 417 → 142 ms |
| WebGL via SwiftShader, 2× density | Normal | 201 → 79 ms | 366 → 91 ms |

The old build was efe55a1a. Timing varies with CPU availability, scene motion and GPU emulation.
Simple graphics now targets 30 frames per second where CPU time permits. WebGL still runs slowly on
software graphics. Check touch, thermal behavior and display sharpness during the phone week. Compare the
same room before and after zooming out, especially on a high-density phone.

A separate input check sent 60 synthetic mouse presses during WebGL zooms. All 60 reached a capture listener
in each build. At the 95th percentile, event timestamp to listener increased from 3.4 to 7.4 ms. This measures
browser dispatch only. It excludes physical touch and time until the resulting picture appears.

## Desktop layout

Use the guarded runner on synthetic saves. Run each command on its own.

```sh
node tools/pocket/look.js /tmp/desktop desktop --region redline --size laptop
node tools/pocket/look.js /tmp/practice home day --size laptop --jobs 0,1
node tools/pocket/look.js /tmp/mobile tight --region redline
```

Compare the question and the hand at 1366 × 768, 1920 × 1080 and 2560 × 1080.
Check the right edge of the train during motion. Each numbered control should point up at its car.
The number in gold is the cost. The dark key at the right plays the card.
In the clinic, check that the starter rooms fit above the buttons and that panning still works.
On an image question with more choices below the fold, use Scroll for more, then Back to top.

### Boards Home and hosting, December 28

Run `node tools/ci/game-play.js --only entrance --shots /tmp/entrance` with the same Chromium setup. Check the keyboard route from Boards Home at 320 and 1366 pixels. The small screen requests reduced motion. Home uses a still from the practice with a short CSS camera move.

The audio site's Publish run 52357311277 served 22 pairs of sheets. The live manifest matched the sizes of all 44 images and 883 sound files. All audio hashes matched the attached library at 18976a9. FFmpeg decoded the files without errors. Update sheets with the Boards build and tools/pocket/push.mjs. The hosted site requests the hashed sheets with CORS and retries locally on failure. Local and preview builds retain their own sheets.

The synthetic crowded 390 px clinic at normal speed measured 1099 ms median frames on software WebGL and 72 ms in Simple graphics on this two-core worker. Both are slow. On first launch the browser can now refuse WebGL if it reports a major performance caveat. A saved explicit graphics choice still wins. Check real hardware, including low-power phones, and listen on speakers before launch.

[Phone entrance](entrance-320.png) · [Laptop entrance](entrance-1366.png)

The guarded keyboard entrance passed at both widths. The separate music test measured 14 transitions in each of eight regions, including Red Line, after a timeout on the loaded worker. The 320 px sound check passed consent, mute and recovery. All 60 entries in the generated talk file resolve to sources in the published fact index.
