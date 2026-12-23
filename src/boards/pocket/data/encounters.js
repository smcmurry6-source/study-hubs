/* What an encounter can offer, as trades. DP-05 on gives each region its five scenes; a scene is words around two or more of these.
   `cost` is taken first. `ask` needs a question: right gives `win`, wrong gives `lose`. */
'use strict';
module.exports = {
  rest: { text: 'Sit a while. Heal 12.', win: { heal: 12 } },
  tip: { text: 'Take the envelope. $40.', win: { money: 40 } },
  swap: { text: 'Trade one instrument for a better one.', win: { remove: 1, instrument: 'up' } },
  bargain: { text: 'Lose 8 health. Get a charm.', cost: { health: 8 }, win: { charm: 1 } },
  polish: { text: 'Pay $40. Upgrade an instrument.', cost: { money: 40 }, win: { upgrade: 1 } },
  riddle: { text: 'Answer a riddle. Right: a charm. Wrong: $15 for trying.', ask: 1, win: { charm: 1 }, lose: { money: 15 } },
  drawer: { text: 'Leave one instrument behind for good tonight.', win: { remove: 1 } },
};
