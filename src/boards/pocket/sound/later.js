/* The game's sound before its script is here: game/sound.js (player.js), asked for as the game opens and come behind it. Until then this remembers what was
   asked for last, in order, and tells the player when it's made. An effect that's asked for meanwhile isn't heard, as when its own file isn't here yet.
   If the script doesn't come it's asked for again: the game is quiet, never stopped. get: fetches the script, and says what makes a player. */
'use strict';
const { up, base } = require('./files.js');
const KEPT = ['start', 'set', 'song', 'radio', 'air', 'heat', 'streak', 'asking', 'feel', 'place', 'mood', 'grown', 'volume'], MISSED = ['play', 'duck', 'end'], AGAIN = 15000;

module.exports = function later({ get, ...how }) {
  const here = !!((window.DP_SOUND || up && base) && (window.AudioContext || window.webkitAudioContext) && window.fetch), told = new Map(); let real = null, closed = false, lost = false, wanted = how.on;
  const me = {
    here, close() { closed = true; told.clear(); if (real) real.close(); },
    get doing() { return real ? real.doing : !wanted ? 'off' : lost ? 'lost' : 'loading'; },
    get state() { return real ? real.state : { on: wanted, ctx: null, song: null, now: null, log: [], bytes: 0, air: null, outside: {}, packs: [], voices: [] }; },
  };
  for (const k of KEPT) me[k] = (...a) => { if (real) return real[k](...a); if (closed) return; if (k === 'set') { wanted = a[0]; return; } if (k === 'start') return; const key = k === 'volume' ? k + a[0] : k; told.delete(key); told.set(key, [k, a]); };
  for (const k of MISSED) me[k] = (...a) => { if (real) real[k](...a); };
  (function ask() {
    if (closed || !here) return;
    get().then(player => { if (closed) return;    // A promise callback is no longer the iPhone tap. Carry consent forward and
      // let the player's gesture listeners create the context on the next tap.
      real = player({ ...how, on: wanted }); for (const [k, a] of told.values()) real[k](...a); told.clear(); }, () => { lost = true; setTimeout(ask, AGAIN); });
  })();
  return me;
};
