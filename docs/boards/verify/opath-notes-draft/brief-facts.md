# Brief: draft fact records for the boards hub, unit `opath` (oral pathology and oral medicine)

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
- `<folder>/facts.json`: `{ "unit": "opath", "facts": [ ...records... ] }`, ids with your prefixes only, numbered from 1.
  Every record: id, status, risk, claim, conditions, (stem_names when sources disagree on a number or the body matters),
  (data for numbers a calculation item could use: structured, e.g. {"formula":"TP/(TP+FN)"} or worked numbers),
  cites [{src, loc, quote}], see, units ["opath"] (add other units that may cite it: anat, physio, micro, gpath, opath, rad, pubh,
  pros, ortho, peds, oms, perio, medcx, prof, infect...), topic (kebab), recorded "2026-12-19".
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
or conditions; today is 2026-12-19.

SIZE: about 35-45 records for your group (three outline sections), covering every topic listed in your task at the depth a dental licensure
exam asks (definitions, distinctions between look-alikes, formulas, how to interpret, classic pitfalls). One idea per
record or a tight cluster. Prefer fewer, solid sources read well over many thin ones.

Your final reply: the count of records by prefix, the check-quotes result line, and the notes.md lines. Nothing more.

OPATH SPECIFICS (added for this unit):
- Sources that fit opath: open-access peer-reviewed reviews and consensus papers in PMC (Head and Neck Pathology, Oral
  Diseases, Journal of Oral and Maxillofacial Pathology, Medicina Oral, BMC Oral Health, Dentistry Journal, Cureus case series
  only when nothing better), the WHO Collaborating Centre's 2020/2021 OPMD consensus (Warnakulasuriya et al.) where it is
  open in PMC, open summaries of the WHO 5th edition head and neck classification (odontogenic and maxillofacial bone tumours,
  salivary tumours) in Head and Neck Pathology (open in PMC), the NCI PDQ "Lip and Oral Cavity Cancer Treatment" and
  "Oral Cavity, Pharyngeal, and Laryngeal Cancer Screening/Prevention" pages (cancer.gov), NIDCR, CDC (HPV and oropharyngeal
  cancer), the ADA Oral Health Topics and the ADA 2017 clinical practice guideline on evaluating potentially malignant
  disorders (JADA, open), the AAOM's open patient/clinician pages if they carry the point. Prefer guidelines, consensus
  statements and systematic reviews over single case reports. NEVER StatPearls, Medscape, Wikipedia, DermNet or prep sites.
- Board-level content to cover: classic look-alike distinctions (what each looks like, where, who, how it behaves, how it
  is told apart), the clinical descriptors, what is premalignant and how often, which lesions recur, which need biopsy versus
  observation, the key microscopic features a dental board asks (e.g. Civatte bodies and band-like infiltrate in lichen
  planus; intraepithelial versus subepithelial split in pemphigus versus pemphigoid; Tzanck cells; the parakeratinized
  corrugated lining of the OKC; ghost cells; the cribriform pattern of adenoid cystic carcinoma with perineural spread),
  syndromes (Gorlin, Gardner, Peutz-Jeghers, McCune-Albright, Sturge-Weber, MEN2B, neurofibromatosis), and frequencies
  (always with the study or series named; `stem_names` when sources differ).
- Records that already exist and MUST NOT be duplicated (read the ones your group touches first and name them in
  notes.md if your topic needs them):
  `node -e 'const fs=require("fs");for(const f of fs.readdirSync("src/boards/facts").filter(f=>f.endsWith(".json")&&f!=="sources.json")){const d=require("./src/boards/facts/"+f);for(const r of d.facts)if((r.units||[]).includes("opath")||/^(BX|PPS|VRL|MYC|NEO|HEP|HIV|TOB|MR|ORN|SAL|LYM|DEV|ODI)-/.test(r.id))console.log(f,r.id,r.status,r.claim.slice(0,140))}'`
  (oms BX-* is biopsy technique and specimen handling; micro VRL-*/MYC-* are HSV, VZV, HPV, EBV, HIV and Candida biology;
  gpath NEO-* are neoplasia terms; medcx MR-*/ORN-*; pharm AF-*/AV-* antifungal and antiviral drugs). Your records add the
  oral-pathology side (the lesion, its look, its differential, its behavior) without restating them.
- Prefixes are fixed per group (your task names yours); never use another group's.
