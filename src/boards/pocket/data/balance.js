/* The numbers the simulator tunes (tools/pocket/sim.js) until the targets in docs/boards/game/RULES.md hold. Everything else about a germ is in
   germs.js. hp and pow are on every germ of that kind; `germ` is one
   germ's own, on top (--fit works out the bosses'). */
'use strict';
module.exports = {
  small: { hp: 1, pow: 1 }, tough: { hp: 1, pow: 1 }, boss: { hp: 1, pow: 1 },
  group: { 2: { hp: .62, pow: .62 }, 3: { hp: .45, pow: .45 } },      // each germ, when there are two or three
  stop: .05,                                                         // more of both at each stop further down
  story: [.92, .96, .985],                                              // a region's upper, middle and boss nights
  teach: { 2: .9, 3: .84 },                                             // the nights before charms, with less to help you: more gently
  guest: [{ hp: 2.4, pow: 1.75 }, { hp: 2.6, pow: 1.98 }],              // the tough germ that ends the first two, grown to a boss's size
  gentle: .8,                                                          // the first night after a week or more away (rules/memory.js returned())
  /* how hard it is, from Settings. hp: a germ's health, so how many questions it takes; pow: how hard it hits, which keeps a longer night one that can be won; pay: what a night and a patient bring home. Normal has no line: a night without one is a Normal night */
  mode: { easy: { name: 'Easy', hp: .6, pow: 1.1, pay: 1.5 }, hard: { name: 'Hard', hp: 1.6, pow: .62, pay: .65 }, super: { name: 'Super hard', hp: 2.4, pow: .24, pay: .35 } },
  rested: { usual: 9, each: .095, depth: .06, least: .75, most: 1.5 },               // the boss's health: more for each question under the usual that the way down took, less for each over
  germ: {
    redcomplex: { hp: 1.46, pow: 1.20 }, cavity: { hp: 1.56, pow: 0.67 }, lodger: { hp: 0.44, pow: 0.95 }, bruxa: { hp: 1.87, pow: 1.74 },
    shaggy: { hp: 1.58, pow: 1.44 }, wisdom: { hp: 1.00, pow: 1.57 }, storm: { hp: 1.34, pow: 1.06 }, ringmaster: { hp: 1.28, pow: 1.20 },
  },
};
