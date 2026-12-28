/* Keep study notes out of play buttons. The bag and Almanac use the hub’s
   source links, which load the public fact index only when needed. */
'use strict';
const { esc } = require('./kit.js');
module.exports = function back(id, refsHTML, words) {
  if (!words || !words.backs) return '';
  const backs = words.backs;
  const { text, ref } = backs[id];
  return `<details class="dp-study"><summary>In the clinic</summary>${esc(text)} <small>Boards · ${esc(ref)}</small>${refsHTML ? refsHTML([ref], 'card') : ''}</details>`;
};
