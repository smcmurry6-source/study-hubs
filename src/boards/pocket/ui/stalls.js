/* The Night Fair's stalls (rules/night.js bet): the odds are what's drawn, because they're true. In the fair's own script.
   g: { page, n, sound, phase(), did(), again() } from main.js */
'use strict';
const nights = require('../rules/night.js'), { each, plain, foot, lead, list, price } = require('./screens.js');
const STALL = [['Two cups and a pea', '1 in 2'], ['The six horses', '1 in 6'], ['Four curtains, three bears', '3 in 4']];
module.exports = ({ page, n, sound, phase, did, again }) => {
  if (phase() !== 'path') return; sound.play('tap');
  const p = page.sheet(`<div class="dp-body"><h2>The stalls</h2>${lead(`One bet a stop, if you want it. You have $${nights.money(n)}.`)}${list(nights.STALLS.map((b, k) => `<button type="button" class="dp-big" data-bet="${k}" ${nights.money(n) < b.stake ? 'disabled' : ''}><div class="dp-odds">${STALL[k][1]}</div><div><b>${STALL[k][0]}</b><span>Win and it pays $${b.pays}. Lose and it keeps the $${b.stake}.</span></div>${price(b.stake)}</button>`))}</div>${foot(plain('noBet', 'Back to the path'))}`, 'The stalls');
  each(p, 'bet', k => { if (phase() !== 'path' || n.betAt === n.at) return; const b = nights.STALLS[k]; nights.bet(n, +k); did('card'); again(); page.shout(n.bet ? `You won $${b.pays}!` : `Not this time. $${b.stake} gone.`, n.bet ? 'gold' : ''); sound.play(n.bet ? 'won' : 'lost', 0, .2); }); page.$('noBet').onclick = again;
};
