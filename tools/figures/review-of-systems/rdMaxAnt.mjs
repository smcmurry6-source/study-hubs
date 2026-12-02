// Radiology, Radiographic Anatomy: a periapical of the maxillary central incisors with the five midline landmarks the part
// teaches (the notes' "Maxillary landmarks" table): the intermaxillary suture, the incisive foramen, the anterior nasal
// spine, the nasal septum and the nasal fossa. Drawn, not a real film: schematic in its bone pattern and soft tissue.
// Sources (they set where each sits and how it looks; nothing copied): White and Pharoah's Oral Radiology, "Normal
// radiographic anatomy" (the incisive foramen projected between the central incisor roots, usually at their middle and
// apical thirds; the anterior nasal spine V-shaped, in the midline about 1.5-2 cm above the alveolar crest, where the septum
// meets the nasal floor; the intermaxillary suture a thin radiolucent line between the centrals, bordered by thin cortex);
// the teeth from the tooth library (widget/teeth.js: Wheeler's crown and root lengths). Refined 2026-12-01: the incisive
// foramen between the central incisors' apices (dentalcare CE601, "Normal anatomical landmarks"; VCU's dental radiology
// course pages) and about 3.5 by 4.3 mm (CBCT studies: a mean width of about 3.6 mm); the film about 41 mm long, as a real one.
// Redrawn 2026-12-02 to look like a periapical: the anterior maxilla's trabeculae fine and granular (White and Pharoah), the nasal
// fossae a little less than black (the soft tissue over them), each root darker at its edges, the film grained.
import { svg, film, filmTooth, bone, label, note, D, smooth, P } from "./shared.mjs";

export default function(){
  /* dy: the film's top edge sits this far below the drawing's top, so the film is about 41 mm long (a real film's length) */
  const W = 200, H = 305, dy = 45, k = 7.5, mx = 100, cej = 256, fx = 66, fy = 10;
  /* the teeth: #8 left of the midline and #9 right (as mounted, facing the patient), the laterals at the film's edges */
  const half = (8.5 / 2) * k, lat = (8.5 / 2 + 6.5 / 2) * k;
  const t8 = filmTooth("maxI1", mx - half, cej, k, { upper: true, mirror: true });
  const t9 = filmTooth("maxI1", mx + half, cej, k, { upper: true });
  const t7 = filmTooth("maxI2", mx - half - lat + 1, cej + 2, k, { upper: true, mirror: true });
  const t10 = filmTooth("maxI2", mx + half + lat - 1, cej + 2, k, { upper: true });
  const floor = 116;           // the nasal floor at the midline (the spine sits there): about 17.5 mm above the crest
  /* the alveolar bone: everything above the crest (1.5 mm above the CEJ between the teeth), the fossae drawn over it */
  const crest = cej - 1.5 * k;
  const bonePath = `M0 0H${W}V${crest + 8}` +
    `C${W - 6} ${crest + 8} ${mx + half + lat / 2 + 6} ${crest + 10} ${mx + half + lat / 2} ${crest}` +
    `C${mx + half + 8} ${crest + 14} ${mx + 10} ${crest + 14} ${mx} ${crest}` +
    `C${mx - 10} ${crest + 14} ${mx - half - 8} ${crest + 14} ${mx - half - lat / 2} ${crest}` +
    `C${mx - half - lat / 2 - 6} ${crest + 10} 6 ${crest + 8} 0 ${crest + 8}Z`;
  /* the nasal fossae: dark, above a floor that rises a little toward the sides, split by the septum */
  const fossaL = smooth([[mx - 7, floor - 4], [mx - 30, floor - 3], [mx - 58, floor - 11], [mx - 80, floor - 26], [mx - 90, floor - 40], [mx - 90, -10], [mx - 7, -10]], true);
  const fossaR = smooth([[mx + 7, floor - 4], [mx + 30, floor - 3], [mx + 58, floor - 11], [mx + 80, floor - 26], [mx + 90, floor - 40], [mx + 90, -10], [mx + 7, -10]], true);
  const floorL = smooth([[mx - 2, floor], [mx - 30, floor + 1], [mx - 58, floor - 8], [mx - 82, floor - 24], [mx - 92, floor - 38]]);
  const floorR = smooth([[mx + 2, floor], [mx + 30, floor + 1], [mx + 58, floor - 8], [mx + 82, floor - 24], [mx + 92, floor - 38]]);
  /* the septum: a slightly wavy radiopaque band down the midline to the spine */
  const septum = smooth([[mx - 5, -10], [mx - 6, 20], [mx - 4, 45], [mx - 6, 70], [mx - 4, floor - 2], [mx + 4, floor - 2], [mx + 6, 70], [mx + 4, 45], [mx + 6, 20], [mx + 5, -10]], true);
  /* the anterior nasal spine: V-shaped, at the midline of the floor */
  const spine = `M${mx - 15} ${floor - 6}L${mx} ${floor + 9}L${mx + 15} ${floor - 6}L${mx + 7} ${floor - 6}L${mx} ${floor + 1}L${mx - 7} ${floor - 6}Z`;
  /* the incisive foramen: an ovoid radiolucency between the central incisors' apices (about 3.5 by 4.3 mm) */
  const forY = t8.apexY - 6;
  const foramen = `<ellipse cx="${mx}" cy="${forY}" rx="13" ry="16" fill="#2a2a2a"/><ellipse cx="${mx}" cy="${forY}" rx="13" ry="16" fill="none" stroke="#9a9a9a" stroke-width="1.3" opacity=".7"/>`;
  /* the intermaxillary suture: a thin radiolucent line, thin cortex on each side, from the crest to the floor */
  const sut = smooth([[mx, crest + 2], [mx + 1, crest - 30], [mx - 1, forY + 10], [mx, forY - 12], [mx + 1, floor + 30], [mx, floor + 8]]);
  const inner =
    `<rect width="${W}" height="${H}" fill="${D.soft}"/>` +
    `<path d="M0 ${H - 26}H${W}V${H}H0Z" fill="${D.air}"/><g transform="translate(0 ${-dy})">` +
    bone(bonePath, [0, 0, W, crest + 12], 811, { dens: 40, op: 0.5, thin: 1.5 }) +
    `<path d="${fossaL}" fill="${D.sinus}" opacity=".82"/><path d="${fossaR}" fill="${D.sinus}" opacity=".82"/>` +
    `<path d="${floorL}" fill="none" stroke="${D.cortex}" stroke-width="3.2"/><path d="${floorR}" fill="none" stroke="${D.cortex}" stroke-width="3.2"/>` +
    `<path d="${septum}" fill="#9d9d9d"/>` +
    `<path d="${spine}" fill="${D.cortex}"/>` +
    `<path d="${sut}" fill="none" stroke="#bdbdbd" stroke-width="4.2" opacity=".55"/><path d="${sut}" fill="none" stroke="#1c1c1c" stroke-width="2"/>` +
    foramen +
    t7.svg + t10.svg + t8.svg + t9.svg + `</g>`;
  const g = (x, y) => [fx + x, fy + y - dy];
  const lab = (L, p, t) => label(L, p[0], p[1], t[0], t[1], { film: true });
  const body = film(fx, fy, W, H, inner, { n: 1 }) +
    lab("A", g(mx + 0.5, crest - 14), [fx + W + 32, fy + crest - 14 - dy]) +
    lab("B", g(mx + 9, forY + 2), [fx + W + 32, fy + forY - 30 - dy]) +
    lab("C", g(mx - 9, floor - 1), [fx - 32, fy + floor + 26 - dy]) +
    lab("D", g(mx - 3, 78), [fx - 32, fy + 78 - dy]) +
    lab("E", g(mx + 50, 88), [fx + W + 32, fy + 88 - dy]) +
    note(fx + W / 2, fy + H + 18, "Maxillary central incisor periapical", { anchor: "middle" });
  return {
    id: "rdMaxAnt", lec: "rd-anatomy",
    title: "Maxillary incisor periapical",
    caption: "Radiographic Anatomy: the midline of the anterior maxilla on a drawn periapical of the central incisors, five landmarks lettered. Drawn, not a real film.",
    svg: svg(332, 341, "A drawn periapical radiograph of the maxillary central and lateral incisors, crowns down, with five midline structures lettered A to E.", body),
    key: [
      ["A", "Intermaxillary (median) suture: a thin radiolucent line between the central incisors"],
      ["B", "Incisive (nasopalatine) foramen: a round or ovoid radiolucency between the central incisor roots"],
      ["C", "Anterior nasal spine: a V-shaped radiopacity at the midline of the nasal floor"],
      ["D", "Nasal septum: the radiopaque band dividing the nasal fossa"],
      ["E", "Nasal fossa: a large radiolucency above the incisors"],
    ],
  };
}
