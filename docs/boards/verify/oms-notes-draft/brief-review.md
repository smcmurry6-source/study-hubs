# Brief: fresh review of the `oms` notes against their fact records

You did not write these notes. Read `src/boards/units/oms/notes.core.html` and `notes.deep.html` (section by section:
`sed -n '/<section id="oms-preop"/,/<\/section>/p' <file>`), and the `<aside class="hy">` at the top of Core, and, for each
section, the records it cites (get them by id with node -e from `src/boards/facts/oms.json`, `medcx.json`, `pharm.json`,
`pros.json`, `endo.json`, `anes.json`; never read a facts file whole). Also read
`docs/boards/verify/oms-notes-draft/brief-notes.md` (the rules the writers followed).

Flag: a sentence that says more than (or contradicts) the record its ref span points to; a number that differs; a
`partial` record used beyond its conditions; a `convention` record given as the reason for a rule; a `stem_names` source
left unnamed; a key point with no ref span; a copied run of 8+ words from a claim or quote; Core and Deep disagreeing; a
review table answer that is wrong; markup problems (section ids, data-rt unique, footer ids matching the refs). Note
especially the records corrected after the notes were drafted (each has a "2026-12-16" `errata` line): TMX-3, TMX-7,
TMX-12, DSO-5, OAC-5, NVI-2, NVI-6, ODI-10, ODI-11, ODI-15, BX-1, BX-2, BX-11, PPS-11, PPS-12, MFX-2, MFX-3, MFX-11,
MFX-15, MFX-16 (and the conditions of TMX-4, DSO-4, OAC-3).

WRITE only your folder: `review.md` (one line per problem: section, level, severity high/medium/low, the problem, the fix
you made) and corrected copies `notes.core.html` and `notes.deep.html` with every fix applied (change only what you flag;
keep markup). Final reply: problem counts by severity, and the high ones in one line each.
