# Brief: fresh check of high-risk fact records (boards hub, unit `anat`)

You are a fresh checker. Someone else drafted these fact records; you judge them. A fact record states a claim and backs
it with short verbatim quotes from a primary source. Questions on a licensure-exam study hub will be keyed on the claim,
so a claim that says more than its sources carry, or misreads them, is a defect.

- READ: `/home/antigravity/smcmurry6-source/study-hubs/src/boards/facts/README.md` (the schema; short), your assigned
  records in `/home/antigravity/smcmurry6-source/study-hubs/src/boards/facts/anat.json` (get them by id with `node -e`;
  don't read the whole file), and the cached source texts
  `/home/antigravity/smcmurry6-source/study-hubs/.cache/boards-sources/<src>.txt`. Search the source around each quote
  and read enough context to judge: the surrounding paragraph, study population/limitations, any exception nearby.
- CHECK each assigned record for:
  1. Does `claim` stay strictly inside what the cited passages actually state (no overclaiming, no unquoted textbook extras,
     no flipped numbers/directions/species)?
  2. Are numbers, prevalences, percentages, populations, or anatomical caveats accurately represented in `claim` and
     `conditions`, and is `stem_names` set whenever numbers differ across named studies/guidelines?
  3. Is `status` (`verified` vs `partial`) accurate?
  4. Do any `cites` quotes omit a crucial qualifier immediately adjacent in the cached source text?
  5. Do `claim` and `conditions` avoid copying 8+ consecutive words from any attached quote?
- WRITE ONLY your assigned verdicts JSON file (`verdicts-1.json` or `verdicts-2.json`) in
  `/home/antigravity/smcmurry6-source/study-hubs/docs/boards/verify/anat-facts/`. Do NOT edit `anat.json` or any other file.
