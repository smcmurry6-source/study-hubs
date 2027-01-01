/* Plays the game's sound: a score in layers that listens to what's going on, effects out of the packs, and the air of a place
   (docs/boards/game/ART_AND_SOUND.md, "Fresh, and listening to you"). files.js says where it all is and list.json, fetched with the first
   sound, what there is; tools/pocket/music/ makes both. Nothing is downloaded while sound is off, and a file that doesn't come is a quiet
   moment, never a stop: nothing in here can throw into the game.

   A song is sections of eight bars, played in the order of its `form` ('cd' is one or the other). Each section is a file for each
   layer. Files begin `lead` seconds before their first beat and ring on after their last, so each is started early and overlaps the next.
   What's going on has one name at a time, the most urgent (`face`): the song's own layers answer to some of them, and others are a small
   song of their own at the same pace (`modes`), cut to on a bar.

   The rules: a change lands on a bar and holds for four. While there's something to read, nothing joins, builds or speeds up: the tune
   steps out, and what had been building settles. A change that comes up meanwhile waits for the first bar after. */
'use strict';
const { up, base: AT } = require('./files.js');
const LAYERS = ['bed', 'tune', 'fight', 'spark', 'build', 'color'], AHEAD = 6, HOLD = 4, MOST = 12, LEVEL = { music: .5, fx: .95, air: .9, room: .9 };
const PLACES = ['camp', 'peddler', 'encounter'], UNDER = .35;      // UNDER: how much of the fight is left under a question
/* in the key of whatever is playing */
const TUNED = new Set(['right', 'built', 'heal', 'friend', 'bloom', 'pay', 'cleared', 'bosscleared', 'numb', 'set', 'shield', 'chord']), STEPS = [0, 2, 4, 7, 9, 12, 14, 16, 19];
/* the big ones, and how long the music stands back for them, in seconds */
const BIG = { crit: .5, beam: .9, slam: .5, chomp: .4, grumpy: 1.7, calculusroar: 1, gingiroar: .7, fusoroar: .7, treproar: .6, mutansroar: .6, lactoroar: .7, gremlinroar: .6, whitespotroar: .8, cavityroar: 1.1, wisproar: .6, faecalisroar: .7, rafterroar: .6, fourthcanalroar: 1.1, lodgerroar: 1.1, screwroar: .6, overbiteroar: .9, elasticroar: .7, denturesroar: .8, bruxaroar: 1.1, candidaroar: .7, feverroar: .7, laceworkroar: .7, craterroar: 1, shaggyroar: 1.2, echoroar: .8, crackroar: .7, batsroar: .6, nerveroar: .8, wisdomroar: 1.3, plateletsroar: .7, mixuproar: .6, highlowroar: .7, gaugeroar: 1, stormroar: 1.2, carroar: .5, tooted: 1.2, uphill: 5, toffeeroar: .7, ticketroar: .5, firsttoothroar: .6, mirrormazeroar: .9, ringmasterroar: 1.2, smashed: .6, won: 1, gapped: 5.4, darkened: 3.6, readout: 7, whistled: 5, hummed: 4.4, meadowhum: 7, answered: 4, calliope: 8, homehum: 4.9, ticked: 5.8, blinked: 3.8, built: 1.1, friend: 1.4, cleared: 2, bosscleared: 3.8, lose: 2.2, pay: 1.2 };

module.exports = function player({ on = true, music = 1, effects = 1, list } = {}) {
  const base = window.DP_SOUND || (up ? AT : ''), AC = window.AudioContext || window.webkitAudioContext, here = !!(base && AC && window.fetch);
  let F = null, ac = null, out, songs, sounds, airs, room, low = null, fix = 0, timer = 0, ticks = 0, ready = false, dead = false, wanted = on;
  let song = null, songId = null, airId = null, air = null, outside = null, over = {}, dipped = 0, lost = false;
  const calm = { heat: 0, streak: 0, asking: false, low: false, near: false, last: false, home: false, place: null, mood: null }, st = { ...calm, color: null, grown: 0 };
  const vol = { music, effects }, packs = {}, last = {}; let voices = [];
  const live = () => ac && wanted && !dead, now = () => ac.currentTime, gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g; };
  const to = (g, v, how = .3) => { g.gain.cancelScheduledValues(now()); g.gain.setTargetAtTime(v, now(), how); };

  /* ---------- files ---------- */
  const decode = (c, b) => new Promise((ok, no) => { const p = c.decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); });
  const load = async (name, small) => { try { const b = await get(name, small); lost = false; return b; } catch (e) { lost = !dead; throw e; } };
  async function get(name, small) {
    const r = await fetch(`${base}${name}.${F.files[name][0]}.mp3`, { cache: 'force-cache' }); if (!r.ok) throw new Error(`${name}: ${r.status}`); const b = await r.arrayBuffer(); if (dead || !ac) throw new Error('closed');
    // decoded sound is big, so it's kept at the rate it was made in, all but the bed of a song that isn't `lite`, out of a fight: that is at the machine's own, which is a little brighter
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
  /* what's going on, and the song it's played by: one of its modes, or itself. A song that has no answer to one hears the next */
  let nth = 0, asked = 0, hold = 0, pending = null, five = null, warm = null, rest = 0, tunes = [], first = null, most = 0, homeBy = 0; const bags = {}, place = {}, log = [], held = new Set(), modes = () => F.songs[song.root].modes || {};
  function face() {
    const m = modes(), s = F.songs[song.root]; if (st.home && m.home) return 'home'; if (!st.heat) return st.place && m[st.place] ? st.place : st.mood && m[st.mood] ? st.mood : 'calm';
    return st.last && m.last && !st.asking ? 'last' : st.low && m.low ? 'low' : (st.near || st.last) && s.layers.build && !st.asking ? 'build' : st.streak >= 4 ? 'run' : st.heat > 1 ? 'grumpy' : 'fight';
  }
  const level = (s, l, f, reading) => l === 'bed' || l === 'color' ? 1 : l === 'tune' ? +!reading : !st.heat ? 0 : l === 'fight' ? (f === 'build' || st.heat >= (s.late ? 2 : 1) ? reading ? UNDER : 1 : 0) : reading ? 0 : +(f === 'build' || l === 'spark' && f === 'run');
  /* the layers of a section that this needs */
  const wants = (id, q, f) => { const s = F.songs[id]; return LAYERS.filter(l => { const x = s.layers[l === 'color' ? st.color : l]; return x && (x === '*' || x.includes(q)) && (l === 'tune' || level(s, l, f, false)); }); };
  const note = (what, at, more) => { log.push({ what, at, ...more }); if (log.length > 80) log.shift(); };
  const size = b => b.length * b.numberOfChannels * 4, weigh = () => { let n = 0; for (const p in packs) if (packs[p].buf) n += size(packs[p].buf); for (const l of [air, ...Object.values(over)]) if (l && l.n) n += size(l.n.buffer); for (const b of held) n += size(b); return n; };
  /* one song, or a mode of one. root: whose. at, bufs: it begins on this beat, with these, already here */
  function Song(id, root, { at: from = 0, bufs = null, q: q0 = null } = {}) {
    const s = F.songs[id], bus = gain(0, songs), layer = {}, bar = s.seconds / 8; let secs = [], at = s.once ? 0 : place[id] || 0, next = from, busy = false, over = false, end = 0, turn = Math.random() < .5 ? 1 : 0;
    const named = l => l === 'color' ? st.color : l === 'bed' && s.grow ? 'bed' + Math.min(s.grow, st.grown) : l, file = (l, q) => `${id}-${named(l)}` + (s.layers[l] === '*' ? '' : '-' + q);
    let once = null; const part = (l, q) => { const small = l !== 'bed' || s.lite || st.heat > 0; if (s.layers[l] !== '*') return load(file(l, q), small); if (!once) { once = load(file(l, q), small); once.catch(() => { once = null; }); } return once; };      // the one that's over every section is kept
    const me = { id, root, key: s.key, bar, token: null, from, end: () => end, stop, tick, begun: () => secs.length > 0, names: LAYERS.filter(l => s.layers[l] || l === 'color' && s.colors) };
    me.names.forEach(l => { layer[l] = gain(l === 'bed' || l === 'color' ? 1 : 0, bus); }); if (from) { bus.gain.setValueAtTime(0, now()); bus.gain.setTargetAtTime(1, Math.max(now(), from - .05), .012); } else { bus.gain.setValueAtTime(0, now()); bus.gain.setTargetAtTime(1, now(), .25); }
    const need = (q, f = me.token) => wants(id, q, f);
    function join(sec, l, buf) {
      if (over || sec.src[l] !== true) return; const n = ac.createBufferSource(), at0 = sec.at - F.lead, t = now() + .03; let to2 = layer[l]; n.buffer = buf;
      if (t > at0 && t - at0 >= buf.duration - fix - .1) return; if (t > sec.at) { to2 = gain(0, layer[l]); to2.gain.setTargetAtTime(1, sec.at + Math.ceil((t - sec.at) / bar) * bar, .02); }      // it came late: from the next bar
      n.connect(to2); if (t <= at0) n.start(at0, fix); else n.start(t, fix + t - at0); held.add(buf); most = Math.max(most, weigh());
      sec.src[l] = n; n.onended = () => { n.disconnect(); n.buffer = null; held.delete(buf); };
    }
    const nextQ = () => { const f = s.form[at % s.form.length]; return f.length > 1 ? f[turn % f.length] : f; };
    async function more() {
      if (s.once && at >= s.form.length) { end = end || next; return; } if (me.rounds && at >= s.form.length * me.rounds) { end = end || next; return; } const q = q0 || nextQ(), ls = need(q), color = st.color; busy = true; if (s.form[at % s.form.length].length > 1) turn++;
      try {
        const got = bufs || await Promise.all(ls.map(l => part(l, q))); if (over || !ac) return; if (next < now() + F.lead + .05 && !bufs) next = now() + F.lead + .08; if (!me.from) { me.from = next; if (!from) { bus.gain.cancelScheduledValues(now()); bus.gain.setValueAtTime(0, now()); bus.gain.setTargetAtTime(1, Math.max(now(), next - .05), going ? .6 : .3); } }
        const sec = { q, at: next, src: {} }; ls.forEach((l, i) => { sec.src[l] = true; join(sec, l, got[i]); }); bufs = q0 = null; secs.push(sec); if (s.colors && me.color !== color) { if (color || me.color) note('color', next, { color, bar: 0 }); me.color = color; } next += s.seconds; at++; place[id] = F.songs[root].snap ? 0 : at % (s.form.length * 2);
        if (!st.heat && !me.rounds && !s.once && at % (s.form.length * 2) === 0 && id === root) next += F.rest;      // twice through is enough for a while: only the place itself
        busy = false;
      } catch (e) { setTimeout(() => { busy = false; }, 15000); }
    }
    function tick() {
      if (over) return; const t = now(); secs = secs.filter(x => x.at + s.seconds + 3 > t); if (!busy && next - t < AHEAD) more();
      for (const sec of secs) if (sec.at + s.seconds - 1 > t) me.fill(sec);
    }
    me.fill = (sec, f) => { for (const l of need(sec.q, f)) if (!sec.src[l]) { sec.src[l] = true; part(l, sec.q).then(b => join(sec, l, b)).catch(() => { setTimeout(() => { if (sec.src[l] === true) sec.src[l] = null; }, 8000); }); } };
    /* where in it a moment is, and the first bar after one. In a rest between sections, that's now */
    me.where = t => { const c = secs.find(x => x.at <= t && t < x.at + s.seconds - .001); return c && { sec: c, bar: Math.floor((t - c.at) / bar + .001) }; };
    me.next = t => { const c = me.where(t); if (c) return c.sec.at + Math.ceil((t - c.sec.at) / bar - .001) * bar; const l = secs.find(x => x.at >= t); return l ? l.at : t; };
    /* is what this needs here? If not, it's sent for */
    me.ready = f => { const t = now(); let ok = true; for (const sec of secs) if (sec.at + s.seconds > t + .5) { me.fill(sec, f); if (need(sec.q, f).some(l => sec.src[l] === true)) ok = false; } return ok; };
    me.mix = (t, how) => me.names.forEach(l => { const g = layer[l].gain; g.cancelScheduledValues(t || now()); g.setTargetAtTime(level(s, l, me.token, st.asking), t || now(), how || .06); });
    me.hush = () => { for (const l of me.names) { const v = level(s, l, me.token, true); if (v < 1 && l !== 'bed') to(layer[l], Math.min(v, layer[l].gain.value), .3); } };
    /* it goes at t, and can be asked back until then */
    me.leave = t => { bus.gain.setTargetAtTime(0, Math.max(t, now()), .14); }; me.stay = () => { bus.gain.cancelScheduledValues(now()); bus.gain.setTargetAtTime(1, now(), .02); };
    me.wake = () => { if (!busy && !secs.some(x => x.at + s.seconds > now())) next = 0; };
    me.fives = t => { const ok = (F.songs[id].five || {}), c = me.where(t); if (!c) return 0; for (const sec of secs) for (const b of ok[sec.q] || []) if (sec.at + b * bar >= t) return sec.at + b * bar; return 0; };
    function stop(how = .35) { if (over) return; over = true; to(bus, 0, how); setTimeout(() => { secs.forEach(x => Object.values(x.src).forEach(n => { if (n && n.stop) try { n.stop(); } catch (e) { /* it had ended */ } })); bus.disconnect(); secs = []; }, how * 5000); }
    Object.defineProperty(me, 'now', { get() { const t = now(), c = me.where(t); return c ? { id, q: c.sec.q, at: t - c.sec.at, face: me.token, on: Object.keys(c.sec.src).filter(l => c.sec.src[l] && c.sec.src[l] !== true) } : null; } });
    return me;
  }
  /* which of the songs for this: the next out of a shuffled bag, never the same one twice running. A tune that's just been earned goes first */
  function pick(id) {
    if (first) { const f = first; first = null; return f; } const all = (F.cycles[id] || [id]).concat(tunes).filter(k => F.songs[k]); if (all.length < 2) return all[0]; const b = bags[id] || (bags[id] = []);
    if (!b.length) { all.forEach(k => b.splice(Math.random() * (b.length + 1) | 0, 0, k)); if (b[0] === bags.was) b.push(b.shift()); } return b.shift();
  }
  const day = id => !!(F.cycles[id] && F.cycles[id].length && F.day.includes(id));
  /* one tune into another: the one that was playing goes on until the next has really begun (it may still be coming down the line), and then they cross */
  let going = null, since = 0;
  const leave = () => { if (going) going.stop(.3); going = song; since = now(); song = null; }, crossed = () => { if (!going) return; if (song && song.begun() || now() - since > 8) { going.stop(song ? .7 : 1.1); going = null; } else going.tick(); };
  function songNow() {
    if (!live() || !F) return; const t = now(); crossed();
    if (song && song.of !== songId) { if (songId === 'night' && st.home && modes().home && (song.id === modes().home ? !song.end() || t < song.end() + 1 : t < homeBy)) return; drop(); if (songId) leave(); else { song.stop(.7); song = null; } }
    if (song && song.end() && t > song.end() - .5 && !st.home) { rest = day(songId) ? song.end() + F.rest : 0; leave(); }
    if (song || !songId || t < rest) return; const l = F.cycles[songId], id = day(songId) ? pick(songId) : l ? l[nth % l.length] : songId; if (!F.songs[id]) return; if (day(songId)) { bags.was = id; delete place[id]; }
    const s = song = Song(id, id); s.of = songId; if (day(songId)) s.rounds = 2; s.token = 'calm'; const f = face(), own = modes()[f]; if (own) { song = Song(own, id); song.of = songId; } song.token = f; song.mix(); hold = 0; st.home = false; note('begin', t, { song: song.id, face: f });
  }
  /* a change that was on its way isn't any more */
  function drop() { if (five) { try { five.n.stop(); } catch (e) { /* it had ended */ } five = null; st.five = true; } if (!pending) return; const p = pending; pending = null; if (p.song !== song) { p.song.stop(.01); if (song) song.stay(); } else song.mix(0, .1); }
  const landed = () => { if (pending && now() >= pending.at) { const p = pending, was = song; pending = null; if (p.song !== was) { was.stop(.14); song = p.song; song.of = was.of; } song.token = p.face; hold = p.at + HOLD * song.bar; note(p.face, p.at, { song: song.id, from: p.was, bar: p.bar, settles: p.settles, reading: st.asking && asked < p.at }); if (st.asking) song.hush(); } if (five && now() >= five.at) { note('five', five.at, { song: song.id, bar: five.bar, reading: st.asking && asked < five.at }); five = null; } };
  /* something may have changed: what would it take, and when may it land? */
  function react() {
    if (!song || !ac || !F) return; landed(); const f = face(), t = now();
    if (!song.begun()) { const own = modes()[f] || song.root; if (own !== song.id) { const was = song; drop(); was.stop(.02); song = Song(own, was.root); song.of = was.of; } song.token = f; song.mix(); return; }
    const settles = song.token === 'last' && st.asking; if (pending) { if (pending.face === f && (!st.asking || pending.settles)) return; drop(); } if (f === song.token) return ring(t); if (st.asking && !settles) return;
    const id = modes()[f] || song.root, snap = F.songs[song.root].snap; if (st.heat) song.wake();
    if (id !== song.id) {
      const q = F.songs[id].form[(place[id] || 0) % F.songs[id].form.length][0]; if (!warm || warm.id !== id || warm.face !== f || warm.grown !== st.grown) { warm = { id, q, face: f, grown: st.grown, bufs: null }; const w = warm; Track(id, q, f).then(b => { if (warm === w) { w.bufs = b; react(); } }, () => { setTimeout(() => { if (warm === w) warm = null; }, 8000); }); } if (!warm.bufs) return;
      const at = snap ? t + .06 : song.next(Math.max(t + .12, settles ? 0 : hold)); if (at > t + song.bar + .2) return; const n = Song(id, song.root, { at, bufs: warm.bufs, q: warm.q }), w = song.where(at + .001); warm = null; n.token = f; n.mix(); n.tick(); song.leave(at); pending = { song: n, face: f, at, was: song.token, settles, bar: w ? w.bar % 8 : 0 };
    } else {
      if (!song.ready(f)) return; const at = song.next(Math.max(t + .05, settles ? 0 : hold)); if (at > t + song.bar + .2) return; const w = song.where(at + .001), was = song.token; song.token = f; song.mix(at); song.token = was; pending = { song, face: f, at, was, settles, bar: w ? w.bar : 0 };
    }
  }
  /* the first section of the one that's next, all its layers */
  const Track = (id, q, f) => { const s = F.songs[id]; return Promise.all(wants(id, q, f).map(l => load(`${id}-${l === 'bed' && s.grow ? 'bed' + Math.min(s.grow, st.grown) : l === 'color' ? st.color : l}` + (s.layers[l] === '*' ? '' : '-' + q), l !== 'bed' || s.lite))); };
  /* eight in a row: Timmy's five notes, over a bar they fit, once */
  function ring(t) {
    if (!st.five || five || st.asking || pending || !F.songs[song.id].five) return; const at = song.fives(t + .15); if (!at || at > t + song.bar) return;
    if (st.five === true) { st.five = 'here'; load(song.id + '-five', true).then(b => { st.five = b; }, () => { st.five = false; }); return; } if (st.five === 'here') return; const n = ac.createBufferSource(); n.buffer = st.five; n.connect(songs); n.start(at - F.lead, fix); st.five = false; five = { n, at, bar: song.where(at + .001).bar };
  }
  /* what a fight may want in a hurry is fetched while there's time. The browser keeps it: nothing is held here */
  const early = new Set(); function soon() { const m = modes(), s = F.songs[song.root]; for (const f of [...['low', 'last'].filter(k => m[k]).flatMap(k => Object.entries(F.songs[m[k]].layers).map(([l, q]) => `${m[k]}-${l}-${q[0]}`)), s.layers.build && song.root + '-build', s.five && song.root + '-five']) if (f && F.files[f] && !early.has(f)) { early.add(f); fetch(`${base}${f}.${F.files[f][0]}.mp3`, { cache: 'force-cache' }).catch(() => early.delete(f)); } }
  /* the last hit is where the music stops: it is the downbeat. kind: it wasn't a hit, it made a friend. What comes after the fanfare begins afresh */
  function end(won, big, kind) {
    if (!live() || !F || !song) return; if (!won) { Object.assign(st, calm, { home: true }); hold = 0; homeBy = now() + 6; return react(); } landed(); drop(); const t = now(); if (!kind) play('chord'); note('win', t, { song: song.id, from: song.token, bar: 0, reading: st.asking }); song.stop(.05); if (going) going.stop(.05); song = going = null; rest = t + (big ? 5.4 : 3.6); Object.assign(st, { low: false, near: false, last: false, streak: 0, five: false });
  }
  function set1(k, v) { if (st[k] === v) return; st[k] = v; react(); }
  /* a quiet loop, the end of its file running into its start. up: how loud, once it's here */
  function Loop(id, up, how) {
    const c = F.airs['air-' + id], l = { id, up, g: gain(0, airs), n: null, gone: false,
      turn(v, how = 1.2) { if (Math.abs(v - l.up) < .02 && (v || !l.up)) return; l.up = v; if (l.n) to(l.g, v, how); },
      stop(ms = 2500) { l.gone = true; to(l.g, 0, ms / 5000); setTimeout(() => { if (l.n) try { l.n.stop(); } catch (e) { /* it had ended */ } l.g.disconnect(); }, ms); } };
    load('air-' + id, true).then(buf => { if (l.gone || dead || !ac) return; const n = l.n = ac.createBufferSource(); n.buffer = buf; n.loop = true; n.loopStart = c.at + fix; n.loopEnd = c.at + fix + c.seconds; n.connect(l.g); n.start(0, c.at + fix); to(l.g, l.up, how); }, () => { if (ac) l.lost = now() + 30; });
    return l;
  }
  function airNow() {
    if (!live() || !F) return; const healed = airId + st.grown, id = F.airs['air-' + healed] ? healed : airId; for (const p of [airId, songId]) if (F.cues['fx-' + p]) pack('fx-' + p);      // a region's own effects come with its air, and its air can change as it heals. The last films' come with their song
    if ((air ? air.id : null) === id) return; if (air) air.stop(); air = id && F.airs['air-' + id] ? Loop(id, 1, .8) : null;
  }
  /* what's outside, over it: one loop each for the rain, the wind, the birds and the crickets, fetched when there's something of it to hear */
  function outNow() {
    const is = outside ? outside() : {}; st.color = is.color || null;
    for (const k of ['rain', 'wind', 'birds', 'crickets']) {
      const v = is[k] > .04 ? is[k] : 0, l = over[k]; if (l && l.lost && l.lost < now()) { l.stop(0); delete over[k]; } else if (l) { l.turn(v, outside ? 1.2 : .5); if (!v && !outside) { l.stop(); delete over[k]; } } else if (v) over[k] = Loop(k, v, 1.5);
    }
  }

  /* ---------- effects ---------- */
  const where = {};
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
    if (out.gain.value < 1) to(out, 1, .05); (async () => { if (!F) { try { const f = await list(); if (!f || dead) return; F = f; for (const p in F.cues) for (const k in F.cues[p]) where[k] = p; } catch (e) { lost = !dead; setTimeout(() => { if (live() && !F) start(); }, 15000); return; } } await pack('fx'); ready = true; if (!live()) return; songNow(); airNow(); outNow(); pack('fx-gumwood'); })();
  }
  function tick() { if (!live() || ac.state !== 'running') return; songNow(); if (song) { song.tick(); crossed(); react(); if (st.heat && !st.asking) soon(); } if (ready) { airNow(); if (++ticks % 4 === 0) outNow(); } }
  /* everything it was playing is let go; what's decoded of the effects stays */
  function set(v) {
    wanted = v; if (v) return start(); if (!ac) return; to(out, 0, .03); drop(); if (song) song.stop(); if (going) going.stop(); song = going = null; warm = null; for (const l of [air, ...Object.values(over)]) if (l) l.stop(200); air = null; over = {};
    setTimeout(() => { if (ac && !wanted) ac.suspend().catch(() => {}); }, 250);
  }
  const hush = () => { if (!ac) return; if (document.hidden) ac.suspend().catch(() => {}); else if (wanted) ac.resume().catch(() => {}); };
  /* a browser only lets sound begin from a tap or a key, and a phone call can stop it: any tap puts it right */
  const TAPS = ['pointerup', 'touchend', 'click', 'keydown'];      // browsers don't agree on which of these counts
  const wake = e => { if (e.target.closest?.('#dp-mute')) return; if (wanted && (!ac || ac.state !== 'running')) start(); };
  if (here) { document.addEventListener('visibilitychange', hush); for (const e of TAPS) document.addEventListener(e, wake, true); }
  return {
    here, start, play, duck, set,
    /* what to play: a song, or a place or a time of day, which has several. turn: whose turn it is there. The practice's go round by themselves, with the tunes on its radio */
    song(id, turn = 0) { if (id === songId) return; songId = id; nth = turn; if (!st.home) Object.assign(st, calm); if (id !== 'night') st.home = false; rest = 0; songNow(); },
    /* have: the radio's tunes that have been earned. now: one that just was */
    radio(have, now1) { tunes = have; for (const k in bags) if (Array.isArray(bags[k])) bags[k] = []; if (now1 && live() && F && day(songId)) { first = now1; if (song) { drop(); leave(); } rest = 0; } },
    /* sky: what can be heard outside there just now, { rain, wind, birds, crickets }, 0 to 1, asked about once a second */
    air(id, sky = null) { airId = id; outside = sky; if (live() && ready) { airNow(); outNow(); } },
    /* 0: nobody's here. 1: a fight. 2: it's grumpy */
    heat(h) { if (!h) Object.assign(st, calm, { asking: st.asking, home: st.home, place: st.place }); st.heat = h; if (h) { st.place = null; st.home = false; } react(); },
    streak(n) { if (n < 8) st.five = false; else if (st.streak < 8) st.five = true; set1('streak', n); },
    /* there's something to read, a question or why: the tune steps back at once, and is back on a bar */
    asking(q) { if (st.asking === q) return; st.asking = q; if (!song || !ac) return; if (q) { asked = now(); landed(); if (five) drop(); note('hush', asked, { hush: true }); song.hush(); } else { const at = song.next(now() + .05); song.mix(at, .08); note('back', at, { bar: (song.where(at + .001) || { bar: 0 }).bar }); } react(); },
    /* low: he's hurt. near: the last one is nearly down. last: a boss is */
    feel(low, near, last) { if (st.low === low && st.near === near && st.last === last) return; Object.assign(st, { low, near, last }); react(); },
    /* place: 'camp', 'peddler', 'encounter' or null. mood: what a scene feels like. grown: how healed the region is, 0 to 3 */
    place(p) { set1('place', PLACES.includes(p) ? p : null); }, mood(m) { set1('mood', m); }, grown(n) { st.grown = n; }, end,
    volume(k, v) { vol[k] = v; if (!ac) return; if (k === 'music') to(songs, LEVEL.music * v, .03); else { to(sounds, LEVEL.fx * v, .03); to(airs, LEVEL.air * v, .03); } },
    close() { dead = true; clearInterval(timer); document.removeEventListener('visibilitychange', hush); for (const e of TAPS) document.removeEventListener(e, wake, true); if (ac) ac.close().catch(() => {}); ac = song = air = null; over = {}; for (const k in packs) delete packs[k]; },
    /* what it's doing, for the help to say: a silent game looks the same whatever the reason */
    get doing() { return !wanted ? 'off' : !ac ? 'waiting' : ac.state !== 'running' ? 'held' : lost ? 'lost' : !packs.fx || !packs.fx.buf ? 'loading' : 'on'; },
    /* for the tests and the measuring */
    get state() { return { on: wanted, ctx: ac ? ac.state : null, song: songId, now: song && ac ? song.now : null, log, bytes: ac ? weigh() : 0, most, warm: warm && warm.id, air: air && air.n ? air.id : null, outside: Object.fromEntries(Object.values(over).filter(l => l.n && l.up).map(l => [l.id, l.up])), ...st, five: !!st.five, packs: Object.keys(packs).filter(p => packs[p].buf), voices: ac ? voices.filter(v => v.end > now()).map(v => v.name) : [], fix, node: out, ac }; },
  };
};
