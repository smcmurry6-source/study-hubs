/* What the game keeps: money, rooms and how far you are, on this device. No question, answer or count is in here; those
   stay with the hub. The save on the server, two devices and picking up mid-fight are DP-03. */
'use strict';
const KEY = 'boards-pocket-v1', ROOMS = require('./data/rooms.js');
const fresh = () => ({ v: 1, money: 0, rooms: [], level: 1, fights: 0, wins: 0, sound: true });
/* a save from any earlier version, or a broken one, always loads */
function read(raw) {
  const s = fresh(); if (!raw || typeof raw !== 'object') return s;
  for (const k of ['money', 'fights', 'wins']) if (Number.isFinite(raw[k]) && raw[k] > 0) s[k] = Math.floor(raw[k]);
  if (Number.isFinite(raw.level) && raw.level >= 1) s.level = Math.floor(raw.level);
  if (Array.isArray(raw.rooms)) s.rooms = [...new Set(raw.rooms.filter(r => Object.prototype.hasOwnProperty.call(ROOMS, r)))];
  s.sound = raw.sound !== false; return s;
}
function load(store) { try { return read(JSON.parse(store.getItem(KEY))); } catch (e) { return fresh(); } }
function keep(store, s) { try { store.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private window or full: this visit still plays */ } }
module.exports = { KEY, fresh, read, load, keep };
