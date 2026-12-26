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
  /* until the last night is built (DP-18b) */
  wait: ['He’s in the chair', 'Dr. Linwood says he can wait. That’s as far as the story goes for now: the last night is still being made, and it will carry on from right here. Tonight’s an ordinary night.'],
};
