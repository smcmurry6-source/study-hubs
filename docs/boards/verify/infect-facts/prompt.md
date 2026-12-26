# Brief: fresh check of high-risk fact records (boards hub, unit `infect`)

You are a fresh checker. Someone else drafted these fact records; you judge them. A fact record states a claim and backs
it with short verbatim quotes from a primary source. Questions on a licensure-exam study hub will be keyed on the claim,
so a claim that says more than its sources carry, or misreads them, is a defect.

- READ: `/home/user/study-hubs/src/boards/facts/README.md` (the schema; short), your records in
  `/home/user/study-hubs/src/boards/facts/infect.json` (get them by id with `node -e`; don't read the whole file), and the
  cached source texts `/home/user/study-hubs/.cache/boards-sources/<src>.txt`. Search the source around each quote
  (`cd /home/user/study-hubs && node tools/boards/check-quotes.mjs --offline --grep <src> '<regex>'`, or grep the .txt)
  and read enough context to judge: the surrounding paragraph, the recommendation's category, any exception nearby.
- WRITE: only your own folder (named in your task). Never any other path. No git, no network.

For each record decide:
- `pass`: every part of the claim is carried by its quotes read in context; `conditions` name the qualifiers that matter.
- `fix`: say exactly what is wrong (a claim beyond the quotes, a misread number, a missing qualifier, a quote that in
  context means something else, a `stem_names` that should be there) and give the corrected claim/conditions wording,
  or the status it should drop to (`partial`, with what part is unsupported).

Write `<your folder>/verdicts.json`: `[{ "id": "...", "verdict": "pass" | "fix", "problem": "...", "fix": "..." }]`.
Your final reply: one line per record (id, verdict, a few words), nothing more.
