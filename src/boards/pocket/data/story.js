/* The story, told between nights: two to six lines before a region's night and after it's won, always skippable, and read once.
   A line is [who, face, words]: who is the patient ('marlo'), 'you', or null for what happens; face is the picture they pull, and is
   kept while someone else talks. A fourth is how it feels from there on, which the music plays: 'uneasy', 'funny', 'sad', or '' for warm, which
   it is to begin with. Real disease is never the joke, and neither is trying to quit. Under 110 words a scene, so nobody is
   ever more than 45 seconds from a question (tools/ci/game-data.test.js counts). */
'use strict';
const PATIENTS = require('./patients.js'), M = 'marlo', D = 'dot', J = 'juno', G = 'gus', F = 'fern', Q = 'quill', N = 'nell', P = 'pip', YOU = 'you';
/* the frames of `marlo` in tools/pocket/bake/frames.js: [quiet, talking] */
const FACES = { calm: [0, 1], worried: [2, 3], counting: [4, 1], glad: [5, 1], laughing: [6, 6], away: [7, 7] };
/* and of `dot`. A region whose teller isn't Marlo has its own (`faces`) */
const DOT = { calm: [0, 1], lost: [2, 2], sorry: [3, 3], pointing: [0, 4], glad: [5, 1], laughing: [6, 6], short: [7, 7], away: [8, 8] };
/* and of `captain`, who is Juno */
const JUNO = { calm: [0, 1], lost: [2, 2], sorry: [3, 3], pointing: [0, 4], glad: [5, 1], laughing: [6, 6], short: [7, 7], away: [8, 8] };
/* and of Gus */
const GUS = { calm: [0, 1], lost: [2, 2], sorry: [3, 3], pointing: [0, 4], glad: [5, 1], laughing: [6, 6], short: [7, 7], away: [8, 8] };
/* and of Fern */
const FERN = { calm: [0, 1], lost: [2, 2], sorry: [3, 3], pointing: [0, 4], glad: [5, 1], laughing: [6, 6], short: [7, 7], away: [8, 8] };
/* and of Professor Quill */
const QUILL = { calm: [0, 1], lost: [2, 2], sorry: [3, 3], pointing: [0, 4], glad: [5, 1], laughing: [6, 6], short: [7, 7], away: [8, 8] };
/* and of Nell */
const NELL = QUILL;
/* and of Pip, whose `short` is a shark */
const PIP = QUILL;
const STORY = {
  gumwood: { ...PATIENTS.gumwood, nights: [
    { before: [
      [M, 'counting', 'I’m Marlo. I keep the lighthouse, and I count things. It’s two hundred and eleven steps to your door.'],
      [M, 'worried', 'My gums have been sore since last week. So have everyone’s. The whole town, the same week.', 'uneasy'],
      [M, 'away', 'Here’s an odd thing, too. Someone’s been leaving striped candy on our doorsteps at night. I got nine pieces. I ate nine pieces.'],
      [M, 'calm', 'And yes, I smoke. I’m trying to quit. Eleven cigarettes a day, down from twenty. I write it in my logbook.', ''],
      [null, 'glad', 'Timmy holds up a mitten, ready to go. Marlo shakes it.'],
    ], after: [
      [M, 'glad', 'It’s quieter in there. I can count my teeth without wincing. Twenty-eight.'],
      [null, 'calm', 'Timmy says the germs weren’t marching in. They were running.'],
      [M, 'worried', 'Running? From what?', 'uneasy'],
      [null, 'away', 'Timmy doesn’t know yet. He polishes his headlamp and thinks about it.'],
      [null, 'calm', 'At the desk, Rosa says to look out for striped wrappers. People write on the funniest things, she says.'],
    ] },
    { before: [
      [M, 'counting', 'Eight cigarettes a day now. It’s in the logbook. Eight is less than eleven.'],
      [M, 'worried', 'But my gums bleed more than they did. I thought I was doing it right.', 'sad'],
      [YOU, 'worried', 'You are. Smoking hides bleeding. It was sore all along, and now we can see it.'],
      [M, 'glad', 'Good news that looks like bad news. We get a lot of that at sea.', ''],
      [M, 'away', 'There was more candy, by the way. Every doorstep on the lane.', 'uneasy'],
    ], after: [
      [YOU, 'calm', 'That was tartar down there. It’s plaque that sat still until it turned to stone. Timmy says it had a beard.'],
      [M, 'laughing', 'A rock with a beard? In my gums? With my old toothbrush stuck in him? So that’s where it went.', 'funny'],
      [YOU, 'calm', 'No brush will move it once it’s stone. That part’s our job.'],
      [M, 'counting', 'I’ve sat still in one lighthouse for fourteen years. I’ll try not to take it personally.'],
    ] },
    { before: [
      [M, 'away', 'Four days without a cigarette. Then last night, on the lighthouse stairs, I had one. Step ninety.', 'sad'],
      [YOU, 'worried', 'Most people need more than one try. You still did the four days.'],
      [M, 'calm', 'I put it in the logbook. Weather, poor. Keeper, trying.'],
      [M, 'worried', 'It’s the very bottom that hurts now. What lives down there?', 'uneasy'],
      [YOU, 'worried', 'Three germs who can’t stand fresh air. A deep pocket fills up like a flooded cellar, and they float about in it on a raft.'],
    ], after: [
      [M, 'laughing', 'I can hear the sea in there! No, wait. That’s the sea.'],
      [YOU, 'glad', 'The pocket is closing up.'],
      [YOU, 'glad', 'Come back every three months, and we’ll help it stay that way.'],
      [M, 'counting', 'Four times a year. It goes in my logbook, under “no cigarettes.”'],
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
      [D, 'away', 'That practice of yours. It was shut up a long time. Did any old mail ever turn up?', 'uneasy'],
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
      [D, 'glad', 'Cold water. Cold spoon. I stood in the street with my mouth open.'],
      [YOU, 'calm', 'It’s filled, and it’s still yours. Keep sweet things to mealtimes.'],
      [D, 'laughing', 'So I’m to have pudding. I’ll tell everyone a dentist said so.', 'funny'],
      [null, 'lost', 'Timmy says the mine has stopped. Somebody left a lamp lit down there, hung very low.', 'uneasy'],
      [D, 'away', 'That mail. If it ever does turn up, it’d smell of bread.', 'sad'],
      [null, 'away', 'At her desk, Rosa looks at a drawer, and doesn’t say anything.'],
    ] },
  ] },
  /* one root canal treatment, over three nights: what hurts, and it isn't always where it hurts; the canal nobody expected; and right to the end, and sealed. The last scene is the end of Act 1 */
  canals: { ...PATIENTS.canals, faces: JUNO, nights: [
    { before: [
      [J, 'short', 'I’m not a patient. I’m a ferry captain having a sit-down.', 'funny'],
      [YOU, 'calm', 'Which tooth is it?'],
      [J, 'pointing', 'This one. Or the one under it. On Sundays it’s my ear.'],
      [YOU, 'calm', 'A sore nerve can do that. You can feel it somewhere it isn’t.'],
      [J, 'away', 'It’s worst lying down. So I don’t lie down. I’ve got very good at leaning.', 'sad'],
      [J, 'calm', 'I whistle, and it takes the edge off. Same five notes. I didn’t make them up, before you ask.', 'uneasy'],
    ], after: [
      [J, 'lost', 'Huh. It’s gone quiet. I could hear the engine.'],
      [YOU, 'calm', 'It was the top one all along. The nerve in it is badly inflamed, and it won’t get better by itself.'],
      [YOU, 'calm', 'We clean out the canals inside the tooth, and you keep the tooth.'],
      [J, 'laughing', 'I’ve canals? In my own tooth? And nobody told the ferry?', 'funny'],
      [null, 'calm', 'Timmy says there are three of them on the map down there. He says he could hear four.', 'uneasy'],
    ] },
    { before: [
      [J, 'glad', 'Slept. Two hours, in the wheelhouse, sitting up. I dreamed of sleeping.'],
      [J, 'sorry', 'It’s back, though. Not so loud. Like somebody moving furniture upstairs.', 'sad'],
      [YOU, 'calm', 'We cleaned three canals. Teeth like this one often have a fourth, and it hides.'],
      [J, 'pointing', 'I’ve taken half this town across to the dentist on the mainland. Four times a day, for years.'],
      [J, 'away', 'I always waited in the boat.', 'sad'],
    ], after: [
      [J, 'laughing', 'It was behind a WALL? Twenty years I’ve looked for a shortcut like that.', 'funny'],
      [YOU, 'calm', 'It’s narrow, and it’s easy to miss. We only found it because we kept looking.'],
      [YOU, 'calm', 'But somebody’s been living at the end of it for a long time.', 'uneasy'],
      [J, 'lost', 'A lodger. In my tooth. Does he whistle?'],
      [null, 'lost', 'Timmy has to think about it. He says yes. Five notes.'],
    ] },
    { before: [
      [J, 'calm', 'Tied the ferry up myself. There’s a sign on it. It says BACK SOON. It’s never said that before.'],
      [J, 'sorry', 'I’ll say it once. It hurts. It’s hurt for a long time.', 'sad'],
      [YOU, 'calm', 'Thank you for telling me.'],
      [YOU, 'calm', 'Tonight we clean right down to the end, and then we seal it, so nobody can move back in.'],
      [J, 'away', 'If he asks, tell him I never minded the company.'],
    ], after: [
      [J, 'glad', 'I lay down. Nothing happened. It was marvelous.'],
      [YOU, 'calm', 'It’s clean and it’s sealed. It’ll want a crown, to keep it strong.'],
      [J, 'laughing', 'A crown. Wait till I tell the gulls.', 'funny'],
      [null, 'calm', 'Timmy says there’s a wall at the very bottom, where no patient could reach. There’s a neat little arrow on it.', 'uneasy'],
      [null, 'lost', 'And two sets of initials: A.L., and a tiny S. The A.L. is like the one in his headlamp.'],
      [null, 'lost', 'Somebody has been down here before him.'],
    ] },
  ] },
  /* somebody who grinds his teeth asleep and never knew: a crown shaken loose and put back, a bridge across an old gap, and a night guard, which takes the wear but doesn't stop the grinding. The notes begin here */
  bridgeworks: { ...PATIENTS.bridgeworks, faces: GUS, nights: [
    { before: [
      [G, 'short', 'I’m not tired. I slept eight hours. Four clocks will tell you.', 'funny'],
      [YOU, 'calm', 'And how do you feel when you wake up?'],
      [G, 'sorry', 'Like somebody’s been winding my jaw.', 'sad'],
      [G, 'pointing', 'And this was in my toast. It’s gold. It isn’t off a clock. I checked them all.'],
      [YOU, 'calm', 'That’s your crown. Let’s find out what shook it loose.'],
      [G, 'away', 'I do hear something at night. I thought it was the clocks.', 'uneasy'],
    ], after: [
      [YOU, 'calm', 'It isn’t the clocks. You grind your teeth in your sleep. They’re worn flat.'],
      [G, 'lost', 'All night? With my own teeth? I’d charge somebody for that.', 'funny'],
      [YOU, 'calm', 'The crown’s all right. It’s clean, and it’s back on.'],
      [null, 'calm', 'Timmy found a note down there, pinned to a tooth. It’s forty years old, and very tidy.', 'uneasy'],
      [null, 'lost', '“Third screw along is loose. Good company, though.” It’s signed A.L. There’s a tiny S. beside it.'],
    ] },
    { before: [
      [G, 'glad', 'The crown’s holding. I had toast twice.'],
      [G, 'pointing', 'There’s a gap behind it, though. I’ve lost peas in there.', 'funny'],
      [YOU, 'calm', 'We can build a bridge across. It holds on to the tooth at each side.'],
      [G, 'calm', 'I mended a bridge once. It had a cuckoo.'],
      [G, 'away', 'I dreamed I was winding something all night, and it wouldn’t stay wound.', 'sad'],
    ], after: [
      [YOU, 'calm', 'That’s a temporary one, while the real one’s being made. Go easy on it.'],
      [G, 'laughing', 'Under construction! At my age!', 'funny'],
      [null, 'calm', 'Timmy found more notes. There’s one on every tower.'],
      [null, 'calm', '“Tea with the Elastic. It stayed till four.” “The Dentures let me win.”'],
      [null, 'lost', 'All A.L., and all with the tiny S. Whoever it was made friends down there too.', 'uneasy'],
    ] },
    { before: [
      [G, 'sorry', 'I stayed up to hear myself do it. I fell asleep and missed it.', 'funny'],
      [YOU, 'calm', 'Somebody’s grinding away at the very end of the wharf. She isn’t cross. She’s asleep.'],
      [G, 'calm', 'Then go gently. You never get anywhere by hitting a clock.'],
      [YOU, 'calm', 'What do you do?'],
      [G, 'away', 'Hold it still a while. Keep it company. It’s mostly that.', 'sad'],
    ], after: [
      [YOU, 'calm', 'Your bridge is in. And this is a night guard. It wears out. You don’t.'],
      [G, 'glad', 'I slept. I woke up, and I’d SLEPT.'],
      [null, 'calm', 'Timmy sat with her until she stopped. There was one more note, by her pillow.'],
      [null, 'lost', '“Sleeps badly. We hum to her, and it helps. A.L.” And the tiny S.', 'uneasy'],
      [G, 'lost', 'I know that writing. It’s on the label of a clock at my place.'],
      [G, 'away', 'Nobody’s been back for it in eleven years. I wind it anyway.', 'sad'],
    ] },
  ] },
  /* somebody who would rather grow things than meet people: thrush from an inhaler and a canker sore, a white lace that is only watched, and a tongue that wants a brush. The mushrooms know the five notes */
  papilla: { ...PATIENTS.papilla, faces: FERN, nights: [
    { before: [
      [F, 'short', 'I don’t usually come to people. Something’s growing in my mouth, and I didn’t plant it.', 'funny'],
      [YOU, 'calm', 'It’s white. Does it wipe off?'],
      [F, 'calm', 'Yes. Then it’s back by Thursday. In a moss, I’d admire that.', 'funny'],
      [F, 'pointing', 'There’s a sore spot too. And this is my inhaler. It’s the pollen.'],
      [YOU, 'calm', 'That helps. I’ll go down and look.'],
      [F, 'away', 'Mind where you tread. Things may be asleep.', 'uneasy'],
    ], after: [
      [YOU, 'calm', 'It’s thrush. Your steroid inhaler can help yeast grow. Try these drops. Rinse and spit after using the inhaler.'],
      [F, 'sorry', 'I’ve been feeding it.', 'funny'],
      [YOU, 'calm', 'The sore should heal by itself. If it’s still there in two weeks, I want to see it.'],
      [F, 'glad', 'So I do nothing. I’m excellent at that.'],
      [null, 'calm', 'There’s a bench down there with two seats. One’s very small, and has a step up to it.', 'uneasy'],
      [null, 'lost', 'A note was pinned to the back. “S. likes this spot. A.L.” The S. underneath is bigger than usual.'],
    ] },
    { before: [
      [F, 'glad', 'Both gone. The sore took nine days. I didn’t say a word to it.', 'funny'],
      [F, 'pointing', 'Now there’s this. Both cheeks, like lace. It doesn’t wipe off.'],
      [YOU, 'calm', 'Does it hurt?'],
      [F, 'calm', 'No. It’s rather well made.'],
      [F, 'away', 'Some nights there’s a light in the attic across the street from you. I’d thought that house was empty.', 'uneasy'],
    ], after: [
      [YOU, 'calm', 'I took a tiny piece, to be sure what it is. It’s called lichen planus.'],
      [F, 'laughing', 'Lichen. In ME.', 'funny'],
      [YOU, 'calm', 'It isn’t the plant, and nobody can catch it. It may stay for years. I’d like to look at it twice a year.'],
      [F, 'glad', 'Something small that wants looking at twice a year. I know how to do that.'],
      [null, 'calm', 'Rosa was moving her envelope when Timmy came up. That drawer gets damp, she said.', 'uneasy'],
      [null, 'lost', 'She dried it on her sleeve, both sides, and put it somewhere warmer.', 'sad'],
    ] },
    { before: [
      [F, 'short', 'My tongue has grown fur. I’d like to know what it thinks it is.', 'funny'],
      [YOU, 'calm', 'Do you ever brush it?'],
      [F, 'sorry', 'It’s been tea and toast for a month. I had a sick orchid. You forget yourself.', 'sad'],
      [YOU, 'calm', 'There’s somebody very big at the end of the meadow. Everyone runs from him.'],
      [F, 'away', 'And he doesn’t chase them? Then he’s shy. Take a brush.', 'sad'],
    ], after: [
      [YOU, 'calm', 'No fur. Tiny bumps on your tongue grew long. Brush it daily.'],
      [F, 'glad', 'And him?'],
      [YOU, 'calm', 'He wanted a bath. Nobody had ever stayed long enough to ask.'],
      [null, 'lost', 'Then the tall mushroom hummed, and the whole meadow joined in. Five notes. Timmy knew them.', 'uneasy'],
      [F, 'lost', 'I waved at that attic last night. I don’t wave.'],
      [F, 'away', 'The light went out. Then, after a while, it came on again.', 'sad'],
    ] },
  ] },
  /* somebody who tells you how everything ends: a sinus under a cold (and a ghost in the picture), a cracked tooth, and a wisdom tooth on its side that comes out in pieces. Act 2 ends with the other dentist's last note, and Quill is wrong about it */
  echo: { ...PATIENTS.echo, faces: QUILL, nights: [
    { before: [
      [Q, 'pointing', 'You’ll say it’s nothing. Then it’s something. Then it’s fine. I’ve seen this one.', 'funny'],
      [Q, 'calm', 'Four top teeth, all at once. It’s worse when I bend down to look in a hole.'],
      [YOU, 'calm', 'Have you had a cold? Let me take a picture.'],
      [YOU, 'calm', 'There’s a ghost on it.', 'uneasy'],
      [Q, 'glad', 'I KNEW it.', 'funny'],
      [YOU, 'calm', 'It’s your headphones. We’ll take them off and do another.'],
    ], after: [
      [YOU, 'calm', 'Your teeth are fine. It’s your cold, in the sinus above them. Rinse it with salt water. Still sore in ten days? See your doctor.'],
      [Q, 'lost', 'So the teeth didn’t do it.', 'funny'],
      [YOU, 'calm', 'They were only standing nearby.'],
      [Q, 'short', 'It’s ALWAYS the one standing nearby.', 'funny'],
      [null, 'calm', 'Timmy said hello to the dark down there, to hear it echo.', ''],
      [null, 'lost', 'It said hello first.', 'uneasy'],
    ] },
    { before: [
      [Q, 'glad', 'Better in six days! I’d told my listeners seven. I’ve apologized.', 'funny'],
      [Q, 'short', 'Now there’s one tooth that goes off like a bell. Not when I bite. When I let go.'],
      [YOU, 'calm', 'What were you chewing?'],
      [Q, 'sorry', 'A pencil. It was a very tense book.', 'funny'],
      [YOU, 'calm', 'That sounds like a crack. I’ll go down and see how far it runs.'],
      [Q, 'away', 'Something’s getting into my show. At three, when everybody’s asleep. I’ll tell you if it comes again.', 'uneasy'],
    ], after: [
      [YOU, 'calm', 'It’s cracked, but it’s still alive inside. A crown will hold it together, like a hoop on a barrel.'],
      [Q, 'laughing', 'A barrel! I’ve been called worse, on air.', 'funny'],
      [Q, 'lost', 'It came again. A calliope, a long way off. Five notes. I wrote them down.', 'uneasy'],
      [null, 'calm', 'Timmy hummed them. They didn’t sound like anything. Then he tried them from the other end.'],
      [null, 'lost', 'He stopped, and looked at the window.'],
      [null, 'away', 'Rosa was unpacking her bag. Two soup bowls. One had come back washed.', 'sad'],
    ] },
    { before: [
      [Q, 'short', 'Right at the back. It’s sore, and I can’t open wide. On the radio, that’s most of the job.', 'funny'],
      [YOU, 'calm', 'It’s a wisdom tooth, lying on its side. It isn’t ever going to come up.'],
      [Q, 'calm', 'Ah. It’s retired.', 'funny'],
      [YOU, 'calm', 'The nerve to your lip runs close by. I’ll take it out in pieces, so I don’t have to push.', ''],
      [Q, 'pointing', 'Those notes down there. A.L., and a little S. A Lobster, and his Sister. That’s theory nine. I like it better than the true one.', 'funny'],
      [Q, 'away', 'You’ll find the last one tonight. There’s always a last one. I’ve never once been glad to find it.', 'sad'],
    ], after: [
      [YOU, 'calm', 'It came out in four pieces. Go gently for a week, and no straws.'],
      [Q, 'laughing', 'My lip’th athleep. I’m on the air in an hour.', 'funny'],
      [null, 'calm', 'Old Wisdom had been lying on something. It was a note.', 'uneasy'],
      [null, 'sorry', '“I can’t come tomorrow. I’m sorry. It wasn’t you. A.L.”', 'sad'],
      [Q, 'away', 'I know how that one ends. He never comes back.'],
      [null, 'lost', 'Timmy pinned it up again, straight. Then he shook his head.'],
    ] },
  ] },
  /* somebody who's always just leaving: a blood pressure pill that makes gums grow, one medicine in three boxes, and a thyroid stuck on full steam, which her dentist is the first to notice. Act 3 begins: there's a stop scratched off the map, and
     somebody small keeps ringing for it. After the third night she stops */
  redline: { ...PATIENTS.redline, faces: NELL, nights: [
    { before: [
      [N, 'calm', 'Tickets, please. Sorry. Habit. You said to bring everything I take, so I’ve brought the tackle box.', 'funny'],
      [N, 'sorry', 'It’s my gums. They’ve grown. They’re halfway up my teeth, like a hedge.'],
      [YOU, 'calm', 'The blood pressure one can do that. Top tray. When did you last take it?'],
      [N, 'lost', 'I take it in the morning. I work nights. When’s morning?', 'funny'],
      [YOU, 'calm', 'Let’s have your arm first, then. After that, the hedge.'],
      [N, 'away', 'Watch the map, down there. There’s a stop scratched off it. Nobody ever rings for that one.', 'uneasy'],
    ], after: [
      [YOU, 'calm', 'Your pressure was too high twice tonight, so cleaning can wait. See your doctor about it and the pill. Don’t stop it on your own.'],
      [N, 'pointing', 'I’ve written “morning” on the tray. It means when I wake up. That’s four in the afternoon.', 'funny'],
      [YOU, 'glad', 'That’s a very good morning.'],
      [N, 'lost', 'Somebody rang the bell last night. For the stop that isn’t there.', 'uneasy'],
      [N, 'away', 'I didn’t stop. You don’t, for a bell like that. I’ve thought about it ever since.', 'sad'],
    ] },
    { before: [
      [N, 'glad', 'New pill, same hook! I can see teeth I haven’t seen since spring.', 'funny'],
      [N, 'short', 'But one at the back’s been throbbing since the coast. So I took the tooth one. And the cold one. And the knee one.'],
      [YOU, 'calm', 'Read me the small print. All three.'],
      [N, 'lost', 'It’s the same. It’s the same pill, in three different hats.', 'uneasy'],
      [YOU, 'calm', 'Too much acetaminophen can hurt your liver. Let’s call Poison Control now. The tooth waits until we know you’re safe.', ''],
      [null, 'calm', 'They sent her for a blood test. It was fine. By evening she was back in the chair, with the box.'],
    ], after: [
      [YOU, 'calm', 'That tooth’s settled down. Next time one hurts, call me before you open the box.'],
      [N, 'sorry', 'One hat at a time from now on. I’ve labeled the hats.', 'funny'],
      [N, 'lost', 'It rang again. I went and looked at the cord. It’s right up by the ceiling.', 'uneasy'],
      [N, 'away', 'Somebody had stacked three suitcases under it, to reach.'],
      [null, 'lost', 'Timmy asked how big they were. She held out her hands. They weren’t very far apart.', 'sad'],
    ] },
    { before: [
      [N, 'short', 'I’m running hot. I’ve had every window on the train open. The passengers are in blankets.', 'funny'],
      [YOU, 'calm', 'Your pulse is a hundred and thirty, and you’re sitting down. Have you lost weight?', 'uneasy'],
      [N, 'lost', 'Two holes on the belt. I thought it was the stairs.'],
      [YOU, 'calm', 'There’s a small lump in your neck, too. No drilling today. Your doctor’s seeing you in ten minutes. I’ve called.', ''],
      [N, 'sorry', 'You haven’t even looked at my teeth. Well. If it rings tonight, I’m going to stop. I’ve told the schedule.', 'sad'],
      [null, 'calm', 'Timmy goes with her, in the tackle box, with his lamp on.'],
    ], after: [
      [YOU, 'calm', 'Your doctor found it: a thyroid stuck on full steam. There’s a pill.'],
      [N, 'glad', 'Middle tray. It’s got its own hook.', 'funny'],
      [N, 'lost', 'And it rang. So I stopped.', 'uneasy'],
      [N, 'away', 'There was a platform. It was swept. There was music, up the hill.'],
      [null, 'calm', 'Nobody was on it. But the stop’s back on the map. It’s in crayon.', 'sad'],
    ] },
  ] },
  /* a child's teeth: one that's meant to come out, grooves worth covering and who gets to say yes, and a hole under a steel cap. Act 3 ends: who S. is, and why there's a fair */
  fair: { ...PATIENTS.fair, faces: PIP, nights: [
    { before: [
      [P, 'pointing', 'I’ve got a loose tooth. Look. LOOK. I can do it with just my tongue.', 'funny'],
      [YOU, 'calm', 'That’s a very good wobble. It’s meant to go, that one. There’s a bigger one behind it.'],
      [P, 'short', 'Sharks get new ones for EVER. That’s one for shark.'],
      [YOU, 'calm', 'How much candy do you have in a day, Pip?', ''],
      [P, 'sorry', 'None. One. It’s free, at the fair. It’s free ALL DAY.', 'uneasy'],
      [P, 'away', 'You can hear it from my bed. Mom says there isn’t a fair.'],
    ], after: [
      [YOU, 'calm', 'All clean. It isn’t only how much, you know. It’s how often. A piece with dinner is better than a piece an hour.'],
      [P, 'glad', 'So eleven at once is GOOD.', 'funny'],
      [YOU, 'calm', 'Let’s start with one.'],
      [P, 'lost', 'The man at the fair’s really tall. But his knees are in the wrong place.', 'uneasy'],
      [P, 'away', 'He says the fair was here before me. It all joins up, down there.'],
      [P, 'away', 'He asked if I knew anybody with a lamp on their head. I said I’d ask.'],
    ] },
    { before: [
      [P, 'laughing', 'It came OUT! It came out in a BUN! And I’ve got new ones, right at the back.', 'funny'],
      [YOU, 'calm', 'Those are for keeps, and the grooves are deep. I’d like to paint a cover over them. Your mom’s said yes. What do you say?', ''],
      [P, 'lost', 'You’re asking ME?'],
      [YOU, 'calm', 'They’re your teeth.'],
      [P, 'short', 'Then yes. Nobody ever asks a shark.', 'funny'],
    ], after: [
      [YOU, 'calm', 'Four covers, set hard with a blue light. You held very still.'],
      [P, 'glad', 'I was being a rock.', 'funny'],
      [P, 'pointing', 'The music up there was backward. I can do it the right way around now, through the gap. Listen.', 'uneasy'],
      [null, 'calm', 'Five notes, with some spit in them. Under the front desk, Mason sat straight up.'],
      [P, 'away', 'When I did it for the tall man, he dropped his hat. He had to hold on to a horse.', 'sad'],
    ] },
    { before: [
      [P, 'sorry', 'One at the side hurts when I have candy, and then it stops. I didn’t say. I thought you’d shut the fair.', 'uneasy'],
      [YOU, 'calm', 'Thank you for saying. There’s a hole in it. I can put a steel cap right over the top, and no drill.', ''],
      [P, 'glad', 'STEEL?', 'funny'],
      [P, 'away', 'He isn’t bad, you know. He keeps one seat with a ribbon on. He says it’s taken. Nobody ever comes.', 'sad'],
      [P, 'lost', 'He says if the candy’s good, nobody goes home. He doesn’t want anybody else to go.', 'uneasy'],
      [YOU, 'calm', 'If you feel like whistling while I’m in there, I won’t mind.', ''],
    ], after: [
      [YOU, 'calm', 'The cap’s on. No sugar gets in now, so the hole stops there.'],
      [P, 'glad', 'I’ve got a METAL one. Sharks haven’t got a metal one.', 'funny'],
      [P, 'lost', 'I whistled, when you were in there. Did he hear me?', 'uneasy'],
      [YOU, 'calm', 'Every light stopped. Then he took off the mask.'],
      [null, 'away', 'It was small, and sugar all through. It said, “You’re not him.”', 'sad'],
      [YOU, 'calm', 'It’s called Sweet. That’s the S. It’s been lonely for eleven years.'],
    ] },
  ] },
};
module.exports = { STORY, FACES };
