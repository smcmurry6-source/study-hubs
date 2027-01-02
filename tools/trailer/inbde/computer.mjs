/* Timmy at his computer, seen from behind him: the other side of the same studio, for the INBDE Hub trailer's Crown Harbor (Sam, 2027-01-02:
   "let's have like Timmy be playing it on his computer ... and then it zooms in to take up the whole screen").

   Drawn in the house style like the rest (tools/figures/site/style.mjs), in a 1920 x 1080 frame. Two drawings with the game between them:
   back() (the wall, the desk, the monitor) and front() (him, in his chair). page.js lays the game's frames over the monitor's screen, which
   is exactly half a frame wide, so at a zoom of 2 a frame of the game fills the picture pixel for pixel.

   cm-him moves as one; cm-face is him turned to us, cm-away is the back of him (the same tooth, no face: page.js flips from one to the other as
   the chair turns); cm-cone (the speakers), cm-glow (the screen's light on the wall), and the bulbs as in party.mjs. */
import { INK, C, HI } from "../../figures/site/style.mjs";
import { timmy, wall, mug } from "../studio.mjs";
import { bulbs, bowed, scrap, ribbon, HAT, PARTY, horn } from "./party.mjs";

const ink = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const SCREEN = { x: 480, y: 130, w: 960, h: 540 };
const DARK = "#3B2E3A", GREY = "#5A4A5E", TEAL = "#2F8F8A", TEAL_DARK = "#1F6B68", TEAL_LIGHT = "#4BB0A8";

function monitor(){
  const { x, y, w, h } = SCREEN, b = 24; let s = `<radialGradient id="cmGlow"><stop offset="0" stop-color="#BFE9FF" stop-opacity=".9"/><stop offset=".6" stop-color="#8FB8FF" stop-opacity=".3"/><stop offset="1" stop-color="#8FB8FF" stop-opacity="0"/></radialGradient><ellipse class="cm-glow" cx="960" cy="${y + h / 2}" rx="900" ry="620" fill="url(#cmGlow)" opacity=".3" style="mix-blend-mode:screen"/>`;
  s += `<path d="M890 ${y + h + 20} h140 l16 72 h-172 Z" fill="${GREY}" ${ink(7)}/><path d="M1010 ${y + h + 26} h16 l14 62 h-22 Z" fill="${DARK}" opacity=".6"/><path d="M800 774 C800 756 846 746 960 746 C1074 746 1120 756 1120 774 C1120 790 1074 796 960 796 C846 796 800 790 800 774 Z" fill="${GREY}" ${ink(7)}/>`;
  s += `<rect x="${x - b}" y="${y - b}" width="${w + 2 * b}" height="${h + 2 * b + 14}" rx="24" fill="${DARK}" ${ink(8)}/><path d="M${x - b + 14} ${y - b + 60} V${y - b + 26} Q${x - b + 14} ${y - b + 12} ${x - b + 30} ${y - b + 12} H${x + 190}" ${HI} stroke-width="5" opacity=".7"/>`;
  s += `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="6" fill="#120B1C" ${ink(4)}/><circle cx="960" cy="${y + h + 19}" r="5" fill="#8FE3D9"/>`;
  /* notes stuck to its edge */
  s += `<g transform="rotate(5 1478 150)"><path d="M1440 112 h84 v76 l-14 12 h-70 Z" fill="${PARTY[1]}" ${ink(5)}/><path d="M1454 134 h54 M1454 150 h44 M1454 166 h30" fill="none" ${ink(4)} opacity=".55"/></g><g transform="rotate(-7 1480 250)"><path d="M1446 222 h72 v64 l-12 12 h-60 Z" fill="#8FE3D9" ${ink(5)}/><path d="M1462 258 l12 12 22 -26" fill="none" ${ink(6)}/></g>`;
  return s;
}
/* one of the two small speakers, its cone moved by page.js */
const speaker = (x) => `<path d="M${x - 62} 586 h124 v186 h-124 Z" fill="${GREY}" ${ink(7)}/><path d="M${x + 38} 590 h20 v178 h-20 Z" fill="${DARK}" opacity=".5"/><circle cx="${x}" cy="622" r="17" fill="${DARK}" ${ink(5)}/><circle cx="${x}" cy="622" r="6" fill="${C.metal}"/>` +
  `<g class="cm-cone" style="transform-box:fill-box;transform-origin:50% 50%"><circle cx="${x}" cy="704" r="45" fill="${DARK}" ${ink(6)}/><circle cx="${x}" cy="704" r="30" fill="${GREY}" ${ink(4)}/><circle cx="${x}" cy="704" r="12" fill="${DARK}" ${ink(4)}/></g><path d="M${x - 50} 600 v34" ${HI} stroke-width="5"/>`;
function desk(){
  let s = `<path d="M-300 752 H2220 V910 H-300 Z" fill="#DDAE7E" ${ink(7)}/><path d="M-300 900 H2220 V1400 H-300 Z" fill="${C.wood}" ${ink(7)}/><path d="M-300 906 H2220 V944 H-300 Z" fill="${C.woodShade}" opacity=".7"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${i * 250 - 60} ${774 + (i * 53) % 110} h${90 + (i * 37) % 60}" fill="none" stroke="${C.wood}" stroke-width="5" stroke-linecap="round" opacity=".8"/>`;
  /* the keyboard and the mouse */
  s += `<path d="M640 822 H1210 L1236 886 H614 Z" fill="${DARK}" ${ink(6)}/>`;
  for (let r = 0; r < 3; r++) for (let k = 0; k < 15 - r; k++) s += `<rect x="${(648 - r * 7 + k * (37.4 + r * 3.3)).toFixed(1)}" y="${830 + r * 17}" width="${30 + r * 2.6}" height="12" rx="4" fill="${(r * 5 + k * 3) % 11 === 0 ? PARTY[(r + k) % 6] : GREY}" stroke="${INK}" stroke-width="2"/>`;
  s += `<path d="M1290 838 C1290 812 1346 812 1346 838 V866 C1346 896 1290 896 1290 866 Z" fill="${C.enamel}" ${ink(6)}/><path d="M1318 818 V846" fill="none" ${ink(4)}/>`;
  /* the night before */
  for (let i = 0; i < 34; i++) { const x = ((i * 0.618) % 1) * 1900, y = 766 + ((i * 0.381) % 1) * 120; if (!(x > 600 && x < 1360)) s += scrap(x, y, i, .9 + (i % 4) * .12); }
  s += `<g transform="translate(330 822) rotate(-64) scale(1.9)">${HAT}</g><g transform="translate(1640 866) rotate(14) scale(2.2)">${horn(0.05, INK, PARTY)}</g>`;
  return s;
}
export function back(){
  return `<g transform="translate(0 30)">${wall()}</g>` + `<g transform="translate(0 74)">${bulbs(false)}</g>` + ribbon(330, 92, 238, PARTY[2], "#36A79C") + ribbon(1600, 96, 306, PARTY[0], "#D8486A") + ribbon(1640, 92, 170, PARTY[3], "#6A3FD0") +
    monitor() + desk() + speaker(352) + speaker(1568) + `<g transform="translate(-84 172)">${mug()}</g>` + `<rect class="cm-dark" x="-300" y="-400" width="2520" height="1900" fill="#150c28" opacity="0" style="mix-blend-mode:multiply"/>`;
}

/* ---------- him, in his own frame (0 -30 200 262) ---------- */
const chairBack = `<path d="M36 236 C30 190 26 140 34 112 C40 96 62 92 100 92 C138 92 160 96 166 112 C174 140 170 190 164 236 Z" fill="${TEAL}" ${ink(4)}/><path d="M146 98 C160 101 164 106 166 112 C174 140 170 190 164 236 H148 C156 190 158 140 146 98 Z" fill="${TEAL_DARK}"/>`;
const arms = `<path d="M8 176 C4 168 10 160 20 160 H36 V178 H16 Z M192 176 C196 168 190 160 180 160 H164 V178 H184 Z" fill="${DARK}" ${ink(4)}/><path d="M22 178 V232 M178 178 V232" fill="none" ${ink(9)}/><path d="M22 178 V232 M178 178 V232" fill="none" stroke="${C.metal}" stroke-width="4" stroke-linecap="round"/>`;
/* the back of him: the live drawing with its face taken out. His headphones go over the top the same either way round */
function away(){
  const s = timmy("d"), a = s.indexOf('<g class="shpet-face">'), b = s.indexOf('<path d="M12 202');
  if (a < 0 || b < a) throw new Error("computer.mjs: widget/pet.js draws Timmy differently now");
  const faceless = s.slice(0, a) + "</g>" + s.slice(b).replace(/<g class="shpet-sparkles"[\s\S]*?<\/g>/, "");
  return faceless;
}
export function front(){
  return `<g class="cm-him"><g class="cm-turn">` +
    `<g class="cm-face">${chairBack}${bowed("c")}${arms}<path class="cm-sweat" d="M150 52 c-7 11 -9 16 -4 20 c5 4 11 0 10 -6 c-1 -5 -4 -9 -6 -14 Z" fill="#9ADCF7" ${ink(3)}/></g>` +
    `<g class="cm-away">${away()}<path d="M30 236 C24 200 22 166 30 142 C36 128 60 124 100 124 C140 124 164 128 170 142 C178 166 176 200 170 236 Z" fill="${TEAL}" ${ink(4)}/><path d="M150 129 C164 132 168 136 170 142 C178 166 176 200 170 236 H152 C160 200 162 160 150 129 Z" fill="${TEAL_DARK}"/><path d="M44 148 C64 142 130 142 146 147 M42 196 C70 190 130 190 152 195" fill="none" stroke="${TEAL_DARK}" stroke-width="3.4" stroke-linecap="round"/><path d="M40 146 C38 158 37 170 38 184" ${HI} stroke-width="3.4"/>${arms}</g>` +
    `</g></g>`;
}
