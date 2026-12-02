/* The diagnostic test's 2 by 2 table, for the Evidence-Based Dentistry chapter (EB-2).
   Drawn as a picture: the true state across the top (a decayed tooth: disease; a sound tooth: no disease), the test's
   result down the side (a test cassette showing two lines, positive, or one, negative), the four cells, the right
   answers in mint with a check and the wrong ones in pink with a cross, and each measure drawn as a fraction of cell
   chips where it is read: sensitivity and specificity under their columns (read down), the predictive values beside
   their rows (read across). The teeth and cassettes are only icons.
   What the labels and key say follows the course notes (out/src/eb.md, EB-2 topic 1 and the cram list): sensitivity
   TP/(TP+FN) for screening, specificity TN/(TN+FP) for confirming, PPV = a/(a+b) and NPV = d/(c+d) (a, b on the
   test-positive row; c, d on the test-negative row), PPV falling and NPV rising as prevalence falls.
   Sources (checked 2026-12-02; drawn anew, nothing copied):
   - StatPearls, "Diagnostic Testing Accuracy: Sensitivity, Specificity, Predictive Values and Likelihood Ratios"
     (NBK557491; read in search excerpts): results in a 2x2 table, sensitivity as true positives over everyone with the disease, specificity as
     true negatives over everyone without it, PPV as true positives over all positive results, A and B on the positive
     row. Settled the cells' places and the four fractions.
   - A published 2 x 2 accuracy table (PMC5714089, table 2): the test result in the rows and the disease status in the
     columns, the usual orientation. Settled which way the table runs.
   - MSD Manual Professional, "Understanding Medical Tests and Test Results": predictive values vary with the prevalence
     of disease in the population tested, sensitivity and specificity don't. Settled the prevalence line in the key.     */

const INK = "#3B2E3A";
const O = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
const HI = `fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"`;
const lab = (L, x1, y1, x2, y2) => `<g class="rsf-lab">` + (x2 === undefined ? "" :
  `<path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/>`) +
  `<circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;
const txt = (x, y, t, size = 19, a = "middle", fill = "var(--rsf-ink)", w = 800) =>
  `<text class="rsf-note" x="${x}" y="${y}" text-anchor="${a}" style="font-size:${size}px;font-weight:${w};fill:${fill}">${t}</text>`;

const GOOD = "var(--rsf-c)", BAD = "var(--rsf-d)", VIO = "#8A76D6", ORA = "#F59A1E";

/* the table */
const COL = [[110, 268], [276, 434]], ROW = [[100, 196], [204, 300]];
const cx = (c) => (COL[c][0] + COL[c][1]) / 2, cy = (r) => (ROW[r][0] + ROW[r][1]) / 2;

/* icons: a molar, sound or decayed; a test cassette with one or two lines; a check or a cross badge */
const molar = (x, y, decayed) => `<g transform="translate(${x} ${y})">
  <path d="M -16 -14 C -18 -22 -10 -26 -5 -22 C -2 -20 2 -20 5 -22 C 10 -26 18 -22 16 -14 C 15 -6 14 0 12 6 C 11 12 9 20 6 20 C 3 20 3 12 1 8 C 0 6 0 6 -1 8 C -3 12 -3 20 -6 20 C -9 20 -11 12 -12 6 C -14 0 -15 -6 -16 -14 Z"
    fill="var(--rsf-enamel)" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
  ${decayed ? `<path d="M -6 -19 C -2 -16 3 -16 6 -19 C 7 -12 3 -8 0 -8 C -3 -8 -7 -12 -6 -19 Z" fill="#6B4A3A" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
    : `<path d="M -11 -14 C -11 -18 -8 -20 -5 -19" ${HI}/>`}
</g>`;
const cassette = (x, y, pos) => `<g transform="translate(${x} ${y})">
  <rect x="-30" y="-12" width="60" height="24" rx="8" fill="var(--rsf-paper)" stroke="${INK}" stroke-width="2.6"/>
  <rect x="-10" y="-6" width="26" height="12" rx="3" fill="var(--rsf-fill)" stroke="${INK}" stroke-width="1.8"/>
  <path d="M 9 -4 L 9 4" stroke="#E5484D" stroke-width="3" stroke-linecap="round"/>
  ${pos ? `<path d="M -2 -4 L -2 4" stroke="#E5484D" stroke-width="3" stroke-linecap="round"/>` : ""}
  <circle cx="-21" cy="0" r="4" fill="var(--rsf-fill)" stroke="${INK}" stroke-width="1.8"/>
</g>`;
const badge = (x, y, ok) => `<circle cx="${x}" cy="${y}" r="13" fill="${ok ? "#3ECF7E" : "#E5484D"}" stroke="${INK}" stroke-width="2.4"/>` +
  (ok ? `<path d="M ${x - 6} ${y} L ${x - 1.5} ${y + 5} L ${x + 6.5} ${y - 5}" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path d="M ${x - 5} ${y - 5} L ${x + 5} ${y + 5} M ${x + 5} ${y - 5} L ${x - 5} ${y + 5}" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`);

/* the four cells */
const CELLS = [
  { r: 0, c: 0, ab: "TP", name: "true positive", ok: true },
  { r: 0, c: 1, ab: "FP", name: "false positive", ok: false },
  { r: 1, c: 0, ab: "FN", name: "false negative", ok: false },
  { r: 1, c: 1, ab: "TN", name: "true negative", ok: true }
];
const fill = { TP: GOOD, TN: GOOD, FP: BAD, FN: BAD };
const cells = CELLS.map((k) => {
  const [x0, x1] = COL[k.c], [y0, y1] = ROW[k.r];
  return `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="14" fill="${fill[k.ab]}" stroke-width="3" ${O}/>` +
    `<path d="M ${x0 + 12} ${y0 + 14} C ${x0 + 14} ${y0 + 9} ${x0 + 20} ${y0 + 7} ${x0 + 30} ${y0 + 7}" ${HI}/>` +
    badge(x1 - 20, y0 + 20, k.ok) +
    txt(cx(k.c), cy(k.r) + 8, k.ab, 40, "middle", "var(--rsf-ink)", 900) +
    txt(cx(k.c), cy(k.r) + 36, k.name, 17, "middle", "var(--rsf-mute)", 800);
}).join("");

const heads = `
  ${molar(cx(0) - 50, 52, true)}${txt(cx(0) - 24, 60, "Disease", 21, "start")}
  ${molar(cx(1) - 62, 52, false)}${txt(cx(1) - 36, 60, "No disease", 21, "start")}
  ${cassette(56, cy(0) - 16, true)}${txt(56, cy(0) + 26, "Test +", 21)}
  ${cassette(56, cy(1) - 16, false)}${txt(56, cy(1) + 26, "Test −", 21)}`;

/* a measure as a fraction of cell chips */
const chip = (x, y, ab) => `<rect x="${x - 21}" y="${y - 12}" width="42" height="24" rx="7" fill="${fill[ab]}" stroke="${INK}" stroke-width="2.2"/>` + txt(x, y + 6, ab, 16, "middle", "var(--rsf-ink)", 900);
const frac = (x, y, top, a, b, col) => `
  ${chip(x, y - 17, top)}
  <path d="M ${x - 54} ${y} L ${x + 54} ${y}" stroke="${col}" stroke-width="3.4" stroke-linecap="round"/>
  ${chip(x - 30, y + 17, a)}${txt(x, y + 23, "+", 18)}${chip(x + 30, y + 17, b)}`;

/* brackets: under each column (read down), beside each row (read across) */
const under = (c, col) => { const [x0, x1] = COL[c], y = 310; return `<path d="M ${x0 + 8} ${y - 4} L ${x0 + 8} ${y} L ${x1 - 8} ${y} L ${x1 - 8} ${y - 4} M ${(x0 + x1) / 2} ${y} L ${(x0 + x1) / 2} ${y + 6}" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`; };
const beside = (r, col) => { const [y0, y1] = ROW[r], x = 444; return `<path d="M ${x - 4} ${y0 + 8} L ${x} ${y0 + 8} L ${x} ${y1 - 8} L ${x - 4} ${y1 - 8} M ${x} ${(y0 + y1) / 2} L ${x + 6} ${(y0 + y1) / 2}" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`; };

const FY = 350, FX = [cx(0) + 14, cx(1) + 14], RX = 530;
const measures = `
  ${under(0, VIO)}${under(1, VIO)}${beside(0, ORA)}${beside(1, ORA)}
  ${frac(FX[0], FY, "TP", "TP", "FN", VIO)}
  ${frac(FX[1], FY, "TN", "TN", "FP", VIO)}
  ${frac(RX, cy(0) + 12, "TP", "TP", "FP", ORA)}
  ${frac(RX, cy(1) + 12, "TN", "TN", "FN", ORA)}`;

const labels = [
  lab("A", COL[0][0] + 12, FY),
  lab("B", COL[1][0] + 12, FY),
  lab("C", RX - 50, cy(0) - 14),
  lab("D", RX - 50, cy(1) - 14)
].join("");

export default {
  id: "dx2x2",
  title: "The 2 by 2 table",
  key: [
    ["A", "Sensitivity: TP ÷ (TP + FN), down the disease column. Screen with it"],
    ["B", "Specificity: TN ÷ (TN + FP), down the no-disease column. Confirm with it"],
    ["C", "PPV: TP ÷ (TP + FP), across the positive row. Falls when disease is rarer"],
    ["D", "NPV: TN ÷ (TN + FN), across the negative row. Rises. Sn, Sp don't change"]
  ],
  svg: `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="A 2 by 2 table: disease and no disease across the top, test positive and negative down the side; true positives, false positives, false negatives and true negatives in the cells; sensitivity and specificity read down the columns, the predictive values across the rows.">
  ${heads}
  ${cells}
  ${measures}
  ${labels}
</svg>`
};
