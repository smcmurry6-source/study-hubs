/* Who you meet in Enamel Heights: the shape of each is in data/scenes.js. Some of them are who you met in Gumwood: the papillae, the résumé and the box turn up everywhere (docs/boards/game/LORE.md, "Running jokes") */
'use strict';
module.exports = [
  { id: 'ropes', sprite: 'ropes', name: 'Two papillae, on one rope', says: '“Up is this way.” “That’s down.” They’ve been roped together since Tuesday.', offers: ['polish', 'swap', 'rest'], keep: [],
    as: { polish: { name: 'Let them sharpen something' }, swap: { name: 'Trade kit with them' }, rest: { name: 'Hold the rope for a bit' } },
    bye: { polish: 'Mind the end. That end.', swap: 'We only wanted one of those!', rest: 'That’s the first rest since Tuesday.', no: 'See? THEY’RE going up.' } },
  { id: 'hopeful2', sprite: 'hopeful2', name: 'A germ in a hard hat', says: '“I’m on trial at the mine,” it says. “I haven’t met the boss. Nobody has.”', offers: ['riddle', 'tip', 'polish'], keep: ['tip'], asks: 'It says this was on the form',
    as: { riddle: { name: 'Help it with the form' }, tip: { name: 'Carry its sandwiches', text: 'It gives you $40 of its first pay.' }, polish: { name: 'Lend it something to dig with' } },
    bye: { tip: 'I’m told that’s what pay is for!', polish: 'It works! I’ve hit my foot!', right: 'It writes that in the box marked OTHER.', wrong: 'It says the form got that wrong as well.', no: 'You’ll say you saw me working?' } },
  { id: 'box2', sprite: 'box2', name: 'A locked box, frozen shut', says: '“Password,” says the lock, through the ice. “And a blanket.”', offers: ['bargain', 'riddle', 'rest'], keep: ['bargain'], asks: 'The lock says it through its teeth',
    as: { riddle: { name: 'Guess, loudly' }, bargain: { name: 'Lick the lock' }, rest: { name: 'Breathe on it' } },
    bye: { bargain: 'I didn’t ask you to do that.', rest: 'That’s nearly a blanket.', right: 'Something goes click, or cracks.', wrong: 'Cold. Very cold. No, I mean me.', no: 'Tell the other box I’m well.' } },
  { id: 'yeti', sprite: 'yeti', name: 'A yeti with one mitten', says: '“It’s blue,” says the yeti. “It looks like this one, but it’s the other one.”', offers: ['drawer', 'rest', 'swap'], keep: ['rest'],
    as: { drawer: { name: 'Leave something to keep warm in' }, rest: { name: 'Help look for it' }, swap: { name: 'See what else turned up' } },
    bye: { drawer: 'It isn’t a mitten. I’ll love it.', rest: 'We didn’t find it. It was nice, though.', swap: 'Four spoons, and no mitten.', no: 'If it waves at you, that’s it.' } },
  { id: 'canary', sprite: 'canary', name: 'A canary, on strike', says: '“That mine’s been running for a month with nobody in it,” she says. “So who am I warning?”', offers: ['tip', 'bargain', 'drawer'], keep: ['tip', 'drawer'],
    as: { tip: { name: 'Hold the sign', text: 'There’s $40 in the strike fund.' }, bargain: { name: 'Go and look down the shaft' }, drawer: { name: 'Leave something for the stove' } },
    bye: { tip: 'Higher. People have to read it.', bargain: 'Well? Nobody? I TOLD them.', drawer: 'That’ll burn till Thursday.', no: 'Tweet. That’s all you get.' } },
];
