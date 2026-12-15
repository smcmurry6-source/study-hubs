// A wide elevation for the desk, cropped to the operatory on narrow screens.
function skyline(){
  const rand = window.BoardsGameCore.rng.rng('blue hour');
  const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
  const tree = (x,y,s) => `<use href="#ch-pine" transform="translate(${x} ${y}) scale(${s})"/>`;
  const panes = (x,y,n,h) => repeat(n,i => `<g transform="translate(${x+i*32} ${y})">
    <rect width="29" height="${h}" fill="url(#ch-${rand.next()>.32?'lit':'glass'})"/>
    <path d="M0 11h29M15 0v${h}" stroke="#254157" stroke-width="1.5"/>
    <path d="M0 0h23L0 33" fill="#fff" opacity=".11"/>
    <path d="M0 ${h}v-8h9v-5h9v6h11v7" fill="#1a354b" opacity=".62"/></g>`);
  return `<svg class="ch-scene" viewBox="0 0 1100 340" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="ch-dusk" x2="0" y2="1"><stop stop-color="#112941"/><stop offset=".38" stop-color="#435c88"/><stop offset=".65" stop-color="#ec998c"/><stop offset="1" stop-color="#ffc581"/></linearGradient>
    <linearGradient id="ch-lit" x2="0" y2="1"><stop stop-color="#ffb459"/><stop offset=".36" stop-color="#ffeab2"/><stop offset="1" stop-color="#c47752"/></linearGradient>
    <linearGradient id="ch-glass" x2=".35" y2="1"><stop stop-color="#19374c"/><stop offset="1" stop-color="#74b1c1"/></linearGradient>
    <linearGradient id="ch-wall" x2=".2" y2="1"><stop stop-color="#c2c7bb"/><stop offset=".7" stop-color="#72859a"/><stop offset="1" stop-color="#475975"/></linearGradient>
    <linearGradient id="ch-shade"><stop stop-color="#0b2032"/><stop offset=".27" stop-color="#0b2032" stop-opacity=".94"/><stop offset=".63" stop-color="#0b2032" stop-opacity="0"/></linearGradient>
    <radialGradient id="ch-halo"><stop stop-color="#ffdb90" stop-opacity=".65"/><stop offset="1" stop-color="#ffcc89" stop-opacity="0"/></radialGradient>
    <g id="ch-pine"><path fill="#102e40" d="M-3 0v-19l-33 5 17-22-11 2 16-24-9 3 14-25-6 1 15-45 14 44-6-2 14 26-8-2 16 25-12-4 18 22-33-4V0Z"/><path fill="#245062" d="M0-124l-15 45 8-5-16 29 10-5-17 26 20-12-26 32 30-11-11 1 15-26-10 4 10-24-7 4 7-20-4 2Z"/></g>
  </defs>
  <rect width="1100" height="340" fill="url(#ch-dusk)"/>
  ${repeat(76,()=>`<circle cx="${rand.int(380,1100)}" cy="${rand.int(3,141)}" r="${rand.next()+.4}" fill="#fff5d9" opacity="${rand.next()*.7+.25}"/>`)}
  <circle cx="959" cy="68" r="79" fill="url(#ch-halo)" opacity=".48"/>
  <circle cx="959" cy="68" r="29" fill="#fff3d3"/>
  <path fill="#ffcbaf" opacity=".38" d="M826 88l109-5 62 1 103-4v10ZM380 142l148-14 105 1 64-6-128 16Z"/>
  <path fill="#565477" d="M300 211L478 143l44 21 70-27 141 74 209-12 85-48 73 25v122H300Z"/>
  ${repeat(36,i=>{const h=rand.int(33,110);return `<g transform="translate(${390+i*21} ${255-h})"><rect width="24" height="${h}" fill="#394765"/>${repeat(7,()=>`<rect x="${rand.int(1,5)*4}" y="${rand.int(1,5)*5}" width="2.5" height="3" fill="#ffc089"/>`)}</g>`;})}
  <path fill="#142c40" d="M0 232Q490 217 608 252L1100 212V340H0Z"/>
  ${repeat(34,i=>tree(395+22*i,273,rand.next()*.6+.34))}
  <path d="M551 168h434v111H551Z" fill="#335467"/>
  <path d="M606 110h299v154H606Z" fill="url(#ch-wall)"/>
  <path d="M595 104h318v12H595Zm-51 63h453v11H544Z" fill="#19364b"/>
  <path d="M596 115h316M545 177h451" stroke="#ffc685" stroke-width="3"/>
  <path d="M612 122h286v43H612ZM555 187h426v75H555Z" fill="#1b3448"/>
  ${panes(614,125,9,39)}${panes(557,190,13,64)}
  <path fill="#24465a" d="M708 86l30-16h101l27 16v181H708Z"/>
  <path fill="#163446" d="M839 70l27 16v181h-27Z"/>
  <path stroke="#477184" stroke-width="95" stroke-dasharray="1 6" d="M720 133h114"/>
  <circle cx="775" cy="120" r="67" fill="url(#ch-halo)" opacity=".54"/>
  <g transform="translate(775 120)" fill="none" stroke="#ffe5a6" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M0-16c-17-11-25 2-17 16 4 7 3 21 9 21 4 0 3-16 8-16s4 16 8 16c6 0 5-14 9-21 8-14 0-27-17-16l6 3"/>
    <path d="M23-28v14m-7-7h14" stroke-width="3"/>
  </g>
  <path fill="#10283c" d="M681 176h192l-22 22H700Z"/>
  <path stroke="#ffdb91" stroke-width="4" d="M681 178h192"/>
  <rect x="717" y="197" width="117" height="71" fill="url(#ch-lit)"/>
  <path d="M719 219h113m-58 0v49m-33-71v71m66-71v71" fill="none" stroke="#2b4050" stroke-width="5"/>
  <path d="M704 181v88m143-88v88" stroke="url(#ch-wall)" stroke-width="12"/>
  <path fill="#586379" d="M700 268h153l116 72H558Z"/>
  <path fill="#efae74" opacity=".48" d="M721 268h110l65 72H652Z"/>
  ${repeat(6,i=>`<path stroke="#22384a" stroke-width="3" d="M${696-i*10} ${270+i*5}h${161+i*19}"/>`)}
  ${[530,615,678,882,934,1004].map(x=>`<g transform="translate(${x} 273)"><circle r="26" fill="#143449"/><circle r="16" cx="-19" fill="#1f4653"/><circle r="18" cx="21" fill="#1b4252"/></g>`).join('')}
  ${tree(516,314,1.62)}${tree(1036,320,1.82)}${tree(1098,335,2.4)}${tree(448,330,1.3)}
  ${[620,903].map(x=>`<g transform="translate(${x} 310)"><path stroke="#10293e" stroke-width="6" d="M0 0v-81"/><circle cy="-85" r="44" fill="url(#ch-halo)"/><circle cy="-85" r="8" fill="#ffe6a3"/></g>`).join('')}
  <rect class="ch-shade" width="1100" height="340" fill="url(#ch-shade)"/></svg>`;
}
