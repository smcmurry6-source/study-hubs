/* Enamel Heights, in a script of its own (game/enamel.js): what it looks like, its pictures, and who you meet there. main.js fetches it the first time a night goes there, or something from there is looked at.
   It's run once, after pocket.js, and puts each thing where Gumwood's is. What has to be known without it (its germs' numbers and names, the colors of the ones that make friends, whose story it is) is in pocket.js, and its story and what
   there is to notice in more.js and talk.json. Its own limit is GAME_REGION_LIMIT in src/boards/config.js. */
'use strict';
const PLACES = require('../world/places.js'), ART = require('../world/atlas.js'), { SCENES } = require('../data/scenes.js'), { LOOKS } = require('../world/looks.js');
PLACES.enamel = require('../world/quiet.js')(require('../world/enamel.js'), require('./enamel-quiet.js')); PLACES.enamel.film = require('../world/enamel-film.js'); ART.sheets.enamel = require('./enamel.json'); SCENES.enamel = require('./enamel-scenes.js'); Object.assign(LOOKS, require('../world/enamel-looks.js'));
module.exports = { id: 'enamel' };
