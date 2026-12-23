/* Looking around the practice: drag to move, pinch or the wheel to come closer, the arrow keys, and a tap on a room. Only while nothing is
   over it. on(): is it? onTap(x, y): where, in the picture's own pixels */
'use strict';
module.exports = function around(canvas, { on, world, onTap }) {
  const down = new Map(); let moved = 0, apart = 0;
  const gap = () => { const [a, b] = [...down.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }, at = e => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const start = e => { if (!on() || e.button) return; if (!down.size) moved = 0; down.set(e.pointerId, at(e)); try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* it's gone already */ } if (down.size === 2) apart = gap(); };
  const move = e => {
    const was = down.get(e.pointerId); if (!was) return; if (!on()) return down.clear(); const p = at(e), dx = p.x - was.x, dy = p.y - was.y; down.set(e.pointerId, p); moved += Math.abs(dx) + Math.abs(dy);
    if (down.size === 2) { const g = gap(); world().zoom(g / (apart || g)); apart = g; world().pan(dx / 2, dy / 2); moved = 99; } else if (moved > 6) world().pan(dx, dy);
  };
  const end = e => { const p = down.get(e.pointerId); if (!p) return; down.delete(e.pointerId); if (e.type === 'pointerup' && !down.size && moved <= 6 && on()) onTap(p.x, p.y); };
  const wheel = e => { if (!on()) return; e.preventDefault(); world().zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0015))); };
  canvas.addEventListener('pointerdown', start); canvas.addEventListener('pointermove', move); for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, end); canvas.addEventListener('wheel', wheel, { passive: false });
  const KEYS = { arrowleft: [60, 0], arrowright: [-60, 0], arrowup: [0, 60], arrowdown: [0, -60] };
  return { key(k) { if (KEYS[k]) world().pan(...KEYS[k]); else if (k === '+' || k === '=') world().zoom(1.2); else if (k === '-') world().zoom(1 / 1.2); else return false; return true; } };
};
