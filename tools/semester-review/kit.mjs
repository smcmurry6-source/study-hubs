/* What every scene of the Semester in Review draws with: the ink, a seeded random (so a frame is the same every time it is
   drawn), snow, stars, sparkles, a string of bulbs, Timmy placed in a scene, the big stat, a clock, a desk, a book, a mug
   and a night window. */
import { INK, C } from "../figures/site/style.mjs";
import { timmy, RED, SCARF } from "./timmy.mjs";

export const ink = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const f = (n) => (+n).toFixed(1);
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
let seed = 11;
export const reseed = (n) => { seed = n; };
export const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const CREAM = "#FFF3DC", GOLD = "#FFD95A";
/* the backdrop's reach: inside an ornament the camera sees a circle 1101 px from the frame's middle */
export const BX = -300, BY = -640, BW = 2520, BH = 2360;

/* ---------- small pieces every scene uses ---------- */
/* snow: each flake falls on its own CSS clock (compose.mjs sets every clock to the frame's time) */
export function snow(n, x0, x1, y0, y1, o = {}){
  let s = "";
  const rmin = o.rmin || 2.5, rmax = o.rmax || 6.5, col = o.color || "#fff";
  for (let i = 0; i < n; i++) {
    const r = rmin + rnd() * (rmax - rmin), dur = (y1 - y0) / ((o.speed || 70) * (0.6 + 0.8 * rnd()) * (0.7 + r / rmax * 0.5));
    s += `<circle class="fx-snow" cx="${f(x0 + rnd() * (x1 - x0))}" cy="${f(y0)}" r="${f(r)}" fill="${col}" opacity="${f(0.45 + 0.55 * rnd())}" ` +
      `style="--fall:${f(y1 - y0)}px;--drift:${f((rnd() - 0.5) * 90)}px;animation-duration:${dur.toFixed(2)}s;animation-delay:${(-rnd() * dur).toFixed(2)}s"/>`;
  }
  return `<g class="fx-snowg">${s}</g>`;
}
/* stars that twinkle */
export function stars(n, x0, x1, y0, y1, big = 0){
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), r = 1.2 + rnd() * 2.6, d = (1.5 + rnd() * 2.5).toFixed(2);
    s += i < big ? sparkle(x, y, 9 + rnd() * 9, "#FFF6C8", `fx-tw" style="animation-duration:${d}s;animation-delay:-${(rnd() * 3).toFixed(2)}s`)
      : `<circle class="fx-tw" cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" style="animation-duration:${d}s;animation-delay:-${(rnd() * 3).toFixed(2)}s"/>`;
  }
  return s;
}
export function sparkle(x, y, r, fill, cls = ""){
  return `<path class="${cls}" d="M${f(x)} ${f(y - r)} Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)} Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)} Z" fill="${fill}"/>`;
}
/* a string of little bulbs across the top of a scene */
export function bulbs(x0, x1, y, sag, step){
  let wire = "", b = "";
  const cols = ["#FF5A5F", "#FFD84A", "#5EC8FF", "#7CF0A0", "#FF9EDB"], n = Math.round((x1 - x0) / step);
  const P = (k) => [x0 + (x1 - x0) * k, y + Math.sin(k * Math.PI * 4) ** 2 * sag];
  let d = "M"; for (let i = 0; i <= 80; i++) { const p = P(i / 80); d += (i ? " L" : "") + f(p[0]) + " " + f(p[1]); }
  wire = `<path d="${d}" fill="none" stroke="#1E2A1E" stroke-width="4"/>`;
  for (let i = 1; i < n; i++) {
    const [bx, by] = P(i / n), c = cols[i % cols.length];
    b += `<circle class="fx-tw" cx="${f(bx)}" cy="${f(by + 16)}" r="30" fill="${c}" opacity=".35" style="animation-duration:${(1.8 + (i % 5) * .3).toFixed(1)}s;animation-delay:-${(i * .37 % 2).toFixed(2)}s"/>` +
      `<rect x="${f(bx - 5)}" y="${f(by - 1)}" width="10" height="9" fill="#2A3A2A"/><ellipse cx="${f(bx)}" cy="${f(by + 16)}" rx="8.5" ry="12" fill="${c}" ${ink(3)}/>`;
  }
  return wire + b;
}
export const T = (x, y, s, o = {}) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})${o.rot ? ` rotate(${o.rot} 100 220)` : ""}"${o.cls ? ` class="${o.cls}"` : ""}>${timmy(o)}</g>`;
/* the big stat at a scene's top left: the number, and a line under it */
export function stat(x, y, big, line, o = {}){
  return `<text class="fr ${o.cls || ""}" x="${x}" y="${y}" font-size="${o.size || 190}" fill="${o.fill || CREAM}" stroke="${INK}" stroke-width="12" paint-order="stroke" stroke-linejoin="round">${big}</text>` +
    (line ? `<text class="nu ${o.lcls || ""}" x="${x + 6}" y="${y + (o.gap || 74)}" font-size="${o.lsize || 54}" fill="${o.lfill || GOLD}" stroke="${o.lstroke === false ? "none" : INK}" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${line}</text>` : "");
}
export function clock(cx, cy, r, cls){
  let s = `<circle cx="${cx}" cy="${cy}" r="${r + 14}" fill="#8A5A3A" ${ink(7)}/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${CREAM}" ${ink(5)}/>`;
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r1 = r * (i % 3 ? .86 : .78); s += `<path d="M${f(cx + Math.sin(a) * r1)} ${f(cy - Math.cos(a) * r1)} L${f(cx + Math.sin(a) * r * .94)} ${f(cy - Math.cos(a) * r * .94)}" ${ink(i % 3 ? 4 : 7)}/>`; }
  s += `<g class="${cls}-h" data-cx="${cx}" data-cy="${cy}"><path d="M${cx} ${cy} L${cx} ${f(cy - r * .5)}" ${ink(11)}/></g>`;
  s += `<g class="${cls}-m" data-cx="${cx}" data-cy="${cy}"><path d="M${cx} ${cy} L${cx} ${f(cy - r * .78)}" ${ink(7)}/></g>`;
  s += `<circle cx="${cx}" cy="${cy}" r="9" fill="${RED}" ${ink(4)}/>`;
  return s;
}
export function desk(x0, x1, y){
  return `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="44" rx="8" fill="#9A6740" ${ink(7)}/><path d="M${x0 + 16} ${y + 12} H${x1 - 30}" stroke="#C4915F" stroke-width="5" stroke-linecap="round"/>` +
    `<rect x="${x0 + 30}" y="${y + 44}" width="${x1 - x0 - 60}" height="${BY + BH - y}" fill="#6E4A30" ${ink(7)}/>` +
    `<path d="M${x0 + 70} ${y + 110} H${x0 + 330} M${x1 - 330} ${y + 110} H${x1 - 70}" ${ink(6)}/><circle cx="${x0 + 200}" cy="${y + 140}" r="9" fill="${C.gold}" ${ink(4)}/><circle cx="${x1 - 200}" cy="${y + 140}" r="9" fill="${C.gold}" ${ink(4)}/>`;
}
export function openBook(cx, y, w, c = RED){
  const h = w * .2;
  return `<path d="M${f(cx - w / 2 - 10)} ${f(y + h + 8)} L${f(cx - w / 2 + 14)} ${f(y - 4)} L${cx} ${f(y + 6)} L${f(cx + w / 2 - 14)} ${f(y - 4)} L${f(cx + w / 2 + 10)} ${f(y + h + 8)} Z" fill="${c}" ${ink(6)}/>` +
    `<path d="M${f(cx - w / 2)} ${f(y + h)} L${f(cx - w / 2 + 20)} ${f(y - 14)} Q${f(cx - w / 4)} ${f(y - 26)} ${cx} ${f(y - 8)} L${cx} ${f(y + h - 2)} Q${f(cx - w / 4)} ${f(y + h - 16)} ${f(cx - w / 2)} ${f(y + h)} Z" fill="#FFFDF6" ${ink(5)}/>` +
    `<path d="M${f(cx + w / 2)} ${f(y + h)} L${f(cx + w / 2 - 20)} ${f(y - 14)} Q${f(cx + w / 4)} ${f(y - 26)} ${cx} ${f(y - 8)} L${cx} ${f(y + h - 2)} Q${f(cx + w / 4)} ${f(y + h - 16)} ${f(cx + w / 2)} ${f(y + h)} Z" fill="#F3EBDD" ${ink(5)}/>` +
    [0, 1, 2].map((i) => `<path d="M${f(cx - w * .4)} ${f(y + i * h * .28 - 2)} Q${f(cx - w * .22)} ${f(y + i * h * .28 - 10)} ${f(cx - w * .06)} ${f(y + i * h * .28 + 2)} M${f(cx + w * .06)} ${f(y + i * h * .28 + 2)} Q${f(cx + w * .22)} ${f(y + i * h * .28 - 10)} ${f(cx + w * .4)} ${f(y + i * h * .28 - 2)}" stroke="#B9AFA2" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join("");
}
export function mugOnDesk(x, y, c = SCARF){
  return `<g class="fx-steam"><path d="M${x - 8} ${y - 66} c-10 -14 10 -22 0 -38 M${x + 12} ${y - 62} c-10 -14 10 -22 0 -38" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>` +
    `<path d="M${x + 30} ${y - 46} C${x + 56} ${y - 48} ${x + 56} ${y - 12} ${x + 28} ${y - 14}" fill="none" ${ink(13)}/><path d="M${x + 30} ${y - 46} C${x + 56} ${y - 48} ${x + 56} ${y - 12} ${x + 28} ${y - 14}" fill="none" stroke="${c}" stroke-width="5"/>` +
    `<path d="M${x - 32} ${y - 60} H${x + 34} L${x + 30} ${y} H${x - 28} Z" fill="${c}" ${ink(6)}/><ellipse cx="${x + 1}" cy="${y - 60}" rx="33" ry="7" fill="#5A3020" ${ink(5)}/>`;
}
export function windowNight(x, y, w, h, id){
  return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#111A44"/><stop offset="1" stop-color="#3C4688"/></linearGradient></defs>` +
    `<rect x="${x - 22}" y="${y - 22}" width="${w + 44}" height="${h + 44}" rx="6" fill="#F3E6D0" ${ink(8)}/>` +
    `<g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}s)"/>${stars(18, x, x + w, y, y + h * .6)}` +
    `<path d="M${x} ${y + h * .82} Q${x + w * .3} ${y + h * .7} ${x + w * .6} ${y + h * .8} T${x + w} ${y + h * .76} V${y + h} H${x} Z" fill="#E8F0F8"/>${snow(26, x - 20, x + w + 20, y - 20, y + h + 10, { speed: 60 })}</g>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" ${ink(7)}/><path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke="#F3E6D0" stroke-width="16"/><path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" fill="none" ${ink(4)} opacity=".5"/>`;
}

export { INK, C };
