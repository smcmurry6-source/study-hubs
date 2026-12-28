/* A private arcade session per ordinary night. The session travels with a saved night,
   but never post a score. The server checks ownership, duration and daily limits. */
'use strict';
const game = 'deep-pocket';
function start(night, hub, remember, now = Date.now()) {
  const valid = typeof night.session === 'string' && /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(night.session)
    && Number.isFinite(night.started) && night.started <= now && now - night.started < 6 * 3600000;
  if (!valid) { delete night.session; delete night.started; }
  const ready = (async () => {
    try {
      if (!valid && hub?.startSession) {
        const id = await hub.startSession('arcade', game);
        if (id) { night.session = id; night.started = now; remember(); }
      }
      return night.session;
    } catch { return null; }
  })();
  return async () => {
    try {
      const id = await ready;
      if (id) return await hub.finishSession(id, null, null, { kind: 'arcade', game });
    } catch { /* An unavailable wallet must never block the practice. */ }
    return null;
  };
}
function receipt(r) {
  if (!r?.ok || r.held || r.repeat) return '';
  const xp = (r.xp || 0) + (r.game || 0);
  // Boosts multiply only the study XP. The day's first game is a prize, paid one for one.
  const crowns = (r.xp || 0) / (r.mult || 1) / 2 + (r.game || 0);
  return xp ? 'Arcade bonus · +' + xp + ' XP · +' + crowns + ' crowns' : '';
}
module.exports = { start, receipt };
