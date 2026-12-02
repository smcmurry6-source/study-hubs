/* How a local anesthetic reaches its site, and why it fails in an abscess. One nerve membrane in section, outside above,
   axoplasm below. Left: normal tissue at pH 7.4. Outside, the drug is part cation (RNH+) and part uncharged base (RN);
   the base crosses the lipid membrane, takes up a proton again inside, and the cation blocks the sodium channel from
   the inner side. Right: acidic, inflamed tissue, where nearly all of it is trapped outside as the cation, so the
   channel stays open and sodium still flows. Schematic: molecules and the channel are not to scale, the channel is
   drawn as two halves around a pore, and the proportions of base and cation are illustrative.
   Sources, and what each settled:
   - Becker & Reed, "Essentials of local anesthetic pharmacology", Anesthesia Progress 2006 (PMID 17175824): the drug
     exists as a cation (BH+) and an uncharged base (B); the base is the lipid-soluble form that crosses the neural
     membrane into the axoplasm; the binding site is within the sodium channel near the inner surface of the membrane;
     onset depends on how much becomes base at pH 7.4 (so a pKa nearer 7.4 is faster); acidic, infected tissue leaves
     less as base. Their RN / RNH+ style of naming the two forms is the textbooks' usual one.
   What is labeled follows the course notes (out/src/ns.md NS-3): the uncharged base crosses the membrane and the
   cation blocks the Na+ channel from inside; pKa near tissue pH (7.4) means more base and faster onset; lipid
   solubility sets potency; inflamed tissue is acidic, so more drug is trapped as the cation and the block can fail. */

const INK = "#3B2E3A";
const HEAD = "#F7B267", TAIL = "#C98A4B";
const BASE = "#BFEFD3", BASE_D = "#2E9E62";   // RN, the uncharged base (mint)
const CAT = "#FFD0A6", CAT_D = "#C46A1C";     // RNH+, the cation (peach)
const NA = "#FFE27A";                          // Na+
const HPLUS = "#F7A3BA";                       // H+
const CH = "#A9C8EC", CH_D = "#7EA6D6";       // the sodium channel
const ACID = "#FDE7E6", AXO = "#EEF4FB";

const MO = 200, MI = 234, MM = (MO + MI) / 2;  // membrane head rows
const XL = 322, XR = 512;                       // the two sodium channels
const XB = 176;                                 // where the base crosses
const DIV = 404;                                // normal | acidic

const r1 = (v) => Math.round(v * 10) / 10;
const lab = (L, x1, y1, x2, y2) => `<g class="rsf-lab"><path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/><circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;
const txt = (x, y, t, size = 16, fill = INK, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="900" fill="${fill}">${t}</text>`;

/* the drug, as a pill with its name */
const base = (x, y) => `<rect x="${x - 23}" y="${y - 13}" width="46" height="26" rx="13" fill="${BASE}" stroke="${INK}" stroke-width="2.4"/>` +
  `<path d="M${x - 13} ${y - 7} L${x - 5} ${y - 7}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>` + txt(x, y + 6, "RN");
const cation = (x, y) => `<rect x="${x - 31}" y="${y - 13}" width="62" height="26" rx="13" fill="${CAT}" stroke="${INK}" stroke-width="2.4"/>` +
  `<path d="M${x - 21} ${y - 7} L${x - 13} ${y - 7}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>` + txt(x, y + 6, "RNH⁺");
const na = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="${NA}" stroke="${INK}" stroke-width="2.4"/>` + txt(x, y + 5, "Na⁺", 13);
const hp = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="${HPLUS}" stroke="${INK}" stroke-width="2"/>` + txt(x, y + 5, "H⁺", 12);

/* an arrow along a path */
const arrow = (d, w = 3.2) => `<path d="${d}" stroke="${INK}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#__U__ah)"/>`;

/* a phospholipid bilayer across the whole width, with gaps where the channels and the crossing base sit */
function bilayer(){
  const skip = (x) => Math.abs(x - XL) < 26 || Math.abs(x - XR) < 26;
  let s = `<rect x="0" y="${MO}" width="600" height="${MI - MO}" fill="#FFF3E2"/>`;
  for (let x = 6; x < 600; x += 12) {
    if (skip(x)) continue;
    s += `<path d="M${x - 2} ${MO + 4} L${x - 2.5} ${MM - 1.5} M${x + 2} ${MO + 4} L${x + 2.5} ${MM - 1.5} M${x - 2} ${MI - 4} L${x - 2.5} ${MM + 1.5} M${x + 2} ${MI - 4} L${x + 2.5} ${MM + 1.5}" stroke="${TAIL}" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  for (let x = 6; x < 600; x += 12) {
    if (skip(x)) continue;
    s += `<circle cx="${x}" cy="${MO}" r="5.4" fill="${HEAD}" stroke="${INK}" stroke-width="1.5"/><circle cx="${x}" cy="${MI}" r="5.4" fill="${HEAD}" stroke="${INK}" stroke-width="1.5"/>`;
  }
  return s;
}

/* a sodium channel: two halves of a protein around a water-filled pore */
function channel(x){
  const t = MO - 26, b = MI + 26;
  // each half: a rounded block whose inner face is the pore, narrow outside (the filter), flaring wide inside
  const half = (sg) => `<path d="M${x + sg * 7} ${t + 6} Q${x + sg * 7} ${t} ${x + sg * 14} ${t} L${x + sg * 26} ${t} Q${x + sg * 33} ${t} ${x + sg * 33} ${t + 8} L${x + sg * 33} ${b - 8} Q${x + sg * 33} ${b} ${x + sg * 26} ${b} L${x + sg * 21} ${b} Q${x + sg * 16} ${b} ${x + sg * 15} ${b - 6} L${x + sg * 8} ${MM + 2} L${x + sg * 7} ${t + 6} Z" fill="${CH}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  let s = `<path d="M${x - 7} ${MO - 2} L${x + 7} ${MO - 2} L${x + 8} ${MM + 2} L${x + 15} ${b - 6} L${x - 15} ${b - 6} L${x - 8} ${MM + 2} Z" fill="#F4FAFF"/>` + half(-1) + half(1);
  s += `<path d="M${x + 27} ${t + 8} L${x + 27} ${b - 9}" stroke="${CH_D}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M${x - 27} ${t + 8} L${x - 27} ${t + 20}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`;
  return s;
}

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="A local anesthetic's base crossing the nerve membrane and its cation blocking the sodium channel from inside, and the same drug trapped outside as the cation in acidic, inflamed tissue">
<defs>
  <marker id="__U__ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${INK}"/></marker>
  <clipPath id="__U__clip"><rect x="16" y="16" width="568" height="368" rx="18"/></clipPath>
</defs>
<g clip-path="url(#__U__clip)">
  <rect x="0" y="0" width="${DIV}" height="${MO}" fill="#fff"/>
  <rect x="${DIV}" y="0" width="${600 - DIV}" height="${MO}" fill="${ACID}"/>
  <rect x="0" y="${MI}" width="600" height="${400 - MI}" fill="${AXO}"/>
  ${bilayer()}
  ${channel(XL)}${channel(XR)}
</g>
<rect x="16" y="16" width="568" height="368" rx="18" fill="none" stroke="${INK}" stroke-width="3"/>
<path d="M${DIV} 18 L${DIV} ${MO - 8}" stroke="${INK}" stroke-width="2" stroke-dasharray="6 6" opacity=".45"/>

<text class="rsf-note mute" x="30" y="44">Normal tissue, pH 7.4</text>
<text class="rsf-note mute" x="${DIV + 14}" y="44">Abscess: acidic</text>
<text class="rsf-note mute" x="30" y="372">Inside the nerve</text>

<!-- normal tissue: the drug is part cation, part base; the base crosses -->
${cation(84, 104)}
<path d="M118 98 L148 98 L141 92" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M148 110 L118 110 L125 116" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
${base(XB, 104)}
${hp(133, 140)}
${arrow(`M${XB} 122 L${XB} 186`)}
${base(XB, MM)}
${arrow(`M${XB} ${MI + 14} L${XB} 268`)}
${base(XB, 292)}
${arrow(`M${XB + 26} 292 L${XB + 46} 292`)}
${hp(XB + 36, 318)}
${cation(XB + 82, 292)}
${arrow(`M${XB + 112} 282 Q${XL - 28} 280 ${XL - 22} ${MI + 40}`)}
${cation(XL, MI + 22)}
${na(XL, 120)}
${arrow(`M${XL} 140 L${XL} ${MO - 8}`)}
<path d="M${XL - 6} ${MM - 7} L${XL + 6} ${MM + 5} M${XL + 6} ${MM - 7} L${XL - 6} ${MM + 5}" stroke="#E5484D" stroke-width="4" stroke-linecap="round"/>

<!-- acidic tissue: trapped as the cation; the channel stays open -->
${hp(452, 72)}${hp(428, 142)}${hp(488, 158)}${hp(570, 180)}
${cation(468, 104)}${cation(552, 140)}
<path d="M458 120 Q452 150 446 174" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="1 6"/>
<path d="M437 180 L453 196 M453 180 L437 196" stroke="#E5484D" stroke-width="4" stroke-linecap="round"/>
${na(XR, 66)}
${arrow(`M${XR} 86 L${XR} ${MI + 46}`)}
${na(XR, MI + 70)}

${lab("A", 133, 62, 133, 98)}
${lab("B", 92, 174, XB - 22, MM)}
${lab("C", XB + 82, 350, XB + 82, 306)}
${lab("D", 404, 300, XL + 30, MI + 30)}
${lab("E", 568, 82, 556, 126)}
</svg>`;

export default {
  id: "dxAnesthetic",
  title: "How a local anesthetic blocks the nerve",
  key: [
    ["A", "pKa near tissue pH, 7.4: more base outside → faster onset"],
    ["B", "Uncharged base: crosses the membrane; more lipid-soluble → more potent, more toxic"],
    ["C", "Inside: takes up H⁺ again, back to the cation"],
    ["D", "The cation: blocks the Na⁺ channel from inside; more protein binding → longer"],
    ["E", "Inflamed, acidic tissue: drug trapped outside as the cation → block fails"]
  ],
  svg
};
