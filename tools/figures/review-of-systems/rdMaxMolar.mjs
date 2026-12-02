// Radiology, Radiographic Anatomy: a periapical of the right maxillary molars (as mounted: the patient's right on your left,
// so distal is to the left) with the posterior maxilla's landmarks from the notes' table: the maxillary sinus, the
// zygomatic process of the maxilla (J or U) with the zygoma running back from it, the tuberosity, the hamulus below and
// behind it, and the mandible's coronoid process over the tuberosity. Drawn, not a real film.
// Sources (where each sits and how it looks; nothing copied): White and Pharoah's Oral Radiology, "Normal radiographic
// anatomy" (the zygomatic process a U-shaped radiopacity over the first and second molar apices, its lower border the
// zygoma running posteriorly; the coronoid process a triangular radiopacity, apex up and forward, over the tuberosity
// region, moving down as the mouth opens; the hamulus a thin hook just behind the tuberosity; the sinus floor a thin
// radiopaque line that dips between the roots); the teeth from the tooth library (widget/teeth.js). Refined 2026-12-01:
// the U moved back over the first and second molars and the zygoma's lower border now runs back and up from the U's
// distal arm (dentalcare CE601, "Normal anatomical landmarks"; Radiopaedia, "Maxillary sinus"); the hamulus drawn apart
// from the tuberosity, with soft tissue between (dentalcare CE601).
// Redrawn 2026-12-02 to look like a periapical: the maxilla's trabeculae fine and granular, the zygoma drawn as bone (its own
// trabeculae), the coronoid process denser toward its anterior border, the sinus a little less than black (White and
// Pharoah); each root darker at its edges, the film grained.
import { svg, film, filmTooth, bone, label, note, D, smooth } from "./shared.mjs";

export default function(){
  const W = 290, H = 220, k = 7, cej = 138, fx = 52, fy = 10;
  /* mesial to the right: #5 (cut by the film's edge), #4, #3, #2 */
  const t5 = filmTooth("maxP1", 286, cej - 2, k, { upper: true, mirror: true });
  const t4 = filmTooth("maxP2", 236, cej - 1, k, { upper: true, mirror: true });
  const t3 = filmTooth("maxM1", 176, cej, k, { upper: true, mirror: true });
  const t2 = filmTooth("maxM2", 110, cej + 1, k, { upper: true, mirror: true });
  const crest = cej - 1.5 * k;
  /* the bone above the crest, ending distally in the tuberosity's rounded bulge (its cortex drawn after) */
  const tubOut = [[78, crest + 2], [62, crest + 6], [48, crest + 4], [40, crest - 8], [32, crest - 26], [30, crest - 50]];
  const bonePath = `M30 -10H${W + 10}V${crest + 6}` + `C${W - 10} ${crest + 6} 262 ${crest + 9} 258 ${crest}` +
    `C254 ${crest + 9} 216 ${crest + 9} 212 ${crest}` + `C206 ${crest + 9} 146 ${crest + 9} 142 ${crest}` +
    `C136 ${crest + 9} 84 ${crest + 9} 78 ${crest + 2}` + smooth(tubOut).replace(/^M[^L]*L/, "L") + "L30 -10Z";
  /* the sinus: dark over the roots, its floor a thin cortex dipping between the first molar's roots */
  const floorPts = [[70, 16], [96, 34], [122, 42], [146, 44], [162, 52], [180, 45], [206, 38], [234, 30], [262, 26], [W + 10, 24]];
  const sinus = smooth(floorPts.concat([[W + 10, -10], [70, -10], [62, 0]]), true);
  const sinusFloor = smooth(floorPts);
  /* the zygomatic process: a U of cortex over the first and second molars, the zygoma's lower border running back (left)
     and up from the U's distal arm, a broad opacity above it */
  const U = smooth([[115, -10], [121, 18], [135, 40], [151, 44], [167, 34], [177, 12], [181, -10]]);
  const zygB = "M126 32C96 27 40 20 -10 16";
  const zyg = `<g opacity=".78">${bone(`${zygB}L-10 -10H122Z`, [-10, -10, 130, 40], 431, { fill: "#999999", dens: 40, op: 0.4, thin: 1.5 })}</g>` +
    `<path d="${zygB}" fill="none" stroke="${D.cortex}" stroke-width="3"/>`;
  /* the hamulus: a thin hook just behind and below the tuberosity */
  const ham = `<path d="M16 ${crest - 62}C14 ${crest - 40} 15 ${crest - 22} 22 ${crest - 6}C25 ${crest - 1} 21 ${crest + 2} 17 ${crest - 4}C11 ${crest - 22} 10 ${crest - 44} 12 ${crest - 62}Z" fill="${D.cortex}" opacity=".9"/>`;
  /* the coronoid process: a triangle, apex up and forward, from below the film over the tuberosity */
  const corP = `M-6 ${H + 6}L4 ${H - 40}C18 ${H - 74} 40 ${H - 98} 66 ${H - 112}C62 ${H - 84} 60 ${H - 40} 64 ${H + 6}Z`;
  const cor = `<linearGradient id="__U__cg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8c8c8c"/><stop offset=".75" stop-color="#a2a2a2"/><stop offset="1" stop-color="#b4b4b4"/></linearGradient>` +
    `<path d="${corP}" fill="url(#__U__cg)" opacity=".6"/>` +
    `<path d="M4 ${H - 40}C18 ${H - 74} 40 ${H - 98} 66 ${H - 112}C62 ${H - 84} 60 ${H - 40} 64 ${H + 6}" fill="none" stroke="#c4c4c4" stroke-width="1.6" opacity=".8"/>`;
  const inner =
    `<rect width="${W}" height="${H}" fill="${D.soft}"/><path d="M0 ${H - 16}H${W}V${H}H0Z" fill="${D.air}"/>` +
    bone(bonePath, [0, -10, W, crest + 12], 427, { dens: 40, op: 0.5, thin: 1.5 }) +
    `<path d="${smooth(tubOut)}" fill="none" stroke="${D.cortex}" stroke-width="2.6"/>` +
    `<path d="${sinus}" fill="${D.sinus}" opacity=".82"/><path d="${sinusFloor}" fill="none" stroke="${D.cortex}" stroke-width="2.2"/>` +
    zyg + `<path d="${U}" fill="none" stroke="${D.cortex}" stroke-width="5"/>` + ham +
    t5.svg + t4.svg + t3.svg + t2.svg + cor;
  const g = (x, y) => [fx + x, fy + y];
  const lab = (L, p, t) => label(L, p[0], p[1], t[0], t[1], { film: true });
  const body = film(fx, fy, W, H, inner, { n: 1 }) +
    lab("A", g(244, 22), [fx + W + 28, fy + 22]) +
    lab("B", g(166, 36), [fx + W + 28, fy + 74]) +
    lab("C", g(80, 26), [fx - 28, fy + 14]) +
    lab("D", g(44, crest - 22), [fx - 28, fy + 100]) +
    lab("E", g(16, crest - 40), [fx - 28, fy + 56]) +
    lab("F", g(50, H - 60), [fx - 28, fy + H - 40]) +
    note(fx + 2, fy + H + 18, "← Distal", { anchor: "start" }) + note(fx + W / 2, fy + H + 18, "Right maxilla", { anchor: "middle" }) +
    note(fx + W - 2, fy + H + 18, "Mesial →", { anchor: "end" });
  return {
    id: "rdMaxMolar", lec: "rd-anatomy",
    title: "Maxillary molar periapical",
    caption: "Radiographic Anatomy: the posterior maxilla on a drawn periapical of the right molars (distal on the left), six landmarks lettered. Drawn, not a real film.",
    svg: svg(394, 256, "A drawn periapical radiograph of the right maxillary premolars and molars, crowns down, distal on the left, with six structures lettered A to F.", body),
    key: [
      ["A", "Maxillary sinus: a large radiolucency above the premolar and molar roots, its floor a thin radiopaque line"],
      ["B", "Zygomatic process of the maxilla: a J- or U-shaped radiopacity above the molar roots"],
      ["C", "Zygoma: the radiopaque band running posteriorly from the zygomatic process"],
      ["D", "Maxillary tuberosity: the radiopaque bulge distal to the last molar"],
      ["E", "Pterygoid hamulus: a thin radiopaque hook behind and below the tuberosity"],
      ["F", "Coronoid process of the mandible: a triangular radiopacity over the tuberosity on a maxillary molar film"],
    ],
  };
}
