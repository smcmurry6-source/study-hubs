# General and systemic pathology review, December 19, 2026

All 81 records are verified. The quote checker matched 187 of 187 excerpts exactly across 22 files.
The sources are the publishers' files at the revisions in `sources.json`. This session read them from
GitHub checkouts with the checker's text extraction. The 20 OpenStax sections include the existing
Microbiology 17.5 source. The National Cancer Institute's Genomic Data Commons supplies two dictionaries.

To repeat the check with the source cache or network access, run from the repo root.

```sh
node tools/boards/check-quotes.mjs --fact "$(node -p "require('./src/boards/facts/gpath.json').facts.map(f => f.id).join(',')")"
```

## Independent fact review

A fresh reader compared all 14 high-risk records against the publisher files. GHE-14, GHE-15, GFL-1,
GFL-3 through GFL-5, GFL-8, GPS-8 and GPS-9 passed. Five changes followed.

- GHE-6 now cites the link between chemotherapy and marrow suppression.
- GHE-8 adds the definition of PT and describes a higher INR as reduced tendency to clot.
- GHE-9 specifies continuous heparin treatment for thromboembolism. The assay depends on the protocol.
- GFL-2 limits the fluid loss examples to third-degree burns and substantial losses from vomiting or diarrhea.
- GFL-7 includes the sequence of blood backing up from the left heart into the pulmonary circulation.

## Independent notes review

Three fresh readers compared the seven sections at both reading levels with the facts.

- Injury, inflammation and repair. Clarified the two NK cell mechanisms, separated local vascular effects,
  and qualified the pressure injury, neutrophil and wound closure examples.
- Hemostasis and flow. Adjusted the comparison of monitoring tests and removed an unsupported timing
  implication about mediator release in anaphylaxis.
- Neoplasia and systemic signs. Specified tumor origin and limited keratin and intercellular bridges to
  the squamous carcinoma example. Qualified the anemia examples. Urinary frequency alone cannot
  establish increased urine volume, so GPS-8 and the text describe frequency.

The [handoff](../../NEXT.md) gives the boundaries for question writing. Part B and Sam's sample remain open.
