/* Gumwood, in a script of its own (game/gumwood.js) as every region is: what it looks like, and who you meet there. Its pictures are
   the first ones' (world/atlas.js), and the first night needs none of them. It comes in behind the title (main.js). */
'use strict';
const PLACES = require('../world/places.js'), { SCENES } = require('../data/scenes.js'), { LOOKS } = require('../world/looks.js');
PLACES.gumwood = require('../world/quiet.js')(require('../world/gumwood.js'), require('./gumwood-quiet.js')); SCENES.gumwood = require('./gumwood-scenes.js'); Object.assign(LOOKS, require('../world/gumwood-looks.js'));
module.exports = { id: 'gumwood' };
