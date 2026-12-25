/* Who you meet on The Red Line, all of them passengers: the shape of each is in data/scenes.js. The papillae both want the window, the résumé has got as far as the tea trolley, and the box is luggage (docs/boards/game/LORE.md, "Running jokes") */
'use strict';
module.exports = [
  { id: 'window', sprite: 'window', name: 'Two papillae, by a window', says: '“Window seat!” “I SAID window seat!” There are forty seats. They’ve all got a window.', offers: ['swap', 'polish', 'rest'], keep: [],
    as: { swap: { name: 'Swap seats with one' }, polish: { name: 'Clean the window' }, rest: { name: 'Sit between them' } },
    bye: { swap: 'Now YOU’VE got the window. Typical.', polish: 'Ooh. It’s a tunnel. It’s all tunnel.', rest: 'This is the most we’ve ever agreed.', no: 'He wanted the window. You could tell.' } },
  { id: 'hopeful7', sprite: 'hopeful7', name: 'A germ with a trolley', says: '“Tea? Coffee? References?” It’s his second day. He’s only spilled it on two people.', offers: ['riddle', 'tip', 'rest'], keep: ['tip'], asks: 'He’s to try his small talk on you',
    as: { riddle: { name: 'Let him practice' }, tip: { name: 'Push it for a carriage', text: 'It pulls to the left. You split the tips. That’s $40.' }, rest: { name: 'Have a cup of tea' } },
    bye: { tip: 'You’ve done this before! I haven’t.', rest: 'Is it warm? I sat on it.', right: 'He writes “good talk” on his hand.', wrong: 'He says that’s his favorite answer so far.', no: 'I’ll put you down as a maybe.' } },
  { id: 'box7', sprite: 'box7', name: 'A locked box, with a label', says: '“I’m luggage now,” says the box. “It’s lovely. People ask me where I’m going.”', offers: ['bargain', 'riddle', 'tip'], keep: ['bargain'], asks: 'It has filled in the back of its label',
    as: { riddle: { name: 'Ask where it’s going' }, bargain: { name: 'Help it with its catch' }, tip: { name: 'Lift it onto the rack', text: 'Something rolls out from under it. It’s $40.' } },
    bye: { bargain: 'My CATCH! You could have had an eye out.', tip: 'What a view. Is that a hat? Whose hat?', right: 'It’s so moved that it opens. Only a bit.', wrong: 'No. It’s going to the seaside.', no: 'Send me a card. I’ll be on the rack.' } },
  { id: 'pigeon', sprite: 'pigeon', name: 'Lost Property', says: '“One umbrella. One shoe. One set of teeth,” says the pigeon. “They handed themselves in.”', offers: ['drawer', 'swap', 'polish'], keep: ['drawer'],
    as: { drawer: { name: 'Lose something' }, swap: { name: 'Claim one of these' }, polish: { name: 'Pay for a good clean' } },
    bye: { drawer: 'Lost, one. Found, one. That’s how it works.', swap: 'Sign here. And here. And coo here.', polish: 'It’s brighter than when you lost it.', no: 'If you miss anything, it’s here already.' } },
  { id: 'inspector', sprite: 'inspector', name: 'A ticket inspector', says: '“I check everybody,” says the white cell. “If they’re not on the list, I eat them. Name?”', offers: ['tip', 'bargain', 'rest'], keep: ['rest'],
    as: { tip: { name: 'Help with the list', text: 'You find a refund that’s yours. It’s $40.' }, bargain: { name: 'Let it have a nibble' }, rest: { name: 'Be on the list' } },
    bye: { tip: 'I’d been eating that page. Thank you.', bargain: 'Mint! You’re definitely a dentist.', rest: 'You’re under “good.” It’s a short page.', no: 'Hm. I’ll remember that face. I do that.' } },
];
