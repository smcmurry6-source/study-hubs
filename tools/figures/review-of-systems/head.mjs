// The head in profile, shared by the figures that draw it (not a figure itself: index.mjs skips it). Two frames:
//   - the V3 figure's (hnItf.mjs), 2.4 px a mm: the adult mandible (the ramus about 60 mm from condyle to angle, the gonial
//     angle about 120°, cephalometric norms) and its teeth from the tooth library in a Class I occlusion;
//   - the neck figure's (hnNeck.mjs), 1.3 px a mm, the face to the left: that mandible brought down to 1.3 px a mm and
//     turned 6.6° about the condyle (mXf), the skin's outline, the face's features, the ear and the skull's outline
//     (drawn faintly, as if seen through the skin). The face's nerve map (hnTrigeminal.mjs) draws the same head, moved
//     and scaled into its own frame.
// Sources: hnNeck.mjs's header (the shapes from Gray's and Netter's lateral views; proportions schematic).
import { smooth, TEETH, lineTooth } from "./shared.mjs";

export const K = 2.4;   // the V3 frame's px a mm, the teeth's scale

/* the mandible, in the V3 frame: the symphysis, the body (its lower border rising toward the angle), the ramus leaning
   back, the condyle in its fossa, the notch and the coronoid */
export const MAND = [[80, 166], [72, 184], [66, 206], [70, 224], [86, 238], [130, 237], [180, 232], [226, 224], [250, 219], [268, 214],
  [281, 205], [287, 192], [292, 172], [298, 150], [304, 130], [310, 110], [316, 94], [322, 84], [336, 78], [342, 68], [338, 60],
  [330, 58], [322, 60], [318, 68], [314, 80], [302, 90], [292, 95], [278, 92], [266, 82], [255, 67], [249, 84], [244, 106],
  [240, 128], [236, 146], [229, 158], [220, 162], [180, 163], [130, 163], [92, 164]];

/* from the V3 frame to the neck frame: 1.3 px a mm, turned 6.6° about the condyle so the occlusal plane lies level */
const MS = 0.558, MA = -6.6, MC = [334, 58], MT = [212, 56];
export const mXf = ([x, y]) => { const t = MA * Math.PI / 180, dx = (x - MC[0]) * MS, dy = (y - MC[1]) * MS;
  return [MT[0] + dx * Math.cos(t) - dy * Math.sin(t), MT[1] + dx * Math.sin(t) + dy * Math.cos(t)]; };
export const IN_MAND = `translate(${MT[0]} ${MT[1]}) rotate(${MA}) scale(${MS}) translate(${-MC[0]} ${-MC[1]})`;

/* the teeth, in the V3 frame: the mandibular ones on the crest (their necks at y 162, the third molar at x 208), the
   maxillary ones moved distally half a tooth (the canine over the mandibular canine and first premolar's embrasure), their
   cusps reaching about a millimeter past the mandibular ones'. Returns the two rows' SVG (lower, upper, svg both), the
   maxillary alveolar crest over each upper tooth, the last upper tooth and the back of its crown. */
export function teethRows(){
  const low = ["manM3", "manM2", "manM1", "manP2", "manP1", "manC"], XT = TEETH.XT, lows = [];
  let x = 208;
  low.forEach((t, i) => { if (i) x -= (XT[low[i - 1]].cw + XT[t].cw) / 2 * K; lows.push([t, x, 162 - XT[t].ch * K]); });
  /* the mandibular cusp line, mesial to distal, to read the occlusal level under each maxillary tooth */
  const line = lows.slice().reverse();
  const tipAt = (cx) => { for (let i = 0; i < line.length - 1; i++) { const [, x0, y0] = line[i], [, x1, y1] = line[i + 1];
    if (cx <= x1) return y0 + (y1 - y0) * Math.max(0, (cx - x0) / (x1 - x0)); } return line[line.length - 1][2]; };
  let lower = "", upper = "";
  const crest = [];
  for (const [t, cx] of lows) lower += lineTooth(t, cx, 162, K, { root: 3 }).svg;
  let ux = line[0][1] + XT.manC.cw / 2 * K;               // the maxillary canine over the mandibular C-P1 embrasure
  const ups = [];
  ["maxC", "maxP1", "maxP2", "maxM1", "maxM2", "maxM3"].forEach((t, i, a) => { if (i) ux += (XT[a[i - 1]].cw + XT[t].cw) / 2 * K; ups.push([t, ux]); });
  for (const [t, cx] of ups) {
    const cej = tipAt(cx) + 1.1 * K - XT[t].ch * K;
    upper += lineTooth(t, cx, cej, K, { upper: true, root: 3 }).svg;
    crest.push([cx, cej - 1.5 * K]);
  }
  const last = ups[ups.length - 1];
  return { lower, upper, svg: lower + upper, crest, last, back: last[1] + XT.maxM3.cw / 2 * K };
}

/* ---------- the neck frame (1.3 px a mm, the face to the left) ---------- */
/* the outline of the head, neck and shoulder in profile (the top of the head runs off the neck figure's page): the face
   from the forehead (index 0) to the throat (FACE_END), the front of the neck, the shoulder, the back of the neck */
export const SKIN = [[86, -4], [80, 8], [82, 18], [70, 38], [56, 58], [42, 74], [44, 81], [52, 85], [64, 88], [61, 100],
  [64, 112], [60, 122], [66, 133], [60, 150], [64, 166], [78, 178], [98, 194], [116, 204], [128, 210], [132, 224], [133, 236],
  [136, 250], [139, 280], [142, 320], [140, 360], [136, 424], [398, 424], [386, 356], [372, 316], [354, 284], [337, 250],
  [325, 200], [319, 150], [321, 118], [332, 92], [342, 62], [342, 30], [328, 0], [316, -4]];
export const FACE_END = 21;
/* the skull, faint, as if seen through the skin: the forehead, the nasal bones and the nose's bony opening, the maxilla
   down to the crest over the teeth and its tuberosity, up to the zygoma; under the zygomatic arch the infratemporal fossa;
   the articular eminence, the glenoid fossa over the condyle, the ear canal's floor, the mastoid process, the occipital
   bone's underside to the external occipital protuberance, and the back of the skull (to y -12, where the neck figure's
   page ends) */
export function skullPts(T){
  const crest = T.crest.map(mXf), tub = mXf([T.last[1] + TEETH.XT.maxM3.cw / 2 * K + 10, T.crest[5][1] + 6]);
  return [[96, -12], [92, -2], [87, 7], [90, 19], [84, 29], [74, 40], [81, 46], [86, 56], [88, 68], [86, 78], [80, 85],
    [76, 88], [81, 91], [83, 98], [86, 102], ...crest.map((p) => [p[0], p[1] - 0.6]), tub, [160, 98], [156, 88], [150, 80],
    [158, 72], [176, 66], [192, 61], [198, 58], [204, 51], [211, 50], [217, 54], [221, 60], [228, 63], [234, 68], [240, 80],
    [245, 92], [249, 96], [254, 92], [261, 80], [268, 72], [284, 73], [304, 72], [318, 68], [329, 62], [335, 44], [335, 24],
    [331, 6], [324, -12]];
}
/* the orbit's opening, in front of the lateral orbital rim */
export const ORBIT = [[95, 4], [108, -1], [120, 1], [125, 12], [125, 24], [121, 33], [112, 39], [101, 39], [94, 33], [91, 22], [92, 12]];
/* the zygoma and the zygomatic arch: the frontal process up the orbit's lateral rim, the body under the orbit, the arch
   back to its root over the articular eminence (over the coronoid process, which passes under it) */
export const ZYG = [[121, -2], [126, 10], [126, 23], [121, 33], [112, 39], [106, 41], [110, 51], [118, 63], [126, 74], [138, 76],
  [150, 71], [168, 65], [186, 61], [197, 58], [201, 53], [196, 50], [176, 50], [154, 48], [145, 40], [139, 26], [134, 12], [130, 0]];
/* the window under the arch into the infratemporal fossa, between the coronoid and the condyle */
export const ITF = [[171, 66], [186, 62], [197, 59], [205, 63], [206, 72], [201, 81], [190, 85], [178, 80], [171, 72]];
/* the face: the ear (its outline, the helix's inner edge, the antihelix around the concha, the canal behind the tragus),
   the upper and lower lids, the brow, the nostril and the lips' line */
export const EAR = [[218, 34], [226, 16], [244, 10], [260, 18], [266, 36], [264, 56], [256, 74], [248, 88], [242, 100], [232, 102], [226, 94], [224, 82], [218, 70], [216, 52]];
export const HELIX = [[230, 26], [246, 20], [256, 34], [254, 54], [246, 72], [236, 84]];
export const ANTIHELIX = [[226, 50], [234, 44], [243, 50], [240, 66], [230, 72]];
export const CANAL = [227, 62];
export const LID_UP = [[94, 22], [104, 17], [117, 21]], LID_LOW = [[95, 23], [105, 27], [116, 23]];
export const BROW = [[86, 7], [100, 4], [120, 9]];
export const NOSTRIL = [[50, 79], [58, 73], [68, 77], [64, 84]];
export const LIPS = [[63, 112], [74, 113]];
