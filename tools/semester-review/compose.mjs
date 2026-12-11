/* The Semester in Review's picture: every frame drawn in one page and saved to out/frames/f00000.jpg (1920 x 1080).

     node tools/semester-review/compose.mjs                       every frame (after audio.py; about 10 minutes on 4 cores)
     node tools/semester-review/compose.mjs --at 3,9.5,61         only these seconds, to out/stills/
     node tools/semester-review/compose.mjs --sheet 2,24.6,41,78.4,122   those seconds as one contact sheet, out/sheet.jpg
     node tools/semester-review/compose.mjs --from 50 --to 60     a stretch of it

   One page, no clocks: draw(t) sets every moving part from the time alone (out/timeline.json: when each caption is
   spoken, the picture's moments in "ev" and "marks", how loud Timmy is on each frame), so a frame is the same however
   often it is rendered and the picture can't drift from the voice. Every CSS animation in the page (the fire, the snow,
   the twinkling) is paused and set to the frame's time. cut.mjs adds the sound.

   One camera, no cuts (Sam: "Make the transitions seamless and super cool"): the room is one drawing the camera moves
   over, and each section is a scene inside an ornament. Going in, the camera pushes into the ornament until its glass
   fills the frame and the scene inside is the whole picture; between two sections it pulls back out to the tree and
   pushes into the next one; at the end it pulls out of the last one to Timmy by the fire.

   The names (names.local.json, never committed; names.example.json's made-up ones without it) go into the page here and
   nowhere else. */
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { room, ROOM_CSS, STAR, SEC_ORN, HUB_ORN } from "./room.mjs";
import { SCHOOL, PANEL_CSS } from "./panels.mjs";
import { blastDraw } from "./blast.mjs";
import { titleScene, hubsTag, timeScene, nukesScene, hallScene, giftTag, endCard, snow, SCENE_CSS, STRIP, ORBIT, PODIUM } from "./scenes.mjs";
import { mouth } from "../trailer/studio.mjs";
import { INK } from "../figures/site/style.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = path.join(here, "out");
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch (e) { pw = createRequire("/opt/")("playwright"); }
const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1]; };

const TL = JSON.parse(fs.readFileSync(path.join(out, "timeline.json"), "utf8"));
const FACTS = JSON.parse(fs.readFileSync(path.join(here, "facts.json"), "utf8"));
const local = path.join(here, "names.local.json");
const NAMES = JSON.parse(fs.readFileSync(fs.existsSync(local) ? local : path.join(here, "names.example.json"), "utf8"));
if (!fs.existsSync(local)) console.error("compose: no names.local.json, so the made-up names in names.example.json");

/* the names as the scenes want them: the launches (a second one on a day sits beside the first), the roll call (most
   launches first, as audio.py's stamps), the three who unlocked one and never launched it (one of them had launched
   four: "a fifth"), the top three, the longest run */
const ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"];
const launches = NAMES.launches.map((l, i, a) => Object.assign({}, l, { dup: a.slice(0, i).some((m) => m.date === l.date) }));
const count = {}; launches.forEach((l) => { count[l.name] = (count[l.name] || 0) + 1; });
const N = {
  launches,
  roll: Object.entries(count).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(([name, n]) => ({ name, n })),
  unlocks: NAMES.unlocks.map((u) => ({ name: u.name, note: count[u.name] ? "a " + ORD[count[u.name] + 1] : "" })),
  top: NAMES.top, run: NAMES.run
};

const font = (f) => pathToFileURL(path.join(root, "assets/fonts", f)).href;
const css = `
@font-face { font-family: "Nunito Sans"; src: url("${font("nunito-sans-normal.woff2")}") format("woff2"); font-weight: 200 1000; }
@font-face { font-family: "Fraunces"; src: url("${font("fraunces-normal.woff2")}") format("woff2"); font-weight: 100 900; }
@font-face { font-family: "Fraunces"; src: url("${font("fraunces-italic.woff2")}") format("woff2"); font-weight: 100 900; font-style: italic; }
@font-face { font-family: "VT323"; src: url("${font("vt323.woff2")}") format("woff2"); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1920px; height: 1080px; overflow: hidden; background: #000; font-family: "Nunito Sans", sans-serif; }
.full { position: absolute; inset: 0; }
#room svg, #glass, #fsnow { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
.sec { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }
.sec .sc { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; }
.sec svg.bg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#cap { position: absolute; left: 0; right: 0; bottom: 34px; display: flex; justify-content: center; pointer-events: none; }
#cap span { max-width: 1500px; padding: 14px 40px 17px; border-radius: 44px; background: rgba(24,10,22,.8); box-shadow: 0 0 0 3px rgba(255,255,255,.12);
  color: #fff; font: 800 44px/1.22 "Nunito Sans", sans-serif; text-align: center; text-wrap: balance; }
#flash { background: #FFF8E6; } #black { background: #000; }
${ROOM_CSS}
${SCENE_CSS}
${PANEL_CSS}
.sec.door [style*="mix-blend-mode"] { mix-blend-mode: normal !important; }
#vig { background: radial-gradient(ellipse 75% 75% at 50% 48%, rgba(12,4,22,0) 58%, rgba(12,4,22,.34) 100%); pointer-events: none; }
`;

const html = `<!doctype html><meta charset="utf-8"><style>${css}</style>
<div id="room" class="full"><svg viewBox="0 0 1920 1080"><g id="cam">${room()}</g></svg></div>
${hubsTag(FACTS.hubs)}
<div class="sec" id="s-title"><div class="sc">${titleScene()}</div></div>
<div class="sec" id="s-time"><div class="sc">${timeScene()}</div></div>
<div class="sec" id="s-nukes"><div class="sc">${nukesScene(N)}</div></div>
<div class="sec" id="s-hall"><div class="sc">${hallScene(N)}</div></div>
<svg id="glass" viewBox="0 0 1920 1080"><defs><filter id="mblur" x="-4%" y="0" width="108%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur id="mbD" stdDeviation="0 0"/></filter><radialGradient id="glShade"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient></defs><g id="gl"></g></svg>
${giftTag()}
<svg id="fsnow" viewBox="0 0 1920 1080" style="display:none">${snow(140, -100, 2020, -120, 1200, { speed: 90, rmin: 3, rmax: 9 })}</svg>
${endCard()}
<div id="vig" class="full"></div>
<div id="cap"><span></span></div>
<div id="flash" class="full"></div><div id="black" class="full"></div>`;

/* runs in the page: everything that moves, from the time alone */
function pageSetup(TL, G){
  const blastDraw = eval("(" + G.blastDraw + ")");
  const mouthAt = eval("(" + G.mouth + ")"), INK = G.INK, W = 1920, H = 1080, DIAG = Math.hypot(960, 540) + 1;
  const $ = (s, r) => (r || document).querySelector(s), all = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), lerp = (a, b, k) => a + (b - a) * k;
  const io = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const eout = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); }, ein = (x) => { x = clamp(x); return x * x * x; };
  const back = (x, c = 1.9) => { x = clamp(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  const rnd = (i, j) => { const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); };
  const span = (t, a, b) => clamp((t - a) / (b - a));
  const fmt = (n) => Math.round(n).toLocaleString("en-US");
  const E = TL.ev, M = TL.marks, S = {}; TL.secs.forEach((s) => { S[s.id] = s; });
  const cue = (sec, k) => TL.cues.filter((c) => c.sec === sec)[k];
  const setT = (el, tr) => { if (el) el.setAttribute("transform", tr); };
  const show = (el, on) => { if (el) el.style.display = on ? "" : "none"; };

  /* ---------- the camera on the room: [scale, the world point it looks at, where that point sits on the frame] ---------- */
  const cam = $("#cam");
  const scr = (c, x, y) => [c[3] + c[0] * (x - c[1]), c[4] + c[0] * (y - c[2])];
  /* the doors: an ornament's glass (its scene shows inside 92% of its radius), or the star's middle */
  const DOOR = { title: { x: G.STAR.x, y: G.STAR.y, r: G.STAR.r, k: 0.44, c: "#FFE39A" } };
  Object.keys(G.SEC).forEach((k) => { DOOR[k] = Object.assign({ k: 0.92 }, G.SEC[k]); });
  /* the camera that pushes from camera A into door O as u goes 0 to 1 (the door's middle comes to the frame's middle a
     little before its glass fills the frame) */
  function dive(A, O, u){
    const s1 = DIAG / (O.r * O.k), p0 = scr(A, O.x, O.y), e = io(u), ep = io(clamp(u * 1.2));
    return [Math.exp(lerp(Math.log(A[0]), Math.log(s1), e)), O.x, O.y, lerp(p0[0], 960, ep), lerp(p0[1], 540, ep)];
  }
  const OPEN0 = [1.42, 520, 660, 960, 560], WIDE = [1, 960, 540, 960, 540], PRE = [1.07, 1060, 520, 960, 540];
  const hubCam = (t) => [1.08 + 0.004 * clamp(t - 11.9, 0, 12), 1570, 520, 1395, 540];
  const closeCam = (t) => [1.1 + 0.006 * Math.max(0, t - E.moves[3].t1), 905, 560, 960, 556];
  const midCam = (a, b, u) => [2.05 + 0.3 * u, (a.x + b.x) / 2, (a.y + b.y) / 2 + 10, 960, 540];
  const SPLIT = 0.45;
  /* where the camera is, and which scene shows through which door at what opacity */
  function shot(t){
    const v = { c: null, doors: [] };
    const [si0, si1] = E.starIn, [so0, so1] = E.starOut, mv = E.moves;
    if (t < si0) { let c = mix(OPEN0, WIDE, io(span(t, 0.4, 4.3))); v.c = mix(c, PRE, io(span(t, 4.3, si0))); }
    else if (t < si1) { const u = span(t, si0, si1); v.c = dive(PRE, DOOR.title, u); v.doors.push(["title", clamp(u / 0.25)]); }
    else if (t < so0) { v.full = "title"; }
    else if (t < so1) { const u = span(t, so0, so1); v.c = dive(hubCam(t), DOOR.title, 1 - u); v.doors.push(["title", clamp((1 - u) / 0.25)]); }
    else if (t < mv[0].t0) { v.c = hubCam(t); }
    else if (t < mv[0].t1) { const u = span(t, mv[0].t0, mv[0].t1); v.c = dive(hubCam(t), DOOR.time, u); v.doors.push(["time", clamp(u / 0.2)]); }
    else if (t < mv[1].t0) { v.full = "time"; }
    else if (t < mv[1].t1) swap(v, "time", "nukes", span(t, mv[1].t0, mv[1].t1));
    else if (t < mv[2].t0) { v.full = "nukes"; }
    else if (t < mv[2].t1) swap(v, "nukes", "hall", span(t, mv[2].t0, mv[2].t1));
    else if (t < mv[3].t0) { v.full = "hall"; }
    else if (t < mv[3].t1) { const u = span(t, mv[3].t0, mv[3].t1); v.c = dive(closeCam(t), DOOR.hall, 1 - u); v.doors.push(["hall", clamp((1 - u) / 0.2)]); }
    else v.c = closeCam(t);
    return v;
  }
  function swap(v, a, b, u){
    const A = DOOR[a], B = DOOR[b], mid = midCam(A, B, u);
    v.c = u < SPLIT ? dive(mid, A, 1 - u / SPLIT) : dive(mid, B, (u - SPLIT) / (1 - SPLIT));
    const oa = 1 - span(u, SPLIT - 0.06, SPLIT + 0.1), ob = span(u, SPLIT - 0.1, SPLIT + 0.06);
    if (oa > 0) v.doors.push([a, oa]);
    if (ob > 0) v.doors.push([b, ob]);
  }

  /* ---------- the parts ---------- */
  const secs = { title: $("#s-title"), time: $("#s-time"), nukes: $("#s-nukes"), hall: $("#s-hall") };
  const glass = $("#gl"), roomEl = $("#room");
  const mouths = all(".tm-mouth"), eyes = all(".shpet-eye");
  eyes.forEach((e) => { e.style.transformBox = "fill-box"; e.style.transformOrigin = "50% 55%"; });
  const blinks = []; for (let b = 2.2; b < TL.dur; b += 2.4 + ((b * 7.3) % 1.8)) blinks.push(b);
  const rmTim = $(".rm-tim .tm"), rmArmR = $(".rm-tim .tm-arm-r"), rmArmL = $(".rm-tim .tm-arm-l");
  const orns = {}; all(".rm-orn").forEach((g) => { orns[g.getAttribute("data-hub")] = g; });

  function drawRoom(t){
    /* Timmy: a bob, a lift of the cocoa ("Grab some cocoa", "Okay... a little sugar"), a wave on "Thanks" and on the last line */
    rmTim.style.transform = `translateY(${(Math.sin(t * 1.9) * 1.2).toFixed(2)}px)`;
    const sips = [[cue("open", 1).t0 + 0.05, cue("open", 1).t1 - 0.4], [cue("close", 2).t0 + 0.1, cue("close", 2).t1 + 0.1]];
    let lift = 0; sips.forEach(([a, b]) => { lift = Math.max(lift, io(span(t, a, a + 0.45)) * (1 - io(span(t, b, b + 0.45)))); });
    setT(rmArmR, `rotate(${(-30 * lift).toFixed(2)} 144 111)`);
    let w = 0; [E.wave, cue("close", 3).t0].forEach((w0) => { const x = (t - w0) / 1.7; if (x > 0 && x < 1) w = Math.max(w, Math.sin(Math.PI * x)); });
    setT(rmArmL, `rotate(${(w * (52 + 20 * Math.sin(t * 13))).toFixed(1)} 56 111)`);
    /* the hubs light up in exam order, each with a flash of its halo; they stay lit */
    G.HUBS.forEach((id, i) => {
      const g = orns[id], k = t - E.lights[i];
      g.querySelector(".rm-orn-on").setAttribute("opacity", clamp(k / 0.15).toFixed(3));
      g.querySelector(".rm-orn-halo").setAttribute("opacity", (k < 0 ? 0 : k < 0.12 ? k / 0.12 : 0.3 + 0.7 * Math.exp(-(k - 0.12) * 3) + 0.08 * Math.sin(t * 3 + i)).toFixed(3));
    });
    /* the end: the room dims, the fire keeps it warm */
    const d = io(span(t, E.dim, E.dim + 1.2));
    $(".rm-dim").setAttribute("opacity", (0.6 * d).toFixed(3));
    $(".rm-glow2").setAttribute("opacity", (0.55 * d).toFixed(3));
    all(".rm-glows").forEach((g) => { g.setAttribute("opacity", (1 - 0.6 * d).toFixed(3)); });
  }

  /* ---------- the hubs' tag ---------- */
  const tag = $("#hubtag"), tagTg = $("#hubtag .tg"), rows = all("#hubtag li");
  function drawHubs(t){
    const a = E.starOut[1] - 0.55, out = E.moves[0].t0;
    const on = t > a && t < out + 0.7;
    show(tag, on); if (!on) return;
    const drop = back(span(t, a, a + 0.8), 1.3), lift = ein(span(t, out, out + 0.6));
    const sw = Math.exp(-(t - a) * 2.2) * Math.sin((t - a) * 7) * 6;
    tag.style.transform = `translateY(${((1 - drop) * -1000 - lift * 1150).toFixed(1)}px) rotate(${sw.toFixed(2)}deg)`;
    const fl = io(span(t, E.answers[0] - 0.45, E.answers[0] + 0.15));
    tagTg.style.transform = `rotateY(${(fl * 180).toFixed(1)}deg)`;
    rows.forEach((li, i) => { const k = span(t, E.lights[i] - 0.05, E.lights[i] + 0.3); li.style.opacity = k.toFixed(3); li.style.transform = `translateX(${((1 - eout(k)) * -40).toFixed(1)}px)`;
      li.querySelector(".bb").style.transform = `scale(${back(k).toFixed(3)})`; });
    $("#n-ans").textContent = fmt(G.ANSWERS * eout(span(t, E.answers[0] + 0.15, E.answers[0] + 3.1)));
    const r = eout(span(t, E.right[0], E.right[0] + 1.3)) * G.RIGHT;
    $("#n-ring").setAttribute("stroke-dasharray", `${(503 * r / 100).toFixed(1)} 503`);
    $("#n-pc").textContent = Math.round(r) + "%";
  }

  /* ---------- the title ---------- */
  const tiL = all("#s-title .tl"), tiK = $(".ti-kick"), tiR = $(".ti-rule");
  function drawTitle(t){
    const u = t - E.hit;
    tiL.forEach((s, i) => { const k = back((u - 0.04 - i * 0.032) / 0.38); s.style.transform = `translateY(${((1 - k) * 125).toFixed(1)}%)`; });
    tiK.style.opacity = clamp(u / 0.3); tiK.style.letterSpacing = lerp(34, 14, eout(u / 0.6)).toFixed(1) + "px";
    tiR.style.transform = `scaleX(${eout((u - 0.5) / 0.4).toFixed(3)})`;
    $(".ti-wrap").style.transform = `scale(${(1 + 0.018 * Math.max(0, u)).toFixed(4)})`;
  }

  /* ---------- the hours ---------- */
  const strip = $("#tstrip"), panels = all("#tstrip .tp"), mbD = $("#mbD"), timeSc = $("#s-time .sc");
  const stripPos = (t) => { let p = 0; E.vig.forEach((v) => { p += io(span(t, v - 0.05, v + 0.5)); }); return p; };
  const lit0 = all(".sc-lit", panels[0]).map((g) => [g, +g.dataset.k]);
  function drawTime(t){
    const V = E.vig, VE = E.vigEnd, pos = stripPos(t);
    setT(strip, `translate(${(-pos * 1920).toFixed(1)} 0)`);
    panels.forEach((p, i) => show(p, i >= Math.floor(pos) - (pos % 1 ? 0 : 1) && i <= Math.ceil(pos) + (pos % 1 ? 0 : 1)));
    /* a motion blur while the strip slides (the frame's own move, a third of it) */
    const px = (stripPos(t + 1 / 60) - stripPos(t - 1 / 60)) * 30 * 1920 / TL.fps, bl = Math.min(42, Math.abs(px) * 0.3);
    if (bl > 0.6) { mbD.setAttribute("stdDeviation", `${bl.toFixed(1)} 0`); timeSc.style.filter = "url(#mblur)"; } else timeSc.style.filter = "";
    const p0 = panels[0], [h0, h1] = E.hours, [d0, d1] = E.days;
    if (pos < 1) {
      /* the school at night: 3,822 hours, the windows lighting up with them; then in through a lit window */
      const hk = eout(span(t, h0 + 0.1, h0 + 2.0));
      $(".tt-hn", p0).textContent = fmt(G.HOURS * hk);
      const lit = 0.16 + 0.84 * hk;
      lit0.forEach(([g, k]) => g.setAttribute("opacity", clamp((lit - k) / 0.05).toFixed(2)));
      const u = span(t, h1 - 0.35, d0 + 0.45), P = G.SCHOOL.push, out = $(".sx-out", p0), inn = $(".sx-in", p0);
      const sc = Math.exp(Math.log(34) * (0.55 * ein(u) + 0.45 * io(u))), ep = io(clamp(u * 1.3));
      $(".sx-glow", p0).setAttribute("opacity", (clamp((u - 0.5) / 0.18) * (1 - clamp((u - 0.8) / 0.2))).toFixed(3));
      const X = lerp(P.x, 960, ep), Y = lerp(P.y, 540, ep);
      show(out, u < 0.8); setT(out, u > 0 ? `translate(${(X - sc * P.x).toFixed(1)} ${(Y - sc * P.y).toFixed(1)}) scale(${sc.toFixed(4)})` : "");
      const ik = span(u, 0.7, 0.86); show(inn, ik > 0); inn.setAttribute("opacity", ik.toFixed(3));
      setT(inn, `translate(960 540) scale(${lerp(1.4, 1, eout(span(u, 0.5, 1))).toFixed(4)}) translate(-960 -540)`);
      /* inside: the days fill the screen, the cups pile up, the clock spins, and Timmy gets scared */
      all(".tt-cell", p0).forEach((c, i) => c.setAttribute("opacity", clamp((t - d0 - 0.2 - i * 0.0095) / 0.12).toFixed(2)));
      all(".tt-cup", p0).forEach((c, i) => { const k = span(t, d0 + 0.5 + i * 0.42, d0 + 0.62 + i * 0.42); c.setAttribute("opacity", k > 0 ? 1 : 0); setT(c, `translate(0 ${((1 - eout(k)) * -60).toFixed(1)})`); });
      const scd = t > d0 + 0.74 * (d1 - d0); show($(".tm-ok", p0), !scd); show($(".tm-sc", p0), scd);
      clockAt("tt-c0", p0, 23 * 60 + Math.max(0, Math.min(t, d1) - d0) * 60 * 60 * 7);
    }
    const p1 = panels[1];
    if (pos > 0 && pos < 2) {
      /* a movie a day for six years: the calendar's pages fly, the DVDs pile up, the popcorn hops */
      const u = span(t, V[0] + 0.3, VE[0] - 0.4), yr = Math.min(6, 1 + Math.floor(u * 5.999));
      $(".tt-year", p1).textContent = yr;
      const since = (u * 5.999) % 1 * (VE[0] - V[0] - 0.7) / 5.999, flip = yr < 6 || u < 1 ? clamp(1 - since / 0.2) : 0;
      const pg = $(".tt-page", p1); pg.setAttribute("opacity", flip > 0 && u > 0 ? 1 : 0); setT(pg, `translate(0 214) scale(1 ${(1 - flip).toFixed(3)}) translate(0 -214)`);
      all(".tt-dvd", p1).forEach((d, i) => { const k = clamp(u * 42 - i); d.setAttribute("opacity", k > 0 ? 1 : 0); setT(d, `translate(0 ${((1 - eout(k)) * -40).toFixed(1)})`); });
      all("[class^=tt-k]", p1).forEach((k, i) => { const ph = (t * 1.7 + i * 0.37) % 1; setT(k, `translate(${(Math.sin(i * 3 + t) * 6).toFixed(1)} ${(-Math.max(0, Math.sin(ph * Math.PI)) * 34).toFixed(1)})`); });
      const ms = $(".tt-msl", p1), mk = (t * 0.32) % 1; setT(ms, `translate(${lerp(+ms.dataset.x0, +ms.dataset.x1, mk).toFixed(1)} ${(336 - Math.sin(mk * Math.PI) * 30).toFixed(1)})`);
      setT($(".tt-flame", p1), `translate(460 880) scale(${(1 + 0.1 * Math.sin(t * 23)).toFixed(3)} ${(1 + 0.16 * Math.sin(t * 17)).toFixed(3)}) translate(-460 -880)`);
      $(".tt-flick", p1).setAttribute("opacity", (0.06 * (rnd(Math.floor(t * 12), 3) > 0.7 ? 1 : 0)).toFixed(2));
    }
    const p2 = panels[2];
    if (pos > 1 && pos < 3) {
      /* brushing for 157 years: the brush goes, the beard grows, the worn-out brushes pile up, the two minutes run */
      const u = span(t, V[1] + 0.2, VE[1] - 0.1);
      $(".tt-yr", p2).textContent = "Year " + Math.max(1, Math.round(1 + 156 * Math.pow(u, 1.4)));
      const bd = $(".tm-beard", p2); setT(bd, `translate(100 104) scale(${(0.04 + 0.96 * eout(u)).toFixed(3)} ${(0.02 + 0.98 * u).toFixed(3)}) translate(-100 -104)`);
      setT($(".tm-arm-r", p2), `rotate(${(Math.sin(t * 40) * 5).toFixed(2)} 144 111)`);
      setT($(".tt-brush", p2), `translate(${(Math.sin(t * 40) * 5).toFixed(2)} 0)`);
      $(".tt-foam", p2).setAttribute("opacity", (clamp(u * 6) * (1 - clamp((u - 0.35) * 3))).toFixed(2));
      all(".tt-old", p2).forEach((g, i) => g.setAttribute("opacity", i < Math.pow(u, 0.9) * 40 ? 1 : 0));
      const ph = ((t - V[1]) / 1.4) % 1;
      setT($(".tt-sand-t", p2), `translate(0 27) scale(1 ${(1 - ph).toFixed(3)}) translate(0 -27)`);
      setT($(".tt-sand-b", p2), `translate(0 52) scale(1 ${ph.toFixed(3)}) translate(0 -52)`);
      setT($(".tt-hg", p2), `translate(0 29) rotate(${(180 * io(span(ph, 0.86, 1))).toFixed(1)}) translate(0 -29)`);
    }
    const p3 = panels[3];
    if (pos > 2 && pos < 4) {
      /* walking: the world goes by in layers; to the Pole, back, and almost there again (2.94 times Birmingham to the Pole) */
      const u = span(t, V[2] - 0.4, VE[2] + 0.4), d = 1150 * u, TX = 701;
      all(".tt-par", p3).forEach((g) => setT(g, `translate(${(-d * +g.dataset.s).toFixed(1)} 0)`));
      setT($(".tt-walker", p3), `translate(0 ${(-Math.abs(Math.sin(t * 5.2)) * 10).toFixed(1)}) rotate(${(Math.sin(t * 5.2) * 3).toFixed(2)} ${TX} 880)`);
      all(".tt-step", p3).forEach((s) => s.setAttribute("opacity", +s.dataset.x - d < TX - 50 ? "1" : "0"));
      const legs = G.LEGS * eout(span(t, V[2] + 0.3, VE[2] - 0.1)), leg = Math.min(2, Math.floor(legs)), fr = legs - leg;
      const route = $("#ttRoute"), L = route.getTotalLength(), at = route.getPointAtLength(L * (leg % 2 ? 1 - fr : fr));
      setT($(".tt-dot", p3), `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`);
      $(".tt-leg", p3).textContent = ["there", "and back", "almost there again"][leg];
    }
    const p4 = panels[4];
    if (pos > 3 && pos < 5) {
      /* the sleigh: four loops from the Earth round the Moon */
      const u = span(t, V[3] + 0.25, VE[3] - 0.1), trips = u * 4;
      const O = G.ORBIT, cx = (O.ex + O.mx) / 2, cy = (O.ey + O.my) / 2, a = Math.hypot(O.mx - O.ex, O.my - O.ey) / 2 + 60, ang = Math.atan2(O.my - O.ey, O.mx - O.ex);
      const at = (q) => { const th = Math.PI + q * 2 * Math.PI, ex = a * Math.cos(th), ey = -O.b * Math.sin(th); return [cx + ex * Math.cos(ang) - ey * Math.sin(ang), cy + ex * Math.sin(ang) + ey * Math.cos(ang)]; };
      const [sx, sy] = at(trips), [nx, ny] = at(trips + 0.01), dir = Math.atan2(ny - sy, nx - sx) * 180 / Math.PI, left = nx < sx;
      setT($(".tt-sleigh", p4), `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${((left ? dir - 180 : dir) * 0.35).toFixed(1)})`);
      setT($(".tt-sl", p4), left ? "scale(-1 1)" : "");
      all(".tt-sp", p4).forEach((sp, i) => { const [px, py] = at(Math.max(0, trips - (i + 1) * 0.016)); setT(sp, `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(t * 200 + i * 30) % 360})`); sp.setAttribute("opacity", trips > (i + 1) * 0.016 ? (1 - i / 14).toFixed(2) : "0"); });
      $(".tt-x", p4).textContent = "×" + Math.min(4, Math.floor(trips) + 1);
    }
    const p5 = panels[5];
    if (pos > 4) {
      /* a third of it the day before the exam */
      const k = eout(span(t, cue("time", 6).t0 + 0.25, cue("time", 6).t0 + 1.2)), A = -Math.PI / 2, B = A + k * Math.PI * 2 / 3, R = 139;
      $(".tt-pie", p5).setAttribute("d", k <= 0.002 ? "" : `M${(300 + R * Math.cos(A)).toFixed(1)} ${(650 + R * Math.sin(A)).toFixed(1)} A${R} ${R} 0 0 1 ${(300 + R * Math.cos(B)).toFixed(1)} ${(650 + R * Math.sin(B)).toFixed(1)}`);
      $(".tt-third", p5).setAttribute("opacity", k.toFixed(2));
      clockAt("tt-c5", p5, 60 + Math.sin(t * 6) * 0.3);
    }
  }
  function clockAt(cls, root, minutes){
    const h = $("." + cls + "-h", root), m = $("." + cls + "-m", root), cx = h.dataset.cx, cy = h.dataset.cy;
    setT(m, `rotate(${((minutes % 60) * 6).toFixed(1)} ${cx} ${cy})`); setT(h, `rotate(${((minutes / 60) % 12 * 30).toFixed(1)} ${cx} ${cy})`);
  }

  /* ---------- the nukes ---------- */
  const nk = secs.nukes;
  function drawNukes(t){
    const q = (s) => $(s, nk), qa = (s) => all(s, nk);
    const dark = M.dark, alarm = M.alarm, hush = E.hush, c0 = E.countdown, b0 = E.blast, w0 = E.white;
    /* the light: on, then out, then the alarm; out again for the countdown */
    let dk = 0;
    if (t >= dark) dk = t < alarm ? (Math.sin((t - dark) * 60) > 0.2 && t - dark < 0.15 ? 0.4 : 0.86) : 0.38;
    if (t >= hush) dk = lerp(0.38, 0.96, eout(span(t, hush, hush + 0.3)));
    q(".nk-dark").setAttribute("opacity", dk.toFixed(3));
    const al = t >= alarm && t < hush ? 1 : 0, pulse = 0.5 + 0.5 * Math.sin((t - alarm) * Math.PI * 2 * 1.15);
    q(".nk-red").setAttribute("opacity", (al * (0.22 + 0.26 * pulse)).toFixed(3));
    q(".nk-red2").setAttribute("opacity", (al * (0.14 + 0.18 * pulse)).toFixed(3));
    q(".nk-dark2").setAttribute("opacity", (al && t < hush ? 0.16 : dk).toFixed(3));
    qa(".nk-beam").forEach((g, i) => { const x = g.dataset.x, y = g.dataset.y, a = (t - alarm) * 160 * (i ? -1 : 1) + (i ? 180 : 0);
      setT(g, `rotate(${(a % 360).toFixed(1)} ${x} ${y})`); g.firstElementChild.setAttribute("opacity", (al * (0.55 + 0.45 * pulse)).toFixed(3)); });
    qa(".nk-dome").forEach((d) => d.setAttribute("fill", al ? (pulse > 0.5 ? "#FF4040" : "#C0202A") : "#7A1A1A"));
    /* the screen: it boots on "Now. The nukes.", counts the streak, then the calendar fills with strikes */
    const boot = cue("nukes", 0).t0 - 0.25, scr = q(".nk-scr");
    scr.style.opacity = t < boot ? 0.35 : t >= hush ? 0 : 1;
    const bk = span(t, boot, boot + 0.3); show(q(".nk-boot"), t >= boot && bk < 1);
    setT(q(".nk-boot"), `translate(0 376) scale(1 ${(0.02 + 30 * ein(bk)).toFixed(3)}) translate(0 -376)`);
    const launched = t >= E.launch + 0.15;
    show(q(".nk-streak"), !launched); show(q(".nk-cal"), launched);
    if (!launched) {
      const n = Math.round(100 * span(t, E.streak[0], E.streak[1]));
      q(".nk-sn").textContent = String(n).padStart(3, "0");
      qa(".nk-tick").forEach((k, i) => k.setAttribute("opacity", n >= (i + 1) * 2 ? "1" : ".15"));
      q(".nk-x11").setAttribute("opacity", t > E.streak[1] + 0.1 ? (Math.sin((t - E.streak[1]) * 14) > -0.6 || t > E.streak[1] + 0.8 ? 1 : 0) : 0);
    } else {
      qa(".nk-strike").forEach((g, i) => { const k = t - E.strikes[i];
        g.setAttribute("opacity", k >= 0 ? 1 : 0); if (k < 0) return;
        const r = g.querySelector(".nk-ring"); r.setAttribute("r", (20 + 70 * eout(k / 0.5)).toFixed(1)); r.setAttribute("opacity", (1 - clamp(k / 0.5)).toFixed(2));
        const m = r.nextElementSibling, x = g.dataset.x, y = g.dataset.y; setT(m, `translate(${x} ${y}) scale(${back(k / 0.3, 2.6).toFixed(3)})`); });
      qa(".nk-row").forEach((r, i) => { const k = span(t, E.strikes[i] + 0.05, E.strikes[i] + 0.3); r.setAttribute("opacity", k.toFixed(2)); setT(r, `translate(${((1 - eout(k)) * 30).toFixed(1)} 0)`); });
      const rollOn = t >= E.perioEve[1];
      show(q(".nk-log"), !rollOn); show(q(".nk-roll"), rollOn);
      qa(".nk-rr").forEach((g, i) => { const k = t - E.roll[i]; g.setAttribute("opacity", k >= -0.12 ? 1 : 0);
        const st = g.querySelector(".nk-stamp"); st.setAttribute("opacity", k >= 0 ? 1 : 0); setT(st, `translate(${st.dataset.x} ${st.dataset.y}) scale(${k >= 0 ? (1 + 0.9 * (1 - eout(k / 0.16))).toFixed(3) : 1}) translate(${-st.dataset.x} ${-st.dataset.y})`); });
      const ev = span(t, E.perioEve[0], E.perioEve[1] + 0.2);
      q(".nk-eve").setAttribute("opacity", ev > 0 && ev < 1 ? (Math.sin((t - E.perioEve[0]) * 18) > -0.4 ? 1 : 0.15) : 0);
    }
    q(".nk-flash").setAttribute("opacity", t >= E.launch ? (0.85 * (1 - clamp((t - E.launch) / 0.35))).toFixed(3) : 0);
    /* the button: its guard flips up as the line ends, it goes down on the launch */
    const gk = io(span(t, E.launch - 1.4, E.launch - 0.95));
    setT(q(".nk-guard"), `translate(-84 -36) rotate(${(-gk * 118).toFixed(1)}) translate(84 36)`);
    const pr = t >= E.launch && t < E.launch + 0.3 ? 1 : 0;
    setT(q(".nk-btn"), `translate(0 ${pr * 12})`);
    q(".nk-bglow").setAttribute("opacity", (t >= E.launch - 1 ? (t < E.launch ? 0.4 + 0.3 * Math.sin(t * 20) : Math.max(0.25, 1 - (t - E.launch))) : 0).toFixed(3));
    /* the countdown: the trefoil turns faster and faster, 3, 2, 1 on the beeps */
    const inC = t >= c0 - 0.15 && t < b0;
    show(q(".nk-count"), inC);
    if (inC) {
      const u = t - c0;
      setT(q(".nk-tre"), `rotate(${(20 * u + 34 * u * u).toFixed(1)} 960 500)`);
      q(".nk-cring").setAttribute("stroke-dashoffset", (2513 * clamp(u / 3)).toFixed(1));
      const i = Math.max(0, Math.min(2, Math.floor(u))), bu = u - i, d = q(".nk-digit");
      d.textContent = String(3 - i); setT(d, `translate(960 500) scale(${(1 + 0.7 * (1 - eout(bu / 0.25))).toFixed(3)}) translate(-960 -500)`);
      d.setAttribute("opacity", u < 0 ? 0 : clamp(bu / 0.06).toFixed(2));
      const pu = q(".nk-pulse"); pu.setAttribute("r", (200 + 360 * eout(bu / 0.7)).toFixed(1)); pu.setAttribute("opacity", u < 0 ? 0 : (1 - clamp(bu / 0.7)).toFixed(2));
      q(".nk-cglow").setAttribute("opacity", (0.5 + 0.5 * Math.exp(-bu * 4)).toFixed(2));
      q(".nk-hazp").setAttribute("patternTransform", `translate(${((u * 90) % 72).toFixed(1)} 0) rotate(45)`);
      qa(".nk-tk").forEach((k, j) => k.setAttribute("stroke", j < Math.round(60 * clamp(u / 3)) ? "#FF3B3B" : "#3A1010"));
      const left = Math.max(0, 3 - u); q(".nk-tm").textContent = "00:0" + Math.floor(left) + "." + String(Math.floor((left % 1) * 100)).padStart(2, "0");
      q(".nk-arm").setAttribute("opacity", Math.sin(u * 14) > -0.3 ? 1 : 0.2);
    }
    /* the blast */
    const inB = t >= b0 && t < w0 + 0.6;
    show(q(".nk-blast"), inB);
    if (inB) blastDraw(t - b0, q(".nk-blast"), { clamp, lerp, eout, ein, io, span, rnd, setT, frame: Math.round(t * TL.fps) });
    /* the shake: on each beep, then the blast's, dying away */
    let sh = 0; E.beeps.forEach((b) => { if (t >= b) sh = Math.max(sh, 7 * Math.exp(-(t - b) * 9)); });
    if (t >= b0) sh = Math.max(sh, 30 * Math.exp(-(t - b0) * 1.5));
    setT(q(".nk-shake"), sh > 0.3 ? `translate(${((rnd(Math.floor(t * 30), 1) - 0.5) * 2 * sh).toFixed(1)} ${((rnd(Math.floor(t * 30), 2) - 0.5) * 2 * sh).toFixed(1)})` : "");
    /* the white, then the snow on the three who never launched, and the longest run */
    q(".nk-white").setAttribute("opacity", (t < w0 ? 0 : t < w0 + 0.45 ? eout((t - w0) / 0.45) : 1 - io((t - w0 - 0.45) / 0.7)).toFixed(3));
    const inA = t >= w0 + 0.45; show(q(".nk-after"), inA);
    if (inA) {
      const r0 = E.run[0], gone = io(span(t, r0 - 0.5, r0 - 0.1));
      qa(".nk-uc").forEach((g, i) => { const k = span(t, E.unlocks[i] - 0.05, E.unlocks[i] + 0.4), cx = g.dataset.cx, cy = g.dataset.cy;
        g.setAttribute("opacity", (clamp(k * 4) * (1 - gone)).toFixed(2));
        setT(g, `translate(0 ${(-gone * 140).toFixed(1)}) translate(${cx} ${cy}) scale(${(0.6 + 0.4 * back(k)).toFixed(3)}) rotate(${((1 - eout(k)) * (i - 1) * 14).toFixed(1)}) translate(${-cx} ${-cy})`); });
      const hk = span(t, w0 + 0.75, w0 + 1.2), hd = q(".nk-ahd"); hd.setAttribute("opacity", (hk * (1 - gone)).toFixed(2)); setT(hd, `translate(0 ${((1 - eout(hk)) * -40 - gone * 140).toFixed(1)})`);
      const rk = span(t, r0 - 0.25, r0 + 0.2), run = q(".nk-run"); run.setAttribute("opacity", rk.toFixed(2)); setT(run, `translate(0 ${((1 - eout(rk)) * 60).toFixed(1)})`);
      const step = Math.pow(span(t, r0, E.run[1] - 0.3), 1.25), n = Math.round(G.RUN * step);
      q(".nk-rn").textContent = n; q(".nk-rbar").setAttribute("width", (1308 * n / G.RUN).toFixed(1));
      setT(q(".nk-flame"), `translate(${(306 + Math.max(42, 1308 * n / G.RUN) - 14).toFixed(1)} 712) scale(${(1 + 0.12 * Math.sin(t * 22)).toFixed(3)} ${(1 + 0.18 * Math.sin(t * 17)).toFixed(3)})`);
    }
  }
  /* ---------- the hall of fame ---------- */
  const hl = secs.hall;
  function drawHall(t){
    const q = (s) => $(s, hl), qa = (s) => all(s, hl);
    const shrink = io(span(t, E.hits[0] - 0.55, E.hits[0] - 0.05));
    setT(q(".hl-stage"), `translate(960 830) scale(${(1 - 0.38 * shrink).toFixed(4)}) translate(-960 -830)`);
    qa(".hl-pod").forEach((g, i) => { const k = span(t, E.podium[i] - 0.3, E.podium[i] + 0.25);
      g.setAttribute("opacity", k > 0 ? 1 : 0); setT(g, `translate(0 ${((1 - back(k, 1.4)) * -900).toFixed(1)})`); });
    qa(".hl-spot").forEach((s, i) => s.setAttribute("opacity", (clamp((t - E.podium[i] + 0.1) / 0.2) * (0.85 + 0.15 * Math.sin(t * 2 + i))).toFixed(2)));
    qa(".hl-tag").forEach((g, i) => { const k = t - E.podium[i] - 0.15, a = k < 0 ? 0 : Math.exp(-k * 3) * Math.sin(k * 9) * 12;
      const x = PODIUM_X[i], y = G.PODIUM[i].top - 46; setT(g, `rotate(${a.toFixed(2)} ${x} ${y})`); g.setAttribute("opacity", k > -0.15 ? 1 : 0);
      const xp = g.querySelector(".hl-xp"); xp.textContent = fmt(+xp.dataset.xp * eout(span(t, E.podium[i], E.podium[i] + 1.1))) + " XP"; });
    qa(".hl-hit").forEach((g, i) => { const k = span(t, E.hits[i] - 0.1, E.hits[i] + 0.35), x = 140 + i * 420 + 195, y = 280;
      g.setAttribute("opacity", clamp(k * 3).toFixed(2)); setT(g, `translate(${x} ${y}) scale(${(0.5 + 0.5 * back(k)).toFixed(3)}) translate(${-x} ${-y})`);
      g.querySelector(".hl-hn").textContent = fmt(+g.dataset.n * eout(span(t, E.hits[i], E.hits[i] + 0.9))); });
    const c0 = E.podium[0];
    qa(".hl-cf").forEach((c, i) => { const k = t - c0 - rnd(i, 1) * 0.3; if (k < 0 || k > 4) { c.setAttribute("opacity", 0); return; }
      const x = 960 + (rnd(i, 2) - 0.5) * 1700 + Math.sin(k * 2 + i) * 40, y = -40 + k * (260 + rnd(i, 3) * 200);
      c.setAttribute("opacity", 1); setT(c, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(k * 300 * (rnd(i, 4) - 0.5)).toFixed(0)})`); });
  }
  const PODIUM_X = G.PODIUM.map((p) => p.x);

  /* ---------- the gift tag that names each section ---------- */
  const gt = $("#gtag"), gtB = $("#gtag b"), gtK = $("#gtag .k");
  const TAGS = [[E.moves[0].t1 - 0.15, "Part 1", "The hours"], [E.moves[1].t1 - 0.1, "Part 2", "The nukes"], [E.moves[2].t1 - 0.15, "Part 3", "The hall of fame"]];
  function drawTag(t){
    const g = TAGS.filter(([a]) => t >= a && t < a + 2.9)[0];
    show(gt, !!g); if (!g) return;
    const k = t - g[0];
    if (gtB.textContent !== g[2]) { gtB.textContent = g[2]; gtK.textContent = g[1]; }
    const sw = -38 * Math.exp(-k * 2.6) * Math.cos(k * 6.5), y = (1 - eout(k / 0.35)) * -420 + ein(span(k, 2.3, 2.9)) * -460;
    gt.style.transform = `translateY(${y.toFixed(1)}px) rotate(${sw.toFixed(2)}deg)`;
  }

  /* ---------- every frame ---------- */
  window.draw = function(t){
    const v = shot(t), fi = Math.min(TL.mouth.length - 1, Math.max(0, Math.round(t * TL.fps))), m = TL.mouth[fi];
    /* the room, through the camera, unless a scene's glass covers the whole frame */
    let covered = !!v.full;
    if (v.c) {
      setT(cam, `translate(${(v.c[3] - v.c[0] * v.c[1]).toFixed(2)} ${(v.c[4] - v.c[0] * v.c[2]).toFixed(2)}) scale(${v.c[0].toFixed(5)})`);
      v.doors.forEach(([id]) => { const O = DOOR[id], [X, Y] = scr(v.c, O.x, O.y), R = v.c[0] * O.r * O.k;
        if (Math.hypot(Math.max(X, W - X), Math.max(Y, H - Y)) <= R) covered = true; });
    }
    show(roomEl, !covered);
    if (!covered) drawRoom(t);
    /* the scenes: full, or each through its door */
    let gl = "";
    Object.keys(secs).forEach((id) => {
      const el = secs[id], sc = el.firstElementChild, d = v.doors.filter((x) => x[0] === id)[0];
      const on = v.full === id || !!d; show(el, on); if (!on) return;
      el.classList.toggle("door", v.full !== id);
      if (v.full === id) { Object.assign(el.style, { left: "0px", top: "0px", width: W + "px", height: H + "px", borderRadius: "0" }); el.style.opacity = 1; sc.style.transform = "none"; }
      else {
        const O = DOOR[id], [X, Y] = scr(v.c, O.x, O.y), R = v.c[0] * O.r * O.k, k = R / DIAG;
        /* the door is a round window (a rounded box that hides what overflows it: Chromium dropped a clip-path's circle on
           some tiles of a scaled scene), and the scene sits in it scaled so the frame's half-diagonal is its radius */
        Object.assign(el.style, { left: (X - R).toFixed(2) + "px", top: (Y - R).toFixed(2) + "px", width: (2 * R).toFixed(2) + "px", height: (2 * R).toFixed(2) + "px", borderRadius: "50%" });
        el.style.opacity = d[1].toFixed(3);
        sc.style.transform = `translate(${(R - 960 * k).toFixed(2)}px, ${(R - 540 * k).toFixed(2)}px) scale(${k.toFixed(5)})`;
        /* the glass over it: a shade at the rim and the highlight, gone once it is big */
        const op = d[1] * (1 - clamp((R - 260) / 520));
        if (op > 0.01 && id !== "title") gl += `<g opacity="${op.toFixed(3)}"><circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${R.toFixed(1)}" fill="url(#glShade)"/>` +
          `<path d="M${(X - R * .66).toFixed(1)} ${(Y - R * .22).toFixed(1)} A${(R * .72).toFixed(1)} ${(R * .72).toFixed(1)} 0 0 1 ${(X - R * .14).toFixed(1)} ${(Y - R * .72).toFixed(1)}" stroke="#fff" stroke-width="${Math.max(2, R * .13).toFixed(1)}" stroke-linecap="round" fill="none" opacity=".7"/>` +
          `<circle cx="${(X - R * .58).toFixed(1)}" cy="${(Y + R * .06).toFixed(1)}" r="${(R * .07).toFixed(1)}" fill="#fff" opacity=".75"/></g>`;
        if (op > 0.01 && id === "title") gl += `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${R.toFixed(1)}" fill="none" stroke="#FFE39A" stroke-width="${Math.max(2, R * .1).toFixed(1)}" opacity="${(op * .8).toFixed(3)}"/>`;
      }
      ({ title: drawTitle, time: drawTime, nukes: drawNukes, hall: drawHall })[id](t);
    });
    glass.innerHTML = gl;
    drawHubs(t); drawTag(t);
    /* Timmy everywhere: his mouth from his voice, and his blinks */
    const open = m < 0.09 ? 0 : 0.18 + 0.82 * m, wob = Math.sin(t * 23.7) * 0.6 + Math.sin(t * 9.1) * 0.4, mh = mouthAt(open, wob, INK);
    mouths.forEach((g) => { if (g.isConnected && g.getBoundingClientRect().width) g.innerHTML = mh; });
    const shut = blinks.some((b) => t >= b && t < b + 0.11);
    eyes.forEach((e) => { e.style.transform = shut ? "scaleY(0.12)" : "none"; });
    /* the caption: the line being spoken, from just before its first word until the next line (or a beat after) */
    let cq = null; TL.cues.forEach((c, i) => { const nx = TL.cues[i + 1], until = Math.min(c.t1 + 0.45, nx ? nx.t0 - 0.08 : c.t1 + 0.45); if (t >= c.t0 - 0.08 && t < until) cq = c; });
    const cap = $("#cap"), sp = cap.firstElementChild, ca = cq && t < E.endCard ? clamp((t - (cq.t0 - 0.08)) / 0.15) : 0;
    cap.style.opacity = ca; cap.style.transform = `translateY(${((1 - eout(ca)) * 14).toFixed(1)}px)`;
    if (cq && sp.textContent !== cq.shown) sp.textContent = cq.shown;
    /* the end card over the dimmed room, with snow in front */
    const ek = t - E.endCard, ec = $("#endc"); show(ec, ek > -0.1);
    all("#endc .tl").forEach((s, i) => { const k = back((ek - i * 0.035) / 0.45); s.style.transform = `translateY(${((1 - k) * 125).toFixed(1)}%)`; });
    const pk = eout((ek - 0.6) / 0.4); $("#endc p").style.opacity = pk; $("#endc p").style.transform = `translateY(${((1 - pk) * 20).toFixed(1)}px)`;
    const fs = $("#fsnow"); show(fs, t > E.dim - 0.5); fs.style.opacity = clamp((t - E.dim + 0.5) / 1.2);
    /* a flash on the title's hit, and in and out of black */
    $("#flash").style.opacity = t >= E.hit ? (0.85 * (1 - clamp((t - E.hit) / 0.22))).toFixed(3) : 0;
    $("#black").style.opacity = Math.max(1 - clamp(t / 0.7), io((t - (TL.dur - 1.5)) / 1.3)).toFixed(3);
    /* every CSS clock in the page to this frame */
    document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t * 1000; });
  };
}

async function shoot(frames, dir, workers){
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(out, "compose.html");
  fs.writeFileSync(file, html);
  const G = { mouth: mouth.toString(), blastDraw: blastDraw.toString(), INK, STAR, SCHOOL, SEC: SEC_ORN, HUBS: HUB_ORN.map((o) => o.hub), ORBIT, PODIUM,
    ANSWERS: FACTS.answers, RIGHT: Math.round(FACTS.correct / FACTS.answers * 100), HOURS: Math.round(FACTS.minutes / 60), RUN: N.run.n,
    LEGS: FACTS.comparisons.walkMiles / FACTS.comparisons.birminghamToPoleMiles };
  /* a browser for each worker: pages in one browser share its compositor, and take turns */
  let next = 0, done = 0;
  await Promise.all(Array.from({ length: workers }, async () => {
    const browser = await pw.chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    page.on("pageerror", (e) => { console.error("page error:", e.message); process.exitCode = 1; });
    await page.goto(pathToFileURL(file).href);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(`(${pageSetup.toString()})(${JSON.stringify(TL)}, ${JSON.stringify(G)})`);
    while (next < frames.length) {
      const f = frames[next++];
      await page.evaluate((t) => window.draw(t), f.t);
      await page.screenshot({ path: path.join(dir, f.name), type: "jpeg", quality: 93 });
      if (++done % 150 === 0) console.error(`  ${done} / ${frames.length} frames`);
    }
    await browser.close();
  }));
}

async function main(){
  const at = arg("--at") || arg("--sheet"), from = +(arg("--from") || 0), to = +(arg("--to") || TL.dur);
  if (at) {
    const ts = at.split(",").map(Number), frames = ts.map((t) => ({ t, name: "t" + t.toFixed(2).replace(".", "_") + ".jpg" }));
    const dir = path.join(out, "stills");
    await shoot(frames, dir, 1);
    console.error(`${frames.length} stills -> ${dir}`);
    if (arg("--sheet")) await sheet(frames.map((f) => path.join(dir, f.name)), ts);
    return;
  }
  const frames = Array.from({ length: Math.ceil(TL.dur * TL.fps) }, (_, i) => ({ t: i / TL.fps, name: "f" + String(i).padStart(5, "0") + ".jpg" })).filter((f) => f.t >= from && f.t < to);
  await shoot(frames, path.join(out, "frames"), Math.max(1, Math.min(6, os.cpus().length)));
  console.error(`${frames.length} frames -> ${path.join(out, "frames")}`);
}
/* a contact sheet of stills, two across, each with its time */
async function sheet(files, ts){
  const cells = files.map((f, i) => `<figure><img src="${pathToFileURL(f).href}"><figcaption>${ts[i].toFixed(1)} s</figcaption></figure>`).join("");
  const rows = Math.ceil(files.length / 2), h = rows * 560 + 20;
  const file = path.join(out, "sheet.html");
  fs.writeFileSync(file, `<!doctype html><style>body{margin:0;background:#1b1330;display:grid;grid-template-columns:repeat(2,960px);gap:16px;padding:16px;width:1952px;font:700 22px sans-serif;color:#fff}
figure{margin:0;position:relative}img{width:960px;height:540px;display:block;border-radius:10px}figcaption{position:absolute;left:12px;top:10px;background:rgba(0,0,0,.6);padding:4px 12px;border-radius:14px}</style>${cells}`);
  const browser = await pw.chromium.launch(), page = await browser.newPage({ viewport: { width: 1952, height: h }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(file).href); await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(out, "sheet.jpg"), type: "jpeg", quality: 88, fullPage: true });
  await browser.close();
  console.error("sheet -> " + path.join(out, "sheet.jpg"));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
