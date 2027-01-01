/* The two talks between the finale's first films (docs/boards/game/FINALE.md has the script, and what isn't built yet). As data/story.js's scenes: [who, how they look, what they say, a mood of the song]. More than one
   can speak, so how they look says whose face it is, too: `rosa:calm`. who: null is what happens, and `you` is Timmy. In the finale's own script */
'use strict';
const { AFTER } = require('./town.js');
module.exports = {
  mat: { names: { rosa: 'Rosa', sweet: AFTER.sweet.name }, lines: [
    ['rosa', 'rosa:calm', 'There’s somebody here for you. Watch where you step.'],
    [null, 'sweet:calm', 'It’s Sweet, on the mat, with a suitcase. The suitcase is a matchbox.'],
    ['sweet', 'sweet:up', 'The train stopped, so I got on. Is that his light?'],
    ['you', 'sweet:calm', 'That’s his. I could take you over.'],
    ['sweet', 'sweet:sorry', 'He said he couldn’t come. I’ll wait till he can.', 'sad'],
    [null, 'sweet:rest', 'Timmy moves the desk lamp over by the window. Sweet sits under it all evening on the matchbox, and watches.', ''],
  ] },
  seat: { names: { linwood: AFTER.linwood.name }, lines: [
    ['linwood', 'linwood:calm', 'I’ve never sat in it this way around. That light’s very bright. I must apologize to a lot of people.', 'funny'],
    ['linwood', 'linwood:lost', 'Maggie had a sore tooth. I told her it could wait. It couldn’t. I haven’t held a mirror since.', 'sad'],
    ['you', 'linwood:sorry', 'I missed a canal this year. It was hiding. I went back the next night, and it was still there.'],
    ['linwood', 'linwood:short', 'You went back.'],
    ['linwood', 'linwood:pointing', 'What have you put, on my chart?', 'uneasy'],
    ['you', 'linwood:laughing', '“Weather, poor. Patient, trying.”', ''],
  ] },
  /* the last night (last.js acts it out). A layer: what's said on the way to it, who calls down, who turns up, and what's said once it's clear. Everybody who isn't down there talks from a long way up */
  NIGHT: {
    NAMES: { sweet: AFTER.sweet.name, timmy: 'Timmy', calculus: 'Old Calculus', wisdom: 'Old Wisdom' },
    FRIENDS: { linwood: AFTER.linwood.name, marlo: 'Marlo', dot: 'Dot', juno: 'Juno', gus: 'Gus', fern: 'Fern', quill: 'Quill', nell: 'Nell', pip: 'Pip', rosa: 'Rosa', theo: 'Theo', ines: 'Ines', wes: 'Wes', amara: 'Amara', kit: 'Kit' },
    DOWN: [['linwood', 'Who’s that in your bag?'], ['timmy', 'A friend. It’s shy.'], ['linwood', 'They usually are.']],
    LAYERS: [
      { way: [['sweet', 'It smells like him.']], above: 'Nine seconds dark, one bright. I’ll do it the other way around tonight.', below: 'Eleven years? Amateur. Move over. I’ll do this side.' },
      { way: [['sweet', 'He never could dust.']], above: 'I’ve blown flour off worse than this. Stand back.', after: [['timmy', 'That tooth’s not coming back.'], ['sweet', 'He’ll want to keep it.']] },
      { above: 'There’s always a fourth one. Left a bit. Left. There.' },
      { way: [['sweet', 'He kept all of it. Look. He kept every place we went.']], above: 'Hold it still a while. Keep it company. It’s mostly that.' },
      { above: 'Don’t pull. It’ll let go when it’s ready.' },
      { way: [['sweet', 'He got old without telling me.']], above: 'I won’t say how it ends. I honestly don’t know.', below: 'Is it a riddle? No? Pity. I’ll push, then.' },
      { above: 'It’s a request stop. Somebody’s requesting. Go on.' },
      { way: [['sweet', 'There’s our seat.']], above: 'You can do it! I’ve SEEN you do it! It was MY tooth!', below: 'I’ll do this one. It’s ours.' },
    ],
    /* what each of them does, in a few words (rules/dust.js HELP) */
    DOES: { marlo: 'Everything’s uncovered', dot: 'A third of it, gone', juno: 'Pick one to take now', gus: 'Nothing settles for a while', fern: 'Set instruments work twice', quill: 'Your next right answer counts twice', nell: '1 more energy, now and next turn', pip: 'A little from everybody' },
    CAMP: [['lamplighter', 'I’ve lit one like this. A long time ago. There were two of them.'], ['rosa', 'The kettle’s on. It’ll be on when you come up, too.'], ['theo', 'Little and often.'], ['ines', 'Next one’s already in your hand. Look down.'], ['wes', 'I made you a spare. I made you nine.'], ['amara', 'There’s nothing behind you. I’ve looked. Keep going.'], ['kit', 'Left pocket. No. The other left.']],
    /* the sheet at the camp */
    FIRE: ['Halfway', 'They’ve all come. Every one has brought a very small blanket.', 'The bag’s been filled again.'],
  },
};
