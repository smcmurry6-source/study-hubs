/* The class boss rotates with the server's Central month. Only the server can award a statue.
   Remember the twelve designs, including one earned just before the month changed. */
'use strict';
const { esc, count } = require('./kit.js'), { GERMS } = require('../data/germs.js'), { REGIONS } = require('../data/regions.js');
const people = require('../data/patients.js'), kits = require('../data/kits.js'), moods = require('../data/moods.js');
const giants = 'calculus cavity lodger bruxa shaggy wisdom storm ringmaster crater dentures whitespot redcomplex gumboil groove brokenfile highspot blister drysocket clot jawbreaker'.split(' ');
const patient = w => people[w.region].name;
function ticket(w) {
  return `<div class="dp-ticket"><b>${patient(w)} · ${REGIONS.find(r => r.id === w.region).name}</b><br>${kits[w.kit].name} kit · ${moods[w.mood].name} · ${count(w.n,'question')}</div>
    <p class="dp-lead">Same path for everyone. Finish any questions left at the clinic for your stamp. Come back here on this device to resume. Your regular night stays put.</p>`;
}
function town({ save, sync, world, fetched }) {
  function statues({ boss, last }) {
    for (const b of [boss, last]) if (b?.statue) save.mark('statue:' + b.month.slice(5,7));
    sync.soon();
  }
  function boss({ boss: b, last }, sheet, menu) {
    if (!b) return sheet('Class boss','<p class="dp-lead">Nothing at the edge of town yet.</p>',menu,'Classmates');
    const i = Number(b.month.slice(5,7)) - 1, id = giants[i], hp = b.hp - b.hits;
    const owned = giants.filter((_,j) => save.has('statue:' + String(j + 1).padStart(2,'0')));
    const p = sheet('Class boss', `<div class="dp-giant"><img data-face="${id}" alt=""><b>${esc(GERMS[id].name)}</b>
      <div class="dp-life"><div style="width:${100 * hp / b.hp}%"></div></div>
      ${b.fell_at ? b.statue ? 'Down! You earned a statue.' : 'The class won!' : hp.toLocaleString('en-US') + ' of ' + b.hp.toLocaleString('en-US') + ' health left'}</div>
      <div class="dp-score"><b>Class · ${b.hits.toLocaleString('en-US')}</b><span></span><b>You · ${b.mine}</b></div>
      <p class="dp-lead">Every right answer in the INBDE Hub takes off one health, here or in the bank. The count updates every few minutes. Bring it down this month and everyone who helped gets a statue.</p>
      ${last ? '<p class="dp-lead">Last month · ' + (last.statue ? 'You earned a statue!' : last.fell_at ? 'The class won!' : 'It wandered off. It’ll be back.') + '</p>' : ''}
      <h2>Your statues · ${owned.length}/12</h2><div class="dp-statues">${owned.map(k => `<div><img data-face="${k}" alt="">${esc(GERMS[k].name)}</div>`).join('')}</div>`, menu, 'Classmates');
    for (const img of p.querySelectorAll('[data-face]')) {
      const k = img.dataset.face;
      fetched(GERMS[k].region).then(() => { if (img.isConnected) img.src = world.statue(k); }, () => {});
    }
  }
  return { boss, statues, patient, ticket };
}
module.exports = town;
