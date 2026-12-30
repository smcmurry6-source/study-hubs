# Real images: one license record each

`BUILD_SPEC.md` 4.8 (2026-12-05), built in T-22 (2026-12-19). An item that asks for a diagnostic image to be read uses a
real one (IDG p. 20): a radiograph, a clinical photo or a photomicrograph. Diagrams stay code-drawn (`src/boards/figures/`).

- **The file** is `hubs/boards/img/<id>.webp`; **its record** is `src/boards/images/<id>.json`. `node tools/build-boards.js`
  refuses a file without a record, a record without its file, and a file whose `sha256`, `width` or `height` changed
  without its record. The fields and why each is checked are at the top of `tools/boards/images.cjs`.
- **Licenses:** CC0 1.0, CC BY or CC BY-SA (versions 1.0 to 4.0, 2.5 included), with the canonical creativecommons.org URL. Nothing non-commercial,
  no-derivatives, "free to read", publisher-only or unlicensed. Read the license on the source itself (for a PMC article,
  the `<license>` element of its JATS XML from E-utilities' `efetch.fcgi?db=pmc&id=<n>&rettype=xml`), never from a search
  result. **Never an AI-made radiograph or photo** (`docs/boards/DECISIONS.md`).
- **Saved and missing:** `src/boards/image-inventory.json` says which decision each image is for, its limits, and what was turned down
  (`node tools/boards/image-inventory.mjs`). Check its `rejected` list before you search. `node tools/boards/find-images.mjs` searches PMC's figure captions by license.
- **Sources:** PMC open-access articles under CC BY (most case reports in open journals), Wikimedia Commons, NLM Open-i
  (a search over PMC's figures: still check the article's own license).
- **Clean it:** crop to one panel; take off panel letters, tooth numbers and any text that names the diagnosis (keep R/L
  markers, IDG p. 26); long edge at most 1,000 px (the build allows 1,200), WebP at about quality 80, at most 160 KB; no
  face, name, date or hospital mark. Say every change in `changes`.
- **Nothing published gives the key away:** the id is a number (`img-<unit>-0001`, also the file name a student can see),
  `label` is the kind of image ("Periapical radiograph"), `alt` says what is visible without the diagnosis, and the build
  fails an item whose key appears in its image's label, alt or credit. `shows` (what it is) and `title` (the source's
  title, which often names the diagnosis) are never published under a question.
- **Using one:** an item's `img: "img-opath-0001"`, a case's `stim: ["img-rad-0001"]`. The build then writes
  `content/figures.js` and `figures.css` (the engine's figures interface) and wants `figures: true` in
  `hubs/boards/index.html`. Placing an image inside the notes isn't built yet.
- **Credits:** under each image, the credit line with the license linked and a "Credits" link to the About page's
  `#image-credits` list, which carries the full attribution (title, author, source, license, changes). T-15 writes that
  list from these records before the launch.
