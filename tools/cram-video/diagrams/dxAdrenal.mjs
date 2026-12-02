/* The adrenal gland in section, for the Heme & Endo chapter (HE-1): G-F-R, salt, sugar, sex.
   Left: the gland as a cap on the kidney's upper pole, cut open: the capsule, the yellow cortex and the darker medulla
   at its core (schematic: a real gland is a flattened pyramid, its medulla a thin core). A box at the apex is magnified on
   the right as a column from the capsule down to the medulla, each zone drawn with the arrangement of cells it is named
   for: round clusters (glomerulosa, "little balls"), straight cords of pale, lipid-filled cells (fasciculata,
   "bundles"), a net of cords (reticularis, "network"), then the chromaffin cells around a vein, with a sympathetic nerve
   (medulla). Zone depths are schematic but in the true order of size: the fasciculata is by far the thickest, the
   glomerulosa and reticularis thin.
   What the labels and key say follows the course notes (out/src/he.md, HE-1): glomerulosa aldosterone, fasciculata
   cortisol, reticularis androgens, medulla mostly (80%) epinephrine; Cushing, Addison and Conn by the labs.
   Sources (checked 2026-12-02; drawn anew, nothing copied):
   - OpenStax Anatomy & Physiology 2e, 17.6 The Adrenal Glands (read): the gland on top of the kidney in a fibrous capsule; the
     cortex's three zones from the outside in (glomerulosa: mineralocorticoids, aldosterone; fasciculata: glucocorticoids,
     cortisol; reticularis: androgens); the medulla, neuroendocrine tissue of postganglionic sympathetic neurons, making
     epinephrine and norepinephrine at about 4 to 1. Settled the order of the layers and the medulla's nerve supply.
   - NIEHS/NTP Atlas of Nonneoplastic Lesions, adrenal gland (2025; read in search excerpts): the capsule of fibroblasts and collagen, a thin
     glomerulosa, a thicker fasciculata, the reticularis against the medulla. Settled the relative depths drawn.
   - StatPearls (adrenal insufficiency) and a review of glucocorticoid-induced adrenal insufficiency (PMC10257969), read
     in search excerpts: the
     glomerulosa doesn't depend on ACTH, which is why pituitary failure spares aldosterone; ACTH drives the fasciculata
     and reticularis. Settled the key's line on secondary insufficiency.                                             */

const INK = "#3B2E3A";
const O = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
const HI = `fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"`;
const lab = (L, x1, y1, x2, y2) => `<g class="rsf-lab">` + (x2 === undefined ? "" :
  `<path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/>`) +
  `<circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;
const r1 = (v) => Math.round(v * 10) / 10;
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const jit = (a) => (rnd() - 0.5) * 2 * a;

/* the zones' colors, light to dark going in */
const COL = { cap: "#EADFE7", capLine: "#B9A8B5", zg: "#FFF3C4", zf: "#F4D584", zr: "#E7AE6E", med: "#D9A3AB", medCell: "#C98692", sin: "#F0A9A9" };

/* ---- the whole gland, cut open, on the kidney ---- */
const G = "M 50 252 C 46 206 72 138 106 92 C 118 76 134 72 146 84 C 180 122 204 190 206 248 C 207 256 202 259 196 253 C 178 237 156 228 130 228 C 102 228 76 238 60 254 C 54 260 50 258 50 252 Z";
const MED = "M 104 206 C 108 176 116 150 126 132 C 131 124 137 124 141 132 C 152 154 158 180 160 204 C 142 198 120 198 104 206 Z";
const KID = "M 128 222 C 82 220 54 258 58 304 C 62 350 92 384 132 382 C 168 380 192 356 190 330 C 172 324 168 296 186 288 C 190 250 170 224 128 222 Z";
const gland = `
  <path d="M 186 296 L 214 292" fill="none" stroke="var(--rsf-art)" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M 186 310 L 214 312" fill="none" stroke="var(--rsf-vein)" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M 180 326 C 198 340 202 356 200 372" fill="none" stroke="var(--rsf-line)" stroke-width="6" stroke-linecap="round"/>
  <path d="${KID}" fill="var(--rsf-musc)" stroke-width="3" ${O}/>
  <path d="M 64 330 C 74 362 100 380 132 380 C 104 372 80 356 64 330 Z" fill="var(--rsf-musc-line)" opacity=".45"/>
  <path d="M 70 270 C 78 248 96 234 118 230" ${HI}/>
  <path d="${G}" fill="${COL.zf}"/>
  <g clip-path="url(#__U__g)">
    <path d="${G}" fill="none" stroke="${COL.zg}" stroke-width="34"/>
    <path d="${G}" fill="none" stroke="${COL.cap}" stroke-width="12"/>
  </g>
  <path d="${MED}" fill="none" stroke="${COL.zr}" stroke-width="18" stroke-linejoin="round"/>
  <path d="${MED}" fill="${COL.med}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M 132 150 C 132 172 131 196 131 226" fill="none" stroke="var(--rsf-vein)" stroke-width="5" stroke-linecap="round"/>
  <path d="M 202 250 C 198 210 188 172 172 140 C 186 178 194 214 196 246 Z" fill="${INK}" opacity=".1"/>
  <path d="${G}" fill="none" stroke-width="3.2" ${O}/>
  <path d="M 64 200 C 72 160 88 124 106 100" ${HI}/>`;

/* the box at the apex that the column magnifies */
const BX = 114, BY = 70, BW = 40, BH = 82;
const box = `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" rx="6" fill="none" stroke="${INK}" stroke-width="2.5"/>`;

/* ---- the magnified column ---- */
const SX = 286, SW = 196, ST = 18, SB = 384;
const Y = { cap: ST, zg: 40, zf: 94, zr: 240, med: 298 };
const bands = `
  <rect x="${SX}" y="${Y.cap}" width="${SW}" height="${Y.zg - Y.cap}" fill="${COL.cap}"/>
  <rect x="${SX}" y="${Y.zg}" width="${SW}" height="${Y.zf - Y.zg}" fill="${COL.zg}"/>
  <rect x="${SX}" y="${Y.zf}" width="${SW}" height="${Y.zr - Y.zf}" fill="${COL.zf}"/>
  <rect x="${SX}" y="${Y.zr}" width="${SW}" height="${Y.med - Y.zr}" fill="${COL.zr}"/>
  <rect x="${SX}" y="${Y.med}" width="${SW}" height="${SB - Y.med}" fill="${COL.med}"/>`;

/* capsule: wavy collagen fibers */
const fibers = [24, 30, 35].map((y) => {
  let d = `M ${SX - 4} ${y}`;
  for (let x = SX - 4; x < SX + SW + 8; x += 24) d += ` q 6 ${-3 + jit(1)} 12 0 t 12 0`;
  return `<path d="${d}" fill="none" stroke="${COL.capLine}" stroke-width="2" stroke-linecap="round"/>`;
}).join("");

/* a cell: a rounded blob with a nucleus */
const cell = (x, y, rx, ry, fill, nuc = true, line = INK) =>
  `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${line}" stroke-width="1.6"/>` +
  (nuc ? `<circle cx="${r1(x + jit(1.2))}" cy="${r1(y + jit(1.2))}" r="${Math.min(rx, ry) * 0.36}" fill="#8E6A84"/>` : "");

/* glomerulosa: round clusters (balls) of small cells, capillaries between */
const zg = (() => {
  let s = "";
  const cy = (Y.zg + Y.zf) / 2;
  [SX + 34, SX + 98, SX + 162].forEach((cx) => {
    s += `<circle cx="${cx}" cy="${cy}" r="25" fill="#FFE9A6" stroke="${INK}" stroke-width="1.4" opacity=".9"/>`;
    for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + 0.3; s += cell(cx + Math.cos(a) * 15, cy + Math.sin(a) * 15, 8, 8, "#FFF7DA"); }
  });
  [SX + 66, SX + 130].forEach((x) => { s += `<path d="M ${x} ${Y.zg + 4} C ${x + 4} ${cy - 8} ${x - 4} ${cy + 8} ${x} ${Y.zf - 4}" fill="none" stroke="${COL.sin}" stroke-width="3" stroke-linecap="round"/>`; });
  return s;
})();

/* fasciculata: straight vertical cords of big pale cells full of lipid droplets, sinusoids between */
const zf = (() => {
  let s = "";
  const n = 4, gap = 12, w = (SW - gap * (n + 1)) / n;
  for (let i = 0; i <= n; i++) { const x = SX + gap / 2 + i * (w + gap); s += `<path d="M ${r1(x)} ${Y.zf + 2} L ${r1(x)} ${Y.zr - 2}" stroke="${COL.sin}" stroke-width="4" stroke-linecap="round"/>`; }
  for (let i = 0; i < n; i++) {
    const x0 = SX + gap + i * (w + gap);
    const rows = 6, h = (Y.zr - Y.zf - 8) / rows;
    for (let j = 0; j < rows; j++) {
      const y0 = Y.zf + 4 + j * h;
      s += `<rect x="${r1(x0)}" y="${r1(y0 + 1)}" width="${r1(w)}" height="${r1(h - 2)}" rx="6" fill="#FBE7AE" stroke="${INK}" stroke-width="1.6"/>`;
      for (let k = 0; k < 4; k++) s += `<circle cx="${r1(x0 + 7 + rnd() * (w - 14))}" cy="${r1(y0 + 6 + rnd() * (h - 12))}" r="${r1(2.2 + rnd() * 1.3)}" fill="#FFFDF6" stroke="#D9B95E" stroke-width="1"/>`;
      s += `<circle cx="${r1(x0 + w / 2 + jit(3))}" cy="${r1(y0 + h / 2 + jit(2))}" r="3.6" fill="#8E6A84"/>`;
    }
  }
  return s;
})();

/* reticularis: an anastomosing net of cords around sinusoid holes */
const zr = (() => {
  let s = "";
  const holes = [[SX + 30, Y.zr + 18], [SX + 84, Y.zr + 14], [SX + 140, Y.zr + 20], [SX + 178, Y.zr + 12],
    [SX + 56, Y.zr + 42], [SX + 112, Y.zr + 44], [SX + 166, Y.zr + 44], [SX + 12, Y.zr + 46]];
  holes.forEach(([x, y]) => { s += `<ellipse cx="${r1(x + jit(3))}" cy="${r1(y + jit(2))}" rx="${r1(13 + jit(3))}" ry="${r1(8 + jit(2))}" fill="${COL.sin}" stroke="${INK}" stroke-width="1.6"/>`; });
  for (let i = 0; i < 14; i++) s += `<circle cx="${r1(SX + 10 + rnd() * (SW - 20))}" cy="${r1(Y.zr + 6 + rnd() * (Y.med - Y.zr - 12))}" r="2.6" fill="#8E6A84" opacity=".85"/>`;
  return s;
})();

/* medulla: clusters of big chromaffin cells around a vein, a sympathetic nerve coming in */
const med = (() => {
  let s = "";
  const vx = SX + 104, vy = Y.med + 46;
  s += `<path d="M ${SX + SW + 6} ${Y.med + 70} C ${SX + 170} ${Y.med + 62} ${SX + 150} ${Y.med + 70} ${SX + 138} ${Y.med + 58}" fill="none" stroke="var(--rsf-nerve)" stroke-width="5" stroke-linecap="round"/>`;
  const pts = [[SX + 22, Y.med + 20], [SX + 48, Y.med + 18], [SX + 30, Y.med + 46], [SX + 16, Y.med + 70], [SX + 46, Y.med + 72],
    [SX + 70, Y.med + 30], [SX + 64, Y.med + 60], [SX + 150, Y.med + 20], [SX + 176, Y.med + 22], [SX + 162, Y.med + 44],
    [SX + 130, Y.med + 24], [SX + 186, Y.med + 46], [SX + 132, Y.med + 76], [SX + 160, Y.med + 80], [SX + 98, Y.med + 14], [SX + 90, Y.med + 78]];
  pts.forEach(([x, y]) => { s += cell(x + jit(2), y + jit(2), 12, 10, COL.medCell); });
  s += `<ellipse cx="${vx}" cy="${vy}" rx="24" ry="16" fill="var(--rsf-vein)" stroke="${INK}" stroke-width="2.2"/>`;
  s += `<ellipse cx="${vx}" cy="${vy}" rx="15" ry="8" fill="#7FB2EF" opacity=".6"/>`;
  return s;
})();

/* boundaries between zones: gently wavy ink lines */
const edge = (y) => { let d = `M ${SX} ${y}`; for (let x = SX; x < SX + SW; x += 28) d += ` q 7 ${r1(-2 + jit(1))} 14 0 t 14 0`; return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="2" opacity=".55"/>`; };

const column = `
  <g clip-path="url(#__U__col)">
    ${bands}${fibers}${zg}${zf}${zr}${med}
    ${edge(Y.zg)}${edge(Y.zf)}${edge(Y.zr)}${edge(Y.med)}
  </g>
  <rect x="${SX}" y="${ST}" width="${SW}" height="${SB - ST}" rx="16" fill="none" stroke-width="3.2" ${O}/>`;

/* zoom lines from the box to the column */
const zoom = `
  <path d="M ${BX + BW} ${BY} L ${SX} ${ST + 10}" fill="none" stroke="var(--rsf-mute)" stroke-width="2" stroke-dasharray="6 5" stroke-linecap="round"/>
  <path d="M ${BX + BW} ${BY + BH} L ${SX} ${SB - 10}" fill="none" stroke="var(--rsf-mute)" stroke-width="2" stroke-dasharray="6 5" stroke-linecap="round"/>`;

const LX = 546, EX = SX + SW - 18;
const labels = [
  lab("A", LX, 30, EX, 29),
  lab("B", LX, 76, EX, 70),
  lab("C", LX, 166, EX, 166),
  lab("D", LX, 268, EX, 266),
  lab("E", LX, 344, EX, 336),
  lab("F", 38, 136, 84, 184)
].join("");

export default {
  id: "dxAdrenal",
  title: "The adrenal, outside in",
  key: [
    ["A", "Capsule: under it, the cortex makes steroids from cholesterol"],
    ["B", "Glomerulosa: aldosterone, salt; spared in pituitary failure. Conn: renin ↓, K⁺ ↓"],
    ["C", "Fasciculata: cortisol, sugar. Cushing: ACTH ↑ pituitary, ectopic; ↓ tumor, pills"],
    ["D", "Reticularis: androgens, sex"],
    ["E", "Medulla: 80% epinephrine, plus norepinephrine"],
    ["F", "Cortex: Addison: ACTH ↑, oral pigment, Na⁺ ↓, K⁺ ↑. Pituitary failure: no pigment"]
  ],
  svg: `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="The adrenal gland on the kidney, cut open, and a magnified column from the capsule through the zona glomerulosa, the thick zona fasciculata and the zona reticularis to the medulla.">
  <defs>
    <clipPath id="__U__g"><path d="${G}"/></clipPath>
    <clipPath id="__U__col"><rect x="${SX}" y="${ST}" width="${SW}" height="${SB - ST}" rx="16"/></clipPath>
  </defs>
  ${gland}
  ${zoom}
  ${box}
  ${column}
  ${labels}
</svg>`
};
