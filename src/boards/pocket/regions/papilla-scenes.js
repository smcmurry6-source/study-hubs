/* Who you meet at Papilla Meadows: the shape of each is in data/scenes.js. The papillae have a fence to paint, the résumé has been put in a field, and somebody has planted the box (docs/boards/game/LORE.md, "Running jokes") */
'use strict';
module.exports = [
  { id: 'fence2', sprite: 'fence2', name: 'Two papillae, painting', says: '“Pink,” says one. “ROSE,” says the other. There’s one board left, and neither of them will do it.', offers: ['polish', 'swap', 'tip'], keep: [],
    as: { polish: { name: 'Paint the last board' }, swap: { name: 'Trade them a color' }, tip: { name: 'Judge the fence', text: 'You say it’s very even. They pay you $40 between them.' } },
    bye: { polish: 'I like it. So do I. Oh no.', swap: 'Green! On a FENCE!', tip: 'Even, he said. He meant mine.', no: 'He went around by MY end. You saw.' } },
  { id: 'hopeful5', sprite: 'hopeful5', name: 'A germ in a field', says: '“I’m meant to scare things,” it says. There’s a firefly on its arm. “It’s going badly.”', offers: ['riddle', 'rest', 'drawer'], keep: ['rest'], asks: 'It wants to sound like it knows something',
    as: { riddle: { name: 'Teach it to be scary' }, rest: { name: 'Keep it company' }, drawer: { name: 'Look in its pockets' } },
    bye: { rest: 'That’s two of you I haven’t scared.', drawer: 'That was in there when I got the coat.', right: 'It says that in a low voice. The firefly claps.', wrong: 'It says that anyway. Nothing leaves.', no: 'Boo. Sorry. Good night.' } },
  { id: 'box5', sprite: 'box5', name: 'A locked box, planted', says: '“I told them I’m a locked box,” says the box. “They said, we’ll see in spring.”', offers: ['bargain', 'riddle', 'polish'], keep: ['bargain'], asks: 'The box has had time to think of a good one',
    as: { riddle: { name: 'Ask the roots' }, bargain: { name: 'Dig it up by hand' }, polish: { name: 'Water it, to be nice' } },
    bye: { bargain: 'Careful! I’d only just got comfortable!', polish: 'I don’t grow. But a bit more. There.', right: 'Something opens. It isn’t sure what.', wrong: 'No. And you’re standing on my leaf.', no: 'Come by in spring. I may be a wardrobe.' } },
  { id: 'choir', sprite: 'choir', name: 'A choir, short of a bass', says: 'Two frogs are singing. The third is the bass, and he’s asleep. The conductor looks at Timmy.', offers: ['tip', 'rest', 'swap'], keep: ['tip'],
    as: { tip: { name: 'Sing the bass part', text: 'It’s one note, eleven times. They give you $40, which was his.' }, rest: { name: 'Sit in the front row' }, swap: { name: 'Trade for a baton' } },
    bye: { tip: 'He’s never sung it that awake.', rest: 'It’s the same song every night. Good song.', swap: 'Mind it. It points at people.', no: 'From the top! Quietly! He’s asleep!' } },
  { id: 'barber', sprite: 'barber', name: 'A snail with scissors', says: '“Just the ends?” says the snail. He began this haircut in March.', offers: ['drawer', 'polish', 'bargain'], keep: ['polish'],
    as: { drawer: { name: 'Sweep the floor' }, polish: { name: 'Hold the mirror' }, bargain: { name: 'Ask for a quick trim' } },
    bye: { drawer: 'Keep what you find. I found a bicycle.', polish: 'He says it’s too short. He always says that.', bargain: 'Quick? Hm. Well. I’ll try it.', no: 'I’ve a space on Thursday. I don’t know which.' } },
];
