/* The studio the morning after New Year's Eve, for the INBDE Hub trailer: Sam's opening (2027-01-01), "timmy asleep in his chair with new
   years decorations".

   party() is ../studio.mjs's drawing with the party added to it and Timmy's parts made movable; nothing in studio.mjs changes. It is
   drawn in the same house style (one ink, flat fills, a darker shade away from the light: tools/figures/site/style.mjs), and the party
   is the one Timmy's place has (tools/figures/site/packs/newyear.mjs): confetti, lights, the clock and the sparkly bow tie. Sugar and
   drinks never.

   What moves carries a class, and picture.mjs moves it from the time alone: pt-lean (he and his chair, when he slumps), pt-phones
   (his headphones, crooked until he fixes them), pt-open and pt-shut (his eyes), pt-horn (drawn by horn() each frame), pt-hat, pt-fell
   (the horn once it has dropped), pt-hand2 (the clock's second hand, stuck), pt-sway (what hangs), pt-cannon. */
import { INK, C, HI } from "../../figures/site/style.mjs";
import { HEADPHONES } from "../../figures/site/spots.mjs";
import { studio, timmy } from "../studio.mjs";

const ink = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const PARTY = ["#FF6B8B", "#FFD95A", "#5FD0C5", "#8A5CF0", "#5B9BEF", "#FF9F4A"];
const rnd = (i, j) => { const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); };

/* a scrap of paper: a square, a strip or a dot */
const scrap = (x, y, i, s = 1) => {
  const c = PARTY[i % PARTY.length], r = (rnd(i, 3) * 180).toFixed(0), k = i % 3;
  const d = k === 0 ? `<rect x="-7" y="-5" width="14" height="10" rx="2"/>` : k === 1 ? `<rect x="-10" y="-3" width="20" height="6" rx="2"/>` : `<ellipse rx="6.5" ry="5"/>`;
  return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r}) scale(${s})" fill="${c}" ${ink(2.5)}>${d}</g>`;
};
/* a curl of ribbon hanging from a point: a wavy band, its back side darker */
function ribbon(x, y, len, c, dark, amp = 16){
  let front = `M${x} ${y}`; const n = Math.round(len / 34);
  for (let i = 0; i < n; i++) front += ` q${i % 2 ? -amp : amp} 17 0 34`;
  return `<path d="${front}" fill="none" ${ink(15)}/><path d="${front}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><path d="${front}" fill="none" stroke="${dark}" stroke-width="9" stroke-linecap="butt" stroke-dasharray="15 23" stroke-dashoffset="-10"/>`;
}

/* ---------- letters, in strokes (the house style has no <text>), in a 26 x 34 box ---------- */
const GLYPH = { H: "M3 1 V33 M23 1 V33 M3 17 H23", A: "M1 33 L13 1 L25 33 M6 22 H20", P: "M4 33 V1 H14 C26 1 26 18 14 18 H4", Y: "M2 1 L13 16 L24 1 M13 16 V33", N: "M3 33 V1 L23 33 V1", E: "M22 1 H4 V33 H22 M4 17 H18", W: "M1 1 L7 33 L13 9 L19 33 L25 1", R: "M4 33 V1 H14 C26 1 26 17 14 17 H4 M13 17 L23 33" };
/* HAPPY NEW YEAR on a string of pennants: two nails up, the last word fallen off its nail and hanging */
function banner(){
  const words = ["HAPPY", "NEW"], P = [[92, 26], [330, 74], [612, 12]];
  const at = (k) => { const a = (1 - k) * (1 - k), b = 2 * k * (1 - k), c = k * k; return [a * P[0][0] + b * P[1][0] + c * P[2][0], a * P[0][1] + b * (P[1][1] + 34) + c * P[2][1]]; };
  const flag = (x, y, r, ch, i) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})"><path d="M-26 0 H26 L24 46 L0 62 L-24 46 Z" fill="${PARTY[i % PARTY.length]}" ${ink(5)}/><path d="${GLYPH[ch]}" transform="translate(-11.5 9) scale(.88)" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  let s = `<path d="M${P[0]} Q${P[1][0]} ${P[1][1] + 34} ${P[2]}" fill="none" ${ink(5)}/>`, i = 0;
  const slots = words[0].length + words[1].length + 1;
  words.forEach((w, wi) => { for (const ch of w) { const k = .055 + (i + wi) * (.9 / (slots - .6)), [x, y] = at(k), [x2, y2] = at(k + .01); s += flag(x, y, Math.atan2(y2 - y, x2 - x) * 57.3, ch, i++); } });
  s += `<g class="pt-sway" style="transform-box:view-box;transform-origin:612px 12px"><path d="M612 12 C660 60 672 170 664 320" fill="none" ${ink(5)}/>`;
  [..."YEAR"].forEach((ch, j) => { const y = 84 + j * 57, x = 612 + [41, 51, 54, 53][j]; s += flag(x, y, 84 + [-10, 3, 6, 8][j], ch, i++); });
  s += "</g>";
  for (const [x, y] of [P[0], P[2]]) s += `<circle cx="${x}" cy="${y}" r="8" fill="${C.gold}" ${ink(4)}/>`;
  return s;
}
/* the party's clock, stuck at midnight */
function clock(){
  const x = 1306, y = 236, r = 76; let s = `<ellipse cx="${x + 8}" cy="${y + 10}" rx="${r + 12}" ry="${r + 12}" fill="${INK}" opacity=".18"/>`;
  s += `<circle cx="${x}" cy="${y}" r="${r + 12}" fill="${C.gold}" ${ink(6)}/><path d="M${x + 52} ${y - 70} A${r + 11} ${r + 11} 0 0 1 ${x + 10} ${y + 87}" fill="none" stroke="${C.goldShade}" stroke-width="11"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.enamel}" ${ink(5)}/>`;
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, big = i % 3 === 0; s += `<path d="M${(x + Math.sin(a) * (r - 11)).toFixed(1)} ${(y - Math.cos(a) * (r - 11)).toFixed(1)} L${(x + Math.sin(a) * (r - (big ? 25 : 18))).toFixed(1)} ${(y - Math.cos(a) * (r - (big ? 25 : 18))).toFixed(1)}" fill="none" ${ink(big ? 7 : 4)}/>`; }
  s += `<path d="M${x} ${y} V${y - 36}" fill="none" ${ink(11)}/><path d="M${x} ${y} V${y - 54}" fill="none" ${ink(7)}/>`;
  s += `<g class="pt-hand2" style="transform-box:view-box;transform-origin:${x}px ${y}px"><path d="M${x} ${y + 20} V${y - 58}" fill="none" stroke="${C.red}" stroke-width="5" stroke-linecap="round"/></g><circle cx="${x}" cy="${y}" r="8" fill="${C.red}" ${ink(4)}/>`;
  s += `<path d="M${x - 54} ${y - 20} A58 58 0 0 1 ${x - 20} ${y - 54}" ${HI} stroke-width="7"/>`;
  /* a streamer thrown over it */
  return s + ribbon(x + 50, y - 66, 204, PARTY[0], "#D8486A", 14) + ribbon(x - 66, y - 46, 136, PARTY[2], "#36A79C", 14);
}
/* three balloons on strings, tied to the shelf; one has come down */
function balloons(){
  const b = (x, y, r, c, d) => `<path d="M${x} ${y + r * 1.18} l-8 13 h16 Z" fill="${c}" ${ink(5)}/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.18}" fill="${c}" ${ink(6)}/><path d="M${x + r * .46} ${y - r * .84} C${x + r * 1.06} ${y - r * .2} ${x + r * .86} ${y + r * .8} ${x + r * .1} ${y + r * 1.14} C${x + r * .56} ${y + r * .5} ${x + r * .7} ${y - r * .2} ${x + r * .46} ${y - r * .84} Z" fill="${d}"/><path d="M${x - r * .5} ${y - r * .5} C${x - r * .44} ${y - r * .76} ${x - r * .24} ${y - r * .86} ${x - r * .08} ${y - r * .9}" ${HI} stroke-width="8"/>`;
  return `<g class="pt-sway" style="transform-box:view-box;transform-origin:1800px 560px"><path d="M1764 250 C1772 360 1790 440 1800 560 M1846 190 C1836 330 1812 440 1800 560 M1852 352 C1850 430 1822 500 1800 560" fill="none" ${ink(4)}/>` +
    b(1846, 124, 58, PARTY[1], "#E0B62E") + b(1762, 192, 54, PARTY[0], "#D8486A") + b(1856, 298, 50, PARTY[4], "#3E78C7") + "</g>" +
    `<circle cx="1800" cy="560" r="8" fill="${C.gold}" ${ink(4)}/>`;
}
/* his chair: a tall padded back with two ears */
function chair(){
  const c = "#2F8F8A", d = "#1F6B68", l = "#4BB0A8"; let s = `<ellipse cx="1000" cy="520" rx="320" ry="290" fill="${INK}" opacity=".2"/>`;
  s += `<path d="M700 800 C676 700 672 520 686 400 C694 312 748 262 830 254 C910 246 1010 246 1090 254 C1172 262 1226 312 1234 400 C1248 520 1244 700 1220 800 Z" fill="${c}" ${ink(8)}/>`;
  s += `<path d="M1138 262 C1196 284 1228 330 1234 400 C1248 520 1244 700 1220 800 H1150 C1188 660 1196 440 1138 262 Z" fill="${d}"/>`;
  s += `<path d="M686 430 C640 446 634 520 648 640 C654 700 668 760 684 800 H716 C696 700 682 560 686 430 Z M1234 430 C1280 446 1286 520 1272 640 C1266 700 1252 760 1236 800 H1204 C1224 700 1238 560 1234 430 Z" fill="${l}" ${ink(7)}/>`;
  for (const [x, y] of [[790, 336], [960, 312], [1130, 336], [736, 500], [1184, 500]]) s += `<circle cx="${x}" cy="${y}" r="9" fill="${d}" ${ink(4)}/><path d="M${x - 24} ${y - 10} L${x - 12} ${y - 4} M${x + 24} ${y - 10} L${x + 12} ${y - 4} M${x} ${y + 26} V${y + 13}" fill="none" stroke="${d}" stroke-width="5" stroke-linecap="round"/>`;
  return s + `<path d="M716 420 C718 340 758 294 824 282" ${HI} stroke-width="8"/>`;
}

/* ---------- on Timmy, in his own frame ---------- */
const O3 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
const dots = (list, fill, r) => list.map((q) => `<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="${fill}"/>`).join("");
/* the shop's sparkly bow tie (packs/newyear.mjs), worn a little askew */
const BOW = `<g transform="rotate(-5 100 134)"><path d="M97 134 L66 119 Q60 134 66 149 Z M103 134 L134 119 Q140 134 134 149 Z" fill="#8A5CF0" ${O3}/><path d="M70 127 L90 134 L70 142 M130 127 L110 134 L130 142" fill="none" stroke="#6A3FD0" stroke-width="2"/>` +
  dots([[72, 124], [80, 131], [74, 138], [86, 137], [70, 145], [128, 124], [120, 131], [126, 138], [114, 137], [130, 145]], "#fff", 1.4) + dots([[77, 135], [68, 131], [84, 127], [123, 135], [132, 131], [116, 127]], "#FFE27A", 1.6) +
  `<path d="M92 126 Q100 123 108 126 L108 142 Q100 145 92 142 Z" fill="#A983FF" ${O3}/>` + dots([[97, 131], [103, 137]], "#fff", 1.4) + "</g>";
const SHUT = `<g class="pt-shut" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"><path d="M71 85 Q80 93 89 85 M111 85 Q120 93 129 85"/></g>`;
/* a party hat, its brim's middle at 0,0 */
export const HAT = `<path d="M-31 2 L-3 -74 Q0 -79 3 -74 L31 2 Q0 13 -31 2 Z" fill="${PARTY[0]}" ${O3}/><path d="M9 -58 L31 2 Q20 7 8 8 C14 -12 14 -36 9 -58 Z" fill="#D8486A"/>` +
  `<path d="M-23 -20 Q0 -10 23 -20 L27.5 -8 Q0 4 -27.5 -8 Z M-12.5 -48 Q0 -42 12.5 -48 L17 -36 Q0 -28 -17 -36 Z" fill="${PARTY[1]}" stroke="${INK}" stroke-width="2"/><path d="M-31 2 Q0 13 31 2" fill="none" ${O3}/>` +
  `<path d="M0 -94 L4 -83 L15 -86 L8 -77 L15 -68 L4 -71 L0 -61 L-4 -71 L-15 -68 L-8 -77 L-15 -86 L-4 -83 Z" fill="${PARTY[2]}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-17 -14 L-8 -44" ${HI} stroke-width="3"/>`;

/* A party horn with its mouthpiece at 0,0, pointing right, unrolled by k (0 a tight curl, 1 straight out), in his frame's units.
   Runs in the page too: it uses nothing from this file but its arguments. */
export function horn(k, INK, cols){
  var L = 8 + 74 * k, r = 11.5 * Math.sqrt(1 - 0.86 * k), x0 = 15, x = x0 + L, f = function(n){ return n.toFixed(1); }, w = 9, i, s = "";
  s += '<path d="M' + x0 + " " + (-w / 2) + " H" + f(x) + " V" + (w / 2) + " H" + x0 + ' Z" fill="' + cols[1] + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  for (i = 0; i < 9; i++) { var a = x0 + 4 + i * 10; if (a + 4 < x) s += '<path d="M' + f(a) + " " + (-w / 2 + 1.2) + " L" + f(Math.min(a + 4, x - 1)) + " " + (w / 2 - 1.2) + '" stroke="' + cols[0] + '" stroke-width="3.4"/>'; }
  /* the part still rolled up */
  s += '<circle cx="' + f(x) + '" cy="' + f(w / 2 - r) + '" r="' + f(r) + '" fill="' + cols[0] + '" stroke="' + INK + '" stroke-width="2.6"/>';
  if (r > 5) s += '<path d="M' + f(x + r * .55) + " " + f(w / 2 - r) + " a" + f(r * .55) + " " + f(r * .55) + " 0 1 0 " + f(-r * .55) + " " + f(r * .55) + '" fill="none" stroke="' + cols[1] + '" stroke-width="2.4" stroke-linecap="round"/>';
  s += '<path d="M-3 -3.6 L' + x0 + " -5.4 V5.4 L-3 3.6 Z" + '" fill="' + cols[2] + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  return s;
}

/* ---------- on the desk ---------- */
function desk(){
  let s = "";
  for (let i = 0; i < 74; i++) { const x = rnd(i, 1) * 1960 - 20, y = 728 + rnd(i, 2) * 58; if (!(x > 150 && x < 620)) s += scrap(x, y, i, .8 + rnd(i, 5) * .5); }
  for (let i = 0; i < 9; i++) s += scrap(210 + i * 41, 628 + rnd(i, 7) * 90, i + 3, .8);
  for (let i = 0; i < 7; i++) s += scrap(1384 + rnd(i, 9) * 350, 553, i + 1, .8);
  return s;
}
const MIC = ribbon(596, 322, 306, PARTY[0], "#D8486A") + ribbon(622, 330, 170, PARTY[1], "#D9AE22") + ribbon(570, 352, 238, PARTY[2], "#36A79C", 13);
/* the cannon that went unfired, by the mug: it points up and across the room */
function cannon(){
  const wheel = (cx, cy, r) => { let d = ""; for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4 + .3; d += `M${(cx - Math.cos(a) * r * .74).toFixed(1)} ${(cy - Math.sin(a) * r * .74).toFixed(1)} L${(cx + Math.cos(a) * r * .74).toFixed(1)} ${(cy + Math.sin(a) * r * .74).toFixed(1)}`; } return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.wood}" ${ink(6)}/><circle cx="${cx}" cy="${cy}" r="${r * .7}" fill="#F7E9CF" ${ink(4)}/><path d="${d}" fill="none" stroke="${C.woodShade}" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r * .24}" fill="${C.gold}" ${ink(4)}/>`; };
  return `<g class="pt-cannon" style="transform-box:view-box;transform-origin:1800px 744px"><path d="M1800 700 L1886 750 l-8 14 L1786 726 Z" fill="${C.wood}" ${ink(6)}/>` +
    `<g transform="translate(1790 690) rotate(38)"><path d="M62 -26 Q80 0 62 26 L-78 40 L-78 -40 Z" fill="#5B78E0" ${ink(7)}/><path d="M70 8 L-78 16 L-78 40 L62 26 Q68 18 70 8 Z" fill="#4059B8"/><path d="M36 -29 V29 M22 -30 V30" fill="none" stroke="${C.gold}" stroke-width="13"/><path d="M43 -28 V28 M15 -31 V31" fill="none" ${ink(4)}/><path d="M62 -26 Q80 0 62 26 L-78 40 L-78 -40 Z" fill="none" ${ink(7)}/><path d="M-50 -34 V34 M-64 -36 V36" fill="none" stroke="${C.gold}" stroke-width="12"/><ellipse cx="-78" cy="0" rx="15" ry="41" fill="${C.gold}" ${ink(6)}/><ellipse cx="-80" cy="0" rx="9" ry="30" fill="#2B2230"/>` +
    `<path d="M-20 -13 l5 9 10 1 -7 7 2 10 -10 -5 -9 5 2 -10 -7 -7 10 -1 Z" fill="#fff" ${ink(3)}/></g>` + wheel(1800, 742, 32) + "</g>";
}

/* -> inner markup for viewBox "0 0 1920 1080", as studio() gives it */
export function party(){
  let s = studio();
  const put = (from, to, what) => { if (s.split(from).length !== 2) throw new Error("party.mjs: studio.mjs draws the studio differently now (" + what + ")"); s = s.replace(from, () => to); };
  const wallEnds = `</g><g class="st-tim"`, tim = /<g class="st-tim" transform="([^"]+)">/.exec(s);
  if (!tim) throw new Error("party.mjs: st-tim is gone from studio.mjs");
  put(wallEnds, banner() + clock() + balloons() + `</g><g class="pt-lean" style="transform-box:view-box;transform-origin:960px 800px">${chair()}<g class="st-tim"`, "the wall");
  put(HEADPHONES, SHUT + BOW + `<g class="pt-phones" style="transform-box:view-box;transform-origin:100px 60px">${HEADPHONES}</g><g class="pt-horn"></g>`, "his headphones");
  put(`<g class="st-front">`, `</g><g class="st-front">`, "the desk");
  const before = s.length; s = s.replace(/(<g class="tm-dark"|<defs><radialGradient id="tmKeyFill">)/, (m) => `<g class="pt-on">${desk()}${MIC}${cannon()}</g><g class="pt-fell"></g><g class="pt-hat">${HAT}</g>` + m);
  if (s.length === before) throw new Error("party.mjs: studio.mjs lights the studio differently now");
  return s;
}
/* him by himself in the bow tie, for the end card */
export const bowed = (id) => timmy(id).replace(HEADPHONES, () => BOW + HEADPHONES);
