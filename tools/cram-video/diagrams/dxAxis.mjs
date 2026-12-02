/* The hypothalamic-pituitary-adrenal axis, for the Heme & Endo chapter (HE-1).
   Schematic: a head in profile with the hypothalamus and pituitary circled and enlarged in an inset, an arrow of ACTH
   down to a kidney with its adrenal, and cortisol's negative feedback back up to both, which an outside steroid pulls
   the same way. Not to scale (the pituitary is drawn many times life size; the kidney is not in the head's scale).
   What the labels and key say follows the course notes (out/src/he.md, HE-1): CRH, ACTH, cortisol, feedback on CRH and
   ACTH, and the suppressed axis of long-term steroids.
   Sources (checked 2026-12-02; drawn anew, nothing copied):
   - OpenStax Anatomy & Physiology 2e, 17.3 The Pituitary Gland and Hypothalamus (read): the pituitary in the sphenoid's
     cradle (the sella) under the hypothalamus on its stalk, the infundibulum; the anterior lobe glandular, the posterior
     lobe neural tissue continuous with the hypothalamus; the portal capillaries in the stalk carrying releasing hormones
     (CRH) to the anterior lobe without entering the systemic circulation; ACTH released under CRH. Settled the inset
     (hypothalamus above, stalk, the posterior lobe behind, the anterior lobe in front, toward the face) and CRH's path.
   - OpenStax A&P 2e, 17.6 The Adrenal Glands (read): the adrenal on top of the kidney in its capsule; ACTH drives the cortex
     to make cortisol. Settled the adrenal as a cap on the kidney's upper pole, a yellow cortex around a darker medulla.
   - NCBI Bookshelf on glucocorticoid therapy and adrenal insufficiency (NBK279047), StatPearls (adrenal insufficiency;
     corticosteroids) and a review of glucocorticoid-induced adrenal insufficiency (PMC10257969), read in search
     excerpts: outside glucocorticoids
     lower CRH and ACTH by the same negative feedback, and long use leaves the ACTH-dependent cortex atrophic. Settled
     that the pill joins cortisol's own feedback line, which ends on both the hypothalamus and the anterior pituitary.  */

const INK = "#3B2E3A", RED = "#E5484D", ORANGE = "#F59A1E", PINK = "#E07090";
const O = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
const HI = `fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"`;
const lab = (L, x1, y1, x2, y2) => `<g class="rsf-lab">` + (x2 === undefined ? "" :
  `<path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/>`) +
  `<circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;
const note = (x, y, t, a = "middle") => `<text class="rsf-note" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;

/* the inset: a circle around the hypothalamus and pituitary */
const IX = 330, IY = 132, IR = 116;
/* where they sit in the small head */
const SX = 124, SY = 113, SR = 12;

/* the two outer tangents from the small circle to the inset (the zoom lines) */
function tangents(){
  const dx = IX - SX, dy = IY - SY, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos((IR - SR) / d);
  const r = (v) => Math.round(v * 10) / 10;
  return [1, -1].map((s) => { const t = a + s * b; return [SX + SR * Math.cos(t), SY + SR * Math.sin(t), IX + IR * Math.cos(t), IY + IR * Math.sin(t)].map(r); })
    .map(([x1, y1, x2, y2]) => [x1, y1, x2, y2]);
}
const zoom = tangents().map(([x1, y1, x2, y2]) =>
  `<path d="M ${x1} ${y1} L ${x2} ${y2}" fill="none" stroke="var(--rsf-mute)" stroke-width="2" stroke-dasharray="6 5" stroke-linecap="round"/>`).join("");

/* the head and shoulders, facing right */
const HEAD = "M 100 26 C 140 22 172 38 184 70 C 190 86 190 98 188 108 L 186 116 C 194 126 202 134 205 141 C 206 145 200 148 191 149 " +
  "C 193 153 194 156 192 159 C 189 161 188 163 190 166 C 192 170 191 174 188 177 C 189 184 187 191 181 195 C 172 200 160 202 150 204 " +
  "C 148 216 148 230 150 242 C 172 252 204 262 222 282 C 232 294 236 316 236 340 C 236 348 230 352 222 352 L 34 352 " +
  "C 26 352 22 348 22 340 C 22 316 28 294 40 280 C 52 266 70 254 84 244 C 86 230 85 218 82 206 C 60 196 40 178 32 152 " +
  "C 24 126 26 90 44 62 C 58 42 76 30 100 26 Z";
const BRAIN = "M 168 100 C 176 92 180 78 174 64 C 166 46 148 36 124 34 C 98 32 70 38 54 56 C 40 72 36 92 42 110 " +
  "C 52 116 64 116 74 114 C 86 122 100 128 116 126 C 126 118 140 110 152 108 C 158 106 164 104 168 100 Z";
const CEREB = "M 46 116 C 50 132 66 142 84 140 C 98 138 104 128 100 120 C 90 118 80 116 74 114 C 64 116 54 117 46 116 Z";
const STEM = "M 104 124 C 110 140 110 160 104 184 L 100 244 L 88 244 L 90 186 C 94 162 94 140 88 122 Z";

const head = `<g transform="translate(-4 0)">
  <path d="${HEAD}" fill="var(--rsf-skin)" stroke-width="3" ${O}/>
  <path d="M 222 282 C 232 294 236 316 236 340 C 236 348 230 352 222 352 L 200 352 C 212 330 214 300 206 278 Z" fill="var(--rsf-skin-line)" opacity=".35"/>
  <path d="M 40 290 C 46 276 58 266 70 258" ${HI}/>
  <path d="M 84 244 C 110 252 132 252 150 242" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>
  <path d="${STEM}" fill="var(--rsf-e)" stroke-width="2.5" ${O}/>
  <path d="${CEREB}" fill="var(--rsf-e)" stroke-width="2.5" ${O}/>
  <path d="M 58 126 C 70 132 84 132 94 127 M 64 134 C 74 137 84 136 92 133" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>
  <path d="${BRAIN}" fill="var(--rsf-e)" stroke-width="3" ${O}/>
  <path d="M 70 50 C 84 60 82 76 96 80 M 118 44 C 112 58 126 66 120 80 M 150 54 C 140 64 150 76 142 88 M 58 88 C 70 92 76 102 92 100"
    fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" opacity=".4"/>
  <path d="M 66 48 C 82 38 102 36 118 38" ${HI}/>
  <path d="M 166 106 C 174 104 180 106 184 110 M 170 112 C 174 116 180 116 184 112" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M 172 156 C 178 158 184 158 188 156" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
  <circle cx="${SX + 3}" cy="${SY - 4}" r="4.5" fill="var(--rsf-d)" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="${SX + 6}" cy="${SY + 5}" r="4" fill="#FFC98F" stroke="${INK}" stroke-width="1.5"/>
  </g>
  <circle cx="${SX}" cy="${SY}" r="${SR}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;

/* inside the inset: the brain's base with the hypothalamus, the stalk and posterior lobe (one neural piece), the
   anterior lobe in front of it, both in the sella */
const inset = `
  <circle cx="${IX}" cy="${IY}" r="${IR}" fill="var(--rsf-paper)"/>
  <g clip-path="url(#__U__inset)">
    <path d="M 200 6 L 452 6 L 452 72 C 430 78 412 70 394 76 C 382 80 374 84 362 86 L 282 86 C 268 82 258 76 242 74 C 226 72 214 78 200 76 Z"
      fill="var(--rsf-e)" stroke-width="3" ${O}/>
    <path d="M 226 38 C 242 46 254 40 270 50 M 380 42 C 396 50 412 44 430 52 M 304 24 C 314 32 328 30 338 38" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" opacity=".35"/>
    <path d="M 228 172 C 228 158 238 150 248 152 C 258 154 262 164 260 178 C 258 214 282 234 332 236 C 380 236 404 214 410 190 C 412 178 420 172 430 174 C 442 176 448 184 448 196 L 456 300 L 228 300 Z"
      fill="var(--rsf-bone)" stroke="var(--rsf-bone-line)" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M 236 172 C 236 164 240 158 246 158" fill="none" stroke="var(--rsf-bone-hi)" stroke-width="3" stroke-linecap="round"/>
    <path d="M 270 214 C 284 236 306 244 334 246" fill="none" stroke="var(--rsf-bone-lo)" stroke-width="5" stroke-linecap="round"/>
  </g>
  <g transform="translate(0 -6)">
  <path d="M 308 98 L 338 98 C 334 118 330 138 326 158 C 332 172 330 196 318 208 C 306 220 284 220 274 206 C 262 190 268 168 284 162 C 294 158 300 158 302 156 C 304 136 306 118 308 98 Z"
    fill="var(--rsf-e)" stroke-width="3" ${O}/>
  <path d="M 278 184 C 280 174 286 168 294 166" ${HI}/>
  </g>
  <path d="M 274 80 C 278 62 302 52 324 52 C 348 52 368 64 370 82 C 366 100 346 108 324 108 C 300 108 278 98 274 80 Z"
    fill="var(--rsf-d)" stroke-width="3" ${O}/>
  <path d="M 284 72 C 292 62 308 57 324 57" ${HI}/>
  <path d="M 302 78 C 312 84 322 94 330 104 M 336 70 C 336 82 334 94 330 104" fill="none" stroke="#D96A8C" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="302" cy="78" r="6.5" fill="#F7A3BA" stroke="${INK}" stroke-width="2"/>
  <circle cx="336" cy="70" r="6.5" fill="#F7A3BA" stroke="${INK}" stroke-width="2"/>
  <g transform="translate(0 -6)">
  <path d="M 324 180 C 330 162 348 152 368 152 C 396 152 412 172 410 196 C 408 220 386 234 360 232 C 338 230 320 212 324 180 Z"
    fill="#FFC98F" stroke-width="3" ${O}/>
  <path d="M 400 184 C 406 204 398 222 380 228 C 394 218 400 204 400 184 Z" fill="${ORANGE}" opacity=".4"/>
  <path d="M 334 174 C 340 164 352 158 366 158" ${HI}/>
  <path d="M 331 106 C 334 122 336 136 342 154" fill="none" stroke="var(--rsf-art)" stroke-width="3.4" stroke-linecap="round"/>
  ${[[352, 192], [370, 184], [366, 208], [386, 202], [348, 214], [388, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${ORANGE}" stroke="${INK}" stroke-width="1.4"/>`).join("")}
  </g>
  <path d="M 350 110 C 356 120 360 130 362 140" fill="none" stroke="${PINK}" stroke-width="4.5" stroke-linecap="round" marker-end="url(#__U__pk)"/>
  <circle cx="${IX}" cy="${IY}" r="${IR}" fill="none" stroke-width="3.5" ${O}/>`;

/* the kidney (hilum to the right) with its adrenal on the upper pole */
const KX = 478, KY = 322, KS = 1.08;
const k = (pts) => pts.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${Math.round((KX + KS * x) * 10) / 10} ${Math.round((KY + KS * y) * 10) / 10}`);
const kidney = `
  <path d="M ${k("38 -8 L 64 -11")}" fill="none" stroke="var(--rsf-art)" stroke-width="6" stroke-linecap="round"/>
  <path d="M ${k("38 4 L 64 6")}" fill="none" stroke="var(--rsf-vein)" stroke-width="6" stroke-linecap="round"/>
  <path d="M ${k("32 16 C 44 26 46 38 44 50")}" fill="none" stroke="var(--rsf-line)" stroke-width="5" stroke-linecap="round"/>
  <path d="M ${k("4 -54 C -26 -56 -40 -30 -38 0 C -36 32 -18 52 6 50 C 28 48 40 34 36 18 C 24 14 22 -6 34 -12 C 38 -36 30 -52 4 -54 Z")}"
    fill="var(--rsf-musc)" stroke-width="3" ${O}/>
  <path d="M ${k("-32 22 C -24 42 -6 52 12 48 C -2 44 -20 36 -32 22 Z")}" fill="var(--rsf-musc-line)" opacity=".45"/>
  <path d="M ${k("-28 -30 C -24 -42 -14 -48 -2 -49")}" ${HI}/>
  <path d="M ${k("-28 -46 C -24 -72 -8 -90 0 -94 C 12 -88 30 -70 30 -44 C 12 -54 -12 -54 -28 -46 Z")}" fill="var(--rsf-gland)" stroke-width="3" ${O}/>
  <path d="M ${k("-12 -54 C -10 -66 -4 -74 0 -77 C 6 -72 12 -64 14 -54 C 6 -56 -4 -56 -12 -54 Z")}" fill="#C98B81" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M ${k("-21 -54 C -18 -68 -10 -80 -3 -86")}" ${HI}/>`;
const APEX = [KX, Math.round(KY - KS * 94)];

/* the hormones: ACTH out to the adrenal, cortisol's feedback straight up from it, the pill joining it */
const dash = `fill="none" stroke="${RED}" stroke-width="4.5" stroke-dasharray="11 8" stroke-linecap="round"`;
const bar = (x, y) => `<path d="M ${x} ${y - 12} L ${x} ${y + 12}" stroke="${RED}" stroke-width="5.5" stroke-linecap="round"/>`;
const minus = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="${RED}" stroke="${INK}" stroke-width="2.2"/><path d="M ${x - 5.5} ${y} L ${x + 5.5} ${y}" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`;
const flows = `
  <path d="M 402 214 C 420 230 434 240 448 246" fill="none" stroke="${ORANGE}" stroke-width="5.5" stroke-linecap="round" marker-end="url(#__U__or)"/>
  <path d="M ${APEX[0]} ${APEX[1] - 6} L ${APEX[0]} 102 C ${APEX[0]} 92 ${APEX[0] - 6} 86 ${APEX[0] - 16} 86 L 374 86" ${dash}/>
  <path d="M ${APEX[0]} 190 L 412 190" ${dash}/>
  ${bar(370, 86)}${bar(410, 190)}
  ${minus(446, 86)}${minus(450, 190)}
  <path d="M 530 60 C 506 70 488 80 482 96" ${dash}/>
  <g transform="rotate(-30 550 42)">
    <rect x="522" y="28" width="56" height="28" rx="14" fill="var(--rsf-paper)" stroke-width="3" ${O}/>
    <path d="M 550 28 L 564 28 C 572 28 578 34 578 42 C 578 50 572 56 564 56 L 550 56 Z" fill="#3FA7E0" stroke-width="3" ${O}/>
    <path d="M 530 36 C 534 33 540 32 544 32" ${HI}/>
  </g>`;

const words = `
  ${note(378, 136, "CRH", "start")}
  ${note(404, 278, "ACTH")}
  ${note(500, 214, "Cortisol", "start")}`;

const labels = [
  lab("A", 250, 122, 284, 96),
  lab("B", 322, 300, 362, 226),
  lab("C", 548, 262, 502, 258),
  lab("D", APEX[0], 142),
  lab("E", 562, 106, 556, 62)
].join("");

export default {
  id: "dxAxis",
  title: "The HPA axis and adrenal suppression",
  key: [
    ["A", "Hypothalamus: CRH, down the pituitary stalk's portal vessels"],
    ["B", "Anterior pituitary: ACTH, out into the blood"],
    ["C", "Adrenal cortex: cortisol"],
    ["D", "Negative feedback: cortisol shuts off CRH and ACTH"],
    ["E", "Outside steroids: the same brake; the axis sleeps, the cortex rests. Taper"]
  ],
  svg: `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="The hypothalamic-pituitary-adrenal axis: the hypothalamus sends CRH down the pituitary stalk to the anterior pituitary, which sends ACTH in the blood to the adrenal cortex on top of the kidney; cortisol feeds back to shut off both, and an outside steroid pill does the same.">
  <defs>
    <clipPath id="__U__inset"><circle cx="${IX}" cy="${IY}" r="${IR}"/></clipPath>
    <marker id="__U__or" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="${ORANGE}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/></marker>
    <marker id="__U__pk" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="${PINK}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/></marker>
  </defs>
  ${head}
  ${zoom}
  ${inset}
  ${kidney}
  ${flows}
  ${words}
  ${labels}
</svg>`
};
