/* The boards hub's unit pictures (hubs/boards/pages.js: Home's progress, the notes' library, a unit's page): one drawn
   object for each of its 19 units, in Timmy's ink, 64 box, transparent ground. Shown at about 36 to 88 px, so each is a
   silhouette first. Built into widget/hub-art/boards.js (units) by build.mjs. A new unit needs a drawing here. */
import { INK, C } from "./style.mjs";
import { molar } from "./emblems.mjs";

const P = (d, fill, sw = 2.5) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const F = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const O = (d, sw = 2.5) => P(d, "none", sw);
const L = (d, sw = 1.8, color = INK) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const S = (d, fill, shade, shadeFill, sw = 2.5) => F(d, fill) + F(shade, shadeFill) + O(d, sw);
const ROD = (d, w, color) => L(d, w + 3, INK) + L(d, w, color);
const c = (x, y, r) => `M${x - r} ${y} a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0 Z`;
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
const G = (t, s) => `<g transform="${t}">${s}</g>`;
/* a molar's crown and two roots, big: the shape perio, endo and operative build on */
const BIG = "M11 21 C9 11 16 6 23 7.4 C27 8.2 29 10.4 32 10.4 C35 10.4 37 8.2 41 7.4 C48 6 55 11 53 21 C52 27 49.6 30 49 36 C48.4 44 47 53 43.4 57.6 C41 60.6 37.6 59 37 55 C36.2 49 35.4 43 32 43 C28.6 43 27.8 49 27 55 C26.4 59 23 60.6 20.6 57.6 C17 53 15.6 44 15 36 C14.4 30 12 27 11 21 Z";
const BIGS = "M45 7.6 C51 8.6 54.4 13.6 53 21 C52 27 49.6 30 49 36 C48.4 44 47 53 43.4 57.6 C42 59.4 40 59.4 38.6 58 C42.6 50 44 42 44.4 35 C45 27 49.6 19 45 7.6 Z";

export const UNITS = {
  /* a skull from the front */
  anat: S("M32 5 C17 5 8 15 8 28 C8 35 10.6 39 14 41.4 L15 48 C15.2 50 16.4 51 18.4 51 L19 56 C19.2 58 20.4 59 22.4 59 H41.6 C43.6 59 44.8 58 45 56 L45.6 51 C47.6 51 48.8 50 49 48 L50 41.4 C53.4 39 56 35 56 28 C56 15 47 5 32 5 Z", C.enamel, "M44 8.4 C52 12.6 56 19.6 56 28 C56 35 53.4 39 50 41.4 L49 48 C48.8 50 47.6 51 45.6 51 L45 56 C44.8 58 43.6 59 41.6 59 H38 C40 51 43 44 47 38 C51 30 50 17 44 8.4 Z", C.enamelShade) +
    F(c(22, 29.6, 6), INK) + F(c(42, 29.6, 6), INK) + F("M32 35 L35.4 41.4 C34 42.6 33 42 32 41 C31 42 30 42.6 28.6 41.4 Z", INK) + L("M21 49 H43 M26 46.4 V52 M32 46.4 V52 M38 46.4 V52", 2),
  /* a heart with its beat across it */
  physio: S("M32 57 C16 46 6 36 6 23 C6 13 13 7 20.6 7 C26 7 30 10 32 14.6 C34 10 38 7 43.4 7 C51 7 58 13 58 23 C58 36 48 46 32 57 Z", C.red, "M48 8 C54.4 10 58 16 58 23 C58 36 48 46 32 57 L29 55 C43 44 52 34 52 22 C52 16.4 50.6 11.6 48 8 Z", "#B9323B") +
    L("M10 31 H21 L25.4 22 L32 41 L37 27.6 L39.4 31 H54", 3.4, "#fff"),
  /* a microbe with its spikes */
  micro: L("M32 13 V5 M32 59 V51 M13 32 H5 M59 32 H51 M18.6 18.6 L13 13 M45.4 45.4 L51 51 M45.4 18.6 L51 13 M18.6 45.4 L13 51", 3.4) +
    [[32, 5], [32, 59], [5, 32], [59, 32], [12.4, 12.4], [51.6, 51.6], [51.6, 12.4], [12.4, 51.6]].map(([x, y]) => P(c(x, y, 3), C.green, 2)).join("") +
    S(c(32, 32, 19), C.green, "M41 15.4 C48 19 51 25 51 32 C51 42.6 42.6 51 32 51 C27 51 23 49.4 19.6 46.6 C35 48 46 34 41 15.4 Z", "#25A163") + P(c(25, 27, 4.4), "#25A163", 2) + P(c(37.4, 37, 5.4), "#1E8A54", 2) + P(c(37, 23.4, 2.6), "#25A163", 1.8),
  /* a microscope */
  gpath: P("M34 20 C48 22 53 32 49 42 C47.4 46 45 49 42 51.4 L36.4 46.4 C41 42.4 43.4 37 41.6 32.6 C40 29 36.6 27.4 32 27.6 Z", "#6BA1D6") + P(rr(9, 51, 46, 8, 3), "#3C6E9F") + P(rr(11, 41, 25, 5.4, 2), C.metalShade) + P("M24 41 V37 H22 V32 H30 V37 H28 V41 Z", C.metal, 2.2) +
    G("rotate(0 26 20)", S(rr(18.4, 11, 15, 22, 3), "#6BA1D6", "M28.6 11 H30.4 Q33.4 11 33.4 14 V30 Q33.4 33 30.4 33 H28.6 Z", "#3C6E9F") + P(rr(20.4, 4, 11, 7.4, 2), INK, 2)) + P(c(43.6, 40.6, 4), C.gold, 2.2),
  /* an open mouth, a white patch on the side of the tongue */
  opath: S("M4 30 C10 18 20 11 26 11 C29 11 30.6 13 32 13 C33.4 13 35 11 38 11 C44 11 54 18 60 30 C54 46 44 55 32 55 C20 55 10 46 4 30 Z", "#E8697F", "M7 36 C14 44 22 48 32 48 C42 48 50 44 57 36 C52 48 43 55 32 55 C21 55 12 48 7 36 Z", "#C94B66") +
    P("M10 30 C17 22 24 20 32 20 C40 20 47 22 54 30 C49 41 42 46 32 46 C22 46 15 41 10 30 Z", "#5E1F33", 2.2) + F("M15.6 26.6 C21 21.8 26 21 32 21 C38 21 43 21.8 48.4 26.6 C44 28.6 38 29 32 29 C26 29 20 28.6 15.6 26.6 Z", C.enamel) +
    P("M17 38.4 C20 33.4 26 32 32 34 C38 32 44 33.4 47 38.4 C43 43.6 38 46 32 46 C26 46 21 43.6 17 38.4 Z", C.gum, 2) + P("M37.4 36.4 C40 34.6 44 36 43.4 38.6 C42.8 41 38.4 41.6 37 39.6 C36.4 38.6 36.4 37.2 37.4 36.4 Z", "#fff", 1.6),
  /* a periapical film */
  rad: S(rr(9, 4, 46, 56, 6), "#22303F", "M9 50 H55 V54 Q55 60 49 60 H15 Q9 60 9 54 Z", "#151E28") + F("M12 36 C22 30 42 30 52 36 V54 Q52 57 49 57 H15 Q12 57 12 54 Z", "#5F7286") +
    F("M13 12 C17 10 22 10 24 12 C26 18 25 25 23.6 29 C23 36 22 45 19.4 51 C18.6 52.6 16.8 52.4 16.2 50.6 C15 45 14.6 36 14 29 C13 25 12.6 18 13 12 Z M27.4 13 C31 10 35 12 36.6 12 C39 10.6 45 10 47.4 13.4 C49.6 19 48 25 46.6 29 C46 37 45.4 45 43 51 C42 53 40.4 52.6 40 50.6 C39.4 45 39 40 37.2 40 C35.4 40 35 45 34.2 50.6 C33.8 52.6 32 53 31.2 51 C29 45 28.4 37 28 29 C26.6 24 26 18 27.4 13 Z", "#E3EAF1") + L("M18.8 18 C18.6 28 18.4 38 18 46 M34 21 C33 30 32.8 38 32.6 46 M40.6 21 C41.6 30 41.8 38 41.6 46", 2, "#5F7286"),
  /* a blood pressure gauge, its tube and bulb */
  medcx: O("M37 40 C40 52 46 40 50 46", 3) + S(c(26, 25, 20), C.paper, "M34 6.8 C41 10 46 17 46 25 C46 36 37 45 26 45 C21 45 17 43.4 13.6 40.6 C31 42 42 25 34 6.8 Z", C.paperShade) + L("M14 32 A14 14 0 0 1 15 17.6 M20 12.4 A14 14 0 0 1 32 12.4", 3, "#3FA7E0") + L("M36.6 16 A14 14 0 0 1 38.4 32", 3, C.red) + L("M26 25 L34 16", 3) + F(c(26, 25, 3.2), INK) + P("M46 46 C50 42 58 46 58 53 C58 58.6 53 61 48.6 59 C43 56.4 42.4 50 46 46 Z", "#54606C"),
  /* a molar in its gum, a probe down beside it */
  perio: P("M12 22 C9.6 12 16 6 22.4 7.4 C26 8.2 27.4 10 30 10 C32.6 10 34 8.2 37.6 7.4 C44 6 50.4 12 48 22 C46.6 28 45 31 44.8 37 V50 H15.2 V37 C15 31 13.4 28 12 22 Z", C.enamel) + F("M42 8.2 C48 10 49.6 16 48 22 C46.6 28 45 31 44.8 37 V46 H40 C41.6 32 45 21 42 8.2 Z", C.enamelShade) + O("M12 22 C9.6 12 16 6 22.4 7.4 C26 8.2 27.4 10 30 10 C32.6 10 34 8.2 37.6 7.4 C44 6 50.4 12 48 22 C46.6 28 45 31 44.8 37 V50 H15.2 V37 C15 31 13.4 28 12 22 Z") +
    S("M3 40 C7 34 12 35 16 39 C22 44 38 44 44 40 C49 36 57 36 61 41 V54 Q61 59 56 59 H8 Q3 59 3 54 Z", C.gum, "M3 51 H61 V54 Q61 59 56 59 H8 Q3 59 3 54 Z", C.gumShade) + ROD("M59 5 L54 21", 4, C.metal) + L("M54 21 L48.6 27 V44", 2.8) + L("M46.6 32 H50.6 M46.6 37 H50.6", 2),
  /* a molar cut open: the pulp and its canals */
  endo: S(BIG, C.enamel, BIGS, C.enamelShade) + P("M22 20 C24 17 28 19 32 19 C36 19 40 17 42 20 C43.4 23 41.6 28 41.4 32 C41 40 41 47 40.4 53 C39.6 46 38.6 36 35 34.4 H29 C25.4 36 24.4 46 23.6 53 C23 47 23 40 22.6 32 C22.4 28 20.6 23 22 20 Z", C.red, 2),
  /* a molar with a filling, and a bur over it */
  oper: G("translate(4.2 11.6) scale(.86)", S(BIG, C.enamel, BIGS, C.enamelShade) + P("M20 8 C24 8 29 11 32 11 C35 11 40 8 44 8 C44 14 41 15 40 18 C38 22 26 22 24 18 C23 15 20 14 20 8 Z", C.blue, 2.2)) + P("M29.4 3 H34.6 V9 H29.4 Z", C.metal, 2) + P("M28 9 H36 L34.4 17 H29.6 Z", C.metalShade, 2),
  /* a gold crown coming down on its preparation */
  pros: P("M4 47 C12 43 20 46 24 48 H40 C44 46 52 43 60 47 V56 Q60 60 56 60 H8 Q4 60 4 56 Z", C.gum) + P("M20 50 L23 36 C24 33.6 26 34 28 34.6 C31 35.4 33 35.4 36 34.6 C38 34 40 33.6 41 36 L44 50 Z", C.enamelShade) +
    S("M13 18 C11 9 17 4 23.4 5.4 C27 6.2 29 8 32 8 C35 8 37 6.2 40.6 5.4 C47 4 53 9 51 18 C50 23 48 26 47.4 30 C42 27 22 27 16.6 30 C16 26 14 23 13 18 Z", C.gold, "M44.6 5.4 C50 7 52.4 12 51 18 C50 23 48 26 47.4 30 L42 28.4 C44 22 47.4 14 44.6 5.4 Z", C.goldShade) + L("M19 17 C18.6 13 20.4 10.6 23 10.4", 2.4, "#fff"),
  /* three front teeth with brackets and a wire */
  ortho: [[3, 0], [22.6, 1], [42.2, 0]].map(([x]) => S(`M${x + 1} 22 C${x} 12 ${x + 4} 8 ${x + 9.4} 8 C${x + 14.8} 8 ${x + 18.8} 12 ${x + 17.8} 22 L${x + 16.4} 48 C${x + 16} 54 ${x + 2.8} 54 ${x + 2.4} 48 Z`, C.enamel, `M${x + 13.6} 9.6 C${x + 17} 12 ${x + 18.4} 16 ${x + 17.8} 22 L${x + 16.4} 48 C${x + 16.2} 51 ${x + 14} 52.4 ${x + 11.4} 52.6 C${x + 14} 40 ${x + 15.4} 24 ${x + 13.6} 9.6 Z`, C.enamelShade)).join("") + L("M1 31 H63", 3.4) + [3, 22.6, 42.2].map((x) => P(rr(x + 4.4, 25.4, 10, 11, 2), C.blue, 2.2) + L(`M${x + 4.6} 31 H${x + 14.2}`, 2, C.metalLight)).join(""),
  /* a small tooth and a small brush with a star on it */
  peds: G("rotate(24 46 32)", P(rr(42.4, 24, 8.4, 38, 4), C.orange) + P(rr(42.4, 4, 8.4, 21, 3), C.orange) + P("M35 6 H42.4 V22 H35 Z", C.paper, 2.2) + L("M35.4 10 H42 M35.4 14 H42 M35.4 18 H42", 1.4)) + molar(.2, 22, 17) + L("M17 31 V31.2 M27 31 V31.2", 3.4) + L("M18.6 36 C20.4 38.4 23.6 38.4 25.4 36", 2),
  /* forceps on a tooth */
  oms: ROD("M43 27 C54 34 58 45 57 58", 5.4, C.metal) + ROD("M37 33 C44 40 46 48 44 59", 5.4, C.metal) + molar(.155, 17, 3) + S("M29 6 C38 8 45 15 46 25 L37 34 C28 32 21 26 19.6 17 L25 20 C28 21 34 17 32 12 Z", C.metal, "M43 16 C45 19 46 22 46 25 L37 34 C32 33 28 30.6 25 27.4 C34 30 41 25 43 16 Z", C.metalShade) + P(c(39.4, 26.6, 3), C.metalLight, 2),
  /* a dental syringe */
  anes: G("rotate(45 32 32)", L("M32 63 V48", 2.4) + P("M28.6 43 H35.4 L34 49 H30 Z", C.metalShade, 2.2) + P(rr(25.4, 14, 13.2, 29, 2), C.metal) + P(rr(28.4, 19, 7.2, 20, 1.5), "#9FD8F2", 2) + F("M29.6 19.8 H34.4 V24 H29.6 Z", INK) + P(rr(20, 9.6, 24, 5, 2.4), C.metalShade) + L("M32 9 V1", 3.4) + O(c(32, -4.4, 5), 3.2)),
  /* a pill bottle and a capsule */
  pharm: S(rr(12, 16, 31, 43, 5), C.orange, "M37 16 H38 Q43 16 43 21 V54 Q43 59 38 59 H37 Z", "#C97A0C") + P(rr(12, 27, 31, 21, 0.1), C.paper, 2.2) + L("M17 33 H33 M17 38 H37 M17 43 H28", 2) + P(rr(9, 5, 37, 11.4, 3), C.paper) + L("M17 8.6 V13 M24 8.6 V13 M31 8.6 V13 M38 8.6 V13", 1.8) +
    G("rotate(-38 48 50)", P(rr(34, 44.6, 27, 12, 6), C.red) + P("M47.5 44.6 H55 a6 6 0 0 1 0 12 H47.5 Z", C.paper)),
  /* a mask */
  infect: O("M14 24 C2 18 2 40 13 40 M50 24 C62 18 62 40 51 40", 3) + S("M12 20 C20 20 26 14 32 14 C38 14 44 20 52 20 V38 C52 48 42 53 32 53 C22 53 12 48 12 38 Z", "#8CCBEB", "M46 19 L52 20 V38 C52 48 42 53 32 53 C28 53 24 52.2 20.6 50.6 C38 50 46 38 46 19 Z", "#5DA9D1") + L("M16 28 C26 30.6 38 30.6 48 28 M16 35 C26 38 38 38 48 35 M18 42 C27 45 37 45 46 42", 2) + L("M27 18.6 H37", 3, C.metalLight),
  /* a pair of scales */
  prof: P(c(32, 8, 4), C.gold) + P("M30 12 H34 V52 H30 Z", C.gold, 2.2) + P("M18 59 C18 54 24 52 32 52 C40 52 46 54 46 59 Z", C.goldShade) + ROD("M10 17 C18 20 25 14 32 16 C39 18 46 12 54 15", 3, C.gold) + L("M10 18 L3.4 38 M10 18 L17.4 38 M54 16 L46.6 36 M54 16 L60.6 36", 2) + P("M2 38 H19 C18.6 45 14.6 47.6 10.5 47.6 C6.4 47.6 2.4 45 2 38 Z", "#6BA1D6") + P("M45 36 H62 C61.6 43 57.6 45.6 53.5 45.6 C49.4 45.6 45.4 43 45 36 Z", "#6BA1D6"),
  /* a drop of water with a tooth in it */
  pubh: S("M32 3 C40 15 53 27 53 41 C53 53 43.6 61 32 61 C20.4 61 11 53 11 41 C11 27 24 15 32 3 Z", "#6CC3EE", "M38 12.4 C45 21.6 53 30 53 41 C53 53 43.6 61 32 61 C27 61 22.6 59.6 19 57 C38 57 50 36 38 12.4 Z", "#3FA0D4") + molar(.165, 32, 25)
};
