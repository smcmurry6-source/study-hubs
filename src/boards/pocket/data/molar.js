/* The Harbor Molar, the town's one-page newspaper, on the low table in the waiting room (docs/boards/game/LORE.md). Only the build reads this file: it goes into game/talk.json as `molar`.
   rules/molar.js makes up an issue; ui/molar.js prints it. There's a new one after every night, and every day.

   A line is its words, or [words, what has to be true] (data/talk.js and data/callbacks.js have the list).
     heads     [headline, story, what has to be true]: about last night while it's news (two days), else about the town. {friend} as ever
     leads     the town's big news after the ending: one an issue, in this order, once each, above everything else
     log       the weather, from the lighthouse
     serials   the small ads that tell a story: a part each time one is printed, two in every issue, so each is back every third night. The last part of one stays its last word, until what `over` says has happened: then another takes its place
     small     small ads for one day
     fixed     corrections
     radio     what was on at 3 am, when Quill has nothing to say about you (data/callbacks.js `radio`). letters: the same for the post */
'use strict';
module.exports = {
  heads: [
    ['Pocket cleared in Gumwood', 'Timmy was back up by a sensible hour with both mittens. Residents report a draft. It is thought to be fresh air.', 'won at:gumwood'],
    ['Snow in the Heights, then none', 'Timmy came down before midnight with a red nose and a clean pocket. The Heights say it’s the first quiet they’ve heard in a month.', 'won at:enamel'],
    ['Mine shuts, never having opened', 'The wheel over Enamel Heights has stopped. Nobody had been working there, and all of them have been sent home.', 'won dot3 at:enamel'],
    ['Water clear in the Canals', 'Timmy surfaced before midnight, damp and pleased. Residents can see the bottom, and would like it known that not all of that is theirs.', 'won at:canals'],
    ['Ferry leaves on time', 'Passengers were not ready for it. Captain Juno was seen to yawn, once, for pleasure.', 'won juno3 at:canals'],
    ['Bridgeworks holds', 'Timmy walked the whole wharf last night and nothing fell off it. Engineers are asking what was different.', 'won at:bridgeworks'],
    ['Clockmaker rested', 'Gus was seen before nine, awake, on purpose. He set the harbor clock right and told it a joke. It’s still running.', 'won gus3 at:bridgeworks'],
    ['Meadow in flower', 'Timmy walked back through Papilla Meadows last night and had to be asked not to step on it. He went around. It took an hour.', 'won at:papilla'],
    ['Beast found to be mostly mud', 'The terror of the meadow has had a bath. Neighbors who ran from him for years have started to run back.', 'won fern3 at:papilla'],
    ['Lights on in Echo Caverns', 'Every window in the place was lit when Timmy came up last night. The bats have asked if it could be turned down a little.', 'won at:echo'],
    ['Oldest resident gets up', 'Old Wisdom has moved for the first time since anyone started counting. He has moved to four new places, and is lying down in all of them.', 'won quill3 at:echo'],
    ['Night train on time', 'It left when it said, and got there when it meant to. Several passengers were asleep in the wrong place and have asked that it not happen again.', 'won at:redline'],
    ['Train stops where there isn’t a stop', 'The conductor says somebody rang. The schedule has been told, and is sitting down. The platform, readers write in to say, was very clean.', 'won nell3 at:redline'],
    ['Fair found where there isn’t one', 'Timmy came home from the Night Fair with clean hands and no candy. This paper went to look for itself, and found a hill, and some music.', 'won at:fair'],
    ['Show ends early, to applause', 'The masked gentleman in charge is taking a night off, his first. The audience was one dentist. We hear all of it stood up.', 'won pip3 at:fair'],
    ['Quiet night, thanks to someone', 'Nothing was heard from below after midnight except, some say, sweeping. The practice had no comment. It had tea.', 'won'],
    ['Gums “feeling much more like gums”', 'A patient spoke to this paper on the way home. We asked for more detail. They smiled, which we suppose is the detail.', 'won'],
    ['Second time does it', 'The same pocket, the same Timmy, a different morning. Asked for the secret, he held up his lunchbox.', 'won again'],
    ['Local germ changes sides', '{friend} came home with Timmy last night, and has asked for a window, a pebble, and to be left out of the paper.', 'won made'],
    ['Flowers seen where it was sore', 'A walker in Gumwood counted four. By the time we got there it was five. We will not be asking them to stop.', 'won bloom'],
    ['Practice on a run', 'Three good nights in a row at least. The bakery has named a bun after it. The bun is the same bun.', 'won run:3'],
    ['Rock with beard asked to move along', 'He had been there for years and says he will miss the view. One toothbrush has been recovered. Its owner had counted on it.', 'won told2 !told3'],
    ['Raft leaves with the tide', 'Three passengers, no luggage, a great deal of shouting. The lighthouse says it will keep an eye out, and a lamp.', 'won told3 at:gumwood'],
    ['Pocket holds, for now', 'Timmy is home, has eaten, and means to go back. The pocket isn’t going anywhere. That has always been the trouble with pockets.', 'lost'],
    ['Kettle on at the practice', 'It was a long night down there. This paper has looked into it and finds that everybody has those.', 'lost'],
    ['Lamp left burning', 'The light over the dental practice stayed on until late. Neighbors say they slept better for it.', 'lost'],
    ['Whole town has toothache', 'It began last week, in every house at once. Nobody has said the word “candy” to this paper, though several had some in their pockets.', '!told1'],
    ['Candy on the doorsteps again', 'Striped, wrapped, and nobody’s. The bakery wishes it known that it is not the bakery.', 'told1 !steps'],
    ['Old sugar mine heard running', 'It shut years ago. We asked who’d started it. Everyone we asked was looking at somebody else.', 'dot1 !dot3'],
    ['Nothing happened on Tuesday', 'We sent someone to check. They have not come back, but they did send a postcard.'],
    ['Gull', 'It is still here.'],
    ['Town clock and dental clock disagree', 'One says it is now. The other says ten past four. Gus is standing between them.', '!home4'],
    ['Light on again, harbor road', 'The practice has its lamp lit after some time dark. A mug was seen being moved to the front of a shelf.', 'away'],
    ['Snow; more snow', 'The harbor is open. The hill is closed. The hill has asked to be told when it can be a hill again.', 'snow'],
    ['Blossom early, says blossom', 'The trees on the harbor road came out this week. The committee that decides when had not met yet.', 'spring'],
    ['Heat reaches lighthouse', 'All one hundred and four steps of it. The top one is said to be the worst.', 'summer'],
    ['Leaves down', 'Asked if they would be going back up, a spokesman for the trees said not this year.', 'fall'],
  ],
  leads: [
    ['Clock starts', 'The clock at the dental practice was seen to move at about ten past four. Gus says that he had nothing to do with it, and has asked us to print that large.', 'home4'],
    ['Doctor sees dentist', 'It had been eleven years. Asked how it went, Dr. Linwood opened his mouth and showed us. This paper has never been so moved by a molar.', 'home4'],
    ['Candy leaves doorsteps', 'It is going the same way it came, at night, by hand. This time there was a note with it. The note says sorry, two hundred and six times.', 'steps'],
    ['This paper apologizes', 'We said for eleven years that the house on the harbor road was empty. We knew that it wasn’t. We never knocked. We have now. He takes two sugars, and he isn’t having them.', 'home4'],
    ['Lamp in window', 'It’s there every night the dentist goes down. We asked whose idea it was. Everyone pointed at somebody else, and then went to check the oil.', 'lamps'],
  ],
  log: [
    ['Weather, snow. Visibility, one gull.', 'snow'], ['Weather, wet. Sea, also wet.', 'rain'], ['Weather, none that can be seen. Lamp, on.', 'fog'],
    ['Weather, cold and clear. Stars, all present.', 'winter !snow'], ['Weather, soft. Wind, from the bakery.', 'spring'], ['Weather, hot. Boats out, eleven. Hats lost, four.', 'summer'], ['Weather, turning. Geese, going.', 'fall'],
    ['Weather, fair enough. Keeper, trying.', 'told3 !snow !rain !fog'],
  ],
  serials: [
    ['LOST: left boot, size nine, off the harbor wall.', 'FOUND: left boot, size nine. Has a crab in it.', 'THE CRAB would like it known that it is paying rent.', 'WANTED: right boot, size nine, for a friend of the crab.', 'THANK YOU to whoever left the right boot. Both tenants are well.', 'FOR SALE: one pair of boots, lived in.'],
    ['KEPT: one seat, front row. You’ll know who you are.', 'STILL KEPT.', 'STILL KEPT. Bring a coat. It gets cold on the way.', 'STILL KEPT. No hurry at all.', 'STILL KEPT. It’s a good seat.', 'STILL KEPT. Of course it is.'],
    ['GERM, hard-working, lived in plaque all its life, would like to work with people.', 'GERM still looking. Owns a tie.', 'DID NOT GET the lighthouse job. Too many stairs for the legs supplied.', 'DID NOT GET the bakery job. Ate some of the bakery.', 'GERM would like to thank everyone who said “we’ll keep it on file.” How big is the file?', 'GERM, very hopeful. Has bought a calendar.'],
    ['LEFT ON THE 11:40: one trombone.', 'TROMBONE, still here. Nobody has asked. We ask why.', 'TO THE PERSON who called about a trumpet: no.', 'CONDUCTOR seeks trombone lessons, mornings.', 'SORRY to everybody on the 11:40.', 'TROMBONE, with conductor. Weddings, tunnels.'],
    ['LOCKED BOX seeks anyone who knows its password. It has not been told either.', 'IT IS NOT “password.” Please stop.', 'IT IS NOT “please” either, though thank you.', 'LOCKED BOX takes flattery, weekdays, two till four.', 'LOCKED BOX wonders what the rest of you do with what’s inside you.', 'LOCKED BOX no longer minds. Come and say hello.'],
    ['NOTICE: floss, then brush. Signed, One Who Knows.', 'NOTICE: brush, then floss. Signed, The Other One.', 'BOTH NOTICES are from the same address. We take no side. The Editor.', 'NOTICE: he started it.', 'NOTICE: Tuesday.', 'WE HAVE RUN OUT of room for notices. The Editor.'],
  ],
  /* what each of those stops for: its last word is in the small ads by then */
  over: ['', 'home3', 'job', '', 'home4', 'home4'],
  small: [
    'FERRY: on time, we think. The captain says Tuesday.', 'WHISTLING taught. Five notes to begin with. Ask on the ferry.', ['CLOCKS mended. All but one.', '!home4'], 'PIANO, free. You carry it.', 'LOST: a word. It was on the tip of my tongue. Ask for Quill.', 'EGGS. Honk at the gate.',
    'WANTED: person to read this out to my grandfather. He says he wrote it.', 'SEVEN-YEAR-OLD will watch your shark. Has experience. Ask at the bakery.',
    ['SLED for sale. Steers itself. That is also why it’s for sale.', 'snow'], ['ONE MITTEN, red. Its friend is welcome to call.', 'winter'], ['GOSLINGS are crossing the harbor road whenever they feel like it.', 'spring'], ['ICE. We had some.', 'summer'], ['LEAVES, all sizes. Take as many as you like. Please.', 'fall'],
    ['IF YOU CAN READ THIS you are facing the right way. The Harbor Road Committee.', 'fog'], ['UMBRELLA, found inside out. Will swap for one that isn’t.', 'rain'],
    ['DENTIST now seeing patients on the harbor road. Bring your own teeth.', 'cases'], ['TO WHOEVER keeps petting the cat at the dental practice: some of us would like a turn.', 'pets:5'], ['VISITING HOURS at the terrarium: whenever they wave.', 'room:terrarium friends'], ['PLANTS cheered up. Ask for Theo.', 'staff:theo'],
    ['CRAB CRATES. We are out. Someone on the harbor road is decorating.', 'decor'], ['PICNICS. Gumwood, by the flowers. Bring something small.', 'flowers:3'], ['EARS, large, will listen to anything. Ask at any bat.', 'quill1'], ['COATS, forty, hardly shivered in. The night train has shut its windows.', 'nell3'], ['STILTS, one pair, long. Owner finds it’s tall enough as it is.', 'pip3 !home4'], ['TOOTH, found in a bun. No need to return it. It has been paid for.', 'pip2'], ['HATS, three, all the same pill. Ask on the platform. Wear one.', 'nell2'], ['LOST: the end of a riddle. Began it in about 1911. O. Wisdom, lying down.', 'quill3'], ['LARGE ROCK seeks somewhere quiet to sit still. Has references.', 'beat:calculus'], ['MITTEN, blue, one. The other one is with its owner, who is tall.', 'did:yeti:rest'], ['WANTED: miners. No, sorry. WANTED: whoever’s been running the mine.', 'dot2'], ['BRUSHES, all sizes, slightly built into a fence.', 'told2'], ['SMALL BOAT, striped, found adrift with nobody in it. Not for sale. It won’t hold still.', 'juno1'], ['SINGING, loud, under the bridge most nights. Complaints to the troll. He’ll sing them.', 'did:troll:rest'], ['SCREWS, assorted, found loose. Will the owner please say where, before we lean on it.', 'gus1'], ['CROWN, gold, extremely large, nearly clean. Inquiries from extremely large people only.', 'did:polisher:polish'], ['HAIRCUTS. No appointment needed. Bring lunch, and the next day’s lunch.', 'did:barber:polish'], ['CUTTINGS, free, from the glasshouse. Leave nothing in the tin and don’t knock.', 'fern1'],
    /* the last word of what has been running all along (FINALE.md). The one about the shark waits for Pip's fifth scene (rules/friends.js) */
    ['LOST PROPERTY: we have one top hat left. It fits nobody. It has never fit anybody. It’s yours, S., if you want it.', 'home3'],
    ['KEPT: two seats, by the oven. We know who we are.', 'home4'],
    ['LOCKED BOX has been given its password by Dr. Linwood, who wrote it down eleven years ago and has only just found the drawer. LOCKED BOX isn’t telling.', 'home4'],
    ['NOTICE: it’s Wednesday. Signed, One Who Knows. NOTICE: it is NOT. Signed, The Other One. BOTH are very happy. The Editor.', 'home4'],
    ['TOOTH FAIRY: back at work, all hours. Has had a nice long sit.', 'pillow'],
    ['THE MAIL behind the practice’s front door has been opened, all eleven years of it, by the man it was addressed to. Most of it said “hope you’re all right.”', 'job'],
    ['DENTIST OR SHARK: applications are closed. The successful candidate is seven and a half. The shark was very gracious.', 'f:pip:5'],
  ],
  fixed: [
    'We said the clock at the dental practice was wrong. It was right, twice.', 'We said the ferry sank. It was docking. Captain Juno has been to see us about it.', 'A picture of a molar was printed upside down. The molar has been very good about it.', 'We said the moon was full. It had only eaten well.',
    'The answers to last week’s crossword were wrong. The crossword was right.', 'We wrote “public hearing.” It was a public herring. It has been put back.', 'We called Marlo’s lighthouse “tall.” It is one hundred and four steps.', 'Yesterday’s paper said “today.” We regret this every day.',
  ],
  radio: [
    'Tonight on The Night Cave: bats. Also, how the film at the movie house ends.', 'Tonight: a listener asks if a cave can be lonely. The answer is long, and it is yes.', 'Tonight: one hour of dripping, live. Requests welcome.', 'Tonight: Professor Quill reads the last page of nine good books.',
    ['Tonight: that tune at the end of the hour was not ours. If you know whose it was, call in.', 'told1'], ['Tonight: snow, described by someone indoors.', 'snow'], ['Tonight: fog. The Professor has gone out to interview it.', 'fog'], ['Tonight: the longest day of the year, ruined.', 'summer'],
  ],
  letters: [
    ['I bit into a toffee and nothing happened. I’ve never been so happy about nothing. Yours, a patient.', 'cases:3'], ['You said it wouldn’t take long, and it didn’t. I’d packed sandwiches. I ate them on the wall. Thank you. Yours, a patient.', 'cases:3'], ['My dog likes the smell of my teeth now. This isn’t the improvement I hoped for. Yours, a patient.', 'cases:5'],
    ['Sir: a gull has my hat. I know it reads this. Yours, H.', ''], ['Sir: could the bell be rung less? Yours, everyone on Bell Street.', ''], ['Sir: could the bell be rung more? Yours, the bell.', ''], ['Sir: the stars were very good on Thursday. Please pass this on. Yours, N., the night train.', ''],
  ],
};
