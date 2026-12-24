/* Whose pocket each region's story is about, and what tonight's sheet says of them. What happens is story.js, in the second script. rule: what's different there, its name and what it does (docs/boards/game/WORLD.md) */
'use strict';
module.exports = {
  gumwood: { who: 'marlo', name: 'Marlo', what: 'Marlo keeps the lighthouse, and has a deep pocket in Gumwood.', clear: 'Flowers are coming up all the way down.', again: 'The Red Complex has grown back. It does that.',
    nights: ['The upper path tonight. Old Calculus sits at the end of it, bigger than he should be.', 'Deeper down tonight. Old Calculus grew back, and he remembers you.', 'All the way to the bottom tonight, where the Red Complex lives: three of them, on one raft.'] },
  enamel: { who: 'dot', name: 'Dot', tune: 'gumwood', what: 'Dot bakes for the whole town, and has a sore tooth in Enamel Heights.', clear: 'It’s snowing, and it’s only snow.', better: 'That tooth feels better', rule: ['Acid snow', 'At the end of your turn it melts 2 of your Block. A Set Sealant keeps it off.'], again: 'The Cavity has opened up again. Someone’s been at the cookies.',
    nights: ['The snow up there fizzes tonight. White Spot is out in it, and hitting him hardly helps. Your Block does.', 'Down past the mine tonight. White Spot is back, a little less there than before.', 'Into the mine tonight, where the Cavity is. It gets deeper as you go. Anything you Set in it plugs it.'] },
};
