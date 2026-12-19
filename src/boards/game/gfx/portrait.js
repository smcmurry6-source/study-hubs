// Seeded, layered character illustrations. No diagnostic information is drawn.
(function () {
  'use strict';
  function clamp(v, a, b) { v = Number(v); return Number.isFinite(v) ? Math.max(a, Math.min(b, Math.round(v))) : a; }
  function seedValue(seed) {
    if (typeof seed === 'number' && Number.isFinite(seed)) return Math.floor(seed) >>> 0;
    var s = String(seed == null ? 0 : seed), h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var a = seedValue(seed);
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(rand, n) { return Math.floor(rand() * n); }
  function portraitSvg(seed, options={}){
    const random=rng(seed), choose=arr=>arr[pick(random,arr.length)];
    const age=clamp(options.age??(18+pick(random,62)),0,110);
    const child=age<14, mature=age>50, older=age>64;
    const woman=options.female??(random()<.5);
    const skin=clamp(options.skinTone??(1+pick(random,10)),1,10);
    const style=clamp(options.hairStyle??choose(woman?[1,2,3,4,3]:[0,0,2,5,0]),0,5);
    const long=style===3 || style===4 || (woman && style===1);
    const hair=clamp(options.hairTone??(older?choose([7,8,8,3]):choose([1,1,2,2,3,4,5,6])),1,8);
    const glasses=options.glasses??(random()<(mature ? .49 : .18));
    const shirt=clamp(options.shirtTone??1+pick(random,6),1,6);
    const beard=!woman && age>21 && random()<.43;
    const base=['#744232','#865441','#a26449','#af7257','#c17d59','#d48f67','#df9975','#e6a783','#f0b69b','#f5c6aa'][skin-1];
    const locks=['#211b25','#302129','#54352f','#773f2c','#98603d','#bf915f','#555160','#bdb6b2'][hair-1];
    const cloth=['#276c78','#744259','#3d518c','#985037','#496475','#406455'][shirt-1];
    const iris=choose(['#71422a','#492d23','#4b696a','#6b6843','#40312d']);
    const id='cs'+seedValue(seed)+'-';
    const paint=k=>'url(#'+id+k+')';
    const shade=(color,amount)=>{
      const rgb=color.match(/[0-9a-f]{2}/gi).map(x=>parseInt(x,16));
      return 'rgb('+rgb.map((v,i)=>Math.round(v+(amount<0?v-[27,12,34][i]:[255,232,200][i]-v)*amount)).join(',')+')';
    };
    const swatch=(key,color,radial=false)=>{
      const tag=radial?'radialGradient':'linearGradient';
      const coords=radial?'cx=".38" cy=".44" r=".61"':'x2=".93" y2=".35"';
      return `<${tag} id="${id+key}" ${coords}>
        <stop stop-color="${shade(color,radial ? .36 : .48)}"/><stop offset=".43" stop-color="${color}"/>
        <stop offset=".84" stop-color="${shade(color,-.48)}"/><stop offset="1" stop-color="${shade(color,-.75)}"/></${tag}>`;
    };
    const shadow=shade(base,-.62), light=shade(base,.71);
    // Keep separate streams so anatomy stays consistent when accessories change.
    const shape=rng(seedValue(seed)^0xa4b1da);
    const cheek=(woman || child?72:77)+pick(shape,7);
    const chin=(child?239:woman?256:264)+pick(shape,12);
    const jaw=child?50:43+pick(shape,woman?14:23);
    const tip=14+pick(shape,woman?11:19);
    const brow=pick(shape,8)-4;
    const tilt=pick(shape,13)-6;
    const spacing=36+pick(shape,7);
    const openness=(child?1.08:.8+shape()*.28).toFixed(2);
    const outline=`M0 42 Q88 34 84 132L${cheek} 193Q${cheek-4} 216 ${jaw} ${chin-27} L${tip} ${chin-4} Q0 ${chin+6} -${tip} ${chin-4}L-${jaw} ${chin-27}Q-${cheek-4} 216 -${cheek} 193L-84 132Q-88 34 0 42Z`;
    const repeat=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
    const both=draw=>[1,-1].map(s=>`<g transform="scale(${s} 1)">${draw(s)}</g>`).join('');
    const eyeWidth=child?1.1:.93+random()*.14;
    const smile=2+pick(random,6);
    const mouthWidth=(child ? .78:.88+random()*.22).toFixed(2);
    const lips=woman && !child?'#a24045':shade(base,-.35);
    const headWidth=(.92+random()*.15).toFixed(2);
    const angle=pick(random,7)-3;
    return `<svg viewBox="0 0 420 440" xmlns="http://www.w3.org/2000/svg" data-age="${age}" data-skin-tone="${skin}" data-hair-style="${style}" data-glasses="${!!glasses}" aria-hidden="true">
      <defs>${swatch('face',base,true)}${swatch('hair',locks)}${swatch('curl',locks,true)}${swatch('neck',base)}${swatch('cloth',cloth,true)}${swatch('eye',iris,true)}
        <radialGradient id="${id}blush"><stop stop-color="#ba3234" stop-opacity=".3"/><stop offset="1" stop-color="#ba3234" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}reflection" x2=".6" y2="1"><stop stop-color="#beeeff" stop-opacity=".48"/><stop offset=".54" stop-color="#bce8ff" stop-opacity=".04"/></linearGradient>
        <clipPath id="${id}lid"><path d="M-20 2Q-3-14 20-2Q3 11-20 2"/></clipPath>
      </defs>
      <g transform="translate(210 ${child?32:0})">
        ${long?`<path fill="${paint('hair')}" d="M-91 97Q-73 6 0 32Q94 18 96 115L131 318H-135Z"/>`:''}
        <path fill="${paint('neck')}" d="M-46 179H47L49 274Q50 300 108 312L0 400-102 314Q-48 291-48 274Z"/>
        <path fill="${shadow}" opacity=".74" d="M-47 230H48V280Q-8 304-47 256Z"/>
        <path fill="${paint('cloth')}" stroke="#f4be91" stroke-width="2" d="M-220 458L-204 375Q-198 331-157 320L-65 284Q-49 330 0 339Q47 334 66 284L166 322Q203 334 209 387L220 458Z"/>
        ${both(()=>`<path fill="${shade(cloth,-.55)}" d="M0 352Q43 337 57 276L79 284Q65 344 0 366M81 298 116 348 72 318 30 359ZM174 350 137 449 130 408Z"/>
          <path fill="none" stroke="${shade(cloth,.44)}" d="M2 364Q62 337 76 286L110 337M129 312 182 337"/>`)}
        <g transform="rotate(${angle} 0 235) scale(${headWidth} 1)">
        ${both(()=>`<path fill="${paint('neck')}" d="M73 147C111 111 101 172 88 188Q69 203 73 147Z"/>
          <path fill="${shadow}" d="M81 157Q98 131 93 157Q85 151 88 172L78 179Z"/>`)}
        <path d="${outline}" fill="${paint('face')}" stroke="${shadow}" stroke-width="1.3"/>
        <path fill="#ffda9c" opacity=".34" d="M-83 132Q-91 59-19 44Q-76 67-77 142L-69 196-77 177Z"/>
        ${both(s=>`<ellipse cx="51" cy="177" rx="29" ry="25" fill="${paint('blush')}"/>
          <path fill="${shadow}" opacity=".14" d="M5 121Q37 96 74 124L58 147Q34 163 14 139L10 165Z"/>
          <path d="M16 119Q46 ${101+brow} 70 ${122+brow}Q51 ${109+brow} 32 117L17 ${woman?122:126}Z" fill="${shade(locks,-.38)}"/>
          <path fill="none" stroke="${shadow}" stroke-width="1.5" d="M19 136Q35 118 61 ${132+tilt/3}"/>
          <g transform="translate(${spacing} 140) rotate(${tilt}) scale(${eyeWidth} ${openness})">
            <g class="ch-eye"><g clip-path="url(#${id}lid)">
              <rect x="-21" y="-12" width="43" height="24" fill="#ede0cf"/>
              <circle r="8.5" fill="${paint('eye')}" stroke="#271521"/>
              <circle cy="-.5" r="4.7" fill="#151121"/><circle cx="${-3*s}" cy="-3" r="2" fill="white"/>
              <circle cx="${4*s}" cy="2" r=".85" fill="#ffd8a3"/>
            </g>
            <path fill="#241522" d="M-20 2Q-4-${woman?19:15} 23-4L19 0Q0-12-20 2"/>
            <path fill="none" stroke="${shadow}" d="M-14 5Q3 11 16 1"/>
            </g>
          </g>
          <path fill="none" stroke="${shadow}" opacity=".52" d="M19 148Q34 160 54 149"/>
          <path fill="${light}" opacity=".19" d="M28 155Q45 158 66 147Q60 166 28 155Z"/>
          ${shape()>.62?repeat(23,()=>`<circle cx="${20+pick(random,43)}" cy="${153+pick(random,25)}" r="${.4+random()}" fill="${shadow}" opacity=".18"/>`):''}
          ${mature?`<path fill="none" stroke="${shadow}" opacity=".38" stroke-width="1.1" d="M19 187Q35 197 39 222M58 144l13 5M57 145l12 9M18 151Q35 165 54 155M0 100 38 98M0 92 30 91"/>`:''}`)}
        <g transform="translate(0 ${child?-10:0}) scale(${.75+random()*.55} ${child?.98:1})">
          <path fill="${shadow}" opacity=".28" d="M9 135Q7 158 16 177Q25 189 10 187L0 192 -17 185Q6 184 7 170Z"/>
          <path fill="${light}" opacity=".28" d="M-5 136Q-4 167-11 178L3 176Z"/>
          <path fill="${shadow}" d="M-17 180Q-15 177-10 184Q-2 190 8 184Q17 177 17 184Q4 190 0 191Q-20 187-17 180"/>
          <path fill="${shade(base,-.88)}" d="M-16 185q2-4 8 1Zm32 0q-2-4-8 1Z"/>
          <ellipse cx="-4" cy="179" rx="5" ry="2" fill="${light}" opacity=".8"/>
        </g>
        ${beard?`<path fill="${paint('hair')}" opacity=".74" d="M-78 162Q-51 226-37 211Q-24 193 0 198Q27 191 39 211Q51 226 78 164L74 203Q75 221 32 257Q0 293-32 257Q-75 219-74 203ZM-31 211Q0 202 31 211L19 231H-21Z" fill-rule="evenodd"/>
          ${repeat(116,()=>{
            const x=pick(random,103)-51,y=230+pick(random,24)-Math.abs(x)*.25;
            return `<path d="M${x} ${y}l${-x/22} 5" stroke="${shade(locks,.34)}" opacity=".33"/>`;
          })}`:''}
        <g transform="translate(0 ${child?201:214}) scale(${mouthWidth} ${woman ? .9:.7})">
          <path fill="${shadow}" opacity=".5" d="M-17 16Q0 26 17 16Q0 19-17 16"/>
          <path fill="${lips}" d="M-32 -${smile}Q-17-3-9-7L0-5 9-7Q21-3 32 -${smile}Q0 28-32 -${smile}Z"/>
          <path fill="#3d1923" d="M-34 -${smile}Q-14-2 0 0Q15-2 34 -${smile}Q0 8-34 -${smile}"/>
          <path stroke="${light}" opacity=".72" fill="none" stroke-width="2" d="M-12 7q7 3 16 0"/>
        </g>
        ${glasses?both(()=>`<path fill="${paint('reflection')}" stroke="#231b29" stroke-width="4" d="M6 132Q15 121 72 126L69 145Q65 165 39 164Q11 165 6 132ZM0 134H6M72 131 84 128"/>`):''}
        ${style===5 && mature?both(()=>`<path fill="${paint('hair')}" d="M81 148Q108 63 37 47Q77 81 69 100Z"/>`):style===2?`<path d="M-85 150Q-115 10 1 26Q109 11 84 152L70 114 61 77Q-5 63-67 86L-76 120Z" fill="${paint('hair')}"/>
          ${repeat(60,i=>{
          const x=pick(random,169)-84,y=94-Math.sqrt(1-(x/85)**2)*47;
          return `<g transform="translate(${x} ${y-pick(random,36)+14}) rotate(${pick(random,120)-60})">
            <ellipse rx="${10+pick(random,10)}" ry="16" fill="${paint('curl')}"/>
            <path d="M-12 5Q-14-9-5-11T6-5Q-3-9-12 5" fill="${shade(locks,.42)}" opacity=".5"/>
          </g>`;
        })}`:`<path fill="${paint('hair')}" d="M-83 151Q-111 67-67 41Q-29 ${style===0?-2:12} 38 31Q98 33 85 146L74 99Q54 97 37 67${style===5?'Q0 43-46 67L-73 105':'Q5 102-60 96L-40 82Q-72 94-77 111'}Z"/>
          ${style===1?`<path fill="${paint('hair')}" d="M-81 132Q-93 61-48 41Q18 5 64 57Q83 77 75 112L52 86L60 105L8 83L23 103Q-36 78-40 64Z"/>`:''}
          ${repeat(17,i=>`<path d="M${-84+i/2} ${110-i*3}Q-${55-i} ${97-i*5} ${35+i} ${50-i*.6}" fill="none" stroke="${shade(locks,.5)}" opacity=".24" stroke-width="${.5+random()}"/>`)}`}
        ${long?both(()=>`<path fill="${paint('hair')}" d="M63 58Q91 121 72 202T108 321Q95 283 113 256Q125 231 98 138Q102 80 63 58"/>
          <path d="M81 95Q95 152 82 199T96 295" fill="none" stroke="${shade(locks,.5)}" opacity=".6"/>
          ${repeat(10,i=>`<path d="M${77+i} 94Q${98+i} 151 ${86+i} 201T${102+i} 291" fill="none" stroke="${shade(locks,.48)}" opacity="${random()*.36}"/>`)}`):''}
        </g>
      </g>
    </svg>`;
  }
  if (typeof module === 'object' && module.exports) module.exports = {portraitSvg};
  if (typeof window !== 'undefined') window.BoardsGamePortrait = {portraitSvg};
}());
