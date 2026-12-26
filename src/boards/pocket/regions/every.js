/* The end of the end, the second script of the finale (game/every.js): films 4 and 5, and the ten talks after the last night. It comes after game/finale.js, whose places, people and faces it borrows. rules/finale.js
   LATER says when each part comes, and main.js finale() plays it */
'use strict';
const PLACES = require('../world/places.js'), ART = require('../world/atlas.js'), { REGULARS } = require('../data/town.js'), WORDS = require('../data/every.js');
PLACES.every = { film: require('../world/every-film.js') }; ART.sheets.every = require('./every.json');
/* one from this sheet, and which pictures: at rest, and with their mouth open */
const OWN = { list: ['list', 0, 0], germ: ['hope', 0, 1], gus: ['gusf', 2, 3], marlo: ['mwrite', 5, 3] };
/* everybody else: the finale's own faces, and the town's from the patients' */
const face = (W, last = window.BoardsPocket_finale.face(W)) => (kind, on) => { const [who] = kind.split(':'), o = OWN[who], k = REGULARS[who]; if (o) return W.still(o[0], o[on ? 2 : 1]); if (!k) return last(kind, on); const f = on ? 3 : 2; return W.still('patients', W.sprite('patients').a[k.build][0] + f, { map: k.map, tag: `:${who}${f}`, amb: .36 }); };
module.exports = { id: 'every', WORDS, face };
