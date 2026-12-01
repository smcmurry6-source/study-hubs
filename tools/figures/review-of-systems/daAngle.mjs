// Dental Anatomy & Occlusion, Ideal Occlusion and Angle Classes: the right premolars and molars, buccal view, in
// three molar relationships, lettered, the maxillary first molar's mesiobuccal cusp tip dotted and the mandibular first
// molar's mesiobuccal groove marked so the relation can be read. The key names the class. Positions follow the notes'
// "Angle classes" table: Class I, the MB cusp over the buccal groove; Class II, the maxillary MB cusp mesial of the groove
// (drawn 4 mm mesial, which puts it at the mandibular second premolar and first molar's embrasure and the mandibular MB
// cusp under the maxillary first molar's central fossa, as the notes say); Class III, the MB cusp over the embrasure
// between the mandibular first and second molars. The buccal groove is the mesiobuccal one (the tooth library has both).
// Drawn: the premolars and molars, the mandibular teeth fixed and the maxillary ones moved. Sources: the teeth from the tooth library (widget/teeth.js: Wheeler's crown outlines, cusp tips and the mandibular
// first molar's two buccal grooves, so the cusp and the groove sit where they are on the real teeth); Angle EH, "Treatment
// of malocclusion of the teeth" (1907), and Wheeler's chapter on occlusion for the classes. Crowns with a short stub of
// root; the vertical overlap is about 1 mm, schematic.
import { svg, lineTooth, label, note, r1, TEETH } from "./shared.mjs";

const k = 4.4, PW = 140, PH = 118, ROOT = 3.6;
/* mesial to the right (the right side seen from the buccal); contacts touch: each tooth's center is half of its width
   and half of its neighbor's apart */
function row(types, xFirst){
  const out = []; let x = xFirst;
  types.forEach((t, i) => { if (i) x += (TEETH.XT[types[i - 1]].cw + TEETH.XT[t].cw) / 2 * k; out.push([t, x]); });
  return out;
}
/* one panel: shift (mm) moves the maxillary teeth mesially (+) or distally (-) against the mandibular ones, which stay put */
function panel(shift){
  const yo = 59;                                   // the occlusal plane in the panel
  const mand = row(["manM2", "manM1", "manP2", "manP1"], 18);
  const cxm1 = mand[1][1];
  const g = TEETH.buccalGroovesMM(TEETH.XT.manM1)[0];          // the mesiobuccal groove: [[x, y] at its occlusal end, [x, y]]
  const cusp = [-TEETH.XT.maxM1.cw / 4, TEETH.XT.maxM1.ch];    // the MB cusp tip (library x is mesial when negative)
  const cxM1 = cxm1 + (-g[0][0] + cusp[0]) * k + shift * k;   // Class I: the cusp tip straight over the groove
  const maxAll = [["maxM2", cxM1 - (TEETH.XT.maxM1.cw + TEETH.XT.maxM2.cw) / 2 * k]].concat(row(["maxM1", "maxP2", "maxP1"], cxM1));
  let low = "", up = "", mk = "";
  for (const [type, cx] of mand) {
    const d = TEETH.XT[type], cej = yo + d.ch * k;
    const t = lineTooth(type, cx, cej, k, { mirror: true, root: ROOT, cls: type === "manM1" ? "rsf-r-e" : null });
    low += t.svg;
    if (type === "manM1") mk += `<path d="M${r1(t.X(g[0][0]))} ${r1(t.Y(g[0][1]) - 1)}L${r1(t.X(g[1][0]))} ${r1(t.Y(g[1][1]))}" fill="none" stroke="var(--rsf-lab)" stroke-width="2.6" stroke-linecap="round"/>`;
  }
  for (const [type, cx] of maxAll) {
    const d = TEETH.XT[type], cej = yo + 1.1 * k - d.ch * k;   // the buccal cusps overlap the mandibular crowns about 1 mm
    const t = lineTooth(type, cx, cej, k, { mirror: true, upper: true, root: ROOT, cls: type === "maxM1" ? "rsf-r-e" : null });
    up += t.svg;
    if (type === "maxM1") mk += `<circle cx="${r1(t.X(cusp[0]))}" cy="${r1(t.Y(cusp[1]))}" r="3.4" fill="var(--rsf-lab)" stroke="var(--rsf-paper)" stroke-width="1.2"/>`;
  }
  return low + up + mk;
}
export default function(){
  const shifts = [4.0, -7.0, 0];                 // A: Class II, B: Class III, C: Class I (mm, maxillary relative to mandibular)
  const L = ["A", "B", "C"], gx = [6, 152, 298], gy = 30;
  let body = "";
  shifts.forEach((s, i) => {
    const x = gx[i], id = `__U__p${i}`;
    body += `<clipPath id="${id}"><rect width="${PW}" height="${PH}" rx="10"/></clipPath>` +
      `<g transform="translate(${x} ${gy})"><rect class="rsf-soft" width="${PW}" height="${PH}" rx="10"/><g clip-path="url(#${id})">${panel(s)}</g></g>` +
      label(L[i], x + 12, gy - 14, x + 12, gy - 14, { noLead: true, r: 9.5 });
  });
  const ly = gy + PH + 20;
  body += `<circle cx="14" cy="${ly - 4}" r="3.6" fill="var(--rsf-lab)"/>` + note(24, ly, "maxillary first molar: mesiobuccal cusp tip") +
    `<path d="M14 ${ly + 12}L12 ${ly + 24}" stroke="var(--rsf-lab)" stroke-width="2.6" stroke-linecap="round"/>` + note(24, ly + 22, "mandibular first molar: buccal groove") +
    note(438, ly + 22, "Right side · mesial →", { anchor: "end" });
  return {
    id: "daAngle", lec: "da-occlusion",
    title: "Three molar relationships",
    caption: "Ideal Occlusion and Angle Classes: the right premolars and molars in three molar relationships, the first molars shaded. Read where the maxillary first molar's mesiobuccal cusp tip (dot) falls against the mandibular first molar's buccal groove (line).",
    svg: svg(444, 200, "Three drawings of the right premolars and molars from the buccal, lettered A to C, each with the upper and lower first molars in a different relationship.", body),
    key: [
      ["A", "Class II (mandibular molar distal): the maxillary MB cusp mesial of the buccal groove"],
      ["B", "Class III (mandibular molar mesial): the maxillary MB cusp over the embrasure between mandibular M1 and M2"],
      ["C", "Class I: the maxillary first molar's MB cusp over the mandibular first molar's buccal groove"],
    ],
  };
}
