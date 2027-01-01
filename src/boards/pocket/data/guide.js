/* What the guide says (ui/coach.js draws it; docs/boards/game/OPENING.md, "The guide"). Three lists:

   TIPS    shown by itself the first time something turns up, with a ring around the real thing. Once each, whatever device: a bit in the save by its place in this list, so
           a new one goes at the end and none is ever moved.
             at      the phases it can come up in          until   not for anybody who has been down more nights than this: they know
             lesson  a line of data/lessons.js it stands in for: it comes up when that line would, and the line stays off the sheet
             when(c) what else must be so. c: { S the fight, n the night, save, nights, sees(selector) is it on screen, picked an answer is picked }
             calm    it can wait: one of these a visit to the practice
             show    its steps: [what it points at, its name, what it says]. Every piece on screen that matches has a ring. A list of them is the first that's there. A step whose thing isn't there is left out
   HELP    what a small thing on the screen is, when it's pointed at, held or reached with the keyboard
   TOPICS  the guide book: Settings, How to play. need(save): hasn't been met yet, so only that there's more to find is said */
'use strict';
const at = (...p) => p;
const TIPS = [
  /* ---- the first fights ---- */
  { id: 'turn', at: at('question'), until: 3, show: [
    ['#dp-panel .dp-sheet', 'Every turn starts with a question', 'Get it right for 3 energy. A miss still gives you some, so you always get a turn.'],
    ['#dp-intent,.dp-tag', 'What the germ does next', 'Its next move, and how hard it hits. You always see it first, so you can plan for it.']] },
  { id: 'sure', at: at('question'), until: 3, when: c => c.picked, show: [
    ['#dp-sure,#dp-unsure', 'Now, how sure are you?', 'Sure and right: Timmy heals 8, and his next instrument does double. Sure and wrong: the next attack on him does double. Not sure is always safe.']] },
  { id: 'energy', at: at('play'), until: 3, show: [
    ['#dp-energy', 'Your energy', 'This is what you have to spend this turn. It doesn’t carry over, so use it up.'],
    ['#dp-hand', 'Your instruments', 'Click one to use it. The number in its corner is what it costs. Some hurt the germ, some give Timmy Block, and each one says what it does.'],
    ['#dp-end', 'End your turn', 'Once you’re out of energy, or happy. Then the germ makes the move it showed you, and you get a new hand.']] },
  { id: 'health', at: at('question'), until: 3, when: c => c.S && c.S.turn > 1, show: [
    ['.dp-plate.dp-me .dp-bar', 'Timmy’s health', 'If it runs out, the night’s over and he goes home for a nap. You keep everything you earned.'],
    ['.dp-plate.dp-foe .dp-bar', 'And the germ’s', 'Empty this one and you’ve won the fight.'],
    ['#dp-gear', 'It’s all in here', 'How to play has everything you’ve been shown so far. Settings can turn these tips off, and make the game easier or harder.']] },
  /* ---- the words, as each first shows up ---- */
  { id: 'exposed', at: at('play'), until: 12, when: c => c.sees('.dp-me .dp-chip.dp-r'), show: [['.dp-me .dp-chip.dp-r', 'Exposed', 'You were sure, and it wasn’t that one. The front germ’s next attack does double, so this is a good turn for Block.']] },
  { id: 'charged', at: at('play'), until: 12, when: c => c.S && c.S.charged, show: [['.dp-card.dp-hot', 'Charged', 'The next instrument you use does double: damage, Block or healing. Spend it on a big one.']] },
  { id: 'tartar', at: at('play'), until: 12, when: c => c.sees('.dp-foe .dp-chip.dp-t'), show: [['.dp-foe .dp-chip.dp-t', 'Tartar', 'A germ’s armor. Your hits have to chip it away before they reach its health. Scaling instruments are good at it.']] },
  { id: 'block', at: at('play'), until: 12, when: c => c.sees('.dp-me .dp-chip.dp-b'), show: [['.dp-me .dp-chip.dp-b', 'Block', 'It stops that much damage when the germ attacks. What’s left is gone next turn, so match it to what’s coming.']] },
  { id: 'dose', at: at('play'), until: 12, when: c => c.sees('.dp-foe .dp-chip.dp-d'), show: [['.dp-foe .dp-chip.dp-d', 'Dose', 'Medicine, working by itself: this much damage at the end of every turn. It fades by 2 each time, so top it up.']] },
  { id: 'numb', at: at('play'), until: 12, when: c => c.sees('.dp-foe .dp-chip.dp-n'), show: [['.dp-foe .dp-chip.dp-n', 'Numb', 'This germ’s next attack does half. Best saved for its biggest one.']] },
  { id: 'loose', at: at('play'), until: 12, when: c => c.sees('.dp-foe .dp-chip.dp-l'), show: [['.dp-foe .dp-chip.dp-l', 'Loose', 'It takes half again as much damage, this turn only. Hit it now.']] },
  { id: 'set', at: at('play'), until: 12, when: c => c.sees('.dp-me .dp-set'), show: [['.dp-me .dp-set', 'Set', 'This one stays for the whole fight and keeps working every turn. Setting one early pays off most.']] },
  { id: 'streak', at: at('play'), until: 12, when: c => c.S && c.S.streak > 1, show: [['.dp-me .dp-run', 'In a row', 'Right answers in a row make every hit stronger, up to 4 more. A miss starts it over.']] },
  { id: 'angry', at: at('play', 'question'), until: 12, when: c => c.sees('.dp-foe .dp-chip.dp-r'), show: [['.dp-foe .dp-chip.dp-r', 'It’s angry now', 'Half its health is gone, so it grew tartar and hits harder. Questions you missed come back now: get one right for extra energy.']] },
  { id: 'late', at: at('question'), until: 12, when: c => c.S && c.S.turn > 6, show: [['#dp-intent,.dp-tag', 'It’s getting late', 'From here on, germs hit harder every turn. Time to finish this.']] },
  /* ---- other fights ---- */
  { id: 'boss', at: at('question'), until: 15, when: c => c.S && c.S.turn === 1 && c.n.teach !== 1 && c.n.at === c.n.path.stops.length - 1, show: [['#dp-aboutBtn', 'This is the big one', 'Click its picture to read what’s special about it, and its moves in order. Most of them get angry at half their health, and hit harder from then on.']] },
  { id: 'about', at: at('play'), until: 6, when: c => c.n && c.n.teach !== 1, show: [['#dp-aboutBtn', 'Who is this?', 'Every kind of germ has a habit no other one has. Click its picture to read it, and see its moves in order.']] },
  { id: 'aim', at: at('play'), lesson: 'aim', show: [['.dp-tag', 'There’s more than one', 'Click the germ you mean, or use the arrow keys. The one with the gold frame is the one you’ll hit.']] },
  { id: 'friend', at: at('play'), lesson: 'friend', show: [[['.dp-tag', '.dp-plate.dp-foe .dp-bar'], 'You can make friends', 'Get a small germ under a quarter of its health, then be sure and right. It stops fighting, and it can come along on other nights.']] },
  /* ---- on the way down ---- */
  { id: 'path', at: at('path'), lesson: 'path', show: [
    ['.dp-map', 'The way down', 'One path, and Timmy lights it as he goes. Whoever’s causing the trouble is at the bottom.'],
    ['#dp-stopSays', 'What’s ahead', 'Click any stop on the path and it says here what’s waiting there.']] },
  { id: 'tough', at: at('path'), lesson: 'tough', show: [['.dp-stop:not(.dp-been)[aria-label^="A tough germ"]', 'A tough germ', 'Harder than the others, and it drops a charm. Get there healthy.']] },
  { id: 'bag', at: at('path'), until: 8, show: [['#dp-bagBtn', 'Your bag', 'Everything Timmy’s carrying tonight: his instruments, his charms and who’s along. Open it any time.']] },
  { id: 'bleeding', at: at('path'), until: 12, when: c => c.sees('.dp-stop.dp-can[aria-label*="bleeding"]'), show: [['.dp-stop.dp-can', 'It’s bleeding here', 'Clear this stop and it heals into flowers. They stay for good.']] },
  { id: 'ripples', at: at('path'), when: c => c.n && c.n.region === 'canals', show: [
    ['.dp-stop[aria-label*="Round the bend"]', 'Round the bend', 'The canals twist, so you can’t see what’s far ahead until you’re closer.'],
    ['.dp-stop[aria-label*="ripples"]', 'Ripples', 'A side canal. Clear that stop and you get what’s in it: money or a charm.']] },
  { id: 'cable', at: at('path'), when: c => c.sees('.dp-stop.dp-car'), show: [['.dp-stop.dp-car', 'The cable car', 'Once a night it can take you over the next stop to this one. The stop you flew over comes after.']] },
  { id: 'stalls', at: at('path'), when: c => c.sees('#dp-stalls'), show: [['#dp-stalls', 'The fair’s stalls', 'A small bet with tonight’s money, once at each stop. The odds are printed on every stall. You never have to.']] },
  { id: 'freePolish', at: at('path'), when: c => c.sees('#dp-freePol'), show: [['#dp-freePol', 'One on the house', 'Your hygiene bay polishes one instrument a night. It’s better until morning.']] },
  { id: 'trim', at: at('path'), when: c => c.sees('#dp-trim'), show: [['#dp-trim', 'Theo can hold one', 'Leave your weakest instrument with him, and the good ones turn up more often.']] },
  { id: 'pick', at: at('pick'), lesson: 'pick', show: [['#dp-panel .dp-cards3', 'Take one along', 'It’s yours for the rest of tonight, and turns up in your hand with the others. If none of them help, leave them: a small bag is a quick one.']] },
  { id: 'charm', at: at('charm'), lesson: 'charm', show: [['#dp-panel .dp-cards3', 'Charms', 'A charm changes one rule, all night long. You don’t play it. It just works.']] },
  { id: 'camp', at: at('camp'), lesson: 'camp', show: [['#dp-panel .dp-cards3', 'A camp', 'Sleep to heal, or make one instrument better. One or the other, so look at Timmy’s health first.']] },
  { id: 'peddler', at: at('peddler'), lesson: 'peddler', show: [
    ['#dp-panel .dp-money strong', 'What you’ve earned tonight', 'The peddler takes this. Spend some here, or carry it all home for your practice.'],
    ['[data-sell]', 'Or leave one behind', 'Fewer weak instruments means the good ones turn up more often.']] },
  { id: 'encounter', at: at('encounter'), until: 12, show: [['#dp-panel .dp-cards3', 'Someone on the way', 'Each offer says what it gives and what it costs. Pick one, or wave and walk on.']] },
  { id: 'pay', at: at('end'), until: 6, show: [['.dp-pay,.dp-stats', 'What the night paid', 'Every right answer pays, win or lose. It’s yours to spend on the practice.']] },
  /* ---- tonight’s page ---- */
  { id: 'places', at: at('title'), when: c => c.count('.dp-rope [data-at]') > 1, show: [['.dp-rope', 'Somewhere new', 'You can choose where to go now. Each place has its own germs, its own subjects and its own story.']] },
  { id: 'mood', at: at('title'), lesson: 'mood', show: [[['#dp-mood', '#dp-slot-pair'], 'Tonight’s mood', 'Going back to a place that’s healed, every visit has a twist. Read it before you pack.']] },
  { id: 'kit', at: at('title'), lesson: 'kit', show: [['#dp-slot-kit', 'A new way to start', 'Each kit has other instruments and a rule of its own. Open this to change what Timmy packs.']] },
  { id: 'helper', at: at('title'), lesson: 'helper', show: [['#dp-slot-pal', 'Bring a friend', 'It rides on Timmy’s head and does one small thing. The more nights together, the more it does.']] },
  { id: 'depth', at: at('title'), lesson: 'depth', show: [['#dp-slot-depth', 'Go deeper', 'Only if you want it harder. Each Depth adds one rule, keeps the ones before it, and pays 8% more.']] },
  /* ---- the practice ---- */
  { id: 'look', at: at('home'), until: 6, calm: 1, when: c => c.nights > 0, show: [['#dp-look', 'Look around', 'Drag to move, and use these to come closer or go further. Click a room to open it, or anyone you know to say hello.']] },
  { id: 'goals', at: at('home'), calm: 1, until: 20, when: c => c.sees('#dp-goals') && !c.save.has('seen:board'), show: [['#dp-goals', 'The notice board is up', 'Small jobs from around town that pay a little extra. Your milestones and the almanac are in there too.']] },
  { id: 'things', at: at('home'), calm: 1, when: c => c.sees('#dp-look-pot'), show: [['#dp-look-pot', 'Move your things', 'Everything you own can go where you like. This lists it all.']] },
  { id: 'class', at: at('home'), calm: 1, when: c => c.nights > 1, show: [['#dp-class', 'Classmates', 'Visit other people’s practices, leave a gift, and take on the weekly challenge and the class boss.']] },
  { id: 'waiting', at: at('waiting'), until: 8, show: [['#dp-panel .dp-someone', 'Patients by day', 'No germs and no turns here. Each one brings questions, and right answers pay. New ones come in every day.']] },
  { id: 'patient', at: at('meet'), lesson: 'patient', show: [
    ['#dp-panel .dp-case', 'The patient box', 'Read this first. It stays with you while you answer.'],
    ['#dp-first', 'Then the questions', 'You answer all of them before you hear how you did, the same as on the exam. Then you go over them together.']] },
  { id: 'room', at: at('rooms'), lesson: 'room', show: [
    ['.dk-sheet', 'Build a room', 'Click a room on the plan to see what it does and what it costs. Most of them help Timmy at night, and each can be made better twice.'],
    ['.dk-side .dk-act', 'Then pay for it here', 'Nothing is bought until you click this. Changed your mind? You can give back the last thing you bought.'],
    ['.dk-tabs', 'More than rooms', 'Decorations and people to hire are in here too.']] },
  { id: 'decor', at: at('decor'), lesson: 'decor', show: [['.dk-goods', 'Make it yours', 'Click something to see it up close. Buy it, then drag it where you want it. For wallpaper and floors, pick the rooms. It’s only for looks.']] },
  { id: 'staff', at: at('people'), lesson: 'staff', show: [['.dk-crew .dk-rail', 'People who’d like to work here', 'You hire each of them once. They stay for good, and every one of them helps at night.']] },
  { id: 'fund', at: at('fund'), show: [['.dk-town', 'The harbor fund', 'Your practice is doing well, so now you can fix up the town. What you pay for goes up outside for good.']] },
  { id: 'place', at: at('place'), show: [['#dp-place', 'Arranging your things', 'Pick one up, then drag it or click a square. You can turn it, put it down or put it away in the box. Nothing is ever lost.']] },
  { id: 'library', at: at('library'), show: [['.dk-case0', 'Read before you go', 'Read a section of your notes here, and right answers in that subject pay more tonight.']] },
  { id: 'board', at: at('board'), lesson: 'board', show: [
    ['.dk-jobs', 'Jobs', 'There’s no hurry about any of them. Come back here to collect, and swap one a day if you don’t like it.'],
    ['.dk-tabs', 'Milestones and the almanac', 'The long goals, and everything you’ve met and found so far.']] },
  { id: 'town', at: at('class'), when: c => c.sees('#dp-round'), show: [
    ['#dp-round', 'The weekly challenge', 'The same questions for everybody, once a week. Your first answer to each one is the one that counts.'],
    ['#dp-giant', 'The class boss', 'One huge germ for the whole class. Every right answer anywhere in the INBDE Hub wears it down.'],
    ['#dp-doors', 'Go and see', 'Walk through a classmate’s practice and leave something nice on the doorstep.']] },
  /* ---- new since. Only ever added to, at the end ---- */
  { id: 'hard', at: at('home'), calm: 1, when: c => c.nights > 1, show: [['#dp-gear', 'Easier or harder?', 'Settings has four difficulties. Harder means more questions a night and less money. Change it whenever you like.']] },
];

/* [what it is, what it says]. Words first: they are data/words.js's own, with what to do about it */
const HELP = {
  streak: ['In a row', 'Right answers in a row. Every hit does this much more, up to 4. A miss starts it over.'],
  grumpy: ['Extra grumpy', 'It lost half its health, and now it hits harder.'],
  intent: ['Its next move', 'What this germ does when you end your turn. “4 × 3” is three hits of 4. “Then” is the move after.'],
  tag: ['Aim here', 'Click to send your instruments to this one. The number is how hard its next move hits, and the bar is its health.'],
  energy: ['Energy', 'What you have to spend this turn. It doesn’t carry over.'],
  me: ['Timmy’s health', 'At 0 the night is over, and you keep what you earned. Being sure and right heals 8.'],
  foe: ['The germ’s health', 'Tartar has to go before hits reach it.'],
  about: ['About this germ', 'Its habit, and its moves in order.'],
  money: ['Your money', 'Spend it under Build.'],
  cost: ['What it costs', 'The energy it takes to use this.'],
  bagBtn: ['Your bag', 'What Timmy’s carrying tonight.'], mute: ['Sound', 'On or off. How loud is in Settings.'], gear: ['Settings', 'How hard it is, sound, tips, and how to play.'], exit: ['Leave the game', 'It’s all saved. You carry on from here.'],
  'look-closer': ['Closer', 'Or scroll, pinch or press +'], 'look-further': ['Further away', 'Or scroll, pinch or press −'], 'look-pot': ['Move your things', 'Everything you own, and where it is.'], 'look-house': ['Back to how it was', 'The whole practice, or press 0'],
};

const seen = id => s => s.has('seen:' + id), room = id => s => !!s.levels[id], won = r => s => s.far('story:' + r) > 0;
const TOPICS = [
  ['Fighting germs', [
    ['How a turn goes', 'Answer a question and you get energy: 3 for a right answer, less for a miss. Spend it on instruments, then end your turn. The germ makes the move it showed you, and it starts again.'],
    ['Sure, or not sure', 'Sure and right heals 8 and charges your next instrument, so it does double. Sure and wrong leaves you exposed: the front germ’s next attack does double. Not sure costs you nothing when you’re wrong, and heals 1 when you’re right. Answer faster than anyone could read it, and sure doesn’t charge.'],
    ['What a germ does next', 'The bubble over its head is its next move. “4 × 3” is three hits of 4. Block enough of it, numb it, or finish the germ first.'],
    ['More than one germ', 'Click the one you mean, or use the left and right arrow keys. The one with the gold frame is the one you’ll hit.'],
    ['Answers in a row', 'Every right answer in a row makes your hits stronger, up to 4 more. A miss starts it over.'],
    ['What you miss comes back', 'A question you missed comes back a few turns later. Get it right that time for extra energy and a charged instrument.'],
    ['Tough germs and bosses', 'They have rules of their own: click the germ’s picture to read them. A boss gets angry at half its health, grows tartar and hits harder.', s => s.fights > 1],
    ['Long fights', 'After seven turns, germs hit harder every turn.'],
    ['Making friends', 'Get a small germ under a quarter of its health, then be sure and right. It stops fighting, and it can ride along on other nights.', seen('friend')],
  ]],
  ['The way down', [
    ['The path', 'Every stop shows before you set off. Click one to read what’s there. The last one is the one you came for.', seen('path')],
    ['Picking instruments', 'After a fight you can take one of three along for the rest of tonight. You don’t have to: a small bag brings the good ones back sooner.', seen('pick')],
    ['Camps', 'Sleep to heal, or polish one instrument for the rest of tonight. One or the other.', seen('camp')],
    ['People you meet', 'Each has a few things to offer. Every offer says what it gives and what it costs, and walking on is free.', s => s.fights > 1],
    ['Charms', 'A charm changes one rule all night long. Tough germs drop them.', seen('charm')],
    ['The peddler', 'A snail who sells instruments and charms for what you’ve earned tonight. It’ll also take one off your hands, so the good ones turn up more often.', seen('peddler')],
    ['If Timmy runs out of health', 'The night ends, and you keep everything your answers earned. Next time, somebody leaves him a charm.'],
    ['Flowers in Gumwood', 'Some stops are bleeding. Clear one, and it heals into flowers that stay.', won('gumwood')],
    ['The Canals', 'The way bends, so you only see a little ahead. Ripples by a stop mean a side canal, with money or a charm in it.', won('canals')],
    ['The cable car', 'In the Bridgeworks, once a night, it can carry you over the next stop to the one after. The one you flew over comes next.', won('bridgeworks')],
    ['The fair’s stalls', 'A small bet with tonight’s money, once at each stop, with the odds printed on it.', won('fair')],
  ]],
  ['Before you go', [
    ['Easier or harder', 'Settings has four difficulties. On Easy germs give up sooner and everything pays more. On Super hard you see the most questions, for the least money. A night that’s started keeps the one it began with.'],
    ['Where to go', 'Finish a place’s three nights and others open. A finished place can be visited again for practice and money.', s => s.far('story:gumwood') > 2],
    ['Moods', 'Every visit to a healed place has a twist. It’s on the patient’s page before you go.', seen('mood')],
    ['Kits', 'Another bag to start with, and a rule of its own. Finishing places finds more of them.', seen('kit')],
    ['Bringing a friend', 'A germ you befriended rides on Timmy’s head and does one small thing. It does more the more nights you have together.', seen('helper')],
    ['Depth', 'For when it gets easy. Each Depth adds one rule, keeps the ones before it, and pays 8% more.', seen('depth')],
  ]],
  ['Your practice', [
    ['Seeing patients', 'New ones come in every day. Read the patient box, answer all their questions, then go over them together. Each right answer pays $25, and there’s $60 more when most of them are right.'],
    ['Looking around', 'Drag to move. Scroll, pinch or press + and − to come closer or see all the way to the harbor. Click a room to open it. It has the same season and time of day as you do.'],
    ['Rooms', 'Your pay builds them, and each can be made better twice. Build says what every level does. Most of them help at night.', seen('room')],
    ['Decorating', 'Build has a catalog. Buy something and drag it where you like: it’s only for looks. You can give back the last thing you bought.', seen('decor')],
    ['Moving things', 'The button with the plant lists what’s yours. Pick one up, drag it or click a square, turn it, and put it down. The box keeps what you don’t want out.'],
    ['People', 'Click anyone you know to say hello, and Mason, the cat. You can hire six of them, once each, and every one helps at night.', seen('staff')],
    ['The library', 'Read a section of your notes before a night, and right answers in that subject pay more.', room('library')],
    ['The Harbor Molar', 'The town’s paper is on the waiting-room table, and there’s a new one after every night.'],
    ['The notice board', 'Small jobs that pay, with no hurry about any of them. Milestones and the almanac are there too.', seen('board')],
    ['The harbor fund', 'With your rooms built, your money can fix up the town. What you pay for stays.', seen('fund')],
  ]],
  ['Your class', [
    ['Visiting', 'Choose a leaderboard name and classmates can walk through your practice. You can visit theirs and leave one gift each a day. Gifts have no messages.'],
    ['The weekly challenge', 'The same questions for everyone, Monday through Sunday. Your first answer to each one counts, even one from the Question Bank.'],
    ['The class boss', 'One huge germ for the whole class, and a new one each month. Every right answer in the INBDE Hub takes one health off it, here or in the Question Bank.'],
  ]],
];
module.exports = { TIPS, HELP, TOPICS };
