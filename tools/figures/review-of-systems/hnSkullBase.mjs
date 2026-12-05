// Head & Neck Anatomy, Skull, cranial cavity and cranial nerves: the internal surface of the cranial base seen from
// above, anterior at the top, the brain lifted out and the cranial nerves cut where they leave it, each running on to the
// opening it leaves through. Ten of the openings in the notes' table are lettered (each on one side; the same opening is
// drawn on both). The key names each with what passes through it, in the notes' words.
//   - The bone: the three fossae step down from front to back (shaded deeper with each), the lesser wings overhanging the
//     middle fossa, the petrous ridges with a lit front face and a shaded back face, the sella with its clinoids, the
//     crista galli, the grooves for the transverse and sigmoid sinuses (the sinus drawn in its groove, a vein), the
//     internal occipital crest, and the calvaria's cut edge around it all.
//   - The nerves (yellow, the cut end shown as the nerve's cross-section): CN I, the olfactory bulb and tract, on the
//     viewer's left only, so the bare cribriform plate shows on the right; CN II into the optic canals and the chiasm over
//     the sella's front, with the internal carotid arteries cut beside it; III, IV and VI running forward to the superior
//     orbital fissure's wide inner end, VI up the clivus and over the petrous apex; the trigeminal root over the petrous
//     apex to its ganglion, and V1 forward to the fissure, V2 into the foramen rotundum, V3 down into the foramen ovale; VII
//     and VIII into the internal acoustic meatus; IX, X and XI from the medulla into the jugular foramen's front (XI's
//     spinal root rising through the foramen magnum); XII's rootlets into the hypoglossal canal; the medulla cut across in
//     the foramen magnum, the vertebral arteries in front of it.
//   - The middle meningeal artery on the viewer's left, from the foramen spinosum across the middle fossa's floor to its
//     frontal and parietal branches; on the right only its first few millimeters, so the letters' leaders cross nothing.
//   - The foramen lacerum is drawn, not lettered (the notes give it, but ten letters are enough for one picture).
// Sources: positions and proportions from Gray's Anatomy (41st ed.), the internal surface of the cranial base and the
// cranial nerves' exits, and Netter's Atlas of Human Anatomy, the cranial base from above and the cranial nerves in the
// cranial base (where each opening sits against the sella, the clinoids, the petrous ridge and the foramen magnum, and the
// foramen magnum about 35 mm long and 30 mm wide); Rhoton's microsurgical anatomy of the cavernous sinus and the posterior
// fossa (III between the clinoids, IV along the tentorial edge, VI through Dorello's canal at the petrous apex, the
// ganglion in Meckel's cave over the petrous apex, IX-XI in the jugular foramen's anteromedial pars nervosa, XII's rootlets
// from the preolivary sulcus). Every size is schematic, drawn from an origin at the hypophyseal fossa in millimeters.
// Refined 2026-12-01: the petrous ridge turned back about 9° so it meets the side wall where the transverse sinus turns
// into the sigmoid, the internal acoustic meatus behind the ridge and the jugular foramen at the sigmoid groove's end, the
// foramen ovale about 7.5 by 4 mm (CT and dry-skull studies: a mean of about 7 by 3.5-4 mm). Redrawn 2026-12-01 (Sam:
// "better visualization of the nerves other than a circle blob"): the nerves and vessels, the bone's depth.
import { svg, label, note, P, smooth, r1, TEETH, tube } from "./shared.mjs";

const k = 2.45, OX = 200, OY = 180;                     // px a millimeter; the sella's center on the page
const X = (x) => OX + x * k, Y = (y) => OY + y * k;
const pt = (p) => [X(p[0]), Y(p[1])];
const both = (half) => half.concat(half.slice().reverse().map(([x, y]) => [-x, y]));   // a right half (x >= 0) mirrored
const mir = (pts) => pts.map(([x, y]) => [-x, y]);
const side = (pts, sg) => pts.map(([x, y]) => pt([sg * x, y]));

/* the inside of the skull (right half, front to back) */
const SKULL = [[0, -62], [20, -59], [37, -50], [50, -36], [59, -17], [63.5, 4], [64, 26], [60, 48], [51, 68], [36, 83], [18, 92], [0, 95]];
/* the calvaria's cut edge, about 4 mm outside it */
const RIM = SKULL.map(([x, y]) => [x * 1.0625, 16.5 + (y - 16.5) * 1.051]);
/* the lesser wing's free edge (the sphenoidal ridge), from the anterior clinoid out to the side wall */
const RIDGE = [[11, -3], [19, -8.5], [31, -13.5], [43, -17.5], [53, -19.5], [59.5, -16]];
/* the petrous ridge, from its apex beside the dorsum sellae back and out to the side wall, where the transverse sinus turns
   down into the sigmoid */
const PETROUS = [[15, 12.5], [21.9, 16.7], [31.4, 24.2], [42, 34], [50.6, 43.4], [56.6, 55.2]];

const dense = (pts) => TEETH.dense(pts, false, 8);
const RIDGE_D = dense(RIDGE), PETROUS_D = dense(PETROUS);
/* the middle fossa: from the limbus and the lesser wing back to the petrous ridge (past the side wall: clipped to the skull) */
const MID = [[0, -9.5], [6, -10]].concat(RIDGE_D, [[80, -16], [80, 48]], PETROUS_D.slice().reverse(), [[12.2, 15], [7, 8.5], [0, 8.5]]);
/* the anterior fossa: everything in front of the lesser wings and the limbus */
const ANT = [[0, -80], [80, -80], [80, -16]].concat(RIDGE_D.slice().reverse(), [[6, -10], [0, -9.5]]);

/* the openings, drawn on both sides: [cx, cy, rx, ry, rotation°] in mm */
const HOLES = {
  optic: [7.6, -8.4, 2.6, 2, -35], rotundum: [17.6, 1.4, 2.2, 2.2, 0], ovale: [21.4, 9, 3.9, 2, 32],
  spinosum: [28, 14.8, 1.8, 1.8, 0], lacerum: [11.4, 12.2, 3, 2.3, 30], iam: [28.5, 30.5, 2.8, 3.8, -30],
  jugular: [32, 40, 5.6, 3.3, 32], hypoglossal: [17.8, 44.4, 2, 2, 0],
};
/* the medulla, cut across in the foramen magnum's front part */
const MED = [0, 41.8, 6.2, 5.4];

/* the nerves of one side (right half, mm; mirrored for the left), drawn thinnest last so none hides under a thick one:
   [points, width mm, cut] where cut says which end is the cut one */
const NERVES = [
  /* XII: three rootlets from the medulla's front-lateral groove, gathering into the hypoglossal canal (under IX-XI) */
  [[[3.4, 37.3], [8.5, 40.2], [13, 42.6], [17.8, 44.4]], 0.5, "start"],
  [[[4.3, 38.1], [9, 40.9], [13, 42.8], [17.8, 44.4]], 0.5, "start"],
  [[[5.1, 39.1], [9.5, 41.6], [13.2, 43.1], [17.8, 44.4]], 0.5, "start"],
  [[[13.2, 43], [17.8, 44.4]], 0.95, null],
  /* VII and VIII into the internal acoustic meatus, VIII the bigger and behind */
  [[[15.6, 32.6], [21.4, 31.9], [28.4, 30.9]], 1.55, "start"],
  [[[15.2, 29.2], [21.2, 29.3], [28.2, 29.8]], 1.0, "start"],
  /* IX, X and XI into the jugular foramen's front (anteromedial) part; XI's spinal root rising up beside the medulla */
  [[[10.2, 51.5], [10.8, 46.4], [13.6, 42.2], [19.6, 40.4], [28.6, 39.2]], 0.85, null],
  [[[6.2, 41.2], [16, 39.4], [28.2, 38.2]], 1.1, "start"],
  [[[5.9, 39.6], [16, 37.8], [27.6, 37.1]], 0.8, "start"],
];
/* the trigeminal nerve: its root from the pons forward over the petrous apex, the ganglion (Meckel's cave, over the petrous
   apex: a crescent, convex forward and out), then V1 forward to the superior orbital fissure's wide inner end, V2 into the
   foramen rotundum and V3 down and out into the foramen ovale */
const TRIG_ROOT = [[12.2, 20.2], [13.4, 16.6], [14.6, 12.8]];
const GANGLION = [[11.6, 10.6], [12.8, 8.4], [15.2, 7.4], [17.6, 8], [19.2, 10.2], [18.4, 12.4], [15.8, 13.4], [13.4, 13.3], [11.9, 12.3]];
const TRIG = [
  [[[13.2, 8.8], [13.6, 3], [13.9, -0.6], [14.4, -4.4]], 1.35],
  [[[16, 8], [17, 4.2], [17.6, 1.4]], 1.5],
  [[[18.2, 10.8], [20, 9.8], [21.5, 9.1]], 2.1],
];
/* III between the clinoids, IV along the tentorium's free edge, VI through Dorello's canal at the petrous apex: cut where
   they enter the cavernous sinus, running forward (under the anterior clinoid) to the same fissure as V1 */
const CAV = [
  [[[8.4, 7.4], [10.2, 3.4], [12.4, -0.8], [13.6, -4.2]], 1.2],
  [[[9.8, 10.4], [11.2, 5], [12.4, 0.4], [13.8, -4.4]], 0.85],
  [[[11.2, 8.4], [12.4, 3.6], [13.2, 0], [14.2, -4.6]], 0.7],
];
/* the optic chiasm over the front of the sella, the nerves in front of it, the tracts cut behind */
const CHIASM = [[-3.4, -6.4], [0, -5.4], [3.4, -6.4], [5.4, -3.6], [4.4, -0.6], [0, -1.8], [-4.4, -0.6], [-5.4, -3.6]];

export default function(){
  const skullD = smooth(both(SKULL).slice(0, -1).map(pt), true);
  const rimD = smooth(both(RIM).slice(0, -1).map(pt), true);
  const ant = both(ANT).map(pt), midR = MID.map(pt), midL = mir(MID).map(pt);
  /* the sella: the hypophyseal fossa between the tuberculum and the dorsum sellae */
  const sella = smooth([[-6.5, -1], [-4.5, -5.5], [0, -6.5], [4.5, -5.5], [6.5, -1], [5, 4], [0, 5.5], [-5, 4]].map(pt), true);
  const dorsum = smooth([[-8, 8.6], [-4, 10.2], [0, 10.6], [4, 10.2], [8, 8.6], [7.6, 6.8], [3.6, 8.2], [0, 8.6], [-3.6, 8.2], [-7.6, 6.8]].map(pt), true);
  const fm = (() => { const out = []; for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 2; out.push([15 * Math.sin(t), 52 - 18 * Math.cos(t)]); } return out.map(pt); })();
  const groove = (sg) => smooth([[0, 86.5], [22, 84], [41, 78], [52, 66], [56, 56], [50, 47], [39, 42.5], [34.5, 41.6]].map(([x, y]) => pt([sg * x, y])));
  const sinus = (sg) => [[2, 86.6], [22, 84], [41, 78], [52, 66], [56, 56], [50, 47], [39.5, 42.6], [35.6, 42]].map(([x, y]) => pt([sg * x, y]));
  const crib = (sg) => smooth([[2.2, -44], [5.6, -41], [7, -33], [6, -24], [3.4, -22.5], [2, -30]].map(([x, y]) => pt([sg * x, y])), true);
  const galli = smooth([[0, -50], [1.7, -43], [1.5, -35], [0, -31.5], [-1.5, -35], [-1.7, -43]].map(pt), true);
  const clin = (sg) => smooth([[9.2, -5.4], [12.6, -4.6], [12.4, -1.6], [10.8, 0.2], [9.4, -1.8]].map(([x, y]) => pt([sg * x, y])), true);
  const sof = (sg) => P([[13.2, -5.4], [17.5, -7.3], [22, -9.5], [27.4, -11.4], [26.6, -10], [21.6, -7.6], [17.2, -5.2], [13.8, -3.2]].map(([x, y]) => pt([sg * x, y])));

  /* depth: each fossa deeper than the one in front, darkest in its middle */
  const grad = (id, cx, cy, r, a0, a1) => `<radialGradient id="__U__${id}" gradientUnits="userSpaceOnUse" cx="${r1(X(cx))}" cy="${r1(Y(cy))}" r="${r1(r * k)}">` +
    `<stop offset="0" style="stop-color:#000;stop-opacity:${a0}"/><stop offset="1" style="stop-color:#000;stop-opacity:${a1}"/></radialGradient>`;
  const defs = `<defs>${grad("gmr", 36, 14, 34, 0.2, 0.05)}${grad("gml", -36, 14, 34, 0.2, 0.05)}${grad("gpr", 30, 66, 36, 0.27, 0.1)}${grad("gpl", -30, 66, 36, 0.27, 0.1)}` +
    `${grad("ga", 0, -34, 52, 0.02, 0.07)}` +
    `<clipPath id="__U__sk"><path d="${skullD}"/></clipPath>` +
    `<clipPath id="__U__mid"><path d="${P(midR)}"/><path d="${P(midL)}"/></clipPath>` +
    `<clipPath id="__U__ant"><path d="${P(ant)}"/></clipPath>` +
    `<mask id="__U__post" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="440"><path d="${skullD}" fill="#fff"/><path d="${P(midR)}" fill="#000"/><path d="${P(midL)}" fill="#000"/><path d="${P(ant)}" fill="#000"/></mask></defs>`;
  const line = (pts, sg, w, stroke, op, extra = "") => `<path d="${P(pts.map(([x, y]) => pt([sg * x, y])), true)}" fill="none" stroke="${stroke}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"${extra}/>`;
  const bone =
    /* the calvaria's cut edge */
    `<path class="rsf-bone-hi" d="${rimD}"/><path d="${rimD}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1.1"/>` +
    `<g clip-path="url(#__U__sk)">` +
    `<path d="${skullD}" fill="var(--rsf-bone)"/>` +
    `<path d="${skullD}" fill="url(#__U__gpr)"/><path d="${skullD}" fill="url(#__U__gpl)"/>` +
    `<path d="${P(midR)}" fill="var(--rsf-bone)"/><path d="${P(midL)}" fill="var(--rsf-bone)"/>` +
    `<path d="${P(midR)}" fill="url(#__U__gmr)"/><path d="${P(midL)}" fill="url(#__U__gml)"/>` +
    `<path d="${P(ant)}" fill="var(--rsf-bone)"/><path d="${P(ant)}" fill="url(#__U__ga)"/>` +
    /* the lesser wings overhang the middle fossa: a shadow under each edge, the edge itself lit */
    `<g clip-path="url(#__U__mid)">${[1, -1].map((sg) => line(RIDGE_D, sg, 5.5 * k, "#000", 0.14) + line(RIDGE_D, sg, 2.4 * k, "#000", 0.12)).join("")}` +
    /* the petrous bone's front face, lit, rising to its ridge */
    `${[1, -1].map((sg) => line(PETROUS_D, sg, 9 * k, "var(--rsf-bone-hi)", 0.45) + line(PETROUS_D, sg, 4 * k, "var(--rsf-bone-hi)", 0.6)).join("")}</g>` +
    `<g clip-path="url(#__U__ant)">${[1, -1].map((sg) => line(RIDGE_D, sg, 3.2 * k, "var(--rsf-bone-hi)", 0.7)).join("")}</g>` +
    /* the petrous bone's back face falls away into the posterior fossa, in shade */
    `<g mask="url(#__U__post)">${[1, -1].map((sg) => line(PETROUS_D, sg, 8 * k, "#000", 0.1) + line(PETROUS_D, sg, 3 * k, "#000", 0.08)).join("")}` +
    /* the clivus, sloping down from the dorsum sellae to the foramen magnum */
    `<path d="${smooth([[-7.6, 9], [0, 10.4], [7.6, 9], [9.6, 22], [10.4, 34], [0, 35], [-10.4, 34], [-9.6, 22]].map(pt), true)}" fill="var(--rsf-bone-hi)" opacity=".28"/>` +
    /* the grooves for the transverse and sigmoid sinuses, the sinus lying in each */
    [1, -1].map((sg) => `<path d="${groove(sg)}" fill="none" stroke="#000" stroke-width="${r1(4.4 * k)}" stroke-linecap="round" opacity=".16"/>`).join("") +
    `</g>` +
    /* the internal occipital crest, from the foramen magnum back to the protuberance */
    `<path d="M${r1(X(0))} ${r1(Y(70))}L${r1(X(0))} ${r1(Y(84))}" stroke="var(--rsf-bone-hi)" stroke-width="${r1(2.2 * k)}" stroke-linecap="round" opacity=".8"/>` +
    `<path class="rsf-thin" d="M${r1(X(0))} ${r1(Y(70))}L${r1(X(0))} ${r1(Y(84))}" opacity=".5"/>` +
    `</g>` +
    /* the edges: the lesser wings' and the petrous ridges' crests */
    [1, -1].map((sg) => `<path class="rsf-ink" stroke-width="1.8" d="${P(RIDGE_D.map(([x, y]) => pt([sg * x, y])), true)}"/>` +
      `<path class="rsf-ink" stroke-width="1.8" d="${P(PETROUS_D.map(([x, y]) => pt([sg * x, y])), true)}"/>`).join("") +
    /* the sella, sunk between the tuberculum and the dorsum sellae; the crista galli */
    `<path class="rsf-bone-lo" d="${sella}"/><path class="rsf-thin" d="${sella}"/>` +
    `<path class="rsf-bone-hi" d="${dorsum}"/><path class="rsf-thin" d="${dorsum}"/>` +
    `<path class="rsf-bone-hi" d="${galli}"/><path class="rsf-thin" d="${galli}"/>`;

  /* an opening: dark, with its far (back) wall lit where the light from the front reaches into it */
  const hole = (h, sg) => { const [cx, cy, rx, ry, a] = h, x = X(sg * cx), y = Y(cy), Rx = rx * k, Ry = ry * k;
    return `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${sg * a})"><ellipse class="rsf-pit" rx="${r1(Rx)}" ry="${r1(Ry)}"/>` +
      `<path class="rsf-bone-lo" d="M${r1(Rx)} 0A${r1(Rx)} ${r1(Ry)} 0 0 1 ${r1(-Rx)} 0A${r1(Rx)} ${r1(Ry * 0.55)} 0 0 0 ${r1(Rx)} 0Z" opacity=".75"/></g>`; };
  /* where a nerve goes in: the hole's depth drawn over the nerve's end */
  const deep = (h, sg, f = 0.5) => { const [cx, cy, rx, ry, a] = h;
    return `<ellipse class="rsf-pit" cx="${r1(X(sg * cx))}" cy="${r1(Y(cy))}" rx="${r1(rx * k * f)}" ry="${r1(ry * k * f)}" transform="rotate(${sg * a} ${r1(X(sg * cx))} ${r1(Y(cy))})" opacity=".8"/>`; };
  /* the foramen magnum: looking down it into the vertebral canal, darkest in the middle */
  let holes = `<radialGradient id="__U__gfm" gradientUnits="userSpaceOnUse" cx="${r1(X(0))}" cy="${r1(Y(54))}" r="${r1(17 * k)}">` +
    `<stop offset="0" style="stop-color:var(--rsf-hole-ink);stop-opacity:.95"/><stop offset="1" style="stop-color:var(--rsf-hole-ink);stop-opacity:.5"/></radialGradient>` +
    `<path d="${P(fm)}" fill="url(#__U__gfm)"/>`;
  for (const sg of [-1, 1]) {
    for (const h of Object.values(HOLES)) holes += hole(h, sg);
    holes += `<path class="rsf-pit" d="${sof(sg)}"/>`;
    holes += `<path class="rsf-bone-lo" d="${crib(sg)}"/><path class="rsf-thin" d="${crib(sg)}"/>`;
    for (const [x, y] of [[4.2, -39], [5.4, -35], [4.4, -31], [5.2, -27.5], [3.4, -36], [3.6, -26], [4.6, -42], [5.8, -31.5], [3.2, -32.4], [4.8, -24.4]])
      holes += `<circle class="rsf-pit" cx="${r1(X(sg * x))}" cy="${r1(Y(y))}" r="1"/>`;
  }
  holes += `<path d="${P(fm)}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1.2"/>`;

  /* the nerves and vessels */
  /* the transverse and sigmoid sinuses in their grooves (veins), then the nerves and arteries */
  let nerves = [1, -1].map((sg) => tube(sinus(sg), 3.1 * k, { kind: "vn" })).join("");
  /* the medulla cut across, the vertebral arteries in front of it */
  const [mx, my, mrx, mry] = MED;
  nerves += `<ellipse class="rsf-neural" cx="${r1(X(mx))}" cy="${r1(Y(my))}" rx="${r1(mrx * k)}" ry="${r1(mry * k)}"/>` +
    `<path class="rsf-thin" d="M${r1(X(0))} ${r1(Y(my - mry))}L${r1(X(0))} ${r1(Y(my - mry + 2.2))}" opacity=".6"/>` +
    `<ellipse cx="${r1(X(0))}" cy="${r1(Y(my + 0.6))}" rx="${r1(2.8 * k)}" ry="${r1(1.9 * k)}" fill="var(--rsf-mute)" opacity=".18"/>`;
  for (const sg of [-1, 1]) {
    for (const [pts, w, cut] of NERVES) nerves += tube(side(pts, sg), w * k, cut ? { cut } : {});
    nerves += tube(side(TRIG_ROOT, sg), 2.6 * k, { cut: "start" }) +
      `<path class="rsf-nv" d="${smooth(side(GANGLION, sg), true)}"/>` +
      `<path class="rsf-tube-hi" stroke-width="1.2" d="${smooth(side([[12.8, 9.4], [15.2, 8.3], [17.6, 8.9]], sg))}"/>`;
    for (const [pts, w] of TRIG) nerves += tube(side(pts, sg), w * k);
    for (const [pts, w] of CAV) nerves += tube(side(pts, sg), w * k, { cut: "start" });
    nerves += deep(HOLES.rotundum, sg) + deep(HOLES.ovale, sg, 0.45) + deep(HOLES.iam, sg) + deep(HOLES.hypoglossal, sg, 0.45);
    /* the vertebral artery, cut, in front of the medulla */
    nerves += `<circle class="rsf-ar-cut" cx="${r1(X(sg * 5.6))}" cy="${r1(Y(36.6))}" r="${r1(1.6 * k)}"/>`;
    /* CN II: the optic nerve from its canal back to the chiasm; the tract cut behind it */
    nerves += tube(side([[8.6, -9.6], [6.2, -6.8], [3.6, -4.6]], sg), 2.6 * k);
    nerves += tube(side([[7.4, 3.6], [5.8, 1.2], [4, -1.4]], sg), 2.1 * k, { cut: "start" });
    /* the internal carotid artery, cut where it comes up out of the cavernous sinus beside the anterior clinoid */
    nerves += `<circle class="rsf-ar-cut" cx="${r1(X(sg * 8.2))}" cy="${r1(Y(-1.4))}" r="${r1(2.1 * k)}"/>` +
      `<circle cx="${r1(X(sg * 8.2))}" cy="${r1(Y(-1.4))}" r="${r1(1.1 * k)}" fill="var(--rsf-art)" opacity=".55"/>`;
  }
  nerves += `<path class="rsf-nv" d="${smooth(CHIASM.map(pt), true)}"/>` +
    `<path class="rsf-tube-hi" stroke-width="1.3" d="${smooth([[-3.6, -5.2], [0, -4.4], [3.6, -5.2]].map(pt))}"/>`;
  /* the anterior clinoids, over the nerves running under them to the fissure (bone: drawn above a question too) */
  let clinoids = "";
  for (const sg of [-1, 1]) clinoids += `<path class="rsf-bone-hi" d="${clin(sg)}"/><path class="rsf-thin" d="${clin(sg)}"/>`;
  /* CN I on the viewer's left only: the olfactory bulb on the cribriform plate and its tract running back */
  nerves += tube(side([[-5, -28], [-5.8, -21], [-6.8, -14.6]], 1), 1.5 * k, { cut: "end" }) +
    `<ellipse class="rsf-nv" cx="${r1(X(-4.6))}" cy="${r1(Y(-34.5))}" rx="${r1(2.3 * k)}" ry="${r1(7.4 * k)}" transform="rotate(4 ${r1(X(-4.6))} ${r1(Y(-34.5))})"/>` +
    `<path class="rsf-tube-hi" stroke-width="1.3" d="${smooth([[-5.6, -40], [-5.8, -35], [-5.5, -30]].map(pt))}"/>`;
  /* the middle meningeal artery: on the left from the foramen spinosum to its two branches, on the right only its start */
  nerves += tube(side([[28, 14.8], [33, 12.4], [39, 10.2], [44, 8]], -1), 1.05 * k, { kind: "ar" }) +
    tube(side([[44, 8], [49, 3], [54, -2.6], [58.8, -8]], -1), 0.95 * k, { kind: "ar", taper: 0.55 }) +
    tube(side([[44, 8], [50, 10.4], [56, 13.6], [62.4, 17.6]], -1), 0.85 * k, { kind: "ar", taper: 0.55 }) +
    tube(side([[28, 14.8], [32.6, 12.8]], 1), 1.05 * k, { kind: "ar", cut: "end" });
  /* what passes through the openings is hidden while the figure sits above a question's stem (shared.mjs, rsf-contents),
     so a nerve's count or course never answers it; the notes and the explanation after answering show it all */
  const body = defs + bone + holes + `<g class="rsf-contents">${nerves}</g>` + clinoids +
    `<path d="${skullD}" fill="none" stroke="var(--rsf-ink)" stroke-width="1.4"/>` +
    note(14, 18, "Anterior ↑", { anchor: "start" }) + note(386, 18, "Seen from above", { anchor: "end" });
  /* the letters: one side each, the discs in a column either side of the skull */
  const LX = X(-74), RX = X(74);
  const at = (name, sg, dx = 0, dy = 0) => { const h = HOLES[name]; return [X(sg * (h[0] + dx)), Y(h[1] + dy)]; };
  const labels =
    label("A", X(5.4), Y(-34), RX, Y(-41)) +
    label("B", ...at("optic", -1), LX, Y(-47)) +
    label("C", X(24.5), Y(-9.8), RX, Y(-17)) +
    label("D", ...at("rotundum", 1), RX, Y(-1)) +
    label("E", ...at("ovale", 1), RX, Y(9.5)) +
    label("F", ...at("spinosum", 1), RX, Y(20)) +
    label("G", ...at("iam", -1), LX, Y(29)) +
    label("H", ...at("jugular", 1, 1.4, -0.4), RX, Y(37)) +
    label("I", ...at("hypoglossal", -1), LX, Y(54)) +
    label("J", X(-11.5), Y(63.5), LX, Y(76));
  return {
    id: "hnSkullBase", lec: "hn-skull",
    title: "The cranial base from above",
    caption: "Skull, cranial cavity and cranial nerves: the inside of the cranial base seen from above, anterior at the top, the brain lifted out and each cranial nerve cut where it left the brain, running on into its opening. The anterior, middle and posterior fossae step down from front to back. Each lettered opening is on both sides; it is lettered on one. The olfactory bulb and the middle meningeal artery are drawn on the left only. Schematic.",
    svg: svg(400, 436, "A drawing of the inside of the skull's base from above, with the cranial nerves running into their openings and ten openings lettered A to J.", body + labels),
    key: [
      ["A", "Cribriform plate (ethmoid, anterior fossa): the olfactory nerve fibers (CN I)"],
      ["B", "Optic canal: CN II and the ophthalmic artery"],
      ["C", "Superior orbital fissure: CN III, IV, V1 and VI; the superior ophthalmic vein"],
      ["D", "Foramen rotundum: V2 (to the pterygopalatine fossa)"],
      ["E", "Foramen ovale: V3, the lesser petrosal nerve, an emissary vein to the pterygoid plexus"],
      ["F", "Foramen spinosum: the middle meningeal artery"],
      ["G", "Internal acoustic meatus (posterior fossa): CN VII, CN VIII, the labyrinthine artery"],
      ["H", "Jugular foramen: CN IX, X and XI; the sigmoid sinus becoming the IJV; the inferior petrosal sinus"],
      ["I", "Hypoglossal canal: CN XII"],
      ["J", "Foramen magnum: the medulla and spinal cord, the vertebral arteries, the spinal roots of XI"],
    ],
  };
}
