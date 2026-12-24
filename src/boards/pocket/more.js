/* Deep Pocket's second script, game/more.js: what the first look at the game doesn't need, fetched behind it (main.js more()). tools/build-boards.js bundles it with everything pocket.js already
   holds left out: a file both of them use is pocket.js's, once, so what it remembers is shared. Its styles are in here with it. Its own limit is GAME_MORE_LIMIT in src/boards/config.js. */
'use strict';
const paper = require('./rules/molar.js'), molar = require('./ui/molar.js'), notice = require('./ui/notice.js'), packing = require('./ui/pack.js'), board = require('./ui/board.js'), books = require('./ui/library.js'), decorate = require('./ui/decorate.js'), rooms = require('./ui/rooms.js'), { wear, face } = require('./world/wear.js'), { weather } = require('./world/weather.js'), tale = require('./data/story.js'), endings = require('./world/ending.js');
{ const s = document.createElement('style'); s.textContent = molar.CSS + packing.CSS + board.CSS + books.CSS + decorate.CSS; document.head.append(s); }
module.exports = { issue: paper.issue, print: molar.print, notice, packing, board, books, rooms, shop: decorate.shop, wear, face, weather, tale, endings };
