/* The end of the story, in a script of its own (game/finale.js), as a region's is: who lives across the street, the films so far, and the two talks between them. Nobody downloads it until all eight regions have been
   healed and told. rules/finale.js says when each part comes, and main.js finale() plays it */
'use strict';
const PLACES = require('../world/places.js'), ART = require('../world/atlas.js'), { STAFF } = require('../data/town.js'), WORDS = require('../data/finale.js'), last = require('../last.js');
PLACES.finale = require('../world/linwood.js'); PLACES.finale.film = require('../world/finale-film.js'); ART.sheets.finale = require('./finale.json'); require('../rules/dust.js');
/* whose picture, and which: at rest, and with their mouth open. Rosa's are the patients' (`people`) */
const FACES = { linwood: { calm: [0, 1], lost: [2, 2], sorry: [3, 3], pointing: [0, 4], glad: [5, 1], laughing: [6, 6], short: [7, 7], away: [8, 8] }, sweet: { calm: [0, 1], up: [0, 3], sorry: [2, 2], rest: [4, 4] }, rosa: { calm: [2, 3] } };
const face = W => (kind, on) => { const [who, how] = kind.split(':'), f = FACES[who][how][on ? 1 : 0]; return who === 'rosa' ? W.still('patients', W.sprite('patients').a[STAFF.rosa.build][0] + f, { map: STAFF.rosa.map, tag: ':rosa' + f, amb: .36 }) : W.still(who === 'sweet' ? 'mat' : who, f); };
module.exports = { id: 'finale', WORDS, face, last };
