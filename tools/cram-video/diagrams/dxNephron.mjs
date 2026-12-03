/* The nephron as one tube, in order, with each diuretic's site (RN-2, RN-5).
   Schematic: one juxtamedullary-style nephron drawn flat in a frontal plane, the cortex above, the medulla below;
   the tube's widths (thick PCT and TAL, thin limbs, wide collecting duct) and its path are true to the sources, its
   lengths and the medulla's depth are not to scale.
   Sources, and what each settled:
   - OpenStax Anatomy & Physiology 2e, 25.5 "Microscopic Anatomy of the Kidney" (LibreTexts copy): the order of the
     segments; the descending limb's long thin part and the ascending limb's short thin then long thick parts; the DCT's
     start touching its own corpuscle's arterioles where they meet Bowman's capsule (the macula densa) and the JG cells in
     the afferent arteriole's wall; several nephrons draining into one collecting duct, which runs down the medulla to
     a papilla.
   - Wikipedia, "Nephron" (checked against the above): the corpuscle, PCT and DCT in the cortex, the loop dipping into
     the medulla and its ascending limb returning to the cortex; the vascular pole (afferent and efferent arterioles)
     and the urinary pole (the PCT's start) on opposite sides of the capsule; the collecting duct system from the
     cortex deep into the medulla.
   - OpenStax Pharmacology, 34.1 "Introduction to Diuretics" (Fig 34.2): loops at the thick ascending limb, thiazides
     at the DCT, potassium-sparing at the collecting tubule. The carbonic anhydrase inhibitor at the proximal tubule and
     every transporter's name follow the course notes (out/src/rn.md, RN-2 and RN-5), which agree.
   What is labeled follows the notes: the segments, what each moves, the diuretic sites, ADH on the collecting duct. */

const INK = "#3B2E3A";
const f = (n) => Math.round(n * 10) / 10;

/* a block arrow from (x1,y1) to (x2,y2): flat fill, ink outline */
function arrow(x1, y1, x2, y2, fill, sw = 9, hw = 22, hl = 16){
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const bx = x2 - ux * hl, by = y2 - uy * hl;
  const P = [[x1 + nx * sw / 2, y1 + ny * sw / 2], [bx + nx * sw / 2, by + ny * sw / 2], [bx + nx * hw / 2, by + ny * hw / 2], [x2, y2],
    [bx - nx * hw / 2, by - ny * hw / 2], [bx - nx * sw / 2, by - ny * sw / 2], [x1 - nx * sw / 2, y1 - ny * sw / 2]];
  return `<path d="M${P.map((p) => f(p[0]) + " " + f(p[1])).join(" L")} Z" fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
}
/* a drug's site: a red stop disc with a white bar */
const block = (x, y) => `<g><circle cx="${x}" cy="${y}" r="12.5" fill="#E5484D" stroke="${INK}" stroke-width="2.8"/><path d="M${x - 6.5} ${y} L${x + 6.5} ${y}" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/></g>`;
const note = (x, y, t, anchor = "start", cls = "") => `<text class="rsf-note${cls ? " " + cls : ""}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
const lab = (L, x1, y1, x2, y2) => `<g class="rsf-lab">${x2 !== undefined ? `<path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/>` : ""}<circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;

/* the tube, segment by segment, in flow order: [path, width, light fill, shade]. Each is drawn as an ink outline, its
   shade (the side away from the light, lower right), its light fill nudged toward the light, and a white highlight;
   the color bands end square at a joint so one segment never bulges over the next, and the outlines go down first so
   the tube reads as one. */
const PCT = "M210 112 C194 112 192 86 178 82 C160 74 152 108 132 108 C110 108 116 62 94 60 C70 58 62 96 74 114 C86 132 116 132 138 132 C162 132 182 134 188 156 L192 200";
const LOOP = "M192 200 L226 320 C232 344 268 344 272 320 L284 280";
const TAL = "M284 280 L310 160 C314 130 310 100 305 82";
const DCT = "M305 82 C301 64 320 58 336 68 C354 80 346 118 364 130 C384 144 406 120 396 96 C388 76 410 56 430 64 C452 72 446 110 454 128 C462 146 484 138 486 120 C487 108 488 100 492 96";
const CD = "M494 52 L494 312";
const SEG = [
  [[LOOP, 10, "#B3DAF7", "#7DB6E4", true]],                       // the thin limbs first: the thick parts end over them
  [[PCT, 20, "#A7E2BC", "#6FC394", true]],
  [[TAL, 19, "#FAC478", "#E59A3C", true], [DCT, 18, "#CEC1F3", "#A08ADF", false, DCT.slice(0, DCT.indexOf(" C462"))], [CD, 28, "#FFE68A", "#EDC24A", true]]
];
const band = (d, w, c, k, cap, dx = 0) => `<path d="${d}"${dx ? ` transform="translate(${-dx} ${-dx})"` : ""} fill="none" stroke="${c}" stroke-width="${f(w * k)}" stroke-linecap="${cap ? "round" : "butt"}" stroke-linejoin="round"/>`;
const tubes = SEG.map((layer) =>
  layer.map(([d, w]) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"/>`).join("") +
  layer.map(([d, w, c, sh, cap]) => band(d, w, sh, 1, cap) + band(d, w, c, 0.66, cap, f(w * 0.12))).join("") +
  layer.filter(([, w]) => w >= 17).map(([d, w, , , , hi]) => `<path d="${hi || d}" transform="translate(${-f(w * 0.2)} ${-f(w * 0.2)})" fill="none" stroke="#fff" stroke-width="${f(w * 0.14)}" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>`).join("")
).join("");

/* the corpuscle: Bowman's capsule round its glomerulus; the vascular pole at its upper right, where the afferent
   arteriole comes in and the efferent leaves, and where the tubule's own macula densa touches the afferent */
const AFF = "M336 26 C318 40 298 56 272 82";
const EFF = "M260 74 C254 56 246 42 230 28";
const corpuscle = `
  <path d="${AFF}" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/>
  <path d="${AFF}" fill="none" stroke="#E5484D" stroke-width="11" stroke-linecap="round"/>
  <path d="${EFF}" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
  <path d="${EFF}" fill="none" stroke="#C4242A" stroke-width="7" stroke-linecap="round"/>
  <path d="M328 34 C314 45 302 55 292 64" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".6"/>
  <circle cx="244" cy="108" r="37" fill="#FFF7E2" stroke="${INK}" stroke-width="3"/>
  <circle cx="244" cy="108" r="29.5" fill="none" stroke="#EDE3CF" stroke-width="2.5"/>
  <g fill="#E5484D" stroke="${INK}" stroke-width="2.2">
    <circle cx="233" cy="97" r="10"/><circle cx="254" cy="93" r="10"/><circle cx="261" cy="112" r="10"/>
    <circle cx="244" cy="124" r="10"/><circle cx="227" cy="116" r="10"/><circle cx="244" cy="108" r="9"/>
  </g>
  <path d="M227 93 C229 89 233 88 236 89 M249 88 C251 85 255 84 258 86" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".6"/>`;

/* the cortex and the medulla (its gradient is the real one: about 300 mOsm/kg at the top, up to 1,200 at the papilla) */
const ground = `
  <defs><linearGradient id="__U__med" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3E2"/><stop offset="1" stop-color="#F8C894"/></linearGradient></defs>
  <path d="M16 34 Q16 16 34 16 L566 16 Q584 16 584 34 L584 206 L16 206 Z" fill="#FBE7EE"/>
  <path d="M16 206 L584 206 L584 366 Q584 384 566 384 L34 384 Q16 384 16 366 Z" fill="url(#__U__med)"/>
  <path d="M16 206 L584 206" stroke="#CBBFC8" stroke-width="2.5" stroke-dasharray="9 7"/>
  <rect x="16" y="16" width="568" height="368" rx="18" fill="none" stroke="#CBBFC8" stroke-width="2.5"/>`;

/* what each segment moves, and where each diuretic blocks it */
const moves = [
  arrow(102, 142, 102, 198, "#A7E2BC"),                     // PCT: bulk reabsorption
  arrow(201, 266, 160, 266, "#B3DAF7"), arrow(212, 306, 171, 306, "#B3DAF7"),   // thin descending: water out
  arrow(303, 244, 350, 244, "#FAC478"),                     // TAL: Na-K-2Cl out
  arrow(394, 146, 394, 200, "#CEC1F3"),                     // DCT: NaCl out
  arrow(510, 236, 560, 236, "#FFE68A"),                     // collecting duct: Na+ out to the blood (ENaC)
  arrow(479, 270, 435, 270, "#B3DAF7"), arrow(479, 302, 435, 302, "#B3DAF7"),   // collecting duct: water out, with ADH
  arrow(564, 294, 514, 294, "#F7A3BA")                      // ADH on the duct
].join("");
const words = [
  note(50, 39, "Cortex", "start", "mute"), note(50, 230, "Medulla", "start", "mute"),
  note(116, 170, "Na⁺", "start"), note(116, 192, "H₂O", "start"),
  note(152, 292, "H₂O", "end"),
  note(356, 251, "Na⁺ K⁺ 2Cl⁻", "start"),
  note(377, 190, "NaCl", "end"),
  note(538, 214, "Na⁺", "middle"),
  note(429, 293, "H₂O", "end"),
  note(539, 272, "ADH", "middle"),
  note(62, 343, "Diuretic site", "start", "mute"),
  note(478, 338, "Urine", "end", "mute")
].join("");
const blocks = [block(102, 158), block(325, 244), block(394, 162), block(525, 236), block(40, 336)].join("");
const urine = arrow(494, 320, 494, 344, "#FFE68A", 9, 20, 11);

export default {
  id: "dxNephron",
  title: "The nephron and its diuretics",
  key: [
    ["A", "Glomerulus: filtration into Bowman's capsule"],
    ["B", "Proximal tubule: ~65% of Na⁺ and water · acetazolamide, flozins"],
    ["C", "Thin descending limb: water out, no NaCl"],
    ["D", "Thick ascending limb: NKCC2, no water · loop diuretics"],
    ["E", "Distal convoluted tubule: NCC · thiazides"],
    ["F", "Collecting duct: ENaC, ADH water channels · K⁺-sparing"]
  ],
  svg: `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="A nephron drawn as one tube from the glomerulus in the cortex, down the loop into the medulla, back up to the distal tubule beside its own glomerulus, and into the collecting duct, with the diuretics' sites marked.">
  ${ground}
  ${moves}${urine}${tubes}${corpuscle}${blocks}${words}
  ${lab("A", 244, 178, 244, 148)}${lab("B", 46, 158, 66, 126)}${lab("C", 160, 232, 199, 232)}${lab("D", 252, 226, 293, 238)}${lab("E", 440, 182, 459, 149)}${lab("F", 548, 150, 510, 150)}
</svg>`
};
