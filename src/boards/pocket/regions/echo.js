/* Echo Caverns, in a script of its own (game/echo.js): what it looks like, its pictures, and who you meet there. As regions/canals.js. */
'use strict';
const PLACES = require('../world/places.js'), ART = require('../world/atlas.js'), { SCENES } = require('../data/scenes.js'), { LOOKS } = require('../world/looks.js');
PLACES.echo = require('../world/quiet.js')(require('../world/echo.js'), require('./echo-quiet.js')); PLACES.echo.film = require('../world/echo-film.js'); ART.sheets.echo = require('./echo.json'); SCENES.echo = require('./echo-scenes.js'); Object.assign(LOOKS, require('../world/echo-looks.js'));
module.exports = { id: 'echo' };
