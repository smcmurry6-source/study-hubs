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

/* a panel: local points (x, y, w), w = how much the point moves with the head; returns global [x, y] */
function panel(ox, oy, S, tilt, pivot){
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
const map = (T, pts, dx = 0, dy = 0) => pts.map(([x, y, w = 1, k]) => k === undefined ? T(x, y, w, dx, dy) : T(x, y, w, T.lift[0] * k / (w || 1), T.lift[1] * k / (w || 1)));

/* the shapes, in local coordinates (face to the right, 280 x 380); w = how much a point turns with the head */
const SKINP = [[56, 380, 0], [58, 332, 0], [60, 294, .12], [54, 264, .5], [44, 238, .85], [32, 200, 1], [28, 152, 1], [36, 104, 1], [62, 58, 1], [110, 30, 1], [152, 24, 1], [196, 36, 1], [226, 66, 1], [238, 100, 1], [240, 113, 1], [234, 125, 1], [246, 146, 1], [261, 166, 1], [256, 175, 1], [244, 177, 1], [248, 190, 1], [243, 198, 1, .4], [248, 206, 1, .9], [240, 219, 1, 1], [248, 237, 1, 1], [239, 254, 1, 1], [208, 262, .9, .8], [180, 266, .6, .4], [172, 284, .3], [170, 332, .05], [172, 380, 0]];
const SHADE = [[62, 376, 0], [64, 330, 0], [66, 294, .12], [62, 262, .5], [52, 236, .85], [42, 198, 1], [38, 152, 1], [46, 108, 1], [36, 104, 1], [28, 152, 1], [32, 200, 1], [44, 238, .85], [54, 264, .5], [60, 294, .12], [58, 332, 0], [56, 380, 0]];
const LIPS = [[[244, 179, 1], [248, 190, 1], [243, 197, 1], [236, 194, 1], [236, 182, 1]], [[243, 199, 1, .5], [248, 206, 1, .9], [242, 217, 1, 1], [236, 214, 1, 1], [236, 202, 1, .7]]];
const AIRP = [[176, 144], [232, 142], [246, 160], [247, 173], [238, 178], [172, 179], [162, 190], [156, 204, .95], [150, 240, .85], [148, 262, .7], [152, 284, .45], [158, 302, .3], [161, 332, .1], [161, 380, 0], [136, 380, 0], [136, 334, .1], [137, 304, .3], [132, 292, .4], [119, 286, .5], [116, 250, .7], [116, 208, .9], [117, 172], [126, 156], [148, 146]];
const BASEP = [[118, 146], [136, 142], [132, 154], [106, 198], [92, 200], [94, 186]];      // the clivus: the skull base above the pharynx
const PALATE = [[170, 179], [238, 178], [240, 186], [172, 187]];
const SOFT = [[172, 179], [174, 188], [162, 198], [150, 214], [143, 212], [150, 196], [164, 184]];
const VERT = [[202, .9], [242, .72], [270, .52], [298, .32], [326, .14], [354, 0]];       // C2 (with the dens) to C7: top y, weight
const ATLAS = [104, 208, .95];
const ESO = [[118, 300, .3], [134, 300, .3], [134, 380, 0], [118, 380, 0]];
const RINGS = [332, 344, 356];
const THY = [[160, 282, .45], [178, 288, .4], [180, 322, .15], [164, 328, .12]];
const UPPER = [[232, 186], [240, 186], [241, 200], [236, 205], [231, 199]];
/* the parts the chin lift moves forward: the mandible (with the lower incisor), the tongue and genioglossus, hyoid */
const MAND = [[224, 215], [235, 213], [239, 228], [237, 241], [228, 248], [216, 247], [211, 237], [214, 224]];
const LOWER = [[227, 216], [232, 201], [238, 200], [236, 215]];
const TONGUE1 = [[228, 212], [216, 200], [192, 192], [166, 191], [144, 199], [124, 212], [117, 230], [118, 247, .95], [126, 259, .9], [140, 266, .85], [158, 268, .8], [182, 259], [200, 249], [209, 238], [216, 225]];
const TONGUE2 = [[230, 211], [218, 199], [194, 190], [168, 188], [148, 194], [136, 208], [133, 228], [135, 246, .95], [142, 259, .9], [154, 266, .85], [170, 268, .8], [190, 259], [204, 249], [211, 238], [218, 225]];
const FAN1 = [[184, 200], [160, 204], [140, 220], [138, 246]];
const FAN2 = [[188, 198], [166, 200], [150, 216], [150, 244]];
const GT = [212, 236];                               // the genial tubercles

function figure(T, lift, tongue, fan, epi){
  const L = (pts, k = 1) => map(T, pts, lift[0] * k, lift[1] * k);
  const skin = map(T, SKINP);
  const skinD = smooth(skin, false);
  const out = [];
  out.push(`<path d="${skinD} Z" fill="${SKIN[0]}"/>`);
  out.push(`<path d="${smooth(map(T, SHADE), true)}" fill="${SKIN[1]}"/>`);
  LIPS.forEach((q) => out.push(`<path d="${smooth(map(T, q), true)}" fill="#EBA9A6"/>`));
  out.push(`<path d="${smooth(map(T, AIRP), true)}" fill="${AIR}" stroke="#9CCBE6" stroke-width="2" stroke-linejoin="round"/>`);
  out.push(`<path d="${smooth(map(T, BASEP), true)}" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`);
  const at = T(...ATLAS); out.push(`<ellipse cx="${at[0]}" cy="${at[1]}" rx="5.5" ry="7" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.2"/>`);
  VERT.forEach(([y, w], i) => {
    const top = i === 0 ? y - 10 : y, q = map(T, [[80, top, w], [98, top, w], [106, y + 6, w], [106, y + 22, w], [80, y + 24, w], [78, y + 6, w]]);
    out.push(`<path d="${smooth(q, true)}" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`);
  });
  out.push(`<path d="${smooth(map(T, ESO), true)}" fill="${MUSC}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`);
  out.push(`<path d="${smooth(map(T, THY), true)}" fill="${CART}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`);
  { const band = map(T, [[159, 330, .08], [168, 330, .08], [168, 380, 0], [159, 380, 0]]); out.push(`<path d="M ${band.map((r) => r.join(" ")).join(" L ")} Z" fill="${CART}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`);
    RINGS.forEach((y) => { const q = map(T, [[159, y + 5, 0], [168, y + 5, 0]]); out.push(`<path d="M ${q[0].join(" ")} L ${q[1].join(" ")}" stroke="${INK}" stroke-width="1.8"/>`); }); }
  out.push(`<path d="M ${map(T, PALATE).map((q) => q.join(" ")).join(" L ")} Z" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`);
  out.push(`<path d="${smooth(map(T, SOFT), true)}" fill="${MUSC}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`);
  /* the epiglottis */
  const e = smooth(L(epi, .4), false);
  out.push(`<path d="${e}" fill="none" stroke="${INK}" stroke-width="8.5" stroke-linecap="round"/><path d="${e}" fill="none" stroke="${CART}" stroke-width="4" stroke-linecap="round"/>`);
  const hy = L([[158, 276, .6]], .6)[0];
  out.push(`<ellipse cx="${hy[0]}" cy="${hy[1]}" rx="7" ry="5" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.2"/>`);
  /* the tongue, then the genioglossus fanning into it from the genial tubercles */
  const tg = L(tongue, .6), g0 = L([GT])[0], fp = L(fan, .6);
  out.push(`<path d="${smooth(tg, true)}" fill="${TONGUE[0]}"/>`);
  out.push(`<path d="M ${g0[0]} ${g0[1]} L ${fp.map((q) => q.join(" ")).join(" L ")} Z" fill="${TONGUE[1]}" opacity=".45"/>`);
  fp.forEach((q) => out.push(`<path d="M ${f(g0[0] - 3)} ${g0[1]} L ${q[0]} ${q[1]}" fill="none" stroke="${GG}" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>`));
  out.push(`<path d="${smooth(tg, true)}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>`);
  out.push(`<path d="${smooth(L([[212, 202], [192, 196], [170, 196]], .6), false)}" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>`);
  /* the chin of the mandible and the incisors */
  out.push(`<path d="${smooth(L(MAND), true)}" fill="${BONE[0]}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`);
  out.push(`<path d="M ${L(LOWER).map((q) => q.join(" ")).join(" L ")} Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`);
  out.push(`<path d="${smooth(map(T, UPPER), true)}" fill="#FFFDF6" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`);
  out.push(`<path d="${skinD}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`);
  out.push(`<path d="M ${skin[skin.length - 1].join(" ")} L ${skin[0].join(" ")}" stroke="${INK}" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>`);
  return out.join("");
}

/* panel 1: unconscious, the tongue back on the pharynx; panel 2: the head tilted back 22 degrees about the top of the
   neck and the mandible lifted forward, the tongue with it */
const PIV = [96, 204];
const P1 = panel(6, 56, 0.78, 0, PIV), P2 = panel(266, 34, 0.9, -22, PIV);
const LIFT = [9, -3];
P1.lift = [0, 0]; P2.lift = LIFT;
const fig1 = figure(P1, [0, 0], TONGUE1, FAN1, [[152, 290, .45], [138, 272, .6], [124, 262, .7]]);
const fig2 = figure(P2, LIFT, TONGUE2, FAN2, [[152, 290, .45], [144, 272, .6], [140, 256, .7]]);

/* air: in through the nose; stopped at the tongue in panel 1, on into the trachea in panel 2 */
const air1 = smooth(map(P1, [[246, 164], [206, 158], [160, 160], [134, 172], [126, 192]]), false);
const air2 = smooth(map(P2, [[246, 164], [206, 158], [160, 160], [134, 174], [125, 204, .9], [125, 240, .75], [130, 274, .5], [146, 300, .3], [148, 352, .05]]), false);
const arrow = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#2F6FB8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#__U__air)"/>`;
const xAt = P1(121, 207), xs = (c) => `<path d="M ${f(xAt[0] - 7)} ${f(xAt[1] - 7)} L ${f(xAt[0] + 7)} ${f(xAt[1] + 7)} M ${f(xAt[0] + 7)} ${f(xAt[1] - 7)} L ${f(xAt[0] - 7)} ${f(xAt[1] + 7)}" stroke="${c}" stroke-width="${c === "#fff" ? 9 : 4.5}" stroke-linecap="round"/>`;
const stop = xs("#fff") + xs("#E5484D");

/* the hands, as arrows: the tilt on the forehead (back), the lift under the chin (up) */
const C2 = P2(...PIV), fh = P2(232, 74);
const tiltArc = (() => { const r = Math.hypot(fh[0] - C2[0], fh[1] - C2[1]) + 18, a0 = Math.atan2(fh[1] - C2[1], fh[0] - C2[0]) + 0.12, a1 = a0 - 0.4; const p = (a) => `${f(C2[0] + r * Math.cos(a))} ${f(C2[1] + r * Math.sin(a))}`; return `M ${p(a0)} A ${f(r)} ${f(r)} 0 0 0 ${p(a1)}`; })();
const men = P2(234, 256, 1, LIFT[0], LIFT[1]);
const liftD = `M ${f(men[0] + 6)} ${f(men[1] + 54)} L ${f(men[0] + 2)} ${f(men[1] + 14)}`;
const hand = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#6b46a8" stroke-width="5.5" stroke-linecap="round" marker-end="url(#__U__hand)"/>`;
const tiltEnd = (() => { const r = Math.hypot(fh[0] - C2[0], fh[1] - C2[1]) + 18, a0 = Math.atan2(fh[1] - C2[1], fh[0] - C2[0]) + 0.12; return [f(C2[0] + r * Math.cos(a0)), f(C2[1] + r * Math.sin(a0))]; })();

const lab = (L, d, p) => `<g class="rsf-lab">${p ? `<path class="rsf-lead" d="M ${d[0]} ${d[1]} L ${p[0]} ${p[1]}"/><circle class="rsf-dot" cx="${p[0]}" cy="${p[1]}" r="4"/>` : ""}<circle class="rsf-disc" cx="${d[0]}" cy="${d[1]}" r="17"/><text x="${d[0]}" y="${d[1] + 8}">${L}</text></g>`;
const ggDot = P2(184, 236, 1, LIFT[0] * .6, LIFT[1] * .6), tgDot = P1(160, 228), airDot = P2(148, 356, 0);

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="Head tilt-chin lift in two midline sections of the head and neck: unconscious, the tongue has fallen back against the pharynx and blocks it; with the head tilted back and the chin lifted, the genioglossus draws the tongue forward and air passes into the trachea">
<defs><marker id="__U__air" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="#2F6FB8"/></marker>
<marker id="__U__hand" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="#6b46a8"/></marker></defs>
${fig1}${fig2}
${arrow(air1)}${stop}${arrow(air2)}
${hand(tiltArc)}${hand(liftD)}
<path d="M 256 24 L 256 376" stroke="#E2D9E0" stroke-width="2.5" stroke-dasharray="3 8" stroke-linecap="round"/>
<text class="rsf-note mute" x="20" y="30">Unconscious</text>
<text class="rsf-note mute" x="272" y="30">Tilt + lift</text>
${lab("A", [228, 300], tgDot)}
${lab("B", [f(tiltEnd[0] + 28), f(tiltEnd[1] + 10)], null)}
${lab("C", [534, 262], null)}
${lab("D", [506, 314], ggDot)}
${lab("E", [556, 356], airDot)}
</svg>`;

export const _pts = { men, ggDot, airDot, tiltEnd, tgDot, gt2: P2(213, 238, 1, LIFT[0], LIFT[1]), throat2: P2(178, 300, .2) };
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
