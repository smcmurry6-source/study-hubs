/* The Harbor Molar on the page: one sheet of newsprint, all of it real words. What's in it is rules/molar.js's. */
'use strict';
const { esc } = require('./kit.js');
/* i: the issue. o: { day: 'Winter evening', art: a picture for the front, or '', onBack } */
function print(page, i, { day, art, onBack }) {
  const col = (k, title, text, by = '') => text ? `<section class="dp-m-${k}"><h3>${title}</h3><p>${esc(text)}</p>${by}</section>` : '';
  const p = page.sheet(`<div class="dp-body"><article class="dp-molar"><header><h2>The Harbor Molar</h2><p><span>No. ${i.no.toLocaleString('en-US')}</span><span>${esc(day)}</span><span>One button</span></p></header>
    <div class="dp-m-top">${art ? `<img src="${art}" alt="">` : ''}<div><h3>${esc(i.head[0])}</h3><p>${esc(i.head[1])}</p>${i.brief ? `<p class="dp-m-brief"><b>Also:</b> ${esc(i.brief)}.</p>` : ''}</div></div>
    <p class="dp-m-log">From the lighthouse: ${esc(i.log)}</p>
    <div class="dp-m-cols">${col('radio', 'The Night Cave, 3 am', i.radio)}${col('letter', 'Letters from people you’ve helped', i.letter)}
    <section class="dp-m-ads"><h3>Small ads</h3><ul>${i.ads.map(a => `<li>${esc(a)}</li>`).join('')}</ul></section>${col('fixed', 'Corrections', i.fixed)}</div></article></div>
    <div class="dp-foot"><button type="button" class="dp-go" id="dp-fold">Fold it up</button></div>`, 'The Harbor Molar');
  page.$('fold').onclick = onBack; return p;
}
const CSS = `
.dp-molar{background:#efe6d0;color:#33252e;padding:14px 14px 16px;font-size:15px;line-height:1.35;box-shadow:inset 0 0 0 2px #cdbf9f}
.dp-molar header{border-bottom:4px double #33252e;text-align:center}
.dp-game .dp-molar h2{font:400 44px/1 var(--pix);color:#33252e;margin:0}
.dp-molar header p{display:flex;justify-content:space-between;gap:8px;margin:4px 0 5px;font-size:13px}
.dp-game .dp-molar h3{font:400 24px/1 var(--pix);color:#33252e;margin:0 0 5px}
.dp-molar p{margin:0}
.dp-m-top{display:flex;gap:13px;align-items:flex-start;padding:13px 0}
.dp-game .dp-m-top h3{font-size:34px;line-height:.95}
.dp-m-top img{width:96px;flex:none;image-rendering:pixelated;background:#d8ccb0;filter:grayscale(1) sepia(.4) contrast(1.1);border:2px solid #33252e}
.dp-molar .dp-m-brief{margin-top:7px}
.dp-m-log{border:solid #33252e;border-width:1px 0;padding:5px 0;font-weight:700}
.dp-m-cols{columns:2 210px;column-gap:20px;column-rule:1px solid #b9ab8c;padding-top:13px}
.dp-m-cols section{break-inside:avoid;margin-bottom:15px}
.dp-molar ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.dp-molar li{border-top:1px solid #b9ab8c;padding-top:6px}
.dp-molar li:first-child{border:0;padding:0}
.dp-game .dp-spy{position:absolute;left:0;top:0;width:52px;height:52px;padding:0;border:0;background:none;box-shadow:none;cursor:pointer}
.dp-game .dp-word{display:grid;justify-items:center;gap:16px;text-align:center;font-size:17px}
.dp-wrap{position:relative;margin:26px 50px 6px;padding:15px 30px;background:repeating-linear-gradient(115deg,#fff6e4 0 17px,#f3a29a 17px 25px);box-shadow:0 5px 0 #0002}
.dp-wrap::before,.dp-wrap::after{content:"";position:absolute;top:6px;bottom:6px;width:36px;right:100%;background:inherit;clip-path:polygon(0 0,100% 38%,100% 62%,0 100%,25% 50%)}
.dp-wrap::after{right:auto;left:100%;transform:scaleX(-1)}
.dp-wrap b{display:block;padding:2px 14px 7px;background:#fff6e4;font:400 46px/1 var(--pix);color:#5b2a3f}
`;
module.exports = { print, CSS };
