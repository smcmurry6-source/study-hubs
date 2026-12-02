// Dental Anatomy & Occlusion, Numbering, Eruption and the Primary Dentition: the permanent and the primary dentitions as
// arch charts, the way a chart faces you (the patient's right on your left), with six teeth lettered: four permanent (the
// maxillary right first molar, #3; the maxillary left canine, #11; the mandibular left first molar, #19; the mandibular
// right second premolar, #29) and two primary (the maxillary left first molar, I; the mandibular right canine, R). The key
// gives each in Universal, Palmer and FDI, as the notes' numbering table does. No number is drawn: the questions ask for
// them.
// Sources: crown sizes (mesiodistal and buccolingual, mm) from Wheeler's Dental Anatomy, Physiology and Occlusion's tables,
// permanent and primary; the arch form (a parabola through the tooth centers, about 50 mm across the permanent maxillary
// first molars and 28 mm deep to them) is schematic. Occlusal outlines are simple shapes by tooth class.
// Redrawn 2026-12-02 for depth: each crown shaded round in enamel with the occlusal anatomy a chart can show at this size (a
// molar's crossed grooves, a premolar's central groove and pits, a canine's cusp tip, an incisor's edge; decorative,
// unnamed), on a horseshoe of gingiva; the lettered teeth tinted violet.
import { svg, label, note, r1, P, smooth } from "./shared.mjs";

/* [type, mesiodistal, buccolingual], from the midline out */
const PERM = {
  max: [["i", 8.5, 7], ["i", 6.5, 6], ["c", 7.5, 8], ["p", 7, 9], ["p", 6.5, 9], ["m", 10, 11], ["m", 9, 11], ["m", 8.5, 10]],
  man: [["i", 5, 6], ["i", 5.5, 6.5], ["c", 7, 7.5], ["p", 7, 7.5], ["p", 7, 8], ["m", 11, 10.5], ["m", 10.5, 10], ["m", 10, 9.5]],
};
const PRIM = {
  max: [["i", 6.5, 5], ["i", 5.1, 4], ["c", 7, 7], ["m", 7.3, 8.5], ["m", 8.2, 10]],
  man: [["i", 4.2, 4], ["i", 4.1, 4], ["c", 5, 5], ["m", 7.7, 7], ["m", 9.9, 8.7]],
};

/* an occlusal outline, in the tooth's own frame: x along the arch (mesiodistal), y across it (buccolingual); symmetric, so
   it reads the same turned either way */
function outline(type, md, bl, flat){
  const a = md / 2, b = bl / 2, pts = [];
  for (let i = 0; i < 48; i++){
    const t = i / 48 * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const pw = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), 2 / e);
    if (type === "m") pts.push([a * pw(c, 4), b * pw(s, 4)]);                        // a rounded square
    else if (type === "c") pts.push([a * pw(c, 1.7), b * pw(s, 1.7)]);               // a blunt diamond
    else if (type === "i") pts.push([a * c, b * (flat ? 0.8 : 1) * s]);             // an oval, flatter for a maxillary incisor
    else pts.push([a * c, b * s]);                                                   // an oval (premolar)
  }
  return pts;
}

/* one arch: the tooth centers along a quarter ellipse (A wide, B deep, from the midline to about the first premolar), then a
   straight line diverging by d degrees, both sides. dir = 1 for the maxillary (incisors at the top, the molars running
   down the sides), -1 for the mandibular. Returns the svg and each tooth's center, by side and position from the midline. */
function arch(list, ox, oy, s, o, dir){
  const { A, B, d } = o, samp = [[0, 0, 0, 1, 0]];
  for (let i = 1; i <= 400; i++) { const t = i / 400 * Math.PI / 2, x = A * Math.sin(t), y = B * (1 - Math.cos(t)), q = samp[i - 1]; samp.push([x, y, q[2] + Math.hypot(x - q[0], y - q[1]), A * Math.cos(t), B * Math.sin(t)]); }
  const Lq = samp[samp.length - 1][2], dr = d * Math.PI / 180;
  const at = (L) => {
    if (L <= Lq) { const q = samp.find((r) => r[2] >= L); return { x: q[0], y: q[1], tx: q[3], ty: q[4] }; }
    return { x: A + (L - Lq) * Math.sin(dr), y: B + (L - Lq) * Math.cos(dr), tx: Math.sin(dr), ty: Math.cos(dr) };
  };
  let out = "", L = 0; const where = { R: [], L: [] };
  list.forEach(([type, md, bl], i) => {
    L += md / 2; const p = at(L); L += md / 2 + 0.3;
    for (const side of [-1, 1]) {                       // -1: the patient's right, drawn on your left
      const cx = ox + side * p.x * s, cy = oy + dir * p.y * s;
      const ang = Math.atan2(dir * p.ty, side * p.tx) * 180 / Math.PI;
      const pts = outline(type, md, bl, dir === 1).map(([x, y]) => [x * s, y * s]);
      out += `<g transform="translate(${r1(cx)} ${r1(cy)}) rotate(${r1(ang)})"><path data-t="${side < 0 ? "R" : "L"}${i}" class="rsf-enamel" d="${P(pts)}"/>` +
        `<path d="${P(pts)}" fill="url(#__U__oc)"/>${anatomy(type, md, bl, s)}<path class="rsf-tooth" d="${P(pts)}"/></g>`;
      (side < 0 ? where.R : where.L)[i] = [cx, cy];
    }
  });
  /* the gum: a horseshoe of gingiva under the crowns, along the tooth centers from one end of the arch to the other */
  const c = where.R.slice().reverse().concat(where.L), wmax = Math.max(...list.map((t) => t[2])) * s;
  const ridge = smooth(c);
  const gum = `<path d="${ridge}" fill="none" stroke="var(--rsf-gum-line)" stroke-width="${r1(wmax + 9)}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${ridge}" fill="none" stroke="var(--rsf-gum)" stroke-width="${r1(wmax + 6.6)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return { svg: gum + out, where };
}
/* the occlusal anatomy a chart can show at this size, in the tooth's own frame: a molar's central groove crossed by its
   buccal and lingual grooves, a premolar's central groove between its pits, a canine's cusp tip on its ridge, an incisor's
   edge (decorative: nothing is named) */
function anatomy(type, md, bl, s){
  const a = md / 2 * s, b = bl / 2 * s, ln = (x0, y0, x1, y1) => `<path class="rsf-tooth" style="stroke-width:.85;opacity:.7" d="M${r1(x0)} ${r1(y0)}L${r1(x1)} ${r1(y1)}"/>`;
  const dot = (x, y) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="1.1" fill="var(--rsf-tooth-line)" opacity=".7"/>`;
  if (type === "m") return ln(-0.55 * a, 0, 0.55 * a, 0) + ln(0, -0.62 * b, 0, 0.62 * b) + dot(0, 0);
  if (type === "p") return ln(-0.42 * a, 0, 0.42 * a, 0) + dot(-0.42 * a, 0) + dot(0.42 * a, 0);
  if (type === "c") return ln(-0.6 * a, 0.1 * b, 0, -0.08 * b) + ln(0, -0.08 * b, 0.6 * a, 0.1 * b) + dot(0, -0.08 * b);
  return ln(-0.7 * a, 0, 0.7 * a, 0);
}

export default function(){
  const s1 = 2.15, s2 = 2.6;
  const pMax = arch(PERM.max, 112, 40, s1, { A: 21, B: 12, d: 17 }, 1), pMan = arch(PERM.man, 112, 300, s1, { A: 18, B: 10, d: 15 }, -1);
  const qMax = arch(PRIM.max, 338, 70, s2, { A: 15, B: 9.5, d: 10 }, 1), qMan = arch(PRIM.man, 338, 268, s2, { A: 12.5, B: 8, d: 9 }, -1);
  /* the lettered teeth, highlighted: draw a shaded copy under the ink by re-running with the class swapped */
  const hi = (a, side, i) => a.svg.replace(new RegExp(`(<path data-t="${side}${i}" class="rsf-enamel" d="([^"]*)"/>)`), `$1<path d="$2" fill="var(--rsf-lab)" opacity=".38"/>`);
  let pm = hi(pMax, "R", 5); pm = hi({ svg: pm }, "L", 2);
  let pn = hi(pMan, "L", 5); pn = hi({ svg: pn }, "R", 4);
  let qm = hi(qMax, "L", 3), qn = hi(qMan, "R", 2);
  const W = (a, side, i) => a.where[side][i];
  const body = `<radialGradient id="__U__oc" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/>` +
    `<stop offset=".8" stop-color="#3a2a20" stop-opacity=".08"/><stop offset="1" stop-color="#3a2a20" stop-opacity=".32"/></radialGradient>` +
    pm + pn + qm + qn +
    `<path class="rsf-thin rsf-dash" d="M226 26V312"/>` +
    note(112, 18, "Permanent", { anchor: "middle", cls: "rsf-note-ink" }) + note(338, 18, "Primary", { anchor: "middle", cls: "rsf-note-ink" }) +
    note(112, 100, "Maxillary", { anchor: "middle" }) + note(112, 230, "Mandibular", { anchor: "middle" }) +
    note(338, 42, "Maxillary", { anchor: "middle" }) + note(338, 296, "Mandibular", { anchor: "middle" }) +
    note(6, 330, "← Patient's right", { anchor: "start" }) + note(434, 330, "Patient's left →", { anchor: "end" }) +
    label("A", ...W(pMax, "R", 5), 18, 98) +
    label("B", ...W(pMax, "L", 2), 198, 42) +
    label("C", ...W(pMan, "L", 5), 206, 252) +
    label("D", ...W(pMan, "R", 4), 24, 278) +
    label("E", ...W(qMax, "L", 3), 424, 100) +
    label("F", ...W(qMan, "R", 2), 268, 284);
  return {
    id: "daNumbering", lec: "da-numbering",
    title: "Two arch charts",
    caption: "Numbering, Eruption and the Primary Dentition: the permanent and primary dentitions charted as you face the patient (the patient's right on your left), six teeth lettered. Occlusal outlines, schematic; the primary arch is drawn larger than the permanent one so it can be read (its teeth are smaller).",
    svg: svg(440, 338, "Two dental arch charts, permanent on the left and primary on the right, each with the maxillary arch above the mandibular, six teeth shaded and lettered A to F.", body),
    key: [
      ["A", "Permanent maxillary right first molar: #3 Universal, 6 upper right Palmer, 16 FDI"],
      ["B", "Permanent maxillary left canine: #11 Universal, 3 upper left Palmer, 23 FDI"],
      ["C", "Permanent mandibular left first molar: #19 Universal, 6 lower left Palmer, 36 FDI"],
      ["D", "Permanent mandibular right second premolar: #29 Universal, 5 lower right Palmer, 45 FDI"],
      ["E", "Primary maxillary left first molar: I Universal, D upper left Palmer, 64 FDI"],
      ["F", "Primary mandibular right canine: R Universal, C lower right Palmer, 83 FDI"],
    ],
  };
}
