/* The story, told between nights: two to six lines before a region's night and after it's won, always skippable, and read once.
   A line is [who, face, words]: who is the patient ('marlo'), 'you', or null for what happens; face is the picture they pull, and is
   kept while someone else talks. A fourth is how it feels from there on, which the music plays: 'uneasy', 'funny', 'sad', or '' for warm, which
   it is to begin with. Real disease is never the joke, and neither is trying to quit. Under 110 words a scene, so nobody is
   ever more than 45 seconds from a question (tools/ci/game-data.test.js counts). */
'use strict';
const PATIENTS = require('./patients.js'), M = 'marlo', D = 'dot', YOU = 'you';
/* the frames of `marlo` in tools/pocket/bake/frames.js: [quiet, talking] */
const FACES = { calm: [0, 1], worried: [2, 3], counting: [4, 1], glad: [5, 1], laughing: [6, 6], away: [7, 7] };
/* and of `dot`. A region whose teller isn't Marlo has its own (`faces`) */
const DOT = { calm: [0, 1], lost: [2, 2], sorry: [3, 3], pointing: [0, 4], glad: [5, 1], laughing: [6, 6], short: [7, 7], away: [8, 8] };
const STORY = {
  gumwood: { ...PATIENTS.gumwood, nights: [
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
      [YOU, 'glad', 'The pocket is closing up.'],
      [YOU, 'glad', 'Come back every three months, and we’ll help it stay that way.'],
      [M, 'counting', 'Four times a year. That goes in the logbook, right under day six.'],
      [null, 'calm', 'The raft had gone with the tide. Timmy asked them where. Away from the sweet, they said.', 'uneasy'],
      [M, 'glad', 'I’ll keep the lamp lit, then. In case anyone small is out there.', ''],
    ] },
  ] },
  enamel: { ...PATIENTS.enamel, faces: DOT, nights: [
    { before: [
      [D, 'calm', 'Buns first, then the tooth. It’s only cold water that does it. And cold air. And the spoon.'],
      [YOU, 'calm', 'Do you taste things while you bake?'],
      [D, 'pointing', 'Forty times a day, a lick at a time. That’s not eating. That’s work.'],
      [D, 'short', 'And the striped stuff on the doorsteps isn’t mine, before you ask. Everyone asks.', 'uneasy'],
      [null, 'calm', 'She dusts the flour off the chair, the lamp and Timmy.', ''],
    ], after: [
      [D, 'glad', 'Well. It’s stopped arguing with the spoon.'],
      [YOU, 'calm', 'It’s a white spot. The tooth has lost some mineral there, and it isn’t a hole yet. Fluoride can help turn it back.'],
      [YOU, 'calm', 'So can fewer licks. Every one of them starts it off again.'],
      [D, 'pointing', 'Forty, I said. It might be fifty.'],
      [null, 'lost', 'Timmy says the old sugar mine is running. He looked in. There was nobody in it.', 'uneasy'],
    ] },
    { before: [
      [D, 'calm', 'Nine a day now. I put the spoon on the high shelf. I’m not tall.'],
      [D, 'sorry', 'But there’s another one, at the back. I can feel a hole in it with my tongue.', 'sad'],
      [YOU, 'calm', 'Then we’ll clean it out and fill it, and leave you as much tooth as we can.'],
      [D, 'away', 'That practice of yours. It was shut up a long time. Did any old post ever turn up?', 'uneasy'],
      [D, 'short', 'Never mind. Are those buns yours or mine? They’re yours. Eat them.', ''],
    ], after: [
      [D, 'laughing', 'A ghost made of chalk? You hit him, and he said thank you?', 'funny'],
      [YOU, 'calm', 'Hitting him doesn’t help. He’s only enamel that lost something. You have to give it back.'],
      [D, 'lost', 'Give it back. Hm. And if it’s been years?', 'sad'],
      [YOU, 'calm', 'Then it’s still worth trying.'],
      [D, 'pointing', 'You’re a good one. You’re too thin, but you’re a good one.', ''],
    ] },
    { before: [
      [D, 'calm', 'Pip wants to know if you’re keeping the hole. Pip’s seven.', 'funny'],
      [D, 'sorry', 'I put this off. I had buns in. My mother would have dragged me here by the apron.', 'sad'],
      [D, 'away', 'She won’t have a sore tooth in the house. She won’t say why, either.'],
      [YOU, 'calm', 'You’re here now, and that’s in good time.', ''],
      [D, 'lost', 'How deep does it go?', 'uneasy'],
      [YOU, 'calm', 'Through the enamel and into the dentin. It hasn’t reached the nerve. Tonight we stop it.'],
    ], after: [
      [D, 'glad', 'I’ve had cold water. I’ve had the cold spoon. I stood in the street with my mouth open.'],
      [YOU, 'calm', 'It’s filled, and most of that tooth is still yours. Keep the sweet things to mealtimes.'],
      [D, 'laughing', 'So I’m to have pudding. I’ll tell everyone a dentist said so.', 'funny'],
      [null, 'lost', 'Timmy says the mine has stopped. Somebody left a lamp lit down there, hung very low.', 'uneasy'],
      [D, 'away', 'That post. If it ever does turn up, it’d smell of bread.', 'sad'],
      [null, 'away', 'At her desk, Rosa looks at a drawer, and doesn’t say anything.'],
    ] },
  ] },
};
module.exports = { STORY, FACES };
