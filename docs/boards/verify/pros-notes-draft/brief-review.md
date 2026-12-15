# Brief: fresh review of the `pros` notes against their fact records

You did not write these notes. Read `src/boards/units/pros/notes.core.html` and `notes.deep.html` (section by section:
`sed -n '/<section id="pros-planning"/,/<\/section>/p' <file>`) and, for each section, the records it cites (get them by id
from `src/boards/facts/pros.json`, `oper.json`, `perio.json`, `endo.json` with node -e; never read a facts file whole).
Also read `docs/boards/verify/pros-notes-draft/brief-notes.md` (the rules the writers followed).

Flag: a sentence that says more than (or contradicts) the record its ref span points to; a number that differs; a
`partial` record used beyond its conditions; a `stem_names` source left unnamed; a key point with no ref span; a copied run
of 8+ words from a claim or quote; Core and Deep disagreeing; a review table answer that is wrong; markup problems (section
ids, data-rt unique, footer ids matching the refs). Note especially records changed after the notes were drafted:
PDX-16, PDX-17, LAB-3, LAB-4, OCC-19, TPR-8, TPR-9, FXP-5, FXP-6, FXP-9, FXP-12, IMR-11, ALY-3, CDN-19, CDN-20, CDN-21,
IMP-9, IMP-10, IMP-11, IMP-17, IMP-19.

WRITE only your folder: `review.md` (one line per problem: section, level, severity high/medium/low, the problem, the fix
you made) and corrected copies `notes.core.html` and `notes.deep.html` with every fix applied (change only what you flag;
keep markup). Final reply: problem counts by severity, and the high ones in one line each.
