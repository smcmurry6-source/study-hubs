/* Who you meet at The Night Fair: the shape of each is in data/scenes.js. The papillae have agreed about something and don't know where to look, the résumé is a cannonball until something comes up, the box is first prize,
   and the fairy's on her break again (docs/boards/game/LORE.md, "Running jokes") */
'use strict';
module.exports = [
  { id: 'agree', sprite: 'agree', name: 'Two papillae, agreeing', says: '“Floss, then brush.” “Yes. Floss, then brush.” They look at each other. It’s awful.', offers: ['swap', 'polish', 'rest'], keep: [],
    as: { swap: { name: 'Start them off again' }, polish: { name: 'Let both of them do it' }, rest: { name: 'Sit with them' } },
    bye: { swap: '“I HATE it.” “I LOVE it!” Oh, thank goodness.', polish: 'Both at once. It’s so clean. It’s horrible.', rest: 'It’s very quiet. Is it always this quiet?', no: 'He agrees with us. Everybody does now.' } },
  { id: 'hopeful8', sprite: 'hopeful8', name: 'A germ in a cannon', says: '“It’s only until something comes up,” it says, from down inside. “They tell me I’ll go far.”', offers: ['riddle', 'tip', 'polish'], keep: ['polish'], asks: 'One last practice question, before the bang',
    as: { riddle: { name: 'Help it rehearse' }, tip: { name: 'Hold its résumé', text: 'It’s got $40 pinned to it, for whoever picks it up.' }, polish: { name: 'Light the fuse' } },
    bye: { polish: 'Can I put you down as a referenceeeee?', tip: 'Keep it somewhere safe. So, not here.', right: 'It writes that on the inside of the cannon.', wrong: 'It says cannonballs never get asked that.', no: 'I’ll be here. Or I’ll be over there.' } },
  { id: 'box8', sprite: 'box8', name: 'A locked box, top prize', says: '“I’m first prize,” says the box, next to a bear. “Nobody’s ever won me. I’m very hard to win.”', offers: ['bargain', 'riddle', 'tip'], keep: ['bargain'], asks: 'One right answer wins the box',
    as: { bargain: { name: 'Reach over the counter' }, riddle: { name: 'Win it fair and square' }, tip: { name: 'Turn the bear around', text: 'There’s $40 tucked in the bow at the back.' } },
    bye: { bargain: 'HANDS! That was a mitten. I know a mitten.', tip: 'He’s been hiding that from me for YEARS.', right: 'It’s been won. It has to sit down.', wrong: 'It says the bear was hoping for that one.', no: 'They all say next time. Even the bear.' } },
  { id: 'rider', sprite: 'rider', name: 'A tooth fairy, on a horse', says: '“I’m on my break,” she says, going past. The next time around she says it again.', offers: ['rest', 'drawer', 'tip'], keep: ['rest'],
    as: { rest: { name: 'Get on the next horse' }, drawer: { name: 'Hand her something' }, tip: { name: 'Catch her bag', text: 'It’s mostly change. She gives you $40 of it.' } },
    bye: { rest: 'This is the best break I’ve ever had.', drawer: 'I’ll put it under somebody.', tip: 'You wouldn’t believe what a molar costs.', no: 'See you in a minute! And in another one.' } },
  { id: 'teller', sprite: 'teller', name: 'A fortune teller', says: '“I see a tall stranger,” she says to the glass ball. “Give or take. Medium to tall.”', offers: ['swap', 'bargain', 'drawer'], keep: ['swap'],
    as: { swap: { name: 'Have your cards read' }, bargain: { name: 'Look into the ball' }, drawer: { name: 'Cross her palm' } },
    bye: { swap: 'You’ll need this. I’m nearly certain.', bargain: 'You looked right at the future. It stings.', drawer: 'I knew you’d leave that. I’d made room.', no: 'I knew you’d say that.' } },
];
