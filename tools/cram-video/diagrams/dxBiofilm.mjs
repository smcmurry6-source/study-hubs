/* Dental plaque as it matures on the tooth: the pellicle, the pioneer streptococci, F. nucleatum's bridge and the red
   complex in the subgingival niche.

   Sources (what each settled; the drawing is new, not copied):
   - Kolenbrander et al., Nat Rev Microbiol 2010;8:471 (Oral multispecies biofilm development and the key role of
     cell-cell distance) and Kolenbrander et al., Microbiol Mol Biol Rev 2002;66:486 (Communication among oral
     bacteria), with the PMC reviews of the model checked for this drawing: the spatiotemporal model, which this drawing follows: the acquired pellicle on the tooth, early
     colonizers (streptococci, with Actinomyces) bound to it, F. nucleatum coaggregating with nearly every early and late
     genus as the bridge, late colonizers (P. gingivalis, T. forsythia, T. denticola) on top of it.
   - Socransky et al., J Clin Periodontol 1998;25:134 (Microbial complexes in subgingival plaque): the red complex is
     P. gingivalis, T. forsythia and T. denticola, found in deep pockets with bleeding on probing; the orange complex
     (F. nucleatum) comes before it.
   - OpenStax Microbiology, 24.2 (Microbial diseases of the mouth and oral cavity) and the organisms' standard
     descriptions (from the standard references, not re-read for this drawing): streptococci are Gram-positive cocci in chains, Actinomyces Gram-positive rods, F. nucleatum a long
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

/* early colonizers: a few pioneers at the left, then dense chains of streptococci (and an Actinomyces rod) */
const R0 = 10.5, base = TY - R0 - 1;
const early = [
  coccus(78, base, R0, GP), chain(112, base, 2, -98, 6, R0), chain(148, base, 3, -82, -6, R0), rod(190, TY - 8.5, 40, 15, 0, GP),
  chain(226, base, 3, -98, 7, R0), chain(254, base, 4, -84, -6, R0), chain(281, base, 5, -97, 5, R0), chain(308, base, 4, -80, -7, R0),
  chain(334, base, 6, -95, 4, R0), chain(362, base, 5, -84, -6, R0), chain(390, base, 7, -96, 5, R0), chain(417, base, 5, -82, -7, R0),
  chain(444, base, 6, -98, 6, R0), chain(471, base, 7, -85, -5, R0), chain(499, base, 5, -97, 7, R0), chain(526, base, 6, -82, -6, R0),
  chain(554, base, 7, -95, 4, R0), coccus(576, base, R0, GP)
].join("");

/* F. nucleatum: lying on the streptococci in the middle, standing as bridges under the gingiva */
const fuso = [
  rod(276, TY - 106, 92, 16, -14, FN, true), rod(354, TY - 140, 92, 16, -34, FN, true),
  rod(466, TY - 152, 94, 16, -76, FN, true), rod(502, TY - 148, 94, 16, -102, FN, true), rod(538, TY - 154, 94, 16, -80, FN, true),
  rod(572, TY - 148, 90, 16, -96, FN, true)
].join("");

/* the red complex in the pocket: P. gingivalis, T. forsythia and T. denticola stacked at its edge, mixed over the
   Fusobacterium beyond */
const red = [
  rod(426, 102, 30, 19, 16, PG), rod(430, 142, 50, 17, -8, TF, true), spiro(432, 184, 56, -4, 4.5),
  rod(478, 100, 30, 19, -20, PG), spiro(530, 102, 54, 2, 4.5), rod(566, 110, 30, 19, 30, PG),
  rod(500, 150, 48, 16, 16, TF, true), rod(552, 150, 30, 19, -26, PG)
].join("");

/* planktonic cells drifting in from saliva, held only weakly at first */
const drift = (x, y, a, k = 34) => [-9, 0, 9].map((o) => { const px = -Math.sin(a) * o, py = Math.cos(a) * o, l = o ? k - 10 : k; return `<path d="M ${f(x + px - (14 + l) * Math.cos(a))} ${f(y + py - (14 + l) * Math.sin(a))} L ${f(x + px - 16 * Math.cos(a))} ${f(y + py - 16 * Math.sin(a))}" stroke="#b9acb6" stroke-width="3" stroke-linecap="round"/>`; }).join("");
const plank = drift(150, 232, 1.2) + coccus(150, 232, R0, GP) + drift(178, 140, 1.25, 30) + chain(178, 140, 2, 72, 0, R0);

const lab = (L, d, p) => `<g class="rsf-lab">${p ? `<path class="rsf-lead" d="M ${d[0]} ${d[1]} L ${p[0]} ${p[1]}"/><circle class="rsf-dot" cx="${p[0]}" cy="${p[1]}" r="4"/>` : ""}<circle class="rsf-disc" cx="${d[0]}" cy="${d[1]}" r="17"/><text x="${d[0]}" y="${d[1] + 8}">${L}</text></g>`;

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="Dental plaque maturing on a tooth surface: the pellicle, chains of streptococci, spindle-shaped Fusobacterium nucleatum bridging up to the red complex, which lives under the gingiva in the pocket">
${matrix}${tooth}${pellicle}${fuso}${early}${red}${plank}${gum}
<text class="rsf-note mute" x="40" y="${TY + 25}">Tooth</text>
<text class="rsf-note" x="476" y="44" style="fill:#fff">Gingiva</text>
${coccus(38, 38, 10.5, GP)}<text class="rsf-note mute" x="58" y="45">Gram +</text><text class="rsf-note mute" x="232" y="68">Saliva</text>
${rod(36, 76, 30, 13, 0, FN, true)}${rod(66, 76, 22, 13, 0, PG)}<text class="rsf-note mute" x="84" y="83">Gram −</text>
${lab("A", [44, 296], [40, TY + 4])}
${lab("B", [96, 244], [140, TY - 40])}
${lab("C", [232, 190], [256, TY - 102])}
${lab("D", [344, 98], [413, 102])}
${lab("E", [344, 142], [407, 142])}
${lab("F", [344, 186], [406, 184])}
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
