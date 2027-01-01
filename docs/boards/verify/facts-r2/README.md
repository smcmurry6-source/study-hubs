# Fact check, round 2 (2026-12-06): the records round 1 couldn't read

Round 1 (`../facts-r1/README.md`, #621) left 52 records `unverified` or `partial` because their sources refuse scripts
(aae.org, Wiley) or let PMC give scripts only the abstract. Sam saved the PDFs that could be downloaded to Google Drive
("Boards" › "Hubs") on 2026-12-06; this round read them through the Drive connector and saved each as
`.cache/boards-sources/<key>.local.pdf` (the facts README's convention; never committed). Claude-only pipeline, as in
round 1: every agent fresh, Sonnet, each in its own scratch folder and told to touch nothing else.

## The files, by title page

| Drive file | Title page (edition, date) | Key | Used? |
|---|---|---|---|
| `aae_systemic-antibiotics.pdf` | AAE Guidance on the Use of Systemic Antibiotics in Endodontics, © 2017 | `aae-antibiotics-2017` | yes |
| `EndodonticCompetency_WhitePaper_v2.pdf` | AAE White Paper, Endodontic Competency, © 2017 (the file was re-exported by AAE in 2025; the text is the 2017 paper's) | `aae-competency-2017` | yes |
| `ecfe-fall-2022-REV5.pdf` | Cracked Teeth and Vertical Root Fractures: A New Look at a Growing Problem, 2022 Edition (ENDODONTICS: Colleagues for Excellence) | `aae-cracks-2022` | yes (the key's URL names `ecfe-2022-edition-FINAL.pdf`: same title and edition) |
| `endodonticdiagnosisfall2013.pdf` | Endodontic Diagnosis, ENDODONTICS: Colleagues for Excellence, Fall 2013 | `aae-diagnosis-2013` | yes |
| `Glossary Of Endodontic Terms - UPDATED MARCH 2020 050720.pdf` | Glossary of Endodontic Terms, Tenth Edition (2020) | `aae-glossary-2020` | yes |
| `TreatmentStandards_ExecutiveSummary_v1.pdf` | AAE Executive Summary, Treatment Standards, © 2019 | **no key matched**: `aae-retreatment-2019` names the full Treatment Standards (`TreatmentStandards_2019.pdf`), a different document | as a **new key**, `aae-treatment-standards-summary-2019` (aae.org's own address for this file); EN-86 to EN-88 and EN-91 cite it now |
| `VitalPulpTherapy_PositionStatement_v2.pdf` | AAE Position Statement, Vital Pulp Therapy, © 2021 (re-exported in 2025, like the white paper) | `aae-vpt-2021` | yes |
| `Herrera et al. 2023.pdf` | Prevention and treatment of peri-implant diseases: the EFP S3 level clinical practice guideline, J Clin Periodontol 2023;50(Suppl 26):4-76 | `efp-peri-implant-s3-2023` | yes |
| `i0003-3006-59-3-127.pdf` | Reed, Malamed, Fonner, Local Anesthesia Part 2: Technical Considerations, Anesth Prog 2012;59:127-137 | `local-anesthesia-techniques` | yes |
| `bcr-2020-234753.pdf` | Jenyon et al., Transient facial nerve palsy following dental local anaesthesia, BMJ Case Rep 2020;13:e234753 | `facial-palsy-dental` | yes |
| `main.pdf` | Sharma, Arora, Determination of Working Length of Root Canal, MJAFI 2010;66:231-234 | `endo-working-length-2016` | yes; the same article (PMC4921252), but `sources.json` called it a 2016 review: now a 2010 clinical study |
| `main 2.pdf` | Barbosa et al., Clinical attachment loss: estimation by direct and indirect methods, Int Dent J 2016;66:144-149 | `cal-indirect-2022` | yes (the key's year is PMC's deposit; its date was already 2016) |

Each journal article's identity was also checked against NCBI's record for its PMC id (journal, year, pages, authors).

## What was done

1. **Quote check** (`node tools/boards/check-quotes.mjs --dir` on the 52 records): six near-miss quotes copied to the
   source's exact words (EN-23, EN-47, EN-53, EN-54, EN-72, PI-7). EN-53's "ordered" match had been spurious: the
   words were in order, but in different sentences. PI-7's quote stops before a footnote marker the extraction glues to
   "BOP".
2. **The leads round 1 named:** EN-37 repeated EN-8 (same claim, same source): its quote is now EN-8's second cite, and
   EN-37 stays `unverified` with a note to cite EN-8 (ids are never reused). EN-29, EN-47, EN-72 and LA-37 went to the
   verifiers with their lead sources (`endo-imaging-2025`, `endo-vrf-2022`, `local-anesthesia-review`) in the folder.
3. **Verifier pass** (`verifier-prompt.md`: round 1's, with a Round 2 section on the hand-saved PDFs, their layout text,
   and how to add or drop a cite): one agent each for endo A (EN-8 to EN-42), endo B (EN-47 to EN-91), anes and perio
   (`verdicts-*.json`).
4. **Re-check** (`recheck-prompt.md`): a fresh agent read every rewrite that ended `verified` or `partial`
   (`recheck-*.json`).

## Results

| | Verified | Partial | Unverified |
|---|---|---|---|
| The 52 records, before | 0 | 2 (MG-4, MG-5) | 50 |
| The 52 records, after | 43 | 6 | 3 |
| `endo.json` (93), before → after | 48 → 83 | 4 → 7 | 40 → 2 (and 1 `proposal`) |
| `anes.json` (74) | 68 → 71 | 1 → 3 | 5 → 0 |
| `perio.json` (71) | 63 → 68 | 3 → 2 | 5 → 1 |

- **Verifiers** (`verdicts-*.json`): endo A 19 verified; endo B 18 verified, 1 partial (EN-88); anes 3 verified, 2 partial
  (LA-37, LA-40); perio 5 verified. The commit after the verifier pass says "44 verified, 4 partial"; the right count then
  was 45 and 3.
- **Re-check** (`recheck-*.json`, five fresh agents on the 48 rewrites that ended `verified` or `partial`): 38 ok, 10 fixed
  (EN-33, EN-34, EN-53, EN-54, EN-72, EN-86, EN-87, EN-88, EN-90, LA-37). Each fix was a claim that said more than its
  quotes, cut back to what the source carries; EN-88 went from partial to verified there, and back (next point).
- **The Executive Summary rule** (`../../DECISIONS.md`, 2026-12-06): a record citing
  `aae-treatment-standards-summary-2019` says only what the summary's words say, and is `partial` where the summary says less
  than the record set out to. EN-86 (the summary doesn't say why a missed canal fails), EN-87 (nor how procedural errors
  affect cleaning and sealing) and EN-88 (nor how a separated instrument is managed) are `partial`, with that in
  `conditions`; EN-91 is fully carried by the summary and the AAE competency paper and stays `verified`.
- **No claim copies 8 words running from its source** (a script over every claim and `conditions` line in the 52 against
  the cited sources' text): nine claims and four `conditions` lines were reworded, meaning and numbers kept. Two remaining
  runs are lists of named items (EN-86's causes of failure, EN-87's procedural errors).
- **The final quote check** on the 52: 87 cites, 80 exact, 3 loose, 0 missing, 4 unread (EN-89, MG-3 below).
  `lint-items`: 0 errors. No item cites any of the 52, so nothing downstream changed.

## Still unreadable: the PDFs still missing

| Key | Records | Why it's still unread | What would read it |
|---|---|---|---|
| `endo-outcomes-cos-2025` | EN-89 (`unverified`) | an aae.org web page; aae.org refuses scripts, and it wasn't among the saved PDFs | save the page from a browser as a PDF, `.cache/boards-sources/endo-outcomes-cos-2025.local.pdf` |
| `aap-mucogingival-2018` | MG-3 (`unverified`) | Wiley (J Periodontol) refuses scripts and PMC has no copy | the article's PDF as `aap-mucogingival-2018.local.pdf` |
| `aae-retreatment-2019` | none now | the full Treatment Standards; only the Executive Summary was saved | optional: with it, EN-86 to EN-88 could go back to the full document and lose `partial` |

Two more are left for reasons other than an unreadable source:

- **EN-37** stays `unverified` on purpose: it repeated EN-8 word for word, so its claim now says to cite EN-8 (ids are never
  reused, so it isn't deleted).
- **MG-4** stays `partial` on its content: its probe-angle point comes from one study's method, not a recommendation.
- `intravascular-dental` (PMC, abstract only by script) no longer backs any record: LA-37 now cites
  `local-anesthesia-review`, round 1's lead.

## The tooling

`tools/boards/check-quotes.mjs` now falls back to NCBI's `efetch.fcgi?db=pmc&id=<n>` when Europe PMC's `fullTextXML`
fails (the inbox line from #621), and says when an article's publisher allows only the abstract. Today Europe PMC
answered most papers, and the fallback served `manual-probing-2022` and `intravascular-dental` when it didn't; a probe
with a broken Europe PMC address fetched the full text through NCBI. A `.local.pdf` saved after a source was cached now
wins over the cached copy (before, a cached abstract shadowed a newly saved PDF for 7 days), and every fetch times out
after a minute.
