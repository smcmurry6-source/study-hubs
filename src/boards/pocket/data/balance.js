/* The numbers the simulator tunes (tools/pocket/sim.js) until the targets in docs/boards/game/RULES.md hold. Everything else about a
   germ is in germs.js. hp and pow are on every germ of that kind; `germ` is one germ's own health, on top. */
'use strict';
module.exports = {
  small: { hp: 1, pow: 1 }, tough: { hp: 1, pow: 1 }, boss: { hp: 1, pow: 1 },
  group: { 2: { hp: .62, pow: .62 }, 3: { hp: .45, pow: .45 } },      // each germ, when there are two or three
  stop: .05,                                                         // more of both at each stop further down
  story: [.9, .95, 1],                                               // a region's upper, middle and boss nights
  germ: {},
};
