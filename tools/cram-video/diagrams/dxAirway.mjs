/* Head tilt-chin lift, in two midline sections of the head and neck: unconscious, with the tongue fallen back against
   the pharynx, then tilted with the chin lifted, the genioglossus drawing the tongue forward and the airway open.

   Sources (what each settled; the drawing is new, not copied):
   - AHA Guidelines for CPR and ECC, Part 5 (Adult basic life support) and the BLS provider course: head tilt-chin lift
     opens the airway of an unresponsive patient (one hand on the forehead tilts the head back, the fingertips of the
     other lift the bony chin); jaw thrust instead when a neck injury is suspected.
   - StatPearls, Airway management (NBK470198) and Bag-valve-mask ventilation, and the Merck Manual Professional, How to
     do head tilt-chin lift and jaw-thrust maneuvers: in the unconscious patient the tongue falls back against the
     pharynx and obstructs it; lifting the mandible (not the soft tissue under it) lifts the tongue away from the
     posterior pharyngeal wall.
   - OpenStax Anatomy and Physiology 2e, 11.3 (Axial muscles of the head, neck and back): the genioglossus arises on the
     inner surface of the mandible (the genial tubercles) and runs back into the tongue, drawing it forward; the
     midline relations of palate, tongue, epiglottis, larynx and trachea in front of the esophagus and cervical spine.
   - The course notes (out/src/em.md, EM-1) decide what is named: "That's probably one for the test": head tilt-chin
     lift opens the airway because lifting the mandible pulls the genioglossus, and with it the tongue, off the back of
     the throat.
   Schematic: a simplified midline section (no brain, sinuses or skull vault drawn), the patient drawn upright (in life
   supine), the head tilted about 22 degrees, the hands shown as arrows. */

const INK = "#3B2E3A";
const f = (n) => Math.round(n * 10) / 10;
const SKIN = ["#F6E2D4", "#E8C7B3"], BONE = ["#EFE6D4", "#D9CBAB"], AIR = "#CFEAF8";
const TONGUE = ["#F49AAC", "#DE7890"], GG = "#C24E68", MUSC = "#E7B5AE", CART = "#E2EAF0";
const S = 0.9;                                      // the figure's scale in each panel

/* a panel: local points (x, y, w), w = how much the point moves with the head; returns global [x, y] */
function panel(ox, oy, tilt, pivot){
  const a = tilt * Math.PI / 180;
  return (x, y, w = 1, dx = 0, dy = 0) => {
    x += dx * w; y += dy * w;
    const t = a * w, c = Math.cos(t), s = Math.sin(t), rx = x - pivot[0], ry = y - pivot[1];
    return [f(ox + S * (pivot[0] + rx * c - ry * s)), f(oy + S * (pivot[1] + rx * s + ry * c))];
  };
}
/* a smooth path through points (Catmull-Rom as cubic Beziers) */
function smooth(P, closed){
  const n = P.length, g = (i) => closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))];
  let d = `M ${P[0][0]} ${P[0][1]}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += ` C ${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)}, ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)}, ${p2[0]} ${p2[1]}`;
  }
  return d + (closed ? " Z" : "");
}
const map = (T, pts, dx = 0, dy = 0) => pts.map(([x, y, w = 1]) => T(x, y, w, dx, dy));

/* the shapes, in local coordinates (face to the right) */
const SKINP = [[52, 368, 0], [54, 322, 0], [56, 286, .15], [50, 254, .55], [36, 224, .9], [24, 190, 1], [18, 140, 1], [30, 86, 1], [66, 42, 1], [124, 20, 1], [180, 28, 1], [214, 58, 1], [228, 94, 1], [230, 108, 1], [224, 120, 1], [234, 138, 1], [252, 158, 1], [246, 166, 1], [234, 168, 1], [239, 180, 1], [233, 189, 1], [239, 197, 1], [231, 209, 1], [237, 225, 1], [230, 241, 1], [208, 251, .85], [182, 257, .6], [170, 274, .3], [166, 318, .05], [168, 368, 0]];
const AIRP = [[148, 124], [222, 122], [236, 150], [241, 162], [226, 160], [156, 159], [146, 170], [146, 200, .95], [146, 236, .85], [150, 258, .7], [156, 276, .4], [158, 320, .1], [158, 368, 0], [128, 368, 0], [127, 320, .1], [125, 284, .35], [112, 270, .55], [105, 240, .75], [103, 200, .9], [103, 160], [110, 138]];
const BASEP = [[58, 150], [100, 136], [112, 146], [96, 176], [78, 192], [58, 190]];            // the skull base behind the nasopharynx
const PALATE = [[154, 157], [228, 155], [231, 163], [156, 165]];
const SOFT = [[156, 157], [158, 167], [146, 180], [133, 198], [125, 196], [134, 177], [147, 163]];
const VERT = [[196, .85], [226, .65], [254, .45], [282, .25], [310, .1], [338, 0]];       // vertebral bodies: top y, weight
const ESO = [[106, 278, .4], [124, 278, .4], [124, 368, 0], [106, 368, 0]];
const TRACH = [[[122, 282, .35], [128, 282, .35], [130, 368, 0], [124, 368, 0]], [[156, 278, .4], [162, 278, .4], [164, 368, 0], [158, 368, 0]]];
const THY = [[160, 266, .5], [174, 270, .45], [176, 304, .2], [162, 310, .15]];
const UPPER = [[224, 165], [234, 165], [235, 182], [229, 187], [224, 181]];
/* the parts the chin lift moves: the mandible (with the lower incisor), the tongue, the genioglossus, hyoid, epiglottis */
const MAND = [[208, 202], [224, 197], [236, 206], [238, 226], [232, 242], [214, 247], [204, 238], [201, 228], [203, 214]];
const LOWER = [[223, 206], [229, 189], [234, 189], [234, 204]];
const TONGUE1 = [[224, 202], [214, 189], [196, 178], [170, 172], [150, 172], [132, 181], [114, 197], [105, 215], [105, 233], [112, 247, .95], [128, 255, .9], [150, 257, .9], [176, 251], [196, 241], [205, 228], [212, 212]];
const TONGUE2 = [[226, 201], [216, 188], [198, 177], [172, 170], [152, 170], [138, 179], [128, 195], [124, 214], [125, 232], [132, 246, .95], [146, 254, .9], [166, 257, .9], [188, 249], [204, 238], [210, 225], [216, 210]];
const FAN1 = [[168, 182], [148, 190], [130, 206], [121, 226], [132, 244]];
const FAN2 = [[172, 180], [154, 186], [140, 202], [136, 222], [146, 242]];
const GT = [205, 230];                               // the genial tubercles

function figure(T, lift, tongue, fan, epi, blocked){
  const L = (pts, k = 1) => map(T, pts, lift[0] * k, lift[1] * k);
  const skin = map(T, SKINP);
  const skinD = smooth(skin, false);
  const out = [];
  out.push(`<path d="${skinD} Z" fill="${SKIN[0]}"/>`);
  /* the shade along the back of the head and neck */
  out.push(`<path d="${smooth(map(T, [[56, 360, 0], [58, 300, .05], [62, 262, .4], [46, 226, .9], [34, 186, 1], [30, 140, 1], [40, 92, 1], [30, 86, 1], [18, 140, 1], [24, 190, 1], [36, 224, .9], [50, 254, .55], [56, 286, .15], [54, 322, 0], [52, 368, 0]]), true)}" fill="${SKIN[1]}" opacity=".55"/>`);
  out.push(`<path d="${smooth(map(T, AIRP), true)}" fill="${AIR}"/>`);
  out.push(`<path d="${smooth(map(T, BASEP), true)}" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`);
  VERT.forEach(([y, w]) => { const q = map(T, [[70, y, w], [98, y + 1, w], [100, y + 22, w], [70, y + 22, w]]); out.push(`<path d="${smooth([q[0], [f((q[0][0] + q[1][0]) / 2), f((q[0][1] + q[1][1]) / 2 - 1)], q[1], [f((q[1][0] + q[2][0]) / 2 + 1), f((q[1][1] + q[2][1]) / 2)], q[2], [f((q[2][0] + q[3][0]) / 2), f((q[2][1] + q[3][1]) / 2 + 1)], q[3], [f((q[3][0] + q[0][0]) / 2 - 1), f((q[3][1] + q[0][1]) / 2)]], true)}" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`); });
  out.push(`<path d="${smooth(map(T, ESO), true)}" fill="${MUSC}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`);
  TRACH.forEach((w) => out.push(`<path d="M ${map(T, w).map((q) => q.join(" ")).join(" L ")} Z" fill="${CART}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`));
  out.push(`<path d="${smooth(map(T, THY), true)}" fill="${CART}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`);
  out.push(`<path d="M ${map(T, PALATE).map((q) => q.join(" ")).join(" L ")} Z" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`);
  out.push(`<path d="${smooth(map(T, SOFT), true)}" fill="${MUSC}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`);
  /* the epiglottis */
  const e = L(epi, .6);
  out.push(`<path d="${smooth(e, false)}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="${smooth(e, false)}" fill="none" stroke="${CART}" stroke-width="3.6" stroke-linecap="round"/>`);
  /* the hyoid */
  const hy = L([[156, 262, .6]], .7)[0];
  out.push(`<ellipse cx="${hy[0]}" cy="${hy[1]}" rx="7" ry="5" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.2"/>`);
  /* the tongue, then the genioglossus fanning into it from the genial tubercles */
  const tg = L(tongue, .5);
  out.push(`<path d="${smooth(tg, true)}" fill="${TONGUE[0]}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>`);
  const g0 = L([GT])[0];
  const fanPts = L(fan, .5);
  out.push(`<path d="M ${g0[0]} ${g0[1]} L ${fanPts.map((q) => q.join(" ")).join(" L ")} Z" fill="${TONGUE[1]}" opacity=".55"/>`);
  fanPts.forEach((q) => out.push(`<path d="M ${g0[0]} ${g0[1]} Q ${f((g0[0] + q[0]) / 2 + 4)} ${f((g0[1] + q[1]) / 2 + 6)} ${q[0]} ${q[1]}" fill="none" stroke="${GG}" stroke-width="3.6" stroke-linecap="round"/>`));
  out.push(`<path d="${smooth(tg, true)}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>`);
  out.push(`<path d="${smooth(L([[204, 186], [186, 178], [166, 176]], .5), false)}" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>`);
  /* the mandible's chin and the teeth */
  out.push(`<path d="${smooth(L(MAND), true)}" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`);
  out.push(`<path d="M ${L(LOWER).map((q) => q.join(" ")).join(" L ")} Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`);
  out.push(`<path d="${smooth(map(T, UPPER), true)}" fill="#FFFDF6" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`);
  /* the skin outline last */
  out.push(`<path d="${skinD}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`);
  out.push(`<path d="M ${skin[skin.length - 1].join(" ")} L ${skin[0].join(" ")}" stroke="${INK}" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>`);
  return out.join("");
}

/* panel 1: unconscious, tongue back; panel 2: head tilted about 22 degrees, the chin (mandible) lifted forward */
const P1 = panel(14, 22, 0, [92, 214]), P2 = panel(318, 22, -22, [92, 214]);
const LIFT = [8, -4];
const fig1 = figure(P1, [0, 0], TONGUE1, FAN1, [[148, 272, .45], [132, 258, .6], [116, 248, .7]], true);
const fig2 = figure(P2, LIFT, TONGUE2, FAN2, [[150, 272, .45], [140, 258, .6], [132, 244, .7]], false);

/* air: in through the nose; blocked at the tongue in panel 1, on into the trachea in panel 2 */
const airPath = (T, pts) => smooth(map(T, pts), false);
const air1 = airPath(P1, [[236, 146], [196, 140], [150, 142], [122, 156], [114, 176]]);
const air2 = airPath(P2, [[236, 146], [196, 140], [150, 142], [120, 160], [113, 196, .9], [114, 236, .75], [124, 262, .5], [141, 290, .3], [142, 340, .05]]);
const arrow = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#2F6FB8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#__U__air)"/>`;
const xAt = P1(110, 190), stop = `<path d="M ${f(xAt[0] - 8)} ${f(xAt[1] - 8)} L ${f(xAt[0] + 8)} ${f(xAt[1] + 8)} M ${f(xAt[0] + 8)} ${f(xAt[1] - 8)} L ${f(xAt[0] - 8)} ${f(xAt[1] + 8)}" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M ${f(xAt[0] - 8)} ${f(xAt[1] - 8)} L ${f(xAt[0] + 8)} ${f(xAt[1] + 8)} M ${f(xAt[0] + 8)} ${f(xAt[1] - 8)} L ${f(xAt[0] - 8)} ${f(xAt[1] + 8)}" stroke="#E5484D" stroke-width="4.5" stroke-linecap="round"/>`;

/* the hands as arrows: tilt (on the forehead, back) and lift (under the chin, up and forward) */
const fh = P2(236, 70), tiltArc = (() => { const c = P2(92, 214), r = Math.hypot(fh[0] - c[0], fh[1] - c[1]) + 26, a0 = Math.atan2(fh[1] - c[1], fh[0] - c[0]) + 0.16, a1 = a0 - 0.42; const p = (a) => `${f(c[0] + r * Math.cos(a))} ${f(c[1] + r * Math.sin(a))}`; return `M ${p(a0)} A ${f(r)} ${f(r)} 0 0 0 ${p(a1)}`; })();
const ch = P2(226, 244, 1, LIFT[0], LIFT[1]);
const liftD = `M ${f(ch[0] - 4)} ${f(ch[1] + 52)} L ${f(ch[0] + 2)} ${f(ch[1] + 14)}`;
const hand = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#6b46a8" stroke-width="5" stroke-linecap="round" marker-end="url(#__U__hand)"/>`;

const lab = (L, d, p) => `<g class="rsf-lab">${p ? `<path class="rsf-lead" d="M ${d[0]} ${d[1]} L ${p[0]} ${p[1]}"/><circle class="rsf-dot" cx="${p[0]}" cy="${p[1]}" r="4"/>` : ""}<circle class="rsf-disc" cx="${d[0]}" cy="${d[1]}" r="17"/><text x="${d[0]}" y="${d[1] + 8}">${L}</text></g>`;
const ggDot = P2(170, 228, 1, LIFT[0] * .5, LIFT[1] * .5), tgDot = P1(150, 214), airDot = P2(114, 222, .8);

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="Head tilt-chin lift in two midline sections of the head and neck: unconscious, the tongue has fallen back against the pharynx and blocks it; with the head tilted back and the chin lifted, the genioglossus draws the tongue forward and air passes into the trachea">
<defs><marker id="__U__air" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="#2F6FB8"/></marker>
<marker id="__U__hand" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="#6b46a8"/></marker></defs>
${fig1}${fig2}
${arrow(air1)}${stop}${arrow(air2)}
${hand(tiltArc)}${hand(liftD)}
<path d="M 300 30 L 300 370" stroke="#E2D9E0" stroke-width="2.5" stroke-dasharray="3 8" stroke-linecap="round"/>
${lab("A", [270, 262], tgDot)}
${lab("B", [560, 64], null)}
${lab("C", [574, 300], null)}
${lab("D", [570, 248], ggDot)}
${lab("E", [574, 352], airDot)}
</svg>`;

export default {
  id: "dxAirway",
  title: "Head tilt-chin lift",
  key: [
    ["A", "Unconscious: the tongue falls back and blocks the pharynx"],
    ["B", "Head tilt: a hand on the forehead tips the head back"],
    ["C", "Chin lift: fingertips lift the mandible"],
    ["D", "Genioglossus: from the genial tubercles into the tongue"],
    ["E", "Open airway: the tongue is off the back of the throat"]
  ],
  svg
};
