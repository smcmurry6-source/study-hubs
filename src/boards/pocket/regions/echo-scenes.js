/* Who you meet in Echo Caverns: the shape of each is in data/scenes.js. The papillae have found a hole to shout down, the résumé has a job as an echo, and the box is hanging upside down (docs/boards/game/LORE.md, "Running jokes") */
'use strict';
module.exports = [
  { id: 'cavern', sprite: 'cavern', name: 'Two papillae, at a hole', says: '“FLOSS!” shouts one. “Floss,” says the hole. “It agrees with ME,” says the other, and shouts “BRUSH.”', offers: ['polish', 'swap', 'tip'], keep: [],
    as: { polish: { name: 'Shout something nice' }, swap: { name: 'Drop one down it' }, tip: { name: 'Keep the score', text: 'It’s eleven all. They pay you $40 to say it’s twelve.' } },
    bye: { polish: 'It said it BACK! To ME!', swap: 'Listen. Listen. No. Still falling.', tip: 'Twelve! To whom? Oh, he’s gone.', no: 'He’s gone. “Gone,” says the hole. See?' } },
  { id: 'hopeful6', sprite: 'hopeful6', name: 'A germ with a horn', says: '“I’m the echo,” it says, and checks its list. “I’m the echo. Nights, mostly. Nights, mostly.”', offers: ['riddle', 'tip', 'rest'], keep: ['tip'], asks: 'It wants to try you out with a hard one',
    as: { riddle: { name: 'Say something clever' }, tip: { name: 'Do a shift for it', text: 'You repeat things for an hour. It gives you half its pay. $40.' }, rest: { name: 'Say nothing for a bit' } },
    bye: { tip: 'You added a word! We don’t add words.', rest: 'That’s the nicest thing anyone’s not said.', right: 'It says it twice. It’s quite proud.', wrong: 'It says that twice, too. Sorry.', no: 'Good night. Good night. That’s me done.' } },
  { id: 'box6', sprite: 'box6', name: 'A locked box, upside down', says: '“The bats do it,” says the box. “I thought it might loosen something.” It did. There’s a sock.', offers: ['bargain', 'riddle', 'drawer'], keep: ['bargain'], asks: 'All the blood’s gone to its lid, and it has thought of one',
    as: { riddle: { name: 'Ask it the right way up' }, bargain: { name: 'Give it a good shake' }, drawer: { name: 'Look at what fell out' } },
    bye: { bargain: 'Whoa! WHOA! Oh, that was in there?', drawer: 'So THAT’S what I had in me. A sock.', right: 'Something opens. The bats clap, quietly.', wrong: 'No. And now I’m dizzy.', no: 'Mind the bat. No, that one. No. That one.' } },
  { id: 'optician', sprite: 'optician', name: 'An optician', says: '“Better one, or better two?” says the spider. “I’m a bat,” says the bat. “Better one, then.”', offers: ['swap', 'polish', 'drawer'], keep: ['polish'],
    as: { swap: { name: 'Try on some frames' }, polish: { name: 'Have your lamp cleaned' }, drawer: { name: 'Look in the odd lenses' } },
    bye: { swap: 'Very you. Seven of me think so.', polish: 'There. You can see how dark it is.', drawer: 'I’ve eight eyes and two lenses. Help yourself.', no: 'Next! Mind the bat. She can’t see you.' } },
  { id: 'jigsaw', sprite: 'jigsaw', name: 'A mole with a skeleton', says: '“There wasn’t a lid with a picture on,” says the mole. It has five legs, and there’s a bone left over.', offers: ['tip', 'bargain', 'rest'], keep: ['tip'],
    as: { tip: { name: 'Find where it goes', text: 'It goes in the tail. There’s a tail now. The mole gives you $40.' }, bargain: { name: 'Take the spare bone' }, rest: { name: 'Do the edges together' } },
    bye: { tip: 'A TAIL. I’d been so worried.', bargain: 'If it falls over, it was you.', rest: 'It’s all edges, when you think about it.', no: 'It’s a dog. Or two dogs. Good night.' } },
];
