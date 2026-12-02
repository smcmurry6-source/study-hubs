// Radiology, Radiographic Anatomy & Panoramic: four schematic panoramics of one patient, three with a positioning error from
// the notes' panoramic table (chin tipped down: an exaggerated smile and the condyles high; chin tipped up: a flat or reverse
// smile with the hard palate over the maxillary roots and the condyles out to the sides; the tongue not on the palate: a dark
// air shadow over the maxillary apices) and one positioned correctly. Schematic: the teeth are simple shapes, the jaws outlines; what's drawn to be read
// is the occlusal plane's curve, the palate's shadow, the air shadow and where the condyles sit (still true of the
// redrawing below: the anatomy around them is drawn for realism, not to be read).
// Sources (how each error looks; nothing copied): White and Pharoah's Oral Radiology, "Panoramic imaging" (the occlusal
// plane a gentle smile when the Frankfort plane is right; chin down exaggerates it; chin up flattens or reverses it and
// lays the palate's shadow over the maxillary apices; the tongue off the palate leaves an air space that reads dark over
// the maxillary apices). Refined 2026-12-01 from dentalcare CE589, "Panoramic radiography: technique and errors", and Peretz et al. 2012 (PMC3296161): the correct film's
// maxillary roots in bone (no dark band, which is the tongue's sign); the tongue's air shadow a radiolucent band over the
// apices; chin down's mandibular anteriors blurred and foreshortened. The condyles as dentalcare has them (chin down:
// "positioned higher and often are projected off the top of the image"; chin up: "pushed posteriorly and often are projected
// off the sides of the image"; Peretz agrees): until 2026-12-02 the notes had them the other way round and the figure followed
// the notes; that day Sam said "The sources are right on the condyle signs, fix them", and the notes, the two questions and
// this figure changed together.
// Redrawn 2026-12-02 to look like a panoramic (the cranial base's and the neck's treatment), from the same sources and
// White and Pharoah's normal panoramic anatomy: every tooth from the tooth library on a film (enamel, dentin, pulp, the
// PDL and lamina dura) at about 0.9 px a mm, set along the occlusal plane's curve; the maxilla's and mandible's bone
// trabecular; the maxillary sinuses with their floors over the molar roots, the nasal fossa with the septum and the
// inferior turbinates, the orbits' floors at the top; the hard palate's band; the zygomatic arches and the glenoid fossae
// over the condyles; the mandible's thick lower border, the rami, the coronoid processes and the sigmoid notches; the
// inferior alveolar canals from the mandibular foramina to the mental foramina; the airway's dark band over each ramus.
// Then refined the same day: each condyle on a neck, the sigmoid notch deep and the coronoid process pointed under the
// zygomatic arch; the sinuses' anterior walls curving around the canine's bony pillar, the nasal fossa narrower than the
// maxilla; the pterygomaxillary fissures (inverted teardrops) behind the maxillae; the soft palate and the airway drawn over
// the rami as densities add on a film; the styloid processes, the hyoid's two images below the angles, the external oblique
// ridges and the lingual foramen in its ring of genial tubercles, all unlabeled (White and Pharoah's normal panoramic
// anatomy). The rami darker toward the condyles (thinner bone).
// The four views differ only in what the notes' table names (the smile's curve, the palate, the air, the condyles).
import { svg, film, filmTooth, bone, label, note, P, smooth, r1, D, TEETH } from "./shared.mjs";

const W = 200, H = 104, k = 0.92;   // the film, and its px a mm (a panoramic's magnification on a small drawing)
const UP = ["maxI1", "maxI2", "maxC", "maxP1", "maxP2", "maxM1", "maxM2", "maxM3"];
const LO = ["manI1", "manI2", "manC", "manP1", "manP2", "manM1", "manM2", "manM3"];
/* each kind of tooth drawn once (at the origin) and placed with <use>: the four films hold 128 teeth of 16 kinds */
const DEFS = new Map();
function once(t, up, sy){
  const key = `${t}${up ? "u" : "l"}${sy === 1 ? "" : "s"}`;
  if (!DEFS.has(key)) DEFS.set(key, `<g id="__U__pt${key}">${filmTooth(t, 0, 0, k, { upper: up, sy, noBurnout: true }).svg}</g>`);
  return `__U__pt${key}`;
}
/* one panoramic: c bends the occlusal plane (a smile when positive), pal places the hard palate's shadow, cx and cy place
   the condyles (cx from the film's edge), air draws the tongue's air shadow, palOver lays the palate over the roots,
   blurFront blurs (and foreshortens the mandibular) anterior teeth */
function pano(o, n){
  const xc = W / 2, y0 = 54, c = o.c, plane = (x) => y0 - c * (x - xc) * (x - xc), slope = (x) => -2 * c * (x - xc);
  const ang = (x) => Math.atan(slope(x)) * 180 / Math.PI;
  const near = (x) => Math.max(0, 1 - Math.abs(x - xc) / 40);
  const crestU = (x) => plane(x) - 7.6 - 3 * near(x), crestL = (x) => plane(x) + 8.3 + 1.4 * near(x);
  /* the teeth, each arch from the midline out (the patient's right on the viewer's left, mesial toward the midline) */
  let teeth = "", front = "", ext = 0;
  const arch = (types, up) => { for (const sg of [-1, 1]) { let d = 0;
    types.forEach((t, i) => { const w = TEETH.XT[t].cw; d += (i ? (TEETH.XT[types[i - 1]].cw + w) / 2 : w / 2) * k + (i ? 0.35 : 0.2);
      if (up) ext = Math.max(ext, d + w * k / 2);
      const cx = xc + sg * d, py = plane(cx), ch = TEETH.XT[t].ch;
      const cej = up ? py - (ch - 0.5) * k : py + ch * k;
      const sy = o.blurFront && !up && i < 3 ? 0.7 : 1;
      const g = `<g transform="rotate(${r1(ang(cx))} ${r1(cx)} ${r1(py)})"><use href="#${once(t, up, sy)}" transform="translate(${r1(cx)} ${r1(cej)})${sg < 0 ? " scale(-1 1)" : ""}"/></g>`;
      if (o.blurFront && i < 3) front += g; else teeth += g; }); } };
  arch(UP, true); arch(LO, false);
  if (front) teeth += `<filter id="__U__pb${n}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.3"/></filter><g filter="url(#__U__pb${n})">${front}</g>`;
  const lx = xc - ext;                                   // the last upper molar's distal surface, on the viewer's left
  const Mx = (sg) => (x) => sg < 0 ? x : W - x;          // a point's x on the viewer's left, mirrored for the right
  const sides = (f) => f(-1) + f(1);
  const rev = (a) => a.slice().reverse();

  /* the maxilla: its posterior walls behind the last molars (the tuberosities), the alveolar crest over the upper teeth */
  const wall = (sg) => { const X = Mx(sg); return [[X(lx - 1), -6], [X(lx - 2.5), 6], [X(lx - 4.5), crestU(lx) - 14], [X(lx - 4), crestU(lx) - 5], [X(lx - 1.2), crestU(lx + 1) + 0.6]]; };
  const cu = []; for (let x = lx + 4; x <= W - lx - 4 + 0.1; x += 8) cu.push([x, crestU(x)]);
  const maxilla = smooth([...wall(-1), ...cu, ...rev(wall(1))], true);
  /* the mandible: the lower border, the angles, the rami up the posterior borders to the condyles on their necks, the
     sigmoid notches, the coronoid processes, the anterior borders down to the retromolar pads, the alveolar crest */
  const inf = (x) => y0 + 42 + 2 * near(x) - (0.6 * c + 0.0012) * (x - xc) * (x - xc);
  const side = (sg) => { const X = (dx) => sg < 0 ? o.cx + dx : W - o.cx - dx, cy = o.cy, gy = inf(X(16)) - 4;
    return { X, cy, gy,
      cond: [[X(-3.4), cy + 7], [X(-5), cy + 2.6], [X(-3.7), cy - 1.6], [X(0), cy - 3], [X(3.7), cy - 1.6], [X(5), cy + 2.6], [X(3.4), cy + 7]],
      notch: [[X(3.4), cy + 7], [X(6.5), cy + 12.5], [X(10.5), cy + 14.5], [X(14.5), cy + 12.5], [X(17.8), cy + 6.5], [X(19.6), cy + 0.8]],
      ant: [[X(19.6), cy + 0.8], [X(21.2), cy + 3], [X(22.6), cy + 13], [X(23), cy + 25], [X(24.5), crestL(X(26)) - 8], [X(27.5), crestL(X(28)) - 1.5]],
      post: [[X(-3.4), cy + 7], [X(-3.3), cy + 18], [X(-2.6), cy + (gy - cy) * 0.62], [X(-1.2), gy - 5], [X(2.2), gy + 0.4], [X(8.5), gy + 3.4], [X(15), inf(X(15))]] }; };
  const L = side(-1), R = side(1);
  const lowB = []; for (let x = L.X(22); x <= R.X(22) + 0.1; x += 8) lowB.push([x, inf(x)]);
  const cl = []; for (let x = L.X(30); x <= R.X(30) + 0.1; x += 8) cl.push([x, crestL(x)]);
  const mand = smooth([...rev(L.post), ...L.cond.slice(1), ...L.notch.slice(1), ...L.ant.slice(1), ...cl, ...rev(R.ant).slice(0, -1), ...rev(R.notch).slice(0, -1),
    ...rev(R.cond).slice(0, -1), ...R.post, ...rev(lowB)], true);
  /* the maxillary sinuses: under the orbits, from the posterior walls to the nasal walls, their floors dipping toward the
     premolar and molar roots */
  const sinusPts = (sg) => { const X = Mx(sg); return [[X(lx + 3.5), crestU(lx + 3) - 14], [X(lx + 1), 11], [X(lx + 4.5), 4], [X(56), 1.6], [X(68), 2.6], [X(75), 7], [X(77), 16],
    [X(75), crestU(74) - 15], [X(68), crestU(68) - 13.5], [X(60), crestU(60) - 11.8], [X(50), crestU(50) - 12.6], [X(lx + 9), crestU(lx + 9) - 11.6]]; };
  const floorS = (sg) => smooth(sinusPts(sg).slice(7).concat([sinusPts(sg)[0]]));
  /* the nasal fossa between them, down to the nasal floor (the palate), the septum and the turbinates */
  const nasal = smooth([[86, -6], [114, -6], [117, 6], [118, o.pal - 3], [100, o.pal - 1], [82, o.pal - 3], [83, 6]], true);
  /* the canal from the mandibular foramen on each ramus to the mental foramen below the premolars */
  const canal = (S) => { const sg = S === L ? -1 : 1, X = S.X, mf = [xc + sg * 34, crestL(xc + sg * 34) + 13];
    return { d: smooth([[X(9), o.cy + 30], [X(11), S.gy - 18], [X(20), inf(X(20)) - 13], [xc + sg * 62, inf(xc + sg * 62) - 11], [xc + sg * 46, mf[1] + 1], mf]), mf }; };
  const cL = canal(L), cR = canal(R);
  /* the hard palate's band, fading at its ends behind the tuberosities */
  const palate = `<linearGradient id="__U__pg${n}" gradientUnits="userSpaceOnUse" x1="${r1(lx - 4)}" y1="0" x2="${r1(W - lx + 4)}" y2="0">` +
    `<stop offset="0" stop-color="#dadada" stop-opacity="0"/><stop offset=".1" stop-color="#dadada"/><stop offset=".9" stop-color="#dadada"/><stop offset="1" stop-color="#dadada" stop-opacity="0"/></linearGradient>` +
    `<path d="M${r1(lx - 4)} ${o.pal + 2.5}C70 ${o.pal - 3} 130 ${o.pal - 3} ${r1(W - lx + 4)} ${o.pal + 2.5}" fill="none" stroke="url(#__U__pg${n})" stroke-width="${o.palOver ? 6 : 4.2}" opacity="${o.palOver ? 0.6 : 0.3}"/>` +
    `<path d="M${r1(lx - 4)} ${o.pal + 2.5}C70 ${o.pal - 3} 130 ${o.pal - 3} ${r1(W - lx + 4)} ${o.pal + 2.5}" fill="none" stroke="url(#__U__pg${n})" stroke-width="${o.palOver ? 2.6 : 1.6}" opacity="${o.palOver ? 0.75 : 0.6}"/>`;
  const air = o.air ? `<path d="M42 ${plane(42) - 14}C70 ${y0 - 18} 130 ${y0 - 18} 158 ${plane(158) - 14}L158 ${plane(158) - 27}C130 ${o.pal + 5} 70 ${o.pal + 5} 42 ${plane(42) - 27}Z" fill="#050505" opacity=".6"/>` : "";
  const box = [0, -6, W, H + 6];
  const rd = `__U__rd${n}`, mseed = 52 + n * 10;
  return `<rect width="${W}" height="${H}" fill="${D.soft}"/>` +
    bone(maxilla, box, 51 + n * 10, { fill: "#575757", dens: 300, op: 0.4 }) +
    /* the zygomatic bones under the orbits */
    sides((sg) => `<ellipse cx="${r1(Mx(sg)(lx + 4))}" cy="7" rx="11" ry="6" fill="#9a9a9a" opacity=".32"/>`) +
    sides((sg) => `<path d="${smooth(sinusPts(sg), true)}" fill="#1a1a1a" opacity=".8"/><path d="${smooth(sinusPts(sg), true)}" fill="none" stroke="${D.cortex}" stroke-width=".8" opacity=".3"/>` +
      `<path d="${floorS(sg)}" fill="none" stroke="${D.cortex}" stroke-width="1.3" opacity=".7"/>`) +
    `<path d="${nasal}" fill="#171717" opacity=".8"/>` +
    `<path d="M100 -4C99 4 101 12 100 ${o.pal - 1}" fill="none" stroke="#7c7c7c" stroke-width="3" opacity=".75"/>` +
    sides((sg) => `<ellipse cx="${100 + sg * 9.5}" cy="${o.pal - 6.5}" rx="6.5" ry="3.8" fill="#4a4a4a" opacity=".8"/><ellipse cx="${100 + sg * 9}" cy="${o.pal - 16}" rx="5.5" ry="2.8" fill="#444" opacity=".5"/>`) +
    /* the orbits at the top, their floors and rims */
    sides((sg) => { const X = Mx(sg), rim = [[X(41), -1], [X(56), 3.2], [X(72), 2.6], [X(80), -1]];
      return `<path d="${smooth(rim)}L${X(80)} -6L${X(41)} -6Z" fill="#141414" opacity=".6"/><path d="${smooth(rim)}" fill="none" stroke="${D.cortex}" stroke-width="1.5" opacity=".62"/>`; }) +
    /* the pterygomaxillary fissures behind the maxillae (inverted teardrops) */
    sides((sg) => { const X = Mx(sg), b = crestU(lx) - 17;
      return `<path d="${smooth([[X(lx - 9.5), -3], [X(lx - 4.6), -3], [X(lx - 5), 8], [X(lx - 6.6), b], [X(lx - 8.4), 8]], true)}" fill="#121212" opacity=".75" stroke="#a5a5a5" stroke-width=".7" stroke-opacity=".5"/>`; }) +
    /* the zygomatic arches back to the articular eminences, the glenoid fossae over the condyles */
    sides((sg) => { const S = sg < 0 ? L : R, X = S.X, cy = o.cy, Z = Mx(sg);
      return `<path d="${smooth([[Z(lx + 3), 11], [Z(lx - 4), cy + 7.5], [X(16), cy + 6.2], [X(9), cy + 5.2]])}" fill="none" stroke="#a8a8a8" stroke-width="3.6" opacity=".55"/>` +
        `<path d="${smooth([[X(10), cy + 4.4], [X(7.5), cy + 5.4], [X(5), cy - 0.8], [X(0), cy - 5.2], [X(-5), cy - 1.8], [X(-8), cy + 3.5]])}" fill="none" stroke="#b4b4b4" stroke-width="1.7" opacity=".7"/>`; }) +
    bone(mand, box, mseed, { fill: "#6c6c6c", dens: 300, op: 0.4 }) +
    /* the rami thinner than the body (darker toward the condyles), the condyles' heads denser */
    `<linearGradient id="${rd}" gradientUnits="userSpaceOnUse" x1="0" y1="${o.cy - 4}" x2="0" y2="${r1(crestL(L.X(26)) + 4)}"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>` +
    `<g clip-path="url(#__U__b${mseed})"><rect x="0" y="${o.cy - 4}" width="${r1(L.X(28))}" height="${r1(crestL(L.X(26)) + 8 - o.cy)}" fill="url(#${rd})"/>` +
    `<rect x="${r1(R.X(28))}" y="${o.cy - 4}" width="${r1(W - R.X(28))}" height="${r1(crestL(L.X(26)) + 8 - o.cy)}" fill="url(#${rd})"/>` +
    sides((sg) => { const S = sg < 0 ? L : R; return `<ellipse cx="${r1(S.X(0))}" cy="${o.cy + 1}" rx="4.4" ry="3.6" fill="#fff" opacity=".14"/>`; }) + `</g>` +
    /* the mandible's cortex: thin around the processes, thick along the posterior borders and the lower border */
    `<path d="${mand}" fill="none" stroke="${D.cortex}" stroke-width="1.2" opacity=".7"/>` +
    `<linearGradient id="${rd}c" gradientUnits="userSpaceOnUse" x1="${r1(L.X(-4))}" y1="0" x2="${r1(R.X(-4))}" y2="0"><stop offset="0" stop-color="${D.cortex}" stop-opacity=".45"/>` +
    `<stop offset=".2" stop-color="${D.cortex}" stop-opacity=".85"/><stop offset=".8" stop-color="${D.cortex}" stop-opacity=".85"/><stop offset="1" stop-color="${D.cortex}" stop-opacity=".45"/></linearGradient>` +
    `<path d="${smooth([...rev(L.post.slice(1)), ...lowB, ...R.post.slice(1)])}" fill="none" stroke="url(#${rd}c)" stroke-width="6" clip-path="url(#__U__b${mseed})"/>` +
    /* the external oblique ridges, from the anterior borders down across the molars */
    sides((sg) => { const S = sg < 0 ? L : R, X = S.X; return `<path d="${smooth([[X(22.6), o.cy + 20], [X(25), crestL(X(26)) - 2], [X(31), crestL(X(31)) + 5], [X(40), crestL(X(40)) + 8]])}" fill="none" stroke="#bdbdbd" stroke-width="1.5" opacity=".38"/>`; }) +
    [cL, cR].map((q) => `<path d="${q.d}" fill="none" stroke="#bdbdbd" stroke-width="4.4" opacity=".55"/><path d="${q.d}" fill="none" stroke="#2c2c2c" stroke-width="2.8" opacity=".85"/>` +
      `<ellipse cx="${r1(q.mf[0])}" cy="${r1(q.mf[1])}" rx="2.6" ry="2.2" fill="#252525"/>`).join("") +
    /* the lingual foramen in its ring of genial tubercles, at the midline below the incisors */
    `<circle cx="100" cy="${r1(crestL(100) + 22)}" r="1.8" fill="none" stroke="#c8c8c8" stroke-width="1" opacity=".32"/><circle cx="100" cy="${r1(crestL(100) + 22)}" r=".8" fill="#222"/>` +
    /* the styloid processes behind the rami */
    sides((sg) => { const X = (sg < 0 ? L : R).X; return `<path d="M${r1(X(-6))} ${o.cy + 9}L${r1(X(3.5))} ${o.cy + 38}" stroke="#a0a0a0" stroke-width="1.3" opacity=".5"/>`; }) +
    /* soft tissue over the rami: the soft palate hanging back from the hard palate, the airway behind it */
    sides((sg) => { const X = Mx(sg); return `<path d="${smooth([[X(lx + 2), o.pal + 1.5], [X(lx - 8), o.pal + 6], [X(lx - 15), o.pal + 17], [X(lx - 12), o.pal + 20], [X(lx - 4), o.pal + 11], [X(lx + 4), o.pal + 6]], true)}" fill="#fff" opacity=".09"/>`; }) +
    sides((sg) => { const X = (sg < 0 ? L : R).X; return `<path d="${smooth([[X(13), o.cy + 24], [X(14.5), o.cy + 40], [X(15.5), 72], [X(17), H + 4]])}" fill="none" stroke="#000" stroke-width="6.5" stroke-linecap="round" opacity=".3"/>`; }) +
    /* the hyoid's two images below the angles */
    sides((sg) => { const X = (sg < 0 ? L : R).X; return `<path d="${smooth([[X(12), 100], [X(26), 98.2], [X(42), 100.6]])}" fill="none" stroke="#8c8c8c" stroke-width="2.8" opacity=".42"/>`; }) +
    teeth + (o.palOver ? palate : "") + air + (o.palOver ? "" : palate);
}
export default function(){
  const views = [
    { c: 0.0052, pal: 19, cx: 16, cy: 3, blurFront: true },   // A chin tipped down: exaggerated smile, anteriors blurred, condyles high, at the top
    { c: 0.0016, pal: 21, cx: 17, cy: 16 },                   // B positioned right
    { c: -0.0007, pal: 31, cx: 5, cy: 15, palOver: true },    // C chin tipped up: flat or reverse, palate over the roots, condyles out at the sides
    { c: 0.0016, pal: 21, cx: 17, cy: 16, air: true },        // D tongue not on the palate
  ];
  const L = ["A", "B", "C", "D"], gx = [8, 232], gy = [26, 160];
  let body = "";
  DEFS.clear();
  const films = views.map((v, i) => pano(v, i));
  body += `<defs>${[...DEFS.values()].join("")}</defs>`;
  views.forEach((v, i) => {
    const x = gx[i % 2], y = gy[i > 1 ? 1 : 0];
    body += film(x, y, W, H, films[i], { n: i + 1, soft: 0.55 }) + label(L[i], x + 12, y - 13, x + 12, y - 13, { film: true, noLead: true, r: 9.5 });
  });
  body += note(220, 286, "Schematic panoramics of one patient", { anchor: "middle" });
  return {
    id: "rdPano", lec: "rd-anatomy",
    title: "Four panoramics",
    caption: "Panoramic imaging: four schematic panoramics of the same patient. Three show a positioning error the part teaches; one is positioned correctly. Schematic: read the curve of the occlusal plane, the palate's shadow, any air shadow and where the condyles sit.",
    svg: svg(440, 294, "Four small schematic panoramic radiographs of the same patient, lettered A to D, each positioned differently.", body),
    key: [
      ["A", "Chin tipped down: an exaggerated smile curve, the anterior teeth blurred, the condyles high, at the top of the film"],
      ["B", "Positioned correctly: a gentle smile curve with the teeth in the focal trough"],
      ["C", "Chin tipped up: a flat or reverse smile line, the hard palate over the maxillary roots, the condyles out at the film's sides"],
      ["D", "Tongue not on the palate: a dark air shadow over the maxillary apices"],
    ],
  };
}
