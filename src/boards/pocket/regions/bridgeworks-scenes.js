/* Who you meet at the Bridgeworks: the shape of each is in data/scenes.js. The papillae have found a girder, the résumé has a hard job to fill, and the box is freight (docs/boards/game/LORE.md, "Running jokes") */
'use strict';
module.exports = [
  { id: 'seesaw', sprite: 'seesaw', name: 'Two papillae, at lunch', says: '“You get it,” says one. “No, you get it,” says the other. The lunch is in the middle.', offers: ['swap', 'rest', 'bargain'], keep: [],
    as: { swap: { name: 'Trade them a sandwich' }, rest: { name: 'Sit in the middle' }, bargain: { name: 'Walk out and get it' } },
    bye: { swap: 'It’s egg. We’ve been fighting over EGG?', rest: 'Oh, that’s level. That’s very level.', bargain: 'Quick! While he’s up! No, while I’m up!', no: 'If you go, we’ll have to talk to each other.' } },
  { id: 'hopeful4', sprite: 'hopeful4', name: 'A germ with a toolbox', says: '“I’m the new crown,” it says. “It’s temporary. They did say that.”', offers: ['riddle', 'tip', 'drawer'], keep: ['tip'], asks: 'It has to know this to be made permanent',
    as: { riddle: { name: 'Help it study' }, tip: { name: 'Sign its time sheet', text: 'It’s so pleased it gives you $40. That’s its whole week.' }, drawer: { name: 'Lend it a real tool' } },
    bye: { tip: 'Another job! That’s nearly a career!', drawer: 'A REAL one! What does it do? Don’t tell me.', right: 'It hammers that into the lid.', wrong: 'It hammers that in too, and bends a nail.', no: 'It’s only till they find one that fits.' } },
  { id: 'box4', sprite: 'box4', name: 'A locked box, on a hook', says: '“I’m going abroad,” says the box. “Password, or I go without you.”', offers: ['bargain', 'riddle', 'polish'], keep: ['bargain'], asks: 'The crane has started to turn',
    as: { riddle: { name: 'Shout one up' }, bargain: { name: 'Jump for the lid' }, polish: { name: 'Oil the hook' } },
    bye: { bargain: 'Now we’re both luggage!', polish: 'Ooh. I’ve stopped squeaking. I miss it.', right: 'It’s impressed. It’s hard to tell from below.', wrong: 'No. And you’ve made me spin.', no: 'I’ll write. Somebody will have to open me first.' } },
  { id: 'diver', sprite: 'diver', name: 'A diver, up for air', says: '“It’s all crowns down there,” says the helmet. “And one boot. And this.”', offers: ['drawer', 'tip', 'swap'], keep: ['swap'],
    as: { drawer: { name: 'Leave one in the net' }, tip: { name: 'Hold the air hose', text: 'You don’t stand on it once. That’s worth $40, he says.' }, swap: { name: 'Trade for the shark' } },
    bye: { drawer: 'I’ll put it with the boot. They can talk.', tip: 'The last fellow whistled through it.', swap: 'He was no trouble. He’s got a name on his foot.', no: 'Back down I go. I left the light on.' } },
  { id: 'polisher', sprite: 'polisher', name: 'Someone with a handkerchief', says: '“It’s for a king,” she says, rubbing. “He’s late. You can’t say that to a king.”', offers: ['polish', 'rest', 'tip'], keep: ['polish'],
    as: { polish: { name: 'Do the high bits' }, rest: { name: 'Hear about the king' }, tip: { name: 'Hold the stepladder', text: 'She pays you $40, out of what the king owes her.' } },
    bye: { polish: 'Look at that! You can see the whole hill in it.', rest: 'And THAT’S why nobody’s seen him. Too big.', tip: 'I’ll put it on his bill.', no: 'If you see a very large hat box, that’s ours.' } },
];
