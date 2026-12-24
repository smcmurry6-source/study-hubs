/* An issue of The Harbor Molar, made up from data/molar.js and what is true today. Pure: ui/molar.js prints it.
     M       the paper's words. back: data/callbacks.js, for the show and the post
     t       facts() in rules/talk.js
     night   nights played, which is what the small ads that tell a story go by. id: a number that's new when there's a new issue
     said, say   what has been printed before, by column (save.js): the same issue comes back as it was, however often it's opened */
'use strict';
const T = require('./talk.js');
function issue(M, back, t, { night, id, said, say }) {
  const was = said('molar'), again = was[0] === id, out = [id], n = id % 997 + night, heads = M.heads.map(h => [h, h[2] || '']), post = k => back.filter(l => l[0] === k);
  /* one of a column, by its number: the one this issue had, or the next to print. some: which of them could be */
  const one = (k, list, some = () => true, by = n) => { let at = again ? was[out.length] : -1; if (!list[at]) { const l = list.map(x => some(x) ? x : [x, 'never']), got = T.pick(l, t, said('m:' + k), by); at = got ? got.at : -1; if (got) say('m:' + k, got.heard); } out.push(at); return at < 0 ? null : T.words(list[at]); };
  /* last night while it's news, and what was special about it before what's always so; then the town */
  const near = t.has('won') || t.has('lost') || t.has('away'), about = h => /\b(won|lost|away)\b/.test(h[1]), seen = said('m:head'), rare = h => about(h) && (h[1].includes(' ') || h[1] === 'away') && T.fits(h[1], t) && !seen.includes(heads.indexOf(h)), special = heads.some(rare);
  const head = one('head', heads, h => near ? special ? rare(h) : about(h) : !about(h)), brief = one('head', heads, h => !about(h) && h[0] !== head);
  const ads = [0, 1].map(k => { const s = M.serials[(night * 2 + k) % M.serials.length]; return s[Math.min(s.length - 1, Math.floor(night * 2 / M.serials.length))]; }); ads.push(one('small', M.small), one('small', M.small, x => T.words(x) !== ads[2], n + 1));
  /* the show and the post are about you when there's something new to say about you */
  const yours = k => { const l = post(k).map(x => [x[2], x[1]]), had = said('m:' + k + '2'), at = again ? was[out.length] : l.findIndex((x, i) => !had.includes(i) && T.fits(x[1], t)); out.push(l[at] ? at : -1); if (l[at] && !again) say('m:' + k + '2', [...had, at]); return l[at] ? l[at][0] : null; };
  const said1 = yours('radio'), radio = one('radio', M.radio), wrote = yours('letter'), letter = one('letter', M.letters), fixed = one('fixed', M.fixed);
  if (!again) say('molar', out); const log = T.pick(M.log, t, [], n);
  return { no: 2100 + night, head, brief: brief && brief[0], ads: ads.filter(Boolean), radio: said1 || radio, letter: wrote || letter, yours: { radio: !!said1, letter: !!wrote }, fixed, log: log ? log.text : '' };
}
module.exports = { issue };
