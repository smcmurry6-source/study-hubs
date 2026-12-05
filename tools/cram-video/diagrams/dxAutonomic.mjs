/* The autonomic wiring, as four chains from the CNS to a target: parasympathetic, sympathetic, the adrenal medulla, and
   the sweat glands. Schematic: one neuron of each kind, lengths drawn relative (long versus short), one example target
   per chain (a salivary gland, an arteriole, the adrenal gland, a sweat gland in the skin).
   Line color is the transmitter the neuron releases: blue acetylcholine, orange norepinephrine, red epinephrine in blood.
   Sources, and what each settled:
   - OpenStax Anatomy & Physiology 2e, 15.1 "Divisions of the autonomic nervous system": sympathetic preganglionic cells
     in the thoracic and upper lumbar lateral horn, short preganglionic fibers to the paravertebral chain, long
     postganglionic fibers; parasympathetic from brainstem nuclei and the sacral cord, long preganglionic fibers to
     terminal (intramural) ganglia near or in the organ, short postganglionic fibers; preganglionic fibers that pass the
     chain to the adrenal medulla without synapsing, whose chromaffin cells release epinephrine and norepinephrine into
     the blood; ACh on nicotinic receptors at every ganglion, ACh on muscarinic at parasympathetic targets, NE on alpha
     and beta at sympathetic targets, and the sympathetic fibers to sweat glands that release ACh onto muscarinic.
   What is labeled follows the course notes (out/src/f2.md F2-6 and ns.md NS-4): "Every ganglion: ACh on nicotinic";
   parasympathetic targets ACh on muscarinic; sympathetic targets NE on alpha and beta; sweat glands sympathetic but
   ACh on M3; T1-L2 with short pre- and long postganglionic fibers; the adrenal medulla, reached by preganglionic fibers
   directly, releasing mostly epinephrine. The example targets are drawn to make the chains concrete; resting vascular
   tone through alpha-1 and salivary M3 receptors are both in F2's notes. */

const INK = "#3B2E3A";
const ACH = "#3FA7E0", ACH_D = "#1C6FA3", ACH_L = "#D7EEFB";   // acetylcholine
const NE = "#F59A1E", NE_D = "#B9650A", NE_L = "#FFE3BF";       // norepinephrine
const EPI = "#E5484D", EPI_D = "#A3242A";                         // epinephrine, blood
const GANG = "#FFF0B3", GANG_D = "#E9CF6A";                       // ganglia
const CNS = "#ECE3FB", CNS_D = "#D3C3F2";

const Y1 = 80, Y2 = 170, Y3 = 258, Y4 = 344;   // rows: parasympathetic, sympathetic, adrenal, sweat
const XS = 44;                                  // cell bodies in the CNS
const XC = 168;                                 // the sympathetic chain
const XP = 384;                                 // the parasympathetic ganglion, near the organ
const XT = 452;                                 // where the targets start

const lab = (L, x1, y1, x2, y2) => x2 === undefined
  ? `<g class="rsf-lab"><circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`
  : `<g class="rsf-lab"><path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/><circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;

/* an axon: an inked tube in its transmitter's color, ending in a bouton */
const axon = (d, col, end) => `<path d="${d}" stroke="${INK}" stroke-width="8.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" stroke="${col}" stroke-width="4.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  (end ? `<circle cx="${end[0]}" cy="${end[1]}" r="6.5" fill="${col}" stroke="${INK}" stroke-width="2.2"/>` : "");
const soma = (x, y, light) => `<circle cx="${x}" cy="${y}" r="9.5" fill="${light}" stroke="${INK}" stroke-width="2.6"/><circle cx="${x - 2.5}" cy="${y - 2.5}" r="3" fill="${INK}" opacity=".55"/>`;
const badge = (x, y, txt, fill, w = 26) => `<rect x="${x - w / 2}" y="${y - 12}" width="${w}" height="24" rx="8" fill="${fill}" stroke="${INK}" stroke-width="2.2"/>` +
  `<text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="900" fill="${INK}">${txt}</text>`;
const tag = (x, y, txt, col) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="17" font-weight="900" fill="${col}">${txt}</text>`;
const ganglion = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${GANG}" stroke="${INK}" stroke-width="3"/>` +
  `<path d="M${x + rx * 0.35} ${y + ry * 0.82} Q${x + rx * 0.95} ${y + ry * 0.45} ${x + rx * 0.9} ${y - ry * 0.1}" stroke="${GANG_D}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
  `<path d="M${x - rx * 0.55} ${y - ry * 0.55} Q${x - rx * 0.2} ${y - ry * 0.85} ${x + rx * 0.15} ${y - ry * 0.8}" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>`;

/* the CNS: brainstem above, cord below */
const cns = `<path d="M24 74 Q14 46 26 28 Q44 12 62 28 Q74 46 64 74 Q58 84 58 96 L58 372 Q58 388 44 388 Q30 388 30 372 L30 96 Q30 84 24 74 Z" fill="${CNS}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M52 100 L52 372" stroke="${CNS_D}" stroke-width="5" stroke-linecap="round"/>` +
  `<path d="M28 40 Q34 28 46 25" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>`;

/* the sympathetic chain: a cord of ganglia beside the spine */
const chain = `<path d="M${XC} 128 L${XC} 382" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M${XC} 128 L${XC} 382" stroke="${GANG}" stroke-width="4" stroke-linecap="round"/>` +
  ganglion(XC, 128, 10, 12) + ganglion(XC, 214, 11, 14);

/* targets */
const salivary = (() => {
  const ac = [[478, 66, 13], [500, 58, 13], [522, 70, 13], [486, 92, 13], [510, 96, 13], [532, 92, 11]];
  let s = `<path d="M${XT + 2} ${Y1} Q470 ${Y1} 480 ${Y1 - 2} M480 ${Y1 - 2} Q492 ${Y1 - 4} 498 ${Y1 - 10} M480 ${Y1 - 2} Q494 ${Y1 + 4} 504 ${Y1 + 8}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  s += ac.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F7C6D0" stroke="${INK}" stroke-width="2.6"/>`).join("");
  s += ac.map(([x, y, r]) => `<path d="M${x + r * 0.15} ${y + r * 0.92} Q${x + r * 0.95} ${y + r * 0.6} ${x + r * 0.9} ${y - r * 0.05}" stroke="#E79AAE" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${x - r * 0.6} ${y - r * 0.35} Q${x - r * 0.35} ${y - r * 0.7} ${x} ${y - r * 0.72}" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>`).join("");
  return s;
})();
const arteriole = (y) => `<path d="M${XT + 10} ${y - 15} L530 ${y - 15} L530 ${y + 15} L${XT + 10} ${y + 15} Z" fill="${EPI}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>` +
  `<path d="M${XT + 18} ${y + 9} L524 ${y + 9}" stroke="${EPI_D}" stroke-width="4" stroke-linecap="round"/>` +
  `<path d="M${XT + 18} ${y - 9} L500 ${y - 9}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>` +
  `<ellipse cx="530" cy="${y}" rx="8" ry="15" fill="#F2A2A5" stroke="${INK}" stroke-width="2.6"/><ellipse cx="531" cy="${y}" rx="3.6" ry="8" fill="#7C1015"/>` +
  [0, 1, 2].map((k) => `<path d="M${XT + 30 + k * 20} ${y - 15} Q${XT + 36 + k * 20} ${y} ${XT + 30 + k * 20} ${y + 15}" stroke="#B93036" stroke-width="1.8" fill="none" opacity=".8"/>`).join("");
const adrenal = (x, y) => `<path d="M${x - 44} ${y + 26} Q${x - 46} ${y + 6} ${x - 28} ${y - 14} Q${x - 10} ${y - 34} ${x + 2} ${y - 32} Q${x + 16} ${y - 28} ${x + 32} ${y - 4} Q${x + 46} ${y + 14} ${x + 44} ${y + 26} Q${x} ${y + 34} ${x - 44} ${y + 26} Z" fill="#F1D48A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M${x + 22} ${y + 27} Q${x + 40} ${y + 22} ${x + 38} ${y + 12}" stroke="#D7B25A" stroke-width="4" fill="none" stroke-linecap="round"/>` +
  `<path d="M${x - 24} ${y + 18} Q${x - 24} ${y + 2} ${x - 12} ${y - 10} Q${x} ${y - 20} ${x + 8} ${y - 16} Q${x + 20} ${y - 6} ${x + 26} ${y + 8} Q${x + 28} ${y + 18} ${x + 24} ${y + 20} Q${x} ${y + 24} ${x - 24} ${y + 18} Z" fill="#C9774F" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` +
  `<path d="M${x - 30} ${y - 4} Q${x - 22} ${y - 18} ${x - 10} ${y - 26}" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>`;
const sweat = (y) => {
  const t = y - 30, b = y + 34;
  let s = `<rect x="${XT + 8}" y="${t}" width="80" height="${b - t}" rx="10" fill="#FBEBDF" stroke="${INK}" stroke-width="2.8"/>`;
  s += `<path d="M${XT + 8} ${t + 14} L${XT + 88} ${t + 14}" stroke="${INK}" stroke-width="2.2"/>`;
  s += `<path d="M${XT + 10} ${t + 2} L${XT + 86} ${t + 2} L${XT + 86} ${t + 13} L${XT + 10} ${t + 13} Z" fill="#E9B79A" opacity=".9"/>`;
  // the duct up to a pore, and the coil at the bottom
  const cx = XT + 52, cy = b - 14;
  s += `<path d="M${cx} ${t + 4} Q${cx - 5} ${t + 20} ${cx + 2} ${t + 30} Q${cx + 7} ${t + 38} ${cx} ${cy - 10}" stroke="${INK}" stroke-width="7.5" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M${cx} ${t + 4} Q${cx - 5} ${t + 20} ${cx + 2} ${t + 30} Q${cx + 7} ${t + 38} ${cx} ${cy - 10}" stroke="#9FD3F2" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  const coil = `M${cx} ${cy - 10} C${cx + 18} ${cy - 12} ${cx + 20} ${cy + 10} ${cx + 1} ${cy + 10} C${cx - 17} ${cy + 10} ${cx - 18} ${cy - 7} ${cx - 3} ${cy - 7} C${cx + 9} ${cy - 7} ${cx + 10} ${cy + 4} ${cx} ${cy + 4}`;
  s += `<path d="${coil}" stroke="${INK}" stroke-width="7.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${coil}" stroke="#9FD3F2" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return s;
};

/* the chains */
const para = soma(XS, Y1, ACH_L) +
  axon(`M${XS + 9} ${Y1} L${XP - 22} ${Y1}`, ACH, [XP - 22, Y1]) +
  ganglion(XP, Y1, 24, 20) + soma(XP + 3, Y1, ACH_L) +
  axon(`M${XP + 12} ${Y1} L${XT - 6} ${Y1}`, ACH, [XT - 6, Y1]) +
  salivary + badge(XT - 14, Y1 + 28, "M", ACH_L) + badge(XP - 30, Y1 + 28, "N", GANG) +
  tag(270, Y1 - 12, "ACh", ACH_D) + tag(XT - 22, Y1 - 12, "ACh", ACH_D);

const symp = soma(XS, Y2, ACH_L) + axon(`M${XS + 9} ${Y2} L${XC - 14} ${Y2}`, ACH, [XC - 14, Y2]) +
  ganglion(XC, Y2, 19, 23) + soma(XC + 3, Y2, NE_L) +
  axon(`M${XC + 12} ${Y2} L${XT + 2} ${Y2}`, NE, [XT + 2, Y2]) +
  arteriole(Y2) + badge(XT - 18, Y2 + 28, "α β", NE_L, 44) + badge(XC + 32, Y2 - 26, "N", GANG) +
  tag(320, Y2 - 12, "NE", NE_D);

const XA = 316;
const adr = soma(XS, Y3, ACH_L) + axon(`M${XS + 9} ${Y3} L${XA - 8} ${Y3}`, ACH, [XA - 8, Y3]) +
  adrenal(XA, Y3) + badge(XA - 8, Y3 + 1, "N", GANG) +
  `<path d="M${XA + 40} ${Y3 + 10} L${XT + 8} ${Y3 + 10} L${XT + 8} ${Y3 + 36} L${XA + 36} ${Y3 + 36} Z" fill="none"/>` +
  (() => { // a vein carrying epinephrine away into the blood
    const y = Y3, x0 = XA + 42, x1 = 528;
    let s = `<path d="M${x0} ${y - 14} L${x1} ${y - 14} L${x1} ${y + 14} L${x0} ${y + 14} Z" fill="#F4A9AC" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>`;
    s += `<path d="M${x0 + 6} ${y + 8} L${x1 - 4} ${y + 8}" stroke="#E0858A" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M${x0 + 8} ${y - 8} L${x0 + 60} ${y - 8}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`;
    for (let x = x0 + 22; x < x1 - 10; x += 27) s += `<circle cx="${x}" cy="${y}" r="5" fill="${EPI}" stroke="${INK}" stroke-width="1.8"/>`;
    s += `<ellipse cx="${x1}" cy="${y}" rx="7.5" ry="14" fill="#F9C9CB" stroke="${INK}" stroke-width="2.6"/><ellipse cx="${x1 + 1}" cy="${y}" rx="3.4" ry="8" fill="#A3242A"/>`;
    s += `<path d="M${x1 + 14} ${y} L${x1 + 30} ${y} M${x1 + 23} ${y - 7} L${x1 + 31} ${y} L${x1 + 23} ${y + 7}" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    return s;
  })() + tag(450, Y3 - 20, "Epi", EPI_D);

const swt = soma(XS, Y4, ACH_L) + axon(`M${XS + 9} ${Y4} L${XC - 14} ${Y4}`, ACH, [XC - 14, Y4]) +
  ganglion(XC, Y4, 19, 23) + soma(XC + 3, Y4, ACH_L) +
  axon(`M${XC + 12} ${Y4} L${XT + 4} ${Y4}`, ACH, [XT + 4, Y4]) +
  sweat(Y4) + badge(XT - 14, Y4 + 28, "M", ACH_L) + badge(XC + 32, Y4 - 26, "N", GANG) +
  tag(320, Y4 - 12, "ACh", ACH_D);

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="Autonomic chains: parasympathetic, sympathetic, adrenal medulla and sweat gland, with their transmitters and receptors">
${cns}${chain}
${para}${symp}${adr}${swt}
<text class="rsf-note mute" x="70" y="${Y1 - 14}">Brainstem, sacral</text>
<text class="rsf-note mute" x="68" y="${Y2 - 14}">T1–L2</text>
${lab("A", XP + 2, 32, XP + 2, Y1 - 20)}
<g class="rsf-lab"><path class="rsf-lead" d="M 262 125 L ${XP - 44} ${Y1 + 30} M 262 125 L ${XC + 46} ${Y2 - 27}"/><circle class="rsf-dot" cx="${XP - 44}" cy="${Y1 + 30}" r="4"/><circle class="rsf-dot" cx="${XC + 46}" cy="${Y2 - 27}" r="4"/><circle class="rsf-disc" cx="262" cy="125" r="17"/><text x="262" y="133">B</text></g>
${lab("C", 568, 80, 546, 80)}
${lab("D", 112, 214, 155, 214)}
${lab("E", 568, Y2, 539, Y2)}
${lab("F", XA, 204, XA, 228)}
${lab("G", 568, Y4, 541, Y4)}
</svg>`;

export default {
  id: "dxAutonomic",
  title: "The autonomic chains and their receptors",
  key: [
    ["A", "Parasympathetic: long preganglionic, ganglion near the organ"],
    ["B", "Every ganglion: ACh on nicotinic"],
    ["C", "Parasympathetic target: ACh on muscarinic"],
    ["D", "Sympathetic: short preganglionic to the chain, T1–L2"],
    ["E", "Sympathetic target: norepinephrine on α and β"],
    ["F", "Adrenal medulla: preganglionic straight in; epinephrine into the blood"],
    ["G", "Sweat glands: sympathetic, but ACh on muscarinic"]
  ],
  /* the receptor badges, which aren't lettered parts: the study guide lists this under the key */
  legend: ["The badges on the receptors: **N** nicotinic, **M** muscarinic"],
  svg
};
