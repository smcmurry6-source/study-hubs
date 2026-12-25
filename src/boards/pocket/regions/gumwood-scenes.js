/* Who you meet in Gumwood: the shape of each is in data/scenes.js. The papillae, the résumé and the box turn up again everywhere (docs/boards/game/LORE.md, "Running jokes"). */
'use strict';
module.exports = [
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
];
