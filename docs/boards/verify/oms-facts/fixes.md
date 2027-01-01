# OMS facts: fixes from the fresh checker (2026-12-16)

Verdicts: `verdicts-1.json`, `verdicts-2.json`. 20 "fix" verdicts applied, 3 optional conditions qualifiers taken, 3
quote-only optionals left. Every change was read against the cached source first. Check:
`node tools/boards/check-quotes.mjs --offline --fact <all oms ids>`: 458 cites, 452 exact, 6 ordered, 0 MISSING
(the ordered ones are dso-scoping-2022 quotes whose PDF text has line numbers inside the sentences; read in context).

- TMX-3: conditions no longer claim a 2015 NICE review (not in the source); dated 27 March 2000 with the 2024 copyright line noted; 1.3 quote extended through "tumour resection."; errata.
- TMX-4 (pass, optional taken): conditions add NICE's "remains unclear" on pericoronitis severity/recurrence, with its quote.
- TMX-7: Madurai (Tamil Nadu) series of 458 radiographs out of 1000 OPGs, not Delhi-NCR teeth; "vertical" corrected to "horizontal" for the series that differ, with the Tantanapornkul quote; mesioangular-then-vertical and 458-radiographs quotes added; stem_names "Madurai series (2020)"; errata.
- TMX-12: horizontally impacted teeth along the canal "may be unsuitable", not excluded; migration toward the superior border; second operation 2% and 6% in two series; conditions: not an absolute contraindication; errata.
- DSO-4 (pass, optional taken): conditions add that gel vs rinse is low-certainty (RR 0.74, 2 trials) and the rinse timing; RR quote added.
- DSO-5: claim rewritten as the verdict asked (Ghosh 2022's judgment, NNT 13 from Taberner-Vallverdú, intra-alveolar chlorhexidine and two fatal reactions); quotes replaced with full clauses; stem_names ["Ghosh 2022"]; errata. Deviation: the suggested quote ending "as a result of hypersensitivity" doesn't match (the PDF fuses a reference number onto "hypersensitivity60"), so it stops at "fatal adverse reactions" and the same Discussion's "exposing patients to serious risk of anaphylaxis" was added.
- OAC-3 (pass, optional taken): conditions note Oliva's ambiguous ">3–5 mm, in the presence of an infection" and the 24-48 h (Oliva) vs 24 h (Khandelwal) timing. No new quote.
- OAC-5: limited to after surgical closure of an OAC or fistula (the source's postoperative management); strenuous-activity quote added; conditions say it isn't quoted for an OAC left to heal; errata.
- NVI-2: conditions: Petroni 2021 included 11 studies, not 69; quote added; errata.
- NVI-6: "mapping the affected area" dropped; "(overfill)" now an example; conditions replace the early-repair-of-transection sentence with "neurotmesis requires surgical repair; no timing given" and the 8-12 weeks exploration line, quoted; errata.
- ODI-10: no longer says the airway is "usually" secured by bronchoscopy or video laryngoscopy; multiple organ failure added; Taibah quote extended (loc corrected to Discussion); errata.
- ODI-11: RCS half reworded as reasons for urgent referral to a hospital specialist, with severe sepsis and spreading cellulitis; quotes for the lead-in, severe sepsis, spreading cellulitis, dehydration and an uncooperative patient; errata.
- ODI-15: 21% is necrotizing fasciitis overall; odontogenic NF 9.8% added; conditions say not to key 21% for cervical NF; quotes for early debridement, the cellulitis resemblance and 9.8%; section number corrected 1.6 to 1.7; errata.
- BX-1: unquoted list of adjunct types moved to conditions ("don't key"); cytology exception marked conditional, low-quality evidence, quote extended; errata.
- BX-2: claim keeps "among adults with mucosal abnormalities" and the clinician-patient agreement, quoted; conditions drop the salivary date, "scalpel or punch" and the certainty level (not stated in the abstract); errata.
- BX-11: 1.8.3 is non-dental clinicians referring to a dentist; the dentist's own 1.8.4 step added with its quote; errata.
- PPS-11: bundle-bone/buccal-wall statement attributed to Feng 2023 citing other studies, not Tan; "thin" dropped; still partial; errata.
- PPS-12: subgroup benefit qualified "particularly for midbuccal and midlingual height", quote extended, conditions warn not to key width; errata. Optional Cochrane cite not added: `cochrane-arp-2021` is not in sources.json, so the conditions now say that statement is not cited in this record.
- MFX-2: early sign is tachypnea or inability to speak; agitation suggests hypercarbia (quoted); bucket-handle quote added; errata.
- MFX-3: Panesar CT-of-head-and-C-spine cite added for the second sentence. Claim unchanged, so no errata.
- MFX-11: intraoperative-prophylaxis finding attributed to one study (Gaal et al.), quote extended; still partial; errata.
- MFX-15: coronal-CT sentence and cite moved to MFX-16; "thin floor" dropped; superior-gaze quote kept (the verdict's other option), its loc and the conditions saying it comes from a delayed fibrosis/adhesion case (the suggested replacement is the white-eye-blowout description, which belongs to MFX-16); entrapment absolute-indication quote added; errata.
- MFX-16: ischemia/permanent-diplopia clause dropped from the claim (conditions: not quoted); "traction" gloss replaced by the source's definition and most common cause; quotes for the quiet eye/superior gaze and surgical emergency added; absolute-indication quote extended through "vagal symptoms"; coronal-CT cite moved in; errata.
- PXB-6, ODI-14, MFX-1 (pass, optional): not changed. The suggestions add quotes only, not a qualifier to conditions.
