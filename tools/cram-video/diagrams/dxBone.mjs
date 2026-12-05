/* Bone remodeling and the bone drugs, for the MSK & GI chapter (MG-4): the MRONJ drugs.
   Schematic: a bone surface with an osteoblast on the left and an osteoclast on the right in the pit it digs. The
   osteoblast shows RANKL on its surface: one RANKL bound by RANK on a mononuclear osteoclast precursor (which goes on to
   fuse into the osteoclast), one held by OPG, the osteoblast's own decoy, and one by denosumab, an antibody that does what
   OPG does. The multinucleated osteoclast seals onto the bone and secretes acid through its ruffled border into Howship's
   lacuna. Bisphosphonate (blue diamonds) sits bound in the bone mineral, is freed where the osteoclast resorbs and is
   taken up by it, and the osteoclast dies. Molecules are drawn hugely out of scale and as plain symbols (RANKL as a
   lollipop, RANK and OPG as cups, the antibody as a Y).
   What the labels and key say follows the course notes (out/src/mg.md, MG-4): RANKL from osteoblasts on RANK, OPG the
   decoy, PTH acting through osteoblasts, the osteoclast's ruffled border, acid and cathepsin K, bisphosphonates binding
   bone and killing the osteoclast, denosumab the anti-RANKL antibody that wears off, teriparatide anabolic, MRONJ.
   Sources (checked 2026-12-02; drawn anew, nothing copied):
   - Boyce and Xing, "Functions of RANKL/RANK/OPG in bone modeling and remodeling", Arch Biochem Biophys 2008
     (PMC2528846), and reviews of denosumab (e.g. PMC3382669, PMC3010170), read in search excerpts: RANKL from osteoblast-lineage cells binds RANK
     on precursors, driving their fusion into multinucleated osteoclasts and their activity and survival; OPG is the
     decoy that binds RANKL; denosumab, a human monoclonal antibody to RANKL, blocks it the way OPG does. Settled the
     three binders on the osteoblast's RANKL and the precursor-to-osteoclast arrow.
   - Russell, "Bisphosphonates: the first 40 years", Bone 2011, and Russell et al. (PMC2667901), in excerpts: pyrophosphate analogs
     that bind hydroxyapatite, are taken up by resorbing osteoclasts and, for the nitrogen-containing ones, block farnesyl
     pyrophosphate synthase, so the osteoclast loses function and dies. Settled the drug in the mineral, in the pit and
     inside the osteoclast.
   - OpenStax Anatomy & Physiology 2e, 6.3 Bone Structure, and the Leeds and Digital Histology atlases (in excerpts): osteoclasts from
     the monocyte-macrophage line, multinucleated, with a ruffled border facing the bone and Howship's lacunae under them;
     osteoblasts cuboidal on the surface over a seam of osteoid; osteocytes in lacunae with canaliculi. Settled the cells'
     shapes and the bone's texture.                                                                                   */

const INK = "#3B2E3A";
const O = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
const HI = `fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"`;
const lab = (L, x1, y1, x2, y2) => `<g class="rsf-lab">` + (x2 === undefined ? "" :
  `<path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/>`) +
  `<circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;
const note = (x, y, t, a = "middle", cls = "") => `<text class="rsf-note${cls ? " " + cls : ""}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const r1 = (v) => Math.round(v * 10) / 10;

const C = { rankl: "#F59A1E", rank: "#E5484D", opg: "#3ECF7E", dmab: "#8A76D6", bp: "#3FA7E0", acid: "#FFF3C4",
  ob: "var(--rsf-a)", obShade: "#B8D6F2", oc: "#F7C3D2", ocShade: "#EBA0B8", pre: "var(--rsf-e)" };

/* ---- the bone ---- */
const S = 262;                                     // the bone surface
const PIT = [384, 526];                            // Howship's lacuna under the osteoclast
const pitY = (x) => { const t = (x - PIT[0]) / (PIT[1] - PIT[0]); return S + (38 + 12 * Math.abs(Math.sin(3 * Math.PI * t))) * Math.pow(Math.sin(Math.PI * t), 0.75); };
const pitPath = (() => { let d = ""; for (let x = PIT[0]; x <= PIT[1]; x += 3) d += ` L ${x} ${r1(pitY(x))}`; return d + ` L ${PIT[1]} ${S}`; })();
const BOT = 402;                                   // the slab's foot (the whole scene is drawn 18 units low, then moved up)
const BONE = `M 16 ${S} L ${PIT[0]} ${S}${pitPath} L 584 ${S} L 584 ${BOT - 18} C 584 ${BOT - 7} 578 ${BOT} 566 ${BOT} L 34 ${BOT} C 22 ${BOT} 16 ${BOT - 7} 16 ${BOT - 18} Z`;
const lamellae = [298, 320, 342, 364, 386].map((y, i) => {
  let d = `M 10 ${y}`; for (let x = 10; x < 590; x += 40) d += ` q 10 ${i % 2 ? 3 : -3} 20 0 t 20 0`;
  return `<path d="${d}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>`;
}).join("");
const osteocyte = (x, y) => `<g>${[[-17, -8], [17, -8], [-15, 9], [16, 9], [0, -13], [2, 13]].map(([dx, dy]) => `<path d="M ${x} ${y} L ${x + dx} ${y + dy}" stroke="var(--rsf-bone-line)" stroke-width="1.8" stroke-linecap="round"/>`).join("")}` +
  `<ellipse cx="${x}" cy="${y}" rx="12" ry="6.5" fill="var(--rsf-bone-lo)" stroke="${INK}" stroke-width="1.8"/><ellipse cx="${x}" cy="${y}" rx="5.5" ry="3.2" fill="#8E6A84"/></g>`;
const diamond = (x, y, s = 1) => `<path d="M ${r1(x)} ${r1(y - 8 * s)} L ${r1(x + 7 * s)} ${r1(y)} L ${r1(x)} ${r1(y + 8 * s)} L ${r1(x - 7 * s)} ${r1(y)} Z" fill="${C.bp}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
const bone = `
  <path d="${BONE}" fill="var(--rsf-bone)"/>
  <g clip-path="url(#__U__bone)">${lamellae}
    ${osteocyte(110, 340)}${osteocyte(250, 326)}${osteocyte(340, 360)}${osteocyte(462, 356)}${osteocyte(552, 326)}${osteocyte(196, 378)}${osteocyte(40, 372)}
  </g>
  <path d="${BONE}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M 68 ${S} L 202 ${S} L 202 ${S + 8} C 160 ${S + 10} 110 ${S + 10} 68 ${S + 8} Z" fill="#F2C9C0" stroke="var(--rsf-bone-line)" stroke-width="1.4"/>
  <path d="M 16 ${S} L ${PIT[0]} ${S}${pitPath} L 584 ${S}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  ${[34, 226, 276, 330, 556].map((x) => diamond(x, S + 11, .9)).join("")}
  ${[398, 414, 494, 512].map((x) => diamond(x, pitY(x) + 12, .9)).join("")}`;

/* ---- the osteoblast, with RANKL on its top ---- */
const OB = `M 82 ${S} C 70 ${S} 64 ${S - 8} 64 ${S - 18} L 66 186 C 66 176 72 170 84 170 L 186 170 C 198 170 204 176 204 188 L 206 ${S - 18} C 206 ${S - 8} 200 ${S} 188 ${S} Z`;
const osteoblast = `
  <path d="${OB}" fill="${C.ob}" stroke-width="3" ${O}/>
  <path d="M 200 196 L 202 ${S - 18} C 202 ${S - 10} 198 ${S - 4} 188 ${S - 4} L 150 ${S - 4} C 172 ${S - 10} 192 ${S - 36} 200 196 Z" fill="${C.obShade}" opacity=".8"/>
  <path d="M 74 196 C 74 184 78 178 88 176" ${HI}/>
  <ellipse cx="136" cy="200" rx="27" ry="18" fill="#8FB7E3" stroke="${INK}" stroke-width="2.2"/>
  <circle cx="143" cy="196" r="5.5" fill="#5B86C4"/>
  <path d="M 84 232 C 100 228 114 236 130 232 M 144 234 C 160 230 172 238 188 234 M 96 246 C 112 242 124 250 140 246" fill="none" stroke="#5B86C4" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`;

/* RANKL: a stalk from the membrane and a trimer head */
const HR = 10;
const rankl = (x, y, ang) => {
  const a = ang * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
  const sx = x + ux * 18, sy = y + uy * 18, hx = sx + ux * HR, hy = sy + uy * HR;
  return { svg: `<path d="M ${x} ${y} L ${r1(sx)} ${r1(sy)}" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>` +
    `<circle cx="${r1(hx)}" cy="${r1(hy)}" r="${HR}" fill="${C.rankl}" stroke="${INK}" stroke-width="2.2"/>`, head: [hx, hy], u: [ux, uy] };
};
/* a cup that holds a RANKL head and opens back toward it: RANK (on a cell, with a stalk) or OPG (free, a short tail) */
const cup = (h, col, stalk) => {
  const [hx, hy] = h.head, a = Math.atan2(h.u[1], h.u[0]) * 180 / Math.PI;
  return `<g transform="translate(${r1(hx)} ${r1(hy)}) rotate(${r1(a)})">` +
    `<path d="M 19 0 L ${19 + stalk} 0" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>` +
    `<path d="M -7 -19 C 9 -19 19 -10 19 0 C 19 10 9 19 -7 19 L -7 12.5 C 4 12.5 12 7 12 0 C 12 -7 4 -12.5 -7 -12.5 Z" fill="${col}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>`;
};
/* denosumab: a Y whose two arms hold the head, its stem pointing away */
const yab = (h) => {
  const [hx, hy] = h.head, a = Math.atan2(h.u[1], h.u[0]) * 180 / Math.PI;
  const arm = "M 4 -15 L 22 -5 M 4 15 L 22 5 M 22 0 L 46 0";
  return `<g transform="translate(${r1(hx)} ${r1(hy)}) rotate(${r1(a)})">` +
    `<path d="${arm}" stroke="${INK}" stroke-width="11" stroke-linecap="round" fill="none"/>` +
    `<path d="${arm}" stroke="${C.dmab}" stroke-width="6.5" stroke-linecap="round" fill="none"/>` +
    `<path d="M 26 -2.5 L 40 -2.5" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/></g>`;
};

const R1 = rankl(96, 170, -90), R2 = rankl(150, 170, -90), R3 = rankl(198, 178, -45);
/* the precursor: a round mononuclear cell up and to the right, on the end of R3's RANK */
const PR = 46, PSTALK = 16;
const PX = R3.head[0] + R3.u[0] * (19 + PSTALK + PR), PY = R3.head[1] + R3.u[1] * (19 + PSTALK + PR);
const precursor = `
  <circle cx="${r1(PX)}" cy="${r1(PY)}" r="${PR}" fill="${C.pre}" stroke-width="3" ${O}/>
  <path d="M ${r1(PX - 32)} ${r1(PY - 16)} C ${r1(PX - 24)} ${r1(PY - 32)} ${r1(PX - 10)} ${r1(PY - 39)} ${r1(PX + 6)} ${r1(PY - 39)}" ${HI}/>
  <path d="M ${r1(PX - 18)} ${r1(PY - 6)} C ${r1(PX - 18)} ${r1(PY - 24)} ${r1(PX + 12)} ${r1(PY - 26)} ${r1(PX + 18)} ${r1(PY - 8)} C ${r1(PX + 22)} ${r1(PY + 8)} ${r1(PX + 8)} ${r1(PY + 22)} ${r1(PX - 4)} ${r1(PY + 12)} C ${r1(PX - 10)} ${r1(PY + 6)} ${r1(PX - 4)} ${r1(PY)} ${r1(PX - 18)} ${r1(PY - 6)} Z" fill="#A58AD6" stroke="${INK}" stroke-width="2.2"/>`;

const molecules = `
  ${R1.svg}${R2.svg}${R3.svg}
  ${yab(R1)}
  ${cup(R2, C.opg, 12)}
  ${cup(R3, C.rank, PSTALK)}`;

/* ---- the osteoclast, sealed onto the bone over its pit, the ruffled border secreting acid ---- */
const RB = (x) => { const t = (x - PIT[0]) / (PIT[1] - PIT[0]); return S + 2 + 16 * Math.sin(Math.PI * t); };
const ruffle = (() => {
  let d = ` L ${PIT[1] + 4} ${S}`;
  for (let x = PIT[1] - 2; x > PIT[0] + 6; x -= 9) d += ` Q ${r1(x - 4.5)} ${r1(RB(x - 4.5) + 9)} ${r1(x - 9)} ${r1(RB(x - 9))}`;
  return d + ` L ${PIT[0] - 4} ${S}`;
})();
const OC = `M ${PIT[0] - 18} ${S} C 340 242 334 186 360 156 C 388 126 488 118 520 138 C 550 158 552 218 542 ${S - 10} C 540 ${S - 4} 536 ${S} ${PIT[1] + 14} ${S}`;
const acidFill = (() => { let d = `M ${PIT[0]} ${S}`; for (let x = PIT[0]; x <= PIT[1]; x += 3) d += ` L ${x} ${r1(pitY(x))}`; for (let x = PIT[1]; x >= PIT[0]; x -= 3) d += ` L ${x} ${r1(RB(x))}`; return d + " Z"; })();
const osteoclast = `
  <path d="${acidFill}" fill="${C.acid}"/>
  <path d="${OC}${ruffle} Z" fill="${C.oc}" stroke-width="3" ${O}/>
  <path d="M 534 180 C 544 210 542 238 534 ${S - 6} L 508 ${S - 2} C 526 238 536 210 534 180 Z" fill="${C.ocShade}" opacity=".6"/>
  <path d="M 356 206 C 358 182 372 162 398 148" ${HI}/>
  ${[[396, 196, -24], [434, 170, 4], [480, 166, 14], [510, 202, 46], [452, 210, -6]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="11" transform="rotate(${a} ${x} ${y})" fill="#C9A0D8" stroke="${INK}" stroke-width="2"/>`).join("")}
  ${diamond(474, 238, .85)}${diamond(420, 232, .85)}
  <path d="M 474 ${S + 24} C 474 262 474 256 474 250" fill="none" stroke="${C.bp}" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="3 4"/>
  ${note(452, S + 45, "H⁺")}`;

const fuse = `<path d="M ${r1(PX + PR - 2)} ${r1(PY - 16)} C ${r1(PX + PR + 22)} ${r1(PY - 30)} 352 96 368 116" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" marker-end="url(#__U__k)"/>`;

const labels = [
  lab("A", 36, 214, 66, 214),
  lab("B", 202, 80, R3.head[0] + R3.u[0] * 12, R3.head[1] + R3.u[1] * 12),
  lab("C", 146, 62, R2.head[0], R2.head[1] - 28),
  lab("D", 452, 70, 452, 122),
  lab("E", 566, 210, 556, S + 3),
  lab("F", 58, 64, R1.head[0], R1.head[1] - 40)
].join("");

const mk = (id, col, s = 3.4) => `<marker id="__U__${id}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="${s}" markerHeight="${s}" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="${col}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/></marker>`;

export default {
  id: "dxBone",
  title: "RANKL, OPG and the bone drugs",
  key: [
    ["A", "Osteoblast: makes RANKL; PTH acts here. Teriparatide: anabolic, no MRONJ"],
    ["B", "RANK: on the precursor; RANKL binding makes an osteoclast"],
    ["C", "OPG: the osteoblast's decoy, soaking up RANKL"],
    ["D", "Osteoclast: ruffled border; acid and cathepsin K dig Howship's lacuna"],
    ["E", "Bisphosphonate: years in bone; blocks FPP synthase, osteoclast dies. Upright 30 min"],
    ["F", "Denosumab: antibody to RANKL, also MRONJ; wears off: rebound loss on stopping"]
  ],
  svg: `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="Bone remodeling: an osteoblast's RANKL binds RANK on an osteoclast precursor, which fuses into a multinucleated osteoclast that resorbs a pit in the bone; OPG and the antibody denosumab hold RANKL; bisphosphonate in the bone is taken up by the osteoclast.">
  <defs>${mk("k", INK, 3.6)}<clipPath id="__U__bone"><path d="${BONE}"/></clipPath></defs>
  <g transform="translate(0 -18)">
  ${bone}
  ${osteoblast}
  ${osteoclast}
  ${fuse}
  ${precursor}
  ${molecules}
  ${labels}
  </g>
</svg>`
};
