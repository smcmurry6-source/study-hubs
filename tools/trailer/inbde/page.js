/* What runs in the INBDE Hub trailer's page (picture.mjs builds it, ../compose.mjs draws it): page() sets window.draw(t), which puts
   every moving part where it is at t seconds, from the time alone. It is sent to the page as source, so it uses nothing from this file but
   its arguments: TL (out/inbde/timeline.json), CAMS (each clip's camera and marks), G (picture.mjs's G). */
export function page(TL, CAMS, G){
  var mouthAt = eval("(" + G.mouth + ")"), hornAt = eval("(" + G.horn + ")"), A = TL.at, INK = G.INK, PIP = G.PIP, SCR = G.SCR, FACE = G.FACE, W = 1920, H = 1080;
  var $ = function(s){ return document.querySelector(s); }, all = function(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var clamp = function(x, a, b){ a = a == null ? 0 : a; b = b == null ? 1 : b; return x < a ? a : x > b ? b : x; }, lerp = function(a, b, k){ return a + (b - a) * k; };
  var io = function(x){ x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }, eout = function(x){ x = clamp(x); return 1 - Math.pow(1 - x, 3); }, ein = function(x){ x = clamp(x); return x * x * x; }, sm = function(x){ x = clamp(x); return x * x * (3 - 2 * x); };
  var back = function(x){ x = clamp(x); var c = 1.5; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  var mix = function(a, b, k){ return a.map(function(v, i){ return lerp(v, b[i], k); }); };
  var rnd = function(i, j){ var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); };
  var span = function(t, a, d){ return clamp((t - a) / d); };
  var T = {}; TL.shots.forEach(function(s){ T[s.id] = s.t0; });
  var END = TL.endCard, WORLD = 24.3 - 24.444 + T.balance, BOOTH0 = T.balance, show = function(el, on){ el.style.display = on ? "" : "none"; };
  var fade = function(el, k, dx, dy, s){ el.style.opacity = clamp(k); el.style.transform = "translate(" + ((1 - k) * (dx || 0)).toFixed(2) + "px," + ((1 - k) * (dy || 0)).toFixed(2) + "px)" + (s ? " scale(" + lerp(s, 1, k).toFixed(4) + ")" : ""); };
  /* a stamp coming down: big and see-through, then flat on the page */
  var stamp = function(el, t, at, rot){ var k = span(t, at - 0.13, 0.13), j = t > at ? Math.exp(-(t - at) * 14) * 0.05 : 0; el.style.opacity = k > 0 ? clamp(k * 2) : 0; el.style.transform = "rotate(" + rot + "deg) scale(" + (lerp(1.9, 1, ein(k)) - j).toFixed(4) + ")"; };
  var zoomMid = function(c0, z0, c1, z1, z){ if (Math.abs(z1 - z0) < 1e-9) return c0; var k = (1 / z - 1 / z0) / (1 / z1 - 1 / z0); return [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k)]; };

  /* ================= Timmy: in the studio, at his computer, on the end card ================= */
  /* each of them is posed whole, every frame, from the time alone: four pages draw the trailer a frame each in turn, so anything left from
     another frame would flicker (version 1's end card left his eyes to whatever each page had drawn last) */
  function part(root){
    var q = function(s1){ return all(root + " " + s1); }, P = { eyes: q(".shpet-eye"), mouth: q(".tm-mouth"), right: q(".shpet-arm-r"), left: q(".shpet-arm-l"), tim: q(".tm-timmy") };
    P.eyes.forEach(function(e){ e.style.transformBox = "fill-box"; e.style.transformOrigin = "50% 55%"; });
    P.right.forEach(function(e){ e.style.transformBox = "fill-box"; e.style.transformOrigin = "0% 20%"; }); P.left.forEach(function(e){ e.style.transformBox = "fill-box"; e.style.transformOrigin = "100% 20%"; });
    P.tim.forEach(function(e){ e.style.transformBox = "fill-box"; e.style.transformOrigin = "50% 100%"; });
    return P;
  }
  var loud = function(t){ var i = Math.round(t * TL.fps); return i < 0 || i >= TL.mouth.length ? 0 : TL.mouth[i]; };
  function pose(P, t, o){
    var gx = o.gx || 0, gy = o.gy || 0, wide = o.wide || 0, m = loud(t), open = o.open != null ? o.open : m < 0.09 ? 0 : 0.18 + 0.82 * m;
    P.eyes.forEach(function(e){ e.style.opacity = o.asleep ? 0 : 1; e.style.transform = "translate(" + gx.toFixed(2) + "px," + gy.toFixed(2) + "px) scale(" + (1 + 0.2 * wide).toFixed(3) + "," + (o.shut ? 0.12 : 1 + 0.26 * wide).toFixed(3) + ")"; });
    P.mouth.forEach(function(g){ g.innerHTML = o.horn ? "" : mouthAt(open, Math.sin(t * 23.7) * 0.6 + Math.sin(t * 9.1) * 0.4, INK); });
    P.right.forEach(function(g){ var w = o.right || 0; g.style.transform = "translate(" + (w * 15).toFixed(1) + "px," + (-w * 5).toFixed(1) + "px) rotate(" + (-w * 58).toFixed(1) + "deg)"; }); P.left.forEach(function(g){ var w = o.left || 0; g.style.transform = "translate(" + (-w * 15).toFixed(1) + "px," + (-w * 5).toFixed(1) + "px) rotate(" + (w * 58).toFixed(1) + "deg)"; });
    P.tim.forEach(function(g){ g.style.transform = "translate(" + (o.dx || 0).toFixed(2) + "px," + (o.dy || 0).toFixed(2) + "px) rotate(" + (o.tilt || 0).toFixed(2) + "deg)"; });
  }
  /* his arm goes up and wags: [from, seconds, how far] */
  var wave = function(t, list){ var w = 0; list.forEach(function(q){ var x = (t - q[0]) / q[1]; if (x > 0 && x < 1) w = Math.max(w, Math.sin(x * Math.PI) * q[2] * (0.75 + 0.25 * Math.sin(x * Math.PI * 5))); }); return w; };
  var blinks = []; for (var b = A.wake + 1.5; b < TL.dur; b += 2.3 + ((b * 7.3) % 1.9)) if (Math.abs(b - A.look) > 0.5 && Math.abs(b - A.cannon) > 0.7) blinks.push(b);
  var blink = function(t){ return blinks.some(function(b0){ return t >= b0 && t < b0 + 0.1; }); };
  var lastCue = TL.cues[TL.cues.length - 1];

  /* ================= the lights on the wall ================= */
  function bulbsIn(root, t, on, chase){
    all(root + " .pt-glow").forEach(function(g){ var i = +g.getAttribute("data-i"), k = chase ? ((i + Math.floor(t / (60 / TL.bpm / 2))) % 3 ? 0.35 : 1) : 0.8 + 0.2 * Math.sin(t * 2.1 + i * 1.7); g.style.opacity = on * k * 0.85; });
    all(root + " .pt-bulb").forEach(function(g){ g.style.fillOpacity = lerp(0.5, 1, on); });
  }

  /* ================= the studio ================= */
  var WIDE = [1, 960, 540, 960, 540], ROOM = [1, 960, 540, 960, 540], BED = [1.72, 990, 590, 960, 560], IRIS = 212, BOOTH = [PIP.r / IRIS, FACE.x, FACE.y - 26, PIP.x, PIP.y], BEAT = 60 / TL.bpm;
  /* [from, seconds, state]: the camera eases to each in turn. The morning starts on the frame midnight ended on */
  var MOVES = [[0, A.new, [4.5, 1306, 332, 960, 540]], [A.new - 0.09, 0.34, ROOM], [A.new + 0.3, T.asleep - A.new - 0.3, [1.05, 962, 545, 960, 540]], [T.asleep + 0.55, 2.1, BED], [A.wake - 0.02, 0.14, [1.1, 960, 560, 960, 540]], [A.wake + 0.25, 0.9, [1.36, 960, 575, 960, 520]],
    [A.look - 0.3, 0.6, [1.06, 900, 530, 960, 540]], [A.up - 1.05, 1.1, [1.3, 960, 585, 960, 520]], [A.up + 1.2, 3.2, [1.56, 960, 600, 960, 520]], [T.title - 0.24, 0.3, [2.6, 960, 590, 960, 520]],
    [T.page - 0.17, 0, [1.31, 960, 600, 430, 560]], [T.page, 1.8, [1.38, 960, 606, 420, 560]], [T.close - 0.01, 0, [1.16, 1010, 560, 960, 540]], [T.close, 5.2, [1.02, 965, 540, 960, 540]], [A.cannon + 0.02, 0.5, WIDE]];
  var cam = part("#cam"), lean = $("#cam .pt-lean"), phones = $("#cam .pt-phones"), hornG = $("#cam .pt-horn"), fell = $("#cam .pt-fell"), hat = $("#cam .pt-hat"), hatOn = $("#cam .pt-haton"), shutG = $("#cam .pt-shut"), cannon = $("#cam .pt-cannon"), sways = all("#cam .pt-sway");
  var segs = all("#cam .tm-seg"), motes = all("#cam .tm-mote"), zs = all("#zs text"), fw = $("#cam .pt-fw"), BURSTS = [0.05, 0.3, 0.62, 0.95, 1.2, 1.5, 1.8];

  /* how full his lungs are, 0 to 1, from the music's snores */
  function breath(t){
    var ev = A.in.map(function(e){ return [e[0], e[1], 1]; }).concat(A.out.map(function(e){ return [e[0], e[1], 0]; })).sort(function(a, b){ return a[0] - b[0]; }), v = 0.1;
    ev.forEach(function(e){ if (t >= e[0]) v = lerp(v, e[2], sm((t - e[0]) / e[1])); });
    return v;
  }
  /* how far the horn is unrolled */
  function unroll(t){
    var v = 0; A.out.forEach(function(e){ var x = t - e[0]; if (x > 0 && x < e[1] + 0.3) v = Math.max(v, e[2] * Math.min(eout(x / 0.16), 1 - io((x - e[1] * 0.75) / 0.34)) * (0.96 + 0.04 * Math.sin(t * 60))); });
    var w = t - A.wake; if (w > -0.02) v = Math.max(v, Math.min(eout((w + 0.02) / 0.07), 1 - io((w - 0.3) / 0.25)) * (0.97 + 0.03 * Math.sin(t * 80)));
    return v;
  }
  /* what is going off in the window, from a moment on */
  function fireworks(t, from){
    var s = ""; BURSTS.forEach(function(d, i){ var k = (t - from - d) / 1.15; if (k <= 0 || k >= 1) return; var x = 190 + rnd(i, 31) * 300, y = 210 + rnd(i, 32) * 130, R = (54 + 34 * rnd(i, 33)) * eout(k * 1.3), c = G.PARTY[(i * 2 + 1) % 6];
      for (var j = 0; j < 14; j++) { var a = j * Math.PI / 7 + i, r0 = R * lerp(0.25, 0.8, k), dy = 26 * k * k; s += '<path d="M' + (x + Math.cos(a) * r0).toFixed(1) + " " + (y + Math.sin(a) * r0 + dy).toFixed(1) + " L" + (x + Math.cos(a) * R).toFixed(1) + " " + (y + Math.sin(a) * R + dy).toFixed(1) + '" stroke="' + (j % 2 ? c : "#FFF6D8") + '" stroke-width="5" stroke-linecap="round" opacity="' + (1 - k * k).toFixed(2) + '"/>'; }
      if (k < 0.3) s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (26 * (1 - k / 0.3)).toFixed(0) + '" fill="#FFF6D8"/>'; });
    fw.innerHTML = s;
  }
  function studio(t, pip){
    var party = t < T.asleep && !pip, late = t >= T.close, night = !pip && (party || late), m = loud(t), m3 = (loud(t - 1 / TL.fps) + m + loud(t + 1 / TL.fps)) / 3;
    var awake = party || pip || t >= A.wake, w0 = t - A.wake, slump = awake ? party || pip ? 0 : 1 - back(w0 / 0.34) : 1, br = awake ? 0 : breath(t), jolt = awake && !party && !pip ? Math.exp(-w0 * 5) : 0, boom = t >= A.cannon ? Math.exp(-(t - A.cannon) * 4) : party && t >= A.new ? Math.exp(-(t - A.new) * 4) : 0;
    if (t >= T.page) { slump = 0; jolt = 0; }
    all("#cam .pt-pm").forEach(function(g){ show(g, party); }); all("#cam .pt-am").forEach(function(g){ show(g, !party); }); all("#cam .pt-sky").forEach(function(g){ show(g, night); });
    /* the camera */
    var c = [3.7, 1306, 332, 960, 540]; MOVES.forEach(function(mv){ if (t >= mv[0]) c = mix(c, mv[2], mv[1] ? (mv[0] ? io : sm)((t - mv[0]) / mv[1]) : 1); });
    if (pip) c = BOOTH;
    var shake = pip ? 0 : jolt * 13 + boom * 16, sx = pip || party && t < A.new ? 0 : Math.sin(t * 0.7) * 4 + Math.sin(t * 71) * shake, sy = pip || party && t < A.new ? 0 : Math.sin(t * 0.9 + 1) * 3 + Math.sin(t * 83 + 1) * shake;
    if (Math.abs(t - T.asleep) < 0.6) { var calm = clamp(Math.abs(t - T.asleep) / 0.6); sx *= calm; sy *= calm; }
    $("#cam").style.transform = "translate(" + (c[3] - c[0] * c[1] + sx).toFixed(2) + "px," + (c[4] - c[0] * c[2] + sy).toFixed(2) + "px) scale(" + c[0].toFixed(4) + ")";
    /* him: jumping up and down at midnight, slumped over in the morning, and bolt upright when his own horn goes off */
    var hop = party && t >= A.new ? Math.abs(Math.sin((t - A.new) / BEAT * Math.PI)) * 34 : 0;
    lean.style.transform = "rotate(" + (2 * slump).toFixed(2) + "deg) translateY(" + (6 * slump - br * 5 - (awake && !party && !pip ? 26 * Math.sin(Math.PI * clamp(w0 / 0.34)) : 0) - (late ? 30 * Math.sin(Math.PI * clamp((t - A.cannon) / 0.36)) : 0)).toFixed(2) + "px)";
    var fixed = span(t, A.fix, 0.3), crooked = party || pip ? 0 : -11 * (1 - back(fixed)); phones.style.transform = "rotate(" + (crooked + (!party && !pip && awake && fixed < 1 ? jolt * 7 * Math.sin(t * 40) : 0)).toFixed(2) + "deg)";
    var gx = 0, gy = 0, asleep = !awake;
    if (!party && !pip && t < T.title) { var l1 = sm(span(t, A.wake + 0.9, 0.14)), l2 = sm(span(t, A.wake + 1.5, 0.16)), l3 = sm(span(t, A.look, 0.16)), l4 = sm(span(t, A.up - 1.0, 0.2)); gx = lerp(lerp(lerp(lerp(0, 5, l1), -5, l2), -6, l3), 0, l4); gy = lerp(lerp(lerp(lerp(0, -1, l1), -1, l2), -5, l3), 0, l4); }
    if (t > A.cannon + 0.1 && t < END + 0.5) gx = 4;
    var wide = pip ? 0 : party ? 0.5 : late ? (t >= A.cannon ? 1 : 0) : awake ? 1 - sm(span(t, A.wake + 1.9, 0.5)) : 0, drop = A.wake + 0.5, inMouth = !party && !pip && t < drop;
    var up = party && t >= A.new ? eout((t - A.new) / 0.16) * (0.95 + 0.25 * Math.sin((t - A.new) / BEAT * Math.PI * 2)) : 0, mit = wave(t, [[A.hat - 0.95, 0.75, 1.25], [A.fix - 0.3, 0.75, 1.1], [A.fix + 1.2, 1.5, 0.8], [lastCue.t0 + 0.9, 1.6, 1]]);
    if (late && t > A.cannon) mit = Math.max(mit, boom);
    pose(cam, t, { asleep: asleep, shut: !party && blink(t), gx: gx, gy: gy, wide: wide, horn: inMouth, right: pip ? wave(t, []) : Math.max(up, mit), left: Math.max(up, late && t > A.cannon ? boom : 0),
      open: late && t > A.cannon && t < A.cannon + 0.9 ? 0.8 : party && t > A.new && m < 0.12 ? 0.55 : !party && !pip && t >= drop && t < drop + 0.22 ? 0.3 : null,
      dx: 9 * slump, dy: 13 * slump - hop / 2.6 + (asleep ? 0 : Math.sin(t * 2.1) * 1.1 - m3 * 1.6), tilt: 12 * slump - br * 1.6 + (asleep ? 0 : Math.sin(t * 1.3) * 0.9 + gx * 0.35) + (party ? Math.sin((t - A.new) / BEAT * Math.PI) * 4 : 0) });
    show(shutG, asleep);
    var shed = pip || t >= T.page ? 1 : ein((t - A.fix - 0.1) / 0.4); show($("#cam .pt-drape"), shed < 1); $("#cam .pt-drape").style.transform = "translateY(" + (shed * 90).toFixed(1) + "px)";       // and the streamer comes off him
    /* the horn: in his mouth until he has jumped, then on the desk */
    show(hornG, inMouth); if (inMouth) { hornG.setAttribute("transform", "translate(101 106) rotate(" + (8 - 3 * unroll(t) + (awake ? -10 * eout(w0 / 0.1) : 0)).toFixed(2) + ")"); hornG.innerHTML = hornAt(unroll(t), INK, G.PARTY); }
    show(fell, !pip && !party && !inMouth); if (!inMouth && !pip && !party) { var u = t - drop, k = clamp(u / 0.42), hp = u > 0.42 && u < 0.66 ? Math.sin((u - 0.42) / 0.24 * Math.PI) * 14 : 0; fell.setAttribute("transform", "translate(" + lerp(963, 1096, k).toFixed(1) + " " + (lerp(634, 760, k * k) - hp).toFixed(1) + ") rotate(" + lerp(-2, 190, k).toFixed(1) + ") scale(2.5)"); fell.innerHTML = hornAt(0.05, INK, G.PARTY); }
    /* the hat: straight at midnight, over one eye in the morning, and off to the desk on the first beat */
    var h0 = A.hat - 0.52, worn = !pip && t < h0, up2 = party ? 0 : awake ? back(w0 / 0.4) : 0;
    show(hatOn, worn); if (worn) hatOn.setAttribute("transform", party ? "translate(100 19) rotate(" + (4 * Math.sin((t - A.new) / BEAT * Math.PI)).toFixed(2) + ")" : "translate(" + lerp(64, 77, up2).toFixed(1) + " " + (lerp(34, 24, up2) - 14 * Math.sin(Math.PI * clamp(w0 / 0.4)) * (awake ? 1 : 0)).toFixed(1) + ") rotate(" + lerp(-31, -17, up2).toFixed(1) + ")");
    show(hat, !pip && !party && !worn); var hk = span(t, h0, 0.52), hu = t - A.hat, hb = hu > 0 ? Math.exp(-hu * 9) * Math.abs(Math.sin(hu * 15)) * 26 : 0;
    hat.setAttribute("transform", "translate(" + lerp(900, 1262, hk).toFixed(1) + " " + (lerp(324, 742, hk) - 260 * 4 * hk * (1 - hk) * (1 - 0.15 * hk) - hb).toFixed(1) + ") rotate(" + lerp(-17, 360 + 84, hk).toFixed(1) + ") scale(2.6)");
    /* what hangs, and the clock: seconds to midnight, eleven the next morning, half past seven that night */
    sways.forEach(function(g, i){ g.style.transform = "rotate(" + (Math.sin(t * 1.1 + i * 2) * 1.3 + (jolt + boom) * 4 * Math.sin(t * 9 + i)).toFixed(2) + "deg)"; });
    var sec = party ? -4 : 0; if (party) A.count.concat([A.new]).forEach(function(q, i){ if (t >= q) sec = i - 3 - Math.exp(-(t - q) * 11) * Math.cos((t - q) * 30); }); else sec = Math.floor(t) % 60 + 20 + Math.exp(-(t % 1) * 9) * Math.cos((t % 1) * 34) * 0.6;
    $("#cam .pt-hand2").style.transform = "rotate(" + (sec * 6).toFixed(2) + "deg)"; $("#cam .pt-h").style.transform = "rotate(" + (party ? -0.4 : late ? 225 : 330) + "deg)"; $("#cam .pt-m").style.transform = "rotate(" + (party ? (t < A.new ? -1.5 : 0) : late ? 180 : 0) + "deg)";
    cannon.style.transform = "rotate(" + (boom * 11 * Math.cos((t - (party ? A.new : A.cannon)) * 16)).toFixed(2) + "deg)";
    zs.forEach(function(z, i){ var ph = ((t - T.asleep + 0.6 + i * 1.0 + 3) % 3) / 3; z.setAttribute("transform", "translate(" + (1150 + ph * 170 + Math.sin(ph * 7 + i) * 18).toFixed(1) + " " + (430 - ph * 230).toFixed(1) + ") rotate(" + (12 + 8 * Math.sin(ph * 5)).toFixed(1) + ") scale(" + (0.5 + ph * 0.75).toFixed(3) + ")"); z.style.opacity = asleep && t > T.asleep + 0.4 ? clamp(Math.sin(ph * Math.PI) * 1.8) * clamp((A.wake - t) / 0.12) : 0; });
    /* the light */
    var lights = io((t - A.up + 0.12) / 0.45), on = party || late || pip ? 1 : t > A.lamp ? 1 : 0; if (!party && !late && !pip && on && t < A.lamp + 0.42) on = Math.sin(t * 70) > -0.2 ? 1 : 0.12;
    var beatP = Math.exp(-(((t - A.new) % BEAT + BEAT) % BEAT) * 6), dark = pip ? 0 : night ? 0 : t >= T.page ? 0 : lerp(0.26, 0, lights), day = night ? 0 : 1;
    $("#cam .tm-dark").style.opacity = dark; $("#cam .tm-lamp-on").style.opacity = on; $("#cam .tm-glow").style.opacity = on * (night ? 0.45 : 1) * (0.75 + 0.25 * Math.sin(t * 3.1)); $("#cam .tm-spill").style.opacity = on * (night ? 0.1 : lerp(0.5, 0.2, lights)) * (0.94 + 0.06 * Math.sin(t * 3.1));
    $("#cam .tm-key").style.opacity = night ? 0.95 : 0.62 * (pip || t >= T.page ? 1 : lights); $("#cam .tm-shaft").style.opacity = 0.36 * day * (1 - dark) + (day && asleep ? 0.28 : 0);
    /* after dark the room goes down around him, not with him */
    [["#cam .st-back", party && t < A.new ? 0.74 : 0.5], ["#cam .pt-chair", 0.72], ["#cam .st-front", 0.72], ["#cam .pt-on", 0.8]].forEach(function(q){ $(q[0]).style.filter = night ? "brightness(" + q[1] + ") saturate(1.12)" : "none"; });
    bulbsIn("#cam", t, night ? 1 : 0, party && t >= A.new || late && t >= A.cannon); all("#cam .pt-pool").forEach(function(g, i){ g.style.opacity = party ? (t < A.new ? 0.03 : 0.03 + 0.13 * ((i + Math.floor((t - A.new) / BEAT)) % 2 ? beatP : 0.4)) : late ? 0.05 + 0.25 * boom : 0; });
    fireworks(t, party ? A.new : A.cannon);
    motes.forEach(function(d, i){ var ph = (t * (0.035 + 0.02 * rnd(i, 1)) + rnd(i, 2)) % 1; d.style.transform = "translate(" + (Math.sin(t * 0.5 + i) * 14 + ph * 50).toFixed(1) + "px," + (ph * 90 - 45).toFixed(1) + "px)"; d.style.opacity = day * (1 - dark) * 0.55 * Math.sin(ph * Math.PI) * (0.6 + 0.4 * Math.sin(t * 1.7 + i * 2.1)); });
    segs.forEach(function(sg){ var lvl = (sg.getAttribute("data-m") === "0" ? m : m3 * 0.9) * 8.4 + (on ? 0.6 : 0); sg.style.opacity = +sg.getAttribute("data-i") < lvl ? 1 : 0.22; });
    all("#cam .tm-steam").forEach(function(g){ g.style.transform = "translate(" + (Math.sin(t * 1.7) * 3).toFixed(1) + "px," + (-((t * 9) % 14)).toFixed(1) + "px)"; g.style.opacity = (1 - ((t * 9) % 14) / 14 * 0.7) * (t >= A.up || pip ? 1 : 0); });
    all("#cam .tm-cloud").forEach(function(cl, i){ cl.style.transform = "translateX(" + ((t * (i ? 5 : 8)) % 60 - 20).toFixed(1) + "px)"; });
  }

  /* ================= at his computer, and into it ================= */
  var GM = TL.game, GS = GM.t0 + GM.push[0], GF = GM.t0 + GM.push[1], GO = GM.t0 + GM.out, GE = GO + GM.pull, SC = G.SCREEN, INTO = [2, SC.x + SC.w / 2, SC.y + SC.h / 2], taps = [];
  GM.cuts.forEach(function(c){ c.taps.forEach(function(q){ taps.push({ t: GM.t0 + q[0], x: q[1] * W, y: q[2] * H }); }); });
  var desk = part("#rf .cm-face"), away = part("#rf .cm-away"), cones = all("#rb .cm-cone"), still = {};
  async function put(id, take, f){ var el = $(id), src = "game/" + take + "/" + String(f).padStart(5, "0") + ".png"; if (still[id] !== src) { still[id] = src; el.src = src; try { await el.decode(); } catch (e) { console.error("no frame " + src); } } }
  var cutFrame = function(c, t){ return clamp(c.f0 + Math.round((t - GM.t0 - c.at) * TL.fps), 0, c.frames - 1); };
  var along = function(list, t){ var a = list[0], b = null; list.forEach(function(q){ if (q[0] <= t) a = q; else if (!b) b = q; }); return b && t > a[0] ? lerp(a[1], b[1], (t - a[0]) / (b[0] - a[0])) : a[1]; };
  async function screen(t){
    var i = -1; GM.cuts.forEach(function(c, j){ if (t >= GM.t0 + c.at) i = j; }); var k = 1, c = GM.cuts[i], was = GM.cuts[i - 1];
    var early = clamp(GM.caught.f0 + Math.round((t - GM.caught.t0) * TL.fps), 0, GM.caught.frames - 1);
    if (i < 0) await put("#gA", "caught", early);
    else { k = i === 0 ? clamp((t - GM.t0) / 0.3) : c.mix ? sm((t - GM.t0 - c.at) / c.mix) : 1; await put("#gA", c.take, cutFrame(c, t)); if (k < 1) { if (i === 0) await put("#gB", "caught", early); else await put("#gB", was.take, cutFrame(was, t)); } }
    $("#gA").style.opacity = k; show($("#gB"), k < 1); ["#gA", "#gB"].forEach(function(id, j){ var q = i < 0 ? null : j ? was : c, s = q && q.closer.length ? along(q.closer, t - GM.t0) : 1; $(id).style.transform = s === 1 ? "none" : "scale(" + s.toFixed(4) + ")"; });
    /* the pointer: in from where it last was, a press, and away */
    var n = taps.find(function(q){ return q.t > t; }), l = null; taps.forEach(function(q){ if (q.t <= t) l = q; }); var P = $("#pointer"), R = $("#ring"), seen = Math.max(n ? sm((t - n.t + 1.15) / 0.3) : 0, l ? 1 - sm((t - l.t - 0.55) / 0.35) : 0);
    var from = l && n && n.t - l.t < 3 ? l : n ? { x: n.x + 190, y: n.y + 150 } : l, at = n && (t > n.t - 1.15 || !l) ? mix([from.x, from.y], [n.x, n.y], io((t - n.t + Math.min(0.9, l && n.t - l.t < 3 ? (n.t - l.t) * 0.7 : 0.9)) / Math.min(0.75, l && n.t - l.t < 3 ? (n.t - l.t) * 0.6 : 0.75))) : [l.x, l.y], press = l ? Math.exp(-(t - l.t) * 11) : 0;
    show(P, seen > 0.01); P.style.opacity = seen; P.style.transform = "translate(" + (at[0] - 6).toFixed(1) + "px," + (at[1] - 4).toFixed(1) + "px) scale(" + (1 - 0.16 * press).toFixed(3) + ")";
    var rk = l ? (t - l.t) / 0.45 : 2; show(R, rk >= 0 && rk < 1); if (rk >= 0 && rk < 1) { R.style.opacity = (1 - rk) * 0.9; R.style.transform = "translate(" + l.x.toFixed(1) + "px," + l.y.toFixed(1) + "px) scale(" + lerp(0.25, 1, eout(rk)).toFixed(3) + ")"; }
  }
  var TURN = A.turn, LOOKS = [[T.harbor, 0, [1.36, 900, 530]], [T.harbor + 0.2, 1.6, [1.42, 905, 535]], [TURN[0], 0.3, [1.5, 955, 560]], [A.show - 0.05, 0.9, [1.3, 880, 500]], [A.show + 1, 4, [1.34, 890, 495]]], HOME = [1.34, 850, 515];
  async function room(t){
    var inK = io((t - GS) / (GF - GS)), outK = io((t - GO) / GM.pull), pk = t < GO ? inK : 1 - outK, later = t >= GO - 0.02, full = pk > 0.9999;
    await screen(t);
    var c = LOOKS[0][2]; if (later) { c = HOME; c = mix(c, [1.42, 850, 530], io((t - TURN[2] + 0.1) / 0.5)); } else LOOKS.forEach(function(q){ if (t >= q[0]) c = mix(c, q[2], q[1] ? io((t - q[0]) / q[1]) : 1); });
    var z = Math.exp(lerp(Math.log(c[0]), Math.log(2), pk)), mid = pk > 0 ? zoomMid([c[1], c[2]], c[0], [INTO[1], INTO[2]], 2, z) : [c[1], c[2]], zf = z * lerp(1, 2.1, pk), jig = full ? 0 : 1 - pk;
    mid = [mid[0] + Math.sin(t * 0.7) * 3 * jig, mid[1] + Math.sin(t * 0.9) * 2.4 * jig];
    var place = function(id, zz){ $(id).style.transform = "translate(" + (960 - mid[0] * zz).toFixed(3) + "px," + (540 - mid[1] * zz).toFixed(3) + "px) scale(" + zz.toFixed(5) + ")"; };
    show($("#rb"), !full); show($("#rf"), !full); show($("#glare"), !full);
    $("#screen").style.transform = full ? "none" : "translate(" + (960 + (SC.x - mid[0]) * z).toFixed(3) + "px," + (540 + (SC.y - mid[1]) * z).toFixed(3) + "px) scale(" + (z / 2).toFixed(6) + ")";
    if (full) return;
    place("#rb", z); place("#rf", zf); $("#glare").style.opacity = 0.55 * (1 - pk) * (later ? 0.5 : 1);
    /* the light: day when he's caught, and hours later only the screen and the bulbs */
    $("#rb .cm-dark").style.opacity = later ? 0.62 : 0.14; $("#rf").style.filter = later ? "brightness(.74) saturate(.95)" : "brightness(.97)"; $("#rb .cm-glow").style.opacity = (later ? 0.85 : 0.35) + 0.05 * Math.sin(t * 5.3); bulbsIn("#rb", t, later ? 1 : 0, false);
    cones.forEach(function(g){ g.style.transform = "scale(" + (1 + 0.035 * Math.abs(Math.sin(t * 7.1)) + 0.03 * Math.abs(Math.sin(t * 15.7))).toFixed(3) + ")"; });
    all("#rb .tm-steam").forEach(function(g){ g.style.transform = "translate(" + (Math.sin(t * 1.7) * 3).toFixed(1) + "px," + (-((t * 9) % 14)).toFixed(1) + "px)"; g.style.opacity = later ? 0 : 1 - ((t * 9) % 14) / 14 * 0.7; });
    /* him: his back to us, round at "Oh!" and across the screen, out of the way to show it, round again; and hours later, round once more */
    var flips = TURN.map(function(a){ return clamp((t - a) / 0.3); }), faced = later ? flips[2] : flips[0] - flips[1], turning = [0, 1, 2].filter(function(i){ return flips[i] > 0 && flips[i] < 1; }).length ? faced : Math.round(faced), sq = Math.abs(Math.cos(Math.PI * turning)), front = turning >= 0.5;
    var x = later ? 600 : lerp(lerp(800, 955, back((t - TURN[0]) / 0.34)), 470, io((t - A.show + 0.05) / 0.6)), since = later ? t - TURN[2] : t < TURN[1] ? t - TURN[0] : t - TURN[1], jump = since > 0 ? Math.sin(Math.PI * clamp(since / 0.3)) * 30 : 0, close = later ? 0 : eout((t - TURN[0]) / 0.26) * (1 - io((t - A.show + 0.05) / 0.5)), s = (later ? 2.4 : 2.3) + 0.55 * close, bob = front ? 0 : Math.sin(t * Math.PI * 2 / 1.25) * 3;
    $("#rf .cm-him").setAttribute("transform", "translate(" + (x - 100 * s).toFixed(1) + " " + (468 - jump + bob - 40 * close).toFixed(1) + ") scale(" + s + ")");
    $("#rf .cm-turn").setAttribute("transform", "translate(100 0) scale(" + lerp(0.3, 1, sq).toFixed(3) + " 1) translate(-100 0)"); show($("#rf .cm-face"), front); show($("#rf .cm-away"), !front);
    var hide = later ? 0 : eout((t - TURN[0] - 0.14) / 0.2) * (1 - io((t - A.show + 0.1) / 0.3)), showing = later ? 0 : io((t - A.show - 0.25) / 0.35), um = TL.cues.find(function(q){ return q.shot === "harbor"; }), gx = 0;
    if (!later) { var e1 = sm(span(t, um.t0 + 1.0, 0.12)), e2 = sm(span(t, um.t0 + 1.35, 0.14)), e3 = sm(span(t, A.show - 0.1, 0.15)), e4 = sm(span(t, A.show + 1.1, 0.2)), e5 = sm(span(t, A.show + 3.2, 0.2)), e6 = sm(span(t, A.show + 3.9, 0.2)); gx = lerp(lerp(lerp(lerp(lerp(lerp(0, -5.5, e1), 5.5, e2), 6, e3), 0, e4), 6, e5), 0, e6); }
    pose(desk, t, { shut: blink(t), gx: gx, gy: hide > 0.5 ? -1 : 0, wide: later ? 0 : hide, left: 0.95 * hide + (later ? wave(t, [[TURN[2] + 1.9, 1.5, 0.9]]) : 0), right: Math.max(0.95 * hide, showing * (0.62 + 0.06 * Math.sin(t * 3))), open: later && t > TURN[2] && loud(t) < 0.09 ? 0.32 : null, dy: Math.sin(t * 2.1) * 1.1 - loud(t) * 1.6, tilt: Math.sin(t * 1.3) * 0.9 + gx * 0.35 + (showing ? 2 : 0) });
    pose(away, t, { right: -0.12 + 0.1 * Math.max(0, Math.sin(t * 11)), left: -0.1 + 0.1 * Math.max(0, Math.sin(t * 7.3 + 1)), dy: later ? 2 : 0, tilt: Math.sin(t * Math.PI * 2 / 2.5) * 2.2 });
    var sw = $("#rf .cm-sweat"), wk = clamp((t - um.t0 - 0.95) / 1.2); show(sw, !later && wk > 0 && wk < 1); sw.style.transform = "translateY(" + (wk * 26).toFixed(1) + "px)"; sw.style.opacity = Math.sin(Math.PI * wk);
  }

  /* ================= the end card's Timmy ================= */
  var bowed = part("#endtim");
  function goodbye(t){ var v = t - END; pose(bowed, t, { shut: blink(t), gx: lerp(4, 0, sm((v - 0.5) / 0.3)), wide: 1 - sm((v - 1.2) / 0.5), right: wave(t, [[END + 1.2, 2.2, 1]]), open: v > 0.6 && v < 1.5 ? 0.35 : 0, dy: Math.sin(t * 2.1) * 1.1, tilt: Math.sin(t * 1.3) * 0.9 }); }

  /* ================= the blueprint: where each sheet lies, and the camera over them ================= */
  var AT = { balance: [0, 0], topics: [2000, 0], sources: [2000, 1200], writing: [4000, 1200], checks: [4000, 0] }, SHEETS = Object.keys(AT);
  SHEETS.forEach(function(id){ var s = $("#s-" + id); s.style.left = AT[id][0] + "px"; s.style.top = AT[id][1] + "px"; });
  function panAt(t){ var p = AT.balance; SHEETS.slice(1).forEach(function(id){ p = mix(p, AT[id], io((t - T[id] + 0.34) / 0.76)); }); return p; }

  /* ---- 1 the balance ---- */
  var bars = [0, 1, 2].map(function(i){ return { l: $(".bl.b" + i), segs: all(".bar.b" + i + " i"), nums: all(".bar.b" + i + " span") }; }), parts = all(".part"), guides = all(".guide");
  function balance(t){
    var at = [T.balance + 0.85, A.bars[1] - 0.1, A.bars[2] - 0.1];
    bars.forEach(function(b0, r){ fade(b0.l, eout((t - at[r] + 0.12) / 0.4), -40);
      b0.segs.forEach(function(s, i){ var k = eout((t - at[r] - i * 0.13) / 0.5); s.style.clipPath = "inset(0 " + ((1 - k) * 100).toFixed(2) + "% 0 0 round 14px)"; });
      b0.nums.forEach(function(n, i){ var s0 = r ? at[r] + 0.2 + i * 0.13 : A.bars[0] + i * 0.14, k = eout((t - s0) / 0.4); n.style.opacity = k; n.style.transform = "scale(" + lerp(0.7, 1, back((t - s0) / 0.35)).toFixed(3) + ")"; }); });
    parts.forEach(function(p, i){ fade(p, eout((t - at[0] - 0.25 - i * 0.13) / 0.4), 0, 16); });
    guides.forEach(function(g, i){ var k = io((t - A.bars[3] + 0.25 - i * 0.1) / 0.5); g.style.clipPath = "inset(0 -9px " + ((1 - k) * 100).toFixed(2) + "% -9px)"; });
    var pulse = Math.exp(-Math.pow((t - A.bars[3] - 0.45) / 0.22, 2)); [0, 2].forEach(function(r){ bars[r].segs.forEach(function(s){ s.style.transform = "scale(1," + (1 + 0.07 * pulse).toFixed(4) + ")"; }); });
    $("#s-balance .src").style.opacity = eout((t - A.bars[0]) / 0.5);
  }

  /* ---- 2 the map: a dot for each decision ---- */
  var mx = $("#map").getContext("2d"), dots = [], cells = [], target = null;
  G.units.forEach(function(u, i){
    var cx = 90 + (i % 5) * 358 + 62, cy = 196 + Math.floor(i / 5) * 170 + 74; cells.push({ x: cx, y: cy, u: u });
    for (var k = 0; k < u.n; k++) { var r = 4.7 * Math.sqrt(k + 0.5), a = k * 2.39996, d = { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, c: u.c, i: dots.length, cell: i }; if (u.endo && k === 46) target = d; dots.push(d); }
  });
  function wrap(ctx, text, width, max){ var out = [""], ws = text.split(" "); for (var i = 0; i < ws.length; i++) { var l = out[out.length - 1], n = l ? l + " " + ws[i] : ws[i]; if (l && ctx.measureText(n).width > width) { if (out.length === max) { out[out.length - 1] = l + "…"; return out; } out.push(ws[i]); } else out[out.length - 1] = n; } return out; }
  function topics(t){
    var docs = io((t - A.docs[0] + 0.75) / 0.7) * (1 - io((t - A.dive + 0.3) / 0.45)), base = [lerp(1, 0.765, docs), lerp(0, 462, docs), lerp(0, 125, docs)];
    var dz = io((t - A.dive + 0.1) / 0.95), z = Math.exp(lerp(Math.log(base[0]), Math.log(26), dz)), c0 = [(960 - base[1]) / base[0], (500 - base[2]) / base[0]], c = dz > 0 ? zoomMid(c0, base[0], [target.x - (1380 - 960) / 26, target.y - (480 - 500) / 26], 26, z) : c0;
    var X = function(x){ return (x - c[0]) * z + 960; }, Y = function(y){ return (y - c[1]) * z + 500; };
    mx.clearRect(0, 0, W, H);
    /* from each document, its decisions */
    if (docs > 0.02) A.docs.forEach(function(d0, di){ for (var j = 0; j < 60; j++) { var ph = (t - d0 - 0.1 - j * 0.04) / 0.85; if (ph <= 0 || ph >= 1) continue; var q = cells[(di * 7 + j * 5) % cells.length], y0 = 196 + di * 226 + 98, e = io(ph), x = lerp(442, X(q.x), e), y = lerp(y0, Y(q.y), e) - Math.sin(Math.PI * e) * 30 * (di - 1); mx.globalAlpha = docs * Math.sin(Math.PI * ph); mx.fillStyle = ["#8CC6FF", "#FFB36B", "#63DDCB"][di]; mx.beginPath(); mx.arc(x, y, 6, 0, 7); mx.fill(); } });
    dots.forEach(function(d){
      var s = A.map - 0.35 + rnd(d.i, 1) * 1.15, k = io((t - s) / 0.95), x0 = 60 + rnd(d.i, 2) * 1800, y0 = 170 + rnd(d.i, 3) * 700, drift = (1 - k) * 14;
      var x = lerp(x0 + Math.sin(t * 1.3 + d.i) * drift, d.x, k), y = lerp(y0 + Math.cos(t * 1.1 + d.i) * drift, d.y, k), px = X(x), py = Y(y), r = (d === target ? lerp(3.3, 3.9, dz) : 3.3) * z;
      if (px < -r || px > W + r || py < -r || py > H + r) return;
      mx.globalAlpha = (d === target ? 1 : clamp(0.3 + 0.7 * k) * (1 - 0.72 * sm((dz - 0.3) / 0.5))) * clamp((t - T.topics + 0.45 - rnd(d.i, 4) * 0.5) / 0.3);
      mx.fillStyle = d === target && dz > 0.15 ? G.GOLD : d.c; mx.beginPath(); mx.arc(px, py, r, 0, 7); mx.fill();
    });
    cells.forEach(function(q, i){ var k = eout((t - A.map - 0.75 - i * 0.045) / 0.35) * (1 - clamp(dz * 3.2)); if (k <= 0) return; mx.globalAlpha = k; mx.textBaseline = "middle"; var f = 25 * z; mx.font = "800 " + f.toFixed(2) + "px 'Nunito Sans'"; mx.fillStyle = "#fff"; var ls = wrap(mx, q.u.name, 200 * z, 3), y = Y(q.y) - (ls.length * f * 1.12) / 2 - 5 * z + f * 0.56; ls.forEach(function(l, j){ mx.fillText(l, X(q.x + 74), y + j * f * 1.12); }); mx.font = "800 " + (22 * z).toFixed(2) + "px 'Nunito Sans'"; mx.fillStyle = q.u.c; mx.fillText(q.u.n, X(q.x + 74), y + ls.length * f * 1.12 + 1 * z); });
    mx.globalAlpha = 1;
    var n = eout((t - A.map - 0.1) / 1.25); $("#count span").textContent = Math.round(G.rows * n).toLocaleString("en-US"); fade($("#count"), eout((t - A.map + 0.1) / 0.35) * (1 - io((t - A.dive - 0.1) / 0.35)));
    all(".doc").forEach(function(d, i){ var k = back((t - A.docs[i] + 0.22) / 0.45) * (1 - ein((t - A.dive + 0.28) / 0.3)); fade(d, k, -480); });
    fade($("#oneq"), eout((t - A.dive - 0.28) / 0.45), -260);
    var k3 = back((t - A.one + 0.3) / 0.42); $("#onedec").style.opacity = clamp((t - A.one + 0.3) / 0.12); $("#onedec").style.transformOrigin = "50% 42%"; $("#onedec").style.transform = "scale(" + lerp(0.12, 1, k3).toFixed(4) + ")";
    all("#tests path").forEach(function(p){ var k = io((t - A.one + 0.42) / 0.4); p.style.strokeDasharray = "1 1"; p.style.strokeDashoffset = 1 - k; p.style.opacity = k > 0.01 ? 1 : 0; }); $("#testsw").style.opacity = eout((t - A.one + 0.25) / 0.3);
  }

  /* ---- 3 the sources: two for this question, then every one ---- */
  var sx = $("#srcs").getContext("2d"), COLS = 46, CW = 600, CH = 290, cell = [29, 20], ROWS = Math.ceil(G.sources.length / COLS), list = G.sources.slice();
  list.sort(function(a, b0){ return rnd(a.name.length * 7 + a.org.length, a.name.charCodeAt(3)) - rnd(b0.name.length * 7 + b0.org.length, b0.name.charCodeAt(3)); });
  G.cited.forEach(function(c, i){ var at = (cell[1] + i) * COLS + cell[0], now = list.findIndex(function(s){ return s.name.indexOf(c.name) === 0 && s.org === c.org; }); var tmp = list[at]; list[at] = { name: c.name, org: c.org, c: list[now].c }; list[now] = tmp; });
  function sources(t){
    var z1 = 0.0625, k = io((t - A.wall + 0.2) / 1.55), z = Math.exp(lerp(0, Math.log(z1), k)), F = [960, 470];
    var C0 = [cell[0] * CW - 1310 + F[0], cell[1] * CH - 250 + F[1]], C1 = [COLS * CW / 2 - 40, ROWS * CH / 2 - 30], c = k > 0 ? zoomMid(C0, 1, C1, z1, z) : C0;
    if (k >= 1) z *= 1 + 0.006 * (t - A.wall);
    sx.clearRect(0, 0, W, H);
    for (var i = 0; i < list.length; i++) {
      var col = i % COLS, row = Math.floor(i / COLS), x = (col * CW - c[0]) * z + F[0], y = (row * CH - c[1]) * z + F[1], w = 520 * z, h = 230 * z;
      if (x > W || y > H || x + w < 0 || y + h < 0) continue;
      var hero = col === cell[0] && (row === cell[1] || row === cell[1] + 1) ? row - cell[1] : -1, a = hero >= 0 ? eout((t - A.names[hero] + 0.25) / 0.35) : clamp(k * 9), dx = hero >= 0 ? (1 - a) * 90 : 0, s = list[i];
      if (a <= 0) continue; sx.globalAlpha = a; x += dx;
      if (z > 0.5) { sx.fillStyle = "rgba(6,22,42,.45)"; sx.beginPath(); sx.roundRect(x, y + 12 * z, w, h, 20 * z); sx.fill(); }
      sx.fillStyle = "#fff"; sx.beginPath(); sx.roundRect(x, y, w, h, 20 * z); sx.fill();
      sx.fillStyle = s.c; if (z > 0.14) { sx.beginPath(); sx.roundRect(x, y, 22 * z, h, [20 * z, 0, 0, 20 * z]); sx.fill(); } else { sx.beginPath(); sx.roundRect(x, y, w, h * 0.55, 20 * z); sx.fill(); }
      if (z > 0.14) { sx.textBaseline = "alphabetic"; sx.fillStyle = "#0a5c58"; var of = 25; sx.font = "800 " + (of * z).toFixed(2) + "px 'Nunito Sans'"; of = clamp(of * 446 * z / sx.measureText(s.org).width, 19, 25); sx.font = "800 " + (of * z).toFixed(2) + "px 'Nunito Sans'"; sx.fillText(wrap(sx, s.org, 450 * z, 1)[0], x + 48 * z, y + 46 * z); sx.fillStyle = "#3B2E3A"; sx.font = "800 " + (33 * z).toFixed(2) + "px 'Nunito Sans'"; wrap(sx, s.name, 440 * z, 4).slice(0, 4).forEach(function(l, j){ sx.fillText(l, x + 48 * z, y + (90 + j * 39) * z); }); }
    }
    sx.globalAlpha = 1;
    var out = 1 - clamp((t - A.wall + 0.12) / 0.28); $("#chain").style.opacity = out; show($("#chain"), out > 0);
    all("#chain .fact").forEach(function(f, i){ fade(f, eout((t - A.facts[i] + 0.25) / 0.35), 70); });
    all("#links path").forEach(function(p, i){ var s0 = i < 2 ? A.facts[i] - 0.35 : A.names[i - 2] - 0.35, q = io((t - s0) / 0.35); p.style.strokeDasharray = "1 1"; p.style.strokeDashoffset = 1 - q; p.style.opacity = q > 0.01 ? 1 : 0; });
    all("#s-sources .hd").forEach(function(h){ h.style.opacity = 1 - clamp((t - A.wall + 0.2) / 0.16); });
    var p = back((t - A.wall - 0.55) / 0.4); $("#panel").style.opacity = clamp((t - A.wall - 0.55) / 0.12); $("#panel").style.transform = "scale(" + lerp(0.8, 1, p).toFixed(4) + ")";
    $("#panel .n").textContent = Math.round(G.sources.length * (0.4 + 0.6 * eout((t - A.wall - 0.5) / 0.75))).toLocaleString("en-US");
  }

  /* ---- 4 the writing ---- */
  var typed = [$("#draft .s")].concat(all("#draft .c div")), boxes = all("#draft .c div"), stamps4 = all(".fold .stamp"), folds = all(".fold"), fmts = all(".fmt");
  function writing(t){
    var s0 = A.written - 0.1, t0 = [s0, s0 + 1.75, s0 + 2.2, s0 + 2.68, s0 + 3.1], dur = [1.7, 0.42, 0.45, 0.4, 0.45];
    typed.forEach(function(el, i){ var full = G.draft[i], n = Math.round(full.length * span(t, t0[i], dur[i])), on = n > 0 && n < full.length; el.innerHTML = full.slice(0, n) + (on ? '<span style="display:inline-block;width:3px;height:1.05em;margin:0 -3px 0 0;vertical-align:-.18em;background:#7A5CE0"></span>' : "") + '<span class="hid">' + full.slice(n) + "</span>"; });
    boxes.forEach(function(b0, i){ b0.style.opacity = eout((t - t0[i + 1] + 0.1) / 0.2); });
    var k = back((t - TL.cues.find(function(q){ return q.shot === "writing"; }).words[4] + 0.12) / 0.38); $("#ai").style.opacity = clamp(k * 3); $("#ai").style.transform = "scale(" + lerp(0.6, 1, k).toFixed(4) + ")"; $("#ai").style.transformOrigin = "0 50%";
    fmts.forEach(function(f, i){ fade(f, back((t - A.forms + 0.3 - i * 0.24) / 0.42), 0, 60); });
    folds.forEach(function(f, i){ fade(f, eout((t - A.no[i] + 0.75) / 0.4), 0, 70); stamp(stamps4[i], t, A.no[i] + 0.3, -7); });
  }

  /* ---- 5 the checks ---- */
  var lenses = all(".lens"), olds = all(".old"), card = (CAMS.answer && CAMS.answer.marks.card.box) || [50, 188.5, 836, 384], cb = (CAMS.answer && CAMS.answer.cams[0].box) || [14, 125, 908, 511], CS = SCR.w / cb[2], RX = SCR.x + (card[0] - cb[0]) * CS, RY = SCR.y + (card[1] - cb[1]) * CS;
  function checks(t){
    var away = io((t - A.back[0] + 0.55) / 0.5), gone = ein((t - A.again + 0.5) / 0.4), first = $("#first"), glass = $("#glass");
    /* the draft under the glass shrinks into the first of its three versions */
    first.style.opacity = 1 - clamp((away - 0.55) / 0.3); first.style.transformOrigin = "0 0"; first.style.transform = "scale(" + lerp(1, 0.571, away).toFixed(4) + ")"; show(first, away < 1);
    lenses.forEach(function(l, i){ var k = back((t - A.lenses[i + 1] + 0.3) / 0.4) * (1 - ein((t - A.back[0] + 0.6) / 0.3)); fade(l, k, 220); var hot = t > A.lenses[i + 1] - 0.05 && (i === 2 || t < A.lenses[i + 2] - 0.05); l.style.borderColor = hot ? G.GOLD : "rgba(255,255,255,.35)"; });
    var g = clamp((t - A.lenses[0] + 0.2) / 3), gx = 220 + 300 * Math.sin(g * 9.2) + 160, gy = 150 + g * 330; glass.style.transform = "translate(" + gx.toFixed(1) + "px," + gy.toFixed(1) + "px) rotate(" + (8 * Math.sin(g * 9.2)).toFixed(1) + "deg)"; glass.style.opacity = clamp((t - A.lenses[0] + 0.25) / 0.2) * (1 - clamp((t - A.back[0] + 0.65) / 0.2));
    olds.forEach(function(o, i){ var k = i ? eout((t - A.back[i] + 0.5) / 0.42) : clamp((away - 0.45) / 0.35), f = clamp(k) * (1 - gone); o.style.opacity = f; o.style.transform = "translate(" + ((1 - k) * (i ? 160 : 0)).toFixed(1) + "px," + (-gone * 120).toFixed(1) + "px)"; stamp(o.querySelector(".stamp"), t, A.back[i] + 0.12, 5 - i * 1.5);
      var pick = o.querySelectorAll(".c div")[G.pick[i]], h = sm(span(t, A.guess - 0.1 + i * 0.1, 0.25)); pick.style.background = h > 0 ? "rgba(255,217,90," + (0.75 * h).toFixed(3) + ")" : ""; pick.style.borderColor = h > 0.5 ? "#9c7a12" : ""; pick.style.fontWeight = h > 0.5 ? 800 : ""; });
    fade($("#quote"), eout((t - A.guess + 0.05) / 0.35) * (1 - gone), 0, 24);
    /* the version in the bank, where the page has it */
    var r = $("#real"), k2 = eout((t - A.again + 0.16) / 0.5); r.style.position = "absolute"; r.style.left = "0"; r.style.top = "0"; r.style.transformOrigin = "0 0"; r.style.opacity = clamp(k2 * 2); r.style.transform = "translate(" + RX.toFixed(2) + "px," + (RY + (1 - k2) * 700).toFixed(2) + "px) scale(" + CS.toFixed(5) + ")"; show(r, k2 > 0);
    var p = $("#passed"); p.style.left = "1090px"; p.style.top = "560px"; stamp(p, t, A.passed + 0.05, -8); p.style.opacity *= 1 - clamp((t - T.answer + 0.32) / 0.22);
    $("#s-checks .hd").style.opacity = 1 - clamp((t - T.answer + 0.25) / 0.25);
  }
  var DRAW = { balance: balance, topics: topics, sources: sources, writing: writing, checks: checks };

  /* ================= the recorded pages ================= */
  var clips = [{ id: "answer", t0: T.answer, t1: T.cases }].concat(Object.keys(TL.clips).map(function(id){ return { id: id, t0: TL.clips[id].t0, t1: TL.clips[id].t1 }; })), had = {};
  function boxAt(id, tc){
    var evs = CAMS[id] ? CAMS[id].cams : [], s = [0, 0, 1280, 720];
    evs.forEach(function(e){ if (tc < e.t) return; var b0 = e.box, w = Math.max(b0[2], b0[3] * 16 / 9); if (e.max) w = Math.max(w, 1280 / e.max); var v = [clamp(b0[0] + b0[2] / 2 - w / 2, 0, 1280 - w), clamp(b0[1] + b0[3] / 2 - w * 9 / 32, 0, 720 - w * 9 / 16), w]; s = mix(s, v, e.dur > 0 ? io((tc - e.t) / e.dur) : 1); });
    return s;
  }
  async function frame(el, clip, t){
    var img = el.firstElementChild, cam = CAMS[clip.id], tc = t - clip.t0, src = "footage/" + clip.id + "/" + String(clamp(Math.round(tc * TL.fps) + 1, 1, cam ? cam.frames : 1)).padStart(5, "0") + ".jpg";
    if (had[el.id] !== src) { had[el.id] = src; img.src = src; try { await img.decode(); } catch (e) { } }
    var b0 = boxAt(clip.id, tc), k = SCR.w / b0[2]; img.style.transform = "translate(" + (-b0[0] * k).toFixed(3) + "px," + (-b0[1] * k).toFixed(3) + "px) scale(" + k.toFixed(5) + ")";
  }

  /* ================= paper: what comes off the page, and out of the cannon ================= */
  var px = $("#paperrain").getContext("2d");
  function bit(x, y, s, i, rot, flip, a){ px.save(); px.globalAlpha = a; px.translate(x, y); px.rotate(rot); px.scale(1, flip); px.fillStyle = G.PARTY[i % G.PARTY.length]; px.strokeStyle = INK; px.lineWidth = Math.max(1.5, s * 0.12); px.beginPath(); var k = i % 3; if (k === 2) px.ellipse(0, 0, s * 0.5, s * 0.42, 0, 0, 7); else px.roundRect(-s * (k ? 0.75 : 0.5), -s * (k ? 0.2 : 0.36), s * (k ? 1.5 : 1), s * (k ? 0.4 : 0.72), s * 0.12); px.fill(); px.stroke(); px.restore(); }
  function paper(t){
    px.clearRect(0, 0, W, H);
    var u = t - T.page - 0.25; if (u > 0 && u < 2.4) for (var i = 0; i < 26; i++) { var st = rnd(i, 4) * 0.5, v = u - st; if (v < 0) continue; var side = rnd(i, 5) > 0.5 ? 1 : -1; bit(1210 + side * (80 + rnd(i, 6) * 480) + side * v * 130, 150 + rnd(i, 7) * 300 + 900 * v * v - 180 * v, 24 + rnd(i, 8) * 12, i, v * 5 * side + i, Math.cos(v * 9 + i), 1); }
    /* midnight: two bursts of it, from both sides */
    var n = t - A.new - 0.1; if (n > 0 && t < T.asleep) for (var q = 0; q < 520; q++) {
      var sd = q % 2, nr = rnd(q, 41), an = (sd ? -2.15 : -0.99) + (rnd(q, 42) - 0.5) * 1.1, v0 = 1100 + 2700 * Math.pow(rnd(q, 43), 0.7), fq = (1 - Math.exp(-2.5 * n)) / 2.5, vq = 320 + 300 * nr;
      var xq = (sd ? 1990 : -70) + Math.cos(an) * v0 * fq + Math.sin(n * 2.2 + q) * 26 * clamp(n), yq = 1000 + Math.sin(an) * v0 * fq * 1.1 + vq * (n - (1 - Math.exp(-1.5 * n)) / 1.5) + 50 * n;
      if (xq > -90 && xq < W + 90 && yq > -90 && yq < H + 90) bit(xq, yq, 17 + 21 * nr, q, n * (2 + 3 * nr) * (sd ? 1 : -1) + q, Math.cos(n * (5 + 4 * rnd(q, 44)) + q), 1);
    }
    var c = t - A.cannon; if (c <= 0) return;
    for (var j = 0; j < 760; j++) {
      var near = rnd(j, 11), ang = -2.48 + (rnd(j, 12) - 0.5) * 1.5, sp = 900 + 3000 * Math.pow(rnd(j, 13), 0.7), f = (1 - Math.exp(-2.6 * c)) / 2.6, big = j % 9 === 0, s = 16 + 22 * near + (big ? 66 * clamp(c * 1.5) : 0), v = 330 + 300 * near + (big ? 260 : 0);
      var x = 1728 + Math.cos(ang) * sp * f + Math.sin(c * 2.2 + j) * 26 * clamp(c), y = 642 + Math.sin(ang) * sp * f * 1.15 + v * (c - (1 - Math.exp(-1.5 * c)) / 1.5) + 60 * c;
      if (x < -120 || x > W + 120 || y > H + 120) continue;
      bit(x, y, s, j, c * (2 + 3 * near) * (j % 2 ? 1 : -1) + j, Math.cos(c * (5 + 4 * rnd(j, 14)) + j), 1);
    }
  }

  function rise(spans, t, at, step){ spans.forEach(function(s, i){ s.style.transform = "translateY(" + ((1 - back((t - at - i * step) / 0.4)) * 118).toFixed(1) + "%)"; }); }
  var tH = all("#title h1 span"), eH = all("#endt h1 span");
  function card1(t, root, at){ root.querySelector(".wall").style.transform = "rotateX(24deg) rotateZ(-14deg) translate(0," + (-(t - at) * 34).toFixed(1) + "px) scale(1.12)"; }

  window.draw = async function(t){
    var inTitle = t >= T.title && t < T.page + 0.3, inWorld = t >= WORLD && t < T.cases, inClips = t >= T.answer && t < T.harbor, pip = t >= WORLD && t < T.harbor, inRoom = t >= T.harbor && t < T.close, inEnd = t >= END - 0.35, inStudio = !pip && !inRoom && t < END + 0.1 && !(t >= T.title && t < T.page - 0.16);

    /* ---- the blueprint ---- */
    show($("#world"), inWorld || inClips);
    var p = panAt(t); $("#world").style.backgroundPosition = (-p[0] - 1) + "px " + (-p[1] - 1) + "px"; $("#sheets").style.transform = "translate(" + (-p[0]).toFixed(2) + "px," + (-p[1]).toFixed(2) + "px)";
    SHEETS.forEach(function(id){ var s = $("#s-" + id), on = inWorld && Math.abs(AT[id][0] - p[0]) < W && Math.abs(AT[id][1] - p[1]) < H && t < T.answer + 0.36; show(s, on); if (on) DRAW[id](t); });

    /* ---- the pages ---- */
    var A1 = $("#scrA"), B1 = $("#scrB"), cur = -1; clips.forEach(function(q, i){ if (t >= q.t0) cur = i; }); show(A1, inClips); show(B1, false); A1.style.opacity = 1; A1.style.transform = "none"; A1.style.clipPath = "none";
    if (inClips) {
      var q = clips[cur], k = io((t - q.t0) / 0.42), prev = clips[cur - 1];
      await frame(A1, q, t);
      if (cur === 0) { var o = io((t - T.answer) / 0.34); A1.style.opacity = o; A1.style.transform = "scale(" + lerp(1.0, 1, o) + ")"; }
      else if (k < 1) { show(B1, true); await frame(B1, prev, t); A1.style.transform = "translateX(" + ((1 - k) * 1780).toFixed(1) + "px)"; B1.style.transform = "translateX(" + (-k * 1780).toFixed(1) + "px)"; }
    }
    var cr = ""; clips.forEach(function(q){ if (G.credit[q.id] && t >= q.t0 + 0.3 && t < q.t1) cr = G.credit[q.id]; }); $("#credit").textContent = cr;
    /* the source, opened */
    var pk = (t - A.source - 0.22) / 0.4, po = ein((t - T.cases + 0.16) / 0.16), pp = $("#paper"); show(pp, pk > 0 && po < 1);
    if (pk > 0) { var mk = CAMS.answer ? CAMS.answer.marks.source.box : [396, 416, 264, 32], bx = boxAt("answer", t - T.answer), sc = SCR.w / bx[2], sxx = SCR.x + (mk[0] - bx[0]) * sc, syy = SCR.y + (mk[1] - bx[1]) * sc, e = back(pk); pp.style.transform = "translate(" + lerp(sxx, 812, e).toFixed(1) + "px," + (syy - 330 - 18 * e).toFixed(1) + "px) scale(" + lerp(0.2, 1, e).toFixed(4) + ")"; pp.style.opacity = clamp(pk * 3) * (1 - po); pp.querySelector("mark").style.setProperty("--m", (100 * io((t - A.source - 0.62) / 0.6)).toFixed(1) + "%"); }

    /* ---- the studio, the whole frame or his booth cam ---- */
    show($("#studio"), inStudio || pip); if (inStudio || pip) studio(t, pip);
    var pipk = back((t - BOOTH0 - 0.1) / 0.45); $("#studio").style.clipPath = pip ? "circle(" + (PIP.r * clamp(pipk, 0, 1.2)).toFixed(1) + "px at " + PIP.x + "px " + PIP.y + "px)" : "none"; $("#studio").style.zIndex = pip ? 2 : 0; $("#vig").style.opacity = pip ? 0 : 1;
    $("#pipring").style.zIndex = 2; show($("#pipring"), pip && pipk > 0); $("#pipring").style.transform = "scale(" + pipk.toFixed(3) + ")";

    /* ---- at his computer, and into it ---- */
    show($("#room"), inRoom); if (inRoom) await room(t);
    var lt = sm((t - T.asleep - 0.5) / 0.3) * (1 - sm((t - A.wake + 0.3) / 0.2)); show($("#later"), lt > 0); $("#later").style.opacity = lt; $("#later").style.zIndex = 1; $("#later").style.transform = "translateY(" + ((1 - eout((t - T.asleep - 0.5) / 0.4)) * 20).toFixed(1) + "px)";

    /* ---- the page he holds up, and its back ---- */
    var tu = t >= T.page && t < WORLD + 0.35; show($("#turn"), tu);
    if (tu) { var inn = back((t - T.page - 0.12) / 0.5), fl = io((t - A.flip + 0.06) / 0.62), fill = io((t - A.flip - 0.2) / 0.62); $("#flip").style.transform = "translateX(" + lerp(250, 0, fill).toFixed(1) + "px) translateY(" + ((1 - inn) * 900 + 110 * fill).toFixed(1) + "px) rotateZ(" + lerp(lerp(7, -1.6, inn), 0, fl).toFixed(2) + "deg) rotateY(" + (fl * 180).toFixed(2) + "deg) scale(" + lerp(lerp(0.9, 0.96, span(t, T.page, 1.8)), 2.1, fill).toFixed(4) + ")"; $("#turn").style.opacity = 1 - clamp((t - WORLD - 0.05) / 0.22); $("#back").style.borderRadius = lerp(24, 0, fill) + "px"; }
    $("#turn").style.zIndex = 1;

    /* ---- the title ---- */
    show($("#title"), inTitle);
    if (inTitle) { card1(t, $("#title"), T.title); $("#title").style.transform = "translateY(" + (-io((t - T.page + 0.12) / 0.42) * 1100).toFixed(1) + "px)";
      var u = t - T.title; $("#title .cw").style.transform = "scale(" + (1 + 0.012 * u).toFixed(4) + ")"; $("#title .mark").style.transform = "scale(" + back((u - 0.06) / 0.42).toFixed(4) + ") rotate(" + ((1 - eout((u - 0.06) / 0.5)) * -16).toFixed(2) + "deg)";
      rise(tH, t, A.hub - 0.12, 0.05); $("#title .ul").style.transform = "scaleX(" + io((t - A.hub - 0.5) / 0.5).toFixed(4) + ")"; fade($("#title p"), eout((t - A.work + 0.75) / 0.45), 0, 26); }
    $("#title").style.zIndex = 3;

    /* ---- the end: it opens out of the cannon ---- */
    show($("#end"), inEnd); show($("#endt"), inEnd);
    if (inEnd) { card1(t, $("#end"), END); $("#end").style.clipPath = $("#endt").style.clipPath = "circle(" + (io((t - END + 0.35) / 0.55) * 2100).toFixed(1) + "px at 1728px 642px)"; var v = t - END;
      $("#endt .mark").style.transform = "scale(" + back((v + 0.05) / 0.42).toFixed(4) + ")"; rise(eH, t, END + 0.06, 0.035); fade($("#endt p"), eout((v - 0.5) / 0.4), 0, 22); fade($("#endt .url"), eout((v - 0.8) / 0.4), 0, 22); $("#endt .fine").style.opacity = eout((v - 1.1) / 0.4);
      $("#endtim").style.transform = "translateY(" + ((1 - back((v - 0.7) / 0.55)) * 520).toFixed(1) + "px) rotate(" + (-8 + Math.sin(v * 2) * 1.5).toFixed(2) + "deg)"; }
    if (inEnd) goodbye(t);
    $("#end").style.zIndex = 3; $("#paperrain").style.zIndex = 4; $("#endt").style.zIndex = 5; paper(t);

    /* ---- the caption: the line being spoken, until the next one or a beat after ---- */
    var cue = null; TL.cues.forEach(function(q, i){ var nx = TL.cues[i + 1], until = Math.min(q.t1 + 0.4, nx ? nx.t0 - 0.08 : q.t1 + 0.4); if (t >= q.t0 - 0.08 && t < until) cue = q; });
    var ca = cue && cue.shot !== "title" && !inEnd ? clamp((t - cue.t0 + 0.08) / 0.16) : 0, cf = $("#capf"), cs = $("#caps");
    if (cue && cf.firstElementChild.textContent !== cue.shown) cf.firstElementChild.textContent = cs.firstElementChild.textContent = cue.shown;
    cf.style.zIndex = 1; cs.style.zIndex = 5; cf.style.opacity = pip ? ca : 0; cs.style.opacity = pip ? 0 : ca; cf.style.transform = "translate(" + ((eout(ca) - 1) * 26).toFixed(1) + "px,-50%)"; cs.style.transform = "translate(-50%,-50%) translateY(" + ((1 - eout(ca)) * 14).toFixed(1) + "px)";

    /* ---- hits, and in and out of black ---- */
    var fl2 = $("#flash"), bl = $("#black"); fl2.style.zIndex = bl.style.zIndex = 6;
    fl2.style.opacity = Math.max(t >= T.title ? 0.85 * (1 - clamp((t - T.title) / 0.2)) : 0, t >= A.cannon ? 0.5 * (1 - clamp((t - A.cannon) / 0.12)) : 0, t >= A.new && t < T.asleep ? 0.75 * (1 - clamp((t - A.new) / 0.22)) : 0, t >= A.passed + 0.05 ? 0.16 * (1 - clamp((t - A.passed - 0.05) / 0.2)) : 0);
    bl.style.opacity = Math.max(1 - sm(t / 0.4), io((t - TL.dur + 0.75) / 0.65), 1 - clamp(Math.abs(t - T.close) / 0.12));
  };
}
