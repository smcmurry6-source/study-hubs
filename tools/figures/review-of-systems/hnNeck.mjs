// Head & Neck Anatomy, The neck: triangles, root, viscera and autonomics: the left side of the head and neck (the face to
// the viewer's left), the skin and platysma taken off the neck, with its triangles shaded and lettered as the notes bound
// them. The anterior triangle (the midline, the mandible's lower border, the SCM's front edge) split by the digastric and
// the omohyoid's superior belly into the submandibular, submental, carotid and muscular triangles; the posterior triangle
// (the SCM's back edge, the trapezius's front edge, the clavicle's middle third) split by the omohyoid's inferior belly into
// the occipital and supraclavicular triangles. The face, the ear and the skull and jaw (drawn as if seen through the skin)
// are there to orient by; the muscles and bones that bound the triangles are drawn, not lettered; inside the triangles only
// the muscles of their floors and the larynx and trachea under the strap muscles are drawn, under the tint (nothing the
// questions ask about: no gland, vessel or nerve).
// Sources: Gray's Anatomy (41st ed.) and Netter's Atlas of Human Anatomy, the triangles of the neck and the muscles of the
// neck in lateral view (the SCM from the mastoid process and the superior nuchal line's lateral half to the manubrium and
// the clavicle's medial third, by a rounded sternal and a broad clavicular head; the trapezius from the superior nuchal
// line and the external occipital protuberance to the clavicle's lateral third, the acromion and the scapula's spine, its
// front edge meeting the SCM's back edge at the occiput; the digastric's posterior belly from the mastoid notch, passing
// just below the angle of the mandible, to its tendon held to the hyoid where the body meets the greater horn, the
// anterior belly to the digastric fossa beside the symphysis; the omohyoid's superior belly from the hyoid's body, its
// tendon under the SCM at about the cricoid, its inferior belly across the posterior triangle a couple of centimeters
// above the clavicle and under the trapezius to the scapula; the floors: the mylohyoid and hyoglossus, the thyrohyoid and
// the constrictors, the infrahyoid strap muscles over the larynx, the splenius, levator scapulae and scalenes); Gray's,
// osteology, for the bones' shapes: the hyoid's body, greater horn ending in a tubercle and lesser horn at their junction,
// its greater horn's tip in the carotid triangle; the clavicle's enlarged sternal end, its shaft, its flattened acromial end
// with the conoid tubercle beneath, the acromioclavicular joint, the acromion and the spine of the scapula; the skull's side
// (norma lateralis): the zygomatic arch over the coronoid process, from the zygoma back to the articular eminence and the
// glenoid fossa that holds the condyle in front of the ear, the mastoid process behind and below the ear canal, the external
// occipital protuberance; the mandible's mental foramen below the second premolar and its oblique line; the levels from the
// notes (the hyoid at C3, the thyroid cartilage at C4-C5, the cricoid at C6). The mandible is the V3 figure's (hnItf.mjs:
// an adult's, the ramus about 60 mm, the gonial angle about 120°), the teeth from the tooth library (widget/teeth.js) in a
// Class I occlusion (the maxillary canine in the embrasure between the mandibular canine and first premolar). The view is
// the textbooks' side view, the shoulder turned a little toward us so the clavicle shows its length; proportions schematic.
// Refined 2026-12-01: the digastric's anterior belly runs up to the mandible, so the submandibular and submental triangles
// reach the jaw, and the digastric and omohyoid are drawn under the SCM, which covers them (Gray's; Netter's). Redrawn
// 2026-12-01 (Sam: "hard to orient yourself"): the whole head and neck in profile, the face, the ear and the mandible, the
// muscles drawn with their fibers. Redrawn again the same day (Sam: "still looks wonky. Particularly the shape and
// positioning of the bones"): the bones to their real shapes and places (the clavicle shorter, S-curved, ending at the
// acromion over the shoulder; the hyoid's body and horns; the mastoid behind the ear; the skull faintly, so the condyle
// sits in its fossa under the zygomatic arch; the upper teeth in occlusion; the manubrium), the trapezius's fibers running
// down its front edge, the larynx's cartilages and the trachea under the strap muscles.
import { svg, label, note, smooth, P, r1, TEETH, lineTooth } from "./shared.mjs";

/* a muscle as a band: a center line and a half-width (a number, or a function of 0..1 along it) */
function bandPts(pts, w){
  const L = [], R = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
    const hw = typeof w === "function" ? w(i / (pts.length - 1)) : w;
    L.push([pts[i][0] - dy / n * hw, pts[i][1] + dx / n * hw]); R.push([pts[i][0] + dy / n * hw, pts[i][1] - dx / n * hw]);
  }
  return L.concat(R.reverse());
}
let CLIPS = 0;
/* a muscle: its fill, its fibers (straight lines at an angle, or lines along its center line), clipped to it, its edge */
function muscle(d, o = {}){
  const id = "__U__m" + (++CLIPS);
  let fib = "";
  if (o.along) {
    /* lines running the length of a band, at fractions of its half-width either side of its center line */
    const [pts, w] = o.along, n = o.n || 4, W = typeof w === "function" ? w : () => w;
    for (let j = 0; j < n; j++) {
      const f = -0.7 + 1.4 * j / (n - 1);
      const line = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, hw = W(i / (pts.length - 1)) * f;
        return [p[0] - dy / m * hw, p[1] + dx / m * hw]; });
      fib += `<path class="rsf-fiber" d="${smooth(line)}"/>`;
    }
  } else {
    const a = (o.angle || 0) * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), sp = o.gap || 5;
    for (let t = -420; t <= 420; t += sp) {
      const cx = 200 - uy * t, cy = 210 + ux * t;
      fib += `<path class="rsf-fiber" d="M${r1(cx - ux * 420)} ${r1(cy - uy * 420)}L${r1(cx + ux * 420)} ${r1(cy + uy * 420)}"/>`;
    }
  }
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path class="rsf-musc"${o.op ? ` opacity="${o.op}"` : ""} d="${d}"${o.noEdge ? ` stroke="none"` : ""}/>` +
    `<g clip-path="url(#${id})"${o.op ? ` opacity="${o.op}"` : ""}>${fib}</g>` + (o.noEdge ? "" : `<path d="${d}" fill="none" stroke="var(--rsf-musc-line)" stroke-width="1.1" stroke-linejoin="round"/>`);
}

/* the mandible: the V3 figure's adult mandible (hnItf.mjs: the ramus about 60 mm, the gonial angle about 120°, drawn at
   2.4 px a mm), brought to this figure's 1.3 px a mm and turned 6.6° about the condyle, so its occlusal plane lies level;
   its teeth from the tooth library, the canine back to the third molar, the maxillary ones in a Class I occlusion */
const MAND_ITF = [[80, 166], [72, 184], [66, 206], [70, 224], [86, 238], [130, 237], [180, 232], [226, 224], [250, 219], [268, 214],
  [281, 205], [287, 192], [292, 172], [298, 150], [304, 130], [310, 110], [316, 94], [322, 84], [336, 78], [342, 68], [338, 60],
  [330, 58], [322, 60], [318, 68], [314, 80], [302, 90], [292, 95], [278, 92], [266, 82], [255, 67], [249, 84], [244, 106],
  [240, 128], [236, 146], [229, 158], [220, 162], [180, 163], [130, 163], [92, 164]];
const MS = 0.558, MA = -6.6, MC = [334, 58], MT = [212, 56], K = 2.4;
const mXf = ([x, y]) => { const t = MA * Math.PI / 180, dx = (x - MC[0]) * MS, dy = (y - MC[1]) * MS;
  return [MT[0] + dx * Math.cos(t) - dy * Math.sin(t), MT[1] + dx * Math.sin(t) + dy * Math.cos(t)]; };
const IN_MAND = `translate(${MT[0]} ${MT[1]}) rotate(${MA}) scale(${MS}) translate(${-MC[0]} ${-MC[1]})`;

/* the teeth, in the V3 figure's frame: the mandibular ones on the crest (their necks at y 162), the maxillary ones moved
   distally half a tooth (the canine over the mandibular canine and first premolar's embrasure), their cusps reaching about
   a millimeter past the mandibular ones' */
function teethRows(){
  const low = ["manM3", "manM2", "manM1", "manP2", "manP1", "manC"], XT = TEETH.XT, lows = [];
  let x = 208;
  low.forEach((t, i) => { if (i) x -= (XT[low[i - 1]].cw + XT[t].cw) / 2 * K; lows.push([t, x, 162 - XT[t].ch * K]); });
  /* the mandibular cusp line, mesial to distal, to read the occlusal level under each maxillary tooth */
  const line = lows.slice().reverse();
  const tipAt = (cx) => { for (let i = 0; i < line.length - 1; i++) { const [, x0, y0] = line[i], [, x1, y1] = line[i + 1];
    if (cx <= x1) return y0 + (y1 - y0) * Math.max(0, (cx - x0) / (x1 - x0)); } return line[line.length - 1][2]; };
  let out = "";
  const crest = [];
  for (const [t, cx] of lows) out += lineTooth(t, cx, 162, K, { root: 3 }).svg;
  let ux = line[0][1] + XT.manC.cw / 2 * K;               // the maxillary canine over the mandibular C-P1 embrasure
  const ups = [];
  ["maxC", "maxP1", "maxP2", "maxM1", "maxM2", "maxM3"].forEach((t, i, a) => { if (i) ux += (XT[a[i - 1]].cw + XT[t].cw) / 2 * K; ups.push([t, ux]); });
  for (const [t, cx] of ups) {
    const cej = tipAt(cx) + 1.1 * K - XT[t].ch * K;
    out += lineTooth(t, cx, cej, K, { upper: true, root: 3 }).svg;
    crest.push([cx, cej - 1.5 * K]);
  }
  return { svg: out, crest, last: ups[ups.length - 1] };
}

export default function(){
  CLIPS = 0;
  /* the outline of the head, neck and shoulder in profile, the face to the left (the top of the head runs off the page) */
  const skin = smooth([[86, -4], [80, 8], [82, 18], [70, 38], [56, 58], [42, 74], [44, 81], [52, 85], [64, 88], [61, 100],
    [64, 112], [60, 122], [66, 133], [60, 150], [64, 166], [78, 178], [98, 194], [116, 204], [128, 210], [132, 224], [133, 236],
    [136, 250], [139, 280], [142, 320], [140, 360], [136, 424], [398, 424], [386, 356], [372, 316], [354, 284], [337, 250],
    [325, 200], [319, 150], [321, 118], [332, 92], [342, 62], [342, 30], [328, 0], [316, -4]], true);

  /* the teeth and the maxilla's alveolar crest over them (into this figure's frame) */
  const T = teethRows();
  const crest = T.crest.map(mXf), tub = mXf([T.last[1] + TEETH.XT.maxM3.cw / 2 * K + 10, T.crest[5][1] + 6]);
  /* the skull, faint, as if seen through the skin: the forehead, the nasal bones and the nose's bony opening, the maxilla
     down to the crest over the teeth and its tuberosity, up to the zygoma; under the zygomatic arch the infratemporal fossa;
     the articular eminence, the glenoid fossa over the condyle, the ear canal's floor, the mastoid process, the occipital
     bone's underside to the external occipital protuberance, and the back of the skull */
  const skull = smooth([[96, -12], [92, -2], [87, 7], [90, 19], [84, 29], [74, 40], [81, 46], [86, 56], [88, 68], [86, 78], [80, 85],
    [76, 88], [81, 91], [83, 98], [86, 102], ...crest.map((p) => [p[0], p[1] - 0.6]), tub, [160, 98], [156, 88], [150, 80],
    [158, 72], [176, 66], [192, 61], [198, 58], [204, 51], [211, 50], [217, 54], [221, 60], [228, 63], [234, 68], [240, 80],
    [245, 92], [249, 96], [254, 92], [261, 80], [268, 72], [284, 73], [304, 72], [318, 68], [329, 62], [335, 44], [335, 24],
    [331, 6], [324, -12]], true);
  /* the orbit's opening, in front of the lateral orbital rim */
  const orbit = smooth([[95, 4], [108, -1], [120, 1], [125, 12], [125, 24], [121, 33], [112, 39], [101, 39], [94, 33], [91, 22], [92, 12]], true);
  /* the zygoma and the zygomatic arch: the frontal process up the orbit's lateral rim, the body under the orbit, the arch
     back to its root over the articular eminence (over the coronoid process, which passes under it) */
  const zyg = smooth([[121, -2], [126, 10], [126, 23], [121, 33], [112, 39], [106, 41], [110, 51], [118, 63], [126, 74], [138, 76],
    [150, 71], [168, 65], [186, 61], [197, 58], [201, 53], [196, 50], [176, 50], [154, 48], [145, 40], [139, 26], [134, 12], [130, 0]], true);
  /* the window under the arch into the infratemporal fossa, between the coronoid and the condyle */
  const itf = smooth([[171, 66], [186, 62], [197, 59], [205, 63], [206, 72], [201, 81], [190, 85], [178, 80], [171, 72]], true);

  const mand = smooth(MAND_ITF.map(mXf), true);
  const mentalF = mXf([137, 199]);
  const oblique = smooth([[236, 150], [228, 168], [214, 184], [192, 194], [168, 199]].map(mXf));
  const mastoid = smooth([[236, 64], [242, 78], [246, 90], [249, 97], [254, 94], [260, 82], [266, 70], [258, 63]], true);

  /* the hyoid: its body at the front, the greater horn back and up to its tubercle, the lesser horn at their junction */
  const hyoid = smooth([[140, 197], [137.5, 205], [139, 212], [146, 214.5], [154, 211], [162, 205.5], [172, 200.5], [181, 196],
    [187, 193], [191.5, 190.5], [193.5, 187], [191.5, 183.5], [187.5, 183], [184, 185], [177, 189], [168, 193.5], [159, 196.5],
    [150, 197], [144, 196]], true);
  const lesser = smooth([[151, 197.5], [152.5, 191.5], [155.5, 190.5], [157, 196.5]], true);
  /* the clavicle: the enlarged sternal end, the shaft, the flattened acromial end with the conoid tubercle beneath; past the
     acromioclavicular joint the acromion and the spine of the scapula running back under the trapezius; the manubrium */
  const clav = smooth([[150, 308], [158, 302.5], [170, 301.5], [184, 303], [200, 300.5], [222, 297], [246, 293], [268, 288.5],
    [284, 284.5], [295, 281], [300, 282], [301, 289], [299, 295.5], [289, 298], [280, 300.5], [274, 303], [268, 302], [250, 306.5],
    [226, 310.5], [204, 314.5], [188, 318.5], [176, 324], [164, 326.5], [153, 323.5], [148, 316]], true);
  const acrom = smooth([[303.5, 281.5], [316, 278.5], [330, 281], [338, 287], [352, 294], [364, 301], [366, 307], [360, 309],
    [346, 302.5], [334, 298], [322, 299], [306, 297], [303, 290]], true);
  const manub = smooth([[147, 321], [156, 319], [166, 319], [166, 340], [163, 360], [146, 360], [147, 340]], true);
  /* the larynx and trachea under the strap muscles: the thyroid cartilage (its lamina, the prominence in front, the
     superior horn up toward the hyoid's, the inferior horn on the cricoid), the cricoid (its narrow arch in front, its
     lamina behind), the tracheal rings */
  const thyroid = smooth([[136, 219], [148, 216.5], [162, 216], [170, 213.5], [176, 205], [179, 199], [182.5, 200], [180.5, 208],
    [177, 217], [175, 234], [173, 250], [171.5, 259], [168, 258.5], [166, 252.5], [153, 250.5], [141, 252], [136.5, 244],
    [134, 232], [133.5, 224]], true);
  const cricoid = smooth([[139, 255], [152, 254], [162, 250], [167, 241], [176, 240], [178.5, 252], [176.5, 267], [161, 269.5],
    [148, 265.5], [140, 262]], true);
  let rings = "";
  for (let i = 0; i < 6; i++) { const y = 274 + i * 8.2, x0 = 141.5 + (y - 270) * 0.22;
    rings += `<rect class="rsf-cart" x="${r1(x0)}" y="${r1(y)}" width="27" height="5.2" rx="2.6"/>`; }

  /* the window, the skin taken off the neck: under the mandible from the chin to the angle, up behind the ramus to the ear
     lobe and the mastoid, along the skull's base to the nape, down the back of the neck, along the scapula's spine, the
     acromion and the clavicle, over the manubrium, up the front */
  const win = smooth([[80, 176], [110, 168], [138, 162], [163, 155], [185, 146], [193, 139], [206, 122], [222, 108], [236, 100],
    [249, 96], [262, 81], [272, 74], [290, 74], [312, 70], [330, 64], [352, 70], [352, 150], [362, 250], [380, 296], [372, 306],
    [346, 299], [322, 290], [300, 288], [272, 294], [240, 300], [200, 307], [168, 312], [152, 318], [140, 322], [139, 280],
    [136, 250], [133, 236], [132, 224], [128, 210], [116, 204], [98, 194]], true);

  /* the muscles that bound the triangles: the SCM (from the mastoid and the nuchal line to the manubrium by its rounded
     sternal head and to the clavicle's medial third by its broad clavicular head), the trapezius (its front edge from the
     occiput to the clavicle's lateral third, behind it to the acromion, the spine and the back of the neck) */
  const scm = smooth([[248, 95], [256, 85], [264, 75], [276, 73], [285, 75], [275, 110], [263, 148], [249, 186], [236, 222],
    [223, 256], [212, 284], [205, 302], [190, 305], [177, 308], [174, 297], [170, 289], [165, 300], [159, 315], [150, 321],
    [153, 300], [160, 278], [168, 258], [184, 222], [200, 186], [214, 152], [226, 124], [236, 104]], true);
  const trap = smooth([[289, 74], [293, 110], [292, 160], [287, 210], [279, 250], [270, 280], [263, 294], [280, 289],
    [300, 284], [324, 285], [350, 296], [372, 306], [390, 300], [372, 200], [356, 100], [346, 64], [330, 63], [312, 69]], true);
  const digPost = [[240, 97], [223, 116], [205, 139], [186, 164], [168, 190]];
  const digAnt = [[160, 195], [138, 189], [114, 180], [90, 172]];
  const omoSup = [[146, 214], [160, 228], [174, 242], [190, 254], [204, 259]];
  const omoInf = [[206, 259], [226, 259], [246, 264], [264, 272], [282, 285]];
  const wPost = (t) => 3 + 3.4 * Math.sin(Math.PI * t), wAnt = (t) => 2.4 + 2.8 * Math.sin(Math.PI * t), wInf = (t) => 3.4 + 1.4 * Math.sin(Math.PI * t);
  const dPost = P(bandPts(digPost, wPost)), dAnt = P(bandPts(digAnt, wAnt)), oSup = P(bandPts(omoSup, 4)), oInf = P(bandPts(omoInf, wInf));
  /* the digastric's intermediate tendon, held to the hyoid by its fibrous loop where the body meets the greater horn */
  const tdn = "M166 192Q157 196 150 194";
  const tendon = `<path d="${tdn}" fill="none" stroke="var(--rsf-musc-line)" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="${tdn}" fill="none" stroke="var(--rsf-bone-hi)" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M153.5 191.5Q151 196.5 154.5 199" fill="none" stroke="var(--rsf-musc-line)" stroke-width="1"/>`;

  /* the triangles (each drawn under its boundary muscles, which hide its edges) */
  const A = [[84, 172], [110, 166], [140, 158], [166, 150], [190, 138], [208, 130], [205, 138], [186, 164], [168, 190], [160, 195],
    [138, 189], [114, 180], [90, 172]];
  const B = [[70, 172], [90, 172], [114, 180], [138, 189], [158, 197], [146, 205], [124, 214], [96, 200], [72, 184]];
  const C = [[230, 110], [205, 139], [186, 164], [168, 190], [158, 199], [148, 212], [160, 228], [174, 242], [190, 254], [204, 259],
    [212, 236], [226, 196], [238, 156], [244, 118]];
  const D = [[124, 212], [146, 213], [160, 228], [174, 242], [190, 254], [204, 259], [192, 290], [170, 314], [156, 324], [136, 330],
    [132, 280], [128, 240]];
  const E = [[272, 78], [298, 76], [300, 130], [296, 190], [288, 240], [281, 278], [264, 272], [246, 264], [226, 259], [212, 262],
    [222, 226], [236, 186], [250, 140], [262, 100]];
  const F = [[212, 262], [226, 259], [246, 264], [264, 272], [282, 285], [278, 296], [262, 296], [232, 301], [204, 306], [198, 298], [206, 280]];

  /* the floors of the triangles: the mylohyoid and hyoglossus, the thyrohyoid and constrictors, the strap muscles over the
     larynx and trachea, the splenius, levator scapulae and scalenes */
  const floor = (pts, angle, gap) => muscle(smooth(pts, true), { angle, gap, op: 0.6, noEdge: true });
  const floors =
    floor([[78, 174], [140, 158], [192, 136], [212, 128], [200, 150], [172, 192], [130, 200], [86, 188]], 54, 5) +
    floor([[150, 208], [190, 168], [232, 108], [244, 118], [222, 190], [204, 262], [160, 232]], 4, 5) +
    `<path class="rsf-cart" d="${cricoid}"/><path class="rsf-cart" d="${thyroid}"/>` +
    `<path d="${smooth([[169, 219], [160, 233], [150, 247]])}" fill="none" stroke="var(--rsf-cart-line)" stroke-width="1" stroke-linecap="round"/>` + rings +
    floor([[124, 212], [148, 212], [176, 244], [206, 262], [190, 300], [160, 330], [136, 330], [130, 246]], 86, 4.5) +
    /* the posterior triangle's floor, one sheet: the splenius above, the levator scapulae and the scalenes below */
    floor([[258, 90], [290, 74], [304, 120], [298, 200], [288, 262], [276, 304], [200, 312], [214, 262], [236, 200], [252, 140]], 108, 5);

  const defs = `<clipPath id="__U__win"><path d="${win}"/></clipPath><clipPath id="__U__skin"><path d="${skin}"/></clipPath>`;
  const ghost = `<g style="opacity:var(--rsf-ghost)"><path class="rsf-bone" d="${skull}" stroke-width="1.1"/>` +
    `<path class="rsf-bone-lo" d="${orbit}" opacity=".7"/><path d="${orbit}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1"/>` +
    `<path class="rsf-pit" d="${itf}" opacity=".32"/></g>`;
  const zygoma = `<path class="rsf-bone" d="${zyg}" style="opacity:var(--rsf-ghost)" stroke="none"/><path d="${zyg}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1.1" stroke-linejoin="round" opacity=".8"/>` +
    `<path d="${smooth([[201, 51], [222, 48], [242, 53]])}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1" style="opacity:var(--rsf-ghost)" stroke-linecap="round"/>`;
  const body = defs +
    `<path class="rsf-skin" d="${skin}"/>` +
    `<g clip-path="url(#__U__skin)">` + ghost +
    `<g clip-path="url(#__U__win)"><path d="${win}" fill="var(--rsf-fill)"/>` + floors +
    /* the tints, over the floors */
    `<g opacity=".72"><path class="rsf-r-a" d="${P(A)}"/><path class="rsf-r-e" d="${P(B)}"/><path class="rsf-r-d" d="${P(C)}"/>` +
    `<path class="rsf-r-b" d="${P(D)}"/><path class="rsf-r-c" d="${P(E)}"/><path class="rsf-r-f" d="${P(F)}"/></g>` +
    /* the boundary muscles: the digastric and omohyoid under the trapezius and the SCM */
    muscle(dPost, { along: [digPost, wPost], n: 3 }) + muscle(dAnt, { along: [digAnt, wAnt], n: 3 }) + tendon +
    muscle(oSup, { along: [omoSup, 4], n: 3 }) + muscle(oInf, { along: [omoInf, wInf], n: 3 }) +
    muscle(trap, { angle: 96, gap: 4.5 }) +
    muscle(scm, { angle: 111, gap: 4 }) +
    `<path d="${smooth([[177, 308], [174, 297], [170, 289], [165, 300], [159, 315]])}" fill="none" stroke="var(--rsf-musc-line)" stroke-width="1.1"/>` +
    `</g>` +
    `<path d="${win}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.4"/>` +
    /* the shoulder under the skin: the deltoid's front and back edges below the clavicle, the acromion and the spine */
    `<path d="${smooth([[272, 305], [275, 330], [281, 356]])}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.2" stroke-linecap="round"/>` +
    `<path d="${smooth([[352, 307], [349, 331], [343, 356]])}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.2" stroke-linecap="round"/>` +
    /* the bones that bound the triangles: the manubrium, the clavicle and acromion, the hyoid, the mastoid, the mandible
       with its teeth, the zygoma and its arch over the coronoid */
    `<path class="rsf-bone" d="${manub}"/><path class="rsf-bone" d="${acrom}"/><path class="rsf-bone" d="${clav}"/>` +
    `<path class="rsf-bone" d="${hyoid}"/><path class="rsf-bone" d="${lesser}"/>` + tendon +
    `<path class="rsf-bone" d="${mastoid}"/>` +
    `<path class="rsf-bone" d="${mand}"/>` +
    `<path d="${oblique}" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1" stroke-linecap="round"/>` +
    `<ellipse class="rsf-pit" cx="${r1(mentalF[0])}" cy="${r1(mentalF[1])}" rx="2.4" ry="1.8" opacity=".75"/>` +
    `<g transform="${IN_MAND}">${T.svg}</g>` + zygoma + `</g>` +
    /* the face: the ear (the canal behind the tragus), the eye and brow, the nostril and the lips */
    `<path class="rsf-skin" d="${smooth([[218, 34], [226, 16], [244, 10], [260, 18], [266, 36], [264, 56], [256, 74], [248, 88], [242, 100], [232, 102], [226, 94], [224, 82], [218, 70], [216, 52]], true)}"/>` +
    `<path d="${smooth([[230, 26], [246, 20], [256, 34], [254, 54], [246, 72], [236, 84]])}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.3" stroke-linecap="round"/>` +
    `<path d="${smooth([[226, 50], [234, 44], [243, 50], [240, 66], [230, 72]])}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.1" stroke-linecap="round"/>` +
    `<ellipse cx="227" cy="62" rx="3" ry="4.2" fill="var(--rsf-skin-line)" opacity=".8"/>` +
    `<path d="${smooth([[94, 22], [104, 17], [117, 21]])}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.7" stroke-linecap="round"/>` +
    `<path d="${smooth([[95, 23], [105, 27], [116, 23]])}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1" stroke-linecap="round"/>` +
    `<path d="${smooth([[86, 7], [100, 4], [120, 9]])}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="${smooth([[50, 79], [58, 73], [68, 77], [64, 84]])}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.3" stroke-linecap="round"/>` +
    `<path d="M63 112L74 113" stroke="var(--rsf-skin-line)" stroke-width="1.3" stroke-linecap="round"/>` +
    `<path class="rsf-ink" d="${skin}" stroke-width="1.4"/>` +
    note(14, 18, "Left side", { anchor: "start" });
  const labels =
    label("A", 144, 172, 144, 172, { noLead: true }) +
    label("B", 108, 188, 50, 222) +
    label("C", 171, 222, 171, 222, { noLead: true }) +
    label("D", 151, 250, 151, 250, { noLead: true }) +
    label("E", 268, 196, 268, 196, { noLead: true }) +
    label("F", 236, 285, 236, 285, { noLead: true });
  return {
    id: "hnNeck", lec: "hn-neck",
    title: "The triangles of the neck",
    caption: "The neck: triangles, root, viscera and autonomics: the left side of the head and neck, facing left, the skin and platysma taken off the neck, its triangles shaded between the muscles and bones that bound them (the SCM, the trapezius, the digastric, the omohyoid, the mandible, the hyoid and the clavicle); the skull and jaw drawn as if seen through the skin. Schematic.",
    svg: svg(400, 356, "A side view of the head and neck, the face to the left, with the neck's muscles drawn and six triangles between them shaded and lettered A to F.", body + labels),
    key: [
      ["A", "Submandibular triangle: between the mandible and the digastric's two bellies (the submandibular gland, the facial artery and vein, nodes)"],
      ["B", "Submental triangle: between the anterior bellies of the digastric and the hyoid, at the midline"],
      ["C", "Carotid triangle: between the posterior belly of the digastric, the superior belly of the omohyoid and the SCM"],
      ["D", "Muscular triangle: between the superior belly of the omohyoid, the SCM and the midline"],
      ["E", "Occipital triangle: the posterior triangle above the omohyoid's inferior belly (CN XI crosses it)"],
      ["F", "Supraclavicular (subclavian) triangle: the posterior triangle below the omohyoid's inferior belly, above the clavicle"],
    ],
  };
}
