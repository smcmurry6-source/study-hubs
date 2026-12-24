/* Plays the game's sound: a score in layers, effects out of two packs, and the air of a place (docs/boards/game/ART_AND_SOUND.md).
   files.js says what there is and where; tools/pocket/music/ makes it. Nothing is downloaded while sound is off, and a file that
   doesn't come is a quiet moment, never a stop: nothing in here can throw into the game.

   A song is sections of eight bars, played in the order of its `form` ('cd' is one or the other). Each section is a file for each
   layer: the bed always, the tune except while a question is up, the fight, and a spark for four right in a row. Files begin
   `lead` seconds before their first beat and ring on after their last, so each is started early and overlaps the next. */
'use strict';
const F = require('./files.js');
const LAYERS = ['bed', 'tune', 'fight', 'spark'], AHEAD = 6, REST = 18, MOST = 12, LEVEL = { music: .5, fx: .95, air: .9, room: .9 };
/* in the key of whatever is playing */
const TUNED = new Set(['right', 'built', 'heal', 'friend', 'bloom', 'pay', 'cleared', 'bosscleared', 'numb', 'set', 'shield']), STEPS = [0, 2, 4, 7, 9, 12, 14, 16, 19];
/* the big ones, and how long the music stands back for them, in seconds */
const BIG = { crit: .5, beam: .9, slam: .5, chomp: .4, grumpy: 1.7, calculusroar: 1, gingiroar: .7, fusoroar: .7, treproar: .6, built: 1.1, friend: 1.4, cleared: 2, bosscleared: 3.8, lose: 3.2, pay: 1.2 };

module.exports = function player({ on = true, music = 1, effects = 1 } = {}) {
  const base = window.DP_SOUND || (F.up ? F.base : ''), AC = window.AudioContext || window.webkitAudioContext, here = !!(base && AC && window.fetch);
  let ac = null, out, songs, sounds, airs, room, low = null, fix = 0, timer = 0, ticks = 0, ready = false, dead = false, wanted = on;
  let song = null, songId = null, airId = null, air = null, outside = null, over = {}, heat = 0, streak = 0, asking = false, dipped = 0, lost = false;
  const vol = { music, effects }, packs = {}, last = {}; let voices = [];
  const live = () => ac && wanted && !dead, now = () => ac.currentTime, gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g; };
  const to = (g, v, how = .3) => { g.gain.cancelScheduledValues(now()); g.gain.setTargetAtTime(v, now(), how); };

  /* ---------- files ---------- */
  const decode = (c, b) => new Promise((ok, no) => { const p = c.decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); });
  const load = async (name, small) => { try { const b = await get(name, small); lost = false; return b; } catch (e) { lost = !dead; throw e; } };
  async function get(name, small) {
    const r = await fetch(`${base}${name}.${F.files[name][0]}.mp3`, { cache: 'force-cache' }); if (!r.ok) throw new Error(`${name}: ${r.status}`); const b = await r.arrayBuffer(); if (dead || !ac) throw new Error('closed');
    // effects are kept decoded for the whole game, so at the rate they were made in; the music at the machine's own
    if (small && low !== false) { try { low = low || new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 32000); return await decode(low, b.slice(0)); } catch (e) { low = false; } }
    return decode(ac, b);
  }
  async function pack(name) {
    if (packs[name]) return; const p = packs[name] = { buf: null, cues: F.cues[name] };
    try {
      const buf = await load(name, true), d = buf.getChannelData(0); if (dead) return;
      if (name === 'fx') { let i = 0; while (i < 9000 && Math.abs(d[i]) < .25) i++; fix = i < 9000 ? Math.max(0, i / buf.sampleRate - F.click) : 0; }      // what this browser's decoder puts in front
      p.buf = buf; if (p.cues.room) echo(buf, p.cues.room);
    } catch (e) { delete packs[name]; p.failed = true; if (!dead) setTimeout(() => { if (live()) pack(name); }, 20000); }
  }
  /* the burrow's own echo comes in the pack too, a side at a time */
  function echo(buf, c) {
    const n = Math.floor(c[2] * buf.sampleRate), ir = ac.createBuffer(2, Math.floor(c[2] * ac.sampleRate), ac.sampleRate), k = buf.sampleRate / ac.sampleRate, d = buf.getChannelData(0);
    for (let s = 0; s < 2; s++) { const from = Math.floor((c[1 + s * 2] + fix) * buf.sampleRate), x = ir.getChannelData(s); for (let i = 0; i < x.length; i++) { const p = i * k, j = Math.floor(p); x[i] = j + 1 < n ? d[from + j] + (d[from + j + 1] - d[from + j]) * (p - j) : 0; } }
    const v = ac.createConvolver(); v.buffer = ir; room.connect(v); v.connect(gain(LEVEL.room, sounds));
  }

  /* ---------- the score ---------- */
  const level = l => l === 'bed' ? 1 : l === 'tune' ? (asking ? 0 : 1) : l === 'fight' ? (heat >= (songId === 'boss' ? 2 : 1) ? 1 : 0) : streak >= 4 && heat ? 1 : 0;
  function Song(id) {
    const s = F.songs[id], bus = gain(0, songs), layer = {}, names = LAYERS.filter(l => s.layers[l]); let secs = [], at = 0, next = 0, busy = false, over = false, turn = 0;
    names.forEach(l => { layer[l] = gain(level(l), bus); }); bus.gain.setTargetAtTime(1, now(), .25);
    const need = q => names.filter(l => s.layers[l].includes(q) && (l === 'bed' || l === 'tune' || level(l)));
    function join(sec, l, buf) {
      if (over || sec.src[l] !== true) return; const n = ac.createBufferSource(); n.buffer = buf; n.connect(layer[l]); const from = sec.at - F.lead, t = now() + .03;
      if (t <= from) n.start(from, fix); else if (t - from < buf.duration - fix - .1) n.start(t, fix + t - from); else return;
      sec.src[l] = n; n.onended = () => { n.disconnect(); n.buffer = null; };
    }
    const fetchAll = async (q, ls) => Promise.all(ls.map(l => load(`${id}-${l}-${q}`)));
    async function more() {
      const f = s.form[at % s.form.length], q = f.length > 1 ? f[turn++ % f.length] : f, ls = need(q); busy = true;
      try {
        const bufs = await fetchAll(q, ls); if (over || !ac) return; if (next < now() + F.lead + .05) next = now() + F.lead + .08;
        const sec = { q, at: next, src: {} }; ls.forEach((l, i) => { sec.src[l] = true; join(sec, l, bufs[i]); }); secs.push(sec); next += s.seconds; at++;
        if (!heat && at % (s.form.length * 2) === 0) next += REST;      // twice through is enough for a while: only the place itself
        busy = false;
      } catch (e) { setTimeout(() => { busy = false; }, 15000); }
    }
    return {
      id, key: s.key,
      tick() {
        if (over) return; const t = now(); secs = secs.filter(x => x.at + s.seconds + 3 > t); if (!busy && next - t < AHEAD) more();
        for (const sec of secs) if (sec.at + s.seconds - 1 > t) for (const l of need(sec.q)) if (!sec.src[l]) { sec.src[l] = true; load(`${id}-${l}-${sec.q}`).then(b => join(sec, l, b)).catch(() => { setTimeout(() => { if (sec.src[l] === true) sec.src[l] = null; }, 8000); }); }
      },
      mix(how) { names.forEach(l => to(layer[l], level(l), how || (level(l) ? .5 : .35))); if (heat && !busy && !secs.some(x => x.at + s.seconds > now())) next = 0; },
      stop() { if (over) return; over = true; to(bus, 0, .35); setTimeout(() => { secs.forEach(x => Object.values(x.src).forEach(n => { if (n && n.stop) try { n.stop(); } catch (e) { /* it had ended */ } })); bus.disconnect(); secs = []; }, 1800); },
      get now() { const t = now(), c = secs.find(x => x.at <= t && t < x.at + s.seconds); return c ? { q: c.q, at: t - c.at, on: Object.keys(c.src).filter(l => c.src[l] && c.src[l] !== true) } : null; },
    };
  }
  function songNow() { if (!live() || (song ? song.id : null) === songId) return; if (song) song.stop(); song = songId && F.songs[songId] ? Song(songId) : null; }
  /* a quiet loop, the end of its file running into its start. up: how loud, once it's here */
  function Loop(id, up, how) {
    const c = F.airs['air-' + id], l = { id, up, g: gain(0, airs), n: null, gone: false,
      turn(v, how = 1.2) { if (Math.abs(v - l.up) < .02 && (v || !l.up)) return; l.up = v; if (l.n) to(l.g, v, how); },
      stop(ms = 2500) { l.gone = true; to(l.g, 0, ms / 5000); setTimeout(() => { if (l.n) try { l.n.stop(); } catch (e) { /* it had ended */ } l.g.disconnect(); }, ms); } };
    load('air-' + id, true).then(buf => { if (l.gone || dead || !ac) return; const n = l.n = ac.createBufferSource(); n.buffer = buf; n.loop = true; n.loopStart = c.at + fix; n.loopEnd = c.at + fix + c.seconds; n.connect(l.g); n.start(0, c.at + fix); to(l.g, l.up, how); }, () => { if (ac) l.lost = now() + 30; });
    return l;
  }
  function airNow() {
    if (!live() || (air ? air.id : null) === airId) return; if (air) air.stop(); air = airId && F.airs['air-' + airId] ? Loop(airId, 1, .8) : null;
  }
  /* what's outside, over it: one loop each for the rain, the wind, the birds and the crickets, fetched when there's something of it to hear */
  function outNow() {
    const is = outside ? outside() : {};
    for (const k of ['rain', 'wind', 'birds', 'crickets']) {
      const v = is[k] > .04 ? is[k] : 0, l = over[k]; if (l && l.lost && l.lost < now()) { l.stop(0); delete over[k]; } else if (l) { l.turn(v, outside ? 1.2 : .5); if (!v && !outside) { l.stop(); delete over[k]; } } else if (v) over[k] = Loop(k, v, 1.5);
    }
  }

  /* ---------- effects ---------- */
  const where = {}; for (const p in F.cues) for (const k in F.cues[p]) where[k] = p;
  /* n: which step (a right answer, a coin) or how hard (a hit on Timmy). x: -1 left to 1 right */
  function play(name, n = 0, delay = 0, x = 0) {
    if (!live() || ac.state !== 'running') return; const p = packs[where[name]]; if (!p || !p.buf) return;
    try {
      const c = p.cues[name], many = (c.length - 1) / 2, t = now() + delay; let i = many > 1 ? Math.floor(Math.random() * (many - 1)) : 0; if (many > 1 && i >= last[name]) i++; if (name === 'right') i = Math.max(0, Math.min(many, n) - 1); else last[name] = i;
      voices = voices.filter(v => v.end > now()); if (voices.length >= MOST) { const v = voices.shift(); to(v.g, 0, .02); v.n.stop(now() + .1); }
      const s = ac.createBufferSource(), g = ac.createGain(), rate = TUNED.has(name) ? 2 ** ((song ? song.key : 0) / 12) : name === 'coin' ? 2 ** (STEPS[n % STEPS.length] / 12) : .97 + Math.random() * .06; s.buffer = p.buf; s.playbackRate.value = rate;
      g.gain.value = name === 'hurt' && n ? Math.min(1.15, .65 + n * .035) : 1; s.connect(g); let to2 = g; if (x && ac.createStereoPanner) { to2 = ac.createStereoPanner(); to2.pan.value = Math.max(-.7, Math.min(.7, x)); g.connect(to2); } to2.connect(sounds);
      if (c[0]) { const e = gain(c[0], room); g.connect(e); }
      s.start(t, c[1 + i * 2] + fix, c[2 + i * 2]); voices.push({ n: s, g, end: t + c[2 + i * 2] / rate, name }); s.onended = () => { s.disconnect(); g.disconnect(); };
      if (BIG[name]) duck(BIG[name] * 1000, delay);
    } catch (e) { /* the game goes on */ }
  }
  function duck(ms, delay = 0) {
    if (!live()) return; const t = now() + delay, g = songs.gain, until = t + ms / 1000; if (until < dipped) return; dipped = until;
    g.cancelScheduledValues(t); g.setTargetAtTime(LEVEL.music * vol.music * (ms > 1500 ? .15 : .4), t, .04); g.setTargetAtTime(LEVEL.music * vol.music, until, .45);
  }

  /* ---------- on and off ---------- */
  function start() {
    if (!here || !wanted || dead) return;
    if (!ac) {
      try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) { /* the browser's own way */ }      // an iPhone's silent switch, and the music they had on
      try { ac = new AC(); } catch (e) { ac = null; return; }
      const lid = ac.createDynamicsCompressor(); lid.threshold.value = -7; lid.knee.value = 4; lid.ratio.value = 14; lid.attack.value = .002; lid.release.value = .16; lid.connect(ac.destination);
      out = gain(1, lid); songs = gain(LEVEL.music * vol.music, out); sounds = gain(LEVEL.fx * vol.effects, out); airs = gain(LEVEL.air * vol.effects, out); room = ac.createGain(); timer = setInterval(tick, 250);
    }
    if (ac.state !== 'running' && !document.hidden) ac.resume().catch(() => { /* not from a tap: the next one */ });
    if (out.gain.value < 1) to(out, 1, .05); (async () => { await pack('fx'); ready = true; if (!live()) return; songNow(); airNow(); outNow(); pack('fx-gumwood'); })();
  }
  function tick() { if (!live() || ac.state !== 'running') return; songNow(); if (song) song.tick(); if (ready) { airNow(); if (++ticks % 4 === 0) outNow(); } }
  /* everything it was playing is let go; what's decoded of the effects stays */
  function set(v) {
    wanted = v; if (v) return start(); if (!ac) return; to(out, 0, .03); if (song) song.stop(); song = null; for (const l of [air, ...Object.values(over)]) if (l) l.stop(200); air = null; over = {};
    setTimeout(() => { if (ac && !wanted) ac.suspend().catch(() => {}); }, 250);
  }
  const hush = () => { if (!ac) return; if (document.hidden) ac.suspend().catch(() => {}); else if (wanted) ac.resume().catch(() => {}); };
  /* a browser only lets sound begin from a tap or a key, and a phone call can stop it: any tap puts it right */
  const TAPS = ['pointerup', 'touchend', 'click', 'keydown'];      // browsers don't agree on which of these counts
  const wake = () => { if (wanted && (!ac || ac.state !== 'running')) start(); };
  if (here) { document.addEventListener('visibilitychange', hush); for (const e of TAPS) document.addEventListener(e, wake, true); }
  return {
    here, start, play, duck, set,
    song(id) { if (id !== songId) { songId = id; heat = 0; streak = 0; asking = false; songNow(); } },
    /* sky: what can be heard outside there just now, { rain, wind, birds, crickets }, 0 to 1, asked about once a second */
    air(id, sky = null) { airId = id; outside = sky; if (live() && ready) { airNow(); outNow(); } },
    /* 0: nobody's here. 1: a fight. 2: it's grumpy */
    heat(h) { heat = h; if (!h) streak = 0; if (song) song.mix(); }, streak(n) { streak = n; if (song) song.mix(); }, asking(q) { asking = q; if (song) song.mix(q ? .35 : .5); },
    volume(k, v) { vol[k] = v; if (!ac) return; if (k === 'music') to(songs, LEVEL.music * v, .03); else { to(sounds, LEVEL.fx * v, .03); to(airs, LEVEL.air * v, .03); } },
    close() { dead = true; clearInterval(timer); document.removeEventListener('visibilitychange', hush); for (const e of TAPS) document.removeEventListener(e, wake, true); if (ac) ac.close().catch(() => {}); ac = song = air = null; over = {}; for (const k in packs) delete packs[k]; },
    /* what it's doing, for the help to say: a silent game looks the same whatever the reason */
    get doing() { return !wanted ? 'off' : !ac ? 'waiting' : ac.state !== 'running' ? 'held' : lost ? 'lost' : !packs.fx || !packs.fx.buf ? 'loading' : 'on'; },
    /* for the tests and the measuring */
    get state() { return { on: wanted, ctx: ac ? ac.state : null, song: songId, now: song && ac ? song.now : null, air: air && air.n ? air.id : null, outside: Object.fromEntries(Object.values(over).filter(l => l.n && l.up).map(l => [l.id, l.up])), heat, streak, asking, packs: Object.keys(packs).filter(p => packs[p].buf), voices: ac ? voices.filter(v => v.end > now()).map(v => v.name) : [], fix, node: out, ac }; },
  };
};
