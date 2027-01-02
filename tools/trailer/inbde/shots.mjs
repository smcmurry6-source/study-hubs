/* What is on screen in the INBDE Hub trailer's page shots, one script each, played by ../record.mjs against the timeline
   (its kit() says what K can do). "cases", "hub" and "harbor" are cut from several pages: each clip is a script here by its own name,
   timed by music.py. Every other shot is drawn (picture.mjs).

   It is the preview's made-up account (high-xp) on the hub's own writing. Staged for the camera: the progress bars start empty and
   fill on his words, and the game's night is set up so that its next question is the trailer's. Never shown: the game's story or its
   last boss, its hidden dev mode, and Timmy's corner of the page (he is already in the picture). */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const HUB = "hubs/boards/";
export const Q = "b-endo-0150";                         // the trailer's question: written, sent back, passed, answered, and met again in the game
const STEM = "tooth 3 tests normally", XRAY = "panoramic image is taken before orthodontic treatment", CASE = "c-endo-0009";

/* A save of the game standing at an ordinary fight, with this question next. Its rules are the game's own (src/boards/pocket/rules). */
function nightWith(id, region){
  const require = createRequire(import.meta.url), src = path.join(root, "src/boards/pocket/");
  for (const f of fs.readdirSync(src + "regions")) if (/^[a-z]+\.js$/.test(f)) require(src + "regions/" + f);
  const N = require(src + "rules/night.js"), tonight = require(src + "rules/tonight.js"), queue = require(src + "learn/queue.js");
  const ones = (list, pre) => Object.fromEntries(list.map((k) => [pre + k, 1]));
  for (let seed = 1; seed < 4000; seed++) {
    const night = N.create({ seed, region, story: 0 });
    const ways = N.ways(night), stops = night.path.stops[night.at + 1], way = ways.find((i) => stops[i].kind === "germ");
    if (way == null) continue;
    N.go(night, way);
    return {
      v: 2, born: { t: 0 }, purse: { d: { n: 1, earned: 900, fights: 6, wins: 1 } }, bought: { "steri:1": 200 }, clinic: { rooms: {} },
      best: { level: 6, asked: 1, ["story:" + region]: 0, ...ones(Object.keys(require(src + "data/lessons.js").LESSONS), "seen:"), ...ones(Object.keys(require(src + "data/germs.js").GERMS), "met:"),
        ...Object.fromEntries(require(src + "rules/friends.js").IDS.map((k) => ["f:" + k, 500001])) },
      last: { night: { at: 1, v: tonight.pack({ night, q: queue.start(), asked: { id, comeback: false, why: "" }, given: 0, missed: [] }) } }
    };
  }
  throw new Error("no ordinary fight in " + region);
}

export const SET = {
  hub: "boards", persona: "high-xp", now: "2027-01-04T15:30",
  realtime: ["hub-notes"],                              // Listen's words follow the recording
  hide: ".shpet,.shpet-btn,.ska-fab,.qc-last",
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],   // the game draws with WebGL
  page: {
    run: (save) => {
      localStorage.setItem("boards-pocket-v1", save); localStorage.setItem("boards-pocket-tips", "0");
      localStorage.setItem("sh_pref_celebrate", "off"); localStorage.setItem("sh_pref_pet", "off");
      /* an animation frame tells the time by the page's clock, which the recorder steps; by itself it tells the screen's */
      const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => raf(() => f(performance.now()));
      /* the running game, to hurry its acting along (as tools/pocket/look.js gets at it) */
      let made; Object.defineProperty(window, "BoardsPocket", { get: () => made && ((r, e, u) => (window.__game = made(r, e, u))), set: (f) => { made = f; } });
    },
    arg: JSON.stringify(nightWith(Q, "canals"))
  },
  /* the one-time things (the rank's dialog, a medal card, the Listen tip) happen here, off camera */
  warm: [[HUB, 6000], [HUB + "#questions", 1500]]
};

const ALL = [0, 0, 1280, 720], ASIDE = [1272, 400];                     // the whole window; a place for the pointer where it lights nothing up
/* the camera's box around the question's card, at a height: 16:9, the card's width and some air */
const card = (y) => [14, y, 908, 511];
const only = async (K, words) => {                      // one question in the bank, found by its own words
  await K.go(HUB + "#questions", 1600); await K.quiet();
  if (!(await K.page.locator("input[type=search]:visible").count())) await K.page.locator(".fl-tog").click();
  await K.wait(500); await K.page.locator("input[type=search]:visible").first().fill(words); await K.wait(1000);
  await K.page.evaluate(() => document.activeElement.blur());
};

export const SHOTS = {
  /* "Your turn." (a beat and a half to answer it yourself) "Every choice tells you why." "Tap a source to read it yourself." */
  async answer(K){
    await only(K, STEM);
    /* a tap on a source opens it in a new tab: the picture draws that source's card instead */
    await K.page.evaluate(() => document.addEventListener("click", (e) => { if (e.target.closest("a.src-chip")) e.preventDefault(); }, true));
    await K.glide({ sel: "article.qcard", top: 84 }, 200); await K.wait(500);
    const r = await K.right();
    await K.mark("card", "article.qcard");
    K.marks.order = await K.page.evaluate(() => Array.prototype.map.call(document.querySelectorAll("article.qcard .ch"), (c) => c.textContent.trim()));   // the page's own order, for the drawn card
    await K.point([700, 540], 60); K.hideCursor();
    await K.cam(card(125), { pad: 0, dur: 0 });
    await K.rec.start();
    await K.at(K.at_("tap") - 0.62); await K.tap(r.sel, 560);
    await K.at(K.at_("tap") + 0.36); await K.cam(card(72), { pad: 0, dur: 0.62 }); await K.glide({ sel: "article.qcard .ch[data-i='" + r.q.answer + "']", top: 84 }, 620);
    await K.at(K.word(1, "choice") - 0.1); await K.tap("summary.why-bar", 320);
    await K.at(K.word(1, "why.") - 0.42); await K.tap(K.page.locator("details.why details", { hasText: "Take a cone-beam" }).locator("summary"), 300);
    await K.at(K.at_("source") - 0.34); await K.mark("source", "a.src-chip >> nth=1"); await K.tap("a.src-chip >> nth=1", 360);
    await K.wait(300); K.hideCursor();
  },

  /* "Some are whole patient cases." */
  async "cases-box"(K){
    await K.go(HUB + "#questions/cases/" + CASE, 2200); await K.quiet();
    await K.glide({ sel: "text-none, .pbox, [class*=pbox]", top: 130 }, 200).catch(() => {});
    await K.wait(700); await K.glide(150, 200); await K.wait(300);
    await K.point(ASIDE, 60); K.hideCursor();
    await K.cam(card(70), { pad: 0, dur: 0 });
    await K.rec.start();
    await K.at(1.0); await K.glide({ sel: ".bimg", top: 130 }, 1150);
  },

  /* "Some show you a real X-ray." */
  async "cases-xray"(K){
    await only(K, XRAY);
    await K.glide({ sel: "article.qcard", top: 84 }, 200); await K.wait(900);
    await K.point(ASIDE, 60); K.hideCursor();
    await K.cam(card(70), { pad: 0, dur: 0 });
    await K.rec.start();
    await K.at(0.5); await K.cam("article.qcard .bimg", { pad: 14, dur: 2.2, max: 1.75 });
  },

  /* "Around them, a whole hub: nineteen units that fill in as you learn." */
  async "hub-home"(K){
    await K.go(HUB + "#home", 2600); await K.quiet(); await K.glide({ sel: ".panel.dist", top: 80 }, 200); await K.wait(900);
    /* every unit's bar starts empty, its count at 0, and fills to what this account has done */
    await K.page.evaluate(() => {
      const units = Array.prototype.map.call(document.querySelectorAll(".pu"), (u) => ({ n: u.querySelector(".num"), of: u.querySelector(".num").textContent.split("/")[1], segs: Array.prototype.map.call(u.querySelectorAll(".sbar i"), (e) => [e, e.className]) }));
      const draw = (u) => { u.n.textContent = u.segs.filter(([e, c]) => e.className === c && c === "k2").length + "/" + u.of; };
      units.forEach((u) => { u.segs.forEach(([e]) => { e.className = "k0"; e.style.transition = "background .22s, height .22s"; }); draw(u); });
      const heads = Array.prototype.map.call(document.querySelectorAll(".pgp"), (g) => ({ n: g.querySelector("h3 .num"), of: g.querySelector("h3 .num").textContent.split(" of ")[1], g }));
      const sum = () => heads.forEach((h) => { h.n.textContent = units.filter((u) => h.g.contains(u.n)).reduce((a, u) => a + +u.n.textContent.split("/")[0], 0) + " of " + h.of; });
      sum();
      window.__fill = (ms) => units.forEach((u, i) => u.segs.forEach(([e, c], j) => setTimeout(() => { e.className = c; draw(u); sum(); }, ms * (i / units.length) * 0.62 + ms * 0.38 * (j / u.segs.length))));
    });
    await K.glide(0, 200); await K.wait(500);
    await K.point(ASIDE, 60); K.hideCursor();
    await K.cam(ALL, { pad: 0, dur: 0 });
    await K.rec.start();
    await K.at(1.15); await K.glide({ sel: ".panel.dist", top: 84 }, 1050);
    await K.at(K.word(0, "nineteen") - 0.05); await K.page.evaluate(() => window.__fill(1900));
    await K.at(K.word(0, "nineteen") + 0.5); await K.glide({ sel: ".panel.dist", top: -230 }, 1500);
  },

  /* "Notes you can listen to." In real time: the recording plays and its words light up. */
  async "hub-notes"(K){
    await K.go(HUB + "#notes/endo/endo-nonodontogenic", 2600); await K.quiet();
    await K.page.click("#sh-tts-btn"); await K.wait(6500); await K.page.click("#sh-tts-btn"); await K.wait(600);   // the tip and the download, off camera
    await K.page.evaluate(() => document.querySelectorAll("audio").forEach((a) => { a.currentTime = 0; }));
    await K.wait(300);
    await K.point([330, 300], 100);
    await K.cam([396, 64, 790, 444], { pad: 0, dur: 0 });
    await K.rec.start();
    await K.at(0.1); await K.tap("#sh-tts-btn", 260);
    await K.wait(500); K.hideCursor();
  },

  /* "Twelve questions a day." */
  async "hub-twelve"(K){
    await K.go(HUB + "#questions/drill", 2200); await K.quiet();
    if (await K.page.locator("input[type=search]:visible").count()) { await K.page.locator("input[type=search]:visible").first().fill(""); await K.page.locator(".fl-tog").click(); await K.wait(500); }
    await K.glide(0, 200); await K.wait(300);
    await K.point(ASIDE, 60); K.hideCursor();
    await K.cam([14, 76, 908, 511], { pad: 0, dur: 0 });
    await K.rec.start();
    await K.at(0.95); await K.glide({ sel: "article.qcard", top: 96 }, 1100);
  },

  /* "A full-length practice exam." */
  async "hub-full"(K){
    await K.go(HUB + "#questions/mock", 3000); await K.quiet();
    await K.glide({ sel: ".mk-exam", top: 84 }, 200); await K.wait(900); await K.glide({ sel: ".mk-exam", top: 84 }, 200); await K.wait(500);
    await K.point(ASIDE, 60); K.hideCursor();
    await K.cam([14, 64, 908, 511], { pad: 0, dur: 0 });
    await K.rec.start();
    await K.at(0.4); await K.cam([14, 132, 908, 511], { pad: 0, dur: 2.2 });
  },

  /* "And Crown Harbor:" its title screen */
  async "harbor-title"(K){
    await K.go(HUB + "?t=1#harbor/play", 1200);
    await K.page.locator("#dp-continue").waitFor({ timeout: 40000 }); await K.wait(4500);
    await K.point([640, 690], 60); K.hideCursor();
    await K.cam(ALL, { pad: 0, dur: 0 });
    await K.rec.start();
  },

  /* "a whole game, with the same questions." The same question, answered, and what the answer buys. */
  async "harbor-fight"(K){
    await K.go(HUB + "?t=2#harbor/play", 1200);
    await K.page.locator("#dp-continue").click({ timeout: 40000 });
    await K.page.locator("#dp-carry").click({ timeout: 20000 });
    await K.page.locator("#dp-panel [data-i]").first().waitFor({ timeout: 40000 }); await K.wait(1500);
    await K.point([640, 560], 60); K.hideCursor();
    await K.cam(ALL, { pad: 0, dur: 0 });
    await K.rec.start();
    await K.at(0.95); await K.tap(K.page.locator("#dp-panel [data-i]", { hasText: "Test the adjacent" }), 340);
    await K.at(1.5); await K.tap("#dp-sure", 300);
    await K.at(2.35); K.rec.pause(); K.hideCursor();
    await K.page.click("#dp-fight"); await K.wait(1600);
    await K.point([640, 420], 60);
    await K.rec.start();
    await K.at(2.45); await K.tap(K.page.locator(".dp-card.dp-handpiece"), 260);
    await K.page.evaluate(() => window.__game.world.setSpeed(1.7)); K.hideCursor();
  }
};
