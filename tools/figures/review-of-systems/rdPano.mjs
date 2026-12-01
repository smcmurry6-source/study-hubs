// Radiology, Radiographic Anatomy & Panoramic: four schematic panoramics of one patient, three with a positioning error from
// the notes' panoramic table (chin tipped down: an exaggerated smile; chin tipped up: a flat or reverse smile with the hard
// palate over the maxillary roots and the condyles high; the tongue not on the palate: a dark air shadow over the maxillary
// apices) and one positioned correctly. Schematic: the teeth are simple shapes, the jaws outlines; what's drawn to be read
// is the occlusal plane's curve, the palate's shadow, the air shadow and where the condyles sit.
// Sources (how each error looks; nothing copied): White and Pharoah's Oral Radiology, "Panoramic imaging" (the occlusal
// plane a gentle smile when the Frankfort plane is right; chin down exaggerates it and crowds the condyles toward the
// edges; chin up flattens or reverses it, lays the palate's shadow over the maxillary apices and pushes the condyles up;
// the tongue off the palate leaves an air space that reads dark over the maxillary apices).
import { svg, film, label, note, P } from "./shared.mjs";

const W = 200, H = 104;
/* one panoramic: c bends the occlusal plane (a smile when positive), pal moves the palate's shadow, cy and cx place the
   condyles, air draws the tongue's air shadow */
function pano(o){
  const xc = W / 2, y0 = 54, c = o.c, plane = (x) => y0 - c * (x - xc) * (x - xc), slope = (x) => -2 * c * (x - xc);
  const widths = [6, 6, 7, 7, 7, 10, 10, 9]; // central incisor to third molar, px along the arch
  let teeth = "", x = 0;
  const sides = [];
  for (let i = 0; i < 8; i++) { x += widths[i] / 2; sides.push([x, widths[i], i]); x += widths[i] / 2 + 1.2; }
  const tooth = (cx, w, i, up) => {
    const py = plane(cx), a = Math.atan(slope(cx)) * 180 / Math.PI, s = up ? -1 : 1;
    const crown = i > 4 ? 8 : 9, root = i > 4 ? 15 : (i === 2 ? 21 : 17), rw = i > 4 ? w * 0.36 : w * 0.3;
    const cr = `M${-w / 2} ${s * 1}L${-w / 2} ${s * crown * 0.8}Q${-w / 2} ${s * crown} ${-w / 2 + 2} ${s * crown}L${w / 2 - 2} ${s * crown}Q${w / 2} ${s * crown} ${w / 2} ${s * crown * 0.8}L${w / 2} ${s * 1}Z`;
    const roots = i > 4
      ? `M${-w / 2 + 1} ${s * crown}L${-w / 2 + 1 + rw * 0.4} ${s * (crown + root)}L${-w / 2 + 1 + rw} ${s * crown}ZM${w / 2 - 1 - rw} ${s * crown}L${w / 2 - 1 - rw * 0.4} ${s * (crown + root)}L${w / 2 - 1} ${s * crown}Z`
      : `M${-w / 2 + 0.8} ${s * crown}L0 ${s * (crown + root)}L${w / 2 - 0.8} ${s * crown}Z`;
    return `<g transform="translate(${(cx).toFixed(1)} ${py.toFixed(1)}) rotate(${a.toFixed(1)})"><path d="${roots}" fill="#9c9c9c"/><path d="${cr}" fill="#ececec"/></g>`;
  };
  for (const [d, w, i] of sides) for (const sg of [-1, 1]) {
    const cx = xc + sg * d;
    teeth += tooth(cx, w, i, true) + tooth(cx, w, i, false);
  }
  /* the mandible: the body under the lower roots, the rami up to the condyles; the maxilla above the upper roots */
  const inf = (x) => plane(x) + 44 - 0.0009 * (x - xc) * (x - xc);
  const pts = [];
  for (let xx = 30; xx <= 170; xx += 10) pts.push([xx, inf(xx)]);
  const cxL = o.cx, cxR = W - o.cx, cyy = o.cy;
  const mand = `M${cxL - 6} ${cyy}C${cxL - 10} ${cyy + 30} ${16} ${inf(30) - 8} ${30} ${inf(30)}` + P(pts, true).replace(/^M/, "L") +
    `C${W - 16} ${inf(170) - 8} ${cxR + 10} ${cyy + 30} ${cxR + 6} ${cyy}C${cxR + 2} ${cyy - 8} ${cxR - 10} ${cyy - 8} ${cxR - 12} ${cyy}` +
    `C${cxR - 14} ${cyy + 24} ${168} ${plane(168) + 2} ${160} ${plane(160) + 4}L${40} ${plane(40) + 4}C${32} ${plane(32) + 2} ${cxL + 14} ${cyy + 24} ${cxL + 12} ${cyy}C${cxL + 10} ${cyy - 8} ${cxL - 2} ${cyy - 8} ${cxL - 6} ${cyy}Z`;
  const maxilla = `M24 ${plane(24) - 4}C40 ${plane(40) - 34} 160 ${plane(160) - 34} 176 ${plane(176) - 4}L176 ${o.pal - 6}C130 ${o.pal - 10} 70 ${o.pal - 10} 24 ${o.pal - 6}Z`;
  const palate = `<path d="M30 ${o.pal + 2}C70 ${o.pal - 4} 130 ${o.pal - 4} 170 ${o.pal + 2}" fill="none" stroke="#d2d2d2" stroke-width="5" opacity=".8"/>`;
  const air = o.air ? `<path d="M42 ${plane(42) - 22}C70 ${y0 - 34} 130 ${y0 - 34} 158 ${plane(158) - 22}L158 ${plane(158) - 34}C130 ${o.pal + 6} 70 ${o.pal + 6} 42 ${plane(42) - 34}Z" fill="#050505" opacity=".62"/>` : "";
  return `<rect width="${W}" height="${H}" fill="#262626"/>` +
    `<path d="${maxilla}" fill="#6e6e6e" opacity=".8"/><path d="${mand}" fill="#7a7a7a" opacity=".85"/>` +
    `<path d="${mand}" fill="none" stroke="#cfcfcf" stroke-width="2"/>` +
    teeth + (o.palOver ? palate : "") + air + (o.palOver ? "" : palate);
}
export default function(){
  const views = [
    { c: 0.0052, pal: 16, cx: 9, cy: 30 },                   // A chin tipped down: exaggerated smile, condyles to the edges
    { c: 0.0016, pal: 14, cx: 18, cy: 16 },                  // B positioned right
    { c: -0.0007, pal: 30, cx: 20, cy: 4, palOver: true },   // C chin tipped up: flat or reverse, palate over the roots, condyles high
    { c: 0.0016, pal: 14, cx: 18, cy: 16, air: true },       // D tongue not on the palate
  ];
  const L = ["A", "B", "C", "D"], gx = [8, 232], gy = [26, 160];
  let body = "";
  views.forEach((v, i) => {
    const x = gx[i % 2], y = gy[i > 1 ? 1 : 0];
    body += film(x, y, W, H, pano(v), { n: i + 1, soft: 0.55 }) + label(L[i], x + 12, y - 13, x + 12, y - 13, { film: true, noLead: true, r: 9.5 });
  });
  body += note(220, 286, "Schematic panoramics of one patient", { anchor: "middle" });
  return {
    id: "rdPano", lec: "rd-anatomy",
    title: "Four panoramics",
    caption: "Panoramic imaging: four schematic panoramics of the same patient. Three show a positioning error the part teaches; one is positioned correctly. Schematic: read the curve of the occlusal plane, the palate's shadow, any air shadow and where the condyles sit.",
    svg: svg(440, 294, "Four small schematic panoramic radiographs of the same patient, lettered A to D, each positioned differently.", body),
    key: [
      ["A", "Chin tipped down: an exaggerated smile curve, the anterior teeth blurred, the condyles crowding the edges"],
      ["B", "Positioned correctly: a gentle smile curve with the teeth in the focal trough"],
      ["C", "Chin tipped up: a flat or reverse smile line, the hard palate over the maxillary roots, the condyles riding high"],
      ["D", "Tongue not on the palate: a dark air shadow over the maxillary apices"],
    ],
  };
}
