// The drawing kit for Review of Systems' figures (2026-11-30, Sam's yes to figures for this hub: the package picked
// 2026-11-29). Every figure here is a still SVG with lettered parts and a key, so it can sit above a question's stem (the
// letters only; the names are in the key, which opens after answering) and under its part's notes (the key folded):
// the kind of picture an INBDE item shows. Nothing here is fetched at runtime: build.mjs writes the figures into
// hubs/review-of-systems/content/figures.js.
//
// Two looks:
//   - film(): a drawn radiograph. Dark film in both themes (a radiograph is dark wherever the beam got through), the
//     teeth from the tooth library (widget/teeth.js: Wheeler's crown and root outlines, the enamel over the dentin, the
//     pulp, the root's PDL space and lamina dura), the bone a trabecular pattern, everything softened a little as a film
//     is. Radiopaque (white) and radiolucent (dark) are relative, as the notes say: what's drawn lighter blocked more.
//   - line drawings (the skull base, the face, the neck, the tongue, the arches): ink in the page's text color, regions in
//     soft fills that hold in light and dark.
// SVG ids (a clip, the softening filter) are written as __U__ and made unique for every copy the page draws (figures.js
// gives each FIGS entry an svg getter that swaps them), because the same picture can be on the page twice (a card and
// its explanation) and url(#id) would point into the first copy.
import { createRequire } from "node:module";
export const TEETH = createRequire(import.meta.url)("../../../widget/teeth.js");

export const r1 = (n) => (Math.round(n * 10) / 10).toString();
export const P = (pts, open) => "M" + pts.map((p) => r1(p[0]) + " " + r1(p[1])).join("L") + (open ? "" : "Z");
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* the figure's frame: a viewBox, an accessible name that describes the picture without naming what it asks */
/* drawn at its own size up to the width it's given (never scaled up past 1:1, so a portrait film doesn't grow tall) */
export function svg(w, h, alt, body){
  return `<svg class="rsf" viewBox="0 0 ${w} ${h}" style="width:min(100%,${w}px)" role="img" aria-label="${esc(alt)}">${body}</svg>`;
}

/* a seeded random, so a figure draws the same every build */
export function rnd(seed){ let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }

/* Catmull-Rom through points, as a smooth path (closed or open) */
export function smooth(pts, closed){
  const d = TEETH.dense(pts, !!closed, 8);
  return P(d, !closed);
}

/* ---------- labels ----------
   A letter in a disc with a leader line to a dot on the part. On a film: a white disc with dark ink (the classic
   radiograph callout); on a line drawing: the hub's violet. (x, y) is the part, (tx, ty) the disc. */
export function label(letter, x, y, tx, ty, o = {}){
  const cls = o.film ? "rsf-lab rsf-lab-film" : "rsf-lab";
  const dx = x - tx, dy = y - ty, L = Math.hypot(dx, dy) || 1, R = o.r || 10.5;
  const sx = tx + dx / L * R, sy = ty + dy / L * R;
  const lead = L > R + 2 && !o.noLead ? `<path class="rsf-lead" d="M${r1(sx)} ${r1(sy)}L${r1(x)} ${r1(y)}"/><circle class="rsf-dot" cx="${r1(x)}" cy="${r1(y)}" r="2.4"/>` : "";
  return `<g class="${cls}">${lead}<circle class="rsf-disc" cx="${r1(tx)}" cy="${r1(ty)}" r="${R}"/><text x="${r1(tx)}" y="${r1(ty + 4.9)}">${letter}</text></g>`;
}
/* a caption-like word set in the drawing (an orientation, "Patient's right"), never an answer */
export function note(x, y, text, o = {}){
  return `<text class="rsf-note${o.cls ? " " + o.cls : ""}" x="${r1(x)}" y="${r1(y)}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""}>${esc(text)}</text>`;
}

/* ---------- nerves and vessels as tubes ----------
   tube(pts, w, o): a nerve (o.kind "nv", the default), an artery ("ar") or a vein ("vn") along a smooth path through pts
   (px), w px wide: its fill edged in a darker line, with a thin highlight along the side toward the light (the top left), so
   it reads as round. o.taper: the width at the end, as a fraction of w. o.cut: "start", "end" or "both": that end is cut
   across and shows its cross-section (a nerve cut where it left the brain, a stump); other ends are rounded. */
export function tube(pts, w, o = {}){
  const kind = o.kind || "nv", c = TEETH.dense(pts, false, 8), n = c.length;
  const len = [0]; for (let i = 1; i < n; i++) len.push(len[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]));
  const tot = len[n - 1] || 1, w1 = w * (o.taper == null ? 1 : o.taper);
  const cutS = o.cut === "start" || o.cut === "both", cutE = o.cut === "end" || o.cut === "both";
  const L = [], R = [], H = [], T = [], N = [], HW = [];
  for (let i = 0; i < n; i++) {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
    const hw = (w + (w1 - w) * len[i] / tot) / 2, nx = -dy, ny = dx;
    T.push([dx, dy]); N.push([nx, ny]); HW.push(hw);
    L.push([c[i][0] + nx * hw, c[i][1] + ny * hw]); R.push([c[i][0] - nx * hw, c[i][1] - ny * hw]);
    const s = nx + ny < 0 ? 1 : -1;                     /* the side facing up and left */
    H.push([c[i][0] + s * nx * hw * 0.42, c[i][1] + s * ny * hw * 0.42]);
  }
  /* a rounded end: a half circle from one side to the other around the end's point (dir 1 the end, -1 the start) */
  const cap = (i, dir) => { const out = [], p = c[i], [tx, ty] = T[i], [nx, ny] = N[i], hw = HW[i];
    for (let j = 1; j < 8; j++) { const t = Math.PI * j / 8, cs = Math.cos(t), sn = Math.sin(t);
      out.push([p[0] + dir * (nx * cs + tx * sn) * hw, p[1] + dir * (ny * cs + ty * sn) * hw]); }
    return out; };
  /* the outline: down the left side, around the end, back up the right side, around the start */
  const endCap = cutE ? [] : cap(n - 1, 1), startCap = cutS ? [] : cap(0, -1);
  const outline = L.concat(endCap, R.slice().reverse(), startCap);
  const ell = (i) => { const [tx, ty] = T[i], a = Math.atan2(ty, tx) * 180 / Math.PI;
    return `<ellipse class="rsf-${kind}-cut" cx="${r1(c[i][0])}" cy="${r1(c[i][1])}" rx="${r1(Math.max(0.6, HW[i] * 0.42))}" ry="${r1(HW[i])}" transform="rotate(${r1(a)} ${r1(c[i][0])} ${r1(c[i][1])})"/>`; };
  const i0 = Math.round(n * 0.12), i1 = Math.max(i0 + 2, Math.round(n * 0.88));
  const hi = w >= 2.2 ? `<path class="rsf-tube-hi" stroke-width="${r1(Math.max(0.5, w * 0.2))}" d="${P(H.slice(i0, i1), true)}"/>` : "";
  return `<path class="rsf-${kind}" d="${P(outline)}"/>` + hi + (cutS ? ell(0) : "") + (cutE ? ell(n - 1) : "");
}

/* ---------- the film ---------- */
/* film(x, y, w, h, inner): a film's window, rounded, dark, with its contents softened. inner is drawn in the film's own
   coordinates (0,0 at its top left) and clipped to it. A dot marks the embossed identification dot's corner when asked. */
export function film(x, y, w, h, inner, o = {}){
  const id = "__U__f" + (o.n || 0);
  const dot = o.dot ? `<circle cx="${o.dot[0]}" cy="${o.dot[1]}" r="2.6" fill="#0d0d0d" opacity=".9"/>` : "";
  return `<g transform="translate(${r1(x)} ${r1(y)})"><clipPath id="${id}c"><rect width="${w}" height="${h}" rx="7"/></clipPath>` +
    `<filter id="${id}s" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${o.soft == null ? 0.65 : o.soft}"/></filter>` +
    `<g clip-path="url(#${id}c)"><rect width="${w}" height="${h}" fill="#101010"/><g filter="url(#${id}s)">${inner}</g>${dot}</g>` +
    `<rect class="rsf-film-edge" width="${w}" height="${h}" rx="7"/></g>`;
}

/* film densities (light = radiopaque). Fixed colors: a film looks the same in both themes. */
export const D = {
  air: "#0f0f0f", soft: "#262626", sinus: "#1d1d1d",
  bone: "#7b7b7b", boneDark: "#5c5c5c", cortex: "#cfcfcf",
  enamel: "#f4f4f4", dentin: "#c7c7c7", pulp: "#3b3b3b", pdl: "#202020", lamina: "#e8e8e8", metal: "#ffffff",
};

/* bone with a trabecular pattern: a gray field holding many dark marrow spaces, clipped to the bone's outline (a path).
   box = [x0, y0, x1, y1] to scatter over; dens: marrow spaces per 1000 px². */
export function bone(path, box, seed, o = {}){
  const id = "__U__b" + seed, R = rnd(seed), [x0, y0, x1, y1] = box;
  const n = Math.round((x1 - x0) * (y1 - y0) / 1000 * (o.dens || 26));
  let marrow = "";
  for (let i = 0; i < n; i++){
    const cx = x0 + R() * (x1 - x0), cy = y0 + R() * (y1 - y0);
    const rx = (o.min || 0.9) + R() * (o.max || 1.9), ry = rx * (0.55 + R() * 0.6), a = Math.round(R() * 180);
    marrow += `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" transform="rotate(${a} ${r1(cx)} ${r1(cy)})" opacity="${(0.22 + R() * 0.3).toFixed(2)}"/>`;
  }
  return `<clipPath id="${id}"><path d="${path}"/></clipPath><g clip-path="url(#${id})"><path d="${path}" fill="${o.fill || D.bone}"/>` +
    `<g fill="#151515">${marrow}</g></g>`;
}

/* one tooth on a film, from the tooth library, at k px a millimeter: its CEJ at (cx, cej), the crown up (a mandibular
   tooth as mounted) or down (upper: a maxillary tooth), mesial toward -x (the library's way) unless mirror. sy stretches or squashes the
   image along the tooth's length about the CEJ (an elongated or foreshortened film). Returns the SVG and the points a
   figure needs (the apex, the crown's tip). */
export function filmTooth(type, cx, cej, k, o = {}){
  const d = TEETH.XT[type], sg = o.mirror ? -1 : 1, X = (x) => cx + sg * x * k;
  const roots = TEETH.mkRoots(d, X, k, cej);
  const crown = TEETH.dense(TEETH.crownMM(d), true, 6).map((p) => [X(p[0]), cej - p[1] * k]);
  const dentin = TEETH.dejPts(crown, d, cx, cej - d.ch * k, cej, k);
  const pulp = TEETH.pulpPts(d, X, k, cej, roots);
  const trunk = d.tr ? TEETH.trunkPts(roots, sg, 0, cej - 1, cej + d.tr * k, k) : null;
  const back = TEETH.mkBack(d, X, k, cej);
  const outl = roots.map((r) => TEETH.rootOutline(r, 0, cej, cej));
  const backO = back && o.back !== false ? TEETH.rootOutline(back, 0, cej, cej) : null;
  const all = (backO ? [backO] : []).concat(outl);
  /* the lamina dura and the PDL space: the root's outline stroked wide in light, then narrower in dark, the root on top */
  const lam = o.noLamina ? "" : all.map((q) => `<path d="${P(q)}" fill="none" stroke="${D.lamina}" stroke-width="${r1(k * 0.75)}" stroke-linejoin="round"/>`).join("");
  const pdl = o.noLamina ? "" : all.map((q) => `<path d="${P(q)}" fill="none" stroke="${D.pdl}" stroke-width="${r1(k * 0.42)}" stroke-linejoin="round"/>`).join("");
  const rootFill = all.map((q) => `<path d="${P(q)}" fill="${D.dentin}"/>`).join("") + (trunk ? `<path d="${P(trunk)}" fill="${D.dentin}"/>` : "");
  const body = lam + pdl + rootFill + (backO ? `<path d="${P(backO)}" fill="#d6d6d6" opacity=".35"/>` : "") +
    `<path d="${P(crown)}" fill="${D.enamel}"/><path d="${P(dentin)}" fill="${D.dentin}"/>` +
    pulp.map((q) => `<path d="${P(q)}" fill="${D.pulp}"/>`).join("") + (o.extra || "");
  const sy = o.sy || 1, flip = o.upper ? -1 : 1;
  const tf = (flip !== 1 || sy !== 1) ? ` transform="translate(0 ${r1(cej)}) scale(1 ${flip * sy}) translate(0 ${r1(-cej)})"` : "";
  const apexY = cej + flip * sy * d.rl * k, tipY = cej - flip * sy * d.ch * k;
  return { svg: `<g${tf}>${body}</g>`, apexY, tipY, d, roots, crown };
}

/* ---------- the stylesheet every figure shares ---------- */
export function baseCss(){
  return `
.rsf{display:block;width:100%;height:auto;font-family:var(--font);
  --rsf-ink:#3b2e3a;--rsf-mute:#7d6f7a;--rsf-paper:#ffffff;--rsf-fill:#f3eef2;--rsf-line:#cbbfc8;
  --rsf-lab:#6b46a8;--rsf-lab-ink:#ffffff;
  --rsf-a:#d9ecff;--rsf-b:#ffe6c9;--rsf-c:#dcf3e3;--rsf-d:#f8dbe6;--rsf-e:#ece3fb;--rsf-f:#fff3c4;
  --rsf-bone:#efe6d4;--rsf-bone-line:#b8a988;--rsf-nerve:#d6a316;--rsf-art:#c4242a;--rsf-vein:#2f6fb8;--rsf-musc:#e7b5ae;--rsf-musc-line:#b6786f;--rsf-gland:#f1d48a;
  --rsf-nerve-line:#8a6408;--rsf-nerve-cut:#f5dc86;--rsf-art-line:#7c1015;--rsf-art-cut:#ec9a9c;--rsf-vein-line:#1c4a80;
  --rsf-bone-hi:#fbf7ee;--rsf-bone-lo:#d9cbab;--rsf-hole-ink:#1f181b;--rsf-skin:#f6e2d4;--rsf-skin-line:#c49a84;
  --rsf-cart:#e2eaf0;--rsf-cart-line:#8fa2b2;--rsf-neural:#f4ede6;--rsf-hi:.55;--rsf-ghost:.5}
:root[data-theme="dark"] .rsf{--rsf-ink:#f5f2f4;--rsf-mute:#b8b0b6;--rsf-paper:#262426;--rsf-fill:#2f2c2f;--rsf-line:#5d575c;
  --rsf-lab:#b9a2ec;--rsf-lab-ink:#111111;
  --rsf-a:#1f3550;--rsf-b:#4a3420;--rsf-c:#1d3a29;--rsf-d:#4a2333;--rsf-e:#352a4f;--rsf-f:#4a3f18;
  --rsf-bone:#4a4436;--rsf-bone-line:#8f8466;--rsf-nerve:#f2c14e;--rsf-art:#f0727a;--rsf-vein:#7fb2ef;--rsf-musc:#6e3f39;--rsf-musc-line:#c98b81;--rsf-gland:#7a6420;
  --rsf-nerve-line:#9a7414;--rsf-nerve-cut:#fde6a4;--rsf-art-line:#a33a41;--rsf-art-cut:#f8b8bb;--rsf-vein-line:#3d6fa8;
  --rsf-bone-hi:#5e5746;--rsf-bone-lo:#3a3529;--rsf-hole-ink:#141012;--rsf-skin:#4d3b33;--rsf-skin-line:#a07e6c;
  --rsf-cart:#3b4752;--rsf-cart-line:#8798a8;--rsf-neural:#5c5552;--rsf-hi:.3;--rsf-ghost:.36}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .rsf{--rsf-ink:#f5f2f4;--rsf-mute:#b8b0b6;--rsf-paper:#262426;--rsf-fill:#2f2c2f;--rsf-line:#5d575c;
  --rsf-lab:#b9a2ec;--rsf-lab-ink:#111111;
  --rsf-a:#1f3550;--rsf-b:#4a3420;--rsf-c:#1d3a29;--rsf-d:#4a2333;--rsf-e:#352a4f;--rsf-f:#4a3f18;
  --rsf-bone:#4a4436;--rsf-bone-line:#8f8466;--rsf-nerve:#f2c14e;--rsf-art:#f0727a;--rsf-vein:#7fb2ef;--rsf-musc:#6e3f39;--rsf-musc-line:#c98b81;--rsf-gland:#7a6420;
  --rsf-nerve-line:#9a7414;--rsf-nerve-cut:#fde6a4;--rsf-art-line:#a33a41;--rsf-art-cut:#f8b8bb;--rsf-vein-line:#3d6fa8;
  --rsf-bone-hi:#5e5746;--rsf-bone-lo:#3a3529;--rsf-hole-ink:#141012;--rsf-skin:#4d3b33;--rsf-skin-line:#a07e6c;
  --rsf-cart:#3b4752;--rsf-cart-line:#8798a8;--rsf-neural:#5c5552;--rsf-hi:.3;--rsf-ghost:.36}}
.rsf .rsf-ink{fill:none;stroke:var(--rsf-ink);stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round}
.rsf .rsf-thin{fill:none;stroke:var(--rsf-ink);stroke-width:1;stroke-linejoin:round;stroke-linecap:round}
.rsf .rsf-dash{fill:none;stroke:var(--rsf-mute);stroke-width:1.2;stroke-dasharray:4 3;stroke-linecap:round}
.rsf .rsf-paper{fill:var(--rsf-paper)}
.rsf .rsf-soft{fill:var(--rsf-fill)}
.rsf .rsf-r-a{fill:var(--rsf-a)}.rsf .rsf-r-b{fill:var(--rsf-b)}.rsf .rsf-r-c{fill:var(--rsf-c)}
.rsf .rsf-r-d{fill:var(--rsf-d)}.rsf .rsf-r-e{fill:var(--rsf-e)}.rsf .rsf-r-f{fill:var(--rsf-f)}
.rsf .rsf-bone{fill:var(--rsf-bone);stroke:var(--rsf-bone-line);stroke-width:1.3;stroke-linejoin:round}
.rsf .rsf-musc{fill:var(--rsf-musc);stroke:var(--rsf-musc-line);stroke-width:1.1;stroke-linejoin:round}
.rsf .rsf-gland{fill:var(--rsf-gland);stroke:var(--rsf-bone-line);stroke-width:1.1}
.rsf .rsf-nerve{fill:none;stroke:var(--rsf-nerve);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.rsf .rsf-art{fill:none;stroke:var(--rsf-art);stroke-width:2.6;stroke-linecap:round}
.rsf .rsf-hole{fill:var(--rsf-ink);opacity:.82}
.rsf .rsf-pit{fill:var(--rsf-hole-ink)}
.rsf .rsf-nv{fill:var(--rsf-nerve);stroke:var(--rsf-nerve-line);stroke-width:.9;stroke-linejoin:round}
.rsf .rsf-nv-cut{fill:var(--rsf-nerve-cut);stroke:var(--rsf-nerve-line);stroke-width:.8}
.rsf .rsf-ar{fill:var(--rsf-art);stroke:var(--rsf-art-line);stroke-width:.9;stroke-linejoin:round}
.rsf .rsf-ar-cut{fill:var(--rsf-art-cut);stroke:var(--rsf-art-line);stroke-width:.8}
.rsf .rsf-vn{fill:var(--rsf-vein);stroke:var(--rsf-vein-line);stroke-width:.9;stroke-linejoin:round}
.rsf .rsf-vn-cut{fill:var(--rsf-vein);stroke:var(--rsf-vein-line);stroke-width:.8}
.rsf .rsf-tube-hi{fill:none;stroke:#ffffff;stroke-linecap:round;opacity:var(--rsf-hi)}
.rsf .rsf-skin{fill:var(--rsf-skin);stroke:var(--rsf-skin-line);stroke-width:1.3;stroke-linejoin:round}
.rsf .rsf-cart{fill:var(--rsf-cart);stroke:var(--rsf-cart-line);stroke-width:1.1;stroke-linejoin:round}
.rsf .rsf-neural{fill:var(--rsf-neural);stroke:var(--rsf-mute);stroke-width:1}
.rsf .rsf-fiber{fill:none;stroke:var(--rsf-musc-line);stroke-width:.7;stroke-linecap:round;opacity:.5}
.rsf .rsf-bone-hi{fill:var(--rsf-bone-hi)}.rsf .rsf-bone-lo{fill:var(--rsf-bone-lo)}
.rsf .rsf-note{fill:var(--rsf-mute);font-size:12px;font-weight:700;letter-spacing:.02em}
.rsf .rsf-note.rsf-note-ink{fill:var(--rsf-ink)}
.rsf .rsf-lab .rsf-disc{fill:var(--rsf-lab)}
.rsf .rsf-lab text{fill:var(--rsf-lab-ink);font-size:14px;font-weight:800;text-anchor:middle}
.rsf .rsf-lab .rsf-lead{fill:none;stroke:var(--rsf-lab);stroke-width:1.5}
.rsf .rsf-lab .rsf-dot{fill:var(--rsf-lab)}
.rsf .rsf-lab-film .rsf-disc{fill:#f6f6f6;stroke:#111;stroke-width:1.2}
.rsf .rsf-lab-film text{fill:#111}
.rsf .rsf-lab-film .rsf-lead{stroke:#f6f6f6;stroke-width:1.4;paint-order:stroke}
.rsf .rsf-lab-film .rsf-dot{fill:#f6f6f6;stroke:#111;stroke-width:.8}
.rsf .rsf-film-edge{fill:none;stroke:var(--rsf-line);stroke-width:1.2}
/* what passes through a figure's openings (its nerves and vessels), hidden while the figure sits above a question's stem so
   it can't answer the question; shown under the notes and in the explanation after answering */
.qfig:not(.qfig-after) .rsf .rsf-contents{display:none}
`;
}

/* ---------- a tooth as a line drawing (facial view), from the tooth library ----------
   lineTooth(type, cx, cej, k, o): the crown and roots in ink over a paper fill, the buccal grooves a facial view shows.
   o.upper: crown down; o.mirror: mesial toward +x (the library's mesial is -x); o.root: how much of the root to draw (mm;
   the whole root by default); o.cls: an extra class for the fill (a highlighted tooth). Returns the svg and x() to map the
   library's mm to the drawing (for a cusp tip or a groove). */
export function lineTooth(type, cx, cej, k, o = {}){
  const d = TEETH.XT[type], sg = o.mirror ? -1 : 1, up = o.upper ? -1 : 1;
  const X = (x) => cx + sg * x * k, Y = (y) => cej - up * y * k;
  const crown = TEETH.dense(TEETH.crownMM(d), true, 6).map((p) => [X(p[0]), Y(p[1])]);
  const rl = o.root == null ? null : o.root;
  const roots = TEETH.rootsMM(d).map((r) => {
    const len = rl == null ? r[3] : Math.min(rl, r[3]);
    const R = { a0: X(r[0]), a1: X(r[1]), w0: r[2] * k, wa: 0.75 * k, y0: cej, len: r[3] * k };
    let pts = TEETH.rootOutline(R, 0, cej, cej);
    if (rl != null) pts = pts.filter((p) => Math.abs(p[1] - cej) <= len * k + 0.01);
    return pts.map((p) => [p[0], cej + up * (p[1] - cej)]);
  });
  const grooves = TEETH.buccalGroovesMM(d).map((g) => `<path class="rsf-thin" d="M${r1(X(g[0][0]))} ${r1(Y(g[0][1]))}L${r1(X(g[1][0]))} ${r1(Y(g[1][1]))}"/>`).join("");
  const fill = o.cls || "rsf-paper";
  /* a root cut short: filled to its cut, its two sides inked, the cut itself left open (the drawing just stops there) */
  const runs = (q) => { if (rl == null) return [q]; const out = [[q[0]]]; for (let i = 1; i < q.length; i++) { if (Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]) > 3 * k) out.push([]); out[out.length - 1].push(q[i]); } return out; };
  const rootSvg = roots.map((q) => `<path class="${fill}" d="${P(q)}"/>` + runs(q).map((r) => `<path class="rsf-ink" d="${P(r, true)}"/>`).join("")).join("");
  return { svg: rootSvg + `<path class="${fill}" d="${P(crown)}"/><path class="rsf-ink" d="${P(crown)}"/>` + grooves, X, Y, d };
}
