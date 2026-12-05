// Head & Neck Anatomy, Nose, pterygopalatine fossa, oral cavity and salivary glands: the dorsum of the tongue from above, tip at the
// bottom and the epiglottis at the top, its three territories shaded as the notes' tongue table divides them: the front
// two-thirds (in front of the sulcus terminalis), the back third and the base with the epiglottis. The foramen cecum at
// the tip of the V and the vallate papillae in front of it are lettered too. The key gives each territory's general
// sensation and taste nerves in the notes' words (the vallate papillae, though in front of the sulcus, go with the back
// third: IX). Motor supply isn't drawn (XII for all the tongue's muscles except the palatoglossus, X): it has no place.
// Sources: Gray's Anatomy (41st ed.) and Netter's Atlas of Human Anatomy, the dorsum of the tongue (the V of the sulcus
// terminalis opening forward, 8-12 vallate papillae just in front of it, the foramen cecum at its apex, the lingual
// tonsil behind it, the valleculae either side of the median glossoepiglottic fold and the epiglottis behind them);
// proportions schematic. Redrawn 2026-12-02 for depth (the cranial base's and the neck's treatment), from the same
// sources and the histology texts' papillae (Ross and Pawlina): the dorsum's rounded surface shaded, the median sulcus and
// the sulcus terminalis as grooves; the front two-thirds velvety with filiform papillae and dotted with the redder
// fungiform papillae, thickest at the tip and sides; the foliate papillae as folds on the sides at the back (not
// lettered); each vallate papilla a raised disc in its trench; the lingual tonsil's nodules, some with a crypt; the
// valleculae as pits either side of the median and lateral glossoepiglottic folds; the epiglottis curling up at its free
// edge. The territories keep their colors under the shading.
import { svg, label, note, smooth, r1, rnd } from "./shared.mjs";

const mir = (pts) => pts.map(([x, y]) => [400 - x, y]);
const both = (half) => half.concat(mir(half.slice(0, -1).reverse()));
/* inside a closed polygon */
const inside = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
  const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };

export default function(){
  /* the tongue (left half, from the midline at the back round to the tip), mirrored */
  const tongue = both([[200, 86], [160, 87], [130, 96], [114, 120], [108, 160], [110, 205], [118, 248], [133, 286], [154, 315], [176, 331], [200, 337]]).slice(0, -1);
  const tongueD = smooth(tongue, true);
  /* the sulcus terminalis: a V opening forward, the foramen cecum at its tip */
  const V = [[104, 196], [134, 177], [168, 158], [200, 142], [232, 158], [266, 177], [296, 196]];
  /* the back third ends at the base, about where the lingual tonsil gives way to the valleculae */
  const baseLine = [[100, 118], [150, 110], [200, 108], [250, 110], [300, 118]];
  /* regions as polygons clipped to the tongue */
  const front = [[90, 196]].concat(V, [[310, 196], [310, 360], [90, 360]]);
  const back = [[90, 196]].concat(V, [[310, 196], [310, 118]], baseLine.slice().reverse(), [[90, 118]]);
  const base = [[90, 118]].concat(baseLine, [[310, 118], [310, 60], [90, 60]]);
  const poly = (pts) => "M" + pts.map((p) => r1(p[0]) + " " + r1(p[1])).join("L") + "Z";
  const R = rnd(7);

  /* the vallate papillae: a row in front of the V, each a raised disc in its trench */
  const along = (t) => { const seg = t * (V.length - 1), i = Math.min(V.length - 2, Math.floor(seg)), f = seg - i; return [V[i][0] + (V[i + 1][0] - V[i][0]) * f, V[i][1] + (V[i + 1][1] - V[i][1]) * f]; };
  const vp = [];
  for (let i = 0; i < 9; i++) { const t = 0.12 + i * 0.095; const [x, y] = along(t); vp.push([x, y + 13]); }
  let vall = "";
  vp.forEach(([x, y], i) => { const r = 4.4 + (i % 3 === 1 ? 0.6 : 0) - (i === 0 || i === 8 ? 0.5 : 0);
    vall += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r + 1)}" fill="none" stroke="#000" stroke-width="1.8" opacity=".3"/>` +
      `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="url(#__U__bump)"/>` +
      `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="none" stroke="var(--rsf-ink)" stroke-width=".8" opacity=".55"/>`; });

  /* filiform papillae over the front two-thirds: a fine velvet of light flecks (seeded, so it draws the same every build) */
  const frontIn = (x, y) => inside(tongue, x, y) && y > 150 + Math.abs(x - 200) * 0.5 + 16;
  let fili = "";
  for (let n = 0; n < 520; n++) { const x = 112 + R() * 176, y = 160 + R() * 176; if (!frontIn(x, y)) continue;
    fili += `<path d="M${r1(x)} ${r1(y)}l${r1(-0.5 + R())} ${r1(1.6 + R())}"/>`; }
  /* fungiform papillae: redder dots, thickest at the tip and along the sides */
  let fung = "";
  for (let n = 0, k = 0; n < 900 && k < 64; n++) { const x = 112 + R() * 176, y = 170 + R() * 166; if (!frontIn(x, y)) continue;
    const edge = Math.min(Math.abs(x - 112), Math.abs(288 - x)) / 88, tip = (y - 170) / 166;
    if (R() > 0.25 + 0.75 * Math.max(1 - edge, tip)) continue; k++;
    const r = 1.4 + R() * 0.9;
    fung += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="var(--rsf-art)" opacity=".42"/><circle cx="${r1(x - r * 0.3)}" cy="${r1(y - r * 0.3)}" r="${r1(r * 0.4)}" fill="#fff" opacity=".45"/>`; }
  /* the foliate papillae: folds on each side at the back of the oral part */
  let fol = "";
  for (const sg of [-1, 1]) for (let i = 0; i < 5; i++) {
    const y = 176 + i * 7, x = 200 + sg * (90.5 - i * 0.2) - sg * 0.4 * i;
    fol += `<path d="M${r1(x)} ${r1(y)}l${r1(-sg * 9)} ${r1(1.6)}" stroke="#000" stroke-width="1.4" opacity=".24" stroke-linecap="round"/>` +
      `<path d="M${r1(x)} ${r1(y + 2.2)}l${r1(-sg * 8)} ${r1(1.4)}" stroke="#fff" stroke-width="1" opacity=".3" stroke-linecap="round"/>`; }
  /* the lingual tonsil: low nodules over the back third, some with a crypt */
  const TN = [[156, 126, 8], [180, 120, 7.4], [206, 119, 7.8], [232, 122, 7.2], [254, 129, 7.8], [132, 140, 7.4], [146, 152, 6.8], [164, 138, 6.4],
    [190, 134, 6.6], [214, 134, 6.4], [238, 138, 6.8], [268, 142, 7.4], [256, 154, 6.8], [124, 166, 6.6], [276, 166, 6.6], [170, 152, 5.4],
    [230, 152, 5.4], [118, 128, 5.8], [282, 128, 5.8], [140, 172, 5], [260, 172, 5]];
  let tons = "";
  for (const [x, y, r] of TN) {
    tons += `<ellipse cx="${x}" cy="${r1(y + 1.4)}" rx="${r1(r + 0.4)}" ry="${r1(r * 0.7 + 0.4)}" fill="#000" opacity=".1"/>` +
      `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r1(r * 0.7)}" fill="url(#__U__bump)"/>` +
      `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r1(r * 0.7)}" fill="none" stroke="var(--rsf-ink)" stroke-width=".6" opacity=".22"/>`;
    if (r > 6.5) tons += `<circle cx="${r1(x + 0.6)}" cy="${r1(y + 0.4)}" r="1.1" fill="var(--rsf-hole-ink)" opacity=".55"/>`;
  }
  /* the valleculae (pits), the median glossoepiglottic fold between them, the lateral folds at their sides */
  const vallecula = (sg) => smooth([[200 + sg * 5, 102], [200 + sg * 22, 101], [200 + sg * 38, 96], [200 + sg * 36, 90], [200 + sg * 14, 91]], true);
  /* the epiglottis: its lingual surface rising from the base, the free edge curling up toward us */
  const epi = smooth([[200, 92], [186, 86], [170, 70], [158, 50], [156, 32], [170, 22], [200, 27], [230, 22], [244, 32], [242, 50], [230, 70], [214, 86]], true);
  const rim = smooth([[160, 40], [158, 31], [170, 23.5], [200, 28.5], [230, 23.5], [242, 31], [240, 40]]);

  const defs = `<defs><clipPath id="__U__t"><path d="${tongueD}"/></clipPath>` +
    /* the dorsum's dome: darker toward the margins; a raised spot: lit at its top left */
    `<radialGradient id="__U__dome" gradientUnits="userSpaceOnUse" cx="196" cy="214" r="150"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>` +
    `<radialGradient id="__U__bump" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".6" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="__U__pit" cx=".5" cy=".55" r=".6"><stop offset="0" style="stop-color:var(--rsf-hole-ink);stop-opacity:.7"/><stop offset="1" style="stop-color:var(--rsf-hole-ink);stop-opacity:.15"/></radialGradient>` +
    `<linearGradient id="__U__epi" gradientUnits="userSpaceOnUse" x1="0" y1="92" x2="0" y2="22"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient></defs>`;
  const body = defs +
    /* the epiglottis behind the tongue */
    `<path class="rsf-r-c" d="${epi}"/><path d="${epi}" fill="url(#__U__epi)"/>` +
    `<path d="${rim}" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".4"/>` +
    `<path d="M200 31Q199 60 200 88" fill="none" stroke="#000" stroke-width="2" opacity=".12" stroke-linecap="round"/>` +
    `<path class="rsf-ink" d="${epi}"/>` +
    /* the tongue: its territories, then the shading and the surface */
    `<g clip-path="url(#__U__t)"><path class="rsf-r-d" d="${poly(front)}"/><path class="rsf-r-a" d="${poly(back)}"/><path class="rsf-r-c" d="${poly(base)}"/>` +
    `<path d="${tongueD}" fill="url(#__U__dome)"/>` +
    `<g stroke="#fff" stroke-width=".9" stroke-linecap="round" stroke-opacity=".62" style="opacity:var(--rsf-hi)">${fili}</g>` + fung + fol + tons +
    /* the median sulcus and the sulcus terminalis, grooves: a shadow and a lit lower edge */
    `<path d="M200 156Q199 240 200 322" fill="none" stroke="#000" stroke-width="3" opacity=".2" stroke-linecap="round"/>` +
    `<path d="M201.6 158Q201 240 201.6 320" fill="none" stroke="#fff" stroke-width="1" opacity=".35" stroke-linecap="round"/>` +
    `<path d="${smooth(V)}" fill="none" stroke="#000" stroke-width="3.2" opacity=".2"/>` +
    `<path d="${smooth(V)}" fill="none" stroke="var(--rsf-ink)" stroke-width="1.2" opacity=".6"/>` +
    `<path d="${smooth(V.map(([x, y]) => [x, y + 2.2]))}" fill="none" stroke="#fff" stroke-width="1" opacity=".4"/>` +
    `<path class="rsf-dash" d="${smooth(baseLine)}"/>` +
    /* the valleculae and the folds */
    [-1, 1].map((sg) => `<path d="${vallecula(sg)}" fill="url(#__U__pit)"/><path class="rsf-thin" d="${vallecula(sg)}" opacity=".6"/>`).join("") +
    `<path d="M200 91L200 103" stroke="#fff" stroke-width="2.4" opacity=".4" stroke-linecap="round"/><path class="rsf-thin" d="M200 92L200 102" opacity=".5"/>` +
    `</g>` +
    vall +
    `<ellipse cx="200" cy="146.5" rx="3.6" ry="3" fill="url(#__U__pit)"/><circle class="rsf-pit" cx="200" cy="147" r="2" opacity=".8"/>` +
    `<path class="rsf-ink" d="${tongueD}"/>` +
    note(14, 18, "Posterior ↑", { anchor: "start" }) + note(386, 346, "Tip of the tongue ↓", { anchor: "end" });
  const labels =
    label("A", 236, 268, 340, 270) +
    label("B", 240, 146, 340, 140) +
    label("C", 224, 44, 340, 44) +
    label("D", 200, 146, 62, 120) +
    label("E", vp[2][0], vp[2][1], 62, 196);
  return {
    id: "hnTongue", lec: "hn-oral",
    title: "The dorsum of the tongue",
    caption: "Nose, pterygopalatine fossa, oral cavity and salivary glands: the tongue from above, tip at the bottom and the epiglottis at the top, its three sensory territories shaded. Schematic.",
    svg: svg(400, 352, "A drawing of the top of the tongue with the epiglottis behind it, three regions shaded and five parts lettered A to E.", body + labels),
    key: [
      ["A", "Front two-thirds: general sensation by the lingual nerve (V3), taste by the chorda tympani (VII)"],
      ["B", "Back third, behind the sulcus terminalis: general sensation and taste both by IX"],
      ["C", "Base and epiglottis: general sensation and taste by the internal laryngeal nerve (X)"],
      ["D", "Foramen cecum, at the tip of the V: the start of the thyroglossal duct"],
      ["E", "Vallate papillae, 8-12 in a V just in front of the sulcus terminalis, rich in taste buds: supplied with the back third (IX)"],
    ],
  };
}
