/* Crown Harbor's third script, game/open.js: the title, and the opening a new practice starts with (docs/boards/game/OPENING.md). main.js fetches it when the game opens; the opening's pictures
   come only when there's an opening to watch. tools/build-boards.js bundles it with everything pocket.js already holds left out, like more.js. Its own limit is GAME_OPEN_LIMIT in src/boards/config.js. */
'use strict';
const { film, BEATS } = require('./world/film.js'), opening = require('./ui/opening.js');
module.exports = { film, BEATS, opening };
