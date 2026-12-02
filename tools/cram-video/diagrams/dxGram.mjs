/* Gram-positive versus gram-negative envelopes, side by side, in section (outside at the top, cytoplasm at the bottom).
   Schematic: layer thicknesses are relative, molecules are drawn as beads, and the gram-negative peptidoglycan is shown
   as two strands.
   Sources, and what each settled:
   - OpenStax Microbiology, 3.3 "Unique characteristics of prokaryotic cells" (Figure 3.26): the layers in order
     (gram-positive: thick peptidoglycan over the plasma membrane; gram-negative: outer membrane, thin peptidoglycan in
     the periplasm, plasma membrane), LPS in the outer leaflet of the outer membrane with lipid A as its anchor, then the
     core and the O side chain outward; peptidoglycan about 30-100 nm against no more than about 4 nm (the drawn ratio);
     porins as tubes through the outer membrane (drawn, not labeled: the course notes don't teach them).
   - Brown, Pluijmers, Wood et al., wall teichoic acids review (PMC2798926) and Percy & Grundling (PMC3883102): wall
     teichoic acid is attached to the peptidoglycan, lipoteichoic acid is anchored in the membrane by a glycolipid, and
     gram-positives have no outer membrane (so both kinds of chain are drawn, from the wall and from the membrane).
   What is labeled follows the course notes (out/src/f2.md, F2-3): thick peptidoglycan and teichoic acid; the thin wall
   under an outer membrane; LPS with lipid A as the endotoxin; and why the alcohol step sorts them. */

const INK = "#3B2E3A";
const PG = "#8A76D6", PG_FILL = "#ECE4FB";        // peptidoglycan (violet, the stain it holds)
const HEAD = "#F7B267", TAIL = "#C98A4B";          // phospholipid heads and tails
const LIPA = "#E5484D";                            // lipid A (endotoxin)
const OANT = "#3ECF7E", OANT_D = "#24A35E";       // O antigen
const CORE = "#C9BFC7";                            // LPS core
const TEI = "#3FA7E0", TEI_D = "#1F7FB8";         // teichoic acids
const POR = "#B8C6D2", POR_D = "#8FA2B2";         // porins (drawn, not labeled)
const CYTO = "#E3F0FB", PERI = "#FFF6D9";

const r1 = (v) => Math.round(v * 10) / 10;

/* a phospholipid bilayer from x0 to x1, heads centered on yo (outer) and yi (inner) */
function bilayer(x0, x1, yo, yi, outer = HEAD, skip = () => false){
  let s = `<rect x="${x0}" y="${yo}" width="${x1 - x0}" height="${yi - yo}" fill="#FFF3E2"/>`;
  const step = 12, n = Math.floor((x1 - x0) / step);
  const off = x0 + ((x1 - x0) - (n - 1) * step) / 2;
  for (let k = 0; k < n; k++) {
    const x = off + k * step;
    const mid = (yo + yi) / 2;
    if (!skip(x)) s += `<path d="M${r1(x - 2)} ${yo + 4} L${r1(x - 2.5)} ${mid - 1.5} M${r1(x + 2)} ${yo + 4} L${r1(x + 2.5)} ${mid - 1.5}" stroke="${TAIL}" stroke-width="1.6" stroke-linecap="round"/>`;
    s += `<path d="M${r1(x - 2)} ${yi - 4} L${r1(x - 2.5)} ${mid + 1.5} M${r1(x + 2)} ${yi - 4} L${r1(x + 2.5)} ${mid + 1.5}" stroke="${TAIL}" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  for (let k = 0; k < n; k++) {
    const x = off + k * step;
    if (!skip(x)) s += `<circle cx="${r1(x)}" cy="${yo}" r="5.4" fill="${outer}" stroke="${INK}" stroke-width="1.5"/>`;
    s += `<circle cx="${r1(x)}" cy="${yi}" r="5.4" fill="${HEAD}" stroke="${INK}" stroke-width="1.5"/>`;
  }
  return s;
}

/* peptidoglycan: a lilac band with glycan strands (rows) cross-linked by short peptides */
function peptidoglycan(x0, x1, y0, y1, rows){
  let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="${PG_FILL}"/>`;
  const gap = (y1 - y0) / rows;
  const ys = [...Array(rows)].map((_, i) => y0 + gap * (i + 0.5));
  ys.forEach((y, i) => {
    if (i < ys.length - 1) for (let x = x0 + 10 + (i % 2) * 13; x < x1 - 4; x += 26)
      s += `<path d="M${r1(x)} ${r1(y + 2)} L${r1(x)} ${r1(ys[i + 1] - 2)}" stroke="${PG}" stroke-width="3" stroke-linecap="round"/>`;
  });
  ys.forEach((y) => {
    s += `<path d="M${x0 - 4} ${r1(y)} L${x1 + 4} ${r1(y)}" stroke="${PG}" stroke-width="5" stroke-linecap="round"/>`;
    for (let x = x0 + 4; x < x1; x += 13) s += `<path d="M${r1(x)} ${r1(y - 1.2)} L${r1(x + 7)} ${r1(y - 1.2)}" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>`;
  });
  s += `<path d="M${x0 - 4} ${y0} L${x1 + 4} ${y0} M${x0 - 4} ${y1} L${x1 + 4} ${y1}" stroke="${INK}" stroke-width="2" stroke-dasharray="1 0"/>`;
  return s;
}

/* a chain of beads along points (a teichoic acid or an O antigen) */
function chain(pts, fill, dark, r = 4.3){
  const d = "M" + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join(" L");
  let s = `<path d="${d}" stroke="#fff" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += `<path d="${d}" stroke="${dark}" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  pts.forEach((p) => { s += `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`; });
  return s;
}
const wavy = (x, yBot, yTop, amp, phase = 0, step = 10.5) => {
  const pts = [];
  for (let y = yBot, k = 0; y >= yTop; y -= step, k++) pts.push([x + amp * Math.sin(k * 0.9 + phase), y]);
  return pts;
};

const lab = (L, x1, y1, x2, y2) => x2 === undefined
  ? `<g class="rsf-lab"><circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`
  : `<g class="rsf-lab"><path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/><circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;

/* geometry */
const T = 64, B = 386;                 // column top and bottom
const MO = 298, MI = 322;              // cytoplasmic membrane: outer and inner head rows
const L0 = 62, L1 = 276;               // gram-positive column
const R0 = 324, R1 = 538;              // gram-negative column
const PGT = 122, PGB = MO - 7;         // gram-positive peptidoglycan
const OMO = 158, OMI = 182;            // gram-negative outer membrane head rows
const TPT = 228, TPB = 252;            // gram-negative thin peptidoglycan
const PORX = [371, 479];               // porins
const nearPorin = (x) => PORX.some((p) => Math.abs(x - p) < 20);

function gramPos(){
  let s = `<rect x="${L0}" y="${T}" width="${L1 - L0}" height="${B - T}" fill="#fff"/>`;
  s += `<rect x="${L0}" y="${MI}" width="${L1 - L0}" height="${B - MI}" fill="${CYTO}"/>`;
  s += peptidoglycan(L0, L1, PGT, PGB, 7);
  s += bilayer(L0, L1, MO, MI);
  // wall teichoic acids (from a glycan strand) and lipoteichoic acids (from the membrane), out past the surface
  s += chain(wavy(96, MO - 2, 86, 3.2, 0.3), TEI, TEI_D);
  s += chain(wavy(150, 207, 98, 3, 1.4), TEI, TEI_D);
  s += chain(wavy(202, MO - 2, 80, 3.2, 2.2), TEI, TEI_D);
  s += chain(wavy(248, 183, 94, 3, 0.8), TEI, TEI_D);
  s += `<circle cx="96" cy="${MO}" r="5.6" fill="${TEI_D}" stroke="${INK}" stroke-width="1.5"/><circle cx="202" cy="${MO}" r="5.6" fill="${TEI_D}" stroke="${INK}" stroke-width="1.5"/>`;
  return s;
}

function gramNeg(){
  let s = `<rect x="${R0}" y="${T}" width="${R1 - R0}" height="${B - T}" fill="#fff"/>`;
  s += `<rect x="${R0}" y="${OMI}" width="${R1 - R0}" height="${MO - OMI}" fill="${PERI}"/>`;
  s += `<rect x="${R0}" y="${MI}" width="${R1 - R0}" height="${B - MI}" fill="${CYTO}"/>`;
  s += peptidoglycan(R0, R1, TPT, TPB, 2);
  s += bilayer(R0, R1, MO, MI);
  // LPS: core and O antigen above every lipid A head (the outer leaflet), long and short in turn
  const step = 12, n = Math.floor((R1 - R0) / step), off = R0 + ((R1 - R0) - (n - 1) * step) / 2;
  const heads = [...Array(n)].map((_, k) => off + k * step).filter((x) => !nearPorin(x));
  heads.forEach((x, i) => {
    const top = i % 2 ? 100 + ((i * 29) % 14) : 76 + ((i * 37) % 16);
    s += chain(wavy(x, OMO - 26, top, 1.5, i * 1.7), OANT, OANT_D, 3.7);
    s += `<circle cx="${r1(x)}" cy="${OMO - 15}" r="4.4" fill="${CORE}" stroke="${INK}" stroke-width="1.5"/>`;
  });
  s += bilayer(R0, R1, OMO, OMI, LIPA, nearPorin);
  // porins: a protein barrel with an open, hourglass channel through the whole outer membrane
  PORX.forEach((x) => {
    const t = OMO - 13, b = OMI + 13, m = (t + b) / 2;
    s += `<path d="M${x - 16} ${t + 6} Q${x - 16} ${t} ${x - 10} ${t} L${x + 10} ${t} Q${x + 16} ${t} ${x + 16} ${t + 6} L${x + 16} ${b - 6} Q${x + 16} ${b} ${x + 10} ${b} L${x - 10} ${b} Q${x - 16} ${b} ${x - 16} ${b - 6} Z" fill="${POR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
    s += `<path d="M${x + 11} ${t + 5} L${x + 11} ${b - 5}" stroke="${POR_D}" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M${x - 7} ${t - 1} Q${x - 2.5} ${m} ${x - 7} ${b + 1} L${x + 7} ${b + 1} Q${x + 2.5} ${m} ${x + 7} ${t - 1} Z" fill="#fff" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
    s += `<path d="M${x - 12} ${t + 6} L${x - 12} ${t + 14}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
  });
  return s;
}

function pill(cx, y, w, fill, text, ink){
  return `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="38" rx="19" fill="${fill}" stroke="${INK}" stroke-width="3"/>` +
    `<text x="${cx}" y="${y + 26.5}" text-anchor="middle" font-size="21" font-weight="900" fill="${ink}">${text}</text>`;
}

const frame = (x0, x1) => `<rect x="${x0}" y="${T}" width="${x1 - x0}" height="${B - T}" rx="18" fill="none" stroke="${INK}" stroke-width="3.2"/>`;

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="Gram-positive and gram-negative cell envelopes in section, side by side">
<defs>
  <clipPath id="__U__cl"><rect x="${L0}" y="${T}" width="${L1 - L0}" height="${B - T}" rx="18"/></clipPath>
  <clipPath id="__U__cr"><rect x="${R0}" y="${T}" width="${R1 - R0}" height="${B - T}" rx="18"/></clipPath>
</defs>
${pill((L0 + L1) / 2, 14, 196, PG, "Gram-positive", "#fff")}
${pill((R0 + R1) / 2, 14, 196, "#F7A3BA", "Gram-negative", INK)}
<g clip-path="url(#__U__cl)">${gramPos()}</g>
<g clip-path="url(#__U__cr)">${gramNeg()}</g>
${frame(L0, L1)}${frame(R0, R1)}
<text class="rsf-note mute" x="${(L0 + L1) / 2}" y="364" text-anchor="middle">Cytoplasm</text>
<text class="rsf-note mute" x="${(R0 + R1) / 2}" y="364" text-anchor="middle">Cytoplasm</text>
${lab("A", 32, 206, 80, 206)}
${lab("B", 32, 112, 94, 112)}
<g class="rsf-lab"><path class="rsf-lead" d="M 300 ${(MO + MI) / 2} L 268 ${(MO + MI) / 2} M 300 ${(MO + MI) / 2} L 332 ${(MO + MI) / 2}"/><circle class="rsf-dot" cx="268" cy="${(MO + MI) / 2}" r="4"/><circle class="rsf-dot" cx="332" cy="${(MO + MI) / 2}" r="4"/><circle class="rsf-disc" cx="300" cy="${(MO + MI) / 2}" r="17"/><text x="300" y="${(MO + MI) / 2 + 8}">C</text></g>
${lab("D", 568, 240, 528, 240)}
${lab("E", 300, 170, 334, 170)}
${lab("F", 568, 150, 525, OMO)}
</svg>`;

export default {
  id: "dxGram",
  title: "Gram-positive versus gram-negative envelopes",
  key: [
    ["A", "Thick peptidoglycan: keeps the crystal violet through the alcohol → purple"],
    ["B", "Teichoic acids: gram-positive only"],
    ["C", "Cytoplasmic membrane: both have one"],
    ["D", "Thin peptidoglycan, in the periplasm: alcohol washes the violet out → pink"],
    ["E", "Outer membrane: gram-negative only"],
    ["F", "LPS, outer leaflet: lipid A = endotoxin"]
  ],
  svg
};
