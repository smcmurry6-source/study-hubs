// Head & Neck Anatomy, The neck: triangles, root, viscera and autonomics: the left side of the head and neck (the face to
// the viewer's left), the skin and platysma taken off the neck, with its triangles shaded and lettered as the notes bound
// them. The anterior triangle (the midline, the mandible's lower border, the SCM's front edge) split by the digastric and
// the omohyoid's superior belly into the submandibular, submental, carotid and muscular triangles; the posterior triangle
// (the SCM's back edge, the trapezius's front edge, the clavicle) split by the omohyoid's inferior belly into the occipital
// and supraclavicular triangles. The face, the ear and the mandible (drawn as if seen through the cheek) are there to
// orient by; the muscles and bones that bound the triangles are drawn, not lettered; inside the triangles only the muscles
// of their floors are drawn, under the tint (nothing the questions ask about: no gland, vessel or nerve).
// Sources: Gray's Anatomy (41st ed.) and Netter's Atlas of Human Anatomy, the triangles of the neck and the muscles of the
// neck in lateral view (the SCM from the mastoid to the manubrium and the clavicle's medial third, the digastric's two
// bellies meeting at the hyoid, the posterior belly from the mastoid notch, the anterior to the digastric fossa beside the
// symphysis, the omohyoid's tendon under the SCM at about the cricoid, its inferior belly across the lower posterior
// triangle to the scapula, the trapezius to the clavicle's lateral third; the floors: the mylohyoid and hyoglossus, the
// thyrohyoid and the constrictors, the infrahyoid strap muscles over the larynx, the splenius, levator scapulae and
// scalenes); the mandible's shape and the condyle in front of the tragus from the same; proportions schematic. Refined
// 2026-12-01: the digastric's anterior belly runs up to the mandible, so the submandibular and submental triangles reach
// the jaw, and the digastric and omohyoid are drawn under the SCM, which covers them (Gray's; Netter's). Redrawn
// 2026-12-01 (Sam: "hard to orient yourself"): the whole head and neck in profile, the face, the ear and the mandible, the
// muscles drawn with their fibers.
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
   2.4 px a mm), brought to this figure's 1.3 px a mm and turned 6.6° about the condyle, as the head is held a little
   extended; its teeth from the tooth library, the canine back to the third molar */
const MAND_ITF = [[80, 166], [72, 184], [66, 206], [70, 224], [86, 238], [130, 237], [180, 232], [226, 224], [250, 219], [268, 214],
  [281, 205], [287, 192], [292, 172], [298, 150], [304, 130], [310, 110], [316, 94], [322, 84], [336, 78], [342, 68], [338, 60],
  [330, 58], [322, 60], [318, 68], [314, 80], [302, 90], [292, 95], [278, 92], [266, 82], [255, 67], [249, 84], [244, 106],
  [240, 128], [236, 146], [229, 158], [220, 162], [180, 163], [130, 163], [92, 164]];
const MS = 0.558, MA = -6.6, MC = [334, 58], MT = [212, 56];
const mXf = ([x, y]) => { const t = MA * Math.PI / 180, dx = (x - MC[0]) * MS, dy = (y - MC[1]) * MS;
  return [MT[0] + dx * Math.cos(t) - dy * Math.sin(t), MT[1] + dx * Math.sin(t) + dy * Math.cos(t)]; };

export default function(){
  CLIPS = 0;
  /* the outline of the head, neck and shoulder in profile, the face to the left (the top of the head runs off the page) */
  const skin = smooth([[86, -4], [80, 8], [82, 18], [70, 38], [56, 58], [42, 74], [44, 81], [52, 85], [64, 88], [61, 100],
    [64, 112], [60, 122], [66, 133], [60, 150], [64, 166], [78, 178], [98, 194], [116, 204], [128, 210], [132, 224], [133, 236],
    [136, 250], [139, 280], [142, 320], [140, 360], [136, 424], [404, 424], [404, 292], [370, 276], [342, 246], [326, 200],
    [318, 150], [320, 118], [332, 92], [342, 62], [342, 30], [328, 0], [316, -4]], true);
  /* the neck's window, the skin taken off: under the mandible from the chin to the angle, behind the ear to the mastoid,
     along the skull's base to the nape, down the back of the neck and the shoulder, along the clavicle, up the front */
  const win = smooth([[80, 176], [110, 168], [138, 162], [163, 155], [185, 147], [193, 140], [214, 122], [240, 108], [266, 100],
    [300, 98], [321, 112], [318, 150], [326, 200], [342, 246], [370, 276], [404, 292], [404, 300], [380, 293], [344, 299],
    [300, 306], [250, 312], [200, 318], [152, 324], [142, 320], [139, 280], [136, 250], [133, 236], [132, 224], [128, 210],
    [116, 204], [98, 194]], true);
  const mand = smooth(MAND_ITF.map(mXf), true);
  const teethTypes = ["manM3", "manM2", "manM1", "manP2", "manP1", "manC"];
  let tx = 208, teeth = "";
  teethTypes.forEach((t, i) => { if (i) tx -= (TEETH.XT[teethTypes[i - 1]].cw + TEETH.XT[t].cw) / 2 * 2.4; teeth += lineTooth(t, tx, 162, 2.4, { root: 3 }).svg; });
  teeth = `<g transform="translate(${MT[0]} ${MT[1]}) rotate(${MA}) scale(${MS}) translate(${-MC[0]} ${-MC[1]})">${teeth}</g>`;
  const mastoid = smooth([[236, 82], [250, 84], [254, 98], [248, 110], [240, 102]], true);
  const clav = smooth([[150, 319], [200, 312], [250, 306], [300, 300], [344, 293], [380, 285], [384, 293], [346, 304], [302, 311], [252, 317], [202, 323], [152, 330]], true);
  const hyoid = smooth([[138, 202], [158, 200], [178, 192], [181, 197], [160, 208], [140, 211]], true);
  /* the larynx under the strap muscles: the thyroid cartilage's lamina and prominence, the cricoid */
  const thyroid = smooth([[134, 222], [152, 218], [170, 220], [174, 234], [168, 248], [140, 252], [135, 240]], true);
  const cricoid = smooth([[139, 256], [160, 256], [168, 264], [142, 266]], true);

  /* the muscles that bound the triangles */
  const scm = smooth([[232, 106], [222, 140], [210, 178], [194, 218], [178, 256], [162, 290], [150, 320], [162, 322], [168, 300],
    [172, 318], [202, 316], [204, 296], [216, 266], [230, 226], [244, 184], [254, 140], [258, 102], [246, 98]], true);
  const trap = smooth([[278, 98], [296, 140], [310, 186], [322, 232], [332, 270], [338, 294], [380, 286], [404, 290], [404, 284],
    [370, 274], [342, 244], [326, 198], [318, 150], [321, 112], [300, 98]], true);
  const digPost = [[238, 114], [218, 138], [196, 160], [176, 182], [162, 194]];
  const digAnt = [[146, 197], [122, 186], [102, 176], [90, 170]];
  const omoSup = [[144, 212], [156, 227], [168, 242], [182, 258]];
  const omoInf = [[212, 262], [256, 268], [298, 275], [342, 285]];
  const wPost = (t) => 3 + 3.2 * Math.sin(Math.PI * t), wAnt = (t) => 2.4 + 2.8 * Math.sin(Math.PI * t), wInf = (t) => 3.6 + 1.4 * Math.sin(Math.PI * t);
  const dPost = P(bandPts(digPost, wPost)), dAnt = P(bandPts(digAnt, wAnt)), oSup = P(bandPts(omoSup, 4.2)), oInf = P(bandPts(omoInf, wInf));
  /* the digastric's intermediate tendon, held to the hyoid by its fibrous loop */
  const tdn = "M163 193Q154 200 145 197";
  const tendon = `<path d="${tdn}" fill="none" stroke="var(--rsf-musc-line)" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="${tdn}" fill="none" stroke="var(--rsf-bone-hi)" stroke-width="2" stroke-linecap="round"/>`;

  /* the triangles (each drawn under its boundary muscles, which hide its edges) */
  const A = [[88, 174], [138, 163], [176, 152], [192, 142], [210, 130], [226, 122], [214, 138], [194, 160], [176, 180], [164, 190], [150, 194], [126, 184], [104, 176]];
  const B = [[72, 176], [92, 176], [110, 184], [132, 196], [148, 202], [136, 208], [128, 210], [116, 204], [98, 194]];
  const C = [[224, 130], [214, 160], [204, 192], [192, 224], [180, 252], [168, 240], [158, 226], [148, 212], [156, 202], [170, 190], [190, 170], [208, 150]];
  const D = [[132, 214], [146, 216], [160, 232], [176, 254], [180, 258], [170, 276], [160, 298], [150, 322], [142, 320], [139, 280], [136, 250], [133, 236], [132, 224]];
  const E = [[262, 98], [254, 140], [244, 184], [230, 226], [218, 256], [212, 258], [256, 264], [298, 270], [340, 279], [332, 266], [322, 232], [310, 186], [296, 140], [278, 98]];
  const F = [[212, 266], [206, 290], [202, 318], [250, 311], [300, 305], [344, 298], [340, 289], [298, 280], [256, 273]];

  /* the floors of the triangles: the mylohyoid and hyoglossus, the thyrohyoid and constrictors, the strap muscles over the
     larynx, the splenius, levator scapulae and scalenes */
  const floor = (pts, angle, gap) => muscle(smooth(pts, true), { angle, gap, op: 0.6, noEdge: true });
  const floors =
    floor([[80, 176], [140, 162], [192, 142], [226, 120], [206, 152], [168, 196], [130, 198], [90, 186]], 54, 5) +
    floor([[150, 208], [196, 160], [228, 124], [220, 170], [202, 224], [186, 258], [160, 228]], 4, 5) +
    `<path class="rsf-cart" d="${thyroid}"/><path class="rsf-cart" d="${cricoid}"/>` +
    floor([[126, 214], [148, 212], [170, 244], [184, 260], [166, 294], [154, 326], [140, 300], [132, 246]], 86, 4.5) +
    /* the posterior triangle's floor, one sheet: the splenius above, the levator scapulae and the scalenes below */
    floor([[262, 100], [300, 98], [312, 166], [324, 226], [330, 246], [344, 300], [300, 310], [244, 316], [198, 322], [214, 250], [236, 200], [254, 150]], 108, 5);

  const defs = `<clipPath id="__U__win"><path d="${win}"/></clipPath><clipPath id="__U__skin"><path d="${skin}"/></clipPath>`;
  const body = defs +
    `<path class="rsf-skin" d="${skin}"/>` +
    `<g clip-path="url(#__U__skin)"><g clip-path="url(#__U__win)"><path d="${win}" fill="var(--rsf-fill)"/>` + floors +
    /* the tints, over the floors */
    `<g opacity=".72"><path class="rsf-r-a" d="${P(A)}"/><path class="rsf-r-e" d="${P(B)}"/><path class="rsf-r-d" d="${P(C)}"/>` +
    `<path class="rsf-r-b" d="${P(D)}"/><path class="rsf-r-c" d="${P(E)}"/><path class="rsf-r-f" d="${P(F)}"/></g>` +
    /* the boundary muscles: the trapezius behind, the digastric and omohyoid under the SCM */
    muscle(trap, { angle: 64, gap: 4.5 }) +
    muscle(dPost, { along: [digPost, wPost], n: 3 }) + muscle(dAnt, { along: [digAnt, wAnt], n: 3 }) + tendon +
    muscle(oSup, { along: [omoSup, 4.2], n: 3 }) + muscle(oInf, { along: [omoInf, wInf], n: 3 }) +
    muscle(scm, { angle: 112, gap: 4 }) +
    `<path d="${smooth([[162, 322], [168, 300], [172, 318]])}" fill="none" stroke="var(--rsf-musc-line)" stroke-width="1.1"/>` +
    `</g></g>` +
    `<path d="${win}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.4" clip-path="url(#__U__skin)"/>` +
    /* the bones: the clavicle, the hyoid, the mastoid behind the ear, the mandible and its teeth through the cheek */
    `<path class="rsf-bone" d="${clav}"/><path class="rsf-bone" d="${hyoid}"/><path class="rsf-bone" d="${mastoid}"/>` +
    `<path class="rsf-bone" d="${mand}"/>` + teeth +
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
    label("A", 150, 175, 150, 175, { noLead: true }) +
    label("B", 108, 190, 50, 222) +
    label("C", 184, 216, 184, 216, { noLead: true }) +
    label("D", 156, 266, 156, 266, { noLead: true }) +
    label("E", 280, 196, 280, 196, { noLead: true }) +
    label("F", 262, 290, 262, 290, { noLead: true });
  return {
    id: "hnNeck", lec: "hn-neck",
    title: "The triangles of the neck",
    caption: "The neck: triangles, root, viscera and autonomics: the left side of the head and neck, facing left, the skin and platysma taken off the neck, its triangles shaded between the muscles and bones that bound them (the SCM, the trapezius, the digastric, the omohyoid, the mandible, the hyoid and the clavicle). Schematic.",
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
