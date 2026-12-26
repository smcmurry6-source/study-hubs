/* Papilla Meadows, in a script of its own (game/papilla.js): what it looks like, its pictures, and who you meet there. As regions/canals.js. */
'use strict';
const PLACES = require('../world/places.js'), ART = require('../world/atlas.js'), { SCENES } = require('../data/scenes.js'), { LOOKS } = require('../world/looks.js');
PLACES.papilla = require('../world/quiet.js')(require('../world/papilla.js'), require('./papilla-quiet.js')); PLACES.papilla.film = require('../world/papilla-film.js'); ART.sheets.papilla = require('./papilla.json'); SCENES.papilla = require('./papilla-scenes.js'); Object.assign(LOOKS, require('../world/papilla-looks.js'));
module.exports = { id: 'papilla' };
