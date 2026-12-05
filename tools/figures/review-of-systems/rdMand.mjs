// Radiology, Radiographic Anatomy: two drawn mandibular periapicals with the notes' mandibular landmarks: the incisors'
// genial tubercles around the lingual foramen, and, on the right premolars and molars (as mounted: distal on the left),
// the mental foramen, the mandibular canal, the external oblique and mylohyoid ridges and the submandibular fossa.
// Drawn, not real films.
// Sources (where each sits and how it looks; nothing copied): White and Pharoah's Oral Radiology, "Normal radiographic
// anatomy" (the genial tubercles a radiopaque ring below the incisor apices in the midline, the lingual foramen the dark dot
// in it; the mental foramen usually near the second premolar's apex, round or oval, its lamina dura intact when it lies
// over a root; the canal a dark band between two thin radiopaque lines, below the molar apices, running forward to the
// mental foramen; the external oblique ridge running down and forward from the ramus, higher on the film than the
// mylohyoid ridge, which runs down and forward near the molar apices; the submandibular fossa a sparse, darker area below
// the mylohyoid ridge); the teeth from the tooth library (widget/teeth.js). Refined 2026-12-01: the canal drawn about 2.3 mm
// wide inside its cortical lines (CBCT studies of the canal: about 2-3 mm across) and a little lower, below the molar
// apices; the mental foramen about 3.3 by 3 mm, between the premolars (radiographic studies: a mean of about 3-4 mm, most
// often below the second premolar or between the two; the notes say "below or between the premolars").
// Redrawn 2026-12-02 to look like periapicals: the trabeculae of the anterior mandible thin and running up and down between the
// incisor roots (a "ladder"), those of the posterior mandible coarser, with larger marrow spaces, running mostly across
// (White and Pharoah, "Normal radiographic anatomy"); each root darker at its edges, the film grained.
import { svg, film, filmTooth, bone, label, note, D, smooth } from "./shared.mjs";

export default function(){
  const k = 6.5, H = 200, top = 34;
  /* the incisor film: portrait, the centrals at the midline, crowns up */
  const W1 = 118, x1 = 8, mx = W1 / 2, cejI = 74;
  const halfI = (5 / 2) * k, latI = (5 / 2 + 5.5 / 2) * k;
  const i24 = filmTooth("manI1", mx - halfI, cejI, k, { mirror: true });
  const i25 = filmTooth("manI1", mx + halfI, cejI, k);
  const i26 = filmTooth("manI2", mx - halfI - latI, cejI - 1, k, { mirror: true });
  const i23 = filmTooth("manI2", mx + halfI + latI, cejI - 1, k);
  const crestI = cejI + 1.5 * k;
  const boneI = `M-10 ${crestI + 6}C10 ${crestI + 6} ${mx - halfI - latI / 2 - 4} ${crestI + 4} ${mx - halfI - latI / 2} ${crestI}` +
    `C${mx - halfI - 6} ${crestI - 8} ${mx - 6} ${crestI - 8} ${mx} ${crestI}C${mx + 6} ${crestI - 8} ${mx + halfI + 6} ${crestI - 8} ${mx + halfI + latI / 2} ${crestI}` +
    `C${mx + halfI + latI / 2 + 4} ${crestI + 4} ${W1 - 10} ${crestI + 6} ${W1 + 10} ${crestI + 6}V${H + 10}H-10Z`;
  const gt = { x: mx, y: i24.apexY + 26 };
  const inc = `<rect width="${W1}" height="${H}" fill="${D.soft}"/><path d="M0 0H${W1}V12H0Z" fill="${D.air}"/>` +
    bone(boneI, [-10, crestI - 10, W1 + 10, H + 10], 233, { dens: 34, stretch: 0.5, op: 0.55, thin: 1.4 }) +
    `<circle cx="${gt.x}" cy="${gt.y}" r="10.5" fill="none" stroke="${D.cortex}" stroke-width="6"/><circle cx="${gt.x}" cy="${gt.y}" r="2.8" fill="#151515"/>` +
    i26.svg + i23.svg + i24.svg + i25.svg;
  /* the molar film: landscape, the right premolars and molars, mesial to the right */
  const W2 = 262, x2 = 166, cej = 70;
  const m31 = filmTooth("manM2", 46, cej + 1, k, { mirror: true });
  const m30 = filmTooth("manM1", 116, cej, k, { mirror: true });
  const p29 = filmTooth("manP2", 175, cej - 2, k, { mirror: true });
  const p28 = filmTooth("manP1", 221, cej - 3, k, { mirror: true });
  const crest = cej + 1.5 * k;
  /* distal to the last molar the bone rises into the ramus (top left) */
  const boneM = `M-10 28C2 40 8 ${crest - 4} 14 ${crest}C30 ${crest + 4} 76 ${crest - 8} 81 ${crest}C86 ${crest - 8} 146 ${crest - 8} 151 ${crest}` +
    `C156 ${crest - 8} 194 ${crest - 8} 198 ${crest}C202 ${crest - 8} 240 ${crest - 8} 244 ${crest}C248 ${crest - 6} ${W2} ${crest - 2} ${W2 + 10} ${crest}V${H + 10}H-10Z`;
  /* the submandibular fossa: a sparser, darker field below the mylohyoid ridge in the molar region */
  const fossa = smooth([[-10, 128], [40, 140], [100, 156], [150, 170], [168, 196], [150, H + 10], [-10, H + 10]], true);
  /* the ridges and the canal */
  const eor = smooth([[-10, 50], [14, 66], [40, 82], [76, 96], [112, 108], [140, 116]]);
  const mhr = smooth([[-10, 114], [40, 126], [90, 140], [140, 156], [170, 166]]);
  const canalMid = [[-10, 157], [40, 167], [90, 177], [140, 183], [176, 184], [196, 180]];
  const canal = smooth(canalMid);
  const mf = { x: 199, y: 177 };
  const mol = `<rect width="${W2}" height="${H}" fill="${D.soft}"/><path d="M0 0H${W2}V10H0Z" fill="${D.air}"/>` +
    bone(boneM, [-10, crest - 10, W2 + 10, H + 10], 3011, { dens: 22, stretch: 2.2, op: 0.6, thin: 1.2 }) +
    `<path d="${fossa}" fill="#141414" opacity=".5"/>` +
    `<path d="${canal}" fill="none" stroke="#c4c4c4" stroke-width="19" opacity=".75"/><path d="${canal}" fill="none" stroke="#2c2c2c" stroke-width="15" opacity=".88"/>` +
    `<ellipse cx="${mf.x}" cy="${mf.y}" rx="11" ry="10" fill="#232323"/>` +
    p28.svg + p29.svg + m30.svg + m31.svg +
    /* the ridges over the roots: on a film densities add, so a ridge shows where it crosses a root too */
    `<path d="${eor}" fill="none" stroke="#e2e2e2" stroke-width="6" opacity=".55"/>` +
    `<path d="${mhr}" fill="none" stroke="#e2e2e2" stroke-width="3.6" opacity=".5"/>`;
  const lab = (L, fxx, p, t) => label(L, fxx + p[0], top + p[1], t[0], t[1], { film: true });
  const yT = 16, yB = top + H + 20;
  const body = film(x1, top, W1, H, inc, { n: 1 }) + film(x2, top, W2, H, mol, { n: 2 }) +
    lab("A", x1, [gt.x - 8, gt.y + 6], [x1 + 30, yB]) +
    lab("B", x1, [gt.x, gt.y], [x1 + 88, yB]) +
    lab("C", x2, [mf.x + 5, mf.y + 4], [x2 + 214, yB]) +
    lab("D", x2, [60, 171], [x2 + 70, yB]) +
    lab("E", x2, [16, 67], [x2 + 34, yT]) +
    lab("F", x2, [150, 159], [x2 + 150, yB]) +
    lab("G", x2, [14, 187], [x2 + 18, yB]) +
    note(x1 + W1 / 2, top - 8, "Incisors", { anchor: "middle" }) +
    note(x2 + W2 - 2, top - 8, "Right molars · mesial →", { anchor: "end" });
  return {
    id: "rdMand", lec: "rd-anatomy",
    title: "Mandibular periapicals",
    caption: "Radiographic Anatomy: drawn periapicals of the mandibular incisors and of the right premolars and molars (distal on the left), seven landmarks lettered. Drawn, not real films.",
    svg: svg(436, 278, "Two drawn periapical radiographs of the mandible, crowns up: the incisors on the left and the right premolars and molars on the right, with seven structures lettered A to G.", body),
    key: [
      ["A", "Genial tubercles: a radiopaque ring at the midline, below the incisor apices"],
      ["B", "Lingual foramen: the radiolucent dot in the middle of the genial tubercles"],
      ["C", "Mental foramen: a round or ovoid radiolucency near the premolar apices (an intact lamina dura tells it from a lesion)"],
      ["D", "Mandibular (inferior alveolar) canal: a radiolucent band between two thin radiopaque lines, below the molar apices"],
      ["E", "External oblique ridge: the higher radiopaque line, crossing the molar region (buccal)"],
      ["F", "Mylohyoid ridge: the lower radiopaque line, running down and forward (lingual)"],
      ["G", "Submandibular gland fossa: a radiolucent area below the mylohyoid ridge"],
    ],
  };
}
