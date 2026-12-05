// Head & Neck Anatomy, Temporal and infratemporal fossae and TMJ: the mandibular nerve (V3) and its branches in the
// infratemporal fossa, seen from the side (facing left), the zygomatic arch and the lateral pterygoid taken away and the
// mandible drawn see-through so the nerves medial to the ramus show. From the foramen ovale: the anterior division (the
// deep temporal nerves, drawn, not lettered, and the buccal nerve, its only sensory branch) and the posterior division (the
// auriculotemporal nerve splitting around the middle meningeal artery and running behind the condyle, the lingual nerve
// joined from behind by the chorda tympani, and the inferior alveolar nerve, which gives off the nerve to the mylohyoid
// just before the mandibular foramen, runs in the mandibular canal and leaves as the mental nerve). The maxillary artery
// and its middle meningeal branch, up to the foramen spinosum, are lettered too. All in the notes' words.
// Sources: Gray's Anatomy (41st ed.) and Netter's Atlas of Human Anatomy, the infratemporal fossa with the ramus removed
// (the order of the branches front to back: buccal, lingual, inferior alveolar; the chorda tympani joining the lingual
// about 2 cm below the skull base; the auriculotemporal roots around the middle meningeal artery, the trunk behind the
// condylar neck; the maxillary artery's first part behind the neck, lateral to the inferior alveolar and lingual nerves);
// the teeth from the tooth library (widget/teeth.js). Refined 2026-12-01, the whole drawing redone to scale (2.4 px a mm):
// the foramen ovale medial to the articular eminence, about a centimeter in front of the condyle, with the spinosum just
// behind it (Gray's, the infratemporal surface of the sphenoid; the Gow-Gates block's landmarks, V3 just in front of the
// condylar neck); the mandible to an adult's sizes, the ramus about 60 mm from condyle to angle and the gonial angle
// about 120° (cephalometric norms), with the glenoid fossa, the eminence and the postglenoid process; the nerve to the
// mylohyoid running down and forward on the inside of the mandible, below the canal (Gray's, the mylohyoid groove); the
// mental foramen below the second premolar, halfway down the body; the buccal nerve down the coronoid's front to the
// cheek. Redrawn 2026-12-02 for depth (the cranial base's and the neck's treatment): the nerves and arteries as tubes; the
// skull faintly around the fossa, as the neck figure draws it (hnNeck.mjs, the same mandible and the same Class I teeth):
// the maxilla over the upper teeth and its tuberosity, the zygoma's body with the arch's cut ends, the infratemporal crest
// and the roof seen a little from below, the pterygomaxillary fissure the maxillary artery runs into (its third part, in
// the pterygopalatine fossa), the lateral pterygoid plate (the fossa's medial wall), the ear canal, the mastoid and the
// styloid process (its back wall); the medial pterygoid with its fibers, from the plate down and back to the inside of
// the angle, the lingual and inferior alveolar nerves on its lateral surface (the pterygomandibular space); the mandible
// shaded, with the lingula in front of the mandibular foramen, the mylohyoid groove the nerve to the mylohyoid runs in, the
// external oblique line, and the inferior alveolar nerve drawn inside its canal. The lingual nerve's path in the floor of
// the mouth and the nerves' thicknesses are schematic; the parts drawn for orientation are not lettered.
import { svg, label, note, smooth, tube, muscles } from "./shared.mjs";
import { MAND, teethRows } from "./head.mjs";   // the mandible and its teeth, as the neck figure draws them

export default function(){
  const muscle = muscles();
  const T = teethRows();
  const mand = smooth(MAND, true);

  /* ---- the skull, faint: the maxilla over the upper teeth (its front, the crest, the tuberosity), up its back to the
     roof of the fossa (the infratemporal surface of the greater wing), the articular eminence, the glenoid fossa over the
     condyle, the postglenoid process, the tympanic plate under the ear canal, the mastoid; everything above is the side of
     the skull (the temporal fossa, the zygoma's body) ---- */
  const c0 = T.crest[0], c5 = T.crest[5], tub = [T.back + 7, c5[1] + 5];
  const skullPts = [[104, -8], [100, 2], [106, 14], [112, 32], [112, 54], [106, 70], [96, 81], [90, 86], [97, 93], [99, 104],
    [c0[0] - 14, c0[1] - 2], ...T.crest.map((p) => [p[0], p[1] - 0.6]), [tub[0] - 2, tub[1] - 1], tub, [tub[0] + 3, tub[1] - 9],
    [tub[0] + 1, tub[1] - 26], [236, 82], [238, 66], [246, 60], [262, 58], [292, 59], [302, 62], [310, 67], [318, 60], [324, 54],
    [330, 52], [337, 54], [342, 60], [346, 65], [351, 63], [357, 66], [368, 71], [378, 72], [384, 82], [388, 98], [391, 112],
    [394, 120], [399, 118], [410, 104], [410, -8]];
  const skull = smooth(skullPts, true);
  /* the zygoma's body (the cheekbone, the arch cut away behind it) and the arch's root over the eminence, cut */
  const zyg = smooth([[118, -6], [124, 8], [124, 22], [118, 34], [114, 44], [118, 58], [128, 72], [146, 78], [170, 76], [192, 70],
    [210, 64], [222, 60], [226, 50], [220, 42], [196, 42], [170, 38], [150, 30], [140, 16], [134, 0], [130, -8]], true);
  const cutFront = `<ellipse cx="223" cy="53" rx="4.4" ry="8.6" transform="rotate(8 223 53)" class="rsf-bone-hi"/><ellipse cx="223" cy="53" rx="4.4" ry="8.6" transform="rotate(8 223 53)" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1"/>`;
  const cutBack = `<ellipse cx="316" cy="44" rx="4" ry="7.4" transform="rotate(-6 316 44)" class="rsf-bone-hi"/><ellipse cx="316" cy="44" rx="4" ry="7.4" transform="rotate(-6 316 44)" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1"/>`;
  /* the roof seen a little from below: the infratemporal crest (its lit edge), the underside in shade behind it */
  const crest = smooth([[238, 52], [258, 49], [278, 49], [294, 52]]);
  const under = smooth([[238, 60], [240, 53], [258, 50], [278, 50], [294, 53], [300, 59], [292, 59.5], [262, 58.5], [246, 60]], true);
  /* the pterygomaxillary fissure (the way into the pterygopalatine fossa), and the lateral pterygoid plate behind it, the
     fossa's medial wall, hanging from the roof */
  const ptm = smooth([[238, 63], [244, 61.5], [247, 68], [246.5, 80], [244.5, 92], [242.5, 101], [241, 96], [239, 84], [237.5, 72]], true);
  const plate = smooth([[248, 61], [270, 60], [289, 62], [284, 84], [276, 106], [266, 128], [258, 144], [252, 142], [249, 124], [248, 104], [248, 80]], true);
  /* the ear canal behind the postglenoid process, the styloid process down and forward from under it */
  const styloid = smooth([[360, 69], [367, 70], [362, 86], [356, 104], [349, 124], [346, 128], [347, 120], [351, 102], [355, 86]], true);

  /* ---- the medial pterygoid: from under the plate down and back to the inside of the angle ---- */
  const medPt = smooth([[284, 72], [292, 92], [296, 122], [294, 160], [287, 194], [276, 211], [258, 212], [251, 198], [254, 170],
    [260, 146], [268, 122], [277, 98]], true);

  /* ---- the nerves ---- */
  /* V3: a short trunk out of the foramen ovale, then its two divisions */
  const trunk = [[298, 56.5], [298, 61], [298.5, 66]];
  const antDiv = [[297, 64], [292, 68], [285, 71]], postDiv = [[299, 64], [300, 70], [301, 77]];
  /* the anterior division: the deep temporal nerves up over the crest to the temporalis (taken away), and the buccal nerve
     down the coronoid's front to the cheek */
  const deepT = [[290, 68], [281, 61], [272, 52], [266, 38]];
  const deepT2 = [[288, 70], [272, 66], [257, 57], [249, 43]];
  const buccal = [[286, 71], [276, 80], [266, 90], [254, 106], [246, 122], [236, 132], [210, 137], [186, 135]];
  const buccalFan = [[[192, 136], [178, 131], [165, 129], [154, 124]], [[189, 135.5], [174, 137], [158, 139], [148, 142]], [[192, 136], [180, 142], [170, 150], [163, 158]]];
  /* the posterior division: the auriculotemporal nerve's two roots around the middle meningeal artery, then behind the
     condylar neck and up in front of the ear; the lingual nerve forward and down to the tongue; the inferior alveolar
     nerve down to the mandibular foramen */
  const at1 = [[300, 67], [310, 65], [320, 71], [326, 82]], at2 = [[300, 71], [305, 81], [314, 89], [326, 85]];
  const atOn = [[325, 84], [337, 89], [348, 86], [354, 72], [355, 56], [353, 30]];
  const lingual = [[300, 75], [291, 85], [281, 97], [270, 110], [262, 122], [250, 142], [234, 162], [210, 176], [182, 182], [152, 182], [128, 177]];
  const ian = [[301, 76], [298, 92], [293, 108], [285, 124], [279, 132]];
  /* the chorda tympani: out of the petrotympanic fissure behind the glenoid fossa, down and forward, joining the lingual
     from behind about 2 cm below the base */
  const chorda = [[345, 60], [338, 76], [326, 94], [312, 106], [294, 112], [273, 112]];
  /* the inferior alveolar nerve in the canal to the mental foramen below the second premolar, and the nerve to the
     mylohyoid, which leaves it just before the foramen and runs down and forward in its groove on the inside of the jaw */
  const canal = [[278, 136], [273, 152], [263, 172], [243, 190], [210, 201], [176, 205], [150, 204], [138, 199]];
  const mental = [[[139, 199], [128, 192], [117, 189], [106, 183]], [[139, 199.5], [126, 200], [113, 202], [102, 202]], [[139, 200], [130, 207], [122, 215], [116, 224]]];
  const mylo = [[289, 116], [290, 136], [284, 158], [272, 180], [254, 200], [226, 214], [192, 222], [162, 226]];
  /* the maxillary artery: its first part behind the condylar neck (cut where it leaves the external carotid), then forward
     to the pterygomaxillary fissure; the middle meningeal artery straight up from it to the foramen spinosum */
  const maxA = [[357, 115], [338, 102], [324, 97], [300, 92], [268, 86], [243, 80]];
  const mma = [[321, 97], [316, 86], [311, 75], [307, 64]];

  /* an opening's depth drawn over the end of what goes into it */
  const pit = (cx, cy, rx, ry, a = 0, op = 0.85) => `<ellipse class="rsf-pit" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${cx} ${cy})" opacity="${op}"/>`;

  const defs = `<defs><clipPath id="__U__mand"><path d="${mand}"/></clipPath>` +
    `<linearGradient id="__U__mg" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="240"><stop offset="0" style="stop-color:var(--rsf-bone-hi)"/><stop offset=".55" style="stop-color:var(--rsf-bone)"/><stop offset="1" style="stop-color:var(--rsf-bone-lo)"/></linearGradient>` +
    `<radialGradient id="__U__tf" gradientUnits="userSpaceOnUse" cx="268" cy="22" r="56"><stop offset="0" style="stop-color:#000;stop-opacity:.16"/><stop offset="1" style="stop-color:#000;stop-opacity:0"/></radialGradient>` +
    /* the skull fades toward the top of the picture, where it runs on */
    `<linearGradient id="__U__fg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="46"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff"/></linearGradient>` +
    `<mask id="__U__fade" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="284"><rect width="400" height="284" fill="url(#__U__fg)"/></mask></defs>`;

  /* the faint skull, the plate and the styloid (bone, drawn above a question too) */
  const ghost = `<g mask="url(#__U__fade)"><g style="opacity:var(--rsf-ghost)">` +
    `<path class="rsf-bone" d="${skull}" stroke-width="1.1"/><path d="${skull}" fill="url(#__U__tf)"/>` +
    `<path class="rsf-bone-hi" d="${zyg}" opacity=".8"/><path d="${zyg}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1"/>` +
    cutFront + cutBack +
    `<path class="rsf-bone-lo" d="${under}"/>` +
    `<path class="rsf-bone-lo" d="${plate}"/><path d="${plate}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1"/>` +
    `<path class="rsf-pit" d="${ptm}" opacity=".7"/>` +
    /* the glenoid fossa's hollow over the condyle, the ear canal, the petrotympanic fissure */
    `<path class="rsf-bone-lo" d="${smooth([[318, 60], [324, 54], [330, 52], [337, 54], [342, 60], [336, 58], [330, 57], [323, 58]], true)}"/>` +
    `<ellipse class="rsf-pit" cx="370" cy="55" rx="7" ry="8.4"/><path class="rsf-bone-hi" d="M376.6 52A7 8.4 0 0 1 364 61.5A7 5.2 0 0 0 376.6 52Z" opacity=".8"/>` +
    `<path d="M343 60L347 57" stroke="var(--rsf-hole-ink)" stroke-width="1.6" stroke-linecap="round"/>` +
    `<path class="rsf-bone" d="${styloid}" stroke-width="1"/></g>` +
    `<path d="${crest}" fill="none" stroke="var(--rsf-bone-hi)" stroke-width="2" stroke-linecap="round" style="opacity:var(--rsf-ghost)"/>` +
    /* the foramen ovale and spinosum on the roof's underside */
    `<ellipse class="rsf-pit" cx="298" cy="57" rx="6.4" ry="2.8"/>` +
    `<circle class="rsf-pit" cx="307" cy="63" r="2.3"/></g>`;

  /* the mandible, see-through: shaded, its cortex thicker at the edges, the condyle's head; the external oblique line */
  const oblique = smooth([[248, 98], [242, 124], [236, 148], [228, 166], [214, 182], [192, 192], [168, 197]]);
  const mandible = `<path d="${mand}" fill="url(#__U__mg)" opacity=".5"/>` +
    `<g clip-path="url(#__U__mand)"><path d="${mand}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="7" opacity=".22"/>` +
    `<path d="${oblique}" fill="none" stroke="var(--rsf-bone-hi)" stroke-width="4" stroke-linecap="round" opacity=".7"/>` +
    `<path d="${oblique}" fill="none" stroke="var(--rsf-bone-line)" stroke-width=".9" stroke-linecap="round" opacity=".6" transform="translate(1.4 2)"/>` +
    `<path class="rsf-bone" d="${smooth([[322, 60], [330, 58], [338, 60], [342, 68], [336, 78], [324, 78], [318, 68]], true)}" stroke="none" opacity=".7"/>` +
    `<path class="rsf-bone-hi" d="${smooth([[325, 62], [331, 60.5], [336, 63], [333, 66], [327, 66]], true)}" opacity=".8"/></g>` +
    /* the mylohyoid groove, from behind the foramen down and forward */
    `<path d="${smooth(mylo.slice(1, 6))}" fill="none" stroke="var(--rsf-bone-lo)" stroke-width="5" stroke-linecap="round" opacity=".75"/>` +
    T.lower + `<path class="rsf-ink" d="${mand}"/>` + T.upper;

  /* the inferior alveolar nerve inside the canal: the canal's walls, the nerve seen through the bone */
  const inCanal = `<path d="${smooth(canal)}" fill="none" stroke="var(--rsf-bone-lo)" stroke-width="7.4" stroke-linecap="round"/>` +
    `<path d="${smooth(canal)}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="7.4" stroke-linecap="round" opacity=".35"/>` +
    `<path d="${smooth(canal)}" fill="none" stroke="var(--rsf-bone-lo)" stroke-width="5.6" stroke-linecap="round"/>` +
    `<g opacity=".72">${tube(canal, 3.4, { taper: 0.8 })}</g>`;

  const body = defs + ghost +
    muscle(medPt, { angle: 80, gap: 4, op: 0.55 }) +
    mandible +
    /* the mandibular foramen and the lingula in front of it; the mental foramen */
    `<ellipse class="rsf-pit" cx="278" cy="134" rx="3.6" ry="5.2" transform="rotate(18 278 134)" opacity=".8"/>` +
    inCanal +
    `<ellipse class="rsf-pit" cx="137.5" cy="199" rx="3.6" ry="2.8" opacity=".85"/>` +
    /* the nerves deepest first, the maxillary artery lateral to the lingual and inferior alveolar nerves */
    tube(chorda, 1.9, { cut: "start" }) +
    tube(mylo, 1.9, { taper: 0.7 }) + tube(ian, 4) + tube(lingual, 3.6, { taper: 0.75 }) +
    pit(278, 134, 2.4, 3.6, 18, 0.9) +
    `<path class="rsf-bone" d="${smooth([[271, 133], [271.5, 126], [276, 121.5], [281, 123], [278.5, 128], [274.5, 133.5]], true)}" stroke-width="1"/>` +
    tube(at2, 2.1) + tube(mma, 2.3, { kind: "ar", taper: 0.85 }) + tube(at1, 2.1) + tube(atOn, 2.7, { cut: "end" }) +
    tube(maxA, 3.9, { kind: "ar", taper: 0.8, cut: "start" }) +
    tube(deepT, 2.1, { taper: 0.55 }) + tube(deepT2, 2.1, { taper: 0.55 }) +
    tube(buccal, 2.9, { taper: 0.85 }) + buccalFan.map((b) => tube(b, 1.6, { taper: 0.45 })).join("") +
    tube(postDiv, 4.8) + tube(antDiv, 3.8) + tube(trunk, 6.4, { cut: "start" }) +
    mental.map((b) => tube(b, 1.7, { taper: 0.45 })).join("") +
    /* where each runs into an opening: the trunk out of the ovale, the middle meningeal into the spinosum, the maxillary
       artery into the fissure */
    pit(307, 63.2, 1.5, 1.3, 0, 0.9) + `<path class="rsf-pit" d="${ptm}" opacity=".45"/>` +
    note(14, 18, "Left side, facing left", { anchor: "start" });
  const labels =
    label("A", 222, 135, 52, 112) +
    label("B", 129, 177, 52, 170) +
    label("C", 212, 201, 176, 270) +
    label("D", 272, 180, 372, 214) +
    label("E", 355, 46, 382, 28) +
    label("F", 303, 109, 372, 146) +
    label("G", 311, 76, 322, 16) +
    label("H", 344, 106, 380, 112);
  return {
    id: "hnItf", lec: "hn-itf",
    title: "V3 below the skull",
    caption: "Temporal and infratemporal fossae and TMJ: the mandibular nerve and its branches from the side, the zygomatic arch and the lateral pterygoid taken away, the mandible drawn see-through (the nerves lie medial to the ramus) and the skull around it faint; nerves yellow, arteries red, the medial pterygoid behind them. The nerve in the canal is drawn inside the bone. Schematic.",
    svg: svg(400, 284, "A side view of the jaw drawn see-through, with the nerve branches below the skull base in yellow and two arteries in red, eight of them lettered A to H.", body + labels),
    key: [
      ["A", "Buccal nerve: the anterior division's only sensory branch (the cheek's skin and mucosa, the buccal gingiva of the mandibular molars)"],
      ["B", "Lingual nerve (posterior division): general sensation of the front two-thirds of the tongue, the floor of the mouth and the lingual gingiva"],
      ["C", "Inferior alveolar nerve in the mandibular canal: all the mandibular teeth, ending as the mental and incisive nerves"],
      ["D", "Nerve to the mylohyoid: motor, leaving the inferior alveolar nerve just before the mandibular foramen"],
      ["E", "Auriculotemporal nerve: its two roots split around the middle meningeal artery; behind the condyle to the temple, the ear and the TMJ"],
      ["F", "Chorda tympani (VII): out of the petrotympanic fissure, joining the lingual nerve with taste and submandibular secretomotor fibers"],
      ["G", "Middle meningeal artery: from the maxillary artery up through the foramen spinosum"],
      ["H", "Maxillary artery, first part: behind the condylar neck"],
    ],
  };
}
