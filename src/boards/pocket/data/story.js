/* The story, told between nights: two to six lines before a region's night and after it's won, always skippable, and read once.
   A line is [who, face, words]: who is the patient ('marlo'), 'you', or null for what happens; face is the picture they pull, and is
   kept while someone else talks. A fourth is how it feels from there on, which the music plays: 'uneasy', 'funny', 'sad', or '' for warm, which
   it is to begin with. Real disease is never the joke, and neither is trying to quit. Under 110 words a scene, so nobody is
   ever more than 45 seconds from a question (tools/ci/game-data.test.js counts). */
'use strict';
const M = 'marlo', YOU = 'you';
/* the frames of `marlo` in tools/pocket/bake/frames.js: [quiet, talking] */
const FACES = { calm: [0, 1], worried: [2, 3], counting: [4, 1], glad: [5, 1], laughing: [6, 6], away: [7, 7] };
const STORY = {
  gumwood: { who: 'marlo', name: 'Marlo', what: 'Marlo keeps the lighthouse, and has a deep pocket in Gumwood.', nights: [
    { before: [
      [M, 'counting', 'Two hundred and eleven steps from the lighthouse to your door. I counted them twice.'],
      [M, 'worried', 'My gums have been sore since last week. So have everyone’s. The whole town, the same week.', 'uneasy'],
      [M, 'away', 'Someone’s been leaving striped candy on the doorsteps. I counted nine pieces on mine. Then I counted none.'],
      [M, 'calm', 'And yes, I smoke. I’m trying to stop. Eleven a day, down from twenty. It’s all in the logbook.', ''],
      [null, 'glad', 'Timmy holds up a mitten, ready to go. Marlo shakes it.'],
    ], after: [
      [M, 'glad', 'It’s quieter in there. I can count my teeth without wincing. Twenty-eight.'],
      [null, 'calm', 'Timmy says the germs weren’t marching in. They were running.'],
      [M, 'worried', 'Running? From what?', 'uneasy'],
      [null, 'away', 'Timmy doesn’t know yet. He polishes his headlamp and thinks about it.'],
    ] },
    { before: [
      [M, 'counting', 'Eight a day now. It’s in the logbook. Eight is less than eleven.'],
      [M, 'worried', 'But my gums bleed more than they did. I thought I was doing it right.', 'sad'],
      [YOU, 'worried', 'You are. Smoking hides bleeding. It was sore all along, and now we can see it.'],
      [M, 'glad', 'Good news that looks like bad news. We get a lot of that at sea.', ''],
      [M, 'away', 'There was more candy, by the way. Every doorstep on the lane.', 'uneasy'],
    ], after: [
      [M, 'laughing', 'A rock with a beard? In my gums? With a toothbrush stuck in him? So that’s where it went.', 'funny'],
      [YOU, 'calm', 'That’s tartar. Plaque that sat still until it turned to stone. No brush will move it after that.'],
      [M, 'counting', 'I’ve sat still in one lighthouse for fourteen years. I’ll try not to take it personally.'],
    ] },
    { before: [
      [M, 'away', 'Four days without one. Then last night, on the stairs, I had one. Step ninety.', 'sad'],
      [YOU, 'worried', 'Most people need more than one try. You still did the four days.'],
      [M, 'calm', 'I put it in the logbook. Weather, poor. Keeper, trying.'],
      [M, 'worried', 'It’s the very bottom that hurts now. What lives down there?', 'uneasy'],
      [YOU, 'worried', 'Three germs who can’t stand fresh air, all on one raft. The deeper the pocket, the better they like it.'],
    ], after: [
      [M, 'laughing', 'I can hear the sea in there! No, wait. That’s the sea.'],
      [YOU, 'glad', 'The pocket is closing up. Come back every three months, and we’ll help it stay that way.'],
      [M, 'counting', 'Four times a year. That goes in the logbook, right under day six.'],
      [null, 'calm', 'The raft had gone with the tide. Timmy asked them where. Away from the sweet, they said.', 'uneasy'],
      [M, 'glad', 'I’ll keep the lamp lit, then. In case anyone small is out there.', ''],
    ] },
  ] },
};
module.exports = { STORY, FACES };
