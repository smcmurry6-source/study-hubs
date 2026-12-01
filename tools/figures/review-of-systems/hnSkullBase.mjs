// Head & Neck Anatomy, Skull, cranial cavity and cranial nerves: the internal surface of the cranial base seen from
// above, anterior at the top, the three cranial fossae shaded, ten of the openings in the notes' table lettered (each
// lettered on one side; the same opening is drawn on both). The key names each with what passes through it, in the
// notes' words. The petrous ridges, the lesser wings' free edges, the sella and the grooves for the transverse and
// sigmoid sinuses (leading to the jugular foramen) are drawn for orientation, unlabeled. The foramen lacerum is drawn,
// not lettered (the notes give it, but ten letters are enough for one picture).
// Sources: positions and proportions from Gray's Anatomy (41st ed.), the internal surface of the cranial base, and
// Netter's Atlas of Human Anatomy, the cranial base from above (where each opening sits against the sella, the clinoids,
// the petrous ridge and the foramen magnum, and the foramen magnum about 35 mm long and 30 mm wide); every size is
// schematic, drawn from an origin at the hypophyseal fossa in millimeters. Only the notes' openings and contents are named.
// Refined 2026-12-01: the petrous ridge turned back about 9° so it meets the side wall where the transverse sinus turns into
// the sigmoid (Gray's: the superior petrosal sinus along the ridge drains into that junction), the internal acoustic meatus
// on the petrous bone's posterior face behind the ridge and the jugular foramen at the sigmoid groove's end (Gray's;
// Rhoton's microsurgical anatomy of the posterior fossa), and the foramen ovale about 7.5 by 4 mm (CT and dry-skull
// studies: a mean of about 7 by 3.5-4 mm).
import { svg, label, note, P, smooth, r1, TEETH } from "./shared.mjs";

const k = 2.45, OX = 200, OY = 172;                     // px a millimeter; the sella's center on the page
const X = (x) => OX + x * k, Y = (y) => OY + y * k;
const pt = (p) => [X(p[0]), Y(p[1])];
const both = (half) => half.concat(half.slice().reverse().map(([x, y]) => [-x, y]));   // a right half (x >= 0) mirrored
const mir = (pts) => pts.map(([x, y]) => [-x, y]);

/* the inside of the skull (right half, front to back) */
const SKULL = [[0, -62], [20, -59], [37, -50], [50, -36], [59, -17], [63.5, 4], [64, 26], [60, 48], [51, 68], [36, 83], [18, 92], [0, 95]];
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

export default function(){
  const skullD = smooth(both(SKULL).slice(0, -1).map(pt), true);
  const ant = both(ANT).map(pt), midR = MID.map(pt), midL = mir(MID).map(pt);
  /* the sella: the hypophyseal fossa between the tuberculum and the dorsum sellae */
  const sella = smooth([[-6.5, -1], [-4.5, -5.5], [0, -6.5], [4.5, -5.5], [6.5, -1], [5, 4], [0, 5.5], [-5, 4]].map(pt), true);
  const dorsum = `M${r1(X(-7))} ${r1(Y(7.5))}Q${r1(X(0))} ${r1(Y(10.5))} ${r1(X(7))} ${r1(Y(7.5))}`;
  /* the foramen magnum */
  const fm = (() => { const out = []; for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 2; out.push([15 * Math.sin(t), 52 - 18 * Math.cos(t)]); } return out.map(pt); })();
  /* the grooves for the transverse and sigmoid sinuses, from the internal occipital protuberance to the jugular foramen */
  const groove = (sg) => smooth([[0, 86.5], [22, 84], [41, 78], [52, 66], [56, 56], [50, 47], [39, 42.5], [32, 40]].map(([x, y]) => pt([sg * x, y])));
  /* the cribriform plates either side of the crista galli */
  const crib = (sg) => smooth([[2.2, -44], [5.6, -41], [7, -33], [6, -24], [3.4, -22.5], [2, -30]].map(([x, y]) => pt([sg * x, y])), true);
  const galli = P([[0, -49], [1.5, -42], [1.2, -35], [0, -32], [-1.2, -35], [-1.5, -42]].map(pt));
  /* the openings, drawn on both sides: [cx, cy, rx, ry, rotation°] in mm */
  const holes = {
    optic: [7.6, -8.4, 2.6, 2, -35], rotundum: [15.8, 0.6, 2.2, 2.2, 0], ovale: [21.4, 9, 3.9, 2, 32],
    spinosum: [28, 14.8, 1.8, 1.8, 0], lacerum: [11.4, 12.2, 3, 2.3, 30], iam: [28.5, 30.5, 2.8, 3.8, -30],
    jugular: [32, 40, 5.6, 3.3, 32], hypoglossal: [18.2, 42, 2, 2, 0],
  };
  const ell = (h, sg) => { const [cx, cy, rx, ry, a] = h; return `<ellipse class="rsf-hole" cx="${r1(X(sg * cx))}" cy="${r1(Y(cy))}" rx="${r1(rx * k)}" ry="${r1(ry * k)}" transform="rotate(${sg * a} ${r1(X(sg * cx))} ${r1(Y(cy))})"/>`; };
  /* the superior orbital fissure: a curved slit just behind the lesser wing, wide medially, narrowing to the side */
  const sof = (sg) => P([[13.2, -5.4], [17.5, -7.3], [22, -9.5], [27.4, -11.4], [26.6, -10], [21.6, -7.6], [17.2, -5.2], [13.8, -3.2]].map(([x, y]) => pt([sg * x, y])));
  const pits = (sg) => { let s = ""; for (const [x, y] of [[4.2, -39], [5.4, -35], [4.4, -31], [5.2, -27.5], [3.4, -36], [3.6, -26]]) s += `<circle class="rsf-hole" cx="${r1(X(sg * x))}" cy="${r1(Y(y))}" r="0.9"/>`; return s; };
  let holesSvg = "";
  for (const sg of [-1, 1]) {
    for (const h of Object.values(holes)) holesSvg += ell(h, sg);
    holesSvg += `<path class="rsf-hole" d="${sof(sg)}"/>` + `<path class="rsf-soft" d="${crib(sg)}"/><path class="rsf-thin" d="${crib(sg)}"/>` + pits(sg);
  }
  /* the anterior clinoid process: a blunt knob at the lesser wing's medial end, pointing back */
  const clin = (sg) => smooth([[9.2, -5.4], [12.6, -4.6], [12.4, -1.6], [10.8, 0.2], [9.4, -1.8]].map(([x, y]) => pt([sg * x, y])), true);
  const ridgeLine = (pts, sg) => `<path class="rsf-ink" stroke-width="2.4" d="${P(pts.map(([x, y]) => pt([sg * x, y])), true)}"/>`;
  const ridges = [1, -1].map((sg) => ridgeLine(RIDGE_D, sg) + ridgeLine(PETROUS_D, sg) +
    `<path class="rsf-paper" d="${clin(sg)}"/><path class="rsf-thin" d="${clin(sg)}"/>`).join("");
  const body =
    `<clipPath id="__U__sk"><path d="${skullD}"/></clipPath><g clip-path="url(#__U__sk)">` +
    `<path class="rsf-r-c" d="${skullD}"/>` +
    `<path class="rsf-r-b" d="${P(midR)}"/><path class="rsf-r-b" d="${P(midL)}"/>` +
    `<path class="rsf-r-a" d="${P(ant)}"/>` +
    [1, -1].map((sg) => `<path d="${groove(sg)}" fill="none" stroke="var(--rsf-line)" stroke-width="${r1(3.2 * k)}" stroke-linecap="round" opacity=".55"/>`).join("") + `</g>` +
    `<path class="rsf-thin" d="M${r1(X(0))} ${r1(Y(70))}L${r1(X(0))} ${r1(Y(89))}"/>` +
    `<path class="rsf-soft" d="${sella}"/><path class="rsf-thin" d="${sella}"/>` +
    `<path class="rsf-ink" stroke-width="2.4" d="${dorsum}"/>` +
    `<path class="rsf-paper" d="${galli}"/><path class="rsf-thin" d="${galli}"/>` +
    `<path class="rsf-paper" d="${P(fm)}"/><path class="rsf-ink" d="${P(fm)}"/>` +
    holesSvg + ridges +
    `<path class="rsf-ink" d="${skullD}"/>` +
    note(14, 18, "Anterior ↑", { anchor: "start" }) + note(386, 18, "Seen from above", { anchor: "end" });
  /* the letters: one side each, the discs in a column either side of the skull */
  const LX = X(-73), RX = X(73);
  const at = (name, sg, dx = 0, dy = 0) => { const h = holes[name]; return [X(sg * (h[0] + dx)), Y(h[1] + dy)]; };
  const labels =
    label("A", X(5.4), Y(-34), RX, Y(-41)) +
    label("B", ...at("optic", -1), LX, Y(-47)) +
    label("C", X(24.5), Y(-9.8), RX, Y(-16)) +
    label("D", ...at("rotundum", 1), RX, Y(0.5)) +
    label("E", ...at("ovale", -1), LX, Y(4)) +
    label("F", ...at("spinosum", 1), RX, Y(14)) +
    label("G", ...at("iam", -1), LX, Y(29)) +
    label("H", ...at("jugular", 1, 1.4, -0.4), RX, Y(37)) +
    label("I", ...at("hypoglossal", -1), LX, Y(54)) +
    label("J", X(-11.5), Y(63.5), LX, Y(76));
  return {
    id: "hnSkullBase", lec: "hn-skull",
    title: "The cranial base from above",
    caption: "Skull, cranial cavity and cranial nerves: the inside of the cranial base seen from above, anterior at the top, the anterior, middle and posterior fossae shaded (front to back). Each lettered opening is on both sides; it is lettered on one. Schematic.",
    svg: svg(400, 420, "A drawing of the inside of the skull's base from above, its three fossae shaded, with ten openings lettered A to J.", body + labels),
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
