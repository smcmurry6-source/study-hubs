// The view west from the operatory. Draw once per session. Separate glass,
// lights and equipment layers let the camera reframe for patient visits.
function skyline(){
  const rand = window.BoardsGameCore.rng.rng('last appointment');
  const n = max=>Math.floor(rand.next()*max);
  const repeat = (count, draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
  const palettes = {
    dusk:'102345 284e78 8386ae ed9193 ffc079 fff5ae',
    lake:'f69f7e 865f86 364773 1d3456',
    floor:'805f65 303452 101d35 081324',
    steel:'fff6c6 9891a1 314259 60637c 182138 121b30',
    vinyl:'577895 274563 142943 081530 122c43',
    wall:'0a1930 263750 151f39 060f1d',
    lamp:'fffade ffffd1 ffca78 c96a44',
    frame:'060e20 18283b 080f22 43394b c37653'
  };
  const gradients = Object.entries(palettes).map(([key,colors])=>{
    const steps=colors.split(' ');
    return `<linearGradient id="ev-${key}" x2="${key==='frame'?1:0}" y2="${key==='frame'?0:1}">
      ${steps.map((color,i)=>`<stop offset="${i/(steps.length-1)}" stop-color="#${color}"/>`).join('')}</linearGradient>`;
  }).join('');
  function blocks(y,depth){
    let x=0;
    return repeat(95,()=>{
      const w=12+n(29), h=14+n(depth);
      x+=w+1;
      if(x>1700) return '';
      return `<path d="M${x-w} ${y}v-${h}h5v-4h7v4h${w-12}v${h}Z"/>`;
    });
  }
  function building(x,y,w,h,tone){
    // One path per light color rather than a node per window.
    const panes=['','',''];
    for(let j=8;j<h;j+=10){
      for(let i=3;i<w-6;i+=8) panes[n(5)<3?0:n(2)+1]+=`M${i} ${j}h5`;
    }
    return `<g transform="translate(${x} ${y})"><path fill="${tone}" d="M0 0h${w}v${h}H0ZM7 0v-9h16v9"/>
      <path stroke="#ffcc96" d="M0 ${h}V0h${w}"/>
      ${panes.map((d,i)=>`<path d="${d}" stroke-width="4" stroke="${['#272949','#ffc482','#a6c5cf'][i]}" opacity=".72"/>`).join('')}
      <path fill="#121936" opacity=".58" d="M${w*.68} 0H${w}v${h}H${w*.68}Z"/></g>`;
  }
  function plant(x,y,s){
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${repeat(28,()=>`<path transform="rotate(${n(155)-77}) scale(${.42+n(65)/100})" fill="${rand.pick(['#082330','#0f3541','#142134','#0a1928'])}" stroke="#ab8775" stroke-width=".8" d="M0 0Q-12-107-39-146Q-68-185-45-252C-1-217 8-191-23-144Q-3-81 0 0"/>`)}
      <path d="M-58 0H58L43 105H-43Z" fill="url(#ev-frame)"/><path d="M-58 0H58" stroke="#f7b98e" stroke-width="3"/></g>`;
  }
  return `<svg class="ch-scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>${gradients}
    <radialGradient id="ev-halo"><stop stop-color="#ffffd3"/><stop offset=".14" stop-color="#ffdc7a" stop-opacity=".75"/><stop offset=".47" stop-color="#ff9161" stop-opacity=".36"/><stop offset="1" stop-color="#ff5a51" stop-opacity="0"/></radialGradient>
    <linearGradient id="ev-ray" x2=".2" y2="1"><stop stop-color="#ffe5a2" stop-opacity=".37"/><stop offset="1" stop-color="#ffe892" stop-opacity="0"/></linearGradient>
    <pattern id="ev-grid" width="8" height="16" patternUnits="userSpaceOnUse"><rect width="6" height="10" fill="#131a37"/></pattern>
  </defs>
  <rect width="1600" height="505" fill="url(#ev-dusk)"/>
  ${repeat(100,()=>`<circle cx="${n(1600)}" cy="${n(230)}" r="${.2+n(13)/10}" fill="#f3f6ff" opacity=".7"/>`)}
  ${repeat(35,()=>`<path transform="translate(${n(1700)} ${78+n(320)}) scale(${.4+n(19)/10} ${.1+n(8)/10})" opacity=".4" fill="${rand.pick(['#ffd4b9','#605d91','#6e6294'])}" d="M-167 0q15-6 68-5 15-9 46-11 54-41 102 0 11-7 39 4l111 10-52 2-76 5-209-4Z"/>`)}
  <circle cx="899" cy="426" r="380" fill="url(#ev-halo)"/>
  <circle cx="899" cy="426" r="50" fill="#fffee1"/>
  <path fill="#ab6b83" d="M0 410 520 405 656 356 694 371 731 361 790 404 826 410 881 452 950 427 994 400 1028 391 1064 370 1110 384 1178 341 1197 346 1258 305 1361 356 1552 290 1600 335V515H0Z"/>
  <g fill="#78557a">${blocks(494,51)}</g>
  <g fill="#494669">${blocks(510,63)}</g>
  <rect y="510" width="1600" height="224" fill="url(#ev-lake)"/>
  <path d="M855 510h91l136 222H701Z" fill="url(#ev-ray)"/>
  ${repeat(210,()=>`<path d="M${610+n(1000)} ${511+n(177)}h${2+n(110)}" stroke="${rand.pick(['#ffca79','#473d63','#fff0ba'])}" opacity=".44"/>`)}
  <g stroke="#393656" fill="none"><path d="M515 549 1313 537" stroke-width="7"/><path d="M610 553Q692 510 764 413Q878 600 1039 405Q1140 523 1280 542" stroke-width="3"/>
    <path d="M764 566V400M1039 558V396" stroke-width="10"/>
    ${repeat(16,i=>`<path d="M${773+16*i} 540V${438+71*Math.sin(i/15*Math.PI)}"/>`)}</g>
  ${repeat(52,i=>`<circle cx="${601+i*13}" cy="${545-i*.2}" r="1.6" fill="#ffe38b"/>`)}
  ${building(613,310,68,341,'#514966')}
  ${building(692,423,44,210,'#493554')}
  ${building(1107,334,76,216,'#453558')}
  <path d="M1230 487V268h12v-29h12v-29h9V92h4v118h9v29h13v29h9v219Z" fill="#233153" stroke="#ffc098" stroke-width="2"/>
  <path d="M1237 280h51v190h-51Z" fill="url(#ev-grid)"/>
  <path d="M1248 246v211m15-240v240m15-211v211" stroke="#ffce87" stroke-width="3"/>
  <circle class="ch-beacon" cx="1265" cy="92" r="3" fill="#ff734c"/>
  ${building(1310,310,48,315,'#3f496c')}
  ${building(1395,238,85,430,'#37466a')}
  ${repeat(16,i=>{const y=430+n(150);return building(1050+i*38,y,37+n(34),704-y,'#313553');})}
  <g fill="#101e3a">${blocks(706,84)}</g>
  <g fill="url(#ev-frame)"><path d="M0 0H545V720H0Z"/><path d="M565 0h35v711h-35Z"/><path d="M1024 0h20v711h-20Z"/><path d="M1380 0h27v711h-27Z"/><path d="M1520 0H1600V789h-80Z"/></g>
  <path d="M495 0h106L981 703H825ZM624 0h30l341 671Z" fill="#ffffed" opacity=".056"/>
  <path d="M0 690H1600V797H0Z" fill="url(#ev-wall)"/>
  <path d="M0 690H1600M0 784H1600" stroke="#feaa73" stroke-width="5"/>
  <path d="M0 790H1600V1000H0Z" fill="url(#ev-floor)"/>
  <path d="M814 792 500 1000H0L739 792M1117 793l256 207h-81l-224-207" fill="url(#ev-ray)"/>
  <path d="M0 826H1600M0 904H1600M835 790 630 1000M1015 790l178 210M1195 790l561 210" stroke="#101832" opacity=".6" stroke-width="3"/>
  ${plant(605,698,1.25)}
  <g class="ch-equipment">
  <path d="M1515 775V409l-127-158L1209 94H1056" fill="none" stroke="#0e172f" stroke-width="38"/>
  <path d="M1499 775V409l-127-158L1209 110H1056" fill="none" stroke="#89929c" stroke-width="7"/>
  <path d="M1502 408 1370 255 1208 114H1050" fill="none" stroke="#ffce94" stroke-width="3"/>
  ${[[1381,251],[1207,92],[1052,98]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="27" fill="url(#ev-steel)"/><circle r="18" fill="#182239"/><circle r="5" fill="#81919e"/></g>`).join('')}
  <g transform="translate(1048 198) rotate(-20)">
    <path d="M31-104V-31" stroke="#1a2940" stroke-width="25"/>
    <path d="M-75 14-250 414H383L84 14" fill="url(#ev-ray)"/>
    <path d="M-99-9Q-88-60 0-63T99-9L87 22H-87Z" fill="url(#ev-steel)" stroke="#18243c" stroke-width="6"/>
    <ellipse rx="100" ry="40" fill="url(#ev-steel)"/><ellipse rx="87" ry="32" fill="#151f33"/>
    <path d="M-89-26Q-153-25-97 13M89-26Q153-25 97 13" fill="none" stroke="#2a3045" stroke-width="10"/>
    ${repeat(7,i=>`<ellipse cx="${(i-3)*22}" rx="9" ry="${21-Math.abs(i-3)*3}" fill="url(#ev-lamp)"/>`)}
    <ellipse rx="218" ry="157" fill="url(#ev-halo)" opacity=".65"/>
  </g>
  <ellipse cx="1074" cy="912" rx="400" ry="39" fill="#07152a" opacity=".75"/>
  <g stroke="#0b192f" stroke-width="5" stroke-linejoin="round">
    <path d="M851 866 931 832H1218L1304 872Q1321 897 1282 910H870Q831 904 851 866Z" fill="url(#ev-steel)"/>
    <path d="M988 693H1112L1203 836Q1183 867 1098 863L961 725Z" fill="url(#ev-steel)"/>
    <path d="M1029 711 1156 859M1049 711 1176 851" fill="none" stroke="#121f35" stroke-width="8"/>
    <path d="M685 779 856 628 1048 639 1203 447 1262 477 1118 707Q1105 739 1063 739L874 710 729 809Z" fill="url(#ev-steel)"/>
    <path d="M1160 506 1222 397 1255 414 1197 533Z" fill="url(#ev-steel)"/>
    <path d="M1200 439Q1162 419 1187 383L1224 332Q1247 311 1295 345Q1314 359 1297 388L1250 452Q1239 462 1200 439Z" fill="url(#ev-vinyl)"/>
    <path d="M1031 596Q1101 469 1165 417Q1180 402 1222 427Q1266 449 1241 493L1113 675 1048 674Z" fill="url(#ev-vinyl)"/>
    <path d="M1243 466Q1211 427 1195 466L1083 648 1111 673 1233 506Z" fill="url(#ev-vinyl)"/>
    <path d="M828 601Q844 570 917 585L1050 618Q1127 622 1109 683Q1098 704 1055 697L828 672Q796 653 828 601Z" fill="url(#ev-vinyl)"/>
    <path d="M832 591Q806 573 778 595L625 730Q611 755 635 769L728 797Q751 798 771 775L866 666Q886 625 832 591Z" fill="url(#ev-vinyl)"/>
    <path d="M1117 657Q1132 569 1083 568L939 564V547L1098 551Q1175 560 1151 634Z" fill="url(#ev-steel)"/>
    <path d="M925 556Q904 550 918 529Q930 519 975 525L1092 535Q1120 541 1097 563Z" fill="url(#ev-vinyl)"/>
  </g>
  <path d="M623 732 782 596Q801 581 830 594M852 584Q873 572 958 596M1034 590Q1134 439 1166 419M1181 390 1226 332Q1243 317 1269 330M918 530Q940 515 1012 530M856 868h211" fill="none" stroke="#ffda9e" stroke-width="4"/>
  <path d="M640 765 705 779 851 620M1103 613 1197 463Q1210 439 1230 452" fill="none" stroke="#7893ae" stroke-width="2"/>
  <path d="M1289 623H1600V966L1289 873Z" fill="url(#ev-wall)"/>
  <path d="M1269 619 1355 583H1600V661H1269Z" fill="url(#ev-steel)"/>
  <path d="M1289 644 1600 678M1289 717 1600 764M1289 792 1600 854" stroke="#07152a" stroke-width="5"/>
  <path d="M1348 692l94 13m-94 65 94 15" stroke="#858695" stroke-width="6"/>
  ${plant(1469,528,.8)}
  <path d="M1344 588h62l-5 31h-53Z" fill="url(#ev-steel)"/>
  <path d="M1365 592l-16-44m40 44 9-62m-23 58v-49" stroke="#fddbaa" stroke-width="4"/>
  <circle cx="1398" cy="528" r="10" fill="url(#ev-steel)"/>
  <g fill="#ffebaf" class="ch-motes">${repeat(68,()=>`<circle cx="${600+n(701)}" cy="${231+n(598)}" r="${.3+n(23)/10}" opacity="${.2+n(6)/10}"/>`)}</g>
  </g>
  <circle cx="899" cy="433" r="250" fill="url(#ev-halo)" opacity=".46"/>
  </svg>`;
}
