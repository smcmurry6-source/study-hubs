/* The forty germs, five a region (docs/boards/game/WORLD.md). Moves repeat in order, so a player can learn them. `habit` is what it
   does that no other germ does, in a line a player reads; the code for it is rules/habits.js, by the germ's id. `n` is the
   habit's number. A move: dmg (each hit), hits, tartar it puts on, block it takes. `extra` is the move a boss adds at Depth 5.
   `help` is what a befriended one does on Timmy's shoulder, at each of its four sizes. `parts` are germs that come with it. `hello` is what it says the first time it's met. */
'use strict';
const m = (id, name, dmg, hits = 1, more = {}) => ({ id, name, dmg, hits, ...more });
const GERMS = {
  /* ---- Gumwood ---- */
  gingi: { name: 'Gingi', latin: 'P. gingivalis', region: 'gumwood', role: 'small', hp: 46, tartar: 4, habit: 'Bites, spits and hardens.', hello: 'This pocket’s taken.', help: { text: 'Block {n} every third turn.', n: [4, 5, 7, 9] },
    moves: [m('bite', 'Bite', 7), m('spit', 'Triple spit', 3, 3), m('harden', 'Harden', 4, 1, { tartar: 7 }), m('chomp', 'Big chomp', 13)] },
  trep: { name: 'Trep', latin: 'T. denticola', region: 'gumwood', role: 'small', hp: 42, tartar: 0, habit: 'Wriggles out of your first hit each turn.', hello: 'Can’t hit what won’t hold still!', help: { text: 'The first hit on you each fight does {n} less.', n: [6, 8, 11, 99] },
    moves: [m('drill', 'Corkscrew', 4, 2), m('twist', 'Twist', 9), m('dart', 'Dart', 6)] },
  fuso: { name: 'Fuso', latin: 'F. nucleatum', region: 'gumwood', role: 'small', hp: 44, tartar: 3, habit: 'Holds hands: the tartar it makes goes on every germ.', hello: 'Everybody hold hands!', help: { text: 'Your first instruments each fight cost {n} less in all.', n: [1, 1, 2, 3] },
    moves: [m('link', 'Link up', 5, 1, { tartar: 5, share: 1 }), m('spear', 'Spear', 9), m('swing', 'Swing', 4, 2)] },
  calculus: { name: 'Old Calculus', region: 'gumwood', role: 'tough', hp: 74, tartar: 12, n: 6, habit: 'Grows 6 tartar at the end of any turn you don’t break through.', hello: 'I was soft once, you know.',
    moves: [m('slab', 'Slab', 9), m('grind', 'Grind', 5, 2), m('fall', 'Rockfall', 14)] },
  redcomplex: { name: 'The Red Complex', region: 'gumwood', role: 'boss', hp: 58, tartar: 6, n: 2, habit: 'Three on one raft. When one falls, the others hit 2 harder.', hello: 'Three of us, one of you. Count again.', parts: ['redtrep', 'redtan'], extra: m('raft', 'Rock the raft', 10, 1, { tartar: 5, share: 1 }),
    moves: [m('bite', 'Bite', 6), m('harden', 'Harden', 2, 1, { tartar: 6 }), m('chomp', 'Big chomp', 10)] },
  /* ---- Enamel Heights ---- */
  mutans: { name: 'Mutans', latin: 'S. mutans', region: 'enamel', role: 'small', hp: 45, tartar: 0, habit: 'Any Block you have left, it eats: 1 health for every 2.', hello: 'Something sweet’s come down. Oh. It’s you.', help: { text: 'Right answers melt {n} tartar.', n: [2, 3, 4, 6] },
    moves: [m('acid', 'Acid', 3, 3), m('stick', 'Stick', 7), m('brew', 'Brew', 11)] },
  lacto: { name: 'Lacto', latin: 'Lactobacillus', region: 'enamel', role: 'small', hp: 48, tartar: 0, n: 2, habit: 'Late and weak, and 2 stronger each turn.', hello: 'Have you started? You’ve started.', help: { text: '{n} more damage on every hit from the fourth turn on.', n: [1, 1, 2, 3] },
    moves: [m('sour', 'Sour', 4), m('froth', 'Froth', 2, 2)] },
  gremlin: { name: 'Gremlin', region: 'enamel', role: 'small', hp: 40, tartar: 0, n: 15, habit: 'Steals $15 a turn, and leaves with it after its third.', hello: 'Ooh. What’s in the lunchbox?', help: { text: '${n} more for each germ you settle.', n: [5, 7, 10, 15] },
    moves: [m('grab', 'Grab', 5), m('snatch', 'Snatch', 6), m('dash', 'Dash', 7)] },
  whitespot: { name: 'White Spot', region: 'enamel', role: 'tough', hp: 68, tartar: 0, n: .5, habit: 'Hits do half. Block you have when your turn ends turns it back to enamel.', hello: 'I used to be so shiny.',
    moves: [m('chalk', 'Chalk', 8), m('dust', 'Dust', 4, 2), m('fade', 'Fade', 12)] },
  cavity: { name: 'The Cavity', region: 'enamel', role: 'boss', hp: 165, tartar: 8, n: 3, habit: 'Deeper at two thirds and one third, and 3 stronger each time. A Set instrument plugs it: 10 damage, and one step weaker.', hello: 'Come in. There’s always room.', extra: m('ache', 'Deep ache', 6, 4),
    moves: [m('soften', 'Soften', 8), m('crumble', 'Crumble', 4, 3), m('hollow', 'Hollow', 13)] },
  /* ---- The Canals ---- */
  wisp: { name: 'Pulp wisp', region: 'canals', role: 'small', hp: 40, tartar: 0, n: 3, habit: 'Zaps you for 3 when an instrument hits it, unless it’s Numb.', hello: 'Don’t touch me don’t touch me don’t touch me!', help: { text: 'Whatever hits you is zapped for {n}.', n: [3, 4, 6, 8] },
    moves: [m('spark', 'Spark', 6), m('jolt', 'Jolt', 3, 2), m('shoot', 'Shooting pain', 10)] },
  faecalis: { name: 'Faecalis', latin: 'E. faecalis', region: 'canals', role: 'small', hp: 28, tartar: 0, n: .35, habit: 'Lies down, waits, and gets up once more.', hello: 'Don’t mind me. I was just lying down.', help: { text: 'Once a night, stay up at {n} health.', n: [1, 5, 10, 15] },
    moves: [m('nudge', 'Nudge', 7), m('lurk', 'Lurk', 4, 1, { tartar: 4 }), m('lunge', 'Lunge', 11)] },
  raft: { name: 'Raft', region: 'canals', role: 'small', hp: 11, tartar: 0, habit: 'Four tiny ones in a boat.', hello: 'Row! No, the other row!', parts: ['rafter', 'rafter', 'rafter'], help: { text: 'Damage to every germ does {n} more.', n: [1, 1, 2, 3] },
    moves: [m('row', 'Row', 2), m('splash', 'Splash', 3)] },
  fourthcanal: { name: 'The Fourth Canal', region: 'canals', role: 'tough', hp: 72, tartar: 0, n: .5, habit: 'Hidden: hits do half. Play two families in a turn to find it, and it stays Loose.', hello: 'There’s nobody here. Keep walking.',
    moves: [m('seep', 'Seep', 4, 2), m('swell', 'Swell', 9), m('flare', 'Flare-up', 14)] },
  lodger: { name: 'The Old Lodger', region: 'canals', role: 'boss', hp: 66, tartar: 6, n: .5, habit: 'Comes back twice, and each time the family that beat it does half.', hello: 'I’ve lived here for years. Wipe your feet.', extra: m('squat', 'Settle in', 10, 1, { tartar: 10 }),
    moves: [m('mutter', 'Mutter', 7), m('rattle', 'Rattle', 4, 2), m('slam', 'Slam', 13)] },
  /* ---- Bridgeworks ---- */
  screw: { name: 'Loose Screw', region: 'bridgeworks', role: 'small', hp: 46, tartar: 3, n: 1, habit: 'Knocks an instrument out of your next hand.', hello: 'Righty tighty. Or is it the other one?', help: { text: 'Draw {n} more on the first turn of a fight.', n: [1, 1, 2, 2] },
    moves: [m('rattle', 'Rattle', 4, 2, { knock: 1 }), m('spin', 'Spin', 8), m('strip', 'Strip', 6)] },
  overbite: { name: 'Overbite', region: 'bridgeworks', role: 'small', hp: 48, tartar: 0, habit: 'One huge bite every other turn.', hello: 'Hold on. It takes me a minute.', help: { text: 'Block {n} when a big attack is coming.', n: [6, 8, 10, 13] },
    moves: [m('gape', 'Open wide', 1), m('chomp', 'Huge bite', 17)] },
  elastic: { name: 'Elastic', region: 'bridgeworks', role: 'small', hp: 44, tartar: 0, habit: 'Pulls back, then snaps: one more hit each time.', hello: 'I’m very relaxed. I’m VERY relaxed.', help: { text: 'Handpieces hit {n} more every third turn.', n: [1, 1, 2, 3] },
    moves: [m('stretch', 'Pull back', 2), m('snap', 'Snap', 4, 2, { grow: 1 })] },
  dentures: { name: 'The Dentures', region: 'bridgeworks', role: 'tough', hp: 72, tartar: 6, habit: 'Takes the Block you have left and wears it as tartar.', hello: 'Who took the glass? I was in that glass.',
    moves: [m('chatter', 'Chatter', 3, 3), m('clack', 'Clack', 9), m('bite', 'Full set', 14)] },
  bruxa: { name: 'Bruxa', region: 'bridgeworks', role: 'boss', hp: 168, tartar: 6, n: 1, habit: 'Grinds 1 harder every turn. Numb takes 10 off her and 2 off her grind, and what you Block calms her as much again.', hello: 'Five more minutes. Five more. Minutes.', extra: m('gnash', 'Gnash', 8, 3),
    moves: [m('grind', 'Grind', 3, 3), m('clench', 'Clench', 9), m('gnaw', 'Gnaw', 5, 2)] },
  /* ---- Papilla Meadows ---- */
  candida: { name: 'Candida', region: 'papilla', role: 'small', hp: 40, tartar: 0, n: 4, habit: 'Its coat halves damage. Four hits wipe it off, and it grows back in three turns.', hello: 'Is this coat all right? It’s my only coat.', help: { text: 'Heal {n} after each fight.', n: [2, 3, 4, 6] },
    moves: [m('puff', 'Puff', 3, 2), m('spread', 'Spread', 7), m('bloom', 'Bloom', 10)] },
  fever: { name: 'Fever', region: 'papilla', role: 'small', hp: 46, tartar: 0, n: 2.2, habit: 'Sleeps until you’re under half health, then blazes.', hello: 'Shh. If I wake up, it’s a bit your fault.', help: { text: '{n} more damage on every hit while you’re under half health.', n: [2, 2, 3, 4] },
    moves: [m('doze', 'Doze', 4), m('flicker', 'Flicker', 3, 2), m('flare', 'Flare', 6)] },
  lacework: { name: 'Lacework', region: 'papilla', role: 'small', hp: 42, tartar: 0, n: 1, habit: 'Webs: your Set instruments cost 1 more until a Scaling cuts them.', hello: 'Hold still. I’m doing your sleeves.', help: { text: 'Block {n} when a Set instrument lands.', n: [3, 4, 6, 8] },
    moves: [m('weave', 'Weave', 5), m('snare', 'Snare', 4, 2), m('sting', 'Sting', 10)] },
  crater: { name: 'The Crater', region: 'papilla', role: 'tough', hp: 92, tartar: 0, n: 13, habit: 'Burns itself for 13 a turn, and you for 3. Seven turns and it has healed.', hello: 'It’s better if nobody looks at me.',
    moves: [m('ember', 'Embers', 3, 3), m('spill', 'Spill', 10), m('erupt', 'Erupt', 15)] },
  shaggy: { name: 'Old Shaggy', region: 'papilla', role: 'boss', hp: 128, tartar: 18, n: 16, habit: 'Fur. It grows back at two thirds and one third, and every layer you scrape through makes it 1 gentler.', hello: 'A visitor! Nobody ever stays! Stay!', extra: m('shake', 'Shake it all off', 5, 4),
    moves: [m('lean', 'Lean on you', 10), m('swipe', 'Swipe', 5, 2), m('flop', 'Flop over', 15)] },
  /* ---- Echo Caverns ---- */
  echo: { name: 'Echo', region: 'echo', role: 'small', hp: 44, tartar: 0, habit: 'You can’t see its move until a right answer lights it.', hello: 'You go first. No, you go first.', help: { text: 'See {n} more of its moves.', n: [1, 1, 2, 3] },
    moves: [m('ping', 'Ping', 6), m('ring', 'Ring', 3, 3), m('boom', 'Boom', 12)] },
  crack: { name: 'Crack', region: 'echo', role: 'small', hp: 50, tartar: 0, habit: 'Splits in two at half health.', hello: 'It’s only a line. Everyone’s got a line.', help: { text: 'When a germ falls, {n} damage to another.', n: [4, 6, 8, 12] },
    moves: [m('split', 'Split', 6), m('snap', 'Snap', 9), m('chip', 'Chip', 3, 2)] },
  bats: { name: 'Sinus bats', region: 'echo', role: 'small', hp: 42, tartar: 0, habit: 'A swarm: many small bites.', hello: 'Is it night? Is it night? Is it night?', help: { text: 'Once a fight, cancel a hit of {n} or less.', n: [5, 7, 9, 12] },
    moves: [m('flit', 'Flit', 1, 5), m('swarm', 'Swarm', 2, 5), m('swoop', 'Swoop', 2, 4)] },
  nerve: { name: 'The Nerve', region: 'echo', role: 'tough', hp: 78, tartar: 0, n: 4, habit: 'Every third turn it glows. Each instrument that touches it then shocks you for 4.', hello: 'I’m fine. I’m FINE. Who touched that?',
    moves: [m('coil', 'Coil', 7), m('arc', 'Arc', 4, 2), m('surge', 'Surge', 13)] },
  wisdom: { name: 'Old Wisdom', region: 'echo', role: 'boss', hp: 172, tartar: 6, n: 4, habit: 'Comes out in four pieces. One hit can’t go past the piece it’s on.', hello: 'You’re young. Everyone is. Sit. It’s a long one.', extra: m('riddle', 'A long riddle', 10, 2, { tartar: 5 }),
    moves: [m('yawn', 'Yawn', 6), m('roll', 'Roll over', 5, 2), m('press', 'Press', 14)] },
  /* ---- The Red Line ---- */
  platelets: { name: 'Platelets', region: 'redline', role: 'small', hp: 42, tartar: 4, n: 2, habit: 'Piles up a wall, 2 thicker each turn.', hello: 'Mind out! Wall coming through! Who’s got it?', help: { text: 'Start each fight with Block {n}.', n: [5, 6, 8, 11] },
    moves: [m('stack', 'Stack', 4, 1, { tartar: 2 }), m('shove', 'Shove', 8), m('plug', 'Plug', 5, 1, { tartar: 3 })] },
  mixup: { name: 'Mix-up', region: 'redline', role: 'small', hp: 44, tartar: 0, habit: 'Play two medicines in one turn and its Dose hits you too.', hello: 'Take me with food. Or IS it without food?', help: { text: 'Dose starts {n} higher.', n: [1, 1, 2, 3] },
    moves: [m('swap', 'Swap', 7), m('scatter', 'Scatter', 3, 3), m('spill', 'Spill', 10)] },
  highlow: { name: 'Highs and Lows', region: 'redline', role: 'small', hp: 45, tartar: 0, habit: 'Swings between huge and tiny.', hello: 'BEST NIGHT OF MY LIFE! Oh. No. Is it? No.', help: { text: 'Heal {n} every third turn.', n: [2, 3, 4, 6] },
    moves: [m('high', 'High', 15), m('low', 'Low', 2)] },
  gauge: { name: 'The Gauge', region: 'redline', role: 'tough', hp: 78, tartar: 0, n: 16, habit: 'A hit of 16 or more pushes its needle up. At three it blows: 12 to you.', hello: 'I’m not cross. I’m just at a hundred and ninety.',
    moves: [m('hiss', 'Hiss', 4, 2), m('pound', 'Pound', 10), m('rise', 'Rise', 13)] },
  storm: { name: 'The Storm', region: 'redline', role: 'boss', hp: 112, tartar: 4, n: 8, habit: 'An engine and three cars. The engine takes a tenth less for each car. From the eighth turn it hits twice as hard.', hello: 'Can’t stop! Haven’t stopped! What IS a stop?', parts: ['car', 'car', 'car'], extra: m('whistle', 'Whistle', 8, 2),
    moves: [m('steam', 'Steam', 7), m('pistons', 'Pistons', 3, 3), m('ram', 'Ram', 12)] },
  /* ---- The Night Fair ---- */
  toffee: { name: 'Toffee', region: 'fair', role: 'small', hp: 44, tartar: 0, habit: 'Sticks two of your instruments together: play both or neither.', hello: 'Free! It’s all free! Don’t pull that.', help: { text: 'Once a fight, your {n} cheapest instruments are free.', n: [1, 2, 2, 3] },
    moves: [m('stretch', 'Stretch', 6), m('pull', 'Pull', 3, 2), m('snap', 'Snap', 11)] },
  ticket: { name: 'Ticket Taker', region: 'fair', role: 'small', hp: 38, tartar: 0, n: .75, habit: 'Behind a curtain. Your attacks find it 3 times in 4; the rest do half.', hello: 'Pick a curtain. Three to one. I never lie.', help: { text: 'The peddler has {n} more things.', n: [1, 1, 2, 3] },
    moves: [m('stub', 'Tear a stub', 7), m('shuffle', 'Shuffle', 3, 3), m('reveal', 'Reveal', 11)] },
  firsttooth: { name: 'First Tooth', region: 'fair', role: 'small', hp: 52, tartar: 0, n: 1.5, habit: 'An instrument it has seen before does half again as much. A new one does a quarter less.', hello: 'Is that one new? I don’t like new ones.', help: { text: 'Camps heal {n} more.', n: [6, 8, 10, 14] },
    moves: [m('wobble', 'Wobble', 5), m('cry', 'Cry', 3, 2), m('kick', 'Kick', 10)] },
  mirrormaze: { name: 'Mirror Maze', region: 'fair', role: 'tough', hp: 76, tartar: 0, n: .2, habit: 'Gives back a fifth of the damage you did last turn.', hello: 'I know that face. I’ve got it here somewhere.',
    moves: [m('glint', 'Glint', 6), m('double', 'Double', 3, 2), m('shatter', 'Shatter', 10)] },
  ringmaster: { name: 'The Ringmaster', region: 'fair', role: 'boss', hp: 170, tartar: 6, n: 2, habit: 'Three acts: grinds like Bruxa, digs in like the Lodger, burns like the Crater.', hello: 'Every seat’s free tonight! Not that one.', extra: m('encore', 'Encore', 8, 3),
    moves: [m('whip', 'Crack the whip', 8), m('juggle', 'Juggle', 3, 3), m('finale', 'Big finish', 14)] },
};
/* what comes with some of them; never met on their own */
const PARTS = {
  redtrep: { name: 'Trep', of: 'redcomplex', hp: 44, tartar: 0, n: 2, moves: [m('drill', 'Corkscrew', 2, 2), m('twist', 'Twist', 5)] },
  redtan: { name: 'Tanny', of: 'redcomplex', hp: 46, tartar: 4, n: 2, moves: [m('poke', 'Poke', 4), m('spit', 'Spit', 2, 2)] },
  rafter: { name: 'Rafter', of: 'raft', hp: 10, tartar: 0, moves: [m('splash', 'Splash', 3), m('row', 'Row', 2)] },
  car: { name: 'Car', of: 'storm', hp: 22, tartar: 0, moves: [m('rattle', 'Rattle', 2), m('sway', 'Sway', 3)] },
  dust: { name: 'The Dust', hp: 60, tartar: 0, habit: 'Settles on one of your instruments each turn. A right answer blows it off.', moves: [m('settle', 'Settles', 0, 0, { does: 'Covers one instrument' })] },
  half: { name: 'Half a Crack', of: 'crack', hp: 20, tartar: 0, moves: [m('chip', 'Chip', 2, 2), m('snap', 'Snap', 5)] },
};
/* the first night's: one Gingi in a deep pocket, the fight the prototype is */
const FIRST = { id: 'gingi', name: 'Gingivalis', hp: 160, tartar: 10, rage: 12,
  moves: [m('bite', 'Bite', 10), m('spit', 'Triple spit', 4, 3), m('harden', 'Harden', 5, 1, { tartar: 14 }), m('chomp', 'Big chomp', 20)] };
const byRegion = (region, role) => Object.keys(GERMS).filter(k => GERMS[k].region === region && (!role || GERMS[k].role === role));
module.exports = { GERMS, PARTS, FIRST, byRegion, of: id => GERMS[id] || PARTS[id] };
