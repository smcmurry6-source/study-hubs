/* The INBDE Hub trailer's picture (../compose.mjs draws it frame by frame; page.js is what runs in the page).

   What is on screen when (script.md's shots):
   - party, asleep: the studio at midnight on New Year's Eve, from the clock outward; then the morning after, eleven hours later
     (party.mjs). Timmy is asleep in his chair, a horn in his mouth; he wakes, sees the year, loses the hat, gets back to it.
   - title: the hub's own blue, over a wall of real questions from the bank.
   - page: he holds up one question; it turns over, and its back is the blueprint of how it was made.
   - balance, topics, sources, writing, checks: five sheets of that blueprint, the camera moving from one to the next. Everything on them
     is counted from the bank (story.mjs), and the build stops if a number Timmy says is no longer true.
   - answer, cases, hub: the recorded pages (shots.mjs). "checks" ends on the question drawn exactly where the page has it, so the
     drawing turns into the page.
   - harbor, game, back: Timmy at his computer (computer.mjs), playing Crown Harbor. The camera goes into its screen, the game's own
     frames (game/takes.js, cut by game.py) fill the picture, and it comes back out to him.
   - close: the studio; the party cannon goes off late; the end card. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath, pathToFileURL } from "node:url";
import { mouth, FACE, STYLE } from "../studio.mjs";
import { party, bowed, horn, PARTY } from "./party.mjs";
import { back, front, SCREEN } from "./computer.mjs";
import { story, check, BACK } from "./story.mjs";
import { page } from "./page.js";

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, "../../..");
const font = pathToFileURL(path.join(root, "assets/fonts/nunito-sans-normal.woff2")).href;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

export const PIP = { x: 122, y: 962, r: 76 };                  // his booth cam
export const SCR = { x: 208, y: 34, w: 1504, h: 846 };         // the recorded page on the frame
/* the three parts of the exam, and the knowledge under them, in the colors the hub gives them (lighter, for a dark ground) */
const GROUP = { fnd: "#8CC6FF", dtp: "#FFB36B", ohm: "#63DDCB", pp: "#FF9DC6" };
/* a unit's name, short, in the map's order */
const SHORT = { anat: "Head and neck anatomy", physio: "Physiology", micro: "Microbiology", gpath: "General pathology", medcx: "Medically complex patients", rad: "Radiology", opath: "Oral pathology", pharm: "Pharmacology", perio: "Periodontics", endo: "Endodontics", anes: "Anesthesia and pain control",
  oper: "Operative dentistry", pros: "Prosthodontics", ortho: "Orthodontics and TMD", peds: "Pediatric dentistry", oms: "Oral surgery", infect: "Infection control", prof: "Ethics and behavior", pubh: "Research and public health" };
/* where a source is from, by its color on the wall */
const FROM = [["PubMed", "#6FA8DC", /ncbi\.nlm\.nih\.gov$/], ["MedlinePlus", "#63C7B2", /medlineplus/], ["DailyMed", "#F2B35E", /dailymed/], ["ADA", "#E98BAF", /(^|\.)ada\.org$/], ["CDC", "#A68BE0", /cdc\.gov$/], ["FDA", "#E5806A", /fda\.gov$/]];

const INK = "#3B2E3A", BP = "#16406E", BPD = "#0F2E52", GOLD = "#FFD95A";
const css = `
@font-face { font-family: "Nunito Sans"; src: url("${font}") format("woff2"); font-weight: 200 1000; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1920px; height: 1080px; overflow: hidden; background: #000; font-family: "Nunito Sans", sans-serif; color: #fff; }
.sp-tint { fill: ${STYLE.RED}; } .sp-tint-line { stroke: ${STYLE.RED}; }
.full { position: absolute; inset: 0; overflow: hidden; }
.abs { position: absolute; }
/* ---- the blueprint ---- */
.bp { background-color: ${BP}; background-image: linear-gradient(rgba(255,255,255,.11) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.11) 2px, transparent 2px), linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
  background-size: 200px 200px, 200px 200px, 40px 40px, 40px 40px; }
#bpshade { background: radial-gradient(ellipse at 50% 44%, rgba(15,46,82,0) 40%, rgba(9,30,56,.62) 100%); }
#sheets { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
.sheet { position: absolute; width: 1920px; height: 1080px; }
.hd { position: absolute; left: 90px; top: 44px; height: 76px; display: flex; align-items: center; gap: 22px; font-size: 54px; font-weight: 900; letter-spacing: -.5px; }
.hd b { width: 70px; height: 70px; border-radius: 50%; border: 5px solid #fff; display: grid; place-items: center; font-size: 40px; font-weight: 1000; }
.src { position: absolute; right: 90px; top: 850px; font-size: 23px; font-weight: 700; color: rgba(255,255,255,.78); }
/* balance */
.bl { position: absolute; left: 90px; width: 340px; font-size: 38px; font-weight: 900; line-height: 1.12; }
.bl small { display: block; font-size: 25px; font-weight: 700; color: rgba(255,255,255,.78); margin-top: 6px; }
.bar { position: absolute; left: 460px; width: 1370px; height: 130px; }
.bar i { position: absolute; top: 0; height: 130px; border-radius: 14px; display: grid; place-items: center; font-style: normal; font-size: 50px; font-weight: 1000; color: #15304f; }
.part { position: absolute; top: 168px; text-align: center; font-size: 27px; font-weight: 900; line-height: 1.12; }
.guide { position: absolute; top: 236px; width: 0; border-left: 5px dashed #fff; }
/* topics */
#count { position: absolute; right: 90px; top: 38px; text-align: right; font-weight: 1000; font-size: 70px; line-height: 1.1; letter-spacing: -1px; font-variant-numeric: tabular-nums; }
#count small { font-size: 34px; font-weight: 800; letter-spacing: 0; margin-left: 14px; }
.doc { position: absolute; left: 90px; width: 350px; height: 196px; background: #fff; color: ${INK}; border-radius: 12px; padding: 24px 24px 20px 42px; font-size: 29px; font-weight: 900; line-height: 1.16; box-shadow: 0 10px 0 rgba(6,22,42,.45); }
.doc::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 16px; border-radius: 12px 0 0 12px; background: var(--c); }
.doc small { position: absolute; left: 42px; bottom: 20px; font-size: 24px; font-weight: 800; color: #6b5b69; }
.note { position: absolute; background: #fff; color: ${INK}; border-radius: 20px; box-shadow: 0 12px 0 rgba(6,22,42,.45); }
.note .k { font-size: 26px; font-weight: 900; color: #0a5c58; display: flex; align-items: center; gap: 12px; }
.note .k::before { content: ""; width: 16px; height: 16px; border-radius: 50%; background: #0f7f7a; }
.note p { font-weight: 800; }
.tag { position: absolute; font-size: 27px; font-weight: 900; color: rgba(255,255,255,.85); }
/* sources */
#panel { left: 480px; top: 222px; width: 960px; height: 480px; border-radius: 36px; background: ${BPD}; border: 6px solid #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; }
#panel .n { font-size: 210px; font-weight: 1000; letter-spacing: -6px; line-height: 1; font-variant-numeric: tabular-nums; }
#panel .w { font-size: 50px; font-weight: 900; margin-top: 2px; }
#panel ul { list-style: none; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px 34px; margin-top: 34px; width: 760px; font-size: 33px; font-weight: 800; }
#panel li { display: flex; align-items: center; gap: 12px; } #panel li::before { content: ""; width: 24px; height: 24px; border-radius: 7px; background: var(--c); }
/* the question, as the hub's own card (widget/hub.css), at the page's own size: 836 px wide */
.qc { position: absolute; left: 0; top: 0; width: 836px; padding: 20px; border-radius: 16px; background: #f6f4f7; border-top: 4px solid #107f79; color: ${INK}; transform-origin: 0 0; }
.qc .h { height: 26px; display: flex; align-items: center; gap: 11px; font-size: 13px; font-weight: 800; white-space: nowrap; }
.qc .h .u { height: 26px; border-radius: 13px; background: #d6f1ec; color: #0a5c58; padding: 0 11px; display: flex; align-items: center; gap: 7px; font-weight: 800; }
.qc .h .u::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #107f79; }
.qc .s { margin-top: 14px; min-height: 52.2px; font-size: 18px; line-height: 26.1px; font-weight: 700; }
.qc .c { margin-top: 16px; display: grid; gap: 8px; }
.qc .c div { min-height: 52px; border: 1px solid #e8e1e8; border-radius: 14px; background: #fff; padding: 0 16px; display: flex; align-items: center; font-size: 16px; line-height: 1.35; font-weight: 400; }
.hid { color: transparent; }
.sh { box-shadow: 0 9px 0 rgba(6,22,42,.45); }
.tall { width: 554px; border-radius: 20px; padding: 22px 22px 24px; }
.tall .s { font-size: 25px; line-height: 32px; margin-top: 0; } .old .s { min-height: 128px; } .tall .c { gap: 10px; }
.tall .c div { min-height: 74px; font-size: 21.5px; line-height: 1.24; font-weight: 600; padding: 8px 18px; }
/* writing: a draft, bigger */
.big { width: 970px; border-radius: 20px; padding: 24px 28px 28px; border-top-width: 5px; }
.big .h { height: 34px; font-size: 21px; gap: 14px; } .big .h .u { height: 36px; border-radius: 18px; padding: 0 16px; }
.big .s { margin-top: 16px; font-size: 31px; line-height: 40px; min-height: 120px; } .big .c { gap: 11px; } .big .c div { min-height: 72px; font-size: 26px; padding: 0 24px; }
#ai { left: 90px; top: 772px; height: 92px; border-radius: 46px; padding: 0 40px 0 30px; display: flex; align-items: center; gap: 18px; background: #fff; color: ${INK}; font-size: 42px; font-weight: 1000; }
.fmt { width: 348px; height: 238px; border-radius: 20px; border: 4px solid rgba(255,255,255,.9); background: rgba(10,34,62,.55); text-align: center; }
.fmt svg { display: block; margin: 26px auto 14px; } .fmt b { font-size: 30px; font-weight: 900; }
.fold { width: 348px; height: 270px; }
.fold .b { position: absolute; left: 0; top: 0; width: 200px; height: 60px; border-radius: 16px 22px 0 0; background: #B7C6D8; } .fold .f { position: absolute; left: 0; right: 0; top: 34px; bottom: 0; border-radius: 6px 20px 20px 20px; background: #D3DEEA; color: ${INK}; font-size: 33px; font-weight: 900; line-height: 1.14; padding: 34px 26px; }
.stamp { position: absolute; border: 8px solid var(--c); color: var(--c); border-radius: 16px; font-weight: 1000; letter-spacing: 1px; white-space: nowrap; text-transform: uppercase; background: rgba(255,255,255,.94); }
/* checks */
.lens { left: 1130px; width: 700px; height: 190px; border-radius: 24px; background: rgba(10,34,62,.6); border: 4px solid rgba(255,255,255,.35); display: flex; align-items: center; gap: 30px; padding: 0 34px; font-size: 42px; font-weight: 900; line-height: 1.14; text-wrap: balance; }
.lens svg { flex: none; }
.vn { position: absolute; font-size: 30px; font-weight: 900; }
#quote { left: 90px; top: 768px; width: 1740px; height: 100px; text-align: center; font-size: 42px; font-weight: 900; line-height: 1.15; }
#quote small { display: block; font-size: 25px; font-weight: 700; color: rgba(255,255,255,.78); margin-top: 6px; }
/* ---- the recorded pages ---- */
.scr { position: absolute; left: ${SCR.x}px; top: ${SCR.y}px; width: ${SCR.w}px; height: ${SCR.h}px; border-radius: 24px; overflow: hidden; background: #fff; box-shadow: 0 0 0 6px #0A2340, 0 20px 0 6px rgba(6,20,38,.5); }
.scr img { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; transform-origin: 0 0; }
#room { background: #120B1C; } #room svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; } #rb, #rf { transform-origin: 0 0; } #screen { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; overflow: hidden; background: #120B1C; }
#screen img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 30% 0; } #glare { position: absolute; inset: 0; background: linear-gradient(112deg, rgba(255,255,255,.26) 0 20%, rgba(255,255,255,0) 20.3% 27%, rgba(255,255,255,.14) 27.3% 33%, rgba(255,255,255,0) 33.3%); } #room #pointer { width: 66px; height: 80px; transform-origin: 6px 4px; } #ring { position: absolute; left: -60px; top: -60px; width: 120px; height: 120px; border-radius: 50%; border: 9px solid #FFF6D8; }
#later { left: 0; right: 0; top: 900px; text-align: center; font-size: 76px; font-weight: 1000; color: #fff; letter-spacing: -.01em; text-shadow: 0 5px 0 rgba(20,10,34,.85), 0 0 40px rgba(20,10,34,.7); }
#credit { right: 208px; top: 902px; font-size: 20px; font-weight: 600; color: rgba(255,255,255,.72); }
#paper { left: 0; top: 0; width: 820px; height: 330px; border-radius: 20px; background: #fff; color: ${INK}; box-shadow: 0 0 0 5px ${INK}, 0 22px 50px 6px rgba(20,10,30,.45); padding: 34px 42px; transform-origin: 0 100%; }
#paper .o { font-size: 27px; font-weight: 800; color: #0a5c58; } #paper .t { font-size: 46px; font-weight: 1000; letter-spacing: -.5px; margin-top: 4px; } #paper .k { font-size: 24px; font-weight: 700; color: #6b5b69; margin-top: 20px; } #paper .p { font-size: 34px; font-weight: 700; line-height: 1.34; margin-top: 2px; text-wrap: balance; }
#paper mark { background: linear-gradient(#FFE58A, #FFE58A) 0 0 / var(--m, 0%) 100% no-repeat; color: inherit; padding: 3px 4px; }
/* ---- the studio ---- */
#studio { background: ${STYLE.WALL}; } #studio svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; } #cam { transform-origin: 0 0; }
#vig { background: radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(14,6,28,.55) 100%); }
#pipring { left: ${PIP.x - PIP.r - 8}px; top: ${PIP.y - PIP.r - 8}px; width: ${PIP.r * 2 + 16}px; height: ${PIP.r * 2 + 16}px; border-radius: 50%; border: 8px solid #fff; box-shadow: 0 0 0 5px #0A2340; }
#turn { perspective: 2600px; } #flip { position: absolute; left: 960px; top: 430px; width: 0; height: 0; transform-style: preserve-3d; }
#front, #back { position: absolute; left: -627px; top: -288px; width: 1254px; height: 577px; backface-visibility: hidden; }
#back { transform: rotateY(180deg); border-radius: 24px; overflow: hidden; background-position: center; }
#front .qc { transform: scale(1.5); }
/* ---- captions: a bar only as big as the line ---- */
.cap { position: absolute; background: rgba(10,26,48,.95); color: #fff; font-size: 40px; font-weight: 800; line-height: 1.2; display: flex; align-items: center; min-height: 104px; text-wrap: balance; }
#capf { left: ${PIP.x}px; top: ${PIP.y}px; max-width: 1560px; padding: 20px 46px 22px ${PIP.r + 40}px; border-radius: 0 40px 40px 0; }
#caps { left: 960px; top: 972px; max-width: 1500px; width: max-content; padding: 16px 46px 18px; min-height: 84px; border-radius: 42px; }
/* ---- the title and the end ---- */
.card { background: #1A5488; }
.wall { position: absolute; left: 960px; top: 540px; width: 0; height: 0; transform-style: preserve-3d; }
.wall div { position: absolute; width: 470px; height: 236px; border-radius: 20px; background: rgba(255,255,255,.1); color: rgba(255,255,255,.34); font-size: 25px; line-height: 1.34; font-weight: 800; padding: 24px 28px; overflow: hidden; }
.cs { background: radial-gradient(ellipse at 50% 48%, rgba(20,72,120,.94) 22%, rgba(20,72,120,.5) 62%, rgba(10,40,72,.82) 100%); }
.cw { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.cw h1 { font-weight: 1000; letter-spacing: -6px; line-height: 1.06; white-space: nowrap; overflow: hidden; padding: 0 24px 16px; } .cw h1 span { display: inline-block; }
#title h1 { font-size: 262px; } #title .ul { width: 1180px; height: 20px; border-radius: 10px; background: ${GOLD}; transform-origin: 0 50%; }
#title p { font-size: 68px; font-weight: 900; margin-top: 34px; }
#endt h1 { font-size: 196px; } #endt p { font-size: 58px; font-weight: 900; color: ${GOLD}; text-shadow: 0 0 10px #14487a, 0 0 18px #14487a, 0 0 26px #14487a; }
#endt .url { font-size: 42px; font-weight: 800; margin-top: 42px; padding: 16px 44px 18px; border-radius: 50px; background: #0E3460; border: 4px solid rgba(255,255,255,.55); }
#endt .fine { position: absolute; left: 0; right: 0; bottom: 40px; text-align: center; text-shadow: 0 0 8px #14487a, 0 0 14px #14487a; font-size: 26px; font-weight: 600; color: rgba(255,255,255,.82); }
#endtim { position: absolute; right: 40px; bottom: -70px; width: 380px; height: 498px; overflow: visible; transform-origin: 50% 100%; }
#flash { background: #fff; } #black { background: #000; }
`;

/* the question as a card; `list` is the choices in the order to show them */
const qcard = (q, list, { cls = "", id = "", head = "", unit = "" } = {}) => `<div class="qc ${cls}"${id ? ` id="${id}"` : ""}>${head || unit ? `<div class="h"><span>${esc(head)}</span><span class="u">${esc(unit)}</span></div>` : ""}<div class="s">${esc(q.stem)}</div><div class="c">${list.map((c) => `<div>${esc(c)}</div>`).join("")}</div></div>`;
const letters = (w) => w.split("").map((c) => `<span>${c === " " ? "&nbsp;" : c}</span>`).join("");
const LENS = (d) => `<svg width="92" height="92" viewBox="0 0 92 92" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M60 60 L82 82" stroke="${GOLD}" stroke-width="13"/><circle cx="38" cy="38" r="30" fill="#fff" stroke="${GOLD}" stroke-width="8"/><path d="${d}" stroke="${INK}" stroke-width="7"/></svg>`;

export function picture({ TL, CAMS }){
  const S = story(), bad = check(S);
  if (bad.length) { console.error("the script says something that is no longer true:\n  " + bad.join("\n  ")); process.exit(1); }
  const bank = JSON.parse(fs.readFileSync(path.join(root, "hubs/boards/content/questions.json"), "utf8"));
  const w = {}; vm.runInNewContext(fs.readFileSync(path.join(root, "widget/hub-art/dash.js"), "utf8"), { window: w });
  const mark = (px) => `<svg class="mark" viewBox="0 0 64 64" width="${px}" height="${px}" style="overflow:visible">${w.SH_DASH_ART.emblems.boards.body}</svg>`;
  const order = (CAMS.answer && CAMS.answer.marks.order) || S.q.choices, now = { stem: S.q.stem };

  /* the wall behind the title: questions from the bank, short ones, one from each unit in turn */
  const by = {}; bank.filter((q) => q.stem.length > 60 && q.stem.length < 150 && q.type === "mcq").forEach((q) => (by[q.lec] = by[q.lec] || []).push(q.stem));
  const stems = [], ids = Object.keys(by); for (let i = 0; stems.length < 42; i++) stems.push(by[ids[i % ids.length]][3 + Math.floor(i / ids.length) * 5]);
  const wall = `<div class="full" style="perspective:1500px"><div class="wall">${stems.map((s, i) => `<div style="left:${(i % 6) * 500 - 1500}px;top:${Math.floor(i / 6) * 266 - 900}px">${esc(s)}</div>`).join("")}</div></div><div class="full cs"></div>`;

  /* ---- the sheets ---- */
  const X0 = 460, W = 1370, GAP = 8, cols = [GROUP.dtp, GROUP.ohm, GROUP.pp];
  const seg = (k) => { let x = 0; return S.mix.map((m) => { const v = [x, (m[k] / 100) * W]; x += v[1]; return v; }); };
  const bar = (k, y, cls) => `<div class="bar ${cls}" style="top:${y}px">${seg(k).map(([x, wd], i) => `<i style="left:${(x + GAP / 2).toFixed(1)}px;width:${(wd - GAP).toFixed(1)}px;background:${cols[i]}"><span data-v="${S.mix[i][k]}">${S.mix[i][k].toFixed(1)}%</span></i>`).join("")}</div>`;
  const ex = seg("exam");
  const balance = `<div class="hd"><b>1</b>The balance</div>` + S.mix.map((m, i) => `<div class="part" style="left:${X0 + ex[i][0]}px;width:${ex[i][1]}px;color:${cols[i]}">${m.label.replace("Diagnosis and Treatment Planning", "Diagnosis and<br>treatment planning").replace("Oral Health Management", "Oral health<br>management").replace("Practice and Profession", "Practice and<br>profession")}</div>`).join("") +
    `<div class="bl b0" style="top:262px">The exam<small>official weights</small></div>${bar("exam", 246, "b0")}<div class="bl b1" style="top:456px">Our questions<small>all ${S.questions.toLocaleString("en-US")} of them</small></div>${bar("bank", 440, "b1")}<div class="bl b2" style="top:650px">Our practice exam<small>${S.full.n} questions</small></div>${bar("full", 634, "b2")}` +
    [ex[1][0], ex[2][0]].map((x) => `<div class="guide" style="left:${X0 + x - 2.5}px;height:536px"></div>`).join("") + `<div class="src">Exam weights: the JCNDE's 2026 INBDE Candidate Guide</div>`;

  const topics = `<div class="hd"><b>2</b>The map</div><canvas id="map" class="abs" width="1920" height="1080"></canvas><div id="count"><span>0</span><small>decisions</small></div>` +
    [["Foundation Knowledge for the General Dentist", "JCNDE", "#8CC6FF"], ["56 clinical content areas", "JCNDE", "#FFB36B"], ["Oral Health Topics", "ADA", "#63DDCB"]].map(([t, o, c], i) => `<div class="doc" style="top:${196 + i * 226}px;--c:${c}">${t}<small>${o}</small></div>`).join("") +
    `<div class="note" id="onedec" style="left:930px;top:290px;width:900px;padding:40px 46px 44px"><div class="k">One decision</div><p style="font-size:42px;line-height:1.26;margin-top:18px">${esc(S.row.decision)}</p></div>` +
    `<div id="oneq" style="left:90px;top:290px;position:absolute;width:560px;height:470px">${qcard(now, order, { cls: "tall sh" })}</div>` +
    `<svg id="tests" class="abs" width="1920" height="1080" fill="none" stroke="${GOLD}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M668 500 H900 M872 472 L902 500 L872 528" pathLength="1"/></svg><div class="tag" id="testsw" style="left:672px;top:438px;width:230px;text-align:center;font-size:36px;color:#fff">tests</div>`;

  const fact = (i, y) => `<div class="note fact" style="left:716px;top:${y}px;width:470px;height:230px;padding:30px 34px"><div class="k">Fact</div><p style="font-size:33px;line-height:1.22;margin-top:12px">${esc(S.cited[i].says)}</p></div>`;
  const sources = `<div class="hd"><b>3</b>The sources</div><canvas id="srcs" class="abs" width="1920" height="1080"></canvas><div class="hd" id="hd3"><b>3</b>The sources</div><div id="chain"><div style="position:absolute;left:90px;top:268px;width:560px">${qcard(now, order, { cls: "tall sh" })}</div>${fact(0, 250)}${fact(1, 540)}` +
    `<svg id="links" class="abs" width="1920" height="1080" fill="none" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"><path d="M648 400 C690 400 676 365 712 365" pathLength="1"/><path d="M648 620 C690 620 676 655 712 655" pathLength="1"/><path d="M1190 365 H1306" pathLength="1"/><path d="M1190 655 H1306" pathLength="1"/></svg></div>` +
    `<div class="abs" id="panel"><div class="n">0</div><div class="w">sources</div><ul>${FROM.map(([n, c]) => `<li style="--c:${c}">${n}</li>`).join("")}</ul></div>`;

  const sa = `<svg width="250" height="128" viewBox="0 0 250 128"><rect x="4" y="4" width="242" height="120" rx="14" fill="#fff"/><path d="M26 28 H210 M26 46 H150" stroke="#8a7f8c" stroke-width="9" stroke-linecap="round"/><path d="M26 74 H110 M26 100 H110 M140 74 H224 M140 100 H224" stroke="${GROUP.ohm}" stroke-width="13" stroke-linecap="round"/></svg>`;
  const pc = `<svg width="250" height="128" viewBox="0 0 250 128"><rect x="4" y="4" width="242" height="120" rx="14" fill="#fff"/><rect x="22" y="22" width="86" height="84" rx="8" fill="#22303f"/><path d="M44 32 C38 50 46 58 44 92 C50 96 54 74 58 72 C62 74 64 96 71 92 C72 64 80 50 72 32 C64 26 52 26 44 32 Z" fill="#c9d4dd"/><path d="M126 30 H226 M126 50 H206 M126 70 H226" stroke="#8a7f8c" stroke-width="9" stroke-linecap="round"/><path d="M126 98 H226" stroke="${GROUP.dtp}" stroke-width="13" stroke-linecap="round"/></svg>`;
  const fold = (x, t) => `<div class="abs fold" style="left:${x}px;top:454px"><div class="b"></div><div class="f">${t}</div><div class="stamp" style="--c:#C8323C;left:18px;top:150px;font-size:50px;padding:4px 20px 8px">Not used</div></div>`;
  const writing = `<div class="hd"><b>4</b>The writing</div><div class="abs" style="left:90px;top:160px">${qcard(BACK[0], BACK[0].choices, { cls: "big sh", id: "draft", head: "Draft", unit: S.q.unit })}</div>` +
    `<div class="abs" id="ai"><svg width="52" height="52" viewBox="0 0 52 52"><path d="M22 4 C24 18 28 22 42 24 C28 26 24 30 22 44 C20 30 16 26 2 24 C16 22 20 18 22 4 Z" fill="#7A5CE0"/><path d="M42 32 C43 39 45 41 51 42 C45 43 43 45 42 51 C41 45 39 43 33 42 C39 41 41 39 42 32 Z" fill="#B79CFF"/></svg>Written with AI</div>` +
    `<div class="abs fmt" style="left:1110px;top:160px">${sa}<b>Standalone question</b></div><div class="abs fmt" style="left:1482px;top:160px">${pc}<b>Patient case</b></div>` + fold(1110, "Recalled exam questions") + fold(1482, "Prep company questions");

  const lens = (i, t, d) => `<div class="abs lens" style="top:${196 + i * 218}px">${LENS(d)}<span>${t}</span></div>`;
  const checks = `<div class="hd"><b>5</b>The checks</div><div id="drafts">${BACK.map((b, i) => `<div class="abs old" style="left:${90 + i * 594}px;top:216px;width:554px">${qcard(b, b.choices, { cls: "tall sh" })}<div class="vn" style="left:4px;top:-52px">Version ${i + 1}</div><div class="stamp" style="--c:#C8323C;right:-14px;top:-66px;font-size:48px;padding:2px 20px 6px">Sent back</div></div>`).join("")}</div>` +
    `<div class="abs" id="first" style="left:90px;top:160px">${qcard(BACK[0], BACK[0].choices, { cls: "big sh", head: "Draft", unit: S.q.unit })}</div><svg id="glass" class="abs" width="330" height="330" viewBox="0 0 330 330" fill="none"><circle cx="130" cy="130" r="112" fill="rgba(255,217,90,.2)" stroke="${INK}" stroke-width="26"/><circle cx="130" cy="130" r="112" stroke="${GOLD}" stroke-width="16"/><path d="M214 214 L300 300" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M216 216 L300 300" stroke="${GOLD}" stroke-width="28" stroke-linecap="round"/></svg>` +
    lens(0, "Is the answer wrong?", "M26 38 L35 47 L51 29") + lens(1, "Could another choice be right?", "M24 31 H52 M24 46 H52") + lens(2, "Could you guess it without knowing it?", "M29 30 C30 19 47 20 46 31 C45 38 38 38 38 45 M38 54 V54.5") +
    `<div class="abs" id="quote"><span>“${esc(BACK[0].says)}”</span><small>From the audit's notes on version 1</small></div><div id="real">${qcard(now, order, { head: "Question 1 of 1", unit: S.q.unit })}</div><div class="stamp" id="passed" style="--c:#1F7A4D;font-size:86px;padding:6px 36px 12px">Passed</div>`;

  const html = `<!doctype html><meta charset="utf-8"><style>${css}</style>
<div id="world" class="full bp"><div id="bpshade" class="full"></div><div id="sheets">${[["balance", balance], ["topics", topics], ["sources", sources], ["writing", writing], ["checks", checks]].map(([id, h]) => `<div class="sheet" id="s-${id}">${h}</div>`).join("")}</div></div>
<div class="scr" id="scrA"><img alt=""></div><div class="scr" id="scrB"><img alt=""></div><div id="credit" class="abs"></div>
<div id="paper" class="abs"><div class="o">${esc(S.cited[1].org)}</div><div class="t">${esc(S.cited[1].name)}, ${S.cited[1].date}</div><div class="k">Cited here for</div><div class="p"><mark>${esc(S.cited[1].says)}.</mark></div></div>
<div id="capf" class="cap"><span></span></div>
<div id="studio" class="full"><svg viewBox="0 0 1920 1080"><g id="cam">${party()}<g id="zs" fill="#fff" stroke="${STYLE.INK}" stroke-width="9" stroke-linejoin="round" paint-order="stroke" font-family="Nunito Sans" font-weight="1000">${"zzz".split("").map(() => `<text font-size="76">z</text>`).join("")}</g></g></svg><div id="vig" class="full"></div></div>
<div id="pipring" class="abs"></div>
<div id="room" class="full"><svg id="rb" viewBox="0 0 1920 1080">${back()}</svg><div id="screen"><img id="gB" alt=""><img id="gA" alt=""><div id="ring"></div><svg id="pointer" viewBox="0 0 66 80"><path d="M6 4 V62 L21 48 L31 72 L43 67 L33 44 H54 Z" fill="#FFF6D8" stroke="${STYLE.INK}" stroke-width="6" stroke-linejoin="round"/></svg><div id="glare"></div></div><svg id="rf" viewBox="0 0 1920 1080">${front()}</svg></div>
<div id="later" class="abs">11 hours later</div>
<div id="turn" class="full"><div id="flip"><div id="front">${qcard(now, order, { cls: "sh", head: "Question 1 of 1", unit: S.q.unit })}</div><div id="back" class="bp"></div></div></div>
<div id="title" class="full card">${wall}<div class="cw">${mark(210)}<h1>${letters("INBDE Hub")}</h1><div class="ul"></div><p>Every question shows its work.</p></div></div>
<div id="end" class="full card">${wall}</div>
<div id="endt" class="full"><div class="cw" style="top:-40px">${mark(150)}<h1>${letters("INBDE Hub")}</h1><p>Every question shows its work.</p><div class="url">smcmurry6-source.github.io/study-hubs</div></div>
  <div class="fine">Not affiliated with or endorsed by the ADA or the JCNDE.</div><svg id="endtim" viewBox="0 -30 200 262">${bowed("b")}</svg></div>
<div id="caps" class="cap"><span></span></div>
<canvas id="paperrain" class="abs" width="1920" height="1080"></canvas>
<div id="flash" class="full"></div><div id="black" class="full"></div>`;

  const sorted = Object.keys(SHORT).map((id) => { const u = S.units.find((x) => x.id === id); return { name: SHORT[id], n: u.n, c: GROUP[u.group], endo: id === "endo" }; });
  if (sorted.length !== S.units.length) throw new Error("picture.mjs: a unit has no short name");
  const from = (u) => { const h = new URL(u).hostname, i = FROM.findIndex((f) => f[2].test(h)); return i < 0 ? "#9AAABD" : FROM[i][1]; };
  const G = { mouth: mouth.toString(), horn: horn.toString(), FACE, PIP, SCR, SCREEN, INK: STYLE.INK, PARTY, GOLD, units: sorted, rows: S.rows,
    sources: S.sources.map((s) => ({ name: s.name, org: s.org, c: from(s.url) })), cited: S.cited, draft: [BACK[0].stem, ...BACK[0].choices], pick: BACK.map((b) => b.pick),
    credit: { "cases-box": "X-ray: Al-Nahlawi T et al., CC BY 4.0", "cases-xray": "X-ray: Hoang KA et al., CC BY 4.0" } };
  return { html, setup: page, args: [TL, CAMS, G] };
}
