/* IgG, the antibody monomer: two heavy and two light chains, their variable and constant domains, the hinge, Fab and Fc.

   Sources (what each settled; the drawing is new, not copied):
   - OpenStax Microbiology, 18.1 (Overview of specific adaptive immunity, through a search summary), and Kaiser,
     Microbiology (LibreTexts), 13.1B Antibody structure (read for this drawing): four chains held by disulfide (S-S) bonds; two identical heavy and two identical light
     chains (kappa or lambda); each arm is a Fab, whose far end holds the variable domains that bind antigen; the hinge
     is where the top of the Y joins the stem; the stem (the heavy chains' C-terminal halves) is the Fc, which binds
     receptors on phagocytes and NK cells and starts the classical complement pathway.
   - Vidarsson, Dekkers and Rispens, Front Immunol 2014;5:520 (IgG subclasses and allotypes; PMC4202688, its summary
     checked, the domain details from the standard immunology texts): the domain order (VL-CL on
     the light chain; VH-CH1-hinge-CH2-CH3 on the heavy chain), the light chain paired along the outer side of each arm,
     the heavy-heavy disulfides in the hinge, Fc-gamma receptors and C1q binding at the lower hinge and CH2, FcRn at the
     CH2-CH3 junction.
   - The course notes (out/src/f1.md, F1-7) decide what is named: V(D)J on the heavy chain, VJ on the light, one B cell
     one specificity, class switching changes only the constant region, FcRn across the placenta, opsonizing, ADCC, C1q.
   Schematic: domains drawn as equal pills, the arms at a fixed angle (the hinge lets them swing), two hinge
   disulfides (IgG1's number), one light-heavy disulfide per arm (its exact cysteine differs by subclass), and the
   antigen as a plain blob. */

const INK = "#3B2E3A", MUTE = "#7d6f7a";
const f = (n) => Math.round(n * 10) / 10;
const ANG = 44 * Math.PI / 180;
const W = 58, H = 63, G = 7;          // a domain; half the gap between a paired light and heavy domain
const OX = 21, OY = 224, OFF = 50;    // the arms' origins (300 -+ OX, OY); the constant domains start OFF up the arm
const Y1 = [-OFF - H, -OFF], Y2 = [-OFF - 2 * H - 8, -OFF - H - 8];   // constant (proximal) and variable (tip) spans
/* an arm's frame: the arm points up from its origin, the left arm leaning left, the right arm right */
const frame = (side) => {
  const ox = 300 + side * OX, a = side * ANG, c = Math.cos(a), s = Math.sin(a);
  return (x, y) => [f(ox + x * c - y * s), f(OY + x * s + y * c)];
};
const Lf = frame(-1), Rf = frame(1), UP = (x, y) => [x, y];
const V = ["#FFE27A", "#E9C34B"];   // variable domains (both chains): butter
const HC = ["#8CC4EE", "#5E9FD2"];  // heavy chain constant domains: blue
const LC = ["#F7A3BA", "#DD7E9B"];  // light chain constant domain: pink
const SS = "#F59A1E";               // disulfide bonds: orange
const pt = (T, x, y) => T(x, y).join(" ");

/* a domain pill in frame T, x0..x0+W by y0..y0+H: flat fill, a darker crescent on the lower right, a highlight on the
   upper left, the ink outline, and its name (VH, CL...) upright */
function dom(T, x0, y0, col, lab, sub){
  const r = 24, w = W, h = H, sx = x0 + w - 10;
  const outline = `M ${pt(T, x0 + r, y0)} L ${pt(T, x0 + w - r, y0)} A ${r} ${r} 0 0 1 ${pt(T, x0 + w, y0 + r)} L ${pt(T, x0 + w, y0 + h - r)} A ${r} ${r} 0 0 1 ${pt(T, x0 + w - r, y0 + h)} L ${pt(T, x0 + r, y0 + h)} A ${r} ${r} 0 0 1 ${pt(T, x0, y0 + h - r)} L ${pt(T, x0, y0 + r)} A ${r} ${r} 0 0 1 ${pt(T, x0 + r, y0)} Z`;
  const shade = `M ${pt(T, x0 + w - 7, y0 + 9)} A ${r} ${r} 0 0 1 ${pt(T, x0 + w, y0 + r)} L ${pt(T, x0 + w, y0 + h - r)} A ${r} ${r} 0 0 1 ${pt(T, x0 + w - r, y0 + h)} L ${pt(T, x0 + 15, y0 + h)} Q ${pt(T, sx, y0 + h - 3)} ${pt(T, sx, y0 + h - r)} L ${pt(T, sx, y0 + 19)} Q ${pt(T, sx, y0 + 13)} ${pt(T, x0 + w - 7, y0 + 9)} Z`;
  const hi = `M ${pt(T, x0 + 10, y0 + h - 25)} L ${pt(T, x0 + 10, y0 + 23)}`;
  const [cx, cy] = T(x0 + w / 2 - 2, y0 + h / 2);
  return `<path d="${outline}" fill="${col[0]}"/><path d="${shade}" fill="${col[1]}"/>` +
    `<path d="${hi}" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".75"/>` +
    `<path d="${outline}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
    `<text x="${f(cx - 2)}" y="${f(cy + 7)}" text-anchor="middle" font-size="20" font-weight="900" fill="${INK}">${lab}<tspan font-size="13" dy="3">${sub}</tspan></text>`;
}
/* a polypeptide strand (ink under color), a disulfide bond, a brace */
const strand = (d, col) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const bond = (a, b) => `<path d="M ${a.join(" ")} L ${b.join(" ")}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M ${a.join(" ")} L ${b.join(" ")}" stroke="${SS}" stroke-width="4.5" stroke-linecap="round"/>`;
function brace(a, b, n, w = 11, r = 12){
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const P = (t, k) => `${f(a[0] + u[0] * t + n[0] * k)} ${f(a[1] + u[1] * t + n[1] * k)}`;
  const m = len / 2;
  return `<path d="M ${P(0, 0)} Q ${P(0, w)} ${P(r, w)} L ${P(m - r, w)} Q ${P(m, w)} ${P(m, 2 * w)} Q ${P(m, w)} ${P(m + r, w)} L ${P(len - r, w)} Q ${P(len, w)} ${P(len, 0)}" fill="none" stroke="${MUTE}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/* one arm: the heavy chain on the inner side, the light chain on the outer side, bonded near the bottom */
function arm(T, side){
  const hx = side < 0 ? G : -G - W, lx = side < 0 ? -G - W : G;
  const link = (x) => `M ${pt(T, x, Y2[1] - 4)} L ${pt(T, x, Y1[0] + 4)}`;
  const by = Y1[1] - 13;
  return strand(link(hx + W / 2), HC[0]) + strand(link(lx + W / 2), LC[0]) +
    dom(T, hx, Y1[0], HC, "C", "H1") + dom(T, lx, Y1[0], LC, "C", "L") +
    dom(T, hx, Y2[0], V, "V", "H") + dom(T, lx, Y2[0], V, "V", "L") +
    bond(T(-G + 1, by), T(G - 1, by));
}

/* the stem: two heavy chains, CH2 over CH3 */
const SX = [300 - G - W, 300 + G], ST = 244;
const stemLinks = SX.map((x) => strand(`M ${x + W / 2} ${ST + H - 4} L ${x + W / 2} ${ST + H + 12}`, HC[0])).join("");
const stem = SX.map((x) => dom(UP, x, ST, HC, "C", "H2") + dom(UP, x, ST + H + 8, HC, "C", "H3")).join("");

/* the heavy chains from each arm's CH1 down through the hinge to CH2 */
const hingeStrand = (T, side) => {
  const hc = side < 0 ? G + W / 2 : -G - W / 2;
  const a = T(hc, Y1[1] - 6), b = T(hc, Y1[1] + 6), x = 300 + side * 8, sx = 300 + side * (G + W / 2);
  return strand(`M ${a.join(" ")} L ${b.join(" ")} C ${f(b[0] - side * 4)} ${f(b[1] + 12)}, ${x} ${f(b[1] + 8)}, ${x} ${f(b[1] + 24)} L ${x} ${ST - 22} C ${x} ${ST - 12}, ${sx} ${ST - 14}, ${sx} ${ST + 6}`, HC[0]);
};
const hb = Lf(G + W / 2, Y1[1] + 6);
const hTop = f(hb[1] + 30), hBot = ST - 26;
const hingeBonds = bond([293, hTop], [307, hTop]) + bond([293, hBot], [307, hBot]);

/* the antigen, held between VH and VL at the left arm's tip */
const ag = Lf(0, Y2[0] - 25);
const aP = (dx, dy) => `${f(ag[0] + dx)} ${f(ag[1] + dy)}`;
const antigen = `<path d="M ${aP(-29, 3)} C ${aP(-33, -21)}, ${aP(-9, -35)}, ${aP(12, -27)} C ${aP(35, -19)}, ${aP(37, 6)}, ${aP(23, 16)} C ${aP(16, 21)}, ${aP(16, 27)}, ${aP(9, 29)} C ${aP(2, 31)}, ${aP(-4, 25)}, ${aP(-6, 20)} C ${aP(-17, 21)}, ${aP(-27, 15)}, ${aP(-29, 3)} Z" fill="#7EDBA4"/>` +
  `<path d="M ${aP(14, -17)} C ${aP(28, -10)}, ${aP(30, 6)}, ${aP(19, 13)} C ${aP(13, 17)}, ${aP(12, 23)}, ${aP(7, 24)}" stroke="#4FB57C" stroke-width="8" stroke-linecap="round" fill="none"/>` +
  `<path d="M ${aP(-29, 3)} C ${aP(-33, -21)}, ${aP(-9, -35)}, ${aP(12, -27)} C ${aP(35, -19)}, ${aP(37, 6)}, ${aP(23, 16)} C ${aP(16, 21)}, ${aP(16, 27)}, ${aP(9, 29)} C ${aP(2, 31)}, ${aP(-4, 25)}, ${aP(-6, 20)} C ${aP(-17, 21)}, ${aP(-27, 15)}, ${aP(-29, 3)} Z" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M ${aP(-19, -4)} Q ${aP(-15, -19)} ${aP(0, -23)}" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".75"/>`;

/* braces: the right arm (one Fab) and the stem (the Fc) */
const nR = [Math.cos(ANG), Math.sin(ANG)];          // the right arm's outward normal
const fabA = Rf(G + W + 8, Y1[1] - 2), fabB = Rf(G + W + 8, Y2[0] + 2);
const fabBrace = brace(fabA, fabB, nR);
const fabTip = Rf(G + W + 8 + 22, (Y1[1] + Y2[0]) / 2);
const fcX = SX[0] - 10, fcBrace = brace([fcX, ST + 2 * H + 6], [fcX, ST + 2], [-1, 0]);
const fcTip = [fcX - 22, ST + H + 4];

const lab = (L, d, p) => `<g class="rsf-lab">${p ? `<path class="rsf-lead" d="M ${d[0]} ${d[1]} L ${p[0]} ${p[1]}"/><circle class="rsf-dot" cx="${p[0]}" cy="${p[1]}" r="4"/>` : ""}<circle class="rsf-disc" cx="${d[0]}" cy="${d[1]}" r="17"/><text x="${d[0]}" y="${d[1] + 8}">${L}</text></g>`;
const cleft = Lf(0, Y2[0] + 4), lightC = Lf(-G - W - 1, Y1[0] + H / 2);
const away = (p, n, k) => [f(p[0] + n[0] * k), f(p[1] + n[1] * k)];

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="An IgG antibody: a Y of two heavy and two light chains; the variable domains at the arm tips form the antigen-binding sites; the hinge, with its disulfide bonds, joins the two Fab arms to the Fc stem">
${fabBrace}${fcBrace}
${hingeStrand(Lf, -1)}${hingeStrand(Rf, 1)}${hingeBonds}${stemLinks}
${arm(Lf, -1)}${arm(Rf, 1)}
${stem}
${antigen}
<text class="rsf-note mute" x="${f(ag[0] - 40)}" y="${f(ag[1] - 10)}" text-anchor="end">Antigen</text>
${lab("A", [58, 160], [cleft[0] - 7, cleft[1] + 5])}
${lab("B", [58, 262], lightC)}
${lab("C", [470, 340], [SX[1] + W, 340])}
${lab("D", away(fabTip, nR, 26), null)}
${lab("E", [300, 92], [300, hTop - 8])}
${lab("F", [fcTip[0] - 24, fcTip[1]], null)}
</svg>`;

export default {
  id: "dxAntibody",
  title: "IgG: the antibody's parts",
  key: [
    ["A", "Antigen-binding site: the tip of each arm, VH and VL together"],
    ["B", "Light chain (κ or λ): VL + CL"],
    ["C", "Heavy chain (γ): VH, CH1, hinge, CH2, CH3"],
    ["D", "Fab: one arm, binds antigen"],
    ["E", "Hinge: flexible; disulfide bonds join the heavy chains"],
    ["F", "Fc: the stem; Fc receptors, C1q, FcRn"]
  ],
  svg
};
