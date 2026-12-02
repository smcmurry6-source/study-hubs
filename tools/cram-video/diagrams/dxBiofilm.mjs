/* Dental plaque as it matures on the tooth: the pellicle, the pioneer streptococci, F. nucleatum's bridge and the red
   complex in the subgingival niche.

   Sources (what each settled; the drawing is new, not copied):
   - Kolenbrander et al., Nat Rev Microbiol 2010;8:471 (Oral multispecies biofilm development and the key role of
     cell-cell distance) and Kolenbrander et al., Microbiol Mol Biol Rev 2002;66:486 (Communication among oral
     bacteria): the spatiotemporal model, which this drawing follows: the acquired pellicle on the tooth, early
     colonizers (streptococci, with Actinomyces) bound to it, F. nucleatum coaggregating with nearly every early and late
     genus as the bridge, late colonizers (P. gingivalis, T. forsythia, T. denticola) on top of it.
   - Socransky et al., J Clin Periodontol 1998;25:134 (Microbial complexes in subgingival plaque): the red complex is
     P. gingivalis, T. forsythia and T. denticola, found in deep pockets with bleeding on probing; the orange complex
     (F. nucleatum) comes before it.
   - OpenStax Microbiology, 24.2 (Microbial diseases of the mouth and oral cavity) and the organisms' standard
     descriptions: streptococci are Gram-positive cocci in chains, Actinomyces Gram-positive rods, F. nucleatum a long
     spindle-shaped (fusiform) Gram-negative rod, P. gingivalis a Gram-negative coccobacillus with black-pigmented
     colonies, T. forsythia a Gram-negative fusiform rod, T. denticola a spirochete.
   - The course notes (out/src/om.md, OM-1 and OM-2) decide what is named: the pellicle in minutes with Gp340, the
     Gram-positive streptococcal pioneers, F. nucleatum as the bridge, Gram-negative anaerobes such as P. gingivalis
     settling in as the matrix thickens and oxygen falls, and the red complex.
   Schematic: the tooth is laid on its side (crown to the left, the pocket under the gingiva to the right), cells are
   enlarged far past scale, and Gram-positive cells are drawn violet and Gram-negative ones pink to red, as a Gram stain
   colors them (P. gingivalis darker, for its black pigment). */

const INK = "#3B2E3A";
const f = (n) => Math.round(n * 10) / 10;
const GP = ["#A996E6", "#7F69C4"];        // Gram-positive (violet)
const FN = ["#F7A3BA", "#DD7E9B"];        // F. nucleatum (pink)
const PG = ["#6A4B63", "#4A3346"];        // P. gingivalis (dark: black-pigmented)
const TF = ["#F28A8E", "#D2646B"];        // T. forsythia (coral)
const TD = "#E5484D";                     // T. denticola (red)

/* a coccus: flat fill, a shade on the lower right, a highlight, the ink outline */
const coccus = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c[0]}"/>` +
  `<path d="M ${f(x + r * .2)} ${f(y + r * .95)} A ${r} ${r} 0 0 0 ${f(x + r * .95)} ${f(y + r * .2)} A ${r * 1.3} ${r * 1.3} 0 0 1 ${f(x + r * .2)} ${f(y + r * .95)} Z" fill="${c[1]}"/>` +
  `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="none" stroke="${INK}" stroke-width="2.4"/>` +
  `<path d="M ${f(x - r * .55)} ${f(y - r * .1)} A ${r * .6} ${r * .6} 0 0 1 ${f(x - r * .1)} ${f(y - r * .55)}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".75"/>`;
/* a chain of cocci from (x, y) upward, bending a little */
function chain(x, y, n, a0, bend, r = 8.5, c = GP){
  let out = "", ang = a0 * Math.PI / 180;
  const pts = [];
  for (let i = 0; i < n; i++) { pts.push([x, y]); x += Math.cos(ang) * r * 1.86; y += Math.sin(ang) * r * 1.86; ang += bend * Math.PI / 180; }
  pts.reverse().forEach((p) => { out += coccus(p[0], p[1], r, c); });
  return out;
}
/* a rod (capsule) or a spindle (pointed ends), centered at (x, y), turned a degrees */
function rod(x, y, len, w, a, c, spindle){
  const h = len / 2, r = w / 2;
  const body = spindle
    ? `M ${-h} 0 Q ${-h * .45} ${-r * 1.25} 0 ${-r} Q ${h * .45} ${-r * 1.25} ${h} 0 Q ${h * .45} ${r * 1.25} 0 ${r} Q ${-h * .45} ${r * 1.25} ${-h} 0 Z`
    : `M ${-h + r} ${-r} L ${h - r} ${-r} A ${r} ${r} 0 0 1 ${h - r} ${r} L ${-h + r} ${r} A ${r} ${r} 0 0 1 ${-h + r} ${-r} Z`;
  const shade = spindle
    ? `M ${-h * .7} ${r * .35} Q 0 ${r * 1.05} ${h * .7} ${r * .35} Q ${h * .45} ${r * .95} 0 ${r * .98} Q ${-h * .45} ${r * .95} ${-h * .7} ${r * .35} Z`
    : `M ${-h + r} ${r * .3} L ${h - r} ${r * .3} A ${r} ${r} 0 0 1 ${h - r} ${r} L ${-h + r} ${r} A ${r} ${r} 0 0 1 ${-h + r * .35} ${r * .3} Z`;
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${a})"><path d="${body}" fill="${c[0]}"/><path d="${shade}" fill="${c[1]}"/>` +
    `<path d="${body}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M ${f(-h * .45)} ${f(-r * .42)} L ${f(h * .2)} ${f(-r * .42)}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/></g>`;
}
/* a spirochete: a tight wave, ink under red */
function spiro(x, y, len, a, waves = 5){
  const amp = 4.5, n = waves * 8;
  let d = "";
  for (let i = 0; i <= n; i++) { const t = i / n, px = -len / 2 + t * len, py = Math.sin(t * waves * 2 * Math.PI) * amp; d += (i ? " L " : "M ") + f(px) + " " + f(py); }
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${a})"><path d="${d}" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${TD}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

/* the tooth (laid on its side) and the pellicle on it */
const TY = 346;                               // the pellicle's top
const tooth = `<path d="M 16 ${TY + 8} L 584 ${TY + 8} L 584 384 L 16 384 Z" fill="#FFFDF6"/>` +
  `<path d="M 16 ${TY + 30} L 584 ${TY + 30} L 584 384 L 16 384 Z" fill="#FDEEBD"/>` +
  Array.from({ length: 28 }, (_, i) => `<path d="M ${f(30 + i * 20.4)} ${TY + 13} L ${f(27 + i * 20.4)} ${TY + 26}" stroke="#E9DFCC" stroke-width="2" stroke-linecap="round"/>`).join("") +
  `<path d="M 16 ${TY + 30} L 584 ${TY + 30}" stroke="#C9B98E" stroke-width="2"/>` +
  `<path d="M 16 ${TY + 8} L 584 ${TY + 8} L 584 384 M 16 384 L 16 ${TY + 8}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
const pellicle = `<path d="M 16 ${TY} L 584 ${TY} L 584 ${TY + 8} L 16 ${TY + 8} Z" fill="#CDBDF2" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;

/* the gingiva over the pocket, its free margin at x = 392 */
const GX = 392;
const gum = `<path d="M ${GX + 40} 16 L 584 16 L 584 86 Q 540 96 500 90 Q 460 84 430 92 Q ${GX + 6} 98 ${GX} 74 Q ${GX - 6} 44 ${GX + 40} 16 Z" fill="#F78FA8"/>` +
  `<path d="M 584 66 Q 540 76 500 70 Q 460 64 430 72 Q ${GX + 18} 76 ${GX + 12} 60 L ${GX + 14} 66 Q ${GX + 20} 88 432 84 Q 462 76 500 82 Q 540 88 584 78 Z" fill="#E07090"/>` +
  `<path d="M ${GX + 14} 50 Q ${GX + 14} 32 ${GX + 40} 24" stroke="#FFC0CD" stroke-width="3" stroke-linecap="round" fill="none"/>` +
  `<path d="M 584 86 Q 540 96 500 90 Q 460 84 430 92 Q ${GX + 6} 98 ${GX} 74 Q ${GX - 6} 44 ${GX + 40} 16" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;

/* the matrix: thin where the plaque is young (left), thick in the pocket (right) */
const matrix = `<path d="M 40 ${TY} C 60 ${TY - 18}, 110 ${TY - 26}, 160 ${TY - 46} C 200 ${TY - 70}, 260 ${TY - 92}, 330 ${TY - 100} C 372 ${TY - 106}, 384 ${TY - 150}, 398 ${TY - 214} C 404 ${TY - 236}, 420 ${TY - 246}, 450 ${TY - 244} L 584 ${TY - 244} L 584 ${TY} Z" fill="#FFF6D8" stroke="#EADFAF" stroke-width="2.5" stroke-linejoin="round"/>`;

/* early colonizers: a few pioneers at the left, then dense chains of streptococci with a few Actinomyces */
const early = [
  coccus(64, TY - 9, 8.5, GP), chain(104, TY - 9, 2, -96, 6), chain(140, TY - 9, 3, -84, -8), chain(176, TY - 9, 3, -100, 10),
  chain(206, TY - 9, 4, -80, -6), rod(232, TY - 26, 34, 13, 72, GP), chain(258, TY - 9, 4, -96, 8), chain(284, TY - 9, 5, -86, -5),
  chain(310, TY - 9, 4, -100, 6), chain(336, TY - 9, 5, -82, -6), rod(358, TY - 30, 36, 13, 104, GP), chain(382, TY - 9, 5, -94, 5),
  chain(408, TY - 9, 5, -84, -6), chain(434, TY - 9, 4, -98, 7), rod(456, TY - 24, 34, 13, 78, GP), chain(480, TY - 9, 5, -88, -5),
  chain(506, TY - 9, 4, -100, 6), chain(530, TY - 9, 5, -84, -4), chain(556, TY - 9, 4, -96, 6), coccus(575, TY - 9, 8.5, GP)
].join("");

/* F. nucleatum: lying on the streptococci in the middle, standing as bridges under the gingiva */
const fuso = [
  rod(250, TY - 98, 74, 13, -8, FN, true), rod(318, TY - 110, 74, 13, 10, FN, true),
  rod(392, TY - 138, 78, 13, -62, FN, true), rod(430, TY - 122, 80, 13, -104, FN, true), rod(470, TY - 130, 80, 13, -72, FN, true),
  rod(512, TY - 118, 80, 13, -112, FN, true), rod(548, TY - 132, 78, 13, -76, FN, true)
].join("");

/* the red complex in the pocket: P. gingivalis, T. forsythia, T. denticola, mixed, loosely packed near the gingiva */
const red = [
  rod(426, 122, 24, 15, 20, PG), rod(452, 108, 24, 15, -30, PG), rod(482, 124, 24, 15, 10, PG), rod(548, 112, 24, 15, -14, PG), rod(520, 182, 24, 15, 40, PG),
  rod(430, 166, 40, 12, -12, TF, true), rod(494, 160, 40, 12, 28, TF, true), rod(560, 158, 40, 12, -40, TF, true), rod(462, 196, 38, 12, 8, TF, true),
  spiro(432, 206, 52, -6), spiro(516, 136, 50, 72), spiro(552, 204, 50, -20), spiro(488, 92, 46, 6)
].join("");

const lab = (L, d, p) => `<g class="rsf-lab">${p ? `<path class="rsf-lead" d="M ${d[0]} ${d[1]} L ${p[0]} ${p[1]}"/><circle class="rsf-dot" cx="${p[0]}" cy="${p[1]}" r="4"/>` : ""}<circle class="rsf-disc" cx="${d[0]}" cy="${d[1]}" r="17"/><text x="${d[0]}" y="${d[1] + 8}">${L}</text></g>`;

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="Dental plaque maturing on a tooth surface: the pellicle, chains of streptococci, spindle-shaped Fusobacterium nucleatum bridging up to the red complex, which lives under the gingiva in the pocket">
${matrix}${tooth}${pellicle}${early}${fuso}${red}${gum}
<text class="rsf-note mute" x="40" y="${TY + 30}" dy="-1">Tooth</text>
<text class="rsf-note" x="470" y="50" fill="#fff" style="fill:#fff">Gingiva</text>
${coccus(36, 34, 8.5, GP)}<text class="rsf-note mute" x="52" y="41">Gram +</text>
${rod(38, 70, 30, 12, 0, FN, true)}<text class="rsf-note mute" x="60" y="77">Gram −</text>
${lab("A", [56, 290], [72, TY + 3])}
${lab("B", [120, 230], [140, TY - 40])}
${lab("C", [228, 188], [246, TY - 98])}
${lab("D", [350, 112], [414, 120])}
${lab("E", [350, 160], [412, 167])}
${lab("F", [350, 208], [408, 207])}
</svg>`;

export default {
  id: "dxBiofilm",
  title: "Plaque, from pellicle to the red complex",
  key: [
    ["A", "Acquired pellicle: salivary film in minutes; Gp340"],
    ["B", "Early colonizers: Gram-positive streptococci"],
    ["C", "F. nucleatum: the bridge (coaggregation)"],
    ["D", "P. gingivalis: red complex, the keystone"],
    ["E", "T. forsythia: red complex"],
    ["F", "T. denticola: red complex, a spirochete"]
  ],
  svg
};
