# Fact check, round 1 (2026-12-05/06): the October fact PRs #103, #104 and #106

The 142 records those three PRs added or changed (endo EN-8 to EN-93, anes LA-6 to LA-63 and VC-9 to VC-11, perio PI-7 to
PI-10 and MG-2 to MG-5, medcx PG-5), landed through one PR into `claude/boards-hub` with #87. Codex wrote them all as
`unverified`. Claude-only pipeline (`PLAN_V2.md`'s top note): every agent fresh, Sonnet, each in its own scratch folder.

1. **Quote check:** `node tools/boards/check-quotes.mjs --dir` on each PR's records.
2. **Verifier pass** (`verifier-prompt.md`): one agent per fact file (endo and anes in two halves) read each record against
   its source text and proposed a status, risk, claim, conditions and quote fixes (`verdicts-*.json`). Claude applied
   them, with a few changes of its own (named in the PR).
3. **Re-check** (`recheck-prompt.md`): a fresh agent read every rewrite that ended up `verified` or `partial` (73) against
   the source (`recheck-*.json`): 58 held, 15 were fixed, and the quotes it found missing were added. A record left
   `unverified` whose only change was the note that its source can't be read wasn't re-checked: nothing may key on it, and
   the re-checker couldn't read its source either.

**Result:** 87 verified, 5 partial, 50 unverified.

**What couldn't be read from a cloud session** (the reason for nearly every `unverified`; each record's `conditions` names it):
- aae.org refuses scripts (HTTP 403), and the fetch tool got a 404: `aae-antibiotics-2017`, `aae-competency-2017`,
  `aae-cracks-2022`, `aae-diagnosis-2013`, `aae-glossary-2020`, `aae-retreatment-2019`, `aae-vpt-2021`,
  `endo-outcomes-cos-2025`.
- Wiley refuses scripts: `aap-mucogingival-2018`, `efp-peri-implant-s3-2023` (neither is in PMC).
- Five PMC papers whose publishers allow only the abstract by API (the article pages answer scripts with a CAPTCHA):
  `endo-working-length-2016`, `cal-indirect-2022`, `local-anesthesia-techniques`, `intravascular-dental`,
  `facial-palsy-dental`.
- Europe PMC's full-text endpoint (`fetch` in `sources.json`) answered HTTP 500 for every paper on both days; NCBI's
  `efetch.fcgi?db=pmc&id=<n>` served the same JATS text, so the check ran with that in a scratch copy of `sources.json`.

**To promote them:** save the PDF from a browser as `.cache/boards-sources/<key>.local.pdf` (the facts README) and rerun the
quote check and a verifier pass, or cite an open source instead. The verdicts name leads: EN-37 repeats EN-8; EN-29's
imaging claim fits `endo-imaging-2025`; EN-47's readable support is in `endo-vrf-2022`; LA-37 could cite
`local-anesthesia-review` (Complications, Intravascular injections).

**AAPD's local anesthesia PDF** (`aapd-la`): seven quotes show as MISSING to the script because the PDF's two columns and its
table interleave in the extracted text (one also loses a soft hyphen, "approx-imate"). All seven were confirmed by hand
in a column-by-column extraction (`pdftotext -x/-W` per half page) and in `pdftotext -layout`.
