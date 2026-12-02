/* The heart in frontal section, with its conduction system (CR-1).
   Schematic: an anterior view cut in the frontal plane (the patient's right on the viewer's left), the four chambers in
   one plane the way the textbooks' conduction figures draw them; the outflow tracts to the aorta and the pulmonary trunk
   lie in front of this plane and aren't drawn, so the two great arteries rise from the base as stubs. Shapes and wall
   thicknesses are proportioned to the sources, not measured.
   Sources, and what each settled:
   - OpenStax Anatomy & Physiology 2e, 19.2 "Heart Anatomy" (LibreTexts copy; Figs 19.8, 19.10, 19.12): the chambers'
     sides (right atrium and ventricle on the patient's right, the viewer's left); the SVC entering the right atrium from
     above and the IVC from below; the pulmonary veins entering the left atrium; the tricuspid between the right atrium
     and ventricle, the mitral between the left atrium and ventricle, chordae to papillary muscles; the interatrial septum
     thin, the interventricular septum thick; the left ventricle's wall much thicker than the right's; the moderator band
     from the lower septum to the right ventricle's papillary muscle.
   - OpenStax A&P 2e, 19.3 "Cardiac Muscle and Electrical Activity" (Fig 19.17): the SA node in the right atrium's upper
     wall beside the SVC's opening; the internodal pathways to the AV node, in the lower right atrium at the
     atrioventricular septum; the AV bundle (His) through the interventricular septum, dividing into the right and left
     bundle branches, which run down the septum to the apex (the right one's fibers in the moderator band); the Purkinje
     fibers spreading from the apex up the ventricular walls toward the base.
   - Standard anatomy for the base: from the viewer's left, the SVC, the ascending aorta and the pulmonary trunk (in front),
     the arch passing to the patient's left; the tricuspid annulus set slightly lower (more apical) than the mitral.
   What is labeled follows the course notes (out/src/cr.md, CR-1): the conduction order, SA node to Purkinje fibers. */

const INK = "#3B2E3A";
const f = (n) => Math.round(n * 10) / 10;
const note = (x, y, t, anchor = "middle", cls = "") => `<text class="rsf-note${cls ? " " + cls : ""}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
const lab = (L, x1, y1, x2, y2) => `<g class="rsf-lab">${x2 !== undefined ? `<path class="rsf-lead" d="M ${x1} ${y1} L ${x2} ${y2}"/><circle class="rsf-dot" cx="${x2}" cy="${y2}" r="4"/>` : ""}<circle class="rsf-disc" cx="${x1}" cy="${y1}" r="17"/><text x="${x1}" y="${y1 + 8}">${L}</text></g>`;
/* a vessel: an inked tube with a cut end (an ellipse showing its lumen) at (x2,y2) */
function vessel(d, w, fill, end, lumen){
  const [ex, ey, rx, ry, rot] = end;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 6}" stroke-linecap="butt" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="butt" stroke-linejoin="round"/>` +
    `<ellipse cx="${ex}" cy="${ey}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${ex} ${ey})" fill="${lumen}" stroke="${INK}" stroke-width="3"/>`;
}
/* a gold conduction path: ink under, gold over */
const wire = (d, w = 5) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#FFD447" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* a small blood-flow arrow (a curved shaft and a head) */
function flow(d, hx, hy, ang, color){
  const a = ang * Math.PI / 180, L = 13, W = 8;
  const p = (dx, dy) => f(hx + dx * Math.cos(a) - dy * Math.sin(a)) + " " + f(hy + dx * Math.sin(a) + dy * Math.cos(a));
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" opacity=".9"/><path d="M${p(L, 0)} L${p(0, -W)} L${p(0, W)} Z" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round" opacity=".9"/>`;
}

const MUSC = "#F2B7A2", MUSC_SH = "#E19C88", RBLOOD = "#B4D8F5", LBLOOD = "#F7AAA8", VEIN = RBLOOD, ART = LBLOOD;
const VLUM = "#7FB4E8", ALUM = "#E5767A";

/* the great vessels, drawn behind the heart: from the viewer's left the SVC, the ascending aorta and its arch (with its
   three branches), the pulmonary trunk in front of the arch; the IVC below the right atrium; two pulmonary veins */
const vessels = [
  vessel("M172 118 L172 36", 40, VEIN, [172, 36, 20, 7, 0], VLUM),
  vessel("M159 226 L159 372", 34, VEIN, [159, 372, 17, 6, 0], VLUM),
  vessel("M286 112 L286 70 C286 38 314 28 342 30 C372 32 394 48 398 76 L400 112", 38, ART, [400, 112, 19, 7, 0], ALUM),
  vessel("M300 40 L296 20", 13, ART, [296, 20, 7, 3, -8], ALUM), vessel("M338 30 L338 16", 12, ART, [338, 16, 6, 3, 0], ALUM), vessel("M370 36 L376 18", 12, ART, [376, 18, 6, 3, 10], ALUM),
  vessel("M338 114 C340 94 354 80 374 74 L440 64", 36, VEIN, [440, 64, 7, 18, -8], VLUM),
  vessel("M436 146 L488 136", 18, ART, [488, 136, 5, 9, -12], ALUM), vessel("M446 176 L496 182", 18, ART, [496, 182, 5, 9, 6], ALUM)
].join("");

/* the outline: the right atrium forms the right border (the viewer's left), the right ventricle most of the inferior
   border, the left ventricle the left border and the apex, down and to the patient's left */
const OUTER = "M152 108 C120 116 104 160 110 196 C114 216 126 228 142 232 L176 236 C186 278 240 336 310 362 C348 376 384 384 410 380 C440 374 462 352 474 322 C486 290 490 250 482 212 C474 176 456 144 434 126 C414 112 384 106 356 108 C320 102 240 100 194 106 Z";
/* the right heart's cavity: the right atrium, open through the tricuspid orifice into the right ventricle */
const RIGHT = "M164 120 C140 126 124 160 126 190 C128 208 136 220 148 224 L172 226 C180 226 186 224 190 222 C194 262 236 314 300 336 C316 340 330 338 338 334 L272 214 C268 208 266 200 266 192 C268 168 266 146 258 132 C250 122 232 118 206 118 Z";
/* the left heart's: the left atrium, open through the mitral orifice into the left ventricle */
const LEFT = "M292 130 C318 120 396 118 426 134 C446 146 452 170 440 186 C438 190 436 192 434 194 C452 214 460 256 454 292 C448 326 424 352 392 354 C388 354 386 353 384 352 L300 214 C296 208 292 200 290 192 C286 170 286 150 292 130 Z";
const heart = `
  <path d="${OUTER}" fill="${MUSC}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M484 214 C492 262 484 316 456 350 C434 376 394 386 350 376 C310 366 270 348 240 326 C292 356 376 374 424 350 C462 330 482 278 484 214 Z" fill="${MUSC_SH}"/>
  <path d="M134 134 C122 150 116 172 118 192" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".6"/>
  <path d="${RIGHT}" fill="${RBLOOD}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="${LEFT}" fill="${LBLOOD}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M152 98 L192 98 L192 126 L152 126 Z" fill="${RBLOOD}"/><path d="M150.5 98 L150.5 121 M193.5 98 L193.5 119" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <path d="M142 218 L176 218 L176 242 L142 242 Z" fill="${RBLOOD}"/><path d="M140.5 222 L140.5 242 M177.5 226 L177.5 242" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;

/* the valves: each AV leaflet with chordae to a papillary muscle; the semilunar valves' cusps at the arteries' roots */
const leaf = (d) => `<path d="${d}" fill="#FFFDF6" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
const papilla = (d) => `<path d="${d}" fill="${MUSC}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
const valves = `
  <g stroke="${INK}" stroke-width="1.6" fill="none" opacity=".75"><path d="M202 262 L236 294 M258 252 L242 292"/><path d="M420 240 L436 280 M336 254 L392 324"/></g>
  ${papilla("M228 314 C226 300 236 290 244 292 C252 296 252 312 246 318 Z")}${papilla("M454 296 C442 296 432 286 434 278 C438 270 450 270 456 276 Z")}${papilla("M388 340 C382 330 388 320 396 320 C404 322 408 334 404 344 Z")}
  ${leaf("M190 222 C202 232 208 248 204 264 C196 252 190 238 188 226 Z")}${leaf("M272 214 C270 230 266 242 256 254 C256 238 260 224 266 214 Z")}
  ${leaf("M300 214 C318 224 332 238 340 256 C326 252 312 240 302 226 Z")}${leaf("M434 194 C434 212 430 228 420 242 C416 226 418 210 426 196 Z")}
  <g fill="#FFFDF6" stroke="${INK}" stroke-width="2"><path d="M268 112 Q277 122 286 112 Q295 122 304 112"/><path d="M322 114 Q331 124 340 114 Q349 124 358 114"/></g>`;

/* the moderator band: muscle from the lower septum across the right ventricle to its anterior papillary muscle */
const MOD = "M314 288 C292 298 266 304 246 306";
const moderator = `<path d="${MOD}" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="${MOD}" fill="none" stroke="${MUSC}" stroke-width="6" stroke-linecap="round"/>`;

/* the conduction system: the SA node by the SVC's opening; its path through the atrial wall and the interatrial septum
   to the AV node at the crux; the bundle of His down the septum's crest; the branches down its two faces (the right one
   also through the moderator band); the Purkinje fibers from the apex up both ventricles' walls, under the endocardium */
const conduction = [
  `<path d="M156 122 C200 124 244 132 258 152 C268 168 274 186 279 199" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 9"/><path d="M156 122 C200 124 244 132 258 152 C268 168 274 186 279 199" fill="none" stroke="#FFD447" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="1 9"/>`,
  wire("M283 212 L294 234", 6.5),
  wire("M294 234 C294 252 304 268 316 284 C326 298 334 312 340 326", 4.5),
  wire(MOD, 3),
  wire("M294 234 C306 240 314 248 320 256 C332 272 344 296 356 316 C364 330 370 342 374 348", 4.5),
  wire("M340 326 C336 342 314 346 296 342 C258 332 222 306 204 278 C196 264 192 250 192 238 M374 348 C378 362 400 364 420 356 C444 346 458 322 462 292 C466 262 462 230 448 206 M318 346 L320 336 M262 330 L268 322 M216 296 L224 290 M404 362 L402 352 M446 336 L438 330 M462 270 L452 270 M458 232 L448 236", 3),
  `<ellipse cx="148" cy="113" rx="13" ry="8" transform="rotate(-25 148 113)" fill="#FFD447" stroke="${INK}" stroke-width="2.8"/>`,
  `<ellipse cx="281" cy="206" rx="10" ry="7.5" transform="rotate(60 281 206)" fill="#FFD447" stroke="${INK}" stroke-width="2.8"/>`
].join("");

const flows = [
  flow("M172 52 L172 92", 172, 98, 90, "#2F6FB8"),
  flow("M159 362 L159 316", 159, 310, -90, "#2F6FB8"),
  flow("M178 148 C186 176 196 200 210 222", 213, 228, 62, "#2F6FB8"),
  flow("M346 100 C352 88 362 82 376 78 L404 74", 410, 73, -8, "#2F6FB8"),
  flow("M478 152 C450 156 420 164 402 180", 397, 185, 140, "#C4242A"),
  flow("M286 92 L286 66 C286 50 298 40 314 36", 321, 35, -12, "#C4242A")
].join("");

const words = [note(150, 196, "RA"), note(300, 322, "RV"), note(372, 154, "LA"), note(404, 302, "LV")].join("");

export default {
  id: "dxHeart",
  title: "The heart's conduction system",
  key: [
    ["A", "SA node: the pacemaker, in the right atrium's wall at the SVC"],
    ["B", "AV node: the slowest, low in the interatrial septum"],
    ["C", "Bundle of His: through the top of the septum"],
    ["D", "Bundle branches: down both sides; the right one rides the moderator band"],
    ["E", "Purkinje fibers: the fastest, from the apex up the walls"]
  ],
  svg: `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="The heart in frontal section: the four chambers and valves, and the conduction system from the SA node through the AV node, the bundle of His and the bundle branches to the Purkinje fibers.">
  ${vessels}${heart}${valves}${moderator}${flows}${conduction}${words}
  ${lab("A", 76, 64, 142, 110)}${lab("B", 234, 172, 276, 202)}${lab("C", 330, 174, 292, 228)}${lab("D", 392, 262, 340, 290)}${lab("E", 534, 300, 461, 300)}
</svg>`
};
