#!/usr/bin/env node
/* Every recording a hub's content/audio.json names is on the audio site, at its size (vault/how-to/publish-recordings.md).
   tools/audio/push.mjs --wait checks the same for what it pushed; this catches a manifest committed without its upload
   (the page would offer a file that isn't there, and Listen would fall back to the device's voice). It reads the audio
   site's manifest.json (written by its Publish workflow). An archived hub ("audio": "off") is skipped: its folder comes off
   that night. When the site can't be reached it warns and passes: the network isn't the change's fault.

   node tools/audio/check.mjs */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { AUDIO_SITE } from "./site.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const want = [];
for (const hub of readdirSync(join(ROOT, "hubs"))) {
  const c = join(ROOT, "hubs", hub, "content"), mp = join(c, "audio.json");
  if (!existsSync(mp) || !existsSync(join(c, "core.json"))) continue;
  if (JSON.parse(readFileSync(join(c, "core.json"), "utf8")).audio === "off") { console.log(`${hub}: audio off, skipped`); continue; }
  for (const [key, r] of Object.entries(JSON.parse(readFileSync(mp, "utf8")).files || {})) want.push({ hub, key, path: `hubs/${hub}/audio/${r.file}.mp3`, bytes: r.bytes });
}
/* a hub's game: its content/game.json, once its files are up (tools/pocket/push.mjs) */
for (const hub of readdirSync(join(ROOT, "hubs"))) {
  const gp = join(ROOT, "hubs", hub, "content", "game.json"); if (!existsSync(gp)) continue;
  const g = JSON.parse(readFileSync(gp, "utf8")); if (g.up) for (const [key, r] of Object.entries(g.files || {})) want.push({ hub, key, path: `hubs/${hub}/game/${r.file}`, bytes: r.bytes });
}
if (!want.length) { console.log("No hub names a recording."); process.exit(0); }
let site = null;
try { site = JSON.parse(execFileSync("curl", ["-fsS", "--max-time", "30", `${AUDIO_SITE}manifest.json?t=${Date.now()}`], { encoding: "utf8" })).files; }
catch (e) { console.log(`::warning::the audio site (${AUDIO_SITE}manifest.json) couldn't be read; the ${want.length} recording(s) named weren't checked`); process.exit(0); }
const bad = want.filter((w) => site[w.path] !== w.bytes);
bad.forEach((w) => console.error(`${w.hub}: ${w.key} names ${w.path}, which the audio site ${w.path in site ? `has at ${site[w.path]} bytes, not ${w.bytes}` : "doesn't have"} (node tools/audio/push.mjs ${w.hub} --wait)`));
console.log(`${want.length - bad.length} of ${want.length} recording(s) named are on the audio site`);
process.exit(bad.length ? 1 : 0);
