/* The audio site: where a hub's recordings live (vault/how-to/publish-recordings.md).

   Narration and Timmy Time never go in this repo (vault/rules/no-narration-in-the-repo.md). They are on the Pages site of
   a second repo, smcmurry6-source/study-hubs-audio, whose `audio` branch is always one commit (its README says how), at
   hubs/<hub>/audio/<key>.<hash>.mp3 with its .words.json beside it. The hub's content/audio.json, written by
   tools/audio/push.mjs and committed with the text it was spoken from, names each one:

     { "v": 1, "files": { "<key>": { "file": "<key>.<hash>", "bytes": n, "dur": seconds, "h": "<text hash>" } } }

   key: "<lecture>-full", "<lecture>-plain", "<lecture>-hy", "guide" (a professor's study guide) or "timmy-time";
   hash: the first 10 hex digits of the mp3's SHA-1, so a new recording is a new file and the live page keeps playing the
   one its own manifest names until the new manifest merges; h: which text it was spoken from (tools/narrate.py's
   text_hash, kept in its words file; none for Timmy Time). tools/hub-next/build.mjs offers the page only the recordings
   spoken from today's text (recordings() below). */
import { createHash } from "node:crypto";

export const AUDIO_REPO = "smcmurry6-source/study-hubs-audio";
export const AUDIO_SITE = "https://smcmurry6-source.github.io/study-hubs-audio/";
export const hubBase = (hub) => `${AUDIO_SITE}hubs/${hub}/audio/`;
/* which text a recording was spoken from: the first 12 hex digits of the SHA-1 of its HTML (tools/narrate.py's text_hash) */
export const textHash = (html) => createHash("sha1").update(html, "utf8").digest("hex").slice(0, 12);
export const KEY = /^(guide|timmy-time|[A-Za-z0-9_]+(?:-[A-Za-z0-9_]+)*-(?:full|plain|hy))$/;

/* What the page is offered. texts: { key: html } for every recording a hub could have today (each lecture's levels, the
   study guide); man: content/audio.json (or null); off: core.json's "audio": "off". Returns rec (key -> file, only those
   spoken from today's text), stale (keys recorded from other text, or naming nothing the hub has: the smoke test fails
   on them) and pod (Timmy Time's address, when there is an episode). */
export function recordings(hub, texts, man, off){
  const files = (man && man.files) || {}, rec = {}, stale = [];
  if (off) return { rec, stale, pod: null };
  for (const [key, r] of Object.entries(files)) {
    if (key === "timmy-time") continue;
    if (!(key in texts)) { stale.push(key); continue; }
    if (r && r.file && r.h === textHash(texts[key])) rec[key] = r.file; else stale.push(key);
  }
  const ep = files["timmy-time"];
  return { rec, stale, pod: ep && ep.file ? hubBase(hub) + ep.file + ".mp3" : null };
}
