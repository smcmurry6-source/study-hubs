/* Crown Harbor's guide, game/guide.js: what explains each new thing the first time it turns up, what a small thing on the screen is when it's pointed at, and the book behind the ? button. main.js
   fetches it as the game opens and never waits for it: without it a new thing is one line on its sheet (data/lessons.js) and the ? page is the short one. tools/build-boards.js bundles it with
   everything pocket.js already holds left out, like more.js. Its own limit is GAME_GUIDE_LIMIT in src/boards/config.js. */
'use strict';
module.exports = { guide: require('./ui/coach.js') };
