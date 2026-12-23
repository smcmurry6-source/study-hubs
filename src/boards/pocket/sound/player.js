/* Every sound, synthesized as it's needed until the recorded music arrives (DP-18). start() must come from a tap; close()
   stops the music and lets the sound card go. */
'use strict';
module.exports = function player(on) {
  let ac, out, music, sfx, noiseB, timer, step = 0, next = 0, song = null, heat = 0, muted = !on;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  function start() {
    if (ac) { ac.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}
    ac = new C(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; out = ac.createGain(); out.gain.value = muted ? 0 : .8; out.connect(comp); comp.connect(ac.destination);
    sfx = ac.createGain(); sfx.connect(out); music = ac.createGain(); music.gain.value = .42; music.connect(out);
    // a short, wet room
    const len = ac.sampleRate * 1.6, ir = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2; }
    const rv = ac.createConvolver(), rg = ac.createGain(); rv.buffer = ir; rg.gain.value = .2; sfx.connect(rv); music.connect(rv); rv.connect(rg); rg.connect(out);
    noiseB = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const n = noiseB.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
    timer = setInterval(sched, 60);
  }
  function osc(type, f0, f1, t, d, g, to = sfx, a = .004) { const o = ac.createOscillator(), v = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + a); v.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(v); v.connect(to); o.start(t); o.stop(t + d + .02); }
  function hiss(type, f0, f1, q, t, d, g, to = sfx, a = .003) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = noiseB; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + d); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + a); v.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(f); f.connect(v); v.connect(to); s.start(t, Math.random() * .8); s.stop(t + d + .02); }
  const FX = {
    tap(t) { osc('triangle', 620, 420, t, .06, .16); },
    pick(t) { osc('triangle', 500, 760, t, .08, .2); },
    card(t) { hiss('bandpass', 1800, 4200, 1.2, t, .1, .28); osc('sine', 240, 320, t, .08, .12); },
    deal(t) { hiss('bandpass', 2600, 5200, 1.5, t, .06, .16); },
    right(t, n = 1) { const k = Math.min(n - 1, 7); [0, 4, 7, 12].forEach((s, i) => { osc('triangle', hz(72 + k * 2 + s), hz(72 + k * 2 + s), t + i * .055, .5, .2); osc('sine', hz(84 + k * 2 + s), hz(84 + k * 2 + s), t + i * .055, .3, .07); }); },
    wrong(t) { osc('sawtooth', 196, 110, t, .34, .16); osc('square', 185, 98, t + .02, .34, .08); },
    scaler(t, p = 1) { hiss('bandpass', 3400, 900, 2.5, t, .16, .7); osc('sine', 190, 48, t, .24, .85 * p); osc('square', 1500, 500, t, .05, .12); hiss('lowpass', 900, 200, 1, t + .02, .2, .5); },
    drill(t, p = 1) { osc('sawtooth', 980 + Math.random() * 160, 1500, t, .11, .1); hiss('bandpass', 5200, 3000, 3, t, .1, .35); osc('sine', 230, 70, t, .12, .5 * p); },
    crit(t) { osc('sine', 140, 40, t, .35, .7); [79, 84, 91].forEach((n, i) => osc('square', hz(n), hz(n), t + i * .035, .16, .07)); },
    rock(t) { for (let i = 0; i < 5; i++) hiss('bandpass', 700 + Math.random() * 1400, 300, 4, t + i * .035 + Math.random() * .02, .09, .5); },
    shield(t) { osc('sine', 330, 660, t, .3, .25); osc('triangle', 660, 990, t + .05, .35, .12); hiss('bandpass', 1200, 2600, 3, t, .2, .15); },
    clang(t) { osc('triangle', 880, 700, t, .3, .3); osc('sine', 1320, 1200, t, .4, .14); osc('sine', 150, 60, t, .16, .5); },
    throw(t) { hiss('bandpass', 600, 2400, 1.4, t, .3, .25); },
    numb(t) { osc('sine', 700, 180, t, .6, .3); osc('sine', 704, 178, t + .05, .7, .2); hiss('lowpass', 2000, 200, 1, t, .5, .2); },
    dose(t) { for (let i = 0; i < 6; i++) osc('sine', 260 + Math.random() * 500, 700 + Math.random() * 500, t + i * .055, .09, .2); },
    mirror(t) { [86, 91, 98].forEach((n, i) => osc('sine', hz(n), hz(n), t + i * .05, .6, .12)); },
    beam(t) { osc('sawtooth', 220, 1760, t, .5, .16); osc('square', 110, 880, t, .5, .1); hiss('bandpass', 1500, 6000, 2, t, .55, .4); osc('sine', 120, 35, t + .05, .5, .8); },
    floss(t) { hiss('highpass', 5000, 9000, 2, t, .09, .3); osc('triangle', 2400, 1200, t, .07, .1); },
    hurt(t, d = 8) { const g = Math.min(1, .4 + d * .035); osc('sine', 150, 38, t, .3, g); hiss('lowpass', 1400, 200, 1, t, .2, .6 * g); osc('square', 330, 140, t, .14, .12); },
    growl(t, big) { const n = big ? 5 : 2; for (let i = 0; i < n; i++) { const f = (big ? 150 : 190) - i * 12 + Math.random() * 30, a = t + i * .11; osc('square', f, f * .72, a, .1, big ? .13 : .09); osc('triangle', f * 1.5, f, a, .12, .16); } },
    spit(t) { osc('sine', 300, 900, t, .1, .3); hiss('bandpass', 900, 2600, 2, t, .16, .35); },
    boom(t) { osc('sine', 130, 34, t, .5, .7); for (let i = 0; i < 9; i++) osc('sine', 300 + Math.random() * 500, 900 + Math.random() * 700, t + .05 + i * .05, .1, .16); [72, 76, 79, 84, 88, 84, 88].forEach((n, i) => { osc('square', hz(n), hz(n), t + .35 + i * .1, .16, .06); osc('triangle', hz(n), hz(n), t + .35 + i * .1, .5, .18); }); },
    swell(t) { for (let i = 0; i < 12; i++) osc('square', 180 + i * 45, 220 + i * 50, t + i * .085, .07, .05 + i * .004); },
    lose(t) { [62, 58, 55, 50].forEach((n, i) => osc('triangle', hz(n), hz(n) * .985, t + i * .22, .7, .28)); },
    coin(t, n = 0) { osc('square', hz(83 + n % 5), hz(83 + n % 5), t, .05, .06); osc('square', hz(88 + n % 5), hz(88 + n % 5), t + .045, .16, .06); },
    slam(t, i = 0) { osc('sine', 170 - (i % 4) * 12, 50, t, .13, .5); hiss('lowpass', 1600, 300, 1, t, .08, .35); },
    built(t) { [67, 71, 74, 79, 83].forEach((n, i) => osc('triangle', hz(n), hz(n), t + i * .07, .8, .18)); hiss('highpass', 6000, 9000, 1, t + .2, .6, .1); },
    door(t) { osc('sine', hz(83), hz(83), t, .7, .16); osc('sine', hz(79), hz(79), t + .22, .9, .16); },
  };
  function play(n, a, delay = 0) { if (!ac || muted || !FX[n]) return; try { FX[n](ac.currentTime + delay, a); } catch (e) {} }
  // Music: sixteen steps a bar, scheduled a little ahead.
  const SONGS = {
    pocket: { bpm: 92, bars: [45, 41, 48, 43], go(s, t, root) {
      const min = root === 45, a = min ? [0, 7, 12, 15, 19, 15, 12, 7] : [0, 7, 12, 16, 19, 16, 12, 7], q = s % 16;
      if (q === 0 || q === 6 || q === 10) osc('triangle', hz(root - 12), hz(root - 12), t, .34, .36, music, .008); if (s % 2 === 0) osc('square', hz(root + 12 + a[(s / 2) % 8]), hz(root + 12 + a[(s / 2) % 8]), t, .2, .1, lp(), .006);
      const mel = { 0: 76, 6: 74, 8: 72, 14: 74, 16: 72, 22: 69, 24: 72, 32: 79, 38: 76, 40: 74, 46: 76, 48: 74, 54: 71, 56: 67 }[s % 64]; if (mel) osc('triangle', hz(mel), hz(mel), t, .5, .1, music, .012);
      if (q % 8 === 4) hiss('bandpass', 2400, 1600, .8, t, .07, heat ? .16 : .07, music); if (heat) { if (q % 4 === 0) osc('sine', 110, 48, t, .13, .4, music); if (s % 2) hiss('highpass', 7500, 8500, 1, t, .025, .06, music); if (q % 4 === 2) osc('square', hz(root + 24 + a[(s >> 2) % 8]), hz(root + 24 + a[(s >> 2) % 8]), t, .1, .05, lp()); } } },
    practice: { bpm: 82, bars: [48, 45, 41, 43], go(s, t, root) {
      const ch = { 48: [0, 4, 7, 11, 14], 45: [0, 3, 7, 10, 14], 41: [0, 4, 7, 11, 16], 43: [0, 5, 7, 10, 14] }[root]; if (s % 16 === 0 || s % 16 === 10) ch.forEach((n, i) => { osc('triangle', hz(root + 12 + n), hz(root + 12 + n), t + i * .018, 1.5, .055, music, .02); osc('sine', hz(root + 24 + n), hz(root + 24 + n), t + i * .018, .8, .02, music); });
      if (s % 8 === 0 || s % 16 === 7) osc('sine', hz(root - 12), hz(root - 12), t, .5, .3, music, .01); if (s % 8 === 4) hiss('bandpass', 1900, 1200, .7, t, .12, .11, music); if (s % 2 === 0) hiss('highpass', 7000, 8000, 1, t + (s % 4 ? .025 : 0), .03, .035, music);
      const mel = { 6: 14, 12: 11, 22: 16, 28: 14, 38: 19, 44: 16, 54: 12 }[s % 64]; if (mel) osc('sine', hz(60 + mel), hz(60 + mel), t, .9, .09, music, .01); } },
  };
  let lpN; function lp() { if (!lpN) { lpN = ac.createBiquadFilter(); lpN.type = 'lowpass'; lpN.Q.value = .7; lpN.connect(music); } lpN.frequency.setTargetAtTime(heat ? 2100 : 1150 + 250 * Math.sin(step / 20), ac.currentTime, .1); return lpN; }
  function sched() { if (!song || !ac || ac.state !== 'running' || muted) { if (ac) next = Math.max(next, ac.currentTime + .05); return; } const g = SONGS[song], d = 60 / g.bpm / 4; if (next < ac.currentTime) next = ac.currentTime + .05; while (next < ac.currentTime + .18) { g.go(step, next, g.bars[(step >> 4) % 4]); step++; next += d; } }
  const hush = () => { if (ac) { if (document.hidden) ac.suspend(); else ac.resume(); } };
  document.addEventListener('visibilitychange', hush);
  return {
    start, play, song(s) { song = s; step = 0; heat = 0; }, heat(h) { heat = h; },
    duck(ms) { if (!ac) return; const t = ac.currentTime; music.gain.cancelScheduledValues(t); music.gain.setTargetAtTime(.06, t, .05); music.gain.setTargetAtTime(.42, t + ms / 1000, .5); },
    mute(m) { muted = m; if (ac) out.gain.setTargetAtTime(m ? 0 : .8, ac.currentTime, .02); }, get muted() { return muted; },
    close() { clearInterval(timer); document.removeEventListener('visibilitychange', hush); song = null; if (ac) ac.close().catch(() => {}); ac = null; muted = true; },
  };
};
