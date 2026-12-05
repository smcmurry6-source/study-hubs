/* Where the three long pathways cross, and what a hemisection and an anterior spinal artery stroke take out.
   Left: the medulla and cord as a schematic coronal ladder, midline dashed, one neuron chain per pathway: the dorsal
   columns (touch from one side), the spinothalamic tract (pain from the other side) and the corticospinal tract, with
   a hemisection of one half. Right: the cord in cross-section with the same tracts in place and the anterior spinal
   artery's territory hatched. Schematic: tracts are drawn as single lines in the ladder, sides are not claimed as the
   patient's left or right, and the inset's tract outlines are simplified.
   Sources, and what each settled:
   - OpenStax Anatomy & Physiology 2e (16.4, and its 14.5 as adapted by Lumen Learning): dorsal column fibers ascend on
     the same side (gracilis medial, cuneatus lateral), synapse in the nucleus gracilis and cuneatus in the medulla and
     cross there to ascend as the medial lemniscus; spinothalamic fibers synapse in the dorsal horn and the second
     neuron crosses in the cord near its level of entry, ascending in the anterolateral cord.
   - StatPearls, "Pyramidal tract lesions" and "Lateral corticospinal tract": about 85-90% of corticospinal fibers
     cross at the pyramidal decussation in the caudal medulla, below the sensory decussation, and descend in the
     lateral funiculus to the ventral horn.
   - StatPearls, "Anterior spinal artery syndrome" and "Anterior cord syndrome": one midline anterior spinal artery in
     the anterior median fissure supplies the anterior two-thirds (anterior and lateral funiculi, the central gray and
     ventral horns, the bases of the dorsal horns), so corticospinal and spinothalamic loss is bilateral; the two
     posterior spinal arteries (posterolateral sulci, drawn unlabeled) supply the dorsal columns, which are spared.
   What is labeled follows the course notes (out/src/ns.md NS-1 and NS-2): DCML crosses in the medulla; spinothalamic
   crosses in the cord, starting 1-2 segments below a lesion; Brown-Sequard: same-side weakness and fine touch loss,
   opposite pain and temperature loss; anterior spinal artery occlusion spares the dorsal columns. Where the
   corticospinal tract crosses isn't in the notes; it is the standard fact the notes' same-side weakness rests on. */

const INK = "#3B2E3A";
const NEU = "#F4EDE6", NEU_D = "#E4D8CC", PYR = "#EADFD3";   // neural tissue, its shade, the pyramids
const GRAY = "#D9CBD5", GRAY_D = "#C3B2BF";                   // gray matter in section
const DC = "#3FA7E0", DC_L = "#A9D8F4";                       // dorsal columns, medial lemniscus (blue)
const ST = "#E5484D", ST_L = "#F5A8AB";                       // spinothalamic (red)
const CS = "#2FB36D", CS_L = "#A6E3C1";                       // corticospinal (green)
const ART = "#C4242A";

const r1 = (v) => Math.round(v * 10) / 10;
const lab = (L, x1, y1, x2, y2) => `<g class="rsf-lab"><path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/><circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;

/* a smooth closed path through points (Catmull-Rom as cubic Beziers) */
function smooth(pts, closed = true){
  const n = pts.length, P = (i) => pts[(i + n) % n];
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = closed ? P(i - 1) : pts[Math.max(i - 1, 0)], p1 = P(i), p2 = closed ? P(i + 1) : pts[Math.min(i + 1, n - 1)], p3 = closed ? P(i + 2) : pts[Math.min(i + 2, n - 1)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d + (closed ? " Z" : "");
}

/* a pathway: a white halo, then the color, so crossings read cleanly */
const path = (d, col, w = 6) => `<path d="${d}" stroke="#fff" stroke-width="${w + 5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const syn = (x, y, col) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${col}" stroke="${INK}" stroke-width="2.2"/>`;
const arrowUp = (x, y, col) => `<path d="M${x - 7} ${y + 8} L${x} ${y} L${x + 7} ${y + 8}" stroke="${col}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ---------- the ladder ---------- */
const MX = 205;                               // midline
const CL = 145, CR = 265;                     // cord edges
const xDC = 181, xST = 167, xCS = 153;        // left-half lanes (medial to lateral)
const xML = 236, xPY = 215;                   // right-half lanes in the medulla (medial lemniscus, pyramid)
const HS0 = 222, HS1 = 248;                   // the hemisection band
const yIn = 330, yInR = 358, yMot = 374;      // entry levels and the motor neuron
const STC = [[250, yInR], [232, yInR], [200, yInR - 10], [xST + 6, yInR - 30]];   // the crossing, a cubic
function stAt(x){   // the crossing's height where it passes x (bisection on the cubic)
  const bz = (t, k) => { const u = 1 - t; return u * u * u * STC[0][k] + 3 * u * u * t * STC[1][k] + 3 * u * t * t * STC[2][k] + t * t * t * STC[3][k]; };
  let a = 0, b = 1;
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (bz(m, 0) > x) a = m; else b = m; }
  return bz((a + b) / 2, 1);
}

const neuraxis = (() => {
  const d = `M112 28 Q205 18 298 28 C306 70 292 112 ${CR} 146 L${CR} 386 Q205 392 ${CL} 386 L${CL} 146 C118 112 104 70 112 28 Z`;
  let s = `<path d="${d}" fill="${NEU}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  s += `<path d="M${CR - 7} 156 L${CR - 7} 380 M290 46 C292 84 280 116 ${CR - 7} 150" stroke="${NEU_D}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M122 44 C120 64 122 84 128 98" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>`;
  // the pyramids, two ridges on the front of the medulla, ending at the decussation
  for (const sg of [-1, 1]) s += `<path d="M${MX + sg * 3.5} 44 Q${MX + sg * 3.5} 34 ${MX + sg * 10} 34 Q${MX + sg * 17} 34 ${MX + sg * 17} 46 L${MX + sg * 15} 114 Q${MX + sg * 13} 126 ${MX + sg * 8} 126 Q${MX + sg * 4} 126 ${MX + sg * 3.5} 114 Z" fill="${PYR}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
  // rootlets: one pair a segment, so a crossing "within a segment or two" can be read off the cord
  for (const y of [172, 204, 268, 300, 332, 364]) s += `<path d="M${CL - 1} ${y} L${CL - 9} ${y + 3} M${CR + 1} ${y} L${CR + 9} ${y + 3}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>`;
  s += `<path d="M${MX} 26 L${MX} 388" stroke="${INK}" stroke-width="1.8" stroke-dasharray="6 6" opacity=".55"/>`;
  return s;
})();

const pathways = (() => {
  let s = "";
  // corticospinal: down the pyramid, across at the decussation, down the far side to the ventral horn, out to muscle
  s += path(`M${xPY} 16 L${xPY} 116 C${xPY} 132 ${xCS} 138 ${xCS} 158 L${xCS} ${yMot}`, CS);
  s += path(`M${xCS} ${yMot} L${CL - 4} ${yMot} L76 ${yMot}`, CS, 4);
  // dorsal columns: in from the DRG, up the same side, synapse in the medulla, cross, up as the medial lemniscus
  s += path(`M28 ${yIn} L${CL - 2} ${yIn} Q${xDC} ${yIn} ${xDC} ${yIn - 30} L${xDC} 104`, DC);
  s += path(`M${xDC} 104 C${xDC + 4} 88 ${xML - 6} 94 ${xML} 80 L${xML} 18`, DC);
  // spinothalamic: in from the other DRG, synapse in the dorsal horn, cross within a segment or two, up the far side
  s += path(`M382 ${yInR} L${CR + 2} ${yInR} L250 ${yInR}`, ST);
  s += path(`M${STC[0].join(" ")} C${STC.slice(1).map((q) => q.join(" ")).join(" ")} Q${xST} ${yInR - 36} ${xST} ${yInR - 48} L${xST} 18`, ST);
  s += arrowUp(xST, 16, ST) + arrowUp(xML, 16, DC);
  s += syn(xDC, 104, DC) + syn(250, yInR, ST);
  // ganglia (dorsal root) and the motor neuron
  s += `<ellipse cx="96" cy="${yIn}" rx="13" ry="10" fill="#FFF0B3" stroke="${INK}" stroke-width="2.6"/><circle cx="96" cy="${yIn}" r="4.5" fill="${DC}" stroke="${INK}" stroke-width="1.8"/>`;
  s += `<ellipse cx="318" cy="${yInR}" rx="13" ry="10" fill="#FFF0B3" stroke="${INK}" stroke-width="2.6"/><circle cx="318" cy="${yInR}" r="4.5" fill="${ST}" stroke="${INK}" stroke-width="1.8"/>`;
  s += `<path d="M${xCS - 9} ${yMot + 7} L${xCS} ${yMot - 9} L${xCS + 9} ${yMot + 7} Z" fill="${CS}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
  // the muscle it drives
  s += `<path d="M18 ${yMot} L28 ${yMot} M70 ${yMot} L78 ${yMot}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  s += `<path d="M27 ${yMot} C34 ${yMot - 15} 62 ${yMot - 15} 71 ${yMot} C62 ${yMot + 15} 34 ${yMot + 15} 27 ${yMot} Z" fill="#E7B5AE" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  s += `<path d="M34 ${yMot - 4} C44 ${yMot - 9} 56 ${yMot - 9} 64 ${yMot - 4} M34 ${yMot + 4} C44 ${yMot + 9} 56 ${yMot + 9} 64 ${yMot + 4}" stroke="#B6786F" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  // sensory endings at the skin (touch on one side, pain on the other)
  s += `<path d="M28 ${yIn} l-6 -7 M28 ${yIn} l-7 1 M28 ${yIn} l-5 7" stroke="${DC}" stroke-width="3" stroke-linecap="round"/>`;
  s += `<path d="M382 ${yInR} l6 -7 M382 ${yInR} l7 1 M382 ${yInR} l5 7" stroke="${ST}" stroke-width="3" stroke-linecap="round"/>`;
  return s;
})();

const hemisection = (() => {
  let s = `<defs><pattern id="__U__hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#ECE6EA"/><path d="M0 0 L0 8" stroke="#8C7F8A" stroke-width="3.2"/></pattern></defs>`;
  s += `<path d="M${CL - 5} ${HS0} Q${(CL + MX) / 2} ${HS0 - 4} ${MX + 1} ${HS0 + 2} L${MX + 1} ${HS1 - 2} Q${(CL + MX) / 2} ${HS1 + 4} ${CL - 5} ${HS1} Z" fill="url(#__U__hatch)" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  return s;
})();

/* ---------- the cross-section ---------- */
const CX = 488, CY = 204, A = 84, B = 60, K = 1.13;   // drawn in local units, scaled by K
const P = (u, v) => [CX + u * K, CY + v * K];
const mirror = (pts) => pts.map(([u, v]) => [-u, v]).reverse();
const sm = (pts, closed = true) => smooth(pts.map(([u, v]) => P(u, v)), closed);

const section = (() => {
  // the cord's outline (wider than deep), with the anterior median fissure notched in at the bottom
  const out = [];
  for (let k = 0; k < 40; k++) {
    const t = -Math.PI / 2 + (k / 40) * 2 * Math.PI;       // from the top, clockwise
    out.push([A * Math.cos(t) * (1 - 0.05 * Math.cos(2 * t)), B * Math.sin(t) * (1 + 0.04 * Math.sin(t))]);
  }
  const outline = out.filter(([u, v]) => !(v > 0 && Math.abs(u) < 9));
  const iBot = outline.findIndex(([u, v]) => v > 0 && u < 0);
  outline.splice(iBot, 0, [6, B - 1], [1.6, B - 19], [-1.6, B - 19], [-6, B - 1]);
  const cord = sm(outline);

  // gray matter: thin dorsal horns, a lateral bulge, fat ventral horns (right half, mirrored)
  const half = [[0, -9], [9, -12], [16, -24], [22, -38], [30, -50], [36, -47], [31, -32], [27, -18], [34, -8], [40, 4], [48, 16], [47, 31], [36, 40], [22, 36], [12, 22], [5, 12], [0, 11]];
  const gray = sm([...half.slice(0, -1), ...mirror(half).slice(0, -1)]);

  // tracts on both sides: dorsal columns (between the dorsal horns), lateral corticospinal (the lateral funiculus,
  // behind), anterolateral spinothalamic (the lateral funiculus, in front)
  const dcR = [[1.5, -57], [14, -56], [27, -51], [20, -38], [14, -25], [7, -14], [1.5, -12]];
  const csR = [[42, -36], [58, -34], [72, -20], [74, -4], [62, 2], [46, -4], [36, -14], [34, -26]];
  const stR = [[56, 14], [72, 12], [78, 24], [72, 38], [56, 50], [44, 52], [40, 44], [48, 30]];
  const both = (pts, fill, col) => [pts, mirror(pts)].map((q) => `<path d="${sm(q)}" fill="${fill}" stroke="${col}" stroke-width="2.4" stroke-linejoin="round"/>`).join("");

  // the anterior spinal artery's territory: in front of a line through the bases of the dorsal horns
  const edgeR = [[0, -11], [9, -14], [20, -23], [32, -32], [46, -38], [62, -43]];
  const asa = sm([...edgeR, [80, -20], [92, 10], [86, 46], [50, 68], [0, 74], [-50, 68], [-86, 46], [-92, 10], [-80, -20], ...mirror(edgeR).slice(0, -1)]);

  let s = `<defs><clipPath id="__U__cord"><path d="${cord}"/></clipPath>` +
    `<pattern id="__U__asa" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 0 L0 9" stroke="${ART}" stroke-width="2" opacity=".45"/></pattern></defs>`;
  s += `<path d="${cord}" fill="${NEU}"/>`;
  s += `<g clip-path="url(#__U__cord)">`;
  s += `<path d="${sm([[12, 60], [56, 50], [80, 28], [88, 0]], false)}" stroke="${NEU_D}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  s += both(csR, CS_L, CS) + both(stR, ST_L, ST);
  s += `<path d="${sm([...dcR, ...mirror(dcR)])}" fill="${DC_L}" stroke="${DC}" stroke-width="2.4" stroke-linejoin="round"/>`;
  s += `<path d="${gray}" fill="${GRAY}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
  s += `<path d="M${P(0, -B)[0]} ${P(0, -B)[1]} L${P(0, -12)[0]} ${P(0, -12)[1]}" stroke="${INK}" stroke-width="2.2"/>`;
  s += `<circle cx="${P(0, 1)[0]}" cy="${P(0, 1)[1]}" r="3.4" fill="${INK}"/>`;
  s += `<path d="${asa}" fill="${ART}" fill-opacity=".09"/><path d="${asa}" fill="url(#__U__asa)"/>`;
  s += `<path d="${sm([...mirror(edgeR), ...edgeR.slice(1)], false)}" stroke="${ART}" stroke-width="2.4" stroke-dasharray="6 4" fill="none" stroke-linecap="round"/>`;
  s += `</g>`;
  s += `<path d="${cord}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  // the arteries: one anterior spinal in the fissure, two posterior spinal at the posterolateral sulci
  const [ax, ay] = P(0, B + 6);
  s += `<circle cx="${ax}" cy="${ay}" r="8" fill="${ART}" stroke="${INK}" stroke-width="2.4"/><circle cx="${ax - 2.4}" cy="${ay - 2.4}" r="2.3" fill="#fff" opacity=".8"/>`;
  for (const sg of [-1, 1]) { const [x, y] = P(sg * 35, -B + 1); s += `<circle cx="${x}" cy="${y}" r="4.8" fill="${ART}" stroke="${INK}" stroke-width="2"/>`; }
  return s;
})();

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="The dorsal column, spinothalamic and corticospinal pathways and where each crosses, a cord hemisection, and the anterior spinal artery's territory in a cord cross-section">
${neuraxis}${pathways}${hemisection}${section}
<text class="rsf-note mute" x="22" y="86">Medulla</text>
<text class="rsf-note mute" x="22" y="190">Cord</text>
<text class="rsf-note mute" x="${CX}" y="${r1(P(0, -B)[1] - 18)}" text-anchor="middle">Dorsal</text>
<text class="rsf-note mute" x="${r1(P(-52, 0)[0])}" y="${r1(P(0, B)[1] + 34)}" text-anchor="middle">Ventral</text>
${lab("A", 340, 64, xML - 6, 88)}
${lab("B", 340, 300, MX, r1(stAt(MX)))}
${lab("C", 340, 138, MX, 127)}
${lab("D", 84, 234, CL - 2, 234)}
${lab("E", r1(P(46, 0)[0]), r1(P(0, B)[1] + 30), r1(P(0, B + 6)[0] + 8), r1(P(0, B + 6)[1] + 3))}
</svg>`;

export default {
  id: "dxSpinal",
  title: "Where the pathways cross",
  key: [
    ["A", "Dorsal columns: touch, vibration; up the same side, cross in the medulla"],
    ["B", "Spinothalamic: pain, temperature; crosses in the cord within 1–2 segments"],
    ["C", "Corticospinal: crosses at the pyramids; a cord lesion weakens the same side"],
    ["D", "Hemisection, Brown-Séquard: same-side weakness and touch loss; opposite pain"],
    ["E", "Anterior spinal artery: front two-thirds; spares the dorsal columns"]
  ],
  svg
};
