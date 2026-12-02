/* The dental x-ray tube head, cut away: cathode, electron stream, anode, the beam, the aluminum filter, the lead
   collimator and the position-indicating device.

   Sources (what each settled; the drawing is new, not copied):
   - White and Pharoah's Oral Radiology, chapter 1 (Physics: the x-ray machine), and Iannucci and Howerton, Dental
     Radiography, chapter 2 (The x-ray machine), from the standard texts (not re-read for this drawing): a sealed metal tube head holds the x-ray tube in insulating oil; the
     cathode is a coiled tungsten filament in a molybdenum focusing cup that aims the electrons at the focal spot; the
     anode is a tungsten target set in a copper stem that carries the heat away; the target face is angled about 20
     degrees from the central ray so the beam leaves downward through the tube's unleaded glass window; the beam then
     passes the aluminum filter (removes low-energy photons), the lead collimator (restricts its size) and the
     position-indicating device that aims it.
   - eCampusOntario pressbook DE115 Dental Radiography, 2.2 (The x-ray machine and the x-ray tube), checked through a
     search summary (the page itself refused the fetch): tungsten filament, molybdenum focusing cup, tungsten target on
     a copper stem that carries heat away, a stationary anode in dental units, the window, the aluminum filter and the
     lead collimator in a sealed, oil-filled tube head.
   - The course notes (out/src/rd.md, RD-1) decide what is named: the cathode makes the electrons, the tungsten anode
     turns over 99% of their energy to heat and about 1% to x-rays (mostly bremsstrahlung), mA and time set quantity,
     kVp sets quality, filtration strips low-energy photons, collimation restricts the beam and cuts scatter and dose.
   Schematic: the parts are drawn larger than scale, the transformers are left out, and the collimator and filter are
   drawn at the housing's port. */

const INK = "#3B2E3A", MUTE = "#7d6f7a";
const f = (n) => Math.round(n * 10) / 10;
const MET = ["#D5DBE1", "#8E98A3", "#EEF2F5"];     // steel: fill, shade, light
const OIL = "#FFF6D8";
const GLASS = "#E6F3FB";
const CU = ["#D9915A", "#9A5A2A", "#F2C49A"];      // copper
const W_ = ["#9AA4AE", "#6B7682"];                  // tungsten
const MO = ["#7F8A95", "#56606A"];                  // molybdenum
const PB = ["#6E7680", "#4B525A"];                  // lead
const AL = ["#E4E9EE", "#B4BEC8"];                  // aluminum
const XR = "#FFE27A";                               // the x-ray beam

/* the housing: a steel shell with oil inside, a port at the bottom under the target */
const HX0 = 22, HX1 = 578, HY0 = 16, HY1 = 236, WALL = 12, PX0 = 348, PX1 = 436;
const shell = `<rect x="${HX0}" y="${HY0}" width="${HX1 - HX0}" height="${HY1 - HY0}" rx="38" fill="${MET[0]}"/>` +
  `<path d="M ${HX1 - 30} ${HY0 + 4} Q ${HX1 - 4} ${HY0 + 8} ${HX1 - 4} ${HY0 + 40} L ${HX1 - 4} ${HY1 - 38} Q ${HX1 - 4} ${HY1 - 4} ${HX1 - 38} ${HY1 - 4} L ${HX0 + 40} ${HY1 - 4} Q ${HX0 + 60} ${HY1 - 8} ${HX1 - 22} ${HY1 - 8} Z" fill="${MET[1]}" opacity=".55"/>` +
  `<rect x="${HX0 + WALL}" y="${HY0 + WALL}" width="${HX1 - HX0 - 2 * WALL}" height="${HY1 - HY0 - 2 * WALL}" rx="28" fill="${OIL}"/>` +
  `<rect x="${PX0}" y="${HY1 - WALL - 2}" width="${PX1 - PX0}" height="${WALL + 4}" fill="${OIL}"/>` +
  `<path d="M ${HX0 + 6} ${HY0 + 60} Q ${HX0 + 6} ${HY0 + 6} ${HX0 + 58} ${HY0 + 6}" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".8"/>` +
  `<path d="M ${PX0} ${HY1} L ${HX0 + 38} ${HY1} Q ${HX0} ${HY1} ${HX0} ${HY1 - 38} L ${HX0} ${HY0 + 38} Q ${HX0} ${HY0} ${HX0 + 38} ${HY0} L ${HX1 - 38} ${HY0} Q ${HX1} ${HY0} ${HX1} ${HY0 + 38} L ${HX1} ${HY1 - 38} Q ${HX1} ${HY1} ${HX1 - 38} ${HY1} L ${PX1} ${HY1}` +
  ` M ${PX0} ${HY1} L ${PX0} ${HY1 - WALL} L ${HX0 + WALL + 28} ${HY1 - WALL} Q ${HX0 + WALL} ${HY1 - WALL} ${HX0 + WALL} ${HY1 - WALL - 28} L ${HX0 + WALL} ${HY0 + WALL + 28} Q ${HX0 + WALL} ${HY0 + WALL} ${HX0 + WALL + 28} ${HY0 + WALL} L ${HX1 - WALL - 28} ${HY0 + WALL} Q ${HX1 - WALL} ${HY0 + WALL} ${HX1 - WALL} ${HY0 + WALL + 28} L ${HX1 - WALL} ${HY1 - WALL - 28} Q ${HX1 - WALL} ${HY1 - WALL} ${HX1 - WALL - 28} ${HY1 - WALL} L ${PX1} ${HY1 - WALL} L ${PX1} ${HY1}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;

/* the glass tube (a vacuum) */
const GX0 = 66, GX1 = 534, GY0 = 74, GY1 = 176, GR = 51;
const glass = `<rect x="${GX0}" y="${GY0}" width="${GX1 - GX0}" height="${GY1 - GY0}" rx="${GR}" fill="${GLASS}" stroke="${INK}" stroke-width="3"/>` +
  `<path d="M ${GX0 + 46} ${GY0 + 10} L ${GX1 - 70} ${GY0 + 10}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>`;

/* the cathode: the molybdenum focusing cup around the tungsten filament, on its support */
const CY = 125;
const cathode = `<path d="M ${GX0 - 18} ${CY - 9} L 128 ${CY - 9} M ${GX0 - 18} ${CY + 9} L 128 ${CY + 9}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
  `<path d="M ${GX0 - 18} ${CY - 9} L 128 ${CY - 9} M ${GX0 - 18} ${CY + 9} L 128 ${CY + 9}" stroke="${MO[0]}" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M 122 ${CY - 30} L 158 ${CY - 30} L 158 ${CY - 18} L 138 ${CY - 18} Q 132 ${CY - 18} 132 ${CY - 12} L 132 ${CY + 12} Q 132 ${CY + 18} 138 ${CY + 18} L 158 ${CY + 18} L 158 ${CY + 30} L 122 ${CY + 30} Z" fill="${MO[0]}"/>` +
  `<path d="M 122 ${CY + 6} L 132 ${CY + 6} L 132 ${CY + 12} Q 132 ${CY + 18} 138 ${CY + 18} L 158 ${CY + 18} L 158 ${CY + 30} L 122 ${CY + 30} Z" fill="${MO[1]}"/>` +
  `<path d="M 122 ${CY - 30} L 158 ${CY - 30} L 158 ${CY - 18} L 138 ${CY - 18} Q 132 ${CY - 18} 132 ${CY - 12} L 132 ${CY + 12} Q 132 ${CY + 18} 138 ${CY + 18} L 158 ${CY + 18} L 158 ${CY + 30} L 122 ${CY + 30} Z" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>` +
  `<path d="M 126 ${CY - 24} L 152 ${CY - 24}" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>` +
  /* the filament coil, glowing */
  `<circle cx="145" cy="${CY}" r="12" fill="#FFD37A" opacity=".85"/>` +
  `<path d="M 138 ${CY - 11} Q 152 ${CY - 8} 138 ${CY - 4} Q 152 ${CY - 1} 138 ${CY + 3} Q 152 ${CY + 6} 138 ${CY + 10}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M 138 ${CY - 11} Q 152 ${CY - 8} 138 ${CY - 4} Q 152 ${CY - 1} 138 ${CY + 3} Q 152 ${CY + 6} 138 ${CY + 10}" fill="none" stroke="#F59A1E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;

/* the anode: a copper stem with a tungsten target in its face, the face turned about 20 degrees toward the window */
const AY0 = 100, AY1 = 150, AF0 = 384, AF1 = 402;    // the face runs from (AF0, AY0) to (AF1, AY1)
const anode = `<path d="M ${GX1 + 20} ${AY0 + 6} L ${AF0} ${AY0} L ${AF1} ${AY1} L ${GX1 + 20} ${AY1 - 6} Z" fill="${CU[0]}"/>` +
  `<path d="M ${AF1 - 4} ${AY1 - 12} L ${GX1 + 20} ${AY1 - 18} L ${GX1 + 20} ${AY1 - 6} L ${AF1} ${AY1} Z" fill="${CU[1]}"/>` +
  `<path d="M ${AF0 + 14} ${AY0 + 8} L ${GX1 - 10} ${AY0 + 12}" stroke="${CU[2]}" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M ${GX1 + 20} ${AY0 + 6} L ${AF0} ${AY0} L ${AF1} ${AY1} L ${GX1 + 20} ${AY1 - 6}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
  /* the tungsten target set into the face */
  `<path d="M ${f(AF0 + 3.2)} ${AY0 + 9} L ${f(AF0 + 21.2)} ${AY0 + 9} L ${f(AF0 + 30.6)} ${AY1 - 10} L ${f(AF0 + 12.6)} ${AY1 - 10} Z" fill="${W_[0]}"/>` +
  `<path d="M ${f(AF0 + 7)} ${AY0 + 22} L ${f(AF0 + 25)} ${AY0 + 22} L ${f(AF0 + 30.6)} ${AY1 - 10} L ${f(AF0 + 12.6)} ${AY1 - 10} Z" fill="${W_[1]}" opacity=".55"/>` +
  `<path d="M ${f(AF0 + 3.2)} ${AY0 + 9} L ${f(AF0 + 21.2)} ${AY0 + 9} L ${f(AF0 + 30.6)} ${AY1 - 10} L ${f(AF0 + 12.6)} ${AY1 - 10} Z" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
const FS = [f(AF0 + 8.2), 125];                        // the focal spot

/* the electron stream: cathode to target, the electrons crossing the vacuum */
const eDots = Array.from({ length: 10 }, (_, i) => { const x = 172 + i * 21.5, y = CY + (FS[1] - CY) * i / 10; return `<circle cx="${f(x)}" cy="${f(y)}" r="4.6" fill="#3FA7E0" stroke="${INK}" stroke-width="2"/>`; }).join("");
const stream = `<path d="M 166 ${CY} L ${FS[0] - 14} ${FS[1]}" stroke="#BFE3F7" stroke-width="16" stroke-linecap="round"/>${eDots}` +
  `<path d="M ${FS[0] - 30} ${FS[1] - 8} L ${FS[0] - 14} ${FS[1]} L ${FS[0] - 30} ${FS[1] + 8}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;

/* the beam: from the focal spot down through the window and the port, cut down by the collimator, out of the PID */
const PY = 252, PIDY0 = 268, PIDY1 = 344, AP0 = f(FS[0] - 24), AP1 = f(FS[0] + 24);   // collimator, PID, aperture
const S1 = 0.37, S2 = 24 / (PY + 12 - FS[1]);       // the beam's half-angle before and after the collimator
const beamUp = `<path d="M ${FS[0]} ${FS[1]} L ${f(FS[0] + S1 * (PY - FS[1]))} ${PY} L ${f(FS[0] - S1 * (PY - FS[1]))} ${PY} Z" fill="${XR}" opacity=".8"/>`;
const bx = (y, side) => f(FS[0] + side * S2 * (y - FS[1]));
const beamDown = `<path d="M ${bx(PY + 12, -1)} ${PY + 12} L ${bx(PY + 12, 1)} ${PY + 12} L ${bx(384, 1)} 384 L ${bx(384, -1)} 384 Z" fill="${XR}" opacity=".85"/>`;
const wave = (x, y0, y1) => { let d = `M ${x} ${y0}`; for (let y = y0; y <= y1; y += 3) d += ` L ${f(x + Math.sin((y - y0) / 4) * 4.5)} ${y}`; return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#F59A1E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`; };

/* filter, collimator, PID (cut away so the beam shows) */
const FY = HY1 + 2;
const filter = `<rect x="${PX0 - 4}" y="${FY}" width="${PX1 - PX0 + 8}" height="10" rx="3" fill="${AL[0]}" stroke="${INK}" stroke-width="2.6"/><path d="M ${PX0 + 2} ${FY + 3.5} L ${PX0 + 36} ${FY + 3.5}" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
const coll = `<path d="M 326 ${PY} L ${AP0} ${PY} L ${AP0} ${PY + 12} L 326 ${PY + 12} Z M ${AP1} ${PY} L 458 ${PY} L 458 ${PY + 12} L ${AP1} ${PY + 12} Z" fill="${PB[0]}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` +
  `<path d="M 332 ${PY + 3.5} L ${AP0 - 8} ${PY + 3.5} M ${AP1 + 6} ${PY + 3.5} L 448 ${PY + 3.5}" stroke="#A9B1BA" stroke-width="2.4" stroke-linecap="round"/>`;
const PL = 334, PR = 450, PW = 9;
const pid = `<path d="M ${PL} ${PIDY0} L ${PL + PW} ${PIDY0} L ${PL + PW} ${PIDY1} L ${PL} ${PIDY1} Z M ${PR - PW} ${PIDY0} L ${PR} ${PIDY0} L ${PR} ${PIDY1} L ${PR - PW} ${PIDY1} Z" fill="${MET[0]}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` +
  `<ellipse cx="${(PL + PR) / 2}" cy="${PIDY1}" rx="${(PR - PL) / 2}" ry="11" fill="none" stroke="${INK}" stroke-width="2.6"/>` +
  `<path d="M ${PL} ${PIDY0 - 2} L ${PR} ${PIDY0 - 2}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;

const lab = (L, d, p) => `<g class="rsf-lab">${p ? `<path class="rsf-lead" d="M ${d[0]} ${d[1]} L ${p[0]} ${p[1]}"/><circle class="rsf-dot" cx="${p[0]}" cy="${p[1]}" r="4"/>` : ""}<circle class="rsf-disc" cx="${d[0]}" cy="${d[1]}" r="17"/><text x="${d[0]}" y="${d[1] + 8}">${L}</text></g>`;

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="A dental x-ray tube head cut away: the tungsten filament in its molybdenum cup, electrons crossing to the tungsten target on a copper anode, and the x-ray beam leaving down through the window, the aluminum filter, the lead collimator and the position-indicating device">
${shell}${glass}${beamUp}${cathode}${anode}${stream}
${filter}${coll}${beamDown}${pid}
${wave(f(FS[0] - 10), PY + 28, PY + 88)}${wave(f(FS[0] + 10), PY + 40, PY + 100)}
<circle cx="${FS[0]}" cy="${FS[1]}" r="6" fill="#FFF7C2" stroke="#E08A00" stroke-width="2.5"/>
<text x="${GX0 - 22}" y="${CY - 22}" text-anchor="middle" font-size="30" font-weight="900" fill="${INK}">−</text>
<text x="${GX1 + 24}" y="${AY0 - 12}" text-anchor="middle" font-size="30" font-weight="900" fill="${INK}">+</text>
${lab("A", [145, 47], [145, CY - 32])}
${lab("B", [262, 47], [262, f(CY + (FS[1] - CY) * 0.5) - 9])}
${lab("C", [440, 47], [f(AF0 + 13), AY0 + 14])}
${lab("D", [530, 362], [f(bx(368, 1) - 6), 368])}
${lab("E", [270, 243], [PX0 - 4, FY + 5])}
${lab("F", [270, 294], [326, PY + 6])}
${lab("G", [270, 344], [PL, 326])}
</svg>`;

export default {
  id: "dxTube",
  title: "The x-ray tube head",
  key: [
    ["A", "Cathode: tungsten filament in a molybdenum focusing cup"],
    ["B", "Electron stream: cathode to anode across the vacuum"],
    ["C", "Anode: tungsten target in a copper stem"],
    ["D", "X-ray beam: out through the window, toward the patient"],
    ["E", "Aluminum filter"],
    ["F", "Lead collimator"],
    ["G", "Position-indicating device (PID)"]
  ],
  svg
};
