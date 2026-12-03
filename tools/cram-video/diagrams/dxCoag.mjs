/* The coagulation cascade and where the anticoagulants act (CR-4).
   Schematic: the classic cascade model (an intrinsic and an extrinsic arm meeting at factor X, then the common pathway
   to fibrin), the way the notes and the PT and aPTT teach it; the cell-based model's details (thrombin's feedback onto
   V, VIII and XI, factor XIII, the tissue factor complex also activating IX) are left out. Enzymes run down the middle;
   the substrates they cut (prothrombin, fibrinogen) feed in from the side.
   Sources, and what each settled:
   - OpenStax Pharmacology, 20.1 "Introduction to Clotting and Coagulation" (Fig 20.3, the coagulation cascade): XII
     activates XI, XI activates IX, IXa with VIIIa activates X; tissue factor with VIIa activates X; Xa makes thrombin
     from prothrombin; thrombin turns fibrinogen into fibrin. Vitamin K is needed to make II, VII, IX and X.
     Antithrombin inhibits Xa and thrombin. Platelets are activated through the cyclooxygenase pathway's thromboxane A2
     and through ADP on the P2Y12 receptor.
   - OpenStax Anatomy & Physiology 2e, 18.6 "Hemostasis" (LibreTexts copy): the extrinsic pathway started by tissue
     factor (factor III) from damaged tissue, the intrinsic by XII; both meeting at X; the common pathway to fibrin; the
     platelet plug held by fibrin.
   - Reviews of the oral anticoagulants (PMC4147091, PMC4485791): dabigatran a direct thrombin (IIa) inhibitor;
     rivaroxaban and apixaban direct Xa inhibitors; warfarin acting through vitamin K epoxide reductase on the vitamin
     K-dependent factors.
   What is labeled follows the course notes (out/src/cr.md, CR-4): the vitamin K factors and warfarin, heparin through
   antithrombin on thrombin and Xa, the -xabans on Xa, dabigatran on thrombin, aspirin on platelets; PT and aPTT. */

const INK = "#3B2E3A";
const f = (n) => Math.round(n * 10) / 10;
const note = (x, y, t, anchor = "start", cls = "") => `<text class="rsf-note${cls ? " " + cls : ""}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
const lab = (L, x1, y1, x2, y2) => `<g class="rsf-lab">${x2 !== undefined ? `<path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/>` : ""}<circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;
const block = (x, y) => `<g><circle cx="${x}" cy="${y}" r="12.5" fill="#E5484D" stroke="${INK}" stroke-width="2.8"/><path d="M${x - 6.5} ${y} L${x + 6.5} ${y}" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/></g>`;
/* a factor: a pill with its name; k adds the vitamin K badge on its upper right */
function pill(x, y, t, w, fill, k = false, small = false){
  const h = small ? 28 : 36;
  return `<g><rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${INK}" stroke-width="2.8"/>` +
    `<path d="M${f(x - w / 2 + h / 2)} ${f(y - h / 2 + 5)} L${f(x + w / 2 - h / 2)} ${f(y - h / 2 + 5)}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>` +
    `<text x="${x}" y="${f(y + (small ? 6 : 7))}" text-anchor="middle" style="font-size:${small ? 17 : 20}px;font-weight:900;fill:${INK}">${t}</text>` +
    (k ? kbadge(x + w / 2 - 6, y - h / 2 - 2) : "") + `</g>`;
}
const kbadge = (x, y) => `<g><circle cx="${f(x)}" cy="${f(y)}" r="10.5" fill="#FFD447" stroke="${INK}" stroke-width="2.4"/><text x="${f(x)}" y="${f(y + 5.5)}" text-anchor="middle" style="font-size:15px;font-weight:900;fill:${INK}">K</text></g>`;
/* an activation arrow: a line with an arrowhead at (x2,y2) */
function arrow(d, x2, y2, ang, color = INK){
  const a = ang * Math.PI / 180, L = 12, W = 7.5;
  const p = (dx, dy) => f(x2 + dx * Math.cos(a) - dy * Math.sin(a)) + " " + f(y2 + dx * Math.sin(a) + dy * Math.cos(a));
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M${p(0, 0)} L${p(-L, -W)} L${p(-L, W)} Z" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;
}
/* an inhibition: a line ending in a bar */
function inhibit(d, x2, y2, ang, color = "#2E8B72"){
  const a = ang * Math.PI / 180, W = 10;
  const p = (dx, dy) => f(x2 + dx * Math.cos(a) - dy * Math.sin(a)) + " " + f(y2 + dx * Math.sin(a) + dy * Math.cos(a));
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/><path d="M${p(0, -W)} L${p(0, W)}" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;
}

const IN = "#D9ECFB", EX = "#FFE6CF", CO = "#E4F5E9";
const zones = `
  <rect x="16" y="16" width="270" height="118" rx="18" fill="${IN}"/>
  <rect x="314" y="16" width="270" height="118" rx="18" fill="${EX}"/>
  <rect x="16" y="146" width="568" height="238" rx="18" fill="${CO}"/>`;

const cascade = [
  arrow("M86 84 L114 84", 120, 84, 0), arrow("M166 84 L194 84", 200, 84, 0),
  arrow("M244 128 C256 142 262 150 266 154", 270, 158, 50),
  arrow("M486 104 C476 140 390 156 338 158", 332, 159, 176),
  arrow("M300 176 L300 188", 300, 194, 90),
  arrow("M300 230 L300 246", 300, 252, 90), arrow("M236 241 L292 241", 297, 241, 0, "#7D6F7A"),
  arrow("M300 288 L300 304", 300, 310, 90), arrow("M238 298 L292 298", 297, 298, 0, "#7D6F7A")
].join("");
const inhib = [
  inhibit("M413 216 C390 214 364 212 342 212", 338, 212, 180),
  inhibit("M420 238 C396 246 366 262 342 270", 338, 271, 160)
].join("");
const factors = [
  pill(60, 84, "XII", 52, "#fff"), pill(140, 84, "XI", 52, "#fff"), pill(226, 84, "IX", 52, "#fff", true), pill(226, 118, "+ VIII", 70, "#F3EEF2", false, true),
  pill(398, 84, "Tissue factor", 148, "#fff"), note(485, 91, "+", "middle"), pill(526, 84, "VII", 56, "#fff", true),
  pill(300, 158, "X", 56, "#fff", true),
  pill(300, 212, "Xa", 64, "#BDE7CB"),
  pill(210, 241, "II", 52, "#fff", true),
  pill(300, 270, "IIa", 64, "#BDE7CB"),
  pill(172, 298, "Fibrinogen", 130, "#fff"),
  pill(488, 222, "Antithrombin", 150, "#CFEFE6")
].join("");

/* the clot: fibrin strands binding a platelet plug */
const plate = (x, y, r, rot) => `<g transform="rotate(${rot} ${x} ${y})"><path d="M${x - r} ${y} C${x - r} ${y - r * .7} ${x - r * .4} ${y - r * .85} ${x} ${y - r * .8} C${x + r * .5} ${y - r * .9} ${x + r} ${y - r * .6} ${x + r} ${y} C${x + r} ${y + r * .6} ${x + r * .4} ${y + r * .85} ${x} ${y + r * .8} C${x - r * .5} ${y + r * .9} ${x - r} ${y + r * .6} ${x - r} ${y} Z" fill="#D7CBF4" stroke="${INK}" stroke-width="2.6"/><circle cx="${f(x - r * .25)}" cy="${f(y - r * .1)}" r="${f(r * .18)}" fill="#A895E0"/><circle cx="${f(x + r * .3)}" cy="${f(y + r * .15)}" r="${f(r * .14)}" fill="#A895E0"/></g>`;
const STRANDS = "M338 332 C380 338 410 330 446 322 M336 322 C376 320 404 312 436 300 M420 272 C446 300 476 326 520 340 M470 274 C474 304 500 324 548 322 M410 344 C452 332 510 306 566 290 M450 268 C490 272 530 292 560 316";
const clot = `
  <path d="${STRANDS}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" opacity=".55"/>
  <path d="${STRANDS}" fill="none" stroke="#F2C94C" stroke-width="5" stroke-linecap="round"/>
  ${plate(456, 302, 22, -10)}${plate(510, 286, 20, 20)}${plate(530, 324, 21, -25)}${plate(474, 334, 16, 8)}
  ${pill(300, 328, "Fibrin", 78, "#FBE7A8")}`;

const legend = `${kbadge(38, 198)}${note(56, 204, "Needs vitamin K", "start", "mute")}${block(38, 226)}${note(56, 232, "Drug target", "start", "mute")}`;
const words = [note(30, 40, "Intrinsic · aPTT"), note(328, 40, "Extrinsic · PT/INR"), note(30, 172, "Common")].join("");
const blocks = [block(268, 212), block(268, 270), block(512, 268)].join("");

export default {
  id: "dxCoag",
  title: "The clotting cascade and its drugs",
  key: [
    ["A", "Vitamin K factors (II, VII, IX, X): warfarin"],
    ["B", "Antithrombin: heparin boosts it against Xa and thrombin"],
    ["C", "Factor Xa: the -xabans"],
    ["D", "Thrombin (IIa): dabigatran"],
    ["E", "Platelets: aspirin blocks COX-1"]
  ],
  svg: `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="The clotting cascade: the intrinsic arm (XII, XI, IX with VIII) and the extrinsic arm (tissue factor with VII) meet at factor X; Xa makes thrombin from prothrombin, thrombin makes fibrin from fibrinogen, and fibrin binds the platelet plug. Vitamin K factors, antithrombin, Xa, thrombin and platelets are marked as drug targets.">
  ${zones}${words}${cascade}${inhib}${clot}${factors}${blocks}${legend}
  ${lab("A", 300, 38, 251, 59)}${lab("B", 488, 172, 488, 204)}${lab("C", 392, 184, 330, 200)}${lab("D", 388, 288, 318, 284)}${lab("E", 566, 266, 528, 278)}
</svg>`
};
