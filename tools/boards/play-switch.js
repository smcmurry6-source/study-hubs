/* Only on Sam's private play link (play-link.mjs puts it there; the site never loads it): any season, hour and weather at the practice.
   It sets window.DP_WHEN, which the game reads as its clock (src/boards/pocket/main.js, world/index.js). It's there while the practice
   has nothing over it, and "As it is" gives the real day back.
   And seven places in the story to jump to, and the eight pictures past Depth 6 (a night at Depth 7 each, with a quiet stop next: Tonight, Carry on, then the way it's on), on a copy of the practice: what was played is put by first (KEPT), and "My own practice" brings it back as it was.
   And in a fight, a button that puts down the germ you point at (Sam, 2026-12-30: "insta defeats an enemy so i can play through faster"): window.DP_ZAP, which play-link.mjs puts in the copy's game. */
(function () {
  var KEY = 'boards-pocket-v1', KEPT = KEY + ':own', GO = 'dps-go', store = function (f) { try { return f(window.localStorage); } catch (e) { return null; } };
  /* a packed night for each picture past Depth 6: play-link.mjs puts them here (tools/pocket/deep.js) */
  var DEEP = {};
  /* the save, as if the story had come this far: all eight places healed, then what's been seen of the finale, long enough ago for the next of it */
  function as(s, far) {
    var D = 1e5 - Math.floor(Date.now() / 864e5), had = s && s.best ? s : { v: 4, born: { t: 0 }, purse: {}, bought: {}, best: {}, last: {}, clinic: { rooms: {} } }, b = had.best;
    ['gumwood', 'enamel', 'canals', 'bridgeworks', 'papilla', 'echo', 'redline', 'fair'].forEach(function (r) { b['story:' + r] = 3; b['wrap:' + r] = b['wrap:' + r] || 1; [1, 2, 3].forEach(function (k) { ['before', 'after'].forEach(function (w) { var t = 'told:' + r + ':' + k + ':' + w; b[t] = b[t] || D + 9; }); }); });
    b.open = Math.max(b.open || 0, 36); b.level = Math.max(b.level || 0, 25); if (!Object.keys(had.purse).length) had.purse = { d: { n: 1, earned: 900, fights: 24, wins: 24 } }; delete had.last.night;
    var all = ['home1', 'mat', 'home2', 'seat', 'last', 'home3', 'home4', 'polite', 'steps', 'lamps', 'home5', 'pillow', 'soup', 'wound', 'job', 'sunday', 'glass', 'door'], upto = { before: 0, last: 4, after: 5, open: 6, up: 10, all: 18, friends: 18 }[far.slice(0, 2) === 'q:' ? 'all' : far];
    all.concat('wait1').forEach(function (k) { delete b[k]; }); all.slice(0, upto).forEach(function (k, i) { b[k] = D + 3 * (upto - i); }); if (far === 'after') b.last = D; if (upto > 5) b.wait1 = 1; delete b.asked; if (upto) b.asked = D + 9 + 3 * upto;
    /* friendship: all five of everybody's to read again in the almanac, or everybody's fifth still to come, one a day */
    if (upto > 17) ['marlo', 'dot', 'juno', 'gus', 'fern', 'quill', 'nell', 'pip', 'rosa', 'kit', 'amara', 'theo', 'ines', 'wes'].forEach(function (id) { b['f:' + id] = far === 'friends' ? 4e5 + 1e5 - D - 9 : 5e5 + 1e5 - D - 3; });
    if (far.slice(0, 2) === 'q:') { delete b[far]; had.last.night = { at: Date.now(), v: DEEP[far.slice(2)] }; } return had;
  }
  /* before the game reads its save: this runs as the page loads */
  store(function (L) {
    var go = L.getItem(GO), own; if (!go) return; L.removeItem(GO); own = L.getItem(KEPT); if (go === 'own') { if (own === null) return; if (own) L.setItem(KEY, own); else L.removeItem(KEY); return L.removeItem(KEPT); }
    if (own === null) { own = L.getItem(KEY) || ''; L.setItem(KEPT, own); } L.setItem(KEY, JSON.stringify(as(own ? JSON.parse(own) : null, go)));
  });
  var DAYS = { winter: ['2026-12-03', '2027-01-20'], spring: ['2027-03-22', '2027-04-22'], summer: ['2027-06-03', '2027-07-15'], fall: ['2027-09-24', '2027-10-28'] };
  var EVENING = { winter: 16.4, spring: 18.7, summer: 19.3, fall: 17.6 }, SKY = { clear: { snow: 0, rain: 0, fog: 0 }, snow: { snow: 1, rain: 0, fog: 0 }, rain: { snow: 0, rain: 1, fog: 0 }, fog: { snow: 0, rain: 0, fog: 1 } };
  var LISTS = [['season', 'Season', [['', 'As it is'], ['winter', 'Winter'], ['spring', 'Spring'], ['summer', 'Summer'], ['fall', 'Fall']]], ['week', 'When in it', [['1', 'The middle'], ['0', 'Its first week']]],
    ['hour', 'Time of day', [['', 'As it is'], ['morning', 'Morning'], ['evening', 'Evening'], ['night', 'Night']]], ['sky', 'Weather', [['', 'As it is'], ['clear', 'Clear'], ['snow', 'Snow'], ['rain', 'Rain'], ['fog', 'Fog']]]];
  var css = '#dps{position:fixed;z-index:2147483000;left:11px;top:76px;font:700 15px/1.3 Nunito,system-ui,sans-serif;color:#2a1b30}#dps[hidden],#dps div[hidden],#dpz[hidden]{display:none}#dpz{position:fixed;z-index:2147483000;right:11px;top:76px;color:#2a1b30}#dps button,#dpz{min-height:44px;padding:6px 14px;border:3px solid #2a1b30;background:#fff1d6;color:inherit;font:700 15px/1.3 Nunito,system-ui,sans-serif;cursor:pointer}@media(max-aspect-ratio:1/1){#dpz{left:11px;right:auto;top:12px;padding:6px 10px}#dpz span{display:none}}' +
    '#dps div{width:210px;margin-top:6px;padding:10px 12px 12px;border:3px solid #2a1b30;background:#fff1d6}#dps label{display:block;margin-top:6px}#dps select{display:block;width:100%;min-height:44px;margin-top:2px;font:inherit;color:inherit;background:#fff;border:2px solid #b98a55}@media(max-height:500px){#dps div{position:absolute;left:100%;top:-60px;margin:0 0 0 8px;width:380px;display:grid;grid-template-columns:1fr 1fr;gap:0 12px}}';
  function start() {
    var el = document.createElement('div'); el.id = 'dps'; el.hidden = true;
    el.innerHTML = '<style>' + css + '</style><button type="button" aria-expanded="false">Season, story</button><div hidden><label>The story<select data-story><option value="own">My own practice</option><option value="before">Before the ending</option><option value="last">The last night</option><option value="after">After the last night</option><option value="open">The bakery opens (film 4)</option><option value="up">The way up (film 5, tonight)</option><option value="all">After everything</option><option value="friends">A friend has something to say</option>' + [['gumwood', 'Gumwood'], ['enamel', 'Enamel Heights'], ['canals', 'The Canals'], ['bridgeworks', 'Bridgeworks'], ['papilla', 'Papilla Meadows'], ['echo', 'Echo Caverns'], ['redline', 'The Red Line'], ['fair', 'The Night Fair']].map(function (r) { return '<option value="q:' + r[0] + '">Past Depth 6: ' + r[1] + '</option>'; }).join('') + '</select></label>' + LISTS.map(function (l) { return '<label>' + l[1] + '<select data-k="' + l[0] + '">' + l[2].map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select></label>'; }).join('') + '</div>';
    var b = el.querySelector('button'), box = el.querySelector('div'), get = function (k) { return el.querySelector('[data-k=' + k + ']').value; };
    b.onclick = function () { box.hidden = !box.hidden; b.setAttribute('aria-expanded', String(!box.hidden)); };
    var story = el.querySelector('[data-story]'), at = store(function (L) { return L.getItem(KEPT) !== null && L.getItem(GO + '-at'); }) || 'own'; story.value = at;
    story.onchange = function (e) { e.stopPropagation(); store(function (L) { L.setItem(GO, story.value); L.setItem(GO + '-at', story.value); }); location.reload(); };
    box.onchange = function () {
      var s = get('season'), h = get('hour'), w = get('sky'), at = {}, m = new Date().getMonth(), real = m > 10 || m < 2 ? 'winter' : m < 5 ? 'spring' : m < 8 ? 'summer' : 'fall';
      if (s) at.day = DAYS[s][+get('week')]; if (h) at.hour = h === 'morning' ? 9.5 : h === 'night' ? 22 : EVENING[s || real]; if (w) at.weather = SKY[w]; window.DP_WHEN = at;
    };
    var zap = document.createElement('button'); zap.id = 'dpz'; zap.type = 'button'; zap.hidden = true; zap.onclick = function () { zap.blur(); window.DP_ZAP.go(); };
    setInterval(function () { if (!el.isConnected) document.body.appendChild(el); if (!zap.isConnected) document.body.appendChild(zap);      /* the hub draws the page's body itself, after this */
      var z = window.DP_ZAP, on = !!document.querySelector('.dp-game') && !document.querySelector('.dp-game dialog[open]') && !!z && z.can(); zap.hidden = !on; if (on) { var t = z.last() ? 'Clear<span> this layer</span>' : 'Defeat<span> this germ</span>'; if (zap.innerHTML !== t) zap.innerHTML = t; zap.setAttribute('aria-label', zap.textContent); }
      el.hidden = !document.querySelector('.dp-game[data-phase=home]');
      var c = document.querySelector('#dp-class'), r = c && c.getBoundingClientRect(); el.style.top = r && r.width && r.left < 200 ? Math.round(r.bottom + 10) + 'px' : ''; }, 250);      /* under the classmates' button, not over it */
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
