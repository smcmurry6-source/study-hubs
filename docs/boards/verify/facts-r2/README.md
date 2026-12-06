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

RESULTS

## Still unreadable: the PDFs still missing

STILL-MISSING

## The tooling

`tools/boards/check-quotes.mjs` now falls back to NCBI's `efetch.fcgi?db=pmc&id=<n>` when Europe PMC's `fullTextXML`
fails (the inbox line from #621), and says when an article's publisher allows only the abstract. Today Europe PMC
answered most papers, and the fallback served `manual-probing-2022` and `intravascular-dental` when it didn't; a probe
with a broken Europe PMC address fetched the full text through NCBI. A `.local.pdf` saved after a source was cached now
wins over the cached copy (before, a cached abstract shadowed a newly saved PDF for 7 days), and every fetch times out
after a minute.
