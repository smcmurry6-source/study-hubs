// Head & Neck Anatomy, Orbit, face, scalp and parotid: the head in profile (facing left) with the skin of the face
// shaded by the nerve that supplies it, as the notes give it: V1 the forehead, the upper lid, the bridge and tip of the
// nose (and the scalp to the vertex); V2 the lower lid, the cheek, the side of the nose and the upper lip; V3 the lower
// lip, the chin, the cheek over the jaw, the temple and the upper front of the ear; the great auricular nerve (C2-C3) the
// angle of the mandible and the earlobe. The supraorbital, infraorbital and mental foramina, which line up vertically and
// carry the cutaneous ends of V1, V2 and V3, are lettered too. The back of the scalp and the neck (the other cervical
// nerves) are drawn plain and not lettered.
// Sources: the trigeminal dermatome maps in Gray's Anatomy (41st ed.) and Netter's Atlas of Human Anatomy (the borders
// between the divisions: along the side of the nose and the lid fissure for V1 and V2, from the corner of the mouth up over
// the cheek to the temple for V2 and V3, the lower border of the mandible, and the great auricular area over the angle and
// the parotid, sparing the V3 strip in front of the ear); the borders are schematic (they overlap in life). Refined
// 2026-12-01: the great auricular's area now takes the lower ear and the whole lobe, up to just below the concha, and the
// skin over the mastoid; V3's covers the tragus and the front of the helix (the auriculotemporal nerve) and stops at the
// jaw's lower border; the V2-V3 border starts at the corner of the mouth (Gray's; Netter's; the auricle's innervation map
// in Peuker and Filler 2002, Clinical Anatomy). Redrawn 2026-12-02 for depth (the cranial base's and the neck's
// treatment): the head is the neck figure's (head.mjs: the same profile, ear, mandible and Class I teeth, the skull drawn
// through the skin), with the vault and the back of the head added (a head about 200 mm from glabella to the back of the
// skull, the ear canal near its middle, anthropometric norms); the foramina on that skull (the supraorbital notch in the
// upper orbital rim, the infraorbital foramen about 7-10 mm below the lower rim, the mental foramen below the second
// premolar, the three on a vertical line through the pupil: Gray's; Netter's); the cutaneous ends of V1, V2 and V3 out
// of them (the supraorbital nerve up the forehead, the infraorbital's palpebral, nasal and labial branches, the mental
// nerve to the lower lip and chin), drawn only under the notes and after answering, since they would show which division
// supplies each area.
import { svg, label, note, smooth, P, r1, tube } from "./shared.mjs";
import { MAND, mXf, IN_MAND, teethRows, SKIN, FACE_END, skullPts, ORBIT, ZYG, EAR, HELIX, ANTIHELIX, CANAL, LID_UP, LID_LOW, BROW, NOSTRIL, LIPS } from "./head.mjs";

/* the neck figure's frame into this one: 0.95 of its size, moved so the whole head fits */
const S = 0.95, TX = 48, TY = 152;
const F = ([x, y]) => [x * S + TX, y * S + TY];
const IN = `translate(${TX} ${TY}) scale(${S})`;

export default function(){
  /* the head in profile, in the neck figure's frame: its face (head.mjs), the front of the neck to the bottom of the
     picture, the back of the neck up to the occiput, the back of the head, the vertex, the forehead */
  const headPts = [...SKIN.slice(0, FACE_END), [136, 250], [137, 262], [334, 262], [330, 210], [326, 180], [322, 150], [320, 120],
    [322, 96], [328, 74], [336, 52], [342, 24], [344, -6], [340, -36], [326, -64], [302, -88], [268, -106], [226, -114], [186, -110],
    [150, -98], [122, -80], [102, -56], [91, -30]];
  const head = smooth(headPts, true);
  /* the skull through the skin (head.mjs, with the vault over the top), the orbit, the zygoma and its arch, the mandible
     and the teeth */
  const T = teethRows();
  /* the teeth in line only, like the bones (their fills and inks turned to the bones' line) */
  const line = (s) => s.replace(/class="rsf-paper"/g, 'fill="none" stroke="none"').replace(/class="rsf-(ink|thin)"/g, 'fill="none" stroke="var(--rsf-bone-line)" stroke-width="2"');
  const skull = smooth([...skullPts(T), [329, -16], [322, -40], [306, -64], [282, -86], [250, -100], [214, -106], [178, -102],
    [146, -90], [122, -72], [106, -50], [99, -30]], true);
  const mand = smooth(MAND.map(mXf), true);
  /* the three foramina, on a vertical line through the pupil: the supraorbital notch in the upper rim, the infraorbital
     foramen below the lower rim, the mental foramen below the second premolar, halfway down the mandible's body */
  const fo = { so: [101, 1.5], io: [104, 51], me: mXf([137, 199]) };
  /* the areas, as regions running past the head's edge (clipped to it). V1 and V2 part along the lid fissure and down the
     side of the nose to its tip; V2 and V3 at the corner of the mouth and up over the cheek to the temple; V1 and V3 from
     the temple up to the vertex; V3 and the great auricular's area from below the concha down in front of the lobe to the
     jaw's lower border near the angle; V3 stops at that border. */
  const tri = [160, -26];   // where V1, V2 and V3 meet, on the temple
  const v1v3 = [tri, [178, -48], [204, -82], [228, -118]];
  const v1v2 = [tri, [146, -10], [132, 6], [122, 15], [117, 21], [94, 22], [86, 33], [74, 49], [62, 62], [52, 71], [44, 75]];
  const v2v3 = [tri, [164, -6], [160, 14], [150, 34], [136, 56], [118, 78], [98, 96], [80, 110], [74, 113]];
  const v3ga = [[220, 72], [212, 88], [202, 110], [192, 128], [182, 146]];
  const jaw = [[176, 151], [163, 155], [138, 162], [110, 168], [86, 172], [74, 176]];
  const back3 = [[238, -200], [236, -118], [232, -70], [228, -24], [226, 4], [234, 9], [236, 22], [232, 38], [226, 50], [222, 62], [220, 72]];
  const rev = (a) => a.slice().reverse();
  const V1 = [[-80, -200], [232, -200], ...rev(v1v3), ...v1v2.slice(1), [-80, 75]];
  const V2 = [[-80, 75], ...rev(v1v2), ...v2v3.slice(1), [64, 112], [-80, 112]];
  const V3 = [[-80, 112], [64, 112], ...rev(v2v3), ...v1v3.slice(1), [232, -200], ...back3, ...v3ga.slice(1), ...jaw, [-80, 182]];
  const GAp = [[220, 72], [230, 74], [244, 70], [256, 62], [264, 56], [282, 60], [290, 90], [286, 120], [270, 140], [246, 152],
    [220, 158], [196, 152], [182, 146], ...rev(v3ga).slice(1)];

  /* the cutaneous ends: the supraorbital nerve up the forehead into the scalp; the infraorbital's palpebral (the lower lid),
     nasal (the side of the nose) and superior labial branches; the mental nerve to the lower lip and chin */
  const ends = [
    [[101, 1.5], [99, -14], [102, -34], [109, -58], [118, -84]], [[101, 1.5], [106, -16], [116, -36], [130, -60], [146, -86]],
    [[104, 51], [107, 42], [109, 31]], [[104, 51], [93, 54], [80, 60], [68, 66]],
    [[104, 51], [97, 64], [88, 80], [79, 97]], [[104, 51], [103, 67], [96, 85], [88, 102]],
    [[fo.me[0], fo.me[1]], [103, 139], [90, 129], [76, 121]], [[fo.me[0], fo.me[1]], [101, 147], [88, 150], [74, 154]],
    [[fo.me[0], fo.me[1]], [106, 156], [97, 164], [86, 172]]];

  const defs = `<defs><clipPath id="__U__h"><path d="${head}"/></clipPath></defs>`;
  const inHead =
    `<path class="rsf-skin" d="${head}" stroke="none"/>` +
    `<g opacity=".72"><path class="rsf-r-a" d="${P(V1)}"/><path class="rsf-r-b" d="${P(V2)}"/><path class="rsf-r-d" d="${P(V3)}"/><path class="rsf-r-c" d="${P(GAp)}"/></g>` +
    /* the skull and jaw, faint, drawn in line so the colors stay clear */
    `<g style="opacity:var(--rsf-ghost)" fill="none" stroke="var(--rsf-bone-line)" stroke-width="1.2" stroke-linejoin="round">` +
    `<path d="${skull}"/><path d="${smooth(ORBIT, true)}"/><path d="${smooth(ZYG, true)}"/><path d="${mand}"/>` +
    `<g transform="${IN_MAND}">${line(T.svg)}</g></g>` +
    /* the borders between the areas */
    [v1v3, v1v2, v2v3, v3ga, back3.slice(1), jaw].map((b) => `<path d="${smooth(b)}" fill="none" stroke="var(--rsf-ink)" stroke-width=".9" stroke-dasharray="3 2.4" opacity=".45"/>`).join("") +
    /* the foramina, in the bone under the skin */
    Object.values(fo).map(([x, y]) => `<ellipse class="rsf-pit" cx="${r1(x)}" cy="${r1(y)}" rx="2.6" ry="2.1" opacity=".75"/>`).join("") +
    `<g class="rsf-contents">${ends.map((e) => tube(e, 1.9, { taper: 0.45 })).join("")}</g>`;
  const face =
    `<path class="rsf-skin" d="${smooth(EAR, true)}" opacity=".55"/>` +
    `<path d="${smooth(EAR, true)}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.3"/>` +
    `<path d="${smooth(HELIX)}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.3" stroke-linecap="round"/>` +
    `<path d="${smooth(ANTIHELIX)}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="1.1" stroke-linecap="round"/>` +
    `<ellipse cx="${CANAL[0]}" cy="${CANAL[1]}" rx="3" ry="4.2" fill="var(--rsf-skin-line)" opacity=".8"/>` +
    `<path d="${smooth(LID_UP)}" fill="none" stroke="var(--rsf-ink)" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>` +
    `<path d="${smooth(LID_LOW)}" fill="none" stroke="var(--rsf-ink)" stroke-width="1" stroke-linecap="round" opacity=".6"/>` +
    `<path d="${smooth(BROW)}" fill="none" stroke="var(--rsf-skin-line)" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="${smooth(NOSTRIL)}" fill="none" stroke="var(--rsf-ink)" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>` +
    `<path d="${P(LIPS, true)}" stroke="var(--rsf-ink)" stroke-width="1.3" stroke-linecap="round" opacity=".6"/>`;
  const body = defs +
    `<g transform="${IN}"><g clip-path="url(#__U__h)">${inHead}</g>${face}<path class="rsf-ink" d="${head}" stroke-width="1.5"/></g>` +
    note(14, 18, "Left side, facing left", { anchor: "start" });
  const at = (p) => F(p);
  const labels =
    label("A", ...at([132, -52]), ...at([132, -52]), { noLead: true }) +
    label("B", ...at([126, 72]), ...at([126, 72]), { noLead: true }) +
    label("C", ...at([176, 108]), ...at([176, 108]), { noLead: true }) +
    label("D", ...at([232, 126]), ...at([232, 126]), { noLead: true }) +
    label("E", ...F(fo.so), 34, 138) +
    label("F", ...F(fo.io), 34, 194) +
    label("G", ...F(fo.me), 34, 300);
  return {
    id: "hnTrigeminal", lec: "hn-face",
    title: "Who supplies the face's skin",
    caption: "Orbit, face, scalp and parotid: the head in profile, the skin of the face shaded by the nerve that supplies it, the skull and jaw drawn as if seen through the skin, and three foramina. The borders are schematic (neighbors overlap in life); the neck and the back of the scalp are left plain.",
    svg: svg(400, 380, "A drawing of a head in profile facing left, its face divided into four shaded skin areas lettered A to D, with three small openings lettered E to G.", body + labels),
    key: [
      ["A", "V1 (ophthalmic): the forehead (and the scalp to the vertex), the upper lid, the bridge and tip of the nose"],
      ["B", "V2 (maxillary): the lower lid, the cheek, the side of the nose, the upper lip"],
      ["C", "V3 (mandibular): the lower lip, the chin, the cheek over the jaw, the temple and the upper front of the ear"],
      ["D", "Great auricular nerve (C2-C3), not trigeminal: the angle of the mandible, the skin over the parotid, the earlobe"],
      ["E", "Supraorbital foramen (or notch): the supraorbital nerve, an end of V1"],
      ["F", "Infraorbital foramen: the infraorbital nerve, the end of V2"],
      ["G", "Mental foramen, below the mandibular second premolar: the mental nerve, an end of V3"],
    ],
  };
}
