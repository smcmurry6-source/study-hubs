/* Looking around the practice: drag to move, pinch or the wheel to come closer to what's under it, the three buttons, the arrow keys, and a
   tap on a room. Only while nothing is over it. on(): is it? onTap(x, y): where, in the picture's own pixels. buttons: closer, further, back. hand: something being carried, { grab(x, y): is
   that it? drag(x, y): it comes along } */
'use strict';
module.exports = function around(canvas, { on, world, onTap, buttons, onButton, hand }) {
  const down = new Map(); let moved = 0, apart = 0, carry = false;
  const gap = () => { const [a, b] = [...down.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }, at = e => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const start = e => { if (!on() || e.button) return; const p = at(e); if (!down.size) { moved = 0; carry = hand.grab(p.x, p.y); } else carry = false; down.set(e.pointerId, p); try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* it's gone already */ } if (down.size === 2) { apart = gap(); moved = 99; } };
  const move = e => {
    const was = down.get(e.pointerId); if (!was) return; if (!on()) return down.clear(); const p = at(e), dx = p.x - was.x, dy = p.y - was.y; down.set(e.pointerId, p); moved += Math.abs(dx) + Math.abs(dy);
    if (down.size === 2) { const g = gap(); const [a, b] = [...down.values()]; world().pan(dx / 2, dy / 2); if (g && apart) world().zoom(g / apart, (a.x + b.x) / 2, (a.y + b.y) / 2); apart = g; moved = 99; } else if (moved > 6) { if (carry) hand.drag(p.x, p.y); else world().pan(dx, dy); }
    show();
  };
  const end = e => { const p = down.get(e.pointerId); if (!p) return; down.delete(e.pointerId); if (e.type === 'pointerup' && !down.size && moved <= 6 && on()) onTap(p.x, p.y); };
  const wheel = e => { if (!on()) return; e.preventDefault(); const p = at(e); world().zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : e.deltaMode ? .05 : .0015)) /* some browsers count lines */, p.x, p.y, true); show(); };
  /* a button that can do no more is dim, and stays where it is; the way back is there once there's somewhere to come back from */
  const show = () => { if (!world()) return; const l = world().looked, [closer, further, back] = buttons; closer.setAttribute('aria-disabled', !l.closer); further.setAttribute('aria-disabled', !l.further); back.style.visibility = l.moved ? '' : 'hidden'; };
  const DO = [() => world().zoom(1.5), () => world().zoom(1 / 1.5), () => world().rest()]; buttons.forEach((b, i) => { b.onclick = () => { if (!on()) return; onButton(); DO[i](); show(); if (i === 2) buttons[0].focus({ preventScroll: true }); }; });
  canvas.addEventListener('pointerdown', start); canvas.addEventListener('pointermove', move); for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, end); canvas.addEventListener('wheel', wheel, { passive: false });
  const KEYS = { arrowleft: [60, 0], arrowright: [-60, 0], arrowup: [0, 60], arrowdown: [0, -60] };
  return { show, key(k) { if (KEYS[k]) world().pan(...KEYS[k], true); else if (k === '+' || k === '=') world().zoom(1.2); else if (k === '-') world().zoom(1 / 1.2); else if (k === '0') world().rest(); else return false; show(); return true; } };
};
