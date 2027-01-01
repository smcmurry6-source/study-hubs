/* Where a card goes so it's beside what it's about and not on it. All of it in the game's own pixels, and no page needed (tools/ci/game-data.test.js).
     place(t, s, b)   t: what it's about, { x, y, w, h }, or null for the middle. s: the card, { w, h }. b: the room there is, { w, h }
                      gives { x, y, side, nib }: side is which side of it the card is on, and nib how far along that edge the point goes */
'use strict';
const GAP = 16, EDGE = 10, NIB = 22, clamp = (v, a, b) => Math.max(a, Math.min(Math.max(a, b), v));
const over = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
function place(t, s, b) {
  const fit = (x, y) => ({ x: Math.round(clamp(x, EDGE, b.w - s.w - EDGE)), y: Math.round(clamp(y, EDGE, b.h - s.h - EDGE)) });
  if (!t) return { ...fit((b.w - s.w) / 2, (b.h - s.h) / 2), side: 'none', nib: 0 };
  const cx = t.x + t.w / 2, cy = t.y + t.h / 2, all = [['above', cx - s.w / 2, t.y - s.h - GAP], ['below', cx - s.w / 2, t.y + t.h + GAP], ['left', t.x - s.w - GAP, cy - s.h / 2], ['right', t.x + t.w + GAP, cy - s.h / 2]]
    .map(([side, x, y]) => { const p = fit(x, y); return { ...p, side, on: over({ ...p, ...s }, t), off: Math.hypot(p.x - x, p.y - y) }; });
  // whichever covers the least of it, and of those the one that had to be moved the least
  const p = all.sort((a, b) => a.on - b.on || a.off - b.off)[0], flat = p.side === 'above' || p.side === 'below';
  return { x: p.x, y: p.y, side: p.on ? 'none' : p.side, nib: Math.round(flat ? clamp(cx - p.x, NIB, s.w - NIB) : clamp(cy - p.y, NIB, s.h - NIB)) };
}
module.exports = { place };
