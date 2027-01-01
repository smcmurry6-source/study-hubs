# Boards hub: what each session did

Moved out of `NEXT.md` unchanged on 2026-12-09, to keep the handoff short (Sam, 2026-12-09: "Make those changes"). A
session adds its entry at the top. Grep it; don't read it whole.

### 2027-01-01 · Image questions

The [image audit](bank/reports/image-audit.md) fixed a filter that missed 71 questions with shared patient images.
All ten flagged questions now pass the text-only review. Eighteen items changed across four units, with 24 revised
image descriptions. The merged bank has 2,540 items. No student data or live site changed.

### 2027-01-01 · The last gaps filled, the phone week dropped, a database backup

Sam: "Im not doing phone week. Go ahead and do the 45 questions. Can we use google drive for the backup?" Forty-five questions went in, one for each plain decision the topic map had none for: 2,540 in all. No key was wrong and **no person has read them** ([report](bank/reports/launch-gaps.md)).
DP-21 closed without the phone week. The backup is built and a full restore passes on made-up rows; `migration_v113.sql` is applied, and it starts when Sam turns it on ([how](../../vault/how-to/back-up-the-database.md)).

### 2026-12-31 · The bank recounted and handed off (QB-26)

2,495 questions, 132 cases, "about 2,500" to students. **No person has read them.** Forty-seven had been reworded after their last reader saw them, so they were read again, with 83 whose explanations had gained a claim. No key was wrong.
Twenty-five questions were fixed, one of them for safety (bent-neck X-rays). Physiology got its last two questions. `tools/boards/review-trail.mjs` now shows whether each question was read as published. [Report](bank/reports/QB-26.md).

### 2026-12-31 · The hub is called the INBDE Hub

Sam asked for the name. It changed everywhere students read it: the hub, the dashboard's card, the About page, the trophies, Timmy's collections and the game. The address and everyone's saved progress are the same.

### 2026-12-31 · The whole bank tested (QB-25)

3,000 practice exams drawn from recorded seeds: every size, time and split was right. **Practice exams repeated patients far too soon:** after heavy practice, about 36 of the 52 in a Full were
also in the one before. Now none are, and new cases always come first. Four smaller bugs were fixed too: a question retired during a timed section still counted, Today's set couldn't finish once one of its
questions was retired, and handing in a section gave its score away twice. No question changed. A new student gets two Fulls or five Minis with all new cases. Both tests are in CI. [Report](bank/reports/QB-25.md).

### 2026-12-31 · Crown Harbor's card on Home moves

Sam asked for the card to be "way cooler and animated", going seamlessly between the arenas and the practice. It's one unbroken shot now: the practice at night, down in the lantern lift, through three
arenas and the tunnels between them, and back up, with the next three on the next round. Then Sam asked for "a super cool animation for when you click to open crown harbor". The first one, a lift up through the clouds, "makes no sense", so it was redone: the ferry comes in over the page, Timmy jumps aboard from the card, night falls, and that boat is the loading screen.

### 2026-12-31 · The hub is redesigned

Sam asked for a full redesign, since this hub is used for years. Home shows every unit with its picture and a bar for its sections, Crown Harbor has its own tab, notes are read a section at a time, and
the bank opens on what to practice. How it's built: [the hub note](../../vault/hubs/boards.md). T-15's art (emblem, masthead, medals, tint) and Home's non-affiliation line came with it. The first version drew Home as a harbor town; Sam took the harbor look out of the regular hub, and the expected exam date out everywhere, before it merged.

### 2026-12-31 · Professionalism complete (QB-13-07)

[One new question](bank/reports/QB-13.md#qb-13-07) asks how logging procedures changes which visits enter a chart audit. The independent check and audit both passed without revisions. Prof has 143 standalones and 21 case questions. The bank has 2,493 questions. The Codex chain is finished.

### 2026-12-31 · Perio, pediatrics and ortho (QB-18-02), the endo chain's last batch

Ten new questions, 2,492 in all. Perio: a brush or floss for open spaces, a grade from old records, an HIV test for a stressed student with dead papillae, and which finding makes stage III. Pediatrics: a mouthguard over new braces, a baby incisor pushed in, and a double row at 6. Ortho: jaw muscle pain after home care, a canine drifting to the palate, and deep pockets that come back during braces.

No key was wrong and none was dropped. The check found one to fix, and the audit found three that could be guessed. All of them passed the last read after their rewrites. Every unit in QB-18 has reached its goal, so **QB-18 is done and the endo chain stops**. 3 helpers. [Report](bank/reports/QB-18.md#qb-18-02).

### 2026-12-31 · Professionalism (QB-13-06)

[Five standalones](bank/reports/QB-13.md#qb-13-06) bring professionalism to 142 plus 21 questions in cases. Four of the five are in Practice and Profession. The final read found multiple defensible answers in 0268. That ID is retired and QB-13 remains one short. All 28 new excerpts matched. The bank has 2,482 questions. The Codex chain stops here.

### 2026-12-31 · Oral surgery (QB-18-01)

Eleven new oral surgery questions, 2,477 in all: gum over a wisdom tooth that has room, a molar with spread roots that won't move, a socket that bleeds from the bone, a healthy wisdom tooth under a planned denture, an implant on alendronate, a jaw broken on both sides that blocks the airway, a transplant patient's swelling with no fever, which piece of broken root may stay, a lost acrylic denture that a chest radiograph can't show, an extraction order that names two teeth, and a biopsy report that never came.

No key was wrong and none was dropped. The check found one to fix, and the audit found four that could be guessed. All of them passed the last read after their rewrites. Oral surgery is at 66 of 65 standalones. 4 helpers. Next in this chain is QB-18-02, perio. [Report](bank/reports/QB-18.md#qb-18-01).

### 2026-12-31 · Operative and prevention, fourth and last batch (QB-17-04)

Eight new operative questions, 2,466 in all: whose reason for replacing sound amalgams is unethical, palatal wear in a teen who came with her mother, when to remove a hopeless lower first molar, a crumbling new molar in a 6-year-old, crowns in a teen with amelogenesis imperfecta, severe wear that doesn't bother the patient, what a chlorhexidine rinse does for decay, and gum-line notches beside wear facets.

No key was wrong and none was dropped. The check found two to fix, and the audit found three that could be guessed. Operative is at 126 of 125 standalones, so **QB-17 is done**. 3 helpers. Next in this chain is QB-18-01, oral surgery. [Report](bank/reports/QB-17.md#qb-17-04).

### 2026-12-31 · The last four cases that need their picture (QB-24-05)

Two new questions, 2,458 in all. Three published patients got a radiograph that one of their questions needs: cement left at an implant, an ear piercing on a panoramic image, and a periapical image where the beam missed a corner. The fourth asks whether a surgeon can keep the lower border of a jaw with a large tumor. Seven more were made clearer or harder to guess.
No published answer was wrong. All 25 cases and all 50 standalones we wanted now need their image, so **QB-24 is done**. 10 helpers. The gpath chain's row is finished, except two physiology questions. [Report](bank/reports/QB-24.md#qb-24-05).

### 2026-12-31 · Operative and prevention, third batch (QB-17-03)

Eleven new operative questions, 2,456 in all: gauze near a laser, helping someone with dementia brush, fluoride when a drug eases a dry mouth, which gum after lunch, laser smoke, following up a tooth whitened from the inside, a child who ate toothpaste, when trimming gum is enough, a sugar-free sports drink, mild fluorosis in a teen, and what to ask a parent who declines fluoride.

No key was wrong and none was dropped. The check found one to fix, and the audit found six that could be guessed. All six passed the last read after their rewrites. 4 helpers. Next in this chain is QB-17-04. [Report](bank/reports/QB-17.md#qb-17-03).

### 2026-12-31 · Pictures for three more patients, and the standalone goal (QB-24-04)

One new question, 2,445 in all. Three published cases got a radiograph that one of their questions needs: a broken jaw, an area under healthy lower front teeth and an extra front tooth. The new question asks how far a white patch extends in its photo and which biopsy fits. A question about a child's jaw cyst now has to be read from its radiograph. Eleven more were made clearer or harder to guess.
No published answer was wrong. 21 of the 25 cases we want now need their image, and all 50 standalones. 11 helpers. Next in this chain is QB-24-05, the last four cases. [Report](bank/reports/QB-24.md#qb-24-04).

### 2026-12-31 · Operative and prevention, second batch (QB-17-02)

Eleven new operative questions, 2,444 in all: another laser's goggles, why a hydroxyapatite toothpaste can't say "anticavity", what an erbium laser can't do, a curing light at half its output, what to write instead of "watch", a tooth still gray after whitening, a dark area where soft dentin was left on purpose, blood on etched dentin, a white spot after a polish, what points to decay beside an old amalgam, and FDA's amalgam advice with weak kidneys.

No key was wrong. The check found three to fix and the audit five that could be guessed, mostly because the stem did the reasoning. One was dropped after the last read, because its rewrite let in a second answer. 4 helpers. Next in this chain is QB-17-03. [Report](bank/reports/QB-17.md#qb-17-02).

### 2026-12-31 · The last linked case: teeth that would hold a bridge (QB-23-C)

Four new prosthodontics questions about one patient, 2,433 in all: which end tooth of a loose bridge has less bone on the radiograph, why one partial denture fits her better than a leaflet's 90% for bridges, a deep pocket to treat before the final impressions, and cleaning tools and visits for stiff hands.

No key was wrong. The check and the audit each found three to fix, mostly questions that common sense could answer. **All eight linked cases are in.** 17 of the 25 cases we want now need their image, and 49 of 50 standalones. 8 helpers. Next in this chain is QB-24-04. [Report](bank/reports/QB-23.md#qb-23-c).

### 2026-12-31 · Professionalism, fifth batch (QB-13-05)

Ten new Practice and Profession questions bring the bank to 2,429. They cover disaster recovery, arm position, clinician reactions, error disclosure, transfer help, informed refusal, causation, teledentistry, identification of a decedent and reporting controlled substance theft. [Review and handoff](bank/reports/QB-13.md). Six standalones remain for QB-13-06.

### 2026-12-31 · Operative and prevention, first batch (QB-17-01)

Twelve new operative questions, 2,419 in all: a scratched neighbor tooth, where to look while curing, amalgam or composite, all-day mints with a dry mouth, morning sickness and brushing, a cracked cusp without a full crown, charcoal toothpaste, silent reflux, added sugar on a label, who can't use a milk-protein paste, a filling for a HEMA allergy, and a weaker or stronger whitening gel.

No key was wrong and none was dropped. The check found three to fix, and the audit found the same three easy to guess after their fixes. All twelve passed the last read. 4 helpers. Next in this chain is QB-17-02. [Report](bank/reports/QB-17.md#qb-17-01).

### 2026-12-31 · Pictures for two more patients, and the loose ends (QB-24-03)

No new questions, 2,407 as before. Two published cases got a picture that one of their questions needs: bleeding implants under a bridge, and a biopsy of a lump on the palate. A question about a loose molar now has to be read from its radiograph. Twelve more were made clearer or harder to guess, including the pilot's small notes and three places where the words and the image didn't match.
No published answer was wrong. 16 of the 25 cases we want now need their image, and 49 of 50 standalones. 8 helpers. Next in this chain is case C, now that pros is free, then QB-24-04. [Report](bank/reports/QB-24.md#qb-24-03).

### 2026-12-31 · Professionalism, fourth batch (QB-13-04)

Ten new questions bring professionalism to 127 standalones and 21 questions in cases. The HIPAA notes now explain what accompanies a disputed chart entry in a referral. The [report](bank/reports/QB-13.md) covers the audit, checks and next 16 standalones.

### 2026-12-31 · Prosthodontics, sixth and last batch (QB-16-06)

Twelve new prosthodontics questions, 2,397 in all: an implant in soft bone, a bridge on a tooth and an implant, dentures that come loose only in chewing, a cracked and porous denture base, magnets for weak hands, denture visits with Parkinson disease, a crown that fits its die and not the tooth, a nickel allergy and an implant, a sugary antifungal with Sjogren disease, a drug that makes the tongue dart, a clasp with no room for an I-bar, and whether a sinus graft and an implant can share a day.
No key was wrong and none was dropped. The check found five that could be guessed, and the audit two to fix. All twelve passed the last read. 4 helpers. **QB-16 is done:** 74 added, 146 of 145. Next in this chain is QB-17-01, operative and prevention. [Report](bank/reports/QB-16.md#qb-16-06).

### 2026-12-31 · Microbiology and immunity (QB-11-01)

Sixteen new questions on microbiology and immunity, 2,385 in all: why the flu shot is yearly, a tetanus booster after a dirty wound, live vaccines in pregnancy and beside a patient on chemotherapy, the shingles vaccine with weak immunity, immune globulin with vaccine, a child who may have measles, whose law decides if a dentist may vaccinate, tetanus that has already started, who can treat someone with shingles, two on antibiotic resistance, why some drugs fail or can't cure, and how to sample a deep abscess. Microbiology and immunity is done at 82 of 82.
No key was wrong. The check found two to fix and the audit eight that could be guessed, and all were rewritten. One draft was dropped after the last read, because a second answer could be argued. 7 helpers. The pharm chain is finished. [Report](bank/reports/QB-11.md).

### 2026-12-31 · Pictures for three patients we already had (QB-24-02)

No new questions, 2,369 as before. Three published cases got a picture that one of their questions needs: a crossbite, Class II teeth and a floor of mouth cancer. A question about a molar caught on its neighbor got its bitewing, which helps but isn't needed. Six other questions in those cases were reworded. Two more were tried and put back as they were.
No published answer was wrong. 14 of the 25 cases we want now need their image, and 48 of 50 standalones. 15 helpers. Next in this chain is case C, once pros is free, otherwise QB-24-03. [Report](bank/reports/QB-24.md#qb-24-02).

### 2026-12-31 · Image questions that gave themselves away (QB-24-01)

No new questions, 2,369 as before. Ten image questions could be answered from their words alone. Six now need the image: thrush, geographic tongue, a cheek fibroma, a jaw cyst, a lip mucocele and the dark band on a panoramic image. One more is harder to guess but still doesn't need its photo, one went back to its published wording and two stay text questions. Five others in the same cases were fixed after the audit.
No key was wrong. 48 of the 50 standalones we want now need their image, and 11 of 25 cases. 9 helpers. Next in this chain is case C, once pros is free, otherwise QB-24-02. [Report](bank/reports/QB-24.md).

### 2026-12-31 · Linked case H (QB-23-H)

Four new questions about one patient, 2,369 in all: a 34-year-old whose last dentist was watching two spots of early decay. They ask which spot the new bitewing can answer and which needs a retake, what decay in the outer third of dentin calls for, why a trial of open cavities doesn't settle the choice for an unbroken spot, and when bitewings are due once a drying medicine and lemon drops raise her risk.
No key was wrong. The check found one question that gave another away and one wrong choice that could be defended, and the audit found one that caution alone could answer. All were fixed. 7 helpers. Next in this chain is case C, once pros is free, then QB-24. [Report](bank/reports/QB-23.md#qb-23-h).

### 2026-12-31 · Infection control (QB-14-01)

Nine new questions on infection control, 2,365 in all: recapping between two injections, a power cut during a sterilizer cycle, pouches wet from a leak, the only sterilizer broken, proof of measles immunity, three needlesticks where the worker's hepatitis B record is incomplete, and one instrument needed while the wrapped cycle is down. Infection control is done at 56 of 55.
No key was wrong and none was dropped. The check found one to fix and the audit two that could be guessed. 4 helpers. Next in the pharm chain is QB-11-01, its last brief. [Report](bank/reports/QB-14.md).

### 2026-12-31 · Linked case G (QB-23-G)

Four new questions about one patient, 2,356 in all: a 26-year-old with a lower wisdom tooth lying on its side. They ask what the radiograph can and can't say about the nerve, whether to scan a tooth she is keeping, which wisdom tooth a dentist who refers surgical extractions should take out, and what to do about a lip that is still numb at 12 weeks.
No key was wrong. The audit found one question that its own wording answered and one explanation that left out the referral at 4 to 6 weeks. Both were fixed. 10 helpers. Next in this chain are cases C and H, once the endo chain is done in pros or oper, then QB-24. [Report](bank/reports/QB-23.md#qb-23-g).

### 2026-12-31 · Complex patients, second batch (QB-12-02)

Sixteen new questions on medically complex patients, 2,352 in all: tongue swelling from an ACE inhibitor and the drugs that would bring it back, hereditary angioedema before an extraction, faintness lying back in late pregnancy, possible and latent tuberculosis, a sore throat on methimazole, triazolam with an untreated thyroid, a dangerous blood pressure after a spinal cord injury, acute chest syndrome, angina that has changed, epinephrine with a controlled thyroid, overbreathing, high readings at one visit, a teen with Down syndrome who keeps tripping, and thyroid tests off methimazole. Complex patients is done at 109 of 108.
No key was wrong and none was dropped. The check found three to fix and the audit six, all of which could be guessed, and all were rewritten. Seven older facts whose quotes no longer matched were repaired. 8 helpers. Next in the pharm chain is QB-14-01. [Report](bank/reports/QB-12.md#qb-12-02).

### 2026-12-31 · Linked case F (QB-23-F)

Four new questions about one patient, 2,336 in all: a 7-year-old with two gaps beside her front teeth. They ask which gap needs more than waiting, from the radiograph, what to tell her grandmother about a missing lower premolar, which prevention plan fits her risk, and what to do three years later when the baby molar over that gap is sinking.
No key was wrong. The check found one wrong choice that was too close to a real option, and the audit found two questions that could be answered without the material. All were fixed. 8 helpers. Next in this chain is case G. [Report](bank/reports/QB-23.md#qb-23-f).

### 2026-12-31 · Complex patients, first batch (QB-12-01)

Fourteen new questions on medically complex patients, 2,332 in all: adrenal crisis, thyroid storm, a very high blood pressure with blurred vision, weight gain in heart failure, a sleep test with an oral appliance in, an opioid on CPAP, what to do first before radiation and before chemotherapy, chewing aspirin, herpes at the white cell low point, HIV with a low CD4 count, jaw pain from the heart, giant cell arteritis and a broken tooth in irradiated bone. Complex patients is at 93 of 108.
No key was wrong and none was dropped. The check found five to fix and the audit six, mostly questions that could be guessed, and all were rewritten. `check-items.mjs` now runs on a unit whose question sits in another unit's case. 8 helpers. Next in the pharm chain is QB-12-02. [Report](bank/reports/QB-12.md#qb-12-01).

### 2026-12-31 · Linked case E (QB-23-E)

Four new questions about one patient, 2,318 in all: a smoker with a red and white patch on his tongue. They ask how to describe it from the photo, what to do when the surgeon can't see him for seven weeks, where and how to take the sample, and when his name can come off the referral list.
No key was wrong. The check found one choice that could be read as a second right answer, and the audit found two questions that common sense could answer. All three were fixed. 7 helpers. Next in this chain is case F. [Report](bank/reports/QB-23.md#qb-23-e).

### 2026-12-31 · Prosthodontics, fifth batch (QB-16-05)

Twelve new prosthodontics questions, 2,314 in all: when to consider referring a patient whose sound dentures keep failing, an implant screw that keeps loosening, a partial that fits its cast but not the mouth, what "140% higher risk" means, a try-in for milled dentures, antibiotics for an implant, a numb lip after an implant, judging how long crowns last, denture stomatitis that keeps coming back, eight teeth that never formed, pemphigoid under a denture, and a root-filled tooth for a clasp.
No key was wrong and none was dropped. The check found two to fix and the audit five. The last read passed eleven and noted that `0277` asks for a number from a very small report. Fact `EN-72` was repaired. 4 helpers. Next in this chain is QB-16-06. [Report](bank/reports/QB-16.md#qb-16-05).

### 2026-12-31 · Linked case D (QB-23-D)

Four new questions about one patient, 2,302 in all: a 38-year-old with diabetes who has lost half the bone on one side of a molar. They ask for the worst surface and its grade from the radiograph, what light smoking and a good HbA1c do to that grade, what comes first for an 8 mm pocket, and which pocket still needs treatment.
No key was wrong. The audit found two that gave their answers away and one explanation that disagreed with itself, and all three were fixed. Fact `MG-5`, whose quotes no longer matched their source, was repaired. 6 helpers. Next in this chain is case E. [Report](bank/reports/QB-23.md#qb-23-d).

### 2026-12-31 · Prosthodontics, fourth batch (QB-16-04)

Twelve new prosthodontics questions, 2,298 in all: when a bridge beats an implant, checking a full-arch implant scan, clenching after sertraline, a denture that drops after a drying drug, implants with Sjogren disease, a partial denture after periodontitis, a short soft palate after cleft repair, dentures at age 5 with ectodermal dysplasia, fast-wearing molars in dentinogenesis imperfecta, a firm fold under a denture edge, crowns remade for a flaw no one else sees, and a study that counts implants instead of patients.
No key was wrong and none was dropped. The check found three to fix. The audit found six: five could be guessed, and one had a second answer that could be defended. All twelve passed the last read. 4 helpers. Next in this chain is QB-16-05. [Report](bank/reports/QB-16.md#qb-16-04).

### 2026-12-31 · Research (QB-22)

Nine new research questions, 2,286 in all: AND and OR in a search, a disease that changed its name in 2014, a blank smoking box, a bar chart that starts at 29, a running total that always climbs, four trials that disagree, trials that were never reported, the worst scorers who improve anyway, and the fee at a community health center.
No key was wrong and none was dropped. The check passed all nine, and the audit found four to fix, three of them because the wording gave the answer away or two choices overlapped. 3 helpers. Next in this chain is QB-23, case D. [Report](bank/reports/QB-22.md).

### 2026-12-31 · Prosthodontics, third batch (QB-16-03)

Thirteen new prosthodontics questions, 2,277 in all: crown lengthening that would open a molar's roots, the jaw position to record with no teeth, dentures that are too tall, short molar walls, an upper denture that drops and gags, a denture lost in a nursing home, new dentures with dementia, two missing front teeth and room for one implant, a plate placed during jaw surgery, an implant card, sertraline and implants, a low tuberosity, and a crown under a new partial denture.
No key was wrong. A fourteenth, on when a bridge beats an implant, was dropped because its last read could defend a different answer. The check and the audit found six that could be guessed or misread, and all were rewritten. 4 helpers. Next in this chain is QB-16-04. [Report](bank/reports/QB-16.md#qb-16-03).

### 2026-12-31 · Physiology (QB-21-03)

Sixteen new physiology questions, 2,264 in all, which leaves physiology at 54 of 56: cramping hands before an injection, a saturation that hides carbon dioxide, severe anemia at 99%, carbon monoxide by a heater, ketoacidosis breathing, a blood gas in COPD, low potassium with worn teeth, aches after a dive, 90% on a mountain, a diver's crown, how long an oxygen cylinder lasts, yogurt against juice, pellagra, B12 after bowel surgery, lost lamina dura on dialysis and who gains from chewing gum.
The last read found a second answer in the nitrous gauge question and a shaky one in the plaque pH graph, so both were dropped. The audit also caught an unsafe "call for help only if" line, which was fixed. 6 helpers. Next in this chain is QB-22, research. [Report](bank/reports/QB-21.md#qb-21-03).

### 2026-12-31 · Anesthesia, last batch (QB-09-02)

Fourteen new anesthesia and sedation questions, 2,248 in all: when a sedative pill has peaked, a daily cannabis user, a reflex jerk to pain, a missed vessel, blue lips after benzocaine, a racing heart called an allergy, the team for deep sedation, a strong compounded gel, going home after flumazenil, nitrous oxide flows, lipid emulsion, sulfa and sulfite, side-effect reports and an eye that won't close. Anesthesia is at its goal of 80, so QB-09 is done.
No key was wrong and none was dropped. The check found six to fix and the audit five that could be guessed, and all were rewritten. 4 helpers. Next in the pharm chain is QB-12-01. [Report](bank/reports/QB-09.md#qb-09-02).

### 2026-12-31 · Prosthodontics, second batch (QB-16-02)

Twelve new prosthodontics questions, 2,234 in all: "no pork" and a collagen membrane, a missing front tooth at 15, an implant crown that ended up short, stomatitis that came back, brushing roots under a denture, a first lower denture at five weeks, worn teeth with normal rest space, sore mouth corners and a short bite, bleach on a metal frame, a crown that matches under only one light, a margin the laboratory can't read, and final crowns four weeks after crown lengthening.
No key was wrong. A thirteenth, on whether the crown or the partial denture comes first, was dropped because its sources didn't state the order. The check and the audit found four that could be guessed or argued, and all were fixed. 3 helpers. Next in this chain is QB-16-03. [Report](bank/reports/QB-16.md#qb-16-02).

### 2026-12-31 · Anesthesia, first batch (QB-09-01)

Twelve new anesthesia and sedation questions, 2,222 in all: a snorer who wants a strong pill, how many cartridges are left at 45 kg, panic at the chair and mask, a chart that says only "two cartridges", no ride home, a dose for the car, "just pull it, doc" after the pill, snoring at 88%, nitrous oxide near the assistant, flumazenil with nightly clonazepam, a flat carbon dioxide tracing, and whom to sedate.
No key was wrong. The check and the audit found five that could be guessed, argued or misread, and all were rewritten. One of them, on when to give a second sedative tablet, was dropped because its time was too early for some patients. 4 helpers. Next in the pharm chain is QB-09-02. [Report](bank/reports/QB-09.md#qb-09-01).

### 2026-12-31 · Anatomy, second and last batch (QB-21-02)

Fifteen new anatomy questions, 2,210 in all, which finishes anatomy at 112 of 112 standalones: one pitted premolar, when a cleft gets its bone graft, what happened while the palate was closing, braces that Medicaid turned down, a cheek that swelled after a block, thrush in 22q11.2 deletion, a flat band on a grooved root, an implant after three empty years, when a lingual arch goes in, a crown in group function, the cusps that hold a crossbite, food that packs past tight floss, a newborn's tooth and a sore tongue, ear blisters with a weak face, and a droop after a mandibular block.
No key was wrong and none was dropped. The audit found four that could be guessed, and they were rewritten. 4 helpers. Next in this chain is QB-21-03, physiology. [Report](bank/reports/QB-21.md#qb-21-02).

### 2026-12-31 · Prosthodontics, first batch (QB-16-01)

Thirteen new prosthodontics questions, 2,195 in all: the yearly visit for someone with no teeth, sleeping in dentures and pneumonia, too little room for the ceramic, a deep margin that seeps, what a night splint can't do, cord with propranolol, a fold of gum under a denture, a "nickel-free" framework with nickel in it, a bridge before a wedding, a molar that dropped 4 mm, a gap too narrow for an implant, a surgical guide's average error, and a hole at the margin of a scan.
No key was wrong and none was dropped. The check and the audit found five that could be guessed or argued and one whose source didn't back its cement, and all were fixed. 4 helpers. Next in this chain is QB-16-02. [Report](bank/reports/QB-16.md#qb-16-01).

### 2026-12-31 · Pharmacology, seventh and last batch (QB-08-07)

Sixteen new pharmacology questions, 2,182 in all, which finishes pharmacology at 148 of the 149 planned: what a Class III recall means, thrush at 10 weeks pregnant, "ants on the wall" after a cold sore drug, a monitoring report that misses methadone, why a cancer drug causes a rash like acne, and when a normal phenytoin level isn't.
No key was wrong. The audit found four that could be guessed, and all were rewritten. A seventeenth, on what turned a tongue black, was dropped because a second choice could be argued. 4 helpers. Next in the pharm chain is QB-09-01, anesthesia. [Report](bank/reports/QB-08.md#qb-08-07).

### 2026-12-31 · Anatomy, first batch (QB-21-01)

Sixteen new anatomy questions, 2,166 in all: a sinking baby molar, a clicking jaw, a boy of 7 with no adult teeth, molars renumbered by an old extraction, what has formed by the first prenatal visit, a peg lateral, a node behind the chin, ears after a cleft repair, bleeding under the tongue during implant drilling, a lump that drains through the ear, braces after leukemia, a consent form that leaves out the tongue, a tongue-tie ad, a neck "cyst" at 52, a split uvula and grooves that date an illness.
No key was wrong and none was dropped. The audit found four that could be guessed, and they were rewritten. 5 helpers. Next in this chain is QB-21-02, the last 15 in anatomy. [Report](bank/reports/QB-21.md#qb-21-01).

### 2026-12-31 · Endodontics, eighth and last batch (QB-15-08)

Ten new endodontics questions, 2,150 in all, which takes endodontics to its goal of 151: a loosened tooth whose cold response comes back, braces on a root-filled tooth, a bulge growing inside a canal, a fungus ball around old filling material, what loupes add, a talon cusp ground down over months, bare bone from a dam clamp, a post removed too hot, air or allergy, and a 94% that belongs to another surgeon's method.
No key was wrong. An eleventh, on why a file broke, was dropped because a second answer could be defended. The audit found six to rewrite. 4 helpers. It also fixed a Crown Harbor bug that let a fifth question in a row come from one unit. Next in this chain is QB-16-01, prosthodontics. [Report](bank/reports/QB-15.md#qb-15-08).

### 2026-12-31 · General pathology, seventh and last batch (QB-10-07)

Thirteen new general pathology questions, 2,140 in all, which finishes general pathology at 129: hepatitis B results before rituximab, iron deficiency in an older man, a sister's chance of carrying cystic fibrosis, Turner syndrome, a vaccine that is unsafe for a baby without working immunity, two cystic fibrosis patients on one morning, syphilis before birth, and a kidney crisis in scleroderma.
No key was wrong and none was dropped. The audit found four that could be guessed, and they were rewritten. 5 helpers. Next in this chain is QB-21-01, anatomy. [Report](bank/reports/QB-10.md#qb-10-07).

### 2026-12-31 · Professionalism, third batch (QB-13-03)

Ten new standalones cover downtime recovery, communication, hand symptoms, limits of training, self-assessment, near misses, workspace design, marketing, emergency plans and remote care. Nine count toward Practice and Profession. The [report](bank/reports/QB-13.md) records the review and the next 26 standalones.

### 2026-12-31 · Endodontics, seventh batch (QB-15-07)

Thirteen new endodontics questions, 2,117 in all: hypochlorite pushed past a root tip, a lesion that keeps growing, teeth that ache as the plane lands, a post in the way, an incisor driven 8 mm into its socket, a gum boil between two suspects, a crack the scan can't show, what to teach coaches, and a 14% drop in odds.
No key was wrong and none was dropped. The check found one that could be guessed and the audit two, and all were rewritten. The last read passed all thirteen. 4 helpers. Next in this chain is QB-15-08, the last endodontics batch. [Report](bank/reports/QB-15.md#qb-15-07).

### 2026-12-31 · Pharmacology, sixth batch (QB-08-06)

Fourteen new pharmacology questions, 2,104 in all, which takes pharmacology to 132 of the 149 planned: which antibiotic repeats a cephalexin reaction, a sedative that gets along with Paxlovid, codeine while breastfeeding, serotonin syndrome after tramadol, what comes first in an overdose, and what "FDA cleared" really means.
No key was wrong and none was dropped. The audit found one that could be answered by elimination, and it was rewritten. The last read passed all four it saw. 4 helpers. Next in the pharm chain is QB-08-07. [Report](bank/reports/QB-08.md#qb-08-06).

### 2026-12-31 · General pathology, sixth batch (QB-10-06)

Twelve new general pathology questions, 2,090 in all: folic acid that hid a lack of B12, calcium tablets that blocked a thyroid pill, pneumonia in chronic leukemia, low factor XI, what gene therapy doesn't change for a daughter, a dog bite without a spleen, "lupus anticoagulant" that causes clots, and gelatin sponges in a red meat allergy.
No key was wrong. A thirteenth, on hepatitis B results before rituximab, was dropped because a second choice could be argued. 4 helpers. Next in this chain is QB-10-07, the last general pathology batch. [Report](bank/reports/QB-10.md#qb-10-06).

### 2026-12-31 · Endodontics, sixth batch (QB-15-06)

Twelve new endodontics questions, 2,078 in all: what an office may say about a laser, a tooth's length from a squashed image, root canals to beat a wedding date, a replanted tooth that fused and fell behind, a file that vanished, a lip still numb the next day, and burning that outlasts a healed root canal.
No key was wrong and none was dropped. The audit found six that could be guessed, and all were rewritten. The last read passed all twelve. 5 helpers. Next in this chain is QB-15-07. [Report](bank/reports/QB-15.md#qb-15-06).

### 2026-12-31 · Pharmacology, fifth batch (QB-08-05)

Fourteen new pharmacology questions, 2,066 in all, which takes pharmacology to 118 of the 149 planned: which reaction goes to MedWatch, "something strong, just in case" for a teenager, rifampin and birth control, thrush on methadone, one abscess with two histories and two different antibiotics, and an ad that says "stronger than ibuprofen".
No key was wrong and none was dropped. The audit found one to fix, a right answer that didn't fit its explanation, and the last read passed all six it saw. 4 helpers. Next in the pharm chain is QB-08-06. [Report](bank/reports/QB-08.md#qb-08-05).

### 2026-12-31 · General pathology, fifth batch (QB-10-05)

Thirteen new general pathology questions, 2,052 in all: a numb chin in a sickle cell crisis, shocks down the back in rheumatoid arthritis, a jaw that tires, a DNA result her brother needs to know, what "CLIA-waived" asks of an office, hemophilia factor that stopped working, and football after mono.
No key was wrong and none was dropped. The audit found four that could be guessed, and all were rewritten. The last read passed nine of ten and found one wrong line in an explanation, now fixed. 5 helpers. Next in this chain is QB-10-06. [Report](bank/reports/QB-10.md#qb-10-05).

### 2026-12-31 · Endodontics, fifth batch (QB-15-05)

Eleven new endodontics questions, 2,039 in all: a numb tooth that still aches, one deep pocket beside a dead pulp, front teeth knocked sideways, driven in and broken, a syringe mix-up with hypochlorite, a patient who stops halfway, and what new files can and can't promise.
No key was wrong. The audit found five that could be guessed and one that read like a different problem, and all were rewritten. A twelfth, on which change heals more teeth, was dropped because its setup left out a fact the answer needed. 4 helpers. Next in this chain is QB-15-06. [Report](bank/reports/QB-15.md#qb-15-05).

### 2026-12-31 · General pathology, fourth batch (QB-10-04)

Thirteen new general pathology questions, 2,028 in all: a brother who couldn't move after surgery, methylene blue and G6PD deficiency, a nickel rash that a prick test misses, a gene report on clopidogrel, a low-positive lupus test, and yellow skin from carrot juice.
No key was wrong and none was dropped. The audit found four that could be guessed, and all were rewritten. The last read passed all eleven it saw. 5 helpers. Next in this chain is QB-10-05. [Report](bank/reports/QB-10.md#qb-10-04).

### 2026-12-31 · Pharmacology, fourth batch (QB-08-04)

Thirteen new pharmacology questions, 2,015 in all, which takes pharmacology to 104 of the 149 planned: an antibiotic he couldn't afford to pick up, stomach upset charted as an allergy, HIV prevention tablets, St. John's wort before sedation, 10 g of acetaminophen in someone who feels well, and what a generic's 80% to 125% really limits.
No key was wrong. The audit found eight that could be guessed, and all were rewritten. A fourteenth, on reporting to MedWatch, was dropped because two of its wrong choices were true as written. 5 helpers. Next in the pharm chain is QB-08-05. [Report](bank/reports/QB-08.md#qb-08-04).

### 2026-12-31 · Endodontics, fourth batch (QB-15-04)

Twelve new endodontics questions, 2,002 in all: a fever after chemotherapy with a sore tooth, welts from household bleach, an antibiotic paste and a drug allergy, tooth pain on a plane, a crown that yellowed after a crash, a missed canal in a lower incisor, and two on numbers that mislead.
No key was wrong and none was dropped. The audit found three that could be guessed, and all were rewritten. 5 helpers. Next in this chain is QB-15-05. [Report](bank/reports/QB-15.md#qb-15-04).

### 2026-12-31 · General pathology, third batch (QB-10-03)

Thirteen new general pathology questions, 1,990 in all: a hemophilia carrier who can bleed, early HIV that an antibody test misses, a myasthenia flare after azithromycin, sickle cell trait against the disease, and two kidney numbers on one report.
No key was wrong. The audit found two that could be guessed, and both were rewritten. The last read passed all seven it saw. 5 helpers. Next in this chain is QB-10-04. [Report](bank/reports/QB-10.md#qb-10-03).

### 2026-12-30 · Pharmacology, third batch (QB-08-03)

Fourteen new pharmacology questions, 1,977 in all, which takes pharmacology to 91 of the 149 planned: what a number needed to treat means for one practice, ibuprofen for a dehydrated patient or after a heart attack, gabapentin with an opioid, epinephrine with propranolol, the epinephrine nasal spray, and how a drug level builds up.
No key was wrong. The audit found three to fix, and the last read passed all ten it saw. 6 helpers. Next in the pharm chain is QB-08-04. [Report](bank/reports/QB-08.md#qb-08-03).

### 2026-12-31 · Crown Harbor: the menu under the operatory

The places to go are framed pictures of themselves, with a question mark over one that isn't open yet; the choices for a night are a clipboard and a steel tray on the office's drawers, with pictures on the tabs; and the frames around them and around the end of a night are sharp on a phone. [The task](../../vault/tasks/2026-12-23-boards-game-deep-pocket.md).

### 2026-12-30 · Crown Harbor: Sam's playtest

Everything on Sam's two lists: going down from an operatory and the end of a night in the arena it was won in, a walk between stops in each region, a second tough germ in each, an ending film for each, a flooded pocket under the Red Complex, music that fades, and the bugs. What each was: [the task](../../vault/tasks/2026-12-23-boards-game-deep-pocket.md).

### 2026-12-30 · Endodontics, third batch (QB-15-03)

Eleven new endodontics questions, 1,963 in all: a canal that doesn't show, a deep pit in a child's new tooth, bleach in an eye, diabetes and healing, single-use files, and paying for the crown.
A twelfth, on a stubborn bacterium, was dropped because the last read found a second answer that could be defended. 4 helpers. Next in this chain is QB-15-04. [Report](bank/reports/QB-15.md#qb-15-03).

### 2026-12-30 · General pathology, second batch (QB-10-02)

Thirteen new general pathology questions, 1,952 in all: a blue tongue against blue fingers, a "fainter" who passed out while swimming, a crusted lip years after a transplant, a shared fingerstick pen, and topiramate in early pregnancy.
No key was wrong. The audit found four that could be guessed, and all were rewritten. The last read passed all nine it saw. 4 helpers. Next in this chain is QB-10-03. [Report](bank/reports/QB-10.md#qb-10-02).

### 2026-12-30 · Pharmacology, second batch (QB-08-02)

Fourteen new pharmacology questions and two repeats out, 1,939 in all with the batches merged before it, which takes pharmacology to 77 of the 149 planned: e-cigarettes, opioid use disorder, naloxone at home, leftover opioids, lithium with ibuprofen and what a trial or a supplement label can't tell you.
The audit found ten that could be guessed, and all were rewritten. The number scales are settled. 6 helpers. Next in the pharm chain is QB-08-03. [Report](bank/reports/QB-08.md#qb-08-02).

### 2026-12-30 · Endodontics, second batch (QB-15-02)

Twelve new endodontics questions, 1,927 in all: a patient who can't stand the dental dam, telling a patient about a broken file, a plan that pays only for extraction, a radiograph of a premolar that lost an extra cusp, and three on numbers.
The audit found four that could be guessed, and all were rewritten. The last read passed all twelve. 6 helpers. Next in this chain is QB-15-03. [Report](bank/reports/QB-15.md#qb-15-02).

### 2026-12-30 · General pathology, first batch (QB-10-01)

Thirteen new general pathology questions, 1,915 in all, on blood tests that mislead, inherited conditions and immune problems: from a normal creatinine in a frail patient to folic acid started at week 10.
No key was wrong. Two that the setup gave away were rewritten after the audit. 5 helpers. The first batch of the gpath chain; next is QB-10-02. [Report](bank/reports/QB-10.md).

### 2026-12-30 · Professionalism, second batch (QB-13-02)

Added 9 standalones, including 7 in Practice and Profession. [Decisions, review evidence and handoff](bank/reports/QB-13.md).

### 2026-12-30 · Crown Harbor: night pay back to what it was

The one-path map had raised what a night brings home by 11 to 13%, mostly because the peddler comes earlier and less is spent. The boss's prize is $40 instead of $100 on a night with a peddler, which puts it back (within 2% on usual nights).

### 2026-12-30 · Endodontics, first batch (QB-15-01)

Twelve new endodontics questions in words, 1,893 in all: conflicting pulp tests, a normal radiograph over a dead tooth, a patient on apixaban, one with a pacemaker, one with dementia, and two on reading studies.
The audit found three that could be guessed, and all were rewritten. 4 helpers. Next in this chain is QB-15-02. [Report](bank/reports/QB-15.md).

### 2026-12-30 · Pharmacology, first batch (QB-08-01)

Thirteen new pharmacology questions, 1,881 in all, which takes pharmacology to 65 of the 149 planned: pain relievers, quitting smoking, drugs to avoid in older adults, an old penicillin label and diarrhea after clindamycin.
None was dropped and no answer key was wrong. 6 helpers. Next in the pharm chain is QB-08-02. [Report](bank/reports/QB-08.md).

### 2026-12-30 · Linked case B (QB-23-B)

One new patient with four questions, 1,868 in all with QB-13-01: her own drug card and her pharmacy's list disagree on a blood thinner, and a photo of her gums points to a third drug she left off.
The audit and the last read found two places where one question contradicted or gave help to another, and both were fixed. 11 helpers. No next session was launched: the bank now runs in one chain per subject, and cases C to H wait at the end of the general pathology chain. [Report](bank/reports/QB-23.md).

### 2026-12-30 · Professionalism, first batch (QB-13-01)

Added nine standalones on records, safety, ergonomics, partner violence and access controls. Retired 0128 in favor of case question 0118
and revised the privacy notice dates in 0204. [Review and remaining work](bank/reports/QB-13.md).

### 2026-12-30 · Oral pathology, sixth batch (QB-20-06), and QB-20 is done

Twelve new oral pathology questions, 1,856 in all, which takes oral pathology to 166 of the 165 planned: two that need their photo (thick, yellow soles beside loose teeth, a black hairy tongue) and ten in words, from the blood result in myeloma to white cheeks since childhood.
A thirteenth was dropped because Crohn disease could be defended as a second answer. 16 helpers. Next is QB-23, case B. [Report](bank/reports/QB-20.md#qb-20-06).

### 2026-12-30 · Oral pathology, fifth batch (QB-20-05)

Eleven new oral pathology questions, 1,844 in all: four that need their image (a Stafne defect, a palate sore after an injection, cancer in lichen planus, a pregnancy gum lump) and seven in words, from a doughy lump under the tongue to weakness that isn't Bell palsy.
The audit found six that common sense or a word match could answer, and all were rewritten. A myeloma question was dropped at the last read. 9 helpers. [Report](bank/reports/QB-20.md#qb-20-05).

### 2026-12-30 · Oral pathology, fourth batch (QB-20-04)

Twelve new oral pathology questions, 1,833 in all: three that need their image (a lip vein, shingles on the palate, a bone cyst in a teenager) and nine in words, from reading a screening trial to a high INR after a thrush drug.
The audit found four that common sense could answer, and all were rewritten. 15 helpers. [Report](bank/reports/QB-20.md#qb-20-04).

### 2026-12-30 · Crown Harbor: loading screens, the supply bag, and Timmy's own face

Three asks from Sam. Opening the game is a night crossing to the harbor, with its name in lights. Every trip has a loading screen of its own (`trip.js`): the ground rises over your practice and Timmy rides a lantern lift
down past that region's own walls until the place itself comes up under him, and coming home runs the other way, from there up to your practice as it is. The supply bag bursts open and packs itself into a roll
(`ui/bag.js`). Timmy's face shows whenever he's the one talking. New limits: `load.js` 16 KB, `trip.js` 14 KB, `more.js` from 70 to 78 KB.

### 2026-12-30 · Oral pathology, third batch (QB-20-03)

Eleven new oral pathology questions, 1,821 in all: two that need their photo and nine in words, on what a finding means and what to do next, from red patches and repeat biopsies to weekly methotrexate taken daily.
The audit found five that common sense could answer, and all were rewritten. A jaw radiograph was dropped over one reviewer's honest doubt. 13 helpers. [Report](bank/reports/QB-20.md#qb-20-03).

### 2026-12-30 · Oral pathology, second batch (QB-20-02)

Eleven new oral pathology questions and three repeats retired, 1,810 in all: two that need their photo, two with a photo that helps, and seven in words, on inherited disease, drug reactions, transplant patients and possible cancer.
The audit found six that common sense could answer, and all six were rewritten. Oral pathology's leftover near-repeats are settled, and the hidden-image test now shows its readers the patient box. 11 helpers. [Report](bank/reports/QB-20.md#qb-20-02).

### 2026-12-30 · Oral pathology, first batch (QB-20-01)

Ten new oral pathology questions, 1,802 in all: three that need their photo, all new images, and seven in words, on inherited disease, immune disease and when to refer.
One answer that let a patient stop gluten too early was reworded before publishing. Second batch with fewer review rounds: 9 helpers. [Report](bank/reports/QB-20.md).

### 2026-12-30 · Radiology, last batch (QB-19-06)

Eight new radiology questions, 1,792 in all: four that need their image, all new images, and four in words. Radiology's bank work (QB-19) is done.
One draft was dropped because its image most likely didn't show what the question said. It was the trial of fewer review rounds: 8 helpers and one check round, against 21 or more and five or more. [Report](bank/reports/QB-19.md#qb-19-06).

### 2026-12-30 · Radiology, fifth batch (QB-19-05)

Ten new radiology questions, 1,784 in all: three that need their image, all new images, and seven in words. One older question's explanation was corrected.
No key was wrong. The checks now refuse an explanation that names a choice by its place, because the page shuffles them. [Report](bank/reports/QB-19.md#qb-19-05).

### 2026-12-30 · Crown Harbor: one path, on an animated map

The night's map has one way down instead of two or three at each stop. It draws itself, Timmy walks it, and the lamps come on behind him; whoever is ahead is standing there. A tough germ is on every path now, "Tangled roots" is a longer night,
and the cable car rides over the next stop. A night pays 10 to 14% more; how often it's won is about the same. Old saves carry on. `more.js`'s limit went from 66 to 70 KB.

### 2026-12-30 · Radiology, fourth batch (QB-19-04)

Ten new radiology questions, 1,774 in all: two that need their image, both new images, and eight in words. One image was swapped partway for a bigger, clearer one.
No key was wrong. Most audit findings were giveaways again, so REVIEW names three more to look for. It took 31 helpers, up from 22. [Report](bank/reports/QB-19.md#qb-19-04).

### 2026-12-30 · Radiology, third batch (QB-19-03)

Ten new radiology questions, 1,764 in all: two that need their image, both new images, and eight in words. A third image was dropped because its blind reader wasn't sure of it.
No key was wrong. All six audit findings were giveaways, so REVIEW now says to read the stem for them too. [Report](bank/reports/QB-19.md#qb-19-03).

### 2026-12-30 · Radiology, second batch (QB-19-02)

Nine new radiology questions, 1,754 in all: four that need their image and five in words. Two more image questions were dropped because fresh readers doubted the picture twice.
No key was wrong. REVIEW now says to give a scale instead of a size, and to write wrong choices that do the job badly instead of not at all. [Report](bank/reports/QB-19.md).

### 2026-12-30 · The pilot (QB-07)

14 new questions, 1,745 in all: ten radiology questions that need their image and one patient with four (`c-endo-0009`, a child who points to the wrong tooth).
Only 4 of the 13 first drafts passed the test without the image, so REVIEW now runs it first, checks at 300 px and gives checkers the image. One question was dropped over a
doubtful image. A batch took about 17% of a 5-hour window. [Report](bank/reports/QB-07.md).

### 2026-12-30 · The image inventory (QB-06)

With the image hidden, two readers answered 27 and 26 of our 27 image questions right, so only 4 count as reading an image. 18 new licensed images are saved
for new questions, 17 in radiology and one film for case A, each read blind first. `src/boards/image-inventory.json` holds them, the 44 slots still
missing, and what was turned down. No question changed. [Report](bank/reports/QB-06.md).

### 2026-12-30 · Near-repeats out, answer order settled

Sam: "Go with your recommendation on answer order. Near repeats can be removed". 17 near-repeats are retired, which leaves 1,731
published, and 22 questions whose choice order meant nothing now shuffle. Number scales still lean to B and C; writing briefs fix
those as they open each unit. [Report](bank/reports/near-repeats.md).

### 2026-12-30 · The audit's leftovers closed (QB-05)

61 questions reworded, 13 facts corrected and 461 tags changed on a second reader's word. No key was wrong. Two implant questions rejected diabetes
as a risk, and a 2022 meta-analysis disagrees, so both changed. `node tools/boards/guess-rate.mjs` shows how often guessing works in
each unit. The topic map lost one row it couldn't source (1,803). [Report](bank/reports/QB-05.md).

### 2026-12-30 · The topic map (QB-04)

`src/boards/topics.json` lists 1,804 decisions a general dentist makes, with every published question on one and 674 not tested yet.
`node tools/boards/topic-map.mjs --unit <unit>` prints what to write next. 31 of the planned additions moved out of general
pathology, mostly to complex patients; the 2,500 total didn't change. No question changed. [Report](bank/reports/QB-04.md).

### 2026-12-30 · The drafts finished (QB-03)

70 more questions are published, 1,748 in all, and no drafts are left. The 39 that waited for room are in, 31 of the 32 that hadn't
passed were fixed, and `b-anes-0149` was dropped. Four audits kept finding guessable questions, so the
[report](bank/reports/QB-03.md) suggests when to stop. The build is 1,484,431 of 2,200,000 bytes.

### 2026-12-29 · Room for the waiting questions (QB-02)

The build is 44,135 gzipped bytes smaller (1,451,540) with nothing missing: questions are published in the order of the notes, and
`facts.json` joins facts to sources with short keys. The 39 waiting questions fit. A [growth test](bank/reports/QB-02.md) says
2,500 takes about 1.9 to 2.0 MB. Sam raised the limit from 1.5 to 2.2 MB, and `core.json` now has its own, 80,000 bytes.

### 2026-12-29 · The bank plan revised

Sam asked for a review of the bank plan, then set its direction ([DECISIONS](DECISIONS.md)). Unit goals now follow Bootcamp's
proportions at 2,500 from the 1,717 questions that have passed. New: a [topic map](bank/TOPICS.md) from the exam's own content
document, a batch audit in [REVIEW](bank/REVIEW.md), images before text, a checkpoint at 2,000 (QB-28) and a work order.
No question changed.

### 2026-12-29 · The second questions checked and published (#776)

Sam: "yes, check the drafts after this PR", then "yes, rewrite the ten and fix the answer lengths too". 475 of the 547
drafted second questions are published (1,678 in the hub), 39 that passed wait for room under the size guard, 32 did
not pass and one was removed. Answer lengths no longer give the answer away. The [report](reviews/second-questions-2026-12-29.md)
has the lists and what is left for Sam.

### 2026-12-29 · Question bank inventory (QB-01)

Added a [read-only report and eight tests](bank/reports/QB-01.md). The checked build matches the planning
counts, including 493 questions across 124 cases. The 547 drafts remain with #776. QB-02 has the size measurements.

### 2026-12-29 · INBDE bank plan (QB-00)

Sam requested a plan any agent can pick up like Crown Harbor. [The briefs](bank/BUILD.md) start with a repeatable
count and a size check. The [baseline](bank/COVERAGE.md) separates 1,203 checked questions from the 547 drafts
under review in #776. With every draft included the build exceeded the gzip budget by 58,221 bytes.
Planning only. The bank, budget and launch conditions are unchanged.

### 2026-12-29 · The boat in the Canals is in the water

Sam: "In the canals scene, the boat is half clipped through the walk way." The quay was drawn in front of the boat's
floor, in the Canals' ending film and in the Raft fight, and a mooring pole cut through a rafter. While there's a boat,
the rest of the place is now drawn further back (`world/afloat.js`), so Timmy, the crew and the effects keep their depths.

Then: "look for other similar issues that need to be fixed." Looked at every region's visitors, quiet picture, boss and
ending, and the opening, finale, rides, camp and last night, on a laptop. Two more:
- Gumwood's Red Complex fight: the raft was buried in the bank. `world/gumwood.js` uses `afloat.js` too.
- Bridgeworks' quiet picture (the tea room): a cable car, its cable and a bollard passed in front. It has its own depth now.

The showcase video was cut before this: shoot its Canals and Red Complex shots again if it's shared again.

### 2026-12-29 · Audit of the published questions

Sam: "Audit all boards hub questions, answer options, and explanations for quality and correctness". All 1,203
published questions were read against their facts and 222 changed: wrong or outdated teaching points, second defensible
answers and choices guessable without the material. None was added, removed or renumbered. The changed questions went to
fresh checkers in five rounds. The [report](reviews/audit-2026-12-29.md) lists what was fixed and what is left for Sam
(ten questions still guessable, and the answer-length and answer-position patterns). The 547 unpublished drafts are next
([task](../../vault/tasks/done/2026-12-29-boards-check-drafts.md)).

### 2026-12-29 · Crown Harbor dialogue edition (DP-21b)

Sam asked for the dialogue boxes and the sounds of talking and actions. The [second cut](../../tools/pocket/showcase/README.md#dialogue-edition)
keeps the title, all eight regions and the ending. It uses the game’s film panels, original sound cues and new
nonverbal replies made with its creature voice model. Only the offline tools and shot list changed. The film stays private.

### 2026-12-28 · Crown Harbor title screen

The live camera tours the eight arenas behind the title. It loads the next arena halfway through each pan and crossfades once the first new frame renders. A gold-crowned molar sits above the title and the arena tour runs without a selector. New game and Continue go straight into play with sound enabled by default. The speaker remembers a mute. Buttons darken while held and rebound on activation. Gold sparks mark primary actions. Reduced motion keeps only the pressed color. Check the [title captures](verify/dp-21/README.md) during phone week.

**2026-12-28 · Opath second questions drafted (b-opath-0188 to b-opath-0244).** Drafted 57 text-only standalone second questions (no images) covering every singleton concept in `opath` (0 skipped), with `checked: null`: 3 at `cog` 1, 32 at `cog` 2, 22 at `cog` 3; 9 negatives (5 `except`, 4 `least`, 0 `not`; 15.8%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/opath-second-r1/`. Next free ID is `b-opath-0245`.

### 2026-12-29 · Crown Harbor showcase (DP-21b)

Sam asked to make the film now. [Shot list and tools](../../tools/pocket/showcase/README.md) for a private eight-minute cut
with all eight regions and the ending. The new title shot includes the crowned molar and first arena transition. Menus use fictional saves. The camera runs the game's scenes with its own clock.
The closing scene still draws the old name in the game. The video replaces that title in the edit. No player code,
recordings or movie files in this change. DP-21 still needs the phone week.

### 2026-12-28 · Deep Pocket follow-up

Added reviewed study notes to all 60 instruments, private arcade bonuses on ordinary nights, 60 room details and four seasonal scenes after Door. Boards Home links directly to the game. About and Ask Timmy cover play, privacy and credits. [Checks and hosting](verify/dp-21/README.md#boards-home-and-hosting-december-28). The schema snapshot for v110 and v111 is in PR #768. Keep v112 pending until main serves the art. Phone week and listening remain open.

**2026-12-28 · Deep Pocket performance.** Timed the full clinic in both graphics modes. Adjusted frame pacing, clipped sprite drawing and added a high-density fallback. [Profile and results](verify/dp-21/README.md#rendering-performance).

**2026-12-28 · Deep Pocket on short phones.** Rotated the Storm fight with four targets. Reserved room above questions and used the side panel from 480 pixels in landscape. Deferred canvas clearing until the next draw. Spaced background visitors on the street path. [Test steps](verify/dp-21/README.md#short-screen-stress-test).

**2026-12-27 · Deep Pocket motion and clipping.** Kept the zoom center steady, fixed rainy indoor visitors,
reserved both legs of room visits, and gave Simple graphics per-pixel clinic depth. Reframed large fights and
reused the scrolling hand on short phones. [Screenshots and checks](verify/dp-21/README.md#motion-and-clipping).
The real phone week remains open.

**2026-12-27 · Prof second questions drafted (b-prof-0176 to b-prof-0217).** Drafted 42 standalone second questions covering every singleton concept in `prof` (0 skipped), with `checked: null`: 2 at `cog` 1, 24 at `cog` 2, 16 at `cog` 3; 6 negatives (3 `except`, 2 `not`, 1 `least`; 14.3%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/prof-second-r1/`. Next free ID is `b-prof-0218`.

**2026-12-27 · Anat second questions drafted (b-anat-0162 to b-anat-0201).** Drafted 40 standalone second questions covering every singleton concept in `anat` (0 skipped), with `checked: null`: 3 at `cog` 1, 21 at `cog` 2, 16 at `cog` 3; 6 negatives (3 `except`, 2 `not`, 1 `least`; 15.0%). Lint (0 errors, 0 non-date warnings), build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/anat-second-r1/`. Next free ID is `b-anat-0202`.

**2026-12-24 · Gpath second questions drafted (b-gpath-0140 to b-gpath-0153).** Wrote 14 standalone draft items (`checked: null`) covering every single-question concept in `gpath` (0 skipped; cog 1/9/4, two `except` negatives). Lint, build, syntax and vault checks pass with zero errors; stage 4 checker batches are prepared in `docs/boards/verify/gpath-second-r1/`.

**2026-12-26 · Pharm second questions drafted (b-pharm-0181 to b-pharm-0187).** Drafted 7 standalone second questions covering every singleton concept in `pharm` (0 skipped), with `checked: null`: 0 at `cog` 1, 5 at `cog` 2, 2 at `cog` 3; 1 `except` (14.3%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/pharm-second-r1/` (2 batches: `B01`, `P01`). Next free ID is `b-pharm-0188`.

**2026-12-26 · Perio second questions drafted (b-perio-0187 to b-perio-0199).** Drafted 13 standalone second questions covering every singleton concept in `perio` (0 skipped), with `checked: null`: 2 at `cog` 1, 7 at `cog` 2, 4 at `cog` 3; 2 negatives (`except`, `not`; 15.4%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/perio-second-r1/`. Next free ID is `b-perio-0200`.

**2026-12-26 · Physio second questions drafted (b-physio-0138 to b-physio-0151).** Drafted 14 standalone second questions covering every singleton concept in `physio` (0 skipped), with `checked: null`: 1 at `cog` 1, 8 at `cog` 2, 5 at `cog` 3; 2 negatives (`except`, `not`; 14.3%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/physio-second-r1/`. Next free ID is `b-physio-0152`.

**2026-12-26 · Infect second questions drafted (b-infect-0137 to b-infect-0156).** Drafted 20 standalone second questions covering every singleton concept in `infect` (0 skipped), with `checked: null`: 2 at `cog` 1, 10 at `cog` 2, 8 at `cog` 3; 4 negatives (3 `except`, 1 `not`; 20.0%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/infect-second-r1/`. Next free ID is `b-infect-0157`.

**2026-12-26 · Endo second questions drafted (b-endo-0178 to b-endo-0200).** Drafted 23 standalone second questions covering every singleton concept in `endo` (0 skipped), with `checked: null`: 2 at `cog` 1, 10 at `cog` 2, 11 at `cog` 3; 3 negatives (2 `except`, 1 `not`; 13.0%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/endo-second-r1/`. Next free ID is `b-endo-0201`.

**2026-12-26 · Rad second questions drafted (b-rad-0167 to b-rad-0189).** Drafted 23 text-only standalone second questions (no images) covering every singleton concept in `rad` (0 skipped), with `checked: null`: 2 at `cog` 1, 11 at `cog` 2, 10 at `cog` 3; 4 negatives (3 `except`, 1 `not`; 17.4%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/rad-second-r1/`. Next free ID is `b-rad-0190`.

**2026-12-26 · Micro second questions drafted (b-micro-0165 to b-micro-0188).** Drafted 24 standalone second questions covering every singleton concept in `micro` (0 skipped), with `checked: null`: 0 at `cog` 1, 14 at `cog` 2, 10 at `cog` 3; 3 negatives (2 `except`, 1 `not`; 12.5%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/micro-second-r1/`. Next free ID is `b-micro-0189`.

**2026-12-26 · Peds second questions drafted (b-peds-0161 to b-peds-0190).** Drafted 30 standalone second questions covering every singleton concept in `peds` (0 skipped), with `checked: null`: 0 at `cog` 1, 16 at `cog` 2, 14 at `cog` 3; 5 negatives (2 `except`, 2 `not`, 1 `least`; 16.7%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/peds-second-r1/`. Next free ID is `b-peds-0191`.

**2026-12-26 · Pros second questions drafted (b-pros-0189 to b-pros-0218).** Drafted 30 standalone second questions covering every singleton concept in `pros` (0 skipped), with `checked: null`: 3 at `cog` 1, 15 at `cog` 2, 12 at `cog` 3; 5 negatives (2 `except`, 2 `not`, 1 `least`; 16.7%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/pros-second-r1/`. Next free ID is `b-pros-0219`.

**2026-12-26 · Anes second questions drafted (b-anes-0139 to b-anes-0170).** Drafted 32 standalone second questions covering every singleton concept in `anes` (0 skipped), with `checked: null`: 1 at `cog` 1, 18 at `cog` 2, 13 at `cog` 3; 5 negatives (2 `except`, 2 `not`, 1 `least`; 15.6%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/anes-second-r1/`. Next free ID is `b-anes-0171`.

**2026-12-27 · Oms second questions drafted (b-oms-0152 to b-oms-0183).** Drafted 32 standalone second questions covering every singleton concept in `oms` (0 skipped), with `checked: null`: 1 at `cog` 1, 18 at `cog` 2, 13 at `cog` 3; 5 negatives (2 `except`, 2 `not`, 1 `least`; 15.6%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/oms-second-r1/`. Next free ID is `b-oms-0184`.

**2026-12-27 · Oper second questions drafted (b-oper-0190 to b-oper-0227).** Drafted 38 standalone second questions covering every singleton concept in `oper` (0 skipped), with `checked: null`: 2 at `cog` 1, 21 at `cog` 2, 15 at `cog` 3; 6 negatives (3 `except`, 2 `not`, 1 `least`; 15.8%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/oper-second-r1/`. Next free ID is `b-oper-0228`.

**2026-12-27 · Medcx second questions drafted (b-medcx-0191 to b-medcx-0229).** Drafted 39 standalone second questions covering every singleton concept in `medcx` (0 skipped), with `checked: null`: 2 at `cog` 1, 23 at `cog` 2, 14 at `cog` 3; 6 negatives (3 `except`, 2 `not`, 1 `least`; 15.4%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/medcx-second-r1/`. Next free ID is `b-medcx-0230`.

**2026-12-27 · Pubh second questions drafted (b-pubh-0173 to b-pubh-0211).** Drafted 39 standalone second questions covering every singleton concept in `pubh` (0 skipped), with `checked: null`: 1 at `cog` 1, 23 at `cog` 2, 15 at `cog` 3; 6 negatives (3 `except`, 2 `not`, 1 `least`; 15.4%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/pubh-second-r1/`. Next free ID is `b-pubh-0212`.

**2026-12-27 · DP-21, preparing the phone week.** Added a Canvas fallback, keyboard Skip, an accessible game dialog,
a local save warning with retry and gesture-based startup for delayed sound. [Trial guide and screenshots](verify/dp-21/README.md).
The week and follow-up fixes remain open.

**2026-12-27 · DP-20, balance and feel.** Ran 20 careers over 200 nights apiece and measured staff and rooms separately.
Adjusted boss health by route at Depth 0. Fixed Rosa’s missing position in two endings, drew the chair tape and pails,
revised the dialogue and reduced the cost of wide practice views. A fresh checker reviewed the game’s dental lines
and rechecked the corrections. See the [results and listening list](verify/dp-20/README.md).

**2026-12-26 · DP-19b, Crown Harbor.** Redrew the 26 pieces against Railroad and Safari after Sam saw the first sheets.
Collections shows three groups and the server's progress. A paid night or case offers to equip new pieces. Study awards
use the gold card. Boards has 15 extra trophies and the main case has two. On a throwaway database, `xp.js` exercised
the cutoffs, folded answers, six exam sections at zero correct, ownership across devices, the one bonus and all 26 visits.
`rls.js` checked access. Leave v112 in `supabase/pending-migrations.txt` until the art is on main.

**2026-12-26 · Ortho second questions drafted (b-ortho-0150 to b-ortho-0179).** Drafted 30 standalone second questions covering every singleton concept in `ortho` (0 skipped), with `checked: null`: 2 at `cog` 1, 13 at `cog` 2, 15 at `cog` 3; 5 negatives (3 `except`, 2 `not`; 16.7%). Lint, build, syntax, vault and boards-plan checks passed; stage 4 not run, prompts written to `docs/boards/verify/ortho-second-r1/`. Next free ID is `b-ortho-0180`.

**2026-12-26 · DP-18, 18a and 18b: the ending written, and as far as the last night.** The script for the whole ending ([FINALE.md](game/FINALE.md)), reviewed by a fresh agent and twice by Gemini, and settled by Sam. Then films 1 and 2 with the two talks, and the last night: The Dust, eight small gray places, who helps, the camp, and film 3.
A night that can't be lost still needs something to get wrong: a wrong answer leaves the dust on your instruments, and it piles up. Next: Sam plays it, then DP-18c or DP-18e on Sam's go.

**2026-12-25 · DP-17b, The Night Fair sounds like itself, and the end of the road.** Two songs (a carousel waltz in A on a calliope, a music box and a fairground organ; the show at eight in C sharp minor, which gallops in a fight), each with its fight, its modes and the four beds it grows through. The calliope plays Timmy's five notes backward until the first night is won, and forward after.
Five germs' voices, a crowd that isn't there, shutters, a mirror breaking, a whip that's only toffee, a stall won and lost. After Pip's third night a film of 9 beats, 56 seconds: the big tent, five notes whistled the right way round, every light stopping, a mask, Sweet, the seat with the ribbon, and the board of wrappers read out with no gaps left. Next is DP-18, which waits for Sam.

**2026-12-25 · DP-16c, the cat is Mason.** Timmy names the cat in the opening, right after its "Mrow.": he walks over to the broken chair, says "Mason. You look like a Mason.", and the cat slowly shuts its eyes. Every line, card, job and note that called the cat Floss says Mason; the instrument, the brushing jokes and the crates' "not the cat" are as they were.
The film is still 75 seconds: the ferry and the "Mrow." gave up the time, and the desk's music still comes home on "Well. It's mine."

**2026-12-25 · DP-17, The Night Fair.** The eighth region and the last: a carnival with every light on and nobody there, whose music goes backward. Five germs (Toffee, which sticks two instruments together; the Ticket Taker and three curtains; First Tooth, which is only frightened; the Mirror Maze, which gives back a fifth of what you did; and the Ringmaster, in three acts, each a trick of a boss from before),
five people to meet, stalls that take one small bet a stop at the odds on the sign, Pip's three nights, and how the fair fills up as it heals. S. is Sweet, and it's said out loud. Gumwood moved into a script of its own to make room. Its songs, sounds and film are DP-17b.

**2026-12-25 · DP-16b, The Red Line sounds like itself.** Two songs (the night train in B flat minor, brushes that never stop, a bass that goes lub-dub and a harmonica two carriages along; the sleeping car in A flat, a tenor saxophone over a slow swing and a heartbeat), each with its fight, its modes and the four beds it grows through; six germs' voices, wheels over joints, the train braking, whistling and leaving on the dub.
After Nell's third night a film of 10 beats, 50 seconds: The Storm stopped in a siding, a bell rung for a stop that isn't on the map, a swept platform with nobody on it, music up the hill, the stop back on the map in crayon, and the board of wrappers with one gap left.

**2026-12-25 · DP-16, The Red Line.** The seventh region, and Act 3 begins: a night train through the bloodstream that never stops moving, with a station every third turn (Heart Central, Liver Junction, Kidney Falls) that gives you 1 more energy and makes each germ hit 1 harder. Five germs (Platelets; Mix-up; Highs and Lows; The Gauge, whose needle climbs when you hit too hard; and The Storm, a runaway engine with three cars),
five passengers, Nell's three nights, a stop scratched off the map that somebody keeps ringing for, and how the line heals. The last five color ramps are used. Its songs, sounds and film are DP-16b.

**2026-12-25 · DP-15b, Echo Caverns sounds like itself, and the end of Act 2.** Two songs (evensong in E flat minor for a choir, bowed metal and deep drums, where the back of the cave sings each phrase again; the late show in A minor, a walking bass and finger snaps at three in the morning), each with its fight, its modes and the four beds it grows through; five germs' voices, drips,
wings, and the room lighting up and going dark. After Quill's third night a film of 11 beats, 53 seconds: Old Wisdom asleep in four pieces, the dark that says good night first, A.L.'s last note, Quill on the air saying how it ends, Timmy shaking his head, and a board with a pin for every wrapper that shows the ones you've found.

**2026-12-25 · DP-15, Echo Caverns.** The sixth region: a dark cathedral of bone hung with x-ray films, where each right answer in a row lights more of the room and a wrong one puts it out. Five germs (Echo, whose move you can't see until you light it; Crack; Sinus Bats; Nerve; and Old Wisdom, who comes apart in four pieces),
five people to meet, Professor Quill's three nights, the last of A.L.'s notes, and how it heals. No new color ramp. Each region's film moved into the region's own script, which gave the second script 10 KB back. Its songs, sounds and film are DP-15b.

**2026-12-25 · DP-14b, Papilla Meadows sounds like itself, and how Fern's story ends.** Two songs (a stroll in E major on a flute, a recorder and a marimba, with frogs keeping time; a waltz in D flat on a panflute that a fight turns into a jig), each with its fight, its modes and the four beds it grows through; five germs' voices,
crickets, frogs and a hum a long way off, and sounds for a coat, a web, a sleeper and the mushroom. After Fern's third night a film of 11 beats, 52 seconds: Old Shaggy after his bath, the whole meadow humming five notes round an empty bench, Fern in the chair, and Fern in her glasshouse waving at an attic.

**2026-12-25 · DP-14, Papilla Meadows.** The fifth region: a pink meadow at night, mushroom houses, a big moon and a tall blue mushroom that hums five notes. Five germs (Candida, Fever, Lacework, the Crater, Old Shaggy), whose rules now show on them (a coat on or off, asleep or awake, webs up or cut), a mushroom that grows beside
Timmy and opens every third turn, five people to meet, Fern's three nights, and how it heals. No new color ramp: it shares older ones. Its songs, sounds and film are DP-14b.

**2026-12-25 · DP-13b, Bridgeworks sounds like itself, and how Gus's story ends.** Two songs (a march in C on a clarinet, a cornet and a banjo, over clockwork; a hymn in B minor for the night shift that a fight turns into a gallop), each with its fight, its modes and the four beds it grows through; five germs' voices, gulls, a rail and a
tug a long way off, a hammer until it's well, and a bell on the cable car. After Gus's third night a film of 12 beats, 55 seconds: the small germs hum Bruxa to sleep, a note by her pillow, Gus has slept, Rosa packs two bowls, and he winds a clock nobody has come back for in eleven years.

**2026-12-25 · DP-13, Bridgeworks.** The fourth region: a harbor town of gold crowns and iron at sunset, with braces for rails and cable cars overhead. Five germs (the Loose Screw, the Overbite, the Elastic, the Dentures and Bruxa, who grinds in her sleep), five people to meet, cable cars that swap two stops on the map and are ridden in
the world, Gus's three nights, and how it heals. A region's looks moved into its own script first, which gave the first script 5 KB back. Its songs, sounds and film are DP-13b.

**2026-12-24 · DP-12b, the Canals sound like themselves, and the end of Act 1.** Two songs (a tango on a bandoneon in C minor that Juno whistles in the middle of; a boat song in six that a fight turns into a tarantella), each with its fight, its modes and the four beds it grows through; five germs' voices,
water under a bridge, an oar, a bell a long way off, and sounds of their own for the side canal, for a hidden germ being found and for one getting up again. After Juno's third night a film of 13 beats: the five leave in one boat, Juno lies down, Timmy's headlamp finds the arrow and A.L., Rosa doesn't answer,
and somebody whistles five notes across the harbor. No region borrows Gumwood's music now.

**2026-12-24 · DP-11b, Enamel Heights sounds like itself, and how Dot's story ends.** Two songs of its own (glass, harp and a dulcimer in E minor; a music box and a tower bell in six), each with its fight, its modes and the four beds it grows through; five germs' voices, wind,
icicles, and a wheel that squeaks until the mine stops. After Dot's third night a film of ten beats: the five germs who never saw who was running it, the wheel stopping, a lamp hung very low, Dot's last visit, Rosa's drawer, and somebody's very small footprints. The film's own tests and
the music's now walk every region. The wheel over the mine turns in the game too: it only squeaked before.

**2026-12-24 · DP-10d, how Marlo's story ends.** Gumwood's third night closes with a film of 14 beats and 58 seconds in the game's own art, on the opening's player: the raft goes, Marlo's last visit, the old letter in Rosa's drawer, the lighthouse finding the raft. The browser
test found that the film's button for going on did nothing after a real win (the pay's sheet, hidden, had one with the same name), and that anyone who closed the game before a closing scene was stuck on Continue. `reel.js` records a film a picture at a time with its sound.
Next is Sam's week of play.

**2026-12-24 · DP-10c, Deep Pocket's music listens.** Sam heard the six songs there were ("Sounds good"); then a second for Gumwood, six more for the practice, ten radio tunes, and the parts that react: 44 songs and parts, 309 files. Every change lands on a bar, holds for four and waits
while a question is up, which `tools/ci/game-music.js` checks by listening to plain tones. Measuring with the real files found 71 MB of decoded sound against a limit of 60; it's 58 at the most now. Measuring the recording found the song that carries Timmy home swallowed by the sound of losing.
The almanac has a Radio page.

**2026-12-24 · DP-10b, how a new game of Deep Pocket begins.** A full-screen title, a film of 18 beats (graduation, a letter from a whole town, the ferry, the door, the headlamp), the wreck repaired with exactly $500, and a first day up to the first
night; stopped at any step it picks up there, and it can be watched again. Ten things to tap in the two first rooms. The browser test found that closing the game in the first night skipped the explanation of a day, that pictures were missing after a reload, and that
the Closed sign could be off a short screen while the camera moved. Gumwood's staged ending is its own brief now (DP-10d).

**2026-12-24 · DP-10a, what you look back on in Deep Pocket.** A notice board at the practice: three small jobs with no time limit, sixty milestones with keepsakes and twelve instruments, and an almanac with a page for how often "I'm sure" was right. Coming
back after a week starts with a gentle night. The browser test found that a double tap on Collect also swapped the job that had just gone up, and the new `game-goals.test.js` that a board the game couldn't read stopped it. The Library, Build and
the catalog moved to `more.js` to make room.

**2026-12-24 · DP-09b, the bones of Deep Pocket's story.** The whole story as a two-page outline (`docs/boards/game/OUTLINE.md`); a memory of what a player did, with 71 lines that bring it up later; The Harbor Molar, a
one-page paper for the waiting room; and Gumwood's first candy wrapper, the lantern nobody lights, eleven things to tap and a postcard. The new test (`game-story.test.js`) found a line that could never come up and a headline that could have been untrue.
What prints all this is a second script, `more.js`, since `pocket.js` is within 4 KB of its limit.

**2026-12-24 · DP-09a, the people of Deep Pocket's practice.** Six staff to hire, each at a desk by day and with one thing they do by night; eight regulars, up to three a day; Floss; keepsakes from the boss, the seasons and befriended
germs. What anyone says is checked against what has happened. The new test found desks and seats whose way in went through furniture. All six staff add 11 points to the win rate at 60% right. The code is within 4 KB of its 180.

**2026-12-24 · DP-09, Deep Pocket's decorations.** A catalog of 120 in ten sets: furniture of any size, rugs that go under it, things for the walls, wallpapers and floors. Its words and pictures are fetched on their own
(79 KB), so the code grew by 5 KB. The unit tests found two things by filling a finished practice: its walls had almost nowhere for the big wall pieces (they may hang over the room's own pictures now), and a save with everything
in it was over its limit (raised to what the server takes). The people are DP-09a.

**2026-12-24 · DP-08c, placing things in Deep Pocket's practice.** Rooms a third bigger each way (Sam: "a bit cramped"); letters, plants and drawings can be put anywhere, by hand or by key; rain, wind, birds and
crickets outside. `game-play.js --only place` moves things at four sizes. The build leaves comments out now, since the code had reached its 180 KB.

**2026-12-23 · DP-08b, Deep Pocket's rooms.** All fourteen rooms at three levels, lawn and wildflowers until each is bought, a short build when it is; what every room does by night and by day; the
Library, which is the hub's own notes; and the two starting rooms as a wreck in layers for the opening. The browser test's new part (`--only rooms`) found the lawn missing after a night: two sheets had a sprite
called `ground`. Placing things and the seasons' sounds are DP-08c in `game/BUILD.md`.

**2026-12-23 · DP-08 part 1, Deep Pocket's practice outdoors.** The game opens in the practice for everyone, on the real date and hour: four seasons that turn over their first week, the sun
where it would be, weather, clothes, a harbor to look at, and three things to do. `game-data.test.js` checks every day of four years against the site's seasons, and
`game-play.js --only home` looks around it. The rooms are part 2 (DP-08b in `game/BUILD.md`).

**2026-12-23 · DP-07, Deep Pocket by day.** The hub's 124 cases come in as patients: a face and a name made from the box, the box beside every question, no verdict until the
last, then Rounds, the pay and a thank-you for the wall. Two a day, more if wanted; referred ones are back after 3 days, the rest after 60. `game-bank.test.js`
plays 1,000 days too, and `game-play.js --only visits` a whole visit at four sizes.

**2026-12-23 · DP-05, Gumwood finished.** Trep, Fuso, Tanny, Old Calculus and The Red Complex drawn with every move, five people to meet, Marlo's three nights, the
village healing in three steps, and the map's picture. A picture sheet is two files now, about half the weight. The recipe for the other seven regions:
`game/ART_AND_SOUND.md`. New tool: `tools/pocket/look.js`.

**2026-12-23 · DP-04, Deep Pocket's night.** A whole night in the hub: the path, one to three germs a fight, instruments and charms to pick, camp, the
peddler, someone to meet, upgrades and the pay, taught one idea a night for ten nights, and picked up from any stop. A small picture for all 100
instruments and charms. The baker moved to `tools/pocket/bake/`. Tests: `game-data.test.js`, and `game-play.js` plays whole nights. `migration_v111.sql`
applied, after Sam's "Merge the migration".

**2026-12-23 · DP-03, Deep Pocket's saves and server.** A fight is kept after every action and picked up at the same moment; one save that two
devices can always put together; and `migration_v111.sql` (the save, the weekly challenge, the class boss, visits and gifts), tested on a copy and not
applied. Each game session now launches the next one (`game/BUILD.md`, "How a session runs").

**2026-12-23 · DP-02, Deep Pocket's rules.** A whole night, every instrument, charm and germ, and the simulator that balances them (`tools/pocket/`).
The hub's one fight runs on them. Results and the two targets not met: `game/RULES.md`, "Where they stand".

**2026-12-23 · DP-01, Deep Pocket moves in.** The prototype's fight and practice are `src/boards/pocket/`, in the hub on the whole bank;
Chairside came out. What it is and its checks: `vault/hubs/boards.md`. What the next game session needs: under DP-01 in `game/BUILD.md`.

**2026-12-23 · The full-length exam** (launch step 7). `widget/mock-exam.js` on the mock's page: 500 questions in the INBDE's six
105-minute sections (100/100/100 standalone, 60/70/70 in whole cases), at the published 36.2/42.0/21.8 component shares (a paper
comes out 181/210/109), no repeats, unseen questions first.

- **Mini and Micro** (Sam, the same day): 250 questions in four 79-minute sections and 125 in two, the same pace, 60/40 split and shares.
  Each size keeps its own place, and a new paper leaves the questions another unfinished exam is about to ask for last.
- **Choices:** a section is recorded and paid when it is handed in, not at the end (a server session lasts six hours), and its
  score is held on the page until the last section. XP and the hub's progress do move between sections. No time limit between
  sections or days; ending early scores what was handed in. The percentage carries a line saying it doesn't predict a pass.
- It went into `claude/boards-hub` with the engine part, not `main` first: `main` had nothing newer and the launch brings both.
- **Not matched:** the Foundation Knowledge shares (the bank's FK tags don't allow it) and one question per screen.
- Test: `node tools/ci/mock-exam.js` (in "Check hubs").

**2026-12-22 · T-21 Part B, Head and neck anatomy.** U1 is `taught` and complete at its 60, so all 19 units have their checked
questions. 42 standalone, 18 in five cases, levels 6/39/15, eight negatives, key positions 14/15/15/16. Gemini drafted the 60 and ran
rounds 1 and 2 (46 passed) and the round 3 fixes on 2026-12-17 (`antigravity/boards-t21-anat-b`); a Claude session took the branch over.

- **Before round 3,** the 46 marks were compared with their verdict files: all agree. c-anat-0001's box had changed after 0103 passed,
  so 0103 was read again with the 14.
- **Round 3** ([a](verify/anat-r3/a/summary.json), [b](verify/anat-r3/b/summary.json)), two fresh readers: 13 of the 14 and 0103 passed. 0136 failed again (it asked for "the" drainage of a
  medial perforation without the level) and was retired; 0161, a sublingual abscess, replaces it. Reading case 2 as context, they also
  found flaws in 0105 (the "above the mylohyoid" choice was missing) and 0107 (the key's wording stood out), both passed in round 1.
- **Rounds 4 to 7** checked those, 0147, 0106's explanations and six small corrections (0101, 0102, 0104, 0145, 0147, 0153). 0107 now asks
  only how far down infection can track, so it is level 2, not 3.
- **After the last read,** wording only: two of 0107's why lines say "danger space" where they said "conduit" (a reader's note), and FK tags.
- **Lesson:** a changed case box un-checks every question in the case, and readers given the whole case find flaws in its passed siblings.

**2026-12-22 · T-21 Part B, Oral surgery's last three.** U13 is complete at its 48: 24 standalone, 24 in seven cases, levels
4/32/12, six negatives, key positions 12/12/13/11. New questions, with new ids, replace the three retired on 2026-12-16:

- 0149 for 0123 (which biopsy, c-oms-0007): four different procedures, and the key doesn't say where to sample.
- 0150 for 0133 (third molars): AAOMS instead of NICE. A disease-free tooth 32 blocking tooth 31 comes out.
- 0151 for 0137 (nerve injury): an EXCEPT item on axonotmesis, so the choices are four different features, not classes.
- **Checks,** two fresh readers each time: round 4 ([a](verify/oms-r4/a/summary.json), [b](verify/oms-r4/b/summary.json)) passed 0149 and 0151, and flagged an unclear "its" in 0150
  and 0124's explanations as too close to the source. Both fixed; round 5 ([a](verify/oms-r5/a/summary.json), [b](verify/oms-r5/b/summary.json)) passed 0124, 0149 and 0150.

**2026-12-22 · T-21 Part B, Oral pathology and oral medicine.** U5 is `taught` and complete at its 87: 45 standalone, 42 in ten
cases, levels 9/57/21, ten negatives, key positions 22/22/20/22 (0124's four percentages stay in number order). Nothing dropped.
Sam added the oral melanoma question (87) and had c-opath-0009's last key changed from biopsy or referral. Helper agents drafted
from the records; every quote in the records it cites matched its saved source (1,273 of 1,273).

- **Stage 4** ([round 1](verify/opath-r1/summary.json)): 62 pass, 25 fix, 0 reject, no wrong key. Fixed those and added small points to six more.
- **Stage 4b**, two fresh readers on every changed question and its case siblings (counts are both readers passing it):
  round 2 32/49 ([a](verify/opath-r2/summary.json), [b](verify/opath-r2b/summary.json)), round 3 26/33 ([a](verify/opath-r3/summary.json), [b](verify/opath-r3b/summary.json)), round 4 15/20
  ([a](verify/opath-r4/summary.json), [b](verify/opath-r4b/summary.json)), round 5 10/14 ([a](verify/opath-r5/summary.json), [b](verify/opath-r5b/summary.json)), round 6 13/14 ([a](verify/opath-r6/summary.json), [b](verify/opath-r6b/summary.json)).
  0105 then took three more tries at one sentence ([round 7](verify/opath-r7/summary.json), [round 8](verify/opath-r8/summary.json), [round 9](verify/opath-r9/summary.json)): say that the patch is
  evenly white today, without naming red areas, which is the key. A question counts as checked only on a round that passed
  the exact text (and patient box) it ships with.
- **What the rounds kept finding:** choices that gave the key away (the only cautious one, or the one made of the parts the
  others repeat), and a box that claimed more than its photograph shows. c-opath-0002's amalgam is now on tooth 29, outside the
  photograph: tooth 30 shows no filling.
- **Facts:** ULV-18 gained "SJS/TEN is a dermatologic emergency" with its quote. 38 records name their source only for figures
  (`stem_names_for: "figures"`, a new lint flag from the planning step).
- The work stopped once on the 5-hour usage limit, during round 5, and lost nothing.

**2026-12-22 · T-21 Part B, Endodontics, Anesthesia and Professionalism.** Replaced
12 retired questions with new IDs. Restored case c-endo-0007 by moving 0129's patient
box into the case and adding decisions about anesthetic relief and unnecessary treatment.
The source check for EN-49 matched both quotes exactly, including the new trigger zone excerpt.
The three units now have 72, 36 and 72 checked questions. All previously retired IDs stay retired.

Each batch went to two independent readers, including every case sibling. The second
pass included the entire case and additional shuffled batches for questions without
high-risk references. The counts below include the siblings reviewed in that round.

- Endodontics passed [9/17](verify/endo-growth-r1/summary.json),
  [15/17](verify/endo-growth-r2/summary.json), [8/9](verify/endo-growth-r3/summary.json)
  and [5/5](verify/endo-growth-r4/summary.json). Corrected the vitality cue in 0133.
  The crack question distinguishes a heavy contact from a painful cusp. The antibiotic
  question in 0110 now asks about delivery by tissue instead of resistance rates.
- Anesthesia passed [7/10](verify/anes-growth-r1/summary.json),
  [8/10](verify/anes-growth-r2/summary.json) and [10/10](verify/anes-growth-r3/summary.json).
  Clarified the timing of presyncope, precautions with a tricyclic antidepressant and
  dose planning with a sedative. The later visit no longer names the earlier contraindication.
- Professionalism passed [5/10](verify/prof-growth-r1/summary.json) and
  [9/9](verify/prof-growth-r2/summary.json). The standalone on dental neglect passed
  both initial checks. The cases distinguish a phone conversation from permission and
  address interpreter access and disclosure of risks.

See the [handoff](NEXT.md) for Sam's sample and source limits.

**2026-12-22 · T-21 Part A, oral pathology and oral medicine.** U5 is upcoming (`preview`), the last unit of the
nineteen to get its facts and notes. Twelve sections, Core about 4,270 words and Deep dive about 7,420, tables and headings
counted (over the 3,500 and 7,000 guides: the unit is mostly comparison tables). 201 new facts (195 verified, 6
partial, 24 high risk), 1,273 quotes, all exact. Fresh checkers read **every** record, not only the high-risk ones,
because the first batches failed so often: [130 of 201 needed a fix](verify/opath-facts/fixes.md), among them four
quotes about a different disease. Three fresh reviewers then read the notes against the corrected facts and found 47 small
problems, none high ([1](verify/opath-notes-draft/review-r1.md), [2](verify/opath-notes-draft/review-r2.md),
[3](verify/opath-notes-draft/review-r3.md)). 46 fixed; the 47th is four table names in salivary without the section's
prefix, left as they are. Three look-alike tables that repeated other sections came out. The blueprint plans 84 items on 68
concepts, 42 in ten cases, levels 8/54/22, ten negatives, eleven items with an image. Seven licensed images added
(`img-opath-0005` to `0012`, without 0008, dropped as ambiguous with a papilloma). No items written. The same day Sam added two items
(tobacco and alcohol as risk factors, the screening exam), so the blueprint now plans 86 on 70 concepts, levels 8/56/22.
Usage limits stopped the helper agents twice; the checkpoints lost nothing.

**2026-12-21 · T-21 Part B, Periodontics.** Added 0161–0186 to the existing 58.
The 84 checked questions include 42 in 12 cases and 42 standalones. Levels 0/57/27,
ten negatives. The shared case still has two additional medcx questions. Restored the
four T-19 concepts with new IDs, clarified the evidence for grade and extent in case 0001,
and expanded case 0005 to four decisions. Added implant care and recession cases and
updated both levels of notes. All five retired T-19 IDs remain retired.

[First review](verify/perio-growth-r1/summary.json) covered 26 additions and five siblings.
21 passed. None of the additions cited a high-risk record. Two independent readers per batch
checked subsequent revisions, including case siblings. [Round 2](verify/perio-growth-r2/summary.json)
passed 12/17 and [round 3](verify/perio-growth-r3/summary.json) passed 12/13. Put furcation
classification before treatment so feedback on the treatment cannot disclose the classification.
[Round 4](verify/perio-growth-r4/summary.json) passed 3/4. Made the procedure conditional on
surgical readiness, clarified the implant cue and the limits of periodontal measurements for
restorability. [Round 5](verify/perio-growth-r5/summary.json) passed 8/9. Clarified the direction of caries at tooth 12. Both readers passed
0179 in [round 6](verify/perio-growth-r6/summary.json). The
[handoff](NEXT.md) lists two excerpts to complete at source review.

**2026-12-21 · T-21 Part B, Pharmacology and therapeutics.** Added 0157–0180 to the original
60. All 84 checked, 46 standalone and 38 in ten cases. Cases 0008–0010 cover valve prophylaxis,
postoperative medicines and oral effects. Levels 8/53/23, ten negatives. No retirements.
[First review](verify/pharm-growth-r1/summary.json) passed 16/24 with two passes on all 20
high-risk additions. Rechecks including case siblings passed [12/14](verify/pharm-growth-r2/summary.json),
[11/13](verify/pharm-growth-r3/summary.json) and [5/5](verify/pharm-growth-r4/summary.json).
Separate second readers checked the tobacco item in [round 3](verify/pharm-growth-r3-extra/summary.json)
and [round 4](verify/pharm-growth-r4-extra/summary.json). Updated the blueprint and filled the RX-5
and AF-1 quote gaps. Added DI-4 for repeated acetaminophen dosing with warfarin and PG-10 for
FDA label numbering. The quote check matched all 70 excerpts across nine sources. The [AHA wallet card](https://www.heart.org/-/media/Files/Health-Topics/Infective-Endocarditis/Infective-Endocarditis-Wallet-Card.pdf)
also confirmed the 2 g adult cephalexin dose for 0158. The original 0102 still asks about short-term pain relief until the next appointment.

**2026-12-20 · T-21 Part B, medically complex patients and emergencies.** From 57 to 84 checked
questions. The 42 case questions include 40 in 11 medcx cases plus two in `c-perio-0010`. Levels
7/52/25, ten negatives. Added hemodialysis, hemophilia B and asthma cases. Filled the twelve open
slots from T-20 with 0161–0166 and 0177–0182. Replaced 0118, 0113 and 0115 with 0188–0190 after
repeat findings about timing and answer clues. The blueprint includes all nine benchmark questions.
Updated Deep dive guidance and two ADA source dates. All 98 excerpts across eleven ADA pages matched.

Fresh reviews include case siblings. The [case review](verify/medcx-growth-r1/summary.json) passed
22/32 and the [standalone review](verify/medcx-growth-s1/summary.json) passed 8/11. All 40 high-risk
questions in those batches had two passes. Two independent readers checked each revision.
[Round 2](verify/medcx-growth-r2/summary.json) passed 28/30, [round 3](verify/medcx-growth-r3/summary.json)
4/7, [round 4](verify/medcx-growth-r4/summary.json) 6/7 and [round 5](verify/medcx-growth-r5/summary.json)
4/4. The [single-file review input](verify/medcx-growth.cjs) leaves out only the two unchanged questions
in perio’s case. Both are included in the unit and site builds.

**2026-12-20 · T-21 Part B, oral radiology and imaging.** All 60 checked, 30 across seven cases.
Levels 4/36/20, six negatives. Eleven high-risk questions got two initial reviews. Two fresh readers
checked each revision, including the case boxes after punctuation cleanup. From round 4 the totals
count changed questions, with case siblings included for context.
[Round 1](verify/rad-r1/summary.json) passed 42 of 60.
[Round 2](verify/rad-r2/summary.json) passed 33 of 43.
[Round 3](verify/rad-r3/summary.json) passed 18 of 26.
[Round 4](verify/rad-r4/summary.json) passed 6 of 8.
[Round 5](verify/rad-r5/summary.json) passed 3 of 3.
Retired 0108, 0112, 0117, 0132, 0135 and 0149 after repeated findings. New questions 0161–0166 cover the same slots.
Enabled figures and linked the radiographs in the checker batches. All six licenses matched the article XML.
The four ADA sources had 60 exact matches. Updated the caries page date to July 18, 2023.
See the [handoff](NEXT.md) for the spot check.

**2026-12-19 · T-21 Part A, oral radiology and imaging.** U6 is upcoming. Ten sections, Core 2,879
words and Deep dive 5,331. The [review](verify/rad-notes/review.md) covers 83 new and 36 shared facts,
290 exact matches and the independent checks. The blueprint plans 60 questions on 40 concepts,
30 in seven cases, levels 4/36/20 and six negatives. Added five CC BY radiographs, including the
bitewing and a clearer periapical example. All ten image licenses matched. No items written.

**2026-12-19 · T-21 Part B, general and systemic pathology.** All 36 checked, including 11 questions
across three patient cases (4/3/4). Four negative standalones. Levels 1/2/3 total 3/24/9.
[Round 1](verify/gpath-r1/summary.json) passed 26 of 36, including two reviews on each of 11 high-risk items.
Two fresh readers reviewed each revision with its case. [Round 2](verify/gpath-r2/summary.json) passed 12 of 15.
[Round 3](verify/gpath-r3/summary.json) included all three cases after cleaning up the patient boxes and passed
10 of 13. Retired 0107 (assumed bleeding duration) and 0114 (the findings gave away the answer).
[Round 4](verify/gpath-r4/summary.json) checked the replacements 0137 and 0138, the revised staging question
0111 and their case context. Seven of eight passed. After balancing the staging choices,
[round 5](verify/gpath-r5/summary.json) reviewed the four tumor questions again. Two passed. Retired 0111 to avoid implying a formal
unknown M category. [Round 6](verify/gpath-r6/summary.json) reviewed the revised differentiation question
and the new 0139 on confirmed deposits. Three passed. [Round 7](verify/gpath-r7/summary.json) checked the
revised explanations and classification of 0139 as level 2 diagnosis. Both readers passed all four.
See the [handoff](NEXT.md) for the GHE-4 source caveat.

**2026-12-19 · T-22, the image record.** Real images now have a license record each (`src/boards/images/`, checked by
`tools/boards/images.cjs` from the converter: CC0, CC BY or CC BY-SA only, the file's sha256 and size pinned, numbered
ids, no key in a label, alt or credit), and the converter writes `content/figures.js` and `figures.css` when a published
question or case shows an image or a code-drawn figure. Tests: `tools/ci/boards-images.test.js` (CI). Online recheck:
`tools/boards/check-image-licenses.mjs`. A helper agent searched PMC's open-access figures (Open-i, E-utilities; originals
from the PMC open-data bucket, since article pages refuse scripts); the session read each license in the article's own
XML and looked at every image. Five kept (opath 0001 to 0004, rad 0001; CC BY 2.5 to 4.0); a bitewing was too faint and
was left out. Ran in parallel with Codex (gpath part B) and Gemini (oms and anat part B); no unit files touched.

**2026-12-19 · T-21 Part A, general and systemic pathology.** U4 is upcoming. Seven sections cover
cell death, inflammation, wound repair, hemostasis, neoplasia, hemodynamic disorders and oral signs
of systemic disease. Core has 2,665 visible words and Deep dive has 4,943. All 187 excerpts for 81 facts
matched exactly. An independent reader checked 14 high-risk facts and three others reviewed the notes.
See the [review](verify/gpath-notes/review.md). The plan has 25 standalone questions and 11 in three
cases, levels 3/23/10 and four negatives. No questions published.

**2026-12-18 · T-21 Part B, microbiology and immunology.** U3 has 60 checked questions in ten sections.
The five cases have 3, 4, 4, 3 and 4 questions. Seven of the 42 standalone questions use NOT.
Levels 1/2/3 total 5/36/19. Each answer position occurs 15 times.

[Round 1](verify/micro-r1/summary.json) passed 44 of 60. Eight high-risk questions received two readings.
Two fresh readers checked each revised batch, including full cases. [Round 2](verify/micro-r2/summary.json)
passed 17 of 24 and [round 3](verify/micro-r3/summary.json) passed 9 of 12. Retired 0102, 0123 and 0124.
The new 0161 asks which part of sucrose contributes to dextran without implying a free glucose intermediate.
0162 asks where attachment occurs and 0163 contrasts fermentation with plaque retention.
[Round 4](verify/micro-r4/summary.json) covered all three replacements, edits to 0103 and 0119 and case context.
[Round 5](verify/micro-r5/summary.json) checked the revised distractors for 0103, the site comparison in 0119 and the full first case.
[Round 6](verify/micro-r6/summary.json) reviewed the first case after 0103 narrowed its question to the main source of the coating.
The records could not quantify the relative contributions. Retired 0103. [Round 7](verify/micro-r7/summary.json) checked 0164 on the sequence of plaque formation and its full case.
The reviewers found more than one possible sequence. [Round 8](verify/micro-r8/summary.json) revisited 0164 with an emphasis on the initial coating. Both readers passed all three questions.

The draft crossed the old raw size limit. Sam approved a combined 1.5 MB gzip budget for content.
The build measures each file separately and keeps the game budget independent. See [decisions](DECISIONS.md).

**2026-12-18 · T-21 Part A, microbiology and immunology.** U3 is upcoming. Ten sections cover the full outline
in Core and Deep dive (2,924 and 5,175 words including tables and footers). The 109 records have 427 exact
citations from 31 OpenStax sections. One fresh reader checked the high-risk facts and two reviewed the notes.
See [review outcomes](verify/micro-notes/review.md). The blueprint calls for 42 standalone questions and
18 across five cases, levels 5/36/19 with seven negatives. No questions published.

**2026-12-18 · T-21 Part B, physiology.** U2 has 36 checked questions across nine sections.
The three cases ask 4, 4 and 3 questions. The 25 standalones include four negatives. Levels 1/2/3
total 3/23/10. Every choice has an explanation. U2 is taught on the Boards branch only.

[Round 1](verify/physio-r1/summary.json) passed 26 of 36, with a second reading of 0132 (EMB-10).
Subsequent rounds used two fresh readers per batch, including whole cases for context.
[Round 2](verify/physio-r2/summary.json) passed 23 of 27 after changes to patient box punctuation,
physiologic mechanisms and distractors. [Round 3](verify/physio-r3/summary.json) passed 12 of 13.
The gland question now compares viscosity and amylase. The inheritance questions balance the
probabilities and distinguish generations. The timing of the bone experiment remained ambiguous,
so 0111 was retired. [Round 4](verify/physio-r4/summary.json) passed seven of eight. The new 0137
now specifies reduced secretion during formation, normal fiber assembly and matching specimens.
[Round 5](verify/physio-r5/summary.json) passed all three decisions in the third case. Both readers noted that 0137 tests a mechanism within the diagnostic phase.

The source check could not reach the 19 endpoints for 74 citations on the 12 shared records.
Reviews used the saved excerpts. See [the handoff](NEXT.md) for the recheck and Sam's sample.

**2026-12-18 · T-21 Part A, physiology.** U2 covers all nine outline sections in Core and Deep dive
(2,593 and 4,707 words including tables and footers). Added 83 basic science records from 31 sections of
OpenStax Anatomy and Physiology 2e (271 exact excerpts) and used 12 shared records. Three independent
readers checked the notes and evidence. See [review](verify/physio-notes/review.md) for fixes and limits.
The 36 slots include 11 in three cases, with levels 3/23/10 and four negative standalones.
U2 stays upcoming until Part B. The existing question and case counts are unchanged.

**2026-12-18 · T-21 Part B, prosthodontics follow-up.** U10 has 84 checked questions, 42 standalone
and 42 in nine cases, with cognitive levels 8/53/23 and nine negative stems. New IDs 0185–0188 cover
the York minimum offer, occlusal contacts and cusp angles, latex contamination of the impression and
molar preparation dimensions. Cases 6 and 9 now have five and four decisions. Their blueprint rows
match the shared histories and the revised questions. The original IDs remain retired.

Two independent readers per round reviewed both cases and the standalone in rounds 4 and 5 (4/10
and 8/10 passed). They clarified the crown findings, cord selection, shade sequence and lab order.
Round 6 separated the standalone in the review packet and gave the planned nerve clearance (4/5 passed).
Round 7 checked all four overdenture questions after 0141 was narrowed to the review’s evidence for
self-alignment and 0140 distinguished a planning margin from individual anatomy (3/4 passed).
Round 8 removed the numeric divergence and made component compatibility a given in the case. See `verify/pros-r4`
through `pros-r8` and the spot checks in [the handoff](NEXT.md).

**Done 2026-12-16 (T-21 part A, anat):** anat is in `config.UNITS` as `preview` (U1, Foundation knowledge), with
`src/boards/units/anat/`: `unit.js`, Core notes (3,423 words) and Deep dive (6,489 words) in ten sections (`anat-cn-v-vii`,
`-cn-ix-xii-taste`, `-mastication-tmj`, `-vessels-lymph`, `-fascial-spaces`, `-salivary`, `-embryo-clefts`,
`-tooth-dev-hist`, `-perio-mucosa`, `-eruption-morph`) and `blueprint.json`: 60 items, 18 in 5 cases (4/4/4/3/3), 50
concepts, 10 `hy`, cog 6/38/16 (level 3 26.7%, level 1 10.0%), 8 negatives. New facts `src/boards/facts/anat.json`: 146
records (136 verified, 10 partial, 43 high risk; 670 cites, 670 exact, 0 missing) from 80 new open-access PMC full-text XML
sources (via NCBI `efetch`) plus reused `endo-*` and `biology-odi-complications-2022` PMC reviews; local anesthesia, TMJ,
odontogenic infection, nerve injury and developmental basics cross-cite `anes`, `oms`, `ortho`, `pros` and `oper` records.
Four helpers drafted the facts; two fresh checkers audited all 43 high-risk records (`verify/anat-facts/`): 19 pass, 24
fixed (including `FAC-6` UMN hemiparesis laterality, `FSP-3` parapharyngeal borders, `VAS-5` Béclard vs. Lesser triangle,
`EDP-10` animal vs. human hydrodynamic thresholds, `MRP-8` C-shaped vs. non-Vertucci rates, `MRP-10` primary furcation
sample/conflicting means, and `ERP-7` overlying bone resorption wording; `CN7-*` renamed `FAC-*` to match fact-id schema).
Four helpers drafted and tightened Core and Deep notes; a fresh reviewer audited both levels against the corrected records
(57 findings: 5 high, 36 medium including 19 claim copy-guard runs, 16 low — all fixed: `verify/anat-notes-draft/review.md`).

**Done 2026-12-16 (T-21 part B, oms):** oms is `taught` with 45 of its 48 items checked: 22 standalone, 23 in 7 cases
(c-oms-0007 has 2), cog 3/31/11 (level 3 24.4%, level 1 6.7%), 5 negatives (11.1%), key positions 12/10/11/10. Ten helper
agents drafted the 48 (one per case, three standalone batches; `verify/oms-r1/brief-draft.md`, `drafter-notes.md`).
**Stage 4** (`verify/oms-r1`, two reads on the 28 high-risk items): 31 pass, 17 fix, 0 reject, none high; most flags were
giveaways (three options sharing a lead against the key, a key the only hedged option) and c-oms-0003's box not saying tooth
3's crown can't be restored. Five fixers (`verify/oms-r1/fixes.md`, the lead's calls in `brief-fix.md`). **Stage 4b**,
two fresh reads each: round 2 (`verify/oms-r2`) passed 11 of 17 and flagged c-oms-0006's box (a fracture in front of the
mental foramen with lip numbness; an ear-tenderness line that gave 0119 away), fixed with 0113, 0123, 0133 and 0137
(`verify/oms-r2/brief-fix2.md`); round 3 (`verify/oms-r3`) passed 0113 and 0118 to 0121 and dropped 0123, 0133 and 0137
(ids retired; `NEXT.md` lists what to write again). The session stopped once on the 5-hour usage limit (the stage-5
fixers) and resumed after the reset.

**Done 2026-12-16 (T-21 part A, oms):** oms is in `config.UNITS` as `preview` (U13, after peds), with
`src/boards/units/oms/`: `unit.js`, Core notes and Deep dive in ten sections (`oms-preop`, `-exodontia`, `-third-molars`,
`-complications`, `-infections`, `-biopsy`, `-preprosthetic`, `-trauma`, `-mronj-orn`, `-implants`) and `blueprint.json`: 48
items, 24 in 7 cases (4/3/3/3/4/4/3), 40 concepts, 8 hy, cog 4/32/12 (level 3 25%, level 1 8%), 6 negatives. New facts
`src/boards/facts/oms.json`: 107 records (98 verified, 9 partial, 37 high risk; 458 cites, 0 missing) and 59 source keys;
preop, MRONJ, ORN, antibiotics, implants and dental trauma reuse medcx, pharm, pros and endo records. Four drafters
(`verify/oms-notes-draft/brief-facts.md`, their notes `facts-f*-notes.md`); two fresh checkers read the 37 high-risk
records (`verify/oms-facts/`): 17 pass, 20 fixed (claims past their quotes: a coronectomy exclusion read as "may be
unsuitable", the sinus precautions after closure applied to every opening, NICE NG12's referral steps, a series' city and
count, necrotizing fasciitis figures not specific to odontogenic cases). Four helpers wrote the notes; a fresh reviewer read
both levels against the corrected records (37 problems, 15 high, all fixed: `verify/oms-notes-draft/review.md`). The
session stopped once on the 5-hour usage limit (the notes review and blueprint) and resumed after the reset.

**2026-12-16 · T-21 Part B, operative dentistry follow-up.** Five new questions (0185–0189) bring U9 to
84 checked, with 50 standalone and 34 across eight cases. Cognitive levels are 8/54/22 with ten negatives.
Two readers reviewed both complete cases and three standalones in `verify/oper-r5`. All five new questions
passed. They flagged the risk history in 0101, fluoride units in 0104 and the veneer comparison in 0130.
The next round also tightened the statistical interpretation in 0187. Two fresh readers passed ten of 12
in `verify/oper-r6`. Round 7 clarified the overall trend for liners and compared masking against the immediate
posttreatment appearance. Both questions passed two fresh reads in `verify/oper-r7`. The original five retired IDs remain retired. The case histories and question wording
in `items.js` take precedence over the planning sketches. See `NEXT.md` for the remaining source checks.

**2026-12-15 · T-21 Part B, pediatric dentistry.** U12 now has 60 checked questions covering 45 concepts.
Six cases account for 24 decisions, with 36 standalone questions. Cognitive levels are 6/34/20, including eight
negative stems across the standalone set. Round 1 passed 41 of 60, with two independent reads on all 34 high-risk
questions. Round 2 passed 30 of 35 (27 revisions including one changed case history, plus eight related questions).
Round 3 passed five revisions and two related questions. Every question in rounds 2 and 3 had two independent reads.
See `verify/peds-r1` through `peds-r3`. No IDs retired. Item 0157 also cites LA-5 for its drug comparisons.
The live source check could not reach any of the 45 sites or documents. Readers used the existing claims and
saved excerpts. See `NEXT.md` for follow-up.

**Done 2026-12-15 (T-21 part B, pros):** pros is `taught` with 80 of its 84 items checked: 41 standalone, 39 in 9 cases
(c-pros-0006 has 4, c-pros-0009 2), cog 8/50/22 (level 3 27.5%, level 1 10.0%), 7 negatives (8.8%), key positions
24/18/18/20. Run alongside Codex's ortho part B at Sam's request. Fourteen helper agents drafted the 84 (one per case, five
standalone batches; `verify/pros-r1/drafter-notes.md`); the lead fixed the lint's errors and copied runs. **Stage 4**
(`verify/pros-r1`, two reads on the 11 high-risk items): 54 pass, 30 fix, 0 reject, 3 with a high issue (0140, 0142, 0165).
Six fixer agents (`verify/pros-r1/fixes.md`) changed the 30 and five case boxes, with the lead's calls (three options kept
for Newton's types and the retention-stability-support triad; no 0.5 mm as zirconia's reduction; no finish-line-only
pairs). **Stage 4b**: round 2 (`verify/pros-r2`, 41 items, two reads each) passed 38; the lead ruled 0101 and 0159 a pass
(three options allowed) and dropped 0139 (later stems had to name its key; the plan went into c-pros-0009's box); round 3
(11 items) passed 8 and dropped 0128, 0142 and 0163. Their ids are retired and NEXT.md lists what to write again. One fact
fix: CDN-15's claim (and the notes) said "labial surface" where its quote says "incisal edges". The session stopped once on
the 5-hour usage limit (the stage-4 checkers) and resumed after the reset.

**2026-12-15 · T-21 Part A, pediatric dentistry.** U12 is upcoming. Core (2,879 words) and Deep dive (5,224)
share ten sections. The plan allocates 36 standalone and 24 case decisions across 45 concepts, cog 6/34/20.
The unit reuses 92 existing records from 45 sources. Added the peds tag to 22 of them without changing any claim or quote.
A fresh reader checked the 30 high-risk records against the notes and scenarios offline. Clarified the schoolchild dose,
the HIPAA recipient, the flush terminal plane, fluoride arithmetic and SDF amount. The network blocked all 347 citations
in the live quote check. See `NEXT.md` for scope and follow-up. No new questions or changes to the live site.

**2026-12-15 · T-21 Part B, orthodontics, occlusion and TMD.** Sam authorized Codex drafting and independent Codex checks
for this unit. All 48 questions are checked. The 29 standalone items and 19 decisions in five cases cover 39 concepts in nine
sections. Cognitive levels are 4/30/14, with six negatives. The source checker matched 185 citations against 15 public sources.
The two loose matches were oxygen subscripts in OTM-3 and OTM-9, confirmed by hand. No course material was used.

The first review passed 36 and flagged 12, including both high-risk questions (0119 and 0146, two independent reads each).
Round 2 reviewed 20 changes and five related case items twice, with four fixes. Round 3 passed three of the four revisions.
Both readers found a timing clue in 0102. Its ID is retired. A new item (0149) covers screening during late mixed dentition.
Round 4 found clues in the shared box. Round 5 checked the entire revised first case twice. See `verify/ortho-r1` through
`verify/ortho-r5`. Both clinical risk items passed the repeat checks. The next unused ID is 0150.

**Done 2026-12-15 (instructions for any agent):** Sam is using ChatGPT on boards. `ANY_AGENT.md` translates the
Claude-specific steps (checker and helper agents, effort, usage windows, branch names, skills, the on-demand rules Claude
Code loads by itself) and keeps the same checks. `NEXT.md`, `tasks/T-21.md`, `tools/boards/task.mjs`'s prompt, `AGENTS.md`,
the hub note and both decision logs point to it. No content changed.

**Done 2026-12-15 (T-21 part A, pros):** pros is in `config.UNITS` as `preview` (U10, before ortho), with
`src/boards/units/pros/`: `unit.js`, Core notes and Deep dive in eight sections (`pros-planning`, `-occlusion`, `-fixed-prep`,
`-fixed-clinical`, `-rpd`, `-complete`, `-implants`, `-lab`; Core 3,128 words, Deep 5,688) and `blueprint.json`:
84 items, 42 in 9 cases (5/5/5/5/5/5/4/4/4), 55 concepts, 13 hy, cog 8/53/23 (level 3 27%, level 1 10%), 8 negatives.
New facts `src/boards/facts/pros.json`: 184 records (PDX, LAB, OCC, TPR, FXP, IMR, PRV, PCR, ALY, RPD, CDN, IMP; 171
verified, 13 partial, 24 high risk; 795 cites, 0 missing) and 126 source keys, the Glossary of Prosthodontic Terms (GPT-10,
2023, from the Geneva open archive) the most cited. Seven drafters (`verify/pros-notes-draft/brief-facts.md`, their notes in
`wip/`); three repeats dropped at the merge (FXP-4, IMP-21, CDN-14). Two fresh checkers read the 24 high-risk records
(`verify/pros-facts/`): 3 pass, 21 fixed (claims beyond their quotes: survival figures credited to reviews that came from
one cohort, Florida's lab law read as national, implant risk ranked, general nerve-injury recovery applied to implants).
Four helpers wrote the notes; a fresh reviewer read both levels against the corrected records (33 problems, 5 high, all
fixed: `verify/pros-notes-draft/review.md`). The blueprint's one item that ranked implant risk factors was reworded. The
session stopped twice on usage limits (the 5-hour one, then the weekly one) and resumed after each.

**2026-12-15, T-21 Part A, ortho.** Sam asked Codex to take the next unit while Claude worked on pros.
Nine sections cover growth and occlusion through orofacial pain. All 185 citations for 90 facts matched 15 sources.
A fresh reader passed both high-risk records (TMD-10 and OFP-3). The two loose matches in OTM-3 and OTM-9 are
subscripts in the oxygen notation, checked by hand. The 48-question blueprint includes 19 decisions in five cases,
cog 4/30/14 and six negatives. The unit is upcoming with no new items. See the blueprint for limits and Part B.

**Done 2026-12-13 (T-21 part B, oper):** oper is `taught` with 79 of its 84 items checked: 47 standalone, 32 in 8
cases (c-oper-0001 and c-oper-0007 now have 4 and 3), cog 8/50/21 (level 3 26.6%, level 1 10.1%), 9 negatives (11.4%), key
positions 20/15/15/20. Before drafting, c-oper-0006 became a nursing mother of a 4-month-old instead of a pregnant patient
(part A's open list: CMP-15's advice to minimize resins in pregnancy would have clashed with a composite key; FDA's AMG-8
names nursing women). Thirteen helper agents drafted the 84 (one per case, five standalone batches;
`verify/oper-r1/drafter-notes.md`); the lint then asked for five stems' refs dropped (`stem_names`), two "(the exception)"
why lines reworded and nine copied runs rewritten. **Stage 4** (`verify/oper-r1`, two reads on the 21 high-risk items): 64
pass, 20 fix, 0 reject, no high issue. Two fixer agents (`verify/oper-r1/fixes.md`), with the lead's calls: 0150 lost the
gastric lavage, 0174 got a new stem on the ADA's BPA advice, 0162 and 0173 their option sets. **Stage 4b**: round 2 (34
read) passed 22 and flagged 12, three of them items that had passed before (0102, 0104, 0130); the lead fixed those directly
(`verify/oper-r2/fixes.md`; c-oper-0006's tooth 12 now has limited, not failed, isolation). Round 3 (23 read) passed 17 and
dropped the four stage-5 items that still failed (0127, 0157, 0164, 0182); round 4 (c-oper-0001, its box changed) passed 4
and dropped 0102. Their ids are retired and NEXT.md lists what to write again. No fact record was found wrong. The session
stopped three times on the 5-hour usage limit (the drafters, the stage-4 checkers, the round-4 checkers) and resumed them after each reset.

**Done 2026-12-12 (T-21 part A, oper):** oper is in `config.UNITS` as `preview` after pubh, with
`src/boards/units/oper/`: `unit.js` (U9), Core notes (3,702 words) and Deep dive (7,312), twelve sections (`oper-caries`,
`-detection`, `-prevention`, `-restore`, `-prep`, `-isolation`, `-amalgam`, `-composite`, `-glass-ionomer`, `-indirect`,
`-materials`, `-esthetics`), and `blueprint.json`: 84 items, 34 in 8 cases of 4 to 5 (c-oper-0001 a 76-year-old with
hyposalivation and root caries; -0002 a 3-year-old with early childhood caries treated with SDF; -0003 an adult asking for
whitening; -0004 a failing composite margin next to an old amalgam; -0005 a deep lesion in a vital molar; -0006 a pregnant
patient's choice of materials; -0007 a teenager after braces; -0008 a lithium disilicate veneer and a zirconia crown), 58
concepts, 13 hy, cog 8/52/24 (level 3 29%, level 1 10%), 9 negatives (11%). New facts `src/boards/facts/oper.json`: 162
records (154 verified, 8 partial, 31 high risk, 0 quotes missing) and 103 source keys. Six helper agents drafted the
records, two outline sections each (`verify/oper-notes-draft/brief-facts.md`, their notes `facts-f1..f6-notes.md`); two
fresh checkers read the 31 high-risk records (`verify/oper-facts/`: 14 pass, 17 fixed, with `errata` where a claim was
wrong: the US became a Minamata party in 2017, not 2013; EST-6's 1-3 weeks holds only after nonvital bleaching; the ADA's
24-48 h BPA figure is for sealants; "ulceration" was no SDF contraindication; FDA's "unless medically necessary" amalgam
exception). Four helpers wrote the notes, one the blueprint; a fresh reviewer read both levels against the records (31
problems, 2 serious, all fixed: `verify/oper-notes-draft/review.md`). The JADA guideline articles and the ADA Caries
Classification System report are blocked to scripts, so the ADA guideline records rest on the ADA's chairside guides and
CDX-5 (the CCS categories) is `partial`. The session stopped once on the 5-hour usage limit (two checkers and four notes
writers cut off) and resumed after the reset.

**Done 2026-12-12 (T-21 part B, pubh):** pubh is `taught` and complete at its 72: 54 standalone, 18 in 4 cases of 4 to
5, cog 7/45/20 (level 3 27.8%, level 1 9.7%), 8 negatives (11.1%), key positions 17/13/15/9 (the key strictly longest in
1); no item dropped. Eleven helper agents drafted the 72 (one per case, seven standalone batches of 5 to 10;
`verify/pubh-r1/drafter-notes.md`); the lint then asked for six stems to name their source (FDA, USPSTF, Cochrane, WHO,
PHS, NHANES: two refs dropped instead) and a few copied runs reworded. Every calculation (case 3's NNT 20, case 4's 2x2,
the standalone RR, OR, specificity, NPV and DMFT) was worked again by its checker and held. **Stage 4** (`verify/pubh-r1`,
ten checkers, two reads on the 14 high-risk items): 65 pass, 7 fix, 0 reject, no high issue: the dual-eligible Medicare
patient (Part B coinsurance), a hedged key, "more children" from a percentage, an undefined "low poverty", common-sense
distractors, an EPSDT stem only the key echoed, a DMFT cue; and two fact records were wrong: **FLU-19** called the varnish
"2.26% sodium fluoride" (it is 2.26% fluoride) and **IDX-2** said WHO leaves out every crowned tooth (code 7 is "special
crown"); both claims corrected with an `errata` line, quotes re-checked (8 exact). Two fixer agents. **Stage 4b** (two
reads on every changed item, Q copies as in prof): round 2 passed 0104, 0106, 0159, 0163, 0168 and 0170 (its flag was the
batch drawing a standalone under a case box: not upheld) and flagged 0107, 0109, 0144 again and 0101, a sibling; round 3
passed all four. The session stopped once on the 5-hour usage limit (all ten stage-4 checkers cut off before writing) and
reran them after the reset.

**Done 2026-12-11 (T-21 part A, pubh):** pubh is in `config.UNITS` as `preview` after prof, with
`src/boards/units/pubh/`: `unit.js` (U19), Core notes (3,443 words) and Deep dive (6,697), eleven sections (`pubh-designs`,
`-bias`, `-stats`, `-tests`, `-measures`, `-oral-epi`, `-indices`, `-fluoride`, `-access`, `-ebd`, `-quality`), and
`blueprint.json`: 72 items, 18 in 4 cases of 4 to 5 (c-pubh-0001 a 4-year-old whose town stopped fluoridating; c-pubh-0002
a 66-year-old new to Medicare, also on Medicaid, with root caries; c-pubh-0003 a patient with a news story about a rinse
trial; c-pubh-0004 a chairside test for oral lesions and its validation counts), 54 concepts, cog 7/45/20 (level 3 28%,
level 1 10%), 8 negatives (11%), 10 calculation items. New facts `src/boards/facts/pubh.json`: 188 records (DSN, LOE, EBD,
BIA, STA, SCR, MEA, OEP, IDX, FLU, CPG, ACD, FIN, QA; 181 verified, 7 partial, 46 high risk, 902 quotes, 0 missing) and 118
source keys; QI-1 to QI-7 in `prof.json` now list pubh. Six helper agents drafted the records, one per group of sections
(`verify/pubh-notes-draft/brief-facts.md`); two fresh checkers read the 46 high-risk ones against their sources (19 pass,
27 fixed with an `errata` line; `verify/pubh-facts/`), and the note writers caught three more (MEA-16's source example
doesn't compute, STA-6's rounding, FLU-18's units). Four helpers drafted the notes and one the blueprint; a fresh reviewer
read both levels against the records (about a dozen lines brought within their records, among them a Florida line that
overstated its law and a misread DQA claim) and trimmed Core. Many PMC copies of the classic BMJ Statistics Notes and
Hill 1965 are scans the quote check can't read, so those topics rest on CDC's course, CONSORT, Cochrane and newer open
tutorials. The session stopped twice on usage limits (the six parallel drafters used a 5-hour window in about an hour,
on searching alone) and resumed each time from its pushed checkpoints.

**Done 2026-12-11 (T-21 part B, prof):** prof is `taught`: 69 checked items (49 standalone, 20 in 5 cases of 3 to 5),
cog 7/45/17 (level 3 24.6%, level 1 10.1%), 9 negatives (13.0%), key positions 15/19/19/16. Eleven helper agents drafted
the 72 (one per case, six standalone batches of 6 to 11; `verify/prof-r1/drafter-notes.md`); the lint then asked for nine
stems to name their source and fewer longest keys (38%, limit 35%). **Stage 4** (`verify/prof-r1`, eleven checkers, two
readers on the 21 high-risk items): 54 pass, 18 fix, 0 reject, every key held; 16 upheld (mostly giveaways: a key the odd
one out, the longest or the common core; and bruise color taught as dating, a key past REC-4's conditions, a flat "the
MDAS has no cutoff"), 2 not (the batch drew two standalones under a case box). Three fixer agents. **Stage 4b** needed two
reads on every changed item, but `check-items.mjs --passes 2` adds a second pass only for high-risk items, so each round
copied its first-pass batches as Q01 to Q03 for other checkers (`plan.json`'s note). Round 2: 18 pass, 8 fix (five
changed items again, and two siblings' real flags: 0107's why line, 0115's cue). Round 3: 0105, 0107, 0115 and 0166
passed; **0104, 0110 and 0150 failed a third time and were dropped**, their ids retired. One fact record changed: COM-14's
`stem_names` read "ADA (Americans with Disabilities Act)", which no stem can match (the lint reads it as a regular
expression) and which the plan notes forbid; it is now "Americans with Disabilities Act". The session stopped once on
the 5-hour usage limit (four checkers cut off with their files written) and resumed after the reset.

**Done 2026-12-11 (T-21 part A, prof):** prof is in `config.UNITS` as `preview` after infect, with
`src/boards/units/prof/`: `unit.js` (U18), Core notes (3,448 words) and Deep dive (6,799), eleven sections (`prof-ethics`,
`-consent`, `-capacity`, `-privacy`, `-records`, `-abuse`, `-communication`, `-behavior`, `-referral`, `-risk`,
`-practice`), and `blueprint.json`: 72 items, 22 in 5 cases of 4 to 5 (c-prof-0001 a 15-year-old brought by her
grandmother for an extraction; c-prof-0002 a 6-year-old with injuries that point to abuse; c-prof-0003 a Spanish-speaking
patient with limited health literacy refusing an extraction at a practice that takes Medicaid; c-prof-0004 a patient with
well-controlled HIV and an associate who wants to refer him; c-prof-0005 a fee dispute, ending care and records requests),
56 concepts, cog 7/45/20 (level 3 27.8%, level 1 9.7%), 9 negatives (12.5%). New facts `src/boards/facts/prof.json`: 174
records (ETH, ICR, HPA, REC, ABU, COM, BEH, RM, PM, QI; 163 verified, 11 partial, 37 high risk, 560 quotes, 0 missing) and
80 source keys: the ADA Code (`ada-code-2023`, revised to March 2023), 45 CFR 160/164 and part 92 (HIPAA, Section 1557),
45 CFR part 60 (NPDB), 21 CFR 1301-1306 (DEA), 28 CFR 36 and Bragdon v. Abbott, 29 CFR 1910.38, CAPTA, the AAPD's consent,
behavior guidance and recordkeeping best practices and the AAPD/AAP child abuse report, the AMA Code's consent opinions,
AHRQ, CDC, NIA, NIDCR, CLAS, CMS and open PMC papers. Five helper agents drafted the records, one per group; two fresh
checkers read the 37 high-risk ones against their sources (9 pass, 28 fixed with an `errata` line; `verify/prof-facts/`).
Five helpers drafted the notes and one the blueprint; a fresh reviewer read both levels against the records (26 lines
brought within their records, among them Bragdon v. Abbott: the Court held this patient's HIV a disability, not every
infection) and trimmed Core. The session stopped once on the 5-hour usage limit and resumed after the reset.

**Done 2026-12-11 (#641, T-21 part B, infect):** infect is `taught` and complete at its 36: 27 standalone, 9 in 3 cases of
3, cog 4/21/11 (level 3 30.6%, level 1 11.1%), 5 negatives (13.9%), key positions 10/7/9/9; no item dropped. Six helper
agents drafted (one per case, three for the standalones; `verify/infect-r1/drafter-notes.md`). Stage 4 (two readers on the
25 high-risk items): 32 pass, 4 fix, every key held; three upheld (0105 leak, converging options and a wrong sentence; 0126 a
second defensible option; 0136 plainly false distractors) and fixed by one fixer agent; 0111's flag was a batch-rendering
artifact. Stage 4b: round 2 passed all three; 0105's explanation got one more correction (CDC's conservative approach is
required for non-steam methods, optional for steam) and round 3 passed it. Later case stems that move the story on were
flagged three times and not upheld: the Cases set locks each answer ("You can't come back to it"). `main` was merged in
(Review of Systems archived 2026-12-10; the smoke test follows the live hubs). The session took about 35 minutes with
no usage stop: the drafts, the checks and the fixes all went through agents, and the main context stayed small.

**Done 2026-12-10 (#638, T-21 part A, infect):** infect is in `config.UNITS` as `preview` after anes, with
`src/boards/units/infect/`: `unit.js` (U17), Core notes (3,204 words) and Deep dive (6,762), eleven sections
(`infect-chain`, `-hands-ppe`, `-processing`, `-monitoring`, `-surfaces`, `-waterlines`, `-exposure`, `-vaccination`,
`-osha`, `-waste`, `-aerosols`), and `blueprint.json`: 36 items, 9 in 3 cases of 3 (c-infect-0001 a dental assistant's
needlestick from a source with chronic hepatitis C; c-infect-0002 a positive spore test on one of two autoclaves;
c-infect-0003 first waterline tests over 500 CFU/mL with a surgical extraction booked), 28 concepts, cog 4/21/11 (level 3
31%, level 1 11%), 5 negatives (14%). New facts `src/boards/facts/infect.json`: 75 records (all `verified`, 26 high risk,
285 quotes, 0 missing) and 12 source keys (`cdc-dental-ic-2003`, `cdc-dental-summary-2016`, `cdc-hbv-hcp-2013`,
`cdc-hcv-hcp-2020`, `acip-hcp-2011`, `osha-bbp`, `osha-hazcom`, `epa-dental-effluent`, `ada-infection-control`,
`ada-waterlines`, `ada-latex`, `ada-osha`; cdc.gov pages read through the browser retry, the 2016 summary PDF only as a
`.local.pdf`). Four helper agents drafted the records, one per group of sections; two fresh checkers read the 26 high-risk
ones against their sources (15 pass, 11 fixed, each with an `errata` line: IP-7, SM-2, SM-3, ES-3, WL-9, AR-4, WA-6,
WA-10, BE-2, BE-4, IM-1; `verify/infect-facts/`), and the notes and blueprint were brought in line with the fixes. The
first drafts ran long (Core 3,963, Deep 9,425) and were trimmed by helper agents. The session stopped once on the 5-hour
usage limit and resumed after the reset.

**Done 2026-12-10 (#637, T-21 part B, anes):** anes is `taught`: 33 checked items (23 standalone, 10 in 3 cases), cog
2/22/9 (level 3 27.3%, level 1 6.1%), 5 negatives (15.2%). That is 32 new items (`b-anes-0101` to `0135`, minus the 3
dropped) and the benchmark item `b-anes-0003` (the prilocaine maximum), moved in under `la-max-dose-calc` with its own
checked record; `b-anes-0001` and `0002` stay in the bench. Stage 4 on all 36 drafted items (two readers on the
high-risk ones), stage 5, and stage 4b in four rounds of two fresh readers each (`verify/anes-r1` to `anes-r5`, each with
its `adjudication.md`). Three items failed again after their one fix and were dropped, their ids retired: `b-anes-0107`,
`0110`, `0113`; that left c-anes-0003 with two items. Two fact records were corrected on the way: **VC-5** said
levonordefrin is exaggerated "especially" with tricyclics, which its source (Saraghi 2017) doesn't say (the claim, four
new quotes and `conditions` now say what it does; the unit's notes followed), and **LA-42** names OraVerse's drug,
phentolamine mesylate, from the label. The usage limit stopped the session twice; it resumed from its checkpoints.
`NEXT.md` has what anes needs to reach 36.

**Done 2026-12-09 (#635, T-21 part B, endo):** endo is `taught`: 66 checked items (37 standalone, 29 in 7 cases), cog
6/42/18 (level 3 27.3%, level 1 9.1%), 10 negatives (15.2%), key positions 16/16/15/17. That is 65 new items
(`b-endo-0101` to `0171`) and the benchmark item `b-endo-0001`, moved in under `symptomatic-apical-periodontitis-dx` with
its own checked record. Stage 4 on all 71 drafted items (two readers on the high-risk ones), stage 5, and stage 4b in four
rounds of two fresh readers each (`verify/endo-r1` to `endo-r5`, each with its `adjudication.md`). Six items failed again
after their one fix and were dropped, their ids retired: `b-endo-0109`, `0115`, `0130`, `0131`, `0134`, `0135`. That
left c-endo-0007 with one item, so `b-endo-0129` became a standalone with the case's box. `NEXT.md` has what endo needs
to reach 72.

**Done 2026-12-06 (facts round 2, `claude/boards-facts-r2`):** the 52 records round 1 left `unverified` or `partial`
(the endo records citing aae.org, LA-29 to LA-31, LA-37, LA-40, PI-7 to PI-10 and MG-3 to MG-5) were read against the PDFs
Sam saved to Drive ("Boards" › "Hubs"), with the quote check, a verifier pass and a re-check of every rewrite
(`verify/facts-r2/README.md`, which maps each file to its key): **43 verified, 6 partial (EN-86 to EN-88, LA-37, LA-40, MG-4),
3 unverified (EN-37, a duplicate of EN-8; EN-89, `endo-outcomes-cos-2025`; MG-3, `aap-mucogingival-2018`)**. The AAE
Treatment Standards executive summary is its own key (`DECISIONS.md`, 2026-12-06). `check-quotes.mjs` falls back to NCBI's
efetch when Europe PMC fails, and a `.local.pdf` wins over a cached copy. **Still to read:** `endo-outcomes-cos-2025` (an
aae.org page: save it as a PDF) and `aap-mucogingival-2018` (Wiley), each as `.cache/boards-sources/<key>.local.pdf`, then a
verifier pass on EN-89 and MG-3; optionally the full `aae-retreatment-2019`, which would let EN-86 to EN-88 lose `partial`.

**Done 2026-12-08 (T-21 part A, endo):** endo is in `config.UNITS` as `preview` (its title shows as coming) with
`src/boards/units/endo/`: `unit.js`, Core notes (3,235 words) and Deep dive (5,529), twelve sections in the outline's
order (`endo-biology`, `-tests`, `-pulpal-dx`, `-apical-dx`, `-cracks`, `-nonodontogenic`, `-planning`, `-emergency` (with
trauma, CC17), `-access`, `-errors`, `-outcomes`, `-restoration`), and `blueprint.json`: 72 items, 36 in 8 cases of 3 to 5,
45 concepts, cog 7/40/25 (level 3 34.7%, level 1 9.7%), 12 negatives (16.7%). New facts EN-94 to EN-120 (27, all
`verified`, 0 quotes missing), from seven open BDJ 2025 papers (`endo-*-bdj-2025` keys, one of them the ESE authors'
summary of their S3 guideline) and the IADT avulsion guideline; a fresh checker agent read the 9 riskiest against their
sources: 7 ok, 2 fixed (EN-116's "buccal" dentin, EN-120's rigid splint for an alveolar fracture).

**Done 2026-12-08 (T-21 part A, anes):** anes is in `config.UNITS` as `preview` after endo, with `src/boards/units/anes/`:
`unit.js` (U14), Core notes (3,495 words) and Deep dive (6,941), eight sections (`anes-mechanism`, `-amides-esters`,
`-vasoconstrictors`, `-max-doses`, `-techniques`, `-complications`, `-nitrous-sedation`, `-anxiety-pain`), and
`blueprint.json`: 36 items, 13 in 3 cases (c-anes-0001 an adult hot tooth 30, 4 items; c-anes-0002 a 15-year-old with
nitrous oxide, `anes`+`peds`, 5; c-anes-0003 a 66-year-old's "Novocaine allergy" on nortriptyline, 4), 34 concepts, cog
2/23/11 (level 3 31%, level 1 6%), 5 negatives (14%). New facts LA-64 to LA-85 (22, all `verified`, 9 high risk, 0 quotes
missing) and source key `appukuttan-2016`; LA-3 (the bitartrate salt is not the epinephrine base), LA-9 and LA-11
corrected. Two fresh checker agents read the high-risk records: the first 11 (2 ok, 9 fixed), the second the fixed ones and
LA-3 (5 ok, 5 small fixes). No published item cites a changed record.

**Done 2026-12-08 (#629, T-19: launch step 5, perio):** perio is `taught`: 58 checked items (27 standalone, 31 in 10
cases), levels 0/39/19 (level 3 33%, no level 1), 5 negatives. That is 55 new items (`b-perio-0101` to `0160`) in the
blueprint's 9 cases and 26 standalones, the three benchmark items (`b-perio-0001` to `0003`) and their case
`c-perio-0010`, which also holds `b-medcx-0006` and `0007` (the build publishes those two now). Stage 4 on all 60 (two
readers on the 32 high-risk items), stage 5, and stage 4b in three rounds of fresh checker agents
(`verify/perio-r1` to `perio-r4`). Five items failed a second check after one fix round and were dropped, their ids
retired in `tools/question-ids/boards.txt`: `b-perio-0104`, `0117`, `0118`, `0138`, `0153`. New fact PT-12 (the EFP
stage IV guideline) and quotes on PI-6, PH-4, PS-11 and PS-9. `tasks/T-19.md`'s outcome has the details.

**Done 2026-12-06 (#622, T-20: launch step 4, medcx finished):** #91 landed with its commits (T-06's 60 items and 8
cases), then: `exam` and `ov.adex` out; stage 4a's 44 fixes confirmed applied (`verify/medcx-r2/README.md`); 13 of #91's items
rewritten to level 3 (4 of them later dropped); the seven medcx benchmark items moved in (`b-medcx-0001` to `0005`, `0008`, `0009`; `0006` and
`0007` stay in the bench for T-19, which wires them into `c-perio-0010` with `b-perio-0002` and `0003`); stage 4b in three
rounds of fresh checker agents (`verify/medcx-r2/`). **medcx is `taught`: 55 checked items (31 standalone, 24 in 8
cases), levels 6/38/11 (level 3 20.0%, level 1 10.9%), 6 negatives;** the build publishes them. Twelve items failed a
second check after one fix round and were dropped, their ids retired in `tools/question-ids/boards.txt`: `b-medcx-0102`,
`0103`, `0110`, `0116`, `0117`, `0129`, `0131`, `0132`, `0141`, `0148`, `0152`, `0155`.

**Done 2026-12-06 (#621, launch step 3's content half):** #87, #103, #104 and #106 landed with their commits. Perio
is in `config.UNITS` as coming (after pharm and medcx), through the converter, with no `exam` tag and no practice buttons in
its notes; Session 7's two fixes were already in #87's last commit; its blueprint plans 17 of 60 items at level 3 and 1 at
level 1. The 142 fact records the three fact PRs added or changed went through the quote check, a verifier pass and a
re-check of every rewrite (`verify/facts-r1/README.md`): 87 verified, 5 partial, 50 unverified, almost all because their
sources can't be read from a cloud session (aae.org, Wiley, five abstract-only PMC papers). Three source entries got
their real author or date; `exam` tags are gone from every record touched.

**Done 2026-12-05 (#618):** `main` merged in (T-08 to T-11 and T-13 are on `main`; their briefs say done); T-08's boards
side (`notes.levels` Core and Deep dive, `"hy": false`, the old practice buttons out of the converted notes, `LIKELY_SKIP`
gone); T-09's `home.when` out; `figures: false` on the settings page; the exam note; `"itemStyle": "inbde"`; `BUILD_SPEC.md`
4.3 (level shares), 4.8 (the image record) and 8.3 (the single launch); the ADA's Oral Health Topics mapped in
`research/ada-oral-health-topics.md`; briefs T-18 to T-21.

**Landed 2026-12-05, the October tooling** (launch step 3's tooling half; #620, from `claude/boards-october-tooling`,
which merged #111, #110, #94, #98 and #99 with their commits, then their fixes from `reviews/session-7b.md`):

- **#111** (T-05): the plan core clears a final-review mark when a plan runs while the item is below the last step
  (`finalClear`), with the climb-back test Session 7b asked for. Its old generated page was dropped (the settings page is
  hand-written since T-07). T-12 carries the core into `widget/plan.js`, and its brief now also drops the mark on a miss
  in the answer path.
- **#110**: the Deep notes' "rampant caries, often called meth mouth" (pharm), and the Session 7 history notes.
- **#94, the review sheets**: `node tools/boards/item-sheet.js <unit>` (default output `.cache/item-sheet/<unit>/`):
  under each item its fact ids and their status; every cited fact once per file, in full, in a Facts appendix with a
  numbered Sources list; flags for a missing or unverified ref, an item with no verified ref, a why-line count that
  doesn't match, an empty why line and a key that is the longest choice. On #91's 60 medcx items: 129 flags became 8 and
  298 KB became 230 KB (the review's 120 KB target can't be met without cutting claims or quotes, which it also forbids).
  **For Sam's spot check:** `node tools/boards/item-sheet.js <unit> --sample 10` (the same 10 every time; `--seed` for
  another draw): one file, about 40 KB.
- **#98, the task helper**: below ("Starting a brief on Sam's computer").
- **#99, the checker**, for the Claude-only loop, no key needed:
  `node tools/boards/check-items.mjs --unit <unit> --passes 2` (or `--ids <changed>` for stage 4b) runs `lint-items`
  first, then writes batches of about 10 and one `prompt-*.md` per batch to `.cache/boards-check/<unit>-<run>/`; give each
  prompt to its own fresh-context checker agent (it reads only its batch and writes only its verdicts file), then
  `node tools/boards/check-items.mjs --collect <dir>` validates and merges the verdicts into `summary.json` (keep that in
  the PR, under `docs/boards/verify/`). `--bench` does the same on the run-1 benchmark and now scores "flagged the planted
  defect" apart from "flagged anything". With `OPENROUTER_API_KEY` and a `--model` OpenRouter lists, it sends the batches
  to that model itself (no default model; the id is checked against OpenRouter's list first).
- CI's fast job runs the checker, item sheet and task helper tests ("Boards tools").

**Done 2026-12-06, T-18 (#624):** pharm is `taught`, with 60 checked items (32 standalone, 28 in 7 cases; cog
6/39/15) through stage 4, stage 5 and four 4b rounds (`verify/pharm-r1` to `pharm-r5`), nothing dropped. The brief's
outcome has the details. Spot check: `node tools/boards/item-sheet.js pharm --sample 10`. **Left for pharm's growth to
84 (T-21):** a quote for RX-5's corticosteroid claim (0132 keys around it), and a fact record for acetaminophen raising
the INR with warfarin at sustained doses (0102 is silent on it).

## First: the move onto the engine (2026-11-22)

Sam said yes to moving boards onto the hub engine before it ships (`vault/decisions.md` on `main`, 2026-11-22; the task is
`vault/tasks/done/2026-11-22-boards-onto-the-engine.md` on `main`). **The plan is `ENGINE_PLAN.md`** (this folder): how every
part of `src/boards/` maps onto `widget/hub.js` and `hubs/boards/content/`, what the engine gains, what
`tools/build-boards.js` becomes (a converter into `content/`), the storage bound, what becomes of the 16 open PRs, and the
build as briefs `tasks/T-07.md` to `tasks/T-17.md`, one PR each. **Sam approved it on 2026-11-22, keeping Chairside**
(T-16 and T-17 build it on the engine). Order: T-07 first, then T-08 to T-12 and T-14 in any order, T-13 with package 2
of the sustainability task, T-16 and T-17 once their dependencies are in, T-15 last.
Content work (items, notes, facts) goes on alongside; the next content brief is T-18 (the `items-pharm` brief Session 7's
step 5 called T-07).

**T-07 is done (2026-11-24):** `hubs/boards/` is a hub on the engine. `tools/build-boards.js` writes `hubs/boards/content/`
from `src/boards/` (run it after any change there and commit both; CI runs `--check`), `hubs/boards/index.html` is a
hand-written settings page, and `tools/ci/smoke.js` walks boards as an engine hub. `config.UNITS` lists pharm and medcx
(still preview: their titles show as coming), and `config.GROUPS` puts each unit under its INBDE component; anat, physio,
micro and gpath, with no home CC, are a fourth group, Foundation knowledge (Sam, 2026-11-26). Until T-08 and T-09
the engine shows Core and Deep dive as "Plain English" and "As taught", and the dateless exam card counts down "NaN";
until T-15 the masthead is blank. Next: T-08 to T-12 and T-14, in any order.

**INBDE only (2026-11-26):** Sam: "Lets do inbde only" (`DECISIONS.md`). One exam, the INBDE: units, items and cases carry
no `exam` tags (the lint warns on one left over, and on an `ov.adex`), an item's `ov` is `{ inbde: 'DoD2018/CG2026' }`,
T-09 has no exam filter, and the ADEX formats, the Lab Bench and the Gauntlet's ADEX stations are dropped.
`research/adex.md` is background only. The fact records still carry `exam: ["inbde", "adex"]`, which nothing reads; they
lose it when next edited.

What follows is the earlier handoff (2026-10-14, after Session 7); where it talks about rebuilding
`hubs/boards/index.html`, the generated page, read it as rebuilding `hubs/boards/content/` (T-07).

Start here. Branch `claude/boards-hub`, draft PR #70. Read, in order: `DECISIONS.md`, `PLAN_V2.md` (approved), then
only the parts of `BUILD_SPEC.md` and `research/*.md` the current step needs (grep headings; never read big files
whole). Nothing on the live site has changed yet.

## Interim mode: Claude only

Sam will set up Codex and opencode later. Until then Claude does every role in `PLAN_V2.md`, keeping its principles:

- **Be frugal.** This account hit its weekly limit during planning. One drop per session; short, fresh sessions; no
  multi-agent research sweeps; batch shell commands; effort `high` for judgment, `medium` for routine edits.
- **Keep checking independent.** The writer never checks its own questions in the same context:
  - If `OPENROUTER_API_KEY` is set in the environment, run the scripted adversarial checker on a non-Anthropic model
    (Qwen or another family on OpenRouter; pick by the benchmark).
  - Otherwise use a separate Claude subagent with the adversarial prompt from `PLAN_V2.md` item 4 as the interim
    checker (weaker on independence; say so in the PR).
- **Code checks first:** never spend model tokens on what a script can prove.
- When Codex/opencode arrive, switch drafting and building to them per `PLAN_V2.md` "Who does what".

## Session 1 (done 2026-10-11)

- `DEPLOY_NOTES.md` trimmed: entries from 2026-09-26 and earlier moved to `DEPLOY_HISTORY.md` (not imported).
  Root `AGENTS.md` written for Codex/opencode.
- **Fact records:** `src/boards/facts/` (`sources.json` + `pharm`, `medcx`, `anes`, `perio`, `endo`; schema in its
  README), 152 facts with 266 verbatim quotes confirmed in their sources by `tools/boards/check-quotes.mjs`. Not yet
  quoted: the AHA 2021 statement (ahajournals blocks scripts; 10 cites). Errata: LA-11 (phentolamine age), FM-4
  (Miller grade 2, marked partial). New: EM-1 to EM-3 (EpiPen, nitroglycerin, naloxone labels).
- **Scripts:** `tools/boards/check-quotes.mjs` (fetch, cache, verify quotes; `--grep`/`--propose` to add new ones),
  `tools/boards/lint-items.mjs` (PLAN_V2 item 9 + BUILD_SPEC 4.7 checks, fact schema), `tools/boards/bench.mjs`.
- **Benchmark:** `docs/boards/bench/REPORT.md`. Sonnet subagent checker caught 19/20 planted defects (code checks got
  the 20th), 0 false alarms; my first-pass item quality was 55-70%; 9 real defects found, 8 fixed. Sam said **go** on 2026-10-11.

## Session 2 (done 2026-10-11)

- Sam said **go**. Repaired bench items re-checked twice (two passes each, `bench/REPORT.md`): 8 verified;
  `b-pharm-0003` fixed a third time but not counted (failed two rounds); `b-medcx-0008` open (archived NIDCR source).
- Lint: `stem_names` (BP-3 ADA, CH-2 NIDCR, AB-3/AB-5 ADA) and the hedged-key warning.
- **33 new facts, 185 in all, 338 quotes confirmed**, from 27 new open sources: perio therapy (EFP S3 2020),
  abscess / necrotizing disease / endo-perio lesions and drug-influenced enlargement (2017 World Workshop papers,
  mirrored at umw.edu.pl), perio-systemic; emergencies (ADA, Red Cross CPR, CDC stroke and seizure, albuterol,
  diphenhydramine, NHLBI); hepatitis, HIV, TB, cardiac devices; tobacco cessation, methamphetamine, xerostomia,
  stewardship, CYP3A interactions (FDA table).

## Session 3 (done 2026-10-13)

- **132 new facts, 317 in all, 1,076 cites (1,063 exact, 0 missing)**, from 67 new open sources: asthma and COPD
  (RES), syncope (SYN), kidney disease (CKD), liver disease (LIV), inherited bleeding disorders (BLD), thyroid and
  adrenal (END), sickle cell (SCD), transplant (TX), opioids and opioid use disorder (OPI), periodontal prognosis (PR),
  osteoradionecrosis (ORN-4 to 9), chemotherapy thresholds from current sources (CH-5 to 14, AAPD 2022 and NCI).
  Pipeline: a drafter per topic group, an independent verifier per group (40 records rewritten, none dropped), then a
  third check of every rewrite (9 more fixes: missing supporting quotes, two dropped qualifiers, `stem_names` on
  SYN-9 and END-2). Weak sources the verifiers flagged are named in each record's `conditions`.
- **int-build done:** `tools/build-boards.js`, the `src/boards/` skeleton (five modes, minimal MCQ card), the lint
  refactor into `tools/boards/lint-core.cjs`, CI wiring; three independent reviews (spec, robustness, integration),
  8 findings fixed. Build `--check`, syntax and the full smoke test pass locally. `--unit <id>` now validates a unit
  folder that isn't in `UNITS` yet (writes nothing).
- **Bench:** `b-medcx-0009` verified (two passes). `b-medcx-0008` rewritten to key the AAPD 2022 counts for a
  15-year-old (the archived NIDCR guide is gone from it), repaired once more after recheck 4 and passed both recheck-5 passes. **All 20 bench items are
  now verified** (`bench/REPORT.md`).
- **Codex connected** (DECISIONS 2026-10-13). First brief: `docs/boards/tasks/T-01.md` (medcx notes + blueprint).
- **Lesson:** two reviewer agents deleted the whole scratchpad while "cleaning up" and took unverified drafts with
  them (rebuilt by replaying the drafters' commands). Every agent prompt now names its own scratch subfolder and forbids
  touching anything else.

## Session 4 (done 2026-10-13)

- **T-01 reviewed** (Codex PR #78, medcx notes + blueprint). Every cited sentence of Core (3,356 words) and Deep
  (6,834) was read against its fact: no wrong facts. Fixed on `claude/eloquent-cerf-7v4iqg` (PR into
  `claude/boards-hub`, which carries Codex's commit too, so merging it also lands #78): about 25 author-facing
  phrases ("the fact record says", "not verified") rewritten for students; missing `stem_names` (WFH, Endocrine
  Society, NIDCR/AAPD, BTS); 5 near-verbatim phrases; three claims pulled back inside their facts (prilocaine
  "relatively" contraindicated, the HIV lab values and unit, no "do not restrain" in seizure first aid). Blueprint:
  section quotas didn't match concept siblings in 10 of 14 sections; one case used the ADA table's self-contradicting
  diastolic range; one keyed pediatric AAPD counts for a 59-year-old. All fixed; still 60 items, 30 in 8 cases.
- **Briefs out:** T-02 pharm notes + blueprint (with the T-01 lessons and two check scripts as acceptance), T-03
  perio notes + blueprint (**blocked on `facts-perio`**), T-04 `int-cards`, T-05 `int-plan`. T-02, T-04 and T-05
  can run in parallel.
- **Fact gaps found:** seizure first aid has no "do not restrain / nothing in the mouth" fact (EM-7 is CDC's short
  list); pharm has only PK-1/PK-2 for pharmacokinetics; perio lacks the healthy periodontium, biofilm and calculus,
  radiographs, surgery, local delivery and host modulation. Codex's T-01 fact problems (BP-2 crisis numbers, HIV-2
  units, IE-5 doses, DM-6, PG-2, ORN-3) are all already in those facts' `conditions`; nothing to change.

## Session 5 (done 2026-10-13, #82)

- **`facts-perio` done (step 2):** 15 new perio facts (`BF-1`-`BF-5`, `RAD-1`-`RAD-2`, `PT-8`-`PT-11`, `SX-1`-`SX-2`,
  `LD-1`-`LD-2`), plus `EM-11` (CDC seizure "what to avoid") and `PK-3`-`PK-6` (half-life, bioavailability and first
  pass, protein binding, liver/kidney and the lidocaine label). 337 facts, 1,179 cites (0 missing). 6 new sources (Arestin and
  PerioChip labels, ADA/FDA 2012 radiograph guide, 2025 J Clin Periodontol imaging review, 2024 calculus review, OpenStax
  *Pharmacology* 2.2). Pipeline: drafted by Claude; an independent verifier (5 pass, 15 fixed: dropped qualifiers,
  causal links no source states, missing pregnancy/abscess/kidney warnings); a third check of the rewrites (14 pass, 6
  fixed: BF-2 menstrual-cycle caution, BF-4/BF-5 wording, RAD-2 leaned on one study's table cell, LD-2 abscess
  caution, PK-5 "some drugs"); quote check 105/105 exact on the new records. Weaknesses are in each record's
  `conditions`.
- **Gaps left (no open source good enough):** probing technique and the CAL arithmetic (CAL from probing depth and
  recession; NCBI Bookshelf/PMC copies block scripts), peri-implant treatment (the EFP 2023 peri-implant S3 guideline
  is not open on Europe PMC). Listed in T-03.
- **Quote check fix:** fda.gov now answers Node's fetch with HTTP 401 (it serves curl), and the headless-browser
  fallback dropped the FDA CYP table, so `PK-1`/`PK-2` showed 9 missing quotes. `check-quotes.mjs` now retries with
  `curl` before the browser; both FDA sources read fine again.
- **T-03 unblocked.** Follow-ups: when reviewing T-02, check the notes use `PK-3`-`PK-6` (they arrived after the brief);
  the medcx notes' seizure paragraph can now cite `EM-11` (T-01 had to drop "do not restrain").
- **Codex at the end of Session 5:** T-02 pharm notes = draft #83, T-04 cards = draft #81, T-05 readiness/plan =
  draft #80 (all into `claude/boards-hub`, none reviewed or merged). T-03 perio notes sent to Codex 2026-10-13 (expect
  a draft PR from `codex/boards-perio-t03`). #80 and #81 both regenerate `hubs/boards/index.html`: merge one, then
  have Codex rebase the other and rerun `node tools/build-boards.js` instead of resolving that file by hand.

## Session 6 (done 2026-10-13)

- **Reviews, no merges** (fix prompts for Codex, verbatim, in `reviews/session-6.md`; check the revised PRs against
  them). All three PRs were branched before #82/#86 and are behind `claude/boards-hub`; merged together with it they
  build, pass `--check`, `syntax.js`, the plan tests and the full `smoke.js`. The only conflict is the generated page.
  - **#83 (T-02 pharm):** scripted acceptance passes and no fact is wrong, but ~10 author-facing sentences, 13
    claims pushed past their facts (END-11 "routine dental care" instead of procedures under local anesthesia, AC-4
    implying antiplatelets may be stopped, "weak / very low quality" attached to the wrong END advice, CDC on
    benzodiazepines inverted, a dropped "probably", "meth mouth" discouraged...), no PK-3-PK-6 yet, and Deep gaps
    (codeine/tramadol in children, AB-5 doses, SSRIs vs epinephrine). Blueprint: a duplicated PG-7 concept, no PK,
    MME or codeine-in-children concepts, and 5 of 7 cases with a problem (an allergy that rules out the AB-3 key, a
    pregnant patient whose allergy key rests on facts we don't have, a dose-ceiling item at 26 weeks, a dry-mouth
    item with no dry-mouth finding, two same-concept items that give each other away).
  - **#81 (T-04 cards):** Playwright walk-through (desktop and 390 px phone, fixture build). Works: reshuffle with
    authored-index recording, "Recorded" only until Rounds, resume at item 3, one event per item, Cover options.
    Bugs: Practice jumps into Cases on a case item and then can't get back; New only skips the next item; Missed is
    read-only; a done case can't be redone and a first attempt skips items answered elsewhere; on phones the open
    chart pushes question 1 to ~1,300 px down.
  - **#80 (T-05 plan):** 10 tests pass, core pure, CI step added. Logic fixes: retirement skips the 120-day review;
    new case items are planned piecemeal; the monthly sample only fires on the 1st; band "Started" with nothing seen;
    ability replays only the latest try; same-day plans can differ (async class stats).
  - **Merge order:** #80, then #81 (Codex merges `claude/boards-hub` and reruns the build instead of resolving the
    page). #83 and #87 touch only their unit folders and can merge any time after their fixes. Each only after its
    fix round.
- **#87 (T-03 perio, arrived during the session):** reviewed the same way (`tools/boards/notes-sheet.js`). Scripted
  checks pass and the notes keep their qualifiers, but one statement is wrong (Cairo recession types "do not predict
  root coverage"), ~15 author-facing lines, and overlapping concepts (three on PH-5). Cases: two outlines where an
  item keyed on access flap or one furcation technique conflicts with EFP's regeneration rule for mandibular molars
  with Class II furcations (SX-1/SX-2/PR-6), an abscess and necrotizing disease in one box, a gingivitis case keyed on
  the periodontitis steps, a missing enlargement finding. Fix prompt in `reviews/session-6.md`. Branched from current
  `claude/boards-hub`; touches only `src/boards/units/perio/`, so it merges any time after its fixes.
- **T-06 brief written** (`tasks/T-06.md`): the 60 medcx items from the merged blueprint, cases first, ids
  `b-medcx-0101`-`0160` (0001-0009 are the benchmark's), `checked: null`, a count-check script for quotas, siblings,
  case order, extra refs and key spread.
- **Fact and spec notes:** the medcx blueprint's `warfarin-simple-extraction` cites `AC-2` (partial: the 2-3 range is
  verified, INR-check timing is not; T-06 says so). `PG-5`'s nitrous oxide advice still has no quote (Codex flagged
  it; add one). `DM-7` now lists `perio` in its `units` (T-03 assigns it to perio-systemic; done in Session 6). A
  mucogingival fact on Cairo types and expected root coverage (open source) would let the notes say what #87 had to
  delete. If #80's fix keeps `likely` averaged over practiced items, update BUILD_SPEC 6.4 to say so.

## Session 7 (done 2026-10-14)

- **Re-reviews** (verdicts and fix prompts, verbatim, in `reviews/session-7.md`):
  - **#83 (T-02 pharm): ready to merge.** Every Session 6 point done, acceptance passes, the new PK paragraphs stay
    inside PK-3 to PK-6. Two leftovers for Claude after merge: Deep's methamphetamine line still lacks "rampant caries,
    often called meth mouth"; the c-pharm-0005 TX-6 note goes into the T-07 brief (the blueprint has no note field).
  - **#80 (T-05):** all 7 points done, 12 tests pass; one new bug, reproduced: a stale `finalReview` mark (left after
    a missed final review) retires the item the moment it climbs back to the last step. One small fix.
  - **#81 (T-04):** all 6 points done; Codex's walk-through 10/10, plus Claude's phone check of question 2 (chart
    collapsed, summary shows the patient). One small fix: Practice and Missed share `bankAt`.
  - **#87 (T-03):** all points done; new giveaway in c-perio-0005's box ("After regenerative surgery") and one
    subjectless Deep sentence. One small fix.
- **#91 (T-06, 60 medcx items), stage 4a done:** code checks pass; checker = fresh Sonnet agent per batch of 10, two
  passes on all six batches (`verify/medcx-r1/`), union of flags, every medium/high flag adjudicated. 16 clean, 44 to
  fix, 7 with a high flag (two defensible keys on 0124, box states the key on 0140/0159/0124, an anaphylaxis box with
  an "elective care" stem on 0120, 0132 in BP-3's forbidden diastolic band, 0144 hinging on 70 vs 72 mg/dL). Main
  pattern: throwaway distractors in ~30 items (T-06 rule 6). Fix prompt sent via Sam. **Budget note:** the 12 agents
  hit the account's session limit right after writing their files; 2 passes x 60 items is about the most one session
  can run.
- **PG-5:** nitrous oxide quote added (ADA, exact), conditions updated.
- **Merged 2026-10-14:** #80 (before its stale-mark fix; the fix goes in a follow-up PR) and #83 (Deep "meth mouth"
  leftover fixed on the Session 7 branch).
- **#94-#106** are Codex tasks Sam asked for, reviewed in Session 7b (below), not here.

## Session 8: merge what's ready, stage 4b

1. The #80 follow-up PR (stale `finalReview` fix), revised #81 and #87: check only the fix in `reviews/session-7.md`;
   merge #80's fix, then #81 (rebuild the page), then #87.
2. Revised #91: rerun lint/build/count check, then **stage 4b**: two fresh checker passes on every changed item only
   (`bench.mjs render --ids <changed>`; batches of ~10). Items clean in 4a and unchanged are done. Then T-06 can merge.
3. Briefs: T-07 `items-pharm` (after #83; add the c-pharm-0005 TX-6 note), `int-notes-home` (after #80 and #81).
   `int-mock` may already be #102: check before writing it.

## Session 7b (2026-10-14, parallel Claude session; details in `reviews/session-7b.md`)

- Sam asked for #94-#106 (Codex prompts from this session), so step 4's "ask Sam" is answered: review them.
- Scripted checks on every branch; walk-throughs for #81 (10/10) and #102 (pass, desktop and phone); reads of #97,
  #99, #94. #95, #100, #101 fail `--check` (generated bundles not committed; rebuild only).
- **#80 was merged by this session** (39db637) before it saw Session 7's stale-`finalReview` bug. Follow-up prompt
  in `session-7b.md`; don't revert. Merges now need Sam's OK per PR (auto-mode flagged the merge).
- #97: renumber to v35 (main has v34); `upsert_srs` drops same-day changes (`>` should be `>=`); cap game-save slots.
- #99: bench catch rate counts any flag as a catch; must count the planted defect. #94: drop the inline-citation flag
  (spec puts cites in `refs`), stop truncating facts, print each fact once.
- Not yet read: #98 and #102's code; facts PRs #103, #104, #106 (step 4 applies).

## Release 1

R1a, R1b, R1c as in `BUILD_SPEC.md` 8.2, with the `PLAN_V2.md` changes (local-first storage with server backup,
review page for Sam, risk-tiered checking, item provenance). Before shipping each drop: About page entry, dashboard
card (`exams: []` plus the "~Aug 2028" note, no auto-archive), DEPLOY_NOTES line, PR description in student-facing
words, CI green, then PR #70 out of draft for Sam to merge.
