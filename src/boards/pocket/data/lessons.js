/* The first ten nights (docs/boards/game/RULES.md): each adds one idea, said in one sentence on the thing itself, the first time it
   turns up. `from` is the first night it can. Nothing here is asked for or waited on: a night simply has less in it before.
   follows: it comes up by itself, once that has happened */
'use strict';
const LESSONS = {
  path: { from: 2, text: 'There’s one way down, and Timmy lights it as he goes. Pick any stop to see what’s there.' },
  aim: { from: 2, text: 'There’s more than one. Click the germ you mean, or use the arrow keys.' },
  pick: { from: 2, text: 'It’s yours for the rest of tonight, and turns up in your hand with the others.' },
  camp: { from: 3, text: 'A camp. Sleep to heal, or make one instrument better. One or the other.' },
  room: { from: 3, text: 'Your pay buys rooms, and every room helps Timmy at night.' },
  decor: { from: 3, text: 'Buy something, then drag it where you want it. Pick rooms for wallpaper and floors.' },
  patient: { from: 3, text: 'Read the box first. It stays with you while you answer, and you hear how you did after the last question.' },
  board: { from: 3, text: 'Small jobs from around town. There’s no hurry about any of them, and you can swap one a day.' },
  charm: { from: 4, text: 'A charm changes one rule, all night long.' },
  tough: { from: 5, text: 'A tough germ is harder, but it drops a charm.' },
  friend: { from: 6, text: 'Get a small germ under a quarter of its health, then be sure and right: it makes friends.' },
  peddler: { from: 7, text: 'The peddler takes what you’ve earned tonight. Spend it, or take it home.' },
  staff: { from: 8, text: 'Some people in town would like to work here. You hire each of them once, and each one helps at night.' },
  kit: { from: 9, text: 'A new way to start: other instruments, and a rule of its own.' },
  helper: { from: 6, follows: 'a friend', text: 'A friend can come along. It rides on Timmy’s head and does one small thing, and does more of it the more nights you have together.' },
  mood: { from: 10, text: 'Going back to a place that’s healed, every visit has a mood. It’s on the patient’s card.' },
  depth: { from: 11, follows: 'the last night of a story', text: 'The path goes deeper now. Each Depth adds one line and keeps the ones before it, and pays 8% more.' },
};
/* can this turn up yet? night 0 is a night with everything in it */
const taught = (night, id) => !night || night >= LESSONS[id].from;
/* twenty-three of the instruments that aren't there from the first night, in the order they're found: one for each night cleared. The other twelve are milestones' (data/milestones.js) */
const FOUND = ['hoe', 'finishing', 'sealant', 'gel', 'etch', 'planing', 'spray', 'checkup', 'articaine', 'matrix', 'polisher', 'slow', 'enamel', 'drip', 'crown', 'gracey', 'carbide', 'loading', 'debridement', 'rotary', 'nightguard', 'antifungal', 'postcore'];
module.exports = { LESSONS, taught, FOUND };
