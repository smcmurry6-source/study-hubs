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
// the parotid, sparing the V3 strip in front of the ear); the profile is drawn freehand, the borders schematic (they
// overlap in life). Refined 2026-12-01: the great auricular's area now takes the lower ear and the whole lobe, up to just below
// the concha, and the skin over the mastoid; V3's covers the tragus and the front of the helix (the auriculotemporal
// nerve) and stops at the jaw's lower border; the V2-V3 border starts at the corner of the mouth (Gray's; Netter's; the
// auricle's innervation map in Peuker and Filler 2002, Clinical Anatomy).
import { svg, label, note, smooth, r1 } from "./shared.mjs";

export default function(){
  /* the head in profile, facing left: from the vertex down the face to the throat, then the back of the neck up to the vertex */
  const head = [[238, 26], [196, 33], [162, 52], [142, 84], [133, 118], [131, 140], [138, 158], [131, 176], [117, 199], [106, 213], [112, 221], [125, 224],
    [123, 236], [124, 247], [130, 252], [125, 258], [126, 268], [135, 277], [128, 290], [130, 305], [145, 317], [170, 322], [190, 328], [199, 348], [204, 372],
    [300, 372], [302, 330], [312, 280], [330, 236], [344, 186], [344, 132], [328, 82], [296, 44]];
  const headD = smooth(head, true);
  const poly = (pts) => "M" + pts.map((p) => r1(p[0]) + " " + r1(p[1])).join("L") + "Z";
  /* the borders, drawn as regions (clipped to the head): each region a polygon that runs past the head's edge */
  const lidY = 157;                                                    // the palpebral fissure
  const V1 = [[60, 0], [252, 0], [250, 70], [236, 104], [214, 128], [190, 146], [176, lidY], [148, lidY - 1], [141, 164], [124, 196], [108, 214], [60, 214]];
  /* V2 and V3 part at the corner of the mouth (the upper lip V2, the lower lip V3) and up over the cheek to the temple */
  const V2 = [[108, 214], [124, 196], [141, 164], [148, lidY - 1], [176, lidY], [190, 146], [214, 128], [236, 104], [240, 126], [226, 150], [208, 176], [186, 204], [162, 230], [148, 249], [130, 252], [60, 252], [60, 214]];
  /* V3: over the tragus and the front of the helix, then down in front of the great auricular's area to the jaw's lower
     border, and forward along it (the skin below the jaw is the neck's) */
  const V3 = [[60, 252], [130, 252], [148, 249], [162, 230], [186, 204], [208, 176], [226, 150], [240, 126], [236, 104], [250, 70], [266, 76], [276, 128], [280, 156], [288, 162], [290, 190], [289, 214], [276, 226], [262, 246], [248, 270], [236, 293], [198, 303.5], [146, 312], [60, 316]];
  /* the great auricular nerve: the lower ear and the lobe, the skin over the parotid and the angle, back over the mastoid */
  const GA = [[289, 214], [318, 214], [322, 240], [322, 272], [316, 296], [300, 312], [276, 320], [252, 318], [238, 306], [236, 293], [248, 270], [262, 246], [276, 226]];
  /* the ear: helix, the concha, the lobe; the tragus in front */
  const ear = smooth([[276, 168], [286, 156], [302, 154], [314, 166], [316, 188], [310, 212], [302, 228], [298, 244], [288, 250], [280, 242], [278, 228], [272, 212], [272, 196], [268, 186]], true);
  const concha = smooth([[282, 190], [292, 180], [302, 186], [302, 204], [294, 218], [284, 212]], true);
  /* the eye, the brow, the nostril, the lips' line, the jaw's lower border and angle (thin), for orientation */
  const eye = `<path class="rsf-thin" d="M146 157Q160 149 176 156"/><path class="rsf-thin" d="M146 157Q160 163 174 158"/><circle class="rsf-hole" cx="158" cy="156.5" r="2.6"/>`;
  const brow = `<path class="rsf-thin" d="M140 138Q160 130 184 136"/>`;
  const nostril = `<path class="rsf-thin" d="M118 216Q126 210 134 214"/>`;
  const mouth = `<path class="rsf-thin" d="M130 252Q140 253 148 249"/>`;
  const jaw = `<path class="rsf-dash" d="M146 312Q200 306 246 290Q258 286 262 274L268 232"/>`;
  /* the three foramina, on a vertical line about level with the second premolar */
  const fo = { so: [150, 141], io: [152, 186], me: [154, 284] };
  const holes = Object.values(fo).map(([x, y]) => `<circle class="rsf-paper" cx="${x}" cy="${y}" r="3.4"/><circle class="rsf-hole" cx="${x}" cy="${y}" r="2.4"/>`).join("");
  const body =
    `<clipPath id="__U__h"><path d="${headD}"/></clipPath>` +
    `<g clip-path="url(#__U__h)"><path class="rsf-soft" d="${headD}"/>` +
    `<path class="rsf-r-a" d="${poly(V1)}"/><path class="rsf-r-b" d="${poly(V2)}"/><path class="rsf-r-d" d="${poly(V3)}"/><path class="rsf-r-c" d="${poly(GA)}"/>` +
    [V1, V2, V3, GA].map((r) => `<path class="rsf-thin" d="${poly(r)}" stroke-dasharray="1 0" opacity=".55"/>`).join("") + `</g>` +
    `<path class="rsf-paper" d="${ear}" opacity=".35"/><path class="rsf-ink" d="${ear}"/><path class="rsf-thin" d="${concha}"/>` +
    eye + brow + nostril + mouth + jaw + holes +
    `<path class="rsf-ink" d="${headD}"/>` +
    note(14, 18, "Right side, facing left", { anchor: "start" });
  const labels =
    label("A", 200, 80, 200, 80, { noLead: true }) +
    label("B", 172, 196, 172, 196, { noLead: true }) +
    label("C", 220, 244, 220, 244, { noLead: true }) +
    label("D", 288, 282, 288, 282, { noLead: true }) +
    label("E", ...fo.so, 60, 128) +
    label("F", ...fo.io, 60, 226) +
    label("G", ...fo.me, 60, 290);
  return {
    id: "hnTrigeminal", lec: "hn-face",
    title: "Who supplies the face's skin",
    caption: "Orbit, face, scalp and parotid: the head in profile, the skin of the face shaded by the nerve that supplies it, and three foramina. The borders are schematic (neighbors overlap in life); the neck and the back of the scalp are left plain.",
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
