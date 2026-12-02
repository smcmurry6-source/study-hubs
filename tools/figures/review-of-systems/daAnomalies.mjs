// Dental Anatomy & Occlusion, Dental Anomalies and Tooth Identification: six teeth in section (enamel, dentin, pulp,
// cementum), each with one of the shape and root anomalies the notes teach: gemination, fusion, concrescence,
// taurodontism, dilaceration and dens in dente. Lettered only; the key names the anomaly with the notes' clue.
// Schematic sections, drawn crown up, not to one scale with each other.
// Sources (how each looks; nothing copied): Neville, Damm, Allen and Chi's Oral and Maxillofacial Pathology, "Abnormalities
// of teeth" (gemination a bifid crown over one root and one canal; fusion two crowns joined through dentin with two canals,
// often a groove between them; concrescence two formed teeth joined by cementum alone, usually maxillary molars;
// taurodontism a tall pulp chamber with the furcation moved apically and little cervical constriction; dilaceration an
// abrupt bend in the root; dens invaginatus an enamel-lined fold entering through the cingulum pit of a maxillary
// lateral, seen as a teardrop of enamel inside the tooth); Wheeler's for the teeth's proportions. Refined 2026-12-01 from
// dentalcare CE651, "Dens invaginatus" (a lucent teardrop with an opaque, enamel outline from the cingulum pit, a space
// open to the mouth rather than pulp) and Wheeler's root proportions (each root's points set along its own length, so the
// taurodont's short roots end cleanly; molar canals about 1 mm wide near the chamber).
// Redrawn 2026-12-02 for depth: the dentin shaded round, a thin layer of cementum over every root (Nanci's Ten Cate's Oral
// Histology: cementum covers the whole root, thickest at the apex), the enamel glossy, the pulp deeper red in its middle;
// the four tissues in colors of their own that stay light in the dark theme.
import { svg, label, note, P, r1, TEETH } from "./shared.mjs";

const sm = (pts) => TEETH.dense(pts, true, 8);
/* a tooth in mm (x across, y down from the CEJ, the crown up at negative y): crown over the top from the left CEJ to the
   right, root down from the right CEJ back to the left, the DEJ inside the crown from left to right, and its pulps */
/* shaded (Redrawn 2026-12-02): the dentin darker toward the tooth's sides (it is round), a thin layer of cementum over every
   root (thicker toward the apex), the enamel glossy toward the occlusal, the pulp deeper red in its middle (its vessels) */
let NT = 0;
function tooth(t, ox, oy, k, o = {}){
  const M = (p) => [ox + p[0] * k, oy + p[1] * k];
  const outer = sm(t.crown.concat(t.root)).map(M), clip = `__U__ac${++NT}`;
  const enamel = sm(t.crown.concat(t.dej.slice().reverse())).map(M);
  const root = TEETH.dense(t.root, false, 8).map(M);
  let s = `<clipPath id="${clip}"><path d="${P(outer)}"/></clipPath><path class="rsf-dentin" d="${P(outer)}"/><g clip-path="url(#${clip})">` +
    `<path d="${P(outer)}" fill="url(#__U__aH)"/><path d="${P(root, true)}" fill="none" stroke="var(--rsf-cem)" stroke-width="${r1(0.9 * k)}"/></g>` +
    `<path class="rsf-enamel" d="${P(enamel)}"/><path d="${P(enamel)}" fill="url(#__U__aE)"/><path class="rsf-tooth" style="stroke-width:1" d="${P(enamel)}"/>`;
  for (const p of t.pulps) { const q = sm(p).map(M); s += `<path class="rsf-pulp" d="${P(q)}"/><path d="${P(q)}" fill="url(#__U__aP)"/><path class="rsf-tooth" style="stroke-width:1" d="${P(q)}" opacity=".45"/>`; }
  if (t.extra) s += t.extra(M);
  return s + `<path class="rsf-tooth" style="stroke-width:1.6" d="${P(outer)}"/>`;
}

/* a two-rooted molar from the facial: trunk = how far below the CEJ the roots split, cerv = half its width at the CEJ */
function molar(o = {}){
  const trunk = o.trunk || 3.6, cerv = o.cerv || 4.1, rl = o.rl || 12.5, ch = o.ch || 7, floor = o.floor || 2.2;
  /* the roots' points as fractions of their own length below the trunk (L), so a short-rooted taurodont's walls stay in order */
  const L = rl - trunk, at = (f) => trunk + f * L;
  return {
    crown: [[-cerv, 0], [-5, -3], [-5, -5.4], [-3.6, -ch], [-1.5, -6.3], [0, -5.7], [1.5, -6.3], [3.6, -ch], [5, -5.4], [5, -3], [cerv, 0]],
    root: [[cerv + 0.1, trunk * 0.6], [4.1, at(0.35)], [3.8, at(0.8)], [3.2, rl], [2.4, rl - 0.2], [1.8, at(0.55)], [1.4, at(0.2)], [0, trunk],
      [-1.4, at(0.2)], [-1.8, at(0.55)], [-2.4, rl - 0.2], [-3.2, rl], [-3.8, at(0.8)], [-4.1, at(0.35)], [-cerv - 0.1, trunk * 0.6]],
    dej: [[-cerv + 0.1, 0], [-4, -3], [-3.9, -4.9], [-3.1, -5.5], [-1.3, -4.9], [0, -4.4], [1.3, -4.9], [3.1, -5.5], [3.9, -4.9], [4, -3], [cerv - 0.1, 0]],
    pulps: [[[-2.5, -3.9], [-1, -3.2], [0, -3.1], [1, -3.2], [2.5, -3.9], [2.7, -1.5], [2.75, floor], [3.3, at(0.35)], [3.05, rl - 0.8], [2.55, rl - 0.8],
      [2.3, at(0.35)], [1.8, floor + 0.6], [0, floor + 0.3], [-1.8, floor + 0.6], [-2.3, at(0.35)], [-2.55, rl - 0.8], [-3.05, rl - 0.8], [-3.3, at(0.35)],
      [-2.75, floor], [-2.7, -1.5]]],
  };
}
/* the same tooth with the furcation moved apically, the chamber tall and the cervix barely narrowed */
const tauro = () => molar({ trunk: 8.6, cerv: 4.75, rl: 12.8, floor: 7.4 });

/* a single-rooted anterior tooth (crown up); bend turns the apical part of the root (degrees, to the right) */
function anterior(o = {}){
  const cw = o.cw || 4.3, ch = o.ch || 10, cerv = o.cerv || 3.2, rl = o.rl || 14;
  return {
    crown: [[-cerv, 0], [-cw, -4], [-cw + 0.2, -ch + 1.4], [-cw + 1.2, -ch], [cw - 1.2, -ch], [cw - 0.2, -ch + 1.4], [cw, -4], [cerv, 0]],
    root: [[cerv - 0.2, 4], [cerv * 0.6, rl - 3], [0.5, rl], [-0.5, rl], [-cerv * 0.6, rl - 3], [-cerv + 0.2, 4]],
    dej: [[-cerv + 0.1, 0], [-cw + 1.1, -4], [-cw + 1.2, -ch + 2], [-cw + 2, -ch + 1.2], [cw - 2, -ch + 1.2], [cw - 1.2, -ch + 2], [cw - 1.1, -4], [cerv - 0.1, 0]],
    pulps: [[[-1.4, -5.5], [0, -6.2], [1.4, -5.5], [1.4, -1], [0.9, 5], [0.25, rl - 0.6], [-0.25, rl - 0.6], [-0.9, 5], [-1.4, -1]]],
  };
}
/* a root bent about 90 degrees past its middle (a premolar's proportions) */
function dilacerated(){
  const cerv = 2.6, ch = 8.3;
  return {
    crown: [[-cerv, 0], [-3.6, -3.6], [-3.3, -6.6], [-1.4, -ch], [0, -ch - 0.2], [1.4, -ch], [3.3, -6.6], [3.6, -3.6], [cerv, 0]],
    root: [[2.4, 3], [2.1, 6.4], [2.4, 8], [4, 9.4], [8, 10.3], [9.2, 10.9], [8.6, 12.4], [5, 12.6], [1.8, 11.6], [-0.9, 9.2], [-1.9, 6], [-2.4, 3]],
    dej: [[-cerv + 0.1, 0], [-2.6, -3.5], [-2.4, -6], [-1.2, -6.9], [0, -7.1], [1.2, -6.9], [2.4, -6], [2.6, -3.5], [cerv - 0.1, 0]],
    pulps: [[[-1.1, -4.8], [0, -5.4], [1.1, -4.8], [1.1, -1], [0.7, 5.2], [1.2, 8.4], [3.6, 10.4], [8.2, 11.5], [8.2, 11.85], [3.4, 11], [0.4, 8.8], [-0.5, 5.2], [-1.1, -1]]],
  };
}
/* gemination: one bud partly split, a notched crown over one root and one canal (the chamber forked under the notch) */
function geminated(){
  const cerv = 3.6;
  return {
    crown: [[-cerv, 0], [-6, -4], [-6, -9.6], [-5.2, -11.2], [-1.4, -11], [0, -9.2], [1.4, -11], [5.2, -11.2], [6, -9.6], [6, -4], [cerv, 0]],
    root: [[cerv - 0.1, 4], [2.4, 11], [0.6, 15], [-0.6, 15], [-2.4, 11], [-cerv + 0.1, 4]],
    dej: [[-cerv + 0.1, 0], [-4.9, -4], [-4.9, -9.2], [-4.2, -10], [-1.3, -9.8], [0, -8], [1.3, -9.8], [4.2, -10], [4.9, -9.2], [4.9, -4], [cerv - 0.1, 0]],
    pulps: [[[-3, -6.6], [-1.4, -5.8], [0, -4.6], [1.4, -5.8], [3, -6.6], [2.6, -2], [1.5, 3], [0.35, 14.4], [-0.35, 14.4], [-1.5, 3], [-2.6, -2]]],
  };
}
/* fusion: two buds joined through dentin, a deep groove between the crowns, two roots joined part way and two canals */
function fused(){
  return {
    crown: [[-6.4, 0], [-8.4, -4], [-8.2, -9.6], [-7.2, -11], [-1.6, -10.8], [-0.4, -9.4], [0, -8.4], [0.4, -9.4], [1.6, -10.8], [7.2, -11], [8.2, -9.6], [8.4, -4], [6.4, 0]],
    root: [[6.2, 4], [5.2, 11], [3.8, 14.6], [2.6, 14.6], [1.6, 11], [0.6, 6.6], [0, 6], [-0.6, 6.6], [-1.6, 11], [-2.6, 14.6], [-3.8, 14.6], [-5.2, 11], [-6.2, 4]],
    dej: [[-6.3, 0], [-7.3, -4], [-7.1, -9], [-6.4, -9.7], [-1.8, -9.5], [-0.6, -8], [0, -6.9], [0.6, -8], [1.8, -9.5], [6.4, -9.7], [7.1, -9], [7.3, -4], [6.3, 0]],
    pulps: [
      [[-5.2, -6.6], [-3.6, -7.2], [-2, -6.6], [-2, -2], [-2.6, 6], [-3, 13.8], [-3.4, 13.8], [-4.2, 6], [-5.2, -2]],
      [[2, -6.6], [3.6, -7.2], [5.2, -6.6], [5.2, -2], [4.2, 6], [3.4, 13.8], [3, 13.8], [2.6, 6], [2, -2]],
    ],
  };
}
/* dens in dente: a maxillary lateral with an enamel-lined fold entering through the cingulum pit (seen through the tooth
   as a teardrop of enamel inside the crown, its top at the pit's level in the cervical third, its space open to the mouth,
   not pulp) and the pulp pushed around it */
function invaginated(){
  const t = anterior({ cw: 3.3, ch: 9, cerv: 2.8, rl: 13 });
  t.pulps = [[[-1.9, -4.4], [-1.2, -4.8], [-1.1, -1.5], [-0.9, 3.6], [-0.4, 6.4], [0, 12.4], [-0.3, 12.4], [-1.3, 6.4], [-1.9, 1.2]],
    [[1.2, -4.8], [1.9, -4.4], [1.9, 1.2], [1.3, 6.4], [0.3, 12.4], [0, 12.4], [0.4, 6.4], [0.9, 3.6], [1.1, -1.5]]];
  t.extra = (M) => {
    const fold = sm([[0, -4.8], [0.95, -3.9], [1.15, -1.0], [0.8, 2.6], [0, 4.6], [-0.8, 2.6], [-1.15, -1.0], [-0.95, -3.9]]).map(M);
    const lumen = sm([[0, -4.2], [0.4, -3.5], [0.5, -1.0], [0.3, 1.8], [0, 3.0], [-0.3, 1.8], [-0.5, -1.0], [-0.4, -3.5]]).map(M);
    return `<path class="rsf-enamel" d="${P(fold)}"/><path class="rsf-tooth" style="stroke-width:1" d="${P(fold)}"/><path class="rsf-soft" d="${P(lumen)}"/><path class="rsf-tooth" style="stroke-width:1" d="${P(lumen)}"/>`;
  };
  return t;
}
/* concrescence: two molars side by side, joined only by a mass of cementum between their roots */
function concrescence(ox, oy, k){
  const a = molar(), b = molar({ rl: 12 });
  const cem = sm([[3.3, 3.2], [5.2, 2.6], [6.8, 3.2], [7.3, 7.6], [7, 11.4], [5.2, 12.2], [3.6, 11.2], [3.4, 7]]).map((p) => [ox + p[0] * k, oy + p[1] * k]);
  return `<path class="rsf-cem" d="${P(cem)}"/><path class="rsf-tooth" style="stroke-width:1" d="${P(cem)}"/>` + tooth(a, ox, oy, k) + tooth(b, ox + 10.4 * k, oy, k) +
    `<path class="rsf-cem" d="${P(cem)}" opacity=".85"/><path class="rsf-tooth" style="stroke-width:1" d="${P(cem)}"/>`;
}

export default function(){
  const cw = 146, chh = 126, gx = [0, 147, 294], gy = [4, 136];
  const cells = [
    (x, y) => tooth(geminated(), x + 73, y + 52, 3.5),                              // A gemination
    (x, y) => tooth(fused(), x + 73, y + 52, 3.5),                                  // B fusion
    (x, y) => concrescence(x + 73 - 5.2 * 3.6, y + 40, 3.6),                        // C concrescence
    (x, y) => tooth(tauro(), x + 73, y + 40, 4.4),                                  // D taurodontism
    (x, y) => tooth(dilacerated(), x + 58, y + 44, 4.2),                            // E dilaceration
    (x, y) => tooth(invaginated(), x + 73, y + 50, 4.4),                            // F dens in dente
  ];
  const L = ["A", "B", "C", "D", "E", "F"];
  let body = `<linearGradient id="__U__aH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3a10" stop-opacity=".26"/><stop offset=".3" stop-color="#5a3a10" stop-opacity="0"/>` +
    `<stop offset=".7" stop-color="#5a3a10" stop-opacity="0"/><stop offset="1" stop-color="#5a3a10" stop-opacity=".26"/></linearGradient>` +
    `<linearGradient id="__U__aE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#6a5a40" stop-opacity=".12"/></linearGradient>` +
    `<radialGradient id="__U__aP" r=".6"><stop offset="0" stop-color="var(--rsf-art)" stop-opacity=".32"/><stop offset="1" stop-color="var(--rsf-art)" stop-opacity="0"/></radialGradient>`;
  cells.forEach((f, i) => {
    const x = gx[i % 3], y = gy[i > 2 ? 1 : 0];
    body += `<rect class="rsf-soft" x="${x + 2}" y="${y}" width="${cw - 4}" height="${chh}" rx="10"/>` + f(x, y) +
      label(L[i], x + 15, y + 15, x + 15, y + 15, { noLead: true, r: 9.5 });
  });
  const ky = 284;
  body += `<rect class="rsf-enamel" x="24" y="${ky - 10}" width="12" height="10" rx="2"/><rect class="rsf-thin" x="24" y="${ky - 10}" width="12" height="10" rx="2"/>` + note(40, ky, "enamel") +
    `<rect class="rsf-dentin" x="98" y="${ky - 10}" width="12" height="10" rx="2"/><rect class="rsf-thin" x="98" y="${ky - 10}" width="12" height="10" rx="2"/>` + note(114, ky, "dentin") +
    `<rect class="rsf-pulp" x="170" y="${ky - 10}" width="12" height="10" rx="2"/><rect class="rsf-thin" x="170" y="${ky - 10}" width="12" height="10" rx="2"/>` + note(186, ky, "pulp") +
    `<rect class="rsf-cem" x="232" y="${ky - 10}" width="12" height="10" rx="2"/><rect class="rsf-thin" x="232" y="${ky - 10}" width="12" height="10" rx="2"/>` + note(248, ky, "cementum") +
    note(436, ky, "Sections, crown up", { anchor: "end" });
  return {
    id: "daAnomalies", lec: "da-anomalies",
    title: "Six teeth in section",
    caption: "Dental Anomalies: six teeth drawn in section, crown up, each with one shape or root anomaly the part teaches. Schematic, not to one scale.",
    svg: svg(440, 292, "Six schematic tooth sections, lettered A to F, each shaped differently, with enamel, dentin, pulp and cementum shaded.", body),
    key: [
      ["A", "Gemination: one bud tried to split; a notched crown over one root and one canal (the tooth count is normal)"],
      ["B", "Fusion: two buds joined through dentin; two canals (the count is one short)"],
      ["C", "Concrescence: two formed teeth joined by cementum only, usually maxillary molars"],
      ["D", "Taurodontism: a tall pulp chamber, the furcation moved apically and little constriction at the CEJ (\"bull tooth\")"],
      ["E", "Dilaceration: a sharp bend of the root, about 90° or more (trauma while the root formed)"],
      ["F", "Dens in dente (dens invaginatus): enamel folded into the tooth through the cingulum pit, most often a maxillary lateral"],
    ],
  };
}
