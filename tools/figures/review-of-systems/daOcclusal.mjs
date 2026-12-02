// Dental Anatomy & Occlusion, Premolars, Molars and Their Roots: six posterior crowns from the occlusal, each drawn
// buccal at the top and mesial on the left, to one scale, lettered, with the features the notes use to tell them apart:
// the outline (the maxillary first premolar's hexagon, the mandibular first premolar's diamond, the maxillary first molar's
// rhomboid, the mandibular first molar's pentagon, the mandibular second molar's rectangle), the cusps, the grooves and pits
// (the maxillary first premolar's long central groove and mesial marginal ridge groove; the three-cusp mandibular second
// premolar's Y and central pit; the mandibular first molar's two buccal grooves and one lingual; the second molar's "+"),
// the mandibular first premolar's transverse ridge with its two pits and mesiolingual groove, and the maxillary first
// molar's oblique ridge and Carabelli cusp. The key names each tooth; nothing in the picture names a part.
// Sources: crown sizes (mesiodistal by buccolingual, mm) and occlusal outlines from Wheeler's Dental Anatomy, Physiology
// and Occlusion (the tables and the occlusal-aspect chapters of each tooth); groove and cusp positions from the same
// chapters, drawn anew and simplified: supplemental grooves and the minor ridges are left out, and outlines are smoothed.
// Refined 2026-12-01: the maxillary first molar wider lingually than buccally, its mesiolingual cusp about 3/5 of the lingual and
// the distolingual 2/5 (the lingual groove from near the middle of the lingual, curving distally: King Saud University's RDS 110
// lecture on maxillary molars); the mandibular first premolar's buccal tip mesial of center (its mesial cusp ridge the shorter)
// and the three-cusp second premolar's mesiolingual cusp clearly the larger (University of Al-Mustaqbal's premolar lectures).
// Redrawn 2026-12-02 for depth: each cusp a dome lit from the upper left, the fossae and grooves in shadow, the marginal and
// cusp ridges at the rim raised (Wheeler's occlusal aspects; drawn, not traced).
import { svg, label, note, smooth, r1, toothDefs } from "./shared.mjs";

/* each tooth in mm: x mesiodistal (mesial negative), y buccolingual (buccal negative). out: the outline; tips: cusp tips;
   grooves: polylines; pits; ridges: [from, to, width] drawn as a raised band; extra: an svg builder for one-offs */
const T = {
  maxP1: {
    out: [[-3.3, -2.8], [-1.6, -4.4], [0.4, -4.6], [2.2, -4.1], [3.5, -2.6], [3.6, 0], [2.8, 2.9], [0.8, 4.2], [-1.2, 4.1], [-2.9, 2.8], [-3.4, 0.9], [-3.05, -0.3]],
    tips: [[0.3, -2.7], [-0.5, 2.4]],
    grooves: [[[-1.9, 0.2], [0, 0.25], [1.9, 0.2]], [[-1.9, 0.2], [-3.15, 0.15]]],
    pits: [[-1.9, 0.2], [1.9, 0.2]],
    marg: [[[-2.6, -1.8], [-2.7, 1.9]], [[2.8, -1.8], [2.7, 1.9]]],
  },
  manP1: {
    out: [[-3.5, -0.6], [-2.6, -2.7], [-0.8, -3.9], [1.0, -3.9], [2.8, -2.7], [3.6, -0.5], [2.9, 1.5], [1.6, 2.9], [0.4, 3.5], [-0.8, 3.1], [-1.7, 2.3], [-2.0, 1.95], [-2.8, 1.2]],
    tips: [[-0.4, -1.9], [0, 2.4]],
    ridges: [[[-0.4, -1.8], [0, 2.3], 0.5]],
    fossae: [[-1.5, 0.35, 0.85, 1.0], [1.65, 0.35, 1.0, 1.15]],
    grooves: [[[-1.5, 0.4], [-1.85, 2.1]]],
    pits: [[-1.5, 0.35], [1.65, 0.35]],
    marg: [[[-2.7, -1.3], [-2.2, 1.0]], [[2.8, -1.3], [2.5, 1.2]]],
  },
  manP2: {
    out: [[-3.4, -1.4], [-2.6, -3.4], [-0.4, -4.0], [1.8, -3.8], [3.3, -2.4], [3.6, 0.2], [3.2, 2.6], [1.8, 3.9], [0.2, 4.0], [-1.8, 3.9], [-3.2, 2.8], [-3.6, 0.8]],
    tips: [[0, -2.4], [-1.4, 2.2], [2.2, 2.5]],
    grooves: [[[-2.2, -0.2], [-0.8, 0.3], [0.35, 0.6], [1.3, 0.3], [2.3, -0.2]], [[0.35, 0.6], [0.75, 2.2], [0.95, 3.95]]],
    pits: [[-2.2, -0.2], [0.35, 0.6], [2.3, -0.2]],
    marg: [[[-2.8, -1.6], [-2.9, 1.4]], [[2.9, -1.6], [2.9, 1.4]]],
  },
  maxM1: {
    out: [[-5.2, -4.9], [-2.4, -5.5], [1.0, -5.5], [3.6, -5.1], [4.5, -3.6], [5.1, 0], [6.0, 3.6], [5.0, 5.2], [1.6, 5.6], [-0.6, 5.7], [-1.7, 6.25], [-3.2, 6.05], [-4.2, 4.8], [-4.8, 2.2], [-5.1, -1.4]],
    tips: [[-2.5, -3.0], [2.3, -3.2], [-1.6, 2.8], [3.8, 3.1]],
    ridges: [[[2.2, -2.9], [-1.6, 2.5], 0.55]],
    grooves: [[[-3.3, -0.5], [-1.8, -0.7], [-0.5, -0.7]], [[-0.5, -0.7], [-0.3, -3.2], [-0.15, -5.6]], [[-0.5, -0.7], [0.6, 0.0], [1.4, 0.6]],
      [[3.3, 0.6], [2.7, 1.6], [2.2, 3.0], [1.8, 4.2], [1.7, 5.6]], [[1.4, 0.6], [2.4, 0.7], [3.3, 0.6]]],
    pits: [[-0.5, -0.7], [3.3, 0.6], [-3.3, -0.5]],
    marg: [[[-4.1, -3.4], [-4.3, 1.8]], [[4.3, -2.6], [4.9, 2.6]]],
    carabelli: [[-0.75, 5.55], [-1.8, 5.4], [-2.9, 5.2], [-3.9, 4.85]],
  },
  manM1: {
    out: [[-5.5, -1.2], [-5.0, -4.0], [-2.4, -5.2], [1.0, -5.4], [3.8, -4.4], [5.3, -2.2], [5.6, 0.4], [5.1, 3.2], [3.0, 4.8], [-0.4, 5.0], [-3.4, 4.6], [-5.1, 3.0]],
    tips: [[-3.0, -3.0], [0.6, -3.4], [3.8, -1.8], [-2.6, 2.7], [1.7, 2.8]],
    grooves: [[[-3.9, 0.0], [-1.8, 0.4], [-0.4, 0.2], [1.4, 0.6], [3.6, 1.0]], [[-1.6, 0.35], [-1.3, -2.4], [-1.05, -5.25]], [[2.3, 0.75], [2.6, -2.0], [2.9, -4.75]],
      [[-0.4, 0.2], [-0.4, 2.6], [-0.4, 5.0]]],
    pits: [[-3.9, 0.0], [-0.4, 0.2], [3.6, 1.0]],
    marg: [[[-4.7, -2.4], [-4.6, 2.2]], [[4.8, -1.0], [4.5, 2.6]]],
  },
  manM2: {
    out: [[-5.1, -3.6], [-3.4, -4.9], [0, -5.1], [3.4, -4.8], [5.0, -3.4], [5.3, 0], [5.0, 3.4], [3.3, 4.7], [0, 4.9], [-3.4, 4.8], [-5.0, 3.5], [-5.4, 0]],
    tips: [[-2.6, -2.8], [2.6, -2.8], [-2.5, 2.6], [2.5, 2.6]],
    grooves: [[[-3.8, 0], [0, 0], [3.8, 0]], [[0, 0], [0, -5.1]], [[0, 0], [0, 4.9]]],
    pits: [[-3.8, 0], [0, 0], [3.8, 0]],
    marg: [[[-4.5, -2.4], [-4.6, 2.4]], [[4.4, -2.4], [4.5, 2.4]]],
  },
};

/* a crown from the occlusal, shaded (Redrawn 2026-12-02): the enamel darker in the fossae and grooves, each cusp a dome lit
   from the upper left around its tip, the marginal and cusp ridges at the rim raised and light, the rim itself darker where
   the axial walls slope away; then the ridges, grooves, pits and tips as before */
function tooth(t, cx, cy, k, n){
  const M = ([x, y]) => [cx + x * k, cy + y * k];
  const line = (pts, cls, w, op) => `<path class="${cls}" d="${smooth(pts.map(M))}" style="${w ? `stroke-width:${w};` : ""}${op ? `opacity:${op}` : ""}"/>`;
  const out = smooth(t.out.map(M), true), clip = `__U__oc${n}`;
  const near = (p) => Math.min(...t.tips.filter((q) => q !== p).map((q) => Math.hypot(q[0] - p[0], q[1] - p[1])));
  let s = `<clipPath id="${clip}"><path d="${out}"/></clipPath><path class="rsf-enamel" d="${out}"/><g clip-path="url(#${clip})">` +
    `<path d="${out}" fill="#3a2a20" opacity=".3"/>`;
  for (const p of t.tips) { const [x, y] = M(p), r = Math.min(0.62 * near(p), 3.4) * k;
    s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="url(#__U__dome)"/>` +
      `<ellipse cx="${r1(x - 0.28 * r)}" cy="${r1(y - 0.3 * r)}" rx="${r1(0.5 * r)}" ry="${r1(0.38 * r)}" fill="url(#__U__tHl)" style="opacity:var(--rsf-hi)"/>`; }
  s += `<path d="${out}" fill="none" stroke="var(--rsf-enamel)" stroke-width="${r1(2.2 * k)}" opacity=".5"/>` +
    `<path d="${out}" fill="none" stroke="#3a2a20" stroke-width="${r1(0.9 * k)}" opacity=".15"/>`;
  for (const f of t.fossae || []) s += `<ellipse cx="${r1(cx + f[0] * k)}" cy="${r1(cy + f[1] * k)}" rx="${r1(f[2] * k)}" ry="${r1(f[3] * k)}" fill="#3a2a20" opacity=".16"/>`;
  for (const [a, b, w] of t.ridges || []) {
    const [ax, ay] = M(a), [bx, by] = M(b), dx = bx - ax, dy = by - ay, n = Math.hypot(dx, dy), nx = -dy / n * w * k * 2, ny = dx / n * w * k * 2;
    const mx = (ax + bx) / 2, my = (ay + by) / 2;
    const d = `M${r1(ax)} ${r1(ay)}Q${r1(mx + nx)} ${r1(my + ny)} ${r1(bx)} ${r1(by)}Q${r1(mx - nx)} ${r1(my - ny)} ${r1(ax)} ${r1(ay)}Z`;
    s += `<path d="${d}" fill="#f7d877" opacity=".75"/><path d="${d}" fill="url(#__U__tHl)" style="opacity:calc(var(--rsf-hi) * .8)"/>`;
  }
  if (t.carabelli) s += line(t.carabelli, "rsf-tooth", 1.1);
  for (const m of t.marg || []) s += line(m, "rsf-tooth", 0.9, 0.55);
  /* each groove a valley: a soft shadow under the inked line */
  for (const g of t.grooves) s += `<path d="${smooth(g.map(M))}" fill="none" stroke="#3a2a20" stroke-width="5" stroke-linecap="round" opacity=".13"/>` + line(g, "rsf-tooth", 1.5);
  s += `</g>`;
  for (const p of t.pits) { const [x, y] = M(p); s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="2.1" fill="var(--rsf-tooth-line)"/>`; }
  for (const p of t.tips) { const [x, y] = M(p); s += `<circle class="rsf-enamel" cx="${r1(x)}" cy="${r1(y)}" r="2.4"/><circle class="rsf-tooth" style="stroke-width:1" cx="${r1(x)}" cy="${r1(y)}" r="2.4"/>`; }
  return s + `<path class="rsf-tooth" style="stroke-width:1.6" d="${out}"/>`;
}

export default function(){
  const order = ["manP2", "maxM1", "manP1", "manM2", "maxP1", "manM1"];
  const L = ["A", "B", "C", "D", "E", "F"], gx = [6, 152, 298], gy = [8, 134], PW = 140, PH = 118, k = 8.4;
  let body = toothDefs() + `<radialGradient id="__U__dome"><stop offset="0" stop-color="var(--rsf-enamel)" stop-opacity="1"/><stop offset=".6" stop-color="var(--rsf-enamel)" stop-opacity=".85"/><stop offset="1" stop-color="var(--rsf-enamel)" stop-opacity="0"/></radialGradient>`;
  order.forEach((type, i) => {
    const x = gx[i % 3], y = gy[Math.floor(i / 3)];
    body += `<g transform="translate(${x} ${y})"><rect class="rsf-soft" width="${PW}" height="${PH}" rx="10" opacity=".6"/>${tooth(T[type], PW / 2, PH / 2 + 2, k, i)}</g>` +
      label(L[i], x + 15, y + 15, x + 15, y + 15, { noLead: true, r: 9.5 });
  });
  body += note(222, 274, "Each from the occlusal · buccal ↑ · mesial ←", { anchor: "middle" });
  return {
    id: "daOcclusal", lec: "da-posterior",
    title: "Six posterior crowns",
    caption: "Premolars, Molars and Their Roots: six premolar and molar crowns from the occlusal, to one scale, each drawn buccal at the top and mesial on the left; cusp tips as small rings, pits as dots, the main grooves in ink, raised ridges shaded. Supplemental grooves are left out.",
    svg: svg(444, 282, "Six drawings of premolar and molar crowns seen from the biting surface, lettered A to F.", body),
    key: [
      ["A", "Mandibular second premolar, three-cusp (Y) form: the Y groove and central pit, the mesiolingual cusp larger than the distolingual"],
      ["B", "Maxillary first molar: rhomboid outline, the oblique ridge joining the distobuccal and mesiolingual cusps, the Carabelli cusp on the mesiolingual"],
      ["C", "Mandibular first premolar: diamond outline, a large buccal and a tiny lingual cusp, the transverse ridge between two pits, the mesiolingual groove"],
      ["D", "Mandibular second molar: rectangular, four cusps, the \"+\" groove pattern"],
      ["E", "Maxillary first premolar: hexagonal outline, a long central groove, the mesial marginal ridge groove"],
      ["F", "Mandibular first molar: pentagon, five cusps (three buccal), two buccal grooves and one lingual"],
    ],
  };
}
