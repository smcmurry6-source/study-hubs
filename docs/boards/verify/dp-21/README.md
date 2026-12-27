# Deep Pocket phone week

Use the PR's Cloudflare Preview link with `/hubs/boards/#more/arcade/deep-pocket`. Look for the Preview badge. Use the same browser and the same link each day. Switching test accounts or adding a persona to the link clears browser storage. Use only made-up names. No class account is needed.

- Play a day and time a night from choosing the path through pay. Pause during a fight, close and reopen, then check your answers, money and place.
- Turn the phone sideways. Zoom out over the harbor and check the lighting and responsiveness. In **?**, choose **Simple graphics**, then reopen the game. Compare readability and speed. Try Reduce Motion and VoiceOver or TalkBack.
- On iPhone, turn off silent mode, choose sound promptly and tap again. Try headphones and the phone speaker. Listen for missing, harsh or looping sounds, especially coins, bells and the train. See the [listening list](../dp-20/README.md#listen-on-headphones-and-a-phone).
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
