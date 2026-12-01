// Head & Neck Anatomy, Temporal and infratemporal fossae and TMJ: the mandibular nerve (V3) and its branches in the
// infratemporal fossa, seen from the side (facing left), the mandible drawn see-through so the nerves medial to the ramus
// show, the lateral pterygoid left out. From the foramen ovale: the anterior division (the deep temporal and masseteric
// nerves, drawn, not lettered, and the buccal nerve, its only sensory branch) and the posterior division (the
// auriculotemporal nerve splitting around the middle meningeal artery and running behind the condyle, the lingual nerve
// joined from behind by the chorda tympani, and the inferior alveolar nerve, which gives off the nerve to the mylohyoid
// just before the mandibular foramen, runs in the mandibular canal and leaves as the mental nerve). The maxillary artery
// and its middle meningeal branch, up to the foramen spinosum, are lettered too. All in the notes' words.
// Sources: Gray's Anatomy (41st ed.) and Netter's Atlas of Human Anatomy, the infratemporal fossa with the ramus removed
// (the order of the branches front to back: buccal, lingual, inferior alveolar; the chorda tympani joining the lingual
// about 2 cm below the skull base; the nerve to the mylohyoid leaving just above the mandibular foramen; the auriculotemporal
// roots around the middle meningeal artery); the teeth from the tooth library (widget/teeth.js); the rest schematic.
import { svg, label, note, smooth, r1, TEETH, lineTooth } from "./shared.mjs";

const nerve = (d, o = {}) => `<path d="${d}" fill="none" stroke="var(--rsf-paper)" stroke-width="${o.halo || 6}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path class="rsf-nerve" d="${d}"${o.w ? ` style="stroke-width:${o.w}"` : ""}${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
const art = (d, o = {}) => `<path d="${d}" fill="none" stroke="var(--rsf-paper)" stroke-width="${o.halo || 6}" stroke-linecap="round"/><path class="rsf-art" d="${d}"${o.w ? ` style="stroke-width:${o.w}"` : ""}/>`;
const S = (pts) => smooth(pts);

export default function(){
  const k = 2.4;
  /* the mandible, see-through: the body, the ramus, the coronoid and the condyle */
  const mand = smooth([[78, 233], [68, 252], [62, 276], [70, 296], [92, 305], [150, 306], [212, 302], [250, 296], [272, 292], [290, 282], [298, 258], [300, 210], [302, 160], [304, 124],
    [300, 104], [306, 90], [320, 88], [326, 98], [318, 110], [312, 124], [300, 128], [280, 124], [262, 130], [246, 122], [230, 104], [222, 100], [220, 110],
    [226, 150], [232, 196], [234, 222], [220, 230], [150, 233], [100, 234]], true);
  /* the teeth along the crest, from the canine back to the third molar (mesial to the left, as the library draws them) */
  const types = ["manM3", "manM2", "manM1", "manP2", "manP1", "manC"];
  let x = 208, teeth = "";
  types.forEach((t, i) => { if (i) x -= (TEETH.XT[types[i - 1]].cw + TEETH.XT[t].cw) / 2 * k; teeth += lineTooth(t, x, 230, k, { root: 3 }).svg; });
  /* the skull base above: the infratemporal surface of the greater wing, the foramen ovale and spinosum, the glenoid behind */
  const base = `<path class="rsf-bone" d="M96 58L226 56L246 54L266 56L290 58Q306 72 324 76L344 70L344 40L96 40Z"/>` +
    `<ellipse class="rsf-hole" cx="240" cy="57" rx="7" ry="3.2"/><circle class="rsf-hole" cx="258" cy="57" r="2.6"/>`;
  /* V3: the trunk out of the foramen ovale, the two divisions */
  const trunk = S([[240, 58], [240, 72], [238, 82]]);
  const deepT = S([[230, 84], [214, 72], [198, 60]]) ;
  const deepT2 = S([[228, 86], [196, 78], [174, 62]]);
  const masseteric = S([[234, 86], [252, 98], [266, 116], [272, 132]]);
  const buccal = S([[230, 88], [212, 112], [192, 146], [170, 176], [148, 200]]);
  const buccalFan = [[148, 200, 128, 196], [148, 200, 134, 214], [148, 200, 146, 222]].map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join("");
  const lingual = S([[240, 92], [234, 130], [228, 170], [218, 206], [204, 232], [180, 246], [150, 250], [124, 246]]);
  const at1 = S([[242, 88], [256, 82], [266, 77], [278, 77], [290, 88]]), at2 = S([[242, 88], [256, 92], [266, 96], [278, 96], [290, 88]]);
  const atOn = S([[290, 88], [316, 114], [330, 104], [336, 72], [334, 44]]);
  const chorda = S([[308, 64], [304, 96], [290, 124], [262, 138], [232, 142]]);
  const ian = S([[242, 92], [250, 130], [257, 165], [262, 192]]);
  const canal = S([[262, 192], [248, 220], [222, 246], [172, 260], [114, 258]]);
  const mental = [[114, 258, 94, 248], [114, 258, 92, 260], [114, 258, 98, 272]].map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join("");
  const mylo = S([[252, 150], [270, 178], [280, 212], [274, 250], [250, 278], [210, 292]]);
  /* the maxillary artery (behind the condylar neck, forward to the pterygomaxillary fissure) and the middle meningeal artery */
  const maxA = S([[334, 156], [306, 146], [272, 128], [236, 114], [196, 102], [156, 94]]);
  const mma = S([[300, 144], [288, 122], [278, 100], [272, 86], [264, 68], [258, 58]]);
  const body =
    base +
    `<path class="rsf-bone" d="${mand}" opacity=".5"/>` + teeth + `<path class="rsf-ink" d="${mand}"/>` +
    `<ellipse class="rsf-hole" cx="262" cy="194" rx="4" ry="5.5" opacity=".6"/>` +
    art(maxA) +
    nerve(chorda, { w: 1.8, halo: 4 }) +
    art(mma, { w: 2 }) +
    nerve(trunk, { w: 4 }) + nerve(deepT, { w: 2 }) + nerve(deepT2, { w: 2 }) + nerve(masseteric, { w: 2 }) +
    nerve(buccal) + `<path class="rsf-nerve" style="stroke-width:1.6" d="${buccalFan}"/>` +
    nerve(at1, { w: 2 }) + nerve(at2, { w: 2 }) + nerve(atOn) +
    nerve(lingual) + nerve(ian) + nerve(mylo, { w: 1.8, halo: 4 }) +
    `<path class="rsf-nerve" d="${canal}" stroke-dasharray="5 4"/>` + `<path class="rsf-nerve" style="stroke-width:1.6" d="${mental}"/>` +
    `<circle class="rsf-paper" cx="114" cy="258" r="4"/><circle class="rsf-thin" cx="114" cy="258" r="4"/>` +
    note(14, 18, "Right side, facing left", { anchor: "start" });
  const labels =
    label("A", 176, 168, 52, 150) +
    label("B", 160, 249, 52, 220) +
    label("C", 196, 254, 150, 334) +
    label("D", 279, 232, 372, 248) +
    label("E", 335, 56, 372, 34) +
    label("F", 294, 114, 372, 140) +
    label("G", 266, 72, 214, 24) +
    label("H", 190, 101, 52, 88);
  return {
    id: "hnItf", lec: "hn-itf",
    title: "V3 below the skull",
    caption: "Temporal and infratemporal fossae and TMJ: the mandibular nerve and its branches from the side, the mandible drawn see-through (the nerves lie medial to the ramus) and the lateral pterygoid left out; nerves yellow, arteries red. The canal's nerve is dashed. Schematic.",
    svg: svg(400, 348, "A side view of the jaw drawn see-through, with the nerve branches below the skull base in yellow and two arteries in red, eight of them lettered A to H.", body + labels),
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
