// Head & Neck Anatomy, The neck: triangles, root, viscera and autonomics: the right side of the neck (facing left) with
// its triangles shaded and lettered, as the notes bound them. The anterior triangle (the midline, the mandible's lower
// border, the SCM's front edge) split by the digastric and the omohyoid's superior belly into the submandibular, submental,
// carotid and muscular triangles; the posterior triangle (the SCM's back edge, the trapezius's front edge, the clavicle)
// split by the omohyoid's inferior belly into the occipital and supraclavicular triangles. The muscles and bones that
// bound them are drawn, not lettered; nothing inside the triangles is drawn (the questions ask what lies there).
// Sources: Gray's Anatomy (41st ed.) and Netter's Atlas of Human Anatomy, the triangles of the neck (the SCM from the
// mastoid to the manubrium and the clavicle's medial third, the digastric's two bellies meeting at the hyoid, the
// omohyoid's tendon under the SCM, the trapezius to the clavicle's lateral third); proportions schematic. Refined
// 2026-12-01: the digastric's anterior belly runs up to the mandible (its digastric fossa beside the symphysis), so the
// submandibular and submental triangles reach the jaw, and the digastric and omohyoid are drawn under the SCM, which
// covers them (Gray's; Netter's).
import { svg, label, note, smooth, r1 } from "./shared.mjs";

const poly = (pts) => "M" + pts.map((p) => r1(p[0]) + " " + r1(p[1])).join("L") + "Z";
/* a muscle as a band: a center line and a half-width, the ends square */
function band(pts, w){
  const L = [], R = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
    const hw = typeof w === "function" ? w(i / (pts.length - 1)) : w;
    L.push([pts[i][0] - dy / n * hw, pts[i][1] + dx / n * hw]); R.push([pts[i][0] + dy / n * hw, pts[i][1] - dx / n * hw]);
  }
  return poly(L.concat(R.reverse()));
}

export default function(){
  /* the neck's outline: the chin and the mandible's lower border, the ramus, behind the ear to the back of the neck, the
     shoulder and clavicle, up the front of the neck (the midline) to the chin */
  const neck = [[84, 60], [150, 70], [220, 70], [262, 62], [272, 8], [372, 8], [376, 150], [384, 300], [390, 330], [124, 340], [118, 290], [114, 240],
    [110, 196], [116, 160], [106, 120], [94, 92]];
  const neckD = smooth(neck, true);
  /* the triangles */
  const A = [[98, 66], [150, 74], [220, 74], [262, 66], [282, 80], [264, 98], [230, 116], [196, 134], [176, 145], [150, 122], [124, 96], [106, 76]];
  const B = [[90, 64], [104, 77], [124, 98], [150, 124], [174, 148], [150, 154], [128, 156], [112, 150], [104, 118], [94, 92]];
  const C = [[266, 104], [244, 140], [222, 178], [200, 217], [184, 196], [168, 176], [158, 158], [176, 152], [200, 140], [236, 120]];
  const D = [[150, 160], [166, 182], [184, 204], [199, 222], [180, 254], [160, 288], [136, 322], [120, 300], [116, 250], [112, 196], [118, 162]];
  const E = [[318, 70], [288, 150], [262, 206], [236, 258], [300, 270], [366, 282], [362, 210], [356, 140], [350, 52], [334, 40]];
  const F = [[236, 266], [224, 290], [210, 320], [290, 314], [374, 306], [368, 290], [300, 278]];
  const bones =
    /* the mandible's body and ramus (above the neck) */
    `<path class="rsf-bone" d="M86 6L84 30Q78 46 84 60Q118 70 150 70L220 70Q248 70 262 62Q270 52 270 34L274 6Z"/>` +
    /* the mastoid process */
    `<path class="rsf-bone" d="${smooth([[296, 36], [312, 40], [318, 60], [306, 74], [294, 62]], true)}"/>` +
    /* the clavicle and the manubrium's top */
    `<path class="rsf-bone" d="${smooth([[124, 328], [200, 322], [300, 314], [386, 304], [392, 316], [300, 326], [200, 334], [126, 342]], true)}"/>` +
    /* the hyoid: body and greater horn */
    `<path class="rsf-bone" d="${smooth([[118, 150], [140, 148], [176, 146], [180, 152], [140, 158], [118, 158]], true)}"/>`;
  const muscles =
    /* trapezius, from the back of the neck to the clavicle's lateral third */
    `<path class="rsf-musc" d="${poly([[350, 46], [356, 140], [362, 210], [366, 282], [376, 306], [400, 302], [400, 20], [344, 20]])}"/>` +
    /* the digastric (deep to the SCM): the posterior belly from the mastoid notch, the tendon at the hyoid, the anterior
       belly up to the digastric fossa on the mandible beside the midline */
    `<path class="rsf-musc" d="${band([[294, 80], [262, 98], [228, 116], [196, 134], [176, 148]], 6)}"/>` +
    `<path class="rsf-musc" d="${band([[174, 148], [150, 124], [124, 98], [104, 76], [94, 64]], 5.5)}"/>` +
    /* the omohyoid (deep to the SCM): the superior belly from the hyoid down under the SCM, the inferior belly from behind
       it to the trapezius */
    `<path class="rsf-musc" d="${band([[152, 160], [168, 180], [186, 204], [202, 222]], 5)}"/>` +
    `<path class="rsf-musc" d="${band([[234, 266], [300, 276], [368, 288]], 5)}"/>` +
    /* SCM: sternal and clavicular heads, over the others */
    `<path class="rsf-musc" d="${poly([[288, 62], [266, 104], [244, 140], [222, 178], [200, 217], [180, 254], [160, 288], [136, 324], [158, 326], [200, 322], [210, 320], [224, 290], [236, 262], [262, 206], [288, 150], [318, 70], [306, 56]])}"/>` +
    `<path class="rsf-thin" d="M168 322L230 214" opacity=".5"/>`;
  const body =
    `<clipPath id="__U__n"><path d="${neckD}"/></clipPath>` +
    `<g clip-path="url(#__U__n)"><path class="rsf-soft" d="${neckD}"/>` +
    `<path class="rsf-r-a" d="${poly(A)}"/><path class="rsf-r-e" d="${poly(B)}"/><path class="rsf-r-d" d="${poly(C)}"/><path class="rsf-r-b" d="${poly(D)}"/>` +
    `<path class="rsf-r-c" d="${poly(E)}"/><path class="rsf-r-f" d="${poly(F)}"/>` + muscles + `</g>` + bones +
    `<path class="rsf-ink" d="${neckD}"/>` +
    note(386, 354, "Right side, facing left · midline at the front", { anchor: "end" });
  const labels =
    label("A", 196, 100, 196, 100, { noLead: true }) +
    label("B", 128, 136, 128, 136, { noLead: true }) +
    label("C", 214, 162, 214, 162, { noLead: true }) +
    label("D", 150, 236, 150, 236, { noLead: true }) +
    label("E", 318, 178, 318, 178, { noLead: true }) +
    label("F", 306, 296, 306, 296, { noLead: true });
  return {
    id: "hnNeck", lec: "hn-neck",
    title: "The triangles of the neck",
    caption: "The neck: triangles, root, viscera and autonomics: the right side of the neck, facing left, its triangles shaded between the muscles and bones that bound them (the SCM, the trapezius, the digastric, the omohyoid, the mandible, the hyoid and the clavicle). Schematic.",
    svg: svg(400, 360, "A side view of the neck with its muscles drawn and six triangles between them shaded and lettered A to F.", body + labels),
    key: [
      ["A", "Submandibular triangle: between the mandible and the digastric's two bellies (the submandibular gland, the facial artery and vein, nodes)"],
      ["B", "Submental triangle: between the anterior bellies of the digastric and the hyoid, at the midline"],
      ["C", "Carotid triangle: between the posterior belly of the digastric, the superior belly of the omohyoid and the SCM"],
      ["D", "Muscular triangle: between the superior belly of the omohyoid, the SCM and the midline"],
      ["E", "Occipital triangle: the posterior triangle above the omohyoid's inferior belly (CN XI crosses it)"],
      ["F", "Supraclavicular (subclavian) triangle: the posterior triangle below the omohyoid's inferior belly, above the clavicle"],
    ],
  };
}
