/* The UAB School of Dentistry, drawn for the Semester in Review (Sam: "Actually draw the dental school from reference
   videos"; drawn from UAB's own photos of the building that Sam sent, 2026-12-11): the front on 7th Avenue South at night
   in the snow, a lecture hall inside (the lime-green rooms of UAB's photos) and the glass lobby under the canopy.

   The front, as the photos show it: a limestone tower in the middle with a column of small-paned windows up its center
   and one narrow window a floor on each side; brick wings to the left and right, seven floors, with a cast-stone band at
   every floor and a limestone ground floor; in front of the tower a limestone block with "UAB", the 1919 plaque and
   "SCHOOL OF DENTISTRY"; to its right the glass lobby, a grid of tall panes, under a metal canopy with a rounded end; lamp
   posts with flat round tops and green UAB Dentistry banners. Christmas is ours: snow, lights, wreaths.

   Like the scenes, nothing here knows the time: compose.mjs lights the windows (.sc-lit, data-k), pushes in through one
   (.sx-out, .sx-in) and fills the days. */
import { INK, C } from "../figures/site/style.mjs";
import { RED, SCARF } from "./timmy.mjs";
import { ink, f, rnd, CREAM, GOLD, BX, BY, BW, BH, snow, stars, T, stat, clock, sparkle } from "./kit.mjs";

const STONE = "#E2D4BA", STONE_D = "#C7B595", BRICK = "#7C3A32", BAND = "#D6C6A8", GLASS_LIT = "#FFE2A0", GREEN = "#1F6B47", LIME = "#8DC63F";
export const SCHOOL = { ground: 900, floor: 80, towerX0: 1080, towerX1: 1440, towerTop: 172, push: { x: 1551, y: 542 } };

/* the gradients and patterns the three drawings share (ids are page-wide, so they carry "sc") */
function defs(){
  return `<defs>
<pattern id="scBrick" width="48" height="18" patternUnits="userSpaceOnUse"><rect width="48" height="18" fill="${BRICK}"/><path d="M0 8.5 H48 M0 17.5 H48 M24 0 V9 M12 9 V18 M36 9 V18" stroke="#5C2A27" stroke-width="1.6"/><path d="M2 2 H20 M28 11 H44" stroke="#8E4A40" stroke-width="2" opacity=".6"/></pattern>
<pattern id="scStone" width="92" height="58" patternUnits="userSpaceOnUse"><rect width="92" height="58" fill="${STONE}"/><path d="M0 57 H92 M91 0 V58" stroke="${STONE_D}" stroke-width="2.2"/><path d="M6 8 H40" stroke="#EFE5D2" stroke-width="3" opacity=".7"/></pattern>
<linearGradient id="scSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B0927"/><stop offset=".45" stop-color="#241A55"/><stop offset=".8" stop-color="#4E3274"/><stop offset="1" stop-color="#7A4A86"/></linearGradient>
<linearGradient id="scNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140C34" stop-opacity=".62"/><stop offset=".7" stop-color="#140C34" stop-opacity=".18"/><stop offset="1" stop-color="#140C34" stop-opacity="0"/></linearGradient>
<linearGradient id="scUp" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFC774" stop-opacity=".55"/><stop offset=".55" stop-color="#FFC774" stop-opacity=".08"/><stop offset="1" stop-color="#FFC774" stop-opacity="0"/></linearGradient>
<linearGradient id="scLit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEDB0"/><stop offset="1" stop-color="#FFB443"/></linearGradient>
<linearGradient id="scCool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9F3FF"/><stop offset="1" stop-color="#FFE6B0"/></linearGradient>
<linearGradient id="scCanopy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9CFD7"/><stop offset=".5" stop-color="#9DA5B0"/><stop offset="1" stop-color="#6E7682"/></linearGradient>
<radialGradient id="scLamp"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".75"/><stop offset=".35" stop-color="#FFD27A" stop-opacity=".25"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>
<radialGradient id="scWarm"><stop offset="0" stop-color="#FFD98A" stop-opacity=".5"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
<linearGradient id="scSnowG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F7FF"/><stop offset="1" stop-color="#C9D3EC"/></linearGradient>
</defs>`;
}

/* a snow cap along a ledge from x0 to x1 at y, with a few drips */
function snowCap(x0, x1, y, h = 7){
  let d = `M${f(x0 - 3)} ${f(y + 1)} `;
  const n = Math.max(2, Math.round((x1 - x0) / 34));
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; d += `Q${f(x - (x1 - x0) / n / 2)} ${f(y - h - rnd() * h * .7)} ${f(x)} ${f(y - h * .5)} `; }
  d += `L${f(x1 + 3)} ${f(y + 1)} Z`;
  let drips = "";
  for (let i = 0; i < n / 3; i++) { const x = x0 + rnd() * (x1 - x0); drips += `<path d="M${f(x - 5)} ${f(y)} Q${f(x)} ${f(y + 9 + rnd() * 8)} ${f(x + 5)} ${f(y)} Z" fill="#F6F8FF"/>`; }
  return `<path d="${d}" fill="#F6F8FF" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>${drips}`;
}
/* one wing window: four panes, blinds when lit; lit ones are a group compose.mjs fades in by its data-k */
function wingWindow(x, y, w, h, k){
  const panes = [1, 2, 3].map((i) => `M${f(x + w * i / 4)} ${y} V${y + h}`).join(" ");
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#251E3E"/><path d="M${x + 8} ${y + h - 6} L${x + 30} ${y + 6}" stroke="#4A4270" stroke-width="5" opacity=".6"/>`;
  s += `<g class="sc-lit" data-k="${k.toFixed(3)}" opacity="0"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#scLit)"/>` +
    Array.from({ length: Math.floor(h / 7) }, (_, i) => `<path d="M${x} ${y + 4 + i * 7} H${x + w}" stroke="#E89A3A" stroke-width="1.4" opacity=".25"/>`).join("") + `</g>`;
  return s + `<path d="${panes}" stroke="#D9DEE6" stroke-width="4"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#D9DEE6" stroke-width="5"/><rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" fill="none" ${ink(2.5)}/>` +
    `<rect x="${x - 6}" y="${y + h + 2}" width="${w + 12}" height="6" fill="${BAND}" ${ink(2)}/>`;
}
/* a lamp post: a pole wrapped like a candy cane, a flat round top, the green UAB Dentistry banner and a wreath */
function lampPost(x, y0, top){
  let s = `<ellipse cx="${x}" cy="${top + 120}" rx="150" ry="190" fill="url(#scLamp)"/>`;
  s += `<rect x="${x - 7}" y="${top}" width="14" height="${y0 - top}" fill="#2B2B36" ${ink(3)}/>`;
  for (let y = top + 70; y < y0 - 20; y += 34) s += `<path d="M${x - 7} ${y} L${x + 7} ${y - 14}" stroke="${RED}" stroke-width="6"/>`;
  s += `<path d="M${x - 10} ${top + 6} L${x - 22} ${top - 6} H${x + 22} L${x + 10} ${top + 6} Z" fill="#3B3B46" ${ink(3)}/>` +
    `<ellipse cx="${x}" cy="${top - 10}" rx="46" ry="9" fill="#4A4A56" ${ink(3)}/><ellipse cx="${x}" cy="${top - 4}" rx="20" ry="5" fill="#FFF1C2"/>` + snowCap(x - 44, x + 44, top - 15, 8);
  /* the banner, on two brackets */
  const by = top + 60;
  s += `<path d="M${x + 7} ${by} H${x + 80} M${x + 7} ${by + 110} H${x + 80}" ${ink(4)}/>` +
    `<path d="M${x + 14} ${by + 4} H${x + 76} V${by + 106} H${x + 14} Z" fill="${GREEN}" ${ink(3)}/><path d="M${x + 40} ${by + 106} L${x + 76} ${by + 30} V${by + 58} L${x + 54} ${by + 106} Z" fill="${LIME}"/>` +
    `<text class="nu" x="${x + 45}" y="${by + 34}" font-size="17" fill="#fff" text-anchor="middle">UAB</text><text class="nu" x="${x + 45}" y="${by + 50}" font-size="9" fill="#fff" text-anchor="middle" letter-spacing="1">DENTISTRY</text>`;
  s += wreath(x, y0 - 150, 22);
  return s;
}
export function wreath(x, y, r){
  let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="${r * .62 + 5}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#2E7A4C" stroke-width="${r * .62}"/>`;
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += `<circle cx="${f(x + Math.cos(a) * r)}" cy="${f(y + Math.sin(a) * r)}" r="${f(r * .2)}" fill="#3E9A60"/>`; }
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + .4; s += `<circle cx="${f(x + Math.cos(a) * r * 1.05)}" cy="${f(y + Math.sin(a) * r * 1.05)}" r="${f(r * .12)}" fill="${RED}"/>`; }
  s += `<path d="M${x} ${f(y + r * .9)} l${f(-r * .55)} ${f(-r * .35)} v${f(r * .7)} Z M${x} ${f(y + r * .9)} l${f(r * .55)} ${f(-r * .35)} v${f(r * .7)} Z" fill="${RED}" ${ink(2)}/><path d="M${x} ${f(y + r * .9)} l${f(-r * .3)} ${f(r * .8)} M${x} ${f(y + r * .9)} l${f(r * .3)} ${f(r * .8)}" stroke="${RED}" stroke-width="${f(r * .18)}" stroke-linecap="round"/>`;
  return s;
}
/* a bare winter tree with lights wound along its branches */
function bareTree(x, y, s){
  const br = [[0, 0, 0, -1, 1], [0, -.45, -.6, -.9, .62], [0, -.55, .55, -.95, .6], [-.3, -.72, -.75, -1.1, .4], [.3, -.78, .7, -1.12, .4], [0, -.8, -.1, -1.25, .45], [-.45, -.85, -.35, -1.2, .3], [.45, -.88, .32, -1.22, .3]];
  let d = "", lights = "";
  br.forEach(([x0, y0, x1, y1, w], i) => {
    const X0 = x + x0 * s, Y0 = y + y0 * s, X1 = x + x1 * s, Y1 = y + y1 * s;
    d += `<path d="M${f(X0)} ${f(Y0)} Q${f((X0 + X1) / 2 + (i % 2 ? 12 : -12))} ${f((Y0 + Y1) / 2)} ${f(X1)} ${f(Y1)}" stroke="#2A1E26" stroke-width="${f(w * 22)}" stroke-linecap="round" fill="none"/>`;
    for (let k = 0.15; k < 1; k += .16) { const px = X0 + (X1 - X0) * k + Math.sin(k * 12) * 8, py = Y0 + (Y1 - Y0) * k;
      lights += `<circle class="fx-tw" cx="${f(px)}" cy="${f(py)}" r="4.5" fill="#FFE08A" style="animation-duration:${(1.2 + rnd() * 1.6).toFixed(2)}s;animation-delay:-${(rnd() * 2).toFixed(2)}s"/>`; }
  });
  return `<g>${d}<path d="M${x - 70} ${y + 2} Q${x} ${y - 12} ${x + 70} ${y + 2} Z" fill="#F4F7FF"/>${lights}</g>`;
}
function shrub(x, y, w){
  let s = "";
  for (let i = 0; i < Math.round(w / 46); i++) { const cx = x + i * 46 + 23, r = 30 + rnd() * 10; s += `<circle cx="${f(cx)}" cy="${f(y - r * .55)}" r="${f(r)}" fill="#24503A" ${ink(3.5)}/><path d="M${f(cx - r * .8)} ${f(y - r * 1.05)} Q${f(cx)} ${f(y - r * 1.7)} ${f(cx + r * .8)} ${f(y - r * 1.05)} Q${f(cx)} ${f(y - r * 1.3)} ${f(cx - r * .8)} ${f(y - r * 1.05)} Z" fill="#F4F7FF"/>`; }
  return s;
}

/* ---------------- the front at night ---------------- */
export function schoolFront(){
  const G = SCHOOL.ground, FL = SCHOOL.floor, tx0 = SCHOOL.towerX0, tx1 = SCHOOL.towerX1, roof = G - FL * 7;
  let s = defs() + `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="url(#scSky)"/>` + stars(90, BX, BX + BW, BY + 300, 420, 8);
  /* the moon, a thin cloud */
  s += `<circle cx="1790" cy="120" r="120" fill="url(#scWarm)" opacity=".5"/><circle cx="1790" cy="120" r="46" fill="#FFF6DA" ${ink(4)}/><circle cx="1810" cy="106" r="40" fill="#2A1E56"/>` +
    `<path d="M1380 120 Q1480 96 1580 116 Q1660 104 1720 126 Q1600 138 1480 134 Q1420 136 1380 120 Z" fill="#6A4C8E" opacity=".5"/>`;
  /* the buildings behind it, dark */
  s += `<rect x="${BX}" y="250" width="420" height="700" fill="#1C1640"/><rect x="1980" y="210" width="400" height="740" fill="#1C1640"/>`;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) if (rnd() > .55) s += `<rect x="${1998 + c * 58}" y="${236 + r * 64}" width="34" height="22" fill="#FFD98A" opacity=".55"/>`;
  /* the wings: brick, a cast-stone band at every floor, a limestone ground floor, the windows */
  const wing = (x0, x1) => {
    let w = `<rect x="${x0}" y="${roof}" width="${x1 - x0}" height="${G - roof}" fill="url(#scBrick)"/>`;
    w += `<rect x="${x0}" y="${G - FL}" width="${x1 - x0}" height="${FL}" fill="url(#scStone)"/>`;
    for (let i = 1; i <= 6; i++) { const y = G - FL * i; w += `<rect x="${x0}" y="${y - 10}" width="${x1 - x0}" height="12" fill="${BAND}" ${ink(2.5)}/>` + snowCap(x0, x1, y - 10, 5); }
    for (let i = 1; i <= 6; i++) { const y = G - FL * (i + 1) + 18; for (let x = x0 + 36; x + 150 < x1 - 10; x += 214) { const k = rnd(); w += wingWindow(x, y, 150, 48, x === 1476 && y === 518 ? 0 : k); } }
    w += `<rect x="${x0}" y="${roof - 12}" width="${x1 - x0}" height="14" fill="${BAND}" ${ink(3)}/>` + snowCap(x0, x1, roof - 12, 9);
    return w + `<rect x="${x0}" y="${roof}" width="${x1 - x0}" height="${G - roof}" fill="url(#scNight)"/><rect x="${x0}" y="${roof}" width="${x1 - x0}" height="${G - roof}" fill="none" ${ink(4)}/>`;
  };
  s += wing(560, tx0) + wing(tx1, 2140);
  /* the tower: limestone, lit from below, the column of small panes up its middle and a narrow window a floor each side */
  s += `<rect x="${tx0}" y="${SCHOOL.towerTop}" width="${tx1 - tx0}" height="${G - SCHOOL.towerTop}" fill="url(#scStone)"/>` +
    `<rect x="${tx0}" y="${SCHOOL.towerTop}" width="${tx1 - tx0}" height="${G - SCHOOL.towerTop}" fill="url(#scNight)"/><rect x="${tx0}" y="${SCHOOL.towerTop}" width="${tx1 - tx0}" height="${G - SCHOOL.towerTop}" fill="url(#scUp)"/>` +
    `<rect x="${tx0 - 8}" y="${SCHOOL.towerTop - 14}" width="${tx1 - tx0 + 16}" height="16" fill="${STONE}" ${ink(3.5)}/>` + snowCap(tx0 - 8, tx1 + 8, SCHOOL.towerTop - 14, 10) +
    `<rect x="${tx0}" y="${SCHOOL.towerTop}" width="${tx1 - tx0}" height="${G - SCHOOL.towerTop}" fill="none" ${ink(4)}/>`;
  const cx0 = 1196, cw = 128, rows = 14, rh = 32, cy0 = 206;
  s += `<rect x="${cx0 - 8}" y="${cy0 - 8}" width="${cw + 16}" height="${rows * rh + 16}" fill="#BFC6CF" ${ink(3)}/>`;
  for (let r = 0; r < rows; r++) for (let c = 0; c < 3; c++) {
    const x = cx0 + c * cw / 3, y = cy0 + r * rh, lit = rnd();
    s += `<rect x="${f(x + 3)}" y="${y + 3}" width="${f(cw / 3 - 6)}" height="${rh - 6}" fill="${lit > .3 ? "url(#scCool)" : "#2E2650"}"/>`;
  }
  for (let r = 0; r <= rows; r += 2) s += `<path d="M${cx0} ${cy0 + r * rh} H${cx0 + cw}" stroke="#9AA2AE" stroke-width="5"/>`;
  s += `<path d="M${f(cx0 + cw / 3)} ${cy0} V${cy0 + rows * rh} M${f(cx0 + cw * 2 / 3)} ${cy0} V${cy0 + rows * rh}" stroke="#9AA2AE" stroke-width="4"/>`;
  for (let i = 1; i <= 8; i++) { const y = G - FL * (i + 1) + 16; if (y < SCHOOL.towerTop + 20) continue;
    [tx0 + 40, tx1 - 76].forEach((x) => { s += `<rect x="${x}" y="${y}" width="36" height="52" fill="${rnd() > .4 ? "url(#scLit)" : "#2E2650"}" stroke="#D9DEE6" stroke-width="4"/><rect x="${x - 2}" y="${y - 2}" width="40" height="56" fill="none" ${ink(2)}/>` + snowCap(x - 4, x + 40, y + 56, 4); }); }
  /* the glass column left of the sign, and the sign's limestone block: UAB, the 1919 plaque, SCHOOL OF DENTISTRY */
  s += `<rect x="955" y="688" width="62" height="${G - 688}" fill="url(#scLit)" ${ink(3.5)}/>`;
  for (let y = 700; y < G; y += 40) s += `<path d="M955 ${y} H1017" stroke="#9AA2AE" stroke-width="4"/>`;
  s += `<path d="M986 688 V${G}" stroke="#9AA2AE" stroke-width="5"/>`;
  s += `<rect x="1010" y="640" width="236" height="${G - 640}" fill="url(#scStone)"/><rect x="1010" y="640" width="236" height="${G - 640}" fill="url(#scUp)"/><rect x="1010" y="640" width="236" height="${G - 640}" fill="none" ${ink(4)}/>` + snowCap(1004, 1252, 640, 10);
  s += `<rect x="1024" y="748" width="64" height="28" rx="3" fill="#7A5A2E" ${ink(3)}/><text class="nu" x="1056" y="770" font-size="22" fill="#F2D49A" text-anchor="middle">1919</text>` +
    `<text x="1096" y="776" font-family="Nunito Sans" font-weight="900" font-size="66" font-style="italic" fill="#D3D8DF" stroke="${INK}" stroke-width="3.5" paint-order="stroke" letter-spacing="-2">UAB</text>` +
    `<text class="nu" x="1096" y="812" font-size="21" fill="#C4C9D1" stroke="${INK}" stroke-width="2" paint-order="stroke" letter-spacing="1.5">SCHOOL OF</text>` +
    `<text class="nu" x="1096" y="840" font-size="21" fill="#C4C9D1" stroke="${INK}" stroke-width="2" paint-order="stroke" letter-spacing="1.5">DENTISTRY</text>` + wreath(1128, 690, 22);
  /* the lobby: a grid of tall panes, warm inside, a tree in it; the canopy over it with its rounded end */
  const lx0 = 1246, lx1 = 1652, ly0 = 690;
  s += `<rect x="${lx0}" y="${ly0}" width="${lx1 - lx0}" height="${G - ly0}" fill="url(#scLit)"/>`;
  s += `<path d="M1560 ${G - 4} L1610 ${G - 4} L1585 760 Z" fill="#2E7A4C" opacity=".9"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<circle class="fx-tw" cx="${1572 + (i % 3) * 13}" cy="${790 + i * 16}" r="4" fill="${["#FF5A5F", "#5EC8FF", "#FFD84A"][i % 3]}" style="animation-duration:${(1 + i * .2).toFixed(1)}s"/>`).join("") +
    sparkle(1585, 752, 12, "#FFE39A");
  for (let c = 0; c <= 8; c++) s += `<path d="M${f(lx0 + c * (lx1 - lx0) / 8)} ${ly0} V${G}" stroke="#A3ABB6" stroke-width="${c % 2 ? 4 : 7}"/>`;
  for (let y = ly0 + 46; y < G; y += 40) s += `<path d="M${lx0} ${y} H${lx1}" stroke="#A3ABB6" stroke-width="${y === ly0 + 46 ? 7 : 3.5}"/>`;
  s += `<rect x="${lx0}" y="${ly0}" width="${lx1 - lx0}" height="${G - ly0}" fill="none" ${ink(4)}/><rect x="${lx0}" y="${ly0}" width="${lx1 - lx0}" height="18" fill="#000" opacity=".22"/>`;
  s += `<rect x="1298" y="812" width="102" height="${G - 812}" fill="#E8C886" ${ink(3)}/><path d="M1349 812 V${G}" ${ink(3)}/>`;
  const cy = 646, ch = 44;
  s += `<path d="M1196 ${cy} H${1650} Q1688 ${cy} 1688 ${cy + ch / 2} Q1688 ${cy + ch} 1650 ${cy + ch} H1196 Z" fill="url(#scCanopy)" ${ink(4)}/><path d="M1196 ${cy + 15} H1660 M1196 ${cy + 30} H1676" stroke="#7E8692" stroke-width="2.5"/>` +
    snowCap(1196, 1672, cy, 12);
  s += `<g>${Array.from({ length: 16 }, (_, i) => { const x = 1214 + i * 29, y = cy + ch + 4 + Math.sin(i * 1.1) * 3, c = ["#FF5A5F", "#FFD84A", "#5EC8FF", "#7CF0A0", "#FF9EDB"][i % 5];
    return `<circle class="fx-tw" cx="${x}" cy="${y + 8}" r="13" fill="${c}" opacity=".35" style="animation-duration:${(1.4 + (i % 4) * .3).toFixed(1)}s;animation-delay:-${(i * .37 % 1.6).toFixed(2)}s"/><ellipse cx="${x}" cy="${y + 8}" rx="5" ry="7" fill="${c}" ${ink(2)}/>`; }).join("")}` +
    `<path d="M1206 ${cy + ch + 2} ${Array.from({ length: 16 }, (_, i) => `Q${1214 + i * 29 + 14} ${cy + ch + 12} ${1214 + (i + 1) * 29} ${cy + ch + 2}`).join(" ")}" fill="none" stroke="#1E2A1E" stroke-width="2.5"/></g>`;
  /* the shrubs along the front, the lamp posts, the bare trees with lights */
  s += shrub(570, G + 4, 360) + shrub(1660, G + 4, 470);
  s += lampPost(470, G + 6, 640) + lampPost(1760, G + 6, 628) + lampPost(2040, G + 6, 634);
  /* the plaza in the snow, the green UAB letters on their ledge, footprints */
  s += `<path d="M${BX} ${G} H${BX + BW} V${BY + BH} H${BX} Z" fill="url(#scSnowG)"/><path d="M${BX} ${G} H${BX + BW}" ${ink(5)}/>` +
    `<path d="M900 ${G + 10} L760 1080 M1300 ${G + 10} L1440 1080" stroke="#B9C4E0" stroke-width="5" opacity=".7"/>` +
    `<ellipse cx="1349" cy="${G + 40}" rx="250" ry="26" fill="#FFE2A0" opacity=".35"/>`;
  for (let i = 0; i < 14; i++) s += `<ellipse cx="${f(980 + i * 26 + (i % 2) * 10)}" cy="${f(1060 - i * 11)}" rx="9" ry="4.5" fill="#AEB9D6"/>`;
  s += `<rect x="640" y="940" width="380" height="60" fill="${STONE}" ${ink(4)}/><rect x="640" y="940" width="380" height="60" fill="url(#scNight)"/>` + snowCap(636, 1024, 940, 10) +
    `<text x="830" y="934" font-family="Nunito Sans" font-weight="1000" font-size="96" fill="#2E8B57" stroke="${INK}" stroke-width="5" paint-order="stroke" text-anchor="middle" letter-spacing="2">UAB</text>` +
    snowCap(712, 948, 866, 6);
  s += bareTree(140, G + 10, 330) + bareTree(2200, G + 10, 300);
  s += snow(150, BX, BX + BW, BY, 1180, { speed: 55, rmin: 2.5, rmax: 7 });
  return s;
}

/* ---------------- a lecture hall inside: the lime-green walls, the screen, a long table ---------------- */
export function lectureHall(o){
  let s = `<defs><linearGradient id="scWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93C84A"/><stop offset="1" stop-color="#6FA531"/></linearGradient>` +
    `<linearGradient id="scBeam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
    `<linearGradient id="scTable" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDE3CF"/><stop offset="1" stop-color="#CDBB98"/></linearGradient></defs>`;
  s += `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="url(#scWall)"/>`;
  /* the ceiling and its light panels */
  s += `<rect x="${BX}" y="${BY}" width="${BW}" height="${90 - BY}" fill="#F2F1EA"/><path d="M${BX} 90 H${BX + BW}" ${ink(5)}/>`;
  for (let x = -200; x < 2200; x += 420) s += `<rect x="${x}" y="22" width="260" height="38" rx="6" fill="#FFFBE8" ${ink(3)}/><rect x="${x}" y="58" width="260" height="70" fill="#FFFBE8" opacity=".12"/>`;
  /* the classroom door with a wreath on it */
  s += `<rect x="150" y="410" width="250" height="460" rx="6" fill="#C9B48E" ${ink(5)}/><rect x="185" y="450" width="80" height="170" rx="4" fill="#BFD9E6" ${ink(4)}/><circle cx="365" cy="640" r="12" fill="${C.gold}" ${ink(3)}/>` + wreath(275, 690, 46) +
    `<rect x="140" y="400" width="270" height="12" fill="#5E7A2E"/>`;
  /* the screen, and the beam that lights it */
  s += `<path d="M${BX} ${BY} L760 160 L1580 600 Z" fill="url(#scBeam)"/>` +
    `<rect x="740" y="112" width="860" height="22" rx="8" fill="#3B3B46" ${ink(4)}/><rect x="760" y="130" width="820" height="490" fill="#F7F7F1" ${ink(5)}/><rect x="760" y="600" width="820" height="20" fill="#E3E3DA"/>` +
    `<text class="nu" x="800" y="190" font-size="40" fill="${INK}">Day 1 → 159</text><text class="nu" x="1540" y="190" font-size="26" fill="#8E7F8C" text-anchor="end">Fall 2026</text>` +
    `<rect x="760" y="566" width="820" height="34" fill="#1F6B47"/><rect x="760" y="566" width="220" height="34" fill="${LIME}"/><text class="nu" x="1560" y="590" font-size="20" fill="#fff" text-anchor="end" letter-spacing="2">UAB SCHOOL OF DENTISTRY</text>`;
  let cells = "";
  for (let i = 0; i < 159; i++) { const col = Math.floor(i / 7), row = i % 7; cells += `<rect class="tt-cell" x="${796 + col * 22}" y="${226 + row * 44}" width="17" height="36" rx="4" fill="${i % 7 === 6 ? RED : "#2E8B57"}" ${ink(2.5)} opacity="0"/>`; }
  s += `<rect x="786" y="216" width="${23 * 22 + 15}" height="${7 * 44 + 12}" rx="8" fill="#EDEDE4"/>` + cells;
  /* the clock, spinning through the nights */
  s += clock(1760, 250, 78, "tt-c0");
  /* Timmy at the table: talking, then scared ("No sleep") */
  s += `<g class="tm-ok">${T(1230, 330, 2.05, { id: "t0i", talk: true })}</g><g class="tm-sc" style="display:none">${T(1230, 330, 2.05, { id: "t0s", mood: "scared" })}</g>`;
  /* the table and what is on it: books, the typodont, the laptop, the coffee cups piling up */
  s += `<rect x="260" y="772" width="1520" height="34" rx="8" fill="url(#scTable)" ${ink(6)}/><rect x="300" y="806" width="1440" height="${BY + BH - 806}" fill="#B9A37C" ${ink(6)}/><path d="M300 840 H1740" stroke="#A08A64" stroke-width="5"/>`;
  s += `<rect x="560" y="740" width="200" height="34" rx="5" fill="${C.blue}" ${ink(4)}/><rect x="574" y="708" width="176" height="32" rx="5" fill="${RED}" ${ink(4)}/><rect x="566" y="678" width="188" height="30" rx="5" fill="${C.gold}" ${ink(4)}/><path d="M590 692 H700" stroke="#fff" stroke-width="4" opacity=".6"/>`;
  s += typodont(1660, 772);
  s += `<path d="M960 772 L990 640 H1170 L1140 772 Z" fill="#4A4F5C" ${ink(5)}/><circle cx="1070" cy="704" r="12" fill="${LIME}"/><path d="M930 772 H1180" ${ink(7)}/>`;
  s += Array.from({ length: 6 }, (_, i) => { const x = 400 + (i % 3) * 52 + (i > 2 ? 26 : 0), y = i > 2 ? 712 : 772;
    return `<g class="tt-cup" data-i="${i}" opacity="0"><path d="M${x - 20} ${y - 52} H${x + 20} L${x + 16} ${y} H${x - 16} Z" fill="#FFFDF6" ${ink(4)}/><rect x="${x - 19}" y="${y - 38}" width="38" height="16" fill="#8A5A3A"/><path d="M${x - 22} ${y - 52} H${x + 22}" ${ink(5)}/></g>`; }).join("");
  /* the front row's lime chairs, close to us */
  [[40, 1], [1560, 1]].forEach(([x]) => { s += `<rect x="${x}" y="940" width="300" height="200" rx="40" fill="${LIME}" ${ink(6)}/><rect x="${x + 20}" y="960" width="260" height="40" rx="16" fill="#A6D65E"/>`; });
  s += stat(110, 236, "159 days", "straight. No sleep.", { size: 132, gap: 64, lsize: 48, fill: CREAM, lfill: CREAM });
  return s;
}
/* a typodont (the jaw model on every dental student's desk): the lower arch from the front */
export function typodont(x, y){
  let s = `<path d="M${x - 92} ${y} C${x - 96} ${y - 50} ${x - 60} ${y - 66} ${x} ${y - 66} C${x + 60} ${y - 66} ${x + 96} ${y - 50} ${x + 92} ${y} Z" fill="#F29BAE" ${ink(4.5)}/>`;
  const teeth = [[-74, 16, 30], [-52, 18, 34], [-30, 16, 40], [-11, 13, 42], [11, 13, 42], [30, 16, 40], [52, 18, 34], [74, 16, 30]];
  teeth.forEach(([dx, w, h]) => { s += `<rect x="${f(x + dx - w / 2)}" y="${f(y - 58 - (h - 30) * .5)}" width="${w}" height="${h}" rx="${w * .45}" fill="#FFFDF6" ${ink(3)}/>`; });
  return s + `<path d="M${x - 88} ${y - 24} C${x - 50} ${y - 36} ${x + 50} ${y - 36} ${x + 88} ${y - 24}" stroke="#F29BAE" stroke-width="14" fill="none"/><path d="M${x - 92} ${y} H${x + 92}" ${ink(4)}/>`;
}

/* ---------------- the lobby at 1 a.m.: the glass wall, the snow outside, a bench, a table, Timmy asleep ---------------- */
export function lobby(){
  let s = `<defs><linearGradient id="scOut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E0B2E"/><stop offset=".7" stop-color="#352663"/><stop offset="1" stop-color="#5A3E7E"/></linearGradient>` +
    `<linearGradient id="scFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9CDB8"/><stop offset="1" stop-color="#B9AA90"/></linearGradient>` +
    `<linearGradient id="scRefl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7B0" stop-opacity=".35"/><stop offset="1" stop-color="#FFE7B0" stop-opacity="0"/></linearGradient></defs>`;
  const gx0 = 560, gx1 = 2300, gy0 = 70, gy1 = 790;
  s += `<rect x="${BX}" y="${BY}" width="${BW + 300}" height="${BH}" fill="#1D3D30"/>`;
  /* outside: the night, the snow, the street, a lamp post and its banner, the buildings across the street */
  s += `<rect x="${gx0}" y="${gy0}" width="${gx1 - gx0}" height="${gy1 - gy0}" fill="url(#scOut)"/>` + stars(40, gx0, gx1, gy0, 380);
  for (let i = 0; i < 6; i++) { const x = gx0 + 40 + i * 300, h = 200 + (i * 73 % 180); s += `<rect x="${x}" y="${640 - h}" width="230" height="${h}" fill="#241A4A"/>`; for (let r = 0; r < h / 50 - 1; r++) for (let c = 0; c < 4; c++) if (rnd() > .6) s += `<rect x="${x + 20 + c * 52}" y="${640 - h + 20 + r * 50}" width="26" height="18" fill="#FFD98A" opacity=".6"/>`; }
  s += `<path d="M${gx0} 640 H${gx1} V${gy1} H${gx0} Z" fill="#E7ECF8"/><path d="M${gx0} 690 H${gx1}" stroke="#AAB4D2" stroke-width="10"/>`;
  s += `<g transform="translate(1180 0)">${lampPost(0, 660, 330)}</g>`;
  s += `<g>${snow(110, gx0, gx1, gy0 - 60, gy1, { speed: 50, rmax: 5.5 })}</g>`;
  /* the glass's frame: bays of three panes, a transom, thick mullions between the bays */
  for (let x = gx0; x <= gx1; x += 150) { for (let k = 1; k < 3; k++) s += `<path d="M${x + k * 50} ${gy0} V${gy1}" stroke="#8E97A3" stroke-width="5"/>`; }
  for (let y = gy0 + 64; y < gy1; y += 64) s += `<path d="M${gx0} ${y} H${gx1}" stroke="#8E97A3" stroke-width="${y === gy0 + 128 ? 12 : 4}"/>`;
  for (let x = gx0; x <= gx1; x += 150) s += `<rect x="${x - 8}" y="${gy0}" width="16" height="${gy1 - gy0}" fill="#A9B1BC" ${ink(2.5)}/>`;
  s += `<path d="M${gx0} 190 L${gx0 + 300} ${gy0} M${gx0 + 640} 520 L${gx0 + 1000} ${gy0}" stroke="#fff" stroke-width="22" opacity=".06"/>`;
  s += `<rect x="${gx0}" y="${gy0}" width="${gx1 - gx0}" height="${gy1 - gy0}" fill="none" ${ink(5)}/>`;
  /* the dark green wall on the left, a garland and its lights */
  s += `<rect x="${BX}" y="${BY}" width="${gx0 - BX}" height="${gy1 + 20 - BY}" fill="#1F4A3A"/><path d="M${gx0} ${BY} V${gy1}" ${ink(5)}/>`;
  s += `<path d="M${BX} 40 Q${(BX + gx0) / 2} 90 ${gx0} 40" fill="none" stroke="#2E7A4C" stroke-width="20"/>`;
  /* the floor: tiles, the window's light lying on them */
  s += `<rect x="${BX}" y="${gy1}" width="${BW + 300}" height="${BY + BH - gy1}" fill="url(#scFloor)"/><path d="M${BX} ${gy1} H${BX + BW + 300}" ${ink(5)}/>`;
  for (let y = gy1 + 40; y < 1500; y += 40 + (y - gy1) * .25) s += `<path d="M${BX} ${f(y)} H${BX + BW + 300}" stroke="#A8987C" stroke-width="2.5"/>`;
  for (let x = -400; x < 2600; x += 120) s += `<path d="M${x} ${gy1} L${f(960 + (x - 960) * 1.9)} 1400" stroke="#A8987C" stroke-width="2.5"/>`;
  for (let x = gx0 + 75; x < gx1; x += 150) s += `<path d="M${x - 50} ${gy1} H${x + 50} L${x + 80} 1080 H${x - 80} Z" fill="url(#scRefl)"/>`;
  /* the bench along the glass */
  s += `<rect x="620" y="700" width="900" height="26" rx="6" fill="#C08A55" ${ink(5)}/><rect x="650" y="726" width="20" height="64" fill="#4A4F5C" ${ink(3)}/><rect x="1470" y="726" width="20" height="64" fill="#4A4F5C" ${ink(3)}/>`;
  /* the lobby's own tree */
  s += lobbyTree(1950, gy1 + 30);
  /* the sign on its easel: the exam is tomorrow */
  s += `<path d="M1560 800 L1610 470 M1760 800 L1710 470" ${ink(8)}/><rect x="1540" y="470" width="240" height="250" rx="10" fill="#FFFDF6" ${ink(6)}/><rect x="1540" y="470" width="240" height="56" rx="10" fill="${RED}" ${ink(6)}/>` +
    `<text class="nu" x="1660" y="510" font-size="32" fill="#fff" text-anchor="middle">EXAM</text><text class="nu" x="1660" y="600" font-size="40" fill="${INK}" text-anchor="middle">tomorrow</text>` +
    `<text class="nu" x="1660" y="660" font-size="32" fill="#8E7F8C" text-anchor="middle">8:00 AM</text><ellipse cx="1660" cy="588" rx="104" ry="46" fill="none" stroke="${RED}" stroke-width="7" transform="rotate(-6 1660 588)"/>`;
  /* the clock on the mullion */
  s += clock(1310, 230, 70, "tt-c5");
  return s;
}
function lobbyTree(x, y){
  let s = `<rect x="${x - 16}" y="${y - 60}" width="32" height="60" fill="#6B4630" ${ink(4)}/>`;
  [[0, 560, 300], [90, 470, 240], [180, 380, 180], [270, 290, 120]].forEach(([dy, top, hw], i) => {
    s += `<path d="M${x} ${y - top} L${x + hw * .7} ${y - dy - 50} Q${x} ${y - dy - 20} ${x - hw * .7} ${y - dy - 50} Z" fill="${i % 2 ? "#2E7A4C" : "#266A42"}" ${ink(5)}/>`;
  });
  for (let i = 0; i < 26; i++) { const k = rnd(), hy = y - 80 - k * 460, hw = (1 - k) * 190; s += `<circle class="fx-tw" cx="${f(x + (rnd() - .5) * hw * 1.6)}" cy="${f(hy)}" r="7" fill="${["#FF5A5F", "#FFD84A", "#5EC8FF", "#FF9EDB"][i % 4]}" ${ink(2)} style="animation-duration:${(1.2 + rnd()).toFixed(2)}s;animation-delay:-${rnd().toFixed(2)}s"/>`; }
  return s + `<path d="M${x} ${y - 600} l10 22 l24 2 l-18 15 l6 24 l-22 -13 l-22 13 l6 -24 l-18 -15 l24 -2 Z" fill="${GOLD}" ${ink(4)}/>`;
}
