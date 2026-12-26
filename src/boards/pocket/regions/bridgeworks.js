/* the Bridgeworks, in a script of its own (game/bridgeworks.js): what it looks like, its pictures, and who you meet there. As regions/canals.js. */
'use strict';
const PLACES = require('../world/places.js'), ART = require('../world/atlas.js'), { SCENES } = require('../data/scenes.js'), { LOOKS } = require('../world/looks.js');
PLACES.bridgeworks = require('../world/quiet.js')(require('../world/bridgeworks.js'), require('./bridgeworks-quiet.js')); PLACES.bridgeworks.film = require('../world/bridgeworks-film.js'); ART.sheets.bridgeworks = require('./bridgeworks.json'); SCENES.bridgeworks = require('./bridgeworks-scenes.js'); Object.assign(LOOKS, require('../world/bridgeworks-looks.js'));
module.exports = { id: 'bridgeworks' };
