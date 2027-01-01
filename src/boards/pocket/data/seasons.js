/* What day it is at the practice: the season, how far it has turned, where the sun stands and what the weather is. The days are the site's
   own (seasonOn() in widget/place.js, by the Central day), and tools/ci/game-data.test.js walks a year of them against it. The hours are
   the player's own clock. Pure: the same day and hour always give the same answer, so everyone has the same weather. */
'use strict';
const NAMES = ['winter', 'spring', 'summer', 'fall'], FROM = { spring: [3, 20], summer: [6, 1], fall: [9, 22], winter: [12, 1] };
const DAY = 864e5, utc = day => { const [y, m, d] = String(day).split('-').map(Number); return Date.UTC(y, m - 1, d); };
const seasonOn = day => { const [, m, d] = String(day).split('-').map(Number), at = m * 100 + d; let is = 'winter'; for (const s of ['spring', 'summer', 'fall', 'winter']) if (at >= FROM[s][0] * 100 + FROM[s][1]) is = s; return is; };
const before = s => NAMES[(NAMES.indexOf(s) + 3) % 4], after = s => NAMES[(NAMES.indexOf(s) + 1) % 4];
/* { name, was, day (0 is its first), of (how many it has), turned: 0 to 1 over the first week, year: the one it began in } */
function season(day) {
  const name = seasonOn(day), [m, d] = FROM[name], t = utc(day), y = new Date(t).getUTCFullYear(), start = [y, y - 1].map(y => Date.UTC(y, m - 1, d)).find(s => s <= t), [m2, d2] = FROM[after(name)], next = [y, y + 1].map(y => Date.UTC(y, m2 - 1, d2)).find(s => s > t);
  const n = Math.round((t - start) / DAY); return { name, was: before(name), day: n, of: Math.round((next - start) / DAY), turned: Math.min(1, (n + 1) / 8), year: new Date(start).getUTCFullYear() };
}
/* the sun over the school's own latitude. dir: where it is, seen from the practice: x is down the street to the right, z toward the harbor, which is
   south. high: how far over the horizon, in degrees. It stands a little further south than it would, so the tall walls at the back never throw
   their shadow over the rooms */
const RAD = Math.PI / 180, LAT = 33.5 * RAD, R2 = Math.SQRT1_2;
const summerTime = day => { const y = +String(day).slice(0, 4), sunday = (m, n) => { const w = new Date(Date.UTC(y, m, 1)).getUTCDay(); return Date.UTC(y, m, 1 + (7 - w) % 7 + 7 * (n - 1)); }, t = utc(day); return t >= sunday(2, 2) && t < sunday(10, 1); };
function sun(day, hour) {
  const n = (utc(day) - Date.UTC(+String(day).slice(0, 4), 0, 1)) / DAY, dec = -23.44 * Math.cos(2 * Math.PI * (n + 10) / 365.25) * RAD, turn = (hour - (summerTime(day) ? 13 : 12)) * 15 * RAD;
  const up = Math.sin(LAT) * Math.sin(dec) + Math.cos(LAT) * Math.cos(dec) * Math.cos(turn), east = -Math.cos(dec) * Math.sin(turn), south = Math.max(.35, Math.sin(LAT) * Math.cos(dec) * Math.cos(turn) - Math.cos(LAT) * Math.sin(dec) + .4), k = Math.hypot(up, east, south);
  return { high: Math.asin(up) / RAD, dir: [(east + south) * R2 / k, up / k, (south - east) * R2 / k] };
}
/* the same for everyone, hour by hour, and it changes from one to the next without a jump. snow, rain, fog, wind: 0 to 1 */
const dice = (day, h, k) => { let x = Math.imul(utc(day) / 36e5 + h, 2654435761) ^ Math.imul(k + 1, 40503); x = Math.imul(x ^ x >>> 15, 2246822519); x = Math.imul(x ^ x >>> 13, 3266489917); return ((x ^ x >>> 16) >>> 0) / 2 ** 32; };
const soft = (day, hour, k) => { const h = Math.floor(hour), f = hour - h, e = f * f * (3 - 2 * f); return dice(day, h, k) * (1 - e) + dice(day, h + 1, k) * e; }, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
function weather(day, hour) {
  const s = season(day), a = soft(day, hour, 1), b = soft(day, hour, 2), is = { snow: 0, rain: 0, fog: 0, wind: .3 + .7 * b };
  if (s.name === 'winter') is.snow = s.day < 7 ? .15 + .35 * a : clamp(.3 + a * .9);
  if (s.name === 'spring') { is.rain = clamp((a - .62) * 3.2); if (s.day < 3) is.rain *= .5; }
  if (s.name === 'fall') is.fog = clamp((hour < 10 ? .9 - Math.max(0, hour - 7) * .3 : hour > 17 ? .35 + (hour - 17) * .08 : .12) * (.5 + .7 * a));
  return is;
}
/* the site's day (Central), and the player's hour */
function now(at = new Date()) {
  let day; try { day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(at); } catch (e) { day = `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`; }
  return { day, hour: at.getHours() + at.getMinutes() / 60 };
}
/* morning, evening or night: which song, and what a sheet calls it */
const part = (day, hour) => { const h = sun(day, hour).high; return h < -4 ? 'night' : hour > 12 && h < 22 ? 'evening' : 'morning'; };
/* what that sounds like from inside: 0 to 1 of each loop (sound/player.js). light: 1 by day, 0 at night. Birds sit out the rain, and go south */
const SINGS = { spring: 1, summer: .7, fall: .3, winter: 0 }, BLOWS = { spring: .5, summer: .3, fall: .9, winter: .8 };
const heard = ({ s, light, wet }) => ({ rain: wet.rain, wind: wet.wind * BLOWS[s.name], birds: SINGS[s.name] * light * (1 - wet.rain) ** 2, crickets: s.name === 'summer' || (s.name === 'fall' && s.day < 28) ? (1 - light) ** 2 * (1 - wet.rain) : 0 });
/* and what the music picks up from it (tools/pocket/music/moods.py `colors`): the season's own instrument, or in spring the rain's */
const tint = ({ s, wet }) => s.name !== 'spring' ? s.name : wet.rain > .12 ? 'spring' : null;
module.exports = { NAMES, seasonOn, season, sun, weather, now, part, heard, tint };
