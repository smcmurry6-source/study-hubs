/* The last night, acted out (docs/boards/game/FINALE.md): what act.js does everywhere else, for what only happens here. The dust and who helps with it (rules/dust.js), a layer after another, what's said over their
   heads, and the camp. The place is world/linwood.js, the words are data/finale.js NIGHT. In the finale's script.
   g: { page, W, sound, hit(hit, crit, class), draw(), gone(i), show(), S(), note(text) } */
'use strict';
const { NIGHT: { NAMES, FRIENDS, LAYERS, DOWN, CAMP, FIRE, DOES } } = require('./data/finale.js');
/* what only this night has to look like: the dust on an instrument, and a name over what's said */
const CSS = `.dp-game .dp-card.dp-dusty{--c:#a9a5b2;filter:grayscale(.9) brightness(1.04);opacity:1}
.dp-game .dp-dusty::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;background:var(--dust) 50% -2px/126% auto no-repeat;image-rendering:pixelated}
.dp-game .dp-card.dp-dusty b,.dp-game .dp-card.dp-dusty span:not(.dp-cost){position:relative;z-index:2;color:#3b1d3f;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 5px #fff}
.dp-game #dp-bubble b{display:block;font:inherit;font-size:19px;color:var(--plum)}.dp-game .dp-voices li{grid-template-columns:1fr}`;
module.exports = g => {
  const { page, W, sound } = g, el = page.el; looks(page); el.style.setProperty('--dust', `url(${W.still('ldrift', 0)})`);
  /* somebody says something: over their head, or in the light from a long way up. A tap goes on */
  async function said(who, text) {
    const from = NAMES[who] ? who : 'above', name = NAMES[who] || FRIENDS[who]; page.quiet(); W.sprout('says', from); let go; const tap = new Promise(r => { go = r; }), t = performance.now(), on = e => { if (performance.now() - t > 300 && !(e.key && e.key.length > 1 && !['Enter', 'ArrowRight'].includes(e.key))) go(); };
    el.addEventListener('pointerdown', on, true); document.addEventListener('keydown', on, true); await Promise.race([page.bubble(() => W.sprout('over', from), text, 1500 + text.length * 44, null, name), tap]);
    el.removeEventListener('pointerdown', on, true); document.removeEventListener('keydown', on, true); page.hush(); W.sprout('says', '');
  }
  const all = async list => { for (const [who, text] of list || []) { if (who === 'sweet') await W.sprout('out'); await said(who, text); } };
  const note = t => page.popup({ x: 8, y: 96 }, t, 'note');
  /* what's clean plays again: an instrument or two more in the song for every two layers (tools/pocket/music/homeward.py) */ const heals = l => sound.grown(l >> 1);
  const DUST = {
    off() { sound.play('throw'); note('Blown off'); },
    on() { sound.play('dose'); },
    async above(e) { sound.play('door', 0, 0, .3); await said(e.who, LAYERS[e.layer].above); if (e.who === 'gus') W.sprout('held', 3); sound.play(e.who === 'pip' ? 'friend' : 'set'); note(DOES[e.who]); await W.wait(200); },
    async below(e) {
      if (e.who === 'sweet') { await W.sprout('out'); await said('sweet', LAYERS[e.layer].below); return W.sprout('sweep'); }
      await W.sprout('come', e.who); if (LAYERS[e.layer].below) await said(e.who, LAYERS[e.layer].below); await W.sprout('push'); W.later(() => W.sprout('leave'), 700);
    },
    async clear(e) { page.quiet(); g.show().foes[e.foe].hp = 0; g.draw(); W.later(() => sound.play(e.layer === 7 ? 'bosscleared' : 'cleared'), 250); await W.sprout('clear', e.layer); W.cheer(2); await all(LAYERS[e.layer].after); await W.wait(200); },
    async next(e) { const f = g.show().foes[e.foe]; f.hp = e.hp; f.dose = 0; f.numb = false; W.dose(e.foe, 0); g.draw(); heals(e.layer); await W.sprout('walk', e.layer); await all(LAYERS[e.layer].way); },
  };
  return {
    dust: e => DUST[e.what] && DUST[e.what](e),
    async blow(e) { if (e.family === 'heal') sound.play('heal'); else sound.play('throw', 0, .04); W.sprout('blow', e.family); g.hit(e.hit, false, e.family === 'heal' ? 'heal' : ''); await W.wait(260); },
    /* half of it, or all: nobody was beaten */
    async down(e) { page.quiet(); g.gone(e.foe); if (g.S().foes[e.foe].x.layer === 7) { sound.duck(4200); await W.wait(900); } },
    /* on the way down, and at the first one */
    async hello() { const s = g.S(); if (s.turn > 1 || s.asked || s.phase !== 'question' || s.foes[0].x.layer) return; await all(DOWN); await all(LAYERS[0].way); },
    /* a carried night: whose turn it is, and which model */
    begin() { const l = g.S().foes[0].x.layer; heals(l); W.sprout('layer', l); },
  };
};
const looks = page => { if (page.$('dusty')) return; const s = document.createElement('style'); s.id = 'dp-dusty'; s.textContent = CSS; page.el.append(s); };
/* the camp: whoever works for you has something to say, and everybody who made friends has come. It's only a rest */
module.exports.camp = (page, { staff, pals }, onRest) => {
  const [title, all, bag] = FIRE, said = CAMP.filter(([who]) => who === 'lamplighter' || staff.includes(who)).map(([who, text]) => `<li><div><b>${who === 'lamplighter' ? 'The Lamplighter' : FRIENDS[who]}</b> ${text}</div></li>`); looks(page);
  page.sheet(`<div class="dp-body"><h2>${title}</h2><ul class="dp-lines dp-voices">${said.join('')}</ul><p class="dp-lead">${pals ? all + ' ' : ''}${bag}</p></div><div class="dp-foot"><button type="button" class="dp-go" id="dp-rest">Rest, and go on</button></div>`, title); page.$('rest').onclick = onRest;
};
