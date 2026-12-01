// Head & Neck Anatomy, Temporal and infratemporal fossae and TMJ: the mandibular nerve (V3) and its branches in the
// infratemporal fossa, seen from the side (facing left), the mandible drawn see-through so the nerves medial to the ramus
// show, the lateral pterygoid left out. From the foramen ovale: the anterior division (the deep temporal nerves, drawn, not
// lettered, and the buccal nerve, its only sensory branch) and the posterior division (the auriculotemporal nerve splitting
// around the middle meningeal artery and running behind the condyle, the lingual nerve joined from behind by the chorda
// tympani, and the inferior alveolar nerve, which gives off the nerve to the mylohyoid just before the mandibular foramen,
// runs in the mandibular canal and leaves as the mental nerve). The maxillary artery and its middle meningeal branch, up to
// the foramen spinosum, are lettered too. All in the notes' words.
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
// cheek. The lingual nerve's path in the floor of the mouth and the nerves' thicknesses are schematic.
import { svg, label, note, smooth, r1, TEETH, lineTooth } from "./shared.mjs";

const nerve = (d, o = {}) => `<path d="${d}" fill="none" stroke="var(--rsf-paper)" stroke-width="${o.halo || 6}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path class="rsf-nerve" d="${d}"${o.w ? ` style="stroke-width:${o.w}"` : ""}${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
const art = (d, o = {}) => `<path d="${d}" fill="none" stroke="var(--rsf-paper)" stroke-width="${o.halo || 6}" stroke-linecap="round"/><path class="rsf-art" d="${d}"${o.w ? ` style="stroke-width:${o.w}"` : ""}/>`;
const S = (pts) => smooth(pts);

export default function(){
  const k = 2.4;   // px per mm, the teeth's scale; the mandible is drawn to an adult's (ramus about 60 mm, gonial angle about 120°)
  /* the mandible, see-through: the symphysis, the body (its lower border rising toward the angle), the ramus leaning back,
     the condyle in its fossa, the notch and the coronoid */
  const mand = smooth([[80, 166], [72, 184], [66, 206], [70, 224], [86, 238],
    [130, 237], [180, 232], [226, 224], [250, 219], [268, 214], [281, 205], [287, 192],
    [292, 172], [298, 150], [304, 130], [310, 110], [316, 94], [322, 84],
    [336, 78], [342, 68], [338, 60], [330, 58], [322, 60], [318, 68], [314, 80],
    [302, 90], [292, 95], [278, 92], [266, 82], [255, 67],
    [249, 84], [244, 106], [240, 128], [236, 146], [229, 158], [220, 162],
    [180, 163], [130, 163], [92, 164]], true);
  /* the teeth along the crest, from the canine back to the third molar (mesial to the left, as the library draws them) */
  const types = ["manM3", "manM2", "manM1", "manP2", "manP1", "manC"];
  let x = 208, teeth = "";
  types.forEach((t, i) => { if (i) x -= (TEETH.XT[types[i - 1]].cw + TEETH.XT[t].cw) / 2 * k; teeth += lineTooth(t, x, 162, k, { root: 3 }).svg; });
  /* the skull base above: the infratemporal surface of the greater wing, then the articular eminence, the glenoid fossa
     over the condyle and the postglenoid process; the foramen ovale medial to the eminence, the spinosum just behind it */
  const under = smooth([[96, 58], [200, 58], [292, 58], [302, 62], [310, 67], [318, 60], [324, 54], [330, 52], [337, 54], [342, 60], [346, 65], [351, 62], [356, 56]]);
  const base = `<path class="rsf-bone" d="${under}L356 40L96 40Z"/>` +
    `<ellipse class="rsf-hole" cx="298" cy="59.5" rx="6.5" ry="3"/><circle class="rsf-hole" cx="306" cy="63.5" r="2.4"/>`;
  /* V3: a short trunk out of the foramen ovale, then its two divisions */
  const trunk = S([[298, 60], [298, 64], [298, 68]]);
  /* the anterior division: the deep temporal nerves up to the temporalis, and the buccal nerve down the coronoid's front */
  const deepT = S([[296, 66], [280, 64], [262, 59]]);
  const deepT2 = S([[295, 68], [268, 70], [240, 61]]);
  const buccal = S([[296, 68], [282, 76], [266, 90], [254, 106], [246, 122], [236, 132], [210, 137], [182, 135]]);
  const buccalFan = [[182, 135, 164, 128], [182, 135, 166, 139], [182, 135, 174, 148]].map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join("");
  /* the posterior division: the auriculotemporal nerve's two roots around the middle meningeal artery, then behind the
     condylar neck and up in front of the ear; the lingual nerve forward and down to the tongue; the inferior alveolar
     nerve down to the mandibular foramen */
  const at1 = S([[299, 65], [310, 65], [320, 71], [326, 82]]), at2 = S([[299, 69], [304, 81], [314, 89], [326, 85]]);
  const atOn = S([[326, 83], [337, 89], [348, 86], [354, 72], [355, 56], [353, 32]]);
  const lingual = S([[298, 70], [290, 82], [280, 94], [270, 110], [262, 122], [250, 142], [234, 162], [210, 176], [182, 182], [152, 182], [128, 177]]);
  const ian = S([[300, 70], [298, 90], [293, 108], [285, 124], [278, 133]]);
  /* the chorda tympani: out behind the glenoid fossa, down and forward, joining the lingual from behind about 2 cm below the base */
  const chorda = S([[346, 58], [338, 76], [326, 94], [312, 106], [294, 112], [272, 112]]);
  /* the inferior alveolar nerve in the canal to the mental foramen below the second premolar, and the nerve to the
     mylohyoid, which leaves it just before the foramen and runs down and forward on the inside of the mandible */
  const canal = S([[278, 134], [273, 152], [263, 172], [243, 190], [210, 201], [176, 205], [150, 204], [137, 199]]);
  const mental = [[137, 199, 120, 190], [137, 199, 118, 201], [137, 199, 122, 212]].map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join("");
  const mylo = S([[289, 116], [290, 136], [284, 158], [272, 180], [254, 200], [226, 214], [192, 222], [162, 226]]);
  /* the maxillary artery: its first part behind the condylar neck, then forward toward the pterygomaxillary fissure;
     the middle meningeal artery straight up from it to the foramen spinosum */
  const maxA = S([[356, 114], [338, 102], [324, 97], [300, 92], [266, 86], [232, 80], [198, 76]]);
  const mma = S([[321, 97], [316, 86], [311, 75], [306, 64]]);
  const body =
    base +
    `<path class="rsf-bone" d="${mand}" opacity=".5"/>` + teeth + `<path class="rsf-ink" d="${mand}"/>` +
    `<ellipse class="rsf-hole" cx="278" cy="134" rx="3.8" ry="5.4" opacity=".6"/>` +
    nerve(chorda, { w: 1.8, halo: 4 }) +
    nerve(mylo, { w: 1.8, halo: 4 }) + nerve(ian) + nerve(lingual) +
    nerve(at2, { w: 2, halo: 4 }) + art(mma, { w: 2, halo: 4 }) + nerve(at1, { w: 2, halo: 4 }) + nerve(atOn, { w: 2.4, halo: 5 }) +
    art(maxA) +
    nerve(trunk, { w: 4 }) + nerve(deepT, { w: 2 }) + nerve(deepT2, { w: 2 }) +
    nerve(buccal) + `<path class="rsf-nerve" style="stroke-width:1.6" d="${buccalFan}"/>` +
    `<path class="rsf-nerve" d="${canal}" stroke-dasharray="5 4"/>` + `<path class="rsf-nerve" style="stroke-width:1.6" d="${mental}"/>` +
    `<circle class="rsf-paper" cx="137" cy="199" r="4"/><circle class="rsf-thin" cx="137" cy="199" r="4"/>` +
    note(14, 18, "Right side, facing left", { anchor: "start" });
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
    caption: "Temporal and infratemporal fossae and TMJ: the mandibular nerve and its branches from the side, the mandible drawn see-through (the nerves lie medial to the ramus) and the lateral pterygoid left out; nerves yellow, arteries red. The canal's nerve is dashed. Schematic.",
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
