/* The Stephan curve: plaque pH after sugar, the critical pH of 5.5, and a second exposure.

   Sources (what each settled; the drawing is new, not copied):
   - Stephan, J Dent Res 1944;23:257 (Intra-oral hydrogen-ion concentrations associated with dental caries activity),
     and Bowen, Odontology 2013;101:2 (The Stephan curve revisited), its abstract checked for this drawing, the timings
     from the standard cariology texts: plaque pH falls within minutes of a
     sugar rinse, bottoms out within about 5 to 10 minutes, and climbs back to its resting level (near neutral, about
     6.5 to 7) over the next 30 to 60 minutes as saliva clears and buffers the acid.
   - Dentalcare (P&G) CE 713, The Stephan curve (read for this drawing): the critical pH is generally 5.5;
     below it enamel demineralizes, above it remineralization can occur.
   - The course notes (out/src/om.md, OM-1) decide what is named: below 5.5 in minutes, enamel dissolves, saliva's
     bicarbonate buffers it back over 30 to 60 minutes, and frequent exposures keep plaque acidic longer, so how often
     matters more than how much.
   Schematic: a smooth curve with its low point near pH 4.7 at about 7 minutes, under 5.5 for about 20 minutes and
   nearly back to rest by 45 to 60 minutes; real curves vary with the person, the plaque and the food, and the resting pH and the low point are drawn, not
   labeled. */

const INK = "#3B2E3A", MUTE = "#7d6f7a";
const f = (n) => Math.round(n * 10) / 10;
/* the plot: minutes -10 to 120 across, pH 4 to 7.5 up */
const X0 = 96, X1 = 532, YT = 48, YB = 328;
const X = (t) => f(X0 + (t + 10) * (X1 - X0) / 130);
const Y = (p) => f(YT + (7.5 - p) * (YB - YT) / 3.5);
const REST = 6.8, DROP = 2.5;
const dip = (u) => u <= 0 ? 0 : (1 - Math.exp(-Math.pow(u / 3.2, 1.5))) * Math.exp(-Math.pow(u / 25, 1.6));
const EXPO = [0, 60];
const ph = (t) => REST - DROP * EXPO.reduce((a, t0) => Math.max(a, dip(t - t0)), 0);
const pts = []; for (let t = -10; t <= 120.001; t += 0.5) pts.push([X(t), Y(ph(t))]);
const curve = "M " + pts.map((q) => q.join(" ")).join(" L ");
/* the acid's time below 5.5, filled between the line and the curve */
const crit = Y(5.5);
const below = (t0) => {
  const q = []; for (let t = t0; t <= t0 + 40; t += 0.25) { const p = ph(t); if (p < 5.5) q.push([X(t), Y(p)]); }
  return `M ${q[0][0]} ${crit} L ${q.map((r) => r.join(" ")).join(" L ")} L ${q[q.length - 1][0]} ${crit} Z`;
};
const trough = (t0) => { let best = [t0, 9]; for (let t = t0; t < t0 + 20; t += 0.25) if (ph(t) < best[1]) best = [t, ph(t)]; return best; };
/* where the curve crosses a pH on its way down or back up */
const cross = (t0, p, up) => { for (let t = up ? t0 + 60 : t0; up ? t > t0 : t < t0 + 60; t += up ? -0.1 : 0.1) if (ph(t) <= p) return t; return t0; };

/* a sugar cube with an arrow into the curve */
function cube(x, y){
  const s = 15;
  return `<path d="M ${x} ${y + 32} L ${x} ${Y(REST) - 12}" stroke="${MUTE}" stroke-width="3" stroke-linecap="round" marker-end="url(#__U__ar)"/>` +
    `<path d="M ${x - s} ${y - 6} L ${x} ${y - 13} L ${x + s} ${y - 6} L ${x} ${y + 1} Z" fill="#FFFFFF"/>` +
    `<path d="M ${x - s} ${y - 6} L ${x} ${y + 1} L ${x} ${y + 19} L ${x - s} ${y + 12} Z" fill="#F3EEF2"/>` +
    `<path d="M ${x + s} ${y - 6} L ${x} ${y + 1} L ${x} ${y + 19} L ${x + s} ${y + 12} Z" fill="#DCD3DA"/>` +
    `<path d="M ${x - s} ${y - 6} L ${x} ${y - 13} L ${x + s} ${y - 6} L ${x + s} ${y + 12} L ${x} ${y + 19} L ${x - s} ${y + 12} Z M ${x - s} ${y - 6} L ${x} ${y + 1} L ${x + s} ${y - 6} M ${x} ${y + 1} L ${x} ${y + 19}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<circle cx="${x - 5}" cy="${y + 7}" r="1.6" fill="#B9ACB6"/><circle cx="${x + 6}" cy="${y + 4}" r="1.6" fill="#B9ACB6"/><circle cx="${x + 1}" cy="${y - 6}" r="1.6" fill="#D9D0D6"/>`;
}

const lab = (L, d, p) => `<g class="rsf-lab">${p ? `<path class="rsf-lead" d="M ${d[0]} ${d[1]} L ${p[0]} ${p[1]}"/><circle class="rsf-dot" cx="${p[0]}" cy="${p[1]}" r="4"/>` : ""}<circle class="rsf-disc" cx="${d[0]}" cy="${d[1]}" r="17"/><text x="${d[0]}" y="${d[1] + 8}">${L}</text></g>`;

const tA = cross(0, 6.2, false), tD = cross(0, 6.1, true), [tE, pE] = trough(60);
const grid = [7, 6, 5].map((p) => `<path d="M ${X0} ${Y(p)} L ${X1} ${Y(p)}" stroke="#EEE7EC" stroke-width="2"/>`).join("");
const yTicks = [7, 6, 5, 4].map((p) => `<text class="rsf-note mute" x="${X0 - 12}" y="${f(Y(p) + 7)}" text-anchor="end">${p}</text>`).join("");
const xTicks = [0, 30, 60, 90, 120].map((t) => `<path d="M ${X(t)} ${YB} L ${X(t)} ${YB + 7}" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/><text class="rsf-note mute" x="${X(t)}" y="${YB + 29}" text-anchor="middle">${t}</text>`).join("");

const svg = `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="The Stephan curve: plaque pH falls below the critical pH of 5.5 within minutes of sugar, enamel demineralizes while it is below, and it climbs back over 30 to 60 minutes; a second sugar exposure makes a second dip">
<defs><marker id="__U__ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="${MUTE}"/></marker></defs>
<rect x="${X0}" y="${YT}" width="${X1 - X0}" height="${f(crit - YT)}" fill="#EAF7EF"/>
<rect x="${X0}" y="${crit}" width="${X1 - X0}" height="${f(YB - crit)}" fill="#FDE4E7"/>
${grid}
${EXPO.map((t0) => `<path d="${below(t0)}" fill="#E5484D"/>`).join("")}
<path d="M ${X0} ${crit} L ${X1 + 4} ${crit}" stroke="${INK}" stroke-width="3" stroke-dasharray="11 7" stroke-linecap="round"/>
<path d="${curve}" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
<path d="${curve}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M ${X0} ${YT - 6} L ${X0} ${YB} L ${X1 + 8} ${YB}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
${yTicks}${xTicks}
<text class="rsf-note" x="${X0 - 12}" y="${f(crit + 7)}" text-anchor="end" style="fill:#C4242A">5.5</text>
<text class="rsf-note mute" x="${X0 - 4}" y="28" text-anchor="middle">pH</text>
<text class="rsf-note mute" x="${X1 + 2}" y="${YB + 54}" text-anchor="end">minutes after sugar</text>
${EXPO.map((t0) => cube(X(t0), 33)).join("")}
<text class="rsf-note mute" x="${X(0) + 24}" y="40">sugar</text><text class="rsf-note mute" x="${X(60) + 24}" y="40">sugar again</text>
${lab("A", [X(14), 150], [f(X(tA) + 3), Y(6.2)])}
${lab("B", [X1 + 30, crit], null)}
${lab("C", [X(42), 284], null)}
${lab("D", [X(42), 166], [f(X(tD) + 4), Y(6.1)])}
${lab("E", [X(78), 284], [f(X(tE) + 4), f(Y(pE) + 2)])}
</svg>`;

export default {
  id: "dxStephan",
  title: "The Stephan curve",
  key: [
    ["A", "Sugar in: plaque acid drops the pH within minutes"],
    ["B", "Critical pH 5.5"],
    ["C", "Below 5.5: enamel demineralizes"],
    ["D", "Recovery over 30 to 60 minutes: saliva's bicarbonate buffers"],
    ["E", "Another sugar exposure: another acid attack"]
  ],
  svg
};
