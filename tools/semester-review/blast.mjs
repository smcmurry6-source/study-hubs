/* The blast (Sam: the nukes "super epic"; 2026-12-11: "The nuke blast looks bad"): drawn again as a mushroom cloud of
   shaded billows. A fireball rises and rolls into a cap, a stem of smoke climbs into it, dust surges along the ground, a
   condensation ring flashes round it, the shockwave flattens the pines, embers fly; Timmy watches from the snow in front,
   in sunglasses, with his cocoa, and the wind takes his scarf.

   blastScene() is the markup (in the nukes scene's .nk-blast); blastDraw(u, root, H) is run in the page every frame, u
   seconds after the blast, with compose.mjs's helpers. Every billow is a group of three circles (its color, a lighter
   one up and to the left, a highlight) drawn over a dark outline made of the same circles a little bigger, so the whole
   cloud has one ink line round it; a turbulence filter that changes every few frames makes the edges boil. */
import { INK, C } from "../figures/site/style.mjs";
import { mug } from "./timmy.mjs";
import { ink, f, rnd, reseed, BX, BY, BW, BH, stars, T } from "./kit.mjs";

export const BLAST_AT = { x: 1180, ground: 800 };
const NP = 104;  // billows: 30 in the cap's ring, 12 on its dome, 18 in the stem, 44 in the surge along the ground

export function blastScene(){
  reseed(61);
  const X = BLAST_AT.x, GY = BLAST_AT.ground;
  let s = `<defs>
<linearGradient id="bkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14061C"/><stop offset=".55" stop-color="#4A1030"/><stop offset=".9" stop-color="#B3361E"/><stop offset="1" stop-color="#E0612A"/></linearGradient>
<radialGradient id="bkHot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".95"/><stop offset=".35" stop-color="#FFB547" stop-opacity=".55"/><stop offset="1" stop-color="#FF6A2A" stop-opacity="0"/></radialGradient>
<radialGradient id="bkCore"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".4" stop-color="#FFFBE0"/><stop offset=".7" stop-color="#FFE38A" stop-opacity=".8"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient>
<linearGradient id="bkRay" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF6D0" stop-opacity=".7"/><stop offset="1" stop-color="#FFF6D0" stop-opacity="0"/></linearGradient>
<linearGradient id="bkGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2B08A"/><stop offset=".35" stop-color="#B9627A"/><stop offset="1" stop-color="#4A1E3E"/></linearGradient>
<radialGradient id="bkStreak"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset="1" stop-color="#FFE7B0" stop-opacity="0"/></radialGradient>
<filter id="bkBoil" filterUnits="userSpaceOnUse" x="${BX}" y="-200" width="${BW}" height="1200"><feTurbulence class="bk-turb" type="fractalNoise" baseFrequency="0.014" numOctaves="2" seed="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="bkLit" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR class="bk-fr" type="linear" slope="1"/><feFuncG class="bk-fg" type="linear" slope="1"/><feFuncB class="bk-fb" type="linear" slope="1"/></feComponentTransfer></filter>
<filter id="bkSoft" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
<clipPath id="bkAbove"><rect x="${BX}" y="${BY}" width="${BW}" height="${GY - BY}"/></clipPath>
</defs>`;
  s += `<g class="bk-cam">`;
  /* the sky, its stars, the heat in it */
  s += `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="url(#bkSky)"/><g class="bk-stars">${stars(60, BX, BX + BW, BY, 420)}</g>` +
    `<circle class="bk-skyhot" cx="${X}" cy="520" r="1300" fill="url(#bkHot)" opacity="0"/>`;
  /* the far mountains, lit along their ridges from the blast */
  let d = `M${BX} 720 `, rim = `M${BX} 720 `;
  for (let x = BX; x <= BX + BW; x += 120) { const y = 650 + Math.sin(x * .004) * 40 + Math.sin(x * .013) * 26 - (rnd() * 40); d += `L${x} ${f(y)} `; rim += `L${x} ${f(y)} `; }
  s += `<path d="${d} V${GY + 40} H${BX} Z" fill="#2A0D24"/><path class="bk-rim" d="${rim}" fill="none" stroke="#FF9A4A" stroke-width="5" opacity="0"/>`;
  /* the rays */
  s += `<g class="bk-rays" opacity="0">${Array.from({ length: 18 }, (_, i) => { const a = i * 20 + rnd() * 8, w = 26 + rnd() * 40;
    return `<path d="M0 0 L1500 ${-w} L1500 ${w} Z" fill="url(#bkRay)" transform="rotate(${a.toFixed(1)})"/>`; }).join("")}</g>`;
  s += `<circle class="bk-bloom" cx="${X}" cy="600" r="760" fill="url(#bkHot)" opacity="0"/>`;
  /* the shock in the air, a ring that races out */
  s += `<g clip-path="url(#bkAbove)"><circle class="bk-air" cx="${X}" cy="${GY}" r="10" fill="none" stroke="#FFF4D8" stroke-width="8" opacity="0"/></g>`;
  /* the town on the horizon, both sides: houses, a steeple, a water tower, lit windows */
  let town = "";
  const house = (x, w, h, roof) => `<path d="M${x} ${GY + 2} V${GY - h} ${roof ? `L${x + w / 2} ${GY - h - w * .45} L${x + w} ${GY - h}` : `H${x + w}`} V${GY + 2} Z" fill="#1A0816"/>` +
    (rnd() > .3 ? `<rect x="${f(x + w * .3)}" y="${f(GY - h * .7)}" width="${f(w * .18)}" height="${f(h * .22)}" fill="#FFC85A"/>` : "") + (rnd() > .5 ? `<rect x="${f(x + w * .6)}" y="${f(GY - h * .7)}" width="${f(w * .14)}" height="${f(h * .22)}" fill="#FFC85A"/>` : "");
  [[60, 1], [180, 0], [260, 1], [380, 1], [500, 0], [1640, 1], [1740, 0], [1880, 1], [1960, 1]].forEach(([x, r]) => { town += house(x, 70 + rnd() * 40, 40 + rnd() * 40, r); });
  town += `<path d="M640 ${GY + 2} V${GY - 90} L660 ${GY - 160} L680 ${GY - 90} V${GY + 2} Z" fill="#1A0816"/><rect x="654" y="${GY - 80}" width="12" height="18" fill="#FFC85A"/>` +
    `<path d="M2060 ${GY + 2} L2072 ${GY - 120} M2108 ${GY + 2} L2096 ${GY - 120}" stroke="#1A0816" stroke-width="8"/><ellipse cx="2084" cy="${GY - 140}" rx="46" ry="30" fill="#1A0816"/>`;
  s += `<g class="bk-town">${town}</g>`;
  /* the plain, and the light the blast lays on it */
  s += `<path d="M${BX} ${GY} Q400 ${GY - 10} 960 ${GY} T${BX + BW} ${GY} V${BY + BH} H${BX} Z" fill="url(#bkGround)"/>` +
    `<ellipse class="bk-gglow" cx="${X}" cy="${GY + 30}" rx="900" ry="120" fill="url(#bkHot)" opacity="0"/>`;
  /* the pines along the horizon, that the shock lays over */
  for (let i = 0; i < 26; i++) { const x = -260 + i * 96 + rnd() * 40, h = 60 + rnd() * 50; if (Math.abs(x - X) < 140) continue;
    s += `<g class="nk-pine" data-x="${f(x + h * .3)}" data-y="${GY + 14}"><path d="M${f(x)} ${GY + 14} l${f(h * .3)} ${f(-h)} l${f(h * .3)} ${f(h)} Z" fill="#2A0D24"/></g>`; }
  /* the cloud: the outline, then the billows (compose.mjs sorts them near to far every frame) */
  const ic = Array.from({ length: NP }, (_, i) => `<circle class="bk-i" data-i="${i}" r="0" fill="${INK}"/>`).join("");
  const pf = Array.from({ length: NP }, (_, i) => `<g class="bk-p" data-i="${i}"><circle class="a" r="0"/><circle class="b" r="0"/><circle class="c" r="0"/></g>`).join("");
  s += `<g class="bk-cloud" filter="url(#bkBoil)"><circle class="bk-core" cx="${X}" cy="${GY}" r="0" fill="url(#bkCore)"/><g class="bk-inks">${ic}</g><g class="bk-fills">${pf}</g></g>`;
  /* the condensation ring, and the shock along the ground */
  s += `<g class="bk-cond" opacity="0"><ellipse class="bk-c1" cx="${X}" cy="560" rx="10" ry="4" fill="#FFFDF6" fill-opacity=".22" stroke="#FFFDF6" stroke-width="30" stroke-opacity=".55" filter="url(#bkSoft)"/><ellipse class="bk-c2" cx="${X}" cy="560" rx="10" ry="4" fill="none" stroke="#FFFDF6" stroke-width="5" stroke-opacity=".7"/></g>`;
  s += `<ellipse class="bk-shock" cx="${X}" cy="${GY + 8}" rx="10" ry="2" fill="none" stroke="#FFF6D0" stroke-width="12" opacity="0"/>`;
  /* embers and chunks */
  s += `<g class="bk-embers">${Array.from({ length: 46 }, (_, i) => i % 7 ? `<path class="bk-e" data-i="${i}" d="" stroke="${["#FFE38A", "#FFB547", "#FF8A3D"][i % 3]}" stroke-width="${(3 + rnd() * 4).toFixed(1)}" stroke-linecap="round" fill="none"/>`
    : `<path class="bk-e bk-chunk" data-i="${i}" d="M-6 -4 L5 -6 L7 4 L-4 6 Z" fill="#2A1420"/>`).join("")}</g>`;
  /* the snow in front, where Timmy stands; two pines at the edge */
  s += `<path d="M${BX} 930 Q300 900 640 940 T1300 960 T${BX + BW} 950 V${BY + BH} H${BX} Z" fill="#7A3A5A" ${ink(6)}/><path class="bk-fgrim" d="M${BX} 930 Q300 900 640 940 T1300 960 T${BX + BW} 950" fill="none" stroke="#FFB58A" stroke-width="6" opacity="0"/>`;
  [[1660, 1.2], [1800, 1.6]].forEach(([x, k]) => {
    let p = `<path d="M${x - 9 * k} 1000 V${1000 - 40 * k} H${x + 9 * k} V1000 Z" fill="#2A1420" ${ink(4)}/>`;
    [[0, 92, 118], [70, 76, 104], [136, 58, 86], [196, 38, 74]].forEach(([b, w, h]) => { const y0 = 1000 - 34 * k - b * k, y1 = y0 - h * k;
      p += `<path d="M${x - w * k} ${y0} Q${x - w * .4 * k} ${y0 - 14 * k} ${x} ${y1} Q${x + w * .4 * k} ${y0 - 14 * k} ${x + w * k} ${y0} Q${x} ${y0 + 12 * k} ${x - w * k} ${y0} Z" fill="#22101E" ${ink(5)}/>` +
        `<path d="M${x - w * k + 6} ${y0 - 4} Q${x - w * .4 * k} ${y0 - 16 * k} ${x - 2} ${y1 + 6}" fill="none" stroke="#FF9A5A" stroke-width="${(5 * k).toFixed(1)}" stroke-linecap="round" class="bk-plit" opacity=".9"/>` +
        `<path d="M${x - w * .7 * k} ${y0 - 6 * k} Q${x} ${y0 - 22 * k} ${x + w * .7 * k} ${y0 - 6 * k} Q${x} ${y0 - 4 * k} ${x - w * .7 * k} ${y0 - 6 * k} Z" fill="#F4E4EE" ${ink(3)}/>`; });
    s += `<g class="nk-pine" data-x="${x}" data-y="1000" data-b=".35">${p}</g>`; });
  const shades = `<g class="bk-shades"><path d="M50 82 L66 76 M150 82 L134 76" ${ink(4)}/><rect x="62" y="70" width="36" height="24" rx="9" fill="#17141C" ${ink(3.5)}/><rect x="102" y="70" width="36" height="24" rx="9" fill="#17141C" ${ink(3.5)}/><path d="M96 78 Q100 74 104 78" fill="none" ${ink(3.5)}/>` +
    `<path class="bk-gleam" d="M68 88 L82 74 M108 88 L122 74" stroke="#FFC47A" stroke-width="4" stroke-linecap="round" opacity=".8"/></g>`;
  s += `<ellipse cx="320" cy="1072" rx="240" ry="20" fill="#2A0D24" opacity=".5"/><g class="bk-tim" filter="url(#bkLit)">${T(70, 520, 2.5, { id: "bk", mood: "ok", rightHand: mug(), extra: shades })}</g>`;
  /* the wind's snow, the streak across the lens, the flash */
  s += `<g class="bk-wind">${Array.from({ length: 26 }, (_, i) => `<path class="bk-w" data-i="${i}" d="M0 0 H60" stroke="#FFE9DA" stroke-width="${(2 + rnd() * 3).toFixed(1)}" stroke-linecap="round" opacity="0"/>`).join("")}</g>`;
  s += `<ellipse class="bk-streak" cx="${X}" cy="600" rx="1100" ry="10" fill="url(#bkStreak)" opacity="0"/>`;
  s += `</g><rect class="bk-flash" x="${BX}" y="${BY}" width="${BW}" height="${BH}" fill="#FFFDF0" opacity="0"/>`;
  return s;
}

/* runs in the page (compose.mjs passes it in as text): the blast u seconds in */
export function blastDraw(u, root, H){
  const { clamp, lerp, eout, ein, io, span, rnd, setT, frame } = H;
  const X = 1180, GY = 800, q = (s) => root.querySelector(s), qa = (s) => Array.from(root.querySelectorAll(s));
  let S = root._bk;
  if (!S) {
    S = root._bk = { p: qa(".bk-p"), ink: qa(".bk-i"), fills: q(".bk-fills"), turb: q(".bk-turb") };
    S.par = S.p.map((_, i) => ({ a: rnd(i, 11), b: rnd(i, 12), c: rnd(i, 13), k: 0.75 + 0.5 * rnd(i, 14) }));
  }
  /* the colors, smoke to white-hot */
  const RAMP = [[0, [58, 40, 52]], [0.18, [104, 70, 74]], [0.34, [160, 82, 60]], [0.5, [224, 101, 46]], [0.64, [255, 146, 56]], [0.78, [255, 194, 74]], [0.9, [255, 233, 138]], [1, [255, 251, 224]]];
  const col = (h) => { h = clamp(h); let i = 1; while (i < RAMP.length - 1 && RAMP[i][0] < h) i++; const [a, ca] = RAMP[i - 1], [b, cb] = RAMP[i], k = (h - a) / (b - a || 1);
    return `rgb(${ca.map((v, j) => Math.round(v + (cb[j] - v) * k)).join(",")})`; };
  /* where the fireball and the cap are */
  const Yc = lerp(GY - 150, 385, eout(u / 2.7)), R0 = lerp(40, 300, eout(span(u, 0.15, 2.6))), rt = lerp(60, 112, eout(u / 1.6));
  const Rf = 250 * eout(u / 0.32) * (1 - 0.25 * span(u, 0.6, 1.6)), m = io(span(u, 0.2, 1.5)), hb = 1 - 0.78 * eout(u / 2.6);
  const P = [];
  S.par.forEach((pp, i) => {
    let x, y, r, h, d;
    if (i < 42) {
      /* the fireball's surface, becoming the cap: a ring that rolls (30) and the dome over it (12) */
      const ph = pp.a * Math.PI * 2, th = Math.acos(1 - 2 * pp.b), sx = X + Rf * Math.sin(th) * Math.cos(ph), sy = Yc - Rf * Math.cos(th), sd = Math.sin(th) * Math.sin(ph);
      let tx, ty, td, tr, th2;
      if (i < 30) { const fi = i / 30 * Math.PI * 2 + pp.a * 0.3, ps = pp.c * Math.PI * 2 + u * 1.5, rr = R0 + rt * Math.cos(ps);
        tx = X + rr * Math.cos(fi); ty = Yc - rt * Math.sin(ps) - rr * Math.sin(fi) * 0.16; td = Math.sin(fi); tr = rt * (0.78 + 0.32 * pp.k); th2 = hb + 0.2 * -Math.sin(ps); }
      else { const dx = (pp.a - 0.5) * 1.6, row = pp.b;
        tx = X + dx * R0 * 0.95; ty = Yc - rt * 0.45 - (1 - dx * dx) * R0 * 0.24 - row * 22; td = -0.2 + row * 0.1; tr = rt * (0.75 + 0.3 * pp.k); th2 = hb - 0.1; }
      x = lerp(sx, tx, m); y = lerp(sy, ty, m); d = lerp(sd, td, m); r = lerp(Rf * 0.46 * pp.k, tr, m); h = lerp(1.05 - 0.25 * eout(u / 0.6) + 0.1 * sd, th2, m);
    } else if (i < 60) {
      /* the stem: billows climbing from the ground into the cap, narrow in the middle */
      const j = i - 42, fr = (j / 18 + u * 0.55) % 1, top = Yc + rt * 0.55;
      y = lerp(GY - 6, top, fr); x = X + Math.sin(u * 2.2 + j * 1.7) * 16 * (1 - fr);
      r = (52 + 70 * Math.pow(1 - fr, 3) + 46 * Math.pow(fr, 4)) * pp.k * clamp((u - 0.22) / 0.45);
      h = 0.6 - 0.34 * eout(u / 2.6) + 0.22 * fr; d = (pp.b - 0.5) * 0.2;
      if (y < top + 10 && fr > 0.97) r *= (1 - fr) / 0.03;
    } else {
      /* the surge along the ground */
      const j = i - 60, al = j / 44 * Math.PI * 2 + pp.a * 0.15, rs = 900 * eout(span(u, 0.12, 2.8)) * (0.9 + 0.2 * pp.b);
      x = X + rs * Math.cos(al); y = GY + 2 + rs * Math.sin(al) * 0.05 - 10; d = Math.sin(al);
      r = (44 + 52 * pp.c) * clamp((u - 0.12) / 0.5) * (0.6 + 0.6 * eout(u / 2.2)) * (1 - 0.6 * clamp(Math.abs(x - X) / 1000)); y += r * 0.25; h = 0.3 - 0.1 * u / 3 + 0.12 * (1 - clamp(Math.abs(x - X) / 900));
    }
    P.push({ i, x, y, r: Math.max(0, r), h, d });
  });
  /* draw: the outline first, then the billows far to near */
  const io_ = clamp((u - 0.28) / 0.5) * 0.95;
  q(".bk-inks").setAttribute("opacity", io_.toFixed(3));
  P.forEach((p) => { const c = S.ink[p.i]; c.setAttribute("cx", p.x.toFixed(1)); c.setAttribute("cy", p.y.toFixed(1)); c.setAttribute("r", (p.r > 1 ? p.r + 6 : 0).toFixed(1)); });
  P.slice().sort((a, b) => a.d - b.d).forEach((p) => {
    const g = S.p[p.i], [a, b, c] = g.children, base = col(p.h), mid = col(p.h + 0.11), hi = col(p.h + 0.24);
    a.setAttribute("cx", p.x.toFixed(1)); a.setAttribute("cy", p.y.toFixed(1)); a.setAttribute("r", p.r.toFixed(1)); a.setAttribute("fill", base);
    a.setAttribute("stroke", col(p.h - 0.12)); a.setAttribute("stroke-width", (2.5 * io_).toFixed(2));
    b.setAttribute("cx", (p.x - 0.15 * p.r).toFixed(1)); b.setAttribute("cy", (p.y - 0.19 * p.r).toFixed(1)); b.setAttribute("r", (0.76 * p.r).toFixed(1)); b.setAttribute("fill", mid);
    c.setAttribute("cx", (p.x - 0.33 * p.r).toFixed(1)); c.setAttribute("cy", (p.y - 0.38 * p.r).toFixed(1)); c.setAttribute("r", (0.34 * p.r).toFixed(1)); c.setAttribute("fill", hi);
    S.fills.appendChild(g);
  });
  /* the boil: a new turbulence every third frame */
  S.turb.setAttribute("seed", String(1 + Math.floor(frame / 3) % 40));
  S.turb.setAttribute("baseFrequency", (0.012 + 0.004 * Math.sin(u)).toFixed(4));
  /* the light: the flash, the core, the bloom, the sky, the rays, the streak */
  q(".bk-flash").setAttribute("opacity", (u < 0.05 ? 1 : 1 - eout((u - 0.05) / 0.55)).toFixed(3));
  const core = q(".bk-core"); core.setAttribute("cy", Yc.toFixed(1)); core.setAttribute("r", (Rf * 1.35 + 40 * (1 - m)).toFixed(1)); core.setAttribute("opacity", (1 - 0.85 * m).toFixed(3));
  const glow = 1 - 0.55 * eout(u / 2.6);
  const bl = q(".bk-bloom"); bl.setAttribute("cy", Yc.toFixed(1)); bl.setAttribute("r", (520 + 420 * eout(u / 1.2)).toFixed(1)); bl.setAttribute("opacity", (0.95 * glow).toFixed(3));
  q(".bk-skyhot").setAttribute("opacity", (0.85 * glow + 0.15 * Math.exp(-u * 6)).toFixed(3));
  q(".bk-gglow").setAttribute("opacity", (0.9 * glow).toFixed(3));
  q(".bk-rim").setAttribute("opacity", (0.9 * glow).toFixed(3)); q(".bk-fgrim").setAttribute("opacity", (0.8 * glow).toFixed(3));
  q(".bk-stars").setAttribute("opacity", (0.2 + 0.8 * clamp((u - 0.6) / 1.5)).toFixed(3));
  setT(q(".bk-rays"), `translate(${X} ${Yc.toFixed(1)}) rotate(${(u * 9).toFixed(2)}) scale(${(0.6 + 0.5 * eout(u / 0.8)).toFixed(3)})`);
  q(".bk-rays").setAttribute("opacity", (clamp(u / 0.06) * (1 - clamp((u - 0.15) / 1.3))).toFixed(3));
  const st = q(".bk-streak"); st.setAttribute("cy", Yc.toFixed(1)); st.setAttribute("opacity", (0.9 * (1 - clamp(u / 1.6))).toFixed(3)); st.setAttribute("rx", (900 + 700 * eout(u / 1.2)).toFixed(1));
  /* the shocks: in the air, along the ground; the condensation ring */
  const air = q(".bk-air"); air.setAttribute("r", (1150 * Math.pow(u, 0.85)).toFixed(1)); air.setAttribute("opacity", (0.45 * (1 - clamp(u / 1.8))).toFixed(3));
  const sr = 980 * Math.pow(u, 0.9), sk = q(".bk-shock"); sk.setAttribute("rx", sr.toFixed(1)); sk.setAttribute("ry", (sr * 0.06).toFixed(1)); sk.setAttribute("opacity", (u > 0.04 ? 0.9 * (1 - clamp(u / 2.2)) : 0).toFixed(3));
  const ck = span(u, 0.55, 2.0);
  [q(".bk-c1"), q(".bk-c2")].forEach((cd) => { cd.setAttribute("cy", (Yc + rt * 0.9 + 50).toFixed(1)); cd.setAttribute("rx", (220 + 440 * eout(ck)).toFixed(1)); cd.setAttribute("ry", (30 + 40 * eout(ck)).toFixed(1)); });
  q(".bk-cond").setAttribute("opacity", (Math.sin(Math.PI * ck) * 0.9).toFixed(3));
  /* the pines go over as the shock reaches them, and spring back a little */
  qa(".nk-pine").forEach((p) => { const x = +p.dataset.x, dx = x - X, hit = clamp((sr - Math.abs(dx)) / 120), bend = hit * (+(p.dataset.b || 1)) * (24 + 8 * Math.sin(u * 14 + x)) * (0.6 + 0.4 * Math.exp(-Math.max(0, u - Math.abs(dx) / 980) * 2));
    setT(p, `rotate(${(Math.sign(dx) * bend).toFixed(1)} ${x} ${p.dataset.y})`); });
  /* embers and chunks, thrown up and out, falling back */
  qa(".bk-e").forEach((e) => { const i = +e.dataset.i, a = -Math.PI / 2 + (rnd(i, 4) - 0.5) * 2.7, v = 520 + rnd(i, 5) * 1000, k = Math.min(u, 3), g = 520;
    const x = X + Math.cos(a) * v * k, y = GY - 120 + Math.sin(a) * v * k + g * k * k, vx = Math.cos(a) * v, vy = Math.sin(a) * v + 2 * g * k, on = u > 0.04 && y < 1300;
    if (e.classList.contains("bk-chunk")) { setT(e, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(u * 500 * (rnd(i, 6) - 0.5)).toFixed(0)}) scale(${(0.8 + rnd(i, 7) * 1.4).toFixed(2)})`); e.setAttribute("opacity", on ? 1 : 0); }
    else { e.setAttribute("d", `M${x.toFixed(1)} ${y.toFixed(1)} L${(x - vx * 0.035).toFixed(1)} ${(y - vy * 0.035).toFixed(1)}`); e.setAttribute("opacity", on ? (1 - clamp((u - 1.6) / 1.2)).toFixed(2) : 0); }
  });
  /* Timmy: lit by it (bright, then less), and the shock's wind when it reaches him: his scarf, his hat, a lean */
  const lit = 0.7 + 0.75 * glow + 0.6 * Math.exp(-u * 5);
  q(".bk-fr").setAttribute("slope", lit.toFixed(3)); q(".bk-fg").setAttribute("slope", (lit * 0.86).toFixed(3)); q(".bk-fb").setAttribute("slope", (lit * 0.78).toFixed(3));
  const wa = clamp((sr - (X - 320)) / 160), gust = wa * (1 + 0.35 * Math.sin(u * 23));
  setT(q(".bk-tim .tm-scarf-tail"), `rotate(${(gust * 62).toFixed(1)} 68 136)`);
  setT(q(".bk-tim .tm-hat"), `rotate(${(-gust * 7).toFixed(1)} 100 40)`);
  setT(q(".bk-tim > g"), `translate(70 520) scale(2.5) rotate(${(-gust * 3.5).toFixed(2)} 100 222)`);
  q(".bk-gleam").setAttribute("opacity", (0.4 + 0.6 * glow).toFixed(2));
  qa(".bk-w").forEach((w) => { const i = +w.dataset.i, sp = 2600 + rnd(i, 8) * 1400, ph = (rnd(i, 9) * 3 + (u - 1) * sp / 2400) % 1, x = 2100 - ph * 2600, y = 840 + rnd(i, 10) * 230;
    setT(w, `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(0.6 + rnd(i, 3)).toFixed(2)} 1)`); w.setAttribute("opacity", (wa * 0.55 * (ph < 0.95 ? 1 : 0)).toFixed(2)); });
  /* the camera leans in */
  setT(q(".bk-cam"), `translate(${X} 640) scale(${(1 + 0.06 * eout(u / 3)).toFixed(4)}) translate(${-X} -640)`);
}
