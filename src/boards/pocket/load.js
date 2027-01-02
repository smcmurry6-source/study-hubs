/* The loading screen, game/load.js: the night crossing to Crown Harbor, alive while the game comes in behind it. arcade.js fetches it first, so it's here seconds before the game is.
   It needs nothing of the game's: one small sheet (game/load.webp, lit ahead by tools/pocket/bake/load.js), a flat canvas and its own styles. main.js says how far along it is with
   step(), and arrive() opens it like an iris from the lighthouse onto whatever is behind it. The bar is what has really come in, never a timer.
   It also draws the opening: pressing Play brings the ferry in over the hub's own page, Timmy jumps aboard from the card, night comes down, and that boat is the one that sails here. dock() readies it.
   tools/build-boards.js bundles it; its limit is GAME_LOAD_LIMIT in src/boards/config.js. docs/boards/game/ART_AND_SOUND.md says how it's drawn. */
'use strict';
const AT = require('./world/load.json'), { EDGE, crest } = require('./ui/crest.js'), { seasonOn } = require('./data/seasons.js'), WORDS = require('./data/loading.js');
const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, out = t => 1 - (1 - t) ** 3, rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
/* the opening, in seconds from the tap: Timmy leaves the card, lands on the deck, night starts to fall and has fallen, and the rest of this screen comes up */
const LEAP = .42, LAND = 1.2, DUSK = 1.02, NIGHT = 1.72, OFF = 1.8;
const LAMPS = 9, SHORTEST = 1500;      // it's up at least this long, so a quick load isn't a flash of light

const LANTERN = '<svg viewBox="0 0 11 16" shape-rendering="crispEdges" aria-hidden="true"><path fill="#2b1636" d="M4 0h3v2h2v2h1v9H9v2H2v-2H1V4h1V2h2z"/><path class="gl" d="M3 5h5v7H3z"/><path class="co" d="M5 7h1v1h1v3H4V8h1z"/><path fill="#d99a3f" d="M4 1h3v1h2v2H2V2h2zM2 12h7v2H2z"/><path fill="#ffdf8a" d="M4 2h2v1H4zM3 12h3v1H3z"/></svg>';
const CSS = `
@font-face{font-family:"Pocket Pixel";src:url("game/jersey-10.woff2") format("woff2");font-display:block}
@font-face{font-family:"Pocket Read";src:url("game/nunito.woff2") format("woff2");font-weight:200 1000;font-display:swap}
@property --hole{syntax:"<length>";inherits:false;initial-value:0px}
.dpl{position:absolute;inset:0;z-index:20;overflow:hidden;background:#0a0720;color:#fff3d4;font:700 17px/1.4 "Pocket Read",system-ui,sans-serif;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.dpl *,.dpl :before,.dpl :after{box-sizing:border-box}
.dpl>canvas{position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;animation:dpl-in 1.1s ease-out both}
.dpl-dim{position:absolute;inset:0;pointer-events:none;background:linear-gradient(#0a0720d9,transparent 17%,transparent 66%,#0a0720d9 86%),radial-gradient(ellipse at 50% 46%,transparent 52%,#0a072099)}
.dpl-dim:before,.dpl-dim:after{content:"";position:absolute;left:0;right:0;height:5vh;background:#050313;animation:dpl-bar 1s cubic-bezier(.2,.8,.2,1) both}
.dpl-dim:before{top:0}.dpl-dim:after{bottom:0;--y:100%}
.dpl-name{position:absolute;left:0;right:0;top:max(9vh,58px);margin:0;text-align:center;font:400 min(15.5vw,22vh)/.8 "Pocket Pixel","Courier New",monospace;letter-spacing:0;color:#fff7d6;white-space:nowrap;filter:drop-shadow(0 5px #180e30) drop-shadow(0 0 34px #ffb45a66);transform-origin:0 0}
.dpl-name .dp-crest{display:block;width:2.5em;margin:0 auto .03em;animation:dpl-crest .8s .5s cubic-bezier(.2,1.5,.4,1) both}
.dpl-name span{display:inline-block;text-shadow:0 4px #f2c5a9,0 7px #b5798d,${EDGE('#241235')},0 14px #8a354c}
.dpl-name span+span{color:#ffe385;text-shadow:0 4px #ffb443,0 7px #df7032,${EDGE('#241235')},0 14px #94354c}
.dpl-name b{display:inline-block;font-weight:400;animation:dpl-slam .55s calc(.12s + var(--i)*45ms) cubic-bezier(.2,1.35,.4,1) both}
.dpl.is-waiting .dpl-name{visibility:hidden}.dpl.is-waiting .dpl-name *{animation-name:none}
.dpl-low{position:absolute;left:max(4vw,16px,env(safe-area-inset-left));right:max(4vw,16px,env(safe-area-inset-right));bottom:max(7.5vh,env(safe-area-inset-bottom));animation:dpl-up .7s .35s ease-out both}
.dpl-row{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:4px}
.dpl-tip{display:block;max-width:44em;min-height:62px;margin:0 0 0 -10px;padding:6px 10px;border:0;border-radius:0;background:none;color:inherit;font:inherit;text-align:left;text-wrap:pretty;text-shadow:0 2px #0a0720,0 0 12px #0a0720;cursor:pointer;touch-action:manipulation}
.dpl-tip b{display:block;font:400 23px/1 "Pocket Pixel",monospace;color:#ffc861;margin-bottom:3px}
.dpl-tip span{display:block}
.dpl-tip.is-new span{animation:dpl-tip .45s ease-out both}
.dpl-tip:hover b{color:#ffe9a8}
.dpl :is(.dpl-tip,.dpl-back):focus-visible{outline:3px solid #ffc861;outline-offset:2px}
.dpl-far{flex:none;text-align:right;font:400 25px/1 "Pocket Pixel",monospace;color:#ffe9c0;text-shadow:0 2px #0a0720}
.dpl-far strong{display:block;font-weight:400;font-size:clamp(46px,8.5vh,78px);line-height:.85;color:#fff7d6;text-shadow:0 3px #b5798d,0 6px #241235}
.dpl-far small{font-size:.5em;color:#ffc861}
.dpl-line{position:relative;height:42px}
.dpl-lamps{position:absolute;inset:0;display:flex;justify-content:space-between;padding:0 1%}
.dpl-lamps i{position:relative;width:22px;height:32px;margin-top:2px;transform-origin:50% -6px;animation:dpl-swing 3.2s calc(var(--i)*-.47s) ease-in-out infinite alternate}
.dpl-lamps i:before{content:"";position:absolute;left:50%;top:-6px;width:2px;height:8px;margin-left:-1px;background:#8a5a4a}
.dpl-lamps i:after{content:"";position:absolute;left:50%;top:55%;width:150px;height:150px;margin:-75px;border-radius:50%;background:radial-gradient(#ffcf6b8c,#ff9d3f3d 32%,transparent 66%);opacity:0;transform:scale(.3);transition:opacity .5s,transform .7s cubic-bezier(.2,1.6,.4,1);pointer-events:none}
.dpl-lamps svg{position:relative;z-index:1;display:block;width:22px;height:32px}
.dpl-lamps .gl{fill:#4b3357;transition:fill .3s}.dpl-lamps .co{fill:#5d4268;transition:fill .3s}
.dpl-lamps .on:after{opacity:1;transform:none}.dpl-lamps .on .gl{fill:#ffc04f}.dpl-lamps .on .co{fill:#fffbe0}
.dpl-lamps .on svg{animation:dpl-lit .5s cubic-bezier(.2,1.7,.4,1)}
.dpl-bar{position:absolute;left:0;right:0;bottom:0;height:6px;background:#2a1a45;box-shadow:0 0 0 2px #0a0720,0 -2px 0 2px #543a63}
.dpl-bar i{position:absolute;inset:0;transform-origin:0 0;transform:scaleX(0);background:linear-gradient(#fff3b8 34%,#ffc861 34% 67%,#df7a32 67%);transition:transform .5s cubic-bezier(.3,.7,.3,1)}
.dpl-bar u{position:absolute;inset:-9px 0;transform:translateX(-100%);transition:transform .5s cubic-bezier(.3,.7,.3,1);overflow:visible}
.dpl-bar u:after{content:"";position:absolute;right:-12px;top:0;width:24px;height:24px;border-radius:50%;background:radial-gradient(#fffdf0 12%,#ffe08a99 34%,transparent 70%)}
.dpl-back{position:absolute;right:max(8px,env(safe-area-inset-right));top:max(8px,env(safe-area-inset-top));min-width:44px;min-height:44px;padding:4px 14px 6px;border:0;border-radius:0;background:#0a072099;color:#ffe9c0;font:400 23px/1 "Pocket Pixel",monospace;cursor:pointer}
.dpl-back:hover{background:#3a2150;color:#fff}
.dpl-say{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.dpl.is-here{pointer-events:none}
.dpl.is-here :is(.dpl-low,.dpl-back){opacity:0;transform:translateY(20px);transition:opacity .3s,transform .4s;animation:none}
.dpl.is-open{background:none;-webkit-mask:radial-gradient(circle at var(--x) var(--y),transparent var(--hole),#000 calc(var(--hole) + 3px));mask:radial-gradient(circle at var(--x) var(--y),transparent var(--hole),#000 calc(var(--hole) + 3px));animation:dpl-iris .95s cubic-bezier(.6,.02,.7,.6) both}
.dpl.is-fading{opacity:0;transition:opacity .45s}
@keyframes dpl-in{from{opacity:0;transform:scale(1.07)}}
@keyframes dpl-bar{from{transform:scaleY(6);transform-origin:50% var(--y,0)}}
@keyframes dpl-slam{0%{opacity:0;transform:translateY(-.5em) scale(1.9)}55%{opacity:1}}
@keyframes dpl-crest{from{opacity:0;transform:translateY(-40%) scale(.4)}}
@keyframes dpl-up{from{opacity:0;transform:translateY(26px)}}
@keyframes dpl-tip{from{opacity:0;transform:translateX(12px)}}
@keyframes dpl-swing{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
@keyframes dpl-lit{from{transform:scale(1.7)}}
@keyframes dpl-iris{from{--hole:0px}to{--hole:var(--far)}}
@media(max-width:700px){
 .dpl{font-size:15px}
 .dpl-row{align-items:end;gap:10px}.dpl-tip{min-height:84px}.dpl-far{font-size:20px}.dpl-far strong{font-size:44px}
 .dpl-lamps i:nth-child(even){display:none}.dpl-lamps i:after{width:110px;height:110px;margin:-55px}
}
@media(max-aspect-ratio:1/1){.dpl-name{top:max(9vh,58px);font-size:min(27vw,13vh);line-height:.74}.dpl-name span{display:block}}
@media(max-height:480px){
 .dpl{font-size:14px;line-height:1.3}.dpl-name{top:20px;font-size:min(12vw,21vh)}.dpl-low{bottom:max(18px,env(safe-area-inset-bottom))}.dpl-tip{min-height:44px;padding-block:2px}.dpl-tip b{font-size:20px}.dpl-far{font-size:19px}.dpl-far strong{font-size:36px}
 .dpl-dim:before,.dpl-dim:after{height:10px}
}
.dpl.is-trip{background:none;font-size:17px}.dpl.is-trip>canvas{animation:none}.dpl.is-trip:not(.is-long) .dpl-back{display:none}.dpl.is-trip .dpl-back{font:400 24px/1 "Pocket Pixel",monospace}.dpl.is-trip .dpl-dim{animation:dpl-tip .6s .45s ease-out both;background:linear-gradient(#0a0720b3,transparent 30%,transparent 62%,#0a0720e0 88%),radial-gradient(ellipse at 50% 46%,transparent 56%,#0a072099)}.dpl.is-home>canvas{animation:dpl-fade .3s both}
.dpl.is-trip .dpl-name{top:max(7vh,34px);font-size:min(12.5vw,17vh)}.dpl.is-trip .dpl-name b{animation-delay:calc(.42s + var(--i)*40ms)}.dpl-name small{display:block;margin-bottom:.12em;font-size:max(.27em,20px);line-height:1;color:#ffe9c0;text-shadow:0 2px #241235,0 4px #241235;animation:dpl-tip .5s .3s ease-out both}
.dpl.is-trip.is-here :is(.dpl-name,.dpl-dim){opacity:0;transition:opacity .35s;animation:none}.dpl.is-up :is(.dpl-name,.dpl-dim,.dpl-low){opacity:0;transition:opacity .4s;animation:none}
@keyframes dpl-fade{from{opacity:0}}
.dpl.is-boarding{position:fixed;z-index:9950;background:#0a072000;animation:dpl-dusk 1s ease-in both;touch-action:none}.dpl.is-boarding>:not(canvas){display:none}.dpl.is-aboard>canvas{animation:none}.dpl.is-aboard .dpl-dim{animation:dpl-fade .5s ease-out both}.dpl.is-aboard .dpl-dim:before,.dpl.is-aboard .dpl-dim:after{animation-name:dpl-shut;transform-origin:50% var(--y,0)}@keyframes dpl-shut{from{transform:scaleY(0)}}
@keyframes dpl-dusk{to{background:#0a0720a6}}
@media(max-aspect-ratio:1/1){.dpl.is-trip .dpl-name{font-size:min(21vw,11vh)}.dpl.is-trip .dpl-row{flex-direction:column;align-items:stretch;gap:6px}.dpl.is-trip .dpl-tip{min-height:0;max-width:none}.dpl.is-trip .dpl-far{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:baseline;text-align:left}}
@media(prefers-reduced-motion:reduce){.dpl *,.dpl :before,.dpl :after{animation:none!important;transition:none!important}}`;

/* each season's own thing in the air: its colors, how fast it falls, how far it drifts, how many */
const AIR = { winter: [['#ffffff', '#cfdcff'], 17, 8, 1], spring: [['#ffc4d6', '#fff0f3'], 11, 16, .45], summer: [['#ffe58a', '#ffbe4d'], -5, 6, .4], fall: [['#f2994a', '#d9603b', '#ffc861'], 15, 20, .45] };

function scene(cv, img, calm) {
  const ctx = cv.getContext('2d'), season = seasonOn(new Date(Date.now() - 6 * 3600e3).toISOString().slice(0, 10)), [tints, falls, drifts, many] = AIR[season];
  let W = 0, H = 0, S = 1, M = 1, K = 1, sky, sea, clouds, cliffs, far, back, waves, lamp = [0, 0], mouse = [0, 0], lean = [0, 0], low = false, dusk, from = null;
  const make = (w, h, draw) => { const c = document.createElement('canvas'); c.width = Math.max(1, w | 0); c.height = Math.max(1, h | 0); draw(c.getContext('2d'), c.width, c.height); return c; };
  /* a picture in another light: color over it, only where it's drawn. fade: how much of that color hides it, as haze does */
  const grade = ([x, y, w, h], color, haze, k) => make(w, h, c => { const own = () => c.drawImage(img, x, y, w, h, 0, 0, w, h); own(); c.globalCompositeOperation = 'multiply'; c.fillStyle = color; c.fillRect(0, 0, w, h); if (haze) { c.globalCompositeOperation = 'source-over'; c.globalAlpha = k; c.fillStyle = haze; c.fillRect(0, 0, w, h); c.globalAlpha = 1; } c.globalCompositeOperation = 'destination-in'; own(); });
  /* a gradient the way a pixel artist lays one: flat bands that break up into each other */
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const bands = (w, h, stops) => make(w, h, c => {
    const d = c.createImageData(w | 0, h | 0), hex = stops.map(([p, x]) => [p, [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16))]), N = 22, tone = k => { let i = 1; while (i < hex.length - 1 && k > hex[i][0]) i++; const [a, A] = hex[i - 1], [b, B] = hex[i], t = clamp((k - a) / (b - a), 0, 1); return A.map((v, j) => lerp(v, B[j], t)); }, list = Array.from({ length: N + 1 }, (_, i) => tone(i / N));
    for (let y = 0; y < d.height; y++) { const v = y / d.height * N, i = v | 0, f = v - i; for (let x = 0; x < d.width; x++) { const q = list[Math.min(N, i + (f * 16 > BAYER[(y & 3) * 4 + (x & 3)] ? 1 : 0))], p = (y * d.width + x) * 4; d.data[p] = q[0]; d.data[p + 1] = q[1]; d.data[p + 2] = q[2]; d.data[p + 3] = 255; } }
    c.putImageData(d, 0, 0);
  });
  const glow = (x, y, r, color, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, color.slice(0, 7) + '00'); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; };
  /* heaps of cloud: discs on a flat foot, dark on top and lit from under by what's left of the day */
  const heap = (w, h, n, seed, dark, rim, top) => make(w, h, c => {
    const discs = []; for (let i = 0; i < n; i++) { const x = (i + rnd(seed + i) * .8) * w / n, long = 46 + rnd(seed + i + 50) * 70, m = 9; for (let j = 0; j < m; j++) { const q = j / (m - 1) * 2 - 1; discs.push([x + q * long + (rnd(seed + i * 9 + j) - .5) * 12, Math.max(3, (1 - q * q) * h * (.34 + rnd(seed + i * 7 + j + 9) * .34) + 2) | 0]); } }
    const puff = (color, dx, dy, k) => { c.fillStyle = color; for (const [x, r0] of discs) { const r = Math.max(2, r0 * k | 0), foot = h - 3; for (const at of [x - w, x, x + w]) for (let j = -r; j <= 0; j++) { const s = Math.sqrt(r * r - j * j) * 1.35 | 0; c.fillRect(at - s + dx | 0, foot + (j * 1.1 | 0) + dy, s * 2, 2); } } };
    puff(rim, 0, 2, 1); puff(top, 0, 0, 1); puff(dark, 2, 1, .82);
  });

  /* on: as finely as the screen has it. As coarse as the picture until the frames come on time (frame(), below): what's loading goes first */
  let fine = false; const finer = on => { fine = on; const m = on ? Math.max(1, Math.min(K, Math.floor(Math.sqrt(1.6e6 / (W * H))))) : 1; if (!W || m === M) return; M = m; cv.width = W * m; cv.height = H * m; cv.style.imageRendering = K % m ? 'auto' : ''; };
  function size() {
    const w = cv.clientWidth || cv.wide, h = cv.clientHeight || cv.high, d = Math.min(3, devicePixelRatio || 1); if (!w || !h) return false; const k = K = Math.max(1, Math.round(d * Math.min(h / 330, w / 300))); S = k / d; const a = Math.ceil(w / S), b = Math.ceil(h / S); if (a === W && b === H) return true;
    W = a; H = b; M = 0; finer(fine); low = h < 480; back = Math.round(H * (low ? .55 : W > H ? .63 : .575));
    sky = bands(W, back + 30, [[0, '#0b0826'], [.3, '#1b1450'], [.55, '#43256f'], [.74, '#8c3a78'], [.88, '#df6a66'], [1, '#ffb968']]); sea = bands(W, H - back + 30, [[0, '#a4577f'], [.07, '#5b3a7e'], [.25, '#2d2563'], [.6, '#161341'], [1, '#080619']]);
    clouds = [[heap(620, 26, 4, 3, '#6a3478', '#f08a72', '#7d3d7e'), back - 62, 1.4], [heap(760, 34, 4, 90, '#412566', '#b0567c', '#54306f'), back - 104, 2.6], [heap(900, 44, 4, 170, '#251950', '#5f3672', '#33215c'), back - 170, 4.4]];
    // the coast behind: more of the same square cliffs, with the haze of the evening on them
    cliffs = make(760, 60, (c, w, h) => { let x = 0, i = 0; while (x < w) { const b = 22 + rnd(i + 7) * 26 | 0, t = 12 + rnd(i + 70) * 26 | 0; c.fillStyle = i % 2 ? '#7d3a74' : '#743670'; c.fillRect(x, t + 5, b - 1, h); for (const q of [0, b / 2]) { c.fillRect(x + q + 2 | 0, t, b / 2 - 5, 6); c.fillRect(x + q + 1 | 0, t + 2, b / 2 - 3, 6); } x += b; i++; } });
    far = grade(AT.harbor[0], '#7a5f9e', '#7a3f78', .16); dusk = make(W, 40, (c, w) => { c.fillStyle = '#000'; for (let y = 0; y < 40; y++) for (let x = 0; x < w; x++) if ((40 - y) * .4 > BAYER[(y & 3) * 4 + (x & 3)]) c.fillRect(x, y, 1, 1); }); waves = [['#7a6fc4', '#4a3a86', .45], ['#5a62b4', '#2a2a70', .3], ['#434a98', '#1d1d58', .25], ['#2a2d6c', '#10103a', .3]].map(k => AT.sea.map(f => grade(f, ...k)));
    return true;
  }
  /* M: how many of the canvas's pixels to one of the picture's, so that what drifts by does it in steps of one of the screen's or so, not of a whole pixel of the art */
  const near1 = x => Math.round(x * M) / M;
  const spr = (n, f, x, y, flip) => { const [sx, sy, w, h, ox, oy] = AT[n][f]; if (flip) { ctx.save(); ctx.translate(near1(x), 0); ctx.scale(-1, 1); x = 0; } ctx.drawImage(img, sx, sy, w, h, near1(x) - ox, Math.round(y) - oy, w, h); if (flip) ctx.restore(); };

  /* one picture. t: seconds since it began. p: how far the crossing has come, 0 to 1. here: seconds since the boat arrived, or less than nothing */
  function draw(t, p, here) {
    if (!size()) return; const tall = H > W, s = from ? t - LAND : t, night = from ? clamp((t - DUSK) / (NIGHT - DUSK), 0, 1) : 1, tilt = calm ? 0 : (1 - out(clamp(s / 2.4, 0, 1))) * 46, wind = calm ? 0 : t; for (const i of [0, 1]) lean[i] += (mouse[i] - lean[i]) * .06;
    const drift = k => near1(-lean[0] * k), dy = k => near1(tilt * k - lean[1] * k * .35), wrap = (x, w) => ((x % w) + w) % w; ctx.setTransform(M, 0, 0, M, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    if (night < 1) ctx.clearRect(0, 0, W, H); if (night > 0) {
    const line = back + dy(.35); ctx.fillStyle = '#0b0826'; ctx.fillRect(0, 0, W, H); ctx.drawImage(sky, 0, line - sky.height + 4);
    for (let i = 0; i < 120; i++) { const y = rnd(i + 90) * back * .7 + dy(.12), big = rnd(i + 9) > .9, a = (.25 + .75 * Math.abs(Math.sin(wind * (.5 + rnd(i + 5)) + i))) * (1 - y / back); if (a < .06) continue; const x = rnd(i) * W | 0; ctx.globalAlpha = a; ctx.fillStyle = i % 5 ? '#fff' : '#ffd9a8'; ctx.fillRect(x, y | 0, 1, 1); if (big) { ctx.globalAlpha = a * .5; ctx.fillRect(x - 1, y | 0, 3, 1); ctx.fillRect(x, (y | 0) - 1, 1, 3); } }
    if (!calm && t % 7 > 3 && t % 7 < 3.7) { const k = (t % 7 - 3) / .7, n = t / 7 | 0, x = W * (.15 + rnd(n) * .5) + k * 90, y = back * .1 + rnd(n + 3) * 30 + k * 34; for (let i = 0; i < 16; i++) { ctx.globalAlpha = (1 - i / 16) * (1 - k); ctx.fillStyle = '#fff'; ctx.fillRect(x - i * 2 | 0, y - i * .76 | 0, 2, 1); } } ctx.globalAlpha = 1;
    // the moon, with the sky's own color in its seas
    const mx = (W * (tall ? .24 : .2) | 0) + drift(3), my = (back * (tall ? .5 : .4) | 0) + dy(.16), mr = tall ? 21 : 27; ctx.globalCompositeOperation = 'lighter'; glow(mx, my, mr * 4.4, '#8f7bdc', .42); glow(mx, my, mr * 1.9, '#ffd9b0', .3); ctx.globalCompositeOperation = 'source-over';
    for (const [c, r, ox, oy] of [['#e8c8c4', mr, 0, 0], ['#fff2d8', mr - 1, -1, -1], ['#ecd0c4', mr * .22, -mr * .3, -mr * .25], ['#ecd0c4', mr * .3, mr * .28, mr * .2], ['#ecd0c4', mr * .13, mr * .3, -mr * .42], ['#ecd0c4', mr * .16, -mr * .42, mr * .4]]) { ctx.fillStyle = c; for (let k = -r | 0; k <= r; k++) { const s = Math.sqrt(Math.max(0, r * r - k * k)) | 0; ctx.fillRect(mx + ox - s | 0, my + oy + k | 0, s * 2 + 1, 1); } }
    for (const [i, [c, y, v]] of [...clouds.entries()].reverse()) for (let x = -wrap(wind * v + lean[0] * (2 + i * 2), c.width); x < W; x += c.width) ctx.drawImage(c, near1(x), y + dy(.2 + i * .05));
    for (let x = -wrap(lerp(60, 90, p) + lean[0] * 5, 760); x < W; x += 760) ctx.drawImage(cliffs, near1(x), line - 44);

    // the harbor comes nearer as the game does
    const near = near1(lerp(tall ? W * .4 : Math.max(W * .72, W - 186), tall ? W * .28 : W * .72 - 40, out(p))) + drift(9), hy = line + 6, hx = near - 220; ctx.fillStyle = '#5b3a7e'; const [, , fw, fh] = AT.harbor[0]; ctx.drawImage(sea, 0, line); ctx.globalAlpha = .5;
    for (let y = 0; y < 70; y += 2) { const s = calm ? 0 : Math.round(Math.sin(y * .5 + wind * 2.4) * (1 + y * .06)); ctx.globalAlpha = .5 * (1 - y / 70); ctx.drawImage(far, 0, Math.max(0, fh - 20 - y * 1.35), fw, 2, hx + s, line + y, fw, 2); } ctx.globalAlpha = 1; ctx.drawImage(far, hx, hy - fh + 13);
    const lx = hx + 396, ly = hy - fh + 13 + 21; lamp = [lx * S, ly * S];
    ctx.globalCompositeOperation = 'lighter'; for (const [x, y] of [[65, 50], [98, 52], [107, 52], [134, 50], [135, 58], [159, 75], [192, 75], [202, 75], [226, 80], [234, 80], [252, 70], [296, 52], [325, 58]]) { const f = calm ? 1 : .85 + .15 * Math.sin(wind * 3 + x); glow(hx + x, hy - fh + 13 + y, 11, '#ff9426', .75 * f); ctx.fillStyle = '#ffe2a0'; ctx.fillRect(hx + x - 1, hy - fh + 12 + y, 2, 3); }
    for (const x of [194, 234, 274]) glow(hx + x, hy - fh + 13 + 80, 24, '#ff9426', .5);

    // its light goes round, and lays a path on the water every time it looks this way
    const a = calm ? 2.3 : here > 0 ? lerp(Math.PI / 2, Math.PI / 2 + .1, here) : t * .78 + 1.9, side = Math.cos(a), ahead = Math.max(0, Math.sin(a)); glow(lx, ly, 26 + 60 * ahead ** 3, '#ffd98a', .75); glow(lx, ly, 120, '#ffb968', .1 + .34 * ahead ** 5);
    for (const [k, wide] of [[1, .11], [.75, .07], [.5, .035]]) for (const to of [side, -side]) { const long = to * W * .95, w = Math.abs(long) * wide + 3, b = ctx.createLinearGradient(lx, 0, lx + long, 0); if (Math.abs(long) < 12) continue; b.addColorStop(0, '#ffe7ae'); b.addColorStop(.25, '#ffd48a66'); b.addColorStop(1, '#ffd48a00'); ctx.fillStyle = b; ctx.globalAlpha = (to === side ? .34 : .2) * k ** .5 * Math.abs(side) ** .4; ctx.beginPath(); ctx.moveTo(lx, ly - 2); ctx.lineTo(lx + long, ly - w - 8); ctx.lineTo(lx + long, ly + w - 8); ctx.lineTo(lx, ly + 2); ctx.fill(); }
    const sparkle = (x0, wide, tall, color, k, seed) => { ctx.fillStyle = color; for (let i = 0; i < 46; i++) { const v = rnd(i + seed), y = line + 3 + v * v * tall | 0, w = 2 + rnd(i + seed + 20) * (3 + v * 13) | 0, on = calm ? .5 : Math.sin(wind * (1.4 + rnd(i + seed + 40) * 2) + i * 2.1); if (on < 0) continue; ctx.globalAlpha = on * k; ctx.fillRect(x0 + (rnd(i + seed + 60) - .5) * (wide + v * wide * 1.6) - w / 2 | 0, y, w, 1); } ctx.globalAlpha = 1; };
    sparkle(mx, 26, H - line, '#cbb8ff', .7, 300); sparkle(lx, 14, H - line, '#ffd07a', .45 + .55 * ahead, 500); sparkle(W / 2, W * .8, 46, '#ff9d7a', .4, 700); ctx.globalCompositeOperation = 'source-over';

    // night comes up out of the water, over what's behind
    if (night < 1) { const y = Math.round(lerp(line + 30, -44, night * night)); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; if (y > 0) ctx.fillRect(0, 0, W, y); ctx.drawImage(dusk, 0, y); ctx.globalCompositeOperation = 'source-over'; }
    }

    // the ferry, and who's on it
    const bob = calm ? 0 : Math.sin(t * 1.15) * 2.6, roll = calm ? 0 : Math.sin(t * 1.15 - .9) * .012, sail = calm || here < 0 ? 0 : here * here * 22, dock = tall ? W * .34 : W * .3, bx = near1(s < 0 ? lerp(-190, dock, out(clamp((t - .08) / (LAND - .16), 0, 1))) : lerp(dock, tall ? W * .4 : W * .36, out(clamp(calm ? 1 : s / 3, 0, 1)))) + drift(16) + near1(sail), rise = from ? near1((1 - out(clamp(t / .75, 0, 1))) * H * .5) : 0, dip = from && s > 0 ? Math.sin(s * 11) * 9 * Math.exp(-s * 3.4) : 0, foot = Math.round(H * (low ? .66 : tall ? .7 : .745)) + dy(.9) + rise, wave = (row, y, v, f) => { const n = calm ? row : Math.floor(t * 2.4 + row) % 4; for (let x = -wrap(wind * v + lean[0] * (8 + row * 6) + row * 97, 320); x < W; x += 320) ctx.drawImage(waves[f][n], near1(x), y - 16 + (calm ? 0 : near1(Math.sin(t * .9 + row * 1.7) * 1.5))); };
    wave(0, foot - 27, 7, 0); wave(1, foot - 11, 12, 1); ctx.save(); ctx.translate(bx, near1(foot + bob + dip)); ctx.rotate(roll + dip * .003);
    if (!calm) for (let k = 0; k < 9; k++) { const q = (t * .34 + k / 9) % 1, r = 3 + q * 13; ctx.globalAlpha = .34 * (1 - q); ctx.fillStyle = q < .25 ? '#e9a08a' : '#8a6a9c'; const x = -128 - q * 74 + Math.sin(q * 7 + k) * 4, y = -91 - q * 52; for (let j = -r | 0; j <= r; j++) { const s = Math.sqrt(r * r - j * j) | 0; ctx.fillRect(x - s | 0, y + j | 0, s * 2, 1); } } ctx.globalAlpha = 1;
    spr('ferry', 0, 0, 0); spr('juno', !calm && (from && t < 2 ? t > .7 : t % 6 > 4.2) && Math.floor(t * 6) % 2 ? 1 : 0, 26, -4, t % 6 < 3 || calm); spr('case', 0, 74, -4); if (s >= 0) spr('timmy', from && s < .5 ? 2 : here >= 0 && !calm ? 2 : !calm && t % 3.4 < .14 ? 1 : 0, 104, -4 - (here >= 0 && !calm ? Math.abs(Math.sin(here * 9)) * 5 : 0)); spr('case', 1, 74, -26);
    ctx.globalCompositeOperation = 'lighter'; for (const [x, y, r, k] of [[-86, -61, 46, .5], [-104, -18, 40, .5], [-82, -18, 40, .5], [-30, -42, 50, .8], [-86, -114, 16, .8]]) glow(x, y, r, '#ffb35a', k * .62 * (calm ? 1 : 1 + .05 * Math.sin(t * 9 + x))); for (const x of [-112, -68, -24, 20]) glow(x, 20, 13, '#ffc25e', .6); ctx.restore(); ctx.globalCompositeOperation = 'source-over';
    // the bow opens the water, and the boat's own lights lie on it
    wave(2, foot + 30, 24, 2); if (!calm) for (let i = 0; i < 26; i++) { const q = (t * (1 + rnd(i) * .7) + rnd(i + 30)) % 1, x = bx + 126 - q * 34 + rnd(i + 60) * 20, y = foot + 28 - Math.sin(q * Math.PI) * (6 + rnd(i + 90) * 12); ctx.globalAlpha = (1 - q) * .9; ctx.fillStyle = i % 3 ? '#e9e2ff' : '#ffd9b0'; ctx.fillRect(x | 0, y | 0, 1 + (i & 1), 1); } ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = '#ffb35a'; for (let i = 0; i < 40; i++) { const x = bx + [-112, -68, -24, 20, -90][i % 5] + (rnd(i) - .5) * 14, v = rnd(i + 200), on = calm ? .5 : Math.sin(wind * (2 + rnd(i + 20) * 2) + i); if (on > 0) { ctx.globalAlpha = on * .5 * (1 - v); ctx.fillRect(x - 3 | 0, foot + 34 + v * 46 | 0, 4 + rnd(i + 9) * 7 | 0, 1); } } ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    if (night < 1) { ctx.fillStyle = '#0c0c30'; ctx.fillRect(0, foot + 100, W, H); } wave(3, foot + 62, 42, 3);

    // Timmy, off the card and over the rail; and what the landing throws up
    if (from && t < LAND) {
      const q = clamp((t - LEAP) / (LAND - LEAP), 0, 1), x0 = from.x / S, y0 = from.y / S, x1 = bx + 104, y1 = foot + bob - 4, k = lerp(from.k / S, 1, q) * (from.pop ? 1 - (1 - clamp(t / .18, 0, 1)) ** 3 : 1), duck = q > 0 ? 0 : Math.sin(clamp((t - .16) / (LEAP - .16), 0, 1) * Math.PI) * .24, up = Math.max(54, Math.min(H * .3, Math.min(y0, y1) - 60));
      ctx.save(); ctx.translate(near1(lerp(x0, x1, q)), near1(lerp(y0, y1, q) - 4 * up * q * (1 - q) - 20 * k * (1 - duck))); ctx.rotate(q * q * (3 - 2 * q) * TAU); ctx.scale(k * (1 + duck * .7), k * (1 - duck)); spr('timmy', q > .1 && q < .9 ? 2 : 0, 0, 20); ctx.restore();
      if (t < .4) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = (16 + 26 * out(t / .4)) * k; ctx.globalAlpha = 1 - t / .4; ctx.fillStyle = i % 2 ? '#ffe9a8' : '#fff'; ctx.fillRect(x0 + Math.cos(a) * r | 0, y0 - 22 * k + Math.sin(a) * r | 0, 2, 2); } ctx.globalAlpha = 1;
    }
    if (from && s > 0 && s < .8) for (let i = 0; i < 44; i++) { const a = s - rnd(i + 120) * .16, v = .6 + rnd(i) * .8, x = bx + 90 + (rnd(i + 40) - .5) * 130 + (rnd(i + 80) - .5) * 90 * a, y = foot + 26 + rnd(i + 160) * 12 - v * 170 * a + 260 * a * a; if (a < .03 || y > foot + 42) continue; ctx.globalAlpha = .95 - s; ctx.fillStyle = i % 3 ? '#e9f0ff' : '#9fb2f0'; const z = i % 4 ? 2 : 3; ctx.fillRect(x | 0, y | 0, z, z); } ctx.globalAlpha = 1;

    // the air, nearest last
    for (let i = 0, n = Math.round(W * H / 1500 * many); i < n; i++) { const v = .5 + rnd(i + 400) * (i % 17 ? 1 : 2.2), x = wrap(rnd(i) * W + wind * drifts * v + Math.sin(wind + i) * 5 - lean[0] * 14 * v, W), y = wrap(rnd(i + 200) * H + wind * falls * v + tilt * v, H), r = v > 1.9 ? 3 : v > 1.1 ? 2 : 1; ctx.globalAlpha = season === 'summer' ? .3 + .6 * Math.abs(Math.sin(wind * 1.3 + i)) : v > 1.9 ? .5 : v > 1 ? .85 : .5; ctx.fillStyle = tints[i % tints.length]; ctx.fillRect(near1(x), near1(y), r, r); } ctx.globalAlpha = 1;
  }
  return { draw, size, finer, board(at) { from = at; }, lean(x, y) { mouse = [x, y]; }, get lamp() { return lamp; } };
}

/* el: what arcade.js put up while this came. Answers with { step, arrive, drop }.
   o: another picture in the same frame, for a ride (trip.js): { cls, name: its words, over: the small line above it, say, words: { STEPS, TIPS, HERE }, scene(cv, calm): a promise of { draw, lamp, way, done, hurry }, fade: it lifts by itself, so there's no iris } */
const $c = (el, cv) => { cv.setAttribute('aria-hidden', 'true'); el.querySelector('canvas').replaceWith(cv); };
module.exports = function load(el, url, o = {}) {
  const { STEPS, TIPS, HERE } = o.words || WORDS, say = o.say || 'Crown Harbor is loading', NAME = o.name || ['Crown', 'Harbor'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, letters = (w, n) => [...w].map((c, i) => `<b style="--i:${n + i}">${c}</b>`).join(''); let at = 0, shown = 0, told = -1, words = '', here = -1, over = false, tip = o.words ? -1 : Math.floor(Math.random() * TIPS.length), opened, next = 0, began = performance.now(), last = 0, seen = began, ticked = 0, gap = 33, tries = 0;
  if (!document.getElementById('dpl-css')) { const s = document.createElement('style'); s.id = 'dpl-css'; s.textContent = CSS; document.head.append(s); }
  const opening = new Promise(f => { opened = f; }); el.className = 'dpl is-waiting ' + (o.cls || '') + (o.board ? 'is-aboard is-boarding' : ''); el.removeAttribute('style'); el.removeAttribute('role');
  el.innerHTML = `<canvas aria-hidden="true"></canvas><div class="dpl-dim"></div><p class="dpl-name" role="img" aria-label="${[o.over, ...NAME].filter(Boolean).join(' ')}">${o.over ? `<small aria-hidden="true">${o.over}</small>` : crest}${NAME.map((w, i) => `<span aria-hidden="true">${letters(w, i * 5)}</span>`).join(' ')}</p>
<div class="dpl-low"><div class="dpl-row"><button type="button" class="dpl-tip" title="Another one"><b></b><span></span></button><div class="dpl-far" aria-hidden="true"><strong></strong><span class="dpl-now"></span></div></div>
<div class="dpl-line" role="progressbar" aria-label="${say}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="dpl-lamps">${Array.from({ length: LAMPS }, (_, i) => `<i style="--i:${i}">${LANTERN}</i>`).join('')}</div><div class="dpl-bar"><i></i><u></u></div></div></div>
<button type="button" class="dpl-back" data-back>Back</button><p class="dpl-say" role="status">${say}.</p>`;
  if (o.board) $c(el, o.board.cv);
  const $ = q => el.querySelector(q), bar = $('.dpl-bar i'), glint = $('.dpl-bar u'), num = $('.dpl-far strong'), now = $('.dpl-now'), line = $('.dpl-line'), lamps = [...el.querySelectorAll('.dpl-lamps i')], tipBox = $('.dpl-tip'), cv = $('canvas'), img = new Image(); let view = null;
  function another() { const [name, text] = TIPS[tip = (tip + 1) % TIPS.length]; tipBox.firstChild.textContent = name; tipBox.lastChild.textContent = text; tipBox.classList.remove('is-new'); void tipBox.offsetWidth; tipBox.classList.add('is-new'); next = performance.now() + 6500; }
  another(); tipBox.onclick = another; el.onpointermove = e => { if (view && !calm && e.pointerType === 'mouse') view.lean(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); };
  /* the name waits for its own letters, but not for long */
  Promise.race([document.fonts.load('30px "Pocket Pixel"', 'Crown'), new Promise(r => setTimeout(r, 1200))]).catch(() => {}).then(() => el.classList.remove('is-waiting'));
  const up = v => { if (!v || !el.isConnected) return; began = seen = performance.now(); view = v; if (calm) paint(); };
  if (o.board) { o.board.view.board(o.board.at); up(o.board.view); paint(); } else if (o.scene) Promise.resolve(o.scene(cv, calm)).then(up); else { img.onload = () => up(scene(cv, img, calm)); img.src = url('load.webp'); }
  function paint() { try { view.draw(calm ? 9 : (performance.now() - began) / 1000, calm ? at : shown, here < 0 ? -1 : (performance.now() - here) / 1000); } catch (e) { view = null; cv.remove(); if (window.console) console.error(e); } }
  function show(v) {
    const n = Math.round(v * 100); if (n !== told) { told = n; num.innerHTML = `${n}<small>%</small>`; line.setAttribute('aria-valuenow', n); bar.style.transform = `scaleX(${v})`; glint.style.transform = `translateX(${(v - 1) * 100}%)`; lamps.forEach((l, i) => l.classList.toggle('on', v >= (i + (i === LAMPS - 1 ? 0 : .5)) / LAMPS + (i === LAMPS - 1 ? .1 : 0))); }
  }
  /* between one thing and the next the bar leans toward the next, slower and slower: it's never ahead of it */
  function frame(t) {
    if (over || !el.isConnected) return; requestAnimationFrame(frame); /* every frame while they come on time. When they don't, every other one: what's loading needs the rest */ gap += (Math.min(80, t - ticked) - gap) * .08; ticked = t; if (t - last < 30 && gap > 21 && !(o.board && t - began < DUSK * 1000)) return; const dt = Math.min(.6, (t - last) / 1000); last = t;
    /* finer once they come on time, and back for good if that's too much. Here, as a canvas is empty once its size changes and is painted below */
    if (view && tries === 0 && gap < 19 && t - began > 500) { tries = 1; view.finer(true); } else if (view && tries === 1 && gap > 24) { tries = 2; view.finer(false); }
    const goal = here >= 0 ? 1 : Math.max(at, Math.min(shown + dt * .03, at + (after(at) - at) * .7)); shown = Math.max(shown, Math.min(view && view.way ? view.way() : 1, shown + (goal - shown) * Math.min(1, dt * 7))); if (goal === 1 && shown > .995) shown = 1; show(shown);
    if (performance.now() > next && here < 0) another(); if (view && !calm) paint();
  }
  const after = v => { for (const k in STEPS) if (STEPS[k][0] > v) return STEPS[k][0]; return 1; };
  function says(w) { if (here < 0 && words !== w) now.textContent = words = w; }
  function step(k) { const [v, w] = STEPS[k]; if (v < at) return; at = v; if (w) says(w); if (calm && view) paint(); }
  step('start'); show(0); requestAnimationFrame(frame);

  /* the boat is in. to: the name on what's behind, for this one to turn into. Answers when it's gone */
  async function arrive(to) {
    const wait = ms => new Promise(r => setTimeout(r, ms)), left = SHORTEST - (performance.now() - seen); if (o.scene) { const t = performance.now(); at = 1; if (view && view.land) view.land(); while (!over && (calm ? performance.now() - seen < 1500 : view && !view.done() && performance.now() - t < 9000)) await wait(40); } else if (left > 0 && !calm) await wait(left); if (over) return; here = performance.now(); at = 1; now.textContent = HERE; if (calm) { shown = 1; show(1); } await wait(calm ? 120 : o.fade ? 0 : o.scene ? 260 : 520); if (over) return; opened();
    el.classList.add('is-here'); $('.dpl-say').textContent = ''; el.setAttribute('aria-hidden', 'true'); el.inert = true; const name = $('.dpl-name'), b = to && to.getClientRects().length && to.getBoundingClientRect(), a = name.getBoundingClientRect();
    if (o.fade || !view || calm || !(window.CSS && window.CSS.registerProperty)) { el.classList.add('is-fading'); await wait(calm ? 0 : 460); return drop(); }
    // the letters are the same, so it can slide right onto the title's
    if (b) { const k = parseFloat(getComputedStyle(to).fontSize) / parseFloat(getComputedStyle(name).fontSize), wide = q => { const r = document.createRange(); r.selectNodeContents(q); const l = [...q.querySelectorAll('span')].map(s => s.getBoundingClientRect()); return [Math.min(...l.map(r => r.left)), Math.min(...l.map(r => r.top))]; }, [x0, y0] = wide(name), [x1, y1] = wide(to), same = Math.abs(wide(name)[1] - name.querySelectorAll('span')[1].getBoundingClientRect().top) < 4 === Math.abs(y1 - to.querySelectorAll('span')[1].getBoundingClientRect().top) < 4;
      if (same) { name.style.transition = 'transform .7s cubic-bezier(.5,0,.2,1)'; name.style.transform = `translate(${x1 - x0 * 1 - (x0 - a.left) * (k - 1)}px,${y1 - y0 - (y0 - a.top) * (k - 1)}px) scale(${k})`; } else name.style.cssText += 'opacity:0;transition:opacity .4s'; }
    const [x, y] = view.lamp; el.style.setProperty('--x', x + 'px'); el.style.setProperty('--y', y + 'px'); el.style.setProperty('--far', Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))) + 'px'); el.classList.add('is-open'); await wait(970); drop();
  }
  function drop() { over = true; opened(); el.remove(); }
  /* night has fallen: the name, the lamps and the tips come up on the same crossing */
  function aboard() { el.classList.remove('is-boarding'); seen = performance.now(); }
  return { step, says: says, aboard, arrive, drop, opening, hurry() { if (view && view.hurry) view.hurry(); } };
};
/* the opening, drawn ahead so that pressing Play starts it at once: { cv, view }, which goes in as o.board with at, where Timmy stands on the page: { x, y, k: how big a pixel of the picture is, pop: nobody was standing there, so Timmy pops up } */
module.exports.dock = url => new Promise((ok, no) => { const img = new Image(); img.onerror = no; img.onload = () => { const cv = document.createElement('canvas'); cv.wide = document.documentElement.clientWidth; cv.high = innerHeight; const view = scene(cv, img, false); view.size(); ok({ cv, view }); }; img.src = url('load.webp'); });
module.exports.OFF = OFF;
