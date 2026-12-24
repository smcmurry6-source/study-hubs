/* Who you meet on the way down, five for each region: words and a drawing around the trades in encounters.js. A night never meets
   the same one twice while there's another. `sprite`: the drawing (world/burrow.js PROPS). `offers`: the trades it can make, of which
   it makes two that night (three with the Garden). `as`: what a trade is called here, and how it's put, if not as encounters.js puts it: any number in
   it stays the same. `keep`: the trades somebody brings up later (rules/memory.js, data/callbacks.js); each is a line of the save for good, so four a region at most from here on. `bye`: what they say when it's done, or when you walk on (`no`); `right` and `wrong` after a riddle. `asks`: over the question. */
'use strict';
const SCENES = {
  gumwood: [
    { id: 'picker', sprite: 'picker', name: 'A mushroom picker', says: 'A lamp, a basket, and all night to talk.', offers: ['rest', 'drawer', 'tip'], keep: ['drawer'],
      as: { rest: { name: 'Share the bench' }, drawer: { name: 'Fill the basket' }, tip: { name: 'Take the envelope' } },
      bye: { rest: 'Mind the slippery ones.', drawer: 'Ooh. That will hold a door open.', tip: 'It was under a toadstool.', no: 'More for me, then.' } },
    { id: 'fairy', sprite: 'fairy', name: 'A tooth fairy on her break', says: '“Six more pillows,” she says, with her shoes off. “Then I’m home.”', offers: ['tip', 'bargain', 'rest'], keep: ['tip', 'rest'],
      as: { tip: { name: 'Ask what a molar pays', text: 'She pays $40, up front.' }, bargain: { name: 'Borrow her wand' }, rest: { name: 'Sit on the step' } },
      bye: { tip: 'Don’t spend it on candy.', bargain: 'It nips a little.', rest: 'Feet up. Fairy’s orders.', no: 'Floss!' } },
    { id: 'hopeful', sprite: 'hopeful', name: 'A germ with a résumé', says: '“I’ve been in plaque since I was small,” it says. “I’d like to work with people.”', offers: ['riddle', 'polish', 'tip'], keep: ['riddle', 'polish'], asks: 'Help it practice for the interview',
      as: { riddle: { name: 'Practice the interview' }, polish: { name: 'Give it a trial shift' }, tip: { name: 'Read the résumé', text: 'There’s $40 tucked inside it.' } },
      bye: { polish: 'I can start Monday!', tip: 'That was for the bus. Keep it!', right: 'It writes that down, twice.', wrong: 'It says that’s what it would have said.', no: 'You’ll keep it on file?' } },
    { id: 'box', sprite: 'box', name: 'A locked box', says: '“Password?” says the lock. “I also take flattery.”', offers: ['riddle', 'bargain', 'tip'], keep: ['bargain', 'tip'], asks: 'The lock has a question',
      as: { riddle: { name: 'Guess the password' }, bargain: { name: 'Reach in anyway' }, tip: { name: 'Give it a shake', text: 'It coughs up $40.' } },
      bye: { bargain: 'Ha! Worth it?', tip: 'Rude. Effective, but rude.', right: 'The lock sulks open.', wrong: 'The lock feels bad for you.', no: 'Nobody ever stays.' } },
    { id: 'debate', sprite: 'debate', name: 'Two papillae, arguing', says: '“Floss, then brush!” “Brush, then floss!” They’ve been at it since Tuesday.', offers: ['polish', 'swap', 'rest'], keep: ['swap'],
      as: { polish: { name: 'Let them both show you' }, swap: { name: 'Settle it with a trade' }, rest: { name: 'Listen for a while' } },
      bye: { polish: 'See? Both, every day.', swap: 'We agree on this one!', rest: 'You’re a good listener.', no: 'He agrees with me!' } },
  ],
};
/* every other region's five are in its own script (regions/), which puts them in here. A region that has none of its own yet borrows Gumwood's. A night saved before there were scenes was with the mushroom picker */
const scenes = region => SCENES[region] || SCENES.gumwood, scene = id => Object.values(SCENES).flat().find(s => s.id === id) || SCENES.gumwood[0];
module.exports = { SCENES, scenes, scene };
