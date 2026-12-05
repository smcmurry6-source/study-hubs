/* The gastric parietal cell, for the MSK & GI chapter (MG-1): Acid Gets Higher.
   Schematic: one parietal cell with the blood on the left (its basolateral side) and the gastric lumen on the right (its
   apical side). The three stimulants reach their receptors on the basolateral membrane: acetylcholine from a vagal
   nerve ending on M3, gastrin from the blood on CCK-B, histamine from a neighboring ECL cell on H2 (gastrin also drives
   the ECL cell). Inside, Ca2+ and cAMP turn on the H+/K+ ATPase on the membrane of the intracellular canaliculus, which
   opens to the lumen: H+ out, K+ in. Intrinsic factor leaves the apical side and binds B12. A PPI sits on the pump from
   the canaliculus side; an H2 blocker on the H2 receptor. Pink cytoplasm (the cell is eosinophilic), many mitochondria.
   Shapes and sizes are schematic.
   What the labels and key say follows the course notes (out/src/mg.md, MG-1 topic 4 and MG-3 topic 3): ACh M3, gastrin
   CCK-B, histamine H2 (potentiates the other two), the H+/K+ ATPase, intrinsic factor for B12, PPIs block the pump,
   H2 blockers the H2 receptor.
   Sources (checked 2026-12-02; drawn anew, nothing copied):
   - Engevik, Kaji and Goldenring, "The Physiology of the Gastric Parietal Cell", Physiol Rev 2020 (PMC7327232, read): the
     H+,K+-ATPase moves from tubulovesicles to the apical secretory canaliculus, which ramifies inside the cell and opens to
     the lumen; K+ leaves through luminal channels; CCK2 (CCK-B) receptors on the basolateral membrane; Gs-coupled H2
     receptors; histamine from ECL cells, through which much of gastrin's effect runs; many mitochondria. Settled the
     canaliculus, the pump's place, the receptors' side and the ECL cell beside the parietal cell.
   - StatPearls on the parietal cell and gastric acid (statpearls.com 36732; read in search excerpts): the pump moved
     to the canaliculi of the luminal membrane on stimulation, one H+ out for each K+ in, Cl- following; a HCO3- out
     across the basolateral membrane for each H+ (not drawn: the lecture's key doesn't name it).
   - Standard pharmacology (the notes' own drug table): PPIs, weak-base prodrugs activated in the acid canaliculus,
     irreversibly block the pump; H2 blockers block histamine at the parietal H2 receptor. Settled where the two pills
     sit.                                                                                                              */

const INK = "#3B2E3A";
const O = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
const HI = `fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"`;
const lab = (L, x1, y1, x2, y2) => `<g class="rsf-lab">` + (x2 === undefined ? "" :
  `<path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/>`) +
  `<circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;
const note = (x, y, t, a = "middle", cls = "") => `<text class="rsf-note${cls ? " " + cls : ""}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const r1 = (v) => Math.round(v * 10) / 10;

const C = { ach: "#3ECF7E", gas: "#F59A1E", his: "#3FA7E0", pump: "#8A76D6", red: "#E5484D", lumen: "var(--rsf-a)", cyto: "var(--rsf-d)", if: "#3ECF7E" };

/* ---- the blood: a capillary on the left ---- */
const cap = `
  <rect x="22" y="48" width="36" height="326" rx="18" fill="var(--rsf-art-cut)" stroke-width="3" ${O}/>
  <path d="M 30 70 L 30 140" ${HI}/>
  ${[80, 128, 176, 226, 276, 330].map((y, i) => `<ellipse cx="${i % 2 ? 44 : 37}" cy="${y}" rx="10" ry="15" fill="${C.red}" stroke="${INK}" stroke-width="1.8"/><ellipse cx="${i % 2 ? 44 : 37}" cy="${y}" rx="4" ry="7" fill="#F28A8E"/>`).join("")}`;

/* ---- the parietal cell ---- */
const CELL = "M 176 36 C 268 26 384 30 448 40 C 472 44 482 58 482 82 L 482 326 C 482 352 470 366 446 370 C 360 380 260 378 176 372 C 156 370 146 358 144 338 " +
  "C 138 270 138 140 144 72 C 146 50 156 38 176 36 Z";
/* the canaliculus: a channel from the apical membrane deep into the cell, with a side branch up and one down */
const CAN = "M 483 176 C 452 176 432 178 414 180 C 408 166 400 150 390 140 C 384 134 376 138 380 146 C 388 158 394 170 398 182 C 384 186 372 188 362 188 " +
  "C 352 188 348 194 348 200 C 348 206 352 212 362 212 C 372 212 384 214 398 218 C 394 232 388 246 380 256 C 376 264 384 268 390 262 C 400 252 408 236 414 220 " +
  "C 432 222 452 224 483 224";
const villi = (() => {
  let s = "";
  for (let y = 54; y <= 352; y += 12) { if (y > 166 && y < 230) continue; s += `<path d="M 482 ${y} C 494 ${y - 1} 495 ${y + 7} 482 ${y + 7}" fill="var(--rsf-d)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`; }
  return s;
})();
const mito = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="16" ry="7.5" fill="#FFC98F" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M ${x - 9} ${y - 2.5} L ${x - 5.5} ${y + 2.5} L ${x - 2} ${y - 2.5} L ${x + 1.5} ${y + 2.5} L ${x + 5} ${y - 2.5} L ${x + 8.5} ${y + 2.5}" fill="none" stroke="#C9822F" stroke-width="1.5" stroke-linejoin="round"/></g>`;
const pumpIcon = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` +
  `<rect x="-6" y="-9" width="12" height="18" rx="5.5" fill="${C.pump}" stroke="${INK}" stroke-width="2"/></g>`;

/* a receptor in the basolateral membrane: a block with a pocket open to the blood */
const rec = (y, col) => `<path d="M 134 ${y - 17} L 154 ${y - 17} C 158 ${y - 17} 160 ${y - 15} 160 ${y - 11} L 160 ${y + 11} C 160 ${y + 15} 158 ${y + 17} 154 ${y + 17} L 134 ${y + 17} L 134 ${y + 8} C 141 ${y + 8} 144 ${y + 4} 144 ${y} C 144 ${y - 4} 141 ${y - 8} 134 ${y - 8} Z" fill="${col}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
const dot = (x, y, col, r = 5.5) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${col}" stroke="${INK}" stroke-width="1.6"/>`;

const RA = 104, RB = 200, RC = 300;          // the three receptors' heights
const cell = `
  <path d="${CELL}" fill="${C.cyto}" stroke-width="3.2" ${O}/>
  ${villi}
  <path d="M 446 366 C 468 360 478 348 480 326 L 480 250 C 476 300 466 340 446 366 Z" fill="#E9A9C0" opacity=".55"/>
  <path d="M 172 50 C 230 42 300 40 352 42" ${HI}/>
  ${mito(236, 58, -10)}${mito(330, 62, 8)}${mito(296, 108, 18)}${mito(402, 300, 12)}${mito(346, 350, -8)}${mito(440, 266, 52)}${mito(330, 270, -30)}${mito(392, 110, -24)}${mito(440, 330, -14)}
  <ellipse cx="262" cy="324" rx="40" ry="32" fill="#C9B8E8" stroke="${INK}" stroke-width="2.6"/>
  <ellipse cx="270" cy="318" rx="10" ry="8" fill="#8A76D6" opacity=".7"/>
  <path d="M 236 306 C 242 298 252 294 262 294" ${HI}/>
  <path d="${CAN} Z" fill="${C.lumen}"/><rect x="476" y="177.5" width="14" height="45" fill="${C.lumen}"/><path d="${CAN}" fill="none" stroke-width="2.6" ${O}/>
  ${pumpIcon(364, 188, 0)}${pumpIcon(364, 212, 0)}${pumpIcon(348, 200, 90)}${pumpIcon(440, 177, 90)}${pumpIcon(440, 223, 90)}${pumpIcon(404, 152, 58)}${pumpIcon(404, 248, -58)}
  ${rec(RA, C.ach)}${rec(RB, C.gas)}${rec(RC, C.his)}`;

/* inside: each receptor's signal runs to the pumps of the canaliculus */
const sig = `
  <path d="M 166 ${RA + 4} C 236 ${RA + 10} 292 ${RA + 50} 330 ${RA + 82}" fill="none" stroke="#2BA866" stroke-width="4" stroke-linecap="round" marker-end="url(#__U__g)"/>
  <path d="M 166 ${RB} L 326 ${RB}" fill="none" stroke="#D97F0E" stroke-width="4" stroke-linecap="round" marker-end="url(#__U__o)"/>
  <path d="M 166 ${RC - 4} C 236 ${RC - 12} 292 ${RC - 54} 330 ${RC - 84}" fill="none" stroke="#2B8BC6" stroke-width="4" stroke-linecap="round" marker-end="url(#__U__b)"/>
  ${note(252, 178, "Ca²⁺", "middle", "mute")}${note(252, 240, "cAMP", "middle", "mute")}`;

/* ---- outside the cell, on the blood side: a vagal ending, gastrin from the blood, an ECL cell ---- */
const blood = `
  <path d="M 92 18 C 90 50 96 74 112 92" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <path d="M 92 18 C 90 50 96 74 112 92" fill="none" stroke="var(--rsf-nerve)" stroke-width="5.5" stroke-linecap="round"/>
  <ellipse cx="116" cy="96" rx="11" ry="9" fill="var(--rsf-nerve)" stroke="${INK}" stroke-width="2.4"/>
  ${dot(138, RA, C.ach)}${dot(127, RA + 13, C.ach, 4.5)}${dot(124, RA - 14, C.ach, 4.5)}
  ${dot(138, RB, C.gas)}${dot(80, RB - 4, C.gas, 4.5)}${dot(100, RB + 6, C.gas, 4.5)}${dot(118, RB - 8, C.gas, 4.5)}
  <path d="M 84 ${RB + 14} C 80 ${RB + 40} 82 ${RB + 62} 88 ${RB + 82}" fill="none" stroke="#D97F0E" stroke-width="2.6" stroke-dasharray="5 5" stroke-linecap="round" marker-end="url(#__U__o2)"/>
  <ellipse cx="94" cy="334" rx="30" ry="26" fill="var(--rsf-e)" stroke="${INK}" stroke-width="2.6"/>
  <circle cx="92" cy="338" r="8" fill="#B9A2EC" stroke="${INK}" stroke-width="1.6"/>
  ${[[78, 324], [106, 324], [80, 346], [108, 348], [94, 318]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${C.his}"/>`).join("")}
  ${dot(138, RC, C.his)}${dot(124, RC + 16, C.his, 4.5)}${dot(114, RC + 2, C.his, 4.5)}`;

/* the H2 blocker on the H2 receptor */
const pill = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})"><rect x="${x - 18}" y="${y - 8}" width="36" height="16" rx="8" fill="var(--rsf-paper)" stroke="${INK}" stroke-width="2.4"/>` +
  `<path d="M ${x} ${y - 8} L ${x + 10} ${y - 8} C ${x + 14.5} ${y - 8} ${x + 18} ${y - 4.5} ${x + 18} ${y} C ${x + 18} ${y + 4.5} ${x + 14.5} ${y + 8} ${x + 10} ${y + 8} L ${x} ${y + 8} Z" fill="#E5484D" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>`;
const drugs = `
  ${pill(104, RC - 36, 30)}
  <path d="M 122 ${RC - 24} L 129 ${RC - 18}" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`;

/* ---- the lumen: acid and intrinsic factor out, the labeled pump on the apical membrane with a PPI on it ---- */
const PY = 96;
const lumenBack = `<rect x="470" y="44" width="114" height="330" rx="18" fill="${C.lumen}"/>`;
const lumen = `
  <g transform="translate(482 ${PY})">
    <rect x="-13" y="-20" width="26" height="40" rx="11" fill="${C.pump}" stroke="${INK}" stroke-width="2.8"/>
    <path d="M -4 -11 L -4 11 M 4 -11 L 4 11" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
  </g>
  <path d="M 498 ${PY - 9} L 520 ${PY - 9}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" marker-end="url(#__U__k)"/>
  <path d="M 522 ${PY + 9} L 500 ${PY + 9}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" marker-end="url(#__U__k)"/>
  ${note(546, PY - 3, "H⁺")}${note(546, PY + 19, "K⁺")}
  ${pill(518, PY + 40, 222)}
  <path d="M 507 ${PY + 21} L 497.5 ${PY + 31}" stroke="${C.red}" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M 494 200 L 520 200" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" marker-end="url(#__U__k)"/>
  ${note(552, 207, "HCl")}
  ${[[512, 286, -20], [540, 304, 30], [516, 330, 10]].map(([x, y, a], i) => `<g transform="rotate(${a} ${x} ${y})"><path d="M ${x - 11} ${y} C ${x - 11} ${y - 10} ${x + 8} ${y - 12} ${x + 11} ${y - 4} L ${x + 3} ${y} L ${x + 11} ${y + 4} C ${x + 8} ${y + 12} ${x - 11} ${y + 10} ${x - 11} ${y} Z" fill="${C.if}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` + (i === 1 ? `<circle cx="${x + 8}" cy="${y}" r="4.5" fill="#E5484D" stroke="${INK}" stroke-width="1.6"/>` : "") + `</g>`).join("")}`;

const words = `${note(40, 36, "Blood")}${note(537, 34, "Lumen")}`;

const labels = [
  lab("A", 200, 76, 140, RA - 6),
  lab("B", 200, 150, 152, RB - 14),
  lab("C", 196, 342, 152, RC + 14),
  lab("D", 430, 54, 472, PY - 14),
  lab("E", 552, 352, 528, 334)
].join("");

const mk = (id, col, s = 3.4) => `<marker id="__U__${id}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="${s}" markerHeight="${s}" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="${col}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/></marker>`;

export default {
  id: "dxParietal",
  title: "The parietal cell: Acid Gets Higher",
  key: [
    ["A", "M3: acetylcholine from the vagus (Ca²⁺); the cephalic phase is vagal"],
    ["B", "CCK-B: gastrin from antral G cells, through the blood (Ca²⁺)"],
    ["C", "H2: histamine from ECL cells (cAMP); boosts the other two. H2 blockers"],
    ["D", "H⁺/K⁺ ATPase: the pump, H⁺ out for K⁺; PPIs block it, whatever the stimulus"],
    ["E", "Intrinsic factor: from the same cell; needed for B12 in the terminal ileum"]
  ],
  svg: `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="A gastric parietal cell between the blood and the stomach lumen: acetylcholine, gastrin and histamine bind M3, CCK-B and H2 receptors on the blood side and turn on the proton pumps of the canaliculus; the pump sends H+ out for K+; intrinsic factor leaves for the lumen and binds B12; a PPI blocks the pump and an H2 blocker the H2 receptor.">
  <defs>${mk("g", "#2BA866")}${mk("o", "#D97F0E")}${mk("o2", "#D97F0E", 4)}${mk("b", "#2B8BC6")}${mk("k", INK, 3.4)}</defs>
  ${lumenBack}
  ${cap}
  ${cell}
  ${lumen}
  ${sig}
  ${blood}
  ${drugs}
  ${words}
  ${labels}
</svg>`
};
