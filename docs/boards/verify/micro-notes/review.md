# Microbiology and immunology review, December 18, 2026

The 109 records cite 31 sections of OpenStax Microbiology, publisher revision
[ccd8e233](https://github.com/openstax/osbooks-microbiology/tree/ccd8e2339acd2a31c0008eef93bb9f71eb2e57c7).
The final quote check matched 427 of 427 excerpts exactly. Run from the repository root with the source cache or network access.

```sh
node tools/boards/check-quotes.mjs --fact "$(node -p "require('./src/boards/facts/micro.json').facts.map(f => f.id).join(',')")"
```

## Independent fact review

A fresh reader checked the high-risk records and six others against the publisher text.

- Passed BCT-7, VRL-6, VRL-9, MYC-4, MYC-11, IDF-6, IDF-7, IDF-8, IDF-10 and IDF-11.
- Narrowed the qualifier in MYC-9 to respiratory mucormycosis. The source does not generalize the immune risk to all respiratory disease.
- Also passed SPO-9, HYS-4, IDF-2, IDF-3 and VRL-12. In HYS-3, only the release of stored histamine is timed in minutes. The new lipid mediators have no interval assigned.

## Independent notes review

Two other readers each checked five sections in both levels against the records. Changes made after review follow.

- Oral ecology through fungi. Qualified the Gram descriptions and the drug table for typical cells and susceptible organisms. Specified high-risk HPV types for the E6/E7 cancer mechanism.
- Host defenses through sterilization. Described the extent of CD4 depletion in AIDS without implying a rate. Qualified Fc interactions by antibody class. Separated brain cell loss and spongiform changes as effects of abnormal prion protein.

The [handoff](../../NEXT.md) lists the limits for Part B. Question verification and Sam's sample come later.
