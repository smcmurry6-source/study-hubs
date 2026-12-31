/* Crown Harbor: the 26 pieces earned in the boards hub, for Timmy and his place (docs/boards/game/REWARDS.md has the list
   and how each is earned; sets.mjs CROWN_HARBOR and migration_v112.sql hold the same ids and names).
   Drawn again from nothing on 2026-12-31 (Sam): each piece is taken from the game's own pictures (hubs/boards/game/).
   - outfits: every one has its own outline and something in his hands, and no two share a jacket. The five kits keep the
     hat they wear in the game (tools/pocket/bake/hats.glsl). "lamp" is the Timmy of the game: headlamp and striped scarf.
   - yard: one small diorama for each region, built up to fill its plot, and the practice's own things.
   - home: the practice with its roof off, the way the game shows it. scene: the town on its stilts at sundown.
   Never sugar (Timmy is a tooth). No ids, gradients, filters, text, images or emoji: flat fills and ink outlines. */
export function pack(T){
  var K = T.K, P = T.P, D = T.D, D2 = T.D2, f = T.f, F = T.F, O = T.O, L = T.L, FO = T.FO, G = T.G, circ = T.circ, ell = T.ell, box = T.box, cyl = T.cyl, cone = T.cone, dome = T.dome, INK = T.INK;
  var move = T.T, onY = T.onY, onX = T.onX, rectUV = T.rectUV, archUV = T.archUV, tooth = T.tinyTooth, glow = T.glowAt;
  /* the harbor's colors: mint and cream (the scarf), coral, lamp gold, dusk plum and night blue */
  var MINT = "#6FD6B4", MINTD = "#2F9E85", CREAM = "#FFF4DC", CREAMD = "#E3D2B0", CORAL = "#EE6A56", CORALD = "#BF4238", GOLD = "#F6BE3C", GOLDD = "#C98A1E", GOLDL = "#FFE79A",
    LIT = "#FFE58A", NAVY = "#2C3A66", NAVYD = "#1D2748", PLUM = "#6E4A8E", PLUMD = "#4C3069", LILAC = "#B79BE6", LILACD = "#8B6CC4", TEAL = "#1F7F86", TEALD = "#145A64", SKY = "#7CCBF0", SKYD = "#3E87C4",
    STEEL = "#B4C1CE", STEELD = "#7C8B9B", STEELL = "#E6EDF3", WOOD = "#C98F58", WOODD = "#9A6335", WOODL = "#E8BA82", BARK = "#6B4326", MOSS = "#6FA854", MOSSD = "#477C3C", MOSSL = "#9CCB6E", WHITE = "#FFFFFF", SHADE = "#DCE4EC", BONE = "#F2EAD6", BONED = "#CFC2A6";
  function row(list, fn){ return list.map(fn).join(""); }
  function times(n, fn){ var s = ""; for (var i = 0; i < n; i++) s += fn(i); return s; }
  /* a stroke in a color with an ink edge */
  function inked(d, w, c, e){ return L(d, w + (e || 3.4)) + L(d, w, c); }
  /* a path with a hole in it (its second outline) */
  function holed(d, fill, sw){ return '<path fill-rule="evenodd" d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + sw + '"/>'; }
  function turn(x, y, a, s, k){ return '<g transform="translate(' + f(x) + " " + f(y) + ") rotate(" + f(a) + ")" + (k ? " scale(" + k + ")" : "") + '">' + s + "</g>"; }
  function tilt(x, y, a, s){ return '<g transform="rotate(' + f(a) + " " + f(x) + " " + f(y) + ')">' + s + "</g>"; }
  function spark(x, y, r, c){ return T.dmStar(x, y, r, c || GOLDL, ""); }
  function soft(x, y, r, c, op){ return row([1, .8, .6, .4], function(k){ return ell(x, y, r * k, r * k, c, 0, Math.round((op || .28) * 45) / 100); }); }
  function bez(a, b, c, e){ return function(t){ var u = 1 - t; return [0, 1].map(function(i){ return u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * e[i]; }); }; }
  /* a striped band along a curve (a scarf, a pole): w its half width at t, the stripes slanted by skew */
  function band(fn, w, n, cols, sw, skew){
    var side = function(t, m){ t = Math.max(0, Math.min(1, t)); var a = fn(Math.max(0, t - .01)), b = fn(Math.min(1, t + .01)), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1, q = fn(t), h = (typeof w === "function" ? w(t) : w) * m; return [q[0] - dy / l * h, q[1] + dx / l * h]; };
    var s = "", up = [], dn = [], i, k = skew || 0;
    for (i = 0; i <= 24; i++){ up.push(side(i / 24, 1)); dn.push(side(i / 24, -1)); }
    s += F(D2(up.concat(dn.reverse())), cols[0]);
    for (i = 0; i < n; i++) if (i % cols.length){ var a = i / n, b = (i + 1) / n, m = (a + b) / 2; s += F(D2([side(a, 1), side(m, 1), side(b, 1), side(b + k, -1), side(m + k, -1), side(a + k, -1)]), cols[i % cols.length]); }
    return s + (sw ? O(D2(up.concat(dn)), sw) : "");
  }

  /* ------------------------------------------------------------------ the outfits ---------------------------------- */
  /* Timmy's box is 200 x 262 (y from -30): eyes at y 84, mouth to 121, hands at (32, 119) and (168, 119), the gum's top from
     y 133 at his sides to 159 in the middle. Clothes hang over the gum, so they read as clothes. */
  var outfits = {};
  function wear(k, say, face, top, back, bare){ outfits["ch-" + k] = { say: say, face: face, top: top || "", back: back || "", noLoupes: bare }; }
  function mir(s){ return '<g transform="translate(200 0) scale(-1 1)">' + s + "</g>"; }
  function both(s){ return s + mir(s); }
  /* a sleeve to the wrist with its cuff, and a glove over the hand */
  function sleeve(c, d, cuff){ return FO("M62 101 C52 96 42 97 35 103 L40 126 C47 121 54 120 62 122 Z", c, 3) + F("M41 125 C47 121 54 120 61 121 L61 115 C52 114 46 115 39 119 Z", d) + FO("M37 100 C33 102 31 104 30 106 L35 127 C38 128 41 127 43 125 Z", cuff || c, 2.4); }
  function glove(c, d){ return FO("M41 103 C33 103 28 109 26 115 C23 124 31 131 40 127 C44 125 46 123 48 121 L46 103 Z", c, 3) + F("M27 119 C30 125 37 125 46 119 L47 121 C43 126 39 128 35 128 C30 128 27 124 27 119 Z", d) + L("M34 112 Q37 113 38 116", 1.6); }
  function button(x, y, c, r){ return circ(x, y, r || 3, c, 1.6) + circ(x - .8, y - .9, .8, WHITE); }

  /* Linwood's headlamp, as he wears it in the game: a leather band, the lamp off to one side, the striped scarf */
  wear("lamp", ["A. L. is scratched inside the band.", "Every pocket needs a little light.", "The scarf came with the job."],
    band(bez([60, 138], [48, 150], [52, 172], [32, 190]), function(t){ return 10 + t * 2; }, 9, [MINT, CREAM], 3, .06) + times(5, function(i){ return L("M" + f(22 + i * 5) + " " + f(184 + i * 2.6) + " l-4 9", 4.4) + L("M" + f(22 + i * 5) + " " + f(184 + i * 2.6) + " l-4 9", 1.8, i % 2 ? MINT : CREAM); }) +
      band(bez([43, 118], [58, 150], [142, 150], [157, 118]), 12, 15, [CREAM, MINT], 3.4, .035) + F("M44 124 C64 158 138 158 157 124 L152 131 C134 164 66 164 48 131 Z", INK, .13) +
      FO("M53 131 C60 126 72 130 74 138 C75 147 66 153 58 150 C50 147 48 137 53 131 Z", MINT, 3) + L("M55 137 Q63 136 70 143", 1.8, MINTD),
    L("M100 44 V38", 7) + inked("M50 53 Q100 66 150 53", 9.5, "#A8683A") + L("M54 51 Q100 63 146 51", 1.4, "#E0A36C") + L("M55 57 Q100 69 145 57", 1.3, BARK) +
      FO("M56 47 h11 v14 h-11 z", "#D9A441", 2.4) + L("M59.6 51 h4 v6.4 h-4 z", 1.5) +
      soft(100, 47, 27, LIT, .34) + FO("M84 42 H116 L120 65 H80 Z", BARK, 3) + circ(100, 52, 16.5, STEELD, 3.4) + circ(100, 52, 12.8, GOLD, 2.2) + circ(100, 52, 9.4, "#FFF3B8") + circ(100, 52, 5.2, WHITE) + L("M91.6 46 Q94.6 41 99 41", 2.4, WHITE) +
      row([-44, -15, 15, 44], function(q){ var a = q * Math.PI / 180, r = Math.abs(q) > 20 ? 25 : 29; return inked("M" + f(100 + Math.sin(a) * r) + " " + f(48 - Math.cos(a) * r) + " L" + f(100 + Math.sin(a) * (r + 10)) + " " + f(48 - Math.cos(a) * (r + 10)), 3.6, GOLD, 2.6); }));

  /* The Hygienist: a gathered paper cap, and two scalers as tall as he is, crossed on his back */
  var scaler = function(tip, c, d){ return inked("M0 40 V-40", 8, STEEL) + FO("M-6.5 40 H6.5 V-22 H-6.5 Z", c, 3) + F("M1.6 39 H5 V-21 H1.6 Z", d) + times(6, function(i){ return L("M-5.6 " + (-14 + i * 6) + " H5.6", 1.8, INK, .55); }) + L("M-3 20 V38", 2, WHITE, .6) + FO("M-4.6 -22 H4.6 L2.6 -40 H-2.6 Z", STEELL, 2.4) + tip; };
  wear("hygienist", ["Two scalers. One for each quadrant I'm nervous about.", "Third one's free.", "Subgingival is my middle name."],
    both(sleeve(TEAL, TEALD, MINT) + glove(LILAC, LILACD)) +
      FO("M53 112 C70 124 130 124 147 112 C152 128 164 136 170 150 C172 164 168 172 163 178 C126 188 74 188 37 178 C32 172 28 164 30 150 C36 136 48 128 53 112 Z", TEAL, 3.6) + F("M147 113 C152 128 164 136 170 150 C172 164 168 172 163 178 C150 182 138 184 126 185 C142 166 146 138 136 117 Z", TEALD) +
      FO("M66 116 L100 146 L134 116 L143 114 L100 158 L57 114 Z", MINT, 2.6) + F("M70 118 L100 143 L130 118 C112 122 88 122 70 118 Z", CREAM) + O("M70 118 L100 143 L130 118", 2) +
      row([[46, 162], [60, 173], [84, 168], [150, 172], [70, 152], [112, 178]], function(q, i){ return circ(q[0], q[1], i % 2 ? 2.4 : 3.4, MINT) + circ(q[0] - .9, q[1] - .9, .9, WHITE); }) +
      FO("M114 156 H146 V171 Q146 176 141 176 H119 Q114 176 114 171 Z", TEAL, 2.4) + L("M115 160 H145", 2, MINT) + inked("M122 157 V143", 3, CORAL, 2.4) + inked("M130 157 V139", 3, CREAM, 2.4) + tooth(137, 168, 1, WHITE),
    FO("M50 46 C36 40 34 26 46 20 C44 4 64 -4 76 2 C84 -14 114 -15 123 1 C138 -6 156 4 154 19 C167 26 164 41 150 46 C120 54 80 54 50 46 Z", "#7FD8E4", 3.8) +
      F("M123 1 C138 -6 156 4 154 19 C167 26 164 41 150 46 C140 49 128 50 118 51 C138 38 140 16 123 1 Z", "#4FB3C6") +
      L("M62 42 C54 32 56 22 60 16 M76 45 C70 30 74 12 80 6 M124 45 C130 30 126 14 120 8 M138 42 C146 32 146 24 142 16", 2.2, "#2F8FA6") + L("M50 30 C48 22 54 14 62 13", 4, WHITE, .8) +
      FO("M47 42 C80 54 120 54 153 42 C157 47 156 52 152 55 C120 65 80 65 48 55 C44 52 43 47 47 42 Z", WHITE, 3.2) + F("M118 51.4 C132 50 144 47 153 42 C157 47 156 52 152 55 C140 59 128 61 116 62 Z", "#CFE3EA") + L("M60 50 v6 M74 53 v7 M88 54.6 v7 M112 54.6 v7 M126 53 v7 M140 50 v6", 1.4, INK, .35) +
      tooth(100, 24, 3.1, WHITE),
    turn(100, 118, 47, scaler(L("M0 -40 V-54 Q1 -68 -14 -67", 7.4) + L("M0 -40 V-54 Q1 -68 -14 -67", 3.6, STEELL), CORAL, CORALD), 1.62) +
      turn(100, 118, -47, scaler(L("M0 -40 L5 -52 L-4 -61 Q-8 -68 2 -73", 7.4) + L("M0 -40 L5 -52 L-4 -61 Q-8 -68 2 -73", 3.6, STEELL), MINT, MINTD), 1.62));

  /* Crystal climber: a parka with its furred hood up, goggles on top, an ice axe and a piece of the mountain */
  var ring = T.lumps(100, 86, 60, 5, 19, .86) + " " + T.lumps(100, 88, 45, 9, 15, .84);
  wear("climber", ["The peak has four cusps. I checked.", "Never lick an icicle. Trust me.", "Enamel is the hardest thing I know."],
    both(sleeve("#E8703A", "#B94E22", NAVY)) +
      FO("M46 116 C30 128 22 142 22 158 C22 172 26 180 32 184 C74 196 126 196 168 184 C174 180 178 172 178 158 C178 142 170 128 154 116 Z", "#E8703A", 3.8) + F("M150 117 C170 128 178 142 178 158 C178 172 174 180 168 184 C152 189 136 191 120 192 C146 174 152 142 140 124 Z", "#B94E22") +
      L("M26 162 C70 178 130 178 174 162", 2.4, "#8F3A18") + L("M100 140 V191", 5) + L("M100 140 V191", 2.2, GOLD) + FO("M97 150 h6 v9 h-6 z", GOLD, 1.6) +
      FO("M114 170 L142 166 L143 181 L115 185 Z", "#F08A54", 2.2) + L("M114 175 L142 171", 1.6, "#8F3A18") +
      band(bez([44, 124], [70, 172], [104, 176], [140, 188]), 6, 26, ["#F6D27A", "#D99B3A"], 2.8, .02) +
      holed("M100 6 C94 6 90 0 78 0 C46 0 26 34 28 82 C29 112 38 134 52 142 C80 154 120 154 148 142 C162 134 171 112 172 82 C174 34 154 0 122 0 C110 0 106 6 100 6 Z M100 42 C70 42 49 62 49 88 C49 114 72 132 100 132 C128 132 151 114 151 88 C151 62 130 42 100 42 Z", "#E8703A", 3.8) +
      F("M122 1 C152 1 172 34 171 82 C170 112 161 134 147 141 C140 144 134 146 128 147 C158 118 160 40 122 1 Z", "#B94E22") + L("M40 60 C42 38 52 22 64 14", 4.6, "#FFB48A", .9) +
      holed(ring, "#FFF1D8", 3) + L("M52 64 q4 -1 6 3 M142 64 q-3 0 -5 4 M46 96 q5 -1 7 2 M154 96 q-5 -1 -7 2 M76 134 q1 -4 5 -4 M124 134 q-1 -4 -5 -4", 1.8, "#D8BC90") +
      inked("M172 196 L182 52", 5.4, WOODL, 4) + L("M172 188 L175 148", 5.4, NAVY) + FO("M160 58 Q172 40 198 44 L190 50 L189 58 Q176 54 162 64 Z", STEELL, 3) + F("M176 47 Q186 43 198 44 L190 50 L189 58 Q182 55 176 55 Z", STEELD) +
      soft(28, 116, 24, SKY, .3) + turn(28, 124, -14, FO("M-15 8 L-18 -12 L-11 -25 L-4 -12 L-4 8 Z", SKY, 2.6) + F("M-11 -25 L-4 -12 L-4 8 L-10 8 Z", SKYD) + FO("M4 8 L4 -8 L10 -18 L16 -8 L14 8 Z", SKY, 2.6) + F("M10 -18 L16 -8 L14 8 L9 8 Z", SKYD) + FO("M-7 10 L-8 -22 L0 -40 L8 -22 L7 10 Z", "#B6EBFF", 2.8) + F("M0 -40 L8 -22 L7 10 L1 10 Z", SKY) + L("M-4 -20 V0", 2.4, WHITE)),
    inked("M36 40 Q100 14 164 40", 7, NAVY) + FO("M54 34 C54 22 64 17 78 16 C90 15 96 20 100 24 C104 20 110 15 122 16 C136 17 146 22 146 34 C146 44 138 48 124 47 C110 46 106 40 100 37 C94 40 90 46 76 47 C62 48 54 44 54 34 Z", STEELL, 3.2) +
      FO("M60 33 C60 26 67 22 78 21.6 C88 21.4 93 26 93 31 C93 38 86 42 76 42 C66 42 60 40 60 33 Z M140 33 C140 26 133 22 122 21.6 C112 21.4 107 26 107 31 C107 38 114 42 124 42 C134 42 140 40 140 33 Z", "#3FA9E0", 2.2) + L("M67 36 L76 25 M74 38 L82 28 M114 36 L123 25 M121 38 L129 28", 3, WHITE, .85), "");

  /* Gondolier: the boater and its ribbons, a red neckerchief, a long oar and the boat's lantern */
  wear("gondolier", ["I row standing up. It's mostly showing off.", "Mind the bridge! And the other bridge.", "Four canals, and I know where the last one is."],
    both(sleeve(CREAM, CREAMD, NAVY)) + both(L("M52 98 L49 121", 4.6, NAVY)) +
      FO("M53 112 C70 124 130 124 147 112 C152 126 162 136 168 150 C170 160 168 168 164 172 C126 182 74 182 36 172 C32 168 30 160 32 150 C38 136 48 126 53 112 Z", CREAM, 3.6) +
      L("M40 142 C74 160 126 160 160 142 M34 157 C74 173 126 173 166 157", 6.4, NAVY) + F("M147 113 C152 126 162 136 168 150 C170 160 168 168 164 172 C150 176 138 178 126 179 C142 162 146 138 136 117 Z", INK, .13) +
      FO("M34 164 C76 180 124 180 166 164 L165 176 C124 192 76 192 35 176 Z", CORAL, 3) + FO("M56 176 L46 206 L58 202 L64 210 L72 180 Z", CORAL, 2.6) + L("M60 182 L56 199", 1.8, CORALD) +
      FO("M52 110 C72 126 128 126 148 110 L146 120 C128 138 72 138 54 120 Z", CORAL, 3) + FO("M98 128 L84 152 L97 148 L104 157 L108 130 Z", CORAL, 2.6) + FO("M93 124 Q101 120 109 125 Q111 133 103 136 Q94 135 93 124 Z", "#FF8A72", 2.4) + row([[66, 122], [80, 127], [122, 126], [136, 120]], function(q){ return circ(q[0], q[1], 1.9, CREAM); }) +
      inked("M150 214 L190 -22", 6.6, WOOD, 4) + L("M156 170 L186 -6", 1.8, WOODL) + FO("M158 160 L170 162 L166 206 Q160 224 146 218 Q140 212 146 198 Z", CREAM, 3) + F("M164 161 L170 162 L166 206 Q161 222 150 219 Z", CORAL) + L("M156 170 L149 208", 1.8, WOODD) + row([.36, .42], function(t){ return L("M" + f(150 + 40 * t - 5) + " " + f(214 - 236 * t) + " l10 1.7", 4, GOLD); }) +
      soft(30, 142, 25, LIT, .32) + L("M30 118 V126", 3) + FO("M22 130 Q30 119 38 130 Z", TEAL, 2.4) + FO("M20 130 H40 L37 155 H23 Z", LIT, 2.8) + L("M30 131 V154 M22 142 H38", 1.6) + FO("M21 155 H39 V160 H21 Z", TEAL, 2.4) + circ(30, 162.5, 2.2, GOLD, 1.4),
    move(0, 28, tilt(100, 10, -5, FO("M26 10 C26 0 60 -4 100 -4 C140 -4 174 0 174 10 C174 20 140 24 100 24 C60 24 26 20 26 10 Z", "#F2CC74", 3.8) + F("M174 10 C174 20 140 24 100 24 C60 24 30 20 26 12 C60 20 140 19 174 10 Z", "#C99538") +
      FO("M56 8 L60 -34 C62 -42 138 -42 140 -34 L144 8 C132 15 68 15 56 8 Z", "#F7D88C", 3.6) + F("M118 -40 C132 -39 139 -37 140 -34 L144 8 C138 11 130 12 120 13 C128 -4 128 -24 118 -40 Z", "#D6A548") + ell(100, -34.5, 39, 5.6, "#FBE6AE", 2.2) +
      L("M66 -26 l6 10 M80 -24 l6 10 M94 -23.4 l6 10 M108 -23.6 l6 10", 1.6, "#C99538", .8) + FO("M57.6 -8 C84 0 116 0 142.4 -8 L144 7 C118 15 82 15 56 7 Z", CORAL, 2.8) + L("M64 -2 C88 5 112 5 136 -2", 1.8, "#FF9C86") +
      FO("M140 -4 Q160 -14 184 0 L176 5 L186 14 Q164 12 143 6 Z", CORAL, 2.8) + FO("M139 -7 h9 v14 h-9 z", "#FF8A72", 2.4))));

  /* The Prosthodontist: a gold crown, the dental kind, a leather apron, a shade guide and a crown hot from the furnace */
  wear("prosthodontist", ["Heavy is the head. Eighteen karats.", "Shade A2. I'd know it anywhere.", "It fits. It always fits. Mostly."],
    both(sleeve(CREAM, CREAMD, CREAM) + L("M38 104 L42 124", 2, CREAMD)) +
      FO("M53 112 C70 124 130 124 147 112 C152 126 160 134 166 146 C168 156 166 164 162 168 C126 178 74 178 38 168 C34 164 32 156 34 146 C40 134 48 126 53 112 Z", CREAM, 3.6) +
      both(FO("M62 114 L72 117 L76 136 L64 134 Z", "#8A5230", 2.6)) + FO("M64 130 C86 138 114 138 136 130 L140 146 C152 150 158 160 160 176 C162 190 158 198 154 202 C120 212 80 212 46 202 C42 198 38 190 40 176 C42 160 48 150 60 146 Z", "#A8683A", 3.6) +
      F("M136 131 L140 146 C152 150 158 160 160 176 C162 190 158 198 154 202 C140 206 128 208 116 209 C138 188 140 156 126 134 Z", "#7E4824") + L("M68 137 C88 143 112 143 132 137 M46 172 C44 184 46 192 50 197", 1.7, "#E3AC78") + both(button(69, 133, GOLD, 3.4)) +
      FO("M74 166 H126 V188 Q126 193 121 193 H79 Q74 193 74 188 Z", "#B97A48", 2.6) + L("M75 171 H125 M100 171 V192", 1.6, "#7E4824") + inked("M84 167 L81 148", 3.4, STEELL, 2.6) + inked("M92 167 V145 l4 -4", 3, GOLD, 2.6) + inked("M112 167 L116 150", 4, CORAL, 2.6) +
      /* the shade guide, a fan of four */
      row([-52, -26, 0, 26], function(a, i){ return turn(32, 126, a - 6, L("M0 0 V-14", 4) + L("M0 0 V-14", 1.6, STEELL) + FO("M-6 -14 C-7 -26 -5 -34 0 -34 C5 -34 7 -26 6 -14 Q0 -10 -6 -14 Z", ["#FFFDF4", "#FFF3D2", "#F8E4B4", "#EBCF94"][i], 2.4) + L("M-3 -28 V-20", 1.6, WHITE)); }) + circ(32, 126, 5, GOLD, 2.4) +
      /* tongs, and the crown at their end */
      inked("M170 118 L183 88 M170 118 L172 84", 3.8, STEEL, 3) + soft(180, 72, 24, "#FFB03A", .32) + turn(180, 74, 8, FO("M-13 8 C-15 -2 -14 -12 -7 -13 Q-3 -13 0 -9 Q3 -13 7 -13 C14 -12 15 -2 13 8 Q0 13 -13 8 Z", GOLD, 2.8) + F("M7 -13 C14 -12 15 -2 13 8 Q8 10 4 10 Q10 -2 7 -13 Z", "#F08A2C") + L("M-9 -2 Q-9 -8 -6 -9", 2.4, WHITE)) + L("M166 60 q-3 -5 0 -9 M195 58 q3 -5 0 -9", 2.2, "#FFB03A"),
    FO("M50 44 C40 24 40 -2 56 -12 C70 -20 82 -10 88 0 C94 -4 106 -4 112 0 C118 -10 130 -20 144 -12 C160 -2 160 24 150 44 C120 54 80 54 50 44 Z", GOLD, 4) +
      F("M144 -12 C160 -2 160 24 150 44 C138 48 126 50 114 51 C136 34 140 6 130 -14 C135 -16 140 -15 144 -12 Z", "#E0922A") + F("M88 0 C94 -4 106 -4 112 0 C110 10 106 16 100 20 C94 16 90 10 88 0 Z", "#D9901F", .8) + L("M88 0 C90 10 94 16 100 20 C106 16 110 10 112 0 M100 20 V34 M100 20 L86 28 M100 20 L114 28", 2.4, "#9C5E12") +
      L("M52 20 C50 6 54 -4 62 -6", 6, WHITE, .9) + circ(54, 29, 3, WHITE) +
      FO("M47 38 C80 50 120 50 153 38 C156 43 155 49 152 52 C120 62 80 62 48 52 C45 49 44 43 47 38 Z", GOLDL, 3.2) + F("M116 48.6 C130 47 143 43.6 153 38 C156 43 155 49 152 52 C140 56 128 58 116 59 Z", GOLD) + spark(168, -8, 12, GOLDL) + spark(178, 14, 6, GOLDL) + spark(32, 2, 8, GOLDL));

  /* Firefly keeper: a mushroom for a hat with its lights on, a cloak of leaves, and a jar on a crook */
  var leaf = function(x, y, a, c, k){ return turn(x, y, a, FO("M0 -4 C10 0 11 14 0 26 C-11 14 -10 0 0 -4 Z", c, 2.6) + L("M0 2 V19", 1.4, MOSSD), k); };
  wear("keeper", ["Lid's open. They just like it in there.", "This hat grew on me.", "Shh. The frogs are warming up."],
    row([[30, 146, 28], [46, 156, 18], [64, 164, 9], [82, 168, 4], [100, 169, 0], [118, 168, -4], [136, 164, -9], [154, 156, -18], [170, 146, -28]], function(q, i){ return leaf(q[0], q[1], q[2], i % 2 ? "#5B9248" : "#4A7F40", 1.25); }) +
      row([[36, 128, 34], [50, 138, 22], [66, 146, 12], [84, 150, 5], [100, 151, 0], [116, 150, -5], [134, 146, -12], [150, 138, -22], [164, 128, -34]], function(q, i){ return leaf(q[0], q[1], q[2], i % 2 ? MOSSL : MOSS, 1.1); }) +
      row([[46, 112, 40], [58, 122, 26], [74, 129, 12], [91, 132, 4], [109, 132, -4], [126, 129, -12], [142, 122, -26], [154, 112, -40]], function(q, i){ return leaf(q[0], q[1], q[2], i % 2 ? "#B7DC84" : MOSSL, .95); }) +
      FO("M90 134 C86 124 98 121 100 129 C102 121 114 124 110 134 C107 141 102 143 100 146 C98 143 93 141 90 134 Z", CORAL, 2.6) + circ(96, 130, 1.6, WHITE) +
      L("M166 214 L172 70 C174 42 200 44 197 64 C196 71 188 72 187 66", 9.4) + L("M166 214 L172 70 C174 42 200 44 197 64 C196 71 188 72 187 66", 5.4, WOOD) + L("M168 190 L172 84", 1.6, WOODL) + FO("M160 116 q10 -6 18 1 q1 8 -7 10 q-10 1 -11 -11 z", WHITE, 3) +
      soft(187, 98, 27, "#F4F58A", .34) + L("M187 68 V78", 2.4) + FO("M179 78 H195 V84 H179 Z", GOLD, 2.4) + FO("M178 84 H196 C202 90 202 114 196 120 H178 C172 114 172 90 178 84 Z", "#D6F2E2", 2.8) + row([[183, 96], [191, 104], [184, 111]], function(q){ return circ(q[0], q[1], 4.6, "#F4F58A") + circ(q[0], q[1], 2, WHITE); }) + L("M177 93 V108", 2.2, WHITE) +
      row([[22, 88], [12, 122], [30, 62]], function(q){ return soft(q[0], q[1], 8, "#F4F58A", .5) + circ(q[0], q[1], 2.6, "#FFFFC8", 1.2); }),
    FO("M52 40 C70 48 130 48 148 40 L146 54 C126 60 74 60 54 54 Z", "#F2DDB8", 3) + FO("M12 38 C14 26 60 22 100 22 C140 22 186 26 188 38 C186 50 142 54 100 54 C58 54 14 50 12 38 Z", "#F9D9A0", 3.6) +
      times(15, function(i){ var x = 26 + i * 10.6; return L("M" + f(x) + " " + f(48 - Math.abs(i - 7) * .7) + " L" + f(100 + (x - 100) * .62) + " 36", 1.5, "#C98F4A"); }) +
      FO("M12 38 C6 2 46 -27 100 -27 C154 -27 194 2 188 38 C176 30 162 40 150 32 C138 26 126 38 112 32 C100 27 90 38 76 32 C64 27 52 38 40 31 C30 28 20 32 12 38 Z", "#C0588C", 3.8) +
      F("M118 -26 C164 -20 193 6 188 38 C176 30 162 40 150 32 C144 29 138 30 132 32 C158 14 150 -14 118 -26 Z", "#8E3A6C") + L("M26 12 C34 -4 50 -14 66 -18", 5, "#EE9CC0", .9) +
      ell(68, 4, 14, 10, "#FFEBC8", 2.4) + ell(108, -10, 11, 7, "#FFEBC8", 2.4) + ell(142, 10, 12, 10, "#FFEBC8", 2.4) + ell(102, 18, 8, 5, "#FFEBC8", 2.2) + ell(38, 20, 6.4, 5, "#FFEBC8", 2.2) + ell(170, 22, 5, 5, "#FFEBC8", 2) +
      row([[24, 45], [46, 50], [70, 53], [100, 54], [130, 53], [154, 50], [176, 45]], function(q){ return soft(q[0], q[1], 8, LIT, .4) + circ(q[0], q[1], 3.6, "#FFF6B0", 1.8); }));

  /* The Surgeon: a flat cap tied at the back, a wrapped gown, a film that glows like the Caverns, and a handpiece */
  wear("surgeon", ["Scrubbed to the elbow. I don't have elbows.", "I'm sure. Three times as sure.", "Read the film first. Always."],
    FO("M54 108 C36 112 24 132 20 156 C18 176 22 192 28 196 C74 210 126 210 172 196 C178 192 182 176 180 156 C176 132 164 112 146 108 C130 122 70 122 54 108 Z", "#3FB98A", 3.8) +
      F("M146 109 C164 113 176 132 180 156 C182 176 178 192 172 196 C156 201 140 204 124 205 C150 184 154 144 136 115 Z", "#258663") + L("M126 119 C134 150 124 184 106 206", 2.4, "#1B6B50") + L("M36 160 C34 176 36 184 40 192 M60 170 C58 184 60 194 62 200", 2, "#258663") +
      inked("M30 168 C74 186 120 184 158 170", 5.4, MINT, 3) + FO("M150 170 Q140 160 134 168 Q138 176 150 172 Q148 184 158 184 Q162 176 154 171 Z", MINT, 2.4) +
      both(sleeve("#3FB98A", "#258663", "#CFF5E4") + glove("#FFF0B8", "#E0C56C")) +
      L("M52 92 C54 108 62 118 72 124 M148 92 C146 108 138 118 128 124", 2.4, "#CFF5E4") + FO("M70 121 C88 128 112 128 130 121 C134 132 128 146 118 150 C106 154 94 154 82 150 C72 146 66 132 70 121 Z", "#CFF5E4", 3) + F("M130 121 C134 132 128 146 118 150 C112 152 106 153 100 153 C116 146 120 134 118 125 Z", "#93D9BC") + L("M74 130 C90 136 110 136 126 130 M76 139 C90 145 110 145 124 139", 1.7, "#4FAF8C") +
      /* the film */
      soft(26, 98, 32, SKY, .3) + turn(26, 100, -9, FO("M-22 -28 H22 V26 H-22 Z", NAVYD, 3) + F("M-18 -24 H18 V22 H-18 Z", "#29508C") + F("M-18 8 C-8 3 8 3 18 8 V22 H-18 Z", "#6FA9DA") + F("M-10 -18 C-3 -21 3 -21 10 -18 C14 -8 9 0 8 16 C6 20 3 18 3 8 Q0 2 -3 8 C-3 18 -6 20 -8 16 C-9 0 -14 -8 -10 -18 Z", "#D8F1FF") + F("M-3 -8 H3 L2 0 L4 12 L1 2 H-1 L-4 12 L-2 0 Z", "#29508C") + L("M-15 -20 L-15 -8", 2, WHITE, .7)) +
      /* the handpiece */
      inked("M196 176 C192 160 184 150 180 138", 4, NAVY, 3) + turn(172, 112, -16, FO("M-7 26 L-8 -14 H8 L7 26 Z", STEEL, 3) + F("M1 26 L2 -14 H8 L7 26 Z", STEELD) + L("M-7 4 H7 M-7 10 H7 M-7 16 H7", 1.8, INK, .5) + FO("M-9 -14 H9 V-20 H-9 Z", GOLD, 2.4) + FO("M-6 -20 L-4 -40 H10 V-28 L6 -20 Z", STEELL, 2.8) + inked("M8 -34 H20", 2.4, STEELL, 2.6) + circ(22, -34, 3.6, STEELL, 1.8)) +
      row([[190, 62, 9], [196, 82, 6], [176, 56, 5]], function(q){ return spark(q[0], q[1], q[2], "#A6ECFF"); }),
    both("") + FO("M52 44 C40 40 28 28 16 30 C22 38 18 42 10 48 C24 50 38 58 50 54 Z", "#2C9C72", 3) + FO("M52 50 C42 54 34 66 22 72 C36 76 50 66 56 56 Z", "#3FB98A", 3) +
      FO("M51 48 C49 34 52 20 58 12 C80 4 120 4 142 12 C148 20 151 34 149 48 C120 57 80 57 51 48 Z", "#46C294", 3.8) + F("M142 12 C148 20 151 34 149 48 C140 51 128 53 117 53.6 C132 42 136 24 126 7 C132 8 138 10 142 12 Z", "#2C9C72") + F("M60 12 C82 5 118 5 140 12 C120 19 80 19 60 12 Z", "#7FE0B8") + O("M58 12 C80 20 120 20 142 12", 2.2) +
      L("M57 38 C56.6 30 58 24 61 20", 4.2, WHITE, .75) + L("M76 22 C73 30 73 38 75 44 M124 22 C127 30 127 38 125 44", 2, "#2C9C72") + FO("M50 41 C80 51 120 51 150 41 L151 53 C120 62 80 62 49 53 Z", "#2C9C72", 3) + L("M56 48.6 C84 56 116 56 144 48.6", 1.8, MINT) + circ(50, 49, 6.6, "#46C294", 3));

  /* The Pharmacist: a pillbox hat with the pill on it, a bandolier of tinctures, a mortar and a bubbling flask */
  var vial = function(x, y, a, c){ return turn(x, y, a, FO("M-4.6 -9 H4.6 V9 Q4.6 14 0 14 Q-4.6 14 -4.6 9 Z", "#E8F6FA", 2.2) + F("M-3.4 -1 H3.4 V9 Q3.4 12.6 0 12.6 Q-3.4 12.6 -3.4 9 Z", c) + FO("M-5.4 -14 H5.4 V-8 H-5.4 Z", WOODL, 2) + L("M-2 1 V8", 1.4, WHITE)); };
  wear("pharmacist", ["Check it twice. Then check it with me.", "One of these is just tea.", "Take with water. Not with other wizards."],
    both(sleeve(WHITE, SHADE, CORAL)) +
      FO("M53 112 C70 124 130 124 147 112 C154 126 166 138 172 156 C176 174 172 186 166 190 C126 202 74 202 34 190 C28 186 24 174 28 156 C34 138 46 126 53 112 Z", WHITE, 3.8) + F("M147 113 C154 126 166 138 172 156 C176 174 172 186 166 190 C150 195 136 197 120 198 C146 178 150 144 136 117 Z", SHADE) +
      FO("M62 114 C84 126 116 126 138 114 L136 124 C116 134 84 134 64 124 Z", CORAL, 2.6) + L("M70 134 C66 156 66 178 70 196", 2) + row([146, 162, 178], function(y){ return button(61, y, GOLD, 3); }) +
      inked("M50 124 C76 158 116 176 160 184", 15, "#8A5230", 4) + L("M55 121 C80 152 118 169 162 177 M46 130 C72 164 112 183 158 191", 1.4, "#D79A66") +
      vial(66, 141, -46, "#EE6A56") + vial(84, 155, -38, GOLD) + vial(103, 166, -30, "#52C79C") + vial(123, 174, -24, SKYD) + vial(143, 180, -20, LILACD) +
      /* the mortar and pestle */
      inked("M34 112 L16 80", 7, BONE, 3.4) + circ(15.4, 78, 6, BONE, 2.6) + FO("M6 108 H54 C54 126 47 136 41 139 L44 146 H16 L19 139 C13 136 6 126 6 108 Z", "#7FB8C8", 3) + F("M42 108 H54 C54 126 47 136 41 139 L44 146 H32 C42 136 44 122 42 108 Z", "#4F8A9E") + FO("M3 103 H57 V110 H3 Z", "#A9D6E2", 2.8) + tooth(27, 124, 1.7, WHITE) + L("M12 116 Q12 124 17 130", 2.2, WHITE, .8) +
      /* the flask */
      soft(176, 124, 28, LILAC, .32) + FO("M170 92 H182 V108 C194 112 200 122 198 132 C196 144 186 150 176 150 C166 150 156 144 154 132 C152 122 158 112 170 108 Z", "#EAF6FB", 3) + F("M156 126 C164 122 172 130 180 126 C187 122 193 124 196.6 126 C198 140 186 148 176 148 C166 148 154 140 156 126 Z", "#9A6BE0") + F("M186 124 C190 123 194 124 196.6 126 C198 140 186 148 176 148 C188 142 190 132 186 124 Z", "#6E44B4") + circ(168, 134, 2.6, WHITE) + circ(178, 138, 2, WHITE) + circ(174, 128, 1.6, WHITE) + FO("M167 87 H185 V94 H167 Z", WOODL, 2.6) + L("M160 120 Q162 115 166 113", 2.4, WHITE) +
      circ(176, 78, 4, "#C9ABF5", 1.8) + circ(186, 68, 2.8, "#C9ABF5", 1.6) + circ(172, 62, 2.2, "#C9ABF5", 1.4),
    FO("M52 46 L54 12 C56 4 144 4 146 12 L148 46 C120 55 80 55 52 46 Z", WHITE, 3.8) + F("M118 6 C136 7 145 9 146 12 L148 46 C138 49 128 51 116 52 C126 38 126 20 118 6 Z", SHADE) + ell(100, 11.6, 46, 6.6, "#F4F8FB", 2.4) +
      FO("M51 34 C80 45 120 45 149 34 L150 52 C120 62 80 62 50 52 Z", CORAL, 3.2) + F("M116 42 C130 40.6 141 37.6 149 34 L150 52 C140 56 128 58 116 59 Z", CORALD) + L("M60 43 C70 46 78 47 88 48", 2, "#FF9C86") + FO("M96 41 h8 v6 h6 v8 h-6 v6 h-8 v-6 h-6 v-8 h6 z", WHITE, 2) +
      turn(101, -7, -14, FO("M0 -14 H26 A14 14 0 0 1 26 14 H0 Z", CREAM, 3.4) + F("M0 5 H33 A14 14 0 0 1 26 14 H0 Z", CREAMD) + FO("M0 -14 H-26 A14 14 0 0 0 -26 14 H0 Z", CORAL, 3.4) + F("M0 5 H-37 A14 14 0 0 0 -26 14 H0 Z", CORALD) + L("M-28 -7 H-8 M6 -7 H22", 3.4, WHITE, .9)));

  /* The Guardian: the plumed helmet, plate and the fair's own stripes, a tooth on his shield and a jousting pole */
  wear("guardian", ["Half my Block, always in reserve.", "None shall pass without flossing.", "The horse is on the carousel. It's fine."],
    both(sleeve(STEEL, STEELD, GOLD)) +
      FO("M56 128 C82 140 118 140 144 128 L156 192 L142 200 L128 194 L114 204 L100 197 L86 204 L72 194 L58 200 L44 192 Z", CREAM, 3.4) + row([[58, 132, 74, 137, 72, 194, 58, 200, 51, 196], [90, 138, 106, 138.6, 107, 200, 100, 197, 88, 203], [124, 136, 138, 131, 149, 196, 142, 200, 130, 195]], function(q){ return F("M" + q[0] + " " + q[1] + " L" + q[2] + " " + q[3] + " L" + q[4] + " " + q[5] + " L" + q[6] + " " + q[7] + " L" + q[8] + " " + q[9] + " Z", LILACD); }) + O("M56 128 C82 140 118 140 144 128 L156 192 L142 200 L128 194 L114 204 L100 197 L86 204 L72 194 L58 200 L44 192 Z", 3.4) +
      FO("M53 112 C70 124 130 124 147 112 C152 126 150 142 142 150 C124 162 76 162 58 150 C50 142 48 126 53 112 Z", STEEL, 3.6) + F("M147 113 C152 126 150 142 142 150 C132 156 118 159 104 159 C126 148 134 132 128 119 Z", STEELD) + L("M100 122 V158", 2, STEELD) + L("M60 128 C60 138 64 144 70 148", 3, WHITE, .85) + L("M58 150 C76 162 124 162 142 150", 5.4) + L("M58 150 C76 162 124 162 142 150", 2.4, GOLD) +
      both(FO("M66 103 C54 90 32 94 26 110 C38 110 52 114 62 124 Z", STEELL, 3.2) + FO("M60 116 C48 106 34 106 26 111 C27 117 29 121 32 124 C42 119 52 121 60 127 Z", STEEL, 2.8) + L("M64 101 C54 92 38 94 31 104", 2.4, GOLD) + circ(52, 107, 2.2, GOLD, 1.3)) +
      /* the pole */
      band(bez([26, 206], [30, 150], [36, 40], [40, -14]), 5, 22, [CREAM, CORAL], 2.8, .03) + FO("M32 -10 L41 -25 L49 -9 Z", GOLD, 2.8) + circ(40, -10, 4.6, GOLD, 2.4) + FO("M37 6 Q20 -3 4 9 L12 16 L3 26 Q18 24 34 32 Z", LILACD, 2.8) + tooth(23, 15, 1.3, WHITE) + FO("M22 116 q12 -7 20 1 q1 9 -8 11 q-12 1 -12 -12 z", STEELL, 3) +
      /* the shield */
      FO("M138 114 C152 114 160 110 168 104 C176 110 184 114 198 114 C200 148 190 172 168 184 C146 172 136 148 138 114 Z", GOLD, 3.6) + FO("M145 121 C155 120 162 117 168 113 C174 117 181 120 191 121 C191 146 184 164 168 174 C152 164 145 146 145 121 Z", TEAL, 2.4) + F("M168 113 C174 117 181 120 191 121 C191 146 184 164 168 174 Z", TEALD) + tooth(168, 141, 4, WHITE) + row([[141.6, 118], [194.4, 118], [168, 179]], function(q){ return circ(q[0], q[1], 1.8, GOLDL, 1); }),
    FO("M98 -2 C80 -30 40 -32 22 -8 C10 8 12 30 22 44 C26 34 32 30 40 28 C38 20 42 14 48 12 C60 8 78 10 92 12 Z", CORAL, 3.6) + L("M30 28 C26 10 40 -12 62 -14 M42 16 C48 2 62 -4 80 0", 2.4, CORALD) + L("M24 14 C28 -2 42 -16 56 -19", 4.4, "#FF9C86") +
      FO("M46 56 C42 20 62 -4 100 -4 C138 -4 158 20 154 56 L150 76 L141 80 L139 58 C120 50 80 50 61 58 L59 80 L50 76 Z", STEEL, 3.8) + F("M112 -3 C142 0 158 22 154 56 L150 76 L141 80 L139 58 C132 55 126 54 120 53 C134 36 130 12 112 -3 Z", STEELD) + L("M56 34 C58 20 66 12 76 7", 5, WHITE, .9) +
      FO("M92 -7 H108 L110 52 L100 62 L90 52 Z", GOLD, 3.2) + F("M101 -7 H108 L110 52 L101 61 Z", GOLDD) + FO("M47 46 C78 34 122 34 153 46 L154 57 C122 46 78 46 46 57 Z", GOLD, 3) + row([[56, 48.6], [72, 44.6], [128, 44.6], [144, 48.6]], function(q){ return circ(q[0], q[1], 2, GOLDL, 1.2); }) + circ(100, 43, 6, CORAL, 2.6) + circ(98, 41, 1.8, WHITE));

  /* Backpack of review books: more books than Timmy */
  var tome = function(x, y, w, h, c, d, a){ return turn(x, y, a || 0, FO("M" + f(-w / 2) + " " + f(-h / 2) + " H" + f(w / 2) + " V" + f(h / 2) + " H" + f(-w / 2) + " Z", c, 3) + F("M" + f(w / 2 - 8) + " " + f(-h / 2 + 2.6) + " H" + f(w / 2 + 1.4) + " V" + f(h / 2 - 2.6) + " H" + f(w / 2 - 8) + " Z", CREAM) + L("M" + f(w / 2 - 8) + " " + f(-h / 2 + 2.6) + " V" + f(h / 2 - 2.6) + " M" + f(w / 2 - 7) + " 0 H" + f(w / 2 - 1), 1.5, INK, .7) + F("M" + f(-w / 2 + 1.5) + " 1 H" + f(w / 2 - 8.8) + " V" + f(h / 2 - 1.5) + " H" + f(-w / 2 + 1.5) + " Z", d) + L("M" + f(-w / 2 + 9) + " " + f(-h / 2 + 1) + " V" + f(h / 2 - 1) + " M" + f(-w / 2 + 14) + " " + f(-h / 2 + 1) + " V" + f(h / 2 - 1), 2, GOLDL)); };
  wear("pack", ["It's not heavy. It's all in the knees.", "I brought the big one, the bigger one and the index.", "Lift with your roots."],
    both(FO("M62 101 C50 96 42 100 40 110 C44 128 50 138 62 150 L74 146 C64 134 60 122 62 101 Z", "#E09A3E", 3.2) + L("M55 101 C53 118 58 132 68 146", 1.6, "#9A5E1C") + FO("M46 120 L60 114 L64 124 L50 130 Z", STEELL, 2.6) + L("M52 122 L59 119", 2)) +
      inked("M66 142 C84 150 116 150 134 142", 6, "#E09A3E", 3.4) + FO("M91 140 H109 V153 H91 Z", NAVY, 2.6) + L("M97 144 V149 M103 144 V149", 1.8, STEELL) +
      L("M142 150 C146 156 148 160 148 164", 2.4) + FO("M140 164 C144 160 152 160 156 164 C159 170 156 176 154 184 C152 188 149 186 149 179 Q148 175 147 179 C147 186 144 188 142 184 C140 176 137 170 140 164 Z", MINT, 2.6),
    turn(143, 38, 28, FO("M-4 -34 H4 V16 L0 26 L-4 16 Z", GOLD, 2.8) + F("M1 -34 H4 V16 L1 20 Z", GOLDD) + F("M-2 20 L0 26 L2 20 Z", INK) + FO("M-4 -42 H4 V-33 H-4 Z", CORAL, 2.6)),
    tome(98, -13, 88, 15, CORAL, CORALD, -4) + tome(104, 3, 110, 17, MINT, MINTD, 2) + tome(96, 21, 120, 19, PLUM, PLUMD, -2) + FO("M122 -21 V-3 l5 -4 5 4 V-21 Z", GOLD, 2) +
      FO("M28 40 C26 28 40 24 60 24 H140 C160 24 174 28 172 40 L182 150 C184 176 172 186 150 188 H50 C28 186 16 176 18 150 Z", "#2F8F92", 4) + F("M140 24 C160 24 174 28 172 40 L182 150 C184 176 172 186 150 188 H136 Z", "#1D666E") + FO("M24 34 C60 44 140 44 176 34 L178 58 C140 72 60 72 22 58 Z", "#37A3A4", 3.4) +
      both(FO("M22 92 C10 92 4 100 4 112 V150 C4 160 10 164 22 164 Z", "#37A3A4", 3.4)) + L("M6 108 H21 M179 108 H194", 3, "#1D666E") + FO("M182 102 V62 Q182 56 188 56 Q194 56 194 62 V102 Z", SKY, 3) + FO("M184 56 h8 v-9 h-8 z", CORAL, 2.6) + L("M186 68 V92", 2, WHITE) +
      turn(13, 80, -6, FO("M-8 -40 H8 V24 H-8 Z", CREAM, 3) + L("M-8 -30 H8 M-8 12 H8", 2.4, CORAL) + ell(0, -40, 8, 4, WHITE, 2.4) + ell(0, -40, 3, 1.5, INK)));

  /* Short white coat: the ceremony one, pressed that morning */
  wear("coat", ["First day on the floor. Which floor?", "My mom took forty photos.", "Pockets: nine. Pens: one."],
    both(sleeve(WHITE, SHADE, WHITE) + L("M42 121 L39 104", 1.6, STEELD)) + FO("M66 114 C86 124 114 124 134 114 L128 168 H72 Z", "#8FC4EE", 3) + L("M80 122 V160 M90 124 V162 M110 124 V162 M120 122 V160", 1.4, "#5C97CC") +
      both(FO("M66 113 L88 122 L100 134 L84 142 L70 126 Z", WHITE, 2.6)) + FO("M94 131 H106 L109 141 L100 146 L91 141 Z", CORAL, 2.6) + FO("M91 141 L100 146 L109 141 L113 170 L100 182 L87 170 Z", CORAL, 2.6) + F("M100 146 L109 141 L113 170 L100 182 Z", CORALD) + tooth(100, 160, 1.6, WHITE) +
      FO("M56 108 C40 114 28 128 24 146 C22 160 24 172 28 177 C46 185 68 188 88 189 L92 172 L84 148 L66 128 Z", WHITE, 3.8) + FO("M144 108 C160 114 172 128 176 146 C178 160 176 172 172 177 C154 185 132 188 112 189 L108 172 L116 148 L134 128 Z", WHITE, 3.8) + F("M150 112 C164 118 173 130 176 146 C178 160 176 172 172 177 C164 181 154 184 144 185.6 C160 164 162 134 150 112 Z", SHADE) + L("M36 152 C34 164 35 170 38 176", 2, SHADE) +
      FO("M58 107 C50 112 46 119 45 127 L58 129 L53 137 L88 170 L84 146 C78 134 70 124 65 113 Z", "#F6FAFD", 3) + FO("M142 107 C150 112 154 119 155 127 L142 129 L147 137 L112 170 L116 146 C122 134 130 124 135 113 Z", "#E4ECF3", 3) + row([178], function(y){ return button(84, y, STEELL, 2.6); }) +
      /* pocket, pens, badge, a pin */
      FO("M126 156 L156 152 L158 172 L128 176 Z", WHITE, 2.4) + L("M126.6 161 L156.6 157", 1.6, STEELD) + inked("M134 156 V142", 3.4, MINTD, 2.6) + inked("M142 155 V139", 3.4, NAVY, 2.6) + inked("M150 154 L152 142", 3, GOLD, 2.6) +
      FO("M38 148 H64 V166 H38 Z", WHITE, 2.4) + F("M39.4 149.4 H62.6 V154 H39.4 Z", TEAL) + tooth(45.6, 160, 1, WHITE) + L("M53 158 H60 M53 162 H58", 1.8, STEELD) + L("M51 148 V143", 2.6) + "" +
      /* the clipboard */
      turn(26, 112, -12, FO("M-20 -30 H20 V26 H-20 Z", WOOD, 3) + F("M-16 -23 H16 V22 H-16 Z", WHITE) + O("M-16 -23 H16 V22 H-16 Z", 1.8) + FO("M-9 -34 H9 V-25 H-9 Z", STEEL, 2.4) + row([-14, -4, 6], function(y, i){ return L("M-3 " + y + " H11", 2.2, STEELD) + L("M-11 " + (y - 1) + " l2.4 3 l4 -6", 2.4, i < 2 ? MINTD : CORAL); }) + L("M-11 15 H4", 2.2, STEELD)) + FO("M20 112 q12 -6 20 1 q2 9 -7 11 q-12 2 -13 -12 z", WHITE, 3) +
      /* the mirror */
      inked("M170 126 L184 70", 4, STEEL, 3) + circ(187, 58, 11.6, STEELD, 3) + circ(187, 58, 8, "#CDEBFA", 1.4) + L("M182 58 Q183 53 188 52", 2.4, WHITE) + spark(197, 42, 8, WHITE),
    "");

  /* Doctoral gown and hood: a velvet tam, three bars on each sleeve, and dentistry's own lilac */
  var chev = function(y){ return FO("M8 " + y + " L34 " + (y - 9) + " L50 " + (y + 3) + " L49 " + (y + 10) + " L34 " + (y - 1.6) + " L8 " + (y + 7) + " Z", LILAC, 2); };
  wear("gown", ["Doctor Timmy. Say it slowly.", "The hood is lilac. That one's ours.", "I kept the key. And the headlamp."],
    FO("M52 106 C34 112 18 138 14 172 C12 192 16 206 22 210 C74 226 126 226 178 210 C184 206 188 192 186 172 C182 138 166 112 148 106 C130 122 70 122 52 106 Z", NAVY, 4) + F("M148 107 C166 113 182 138 186 172 C188 192 184 206 178 210 C162 215 146 218 130 219.6 C158 194 158 142 136 114 Z", NAVYD) +
      L("M62 170 C58 188 58 202 60 214 M140 170 C144 188 144 202 142 214", 2.2, NAVYD) + FO("M80 118 L92 122 L94 221 C86 221 80 220.6 74 220 Z", LILAC, 3) + FO("M120 118 L108 122 L106 221 C114 221 120 220.6 126 220 Z", LILACD, 3) + L("M100 126 V221", 2) + L("M84 128 L80 212", 1.8, WHITE, .6) +
      both(FO("M56 104 C38 104 20 122 10 146 L6 176 C18 186 40 186 52 176 L60 128 Z", NAVY, 3.6) + chev(142) + chev(155) + chev(168) + FO("M6 176 C18 186 40 186 52 176 L51 182 C40 192 18 192 7 182 Z", GOLD, 2.2)) + F("M190 146 L194 176 C186 182 174 184.6 164 183.4 C176 170 182 156 184 134 Z", INK, .2) +
      FO("M52 106 C64 122 84 132 100 152 C116 132 136 122 148 106 L154 120 C144 142 118 158 100 184 C82 158 56 142 46 120 Z", LILAC, 3.4) + F("M148 106 L154 120 C144 142 118 158 100 184 V152 C116 132 136 122 148 106 Z", LILACD) + L("M50 117 C64 136 86 150 100 172 C114 150 136 136 150 117", 3.6, GOLD) + F("M66 119 C76 126 90 134 100 144 C110 134 124 126 134 119 C112 126 88 126 66 119 Z", CREAM) + O("M66 119 C76 126 90 134 100 144 C110 134 124 126 134 119", 2.2) +
      circ(100, 188, 12.6, GOLD, 3) + circ(100, 188, 9, GOLDL, 1.4) + tooth(100, 188, 1.7, WHITE) +
      /* the hands, and the diploma */
      FO("M22 112 C30 108 40 112 40 119 C39 127 28 129 23 125 C18 121 18 115 22 112 Z", WHITE, 3) + turn(174, 108, 24, FO("M-9 -36 H9 V34 H-9 Z", CREAM, 3) + F("M2 -36 H9 V34 H2 Z", CREAMD) + ell(0, -36, 9, 4.2, WHITE, 2.4) + L("M-3 -36 Q0 -38.4 3 -36", 1.6) + FO("M-10 -6 H10 V3 H-10 Z", CORAL, 2.6)) + FO("M170 112 L156 126 L168 126 L170 137 L180 116 Z", CORAL, 2.6) + circ(172, 110, 5.4, GOLD, 2.4),
    FO("M52 30 C58 24 142 24 148 30 L150 50 C120 60 80 60 50 50 Z", LILAC, 3.2) + F("M116 25 C134 26 145 27.6 148 30 L150 50 C140 54 128 56 116 57 Z", LILACD) + L("M52 45 C82 54 118 54 149 45", 2.4, GOLD) +
      turn(100, 14, -6, move(-100, -12, FO("M20 8 C14 -8 34 -24 62 -30 C88 -36 122 -35 144 -27 C170 -18 186 -4 180 9 C172 24 132 27 100 27 C68 27 28 23 20 8 Z", NAVY, 4) + F("M144 -27 C170 -18 186 -4 180 9 C172 24 132 27 100 27 C142 18 156 -4 128 -31 C134 -30 139 -29 144 -27 Z", NAVYD) + L("M100 -14 L22 4 M100 -14 L62 -30 M100 -14 L144 -27 M100 -14 L180 5 M100 -14 L136 25 M100 -14 L64 25", 2.2, "#51639E") + L("M36 -2 C44 -12 56 -18 70 -22", 4.4, "#7F92CC", .9) +
        inked("M100 -14 C60 -12 32 0 24 20", 3, GOLD, 3) + circ(100, -14, 6, GOLD, 2.6) + FO("M18 18 H31 L34 50 C28 54 20 54 14 50 Z", GOLD, 2.8) + L("M20 30 L18 50 M25 30 V52 M29 30 L31 50", 1.6, GOLDD) + FO("M18 18 H31 V25 H18 Z", GOLDL, 2.2)), .92),
    row([[14, 40, 9, GOLDL], [188, 34, 11, GOLDL], [178, 78, 7, WHITE], [8, 84, 6, WHITE]], function(q){ return spark(q[0], q[1], q[2], q[3]); }) + row([[28, 14, 20, CORAL], [176, 6, -30, MINT], [194, 60, 40, LILAC], [10, 62, -20, SKY], [40, -14, 60, GOLD], [160, -16, 10, CORAL]], function(q){ return turn(q[0], q[1], q[2], FO("M-4 -2.4 H4 V2.4 H-4 Z", q[3], 1.6)); }));

  /* ------------------------------------------------------------------ the yard ------------------------------------- */
  /* Each one is drawn round the middle of its plot (0 0 on the ground there): about 36 to each side and 64 up. iso()
     draws in the yard's own three axes and moves the result to that middle, so both can be mixed. set() then fits the
     whole to its plot. What is lit is drawn once more in lights, over the night's shade. */
  var yard = {}, C0 = P(1.8, 1.8, 0);
  function iso(s){ return move(-C0[0], -C0[1], s); }
  function set(s){ return '<g transform="translate(' + f(C0[0]) + " " + f(C0[1]) + ') scale(.89)">' + s + "</g>"; }
  function on(d, op){ return F(d, "#FFF0A8", op || .85); }
  function lampOn(x, y, k){ return soft(x, y, 12 * k, LIT, .3) + turn(x, y, 0, on("M-3 -2.4 H3 L2.2 3.8 H-2.2 Z", 1) + L("M0 -2.4 V3.8", .8), k); }
  function piece(k, note, n, does, say, draw, o){
    o = o || {};
    var y = { spot: [3.4, 3.4], note: note, egg: { n: n, does: does, say: say }, anim: o.anim || "tp-sparks 2.2s ease-out",
      draw: function(q){ return set(ell(0, 2, 33, 17, INK, 0, .1) + draw(q)); }, bits: function(q){ return set((o.bits || dust)(q)); } };
    if (o.move) y.move = o.move;
    if (o.lights) y.lights = function(q){ return set(o.lights(q)); };
    yard["ch-" + k] = y;
  }
  function dust(){ return row([[-20, -34, 5], [2, -58, 6], [20, -40, 4.4], [-6, -22, 3.6]], function(q){ return T.dmStar(q[0], q[1], q[2], GOLDL); }); }
  function mound(c, d, rx, ry, h){ rx = rx || 31; ry = ry || 16; h = h || 4; return FO("M" + -rx + " 0 V" + h + " A" + rx + " " + ry + " 0 0 0 " + rx + " " + h + " V0 Z", d, 1.7) + ell(0, 0, rx, ry, c, 1.5); }
  function lamp(x, y, k, on){ return turn(x, y, 0, L("M0 -7 V-4.6", 1.2) + FO("M-3.6 -2.6 Q0 -7.4 3.6 -2.6 Z", NAVY, 1.1) + FO("M-3.2 -2.6 H3.2 L2.4 4 H-2.4 Z", on ? "#FFF3B8" : LIT, 1.2) + L("M0 -2.4 V3.8", .8) + FO("M-3 4 H3 V5.6 H-3 Z", NAVY, 1), k); }
  function pebble(x, y, r, c){ return ell(x, y, r, r * .62, c || STEEL, 1); }
  function blade(x, y, c, k){ return T.tuft(x, y, c || MOSSD, k || .9); }

  /* Gumwood: a molar grown tall as a tree, moss over the crown, and somebody home */
  piece("lantern", "A tooth as tall as a tree, with moss on its crown and somebody home", "Lantern-lit tooth house", "the lanterns stir and fireflies come out", "One light for each root.",
    function(o){
      var lit = o.night ? "#FFF0A8" : LIT, b = "M-24 5 C-19 -3 -17 -11 -19 -22 C-23 -40 -19 -54 -9 -54 C-4 -54 -3 -50 0 -50 C4 -50 6 -55 11 -54 C21 -52 23 -39 19 -22 C17 -11 19 -3 25 4 C19 10 11 10 8 5 C6 0 -4 0 -7 5 C-10 11 -18 11 -24 5 Z";
      return mound(MOSS, MOSSD) + FO("M8 -44 V-61 H16 V-42 Z", "#C8694E", 1.5) + F("M12 -60 H16 V-42 H12 Z", "#9E4A38") + L("M8 -56 H16 M12 -60 V-56", .8) + FO("M6.6 -64.4 H17.4 V-60.6 H6.6 Z", "#E08A6A", 1.3) +
        FO(b, BONE, 2) + F("M11 -54 C21 -52 23 -39 19 -22 C17 -11 19 -3 25 4 C19 10 11 10 8 5 C7 2 4 1.4 1 1.4 C9 -8 13 -20 14 -32 C15 -42 14 -49 11 -54 Z", BONED) + O(b, 2) +
        L("M-15 -10 C-14 -18 -16 -26 -17 -32 M-19 3 C-16 -1 -15 -4 -14.6 -7 M15 -14 C16 -20 17 -24 17.6 -29 M19 3 C16 0 15 -4 14.6 -8", 1, "#A99A78") +
        /* the moss */
        FO("M-21.6 -36 C-24 -50 -17 -57 -9 -57 C-4 -57 -3 -53 0 -53 C4 -53 6 -58 12 -57 C22 -55 25 -43 22 -28 C21 -20 21 -12 24 -5 Q21 -3 19.6 -8 Q18 -3 16.4 -11 C15.4 -20 17 -28 15 -35 Q13 -30 11 -37 Q8 -31 5.6 -40 Q2 -34 0 -42 Q-3 -36 -6 -42 Q-9 -35 -11.6 -41 Q-14 -33 -16.4 -39 Q-19 -31 -21.6 -36 Z", MOSS, 1.7) + L("M-17 -47 C-16 -52 -12 -54 -8 -53.6", 2.4, MOSSL) + L("M6 -50 q3 -3 7 -2 M-4 -47 q2 2 4 0 M17 -42 q2 5 1.4 9 M19 -24 v7", 1.2, MOSSD) + row([[-13, -46], [9, -45], [18.6, -31]], function(q){ return circ(q[0], q[1], 1.5, "#FFE3EA", .7) + circ(q[0], q[1], .5, GOLD); }) +
        /* the windows, the balcony, the door */
        ell(-8, -28, 5.4, 6, WOODD, 1.5) + ell(-8, -28, 3.7, 4.3, lit, 1) + L("M-8 -32 V-24 M-11.6 -28 H-4.4", 1) + FO("M4 -17.6 V-25 A4 4 0 0 1 12 -25 V-17.6 Z", lit, 1.4) + L("M8 -29 V-18 M4 -23 H12", .9) +
        FO("M0 -18 H17 L15 -14.6 H2 Z", WOOD, 1.4) + L("M1 -18 V-23.4 M5 -18 V-22 M9 -18 V-22 M13 -18 V-22 M16.6 -18 V-23.4 M0 -22.4 H17.4", 1.5) + L("M0 -22.4 H17.4", .9, WOODL) +
        FO("M-9 5 V-8 A7 7.6 0 0 1 5 -8 V5 Z", WOODD, 1.6) + FO("M-7 5 V-7.4 A5 5.6 0 0 1 3 -7.4 V5 Z", CORAL, 1.3) + L("M-2 -13 V5", .9) + ell(-2, -7.6, 2.2, 2.4, lit, .9) + circ(1.2, -1.4, .8, GOLDL, .5) +
        FO("M-11 5 H7 L9 8 H-13 Z", STEEL, 1.3) + FO("M-13 8 H9 L11 11.4 H-15 Z", STEELL, 1.3) +
        /* the two lanterns on their arms */
        G("ch-lan", inked("M-18 -33 Q-26 -36 -29 -33", 1.7, WOODD, 1.6) + lamp(-29, -25, 1.12, o.night) + inked("M20 -13 Q27 -16 30 -13", 1.7, WOODD, 1.6) + lamp(30, -5, 1.12, o.night)) +
        blade(-27, 5) + blade(26, 8, MOSSD, .8) + FO("M-25 11 v-4 h2.4 v4 z", CREAM, .9) + FO("M-27.6 7.4 Q-23.8 2 -20 7.4 Z", CORAL, 1.1) + pebble(17, 12, 2.6);
    }, { move: { ".ch-lan": "tp-swing 2s ease-in-out" }, lights: function(){ return lampOn(-29, -25, 1.12) + lampOn(30, -5, 1.12) + soft(-8, -28, 10, LIT, .22) + soft(8, -23, 10, LIT, .22) + ell(-8, -28, 3.4, 4, "#FFF0A8", 0, .85) + on("M4.6 -18.4 V-25 A3.4 3.4 0 0 1 11.4 -25 V-18.4 Z") + L("M-8 -32 V-24 M-11.6 -28 H-4.4 M8 -28.4 V-18.4", .9) + ell(-2, -7.6, 2, 2.2, "#FFF0A8", 0, .85); },
      bits: function(){ return row([[-24, -14, 0], [-12, -40, .4], [16, -48, .9], [24, -26, .2], [2, -10, .7]], function(q){ return circ(q[0], q[1], 4, "#F6F2A0", 0).replace("/>", ' opacity=".4"/>') + circ(q[0], q[1], 1.6, "#FFFBD0"); }); } });

  /* Enamel Heights: the mine mouth, a full cart, crystals as big as pines and the lights over the snow */
  function shard(x, y, w, h, a, c){ return turn(x, y, a, FO("M" + -w + " 0 L" + f(-w * .92) + " " + f(-h * .74) + " L" + f(-w * .1) + " " + -h + " L" + w + " " + f(-h * .66) + " L" + f(w * .9) + " 0 Z", c[0], 1.7) + F("M" + f(w * .15) + " 0 L" + f(w * .15) + " " + f(-h * .62) + " L" + f(-w * .1) + " " + -h + " L" + w + " " + f(-h * .66) + " L" + f(w * .9) + " 0 Z", c[1]) + F("M" + f(-w * .92) + " " + f(-h * .74) + " L" + f(-w * .1) + " " + -h + " L" + f(w * .15) + " " + f(-h * .62) + " Z", c[2]) + L("M" + f(w * .15) + " 0 V" + f(-h * .62) + " L" + f(-w * .92) + " " + f(-h * .74) + " M" + f(w * .15) + " " + f(-h * .62) + " L" + w + " " + f(-h * .66), .9) + L("M" + f(-w * .5) + " " + f(-h * .16) + " V" + f(-h * .5), 1.6, WHITE, .85)); }
  var ICE = ["#7CCBF0", "#3E87C4", "#D4F1FF"], ICE2 = ["#9FB4F2", "#5F72C6", "#E1E8FF"];
  piece("aurora", "A mine mouth in the snow, crystals as tall as pines and the northern lights", "Blue crystals under an aurora", "the northern lights ripple", "Even the sky has a night shift.",
    function(o){
      return G("ch-sky", F("M-36 -46 C-24 -66 -10 -46 4 -56 C16 -64 26 -64 36 -52 L34 -38 C24 -50 16 -48 6 -42 C-8 -34 -22 -50 -33 -34 Z", "#7FE8C6", .8) + F("M-33 -52 C-22 -68 -8 -52 6 -61 C16 -67 26 -66 34 -57 L33 -47 C24 -57 16 -55 6 -50 C-8 -43 -20 -58 -32 -43 Z", "#B79BE6", .75) + L("M-29 -50 v11 M-22 -56 v12 M-14 -54 v11 M-6 -52 v10 M3 -56 v10 M11 -60 v12 M19 -62 v12 M27 -58 v10", 1.3, WHITE, .55)) +
        mound("#F3FAFF", "#A9C6DC", 32, 16, 4) +
        shard(3, -4, 8, 50, -4, ICE) + shard(20, -2, 6.6, 36, 13, ICE2) + shard(-13, -10, 5.6, 34, -14, ICE2) + shard(29, 3, 4, 19, 26, ICE) +
        /* the snow bank and the timbered mouth */
        FO("M-31 4 C-32 -14 -26 -24 -14 -24 C-2 -25 4 -17 10 -10 C14 -5 20 -4 24 4 C14 13 -20 14 -31 4 Z", "#F9FDFF", 1.8) + F("M-2 -21 C5 -17 9 -11 13 -7 C17 -4 21 -2 24 4 C18 9 8 11 -2 11 C8 2 4 -14 -2 -21 Z", "#CFE3F1") +
        FO("M-23 7 V-9 A9 9.4 0 0 1 -5 -9 V8 Z", "#2B2438", 1.5) + F("M-20.4 7.6 V-8 A6.6 7.4 0 0 1 -7.4 -8 V7.6 Z", o.night ? "#FFC860" : "#F2A843") + F("M-18 8 V-6 A4.4 5.4 0 0 1 -9.4 -6 V8 Z", "#FFE9A0") +
        FO("M-25.6 8 L-24 -12 H-20.4 L-21.4 8 Z", WOOD, 1.4) + FO("M-6.6 9 L-7.6 -12 H-4 L-2.4 9 Z", WOODD, 1.4) + FO("M-28 -10.6 L-26.8 -15 H-1.4 L0 -10.6 Z", WOODL, 1.5) + L("M-24 -12.8 H-5", .9, WOODD) + FO("M-28.6 -14.6 C-24 -20 -18 -16 -14 -18.6 C-9 -20 -4 -17 .6 -14.6 Q-3 -11.6 -7 -14 Q-11 -10.6 -15 -14 Q-20 -11 -23.6 -14 Q-26 -12 -28.6 -14.6 Z", WHITE, 1.3) + lamp(-14, -4, .8, o.night) +
        /* the rails and the cart */
        L("M-16 9 L8 20 M-8 7 L18 17", 2.6) + L("M-16 9 L8 20 M-8 7 L18 17", 1.1, STEELL) + L("M-12 11.6 L-3.6 8.6 M-4 15 L4.4 11.8 M4 18.6 L13 15.2", 1.6, BARK) +
        crystalPile(9, 1) + FO("M-2 1 L20 1 L17.4 11 Q9 14 .8 11 Z", "#5C6B84", 1.6) + F("M12 1 H20 L17.4 11 Q14 12.6 11 12.8 Z", "#414D66") + FO("M-3.4 -.8 H21.4 V2.4 H-3.4 Z", STEEL, 1.3) + circ(4, 13, 3, "#3A3346", 1.3) + circ(14, 13, 3, "#3A3346", 1.3) + circ(4, 13, 1, STEELL) + circ(14, 13, 1, STEELL) +
        F("M22 9 q3 -3 7 -1 q-3 3.4 -7 1 z", WHITE);
    }, { move: { ".ch-sky": "tp-swing 2.2s ease-in-out" }, lights: function(){ return soft(-14, 0, 17, "#FFC860", .34) + on("M-20 7.6 V-7.6 A6 6.8 0 0 1 -8 -7.6 V7.6 Z", .6) + lampOn(-14, -4, .8) + soft(3, -26, 22, "#7CCBF0", .26) + soft(22, -16, 14, "#9FB4F2", .26) + F("M-1 -20 L0 -40 L4 -44 L3 -20 Z M17 -10 L22 -28 L25 -30 L21 -10 Z", "#E6F8FF", .55); },
      bits: function(){ return row([[-26, -40, 5], [4, -60, 7], [22, -42, 5], [8, -12, 5], [30, -24, 4]], function(q){ return T.dmStar(q[0], q[1], q[2], WHITE); }); } });
  function crystalPile(x, y){ return row([[-6, 0, -22, 9], [6, 0, 20, 9], [0, 0, 0, 13]], function(q){ return shard(x + q[0], y, 3.4, q[3], q[2], q[0] ? ICE2 : ICE); }); }

  /* The Canals: the boat home for the night under the lamp bridge */
  piece("gondola", "Tied up for the night by a lamplit bridge", "Moored gondola", "it rocks against its pole", "The tide's coming in. It does that.",
    function(o){
      var w = o.night ? ["#2F7FA6", "#1F5C86", "#7CCBE8"] : ["#4FB4D2", "#2F86AE", "#BDEBF6"];
      return FO("M-34 0 C-34 -12 -16 -18 0 -18 C18 -18 34 -11 34 1 C34 12 18 18 0 18 C-18 18 -34 12 -34 0 Z", w[1], 1.7) + F("M-31 -1 C-31 -11 -16 -16 0 -16 C17 -16 31 -10 31 -1 C31 8 17 13 0 13 C-17 13 -31 8 -31 -1 Z", w[0]) +
        /* the bridge */
        FO("M-36 -6 V-18 C-24 -22 -16 -36 0 -36 C16 -36 24 -22 36 -18 V-6 H23 C21 -18 12 -25 0 -25 C-12 -25 -21 -18 -23 -6 Z", "#D9CBB8", 1.9) + F("M0 -25 C12 -25 21 -18 23 -6 H36 V-18 C30 -20 25 -24.6 20 -28.6 C20 -22 12 -26 0 -26 Z", "#B8A692") + F("M-21 -6 C-19 -17 -11 -23 0 -23 C11 -23 19 -17 21 -6 C8 -10 -8 -10 -21 -6 Z", w[1], .75) +
        L("M-23 -6 C-21 -18 -12 -25 0 -25 C12 -25 21 -18 23 -6", 1.4) + L("M-29 -20 v13 M-36 -12 h9 M27 -12 h9 M-20 -24 l4 7 M-10 -32 l2 7 M0 -36 v11 M10 -32 l-2 7 M20 -24 l-4 7", 1) +
        inked("M-36 -20 C-24 -24 -16 -39 0 -39 C16 -39 24 -24 36 -20", 2.6, "#F1E6D4", 2.4) + row([-1, 1], function(m){ return FO("M" + (m * 34 - 3.4) + " -6 V-23 H" + (m * 34 + 3.4) + " V-6 Z", "#E6D8C4", 1.4) + circ(m * 34, -25.4, 3, "#E6D8C4", 1.3); }) +
        inked("M0 -38 V-51", 2, NAVY, 1.6) + lamp(0, -54, 1.35, o.night) + FO("M-3.4 -40 h6.8 v2.8 h-6.8 z", NAVY, 1) +
        L("M-26 3 h9 M12 -2 h9 M-6 13 h11 M18 8 h7", 1.3, w[2]) + G("tp-water", L("M-8 -4 q2 1.6 4 0 t4 0 M22 3 q2 1.4 4 0", 1.1, WHITE)) +
        /* the boat */
        G("ch-boat", move(0, 3, F("M-26 9 C-12 16 14 16 27 7 C18 18 -14 20 -26 9 Z", INK, .18) + FO("M-31 -14 C-29 -8 -26 -3 -18 0 C-6 4 8 4 18 -1 C24 -4 27 -9 28 -15 C31 -7 29 1 22 6 C10 13 -12 13 -22 6 C-29 1 -33 -6 -31 -14 Z", NAVYD, 1.8) + F("M-29 -5 C-24 2 -12 6 0 6 C12 6 24 2 29 -6 C29 0 26 3 22 6 C10 13 -12 13 -22 6 C-26 3 -28.6 -1 -29 -5 Z", "#121A35") + L("M-28 -5 C-22 3 -10 6.4 0 6.4 C12 6.4 23 3 28 -6", 1.6, GOLD) +
          FO("M-19 -1.4 C-6 -5 8 -5 19 -2.6 C9 3 -8 3.4 -19 -1.4 Z", WOODD, 1.2) + FO("M-12 -1 V-9.6 Q-12 -13 -8.6 -12.6 Q-4 -15.6 .6 -12.6 Q4 -13 4 -9.6 V-1 Q-4 2 -12 -1 Z", GOLD, 1.5) + FO("M-9.8 -1.4 V-9.4 Q-9.6 -10.8 -8 -10.6 Q-4 -13 0 -10.6 Q1.8 -10.8 1.8 -9.4 V-1.4 Q-4 .8 -9.8 -1.4 Z", CORAL, 1) + L("M-6.4 -10.6 V-1 M-1.8 -10.8 V-1", .9, CORALD) + FO("M-12.6 -.6 Q-4 -3.6 4.6 -.6 V2 Q-4 5 -12.6 2 Z", "#FF8A72", 1.3) + FO("M8 -1 L10 -6 L16 -7 L17.4 -2.4 Q13 0 8 -1 Z", LILAC, 1.2) +
          inked("M-31 -14 V-22 M-31 -20 H-27 M-31 -17 H-26.6 M-31 -14 H-26.6", 1.5, STEELL, 1.5) + FO("M-34 -22 Q-31 -28 -26.4 -23 Q-29 -20 -34 -22 Z", STEELL, 1.2))) +
        /* the oar and the pole it's tied to */
        inked("M26 12 V-34", 4, CREAM, 2) + row([-30, -21, -12, -3, 6], function(y){ return F("M24 " + (y + 3) + " L28 " + (y - 1) + " V" + (y + 3) + " L24 " + (y + 7) + " Z", CORAL); }) + circ(26, -36, 3.4, GOLD, 1.4) + L("M23.4 1 h5.2 M23.6 3 h5", 1.6, BARK) + L("M24 2 Q14 6 12 2", 1.4, BARK);
    }, { move: { ".ch-boat": "tp-swing 2.4s ease-in-out" }, lights: function(){ return lampOn(0, -54, 1.6) + ell(4, 15, 6, 1.6, LIT, 0, .55) + ell(2, 11.6, 10, 1.4, LIT, 0, .3); },
      bits: function(){ return row([[-20, 12, 2], [8, 14, 2.6], [22, 9, 2]], function(q){ return FO("M" + q[0] + " " + (q[1] - q[2] * 3) + " q" + q[2] * 2 + " " + q[2] * 2.6 + " 0 " + q[2] * 3 + " q" + -q[2] * 2 + " " + -q[2] * .4 + " 0 " + -q[2] * 3 + " z", "#BDEBF6", .9); }); } });

  /* Bridgeworks: the crown station and the orange car */
  function cog(x, y, r, n, c, d){ return times(n, function(i){ return turn(x, y, i * 360 / n, FO("M" + f(-r * .17) + " " + f(-r * .84) + " L" + f(-r * .13) + " " + f(-r * 1.2) + " H" + f(r * .13) + " L" + f(r * .17) + " " + f(-r * .84) + " Z", c, 1)); }) + circ(x, y, r * .9, c, 1.3) + circ(x, y, r * .5, d, 1) + circ(x, y, r * .2, INK); }
  piece("cable", "The orange car, just leaving the crown station", "Cable car", "the car rocks on its wire", "Next stop, Bridgeworks. Mind the gap. It's a bridge.",
    function(o){
      var lit = o.night ? "#FFF0A8" : "#BFE6F2", warm = o.night ? "#FFF0A8" : LIT;
      return mound("#D9B27C", "#A67C4E", 32, 15.4, 4) + ell(12, 6, 15, 5, INK, 0, .16) +
        /* the far post, the wire */
        FO("M28 -4 L30 -58 H34 L36 -4 Z", STEELD, 1.5) + L("M29 -20 L35.4 -34 M35 -20 L30 -34 M29.6 -40 L34.4 -52 M34.4 -40 L30 -52", 1) + FO("M26 -61 H38 V-57 H26 Z", STEEL, 1.4) + circ(32, -61, 2.8, GOLD, 1.2) +
        /* the pier */
        FO("M-34 5 L-31 -30 H-9 L-6 5 Q-20 12 -34 5 Z", "#C9B7A2", 1.9) + F("M-15 -30 H-9 L-6 5 Q-10 8 -15 8.6 Z", "#9F8B78") + L("M-33 -4 H-6.6 M-32 -14 H-7.6 M-31.4 -23 H-8.6 M-24 -30 V-23 M-16 -23 V-14 M-27 -14 V-4 M-19 -4 V8 M-13 -14 V-4", .9) + FO("M-27 7.6 V-3 A6 6.4 0 0 1 -15 -3 V8.8 Q-21 9.4 -27 7.6 Z", "#3A3346", 1.4) + F("M-25 7.6 V-2.4 A4 4.6 0 0 1 -17 -2.4 V8 Z", warm) + L("M-21 -7 V8", .9) + FO("M-36 -33 H-4 L-6 -28.6 H-34 Z", WOOD, 1.5) +
        /* the gold crown on top of it */
        FO("M-34 -33 C-32 -38 -34 -41 -35 -46 C-37 -56 -31 -61 -26 -58 C-23 -56 -21 -53 -19.4 -53 C-17 -53 -16 -57 -12 -58.6 C-6 -60 -2 -54 -4.6 -46 C-6 -41 -6.6 -38 -5 -33 Z", GOLD, 2) + F("M-12 -58.6 C-6 -60 -2 -54 -4.6 -46 C-6 -41 -6.6 -38 -5 -33 H-14 C-10 -42 -10 -52 -12 -58.6 Z", GOLDD) + L("M-32 -48 C-33.6 -54 -31 -56 -28 -55.4", 2.2, "#FFF3C4") + FO("M-31 -36.6 V-42 A2.8 2.8 0 0 1 -25.4 -42 V-36.6 Z", warm, 1.1) + FO("M-22.6 -36.6 V-44 A3.2 3.2 0 0 1 -16.2 -44 V-36.6 Z", warm, 1.1) + L("M-19.4 -47 V-36.6 M-22.6 -41.4 H-16.2", .8) + FO("M-13 -36.6 V-42 A2.4 2.6 0 0 1 -8 -42 V-36.6 Z", warm, 1.1) +
        L("M-10 -50 L38 -61", 3.4) + L("M-10 -50 L38 -61", 1.3, STEELL) + cog(-9, -50, 5.2, 8, STEEL, STEELD) +
        /* the car */
        G("ch-car", inked("M12 -53 V-41", 2, STEELD, 1.8) + FO("M7.6 -57.6 h9 v5 h-9 z", NAVY, 1.3) + circ(9.6, -57.4, 1.9, STEELL, 1) + circ(14.8, -58.6, 1.9, STEELL, 1) +
          FO("M-6 -38 C-6 -43 2 -44 12 -44 C22 -44 30 -43 30 -38 Z", "#FFC56B", 1.7) + FO("M-7 -38 H31 L30 -34.6 H-6 Z", CORALD, 1.4) + FO("M-5 -34.6 H29 L28 -14 C26 -9 -2 -9 -4 -14 Z", "#F08A3C", 1.9) + F("M19 -34.6 H29 L28 -14 C27 -11 22 -10.4 16 -10.2 C19 -18 20 -26 19 -34.6 Z", "#C9622A") +
          FO("M-2.4 -32 H6.4 V-21.4 H-1.8 Z", lit, 1.3) + FO("M8.6 -32 H17.4 V-21.4 H8.6 Z", lit, 1.3) + FO("M19.6 -32 H26.4 L26 -21.4 H19.6 Z", lit, 1.3) + L("M-.6 -24 L3 -30 M10.4 -24 L14 -30", 1.4, WHITE, .8) + F("M-4.4 -18.6 H28.4 L28.2 -16 H-4.2 Z", CREAM) + L("M-4.4 -18.6 H28.4 M-4.2 -16 H28.2", .8) + tooth(12, -17, .74, WHITE) + FO("M-2 -10.6 H26 L24 -7.4 H0 Z", NAVY, 1.2)) +
        cog(24, 9, 4.6, 8, GOLD, GOLDD) + cog(16.4, 12, 3, 7, STEEL, STEELD) + FO("M-2 12 l6 -3 l6 3 l-6 3 z", WOOD, 1.1) + FO("M-2 12 v3.4 l6 3 v-3.4 z", WOODD, 1.1) + FO("M10 12 v3.4 l-6 3 v-3.4 z", BARK, 1.1);
    }, { move: { ".ch-car": "tp-swing 2.4s ease-in-out" }, lights: function(){ return soft(12, -26, 20, LIT, .26) + soft(-20, -41, 17, LIT, .22) + on("M-1.8 -31.4 H5.8 V-22 H-1.2 Z M9.2 -31.4 H16.8 V-22 H9.2 Z M20.2 -31.4 H25.8 L25.4 -22 H20.2 Z M-30.4 -37.2 V-42 A2.2 2.2 0 0 1 -26 -42 V-37.2 Z M-22 -37.2 V-44 A2.6 2.6 0 0 1 -16.8 -44 V-37.2 Z M-12.4 -37.2 V-42 A1.8 2 0 0 1 -8.6 -42 V-37.2 Z M-25 7.6 V-2.4 A4 4.6 0 0 1 -17 -2.4 V8 Z") + L("M-19.4 -46.6 V-37 M-21 -7 V8", .8); },
      bits: function(){ return row([[-12, -58, 5], [2, -62, 4], [22, -48, 4]], function(q){ return T.dmStar(q[0], q[1], q[2], GOLDL); }); } });

  /* The Papilla: a cap with a door in it, a pleated blue parasol and whoever is out at night */
  piece("caps", "One of them has a door. Knock first", "Glowing mushrooms", "the caps glow and a frog looks out", "Don't wake the little ones.",
    function(o){
      var lit = o.night ? "#FFF6B8" : LIT;
      function gem(x, y){ return circ(x, y, 1.7, lit, .9); }
      return mound("#7E6BA8", "#54437E", 32, 16, 4) + F("M-24 2 q6 -5 13 -2 q-5 6 -13 2 z M8 8 q7 -4 14 -1 q-6 6 -14 1 z", "#9585C0") +
        /* the parasol */
        FO("M13 2 C15 -14 15 -26 13 -40 H19 C19 -26 20 -14 23 1 Q18 5 13 2 Z", "#DCE3F6", 1.6) + F("M17 -40 H19 C19 -26 20 -14 23 1 Q21 3 18 3.4 C18 -12 18 -26 17 -40 Z", "#A9B6DC") + FO("M10.6 -26 Q16 -22 21.6 -26 L23 -21.6 Q16 -17 9.6 -21.6 Z", "#EEF2FF", 1.2) +
        FO("M-5 -39 C-3 -54 6 -65 16 -65 C27 -65 35 -54 37 -39 Q34 -36 31.6 -39.4 Q28.6 -35.4 25 -38.8 Q21 -34.6 16 -38.6 Q11.4 -34.6 7.6 -38.8 Q4 -35.4 .8 -39.4 Q-2 -36 -5 -39 Z", "#4F8FE0", 1.9) + F("M16 -65 C27 -65 35 -54 37 -39 Q34 -36 31.6 -39.4 Q28.6 -35.4 25 -38.8 C26 -50 22 -60 16 -65 Z", "#2F62B4") + L("M16 -64 C8 -58 2 -48 .8 -40 M16 -64 C12 -56 8 -48 7.6 -39.4 M16 -64 V-39.4 M16 -64 C21 -56 25 -48 25 -39.4 M16 -64 C25 -58 31 -48 31.6 -40", 1.1) + L("M2 -50 C5 -57 9 -60.6 13 -62", 1.9, "#BBD8FF") + row([[-2, -39], [7.6, -37.6], [16, -37.4], [25, -37.6], [34.4, -39]], function(q){ return gem(q[0], q[1]); }) +
        /* the house */
        FO("M-24 7 C-21 -2 -21 -10 -22 -18 H-2 C-3 -10 -3 -2 1 7 C-6 12 -18 12 -24 7 Z", CREAM, 1.8) + F("M-8 -18 H-2 C-3 -10 -3 -2 1 7 C-2 9 -5 10 -9 10.4 C-6 2 -6 -8 -8 -18 Z", CREAMD) + FO("M-18 9.6 V-1 A5.4 6 0 0 1 -7.2 -1 V10.4 Q-13 11 -18 9.6 Z", TEAL, 1.5) + L("M-12.6 -7 V10.4", .9) + ell(-12.6, -.6, 2.1, 2.3, lit, .9) + circ(-9.4, 4.6, .8, GOLD, .5) +
        FO("M-34 -17 C-34 -32 -25 -41 -12 -41 C1 -41 10 -32 10 -17 C5 -11 -29 -11 -34 -17 Z", "#A9683F", 2) + F("M-6 -40.4 C4 -38 10 -30 10 -17 C7 -14 1 -13 -6 -12.6 C2 -20 2 -32 -6 -40.4 Z", "#7D4629") + row([[-22, -30, 4.4, 3.4], [-9, -34, 3.6, 2.6], [-13, -23, 4.6, 3.2], [-27.6, -20.6, 2.6, 2], [1, -26, 3, 2.8], [1.6, -18, 2, 1.6]], function(q){ return ell(q[0], q[1], q[2], q[3], "#F3D9AE", 1.1); }) + L("M-30 -25 C-28 -32 -24 -36 -19 -38", 2, "#D79A6C") + row([-30, -23.6, -16.6, -9.4, -2.4, 4.6], function(x){ return gem(x, -13.6 + Math.abs(x + 12) * -.09); }) +
        /* the small ones, the fence, the frog */
        FO("M22 10 v-7 h4 v7 z", CREAM, 1.2) + FO("M17.6 3.6 Q24 -8 30.4 3.6 Q24 6.4 17.6 3.6 Z", CORAL, 1.5) + circ(22, -.4, 1.3, CREAM) + circ(26.4, 1, 1.1, CREAM) + FO("M12 14 v-5 h3 v5 z", CREAM, 1.1) + FO("M9 9.6 Q13.5 1.6 18 9.6 Q13.5 11.6 9 9.6 Z", "#D98BEA", 1.3) + circ(13, 6.6, 1, CREAM) +
        G("ch-frog", FO("M-5 15 C-6 9 -3 7 1 7 C5 7 8 9 7 15 C5 17.4 -3 17.4 -5 15 Z", MOSSL, 1.4) + circ(-2.4, 7, 2.2, MOSSL, 1.1) + circ(4.4, 7, 2.2, MOSSL, 1.1) + circ(-2.4, 7, 1, INK) + circ(4.4, 7, 1, INK) + L("M-2 11.4 Q1 13.4 4 11.4", 1)) + blade(-28, 8, "#54437E", .9) + blade(29, 11, "#54437E", .8);
    }, { move: { ".ch-frog": "tp-boing 1.6s ease-in-out" }, lights: function(){ return soft(16, -40, 26, "#9FC8FF", .26) + soft(-12, -14, 26, LIT, .24) + row([[-2, -39], [7.6, -37.6], [16, -37.4], [25, -37.6], [34.4, -39], [-30, -15.2], [-23.6, -14.6], [-16.6, -14], [-9.4, -13.9], [-2.4, -14.5], [4.6, -15.1]], function(q){ return circ(q[0], q[1], 1.7, "#FFF6B8"); }) + ell(-12.6, -.6, 2, 2.2, "#FFF0A8", 0, .9) + soft(24, 2, 9, "#FFB39E", .26); },
      bits: function(){ return row([[-26, -40, 2], [-12, -48, 2.8], [2, -44, 2], [16, -66, 2.4], [30, -48, 2], [22, -10, 1.8]], function(q){ return circ(q[0], q[1], q[2] * 2, "#E9D6FF", 0).replace("/>", ' opacity=".4"/>') + circ(q[0], q[1], q[2], "#FFF6DA", .7); }); } });

  /* The Echo: a chapel arch of bone, its rose window lit, and the day shift asleep under it */
  function bat(x, y, k){ return turn(x, y, 0, L("M-1.6 -1.4 V1 M1.6 -1.4 V1", 1.2) + FO("M0 0 C-5 1 -6 7 -4.4 12 L-2.6 10.6 L-1.6 14 L0 12.4 L1.6 14 L2.6 10.6 L4.4 12 C6 7 5 1 0 0 Z", "#8A74C4", 1.3) + L("M0 2 V10", 1) + FO("M-4 12.4 L-4.2 19 L-1.6 17 H1.6 L4.2 19 L4 12.4 Q0 8.6 -4 12.4 Z", "#C3B0EC", 1.2) + L("M-2.6 13.2 q.9 1 1.8 0 M.8 13.2 q.9 1 1.8 0", .9), k); }
  piece("bats", "A chapel arch in the Echo, with the day shift asleep under it", "Bone arch with sleeping bats", "one bat wakes and takes off", "Shh. They work nights.",
    function(o){
      var lit = o.night ? ["#FFF0A8", "#9FE8FF", "#FFB3C8"] : ["#FFDF8A", "#7CCBF0", "#F29CB0"];
      function pier(m){ return FO("M" + m * 34 + " 6 L" + m * 32 + " -34 L" + m * 27 + " -52 L" + m * 22 + " -34 L" + m * 20 + " 6 Q" + m * 27 + " 10 " + m * 34 + " 6 Z", m < 0 ? BONE : BONED, 1.8) + L("M" + m * 32 + " -34 H" + m * 22 + " M" + m * 32.6 + " -20 H" + m * 21.4 + " M" + m * 33.4 + " -4 H" + m * 20.6, 1.1) + FO("M" + (m * 27 - 2.4) + " -23.6 V-28 L" + m * 27 + " -31.6 L" + (m * 27 + 2.4) + " -28 V-23.6 Z", "#6F7FB8", 1) + FO("M" + (m * 27 - 2.6) + " -7.6 V-14 L" + m * 27 + " -17.6 L" + (m * 27 + 2.6) + " -14 V-7.6 Z", "#6F7FB8", 1) + circ(m * 27, -54, 2.4, BONE, 1.2) + FO("M" + m * 36 + " 8 L" + m * 35 + " 3 H" + m * 19 + " L" + m * 18 + " 8 Q" + m * 27 + " 12.6 " + m * 36 + " 8 Z", BONE, 1.5); }
      return mound("#8FA6C9", "#5F7299", 34, 15.6, 4) +
        FO("M-22 4 V-34 L0 -65 L22 -34 V4 H14 V-14 C14 -22 8 -28 0 -33 C-8 -28 -14 -22 -14 -14 V4 Z", BONE, 2) + F("M0 -65 L22 -34 V4 H14 V-14 C14 -22 8 -28 0 -33 V-37 C8 -40 10 -46 8 -52 Z", BONED) + L("M-14 4 V-14 C-14 -22 -8 -28 0 -33 C8 -28 14 -22 14 -14 V4", 1.6) + L("M-18 2 V-15 C-18 -24 -10 -32 0 -37.4 C10 -32 18 -24 18 -15 V2", 1.1) +
        /* knuckles up the gable */
        row([[-17, -41], [-11.4, -49], [-5.8, -57], [5.8, -57], [11.4, -49], [17, -41]], function(q){ return circ(q[0], q[1], 2.1, BONE, 1.1); }) + circ(0, -63.4, 2.7, GOLD, 1.2) +
        /* the rose window */
        circ(0, -45.6, 8.4, BONED, 1.5) + times(8, function(i){ var a = i * Math.PI / 4; return ell(Math.cos(a) * 4.7, -45.6 + Math.sin(a) * 4.7, 1.9, 1.9, lit[i % 2 ? 1 : 2], .8); }) + circ(0, -45.6, 2.4, lit[0], .9) +
        pier(-1) + pier(1) + F("M-13.4 6 V-14 C-13.4 -22 -8 -27.4 0 -32 C8 -27.4 13.4 -22 13.4 -14 V6 Q0 9 -13.4 6 Z", o.night ? "#1F2747" : "#33406B") + F("M-8 6.6 V-9 C-8 -15 -4 -18.6 0 -21 C4 -18.6 8 -15 8 -9 V6.6 Q0 8 -8 6.6 Z", o.night ? "#2C3760" : "#465688") + inked("M-13 -21 H13", 1.8, BONE, 1.6) + bat(-8.4, -20, .78) + bat(8.4, -20, .78) + G("ch-bat", bat(0, -20, .98)) +
        /* candles and a skull-less heap of old teeth */
        row([[-10.6, 9, 5], [-6.4, 11, 7], [8.6, 10, 6]], function(q){ return FO("M" + (q[0] - 1.8) + " " + q[1] + " v-" + q[2] + " h3.6 v" + q[2] + " q-1.8 1.4 -3.6 0 z", CREAM, 1.1) + '<path class="tp-flame" d="M' + q[0] + " " + (q[1] - q[2] - 5) + ' q3 3.6 0 5 q-3 -1.4 0 -5 z" fill="#FFB84A" stroke="' + INK + '" stroke-width=".8"/>'; }) + tooth(17, 12, .8, WHITE) + tooth(-19, 13, .7, WHITE) + blade(-28, 12, "#5F7299", .8);
    }, { move: { ".ch-bat": "tp-wiggle 1.8s ease-in-out" }, anim: "tp-cow 2.4s ease-in-out", lights: function(){ return soft(0, -45.6, 19, "#FFE3A0", .3) + times(8, function(i){ var a = i * Math.PI / 4; return ell(Math.cos(a) * 4.7, -45.6 + Math.sin(a) * 4.7, 1.7, 1.7, i % 2 ? "#BFF0FF" : "#FFC4D2", 0, .9); }) + circ(0, -45.6, 2.1, "#FFF6C4") + soft(-8, 0, 13, "#FFB84A", .3) + soft(8.6, 1, 11, "#FFB84A", .3) + row([[-10.6, 4], [-6.4, 4], [8.6, 4]], function(q){ return ell(q[0], q[1] - 2.4, 1.2, 2.2, "#FFE9A0"); }); },
      bits: function(){ return FO("M0 -42 C-4 -48 -14 -50 -19 -44 L-14.6 -43.4 L-14 -39 L-9.4 -40.4 L-6 -35.6 L-3.4 -36 Q0 -32 3.4 -36 L6 -35.6 L9.4 -40.4 L14 -39 L14.6 -43.4 L19 -44 C14 -50 4 -48 0 -42 Z", "#7A67AE", 1.5) + circ(0, -39, 4.2, "#8F7CC4", 1.3) + FO("M-3.6 -41.6 L-4 -46 L-.8 -43 Z M3.6 -41.6 L4 -46 L.8 -43 Z", "#8F7CC4", 1.1) + circ(-1.5, -39.4, .8, INK) + circ(1.5, -39.4, .8, INK); } });

  /* The Red Line: the last train, by the clock that is a heart */
  function heart(x, y, k, c, sw){ return FO("M" + f(x) + " " + f(y + 7 * k) + " C" + f(x - 11 * k) + " " + f(y - 1 * k) + " " + f(x - 8 * k) + " " + f(y - 9 * k) + " " + f(x) + " " + f(y - 4 * k) + " C" + f(x + 8 * k) + " " + f(y - 9 * k) + " " + f(x + 11 * k) + " " + f(y - 1 * k) + " " + f(x) + " " + f(y + 7 * k) + " Z", c, sw || 1.4); }
  piece("train", "The Red Line's last train, right on the heartbeat", "Night train", "it shudders and lets off steam", "Doors closing. The next beat is in one second.",
    function(o){
      var lit = o.night ? "#FFF0A8" : LIT, RED = "#C63A44", REDD = "#8C2333", REDL = "#E8636A";
      var z0 = .75, z1 = 3.15, y1 = 2.55, x1 = 3.35;
      function pane(a, b){ return FO(D(onY(y1, rectUV(a, b, 1.85, 2.75))), lit, 1.2) + L(D([[a + .12, y1, 2.05], [a + .3, y1, 2.55]], true), 1.4, WHITE, .8); }
      return iso(
        box(-.2, .1, 0, 4, 3.4, .22, { top: "#8B7F93", left: "#5F5468", right: "#463D50" }, { sw: 1.6, si: 1 }) + row([.35, .95, 1.55, 2.15, 2.75, 3.35], function(x){ return F(D([[x, .75, .24], [x + .26, .75, .24], [x + .26, 2.95, .24], [x, 2.95, .24]]), BARK); }) + row([1.1, 2.55], function(y){ return L(D([[-.2, y, .3], [3.8, y, .3]], true), 2.8) + L(D([[-.2, y, .3], [3.8, y, .3]], true), 1.2, STEELL); }) ) +
        G("ch-train", iso(
          /* wheels, then the car */
          row([.55, 1.25, 2.25, 2.95], function(x){ var c = P(x, y1, .55); return ell(c[0], c[1], 4, 4.4, "#3A3346", 1.4) + ell(c[0] - .4, c[1], 1.6, 1.8, GOLD, .8); }) +
          box(-.1, .95, z0, x1 + .1, y1 - .95, z1 - z0, { top: REDL, left: RED, right: REDD }, { sw: 1.9, si: 1.1 }) +
          F(D(onY(y1, rectUV(-.1, x1, 1.2, 1.5))), CREAM) + F(D(onX(x1, rectUV(.95, y1, 1.2, 1.5))), CREAMD) + L(D([[-.1, y1, 1.2], [x1, y1, 1.2], [x1, .95, 1.2]], true) + D([[-.1, y1, 1.5], [x1, y1, 1.5], [x1, .95, 1.5]], true), .9) +
          pane(.12, .72) + pane(.92, 1.52) + FO(D(onY(y1, rectUV(1.76, 2.36, .85, 2.8))), REDD, 1.3) + FO(D(onY(y1, rectUV(1.86, 2.26, 1.85, 2.65))), lit, 1) + pane(2.6, 3.2) +
          /* the roof: gold, rounded over */
          FO(D([[-.2, y1 + .1, z1], [x1 + .1, y1 + .1, z1], [x1 + .1, .85, z1], [x1 + .02, 1.1, z1 + .5], [x1 + .02, 1.75, z1 + .66], [-.15, 1.75, z1 + .66], [-.2, 2.3, z1 + .45]]), GOLD, 1.8) + F(D([[x1 + .1, y1 + .1, z1], [x1 + .1, .85, z1], [x1 + .02, 1.1, z1 + .5], [x1 + .02, 1.75, z1 + .66], [x1 + .02, 2.3, z1 + .45]]), GOLDD) + L(D([[x1 + .1, y1 + .1, z1], [x1 + .02, 2.3, z1 + .45], [x1 + .02, 1.75, z1 + .66]], true), 1.1) + L(D([[.2, 2.2, z1 + .46], [2.9, 2.2, z1 + .46]], true), 1.8, "#FFF0B4") +
          row([.7, 1.6, 2.5], function(x){ return box(x, 1.5, z1 + .6, .5, .4, .22, { top: STEELL, left: STEEL, right: STEELD }, { sw: 1.1, si: .7 }); }) +
          /* the face: two windows, the headlamp, the buffer */
          FO(D(onX(x1, rectUV(1.05, 1.68, 2, 2.85))), lit, 1.2) + FO(D(onX(x1, rectUV(1.82, 2.45, 2, 2.85))), lit, 1.2)) +
          (function(){ var c = P(x1, 1.75, 1.3), x = c[0] - C0[0], y = c[1] - C0[1]; return ell(x + .6, y, 4.8, 5.6, GOLD, 1.5) + ell(x + 1.2, y, 3.1, 3.9, "#FFF8D8", 1); })() +
          iso(box(x1, .95, .5, .16, 1.6, .3, { top: STEELL, left: STEEL, right: STEELD }, { sw: 1.3, si: .8 }))) +
        /* the clock on the platform */
        iso(box(-.35, 3.05, 0, 2.2, .85, .42, { top: "#E9D9C2", left: "#B89F86", right: "#927A66" }, { sw: 1.5, si: 1 })) + inked("M-25 10 V-30", 2.4, NAVY, 2) + FO("M-29 12 h8 v-3.4 h-8 z", NAVY, 1.2) + heart(-25, -38, 1.5, CORAL, 1.9) + circ(-25, -39.4, 6.3, "#FFFDF2", 1.4) + L("M-25 -44.4 v1.4 M-25 -35.8 v1.4 M-30 -39.4 h1.4 M-21.4 -39.4 h1.4", 1) + L("M-25 -39.4 V-43 M-25 -39.4 L-22.4 -37.8", 1.3) + L("M-34.6 -41 q0 -3.6 3 -4.6", 1.6, "#FFB1A2") + circ(-25, -46.6, 2.2, GOLD, 1.2) +
        FO("M-13 13.6 v-6 h7 v6 q-3.4 2 -7 0 z", WOODD, 1.2) + L("M-11.4 7.4 q2 -3.6 4 0", 1.2) + L("M-13 10.4 h7", 1, GOLDL);
    }, { move: { ".ch-train": "tp-swing 1.2s ease-in-out" }, lights: function(){ return (function(){ function w(X, a, b){ return D((X ? onX : onY)(X ? 3.35 : 2.55, rectUV(a + .05, b - .05, X ? 2.05 : 1.9, X ? 2.8 : 2.7))); } var c = P(3.35, 1.75, 1.3), x = c[0] - C0[0] + 1, y = c[1] - C0[1]; return iso(on(w(0, .12, .72) + w(0, .92, 1.52) + w(0, 1.86, 2.26) + w(0, 2.6, 3.2) + w(1, 1.05, 1.68) + w(1, 1.82, 2.45))) + soft(-6, -8, 14, LIT, .22) + soft(8, -2, 14, LIT, .22) + soft(x, y, 19, "#FFF3C4", .4) + ell(x, y, 3, 3.8, "#FFFBE6") + soft(-25, -39, 14, "#FFB3A4", .26); })(); },
      bits: function(){ return row([[4, -46, 5], [13, -53, 6.6], [24, -58, 5]], function(q){ return circ(q[0], q[1], q[2], WHITE, .9); }) + heart(-10, -52, .8, CORAL, 1); } });

  /* The Night Fair: three horses, forty bulbs and the striped top */
  function horse(x, y, k, c, d, mane, sad){
    return turn(x, y, 0, L("M-6 4 L-9 10 M-3 5 L-2.4 11 M5 4 L9 8.6 M7 3 L12.4 4.6", 4.2) + L("M-6 4 L-9 10 M-3 5 L-2.4 11 M5 4 L9 8.6 M7 3 L12.4 4.6", 2.2, c) + FO("M-9 -3 C-14 -4 -16 1 -14.6 7 C-12.6 5 -11.4 2 -8.6 1 Z", mane, 1.1) +
      FO("M-9 0 C-9 -5 -4 -5.4 1 -5 C4 -5 5 -8 6 -12 C7 -16 11 -17.6 13 -14.6 L17.6 -10.6 C18.6 -9 17 -7 15 -7.4 L12.4 -8 C11.6 -5 11 -1 9 3 C6 7.4 -7 7.4 -9 0 Z", c, 1.5) + F("M-8.6 1.6 C-4 4 5 4 9.8 1 C9 2.4 9 3 8.6 3.6 C5 7 -7 7 -8.6 1.6 Z", d) + FO("M11.4 -16 L11.6 -20 L14 -15.6 Z", c, 1) + FO("M10.6 -16.4 C5 -16 3 -10 2.4 -5 L5.6 -6 C6.4 -9 7 -12.6 10.6 -14 Z", mane, 1.1) + circ(12.8, -12.2, .9, INK) + FO("M-5 -5.4 Q-1 -3 3 -5 L4 .6 Q-1 3 -5 1 Z", sad, 1.1), k);
  }
  piece("carousel", "Three horses, forty bulbs and no line", "Carousel", "the horses go up and down", "One more time round. Then studying.",
    function(o){
      var bulb = o.night ? "#FFF6C4" : "#FFE27A", rx = 32, ry = 9.4, y0 = -38, top = -61, n = 12, s = "", i;
      function rim(a, dy, k){ return [Math.cos(a) * rx * (k || 1), y0 + Math.sin(a) * ry * (k || 1) + (dy || 0)]; }
      /* the floor and what is behind the middle */
      s += FO("M-31 2 V8 A31 13 0 0 0 31 8 V2 Z", PLUMD, 1.8) + times(9, function(j){ return circ(-27 + j * 6.75, 7.6 + Math.sqrt(1 - Math.pow((-27 + j * 6.75) / 31, 2)) * 11.6, 1.2, bulb, .6); }) + ell(0, 2, 31, 13, "#F3DDB2", 1.6) + ell(0, 2, 24, 9.4, "#E5C38C", 0) + L("M0 2 L-29 -2 M0 2 L-20 11.6 M0 2 L0 15 M0 2 L20 11.6 M0 2 L29 -2", .8, WOODD, .6);
      s += FO("M-8 3 V-36 H8 V3 Q0 7 -8 3 Z", LILAC, 1.6) + F("M2 -36 H8 V3 Q5 4.6 2 5 Z", LILACD) + row([-28, -15], function(y){ return FO("M-5.4 " + y + " h10.8 v8.6 h-10.8 z", y < -20 ? "#CFF1FF" : "#FFE9A8", 1.1) + L("M-3.6 " + (y + 6.4) + " l3 -4.6", 1.2, WHITE); }) + L("M-8 -4 H8", 1.2);
      s += L("M-18 -34 V-2 M20 -34 V-3", 3) + L("M-18 -34 V-2 M20 -34 V-3", 1.3, GOLD);
      s += G("ch-up", horse(-18, -10, .92, "#BFEBDD", "#8CCBB8", TEAL, CORAL)) + G("ch-dn", horse(19, -8, .92, "#F6B8C6", "#D98BA0", PLUM, GOLD)) + L("M1 -34 V9", 3.4) + L("M1 -34 V9", 1.6, GOLD) + G("ch-up", horse(1, -2, 1.16, WHITE, SHADE, GOLD, LILACD));
      /* the striped top, front half only */
      for (i = 0; i < n; i++){ var a = Math.PI * (1 - i / n), b = Math.PI * (1 - (i + 1) / n), p = rim(a), q = rim(b); s += F("M0 " + top + " Q" + f(p[0] * .42) + " " + f((p[1] + top) / 2 + 2.4) + " " + f(p[0]) + " " + f(p[1]) + " L" + f(q[0]) + " " + f(q[1]) + " Q" + f(q[0] * .42) + " " + f((q[1] + top) / 2 + 2.4) + " 0 " + top + " Z", i % 2 ? (i > 7 ? "#E3D2B0" : CREAM) : (i > 7 ? PLUMD : PLUM)); }
      s += O("M-32 " + y0 + " Q-13 -48 0 " + top + " Q13 -48 32 " + y0 + " A32 9.4 0 0 1 -32 " + y0 + " Z", 1.9);
      for (i = 0; i < n; i++){ var c = Math.PI * (1 - i / n), e = Math.PI * (1 - (i + 1) / n), u = rim(c), v = rim(e), m = rim((c + e) / 2, 8.4); s += FO("M" + f(u[0]) + " " + f(u[1]) + " V" + f(u[1] + 3.4) + " Q" + f(m[0]) + " " + f(m[1] + 1) + " " + f(v[0]) + " " + f(v[1] + 3.4) + " V" + f(v[1]) + " Z", i % 2 ? CORAL : GOLD, 1.1); }
      s += times(n + 1, function(j){ var g = rim(Math.PI * (1 - j / n), .4); return circ(g[0], g[1], 1.4, bulb, .7); });
      return s + circ(0, top - .4, 3.2, GOLD, 1.4);
    }, { move: { ".ch-up": "tp-boing 1.8s ease-in-out", ".ch-dn": "tp-boing 1.8s ease-in-out .5s" }, lights: function(){ return soft(0, -32, 28, LIT, .2) + times(13, function(j){ var a = Math.PI * (1 - j / 12), x = Math.cos(a) * 32, y = -37.6 + Math.sin(a) * 9.4; return circ(x, y, 1.5, "#FFF6C4"); }) + times(9, function(j){ var x = -27 + j * 6.75; return circ(x, 7.6 + Math.sqrt(1 - Math.pow(x / 31, 2)) * 11.6, 1.2, "#FFF6C4"); }) + ell(0, 5, 28, 10, LIT, 0, .14); },
      bits: function(){ return row([[-22, -48, CORAL], [-6, -62, GOLD], [14, -58, MINT], [26, -44, LILAC], [4, -48, SKY]], function(q){ return T.star5(q[0], q[1], 3.6, q[2]); }); } });

  /* The terrarium: three germs that asked to stay, behind good brass and good glass */
  piece("glass", "Ferns, warm lamps and three germs who asked to stay", "The terrarium", "three friendly germs wave", "They're good now. Mostly.",
    function(o){
      var X0 = .1, X1 = 3.5, Y0 = .5, Y1 = 3.1, YM = 1.8, Z0 = .7, Z1 = 3.1, Z2 = 4.5, BR = "#D9A13A", BRL = "#FFE08A";
      function bar(list, w){ return L(D(list, true), (w || 1.7) + 1.7) + L(D(list, true), w || 1.7, BR); }
      function germ(x, y, k, c, d, body){ return G("ch-germ", turn(x, y, 0, body(c, d) + circ(-2.4, -.6, 1.9, WHITE, .8) + circ(2.4, -.6, 1.9, WHITE, .8) + circ(-2, -.4, .9, INK) + circ(2, -.4, .9, INK) + L("M-1.8 2.8 Q0 4.6 1.8 2.8", 1.1), k)); }
      return iso(box(X0 - .2, Y0 - .2, 0, X1 - X0 + .4, Y1 - Y0 + .4, .55, { top: WOODL, left: WOOD, right: WOODD }, { sw: 1.8, si: 1.1 }) + L(D([[X0 - .2, Y1 + .2, .3], [X1 + .2, Y1 + .2, .3], [X1 + .2, Y0 - .2, .3]], true), 1, BARK) +
          F(D([[X0, Y0, Z0], [X0, Y1, Z0], [X0, Y1, Z1], [X0, YM, Z2], [X0, Y0, Z1]]), o.night ? "#3E7F86" : "#BDEBE4") + F(D([[X0, Y0, Z0], [X1, Y0, Z0], [X1, Y0, Z1], [X0, Y0, Z1]]), o.night ? "#2F6A74" : "#A5DFD8") +
          box(X0, Y0, .5, X1 - X0, Y1 - Y0, .45, { top: "#7DAE5A", left: "#6B4326", right: "#52321B" }, { sw: 1.3, si: .9 })) +
        /* what grows inside */
        L("M-6 -10 C-13 -18 -17 -26 -16 -33 M-6 -10 C-7 -22 -5 -30 -1 -36 M-6 -10 C0 -18 5 -22 10 -24", 3.8) + L("M-6 -10 C-13 -18 -17 -26 -16 -33 M-6 -10 C-7 -22 -5 -30 -1 -36 M-6 -10 C0 -18 5 -22 10 -24", 2, MOSSL) + row([[-15.6, -31], [-13, -25], [-3, -33], [-6, -26], [6, -23.4]], function(q){ return L("M" + (q[0] - 3.4) + " " + (q[1] + 1.6) + " l3.4 -2 l3.4 2", 1.6, MOSS); }) +
        FO("M19.6 -10 v-9 h4 v10 z", CREAM, 1.2) + FO("M14.6 -18 Q21.6 -30 28.6 -18 Q21.6 -14.6 14.6 -18 Z", CORAL, 1.5) + circ(19, -20.6, 1.4, CREAM) + circ(24, -21.4, 1.2, CREAM) +
        germ(-19.4, -13, .92, "#F58FA8", "#CF5F80", function(c, d){ return row([0, 60, 120, 180, 240, 300], function(a){ return circ(Math.cos(a * Math.PI / 180) * 6.2, Math.sin(a * Math.PI / 180) * 6.2, 1.9, c, 1.1); }) + circ(0, 0, 6.6, c, 1.4) + F("M3 -5.6 A6.4 6.4 0 0 1 -2 6 A8 8 0 0 0 3 -5.6 Z", d, .7); }) +
        germ(9.8, -6.4, .86, "#8FD9F5", "#4FA8D0", function(c){ return inked("M-3 9 C-10 8 -8 3 0 4 C9 5 8 -1 0 -1 C-8 -1 -7 -7 0 -7 C5 -7 7 -10 5 -13", 5.6, c, 2.6); }) +
        germ(-4, -3.6, .56, "#C9A6F2", "#9670CC", function(c, d){ return FO("M-15 1 C-9 -7 9 -7 15 1 C9 8 -9 8 -15 1 Z", c, 1.4) + F("M4 -4.6 C9 -3.6 13 -1 15 1 C11 5.6 5 6.6 0 6.4 C5 3 6 -1 4 -4.6 Z", d, .7); }) + blade(-9, -8, MOSSD, 1) +
        /* the glass over it, and the brass */
        iso(F(D([[X0, Y1, Z0], [X1, Y1, Z0], [X1, Y1, Z1], [X0, Y1, Z1]]), "#E9FFFB", .1) + F(D([[X1, Y0, Z0], [X1, Y1, Z0], [X1, Y1, Z1], [X1, YM, Z2], [X1, Y0, Z1]]), "#8FCFCB", .14) + F(D([[X0, Y1, Z1], [X1, Y1, Z1], [X1, YM, Z2], [X0, YM, Z2]]), "#D9FBF5", o.night ? .25 : .38) +
          L(D([[.5, Y1, 1.3], [1.05, Y1, 2.7]], true), 2.6, WHITE, .75) + L(D([[.95, Y1, 1.3], [1.35, Y1, 2.3]], true), 1.5, WHITE, .75) + L(D([[.5, 2.7, 3.55], [.75, 2.15, 4.15]], true), 2.2, WHITE, .8) +
          bar([[X0, Y1, Z0], [X0, Y1, Z1], [X0, YM, Z2]]) + bar([[(X0 + X1) / 2, Y1, Z0], [(X0 + X1) / 2, Y1, Z1], [(X0 + X1) / 2, YM, Z2]], 1.1) + bar([[X1, Y0, Z0], [X1, Y0, Z1], [X1, YM, Z2], [X1, Y1, Z1]]) + bar([[X1, YM, Z0], [X1, YM, Z2]], 1.1) + bar([[X0, Y1, Z1], [X1, Y1, Z1], [X1, Y0, Z1]]) + bar([[X0, Y1, Z0], [X1, Y1, Z0], [X1, Y0, Z0]]) + bar([[X1, Y1, Z0], [X1, Y1, Z1]]) + bar([[X0, YM, Z2], [X1, YM, Z2]], 2) + row([X0, 1.8, X1], function(x){ var c = P(x, YM, Z2 + .22); return circ(c[0], c[1], 2.2, BRL, 1.1); }) +
          (function(){ var c = P(1.8, Y1 + .2, .29); return FO("M" + f(c[0] - 7) + " " + f(c[1] - 6.2) + " L" + f(c[0] + 7) + " " + f(c[1] + 1.8) + " V" + f(c[1] + 6.6) + " L" + f(c[0] - 7) + " " + f(c[1] - 1.4) + " Z", BRL, 1.1) + heart(c[0], c[1] + .3, .34, CORAL, .8); })());
    }, { move: { ".ch-germ": "tp-wiggle 1.8s ease-in-out" }, lights: function(){ return soft(0, -16, 27, "#C6F7C8", .26) + soft(14, -28, 10, "#FFB39E", .3); },
      bits: function(){ return heart(-14, -34, .7, CORAL, 1) + heart(8, -42, .9, "#FF8FA8", 1) + heart(22, -30, .6, LILAC, 1); } });

  /* Mason: off duty */
  piece("mason", "The night watch, off duty", "Mason, asleep on a crate", "he dreams about a fish", "Off duty. Do not tap. (You tapped.)",
    function(o){
      var OR = "#F0964A", ORD = "#CC6A2C", STR = "#B9521F", CR = "#FFF0DC";
      return iso(box(.15, .15, 0, 3.3, 3.3, 1.75, { top: "#DDA76B", left: WOOD, right: WOODD }, { sw: 1.9, si: 1.2 }) +
          row([.58, 1.17], function(z){ return L(D([[.15, 3.45, z], [3.45, 3.45, z], [3.45, .15, z]], true), 1); }) + FO(D(onY(3.45, rectUV(.15, .5, 0, 1.75))), WOODL, 1.1) + FO(D(onY(3.45, rectUV(3.1, 3.45, 0, 1.75))), WOODL, 1.1) + FO(D(onX(3.45, rectUV(.15, .5, 0, 1.75))), "#B57B48", 1.1) + FO(D(onX(3.45, rectUV(3.1, 3.45, 0, 1.75))), "#B57B48", 1.1) + FO(D([[.5, 3.45, .1], [.8, 3.45, .1], [3.1, 3.45, 1.65], [2.8, 3.45, 1.65]]), WOODL, 1.1) +
          row([[.32, 1.5], [.32, .25], [3.28, 1.5], [3.28, .25]], function(q){ var c = P(q[0], 3.45, q[1]); return circ(c[0], c[1], .8, INK); }) +
          /* the blanket, hanging over two sides */
          FO(D([[.4, .4, 1.78], [3.2, .4, 1.78], [3.2, 3.2, 1.78], [.4, 3.2, 1.78]]), LILAC, 1.4) + FO(D([[.9, 3.5, 1.8], [2.5, 3.5, 1.8], [2.5, 3.5, .75], [2.1, 3.5, .95], [1.7, 3.5, .7], [1.3, 3.5, .95], [.9, 3.5, .72]]), LILACD, 1.4) + F(D([[.9, 3.5, 1.45], [2.5, 3.5, 1.45], [2.5, 3.5, 1.2], [.9, 3.5, 1.2]]), CREAM) + F(D([[.9, .4, 1.8], [2.5, .4, 1.8], [2.5, 3.5, 1.8], [.9, 3.5, 1.8]]), LILACD) + L(D([[1.7, .4, 1.8], [1.7, 3.5, 1.8]], true), 3, CREAM)) +
        /* the cat */
        G("ch-cat", ell(1, -13, 27, 9, INK, 0, .2) + FO("M-23 -18 C-25 -36 -8 -47 8 -46 C24 -45 31 -33 28 -20 C26 -10 14 -7 0 -7 C-14 -7 -22 -10 -23 -18 Z", OR, 2) + F("M14 -45 C26 -42 31 -32 28 -20 C26 -10 14 -7 0 -7 C18 -14 24 -30 14 -45 Z", ORD) + L("M2 -45.6 C1 -41 2 -37 4 -34 M11 -45.4 C11 -41 12 -37.6 14 -35 M20 -42 C20 -38 21 -35.6 23 -33 M27.4 -33 C25.6 -31 25 -29 25.4 -26.6", 2.8, STR) + L("M-14 -36 C-9 -41 -4 -43 0 -43.4", 2.4, "#FFC48A") +
          /* the tail comes round the front */
          inked("M27 -22 C31 -8 16 -5 4 -7", 7.4, OR, 3) + L("M26.6 -14.6 l5 1.6 M21 -9.8 l2.4 4.4 M13.6 -9.6 l.8 4.4", 2.4, STR) + inked("M7 -6.8 L3.6 -7.2", 7, CR, 3) +
          /* the head, down on his paws */
          FO("M-27 -31 L-28.4 -42.6 L-18 -37 Z", OR, 1.7) + FO("M-4.6 -37 L4.4 -43 L4 -31 Z", OR, 1.7) + F("M-25.6 -33.6 L-26.2 -39 L-21 -36 Z M-2 -36 L2.4 -39.4 L2.2 -33.6 Z", "#F9B7B0") + FO("M-29 -22 C-30 -34 -21 -39 -12 -39 C-3 -39 6 -34 5 -22 C4 -12 -4 -9 -12 -9 C-20 -9 -28 -12 -29 -22 Z", OR, 2) + F("M-23 -17 C-22 -22 -16 -23.6 -12 -22 C-8 -23.6 -2 -22 -1 -17 C-2 -11.4 -8 -10.2 -12 -10.2 C-16 -10.2 -22 -11.4 -23 -17 Z", CR) + L("M-12 -38 V-33 M-17 -37.4 L-16.4 -33 M-7 -37.4 L-7.6 -33 M-28.6 -25 l4 1 M-28.4 -20.4 l3.6 0 M4.6 -25 l-4 1 M4.4 -20.4 l-3.6 0", 2, STR) +
          L("M-22.4 -24.6 Q-19.4 -21.4 -16.4 -24.6 M-7.6 -24.6 Q-4.6 -21.4 -1.6 -24.6", 1.8) + FO("M-13.8 -19.6 H-10.2 L-12 -17.4 Z", "#F2788A", 1) + L("M-12 -17.4 V-15.8 M-15.4 -15.6 Q-13.4 -13.4 -12 -15.8 Q-10.6 -13.4 -8.6 -15.6", 1.2) + L("M-25 -17 L-33 -18.4 M-25 -14.6 L-32 -12.6 M1 -17 L8 -18.4 M1 -14.6 L7.4 -12.8", .9) + FO("M-20 -10.4 C-20 -13 -13 -13 -13 -9.6 C-13 -7 -20 -7 -20 -10.4 Z", CR, 1.4) + FO("M-10.6 -9.6 C-10.6 -13 -3.6 -13 -3.6 -10 C-3.6 -6.8 -10.6 -7 -10.6 -9.6 Z", CR, 1.4)) +
        /* his lantern, still on, and the bowl */
        lamp(31, 4, 1.3, o.night) + FO("M-34 8 H-20 L-22 13 H-32 Z", CORAL, 1.4) + ell(-27, 8, 7, 2.4, "#FFD9A8", 1.2);
    }, { move: { ".ch-cat": "tp-boing 2.4s ease-in-out" }, anim: "tp-pop 2.6s", lights: function(){ return lampOn(31, 4, 1.3); },
      bits: function(){ return circ(-6, -47, 1.6, WHITE, .9) + circ(-3, -52, 2.4, WHITE, 1) + FO("M0 -60 C0 -67 8 -69 13 -67 C18 -71 30 -69 30 -61 C31 -54 22 -51 16 -53 C9 -50 0 -53 0 -60 Z", WHITE, 1.4) + FO("M7 -60 C10 -64.6 17 -64.6 20 -60 L24.6 -63.6 V-56.4 L20 -60 C17 -55.6 10 -55.6 7 -60 Z", SKY, 1.2) + circ(10.6, -60.8, .8, INK); } });

  /* A stack of textbooks: it has not fallen yet */
  function slab(x, y, z, w, d, h, c, m, flip){
    var t = .08, pages = { top: CREAM, left: CREAM, right: CREAMD };
    return box(x, y, z, w, d, h, { top: c[0], left: flip ? CREAM : c[1], right: flip ? c[2] : CREAMD }, { sw: 1.7, si: 1 }) +
      (flip ? F(D(onY(y + d, rectUV(x, x + w, z, z + t))) + D(onY(y + d, rectUV(x, x + w, z + h - t, z + h))), c[1]) + L(D([[x + .1, y + d, z + h * .36], [x + w - .1, y + d, z + h * .36]], true) + D([[x + .1, y + d, z + h * .64], [x + w - .1, y + d, z + h * .64]], true), .7, "#B9A67F") + F(D(onX(x + w, rectUV(y + .25, y + .45, z, z + h))) + D(onX(x + w, rectUV(y + d - .45, y + d - .25, z, z + h))), m)
            : F(D(onX(x + w, rectUV(y, y + d, z, z + t))) + D(onX(x + w, rectUV(y, y + d, z + h - t, z + h))), c[2]) + L(D([[x + w, y + .1, z + h * .36], [x + w, y + d - .1, z + h * .36]], true) + D([[x + w, y + .1, z + h * .64], [x + w, y + d - .1, z + h * .64]], true), .7, "#A08E6A") + F(D(onY(y + d, rectUV(x + .25, x + .45, z, z + h))) + D(onY(y + d, rectUV(x + w - .45, x + w - .25, z, z + h))), m));
  }
  piece("books", "Every edition except the one on the list", "Leaning stack of textbooks", "it wobbles and does not fall", "Do NOT pull out the bottom one.",
    function(o){
      var z = 0, s = "", B = [[.1, .3, 3.3, 2.9, .62, ["#5B78C2", "#3C5499", "#2B3E78"], GOLDL, 0], [.35, .15, 2.9, 3.1, .5, ["#F0806C", CORAL, CORALD], CREAM, 1], [.15, .5, 3.1, 2.6, .7, ["#4FA8A4", TEAL, TEALD], GOLDL, 0], [.6, .35, 2.7, 2.8, .46, ["#F7D06A", GOLD, GOLDD], CORAL, 1], [.35, .6, 2.8, 2.4, .6, ["#8E68AE", PLUM, PLUMD], MINT, 0], [.8, .55, 2.3, 2.5, .42, ["#8FE0C6", MINT, MINTD], CREAM, 1], [.7, .85, 2.5, 2.0, .5, ["#E58BA6", "#C95E80", "#9C3F60"], GOLDL, 0]];
      B.forEach(function(q, i){ s += G(i > 3 ? "ch-tip" : "", iso(slab(q[0] + i * .06, q[1] - i * .02, z, q[2], q[3], q[4], q[5], q[6], q[7]))); z += q[4]; });
      var c = P(2.1, 1.6, z), x = c[0] - C0[0], y = c[1] - C0[1];
      return s +
        /* bookmarks, a mug, the glasses, a pencil */
        FO("M-13 -2 L-8 .8 V9 L-10.4 5.6 L-13 6.4 Z", CORAL, 1.1) + FO("M12 -17 L16 -19.4 V-11 L14 -13 L12 -9 Z", MINT, 1.1) +
        G("ch-tip", FO("M" + f(x - 9) + " " + f(y - 12) + " V" + f(y - 2) + " A7 4 0 0 0 " + f(x + 5) + " " + f(y - 2) + " V" + f(y - 12) + " Z", WHITE, 1.6) + F("M" + f(x) + " " + f(y - 12) + " H" + f(x + 5) + " V" + f(y - 2) + " A7 4 0 0 1 " + f(x) + " " + f(y + 1.6) + " Z", SHADE) + ell(x - 2, y - 12, 7, 3.4, WHITE, 1.4) + ell(x - 2, y - 11.6, 5, 2.2, "#7A4A2C", .9) + inked("M" + f(x + 5) + " " + f(y - 9.4) + " q5.4 0 4.6 3.6 q-.6 2.8 -4.6 2.6", 1.6, WHITE, 1.8) + tooth(x - 3.4, y - 4.6, .7, MINT) + G("tp-steam", '<path d="M' + f(x - 4) + " " + f(y - 15) + ' q-2 -3 0 -5.4" fill="none" stroke="#fff" stroke-width="1.8" opacity=".85"/><path d="M' + f(x) + " " + f(y - 15) + ' q2 -3 0 -5.4" fill="none" stroke="#fff" stroke-width="1.8" opacity=".85"/>')) +
        FO("M24 13 L35 8 L36.4 10.4 L25.4 15.6 L21.6 16 Z", GOLD, 1.2) + F("M21.6 16 L24 13 L25.4 15.6 Z", CREAM) + FO("M35 8 L37 7.2 L38.4 9.6 L36.4 10.4 Z", CORAL, 1) + circ(-28, 12, 3.6, "#DDF4FF", 1.4) + circ(-19.6, 15, 3.6, "#DDF4FF", 1.4) + L("M-24.6 12.8 L-23 13.6 M-31.4 11 L-34 7", 1.4);
    }, { move: { ".ch-tip": "tp-swing 1.6s ease-in-out" }, bits: function(){ return row([[-22, -30, 12], [22, -42, -14], [28, -20, 24]], function(q){ return turn(q[0], q[1], q[2], FO("M-4 -5 H4 V5 H-4 Z", "#FFFDF4", 1.1) + L("M-2.2 -2 H2.2 M-2.2 .4 H2.2 M-2.2 2.6 H1", .8, STEELD)); }); } });

  /* Test day: the booth, two sharp pencils and an hour left */
  piece("desk", "The booth, the clock and two sharp pencils", "Test-day desk", "the next bubble fills itself in", "Two hundred down. You've got this.",
    function(o){
      var scr = o.night ? "#DFF6FF" : "#F4FBFF";
      return iso(box(-.1, -.1, 0, 3.8, 3.8, .16, { top: "#CFC3DA", left: "#9C8FAC", right: "#7D7090" }, { sw: 1.6, si: 1 }) +
          /* the booth's two walls */
          FO(D([[0, .2, .16], [0, 3.1, .16], [0, 3.1, 3.7], [0, .2, 4.3]]), "#4FA8A4", 1.7) + FO(D([[0, .2, .16], [3.5, .2, .16], [3.5, .2, 3.7], [0, .2, 4.3]]), "#6FC2BC", 1.7) + F(D([[.3, .2, 2.2], [3.2, .2, 2.2], [3.2, .2, 3.35], [.3, .2, 3.8]]), "#8AD3CC") + L(D([[0, 3.1, 3.7], [0, .2, 4.3], [3.5, .2, 3.7]], true), 3.4) + L(D([[0, 3.1, 3.7], [0, .2, 4.3], [3.5, .2, 3.7]], true), 1.6, CREAM)) +
        /* the wall clock and two notes nobody should have pinned up */
        (function(){ var c = P(2.7, .2, 3.1); return ell(c[0] - C0[0], c[1] - C0[1], 4.4, 5, WHITE, 1.4) + L("M" + f(c[0] - C0[0]) + " " + f(c[1] - C0[1]) + " v-3.2 m0 3.2 l2 1.4", 1.1); })() +
        iso(/* legs, top */
          row([[.3, 2.0], [3.05, 2.0], [3.05, .45]], function(q){ return box(q[0], q[1], .16, .2, .2, 1.4, { top: WOOD, left: WOOD, right: WOODD }, { sw: 1.3, si: .7 }); }) + box(2.3, .5, .3, .95, 1.6, 1.26, { top: WOOD, left: WOOD, right: WOODD }, { sw: 1.5, si: 1 }) + L(D([[2.4, 2.1, .72], [3.15, 2.1, .72]], true) + D([[2.4, 2.1, 1.14], [3.15, 2.1, 1.14]], true), 1) + row([.52, .94, 1.34], function(z){ var c = P(2.78, 2.1, z); return circ(c[0], c[1], .9, GOLDL, .7); }) +
          box(.15, .35, 1.56, 3.25, 1.95, .2, { top: WOODL, left: WOOD, right: WOODD }, { sw: 1.8, si: 1.1 }) +
          /* the monitor faces us */
          box(1.05, .75, 1.76, .8, .5, .1, { top: STEEL, left: STEELD, right: STEELD }, { sw: 1.2, si: .7 }) + box(1.35, .92, 1.8, .2, .14, .5, { top: STEEL, left: STEEL, right: STEELD }, { sw: 1.2, si: .7 }) + box(.45, .85, 2.15, 2, .2, 1.6, { top: "#4A5570", left: NAVY, right: NAVYD }, { sw: 1.8, si: 1 }) + FO(D(onY(1.05, rectUV(.58, 2.32, 2.3, 3.62))), scr, 1.1) +
          L(D([[.75, 1.05, 3.4], [2.1, 1.05, 3.4]], true) + D([[.75, 1.05, 3.2], [1.7, 1.05, 3.2]], true), 1.4, NAVY) + row([2.95, 2.73, 2.51], function(z, i){ var c = P(.85, 1.05, z); return ell(c[0], c[1], 1.3, 1.5, i === 1 ? MINTD : WHITE, .8) + L(D([[1.05, 1.05, z], [1.95 - i * .2, 1.05, z]], true), 1.2, STEELD); }) +
          /* the keyboard, the scratch sheet */
          FO(D([[.5, 1.45, 1.78], [1.75, 1.45, 1.78], [1.75, 1.95, 1.78], [.5, 1.95, 1.78]]), STEELL, 1.2) + L(D([[.6, 1.62, 1.78], [1.65, 1.62, 1.78]], true) + D([[.6, 1.79, 1.78], [1.65, 1.79, 1.78]], true), .9, STEELD) + FO(D([[2, 1.4, 1.78], [2.65, 1.4, 1.78], [2.65, 2.15, 1.78], [2, 2.15, 1.78]]), "#FFFDF0", 1.1) + L(D([[2.12, 1.6, 1.78], [2.5, 1.6, 1.78]], true) + D([[2.12, 1.8, 1.78], [2.5, 1.8, 1.78]], true), .8, SKYD)) +
        /* pencils in their cup, sharp, both of them */
        (function(){ var c = P(3.0, 1.05, 1.76), x = c[0] - C0[0], y = c[1] - C0[1]; return turn(x - 1.4, y - 5, -9, FO("M-1.6 0 V-13 L0 -17.4 L1.6 -13 V0 Z", GOLD, 1.1) + F("M-.8 -15.2 L0 -17.4 L.8 -15.2 Z", INK)) + turn(x + 1.8, y - 5, 11, FO("M-1.6 0 V-12 L0 -16.4 L1.6 -12 V0 Z", "#FFD766", 1.1) + F("M-.8 -14.2 L0 -16.4 L.8 -14.2 Z", INK)) + FO("M" + f(x - 4.4) + " " + f(y - 7) + " V" + f(y) + " A4.4 2.4 0 0 0 " + f(x + 4.4) + " " + f(y) + " V" + f(y - 7) + " A4.4 2.2 0 0 1 " + f(x - 4.4) + " " + f(y - 7) + " Z", CORAL, 1.4) + tooth(x, y - 2, .5, WHITE); })() +
        /* the chair, pulled out, its back to us; the headphones hang on the booth */
        iso(cyl(1.2, 3.05, .16, .52, .3, .52, "#4A5570", NAVYD, "#5C6886", { sw: 1.3, si: .8 }) + cyl(1.2, 3.05, .3, .1, 1.05, .1, STEEL, STEELD, STEEL, { sw: 1.2, si: .7 }) + cyl(1.2, 3.05, 1.05, .68, 1.28, .68, CORAL, CORALD, "#FF8A72", { sw: 1.6, si: 1.1 })) +
        (function(){ var c = P(1.2, 3.05, 1.3), x = c[0] - C0[0], y = c[1] - C0[1]; return inked("M" + f(x - 3) + " " + f(y + 5) + " L" + f(x - 4) + " " + f(y - 4), 1.8, STEEL, 1.4) + FO("M" + f(x - 11) + " " + f(y - 3.6) + " L" + f(x - 11.6) + " " + f(y - 12.6) + " Q" + f(x - 11) + " " + f(y - 16) + " " + f(x - 7.6) + " " + f(y - 14.6) + " L" + f(x + 1.4) + " " + f(y - 9.6) + " Q" + f(x + 3.4) + " " + f(y - 8.4) + " " + f(x + 3.2) + " " + f(y - 5.6) + " L" + f(x + 3) + " " + f(y + 2.4) + " Q" + f(x + 2) + " " + f(y + 4.4) + " " + f(x - .6) + " " + f(y + 3.4) + " L" + f(x - 9.4) + " " + f(y - 1.4) + " Q" + f(x - 11) + " " + f(y - 2.4) + " " + f(x - 11) + " " + f(y - 3.6) + " Z", CORAL, 1.6) + L("M" + f(x - 9.2) + " " + f(y - 11.6) + " L" + f(x + .6) + " " + f(y - 6.2), 1.6, "#FF9C86"); })() +
        (function(){ var c = P(0, 1.5, 3), x = c[0] - C0[0], y = c[1] - C0[1]; return inked("M" + f(x - 3.6) + " " + f(y + 4) + " C" + f(x - 4) + " " + f(y - 5) + " " + f(x + 4) + " " + f(y - 7) + " " + f(x + 3.6) + " " + f(y + 1), 1.5, NAVY, 1.4) + ell(x - 3.6, y + 4.4, 1.7, 2.6, CREAM, 1.1) + ell(x + 3.6, y + 1.2, 1.7, 2.6, CREAM, 1.1); })();
    }, { lights: function(){ var c = P(1.45, 1.05, 2.95), x = c[0] - C0[0], y = c[1] - C0[1]; return soft(x, y, 22, "#BFE9FF", .3) + iso(F(D(onY(1.05, rectUV(.6, 2.3, 2.32, 3.6))), "#E6F8FF", .4)); },
      bits: function(){ return FO("M-20 -50 L-14.6 -44.6 L-4 -57 L-1 -54 L-14.4 -38.6 L-23 -47 Z", MINT, 1.5) + spark(8, -56, 5) + spark(-28, -36, 4); } });

  /* ------------------------------------------------------------------ the home ------------------------------------- */
  /* The practice as the game shows it, its roof off: green stripes by the chair, brick by the stove, a string of lights
     from corner to corner. Two tall walls stand at the back and two low ones in front, so the room is always open. */
  var homes = { "ch-practice": { note: "The old practice with its roof off and every light on", ups: ["flag"], upn: { flag: "A flag on the back corner" },
    door: [5.5, 8.6], brush: [8.35, 9.4], statue: [3, 9.6], spots: { door: [6.45, 10.3] }, h: 7.4, eaves: [[2.3, 8.75, 1.5], [4.6, 8.75, 1.5], 2],
    foot: [2.3, 2.6, 8.7, 8.7], base: [[2.3, 8.7], [8.7, 8.7], [8.7, 2.6]], block: [2.1, 2.4, 9.1, 9.1],
    draw: function(o){
      var X0 = 2.3, X1 = 8.7, Y0 = 2.6, Y1 = 8.7, H = 4.6, LOW = 1.25, lights = "", s = "";
      var CAP = o.snow ? "#FFFFFF" : "#F5C987", CAPL = o.snow ? "#E4EEF7" : "#E3A862", CAPD = o.snow ? "#C9DAE8" : "#B87B42", GR = "#6DB48A", GRL = "#8CCBA2", GRD = "#4A9270", GRDD = "#3B7C60", BR = "#D96F5B", BRD = "#B2503F", lit = o.night ? "#FFF0A8" : "#FFE9A8";
      function left(u0, u1, v0, v1){ return D(onX(X0, rectUV(u0, u1, v0, v1))); }       // on the tall wall at the left (it runs along y)
      function back(u0, u1, v0, v1){ return D(onY(Y0, rectUV(u0, u1, v0, v1))); }       // on the tall wall at the right (along x)
      function at3(x, y, z, inner){ var c = P(x, y, z); return move(c[0], c[1], inner); }
      function ln(a, w, c, op){ return L(D(a, true), w, c, op); }
      /* ---- the floor */
      s += box(X0, Y0, 0, X1 - X0, Y1 - Y0, .22, { top: "#DDA468", left: "#A98B73", right: "#8C7060" }, { sw: 2, si: 1.1 });
      s += times(11, function(i){ var y = Y0 + .5 + i * .52; return ln([[X0, y, .22], [X1, y, .22]], .8, "#B67C46") + row([.9 + (i % 3) * 1.1, 4.1 + (i % 2) * .9], function(x){ return ln([[X0 + x, y, .22], [X0 + x, Math.min(Y1, y + .52), .22]], .8, "#B67C46"); }); });
      /* ---- the two tall walls: stripes over paneling, brick round the stove */
      s += F(left(Y0, Y1, .22, H), GRL) + times(9, function(i){ var u = Y0 + .12 + i * .34; return u < 5.5 ? F(left(u, u + .17, 1.3, H), GR) : ""; }) + F(left(5.7, Y1, .22, H), BR) + times(9, function(r){ var z = .55 + r * .44; return ln([[X0, 5.7, z], [X0, Y1, z]], .8, BRD) + times(4, function(c){ var y = 6.05 + c * .76 + (r % 2) * .38; return y < Y1 ? ln([[X0, y, z], [X0, y, Math.min(H, z + .44)]], .8, BRD) : ""; }); });
      s += F(left(Y0, 5.7, .22, 1.3), "#EDBE82") + times(5, function(i){ return ln([[X0, 3.1 + i * .54, .22], [X0, 3.1 + i * .54, 1.3]], .9, CAPD); }) + ln([[X0, Y0, 1.3], [X0, 5.7, 1.3]], 2.6) + ln([[X0, Y0, 1.3], [X0, 5.7, 1.3]], 1.2, CAP);
      s += F(back(X0, X1, .22, H), GRD) + times(18, function(i){ var u = X0 + .1 + i * .36; return u < X1 - .2 ? F(back(u, u + .18, 1.3, H), GRDD) : ""; }) + F(back(X0, X1, .22, 1.3), "#C98F58") + times(11, function(i){ return ln([[2.85 + i * .55, Y0, .22], [2.85 + i * .55, Y0, 1.3]], .9, "#8E5E34"); }) + ln([[X0, Y0, 1.3], [X1, Y0, 1.3]], 2.6) + ln([[X0, Y0, 1.3], [X1, Y0, 1.3]], 1.2, CAPL);
      s += O(left(Y0, Y1, .22, H), 1.6) + O(back(X0, X1, .22, H), 1.6);
      /* ---- the windows, with their curtains */
      [["x", 3.55, 4.95], ["y", 6.75, 8.15]].forEach(function(q){
        var onW = q[0] === "x" ? left : back, X = q[0] === "x", u0 = q[1], u1 = q[2], m = (u0 + u1) / 2, pl = function(u, v){ return X ? [X0, u, v] : [u, Y0, v]; }, glass = o.night ? "#33457E" : "#FFD0A0";
        s += FO(onW(u0, u1, 1.75, 3.55), WOODL, 1.6) + FO(onW(u0 + .14, u1 - .14, 1.9, 3.4), glass, 1.1) + (o.night ? at3.apply(null, pl(m + .3, 3).concat([circ(0, 0, 1, "#FFF6C4")])) + at3.apply(null, pl(m - .25, 2.4).concat([circ(0, 0, .8, WHITE)])) : F(onW(u0 + .14, u1 - .14, 1.9, 2.5), "#F2957C") + ln([pl(m - .4, 2.1), pl(m - .1, 3.2)], 1.6, WHITE, .7)) + ln([pl(m, 1.9), pl(m, 3.4)], 1.3) + ln([pl(u0 + .14, 2.65), pl(u1 - .14, 2.65)], 1.3) +
          FO(D([pl(u0 - .2, 3.7), pl(u0 + .4, 3.7), pl(u0 + .22, 2.7), pl(u0 + .3, 1.55), pl(u0 - .2, 1.55)]), CORAL, 1.4) + FO(D([pl(u1 + .2, 3.7), pl(u1 - .4, 3.7), pl(u1 - .22, 2.7), pl(u1 - .3, 1.55), pl(u1 + .2, 1.55)]), CORALD, 1.4) + ln([pl(u0, 3.6), pl(u0, 1.7)], 1, "#FF9C86") + ln([pl(u1, 3.6), pl(u1, 1.7)], 1, CORAL) + ln([pl(u0 - .34, 3.76), pl(u1 + .34, 3.76)], 3.4) + ln([pl(u0 - .34, 3.76), pl(u1 + .34, 3.76)], 1.6, GOLD);
      });
      /* ---- what hangs on the back wall: a film on its light box, a shade guide, the license */
      s += FO(back(3.1, 4.1, 2.7, 3.9), "#24406E", 1.5) + F(back(3.22, 3.98, 2.84, 3.76), o.night ? "#8FD8FF" : "#5FA8DA") + at3(3.6, Y0, 3.32, tooth(0, 0, .95, WHITE)) + FO(back(4.4, 5.2, 2.95, 3.85), WOODL, 1.4) + F(back(4.52, 5.08, 3.08, 3.72), CREAM) + at3(4.8, Y0, 3.42, heart(0, 0, .42, CORAL, .8)) + FO(back(5.45, 6.2, 2.6, 3.5), WOODL, 1.4) + F(back(5.56, 6.09, 2.72, 3.38), "#FFFDF2") + ln([[5.66, Y0, 3.2], [5.98, Y0, 3.2]], 1, STEELD) + ln([[5.66, Y0, 3], [5.98, Y0, 3]], 1, STEELD) + at3(5.82, Y0, 2.85, circ(0, 0, 1.3, GOLD, .6));
      /* ---- the counter: a sink, jars, the screen */
      s += box(3.0, Y0 + .05, .22, 3.3, .85, 1.25, { top: CREAM, left: "#8E5E34", right: "#6B4326" }, { sw: 1.7, si: 1.1 }) + row([3.82, 4.64, 5.46], function(x){ return ln([[x, Y0 + .9, .3], [x, Y0 + .9, 1.35]], 1); }) + row([3.65, 4.0, 4.82, 5.64], function(x){ return at3(x, Y0 + .9, 1.05, circ(0, 0, .9, GOLDL, .6)); });
      s += at3(3.55, 2.95, 1.47, FO("M-1.4 0 v-3 h2.8 v3 z", STEELD, 1) + FO("M-6.4 -15.4 L5.4 -8.6 V1 L-6.4 -5.8 Z", NAVY, 1.4) + F("M-5 -13 L4 -7.8 V-1.2 L-5 -6.4 Z", o.night ? "#BFF1FF" : "#9FE0F2") + L("M-3.4 -10 L.6 -7.6 M-3.4 -7.6 L2 -4.4", 1, WHITE)) +
        at3(4.55, 3.0, 1.47, FO("M-3 0 v-6 h6 v6 q-3 2 -6 0 z", "#D8F4F0", 1.2) + ell(0, -6, 3, 1.4, MINT, 1) + L("M-1 -2.6 h2", 1.2, CORAL)) + at3(5.0, 3.05, 1.47, FO("M-2.4 0 v-8 h4.8 v8 q-2.4 1.6 -4.8 0 z", "#FFE3EA", 1.2) + ell(0, -8, 2.4, 1.2, CORAL, 1)) + at3(5.75, 3.05, 1.47, ell(0, 1, 6, 3, STEELL, 1.2) + ell(0, 1.2, 4, 1.8, SKYD, .8) + inked("M1 -2 q0 -6 -4 -5.6", 1.2, STEELL, 1.4));
      /* ---- the stove in its brick chimney, up through where the roof was */
      s += box(X0, 6.0, .22, .75, 1.75, 2.35, { top: "#F0A58C", left: BRD, right: "#C8604D" }, { sw: 1.7, si: 1.1 }) + row([.75, 1.25, 1.75, 2.25], function(z){ return ln([[3.05, 6, z], [3.05, 7.75, z]], .8, "#8E3B30"); }) + row([[6.4, .25, .75], [7.3, .25, .75], [6.2, .75, 1.25], [7.5, .75, 1.25], [6.6, 1.75, 2.25], [7.2, 1.75, 2.25], [6.3, 2.25, 2.55]], function(q){ return ln([[3.05, q[0], q[1]], [3.05, q[0], q[2]]], .8, "#8E3B30"); }) +
        FO(D(onX(3.05, archUV(6.4, 7.35, .3, 1.65))), "#2B2030", 1.5) + at3(3.05, 6.87, .4, '<path class="tp-flame" d="M0 0 C-6 -1 -5 -7 -2.4 -9 C-2 -7 -.6 -7.4 .4 -11.6 C4.6 -8 5.4 -2 0 0 Z" fill="#FF9A3C" stroke="' + INK + '" stroke-width=".9"/>' + F("M0 -.6 C-2.8 -1 -2.4 -4 -.6 -5.4 C2.4 -4 2.4 -1 0 -.6 Z", "#FFE27A")) +
        box(X0, 5.85, 2.57, .95, 2.05, .2, { top: CAP, left: CAPL, right: CAPD }, { sw: 1.5, si: .9 }) + box(X0, 6.35, 2.77, .6, 1.05, 4.1, { top: "#5A3A36", left: BRD, right: "#D0665A" }, { sw: 1.8, si: 1.1 }) + times(8, function(i){ var z = 3.25 + i * .46; return ln([[2.9, 6.35, z], [2.9, 7.4, z]], .8, "#8E3B30") + ln([[2.9, 6.7 + (i % 2) * .35, z], [2.9, 6.7 + (i % 2) * .35, z + .46]], .8, "#8E3B30") + ln([[X0, 7.4, z], [2.9, 7.4, z]], .8, "#7C2F28"); }) +
        box(X0 - .12, 6.22, 6.87, .85, 1.3, .3, { top: o.snow ? WHITE : "#F0A58C", left: BRD, right: "#D0665A" }, { sw: 1.7, si: 1 }) + F(D([[2.42, 6.5, 7.18], [2.8, 6.5, 7.18], [2.8, 7.25, 7.18], [2.42, 7.25, 7.18]]), "#3A2630") + T.smoke(P(2.6, 6.85, 7.4)[0], P(2.6, 6.85, 7.4)[1] - 3);
      s += at3(3.1, 6.15, 2.77, FO("M-2.4 0 v-6 h4.8 v6 q-2.4 1.4 -4.8 0 z", SKY, 1.1) + tooth(0, -3, .5, WHITE)) + at3(3.1, 7.6, 2.77, FO("M-2 0 l-.6 -4 h5.2 l-.6 4 q-2 1.2 -4 0 z", CORAL, 1.1) + L("M0 -4 C-2 -8 -4 -8 -5 -7 M0 -4 C0 -9 1 -10 2.4 -11 M0 -4 C2 -7 4 -7 5 -6", 1.8, MOSSD));
      /* ---- the caps along the tall walls, and the posts */
      s += box(X0 - .32, Y0 - .32, H, .36, Y1 - Y0 + .32, .3, { top: CAP, left: CAPL, right: CAPD }, { sw: 1.8, si: 1 }) + box(X0 - .32, Y0 - .32, H, X1 - X0 + .32, .36, .3, { top: CAP, left: CAPL, right: CAPD }, { sw: 1.8, si: 1 }) + F(D([[X0 - .3, Y0 - .3, H + .3], [X0 + .02, Y0 - .3, H + .3], [X0 + .02, Y0 + .3, H + .3], [X0 - .3, Y0 + .3, H + .3]]), CAP) +
        FO(D(onY(Y1, rectUV(X0 - .32, X0 + .04, 0, H))), CAPL, 1.6) + FO(D(onX(X0 + .04, rectUV(Y1 - .3, Y1, .22, H))), CAPD, 1.3) + FO(D(onX(X1, rectUV(Y0 - .32, Y0 + .04, 0, H))), CAPD, 1.6) + FO(D(onY(Y0 + .04, rectUV(X1 - .3, X1, .22, H))), CAPL, 1.3);
      /* the sign over the counter: a molar with a gold crown, in bulbs */
      var g = P(4.95, Y0 - .1, H + 1.3);
      s += inked("M" + f(g[0] - 7) + " " + f(g[1] + 4) + " V" + f(g[1] + 10.4) + " M" + f(g[0] + 7) + " " + f(g[1] + 8) + " V" + f(g[1] + 18), 2, WOODD, 1.6) + ell(g[0] + 1.6, g[1] + .8, 14.6, 14.6, NAVYD, 1.8) + circ(g[0], g[1], 14.6, NAVY, 1.8) + times(12, function(i){ var a = i * Math.PI / 6; return circ(g[0] + Math.cos(a) * 12, g[1] + Math.sin(a) * 12, 1.2, lit, .6); }) + tooth(g[0], g[1] + .6, 1.75, WHITE) + FO("M" + f(g[0] - 7) + " " + f(g[1] - 1.2) + " C" + f(g[0] - 8.6) + " " + f(g[1] - 9) + " " + f(g[0] - 3) + " " + f(g[1] - 11) + " " + f(g[0]) + " " + f(g[1] - 7.8) + " C" + f(g[0] + 3) + " " + f(g[1] - 11) + " " + f(g[0] + 8.6) + " " + f(g[1] - 9) + " " + f(g[0] + 7) + " " + f(g[1] - 1.2) + " Q" + f(g[0]) + " " + f(g[1] + 1.4) + " " + f(g[0] - 7) + " " + f(g[1] - 1.2) + " Z", GOLD, 1.3) + L("M" + f(g[0] - 5.4) + " " + f(g[1] - 4) + " q.4 -3.4 3 -3.8", 1.3, "#FFF3C4");
      /* ---- the bookshelf by the stove */
      s += box(X0, 4.98, .22, .55, .8, 2.7, { top: CAP, left: WOOD, right: WOODD }, { sw: 1.6, si: 1 }) + row([.35, 1.2, 2.05], function(z){ return F(D(onX(2.85, rectUV(5.06, 5.7, z, z + .7))), "#4A2E1C") + times(5, function(i){ return FO(D(onX(2.85, rectUV(5.08 + i * .125, 5.2 + i * .125, z, z + .46 + (i * 7 % 3) * .08))), [CORAL, SKY, GOLD, MINT, LILAC][(i + Math.round(z * 3)) % 5], .7); }); });
      /* ---- the rug and the chair */
      var c = P(5.75, 5.75, .22), rug = [[24, 13.8, CORAL], [19.6, 11.3, CREAM], [15.2, 8.8, CORAL], [10.8, 6.2, CREAM], [6, 3.4, CORAL]];
      s += rug.map(function(q, i){ return ell(c[0], c[1], q[0], q[1], q[2], i ? 0 : 1.5); }).join("");
      s += move(c[0], c[1], ell(0, 1, 10, 4.6, STEELD, 1.4) + ell(0, -.4, 10, 4.6, STEEL, 1.2) + FO("M-3.6 -1 L-2.6 -9 H3.6 L4.6 -1 Q.6 1.4 -3.6 -1 Z", STEELL, 1.4) +
        inked("M12 -6 V-45", 2.2, STEELL, 1.8) + inked("M12 -45 L-6 -50", 2, STEELL, 1.7) + inked("M-6 -50 L-9 -43", 1.8, STEELL, 1.5) + FO("M-17 -42 C-16 -47 -4 -47 -2 -41.4 L-3.6 -38.6 H-15.4 Z", WHITE, 1.5) + ell(-9.5, -38.8, 5.6, 1.8, lit, 1) +
        /* back, seat, legs, headrest, all one cushion */
        L("M-20 -26 L-7 -11.6 C-4 -8.6 5 -9.6 9 -7 L22 3", 13.6) + L("M-20 -26 L-7 -11.6 C-4 -8.6 5 -9.6 9 -7 L22 3", 10.4, "#2F9468") + L("M-19 -28 L-6 -13.8 C-3 -11 6 -12 10 -9.4 L22.6 .4", 4.4, "#5CC595") + L("M-12.6 -22 L-18 -16.6 M-3 -14 L-6 -7 M10 -11 L6 -4.6", 1.1, "#1C6B4A") + FO("M-28 -33.6 C-26 -38 -19 -36 -17.4 -31 C-18.6 -27.6 -25 -28 -28 -33.6 Z", MINT, 1.5) + inked("M-7 -5 L6 -1.6", 3, WHITE, 2) +
        /* the tray on its arm */
        inked("M12 -16 L20 -14", 1.8, STEELL, 1.5) + FO("M14 -15.4 L24 -18.6 L31 -14.6 L21 -11 Z", STEELL, 1.4) + L("M19 -15.4 L24 -13.6 M22 -16.6 L27 -14.6", 1.1, STEELD) + circ(18.6, -15, 1, CORAL));
      s += at3(7.2, 6.3, .22, move(7, -1, ell(0, 0, 5, 2.4, "#4A5570", 1.2) + inked("M0 0 V-7", 2, STEEL, 1.5) + FO("M-6 -9.6 V-7 A6 3 0 0 0 6 -7 V-9.6 Z", CORALD, 1.3) + ell(0, -9.6, 6, 3, CORAL, 1.3)));
      /* ---- the sofa under the window, a plant, the waiting-room table */
      s += box(6.8, 2.75, .22, 1.7, .95, .55, { top: "#FF9C86", left: CORAL, right: CORALD }, { sw: 1.6, si: 1 }) + box(6.8, 2.7, .77, 1.7, .3, .75, { top: "#FFB1A2", left: "#F58671", right: CORALD }, { sw: 1.5, si: .9 }) + ln([[7.65, 3.0, .8], [7.65, 3.0, 1.5]], 1) + ln([[7.65, 3.7, .24], [7.65, 3.7, .76], [7.65, 3.02, .78]], 1) + at3(7.15, 3.2, .8, FO("M-3.4 -1 L-2.6 -7 L4 -5.6 L3.6 1 Z", GOLD, 1.1));
      s += at3(8.2, 4.5, .22, FO("M-4 -7 H4 L3 0 Q0 1.8 -3 0 Z", GOLD, 1.3) + L("M0 -7 C-3 -14 -7 -16 -9 -14 M0 -7 C-2 -16 -2 -20 0 -23 M0 -7 C3 -14 7 -17 9 -15 M0 -7 C-5 -11 -8 -10 -10 -8 M0 -7 C5 -11 8 -11 10 -9", 3.8) + L("M0 -7 C-3 -14 -7 -16 -9 -14 M0 -7 C-2 -16 -2 -20 0 -23 M0 -7 C3 -14 7 -17 9 -15 M0 -7 C-5 -11 -8 -10 -10 -8 M0 -7 C5 -11 8 -11 10 -9", 2.2, MOSSL));
      s += at3(4.55, 7.35, .22, inked("M0 0 V-6", 2.6, WOODD, 1.6) + FO("M-7.4 -7.6 V-6 A7.4 3.8 0 0 0 7.4 -6 V-7.6 Z", WOODD, 1.3) + ell(0, -7.6, 7.4, 3.8, WOODL, 1.4) + FO("M-3.6 -8 L1 -10 L4.4 -8.2 L-.2 -6.2 Z", WHITE, .9) + L("M-.8 -8.4 L1.8 -7", .8, CORAL));
      /* ---- the low walls: brick by the waiting room, green by the chair, and the doorway between */
      s += box(X1 - .26, Y0 + .04, 0, .3, Y1 - Y0, LOW, { top: CAP, left: CAPL, right: GR }, { sw: 1.9, si: 1.1 }) + F(D(onX(X1 + .04, rectUV(Y0 + .3, Y1 - .3, .3, LOW - .3))), GRL) + O(D(onX(X1 + .04, rectUV(Y0 + .3, Y1 - .3, .3, LOW - .3))), .9) + F(D(onX(X1 + .04, rectUV(Y0 + .04, Y1 + .04, 0, .18))), "#9C8878") + ln([[X1 + .04, Y0 + .04, .18], [X1 + .04, Y1 + .04, .18]], .9);
      function low(a, b, c1, c2){ return box(a, Y1 - .26, 0, b - a, .3, LOW, { top: CAP, left: c1, right: CAPD }, { sw: 1.9, si: 1.1 }) + F(D(onY(Y1 + .04, rectUV(a + .2, b - .2, .3, LOW - .3))), c2) + O(D(onY(Y1 + .04, rectUV(a + .2, b - .2, .3, LOW - .3))), .9) + F(D(onY(Y1 + .04, rectUV(a, b, 0, .18))), "#B39C88") + ln([[a, Y1 + .04, .18], [b, Y1 + .04, .18]], .9); }
      s += low(X0, 4.55, "#E98370", BR) + low(6.45, X1 + .04, GRL, GR);
      /* the doorway: two posts with lamps on, the step and the mat */
      s += FO(D([[4.6, Y1 - .5, .24], [6.4, Y1 - .5, .24], [6.4, Y1 + .1, .24], [4.6, Y1 + .1, .24]]), BR, 1.2) + box(4.6, Y1 + .02, 0, 1.8, .55, .16, { top: "#D9C8B4", left: "#B39C88", right: "#8C7868" }, { sw: 1.5, si: .9 });
      s += row([4.4, 6.35], function(x){ var q = P(x + .15, Y1 - .1, 1.72); return box(x, Y1 - .3, 0, .36, .4, 1.6, { top: CAP, left: CAPL, right: CAPD }, { sw: 1.7, si: 1 }) + FO("M" + f(q[0] - 3.4) + " " + f(q[1]) + " H" + f(q[0] + 3.4) + " V" + f(q[1] - 6.4) + " H" + f(q[0] - 3.4) + " Z", lit, 1.3) + L("M" + f(q[0]) + " " + f(q[1]) + " v-6.4", .8) + FO("M" + f(q[0] - 4.8) + " " + f(q[1] - 6) + " Q" + f(q[0]) + " " + f(q[1] - 12) + " " + f(q[0] + 4.8) + " " + f(q[1] - 6) + " Z", NAVY, 1.3); });
      /* flower boxes along the green side */
      s += row([4.0, 6.2], function(y){ return box(X1 + .06, y, .1, .42, 1.5, .4, { top: "#5A3A24", left: WOOD, right: WOODD }, { sw: 1.4, si: .9 }) + times(6, function(i){ var q = P(X1 + .3, y + .15 + i * .25, .55); return ell(q[0], q[1] + .4, 2.6, 2, i % 2 ? MOSS : MOSSD) + circ(q[0], q[1] - 1.6, 1.5, [CORAL, GOLDL, LILAC][i % 3], .7); }); });
      /* ---- the string of lights, corner to corner over the room */
      var a = P(X0 - .14, Y1 - .15, H + .3), b = P(X1 - .15, Y0 - .14, H + .3), m = P(X0 - .14, Y0 - .14, H + .3), wire = [], bulbs = [];
      function hang(p, q, sag, n){ var pts = [], i; for (i = 0; i <= 20; i++){ var t = i / 20; pts.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + Math.sin(t * Math.PI) * sag]); } wire.push(D2(pts, true)); for (i = 1; i < n; i++){ var u = i / n; bulbs.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u + Math.sin(u * Math.PI) * sag + 2]); } }
      hang([a[0], a[1] - 9], [b[0], b[1] - 9], 13, 15);
      s += inked("M" + f(a[0]) + " " + f(a[1]) + " v-10", 1.8, WOODD, 1.5) + inked("M" + f(b[0]) + " " + f(b[1]) + " v-10", 1.8, WOODD, 1.5) + wire.map(function(d){ return L(d, 1.1); }).join("") + bulbs.map(function(q){ return circ(q[0], q[1], 2, lit, .9); }).join("");
      if (o.up.flag) s += T.flagOn(X0 - .14, Y0 - .14, H + .3, 2.3);
      if (o.night){
        lights += F(D([[X0, Y0, .22], [X1, Y0, .22], [X1, Y1, .22], [X0, Y1, .22]]), LIT, .1) + F(left(Y0, Y1, .22, H), LIT, .16) + F(back(X0, X1, .22, H), LIT, .13);
        lights += bulbs.map(function(q){ return soft(q[0], q[1], 6, LIT, .22) + circ(q[0], q[1], 1.7, "#FFFBE0"); }).join("") + times(12, function(i){ var t = i * Math.PI / 6; return circ(g[0] + Math.cos(t) * 12, g[1] + Math.sin(t) * 12, 1.2, "#FFFBE0"); }) + soft(g[0], g[1], 21, LIT, .22);
        var fl = P(3.05, 6.87, .9); lights += soft(fl[0], fl[1], 14, "#FF9A3C", .36) + soft(c[0] - 9, c[1] - 36, 14, LIT, .34) + ell(c[0] - 9.5, c[1] - 38.8, 5, 1.5, "#FFFBE0") + F("M" + f(c[0] - 15) + " " + f(c[1] - 37.6) + " L" + f(c[0] - 21) + " " + f(c[1] + 1) + " H" + f(c[0] + 12) + " L" + f(c[0] - 4) + " " + f(c[1] - 37.6) + " Z", LIT, .12);
        row([4.4, 6.35], function(x){ var q = P(x + .15, Y1 - .1, 1.72); lights += soft(q[0], q[1] - 3, 9, LIT, .3); return ""; });
      }
      return { body: s, lights: lights };
    } } };

  /* ------------------------------------------------------------------ the scene ------------------------------------ */
  /* The harbor at sundown, from the bluff: the town on its stilts up the cliffs at the left with the gold crown on its
     clock tower, the sun going into the sea, the ferry coming in and the striped lighthouse at the right, and the quay
     in front. The home covers the middle of the picture (x 150 to 250), so nothing that matters is drawn there. */
  function stilt(x, y, w, h, c, roof, n, dark){
    var s = L("M" + f(x - w * .36) + " " + y + " l-1.6 34 M" + f(x + w * .36) + " " + y + " l1.6 34 M" + x + " " + y + " v34", 2.4) + L("M" + f(x - w * .36) + " " + y + " l-1.6 34 M" + f(x + w * .36) + " " + y + " l1.6 34 M" + x + " " + y + " v34", 1.1, dark ? "#4A3A55" : BARK) + L("M" + f(x - w * .4) + " " + (y + 11) + " L" + f(x + w * .4) + " " + (y + 5), .9);
    s += FO("M" + f(x - w / 2 - 2) + " " + (y - 1) + " h" + f(w + 4) + " v2.8 h-" + f(w + 4) + " z", dark ? "#6B4C58" : WOODD, 1) + FO("M" + f(x - w / 2) + " " + (y - 1) + " v-" + h + " h" + w + " v" + h + " z", c[0], 1.3) + F("M" + f(x + w * .16) + " " + (y - 1.6) + " v-" + (h - 1) + " h" + f(w * .31) + " v" + (h - 1) + " z", c[1]) +
      FO("M" + f(x - w / 2 - 2.6) + " " + (y - h) + " L" + f(x - w * .2) + " " + f(y - h - 7.4) + " H" + f(x + w * .2) + " L" + f(x + w / 2 + 2.6) + " " + (y - h) + " Z", roof, 1.3);
    return s + times(n, function(i){ var q = x - w / 2 + (i + .5) * w / n; return FO("M" + f(q - 1.7) + " " + (y - 4.4) + " v-4.6 h3.4 v4.6 z", dark ? "#FFFFC8" : "#FFE08A", .8); });
  }
  var scenes = { "ch-dusk": T.hillScene({
    noSnow: true, farLift: 0, path: "boards", treeKind: "pine", lamp: "lantern", grade: ["#F58A6A", .07],
    ground: function(o){ return o.night ? ["#41706C", "#315A5E", "#284A54", "#5F958A"] : ["#B4C98A", "#93B07E", "#76967A", "#5E8068"]; },
    sky: function(o){
      var c = o.night ? ["#141A3C", "#1B2149", "#252A5A", "#33336B", "#473F7C", "#66508A", "#8C6494"] : ["#5A4F96", "#7F5CA0", "#AB6AA2", "#D67A92", "#F29380", "#FFB274", "#FFD28A"];
      var s = T.bands(c, 0, 79);
      if (o.night) s += T.starField(23, 34, 60) + soft(296, 32, 27, "#FFF3C4", .16) + T.moon(294, 32);
      else s += [34, 27, 21].map(function(r, i){ return circ(296, 47, r, ["#FFB98A", "#FFCB92", "#FFE0A0"][i]).replace("/>", ' opacity=".55"/>'); }).join("") + T.sun(296, 47);
      /* long flat clouds, lit from under */
      return s + row([[92, 20, 30], [70, 26, 20], [330, 18, 24], [252, 16, 18], [346, 62, 14]], function(q){ var x = q[0], y = q[1], w = q[2]; return F("M" + (x - w) + " " + y + " q" + w * .5 + " -5 " + w + " -3.4 q" + w * .6 + " -2 " + w + " 3.4 q-" + w * .7 + " 3 -" + w * 2 + " 0 z", o.night ? "#6A5C9A" : "#F7A9A0", .8) + F("M" + (x - w * .7) + " " + (y + .6) + " q" + w * .7 + " 2.4 " + w * 1.4 + " 0 q-" + w * .6 + " 2.6 -" + w * 1.4 + " 0 z", o.night ? "#9A86BE" : "#FFE0B4", .9); });
    },
    far: function(o){
      var n = o.night, sea = n ? ["#4B4C86", "#3A3F78", "#2C3569", "#23305E"] : ["#F3A27E", "#D98592", "#A9739F", "#7A6AA4"], s = "";
      s += T.bands(sea, 78, 134) + L("M30 78.6 H370", 1.2, n ? "#8C7FB8" : "#FFE3B0");
      /* what the sun (or the moon) lays on the water */
      s += G("tp-water", row([[82, 12], [86, 17], [90, 11], [94, 19], [99, 13], [104, 21]], function(q){ return L("M" + (296 - q[1]) + " " + q[0] + " h" + q[1] * 2, 1.9, n ? "#FFF3C4" : "#FFE9A8", n ? .5 : .9); })) + L("M256 90 h9 M262 84 h7 M322 92 h10 M346 86 h12 M318 101 h8", 1.3, n ? "#8C8FC8" : "#FFD0B4", .7);
      /* far headland, then the ferry */
      s += F("M318 79 C326 72 340 70 352 71 L372 68 V79 Z", n ? "#3A3868" : "#A8648E", .9);
      s += G("tp-float", move(267, 87, F("M-17 3 h34 v2 q-17 3 -34 0 z", n ? "#1E2850" : "#6C5A92", .6) + FO("M-19 -4 H19 L15 4 H-14 Z", "#2F8F6E", 1.4) + F("M-16 .6 H17 L15 4 H-14 Z", CORAL) + FO("M-13 -4 V-10.6 H12 V-4 Z", CREAM, 1.3) + FO("M-8 -10.6 V-15.6 H6 V-10.6 Z", CREAM, 1.2) + FO("M-4 -15.6 V-22.4 H2 V-15.6 Z", CORAL, 1.2) + F("M-3.4 -21.6 h4.8 v2 h-4.8 z", NAVY) + row([-10, -5.4, -.8, 3.8, 8.4], function(x){ return FO("M" + x + " -9 h2.6 v2.8 h-2.6 z", n ? "#FFF0A8" : LIT, .7); }) + circ(-4, -13, 1.1, LIT, .6) + circ(1.6, -13, 1.1, LIT, .6) + L("M16 -4 V-13 L12 -10.6", 1))) + F("M264 63 q-5 -3 -9 -1 q-5 -4 -9 1 q6 4 18 0 z", n ? "#6A5C9A" : "#FFE6DC", .8);
      /* the lighthouse on its rocks */
      s += FO("M318 122 L322 107 L329 103 L334 97 L346 96 L352 103 L360 106 L366 122 Z", n ? "#3D3A66" : "#8A6A92", 1.6) + F("M340 96.6 L346 96 L352 103 L360 106 L366 122 H344 L347 107 Z", n ? "#302E56" : "#6C5080") + L("M326 111 l5 -3 M351 109 l4 3", 1.1);
      s += FO("M332.6 99 L335.4 50 H344.6 L347.4 99 Q340 102 332.6 99 Z", CREAM, 1.7) + row([[60, 70], [80, 90]], function(q){ var a = (q[0] - 50) * .058, b = (q[1] - 50) * .058; return F("M" + f(335.4 - a) + " " + q[0] + " H" + f(344.6 + a) + " L" + f(344.6 + b) + " " + q[1] + " H" + f(335.4 - b) + " Z", CORAL); }) + F("M341.6 50 H344.6 L347.4 99 Q345 100 342.4 100.4 Z", INK, .2) + O("M332.6 99 L335.4 50 H344.6 L347.4 99 Q340 102 332.6 99 Z", 1.7) + FO("M338 100 v-7 a2.4 2.4 0 0 1 4.8 0 v7 z", TEALD, 1) + FO("M339 77.6 h2.6 v-3.6 h-2.6 z", LIT, .8) +
        FO("M333 50 H347 V46.6 H333 Z", NAVY, 1.3) + FO("M335.6 46.6 V37.6 H344.4 V46.6 Z", n ? "#FFF6C4" : LIT, 1.3) + L("M340 37.6 V46.6", 1) + FO("M334 37.6 Q340 28 346 37.6 Z", CORAL, 1.4) + circ(340, 31, 1.6, GOLD, 1);
      if (n) s += row([60, 78, 94], function(w){ var x = 335.6 - w, h = w * .2; return F("M335.6 41 L" + f(x) + " " + f(40 - h) + " Q" + f(x - 7) + " " + 39 + " " + f(x) + " " + f(42 + h) + " L335.6 44 Z", "#FFF3C4", .09); }) + F("M344.4 41 L372 36 V50 L344.4 44 Z", "#FFF3C4", .26) + soft(340, 42, 13, "#FFF3C4", .4);
      /* ---- the town: cliffs first, then the houses from the top row down */
      s += FO("M28 38 C38 32 48 36 56 42 C64 40 72 42 78 48 C90 46 100 52 106 60 C116 60 124 66 128 74 C138 76 146 82 150 92 L156 134 H28 Z", n ? "#494579" : "#A9759A", 1.8) + F("M28 62 C44 58 60 64 72 72 C88 72 98 80 104 88 C118 88 130 94 138 102 L144 134 H28 Z", n ? "#3B3967" : "#8A5C88") + L("M40 46 q8 -2 13 3 M84 54 q8 0 12 5 M112 67 q6 1 9 6", 1.4, n ? "#6A64A0" : "#D7A0B4");
      /* the clock tower wears the crown */
      s += FO("M82 56 V24 H98 V56 Z", n ? "#8A82AE" : "#F3DEC4", 1.5) + F("M92 24.6 H97.4 V56 H92 Z", n ? "#6A628E" : "#D2AE98") + FO("M80 24 C77 19 78 9 83.6 9 C87 9 88 12 90 12 C92 12 93 9 96.4 9 C102 9 103 19 100 24 Z", GOLD, 1.6) + F("M96.4 9 C102 9 103 19 100 24 H94 C97 19 97.6 14 96.4 9 Z", GOLDD) + L("M81.6 18 q-.6 -5 2.4 -6", 1.4, "#FFF3C4") + circ(90, 33, 5, n ? "#FFF6C4" : "#FFFDF2", 1.2) + L("M90 33 V29.6 M90 33 L92.2 34.4", 1);
      s += stilt(54, 50, 17, 13, n ? ["#5B6AA8", "#45508A"] : ["#6F95C4", "#4F72A4"], n ? "#8E4E5E" : CORALD, 2, n) + stilt(72, 62, 15, 11, n ? ["#C07A54", "#985B40"] : ["#F2A65E", "#CF7F42"], n ? "#4A3A6A" : PLUM, 2, n) + stilt(112, 74, 17, 13, n ? ["#A8505A", "#823C48"] : ["#E57462", "#BC5046"], n ? "#2F5A66" : TEAL, 2, n) + stilt(52, 82, 19, 14, n ? ["#B48A5C", "#8C6844"] : ["#F7CF7E", "#D9A452"], n ? "#8E4E5E" : CORAL, 3, n) + stilt(92, 86, 18, 13, n ? ["#4F8A88", "#3A696C"] : ["#6FC2B4", "#489A90"], n ? "#7A4458" : CORALD, 2, n) + stilt(133, 91, 16, 11, n ? ["#7E70B0", "#5E5290"] : ["#B79BE6", "#8B6CC4"], n ? "#7A5A3C" : GOLDD, 2, n) + stilt(71, 103, 17, 12, n ? ["#A8505A", "#823C48"] : ["#EE8570", "#C45A4C"], n ? "#2F4A70" : NAVY, 2, n);
      /* stairs and strings of lamps between them */
      s += L("M62 53 L66 59 M80 64 L86 76 M101 88 L106 78", 2.2) + L("M62 53 L66 59 M80 64 L86 76 M101 88 L106 78", 1, WOODL) + L("M60 35 Q72 47 82 34 M98 38 Q106 58 108 54", .8) + row([[65, 39], [71, 41], [77, 39], [101, 46], [105, 53]], function(q){ return circ(q[0], q[1], 1.3, n ? "#FFF6C4" : LIT, .6); });
      s += L("M150 60 q3 -3 5 0 q2 -3 5 0 M136 50 q2.4 -2.4 4 0 q1.6 -2.4 4 0 M318 28 q2.4 -2.4 4 0 q1.6 -2.4 4 0", 1.2, n ? "#A9A3D0" : INK, .8);
      return s;
    },
    flat: function(o, ok){
      var c = o.night ? ["#2F5A56", "#4C807A", "#8C6FA8"] : ["#7FA06E", "#CBDB9C", "#C98BB0"];
      return T.scatter(411, 46, ok, function(x, y, i){ return i % 5 === 0 ? row([[-3, 0], [0, -2], [3, .6]], function(q){ return L("M" + f(x + q[0]) + " " + f(y + q[1] + 4) + " v-4", 1, c[0]) + circ(x + q[0], y + q[1] - .6, 1.5, i % 2 ? c[2] : o.night ? "#C9B06A" : "#FFE08A", .6); }) : i % 5 === 1 ? ell(x, y, 2.4, 1.4, o.night ? "#7F86A0" : "#E3D3C0", .8) : T.tuft(x, y, i % 2 ? c[0] : c[1], .85); }).join("");
    },
    props: function(o, ok){
      var n = o.night, g = n ? ["#35665E", "#264C4A"] : ["#6F9E6C", "#4C7C5A"];
      return T.scatter(97, 13, function(a, b, x, y){ return ok(a, b, x, y) && a > 58 && a < 342 && b < 222 && !(a > 250 && a < 318 && b < 112) && !(a > 288 && b > 186) && !(a > 62 && a < 156 && b > 156); }, function(a, b, i, r, x, y){
        var s = ell(a, b + 1, 9, 2.6, INK, 0, .13);
        if (i % 4 === 0) s += T.pine(a, b, 26 + 10 * r(), g, false) + T.pine(a + 9, b + 3, 17, g, false);
        else if (i % 4 === 1) s += FO("M" + f(a - 5) + " " + f(b - 11) + " q-2 5.5 0 11 q5 2.6 10 0 q2 -5.5 0 -11 z", WOOD, 1.4) + F("M" + f(a + 1.6) + " " + f(b - 11) + " h3.4 q2 5.5 0 11 q-1.6 .9 -3.4 1.2 z", WOODD) + L("M" + f(a - 5.8) + " " + f(b - 7.6) + " q5.8 2.4 11.6 0 M" + f(a - 5.8) + " " + f(b - 3.4) + " q5.8 2.4 11.6 0", 1.5, STEELD) + ell(a, b - 11, 5, 2.2, WOODL, 1.2);
        else if (i % 4 === 2) s += move(a, b, FO("M-8 -7 L0 -10.4 L8 -7 L0 -3.6 Z", WOODL, 1.2) + FO("M-8 -7 V1 L0 4.6 V-3.6 Z", WOOD, 1.2) + FO("M8 -7 V1 L0 4.6 V-3.6 Z", WOODD, 1.2) + L("M-8 -3 L0 .6 L8 -3", .9) + FO("M-4 -8.4 q1 -6 5 -5.4 q4 -.6 4 4.4 q-4 3 -9 1 z", CORAL, 1.1));
        else s += FO(T.lumps(a, b - 5, 7.4, i + 4, 8, .8), g[0], 1.5) + row([[-3, -7], [2.6, -8.4], [4, -3.4], [-1, -3]], function(q){ return circ(a + q[0], b + q[1], 1.3, n ? "#A07FC0" : "#F0A5C0", .6); });
        return { x: x, y: y, s: s };
      });
    },
    fg: function(o){
      var n = o.night, w = n ? ["#8A6A54", "#6B4F42", "#4A3634"] : ["#D9A66E", "#B67F4C", "#7C5232"], s = "";
      function top(x){ return 240 + 5 * Math.pow((x - 200) / 170, 2); }
      s += '<rect x="30" y="247" width="340" height="60" fill="' + (n ? "#26356A" : "#6D6BA8") + '"/>' + G("tp-water", L("M62 265 h16 M106 270 h22 M152 264 h14 M194 270 h22 M238 265 h12 M326 268 h20", 1.6, n ? "#7C84C4" : "#F7B7A4", .8));
      s += row([56, 100, 144, 188, 232, 276, 320, 350], function(x){ return FO("M" + (x - 2.4) + " 249 V284 H" + (x + 2.4) + " V249 Z", w[2], 1.2); });
      s += FO(D2(T.trace(top, 30, 370).concat(T.trace(function(x){ return top(x) + 12; }, 30, 370).reverse())), w[0], 1.8) + FO(D2(T.trace(function(x){ return top(x) + 12; }, 30, 370).concat(T.trace(function(x){ return top(x) + 16; }, 30, 370).reverse())), w[1], 1.4) + times(33, function(i){ var x = 40 + i * 10; return L("M" + x + " " + f(top(x)) + " L" + f(x + (x - 200) * .03) + " " + f(top(x) + 12), .9, w[2]); });
      /* bollards and their rope, lamps, a life ring, a coil, and the rowboat below */
      var b = [62, 104, 146, 252, 294, 336];
      s += row([[62, 104], [104, 146], [252, 294], [294, 336]], function(q){ var m = (q[0] + q[1]) / 2, d = "M" + q[0] + " " + f(top(q[0]) - 5) + " Q" + m + " " + f(top(m) + 5) + " " + q[1] + " " + f(top(q[1]) - 5); return L(d, 3) + L(d, 1.5, "#E8CFA0"); }) + row(b, function(x){ var y = top(x) + 4; return ell(x + 1, y, 5.4, 2, INK, 0, .16) + FO("M" + (x - 3) + " " + f(y) + " V" + f(y - 13) + " H" + (x + 3) + " V" + f(y) + " Q" + x + " " + f(y + 2) + " " + (x - 3) + " " + f(y) + " Z", w[1], 1.4) + ell(x, y - 13, 3.6, 1.7, w[0], 1.2) + L("M" + (x - 3) + " " + f(y - 9) + " h6", 2, CREAM); });
      s += row([83, 315], function(x){ var y = top(x) + 3; return inked("M" + x + " " + f(y) + " V" + f(y - 30) + " H" + (x + (x < 200 ? 8 : -8)), 2, n ? "#3A4470" : NAVY, 1.6) + lamp(x + (x < 200 ? 8 : -8), y - 22, 1.05, n) + (n ? soft(x + (x < 200 ? 8 : -8), y - 22, 12, LIT, .3) + ell(x + (x < 200 ? 8 : -8), 273, 5, 1.6, LIT, 0, .5) : ""); });
      s += circ(125, 243, 6, WHITE, 1.4) + L("M125 237 v3.4 M125 245.6 v3.4 M119 243 h3.4 M127.6 243 h3.4", 2.6, CORAL) + circ(125, 243, 2.7, w[0], 1.2) + row([0, 1, 2], function(i){ return ell(272, 247 - i * 2, 6.4 - i * .8, 2.6, "#E8CFA0", 1); });
      return s + G("tp-float", move(284, 266, FO("M-22 -6 H22 L15 6 H-15 Z", n ? "#3F7F92" : "#3FA0A8", 1.5) + F("M-19 0 H19 L15 6 H-15 Z", CREAM) + FO("M-22 -8 H22 V-5 H-22 Z", w[0], 1.2) + inked("M-4 -7 L-20 -13", 1.6, WOODL, 1.4) + O("M-22 -6 H22 L15 6 H-15 Z", 1.5)));
    }
  }) };
  return { k: "crownharbor", homes: homes, scenes: scenes, yard: yard, outfits: outfits };
}
