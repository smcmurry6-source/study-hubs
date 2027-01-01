# Oral radiology and imaging review, December 19, 2026

The quote checker matched all 290 excerpts in 119 records across 54 sources, including the shared records.
U6 adds 83 records. The originals include publisher XML, public guidelines and full articles from Europe PMC
or NCBI E-utilities. The license check matched all ten images, including the five new CC BY 4.0 radiographs.

To repeat the quote check for the new and shared records, run from the repo root.

```sh
node tools/boards/check-quotes.mjs --fact "$(node -e '
const fs = require("fs"), root = "src/boards/units/rad/";
const ids = new Set(require("./src/boards/facts/rad.json").facts.map(f => f.id));
for (const level of ["core", "deep"])
  for (const m of fs.readFileSync(root+"notes."+level+".html","utf8").matchAll(/data-ref="([^"]+)"/g)) ids.add(m[1]);
console.log([...ids].join(","));')"
node tools/boards/check-image-licenses.mjs
```

## Independent review

A fresh reviewer compared RXS-1 through RXS-13 with the ADA and CDC originals, including all new
high-risk records (RXS-6, RXS-8, RXS-12 and RXS-13). RXS-1, RXS-5 and RXS-6 gained context for the
2026 update, earlier images and obstruction by shields. RXS-13 now names both incompatible processes.
The revised records passed. The notes distinguish patient shielding from operator protection and specify
when to change gloves and perform hand hygiene before placing a clean barrier.

Three fresh readers covered both levels across all ten sections. Revisions clarified the conditions
for beam penetration and length distortion, the difference between an apical finding and suspected
apical periodontitis, and the limits of a single study of the mental foramen. The root fuses to the
mass in cementoblastoma. The halo surrounds it. RXS-14 through RXS-17 add direct support for barrier
turnover, cleaning, postoperative imaging and multiple proximity signs.

## Boundaries for Part B

- Use the ADA's 2026 selection update and 2024 safety advice. Label the ADA/FDA periodontal example
  as 2012 and pediatric intervals as AAPD. Avoid numerical occupational limits and patient risk estimates.
- The older positioning studies and pictorial case reviews support pattern recognition. Do not
  infer prevalence, exact rotation direction, histology or a mandatory repeat. Apply the clinical context.
- The bitewing shows the premolar contact. Cavitation was assessed clinically. The periapical view cuts
  off the inferior extent of the lucency. The panoramic cases show positioning effects. Patient boxes are
  fictional and do not reproduce patient histories from the articles.
- Keep the [Part B handoff](../../NEXT.md) with the blueprint. The independent question checks and
  Sam's sample of ten come after drafting.
