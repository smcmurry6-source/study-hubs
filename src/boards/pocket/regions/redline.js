/* The Red Line, in a script of its own (game/redline.js): what it looks like, its pictures, and who you meet there. As regions/canals.js. */
'use strict';
const PLACES = require('../world/places.js'), ART = require('../world/atlas.js'), { SCENES } = require('../data/scenes.js'), { LOOKS } = require('../world/looks.js');
PLACES.redline = require('../world/quiet.js')(require('../world/redline.js'), require('./redline-quiet.js')); PLACES.redline.film = require('../world/redline-film.js'); ART.sheets.redline = require('./redline.json'); SCENES.redline = require('./redline-scenes.js'); Object.assign(LOOKS, require('../world/redline-looks.js'));
module.exports = { id: 'redline' };
