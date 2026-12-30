/* Who you meet in the Canals: the shape of each is in data/scenes.js. The papillae have found a boat, the résumé is on its fourth job, and the box floats (docs/boards/game/LORE.md, "Running jokes") */
'use strict';
module.exports = [
  { id: 'rowers', sprite: 'rowers', name: 'Two papillae, in one boat', says: '“Forward,” they both say, and row. They’re facing each other.', offers: ['polish', 'swap', 'rest'], keep: [],
    as: { polish: { name: 'Fix an oar' }, swap: { name: 'Trade for a paddle' }, rest: { name: 'Get in and be pulled' } },
    bye: { polish: 'Now we’ll go nowhere much faster!', swap: 'That’s for steering. We’ll need that.', rest: 'You’ve been a lovely middle.', no: 'There! We’ve overtaken someone!' } },
  { id: 'hopeful3', sprite: 'hopeful3', name: 'A germ in a straw hat', says: '“I’ve got the hat,” it says. “They tell me there’s also a boat.”', offers: ['riddle', 'tip', 'drawer'], keep: ['tip'], asks: 'It has to pass this to get the boat',
    as: { riddle: { name: 'Help it study' }, tip: { name: 'Be its first passenger', text: 'It pays you $40. You tell it that’s backward.' }, drawer: { name: 'Lend it a better oar' } },
    bye: { tip: 'And did you enjoy the not moving?', drawer: 'It’s small for an oar. So am I.', right: 'It writes that on the oar.', wrong: 'It writes that on the oar as well.', no: 'Mind the gap. It’s all gap.' } },
  { id: 'box3', sprite: 'box3', name: 'A locked box, floating by', says: '“Password,” says the box, going past. “Quickly.”', offers: ['bargain', 'riddle', 'rest'], keep: ['bargain'], asks: 'The box is nearly under the bridge',
    as: { riddle: { name: 'Shout one' }, bargain: { name: 'Grab the handle' }, rest: { name: 'Float along with it' } },
    bye: { bargain: 'You’re in now, aren’t you?', rest: 'We went nowhere. It was perfect.', right: 'It says something. It’s mostly bubbles.', wrong: 'No. And there’s a crab on me.', no: 'I’ll be back again at ten!' } },
  { id: 'troll', sprite: 'troll', name: 'A troll, under his bridge', says: '“Toll,” says the troll. “It’s one song. I do the singing.”', offers: ['rest', 'tip', 'bargain'], keep: ['rest'],
    as: { rest: { name: 'Hear all nine verses' }, tip: { name: 'Pass the hat', text: 'There’s $40 in it. He says you’ve earned that.' }, bargain: { name: 'Join in' } },
    bye: { rest: 'Nobody’s ever stayed for the goat.', tip: 'They paid me to stop. Same money!', bargain: 'You were flat. I was moved.', no: 'I’ll sing it after you, then.' } },
  { id: 'swan', sprite: 'swan', name: 'A swan, number seven', says: '“I’m a swan,” it says. It has pedals. Nobody’s said anything.', offers: ['drawer', 'swap', 'polish'], keep: ['drawer'],
    as: { drawer: { name: 'Say what a fine swan', text: 'It wants something to remember you by. Leave one instrument, and your others turn up more often tonight.' }, swap: { name: 'Look under the seat' }, polish: { name: 'Oil its “feet”' } },
    bye: { drawer: 'Thank you. It’s the neck.', swap: 'Swans have one of those. Look it up.', polish: 'Ooh. I shall glide.', no: 'Honk. Is it honk?' } },
];
