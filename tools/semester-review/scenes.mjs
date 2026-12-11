/* The scenes inside the ornaments (Sam: "The Christmas tree can be used to transition each scene zooming into
   ornaments"): the title inside the star, the hours (the gold ornament), the nukes (the red one) and the hall of fame
   (the silver one), with the hubs' list that hangs beside the tree, the gift tags that name each section and the end
   card. Each scene is drawn on a 1920 x 1080 frame whose backdrop runs well past it on every side, because inside an
   ornament the camera sees a circle as wide as the frame's diagonal (compose.mjs).

   Nothing here knows the time: what moves carries a class or a data- attribute, and compose.mjs moves it from
   out/timeline.json. Names come in as arguments (names.local.json, or names.example.json's made-up ones): this file
   holds none. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { INK, C } from "../figures/site/style.mjs";
import { timmy, hat, RED, RED_SHADE, FUR, SCARF } from "./timmy.mjs";
import { HUB_COLOR, emblem, bauble, shade } from "./room.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
import { blastScene } from "./blast.mjs";
import { ink, f, esc, reseed, rnd, CREAM, GOLD, BX, BY, BW, BH, snow, stars, sparkle, bulbs, T, stat, clock, desk, openBook, mugOnDesk, windowNight } from "./kit.mjs";
export { snow, sparkle };
/* ---------- the eggs' own art, from widget/eggs.js (the Golden Probe and the Tooth Fairy) ---------- */
function eggArt(){
  const src = fs.readFileSync(path.join(root, "widget/eggs.js"), "utf8");
  const a = src.indexOf("var UID = 0;"), b = src.indexOf("/* ================= Holidays");
  const box = {};
  vm.runInContext(src.slice(a, b) + "; this.probeArt = probeArt; this.fairyArt = fairyArt; this.FAIRY_LOOKS = FAIRY_LOOKS;", vm.createContext(box));
  return { probe: box.probeArt(), fairy: box.fairyArt(box.FAIRY_LOOKS[0]) };
}
const EGGS = eggArt();

/* ================= the title, inside the star ================= */
const letters = (w, cls = "") => w.split("").map((c) => `<span class="${cls}">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
export function titleScene(){
  reseed(21);
  const bg = `<svg class="bg" viewBox="0 0 1920 1080"><defs><radialGradient id="tiSky" cx=".5" cy=".46" r=".62"><stop offset="0" stop-color="#34407F"/><stop offset=".55" stop-color="#1A2253"/><stop offset="1" stop-color="#0A0E2C"/></radialGradient>` +
    `<radialGradient id="tiGlow"><stop offset="0" stop-color="#FFE39A" stop-opacity=".5"/><stop offset="1" stop-color="#FFE39A" stop-opacity="0"/></radialGradient></defs>` +
    `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="url(#tiSky)"/><circle cx="960" cy="520" r="760" fill="url(#tiGlow)" class="ti-glow"/>` +
    stars(110, -260, 2180, -560, 1640, 16) +
    /* sprigs of holly in the corners */
    holly(170, 150, 1.4, -20) + holly(1750, 150, 1.4, 200) + holly(170, 930, 1.4, 20) + holly(1750, 930, 1.4, 160) +
    snow(90, -260, 2180, -600, 1700, { speed: 80 }) + `</svg>`;
  return bg + `<div class="ti-wrap"><div class="ti-kick">Study Hubs · Fall 2026</div>` +
    `<div class="ti-big">${letters("The Semester", "tl")}</div><div class="ti-big2">${letters("in Review", "tl")}</div>` +
    `<svg class="ti-rule" viewBox="0 0 900 60" width="900" height="60"><path d="M40 30 H380 M520 30 H860" stroke="${GOLD}" stroke-width="8" stroke-linecap="round"/>${hollyBits(450, 30, 1)}</svg></div>`;
}
function hollyBits(x, y, s){
  const leaf = (a) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0 C8 -6 14 -4 20 -12 C22 -6 28 -6 34 -10 C32 -2 36 2 44 2 C36 6 34 10 36 16 C30 12 24 12 20 18 C16 10 8 8 0 0 Z" fill="#2E8B57" ${ink(3.5)}/>`;
  return leaf(-160) + leaf(-20) + `<circle cx="${x - 6}" cy="${y + 4}" r="${9 * s}" fill="${RED}" ${ink(3.5)}/><circle cx="${x + 8}" cy="${y + 6}" r="${9 * s}" fill="${RED}" ${ink(3.5)}/><circle cx="${x + 1}" cy="${y - 7}" r="${9 * s}" fill="${RED}" ${ink(3.5)}/>`;
}
function holly(x, y, s, a){ return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})" opacity=".85">${hollyBits(0, 0, 1)}</g>`; }

/* ================= the hubs' list: a gift tag beside the tree, and its back with the totals ================= */
export function hubsTag(hubs){
  const rows = hubs.map((h, i) => {
    const c = HUB_COLOR[h.id];
    const b = `<svg viewBox="-34 -40 68 76" width="58" height="64">${bauble(0, 0, 26, c, shade(c, .72), emblem(h.id, -1, 1, 26 * .062, shade(c, .5)))}</svg>`;
    return `<li data-i="${i}"><span class="bb">${b}</span><span class="nm">${esc(h.name)}</span><span class="dt">${esc(h.date)}</span></li>`;
  }).join("");
  return `<div id="hubtag"><div class="str"></div><div class="tg">` +
    `<div class="face front"><div class="hole"></div><h2>Eleven hubs</h2><ol>${rows}</ol></div>` +
    `<div class="face back"><div class="hole"></div><div class="lbl">You answered</div><div class="num" id="n-ans">0</div><div class="lbl2">questions</div>` +
    `<div class="ring"><svg viewBox="0 0 200 200" width="200" height="200"><circle cx="100" cy="100" r="80" fill="none" stroke="#E9DFCC" stroke-width="26"/>` +
    `<circle id="n-ring" cx="100" cy="100" r="80" fill="none" stroke="${C.green}" stroke-width="26" stroke-dasharray="0 503" transform="rotate(-90 100 100)"/>` +
    `<circle cx="100" cy="100" r="93" fill="none" ${ink(5)}/><circle cx="100" cy="100" r="67" fill="none" ${ink(5)}/></svg><div class="pc"><b id="n-pc">0%</b><span>right</span></div></div></div>` +
    `</div></div>`;
}

/* ================= the hours: panels.mjs ================= */
export { timeScene, STRIP, ORBIT } from "./panels.mjs";

/* ================= the nukes: the war room, the countdown, the blast, and what was left after ================= */
export const HUB_SHORT = { "hepatobiliary": "GI Exam 2", "msk-exam3": "MSK 3", "pcd-exam3": "Fixed Pros 3", "msk-exam4": "MSK 4", "heme-endo-exam1": "Heme & Endo 1",
  "pcd-implants-exam1": "Implants 1", "heme-endo-exam2": "Heme & Endo 2", "occlusion": "Occlusion", "perio": "Perio", "heme-endo-exam3": "Heme & Endo 3", "review-of-systems": "Review of Systems" };
const MONTHS = [["SEP", 9, 30], ["OCT", 10, 31], ["NOV", 11, 30], ["DEC", 12, 31]];
/* where a date sits on the war room's calendar (2026: Sep 1 is a Tuesday) */
export function calCell(mm, dd){
  const mi = MONTHS.findIndex((m) => m[1] === mm), first = new Date(Date.UTC(2026, mm - 1, 1)).getUTCDay();
  const k = first + dd - 1, col = k % 7, row = Math.floor(k / 7);
  return { x: 370 + mi * 310 + col * 38 + 19, y: 196 + row * 34 + 17 };
}
export function nukesScene(N){
  reseed(41);
  let s = `<defs><radialGradient id="nkBeam" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#FF4040" stop-opacity=".6"/><stop offset="1" stop-color="#FF4040" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="nkBg" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#1D2742"/><stop offset="1" stop-color="#0A0E1C"/></radialGradient>` +
    `<radialGradient id="nkBtn"><stop offset="0" stop-color="#FF6A6A" stop-opacity=".8"/><stop offset="1" stop-color="#FF2020" stop-opacity="0"/></radialGradient></defs>`;
  /* the room */
  s += `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="url(#nkBg)"/>`;
  for (let x = -260; x < 2200; x += 160) s += `<rect x="${x}" y="-40" width="150" height="900" fill="#141C33" stroke="#0A0E1C" stroke-width="6"/><circle cx="${x + 16}" cy="20" r="5" fill="#2A3556"/><circle cx="${x + 134}" cy="20" r="5" fill="#2A3556"/>`;
  s += `<rect x="${BX}" y="860" width="${BW}" height="${BY + BH - 860}" fill="#0B0F1E"/>`;
  /* the light on the room: dark at first, the alarm's red; the screen glows through it */
  s += `<rect class="nk-red" x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="#FF1E2E" opacity="0" style="mix-blend-mode:multiply"/>` +
    `<rect class="nk-dark" x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="#020308" opacity="0"/>`;
  /* the beacons' beams sweeping the walls */
  s += [[120, 90], [1800, 90]].map(([x, y]) => `<g class="nk-beam" data-x="${x}" data-y="${y}" style="mix-blend-mode:screen"><path d="M${x} ${y} L${x + 1500} ${y - 260} L${x + 1500} ${y + 260} Z" fill="url(#nkBeam)" opacity="0"/></g>`).join("");
  /* the big screen */
  s += `<rect x="300" y="56" width="1320" height="650" rx="26" fill="#2A3348" ${ink(10)}/><rect x="324" y="80" width="1272" height="602" rx="14" fill="#06121E" ${ink(5)}/>` +
    `<g class="nk-scr" style="font-family:VT323">` +
    `<g class="nk-boot"><rect x="324" y="370" width="1272" height="12" fill="#9CFFC9"/></g>` +
    `<g class="nk-streak"><text x="960" y="200" font-size="70" fill="#7CF0A0" text-anchor="middle" class="vt">STREAK</text>` +
    `<text class="vt nk-sn" x="960" y="430" font-size="260" fill="#FFD84A" text-anchor="middle">000</text>` +
    `<text class="vt" x="960" y="500" font-size="54" fill="#7CF0A0" text-anchor="middle">RIGHT IN A ROW</text>` +
    Array.from({ length: 50 }, (_, i) => `<rect class="nk-tick" x="${f(400 + i * 22.4)}" y="540" width="16" height="44" fill="#FFD84A" opacity=".15"/>`).join("") +
    `<text class="vt nk-x11" x="960" y="650" font-size="66" fill="#FF6A6A" text-anchor="middle" opacity="0">×11 LAUNCHES</text></g>` +
    `<g class="nk-cal" style="display:none">${calendar()}${N.launches.map((l, i) => strikeMark(l, i)).join("")}` +
    `<g class="nk-log">${N.launches.map((l, i) => logRow(l, i)).join("")}</g>` +
    `<g class="nk-roll" style="display:none"><text class="vt" x="960" y="470" font-size="40" fill="#7CF0A0" text-anchor="middle">ROLL CALL</text>${N.roll.map((r, i) => rollRow(r, i)).join("")}</g>` +
    `<g class="nk-eve" opacity="0"><rect x="420" y="410" width="1080" height="96" fill="#B3121E" stroke="#FFD84A" stroke-width="6"/><text class="vt" x="960" y="476" font-size="66" fill="#FFF3B0" text-anchor="middle">THE DAY BEFORE THE PERIO FINAL</text></g></g>` +
    `<g class="nk-flash" opacity="0"><rect x="324" y="80" width="1272" height="602" fill="#fff"/></g>` +
    `<rect x="324" y="80" width="1272" height="602" rx="14" fill="none" stroke="#9CFFC9" stroke-width="2" opacity=".18"/>` +
    Array.from({ length: 50 }, (_, i) => `<path d="M324 ${f(84 + i * 12)} H1596" stroke="#000" stroke-width="3" opacity=".22"/>`).join("") + `</g>`;
  /* the beacons */
  s += [[120, 90], [1800, 90]].map(([x, y]) => `<rect x="${x - 46}" y="${y - 8}" width="92" height="40" rx="8" fill="#3B3B46" ${ink(6)}/><path class="nk-dome" d="M${x - 36} ${y - 8} A36 40 0 0 1 ${x + 36} ${y - 8} Z" fill="#7A1A1A" ${ink(6)}/>`).join("");
  /* Timmy at the console, in a headset */
  s += T(16, 592, 2.05, { id: "nk", talk: true, headset: true });
  /* the console, with the button */
  s += `<path d="M${BX} 880 L2220 880 L2220 ${BY + BH} L${BX} ${BY + BH} Z" fill="#232B3D" ${ink(8)}/><path d="M${BX} 900 H2220" stroke="#3A4560" stroke-width="10"/>`;
  for (let i = 0; i < 26; i++) { const x = 560 + i * 34, c = ["#7CF0A0", "#FFD84A", "#5EC8FF", "#FF5A5F"][i % 4]; s += `<rect class="fx-tw" x="${x}" y="950" width="22" height="14" rx="3" fill="${c}" style="animation-duration:${(0.7 + (i % 5) * .23).toFixed(2)}s;animation-delay:-${(i * .31 % 1.4).toFixed(2)}s"/>`; }
  for (let i = 0; i < 6; i++) s += `<circle cx="${620 + i * 120}" cy="1010" r="18" fill="#3B3B46" ${ink(5)}/><path d="M${620 + i * 120} 1010 l${f(Math.cos(i) * 14)} ${f(Math.sin(i) * 14)}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
  s += `<g transform="translate(1560 960)"><circle class="nk-bglow" r="200" fill="url(#nkBtn)" opacity="0"/><rect x="-120" y="-40" width="240" height="90" rx="14" fill="#F2C94C" ${ink(7)}/>` +
    Array.from({ length: 7 }, (_, i) => `<path d="M${-110 + i * 36} 48 L${-84 + i * 36} -38" stroke="${INK}" stroke-width="14"/>`).join("") + `<rect x="-120" y="-40" width="240" height="90" rx="14" fill="none" ${ink(7)}/>` +
    `<ellipse cx="0" cy="-36" rx="86" ry="26" fill="#3B3B46" ${ink(6)}/><g class="nk-btn"><path d="M-66 -38 C-66 -96 66 -96 66 -38 Z" fill="#E5262E" ${ink(7)}/><path d="M-40 -66 C-30 -80 0 -84 18 -80" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".6"/></g>` +
    `<g class="nk-guard"><path d="M-84 -36 C-84 -120 84 -120 84 -36 Z" fill="#BFE6FF" fill-opacity=".35" ${ink(5)}/><path d="M-50 -90 C-30 -104 0 -106 20 -102" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".7"/></g></g>`;
  /* the same light on Timmy and the console, a little softer (the screen's glow is on them) */
  s += `<path class="nk-red2" d="M${BX} ${BY} H2220 V${BY + BH} H${BX} Z M324 80 V682 H1596 V80 Z" fill-rule="evenodd" fill="#FF1E2E" opacity="0" style="mix-blend-mode:multiply"/>` +
    `<path class="nk-dark2" d="M${BX} ${BY} H2220 V${BY + BH} H${BX} Z M324 80 V682 H1596 V80 Z" fill-rule="evenodd" fill="#020308" opacity="0"/>`;
  /* the countdown: a trefoil turning, the numbers punching in */
  s += `<g class="nk-count" style="display:none"><rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="#140406"/>` +
    `<circle cx="960" cy="500" r="520" fill="url(#nkBtn)" class="nk-cglow"/>` +
    `<defs><pattern id="nkHaz" class="nk-hazp" width="72" height="72" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="36" height="72" fill="#F7C934"/><rect x="36" width="36" height="72" fill="#1A1416"/></pattern></defs>` +
    `<rect x="${BX}" y="-20" width="${BW}" height="62" fill="url(#nkHaz)"/><path d="M${BX} 42 H${BX + BW}" ${ink(6)}/>` +
    `<rect x="${BX}" y="1018" width="${BW}" height="90" fill="url(#nkHaz)"/><path d="M${BX} 1018 H${BX + BW}" ${ink(6)}/>` +
    Array.from({ length: 60 }, (_, i) => `<path class="nk-tk" data-i="${i}" d="M960 ${i % 5 ? 52 : 40} V${i % 5 ? 76 : 80}" stroke="#3A1010" stroke-width="${i % 5 ? 6 : 10}" stroke-linecap="round" transform="rotate(${i * 6} 960 500)"/>`).join("") +
    `<text class="vt" x="250" y="470" font-size="64" fill="#FF5A5F" text-anchor="middle" letter-spacing="4">T-MINUS</text><text class="vt nk-tm" x="250" y="560" font-size="96" fill="#FFD84A" text-anchor="middle">00:03</text>` +
    `<text class="vt nk-arm" x="1670" y="470" font-size="64" fill="#FF5A5F" text-anchor="middle" letter-spacing="4">ARMED</text><text class="vt" x="1670" y="540" font-size="44" fill="#B98A8A" text-anchor="middle">LAUNCH SEQUENCE</text>` +
    `<g class="nk-tre">${trefoil(960, 500, 330)}</g>` +
    `<circle cx="960" cy="500" r="400" fill="none" stroke="#3A1010" stroke-width="22"/><circle class="nk-cring" cx="960" cy="500" r="400" fill="none" stroke="#FF3B3B" stroke-width="22" stroke-dasharray="2513 2513" transform="rotate(-90 960 500)"/>` +
    `<circle class="nk-pulse" cx="960" cy="500" r="200" fill="none" stroke="#FFD84A" stroke-width="10" opacity="0"/>` +
    `<circle cx="960" cy="500" r="150" fill="#1A1416" stroke="#F7C934" stroke-width="10"/>` +
    `<text class="fr nk-digit" x="960" y="610" font-size="300" fill="${CREAM}" stroke="${INK}" stroke-width="16" paint-order="stroke" text-anchor="middle">3</text></g>`;
  /* the blast */
  s += `<g class="nk-blast" style="display:none">${blastScene()}</g>`;
  /* after it: the snow comes down on the three who unlocked one and never launched, and the longest run */
  s += `<g class="nk-after" style="display:none"><rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="#EAF2FA"/>` +
    `<path d="M${BX} 860 Q400 820 960 850 T2220 840 V${BY + BH} H${BX} Z" fill="#fff" ${ink(6)}/>` + snow(120, BX, BX + BW, BY, 1200, { color: "#A9C3DE", speed: 60 }) +
    `<g class="nk-ahd" opacity="0"><text class="fr" x="960" y="200" font-size="84" fill="${INK}" text-anchor="middle">Armed it. Never pressed it.</text>` +
    `<path d="M700 236 H1220" stroke="${RED}" stroke-width="6" stroke-linecap="round"/></g>` + N.unlocks.map((u, i) => unlockCard(u, i)).join("") + runBoard(N.run) + `</g>`;
  s += `<rect class="nk-white" x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="#fff" opacity="0"/>`;
  return `<svg class="bg" viewBox="0 0 1920 1080"><g class="nk-shake">${s}</g></svg>`;
}
function calendar(){
  let s = "";
  MONTHS.forEach(([nm, mm, days], mi) => {
    const x0 = 370 + mi * 310;
    s += `<text class="vt" x="${x0 + 133}" y="150" font-size="42" fill="#7CF0A0" text-anchor="middle">${nm}</text>`;
    "SMTWTFS".split("").forEach((d, c) => { s += `<text class="vt" x="${x0 + c * 38 + 19}" y="184" font-size="26" fill="#4FB884" text-anchor="middle">${d}</text>`; });
    for (let d = 1; d <= days; d++) { const p = calCell(mm, d); s += `<rect x="${p.x - 16}" y="${p.y - 14}" width="32" height="28" fill="#0E2A22" stroke="#2E7A5C" stroke-width="2"/><text class="vt" x="${p.x}" y="${p.y + 9}" font-size="26" fill="#6FE0A6" text-anchor="middle">${d}</text>`; }
  });
  return s;
}
function strikeMark(l, i){
  const [mm, dd] = l.date.split("-").map(Number), p = calCell(mm, dd), off = l.dup ? 10 : 0;
  return `<g class="nk-strike" data-i="${i}" data-x="${p.x + off}" data-y="${p.y - off}" opacity="0"><rect x="${p.x - 16}" y="${p.y - 14}" width="32" height="28" fill="#B3121E"/>` +
    `<circle class="nk-ring" cx="${p.x + off}" cy="${p.y - off}" r="20" fill="none" stroke="#FFD84A" stroke-width="5"/>` +
    `<g transform="translate(${p.x + off} ${p.y - off})">${mushroom(.42)}</g></g>`;
}
function mushroom(k){
  return `<g transform="scale(${k})"><path d="M-10 30 L-8 -6 L8 -6 L10 30 Z" fill="#FFB547" ${ink(4)}/><circle cx="-18" cy="-14" r="16" fill="#FF8A3D" ${ink(4)}/><circle cx="18" cy="-14" r="16" fill="#FF8A3D" ${ink(4)}/><circle cx="0" cy="-24" r="20" fill="#FFD84A" ${ink(4)}/><path d="M-34 32 H34" ${ink(5)}/></g>`;
}
function logRow(l, i){
  const col = i < 6 ? 0 : 1, row = i % 6, x = 400 + col * 620, y = 446 + row * 40;
  const when = l.date.split("-").map(Number), mo = MONTHS.find((m) => m[1] === when[0])[0];
  return `<text class="vt nk-row" data-i="${i}" x="${x}" y="${y}" font-size="32" fill="#FFD84A" opacity="0">${mo} ${String(when[1]).padStart(2, "0")}${l.time ? " " + esc(l.time.replace(" ", "")) : ""} <tspan fill="#E8FFF2">${esc(l.name.toUpperCase())}</tspan> <tspan fill="#7CF0A0">${esc(HUB_SHORT[l.hub] || l.hub)}</tspan></text>`;
}
function rollRow(r, i){
  const col = i < 4 ? 0 : 1, row = i % 4, x = 400 + col * 620, y = 530 + row * 42;
  return `<g class="nk-rr" data-i="${i}" opacity="0"><text class="vt" x="${x}" y="${y}" font-size="42" fill="#E8FFF2">${esc(r.name.toUpperCase())}</text>` +
    `<g class="nk-stamp" data-x="${x + 420}" data-y="${y - 12}"><rect x="${x + 380}" y="${y - 34}" width="${r.n > 1 ? 86 : 66}" height="40" rx="6" fill="none" stroke="${r.n > 1 ? "#FF5A5F" : "#FFD84A"}" stroke-width="4"/>` +
    `<text class="vt" x="${x + 380 + (r.n > 1 ? 43 : 33)}" y="${y - 2}" font-size="38" fill="${r.n > 1 ? "#FF5A5F" : "#FFD84A"}" text-anchor="middle">×${r.n}</text></g></g>`;
}
function trefoil(cx, cy, r){
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#F7C934" ${ink(12)}/>`;
  for (let i = 0; i < 3; i++) {
    const a0 = (-90 + i * 120 - 30) * Math.PI / 180, a1 = (-90 + i * 120 + 30) * Math.PI / 180, r0 = r * .24, r1 = r * .86;
    s += `<path d="M${f(cx + Math.cos(a0) * r0)} ${f(cy + Math.sin(a0) * r0)} L${f(cx + Math.cos(a0) * r1)} ${f(cy + Math.sin(a0) * r1)} A${r1} ${r1} 0 0 1 ${f(cx + Math.cos(a1) * r1)} ${f(cy + Math.sin(a1) * r1)} L${f(cx + Math.cos(a1) * r0)} ${f(cy + Math.sin(a1) * r0)} A${r0} ${r0} 0 0 0 ${f(cx + Math.cos(a0) * r0)} ${f(cy + Math.sin(a0) * r0)} Z" fill="#1A1416"/>`;
  }
  return s + `<circle cx="${cx}" cy="${cy}" r="${f(r * .16)}" fill="#1A1416"/>`;
}
function unlockCard(u, i){
  const cx = 480 + i * 480, y = 300;
  return `<g class="nk-uc" data-i="${i}" data-cx="${cx}" data-cy="${y + 200}" opacity="0"><rect x="${cx - 200}" y="${y}" width="400" height="420" rx="30" fill="#FFFDF6" ${ink(8)}/>` +
    `<g transform="translate(${cx} ${y + 170})"><rect x="-80" y="-6" width="160" height="56" rx="10" fill="#F2C94C" ${ink(6)}/><path d="M-56 -6 C-56 -76 56 -76 56 -6 Z" fill="#E5262E" ${ink(6)}/>` +
    `<path d="M-30 -48 C-20 -58 0 -60 14 -58" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".6"/>` +
    `<path d="M-74 -8 C-74 -100 74 -100 74 -8 Z" fill="#BFE6FF" fill-opacity=".3" ${ink(5)} transform="translate(46 -70) rotate(38)"/>` +
    `<g transform="translate(-118 -60)"><rect x="-26" y="-4" width="52" height="42" rx="8" fill="${C.gold}" ${ink(5)}/><path d="M-14 -4 V-20 C-14 -40 18 -40 18 -22" fill="none" ${ink(7)}/><circle cx="0" cy="14" r="6" fill="${INK}"/></g></g>` +
    `<text class="nu" x="${cx}" y="${y + 300}" font-size="${u.name.length > 13 ? 38 : 44}" fill="${INK}" text-anchor="middle">${esc(u.name)}</text>` +
    `<text class="nu" x="${cx}" y="${y + 350}" font-size="28" fill="#8E7F8C" text-anchor="middle">unlocked · never launched</text>` +
    (u.note ? `<g transform="translate(${cx + 150} ${y + 30}) rotate(12)"><rect x="-74" y="-30" width="148" height="60" rx="30" fill="${RED}" ${ink(5)}/><text class="nu" x="0" y="12" font-size="32" fill="#fff" text-anchor="middle">${esc(u.note)}</text></g>` : "") + `</g>`;
}
function runBoard(run){
  return `<g class="nk-run" opacity="0"><g transform="translate(960 220)"><rect x="-230" y="-44" width="460" height="88" rx="44" fill="${RED}" ${ink(7)}/><text class="nu" x="0" y="16" font-size="46" fill="#fff" text-anchor="middle">${esc(run.name)}</text></g>` +
    `<text class="fr nk-rn" x="960" y="560" font-size="300" fill="${C.gold}" stroke="${INK}" stroke-width="16" paint-order="stroke" text-anchor="middle">0</text>` +
    `<text class="nu" x="960" y="650" font-size="60" fill="${INK}" text-anchor="middle">in a row</text>` +
    `<rect x="300" y="700" width="1320" height="54" rx="27" fill="#fff" ${ink(7)}/><rect class="nk-rbar" x="306" y="706" width="0" height="42" rx="21" fill="#FF8A3D"/>` +
    `<g class="nk-flame"><path d="M0 -60 C24 -34 30 -14 20 6 C14 18 -14 18 -20 6 C-30 -14 -10 -26 0 -60 Z" fill="#FF8A3D" ${ink(5)}/><path d="M0 -26 C10 -14 12 -4 6 4 C2 10 -6 10 -8 4 C-12 -4 -4 -12 0 -26 Z" fill="#FFD84A"/></g></g>`;
}

/* ================= the hall of fame: a stage, three presents for the top three, then the quick hits ================= */
export const PODIUM = [{ x: 960, top: 450, w: 330, c: C.gold, c2: C.goldShade, rib: RED }, { x: 560, top: 540, w: 300, c: "#C9D3DD", c2: "#8E98A3", rib: "#3F8DB0" }, { x: 1360, top: 610, w: 300, c: C.bronze, c2: C.bronzeShade, rib: SCARF }];
export function hallScene(N){
  reseed(51);
  let s = `<defs><linearGradient id="hlSpot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".5"/><stop offset="1" stop-color="#FFF3C4" stop-opacity=".05"/></linearGradient></defs>`;
  s += `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="#5A0F1C"/>`;
  for (let x = -300; x < 2240; x += 90) s += `<path d="M${x} ${BY} V830" stroke="#7E1626" stroke-width="44"/><path d="M${x + 30} ${BY} V830" stroke="#9A2232" stroke-width="10" opacity=".7"/>`;
  s += `<path d="M${BX} ${BY} H2220 V90 ${Array.from({ length: 22 }, (_, i) => `Q${2220 - i * 120 - 60} 170 ${2220 - (i + 1) * 120} 90`).join(" ")} Z" fill="#8E1B2D" ${ink(7)}/>` +
    `<path d="M${BX} 96 ${Array.from({ length: 22 }, (_, i) => `Q${BX + i * 120 + 60} 176 ${BX + (i + 1) * 120} 96`).join(" ")}" stroke="${C.gold}" stroke-width="10" fill="none"/>`;
  s += bulbs(-200, 2120, 150, 26, 110);
  s += `<rect x="${BX}" y="830" width="${BW}" height="${BY + BH - 830}" fill="#8A5532"/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M${BX} ${850 + i * 50} H2220" stroke="#6E4226" stroke-width="5"/>`;
  s += `<path d="M${BX} 830 H2220" ${ink(8)}/>`;
  s += `<g class="hl-stage">`;
  PODIUM.forEach((p, i) => { s += `<path class="hl-spot" data-i="${i}" d="M${p.x - 60} -60 L${p.x + 60} -60 L${p.x + p.w * .7} 880 L${p.x - p.w * .7} 880 Z" fill="url(#hlSpot)" opacity="0" style="mix-blend-mode:screen"/>`; });
  PODIUM.forEach((p, i) => { s += present(p, i, N.top[i]); });
  s += `</g>`;
  /* the quick hits */
  const hits = [
    { n: 252, l: "Tooth Fairy catches", art: `<g transform="translate(-74 -66) scale(2.3)">${svgInner(EGGS.fairy)}</g>` },
    { n: 61, l: "Golden Probes found", art: `<g transform="translate(-70 -70) scale(2.9)">${svgInner(EGGS.probe)}</g>` },
    { n: 659, l: "questions for Timmy", art: chatArt() },
    { n: 6, l: "of your ideas shipped", art: bulbArt() }
  ];
  s += hits.map((h, i) => `<g class="hl-hit" data-i="${i}" data-n="${h.n}" opacity="0"><g transform="translate(${140 + i * 420} 150)"><rect x="0" y="0" width="390" height="260" rx="28" fill="#FFFDF6" ${ink(8)}/>` +
    `<g transform="translate(96 112)">${h.art}</g><text class="fr hl-hn" x="${h.n > 99 ? 290 : 270}" y="140" font-size="${h.n > 99 ? 104 : 120}" fill="${INK}" text-anchor="middle">0</text>` +
    `<text class="nu" x="195" y="226" font-size="30" fill="#8E7F8C" text-anchor="middle">${h.l}</text></g></g>`).join("");
  s += `<g class="hl-conf">${Array.from({ length: 60 }, (_, i) => `<rect class="hl-cf" data-i="${i}" width="${14 + (i % 3) * 6}" height="${8 + (i % 2) * 8}" rx="3" fill="${["#FFD95A", "#F7A3BA", "#8FD0F2", "#9BE3B8", "#FFB86B", "#E5484D"][i % 6]}" ${ink(2.5)} opacity="0"/>`).join("")}</g>`;
  return `<svg class="bg" viewBox="0 0 1920 1080">${s}</svg>`;
}
function svgInner(svg){ return svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, ""); }
function present(p, i, who){
  const h = 830 - p.top, x0 = p.x - p.w / 2;
  let s = `<g class="hl-pod" data-i="${i}" data-x="${p.x}" data-y="830">`;
  s += `<rect x="${x0}" y="${p.top}" width="${p.w}" height="${h}" rx="10" fill="${p.c}" ${ink(8)}/><rect x="${x0 + p.w * .7}" y="${p.top}" width="${p.w * .3}" height="${h}" fill="${p.c2}" opacity=".45"/>` +
    `<rect x="${x0 - 14}" y="${p.top - 10}" width="${p.w + 28}" height="58" rx="10" fill="${p.c}" ${ink(8)}/>` +
    `<rect x="${p.x - 22}" y="${p.top - 10}" width="44" height="${h + 10}" fill="${p.rib}" ${ink(5)}/>` +
    `<path d="M${p.x} ${p.top - 10} C${p.x - 70} ${p.top - 80} ${p.x - 110} ${p.top - 10} ${p.x} ${p.top - 10} C${p.x + 110} ${p.top - 10} ${p.x + 70} ${p.top - 80} ${p.x} ${p.top - 10} Z" fill="${p.rib}" ${ink(6)}/>` +
    `<circle cx="${p.x}" cy="${p.top + 120}" r="54" fill="#FFFDF6" ${ink(7)}/><text class="fr" x="${p.x}" y="${p.top + 152}" font-size="88" fill="${INK}" text-anchor="middle">${i + 1}</text>`;
  /* the tag over it */
  s += `<g class="hl-tag" data-i="${i}"><path d="M${p.x} ${p.top - 46} L${p.x} ${p.top - 120}" ${ink(5)}/>` +
    `<path d="M${p.x - 170} ${p.top - 300} H${p.x + 150} L${p.x + 190} ${p.top - 210} L${p.x + 150} ${p.top - 120} H${p.x - 170} Z" fill="#FFFDF6" ${ink(7)}/><circle cx="${p.x + 158}" cy="${p.top - 210}" r="10" fill="#5A0F1C" ${ink(4)}/>` +
    `<text class="nu" x="${p.x - 10}" y="${p.top - 230}" font-size="${who.name.length > 13 ? 36 : 42}" fill="${INK}" text-anchor="middle">${esc(who.name)}</text>` +
    `<text class="fr hl-xp" data-xp="${who.xp}" x="${p.x - 10}" y="${p.top - 160}" font-size="50" fill="${RED}" text-anchor="middle">0 XP</text></g>`;
  return s + `</g>`;
}
function chatArt(){
  return `<path d="M-64 -50 H64 Q84 -50 84 -30 V24 Q84 44 64 44 H-10 L-44 72 L-36 44 H-64 Q-84 44 -84 24 V-30 Q-84 -50 -64 -50 Z" fill="#8FD0F2" ${ink(6)}/>` +
    `<circle cx="-36" cy="-4" r="10" fill="${INK}"/><circle cx="0" cy="-4" r="10" fill="${INK}"/><circle cx="36" cy="-4" r="10" fill="${INK}"/>`;
}
function bulbArt(){
  return `<g class="hl-rays">${[0, 1, 2, 3, 4].map((i) => { const a = (-150 + i * 30) * Math.PI / 180; return `<path d="M${f(Math.cos(a) * 82)} ${f(Math.sin(a) * 82 - 10)} L${f(Math.cos(a) * 104)} ${f(Math.sin(a) * 104 - 10)}" ${ink(7)}/>`; }).join("")}</g>` +
    `<path d="M0 -70 C40 -70 62 -42 62 -12 C62 14 42 26 34 44 H-34 C-42 26 -62 14 -62 -12 C-62 -42 -40 -70 0 -70 Z" fill="${C.yellow}" ${ink(6)}/>` +
    `<rect x="-30" y="44" width="60" height="30" rx="6" fill="#B8BDC8" ${ink(5)}/><path d="M-30 58 H30" ${ink(4)}/><path d="M-18 -10 Q0 10 18 -10 M0 4 V40" fill="none" stroke="#E0A800" stroke-width="5" stroke-linecap="round"/>`;
}

/* ================= the gift tag that names each section, and the end card ================= */
export function giftTag(){
  return `<div id="gtag"><div class="str"></div><div class="tg"><div class="hole"></div><span class="k">Part</span><b></b></div></div>`;
}
export function endCard(){
  return `<div id="endc"><h1>${letters("Happy holidays.", "tl")}</h1><p>Timmy &amp; the Study Hubs</p></div>`;
}

/* ================= the page's styles for all of it ================= */
export const SCENE_CSS = `
.fx-snow { animation: fxSnow linear infinite; }
@keyframes fxSnow { 0% { transform: translate(0, 0); } 50% { transform: translate(var(--drift), calc(var(--fall) * .5)); } 100% { transform: translate(0, var(--fall)); } }
.fx-tw { animation: fxTw 2s ease-in-out infinite; }
@keyframes fxTw { 0%, 100% { opacity: 1; } 50% { opacity: .25; } }
.fx-steam { animation: rmSteam 2.2s linear infinite; }
.tt-tvglow { animation: ttFlick 1.3s steps(6) infinite; }
@keyframes ttFlick { 0% { opacity: .9; } 30% { opacity: .65; } 50% { opacity: 1; } 75% { opacity: .75; } 100% { opacity: .9; } }
.tt-z { animation: ttZ 1.8s ease-out infinite; transform-box: fill-box; }
@keyframes ttZ { 0% { transform: translate(0, 20px); opacity: 0; } 30% { opacity: 1; } 100% { transform: translate(30px, -60px); opacity: 0; } }


.tt-lglow { animation: rmBulb 1.1s ease-in-out infinite; }
.fr { font-family: "Fraunces", serif; font-weight: 900; }
.nu { font-family: "Nunito Sans", sans-serif; font-weight: 900; }
.vt { font-family: "VT323", monospace; }
/* the title */
.ti-wrap { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; color: ${CREAM}; padding-bottom: 40px; }
.ti-kick { font: 900 44px "Nunito Sans", sans-serif; color: ${GOLD}; text-transform: uppercase; letter-spacing: 14px; margin-bottom: 18px; text-shadow: 0 4px 0 rgba(8,3,20,.5); }
.ti-big, .ti-big2 { font-family: "Fraunces", serif; line-height: 1.02; overflow: hidden; padding: 0 30px 18px; white-space: nowrap; }
.ti-big { font-size: 196px; font-weight: 900; letter-spacing: -3px; text-shadow: 0 10px 0 rgba(8,3,20,.45); }
.ti-big2 { font-size: 150px; font-weight: 700; font-style: italic; color: ${GOLD}; margin-top: -20px; text-shadow: 0 8px 0 rgba(8,3,20,.45); }
.ti-wrap .tl { display: inline-block; }
.ti-rule { margin-top: 6px; }
/* the hubs' tag */
#hubtag { position: absolute; left: 40px; top: 0; width: 640px; height: 1080px; perspective: 2200px; transform-origin: 300px -200px; }
#hubtag .str { position: absolute; left: 318px; top: -40px; width: 5px; height: 170px; background: ${RED}; box-shadow: 0 0 0 2px ${INK}; }
#hubtag .tg { position: absolute; left: 0; top: 118px; width: 640px; height: 800px; transform-style: preserve-3d; }
#hubtag .face { position: absolute; inset: 0; border-radius: 40px; background: #FFFBF2; border: 7px solid ${INK}; box-shadow: 0 16px 0 rgba(20,6,14,.35); backface-visibility: hidden; padding: 64px 34px 0; color: ${INK}; }
#hubtag .back { transform: rotateY(180deg); display: flex; flex-direction: column; align-items: center; padding-top: 86px; }
#hubtag .hole { position: absolute; left: 300px; top: 18px; width: 40px; height: 40px; border-radius: 50%; background: #2B1830; border: 6px solid ${INK}; }
#hubtag h2 { font: 900 64px "Fraunces", serif; margin: 0 0 14px; text-align: center; }
#hubtag ol { list-style: none; padding: 0; margin: 0; }
#hubtag li { display: flex; align-items: center; height: 54px; font: 800 30px "Nunito Sans", sans-serif; }
#hubtag li .bb { width: 64px; height: 64px; margin: -6px 14px 0 0; display: block; }
#hubtag li .nm { flex: 1; white-space: nowrap; }
#hubtag li .dt { color: #8E7F8C; font-weight: 800; font-size: 26px; white-space: nowrap; margin-left: 12px; }
#hubtag .lbl { font: 900 44px "Nunito Sans", sans-serif; color: #8E7F8C; }
#hubtag .num { font: 900 136px "Fraunces", serif; letter-spacing: -3px; line-height: 1.05; font-variant-numeric: tabular-nums; }
#hubtag .lbl2 { font: 900 50px "Nunito Sans", sans-serif; margin-bottom: 40px; }
#hubtag .ring { position: relative; width: 200px; height: 200px; }
#hubtag .pc { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
#hubtag .pc b { font: 900 64px "Fraunces", serif; line-height: 1; }
#hubtag .pc span { font: 900 28px "Nunito Sans", sans-serif; color: #8E7F8C; }
/* the section's gift tag */
#gtag { position: absolute; left: 86px; top: 0; width: 520px; height: 400px; transform-origin: 160px -40px; }
#gtag .str { position: absolute; left: 157px; top: -60px; width: 5px; height: 104px; background: ${GOLD}; box-shadow: 0 0 0 2px ${INK}; }
#gtag .tg { position: absolute; left: 0; top: 40px; height: 124px; padding: 0 64px 0 110px; display: flex; flex-direction: column; justify-content: center; background: #FFFBF2; border: 7px solid ${INK};
  clip-path: none; border-radius: 22px 80px 80px 22px; box-shadow: 0 14px 0 rgba(20,6,14,.35); color: ${INK}; }
#gtag .hole { position: absolute; left: 40px; top: 36px; width: 38px; height: 38px; border-radius: 50%; background: #4E2638; border: 6px solid ${INK}; }
#gtag .k { font: 900 22px "Nunito Sans", sans-serif; letter-spacing: 6px; text-transform: uppercase; color: ${RED}; }
#gtag b { font: 900 56px "Fraunces", serif; white-space: nowrap; line-height: 1.05; }
/* the end card */
#endc { position: absolute; left: 0; right: 0; top: 70px; text-align: center; color: ${CREAM}; }
#endc h1 { font: 900 168px "Fraunces", serif; letter-spacing: -3px; margin: 0; overflow: hidden; padding: 0 30px 20px; white-space: nowrap; text-shadow: 0 10px 0 rgba(8,3,20,.55), 0 0 60px rgba(255,200,120,.35); }
#endc h1 .tl { display: inline-block; }
#endc p { font: 900 54px "Nunito Sans", sans-serif; color: ${GOLD}; margin: -6px 0 0; text-shadow: 0 5px 0 rgba(8,3,20,.55); }
`;
