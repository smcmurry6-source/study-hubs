// Radiology, Projection Geometry: six drawn periapicals of the same right maxillary premolars, each with one of the errors
// the notes' "Common errors and their causes" table teaches: foreshortening, elongation, overlapped contacts, a cone cut,
// the crowns missed and a blurred image. Lettered only; the key names the error and its cause.
// Sources (what each error looks like; nothing copied): White and Pharoah's Oral Radiology, "Intraoral projections" and
// "Quality assurance" (too much vertical angulation shortens the image, too little lengthens it; a horizontal angle off
// the contacts overlaps them, the overlap denser; a cone cut is a clear, unexposed area with a curved edge from a round
// collimator; the receptor placed too far apically misses the crowns; any motion blurs and doubles the edges); the teeth
// from the tooth library (widget/teeth.js), at a size 2 film's scale (31 by 41 mm). Refined 2026-12-01: the cone cut's
// curve drawn at a round PID's true size, 2.75 in (about 70 mm) across (dentalcare CE559, "Intraoral Radiographic
// Technique"; the US federal performance standard, 21 CFR 1020.31, caps an intraoral beam at 7 cm across at the skin).
// Redrawn 2026-12-02 to look like periapicals (the cranial base's and the neck's treatment): the maxilla's trabeculae fine and
// granular (White and Pharoah, "Normal radiographic anatomy"), the alveolar crest scalloped into interdental septa about
// 1.5 mm above the CEJs with a thin crestal cortex, each root darker at its edges, the film grained and its corners darker.
import { svg, film, filmTooth, bone, label, note, D, smooth } from "./shared.mjs";

const W = 132, H = 96, k = 3.1;
/* one premolar film: the first molar's mesial half, both premolars, the canine and a sliver of the lateral, crowns down,
   mesial to the right. o.sy stretches (elongation) or squashes (foreshortening); o.cej moves the teeth (crowns missed);
   o.shift slides the first premolar and canine toward the molar (the contacts overlap). */
function pm(o = {}){
  const cej = o.cej || 62, sy = o.sy || 1, sh = o.shift || 0;
  const t = (type, x, dy, extra = {}) => filmTooth(type, x, cej + dy, k, Object.assign({ upper: true, mirror: true, sy }, extra));
  const m1 = t("maxM1", 28, 1), p2 = t("maxP2", 56.5, 0), p1 = t("maxP1", 78.5 - sh, -1), c = t("maxC", 101.5 - sh * 1.6, -2), i2 = t("maxI2", 124 - sh * 1.6, -1);
  const crest = cej - 1.5 * k * sy;
  /* the alveolar bone, its crest scalloped: a septum peaking 1.5 mm above the CEJs between each two teeth, its edge a
     thin cortex (the crestal lamina dura) */
  const xs = [28, 56.5, 78.5 - sh, 101.5 - sh * 1.6, 124 - sh * 1.6], dip = crest - 3 * k * sy, edgePts = [[W + 10, crest - 5]];
  for (let i = xs.length - 1; i >= 0; i--) { edgePts.push([xs[i], dip]); if (i) edgePts.push([(xs[i] + xs[i - 1]) / 2, crest]); }
  edgePts.push([xs[0] - 17, crest], [-10, crest - 2 * k * sy]);   // the septum distal to the first molar, at the film's edge
  const edge = smooth(edgePts);
  const bonePath = `M-10 -10H${W + 10}L${edge.slice(1)}Z`;
  const sinus = smooth([[-10, cej - 44 * sy], [30, cej - 41 * sy], [60, cej - 47 * sy], [80, cej - 50 * sy], [96, cej - 58 * sy], [100, -10], [-10, -10]], true);
  const sinusLine = smooth([[-10, cej - 44 * sy], [30, cej - 41 * sy], [60, cej - 47 * sy], [80, cej - 50 * sy], [96, cej - 58 * sy], [102, -10]]);
  const over = o.shift ? `<g style="mix-blend-mode:screen">${p1.svg}${c.svg}</g>` : p1.svg + c.svg;
  return `<rect width="${W}" height="${H}" fill="${D.soft}"/>` +
    bone(bonePath, [-10, -10, W + 10, crest + 6], 77 + (o.seed || 0), { dens: 110, op: 0.5, thin: 1.3 }) +
    `<path d="${edge}" fill="none" stroke="${D.cortex}" stroke-width="1.1" opacity=".7"/>` +
    `<path d="${sinus}" fill="${D.sinus}" opacity=".8"/><path d="${sinusLine}" fill="none" stroke="${D.cortex}" stroke-width="1.6"/>` +
    m1.svg + p2.svg + i2.svg + over + (o.after || "");
}
export default function(){
  const gx = [6, 154, 302], gy = [24, 154];
  /* a cone cut: the round collimator's edge across the film, the part outside it unexposed and clear. The beam is drawn
     at the size of a round PID's (2.75 in, about 70 mm across: a radius of 35 mm at this film's scale) */
  const cut = `<path d="M-2 -2H${W + 2}V${H + 2}H-2Z M-102 30a108 108 0 1 0 216 0a108 108 0 1 0 -216 0Z" fill="#ededed" fill-rule="evenodd"/>`;
  const films = [
    pm({ sy: 0.62, cej: 66, seed: 1 }),                 // A foreshortened
    pm({ sy: 1.42, cej: 50, seed: 2 }),                 // B elongated
    pm({ shift: 9, seed: 3 }),                          // C overlapped contacts
    pm({ seed: 4, after: cut }),                        // D cone cut
    pm({ cej: 92, seed: 5 }),                           // E crowns missed
    pm({ seed: 6 }),                                    // F blurred (its film is softened hard below)
  ];
  const L = ["A", "B", "C", "D", "E", "F"];
  let body = "";
  films.forEach((inner, i) => {
    const x = gx[i % 3], y = gy[i > 2 ? 1 : 0];
    const blurred = i === 5;
    /* the blurred film: the image twice, a little apart, and softened (motion during the exposure) */
    const content = blurred ? `<g opacity=".6">${inner}</g><g opacity=".6" transform="translate(3.2 1.4)">${inner.replace(/__U__b/g, "__U__m")}</g>` : inner;
    body += film(x, y, W, H, content, { n: i + 1, soft: blurred ? 1.9 : 0.5 }) +
      label(L[i], x + 13, y - 12, x + 13, y - 12, { film: true, noLead: true, r: 9.5 });
  });
  body += note(220, 274, "Right maxillary premolars · crowns down · mesial →", { anchor: "middle" });
  return {
    id: "rdErrors", lec: "rd-geometry",
    title: "Six premolar periapicals",
    caption: "Projection Geometry: six drawn periapicals of the same maxillary premolars, each with one of the errors the part teaches. Drawn, not real films.",
    svg: svg(440, 282, "Six small drawn periapical radiographs of the same right maxillary premolars, lettered A to F, each taken differently.", body),
    key: [
      ["A", "Foreshortening (the teeth look too short): excessive vertical angulation"],
      ["B", "Elongation (the teeth look too long): insufficient vertical angulation"],
      ["C", "Overlapped contacts: incorrect horizontal angulation, so the beam doesn't pass through the contacts"],
      ["D", "Cone cut (a clear, unexposed area): the beam wasn't centered on the receptor"],
      ["E", "Crowns missing: the receptor was placed too apically"],
      ["F", "Blurred image: the patient, the tube head or the receptor moved"],
    ],
  };
}
