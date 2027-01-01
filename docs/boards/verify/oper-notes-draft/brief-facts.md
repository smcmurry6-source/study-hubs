# Brief: draft fact records for the boards hub, unit `oper` (operative dentistry, cariology, dental materials)

You draft fact records for an INBDE (US dental licensure exam) study hub. Licensure-exam questions will be keyed on your
records, so accuracy beats coverage. Repo: /home/user/study-hubs (branch already checked out; do NOT use git).

READ (only these; never read a file over 20 KB whole, grep it):
- /home/user/study-hubs/src/boards/facts/README.md (the schema and rules; short). Read it first.
- One example record: `cd /home/user/study-hubs && node -e 'const d=require("./src/boards/facts/infect.json");console.log(JSON.stringify(d.facts.find(r=>r.id==="SP-6"),null,1))'`
- To avoid duplicating existing records, you may grep `/home/user/study-hubs/src/boards/facts/*.json` and
  `sources.json` (e.g. `grep -o '"id": "QI-[0-9]*"'`), but don't edit them.

WRITE: only your own folder (named in your task). Never any other path (no repo files, no git). Files:
- `<folder>/sources.json`: an object `{ "<key>": {title, org, citation, url, fetch?, kind, date} }` with ONLY the new
  source keys you use. Keys: lowercase-hyphen, short, unique (first check the key isn't already in the repo's sources.json:
  `grep -c '"<key>"' /home/user/study-hubs/src/boards/facts/sources.json`). For a PMC article use
  `url` https://pmc.ncbi.nlm.nih.gov/articles/PMCnnnn/ and `fetch` https://www.ebi.ac.uk/europepmc/webservices/rest/PMCnnnn/fullTextXML, `kind` "xml".
  For a PDF give `kind` "pdf" and the direct PDF url. HTML pages `kind` "html".
  If your records cite an EXISTING repo source key, copy its entry into your sources.json too (so the check can run).
- `<folder>/facts.json`: `{ "unit": "oper", "facts": [ ...records... ] }`, ids with your prefixes only, numbered from 1.
  Every record: id, status, risk, claim, conditions, (stem_names when sources disagree on a number or the body matters),
  (data for numbers a calculation item could use: structured, e.g. {"formula":"TP/(TP+FN)"} or worked numbers),
  cites [{src, loc, quote}], see, units ["oper"] (add other units that may cite it: anat, physio, micro, gpath, opath, rad, pubh,
  pros, ortho, peds, oms, perio, medcx, prof, infect...), topic (kebab), recorded "2026-12-12".
- `<folder>/notes.md`: 5-15 lines: what you covered, gaps, anything `partial`, sources you couldn't read.

SOURCES: primary and linkable only: US government (CDC incl. archive.cdc.gov and MMWR, NIH/NIDCR, CMS, HRSA, EPA,
FDA, AHRQ, USPSTF, eCFR/govinfo for law), WHO (iris.who.int PDFs), ADA (ada.org), AAPD, AAP, peer-reviewed open-access
papers in PMC (e.g. the BMJ "Statistics Notes" by Altman and Bland are free in PMC), Cochrane. NEVER prep companies
(StatPearls counts as one: never cite it), forums, Wikipedia, released exam items, or textbooks we can't link.
Find them with WebSearch/WebFetch; some sites (cdc.gov, ahrq.gov, medicaid.gov) refuse curl but the quote tool reads them
through headless Chromium.

QUOTES must be verbatim from the source text the tool reads. Workflow:
1. Put the source in your sources.json, then search its text:
   `cd /home/user/study-hubs && node tools/boards/check-quotes.mjs --dir <folder> --grep <key> '<regex>'`
   (fetches and caches it; prints matches in context).
2. Copy short quotes (a clause to two sentences) carrying the numbers and qualifiers.
3. When done: `cd /home/user/study-hubs && node tools/boards/check-quotes.mjs --dir <folder>` must report 0 missing.
   Fix or replace every missing quote. A source the tool can't read at all: drop it and use another.

CLAIMS: our own words, saying no more than the quotes carry read in context. Put qualifiers, disagreements between
sources, and "don't key X" in `conditions`. `risk`: low for stable definitions and formulas; medium for interpretation;
high for numbers/policies that change or are disputed (fluoride levels, recommendations, program rules, prevalence
figures with a year). Status `verified` only when the quotes carry every part; else `partial` with what's unsupported
named in conditions. Prevalence numbers: always the survey and years in the claim (and stem_names, e.g. ["NHANES"]).
Policies that changed recently (2024-2026): search for the current status and say what changed and when in the claim
or conditions; today is 2026-12-12.

SIZE: about 20-25 records for your group, covering every topic listed in your task at the depth a dental licensure
exam asks (definitions, distinctions between look-alikes, formulas, how to interpret, classic pitfalls). One idea per
record or a tight cluster. Prefer fewer, solid sources read well over many thin ones.

Your final reply: the count of records by prefix, the check-quotes result line, and the notes.md lines. Nothing more.

OPER SPECIFICS (added for this unit):
- Sources that fit oper: the ADA's clinical practice guidelines (JADA; many are open in PMC or on ada.org: nonrestorative
  treatments for caries lesions 2018, restorative treatments for caries lesions 2023, sealants 2016, topical fluoride 2013,
  caries risk assessment forms, the ADA Caries Classification System 2015), the ADA Oral Health Topics pages
  (ada.org/resources/ada-library/oral-health-topics/...), FDA (dental amalgam 2020, SDF clearance, devices, whitening),
  AAPD policies and best practices (caries risk, SDF, sealants, restorative dentistry), NIDCR, Cochrane reviews (rubber dam,
  sealants, fluoride varnish, selective removal), and open-access peer-reviewed reviews in PMC for preparation design,
  adhesion, polymerization shrinkage, glass ionomer chemistry, cements, ceramics and materials properties. Prefer
  consensus statements and systematic reviews over single studies. Never a textbook, a prep site or a dental company's
  marketing page (an FDA label or IFU from a manufacturer is fine for a product fact).
- Records that already exist and MUST NOT be duplicated (cite their ids in notes.md if your topic needs them):
  pubh.json FLU-5 (fluoride mechanism), FLU-9 (fluorosis), FLU-19 (topical fluoride varnish), CPG-2 (sealants guideline),
  IDX-10 (ICDAS), IDX-2 (DMFT); infect.json WA-* (amalgam waste, EPA rule). Read them first with
  `node -e 'const d=require("./src/boards/facts/pubh.json");console.log(JSON.stringify(d.facts.filter(r=>/^(FLU|CPG|IDX)-/.test(r.id)).map(r=>[r.id,r.claim])))'`
  (from /home/user/study-hubs) when your group overlaps them.
- Numbers boards ask (concentrations, thicknesses, depths, times, ratios, mercury limits) are `high` or `medium` risk and
  each needs a quote carrying the number. Where textbooks give a number no linkable source carries, leave it out and say so
  in notes.md (a fact gap).
