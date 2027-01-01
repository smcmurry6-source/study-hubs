# Review: oper notes (notes.core.html, notes.deep.html) against their cited records

Severity: H = students would learn something wrong or keyed against a record's condition; M = overstates or misattributes a record; L = copying, missing source name, small precision issue.
Each sentence is quoted verbatim (ref spans removed).

## oper-caries (4)

1. L. core. Sentence: `"Caries" names both the process and the lesion, and drilling a lesion out does not treat the disease.`
   Problem: CAR-1's condition says surgical removal *alone* does not treat the disease. Without "alone", the sentence reads as if restoring does nothing.
   Fix: `"Caries" names both the process and the lesion, and a restoration on its own leaves the disease process untreated.`
2. M. deep. Sentence: `Hence the ADA's and AAPD's focus on frequency; the AAPD also advises no added sugar before age 2 and under 5% of energy from sugar.`
   Problem: CAR-7's condition says "key 'both'" (amount and frequency). Saying the focus is on frequency puts frequency first.
   Fix: `Hence the ADA and AAPD count frequent between-meal sugar as high risk, though total amount matters too; the AAPD also advises no added sugar before age 2 and under 5% of energy from sugar.`
3. L. deep (8-word copy from CAR-6). Sentence: `Saliva buffers, dilutes and clears, supplies calcium and phosphate, forms the pellicle and carries fluoride; brushing raises salivary fluoride 100- to 1,000-fold for 1-2 hours.`
   Fix: `...carries fluoride; after brushing, salivary fluoride climbs a hundred- to a thousandfold and is back to baseline within 1-2 hours.`
4. L. deep (8-word copy from CAR-11; it also drops "AAPD notes"). Sentence: `Only the Cariogram and CAMBRA have been validated in trials.`
   Fix: `The AAPD notes that just two tools, CAMBRA and the Cariogram, have been validated in clinical trials and outcome studies.`

## oper-detection (2)

5. L. deep (10-word copy from CDX-7). Sentence: `Fluorescence devices (Cochrane 2020) had a sensitivity of 0.70 at a fixed specificity of 0.78 for enamel caries, mostly from lab studies, and varied widely, with no real difference between red, blue and green light; DIAGNOdent is the best studied.`
   Fix: `For enamel caries, fluorescence devices (Cochrane 2020) reached a sensitivity of 0.70 with specificity held at 0.78, mostly in lab studies, with wide variation and no real difference between red, blue and green light; DIAGNOdent is the best studied.`
6. L. deep (12-word copy from CDX-5's condition; it is a code list, so this is borderline). Sentence: `Don't confuse it with the ADA topic page's 7-point list (0 sound, 1-2 initial, 3-4 moderate, 5-6 extensive): that list is ICDAS grouped, not the CCS table.`
   Fix: `Don't confuse it with the 7-point list on the ADA topic page, which simply groups ICDAS codes (0 sound; 1-2 initial; 3-4 moderate; 5-6 extensive) and is not the CCS table.`

## oper-prevention (5)

7. M. core. Sentence: `The ADA/AAPD (2016) recommend sealants on sound and noncavitated occlusal surfaces of molars in children (76% fewer occlusal lesions);`
   Problem: NRT-8 gives the 76% only for sound surfaces of permanent molars at 2-3 years, and the recommendation covers children and adolescents. Attached as written, the 76% also seems to cover noncavitated lesions and primary molars.
   Fix: `The ADA/AAPD (2016) recommend sealants on sound and noncavitated occlusal surfaces of primary and permanent molars in children and adolescents; on sound permanent molars they cut occlusal caries by 76% at 2-3 years;`
8. L. core. Sentence: `It advises against CPP-ACP paste when fluoride, sealants or resin infiltration are available.`
   Problem: NRT-6 is a conditional "suggests not". "Advises against" sounds strong.
   Fix: `It suggests, conditionally, not using CPP-ACP paste when other fluoride options, sealants or resin infiltration are available.`
9. L. deep (9-word copy from FLU-9). Sentence: `Very mild and mild forms are chalky, lacy white marks that few people notice; moderate covers over half the enamel with opaque white; severe, which is rare, is pitted and brittle.`
   Fix: `The two mildest grades are faint, lace-like chalky white areas that few people notice; ...`
10. L. deep (8-word copy from NRT-12). Sentence: `True silver allergy is rare but rules SDF out; UCSF treats significant desquamative gingivitis or mucositis as relative contraindications and lists stomatitis as a contraindication on its consent form.`
    Fix: `True silver allergy is rare but rules SDF out; UCSF calls for extra caution with marked desquamative gingivitis or mucositis (relative contraindications), and its consent form lists stomatitis as a contraindication.`
11. L. deep (stem_names). NRT-7 and FLU-19 name the ADA, but the paragraph never does. Sentence: `Converting: % fluoride = % NaF x 19/42, so 5% NaF varnish is 2.26% fluoride, and 1.1% NaF paste is 0.5% fluoride (5,000 ppm).`
    Fix: start the paragraph with "The ADA lists these products:" or add "(ADA figures)" after 5,000 ppm.

## oper-restore (3)

12. M. deep (RST-7 is partial on this exact point). Sentence: `In deep lesions the end point is soft dentin, which the ADA definition allows.`
    Problem: the condition says the deep-lesion soft-dentin end point is the unsupported part. Rests on the BDJ guide's "two endpoints" plus the ADA definition. Stated as settled fact, it also drops the record's "stepwise removal is an option in permanent teeth".
    Fix: `For deep lesions the BDJ guide gives soft dentin as the end point, with stepwise removal an option in permanent teeth; the ADA's definition of selective removal (to soft or firm dentin) permits it.`
13. L. core. Sentence: `Removing every bit of affected dentin is now seen as overtreatment that invites pulp exposure.`
    Problem: RST-8 ties the exposure risk to deep cavities.
    Fix: `Removing every bit of affected dentin is now seen as overtreatment, and in deep cavities it raises the risk of pulp exposure.`
14. L. deep (9-word copy from RST-6's condition). Sentence: `FDA's own 2020 list also names pregnancy and nursing, which the ADA quote omits.`
    Fix: `FDA's own 2020 list adds pregnant and nursing women, a group missing from the ADA's quotation.`

## oper-prep (0)

No problems found.

## oper-isolation (3)

15. M. core. Sentence: `Neither trial measured airway protection or visibility.`
    Problem: the Cochrane review is not a trial (it pooled six), and the cited ISO-2 does not carry the point. ISO-1's condition does, and only for the Cochrane review. ISO-5 is silent on it.
    Fix: `The Cochrane review did not measure the dam's other benefits, such as airway protection and visibility.` Cite ISO-1.
16. M. deep. Sentence: `Neither study measured the dam's other jobs (airway protection, visibility).`
    Problem: the same as 15. It cites ISO-2, which does not say this, and ISO-5 does not report it.
    Fix: `The Cochrane review did not measure the dam's other jobs (airway protection, visibility).` Cite ISO-1.
17. L. deep (8-word copy from ISO-1). Sentence: `Cochrane's 2021 review (Miao and colleagues) pooled six trials, 1,342 participants, all at high risk of bias, comparing a dam with cotton rolls or Isolite.`
    Fix: `Cochrane's 2021 review (Miao and colleagues) pooled six trials with 1,342 participants, every one judged at high risk of bias, comparing a dam with cotton rolls or Isolite.`

## oper-amalgam (3)

18. M. core. Sentence: `The FDA (2020) encourages non-amalgam materials, when appropriate, for pregnant, planning or nursing women, children under 6, neurological disease, impaired kidneys and metal allergy, and advises against removing intact fillings.`
    Problem: per AMG-8, FDA names "children, especially those younger than 6", not only under 6. For metal allergy FDA goes further: such patients should not get amalgam at all, which is more than "encourages alternatives".
    Fix: `The FDA (2020) encourages non-amalgam materials, when appropriate, for pregnant, planning or nursing women, children (especially under 6), and people with neurological disease or impaired kidneys; people allergic to amalgam's metals should not get it; intact, decay-free fillings should not be removed.`
19. L. deep (11-word copy from AMG-10). Sentence: `The kidney, central nervous system and developing fetus are particularly vulnerable to mercury, although the ADA says studies don't link amalgam to kidney or nervous system effects.`
    Fix: `Mercury harms the kidneys, the brain and nerves, and the fetus most readily, although the ADA says studies don't link amalgam to kidney or nervous system effects.`
20. L. deep (stem_names: WA-7 names the EPA). Sentence: `Never flush waste amalgam, and avoid line cleaners outside pH 6-8.`
    Fix: `The EPA rule bans flushing waste amalgam and cleaning amalgam-carrying lines with a cleaner below pH 6 or above 8.`

## oper-composite (2)

21. L. core (stem_names: CMP-11 names the ADA). Sentence: `Wear blue-blocking eye protection.`
    Fix: `The ADA advises blue-filtering eye protection during light curing.`
22. L. deep. Sentence: `Selective enamel etching raised 13-year retention from 86% to 93%.`
    Problem: per ADH-8 and ADH-13, this is one NCCL trial of a two-step 10-MDP self-etch adhesive. As written it reads as a general effect.
    Fix: `In one 13-year NCCL trial of a two-step 10-MDP self-etch adhesive, selective enamel etching raised retention from 86% to 93%.`

## oper-glass-ionomer (1)

23. L. deep (8-word copy from GIC-1). Sentence: `These cations crosslink the polyacid chains into a salt matrix around the unreacted glass core.`
    Fix: `These cations tie the polyacid chains together into a salt matrix, leaving the unreacted glass core as filler.`

## oper-indirect (3)

24. H. deep (misleading). Sentence: `Resin-matrix ceramics have a modulus near dentin and absorb shock, and one review suggests them over implants and in heavy-load areas.`
    Problem: IND-7 says "for crowns on implants". "Over implants" can be read as "instead of implants".
    Fix: `Resin-matrix ceramics have a modulus near dentin and absorb shock, and one review suggests them for crowns on implants and for areas of heavy chewing force.`
25. M. core. Sentence: `Type III gold wears opposing enamel least; rough, unpolished ceramic wears it most.`
    Problem: IND-6 says ceramics wear enamel more than alloys and unpolished ceramic is "particularly harmful". Its condition says the ranking among ceramics varies, so "most" is not supported.
    Fix: `Type III gold wears opposing enamel least; ceramics wear it more than alloys, and ground or unpolished ceramic is especially harmful.`
26. L. deep (uncited and goes past IND-9). Sentence: `Pitfall: silane on untreated zirconia is the classic wrong answer.`
    Fix: `Pitfall: the HF-and-silane route that works for glass ceramics gives no durable bond on zirconia.` Cite IND-9.

## oper-materials (1)

27. L. deep (number). Sentence: `Gold alloy conducts heat about 100 times better than zirconia, which is why bases went under amalgam while composite, an insulator, needed none.`
    Problem: MAT-5 gives about 200 W/mK for gold against under 2 for zirconia, so more than 100 times, not "about 100".
    Fix: `In one review gold alloy conducts heat more than 100 times better than zirconia (about 200 vs under 2 W/mK), which is why...`

## oper-esthetics (4)

28. H. core (table "Whitening numbers to know"). Row: `Delay before bonding composite | 1-3 weeks`
    Problem: EST-6's condition says the 1-3 weeks is sourced only for the access restoration after nonvital bleaching: "for vital bleaching key only 'delay bonding', never a number". This general row keys it for every bonding after bleaching.
    Fix: `Access restoration after nonvital (walking) bleaching | 1-3 weeks`. The prose sentence above it is already correct.
29. M. deep. Sentence: `Pitfall: the barrier is what keeps peroxide from leaking out along the root filling toward the cervical root surface; skipping it, or using strong peroxide with heat, is the setup the resorption warning describes.`
    Problem: EST-8 gives neither the barrier's purpose nor any link between skipping it and resorption. Its condition says the bleaching-resorption link is unclear (Kahler).
    Fix: `Pitfall: know the barrier (glass ionomer, or 2 mm of Cavit or IRM, 1 mm coronal to the CEJ) and that 30-35% hydrogen peroxide, with or without heat, carries a higher risk of external cervical resorption, which is rare and whose cause is still unclear.`
30. L. core (stem_names: EST-3 and EST-4 name the ADA; concentrations differ by product and country). Sentence: `Vital options: in-office (fastest, gingiva protected), dentist-made custom trays (10-38% carbamide) and over-the-counter products.`
    Fix: `The ADA describes three vital options: in-office (fastest, gingiva protected), dentist-made custom trays (typically 10-38% carbamide) and over-the-counter products.`
31. L. deep (the same stem_names point). Sentence: `Three routes: in-office with concentrated gel after the gingiva is isolated (light optional, power bleaching up to 30 minutes); custom trays from the dentist, 10-38% carbamide for 2-4 hours or overnight; and lower-strength OTC strips, gels and toothpastes.`
    Fix: begin with `The ADA describes three routes:` and write `typically 10-38% carbamide`.

## Counts
caries 4, detection 2, prevention 5, restore 3, prep 0, isolation 3, amalgam 3, composite 2, glass-ionomer 1, indirect 3, materials 1, esthetics 4. Total 31 (2 H, 9 M, 20 L).

No number in the notes contradicts a record, apart from item 27's "about 100x". I checked the worked arithmetic: the Cochrane 2x2 tables (47/53/792/108; 86/14/693/207; 155 positives), C-factor 5/1, the radiant-exposure examples, the 10 kg PTD and 10% CP to 3.3% HP. All are correct.
