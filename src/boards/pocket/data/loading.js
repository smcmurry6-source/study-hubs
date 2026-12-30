/* What the loading screen says (load.js). STEPS: how far along the game is once each part is in, and what's happening on the boat until the next. The numbers are about how long each takes on a
   phone. TIPS: how the game works and small things to notice in town. Nothing here is a clinical fact, and nothing gives the story away (docs/boards/game/LORE.md) */
'use strict';
const WORDS = {
  STEPS: { start: [.04, 'Casting off'], css: [.1, 'Casting off'], code: [.26, 'Raising the anchor'], fonts: [.34, 'Reading the letter again'], world: [.42, 'Watching for the lighthouse'], season: [.72, 'Checking the weather'], rooms: [.8, 'Sweeping the practice'], icons: [.87, 'Packing the supply bag'], title: [.93, 'Lighting the lanterns'] },
  HERE: 'Land ahead!',
  TIPS: [
    ['The harbor', 'Long ago, ferrymen found this town by its cliffs: white, and square like teeth.'],
    ['Say how sure you are', 'Sure and right heals 8 and charges your next instrument. It does double.'],
    ['The stopped clock', 'The clock in your waiting room says ten past four. It says that all day.'],
    ['Streaks', 'Answer several in a row right, and every hit gets stronger.'],
    ['Mason', 'Every evening the cat leaves by the same window. Nobody has asked where he goes.'],
    ['Second chances', 'A question you miss comes back a few turns later. Get it right then for extra energy and a charged instrument.'],
    ['Read the bubble', 'The bubble over a germ’s head shows what it does next. Plan your turn around it.'],
    ['The lighthouse', 'Marlo writes in the logbook every night. Some entries are only about the weather.'],
    ['The Harbor Molar', 'There’s a new paper on the waiting-room table after every night. Read the small ads.'],
    ['Same sky', 'It’s the same season and time of day in Crown Harbor as it is where you are.'],
    ['Don’t dawdle', 'After seven turns the germs get angrier every turn.'],
    ['Captain Juno', 'Juno’s teeth are fine. If you ask, they’re fine.'],
  ],
};
/* the rides (trip.js). What's happening on the way down to each region, and, last, on the way back up from it. The tips are the region's own: main.js takes them from data/patients.js */
WORDS.RIDES = {
  gumwood: ['Headlamp on, and very small', 'Past the gumline', 'Lanterns below', 'Up past the gumline'],
  enamel: ['Headlamp on, and very small', 'Through the ice', 'Snow on the chimneys', 'Up through the ice'],
  canals: ['Headlamp on, and very small', 'Down behind the brickwork', 'You can hear the water', 'Up behind the brickwork'],
  bridgeworks: ['Headlamp on, and very small', 'Down through the girders', 'Something’s ticking', 'Up through the girders'],
  papilla: ['Headlamp on, and very small', 'Into the soft ground', 'Mind the mushrooms', 'Out of the soft ground'],
  echo: ['Headlamp on, and very small', 'Down where it’s dark', 'Say hello, and wait', 'Up out of the dark'],
  redline: ['Headlamp on, and very small', 'Mind the gap', 'The platform’s warm', 'All change, going up'],
  fair: ['Headlamp on, and very small', 'Under the big top', 'You can smell the popcorn', 'Out from the big top'],
  finale: ['Headlamp on, and very small', 'Down through the dust', 'It’s very quiet', 'Up through the dust'],
};
WORDS.UP = { won: ['Everyone’s waving', 'Somebody left a light on'], lost: ['There’s always tomorrow', 'Somebody left a light on'] };
module.exports = WORDS;
