/* The hours (the gold ornament): six panels side by side that the camera slides along, one for each line Timmy says.
   0 the school at night ("3,822 hours of studying"), then in through a window to a lecture hall ("159 days straight");
   1 movie night; 2 brushing; 3 the walk north; 4 the sleigh to the Moon; 5 asleep in the school's lobby ("a third of it").
   Sam, 2026-12-11: "the comparison shots should be more detailed", "Actually draw the dental school". */
import { INK, C } from "../figures/site/style.mjs";
import { timmy, RED, RED_SHADE, SCARF, FUR } from "./timmy.mjs";
import { ink, f, rnd, reseed, CREAM, GOLD, BX, BY, BW, BH, snow, stars, sparkle, bulbs, T, stat, openBook } from "./kit.mjs";
import { schoolFront, lectureHall, lobby, wreath, typodont, SCHOOL } from "./school.mjs";

export const STRIP = 6;
export const ORBIT = { ex: 560, ey: 700, mx: 1450, my: 330, b: 170 };
export { SCHOOL };

export function timeScene(){
  reseed(31);
  const panels = [intro(), movie(), brush(), walk(), sleigh(), sleep()];
  /* each panel is cut to its own column, so one's backdrop never covers its neighbor (the first and last run past the
     frame for the circle the camera sees going in and coming out) */
  const clip = (i) => `<clipPath id="tpc${i}"><rect x="${i ? 0 : BX}" y="${BY}" width="${1920 - (i ? 0 : BX) - (i === STRIP - 1 ? BX : 0)}" height="${BH}"/></clipPath>`;
  return `<svg class="bg" viewBox="0 0 1920 1080"><defs>${panels.map((_, i) => clip(i)).join("")}</defs><g id="tstrip">` +
    panels.map((p, i) => `<g class="tp" data-i="${i}" transform="translate(${i * 1920} 0)"><g clip-path="url(#tpc${i})">${p}</g></g>`).join("") + `</g></svg>`;
}

/* 0: the school at night, its windows lighting up as the hours count; then in through one to the lecture hall */
function intro(){
  const books = `<g transform="translate(0 8)"><rect x="58" y="150" width="88" height="22" rx="4" fill="${C.blue}" ${ink(3.5)}/><rect x="64" y="130" width="78" height="20" rx="4" fill="${RED}" ${ink(3.5)}/>` +
    `<rect x="60" y="111" width="84" height="19" rx="4" fill="${C.gold}" ${ink(3.5)}/><path d="M70 120 H118" stroke="#fff" stroke-width="3" opacity=".6"/></g>`;
  let out = schoolFront();
  out += `<ellipse cx="330" cy="985" rx="190" ry="20" fill="#8A93B8" opacity=".45"/>` + T(126, 470, 2.05, { id: "t0", talk: true, extra: books });
  out += `<g class="tt-hours">${stat(110, 330, "0", "hours of studying", { cls: "tt-hn", size: 158, gap: 64, lsize: 50 })}</g>`;
  return `<g class="sx-out">${out}</g><rect class="sx-glow" x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="#FFE6A8" opacity="0"/><g class="sx-in" opacity="0">${lectureHall()}</g>`;
}

/* 1: a Christmas movie every day for six years: the living room by the TV's light, the DVDs piling up */
function movie(){
  let s = `<defs><pattern id="ttPap" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="#22335A"/><path d="M45 18 L56 45 L45 72 L34 45 Z" fill="#2A3D68"/><circle cx="0" cy="0" r="4" fill="#33497A"/><circle cx="90" cy="90" r="4" fill="#33497A"/><circle cx="90" cy="0" r="4" fill="#33497A"/><circle cx="0" cy="90" r="4" fill="#33497A"/></pattern>` +
    `<radialGradient id="ttTv" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#A9DCFF" stop-opacity=".34"/><stop offset="1" stop-color="#A9DCFF" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="ttLampG"><stop offset="0" stop-color="#FFD98A" stop-opacity=".45"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="ttMSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101A48"/><stop offset="1" stop-color="#3B4C94"/></linearGradient>` +
    `<clipPath id="ttScr"><rect x="1176" y="256" width="548" height="310" rx="6"/></clipPath></defs>`;
  s += `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="url(#ttPap)"/>`;
  /* wainscot, chair rail, floor, rug */
  s += `<rect x="${BX}" y="610" width="${BW}" height="260" fill="#5B3A2C"/>`;
  for (let x = -40; x < 2000; x += 230) s += `<rect x="${x}" y="650" width="190" height="180" rx="6" fill="none" stroke="#4A2E22" stroke-width="6"/><path d="M${x + 6} 656 H${x + 184}" stroke="#7A5040" stroke-width="3"/>`;
  s += `<rect x="${BX}" y="600" width="${BW}" height="16" fill="#7A5040" ${ink(4)}/>`;
  s += `<rect x="${BX}" y="868" width="${BW}" height="${BY + BH - 868}" fill="#6E4A33"/><path d="M${BX} 868 H${BX + BW}" ${ink(6)}/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${BX} ${890 + i * i * 9 + i * 18} H${BX + BW}" stroke="#5A3A28" stroke-width="3"/>`;
  s += `<ellipse cx="700" cy="955" rx="640" ry="84" fill="#8E2E3A" ${ink(5)}/><ellipse cx="700" cy="955" rx="590" ry="68" fill="none" stroke="${GOLD}" stroke-width="6" stroke-dasharray="22 14"/><ellipse cx="700" cy="955" rx="520" ry="54" fill="none" stroke="#B5474F" stroke-width="10"/>`;
  s += bulbs(-200, 2120, 26, 22, 120);
  /* the floor lamp and its pool of light */
  s += `<circle cx="200" cy="520" r="300" fill="url(#ttLampG)"/><path d="M200 868 V500" ${ink(9)}/><path d="M200 868 V500" stroke="#C9A64A" stroke-width="4"/><ellipse cx="200" cy="868" rx="60" ry="12" fill="#3B3B46" ${ink(5)}/>` +
    `<path d="M140 510 L160 430 H240 L260 510 Z" fill="#F7E7C2" ${ink(6)}/><path d="M152 502 H248" stroke="#E5CF9C" stroke-width="5"/>`;
  /* the calendar on its nail: a page a year */
  s += `<circle cx="960" cy="142" r="6" fill="${INK}"/><path d="M960 142 L912 156 M960 142 L1008 156" ${ink(4)}/><rect x="870" y="154" width="180" height="230" rx="10" fill="#FFFDF6" ${ink(6)}/><rect x="870" y="154" width="180" height="60" rx="10" fill="${RED}" ${ink(6)}/>` +
    `<text class="nu" x="960" y="198" font-size="34" fill="#fff" text-anchor="middle">YEAR</text><text class="fr tt-year" x="960" y="344" font-size="130" fill="${INK}" text-anchor="middle">1</text>` +
    `<g class="tt-page" data-cx="960" data-cy="214"><rect x="870" y="214" width="180" height="170" fill="#F3EBDD" ${ink(5)}/></g>`;
  /* the console, two stockings, the TV and its garland */
  s += `<rect x="1170" y="640" width="560" height="140" rx="10" fill="#7A5040" ${ink(6)}/><rect x="1190" y="660" width="250" height="100" rx="6" fill="#6A4232" ${ink(4)}/><rect x="1460" y="660" width="250" height="100" rx="6" fill="#6A4232" ${ink(4)}/>` +
    `<circle cx="1420" cy="710" r="7" fill="${C.gold}" ${ink(3)}/><circle cx="1480" cy="710" r="7" fill="${C.gold}" ${ink(3)}/><path d="M1200 780 V820 M1700 780 V820" ${ink(10)}/>`;
  [[1240, RED], [1640, SCARF]].forEach(([x, c]) => { s += `<path d="M${x - 24} 650 H${x + 24} V728 Q${x + 24} 742 ${x + 38} 746 Q${x + 54} 752 ${x + 46} 770 Q${x + 36} 784 ${x + 14} 776 L${x - 14} 760 Q${x - 24} 754 ${x - 24} 742 Z" fill="${c}" ${ink(4)}/><rect x="${x - 28}" y="644" width="56" height="20" rx="6" fill="#FFFDF6" ${ink(4)}/>`; });
  s += `<rect x="1300" y="604" width="300" height="34" rx="10" fill="#26262E" ${ink(4)}/><path d="M1320 621 H1580" stroke="#44444F" stroke-width="10" stroke-dasharray="4 6"/>`;
  s += `<circle class="tt-tvglow" cx="1450" cy="420" r="820" fill="url(#ttTv)"/>`;
  s += `<rect x="1150" y="232" width="600" height="358" rx="16" fill="#18181E" ${ink(8)}/>`;
  /* the movie: a village at night, the sleigh across the moon */
  s += `<g clip-path="url(#ttScr)"><rect x="1176" y="256" width="548" height="310" fill="url(#ttMSky)"/>${stars(18, 1176, 1724, 256, 420)}<circle cx="1590" cy="330" r="46" fill="#FFF6DA"/>` +
    `<g class="tt-msl" data-x0="1120" data-x1="1780"><path d="M0 0 l26 -6 l6 -10 l6 10 l14 0 l6 -10 l6 10 l14 0 l6 -10 l6 10 l26 6 l-10 10 h-90 Z M-46 -8 h40 l-4 14 h-30 Z" fill="#101A48"/></g>` +
    `<path d="M1176 500 Q1320 450 1460 486 T1724 470 V566 H1176 Z" fill="#EEF4FA"/>` +
    [[1230, 480, 70], [1330, 470, 64], [1500, 478, 80], [1620, 472, 60]].map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="${w * .6}" fill="${["#8A5A3A", "#6B3A2A", "#8A5A3A", "#4A5A7A"][i]}"/><path d="M${x - 6} ${y} L${x + w / 2} ${y - w * .42} L${x + w + 6} ${y} Z" fill="#FFFDF6"/><rect x="${x + w * .2}" y="${y + w * .16}" width="${w * .22}" height="${w * .2}" fill="#FFD95A"/><rect x="${x + w * .58}" y="${y + w * .16}" width="${w * .22}" height="${w * .2}" fill="#FFD95A"/>`).join("") +
    `<path d="M1440 486 V420 L1452 396 L1464 420 V486 Z" fill="#C9B9A0"/><rect x="1444" y="436" width="16" height="16" fill="#FFD95A"/>` +
    [1200, 1290, 1410, 1560, 1690].map((x) => `<path d="M${x} 540 l18 -44 l18 44 Z" fill="#2E6E4A"/><path d="M${x + 8} 518 l10 -22 l10 22 Z" fill="#fff" opacity=".8"/>`).join("") +
    snow(34, 1170, 1730, 240, 580, { speed: 46, rmax: 3.6 }) + `<rect class="tt-flick" x="1176" y="256" width="548" height="310" fill="#fff" opacity="0"/></g>` +
    `<rect x="1176" y="256" width="548" height="310" rx="6" fill="none" ${ink(5)}/><path d="M1196 276 L1250 276" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".4"/>`;
  s += `<path d="M1140 238 Q1290 290 1450 236 Q1610 290 1760 238" fill="none" stroke="#2E7A4C" stroke-width="18" stroke-linecap="round"/>` +
    Array.from({ length: 12 }, (_, i) => { const k = i / 11, x = 1150 + k * 600, y = 240 + Math.sin(k * Math.PI * 2) ** 2 * 26 + 8; const c = ["#FF5A5F", "#FFD84A", "#5EC8FF", "#7CF0A0"][i % 4];
      return `<circle class="fx-tw" cx="${f(x)}" cy="${f(y)}" r="8" fill="${c}" ${ink(2.5)} style="animation-duration:${(1.2 + (i % 3) * .4).toFixed(1)}s;animation-delay:-${(i * .3).toFixed(1)}s"/>`; }).join("");
  /* the DVDs, piling up beside the console a year at a time */
  const cols = ["#D9383E", "#2F8F5B", "#3FA7E0", "#F2C94C", "#9A5AC8", "#E86E2E"];
  s += `<g>${Array.from({ length: 42 }, (_, i) => `<rect class="tt-dvd" data-i="${i}" x="${1772 + (i % 3) * 3 - 3}" y="${856 - i * 12}" width="96" height="12" rx="2" fill="${cols[i % 6]}" ${ink(2.5)} opacity="0"/>`).join("")}</g>`;
  /* the couch, Timmy and his popcorn, the throw, the pillows */
  s += `<ellipse cx="680" cy="880" rx="470" ry="26" fill="#000" opacity=".25"/>`;
  s += `<rect x="280" y="540" width="800" height="250" rx="60" fill="#B23A48" ${ink(7)}/>` +
    [0, 1, 2].map((i) => `<rect x="${310 + i * 252}" y="566" width="236" height="170" rx="40" fill="#C2465A" ${ink(5)}/>`).join("") +
    `<path d="M330 590 Q420 576 520 590 M582 590 Q672 576 772 590 M834 590 Q924 576 1024 590" stroke="#D96B7C" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const bowl = `<g class="tt-bowl"><g class="tt-pop">${[0, 1, 2].map((i) => `<circle class="tt-k${i}" cx="${84 + i * 16}" cy="146" r="7" fill="#FFF6D8" ${ink(2.5)}/>`).join("")}</g>` +
    `<path d="M54 150 h92 l-10 40 h-72 Z" fill="#E5484D" ${ink(4)}/><path d="M66 150 l6 40 M84 150 l2 40 M100 150 v40 M116 150 l-2 40 M134 150 l-6 40" stroke="#fff" stroke-width="5"/>` +
    [0, 1, 2, 3, 4, 5, 6].map((i) => `<circle cx="${60 + i * 13}" cy="${148 - (i % 2) * 6}" r="9" fill="#FFF6D8" ${ink(2.5)}/>`).join("") + `</g>`;
  s += T(494, 382, 1.9, { id: "t1", mood: "happy", extra: bowl });
  s += `<path d="M330 640 C360 600 430 610 440 660 C420 700 360 700 330 640 Z" fill="${SCARF}" ${ink(5)}/><path d="M346 640 L372 628 L392 650 L412 638" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    `<path d="M1040 630 C1010 600 960 610 950 650 C964 690 1020 690 1040 630 Z" fill="#E9DFC8" ${ink(5)}/><path d="M978 632 L1018 668 M972 664 L1022 636" stroke="${RED}" stroke-width="6"/>`;
  s += `<rect x="250" y="726" width="860" height="140" rx="34" fill="#C8475A" ${ink(7)}/><path d="M290 760 H1070" stroke="#D96B7C" stroke-width="6" stroke-linecap="round"/>` +
    `<rect x="200" y="610" width="130" height="260" rx="48" fill="#B23A48" ${ink(7)}/><rect x="1030" y="610" width="130" height="260" rx="48" fill="#B23A48" ${ink(7)}/>` +
    `<path d="M196 640 Q270 610 340 650 L330 820 Q262 800 206 820 Z" fill="#F4EBDD" ${ink(6)}/><path d="M210 700 L240 680 L270 700 L300 680 L330 700 M210 760 L240 740 L270 760 L300 740 L330 760" stroke="${RED}" stroke-width="7" fill="none" stroke-linejoin="round"/>` +
    `<path d="M300 866 V900 M1060 866 V900" ${ink(12)}/>`;
  /* the coffee table in front: a candle, cocoa, the remote, cookies */
  s += `<ellipse cx="700" cy="1020" rx="380" ry="18" fill="#000" opacity=".25"/><rect x="360" y="928" width="680" height="34" rx="10" fill="#8A5A3A" ${ink(6)}/><path d="M400 962 V1080 M1000 962 V1080" ${ink(14)}/>` +
    `<rect x="440" y="886" width="40" height="44" rx="6" fill="#FFF3DC" ${ink(4)}/><path class="tt-flame" d="M460 880 C470 868 468 856 460 846 C452 856 450 868 460 880 Z" fill="#FFB547" ${ink(2.5)}/><circle cx="460" cy="866" r="34" fill="#FFD98A" opacity=".25"/>` +
    `<path d="M560 930 H630 L626 884 H564 Z" fill="${RED}" ${ink(4)}/><path d="M630 892 C650 892 650 920 628 920" fill="none" ${ink(5)}/><ellipse cx="595" cy="884" rx="31" ry="6" fill="#6B3A22" ${ink(3)}/>` +
    `<rect x="700" y="914" width="90" height="16" rx="6" fill="#2A2A30" ${ink(3)}/><circle cx="720" cy="922" r="3" fill="${RED}"/>` +
    `<ellipse cx="900" cy="924" rx="84" ry="12" fill="#FFFDF6" ${ink(4)}/>` + [0, 1, 2].map((i) => `<circle cx="${866 + i * 34}" cy="914" r="14" fill="#D9A05A" ${ink(3)}/><path d="M${860 + i * 34} 912 h12" stroke="#fff" stroke-width="3"/>`).join("");
  s += stat(110, 252, "6 years", "a Christmas movie a day", { size: 150, gap: 66, lsize: 48 }) +
    `<text class="nu" x="116" y="378" font-size="40" fill="#CFE2FF" stroke="${INK}" stroke-width="7" paint-order="stroke">2,293 movies</text>`;
  return s;
}

/* 2: brushing twice a day for 157 years: the bathroom, the two-minute timer, the worn-out brushes, the beard */
function brush(){
  let s = `<defs><pattern id="ttTile" width="64" height="34" patternUnits="userSpaceOnUse"><rect width="64" height="34" fill="#DDF0EC"/><path d="M0 33 H64 M32 0 V17 M0 17 H64 M0 17 V34 M64 17 V34" stroke="#B3D6D0" stroke-width="2.4"/><path d="M4 5 H24" stroke="#fff" stroke-width="2.5" opacity=".8"/></pattern>` +
    `<linearGradient id="ttMirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAF6FB"/><stop offset="1" stop-color="#B9D8E6"/></linearGradient>` +
    `<radialGradient id="ttBulb"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".8"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></radialGradient></defs>`;
  s += `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="url(#ttTile)"/><rect x="${BX}" y="560" width="${BW}" height="40" fill="#6FB3AA"/><path d="M${BX} 560 H${BX + BW} M${BX} 600 H${BX + BW}" ${ink(3)}/>` +
    Array.from({ length: 60 }, (_, i) => `<path d="M${BX + i * 44} 560 V600" stroke="#5A9A92" stroke-width="2"/>`).join("");
  s += `<rect x="${BX}" y="980" width="${BW}" height="${BY + BH - 980}" fill="#9CC9C3"/><path d="M${BX} 980 H${BX + BW}" ${ink(5)}/>`;
  /* the frosted window, snow outside, a little wreath */
  s += `<rect x="1610" y="86" width="230" height="250" rx="8" fill="#F7F3EA" ${ink(6)}/><rect x="1630" y="106" width="190" height="210" fill="#C8D8F2"/>` + snow(18, 1630, 1820, 100, 320, { speed: 40, rmax: 4 }) +
    `<path d="M1630 316 Q1680 280 1725 300 T1820 290 V316 Z" fill="#fff"/><path d="M1630 106 Q1660 120 1650 150 Q1640 120 1630 130 Z M1820 106 Q1790 118 1800 146 Q1810 120 1820 128 Z" fill="#fff" opacity=".8"/>` +
    `<path d="M1725 106 V316 M1630 211 H1820" stroke="#F7F3EA" stroke-width="10"/>` + wreath(1725, 211, 24);
  /* the vanity light and the mirror, with its fog and a drawn smile */
  s += `<rect x="1060" y="62" width="460" height="26" rx="12" fill="#C9A64A" ${ink(4)}/>` + [1130, 1290, 1450].map((x) => `<circle cx="${x}" cy="104" r="80" fill="url(#ttBulb)"/><circle cx="${x}" cy="102" r="20" fill="#FFF6D8" ${ink(4)}/>`).join("");
  s += `<rect x="1000" y="124" width="580" height="470" rx="64" fill="#C9A64A" ${ink(8)}/><rect x="1018" y="142" width="544" height="434" rx="50" fill="url(#ttMirror)" ${ink(4)}/>` +
    `<path d="M1080 230 L1180 160 M1090 300 L1260 180 M1470 540 L1530 494" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>` +
    `<ellipse cx="1440" cy="250" rx="80" ry="56" fill="#fff" opacity=".45"/><path d="M1408 250 Q1440 278 1472 250" stroke="#B9D8E6" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="1420" cy="232" r="5" fill="#B9D8E6"/><circle cx="1460" cy="232" r="5" fill="#B9D8E6"/>`;
  /* the towel ring */
  s += `<circle cx="880" cy="260" r="34" fill="none" ${ink(10)}/><circle cx="880" cy="260" r="34" fill="none" stroke="${C.gold}" stroke-width="5"/>` +
    `<path d="M842 286 Q880 300 918 286 L930 520 Q880 540 830 520 Z" fill="${RED}" ${ink(6)}/><path d="M836 470 Q880 486 926 470 M834 494 Q880 510 928 494" stroke="${SCARF}" stroke-width="10" fill="none"/>`;
  /* Timmy, brushing, his beard growing */
  const tb = `<g class="tt-brush"><path d="M190 132 L122 110" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M190 132 L122 110" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/>` +
    `<rect x="102" y="102" width="26" height="14" rx="4" fill="#FFFDF6" ${ink(3)} transform="rotate(15 115 109)"/><path d="M106 101 v-7 M112 102 v-7 M118 103 v-7 M124 105 v-7" stroke="#8FD0F2" stroke-width="3.4" stroke-linecap="round" transform="rotate(15 115 109)"/></g>`;
  const foam = `<g class="tt-foam">${[[86, 116, 7], [98, 120, 9], [112, 117, 7], [92, 126, 5], [106, 128, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#9CC8E8" stroke-width="2"/>`).join("")}</g>`;
  s += T(1080, 326, 2.1, { id: "t2", talk: false, beard: true, extra: foam + tb });
  /* the counter, the basin, the tap, and what is on it */
  s += `<rect x="860" y="760" width="880" height="48" rx="10" fill="#F4F6F8" ${ink(7)}/><path d="M900 776 C960 770 1000 790 1060 780 M1500 790 C1560 780 1620 796 1700 784" stroke="#D3DAE2" stroke-width="4" fill="none"/>` +
    `<rect x="900" y="808" width="800" height="${BY + BH - 808}" fill="#7FA9C4" ${ink(7)}/><rect x="930" y="840" width="360" height="200" rx="10" fill="#8DB6CF" ${ink(4)}/><rect x="1310" y="840" width="360" height="200" rx="10" fill="#8DB6CF" ${ink(4)}/>` +
    `<circle cx="1270" cy="940" r="9" fill="${C.gold}" ${ink(4)}/><circle cx="1330" cy="940" r="9" fill="${C.gold}" ${ink(4)}/>` +
    `<ellipse cx="1290" cy="784" rx="150" ry="16" fill="#C9D6DE" ${ink(5)}/><path d="M1290 760 V720 Q1290 700 1310 700 H1340" fill="none" ${ink(14)}/><path d="M1290 760 V720 Q1290 700 1310 700 H1340" fill="none" stroke="#D5DBE1" stroke-width="7"/>`;
  /* a cup of brushes, floss, the two-minute timer, toothpaste, mouthwash, a duck in a Santa hat */
  s += `<path d="M914 762 L920 700 H968 L974 762 Z" fill="#F29BAE" ${ink(4)}/><path d="M930 700 L918 640 M948 700 L950 632 M962 700 L978 642" ${ink(5)}/><rect x="910" y="628" width="16" height="18" rx="4" fill="${C.green}" ${ink(2.5)}/><rect x="944" y="620" width="16" height="18" rx="4" fill="${RED}" ${ink(2.5)}/><rect x="972" y="630" width="16" height="18" rx="4" fill="${C.gold}" ${ink(2.5)}/>`;
  s += `<rect x="996" y="728" width="54" height="34" rx="14" fill="#FFFDF6" ${ink(4)}/><rect x="996" y="728" width="54" height="12" rx="6" fill="#7CD3C2" ${ink(3)}/><text class="nu" x="1023" y="756" font-size="11" fill="${INK}" text-anchor="middle">FLOSS</text>`;
  s += `<g class="tt-timer" transform="translate(1500 700)"><g class="tt-hg"><rect x="-26" y="-6" width="52" height="10" rx="3" fill="#8A5A3A" ${ink(3)}/><rect x="-26" y="54" width="52" height="10" rx="3" fill="#8A5A3A" ${ink(3)}/>` +
    `<path d="M-18 4 H18 Q18 22 4 29 Q18 36 18 54 H-18 Q-18 36 -4 29 Q-18 22 -18 4 Z" fill="#E9F6FB" ${ink(3)}/><path class="tt-sand-t" d="M-14 8 H14 Q12 20 0 27 Q-12 20 -14 8 Z" fill="#F2C94C"/><path class="tt-sand-b" d="M-14 52 H14 Q12 44 0 40 Q-12 44 -14 52 Z" fill="#F2C94C"/></g></g>` +
    `<text class="nu" x="1500" y="796" font-size="16" fill="#5A9A92" text-anchor="middle">2 MIN</text>`;
  s += `<g transform="rotate(-8 1600 748)"><rect x="1560" y="734" width="96" height="26" rx="8" fill="#FFFDF6" ${ink(4)}/><rect x="1560" y="734" width="34" height="26" rx="8" fill="${C.blue}" ${ink(3)}/><rect x="1650" y="738" width="18" height="18" rx="4" fill="${RED}" ${ink(3)}/><path d="M1600 747 H1640" stroke="${RED}" stroke-width="5"/></g>`;
  s += `<path d="M1690 762 V700 Q1690 684 1704 680 V664 H1724 V680 Q1738 684 1738 700 V762 Z" fill="#5EC8FF" ${ink(4)}/><rect x="1700" y="650" width="28" height="16" rx="4" fill="#FFFDF6" ${ink(3)}/><rect x="1696" y="712" width="36" height="28" fill="#fff" opacity=".7"/>`;
  s += `<g transform="translate(1428 722)"><ellipse cx="0" cy="22" rx="30" ry="18" fill="#FFD84A" ${ink(4)}/><circle cx="18" cy="0" r="16" fill="#FFD84A" ${ink(4)}/><path d="M32 2 L44 6 L32 10 Z" fill="#FF8A3D" ${ink(2.5)}/><circle cx="22" cy="-3" r="2.6" fill="${INK}"/>` +
    `<path d="M6 -10 Q14 -32 34 -26 Q24 -20 28 -12 Z" fill="${RED}" ${ink(2.5)}/><circle cx="35" cy="-26" r="5" fill="#fff" ${ink(2)}/><path d="M4 -10 Q18 -16 30 -11" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  /* the jar of worn-out brushes on the floor, filling up */
  s += `<path d="M640 1000 L650 840 H820 L830 1000 Z" fill="#E9F6FB" fill-opacity=".5" ${ink(5)}/><rect x="650" y="826" width="170" height="20" rx="6" fill="#C9D6DE" ${ink(4)}/>` +
    Array.from({ length: 40 }, (_, i) => { const x = 662 + (i * 37 % 140), y = 990 - Math.floor(i / 5) * 18, a = (i % 2 ? 1 : -1) * (20 + i * 13 % 40);
      return `<g class="tt-old" data-i="${i}" opacity="0" transform="rotate(${a} ${x + 20} ${y})"><rect x="${x}" y="${y - 4}" width="44" height="8" rx="4" fill="${[C.blue, RED, C.green, C.gold, "#9A5AC8"][i % 5]}" ${ink(2)}/></g>`; }).join("") +
    `<g transform="rotate(-6 735 920)"><rect x="680" y="900" width="110" height="36" rx="6" fill="#FFFDF6" ${ink(3)}/><text class="nu" x="735" y="925" font-size="18" fill="${INK}" text-anchor="middle">WORN OUT</text></g>`;
  s += `<rect x="1040" y="1000" width="560" height="60" rx="26" fill="#F29BAE" ${ink(5)}/>`;
  s += stat(110, 250, "157 years", "brushing, twice a day", { size: 150, gap: 66, lsize: 48, lfill: INK, lstroke: false }) +
    `<g transform="translate(116 330)"><rect x="0" y="0" width="190" height="60" rx="30" fill="${RED}" ${ink(5)}/><text class="nu tt-yr" x="95" y="42" font-size="34" fill="#fff" text-anchor="middle">Year 1</text></g>`;
  return s;
}

/* 3: walking to the North Pole and back, and almost there again: the world scrolls by in layers */
function walk(){
  let s = `<defs><linearGradient id="ttSky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1238"/><stop offset=".6" stop-color="#243272"/><stop offset="1" stop-color="#4A5A9C"/></linearGradient>` +
    `<radialGradient id="ttLan"><stop offset="0" stop-color="#FFD36B" stop-opacity=".75"/><stop offset=".4" stop-color="#FFB547" stop-opacity=".28"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="ttAur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CF2B0" stop-opacity="0"/><stop offset=".6" stop-color="#5CF2B0" stop-opacity=".5"/><stop offset="1" stop-color="#9BFFD8" stop-opacity=".1"/></linearGradient>` +
    `<linearGradient id="ttAur2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B07CFF" stop-opacity="0"/><stop offset=".7" stop-color="#7FB8FF" stop-opacity=".4"/><stop offset="1" stop-color="#7FB8FF" stop-opacity="0"/></linearGradient></defs>`;
  s += `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="url(#ttSky3)"/>` + stars(90, 0, 1920, 0, 560, 8);
  s += `<circle cx="1120" cy="140" r="40" fill="#FFF6DA" ${ink(4)}/><circle cx="1105" cy="130" r="9" fill="#EDE2C4"/><circle cx="1132" cy="154" r="6" fill="#EDE2C4"/>`;
  /* the aurora: curtains that sway */
  s += `<g class="tt-aur">` + [0, 1, 2].map((i) => `<path d="M${-300 + i * 80} ${260 + i * 40} C200 ${120 + i * 50} 500 ${340 + i * 20} 900 ${210 + i * 30} C1300 ${80 + i * 40} 1600 ${280 + i * 20} 2220 ${160 + i * 40} L2220 ${380 + i * 30} C1600 ${470 + i * 10} 1300 ${300 + i * 30} 900 ${420 + i * 20} C500 ${540 + i * 10} 200 ${330 + i * 30} -300 ${440 + i * 30} Z" fill="url(#${i === 1 ? "ttAur2" : "ttAur"})" opacity="${[.7, .55, .4][i]}"/>`).join("") + `</g>`;
  /* the far range, the near range (a polar bear on its ridge), a line of pines, the drifts: each its own speed */
  const range = (y, h, fill, cap, n, seed0) => { reseed(seed0); let d = `M-300 ${y} `, caps = "", shade = "";
    for (let i = 0; i < n; i++) { const x = -300 + i * 260 + rnd() * 60, pk = y - h * (.55 + rnd() * .45), x2 = x + 130 + rnd() * 60;
      d += `L${f(x2)} ${f(pk)} L${f(x2 + 130)} ${y} `;
      shade += `<path d="M${f(x2)} ${f(pk)} L${f(x2 + 130)} ${y} L${f(x2 + 30)} ${y} Z" fill="#000" opacity=".16"/>`;
      caps += `<path d="M${f(x2)} ${f(pk)} L${f(x2 + 46)} ${f(pk + h * .26)} L${f(x2 + 24)} ${f(pk + h * .2)} L${f(x2 + 6)} ${f(pk + h * .3)} L${f(x2 - 14)} ${f(pk + h * .22)} L${f(x2 - 44)} ${f(pk + h * .27)} Z" fill="${cap}"/>`; }
    return `<path d="${d} V1200 H-300 Z" fill="${fill}" ${ink(4)}/>${shade}${caps}`; };
  s += `<g class="tt-par" data-s=".08">${range(700, 300, "#2C3B70", "#DCE6F8", 14, 5)}</g>`;
  s += `<g class="tt-par" data-s=".22">${range(760, 230, "#3D5492", "#F0F5FF", 14, 9)}` +
    `<g transform="translate(1180 596) scale(.9)"><path d="M0 0 C10 -22 40 -26 70 -20 C90 -30 104 -24 108 -12 L116 -8 L108 -2 C102 4 96 4 92 2 L92 20 H82 L80 6 C60 8 40 8 26 6 L24 20 H14 L14 4 C4 4 -2 2 0 0 Z" fill="#F4F7FF" ${ink(3)}/><circle cx="102" cy="-14" r="2" fill="${INK}"/></g></g>`;
  let pines = "";
  for (let i = 0; i < 34; i++) { const x = -260 + i * 92 + (i * 37 % 30), y = 812 - (i % 3) * 8, h = 110 + (i * 53 % 60);
    pines += `<path d="M${x} ${y} l${f(h * .32)} ${f(-h)} l${f(h * .32)} ${f(h)} Z" fill="#1C2C52" ${ink(3.5)}/><path d="M${f(x + h * .14)} ${f(y - h * .56)} l${f(h * .18)} ${f(-h * .44)} l${f(h * .18)} ${f(h * .44)} Q${f(x + h * .32)} ${f(y - h * .5)} ${f(x + h * .14)} ${f(y - h * .56)} Z" fill="#fff"/>`; }
  s += `<g class="tt-par" data-s=".5">${pines}</g>`;
  s += `<path d="M${BX} 820 Q300 790 700 812 T1500 802 T2300 796 V${BY + BH} H${BX} Z" fill="#EEF4FA" ${ink(6)}/>`;
  /* the near layer: drifts, a milepost, the signpost, the footprints */
  let near = "";
  for (let i = 0; i < 12; i++) near += `<path d="M${-200 + i * 300} 900 q90 -50 180 0" fill="#fff" ${ink(4)}/>`;
  near += `<g transform="translate(1520 0)"><rect x="-11" y="520" width="22" height="350" rx="6" fill="#8A5A3A" ${ink(6)}/>` +
    `<path d="M-96 540 H210 L250 576 L210 612 H-96 Z" fill="${RED}" ${ink(6)}/><text class="nu" x="-76" y="588" font-size="36" fill="#fff">NORTH POLE</text>` +
    `<path d="M104 636 H-186 L-226 672 L-186 708 H104 Z" fill="${SCARF}" ${ink(6)}/><text class="nu" x="-176" y="684" font-size="34" fill="#fff">BIRMINGHAM</text>` +
    `<path d="M-96 540 Q50 526 210 540" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/></g>`;
  near += `<g transform="translate(2440 0)"><rect x="-8" y="690" width="16" height="190" fill="#F4F7FF" ${ink(4)}/>${[0, 1, 2, 3, 4].map((i) => `<path d="M-8 ${700 + i * 36} l16 -14 v14 l-16 14 Z" fill="${RED}"/>`).join("")}<circle cx="0" cy="684" r="14" fill="${GOLD}" ${ink(4)}/></g>`;
  for (let i = 0; i < 40; i++) near += `<ellipse class="tt-step" data-x="${-200 + i * 40}" cx="${-200 + i * 40}" cy="${872 + (i % 2) * 14}" rx="13" ry="6" fill="#B9CBE3" opacity="0"/>`;
  s += `<g class="tt-par tt-near" data-s="1">${near}</g>`;
  /* Timmy with his lantern and a pack */
  const lantern = `<g class="tt-lan" transform="translate(34 128) scale(1.5) translate(-34 -128)"><path d="M30 124 Q30 136 34 140" fill="none" ${ink(3)}/><circle cx="34" cy="168" r="70" fill="url(#ttLan)" class="tt-lglow"/>` +
    `<path d="M24 142 Q34 132 44 142" fill="none" ${ink(3.5)}/><rect x="22" y="142" width="24" height="8" rx="2" fill="${C.gold}" ${ink(3)}/><rect x="24" y="150" width="20" height="30" rx="4" fill="#FFE39A" ${ink(3.5)}/><path d="M34 158 q-4 6 0 12 q4 -6 0 -12" fill="#FF9F2E"/><rect x="21" y="180" width="26" height="7" rx="2" fill="${C.gold}" ${ink(3)}/></g>`;
  const pack = `<path d="M150 60 Q186 70 184 130 L170 190 Q160 196 150 190 Z" fill="#8A5A3A" ${ink(4)}/><path d="M154 112 H180" stroke="${C.gold}" stroke-width="5"/>`;
  s += `<ellipse cx="700" cy="880" rx="130" ry="14" fill="#9AAED0" opacity=".6"/><g class="tt-walker">${T(526, 486, 1.75, { id: "t3", mood: "ok", leftHand: lantern, under: pack })}</g>`;
  /* the route, on a card: the globe from above the Pole, Birmingham down at the bottom */
  s += `<g transform="translate(1250 84)"><rect x="0" y="0" width="590" height="330" rx="26" fill="#FFF6E2" ${ink(7)}/>` +
    `<circle cx="160" cy="170" r="128" fill="#BFE0F2" ${ink(5)}/><path d="M100 70 C130 60 170 80 160 110 C150 140 110 130 96 150 C80 130 70 90 100 70 Z M180 210 C210 190 250 200 262 230 C240 268 196 262 180 240 Z" fill="#9BD3A8" ${ink(3)}/>` +
    `<circle cx="160" cy="170" r="64" fill="none" stroke="#8FB8D8" stroke-width="3" stroke-dasharray="6 8"/><path d="M160 42 V298 M32 170 H288" stroke="#8FB8D8" stroke-width="3"/>` +
    `<path id="ttRoute" d="M160 290 C150 240 172 200 160 170" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round"/>` +
    `<circle cx="160" cy="290" r="11" fill="${SCARF}" ${ink(4)}/>${sparkle(160, 170, 20, C.gold)}` +
    `<text class="nu" x="330" y="74" font-size="28" fill="${INK}">North Pole</text><text class="nu" x="330" y="106" font-size="22" fill="#8E7F8C">3,900 miles each way</text>` +
    `<path d="M310 64 L190 160" stroke="#B9AFA2" stroke-width="3" stroke-dasharray="4 6"/><text class="nu" x="330" y="296" font-size="26" fill="${INK}">Birmingham</text><path d="M326 288 L176 290" stroke="#B9AFA2" stroke-width="3" stroke-dasharray="4 6"/>` +
    `<g class="tt-dot"><circle r="18" fill="#FFFDF6" ${ink(4.5)}/><circle cx="-5" cy="-3" r="3.2" fill="${INK}"/><circle cx="5" cy="-3" r="3.2" fill="${INK}"/><path d="M-5 5 Q0 9 5 5" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>` +
    `<text class="nu tt-leg" x="316" y="200" font-size="27" fill="${RED}"></text></g>`;
  s += stat(110, 232, "11,466 miles", "on foot, at 3 miles an hour", { size: 140, gap: 64, lsize: 44 });
  return s;
}

/* 4: a sleigh to the Moon and back, four times: the Earth by night and day, the Moon, a team of reindeer */
function sleigh(){
  let s = `<defs><radialGradient id="ttSpace" cx=".55" cy=".4" r=".8"><stop offset="0" stop-color="#1F2860"/><stop offset="1" stop-color="#05081A"/></radialGradient>` +
    `<radialGradient id="ttAtm"><stop offset=".86" stop-color="#7FD0FF" stop-opacity=".55"/><stop offset="1" stop-color="#7FD0FF" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="ttSea" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#5FB2F0"/><stop offset=".7" stop-color="#2A6CC0"/><stop offset="1" stop-color="#1A4A90"/></radialGradient>` +
    `<radialGradient id="ttMoon" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#F2F3F6"/><stop offset="1" stop-color="#A9AFBC"/></radialGradient>` +
    `<linearGradient id="ttMW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9FB4FF" stop-opacity="0"/><stop offset=".5" stop-color="#C9B4FF" stop-opacity=".22"/><stop offset="1" stop-color="#9FB4FF" stop-opacity="0"/></linearGradient>` +
    `<clipPath id="ttEarth"><circle cx="300" cy="1040" r="400"/></clipPath><clipPath id="ttMoonC"><circle cx="1600" cy="250" r="140"/></clipPath>` +
    `<radialGradient id="ttNose"><stop offset="0" stop-color="#FF4A4A" stop-opacity=".9"/><stop offset="1" stop-color="#FF4A4A" stop-opacity="0"/></radialGradient></defs>`;
  s += `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="url(#ttSpace)"/>`;
  s += `<g transform="rotate(-24 960 540)"><rect x="-400" y="380" width="2800" height="260" fill="url(#ttMW)"/>${stars(160, -400, 2400, 420, 600)}</g>` + stars(120, BX, BX + BW, BY, BY + BH, 12);
  /* the Earth: sea, land, clouds, the night side with its cities, the air's glow */
  s += `<circle cx="300" cy="1040" r="450" fill="url(#ttAtm)"/><circle cx="300" cy="1040" r="400" fill="url(#ttSea)"/>` +
    `<g clip-path="url(#ttEarth)"><path d="M60 760 C150 690 260 710 300 770 C340 830 270 890 190 880 C130 870 40 830 60 760 Z M380 690 C450 650 560 690 600 770 C570 800 500 800 460 770 C420 750 380 730 380 690 Z M150 940 C210 900 300 930 320 1000 C280 1060 180 1040 150 940 Z" fill="#5FBF6A" ${ink(4)}/>` +
    `<path d="M90 780 C130 760 170 770 190 800" stroke="#3E9A50" stroke-width="10" fill="none" stroke-linecap="round"/>` +
    `<path d="M-40 700 C80 660 200 690 320 680 M140 860 C240 830 360 870 480 840 M300 960 C400 930 520 960 640 930" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round" opacity=".7"/>` +
    `<path d="M140 640 C220 600 380 600 460 640 C400 660 200 660 140 640 Z" fill="#fff" ${ink(3)}/>` +
    `<path d="M520 640 A400 400 0 0 1 700 1040 L700 1500 L420 1500 C560 1260 590 900 520 640 Z" fill="#06102E" opacity=".62"/>` +
    [[560, 820], [590, 900], [600, 980], [575, 760], [610, 860], [585, 940], [620, 1010]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#FFD98A"/><circle cx="${x + 9}" cy="${y + 6}" r="2.5" fill="#FFD98A"/>`).join("") + `</g>` +
    `<circle cx="300" cy="1040" r="400" fill="none" ${ink(9)}/>`;
  /* the Moon: maria, craters with their rims, the shadow on its far side */
  s += `<circle cx="1600" cy="250" r="190" fill="url(#ttAtm)" opacity=".35"/><circle cx="1600" cy="250" r="140" fill="url(#ttMoon)"/>` +
    `<g clip-path="url(#ttMoonC)"><path d="M1500 180 C1540 150 1600 170 1600 210 C1590 240 1530 240 1500 180 Z M1620 260 C1660 240 1710 260 1700 300 C1670 320 1630 300 1620 260 Z" fill="#B8BDC8"/>` +
    [[1560, 300, 24], [1640, 180, 18], [1530, 250, 13], [1680, 230, 11], [1610, 340, 15]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#C4C9D3"/><path d="M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y}" fill="none" stroke="#8E95A3" stroke-width="4"/><path d="M${x - r} ${y} A${r} ${r} 0 0 0 ${x + r} ${y}" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>`).join("") +
    `<path d="M1500 100 A150 150 0 0 0 1500 400 L1400 400 L1400 100 Z" fill="#0A0F2E" opacity=".45"/></g><circle cx="1600" cy="250" r="140" fill="none" ${ink(8)}/>`;
  const o = ORBIT, cx = (o.ex + o.mx) / 2, cy = (o.ey + o.my) / 2, a = Math.hypot(o.mx - o.ex, o.my - o.ey) / 2 + 60, ang = Math.atan2(o.my - o.ey, o.mx - o.ex) * 180 / Math.PI;
  s += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(a)}" ry="${o.b}" transform="rotate(${f(ang)} ${f(cx)} ${f(cy)})" fill="none" stroke="#FFE39A" stroke-width="4" stroke-dasharray="3 18" stroke-linecap="round" opacity=".55"/>`;
  s += `<g class="tt-trail">${Array.from({ length: 14 }, (_, i) => sparkle(0, 0, 15 - i * .8, i % 2 ? "#FFF3B0" : "#FFD36B", "tt-sp")).join("")}</g>`;
  /* the team: three reindeer (the leader's nose glows), the harness, the sleigh, Timmy; facing right, flipped going home */
  const deer = (x, y, lead, k) => `<g transform="translate(${x} ${y})">` + (lead ? `<circle cx="64" cy="-44" r="40" fill="url(#ttNose)"/>` : "") +
    `<g class="tt-legs${k % 2 ? " b" : ""}"><path class="tt-lf" d="M18 8 L26 38" ${ink(6)}/><path class="tt-lb" d="M-22 8 L-32 36" ${ink(6)}/></g>` +
    `<path d="M-38 -6 C-38 -22 -16 -26 8 -24 C24 -24 34 -16 34 -4 C34 10 18 14 -4 14 C-26 14 -38 8 -38 -6 Z" fill="#9A6A44" ${ink(4)}/><path d="M-30 2 C-14 10 14 10 28 0" stroke="#C99A6E" stroke-width="5" fill="none" opacity=".8"/>` +
    `<path d="M22 -18 L40 -44 L54 -40 L38 -12 Z" fill="#9A6A44" ${ink(4)}/><path d="M38 -52 C48 -60 66 -56 70 -46 C72 -38 64 -34 54 -36 L40 -40 Z" fill="#9A6A44" ${ink(4)}/>` +
    `<circle cx="70" cy="-44" r="6" fill="${lead ? "#FF3B3B" : "#3B2E3A"}" ${ink(2)}/><circle cx="52" cy="-50" r="2.6" fill="${INK}"/>` +
    `<path d="M40 -56 C34 -72 40 -84 30 -94 M36 -70 L24 -76 M44 -58 C50 -74 60 -80 58 -94 M54 -76 L66 -80" fill="none" stroke="#5A3A24" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M-38 -8 C-48 -14 -50 -2 -44 2" fill="#FFFDF6" ${ink(3)}/><path d="M20 -20 C26 -10 32 -10 36 -16" stroke="${RED}" stroke-width="6" fill="none"/><circle cx="30" cy="-10" r="5" fill="${GOLD}" ${ink(2)}/>` +
    `<g class="tt-legs${k % 2 ? "" : " b"}"><path class="tt-lf" d="M10 10 L4 38" ${ink(6)}/><path class="tt-lb" d="M-28 8 L-18 36" ${ink(6)}/></g></g>`;
  const sl = `<g class="tt-sleigh"><g transform="scale(1.32)"><g class="tt-sl">` +
    `<path d="M130 -40 C180 -50 230 -40 270 -52 C320 -40 360 -52 400 -50" stroke="${GOLD}" stroke-width="4" fill="none"/><path d="M130 -30 C190 -24 250 -14 300 -24" stroke="${GOLD}" stroke-width="4" fill="none"/>` +
    deer(200, -28, false, 0) + deer(310, -44, false, 1) + deer(420, -56, true, 2) +
    `<g transform="translate(-58 -150) scale(.58)">${timmy({ id: "t4", mood: "happy" })}</g>` +
    `<path d="M-110 -40 C-110 -70 -80 -70 -60 -60 L60 -60 C90 -60 110 -90 130 -80 C150 -70 130 -30 100 -10 L-90 -10 C-110 -12 -110 -30 -110 -40 Z" fill="${RED}" ${ink(6)}/>` +
    `<path d="M-100 -30 L96 -30" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/><path d="M-70 -48 C-50 -56 -30 -56 -10 -48" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>` +
    `<path d="M-120 12 H110 C140 12 150 -6 140 -20" fill="none" ${ink(12)}/><path d="M-120 12 H110 C140 12 150 -6 140 -20" fill="none" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/><path d="M-70 -10 V12 M60 -10 V12" ${ink(7)}/>` +
    `<rect x="-96" y="-92" width="44" height="40" rx="6" fill="${SCARF}" ${ink(4)}/><path d="M-74 -92 V-52 M-96 -72 H-52" stroke="${GOLD}" stroke-width="5"/>` +
    `<circle cx="-84" cy="-44" r="10" fill="${C.gold}" ${ink(4)}/><circle cx="110" cy="-58" r="10" fill="${C.gold}" ${ink(4)}/></g></g></g>`;
  s += sl;
  s += `<text class="fr tt-x" x="110" y="270" font-size="230" fill="${GOLD}" stroke="${INK}" stroke-width="12" paint-order="stroke">×1</text>` +
    `<text class="nu" x="116" y="345" font-size="50" fill="${CREAM}" stroke="${INK}" stroke-width="8" paint-order="stroke">to the Moon and back</text>` +
    `<text class="nu" x="116" y="400" font-size="38" fill="#CFE2FF" stroke="${INK}" stroke-width="7" paint-order="stroke">1.9 million miles, by sleigh</text>`;
  return s;
}

/* 5: asleep in the school's lobby at 1 a.m.: a third of it was the day before the exam */
function sleep(){
  let s = lobby();
  s += `<ellipse cx="1150" cy="1000" rx="420" ry="30" fill="#000" opacity=".22"/>`;
  s += `<g class="tt-sleeper">${T(1010, 380, 2.1, { id: "t5", mood: "sleep", rot: -10 })}</g>`;
  /* the study table: the book he fell asleep on, the laptop's glow, an empty cup, highlighters, the typodont */
  s += `<rect x="740" y="752" width="820" height="34" rx="8" fill="#D9B98A" ${ink(6)}/><path d="M790 786 L770 1080 M1510 786 L1530 1080" ${ink(16)}/><path d="M790 786 L770 1080 M1510 786 L1530 1080" stroke="#8A6A4A" stroke-width="7"/>`;
  s += openBook(1200, 726, 360, "#3F8DB0");
  s += `<path d="M820 752 L840 650 H980 L960 752 Z" fill="#4A4F5C" ${ink(5)}/><path d="M846 660 H972 L956 742 H830 Z" fill="#A9D8FF" opacity=".6"/><path d="M800 752 H1000" ${ink(7)}/><ellipse cx="900" cy="700" rx="140" ry="90" fill="#A9D8FF" opacity=".12"/>`;
  s += `<g transform="rotate(84 1440 744)"><path d="M1420 704 H1460 L1456 756 H1424 Z" fill="#FFFDF6" ${ink(4)}/><rect x="1421" y="718" width="38" height="14" fill="#8A5A3A"/></g>`;
  s += `<rect x="1060" y="740" width="70" height="12" rx="5" fill="#FFE27A" ${ink(2.5)} transform="rotate(-8 1095 746)"/><rect x="1080" y="744" width="70" height="12" rx="5" fill="#F7A3BA" ${ink(2.5)} transform="rotate(6 1115 750)"/>`;
  s += typodont(1500, 752);
  s += `<g class="tt-zz">${[0, 1, 2].map((i) => `<text class="fr tt-z" x="${1150 + i * 52}" y="${470 - i * 62}" font-size="${60 + i * 18}" fill="${CREAM}" stroke="${INK}" stroke-width="7" paint-order="stroke" style="animation-delay:-${(i * .6).toFixed(1)}s">z</text>`).join("")}</g>`;
  /* the donut: a third */
  s += `<circle cx="300" cy="650" r="170" fill="#173A2D" ${ink(9)}/><circle cx="300" cy="650" r="108" fill="#1F4A3A" ${ink(6)}/><path class="tt-pie" d="" fill="none" stroke="${GOLD}" stroke-width="62"/>` +
    `<circle cx="300" cy="650" r="170" fill="none" ${ink(9)}/><circle cx="300" cy="650" r="108" fill="none" ${ink(6)}/>` +
    `<text class="fr tt-third" x="300" y="680" font-size="86" fill="${CREAM}" text-anchor="middle" opacity="0">⅓</text>`;
  s += stat(110, 232, "A third", "of it: the day before the exam", { size: 150, gap: 64, lsize: 44 });
  return s;
}

/* the panels' own motion that runs on a clock (compose.mjs sets every clock to the frame's time) */
export const PANEL_CSS = `
.tt-legs .tt-lf, .tt-legs .tt-lb { transform-box: fill-box; transform-origin: 50% 0; animation: ttGallop .34s ease-in-out infinite alternate; }
.tt-legs .tt-lb { animation-delay: -.17s; }
.tt-legs.b .tt-lf { animation-delay: -.1s; } .tt-legs.b .tt-lb { animation-delay: -.27s; }
@keyframes ttGallop { 0% { transform: rotate(-28deg); } 100% { transform: rotate(26deg); } }
.tt-aur { animation: ttAur 7s ease-in-out infinite; }
@keyframes ttAur { 0%, 100% { transform: translateX(0) skewX(0); } 50% { transform: translateX(-80px) skewX(5deg); } }
.tt-lglow { animation: rmBulb 1.1s ease-in-out infinite; }
`;
