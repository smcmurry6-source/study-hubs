# Brief: draft fact records for the boards hub, unit `oms` (oral and maxillofacial surgery, orofacial infection and trauma)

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
- `<folder>/facts.json`: `{ "unit": "oms", "facts": [ ...records... ] }`, ids with your prefixes only, numbered from 1.
  Every record: id, status, risk, claim, conditions, (stem_names when sources disagree on a number or the body matters),
  (data for numbers a calculation item could use: structured, e.g. {"formula":"TP/(TP+FN)"} or worked numbers),
  cites [{src, loc, quote}], see, units ["oms"] (add other units that may cite it: anat, physio, micro, gpath, opath, rad, pubh,
  pros, ortho, peds, oms, perio, medcx, prof, infect...), topic (kebab), recorded "2026-12-16".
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
or conditions; today is 2026-12-16.

SIZE: about 20-25 records for your group, covering every topic listed in your task at the depth a dental licensure
exam asks (definitions, distinctions between look-alikes, formulas, how to interpret, classic pitfalls). One idea per
record or a tight cluster. Prefer fewer, solid sources read well over many thin ones.

Your final reply: the count of records by prefix, the check-quotes result line, and the notes.md lines. Nothing more.

OMS SPECIFICS (added for this unit):
- Sources that fit oms: AAOMS (Parameters of Care excerpts, white papers and position papers posted as PDFs on aaoms.org:
  the third molar white paper, the 2022 MRONJ paper is already in the repo), NICE TA1 (2000, removal of wisdom teeth) and
  NICE/NHS pages, the Royal College of Surgeons of England FDS clinical guidelines (open PDFs), SDCEP guidance (open PDFs,
  e.g. management of dental problems, anticoagulants), the ADA Oral Health Topics, NIDCR, CDC, FDA labels on DailyMed,
  Cochrane reviews (open abstracts and plain-language summaries: alveolar osteitis prevention, third molar removal,
  coronectomy, antibiotics for third molar surgery), ATLS/ACS open material, and open-access peer-reviewed reviews in PMC
  (exodontia mechanics, flap design, dry socket, oroantral communication, nerve injury and Seddon/Sunderland, Rood and
  Shehab signs, Pell and Gregory and Winter classes, fascial spaces and Ludwig's angina, deep neck infection airway signs,
  biopsy technique and specimen handling, tori, frenectomy, alveoloplasty, mandible fracture patterns, Le Fort and ZMC
  fractures, orbital floor entrapment). Prefer guidelines, consensus statements and systematic reviews over single studies.
- Classic board numbers and classifications (dry socket on day 2 to 4, chlorhexidine 0.12%/0.2% rinse or gel, OAC under
  2 mm closing by itself, 10% neutral buffered formalin at about 10 to 20 times the specimen's volume, a lesion persisting
  2 weeks after removing its cause, mandible fracture site frequencies, Le Fort I/II/III lines, Winter's and Pell and
  Gregory's classes, the seven Rood and Shehab signs): find an open peer-reviewed paper or guideline stating each. If no
  linkable source carries one, leave it out and say so in notes.md (a fact gap). Frequencies vary by series: name the
  study in the claim and use `stem_names` or conditions.
- Records that already exist and MUST NOT be duplicated (cite their ids in notes.md if your topic needs them; read the
  ones your group touches first, `node -e 'const fs=require("fs");for(const f of ["pharm","medcx","endo","anes","pros","infect"]){const d=require("./src/boards/facts/"+f+".json");for(const r of d.facts)if(/^(AB|AC|BLD|ASA|IE|PJ|MR|ORN|IMP|LA-4[01]|EN-11[7-9]|EN-120|SYN|EM)/.test(r.id))console.log(r.id,r.claim.slice(0,160))}'`):
  pharm AB-1..AB-7 (ADA 2019 antibiotics for dental pain and swelling, which already covers localized versus systemic
  abscess antibiotic choices), medcx AC-* (anticoagulants, local hemostatic measures), BLD-* (bleeding disorders, tranexamic
  acid), IE-*, PJ-*, ASA-*, MR-* (MRONJ), ORN-*, EM-*/SYN-* (emergencies), pros IMP-* (implant planning, 2 mm from the IAN
  canal), anes LA-40/LA-41 (paresthesia after injection), endo EN-117..EN-120 (dental trauma, IADT avulsion). Your records
  add the surgical side (e.g. how a socket is packed, when a hemostatic agent goes in) without restating them.
- Prefixes are fixed per group (your task names yours); never use another group's.
