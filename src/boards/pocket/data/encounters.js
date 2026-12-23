/* What an encounter can offer, as trades. DP-05 on gives each region its five scenes; a scene is words around two or more of these.
   `after`: the lesson it waits for (data/lessons.js), so the first nights offer nothing not met yet. `pic`: its picture. `cost` is taken first. `ask` needs a question: right gives `win`, wrong gives `lose`. */
'use strict';
module.exports = {
  rest: { pic: 'mittens', name: 'Sit a while', text: 'Heal 12.', win: { heal: 12 } },
  tip: { pic: 'change', name: 'Take the envelope', text: 'It has $40 in it.', win: { money: 40 } },
  swap: { pic: 'twin', after: 'camp', name: 'Trade an instrument', text: 'Hand one over, then pick 1 of 3 upgraded ones.', win: { remove: 1, instrument: 'up' } },
  bargain: { pic: 'glass', after: 'charm', name: 'Strike a bargain', text: 'Lose 8 health. Get a charm.', cost: { health: 8 }, win: { charm: 1 } },
  polish: { pic: 'polisher', after: 'camp', name: 'Have one polished', text: 'Pay $40. Upgrade an instrument.', cost: { money: 40 }, win: { upgrade: 1 } },
  riddle: { pic: 'textbook', after: 'charm', name: 'Answer a riddle', text: 'Right: a charm. Wrong: $15 for trying.', ask: 1, win: { charm: 1 }, lose: { money: 15 } },
  drawer: { pic: 'lunchbox', name: 'Lighten your bag', text: 'Leave one instrument behind for the rest of tonight.', win: { remove: 1 } },
};
