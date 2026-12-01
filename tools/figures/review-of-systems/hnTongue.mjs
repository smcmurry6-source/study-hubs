// Head & Neck Anatomy, Nose, pterygopalatine fossa, oral cavity and salivary glands: the dorsum of the tongue from above, tip at the
// bottom and the epiglottis at the top, its three territories shaded as the notes' tongue table divides them: the front
// two-thirds (in front of the sulcus terminalis), the back third and the base with the epiglottis. The foramen cecum at
// the tip of the V and the vallate papillae in front of it are lettered too. The key gives each territory's general
// sensation and taste nerves in the notes' words (the vallate papillae, though in front of the sulcus, go with the back
// third: IX). Motor supply isn't drawn (XII for all the tongue's muscles except the palatoglossus, X): it has no place.
// Sources: Gray's Anatomy (41st ed.) and Netter's Atlas of Human Anatomy, the dorsum of the tongue (the V of the sulcus
// terminalis opening forward, 8-12 vallate papillae just in front of it, the foramen cecum at its apex, the lingual
// tonsil behind it, the valleculae either side of the median glossoepiglottic fold and the epiglottis behind them);
// proportions schematic.
import { svg, label, note, smooth, r1 } from "./shared.mjs";

const mir = (pts) => pts.map(([x, y]) => [400 - x, y]);
const both = (half) => half.concat(mir(half.slice(0, -1).reverse()));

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
  /* the vallate papillae: a row in front of the V, each a ring in a moat */
  let vall = "";
  const along = (t) => { const seg = t * (V.length - 1), i = Math.min(V.length - 2, Math.floor(seg)), f = seg - i; return [V[i][0] + (V[i + 1][0] - V[i][0]) * f, V[i][1] + (V[i + 1][1] - V[i][1]) * f]; };
  const vp = [];
  for (let i = 0; i < 9; i++) { const t = 0.12 + i * 0.095; const [x, y] = along(t); vp.push([x, y + 13]); }
  for (const [x, y] of vp) vall += `<circle class="rsf-paper" cx="${r1(x)}" cy="${r1(y)}" r="4.6"/><circle class="rsf-thin" cx="${r1(x)}" cy="${r1(y)}" r="4.6"/><circle class="rsf-thin" cx="${r1(x)}" cy="${r1(y)}" r="2.2"/>`;
  /* fungiform papillae: a scatter of small dots over the front two-thirds, thicker at the tip and sides */
  let fung = "";
  const F = [[160, 226], [182, 252], [222, 238], [248, 222], [148, 264], [252, 278], [176, 298], [224, 302], [200, 320], [134, 236], [266, 250], [168, 206], [234, 204], [190, 274], [212, 264], [144, 292], [258, 298], [188, 226]];
  for (const [x, y] of F) fung += `<circle class="rsf-thin" cx="${x}" cy="${y}" r="1.7"/>`;
  /* the lingual tonsil: low bumps over the back third */
  let tons = "";
  const T = [[156, 126], [180, 121], [206, 120], [232, 123], [254, 130], [132, 140], [146, 152], [176, 138], [226, 138], [268, 142], [256, 154], [124, 166], [276, 166]];
  for (const [x, y] of T) tons += `<ellipse class="rsf-soft" cx="${x}" cy="${y}" rx="7.5" ry="5"/><ellipse class="rsf-thin" cx="${x}" cy="${y}" rx="7.5" ry="5"/>`;
  /* the valleculae and the median glossoepiglottic fold, then the epiglottis behind them */
  const vallecula = (sg) => smooth([[200 + sg * 5, 102], [200 + sg * 22, 101], [200 + sg * 38, 96], [200 + sg * 36, 90], [200 + sg * 14, 91]], true);
  const epi = smooth([[200, 92], [186, 86], [170, 70], [158, 50], [156, 32], [170, 22], [200, 27], [230, 22], [244, 32], [242, 50], [230, 70], [214, 86]], true);
  const body =
    `<clipPath id="__U__t"><path d="${tongueD}"/></clipPath>` +
    `<g clip-path="url(#__U__t)"><path class="rsf-r-d" d="${poly(front)}"/><path class="rsf-r-a" d="${poly(back)}"/><path class="rsf-r-c" d="${poly(base)}"/>` +
    `<path class="rsf-dash" d="${smooth(baseLine)}"/></g>` +
    [-1, 1].map((sg) => `<path class="rsf-soft" d="${vallecula(sg)}"/><path class="rsf-thin" d="${vallecula(sg)}"/>`).join("") +
    `<path class="rsf-thin" d="M200 92L200 102"/>` +
    `<path class="rsf-r-c" d="${epi}"/><path class="rsf-ink" d="${epi}"/>` +
    tons + fung +
    `<path class="rsf-thin" d="M200 152L200 322"/>` +
    `<g clip-path="url(#__U__t)"><path class="rsf-ink" d="${smooth(V)}"/></g>` + vall +
    `<circle class="rsf-hole" cx="200" cy="146" r="3.2"/>` +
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
