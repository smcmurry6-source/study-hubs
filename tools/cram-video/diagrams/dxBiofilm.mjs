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
const TF = ["#E5484D", "#B8323A"];        // T. forsythia (red)
const TD = "#C4242A";                     // T. denticola (deep red)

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
  const amp = 5.5, n = Math.round(waves * 10);
  let d = "";
  for (let i = 0; i <= n; i++) { const t = i / n, px = -len / 2 + t * len, py = Math.sin(t * waves * 2 * Math.PI) * amp; d += (i ? " L " : "M ") + f(px) + " " + f(py); }
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${a})"><path d="${d}" fill="none" stroke="${INK}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${TD}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

/* the tooth (laid on its side) and the pellicle on it */
const TY = 348;                               // the pellicle's top
const tooth = `<path d="M 16 ${TY + 8} L 584 ${TY + 8} L 584 384 L 16 384 Z" fill="#FFFDF6"/>` +
  `<path d="M 16 ${TY + 28} L 584 ${TY + 28} L 584 384 L 16 384 Z" fill="#FDEEBD"/>` +
  Array.from({ length: 28 }, (_, i) => `<path d="M ${f(30 + i * 20.4)} ${TY + 13} L ${f(27 + i * 20.4)} ${TY + 24}" stroke="#E9DFCC" stroke-width="2" stroke-linecap="round"/>`).join("") +
  `<path d="M 16 ${TY + 28} L 584 ${TY + 28}" stroke="#C9B98E" stroke-width="2"/>` +
  `<path d="M 16 ${TY + 8} L 584 ${TY + 8} L 584 384 M 16 384 L 16 ${TY + 8}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
const pellicle = `<path d="M 16 ${TY} L 584 ${TY} L 584 ${TY + 8} L 16 ${TY + 8} Z" fill="#CDBDF2" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;

/* the gingiva over the pocket, its free margin at x = GX */
const GX = 396, GB = 70;                      // the margin; the gingiva's underside (the pocket's soft wall)
const gumEdge = `M 584 ${GB} Q 548 ${GB + 8} 512 ${GB + 3} Q 474 ${GB - 2} 444 ${GB + 5} Q ${GX + 8} ${GB + 12} ${GX} ${GB - 10} Q ${GX - 5} 34 ${GX + 34} 16`;
const gum = `<path d="${gumEdge} L 584 16 Z" fill="#F78FA8"/>` +
  `<path d="M 584 ${GB - 16} Q 548 ${GB - 8} 512 ${GB - 13} Q 474 ${GB - 18} 444 ${GB - 11} Q ${GX + 20} ${GB - 6} ${GX + 12} ${GB - 22} L ${GX + 13} ${GB - 14} Q ${GX + 18} ${GB + 6} 444 ${GB} Q 474 ${GB - 7} 512 ${GB - 2} Q 548 ${GB + 3} 584 ${GB - 5} Z" fill="#E07090"/>` +
  `<path d="M ${GX + 13} ${GB - 30} Q ${GX + 12} 32 ${GX + 36} 23" stroke="#FFC0CD" stroke-width="3.5" stroke-linecap="round" fill="none"/>` +
  `<path d="${gumEdge}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;

/* the matrix: thin where the plaque is young (left), thick in the pocket (right) */
const matrix = `<path d="M 34 ${TY} C 56 ${TY - 20}, 104 ${TY - 34}, 150 ${TY - 62} C 196 ${TY - 96}, 250 ${TY - 126}, 316 ${TY - 136} C 360 ${TY - 142}, 380 ${TY - 170}, 388 ${TY - 230} C 392 ${TY - 262}, 404 ${GB + 14}, 440 ${GB + 14} L 584 ${GB + 14} L 584 ${TY} Z" fill="#FFF6D8" stroke="#EADFAF" stroke-width="2.5" stroke-linejoin="round"/>`;

/* early colonizers: a few pioneers at the left, then dense chains of streptococci with a few Actinomyces */
const R0 = 10.5, base = TY - R0 - 1;
const early = [
  coccus(58, base, R0, GP), chain(96, base, 2, -100, 10, R0), chain(134, base, 3, -84, -12, R0), rod(166, TY - 13, 40, 15, 4, GP),
  chain(176, base - 22, 2, -70, -10, R0), chain(204, base, 4, -98, 12, R0), chain(232, base, 5, -82, -10, R0), rod(258, TY - 40, 42, 15, 70, GP),
  chain(270, base, 4, -104, 14, R0), chain(298, base, 6, -86, -8, R0), chain(326, base, 5, -96, 10, R0), chain(352, base, 6, -80, -9, R0),
  rod(374, TY - 50, 42, 15, 106, GP), chain(392, base, 6, -98, 8, R0), chain(420, base, 6, -84, -10, R0), chain(448, base, 5, -100, 12, R0),
  rod(470, TY - 36, 42, 15, 78, GP), chain(484, base, 6, -88, -8, R0), chain(512, base, 5, -102, 10, R0), chain(540, base, 6, -84, -9, R0),
  chain(568, base, 5, -96, 8, R0)
].join("");

/* F. nucleatum: lying on the streptococci in the middle, standing as bridges under the gingiva */
const fuso = [
  rod(236, TY - 116, 92, 16, -12, FN, true), rod(318, TY - 136, 92, 16, 8, FN, true),
  rod(412, TY - 186, 96, 16, -66, FN, true), rod(452, TY - 178, 96, 16, -104, FN, true), rod(494, TY - 184, 96, 16, -74, FN, true),
  rod(534, TY - 176, 96, 16, -108, FN, true), rod(568, TY - 186, 92, 16, -80, FN, true)
].join("");

/* the red complex in the pocket, mixed and loosely packed by the gingiva */
const red = [
  rod(432, 104, 30, 19, 18, PG), rod(470, 98, 30, 19, -24, PG), rod(526, 102, 30, 19, 12, PG), rod(560, 128, 30, 19, -40, PG), rod(500, 148, 30, 19, 34, PG),
  rod(440, 146, 50, 17, -10, TF, true), rod(540, 156, 50, 17, -6, TF, true), rod(470, 128, 46, 16, 40, TF, true),
  spiro(436, 182, 62, -8, 5), spiro(500, 120, 58, 4, 5), spiro(560, 92, 40, 0, 3.5)
].join("");

const lab = (L, d, p) => `<g class="rsf-lab">${p ? `<path class="rsf-lead" d="M ${d[0]} ${d[1]} L ${p[0]} ${p[1]}"/><circle class="rsf-dot" cx="${p[0]}" cy="${p[1]}" r="4"/>` : ""}<circle class="rsf-disc" cx="${d[0]}" cy="${d[1]}" r="17"/><text x="${d[0]}" y="${d[1] + 8}">${L}</text></g>`;

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="Dental plaque maturing on a tooth surface: the pellicle, chains of streptococci, spindle-shaped Fusobacterium nucleatum bridging up to the red complex, which lives under the gingiva in the pocket">
${matrix}${tooth}${pellicle}${early}${fuso}${red}${gum}
<text class="rsf-note mute" x="40" y="${TY + 25}">Tooth</text>
<text class="rsf-note" x="476" y="44" style="fill:#fff">Gingiva</text>
${coccus(38, 38, 10.5, GP)}<text class="rsf-note mute" x="58" y="45">Gram +</text>
${rod(40, 76, 34, 14, 0, FN, true)}<text class="rsf-note mute" x="64" y="83">Gram −</text>
${lab("A", [52, 296], [66, TY + 4])}
${lab("B", [112, 226], [134, TY - 52])}
${lab("C", [222, 168], [236, TY - 114])}
${lab("D", [344, 96], [418, 104])}
${lab("E", [344, 146], [416, 146])}
${lab("F", [344, 196], [408, 182])}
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
