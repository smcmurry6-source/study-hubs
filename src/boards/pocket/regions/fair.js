/* The Night Fair, in a script of its own (game/fair.js): what it looks like, its pictures, and who you meet there. As regions/canals.js. */
'use strict';
const PLACES = require('../world/places.js'), ART = require('../world/atlas.js'), { SCENES } = require('../data/scenes.js'), { LOOKS } = require('../world/looks.js');
PLACES.fair = require('../world/quiet.js')(require('../world/fair.js'), require('./fair-quiet.js')); PLACES.fair.film = require('../world/fair-film.js'); ART.sheets.fair = require('./fair.json'); SCENES.fair = require('./fair-scenes.js'); Object.assign(LOOKS, require('../world/fair-looks.js'));
module.exports = { id: 'fair', stalls: require('../ui/stalls.js') };
