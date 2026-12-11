/* The cozy room: the fire, Timmy in his armchair with his cocoa, the window with snow past it, string lights, and the
   tree, whose ornaments are the video's doors (Sam: "The Christmas tree can be used to transition each scene zooming
   into ornaments"). Drawn in the site's ink style (tools/figures/site/style.mjs: one ink, flat fills, a darker flat
   shade away from the light, short white highlights), in a 1920 x 1080 world that runs past the frame on every side so
   the camera can move.

   The tree carries eleven hub ornaments, one per hub of the semester (facts.json, in exam order: they light up one by
   one), each in its hub's color with its medal emblem (widget/ranks.js's HUB_MEDAL, the one set that has all eleven),
   and three bigger ones the camera dives into: gold (the time), red (the nukes) and silver (the hall of fame).

   What moves carries a class (compose.mjs moves it from the timeline, or a CSS animation it sets to the frame's time):
   rm-flame, rm-glow, rm-snow, rm-bulb, rm-orn-<hub> (.on / .off), tm (Timmy), tm-arm-l, tm-arm-r, tm-mouth, rm-dim. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { INK, C } from "../figures/site/style.mjs";
import { timmy, mug, RED, RED_SHADE } from "./timmy.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const ink = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const HI = (w = 4, o = 0.55) => `stroke="#fff" stroke-width="${w}" stroke-linecap="round" fill="none" opacity="${o}"`;
const f = (n) => (+n).toFixed(1);
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

/* ---------- the hubs' medal emblems, from widget/ranks.js ---------- */
function medals(){
  const src = fs.readFileSync(path.join(root, "widget/ranks.js"), "utf8");
  const a = src.indexOf("var TOOTH = [["), b = src.indexOf("function hubMedal");
  const box = {};
  vm.runInContext(src.slice(a, b) + "; this.HUB_MEDAL = HUB_MEDAL;", vm.createContext(box));
  return box.HUB_MEDAL;
}
export const HUB_MEDAL = medals();
/* the ornaments' colors: the hub's tint where the site art has one, its medal ribbon otherwise, nudged brighter for glass */
export const HUB_COLOR = {
  "hepatobiliary": "#C0662F", "msk-exam3": "#7A66B8", "pcd-exam3": "#2B95A3", "msk-exam4": "#D0563F",
  "heme-endo-exam1": "#E0609A", "pcd-implants-exam1": "#3F8DB0", "heme-endo-exam2": "#C9403C", "occlusion": "#3A5BC8",
  "perio": "#C8508A", "heme-endo-exam3": "#B8343F", "review-of-systems": "#8358C8"
};
export const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k)); return "#" + c.map((v) => Math.min(255, v).toString(16).padStart(2, "0")).join(""); };
export function emblem(hub, cx, cy, s, back){
  const g = (HUB_MEDAL[hub] || HUB_MEDAL["perio"]).g;
  const t = `transform="translate(${f(cx)} ${f(cy)}) scale(${s}) translate(-12 -12)"`;
  let b = "", fr = "", ln = "";
  g.forEach((p) => {
    if (p[0] === "f") { b += `<path d="${p[1]}" fill="${back}" stroke="${back}" stroke-width="2.6" stroke-linejoin="round"/>`; fr += `<path d="${p[1]}" fill="#fff"/>`; }
    else if (p[0] === "s") { b += `<path d="${p[1]}" fill="none" stroke="${back}" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>`; fr += `<path d="${p[1]}" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`; }
    else ln += `<path d="${p[1]}" fill="none" stroke="${back}" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>`;
  });
  return `<g ${t}>${b}${fr}${ln}</g>`;
}

/* ---------- the layout (world coordinates) ---------- */
export const TREE = { x: 1570, base: 950 };
export const STAR = { x: 1570, y: 66, r: 30 };
export const TIERS = [[560, 930, 285], [420, 765, 238], [290, 605, 192], [180, 452, 142], [88, 302, 92]];   // [top, bottom, half width]
export const HUB_ORN = [
  ["hepatobiliary", 1388, 868], ["msk-exam3", 1556, 884], ["pcd-exam3", 1742, 858], ["msk-exam4", 1424, 742],
  ["heme-endo-exam1", 1596, 712], ["pcd-implants-exam1", 1752, 690], ["heme-endo-exam2", 1428, 562], ["occlusion", 1668, 556],
  ["perio", 1522, 452], ["heme-endo-exam3", 1682, 432], ["review-of-systems", 1574, 262]
].map(([hub, x, y]) => ({ hub, x, y, r: 25 }));
export const SEC_ORN = {
  time: { x: 1490, y: 640, r: 38, c: "#E9B42F", c2: "#B8841A", band: "#FFF0B3" },
  nukes: { x: 1690, y: 792, r: 38, c: "#B22A33", c2: "#7C1820", band: "#F2C94C" },
  hall: { x: 1610, y: 384, r: 34, c: "#9FB3C8", c2: "#6E8297", band: "#FFFFFF" }
};
export const TIM = { x: 765, y: 458, s: 1.75 };          // Timmy in the chair: his frame's origin and scale
export const FIRE = { x: 356, y: 780 };

/* ---------- pieces ---------- */
function wall(){
  let s = `<rect x="-500" y="-400" width="2920" height="1340" fill="#4E2638"/>`;
  for (let x = -480; x < 2420; x += 64) s += `<rect x="${x}" y="-400" width="22" height="1340" fill="#57293F"/>`;
  for (let x = -448, r = 0; x < 2420; x += 64, r++) for (let y = -380 + (r % 2) * 40; y < 640; y += 80) s += `<path d="M${x} ${y - 7} L${x + 6} ${y} L${x} ${y + 7} L${x - 6} ${y} Z" fill="#6A3550" opacity=".55"/>`;
  /* the crown molding and the wainscot */
  s += `<path d="M-500 18 H2420 V40 H-500 Z" fill="#E9D9C2" ${ink(4)}/><path d="M-500 40 H2420 V50 H-500 Z" fill="#C9B49A"/>`;
  s += `<path d="M-500 640 H2420 V940 H-500 Z" fill="#6B3A2C" ${ink(5)}/><path d="M-500 640 H2420 V660 H-500 Z" fill="#874A36" ${ink(4)}/>`;
  for (let x = -480; x < 2400; x += 210) s += `<rect x="${x}" y="690" width="170" height="200" rx="8" fill="#5D3125" ${ink(3)}/><path d="M${x + 10} 700 H${x + 90}" ${HI(3, .25)}/>`;
  return s;
}
function windowBack(){
  const x = 770, y = 140, w = 380, h = 420;
  let s = `<rect x="${x - 26}" y="${y - 26}" width="${w + 52}" height="${h + 52}" rx="10" fill="#E9D9C2" ${ink(6)}/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#rmSky)" ${ink(4)}/>`;
  /* outside: stars, a moon, snowy roofs and pines in the dark, snow on the ground */
  let st = "";
  for (let i = 0; i < 26; i++) st += `<circle cx="${f(x + 12 + rnd() * (w - 24))}" cy="${f(y + 10 + rnd() * 200)}" r="${f(1 + rnd() * 1.8)}" fill="#fff" opacity="${f(.5 + rnd() * .5)}"/>`;
  s += `<g clip-path="url(#rmWin)">${st}` +
    `<circle cx="${x + 300}" cy="${y + 70}" r="34" fill="#FFF6D6" ${ink(3)}/><circle cx="${x + 316}" cy="${y + 60}" r="30" fill="#1C2550"/>` +
    `<path d="M${x - 10} ${y + 330} L${x + 40} ${y + 290} L${x + 90} ${y + 330} V${y + 430} H${x - 10} Z" fill="#2A2A55" ${ink(3)}/><path d="M${x - 10} ${y + 330} L${x + 40} ${y + 290} L${x + 90} ${y + 330} L${x + 80} ${y + 338} L${x + 40} ${y + 304} L${x} ${y + 338} Z" fill="#F4F7FF"/>` +
    `<rect x="${x + 22}" y="${y + 350}" width="22" height="26" fill="#FFD36B" ${ink(2.5)}/>` +
    `<path d="M${x + 250} ${y + 340} L${x + 300} ${y + 300} L${x + 360} ${y + 340} V${y + 430} H${x + 250} Z" fill="#26264E" ${ink(3)}/><path d="M${x + 250} ${y + 340} L${x + 300} ${y + 300} L${x + 360} ${y + 340} L${x + 350} ${y + 348} L${x + 300} ${y + 314} L${x + 260} ${y + 348} Z" fill="#F4F7FF"/>` +
    `<rect x="${x + 290}" y="${y + 360}" width="20" height="24" fill="#FFD36B" ${ink(2.5)}/>`;
  for (const [px, ph] of [[x + 130, 110], [x + 190, 140], [x + 222, 96]]) s += `<path d="M${px} ${y + 400 - ph} L${px + 34} ${y + 400} H${px - 34} Z" fill="#1F4A44" ${ink(3)}/><path d="M${px} ${y + 400 - ph} L${px + 12} ${y + 400 - ph * .62} L${px - 12} ${y + 400 - ph * .62} Z" fill="#F4F7FF"/>`;
  s += `<path d="M${x - 10} ${y + 392} C${x + 80} ${y + 380} ${x + 200} ${y + 398} ${x + w + 10} ${y + 384} V${y + h + 10} H${x - 10} Z" fill="#E8EEFA" ${ink(3)}/>`;
  /* the falling snow: each flake falls on its own CSS clock (compose.mjs sets them all to the frame's time) */
  let sn = "";
  for (let i = 0; i < 46; i++) {
    const fx = x + rnd() * w, r = 2 + rnd() * 3.4, d = 5 + rnd() * 5, dl = -rnd() * 10;
    sn += `<circle class="rm-snow" cx="${f(fx)}" cy="${y - 10}" r="${f(r)}" fill="#fff" style="animation-duration:${f(d)}s;animation-delay:${f(dl)}s"/>`;
  }
  s += sn + `</g>`;
  /* the frame's bars and the sill, then a garland across the top */
  s += `<path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h * .45} H${x + w}" fill="none" stroke="#E9D9C2" stroke-width="16"/><path d="M${x + w / 2 - 8} ${y} V${y + h} M${x + w / 2 + 8} ${y} V${y + h} M${x} ${y + h * .45 - 8} H${x + w} M${x} ${y + h * .45 + 8} H${x + w}" fill="none" ${ink(3)} opacity=".55"/>`;
  s += `<path d="M${x - 50} ${y + h + 24} H${x + w + 50} L${x + w + 40} ${y + h + 52} H${x - 40} Z" fill="#E9D9C2" ${ink(6)}/><path d="M${x - 44} ${y + h + 26} H${x + w + 44}" stroke="#F8F1E3" stroke-width="7" stroke-linecap="round"/>`;
  s += garland(x - 60, y - 34, x + w + 60, y - 34, 50, 7);
  /* curtains */
  for (const side of [-1, 1]) {
    const cx = side < 0 ? x - 40 : x + w + 40;
    const d = side < 0 ? `M${cx - 70} ${y - 50} H${cx + 50} C${cx + 30} ${y + 120} ${cx + 10} ${y + 220} ${cx + 30} ${y + 300} C${cx + 20} ${y + 380} ${cx + 30} ${y + 440} ${cx + 40} ${y + 500} H${cx - 70} Z`
      : `M${cx + 70} ${y - 50} H${cx - 50} C${cx - 30} ${y + 120} ${cx - 10} ${y + 220} ${cx - 30} ${y + 300} C${cx - 20} ${y + 380} ${cx - 30} ${y + 440} ${cx - 40} ${y + 500} H${cx + 70} Z`;
    s += `<path d="${d}" fill="#A8273A" ${ink(5)}/>`;
    s += `<path d="M${cx + side * -20} ${y - 40} C${cx + side * -14} ${y + 120} ${cx + side * -30} ${y + 300} ${cx + side * -12} ${y + 490}" stroke="#7E1A2B" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>`;
    s += `<path d="M${cx + side * -46} ${y - 30} C${cx + side * -40} ${y + 100} ${cx + side * -50} ${y + 260} ${cx + side * -40} ${y + 420}" ${HI(5, .3)}/>`;
    s += `<path d="M${cx - 34} ${y + 290} C${cx - 10} ${y + 306} ${cx + 10} ${y + 306} ${cx + 34} ${y + 290} L${cx + 30} ${y + 314} C${cx + 10} ${y + 326} ${cx - 10} ${y + 326} ${cx - 30} ${y + 314} Z" fill="${C.gold}" ${ink(4)}/>`;
  }
  /* a rod over it all */
  s += `<path d="M${x - 130} ${y - 52} H${x + w + 130}" ${ink(12)}/><path d="M${x - 130} ${y - 52} H${x + w + 130}" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>`;
  s += `<circle cx="${x - 134}" cy="${y - 52}" r="11" fill="${C.gold}" ${ink(4)}/><circle cx="${x + w + 134}" cy="${y - 52}" r="11" fill="${C.gold}" ${ink(4)}/>`;
  return s;
}
/* a pine garland from (x0,y0) to (x1,y1), sagging by `sag`, with red berries */
function garland(x0, y0, x1, y1, sag, n){
  let s = "";
  const pts = [];
  for (let i = 0; i <= 40; i++) { const k = i / 40; pts.push([x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + Math.sin(k * Math.PI * n) ** 2 * sag]); }
  const d = "M" + pts.map((p) => f(p[0]) + " " + f(p[1])).join(" L");
  s += `<path d="${d}" fill="none" ${ink(30)}/><path d="${d}" fill="none" stroke="#2E6E4A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<path d="${d}" fill="none" stroke="#3F8F5E" stroke-width="10" stroke-linecap="round" stroke-dasharray="6 14" opacity=".9"/>`;
  pts.forEach((p, i) => { if (i % 3 === 1) s += `<circle cx="${f(p[0] + (i % 2 ? 6 : -6))}" cy="${f(p[1] + 6)}" r="5.5" fill="${C.red}" ${ink(2.5)}/>`; });
  return s;
}
/* a string of bulbs from (x0,y0) to (x1,y1), sagging; each bulb glows and twinkles on its own CSS clock */
const BULB = ["#FF5A5F", "#FFD84A", "#5EC8FF", "#7CF0A0", "#FF9EDB", "#FFB547"];
function lights(x0, y0, x1, y1, sag, n, step, size = 1){
  let wire = "", bulbs = "", glow = "";
  const P = (k) => [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + Math.sin(k * Math.PI * n) ** 2 * sag];
  const pts = []; for (let i = 0; i <= 60; i++) pts.push(P(i / 60));
  wire = `<path d="M${pts.map((p) => f(p[0]) + " " + f(p[1])).join(" L")}" fill="none" stroke="#1E2A1E" stroke-width="${3 * size}"/>`;
  const L = Math.hypot(x1 - x0, y1 - y0), m = Math.round(L / step);
  for (let i = 1; i < m; i++) {
    const [bx, by] = P(i / m), c = BULB[(((i * 7 + Math.round(x0)) % BULB.length) + BULB.length) % BULB.length], dl = -(((i * 0.37 + x0 * 0.01) % 3) + 3) % 3;
    glow += `<circle class="rm-bulb" cx="${f(bx)}" cy="${f(by + 9 * size)}" r="${f(20 * size)}" fill="url(#rmGlow${BULB.indexOf(c)})" style="animation-delay:${f(dl)}s"/>`;
    bulbs += `<rect x="${f(bx - 3 * size)}" y="${f(by - 1)}" width="${f(6 * size)}" height="${f(6 * size)}" fill="#2A3A2A"/><ellipse cx="${f(bx)}" cy="${f(by + 10 * size)}" rx="${f(5.2 * size)}" ry="${f(7.5 * size)}" fill="${c}" stroke="${INK}" stroke-width="${f(2 * size)}"/>`;
  }
  return wire + `<g class="rm-glows">${glow}</g>` + bulbs;
}
function fireplace(){
  let s = "";
  /* the chimney breast and the stone surround */
  s += `<rect x="40" y="-400" width="630" height="1300" fill="#5C2A3C"/><path d="M40 -400 V900 M670 -400 V900" ${ink(5)}/>`;
  s += `<path d="M70 450 H640 V900 H70 Z" fill="#E3D2B8" ${ink(6)}/>`;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) {
    const x = 70 + c * 100 + (r % 2 ? 50 : 0) - 50, y = 460 + r * 50;
    if (x > 600) continue;
    s += `<rect x="${Math.max(74, x)}" y="${y}" width="${Math.min(96, 636 - Math.max(74, x))}" height="44" rx="6" fill="${(r * 3 + c) % 4 ? "#E9DAC2" : "#D9C6A8"}" stroke="#B8A588" stroke-width="2"/>`;
  }
  /* the firebox: an arched opening, the back bricks in the dark, the logs and andirons */
  const fb = "M200 900 V700 C200 610 260 590 355 590 C450 590 510 610 510 700 V900 Z";
  s += `<path d="${fb}" fill="#1A0D12" ${ink(7)}/>`;
  s += `<g clip-path="url(#rmFb)">`;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) s += `<rect x="${200 + c * 56 + (r % 2 ? 28 : 0) - 28}" y="${600 + r * 36}" width="52" height="32" rx="3" fill="#3A1A1A" opacity=".9"/>`;
  s += `<ellipse cx="355" cy="900" rx="200" ry="150" fill="url(#rmEmber)"/>`;
  s += `</g>`;
  /* the flames: five tongues, back to front, each flickering on its own clock */
  const fl = (cx, w, h, col, cls, dl) => `<path class="rm-flame ${cls}" style="animation-delay:${dl}s" d="M${cx - w} 860 C${cx - w * 1.1} ${860 - h * .45} ${cx - w * .35} ${860 - h * .55} ${cx - w * .1} ${860 - h} C${cx + w * .25} ${860 - h * .6} ${cx + w * 1.15} ${860 - h * .5} ${cx + w} 860 Z" fill="${col}" ${ink(4)}/>`;
  s += `<g class="rm-fire">` + fl(300, 60, 190, "#F2642E", "rm-fa", -0.3) + fl(410, 58, 170, "#F2642E", "rm-fb", -1.1) + fl(355, 80, 250, "#FF8A2E", "rm-fc", -0.7) +
    fl(320, 46, 150, "#FFC23D", "rm-fd", -0.2) + fl(392, 40, 130, "#FFC23D", "rm-fe", -1.4) + fl(356, 34, 110, "#FFF0A0", "rm-ff", -0.5) + `</g>`;
  /* logs */
  s += `<path d="M228 868 L470 838 L482 870 L240 900 Z" fill="#7A4A2A" ${ink(5)}/><ellipse cx="476" cy="854" rx="12" ry="17" fill="#C9935F" ${ink(4)} transform="rotate(-8 476 854)"/>`;
  s += `<path d="M250 846 L482 876 L470 904 L238 876 Z" fill="#8A5634" ${ink(5)}/><ellipse cx="244" cy="861" rx="12" ry="17" fill="#C9935F" ${ink(4)} transform="rotate(8 244 861)"/>`;
  s += `<path d="M300 886 C330 880 380 880 420 886" stroke="#FF8A2E" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
  /* hearth and mantel */
  s += `<path d="M110 900 H600 L620 930 H90 Z" fill="#C9B49A" ${ink(6)}/>`;
  s += `<path d="M40 410 H670 V452 H40 Z" fill="#7A4A30" ${ink(6)}/><path d="M40 444 H670 V452 H40 Z" fill="#5A341F"/><path d="M60 420 H340" ${HI(4, .35)}/>`;
  s += `<path d="M70 452 H640 V470 H70 Z" fill="#5A341F" ${ink(4)}/>`;
  /* on the mantel: two candles, a little clock, a potted poinsettia */
  for (const cx of [110, 600]) s += `<rect x="${cx - 13}" y="330" width="26" height="80" rx="5" fill="#FFF6E6" ${ink(4)}/><path d="M${cx} 328 v-10" ${ink(3)}/>` +
    `<path class="rm-candle" d="M${cx} 290 C${cx - 9} 304 ${cx - 7} 318 ${cx} 320 C${cx + 7} 318 ${cx + 9} 304 ${cx} 290 Z" fill="#FFD36B" ${ink(2.5)}/><circle class="rm-cglow" cx="${cx}" cy="306" r="44" fill="url(#rmGlow5)"/>`;
  s += `<g transform="translate(470 330)"><path d="M10 80 L0 30 H70 L60 80 Z" fill="#B5452E" ${ink(4)}/>` +
    `<path d="M35 30 C10 10 -6 -4 2 -14 C14 -4 26 6 35 30 C40 0 52 -14 66 -10 C62 6 50 20 35 30 C50 14 74 12 82 22 C68 30 52 32 35 30 C24 16 2 18 -10 26 C2 34 22 34 35 30 Z" fill="#D9383E" ${ink(3.5)}/>` +
    `<circle cx="35" cy="28" r="7" fill="${C.gold}" ${ink(3)}/></g>`;
  s += `<g transform="translate(250 344)"><rect x="0" y="0" width="80" height="66" rx="12" fill="#7A4A30" ${ink(4)}/><circle cx="40" cy="33" r="24" fill="#FFF6E6" ${ink(3.5)}/><path d="M40 33 V17 M40 33 L51 38" ${ink(3.5)}/></g>`;
  s += garland(30, 452, 680, 452, 34, 3);
  s += lights(40, 460, 670, 460, 34, 3, 44, 0.8);
  /* three stockings, no names */
  const sock = (x, body, cuff) => `<g transform="translate(${x} 468)"><path d="M0 0 H54 V96 C54 120 40 128 20 128 H-18 C-36 128 -40 104 -22 98 L0 90 Z" fill="${body}" ${ink(4.5)}/>` +
    `<path d="M36 6 V100 C36 112 30 118 20 120" stroke="${shade(body, .78)}" stroke-width="10" fill="none" stroke-linecap="round"/>` +
    `<rect x="-6" y="-6" width="66" height="30" rx="10" fill="${cuff}" ${ink(4.5)}/><path d="M6 4 H40" ${HI(4, .7)}/></g>`;
  s += sock(120, RED, "#FFFDF6") + sock(326, "#2F8F5B", "#FFFDF6") + sock(530, RED, "#FFFDF6");
  return s;
}
function floor(){
  let s = `<rect x="-500" y="930" width="2920" height="600" fill="#5A3426" ${ink(5)}/>`;
  for (let y = 960; y < 1500; y += 46) s += `<path d="M-500 ${y} H2420" stroke="#4A2A1F" stroke-width="3"/>`;
  for (let r = 0; r < 12; r++) for (let x = -500 + (r % 3) * 120; x < 2420; x += 360) s += `<path d="M${x} ${960 + r * 46} v46" stroke="#4A2A1F" stroke-width="3"/>`;
  s += `<ellipse cx="900" cy="1010" rx="560" ry="80" fill="#8E2433" ${ink(5)}/><ellipse cx="900" cy="1010" rx="500" ry="62" fill="none" stroke="#E9D9C2" stroke-width="7" stroke-dasharray="20 12"/><ellipse cx="900" cy="1010" rx="420" ry="46" fill="#A8303F"/>`;
  return s;
}
function chair(back){
  const G = "#2F6B52", GS = "#22523E", GL = "#3E8467";
  if (back) {
    let s = `<path d="M720 820 C700 640 700 500 760 440 C820 400 1060 400 1120 440 C1180 500 1180 640 1160 820 Z" fill="${G}" ${ink(6)}/>`;
    s += `<path d="M1060 430 C1110 440 1140 470 1150 520 C1160 600 1158 720 1150 820 H1100 C1110 700 1110 560 1060 430 Z" fill="${GS}"/>`;
    s += `<path d="M770 480 C800 450 860 440 920 438" ${HI(6, .3)}/>`;
    /* tufting buttons */
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s += `<circle cx="${800 + c * 92 + (r % 2) * 46}" cy="${500 + r * 80}" r="5" fill="${GS}" ${ink(2.5)}/>`;
    /* the seat, behind him */
    s += `<path d="M740 790 H1140 C1160 790 1166 830 1150 846 H730 C714 830 720 790 740 790 Z" fill="${GL}" ${ink(5)}/>`;
    return s;
  }
  /* the arms and the front, over him */
  let s = `<path d="M690 700 C690 670 720 660 760 662 C800 664 812 690 806 720 L800 880 H700 Z" fill="${G}" ${ink(6)}/><path d="M700 680 C716 668 740 666 760 668" ${HI(5, .35)}/>`;
  s += `<path d="M1190 700 C1190 670 1160 660 1120 662 C1080 664 1068 690 1074 720 L1080 880 H1180 Z" fill="${G}" ${ink(6)}/><path d="M1150 672 C1170 678 1184 690 1188 706 L1180 880 H1158 Z" fill="${GS}"/>`;
  s += `<path d="M700 846 H1180 V920 H700 Z" fill="${G}" ${ink(6)}/><path d="M700 896 H1180 V920 H700 Z" fill="${GS}"/>`;
  s += `<path d="M712 920 l-6 30 h22 l4 -30 Z M1150 920 l4 30 h22 l-6 -30 Z" fill="#5A341F" ${ink(4)}/>`;
  /* a knitted throw over the left arm (his cocoa is on the right) */
  s += `<g transform="translate(1880 0) scale(-1 1)"><path d="M1080 660 C1120 650 1170 656 1196 680 L1206 790 C1180 800 1150 796 1130 784 L1112 720 C1100 700 1088 684 1080 660 Z" fill="#E9D9C2" ${ink(5)}/>` +
    `<path d="M1092 676 C1130 670 1166 674 1192 694 M1112 720 C1140 718 1170 722 1202 740 M1124 758 C1150 760 1176 764 1204 772" stroke="${RED}" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    `<path d="M1134 786 l-2 14 M1150 790 l-1 14 M1166 792 l0 14 M1182 792 l1 14 M1198 790 l2 13" ${ink(3)}/></g>`;
  return s;
}
/* a glass ornament: ball, shade, highlights, a cap and a hook; `inner` goes in the ball (the emblem) */
export function bauble(x, y, r, c, c2, inner = "", band = null){
  let s = `<path d="M${x} ${y - r - 6} V${y - r - 26}" stroke="#C9A64A" stroke-width="2.5"/>`;
  s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${ink(Math.max(3, r * .12))}/>`;
  s += `<path d="M${f(x + r * .2)} ${f(y - r * .96)} A${r} ${r} 0 0 1 ${f(x + r * .3)} ${f(y + r * .95)} A${f(r * 1.1)} ${f(r * 1.1)} 0 0 0 ${f(x + r * .2)} ${f(y - r * .96)} Z" fill="${c2}" opacity=".85"/>`;
  if (band) s += `<path d="M${f(x - r * .97)} ${f(y + r * .18)} C${f(x - r * .3)} ${f(y + r * .42)} ${f(x + r * .3)} ${f(y + r * .42)} ${f(x + r * .97)} ${f(y + r * .18)}" stroke="${band}" stroke-width="${f(r * .16)}" fill="none" stroke-linecap="round"/>` +
    `<path d="M${f(x - r * .97)} ${f(y - r * .22)} C${f(x - r * .3)} ${f(y + r * .02)} ${f(x + r * .3)} ${f(y + r * .02)} ${f(x + r * .97)} ${f(y - r * .22)}" stroke="${band}" stroke-width="${f(r * .06)}" fill="none" stroke-linecap="round" opacity=".8"/>`;
  s += inner;
  s += `<path d="M${f(x - r * .62)} ${f(y - r * .2)} A${f(r * .7)} ${f(r * .7)} 0 0 1 ${f(x - r * .12)} ${f(y - r * .68)}" stroke="#fff" stroke-width="${f(Math.max(2, r * .14))}" stroke-linecap="round" fill="none" opacity=".75"/>`;
  s += `<circle cx="${f(x - r * .55)}" cy="${f(y + r * .05)}" r="${f(r * .07)}" fill="#fff" opacity=".8"/>`;
  s += `<rect x="${f(x - r * .32)}" y="${f(y - r - 8)}" width="${f(r * .64)}" height="10" rx="3" fill="${C.gold}" ${ink(2.5)}/><path d="M${x} ${y - r - 8} C${x - 6} ${y - r - 20} ${x + 6} ${y - r - 20} ${x} ${y - r - 8}" fill="none" stroke="#C9A64A" stroke-width="2.5"/>`;
  return s;
}
function tierPath(top, bot, w){
  const x = TREE.x, n = Math.max(5, Math.round(w / 34)), step = (w * 2) / n;
  let d = `M${x} ${top} C${x - w * .3} ${top + (bot - top) * .4} ${x - w * .7} ${bot - (bot - top) * .25} ${x - w} ${bot - 8}`;
  for (let i = 0; i < n; i++) { const a = x - w + i * step; d += ` Q${f(a + step / 2)} ${f(bot + 22)} ${f(a + step)} ${bot - 8}`; }
  d += ` C${x + w * .7} ${bot - (bot - top) * .25} ${x + w * .3} ${top + (bot - top) * .4} ${x} ${top} Z`;
  return d;
}
function tree(){
  const x = TREE.x;
  let s = "";
  /* the skirt, the trunk */
  s += `<path d="M${x - 40} 900 H${x + 40} V960 H${x - 40} Z" fill="#6B3A22" ${ink(5)}/>`;
  s += `<ellipse cx="${x}" cy="968" rx="250" ry="34" fill="#A8273A" ${ink(5)}/><ellipse cx="${x}" cy="962" rx="210" ry="22" fill="#C23A4C"/>`;
  s += `<path d="M${x - 250} 968 C${x - 200} 990 ${x + 200} 990 ${x + 250} 968" stroke="#fff" stroke-width="10" fill="none" stroke-dasharray="2 18" stroke-linecap="round"/>`;
  /* the tiers, bottom first, so each sits over the one below; the side away from the fire in shade */
  for (const [top, bot, w] of TIERS) {
    const d = tierPath(top, bot, w);
    s += `<path d="${d}" fill="#2E7D4A" ${ink(6)}/>`;
    s += `<path d="M${x + w * .1} ${top + (bot - top) * .25} C${x + w * .35} ${top + (bot - top) * .55} ${x + w * .7} ${bot - (bot - top) * .22} ${x + w * .96} ${bot - 10} Q${x + w * .7} ${bot + 14} ${x + w * .4} ${bot - 8} C${x + w * .3} ${bot - (bot - top) * .3} ${x + w * .2} ${top + (bot - top) * .5} ${x + w * .1} ${top + (bot - top) * .25} Z" fill="#225E39" opacity=".9"/>`;
    for (let i = 0; i < 7; i++) { const k = (i + .5) / 7, yy = top + (bot - top) * (.35 + .6 * k), ww = w * (.35 + .6 * k) * (rnd() * .7); s += `<path d="M${f(x - ww)} ${f(yy)} q14 -10 28 -2" stroke="#3E9A60" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>`; }
    s += `<path d="M${f(x - w * .2)} ${f(top + (bot - top) * .35)} C${f(x - w * .4)} ${f(top + (bot - top) * .6)} ${f(x - w * .6)} ${f(bot - (bot - top) * .2)} ${f(x - w * .78)} ${f(bot - 18)}" ${HI(5, .35)}/>`;
  }
  /* gold tinsel swags */
  for (const [top, bot, w] of TIERS.slice(0, 4)) {
    const y0 = top + (bot - top) * .62, y1 = top + (bot - top) * .45, hw = w * .62;
    const d = `M${f(x - hw)} ${f(y0)} C${f(x - hw * .3)} ${f(y0 + 60)} ${f(x + hw * .3)} ${f(y1 + 60)} ${f(x + hw * .9)} ${f(y1)}`;
    s += `<path d="${d}" fill="none" ${ink(12)}/><path d="${d}" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFF0B3" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  }
  /* lights, one string per tier */
  for (const [top, bot, w] of TIERS) {
    const y0 = top + (bot - top) * .82, y1 = top + (bot - top) * .7;
    s += lights(x - w * .86, y0, x + w * .86, y1, 26, 1, 46, 0.85);
  }
  /* presents underneath */
  const box = (bx, by, bw, bh, c, rib) => `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="4" fill="${c}" ${ink(5)}/><rect x="${bx + bw * .68}" y="${by}" width="${bw * .32}" height="${bh}" fill="${shade(c, .8)}" opacity=".7"/>` +
    `<path d="M${bx + bw / 2} ${by} V${by + bh} M${bx} ${by + bh * .4} H${bx + bw}" stroke="${rib}" stroke-width="10"/><path d="M${bx + bw / 2} ${by} C${bx + bw / 2 - 30} ${by - 30} ${bx + bw / 2 - 40} ${by + 4} ${bx + bw / 2} ${by} C${bx + bw / 2 + 30} ${by - 30} ${bx + bw / 2 + 40} ${by + 4} ${bx + bw / 2} ${by} Z" fill="${rib}" ${ink(3.5)}/>`;
  s += box(1330, 880, 120, 90, "#3A6FD0", C.gold) + box(1700, 870, 140, 100, "#E9D9C2", RED) + box(1450, 910, 100, 70, RED, "#FFFDF6") + box(1580, 920, 110, 62, "#2F8F5B", C.gold) + box(1800, 930, 80, 52, "#8358C8", "#FFFDF6");
  return s;
}
function ornaments(){
  let s = "";
  for (const o of HUB_ORN) {
    const c = HUB_COLOR[o.hub];
    s += `<g class="rm-orn" data-hub="${o.hub}">` +
      `<circle class="rm-orn-halo" cx="${o.x}" cy="${o.y}" r="${o.r * 3}" fill="url(#rmHalo)" opacity="0"/>` +
      `<g class="rm-orn-off">${bauble(o.x, o.y, o.r, "#3B4A5E", "#28344A")}</g>` +
      `<g class="rm-orn-on" opacity="0">${bauble(o.x, o.y, o.r, c, shade(c, .72), emblem(o.hub, o.x - 1, o.y + 1, o.r * .062, shade(c, .5)))}</g></g>`;
  }
  for (const [id, o] of Object.entries(SEC_ORN)) s += `<g class="rm-secorn" data-sec="${id}">${bauble(o.x, o.y, o.r, o.c, o.c2, "", o.band)}</g>`;
  return s;
}
function star(){
  const { x, y, r } = STAR;
  let d = "";
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? " L" : "M") + f(x + Math.cos(a) * rr) + " " + f(y + Math.sin(a) * rr); }
  return `<circle class="rm-starglow" cx="${x}" cy="${y}" r="${r * 4}" fill="url(#rmHalo)"/><path d="${d} Z" fill="${C.gold}" ${ink(5)}/><path d="M${x} ${y - r * .6} L${x + r * .25} ${y} L${x} ${y + r * .1} Z" fill="#FFF0B3"/>`;
}
function ceilingLights(){
  return lights(-520, 62, 2440, 62, 56, 7, 62, 1.7);
}
/* Timmy in his chair, with his cocoa, talking */
function sitting(){
  return `<g class="rm-tim" transform="translate(${TIM.x} ${TIM.y}) scale(${TIM.s})">${timmy({ id: "room", talk: true, rightHand: mug(), noShadow: true })}</g>`;
}
function defs(){
  let g = "";
  BULB.forEach((c, i) => { g += `<radialGradient id="rmGlow${i}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset=".4" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`; });
  return `<defs>${g}` +
    `<linearGradient id="rmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121A40"/><stop offset=".7" stop-color="#2A2F66"/><stop offset="1" stop-color="#4A4A86"/></linearGradient>` +
    `<radialGradient id="rmEmber" cx=".5" cy=".75" r=".6"><stop offset="0" stop-color="#FF8A2E" stop-opacity=".85"/><stop offset=".6" stop-color="#B83A1E" stop-opacity=".35"/><stop offset="1" stop-color="#3A1A1A" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="rmHalo"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".9"/><stop offset=".35" stop-color="#FFD36B" stop-opacity=".35"/><stop offset="1" stop-color="#FFD36B" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="rmFire"><stop offset="0" stop-color="#FFB25A" stop-opacity=".8"/><stop offset=".35" stop-color="#FF7A2F" stop-opacity=".32"/><stop offset="1" stop-color="#FF7A2F" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="rmTreeGlow"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".35"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="rmVig" cx=".45" cy=".5" r=".85"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#12060E" stop-opacity=".75"/></radialGradient>` +
    `<clipPath id="rmWin"><rect x="770" y="140" width="380" height="420"/></clipPath>` +
    `<clipPath id="rmFb"><path d="M200 900 V700 C200 610 260 590 355 590 C450 590 510 610 510 700 V900 Z"/></clipPath></defs>`;
}

/* the whole room, inner markup for a 1920 x 1080 viewBox; compose.mjs puts it in its camera group */
export function room(){
  seed = 7;
  return defs() + wall() + windowBack() + ceilingLights() + fireplace() + floor() + chair(true) + sitting() + chair(false) +
    `<circle cx="${TREE.x}" cy="520" r="560" fill="url(#rmTreeGlow)" class="rm-treeglow"/>` + tree() + ornaments() + star() +
    /* the light over it all: the fire's warmth (it flickers), the dark at the edges, and the dimmer for the end */
    `<circle class="rm-glow" cx="${FIRE.x}" cy="${FIRE.y}" r="900" fill="url(#rmFire)" style="mix-blend-mode:screen"/>` +
    `<rect x="-600" y="-500" width="3120" height="2100" fill="url(#rmVig)" style="mix-blend-mode:multiply"/>` +
    `<rect class="rm-dim" x="-600" y="-500" width="3120" height="2100" fill="#0D0612" opacity="0" style="mix-blend-mode:multiply"/>` +
    `<circle class="rm-glow2" cx="${FIRE.x}" cy="${FIRE.y}" r="520" fill="url(#rmFire)" opacity="0" style="mix-blend-mode:screen"/>`;
}
export const ROOM_CSS = `
.rm-snow { animation: rmSnow 8s linear infinite; }
@keyframes rmSnow { from { transform: translate(0, 0); } 25% { transform: translate(8px, 110px); } 50% { transform: translate(-6px, 220px); } 75% { transform: translate(7px, 330px); } to { transform: translate(0, 440px); } }
.rm-bulb { animation: rmBulb 2.6s ease-in-out infinite; }
@keyframes rmBulb { 0%, 100% { opacity: .95; } 50% { opacity: .35; } }
.rm-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: rmFlame 1.3s ease-in-out infinite; }
.rm-fb { animation-duration: 1.1s; } .rm-fc { animation-duration: 1.7s; } .rm-fd { animation-duration: .9s; } .rm-fe { animation-duration: 1.05s; } .rm-ff { animation-duration: .8s; }
@keyframes rmFlame { 0% { transform: scale(1, 1) skewX(0); } 20% { transform: scale(.94, 1.1) skewX(-5deg); } 45% { transform: scale(1.05, .9) skewX(4deg); } 70% { transform: scale(.97, 1.07) skewX(-3deg); } 100% { transform: scale(1, 1) skewX(0); } }
.rm-candle { transform-box: fill-box; transform-origin: 50% 100%; animation: rmFlame .9s ease-in-out infinite; }
.rm-glow { animation: rmGlow 1.7s ease-in-out infinite; }
@keyframes rmGlow { 0%, 100% { opacity: .85; } 30% { opacity: .65; } 55% { opacity: 1; } 80% { opacity: .72; } }
.rm-cglow { animation: rmBulb 1.3s ease-in-out infinite; }
.tm-steam { animation: rmSteam 2.2s linear infinite; }
@keyframes rmSteam { from { transform: translateY(0); opacity: .9; } to { transform: translateY(-14px); opacity: .1; } }
`;
