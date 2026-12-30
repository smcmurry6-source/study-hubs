/* What an encounter can offer, as trades. Who offers them, and in what words, is scenes.js.
   `after`: the lesson it waits for (data/lessons.js), so the first nights offer nothing not met yet. `pic`: its picture. `cost` is taken first. `ask` needs a question: right gives `win`, wrong gives `lose`. */
'use strict';
module.exports = {
  rest: { pic: 'mittens', name: 'Sit a while', text: 'Heal 12.', win: { heal: 12 } },
  tip: { pic: 'change', name: 'Take the envelope', text: 'It has $40 in it, for the peddler or to take home.', win: { money: 40 } },
  swap: { pic: 'twin', after: 'camp', name: 'Trade an instrument', text: 'Hand one over, then pick 1 of 3 upgraded ones.', win: { remove: 1, instrument: 'up' } },
  bargain: { pic: 'glass', after: 'charm', name: 'Strike a bargain', text: 'Lose 8 health, then pick one of two charms. A charm helps all night.', cost: { health: 8 }, win: { charm: 1 } },
  polish: { pic: 'polisher', after: 'camp', name: 'Have one polished', text: 'Pay $40, and one instrument is better for the rest of tonight.', cost: { money: 40 }, win: { upgrade: 1 } },
  riddle: { pic: 'textbook', after: 'charm', name: 'Answer a riddle', text: 'Right: pick one of two charms. Wrong: $15 for trying.', ask: 1, win: { charm: 1 }, lose: { money: 15 } },
  drawer: { pic: 'lunchbox', name: 'Lighten your bag', text: 'Leave one instrument here tonight, and your others turn up more often.', win: { remove: 1 } },
};
