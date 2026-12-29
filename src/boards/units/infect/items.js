// Infection control and occupational safety (U17): the items and cases of blueprint.json (T-21 part B, 2026-12-11),
// drafted by helper agents from the fact records and checked by fresh checker agents (docs/boards/verify/infect-r1 on).
// Keys follow the CDC's 2003 dental guideline and 2016 summary, OSHA's bloodborne pathogens and hazard communication
// standards, EPA's dental effluent rule, CDC's HBV and HCV guidance for health care personnel and ACIP (named in the stem
// where the record says so); every key traces to the fact ids in `refs`.
const ADDED = '2026-12-11';
const CHECKED_ON = '2026-12-11';
const R1x1 = { on: CHECKED_ON, by: 'claude checker x1, stage 4 (verify/infect-r1; not high-risk)', round: 1 };
const R1x2 = { on: CHECKED_ON, by: 'claude checker x2, stage 4 (verify/infect-r1)', round: 1 };
const R2 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/infect-r2)', round: 2 };
const R3 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/infect-r3)', round: 3 };
const BASE = {
  lec: 'infect', type: 'mcq',
  ov: { inbde: 'DoD2018/CG2026' },
  added: ADDED, checked: null
};

const items = [
  { ...BASE,
    id: "b-infect-0101",
    case: "c-infect-0001",
    phase: "tx",
    checked: R1x2,
    stem: "She has pulled off the torn glove. Under CDC guidance, what should she do first for the wound, before she reports the stick?",
    choices: ["Squeeze the finger to make the puncture bleed","Wash the puncture with soap and water","Soak the finger in dilute household bleach","Inject an antiseptic solution into the puncture"],
    answer: 1,
    ex: "CDC advises washing a puncture or other skin wound with soap and water right away; the exposed worker then reports the exposure at once to the designated person, who arranges referral. The tempting wrong answer is squeezing the finger to make it bleed, but expressing fluid from the wound has not been shown to lower the risk of bloodborne infection. Caustic agents such as bleach, and injecting antiseptic or disinfectant into the wound, are not recommended.",
    why: ["Milking the wound feels protective, but CDC finds no evidence that squeezing out fluid lowers the risk of bloodborne transmission.","Correct. CDC advises washing a needlestick or other skin wound with soap and water, then reporting the exposure right away.","Treats the wound like a surface to disinfect; CDC does not recommend applying bleach or other caustic agents to an exposure wound.","Antiseptic on the wound is allowed, but CDC does not recommend injecting antiseptics or disinfectants into the wound itself."],
    cue: "Stick: soap and water, then report. No squeezing, no bleach, nothing injected.",
    refs: ["BE-1"],
    cc: "CC47",
    fk: "FK7",
    cog: 2,
    diff: 1,
    concept: "needlestick-first-aid",
    sec: "infect-exposure" },

  { ...BASE,
    id: "b-infect-0102",
    case: "c-infect-0001",
    phase: "plan",
    checked: R1x2,
    stem: "The source patient's HBsAg result will not be back until tomorrow. Under CDC guidance, how should her hepatitis B risk from this stick be managed?",
    choices: ["HBIG and a hepatitis B vaccine dose, both now","Two HBIG doses, one now and one a month later","A hepatitis B vaccine booster dose, given now","No hepatitis B post-exposure prophylaxis"],
    answer: 3,
    ex: "She completed 3 doses and had an anti-HBs of 86 mIU/mL 6 weeks after the last one, well above the 10 mIU/mL that marks a vaccine responder. For a documented responder, CDC calls for no hepatitis B post-exposure treatment whatever the source's HBsAg status, so the pending result changes nothing for her, although OSHA still has the employer test a consenting source for HBV and HIV. The tempting wrong answer is HBIG plus a vaccine dose, the plan for an unvaccinated worker facing an HBsAg-positive or unknown source.",
    why: ["This is the plan for an unvaccinated or incompletely vaccinated worker with an HBsAg-positive or unknown source; she has 3 doses and a documented anti-HBs of at least 10 mIU/mL.","Two HBIG doses are for a known nonresponder, below 10 mIU/mL after two full series; her anti-HBs after one series was 86 mIU/mL.","An immunocompetent responder has long-term protection and needs no booster doses, even after an exposure.","Correct. With 3 or more doses and a documented anti-HBs of at least 10 mIU/mL, she needs no hepatitis B post-exposure treatment, whatever the source's HBsAg status."],
    cue: "Documented anti-HBs of 10 or more after the series: nothing for HBV, whatever the source.",
    refs: ["BE-3","IM-2"],
    cc: "CC47",
    fk: "FK7",
    cog: 3,
    diff: 2,
    concept: "hbv-pep-by-response",
    sec: "infect-exposure",
    hy: "The worker's anti-HBs status, not the source alone, decides whether HBIG or vaccine is given after a stick." },

  { ...BASE,
    id: "b-infect-0103",
    case: "c-infect-0001",
    phase: "fu",
    checked: R1x2,
    stem: "The source patient's blood tests positive for circulating hepatitis C virus, and her own baseline antibody test for hepatitis C is negative. Under CDC's 2020 guidance, what is her next hepatitis C test?",
    choices: ["HCV RNA test at 3 to 6 weeks","Anti-HCV test at 3 to 6 weeks","Anti-HCV test at 3 months","Anti-HCV test at 4 to 6 months"],
    answer: 0,
    ex: "With a source whose blood carries the virus, CDC's 2020 guidance follows the worker's baseline test with a nucleic acid test for HCV RNA 3 to 6 weeks after the exposure, then a final anti-HCV test at 4 to 6 months. No prophylaxis is recommended for hepatitis C; the plan is to test and treat if infection occurs. The tempting wrong answer is anti-HCV at 4 to 6 months, which is the final test, not the next one.",
    why: ["Correct. When the source is HCV RNA positive, CDC's 2020 guidance has the worker tested for HCV RNA 3 to 6 weeks after the exposure.","Right window, wrong test: the 3- to 6-week check is a nucleic acid test for HCV RNA, not an antibody test.","No test at 3 months is in CDC's 2020 schedule, which replaced the 2001 one: HCV RNA at 3 to 6 weeks, then anti-HCV at 4 to 6 months.","This is the final test of the schedule; the HCV RNA test at 3 to 6 weeks comes before it."],
    cue: "HCV after a stick: baseline, RNA at 3-6 weeks, antibody at 4-6 months; no PEP.",
    refs: ["BE-4"],
    cc: "CC47",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "hcv-followup-timing",
    sec: "infect-exposure" },

  { ...BASE,
    id: "b-infect-0104",
    case: "c-infect-0002",
    phase: "tx",
    checked: R1x2,
    stem: "Under CDC guidance, which is the best next step for autoclave B?",
    choices: ["Keep it in use, since its printouts and internal indicators were all in range","Set the result aside as invalid, since the unprocessed control from that lot also grew","Remove it from service, review loading and packaging, then retest with all three monitors","Recall every load since its last negative test and have the unit repaired before reuse"],
    answer: 2,
    ex: "A single positive spore test takes the sterilizer out of service while the staff looks for operator error (overloading, pouches stacked so steam cannot reach them, too much wrapping) and then retests with biological, mechanical and chemical monitors. Because the printouts and the internal multiparameter indicators were normal, CDC does not require a recall or a repair at this point. The most tempting wrong answer is recalling loads and calling for repair right away, which skips the review for operator error and the retest.",
    why: ["Normal readings do not prove sterility; after a positive spore test CDC has the sterilizer taken out of service until a repeat test is negative.","The unprocessed control is supposed to grow: it shows the spores were alive and the test works, so the result is valid and must be acted on.","Correct. CDC: take it out of service, review work practices and indicator use for operator error, correct what is found and retest with all three monitors.","Skips the review for operator error and the retest; with normal mechanical and chemical results, CDC does not require a recall or a repair after a single positive."],
    cue: "Steam, indicators normal, no implants: first positive = out of service, find the error, retest; recall if it repeats.",
    refs: ["SM-3","SM-2"],
    cc: "CC51",
    fk: "FK7",
    cog: 3,
    diff: 2,
    concept: "positive-spore-test-first-step",
    sec: "infect-monitoring" },

  { ...BASE,
    id: "b-infect-0105",
    case: "c-infect-0002",
    phase: "fu",
    checked: R3,
    stem: "Autoclave B's repeat spore test also grows. What must happen before autoclave B is used for patient instruments again?",
    choices: ["Recall loads run since its last negative test, have it repaired or the exact cause corrected, then pass three empty-chamber spore tests in a row","Recall only the packs from the day of the failed test, have the loading checked once more, then pass one spore test run with a full load","Recall nothing, since the indicators were all normal, have a technician service it, then return it to use once three cycles print in-range readings","Keep it in use for wrapped instruments while the lab repeats the spore test, and recall loads only if that third test also grows"],
    answer: 0,
    ex: "A second positive means the sterilizer itself may be failing: everything it processed since the last negative test is recalled and reprocessed as far as possible, it stays out of use until it is inspected or repaired or the exact cause is found and corrected, and it must then pass spore tests in three consecutive empty-chamber cycles. The most tempting wrong answer is servicing it and going back to work on normal printouts, but in-range readings do not show that spores were killed, and nothing run since the last negative test can be trusted. For methods other than steam, CDC says to treat items as nonsterile after even a first positive; for steam that is an option, not a requirement.",
    why: ["Correct. After a repeat positive, CDC calls for recall since the last negative test, inspection, repair or the exact cause found and corrected, and three consecutive empty-chamber spore tests.","Recall reaches back to the last negative test, not one day, and return to use takes three consecutive empty-chamber spore tests, not one test in a full load.","Normal indicators do not prove killing, so loads since the last negative test are recalled; printouts cannot replace three empty-chamber spore tests.","After a repeat positive the sterilizer comes out of service at once, and loads since the last negative test are recalled now, not after a third result."],
    cue: "Second positive: recall back to the last negative, fix the cause, three empty-chamber passes.",
    refs: ["SM-3","SM-4"],
    cc: "CC51",
    fk: "FK7",
    cog: 3,
    diff: 3,
    concept: "repeat-positive-recall",
    sec: "infect-monitoring" },

  { ...BASE,
    id: "b-infect-0106",
    case: "c-infect-0002",
    phase: "prev",
    checked: R1x2,
    stem: "Once autoclave B is back in service, a dentist wants to sterilize an implantable device in it for a surgery 2 weeks away. Under CDC guidance, how should that load be monitored and handled?",
    choices: ["Run it unwrapped in a flash cycle with a chemical indicator, then store it until surgery","Count on the weekly spore test and release the device once its chemical indicator changes","Wrap it with an internal multiparameter indicator and release it when the printout is in range","Place a spore test in that same load and hold the device until the spore test result is known"],
    answer: 3,
    ex: "CDC calls for a biological indicator in every load that contains an implantable device and for the device to be held until the result is known whenever possible; with the surgery 2 weeks away, the mail-in result can come back first. The most tempting wrong answer leans on the weekly spore test plus the chemical indicator, but chemical and mechanical monitors do not show that spores were killed, and the weekly test does not cover this particular load.",
    why: ["Implantable devices are never sterilized unwrapped: an unwrapped cycle is for immediate use only, and critical items are not stored unwrapped.","CDC asks for a biological indicator in each load with an implant; a weekly test from another load and a chemical indicator do not verify this one.","An internal indicator and in-range printouts are needed, but neither shows killing; an implant load also gets its own spore test.","Correct. CDC: use a biological indicator in every load with an implantable device and verify the result before the device is used, whenever possible."],
    cue: "Implant in the load = spore test in the load; hold the implant until it reads negative.",
    refs: ["SM-2","IP-6"],
    cc: "CC51",
    fk: "FK7",
    cog: 3,
    diff: 2,
    concept: "implant-load-monitoring",
    sec: "infect-monitoring" },

  { ...BASE,
    id: "b-infect-0107",
    case: "c-infect-0003",
    phase: "dx",
    checked: R1x2,
    stem: "How do the two operatory 3 results compare with CDC's standard for water used in routine, nonsurgical dental treatment?",
    choices: ["Both meet it; the source tap water tests under 10 CFU/mL","Only the syringe exceeds it; the limit is 2,000 CFU/mL","Neither is subject to it; it covers surgical irrigant only","Both exceed it; the limit is 500 CFU/mL"],
    answer: 3,
    ex: "CDC sets 500 CFU/mL of heterotrophic bacteria as the limit for water used in routine dental treatment, and it is measured in the water that comes out of the unit. The syringe line (2,400 CFU/mL) and the handpiece line (1,800 CFU/mL) are both several times over it. The tempting wrong answer points to the clean faucet water, but the standard judges what leaves the handpiece and syringe, not what goes into the reservoir.",
    why: ["A clean source does not settle it: the CDC limit applies to the treatment water coming out of the unit, and both outputs read far above 500 CFU/mL.","Puts the limit at 2,000 CFU/mL; the CDC limit is 500 CFU/mL, so the 1,800 CFU/mL handpiece line is over it too.","Reverses the scope: the 500 CFU/mL limit is for routine, nonsurgical treatment water, which is exactly what these two lines deliver.","Correct. CDC's limit for routine treatment water is 500 CFU/mL, and 2,400 and 1,800 CFU/mL are both above it."],
    cue: "Routine treatment water: 500 CFU/mL or less, measured at the handpiece and syringe, not at the tap.",
    refs: ["WL-1"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 1,
    concept: "waterline-500-standard",
    sec: "infect-waterlines",
    hy: "500 CFU/mL, borrowed from the EPA drinking-water standard, is the one waterline number the exam expects." },

  { ...BASE,
    id: "b-infect-0108",
    case: "c-infect-0003",
    phase: "plan",
    checked: R1x2,
    stem: "For Thursday's extraction of tooth 17, which coolant/irrigant and delivery method follow CDC's recommendations?",
    choices: ["Sterile saline from a sterile bulb syringe","Sterile water placed in the unit's reservoir bottle","Distilled water run through the handpiece line","Municipal tap water from a freshly filled reservoir"],
    answer: 0,
    ex: "Raising a flap and removing bone make this a surgical extraction, so CDC calls for sterile saline or sterile water as the coolant/irrigant, delivered by a device made for it, such as a sterile bulb syringe. The tempting wrong answer is sterile water in the reservoir bottle: the solution starts sterile, but a conventional dental unit's water path cannot be reliably sterilized, so what reaches the site is not sterile.",
    why: ["Correct. A flap with bone removal is oral surgery, which calls for a sterile solution delivered by a sterile device such as a bulb syringe.","Right solution, wrong route: a conventional unit cannot reliably deliver sterile water even from its own reservoir, because its water path cannot be reliably sterilized.","Distilled water is not sterile, and surgery that exposes normally sterile tissue calls for sterile saline or sterile water.","Tap water, however clean, is not sterile; it suits routine care at most, and a flap with bone removal calls for a sterile irrigant."],
    cue: "Flap or bone removed = surgery = sterile solution through a sterile device that bypasses the unit.",
    refs: ["WL-6","WL-7"],
    cc: "CC51",
    fk: "FK7",
    cog: 3,
    diff: 2,
    concept: "surgical-irrigant-delivery",
    sec: "infect-waterlines" },

  { ...BASE,
    id: "b-infect-0109",
    case: "c-infect-0003",
    phase: "tx",
    checked: R1x2,
    stem: "Under CDC guidance, which change should the practice make so that its operatories' water reaches the 500 CFU/mL standard?",
    choices: ["Extend each line's start-of-day flush from 2 to 5 minutes","Refill the reservoir bottles with distilled water every morning","Use a waterline germicide by its maker's protocol, then retest","Culture each line monthly for Legionella and Pseudomonas"],
    answer: 2,
    ex: "The source water is already clean (under 10 CFU/mL at the faucet), so the high counts come from biofilm inside the lines, and only a chemical germicide removes or inactivates it. CDC leaves the method and the testing schedule to the maker of the unit or the treatment product, and a retest shows whether the regimen worked. The tempting wrong answer is a longer morning flush, but flushing at the start of the day does not touch the biofilm or reliably bring water under 500 CFU/mL.",
    why: ["Start-of-day flushing, however long, does not affect waterline biofilm or reliably bring the water under 500 CFU/mL.","Changing the source water does not help when biofilm in the lines is the problem; the faucet water is already under 10 CFU/mL.","Correct. Biofilm takes a chemical germicide to remove or inactivate, the maker's protocol governs the regimen, and testing the output water confirms it worked.","CDC sees no reason for routine testing for specific organisms outside an outbreak investigation, and testing alone lowers no counts."],
    cue: "Biofilm is the source: chemical treatment, the maker's protocol, then test the output water.",
    refs: ["WL-2","WL-4","WL-3"],
    cc: "CC51",
    fk: "FK7",
    cog: 3,
    diff: 2,
    concept: "biofilm-remediation",
    sec: "infect-waterlines" },

  { ...BASE,
    id: "b-infect-0110",
    phase: "prev",
    fmt: "not",
    checked: R1x1,
    stem: "Under CDC's dental infection-control guideline, contact with which of the following is NOT covered by standard precautions?",
    choices: ["Saliva with no visible blood","Nonintact skin","Sweat","Mucous membranes"],
    answer: 2,
    ex: "When CDC widened universal precautions into standard precautions in 1996, the new term covered blood, every body fluid, secretion and excretion whether bloody or not, nonintact skin and mucous membranes, with sweat as the single fluid left out. The tempting wrong answer is saliva with no visible blood, a holdover from the older idea that only blood-tinged fluids count; in dentistry saliva has always been handled as potentially infectious.",
    why: ["Standard precautions cover all body fluids and secretions whether or not they contain blood, so clear saliva is included.","Nonintact skin is one of the four kinds of contact standard precautions name.","Correct. Sweat is the one body fluid excluded from standard precautions.","Mucous membranes are one of the four kinds of contact standard precautions name."],
    cue: "Standard precautions: blood, every body fluid but sweat, broken skin, mucosa.",
    refs: ["SP-4","SP-3"],
    cc: "CC51",
    fk: "FK7",
    cog: 1,
    diff: 1,
    concept: "standard-precautions-elements",
    sec: "infect-chain" },

  { ...BASE,
    id: "b-infect-0111",
    phase: "prev",
    fmt: "except",
    checked: R1x2,
    stem: "A dental office reviews its injection routines against CDC's safe injection practices. Each of the following is consistent with them EXCEPT one. Which is the EXCEPTION?",
    choices: ["Using one syringe for a second patient after fitting a fresh needle","Discarding a multidose vial 28 days after opening when its maker gives no date","Wiping the rubber septum of a multidose vial with alcohol before piercing it","Cleaning and heat-sterilizing the cartridge syringe before the next patient"],
    answer: 0,
    ex: "CDC counts safe injection practices as an element of Standard Precautions, and a syringe is never used on more than one patient, even when its needle is changed. The tempting wrong answer is the 28-day discard, which looks arbitrary but is CDC's rule for an opened multidose vial unless the manufacturer sets another date.",
    why: ["Correct. A syringe goes to one patient only; changing the needle does not make it safe for a second patient.","Consistent: an opened multidose vial is dated and discarded within 28 days unless the manufacturer gives a different date.","Consistent: the access septum of a multidose vial is disinfected with alcohol before a needle goes in.","Consistent: the needle and cartridge are single-patient, and the cartridge syringe is cleaned and heat-sterilized before reuse."],
    cue: "Needle and syringe: one patient. Multidose vial: alcohol on the septum, dated, out at 28 days.",
    refs: ["SP-6","SP-7"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 1,
    concept: "safe-injection-practices",
    sec: "infect-chain" },

  { ...BASE,
    id: "b-infect-0112",
    phase: "prev",
    checked: R1x1,
    stem: "After a routine exam, a dentist takes off her gloves and finds a smear of the patient's blood on her wrist. Which is the appropriate next step?",
    choices: ["Rub in an alcohol-based hand rub until the hands dry","Wash the hands with soap and water before going on","Put on a new pair of gloves over the soiled skin","Wait and wash the hands once the clinic session ends"],
    answer: 1,
    ex: "Hands that are visibly soiled with blood are cleaned with soap and water, plain or antimicrobial; an alcohol rub is meant only for hands with nothing visible on them. The tempting wrong answer is the alcohol rub, which is fine after most glove removals but does not remove visible blood.",
    why: ["An alcohol rub is acceptable only when hands are not visibly soiled; blood on the skin calls for soap and water.","Correct. Visible blood on the hands requires washing with soap and water.","Gloves never replace hand hygiene; hands are cleaned right after gloves come off and before new ones go on.","Hand hygiene is done right after removing gloves and after bare-skin contact with blood, not deferred to the end of the session."],
    cue: "Visible soil or blood: soap and water. Clean-looking hands: alcohol rub is fine.",
    refs: ["HH-2","HH-1"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 1,
    concept: "hand-hygiene-method",
    sec: "infect-hands-ppe" },

  { ...BASE,
    id: "b-infect-0113",
    phase: "dx",
    checked: R1x1,
    stem: "She says the swelling began within a few minutes of the hygienist's gloved fingers entering her mouth, and hives spread to her neck and chest. Which reaction best fits this history?",
    pbox: {"patient":"Female, 34 years old","cc":"\"My lips puffed up and I broke out in hives at my last cleaning.\" (3 weeks ago)","hx":["Seasonal allergic rhinitis","Loratadine (Claritin®) 10 mg daily in spring","Last cleaning 3 weeks ago at another office","Allergies: kiwi (itchy mouth and throat)","Works as an elementary school teacher; nonsmoker"],"findings":["BP 118/76, pulse 72","Lips and oral mucosa normal today","Generalized light plaque; probing depths 2-3 mm"]},
    choices: ["Irritant contact dermatitis","Type IV reaction to glove accelerators","Type IV reaction to methacrylate resin","Type I reaction to latex proteins"],
    answer: 3,
    ex: "An onset within minutes and hives spreading well beyond the lips point to an immediate, IgE-mediated (type I) reaction to natural rubber latex proteins, and her kiwi allergy is a known risk factor. The tempting wrong answer is a type IV reaction to glove accelerators, a real glove allergy, but it is delayed, starting hours after contact, and stays where the glove touched.",
    why: ["Irritant contact dermatitis is nonallergic: dry, itchy skin at the contact site, not swelling and spreading hives within minutes.","An accelerator allergy is type IV: delayed by hours and confined to the contact area, not hives on the neck and chest within minutes.","Methacrylates cause type IV contact allergy, which is delayed and local; a cleaning also did not expose her to resin.","Correct. Rapid onset with spreading hives fits type I latex allergy, which can become systemic; a kiwi allergy is a known risk factor."],
    cue: "Minutes and spreading = type I latex proteins. Hours and local = type IV chemicals.",
    refs: ["LX-1","LX-3"],
    cc: "CC51",
    fk: "FK7",
    cog: 3,
    diff: 2,
    concept: "latex-reaction-types",
    sec: "infect-hands-ppe" },

  { ...BASE,
    id: "b-infect-0114",
    phase: "prof",
    checked: R1x1,
    stem: "A dental assistant has a confirmed allergy to the latex exam gloves her office stocks. Under OSHA's Bloodborne Pathogens standard, what must her employer do?",
    choices: ["Supply a powder-free brand of latex gloves for her to try","Keep nonlatex gloves readily accessible at no cost to her","Give her cotton liners to wear under the latex gloves","Move her to front-desk duties where gloves are not needed"],
    answer: 1,
    ex: "OSHA's standard is a federal regulation: the employer must provide PPE at no cost, and hypoallergenic, powderless or similar alternatives must be readily accessible to an employee allergic to the usual gloves. The tempting wrong answer is the cotton liners: OSHA lists liners among the alternatives, but they do not make latex safe for a true latex allergy.",
    why: ["Powder-free latex is still latex; with a confirmed latex allergy she needs a nonlatex glove.","Correct. OSHA requires alternatives such as nonlatex gloves to be readily accessible, at no cost, for an employee allergic to the usual ones.","OSHA lists liners among the alternatives, but they do not make latex safe for a true latex allergy.","The standard calls for suitable gloves to be available, not for taking her off clinical work."],
    cue: "OSHA: the employer provides, cleans and replaces PPE, allergy alternatives included, free.",
    refs: ["PPE-5","PPE-1"],
    cc: "CC47",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "ppe-employer-duty",
    sec: "infect-hands-ppe" },

  { ...BASE,
    id: "b-infect-0115",
    phase: "prev",
    checked: R1x1,
    stem: "A practice's reusable plastic cheek retractors touch the oral mucosa but warp in the autoclave, and its supplier sells other retractor models. Under CDC's guidance, what is the best course?",
    choices: ["Replace them with a heat-tolerant or disposable model","Apply high-level disinfection to them between patients","Wipe them with a tuberculocidal disinfectant after use","Cover them with a fresh barrier for each patient"],
    answer: 0,
    ex: "Retractors that contact mucous membranes are semicritical, and CDC's first step for a heat-sensitive semicritical item is to swap it for a heat-tolerant or disposable alternative. The tempting wrong answer is high-level disinfection, but CDC treats it as the minimum only when no such alternative exists, and here other models can be bought.",
    why: ["Correct. A heat-sensitive semicritical item is replaced with a heat-tolerant or disposable alternative when one is available.","High-level disinfection is the fallback minimum only when no heat-tolerant or disposable alternative exists.","A tuberculocidal wipe is intermediate-level disinfection, used on noncritical items visibly contaminated with blood; that is below what a semicritical item needs.","A barrier alone is an option for noncritical items; it does not process an item that contacts mucosa."],
    cue: "Semicritical and heat-sensitive: replace it first; high-level disinfection only if no alternative.",
    refs: ["IP-1","IP-2"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "spaulding-classification",
    sec: "infect-processing",
    hy: "Sorting an item into critical, semicritical or noncritical by how it is used decides whether it is sterilized or disinfected." },

  { ...BASE,
    id: "b-infect-0116",
    phase: "prev",
    checked: R1x1,
    stem: "After a patient's blood pressure is taken, the cuff is found visibly smeared with blood. Under CDC's dental guideline, once it is cleaned, what does it need at a minimum?",
    choices: ["No disinfectant, because the cleaning alone is enough","An EPA-registered hospital disinfectant with no tuberculocidal claim","A high-level disinfectant such as a glutaraldehyde soak","An EPA-registered hospital disinfectant with a tuberculocidal claim"],
    answer: 3,
    ex: "A blood pressure cuff touches only intact skin, so it is noncritical, and CDC asks for an EPA-registered hospital disinfectant with a tuberculocidal (intermediate-level) claim when such an item is visibly contaminated with blood. The tempting wrong answer is a hospital disinfectant without the tuberculocidal claim, which CDC accepts only for an item that is soiled but not bloody.",
    why: ["Cleaning alone can do for an unsoiled noncritical item, not for one visibly contaminated with blood.","A plain hospital disinfectant is CDC's level for a soiled noncritical item; visible blood raises it to a tuberculocidal one.","High-level disinfection is the floor for a heat-sensitive semicritical item; a noncritical cuff needs only intermediate level.","Correct. A noncritical item visibly contaminated with blood gets an EPA-registered hospital disinfectant with a tuberculocidal claim."],
    cue: "Noncritical: clean or barrier; soiled, hospital disinfectant; bloody, add the TB claim.",
    refs: ["IP-2","IP-1"],
    cc: "CC51",
    fk: "FK3",
    cog: 2,
    diff: 2,
    concept: "spaulding-classification",
    sec: "infect-processing",
    hy: "Sorting an item into critical, semicritical or noncritical by how it is used decides whether it is sterilized or disinfected." },

  { ...BASE,
    id: "b-infect-0117",
    phase: "prev",
    checked: R1x1,
    stem: "A high-speed handpiece contacts only the oral mucosa, which makes it semicritical. According to CDC, why is it still heat-sterilized between patients instead of being disinfected?",
    choices: ["It penetrates soft tissue, which makes it a critical item","Liquid disinfectants can corrode its turbine and bearings","Its internal parts can retain patient material","OSHA law requires every dental instrument to be sterilized"],
    answer: 2,
    ex: "Handpieces stay in the semicritical class, but patient material can be drawn into and kept in their internal parts, which surface or high-level disinfection cannot reach, so CDC calls for heat sterilization between patients every time. The tempting wrong answer is reclassifying the handpiece as critical; its class is unchanged, and the rule comes from its internal design.",
    why: ["A handpiece is classed by its contact with mucosa, so it stays semicritical; the rule rests on its internal parts, not on a new class.","Corrosion is not the reason CDC gives; chemical methods are ruled out because they cannot reach material retained inside.","Correct. Internal parts can retain patient material, so CDC rejects surface disinfection, high-level disinfection and liquid sterilants for handpieces.","OSHA does not regulate sterilization of dental instruments; heat-sterilizing handpieces is a CDC recommendation."],
    cue: "Handpiece: semicritical by class, heat-sterilized by rule, because the inside holds debris.",
    refs: ["IP-3","IP-1","OS-1"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "handpiece-reprocessing",
    sec: "infect-processing",
    hy: "Handpieces are semicritical yet always heat-sterilized, the classic trap against 'high-level disinfection is enough'." },

  { ...BASE,
    id: "b-infect-0118",
    phase: "prev",
    checked: R1x1,
    stem: "An office uses a reusable prophy angle on a low-speed motor for polishing. According to CDC, how should the angle and the motor be handled between patients?",
    choices: ["Wipe both with an intermediate-level surface disinfectant","Clean both and heat-sterilize them per the maker's directions","Soak both in a liquid chemical sterilant according to its label","Heat-sterilize the angle and wipe down the motor between uses"],
    answer: 1,
    ex: "CDC groups low-speed motors and reusable prophy angles with handpieces as attachments that are cleaned and heat-sterilized between every patient, following the manufacturer's instructions. The tempting wrong answer is sterilizing only the angle, on the idea that the motor stays outside the mouth, but the motor is named among the attachments that are always heat-sterilized.",
    why: ["Surface disinfection is not acceptable for handpieces or their attachments, whatever disinfectant is used.","Correct. Handpiece attachments, low-speed motors and reusable prophy angles included, are cleaned and heat-sterilized between patients.","Liquid chemical sterilants are not acceptable for handpieces and attachments; heat sterilization is required.","The low-speed motor is itself an attachment CDC says to heat-sterilize; wiping it is surface disinfection, which is not acceptable."],
    cue: "Handpiece, motor, reusable prophy angle: all cleaned and heat-sterilized, every patient.",
    refs: ["IP-3","IP-1"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "handpiece-reprocessing",
    sec: "infect-processing",
    hy: "Handpieces are semicritical yet always heat-sterilized, the classic trap against 'high-level disinfection is enough'." },

  { ...BASE,
    id: "b-infect-0119",
    phase: "prev",
    checked: R1x2,
    stem: "A new steam sterilizer shows correct time, temperature and pressure for every load, and the internal indicator in each pack changes color. According to the CDC, which monitor tests directly whether the cycle killed microorganisms?",
    choices: ["A multiparameter chemical indicator inside each pack","Indicator tape on the outside of each pack","A spore test with a biological indicator","The printed record of each cycle's parameters"],
    answer: 2,
    ex: "Mechanical and chemical monitors show that a cycle reached its conditions, not that it killed anything; correct readings can still hide a failed cycle. Only a biological indicator, whose highly resistant spores must be killed, tests the process itself, which is why the CDC treats spore tests as the most accepted monitor. The tempting wrong answer is the multiparameter internal indicator: it is more reliable than a single-parameter one, but it is still a chemical indicator and does not prove sterilization.",
    why: ["A multiparameter indicator tracks more than one cycle condition and beats a single-parameter one, but chemical indicators react to conditions; they do not prove that organisms were killed.","External tape only shows that the pack went through a cycle; like any chemical indicator, it does not prove sterilization.","Correct. Spores of highly resistant Geobacillus or Bacillus species must be killed, so the biological indicator measures the killing itself.","Mechanical readings are checked every load, but a correct reading does not ensure sterility; a wrong one only flags a problem early."],
    cue: "Mechanical and chemical show conditions; only spores show killing.",
    refs: ["SM-1","SM-2"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 1,
    concept: "indicator-types",
    sec: "infect-monitoring",
    hy: "Only a biological indicator proves killing; mechanical and chemical indicators every load, spores at least weekly (CDC)." },

  { ...BASE,
    id: "b-infect-0120",
    phase: "prev",
    checked: R1x2,
    stem: "An office writes a monitoring schedule that meets the CDC minimum for its steam sterilizer, which never runs loads with implants. Which schedule does that?",
    choices: ["Mechanical and chemical indicators every load; a spore test at least weekly","Mechanical and chemical indicators every load; a spore test at least monthly","Mechanical readings every load; chemical indicators and a spore test weekly","Chemical indicators every load; mechanical readings and a spore test daily"],
    answer: 0,
    ex: "The CDC asks for mechanical and chemical monitoring of every load and a biological indicator, with a matching control, at least once a week for each sterilizer. The tempting wrong answer stretches the spore test to monthly, which falls short of the weekly minimum; a state dental board may ask for more, but the CDC figure is weekly. Moving chemical indicators to a weekly check, or mechanical readings to a daily one, drops the every-load monitoring that can flag a failed cycle early.",
    why: ["Correct. Mechanical and chemical monitoring cover every load, and the CDC minimum for spore testing is at least once a week per sterilizer.","Every-load mechanical and chemical monitoring is right, but a monthly spore test falls short of the CDC weekly minimum.","A chemical indicator goes inside every package of every load, not into a weekly check; only the spore test is periodic.","Mechanical readings are recorded for every load, not once a day; a daily spore test is more than the minimum but does not fix that gap."],
    cue: "Every load: mechanical + chemical. At least every week: spores. Every implant load: spores too.",
    refs: ["SM-1","SM-2"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "indicator-types",
    sec: "infect-monitoring",
    hy: "Only a biological indicator proves killing; mechanical and chemical indicators every load, spores at least weekly (CDC)." },

  { ...BASE,
    id: "b-infect-0121",
    phase: "prev",
    checked: R1x1,
    stem: "After an extraction, the assistant removes the intact barrier from the light handle, finds the handle clean beneath it, and sees blood spatter on the uncovered countertop beside the bracket tray. Following CDC guidance, how should the countertop be treated before the next patient?",
    choices: ["Wipe it with an EPA-registered disinfectant with only HIV and HBV claims","Spray it with an EPA-registered tuberculocidal disinfectant, then wipe it dry","Clean it, then apply an FDA-cleared high-level disinfectant","Clean it, then apply an EPA-registered tuberculocidal disinfectant"],
    answer: 3,
    ex: "The countertop had no barrier and is visibly contaminated with blood, so it is cleaned first and then disinfected with an EPA-registered hospital disinfectant of intermediate level, the tuberculocidal kind. The tempting wrong answer is the low-level product with HIV and HBV claims, which the CDC accepts for an unbarriered surface only when no blood is visible. The light handle needs nothing more, since its barrier was intact and the surface beneath was clean.",
    why: ["A low-level product suits an unbarriered surface between patients, but visible blood calls for an intermediate-level, tuberculocidal disinfectant.","The product is right, but a single spray and wipe only cleans; soil left behind interferes with the disinfectant, so cleaning comes first and the disinfectant is applied afterward.","Cleaning first is right, but liquid sterilants and high-level disinfectants are never used on environmental surfaces, clinical contact or housekeeping.","Correct. Cleaning comes first, and blood on a clinical contact surface calls for an intermediate-level (tuberculocidal) EPA-registered hospital disinfectant."],
    cue: "Surface + blood = clean, then tuberculocidal (intermediate). High-level products never go on surfaces.",
    refs: ["ES-2","ES-1"],
    cc: "CC51",
    fk: "FK7",
    fk2: ["FK3"],
    cog: 3,
    diff: 2,
    concept: "clinical-contact-surface-disinfection",
    sec: "infect-surfaces" },

  { ...BASE,
    id: "b-infect-0122",
    phase: "prev",
    fmt: "except",
    checked: R1x1,
    stem: "An alginate impression is ready to send to an off-site dental laboratory. Each of the following is consistent with CDC guidance for handling it EXCEPT one. Which is the EXCEPTION?",
    choices: ["Disinfecting it as soon as possible after it leaves the mouth","Disinfecting it with a product carrying only HIV and HBV claims","Noting the solution used and its contact time on the case paperwork","Rinsing it after disinfection and before it is packed for shipping"],
    answer: 1,
    ex: "Impressions are cleaned, disinfected with an EPA-registered hospital disinfectant of at least intermediate (tuberculocidal) level, and rinsed before lab staff handle them, so a low-level product with only HIV and HBV claims falls short. The tempting wrong answer is writing the method on the paperwork, which can look like optional extra work, but the CDC asks for the solution and its duration to travel with any case sent off-site. Disinfecting promptly, before blood and debris dry, is the preferred timing.",
    why: ["Consistent: the best time is right after removal, before blood or other debris dries on the impression.","Correct. Low-level claims (HIV and HBV) are not enough; prosthodontic materials need a disinfectant with at least intermediate-level (tuberculocidal) activity.","Consistent: the CDC asks that the disinfection method, such as the solution and its duration, accompany a case sent off-site.","Consistent: the sequence before lab handling is clean, disinfect, then rinse."],
    cue: "Lab cases: clean, disinfect (at least tuberculocidal), rinse, and write down what you used.",
    refs: ["ES-4"],
    cc: "CC51",
    fk: "FK3",
    fk2: ["FK7"],
    cog: 2,
    diff: 2,
    concept: "lab-case-disinfection",
    sec: "infect-surfaces" },

  { ...BASE,
    id: "b-infect-0123",
    phase: "dx",
    checked: R1x2,
    stem: "The CDC holds output water for routine nonsurgical dental treatment to 500 CFU/mL of heterotrophic bacteria. Where does that number come from?",
    choices: ["A limit the ADA wrote for dental unit water","A limit OSHA set for water used in workplaces","A limit the FDA set for waterline treatment products","A limit the EPA set for safe drinking water"],
    answer: 3,
    ex: "The 500 CFU/mL figure is not a dental-specific number: the CDC borrowed the EPA regulatory standard for safe drinking water, and the ADA repeats it. The tempting wrong answer is the ADA, which states the same figure on its waterline page but credits it to the EPA. The CDC also asks that counts be kept as low as reasonably achievable, with 500 the minimum standard to meet.",
    why: ["The ADA restates the 500 CFU/mL figure but describes it as the drinking-water standard set by the EPA, not a dental limit of its own.","OSHA does not supply this number; the CDC took it from the EPA standard for safe drinking water.","The figure is not an FDA product limit; it is the EPA drinking-water standard applied to dental treatment water.","Correct. The 500 CFU/mL limit for routine treatment water is the EPA regulatory standard for safe drinking water."],
    cue: "Dental unit water should be as clean as drinking water: 500 CFU/mL, from the EPA.",
    refs: ["WL-1"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 1,
    concept: "waterline-500-standard",
    sec: "infect-waterlines",
    hy: "500 CFU/mL, borrowed from the EPA drinking-water standard, is the one waterline number the exam expects." },

  { ...BASE,
    id: "b-infect-0124",
    phase: "plan",
    checked: R1x2,
    stem: "A city's boil-water advisory is canceled overnight, and the utility's notice tells customers to run each tap for 10 minutes. Following CDC guidance, what should the dental office do before its first patient?",
    choices: ["Flush the lines as the utility directs, then disinfect the dental waterlines","Flush the lines as the utility directs, then resume patient care","Flush waterlines and faucets for 1 to 5 minutes, then disinfect the waterlines","Flush each dental waterline for 20 to 30 seconds, then disinfect them"],
    answer: 0,
    ex: "When an advisory ends, the incoming lines (faucets, waterlines and dental equipment) are flushed the way the local utility directs, and the dental waterlines are then disinfected as the unit manufacturer recommends, whatever the utility said. The tempting wrong answer stops after the utility's flush; disinfection is a separate step that applies either way. The 1-to-5-minute flush is only for a utility that gives no guidance, and 20 to 30 seconds is the between-patient flush, not the advisory step.",
    why: ["Correct. Flush as the local utility directs, then disinfect the dental waterlines as the unit manufacturer recommends.","The utility's flush is right, but the dental waterlines are also disinfected afterward, whatever guidance the utility gave.","The 1-to-5-minute flush applies only when the utility gives no guidance; here it asked for 10 minutes per tap.","A 20-to-30-second flush is the routine between-patient step, not the flush that follows a canceled advisory."],
    cue: "Advisory lifted: flush per the utility (1-5 min only if it says nothing), then always disinfect.",
    refs: ["WL-9"],
    cc: "CC51",
    fk: "FK7",
    cog: 3,
    diff: 2,
    concept: "boil-water-advisory",
    sec: "infect-waterlines" },

  { ...BASE,
    id: "b-infect-0125",
    phase: "plan",
    checked: R1x2,
    stem: "A dental assistant is stuck by a used needle found uncapped in a trash bin, so its source cannot be identified. She has anti-HBs below 10 mIU/mL after two complete 3-dose hepatitis B series and tested negative for HBsAg and anti-HBc. Under CDC guidance, what HBV post-exposure management does she need?",
    choices: ["One dose of HBIG and one dose of hepatitis B vaccine now","Two doses of HBIG, the first now and the second in 1 month","One hepatitis B vaccine dose now, then anti-HBs in 1-2 months","No HBV prophylaxis, since the source cannot be tested"],
    answer: 1,
    ex: "She is a known nonresponder: below 10 mIU/mL after six doses and not infected. A needle of unknown origin is managed as if the source were HBsAg-positive, so the CDC calls for two doses of HBIG, the first as soon as possible and the second a month later. The tempting wrong answer is one HBIG dose plus vaccine, the plan for an unvaccinated or incompletely vaccinated worker; for a nonresponder the CDC plan is HBIG alone, given twice.",
    why: ["One HBIG dose with a vaccine dose is the plan for an unvaccinated or incompletely vaccinated worker, not for a documented nonresponder.","Correct. A nonresponder exposed to an HBsAg-positive or unknown source gets two HBIG doses: one as soon as possible and one 1 month later.","More vaccine with a retest is not post-exposure management for a nonresponder; the CDC plan for her is two HBIG doses.","An unknown source is managed as HBsAg-positive, so the missing source test is a reason to give HBIG, not to withhold it."],
    cue: "Nonresponder + positive or unknown source = HBIG x2 (now and 1 month). Unvaccinated = HBIG x1 + vaccine.",
    refs: ["BE-3","IM-3"],
    cc: "CC47",
    fk: "FK7",
    cog: 3,
    diff: 3,
    concept: "hbv-pep-by-response",
    sec: "infect-exposure",
    hy: "The worker's anti-HBs status, not the source alone, decides whether HBIG or vaccine is given after a stick." },

  { ...BASE,
    id: "b-infect-0126",
    phase: "prof",
    checked: R2,
    stem: "A hygienist reports a needlestick from a patient whose bloodborne infection status is unknown. Under the OSHA Bloodborne Pathogens standard, which is one of the employer's duties?",
    choices: ["Referring her to her own physician, billed to her own insurance","Scheduling a confidential medical evaluation for next week","Having the source's blood tested for HBV and HIV, with consent","Requiring her to be tested for HIV before an evaluation is offered"],
    answer: 2,
    ex: "OSHA's standard requires the employer to make a confidential medical evaluation and follow-up available immediately and at no cost, and that includes testing the source's blood for HBV and HIV as soon as feasible once consent is given. The tempting wrong answer is a confidential evaluation next week: confidentiality is right, but the standard says immediately, and HIV PEP is started within the first 72 hours, the sooner the better. HCV testing of the source comes from CDC guidance, not from the OSHA standard.",
    why: ["The evaluation and follow-up must come at no cost to the employee, so billing her insurance does not meet the standard.","The evaluation must be made available immediately; waiting until next week would also miss the first 72 hours, when HIV PEP is started.","Correct. The standard requires testing the source individual for HBV and HIV infectivity as soon as feasible, once consent is obtained.","Her own blood is collected and tested only with her consent; if she allows a draw but not yet HIV testing, the sample is held at least 90 days."],
    cue: "OSHA after a stick: immediate, confidential, free; source tested for HBV and HIV. HIV PEP: within 72 hours, the sooner the better.",
    refs: ["BE-5","HIV-3"],
    cc: "CC47",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "post-exposure-evaluation-duties",
    sec: "infect-exposure" },

  { ...BASE,
    id: "b-infect-0127",
    phase: "fu",
    checked: R1x2,
    stem: "A newly hired dental hygienist received the third dose of her hepatitis B vaccine series today. According to CDC guidance, when should her anti-HBs level be tested?",
    choices: ["2 weeks after the third dose","1 to 2 months after the third dose","6 months after the third dose","5 years after the third dose"],
    answer: 1,
    fixed: true,
    ex: "CDC places the postvaccination anti-HBs test 1 to 2 months after the last dose of the series, when a level of 10 mIU/mL or more marks her as a responder. The tempting wrong answer is a test years later to look for waning antibody, but an immunocompetent responder needs no boosters and no periodic retesting, so the useful test is the early one.",
    why: ["Too early: CDC sets the test 1 to 2 months after the last dose, not within the first weeks.","Correct. CDC recommends quantitative anti-HBs testing 1 to 2 months after the final dose of the series.","Later than the CDC window of 1 to 2 months after the last dose.","Treats the test as periodic monitoring; a responder needs no further periodic testing, and the one test belongs 1 to 2 months after the series."],
    cue: "Last dose, then 1-2 months, then one anti-HBs test.",
    refs: ["IM-2"],
    cc: "CC47",
    fk: "FK7",
    cog: 2,
    diff: 1,
    concept: "anti-hbs-response",
    sec: "infect-vaccination",
    hy: "Anti-HBs 1-2 months after the series; at least 10 mIU/mL is immune, below 10 means a second series." },

  { ...BASE,
    id: "b-infect-0128",
    phase: "fu",
    checked: R1x2,
    stem: "A dental assistant's quantitative anti-HBs, drawn 6 weeks after the third dose of her first hepatitis B vaccine series, is 4 mIU/mL. According to CDC guidance, what is the best next step?",
    choices: ["Give a second 3-dose series and retest 1-2 months after it","Label her a vaccine nonresponder and stop vaccinating her","Give one more dose and record her as immune without retesting","Remove her from tasks with possible blood exposure"],
    answer: 0,
    ex: "A level below 10 mIU/mL after the first series means she has not yet responded, so CDC has her revaccinated, usually with a second full 3-dose series and a retest 1 to 2 months after its last dose. The tempting wrong answer is calling her a nonresponder now, but that label applies only to someone still below 10 after 6 doses who has also tested negative for HBV infection.",
    why: ["Correct. Below 10 mIU/mL after the first series calls for revaccination, usually a second 3-dose series, with anti-HBs checked 1 to 2 months after it.","Premature: a nonresponder is someone still below 10 mIU/mL after 6 doses (and not infected); she has had only 3.","Skips the retest: immunity is shown only by a level of at least 10 mIU/mL, so any extra dose is followed by another anti-HBs test.","Even a confirmed nonresponder gets no specific work restrictions under CDC guidance, and she, with only 3 doses, simply needs revaccination."],
    cue: "Under 10 after 3 doses: 3 more, then retest. Under 10 after 6: check HBsAg and anti-HBc.",
    refs: ["IM-3","IM-2"],
    cc: "CC47",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "anti-hbs-response",
    sec: "infect-vaccination",
    hy: "Anti-HBs 1-2 months after the series; at least 10 mIU/mL is immune, below 10 means a second series." },

  { ...BASE,
    id: "b-infect-0129",
    phase: "prof",
    fmt: "except",
    checked: R1x2,
    stem: "A dental practice hires an assistant who will have occupational exposure to blood. Under OSHA's Bloodborne Pathogens standard, each of the following is required of the employer for her hepatitis B vaccination EXCEPT one. Which is the EXCEPTION?",
    choices: ["Offering the series at no cost to her","Offering it within 10 working days of her initial assignment","Having her sign a declination statement if she refuses","Requiring prescreening blood tests before the first dose"],
    answer: 3,
    ex: "OSHA has the employer make the hepatitis B series available free, after bloodborne pathogens training and no later than 10 working days after she starts the job, and has an employee who declines sign the standard's declination statement. The standard forbids making a prescreening program a condition of getting the vaccine, so that is the exception. The tempting wrong answer is the 10-working-day offer, for anyone who remembers the deadline as calendar days; the regulation counts working days.",
    why: ["Required: OSHA has the series made available at no cost to the employee.","Required: the offer comes after training and within 10 working days of initial assignment.","Required: an employee who declines signs the declination statement in the standard's appendix, and can still get the vaccine free later.","Correct. OSHA bars the employer from making prescreening a prerequisite for hepatitis B vaccination."],
    cue: "OSHA HBV offer: free, after training, within 10 working days, decline in writing, no prescreening.",
    refs: ["IM-1"],
    cc: "CC47",
    fk: "FK7",
    cog: 1,
    diff: 1,
    concept: "osha-hbv-vaccine-offer",
    sec: "infect-vaccination" },

  { ...BASE,
    id: "b-infect-0130",
    phase: "prof",
    checked: R1x2,
    stem: "An office manager drafts a compliance calendar for a dental practice. Under OSHA's Bloodborne Pathogens standard, which task must be done at least once a year?",
    choices: ["Purging training records older than one year","Retesting each employee's anti-HBs level","Reviewing and updating the exposure control plan","Repeating hazard communication training on known chemicals"],
    answer: 2,
    ex: "OSHA requires the written exposure control plan to be reviewed and updated at least yearly, with a documented look at safer medical devices, and bloodborne pathogens training repeated within a year of the last session. The tempting wrong answer is yearly hazard communication training, but that is a different standard, whose training is tied to initial assignment and to newly introduced chemical hazards rather than to a yearly cycle.",
    why: ["Training records are kept 3 years from the training date, so purging them after one year breaks the rule.","Not an OSHA duty, and CDC guidance says a vaccine responder needs no periodic anti-HBs testing.","Correct. The exposure control plan is reviewed and updated at least annually, including documented consideration of safer devices.","Hazard communication training is due at initial assignment and when a new chemical hazard arrives, not on a yearly cycle."],
    cue: "Bloodborne pathogens yearly: plan review, safer-device review, training.",
    refs: ["OS-2","OS-3","IM-2","OS-4"],
    cc: "CC47",
    fk: "FK3",
    cog: 1,
    diff: 1,
    concept: "bbp-plan-training-records",
    sec: "infect-osha",
    hy: "OSHA's deadlines (yearly plan review and training, 30-year medical and 3-year training records) are pure recall the exam likes." },

  { ...BASE,
    id: "b-infect-0131",
    phase: "prof",
    checked: R1x2,
    stem: "A dental practice keeps bloodborne pathogens training records and employee medical records. Under OSHA's Bloodborne Pathogens standard, which pairing of minimum retention periods is correct?",
    choices: ["Training: 3 years from the session; medical: employment plus 30 years","Training: employment plus 30 years; medical: 3 years from the visit date","Training: 1 year from the session; medical: employment plus 3 years","Training: 3 years from the session; medical: 30 years from hire"],
    answer: 0,
    ex: "OSHA keeps training records 3 years from the date of the training and employee medical records for at least the length of employment plus 30 years. The tempting wrong answer swaps the two periods; the long one belongs to medical records, which must outlast the job.",
    why: ["Correct. Training records: 3 years from the training date; medical records: at least the duration of employment plus 30 years.","Swaps the two periods: the 30-year figure is added to employment for medical records, and training records are kept 3 years.","Shortens both: training records are kept 3 years, and medical records employment plus 30 years.","Counts 30 years from hire; the standard counts 30 years past the end of employment, which is longer."],
    cue: "Training 3, medical 30 past the job.",
    refs: ["OS-3"],
    cc: "CC47",
    fk: "FK3",
    cog: 1,
    diff: 2,
    concept: "bbp-plan-training-records",
    sec: "infect-osha",
    hy: "OSHA's deadlines (yearly plan review and training, 30-year medical and 3-year training records) are pure recall the exam likes." },

  { ...BASE,
    id: "b-infect-0132",
    phase: "prof",
    checked: R1x2,
    stem: "A dental practice starts using a hazardous surface disinfectant its assistants have never handled. Under OSHA's Hazard Communication standard, when must the assistants be trained on its hazards?",
    choices: ["At the next yearly safety training session","Within 10 working days of the product's arrival","When the product is brought into their work area","After an employee first reports an exposure to it"],
    answer: 2,
    ex: "OSHA's Hazard Communication standard, a regulation enforced by law, requires training at initial assignment and again whenever a chemical hazard the employees have not been trained on enters their work area; its safety data sheet must also be readily accessible every shift. The tempting wrong answer is waiting for the yearly session, but the standard ties this training to the new hazard's arrival, not to a yearly cycle.",
    why: ["Confuses this standard with bloodborne pathogens training; hazard communication training is due when the new chemical hazard arrives.","Borrows the 10-working-day deadline for offering the hepatitis B vaccine; hazard communication training comes when the chemical reaches their area.","Correct. Training is given when a chemical hazard the employees have not been trained on is introduced into their work area.","Training is meant to prevent exposure, so it comes when the hazard arrives, not after an injury."],
    cue: "HazCom training: first assignment and each new chemical hazard.",
    refs: ["OS-4","OS-1","IM-1"],
    cc: "CC47",
    fk: "FK3",
    cog: 2,
    diff: 1,
    concept: "hazard-communication",
    sec: "infect-osha" },

  { ...BASE,
    id: "b-infect-0133",
    phase: "plan",
    checked: R1x2,
    stem: "Under the EPA's dental effluent rule, which office must capture amalgam solids from its wastewater with a compliant separator or other qualifying removal device?",
    choices: ["A practice limited to periodontics, on the city sewer","A general practice placing amalgam, on a private septic system","A mobile dental unit placing amalgam, with its own wastewater tank","A pediatric practice placing amalgam, on the city sewer"],
    answer: 3,
    ex: "The EPA rule covers dental offices that send amalgam wastewater to a public sewage works; pediatric dentistry is not among the exempt specialties, so this office needs a separator meeting ANSI/ADA 108 or ISO 11143, or another device removing at least 95% of amalgam solids, and must also follow the rule's best management practices. The tempting wrong answer is the general practice on a septic system, which places amalgam but sends no wastewater to a public treatment works, so the rule does not reach it.",
    why: ["Periodontics is one of the specialties the EPA rule exempts, so a practice limited to it falls outside the rule.","An office that sends no amalgam wastewater to a public treatment works is outside the rule, whatever it places.","Wastewater from a mobile dental unit is excluded from the EPA rule.","Correct. Pediatric dentistry is not exempt, and this office discharges amalgam wastewater to a public treatment works, so it needs a compliant separator or equivalent device."],
    cue: "EPA separators: sewered offices that place or routinely remove amalgam; not ortho, perio, prosth, OMS, oral path, OMR or mobile units.",
    refs: ["WA-6","WA-8","WA-7"],
    cc: "CC47",
    fk: "FK3",
    cog: 3,
    diff: 2,
    concept: "amalgam-separator-rule",
    sec: "infect-waste" },

  { ...BASE,
    id: "b-infect-0134",
    phase: "prev",
    fmt: "except",
    checked: R1x1,
    stem: "After an extraction, an assistant sorts the waste. Under OSHA's Bloodborne Pathogens standard, each of the following is regulated waste EXCEPT one. Which is the EXCEPTION?",
    choices: ["A needle removed from a used anesthetic syringe","Gauze soaked enough to drip blood if compressed","A cotton roll lightly dampened with saliva","Gauze caked with dried blood that flakes when handled"],
    answer: 2,
    ex: "OSHA defines regulated waste by what an item could release: liquid or semi-liquid blood or other potentially infectious material when compressed, dried material that can come off in handling, any contaminated sharp, and pathological waste. A lightly dampened cotton roll would release nothing, so it is general waste, the exception. The tempting wrong answer is the dried gauze, for anyone who thinks dry means safe; caked material that can flake off still counts.",
    why: ["Regulated: every contaminated sharp is regulated waste under OSHA.","Regulated: an item that would release liquid blood when compressed meets OSHA's definition.","Correct. A lightly soiled cotton roll would not release blood or saliva when compressed or handled, so it goes out as general waste.","Regulated: items caked with dried blood that can release it during handling are included."],
    cue: "Regulated: would it release blood or saliva if squeezed or handled? Contaminated sharps and teeth or tissue always count.",
    refs: ["WA-2","WA-1"],
    cc: "CC47",
    fk: "FK3",
    cog: 2,
    diff: 2,
    concept: "regulated-waste-definition",
    sec: "infect-waste" },

  { ...BASE,
    id: "b-infect-0135",
    phase: "prev",
    checked: R1x2,
    stem: "A dental assistant asks why airborne precautions call for an N95 rather than a surgical mask. According to CDC's dental infection-control guideline, which feature makes the difference?",
    choices: ["NIOSH certification as a respirator, worn after fit testing","Filtering more than 95% of all the bacteria the wearer exhales","Being changed between patients and whenever it gets wet","Being worn with eyewear that has solid side shields"],
    answer: 0,
    ex: "An N95 is a NIOSH-certified particulate respirator, used within a program that includes training and fit testing so it seals to the face; most surgical masks are not certified and do not protect the wearer from TB. The tempting wrong answer is the 95% figure, but surgical masks also filter more than 95% of the bacteria the wearer generates, so the number alone does not separate them.",
    why: ["Correct. Certification by NIOSH as a respirator and a fit-tested seal are what make an N95 suitable for airborne precautions.","Surgical masks also have more than 95% bacterial filtration efficiency for what the wearer exhales, so this does not distinguish them.","This is CDC's rule for changing masks in general; it does not make a mask a respirator.","Eyewear with side shields protects the eyes from spatter; it adds no protection against inhaled TB particles."],
    cue: "N95 = NIOSH-certified + fit-tested. Surgical mask = spatter.",
    refs: ["AR-4","PPE-3"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "mask-vs-respirator",
    sec: "infect-aerosols",
    hy: "A surgical mask stops spatter, not TB; airborne precautions need a fit-tested NIOSH-certified respirator such as an N95." },

  { ...BASE,
    id: "b-infect-0136",
    phase: "prev",
    checked: R2,
    stem: "Which plan for his requested cleaning is best?",
    pbox: {"patient":"Male, 47 years old","cc":"\"My teeth feel rough, and I am due for a cleaning.\" (2 months)","hx":["Active pulmonary tuberculosis diagnosed 10 days ago; still coughing; sputum smear positive at diagnosis","Isoniazid, rifampin, pyrazinamide and ethambutol daily","Physician has not yet documented that he is noninfectious","No known drug allergies"],"findings":["BP 134/86, pulse 82","Generalized supragingival calculus; probing depths 2-3 mm"]},
    choices: ["Do it today with hand scalers only, with a surgical mask and eyewear with solid side shields","Postpone it until his physician documents that he is noninfectious","Do it today in a standard operatory, with the hygienist wearing a fit-tested N95","Postpone it only until the staff has been fit-tested for N95 respirators"],
    answer: 1,
    ex: "He has active TB, is still coughing and has not been cleared as noninfectious, and with active TB standard precautions do not prevent transmission, so a non-urgent cleaning is postponed (urgent care would be referred to a medical setting with airborne isolation). The tempting wrong answer is a fit-tested N95 in a standard operatory: a respirator is the right kind of protection for airborne precautions, but with active TB, non-urgent dental care is postponed rather than provided in the office with better gear. Getting the staff fit-tested does not change that the cleaning waits for his physician.",
    why: ["Hand scaling avoids the ultrasonic aerosol, but a surgical mask is not a respirator and does not protect against TB, and standard precautions are not enough with active TB.","Correct. With active TB, standard precautions do not prevent transmission, so a cleaning waits until his physician documents that he is noninfectious.","An N95 is what airborne precautions call for, but with active TB non-urgent dental care is postponed, and urgent care goes to a medical setting with airborne isolation.","A respirator program does not make a non-urgent cleaning acceptable for active TB; the cleaning waits until his physician clears him, whatever the office's gear."],
    cue: "Active TB: no routine dental care, even with N95s; postpone non-urgent care, refer urgent care.",
    refs: ["TB-1","AR-4","PPE-3"],
    cc: "CC51",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "mask-vs-respirator",
    sec: "infect-aerosols",
    hy: "A surgical mask stops spatter, not TB; airborne precautions need a fit-tested NIOSH-certified respirator such as an N95." },
 {
   id: 'b-infect-0137',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Male, 34 years old, dental hygienist',
     cc: '"Bloody spray splashed into my left eye while scaling." (just now)',
     hx: [
       'Allergic rhinitis; loratadine 10 mg daily',
       'Hepatitis B series complete; anti-HBs 74 mIU/mL',
       'No known drug allergies'
     ],
     findings: [
       'Left conjunctiva mildly reddened after bloody spatter',
       'Source: healthy 49-year-old woman; unknown bloodborne status'
     ]
   },
   stem: 'Per CDC guidance, which immediate action is indicated for his left eye before reporting?',
   choices: [
     'Wash the exposed eye with soap and water',
     'Rinse the exposed eye with dilute bleach',
     'Flush the exposed eye with water',
     'Wait until the visit ends to flush the eye'
   ],
   answer: 2,
   fixed: false,
   ex: 'CDC advises flushing exposed mucous membranes, such as the conjunctiva, with water immediately and then reporting the exposure at once to the infection-control coordinator for referral. The most tempting wrong answer is washing with soap and water, which is the first-aid rule for punctures and other skin injuries rather than mucous membranes. Bleach and other caustic agents are not recommended on exposure sites, and flushing should not be postponed until the visit ends.',
   why: [
     'Mixes up skin and mucous membrane first aid: CDC reserves soap and water for punctures and skin wounds, while mucous membranes are flushed with water.',
     'Treats an exposure site like an environmental surface; CDC advises against applying bleach or other caustic agents to exposure injuries.',
     'Correct. CDC recommends flushing exposed mucous membranes with water right away before reporting the incident to the designated coordinator.',
     'Delays immediate decontamination; CDC advises immediate first aid followed by prompt reporting to the infection-control coordinator for evaluation.'
   ],
   cue: 'Skin stick: soap and water. Eye or mouth splash: flush with water right away, then report.',
   refs: [
     'BE-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK7',
   cog: 2,
   diff: 1,
   concept: 'needlestick-first-aid',
   sec: 'infect-exposure',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0138',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Female, 32 years old, general dentist',
     cc: '"I nicked my right thumb on an explorer used on a patient." (yesterday)',
     hx: [
       'Mild asthma; albuterol inhaler as needed',
       'Hepatitis B immune',
       'No known drug allergies'
     ],
     findings: [
       'Shallow thumb puncture; washed right away',
       'Source: man, 58, hepatitis C history',
       'Source labs: anti-HCV positive, HCV RNA negative',
       'Dentist baseline: anti-HCV negative'
     ]
   },
   stem: 'Under CDC 2020 guidance, what hepatitis C management does she now require?',
   choices: [
     'Direct-acting antiviral prophylaxis with no follow-up testing',
     'No prophylaxis and no further testing',
     '3- to 6-week HCV RNA test, then later antibody check',
     'One anti-HCV check 4 to 6 months later'
   ],
   answer: 1,
   fixed: false,
   ex: "CDC's 2020 guidance does not recommend hepatitis C post-exposure prophylaxis with direct-acting antivirals; those drugs are used only to treat confirmed infection. Although the source is antibody positive, his HCV RNA test is negative, indicating no circulating virus, so follow-up testing is unnecessary after the worker's negative baseline test. The most tempting wrong answer is the 3- to 6-week nucleic acid test with later antibody screening, which applies only when the source has circulating virus or cannot be tested.",
   why: [
     'CDC 2020 guidance does not recommend direct-acting antivirals as post-exposure prophylaxis; the strategy is testing and treating only if infection occurs.',
     'Correct. PEP is not recommended, and under CDC 2020 guidance no follow-up testing is recommended when the source is anti-HCV positive but HCV RNA negative.',
     "Applies when the source carries HCV RNA or cannot be tested; here the source's negative HCV RNA eliminates both early RNA and later antibody follow-up.",
     'The 4- to 6-month anti-HCV screen is the concluding step only when follow-up is indicated, not after exposure to an HCV RNA-negative source.'
   ],
   cue: 'Source anti-HCV+ but HCV RNA−: no active virus, no PEP, no follow-up testing (CDC 2020).',
   refs: [
     'BE-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK7',
   cog: 3,
   diff: 2,
   concept: 'hcv-followup-timing',
   sec: 'infect-exposure',
   phase: 'fu',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0139',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Male, 46 years old, practice coordinator',
     cc: '"Our dry-heat sterilizer just had a first positive spore test." (today)',
     hx: [
       'Restorative office; weekly spore testing',
       'Last negative dry-heat test: 7 days ago',
       'Packs dated; steam autoclave also present'
     ],
     findings: [
       'Spore test: positive; unprocessed control grew',
       'Time and temperature logs: normal',
       'Internal chemical indicators: changed properly'
     ]
   },
   stem: 'Under CDC guidance, how should items run since the last negative test be managed?',
   choices: [
     'Consider them nonsterile; retrieve and reprocess or hold pending retest',
     'Wait for a second positive result before retrieving prior loads',
     'Keep them in circulation since time, temperature, and indicators passed',
     'Recall only packs processed on the day the test grew'
   ],
   answer: 0,
   fixed: false,
   ex: 'Unlike steam autoclaves, CDC always handles non-steam sterilizers—including dry heat, unsaturated chemical vapor, ethylene oxide, and hydrogen peroxide gas plasma—the conservative way after even a first positive spore test. Everything run since the last negative biological indicator is treated as nonsterile, retrieved where possible, and reprocessed or quarantined until the repeat spore test returns. The most tempting wrong answer is waiting for a second positive result, which applies only to steam sterilizers with normal mechanical and chemical indicators.',
   why: [
     'Correct. For non-steam methods like dry heat, CDC always treats items run since the last negative spore test as nonsterile—retrieving and reprocessing or quarantining them until retest results return.',
     'Applies the steam-autoclave rule to dry heat; CDC reserves deferral of recall after a first positive for steam units with normal mechanical and chemical results.',
     'Mechanical logs and chemical indicators do not confirm spore killing; for dry heat, normal readings do not keep prior loads in patient use after a positive spore test.',
     'Understates the recall window; the affected interval reaches all the way back to the last negative biological indicator, 7 days earlier, not just one day.'
   ],
   cue: 'Non-steam positive spore test (dry heat, chemical vapor, ETO): always recall and quarantine on the first positive.',
   refs: [
     'SM-4',
     'SM-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 3,
   diff: 2,
   concept: 'positive-spore-test-first-step',
   sec: 'infect-monitoring',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0140',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Female, 39 years old, dental hygienist',
     cc: '"The gasket is fixed and one recheck passed—can we resume?" (today)',
     hx: [
       'Two consecutive positive spore tests on steam autoclave last week',
       'Packs since last negative test recalled and reprocessed',
       'Gasket replaced by technician'
     ],
     findings: [
       'Post-repair empty-chamber spore test 1: negative; control grew',
       'Printout and chemical indicator: normal'
     ]
   },
   stem: 'Under CDC guidance, what else should happen before using this sterilizer for patient instruments?',
   choices: [
     'Nothing else, because printouts and the first retest passed',
     'One more negative spore test using a full load',
     'Three consecutive negative spore tests using full loads',
     'Two more consecutive negative empty-chamber spore tests'
   ],
   answer: 3,
   fixed: false,
   ex: 'After a repeat positive spore test, CDC recommends recalling items since the last negative test, repairing the unit or correcting the exact cause, and passing biological indicators in three consecutive empty-chamber cycles before reuse. With one negative empty-chamber cycle already completed after gasket replacement, two more consecutive empty-chamber passes are still needed (1 + 2 = 3). The most tempting wrong answer is stopping now, which confuses repeat-positive recovery with a single-positive retest.',
   why: [
     'Confuses repeat-positive recovery with a single-positive retest; after two consecutive positives, one negative retest does not clear the sterilizer for patient care.',
     'Falls short on both count and chamber state: CDC advises three consecutive empty-chamber cycles, not two total tests or a loaded chamber.',
     'Uses the right count of three but the wrong chamber condition; CDC specifies empty-chamber sterilization cycles, not full instrument loads, for post-repair rechallenging.',
     "Correct. One empty-chamber cycle has passed after repair, so two more consecutive negative empty-chamber spore tests are needed to reach CDC's three-cycle protocol."
   ],
   cue: 'After repair for repeat positive: 3 straight empty-chamber spore tests (1 done + 2 to go).',
   refs: [
     'SM-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 3,
   diff: 3,
   concept: 'repeat-positive-recall',
   sec: 'infect-monitoring',
   phase: 'fu',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0141',
   lec: 'infect',
   type: 'mcq',
   fmt: 'except',
   stem: 'An oral surgery practice audits its unwrapped (flash) steam sterilization procedures against CDC guidance. Each of the following follows CDC recommendations EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Sterilizing a titanium dental implant unwrapped right before surgical placement',
     'Cleaning and drying a surgical elevator before the unwrapped cycle',
     'Checking mechanical monitors and adding a chemical indicator each cycle',
     'Transporting the unwrapped instrument aseptically straight to the treatment site'
   ],
   answer: 0,
   fixed: false,
   ex: 'CDC states that unwrapped (flash) sterilization is only for immediate use of non-implantable items and recommends against flash-sterilizing implantable devices because every implant should be quarantined until its biological indicator result is known. The most tempting wrong answer is the surgical elevator, which is critical, yet unwrapped immediate-use processing is acceptable when it is cleaned, dried, monitored, and carried aseptically—it just must never be stored unwrapped.',
   why: [
     'Correct. This is the exception: CDC advises against unwrapped (flash) sterilization of implantable devices, which call for a biological indicator and quarantine until results return.',
     'Consistent with CDC guidance: items entering an unwrapped cycle are cleaned and dried beforehand, and non-implantable instruments may be flash-sterilized if used immediately.',
     'Consistent with CDC guidance: mechanical monitors are checked and a chemical indicator is included during every unwrapped sterilization cycle.',
     'Consistent with CDC guidance: unwrapped sterilized items are transported aseptically directly to the point of use, never stored unwrapped.'
   ],
   cue: 'Unwrapped (flash): immediate use only, cleaned/dried/monitored/carried aseptically—never store criticals, never flash implants.',
   refs: [
     'SM-2',
     'IP-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 2,
   diff: 2,
   concept: 'implant-load-monitoring',
   sec: 'infect-monitoring',
   phase: 'prev',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0142',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Male, 56 years old, periodontist',
     cc: `"Why can't we use sterile water in the chair's reservoir for implants?" (today)`,
     hx: [
       '6-operatory clinic; independent bottle reservoirs',
       'Anti-retraction valves installed; chemical waterline treatment used',
       'Upcoming implant surgery at site 19'
     ],
     findings: [
       'Latest waterline test: 60 CFU/mL heterotrophic bacteria',
       'Reservoir filled fresh with sterile water each morning'
     ]
   },
   stem: 'Under CDC guidance, why is this setup unsuitable for implant surgery at site 19?',
   choices: [
     'Only sterile saline, not sterile water, may cool bone',
     "The unit's water pathway cannot be reliably sterilized",
     'Lines must first be flushed each morning to sterilize water',
     'Independent bottles cannot hold water under 500 CFU/mL'
   ],
   answer: 1,
   fixed: false,
   ex: "CDC defines implant surgery as an oral surgical procedure calling for sterile saline or sterile water delivered via sterile bypass tubing or a sterile bulb syringe. Even when an independent bottle starts sterile and output counts stay low at 60 CFU/mL, a conventional dental unit's internal water pathway cannot be reliably sterilized. The most tempting wrong answer is limiting surgery to sterile saline, yet CDC accepts either sterile solution.",
   why: [
     'Overstates the solution rule: CDC accepts either sterile saline or sterile water for oral surgical procedures, not saline exclusively.',
     "Correct. Because a conventional dental unit's internal water-bearing pathway cannot be reliably sterilized, even sterile water poured into its reservoir loses sterility before reaching the site.",
     'Overstates flushing: CDC found start-of-day flushing does not affect biofilm or even reliably reach 500 CFU/mL, so it cannot sterilize treatment water.',
     'Contradicted by both the 60 CFU/mL reading and CDC guidance; independent reservoirs fail alone against biofilm, but chemically treated systems can meet the 500 CFU/mL nonsurgical limit.'
   ],
   cue: "Surgery needs sterile fluid AND sterile delivery—even sterile water loses sterility inside a unit's lines.",
   refs: [
     'WL-7',
     'WL-6',
     'WL-4',
     'WL-2',
     'WL-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 3,
   diff: 2,
   concept: 'surgical-irrigant-delivery',
   sec: 'infect-waterlines',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0143',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Female, 36 years old, dental office manager',
     cc: '"Our waterlines passed after treatment—how do we monitor them now?" (today)',
     hx: [
       '5-operatory general practice; independent reservoir bottles',
       'Chemical germicide started 2 weeks ago after high counts',
       'No suspected patient infections or outbreaks'
     ],
     findings: [
       'Post-treatment heterotrophic output water: 180 to 260 CFU/mL',
       'Municipal faucet water: under 10 CFU/mL'
     ]
   },
   stem: 'Under CDC guidance, which ongoing waterline monitoring plan is appropriate?',
   choices: [
     'Test output water every month under a fixed CDC interval',
     'Culture lines every quarter for Legionella and Pseudomonas species',
     "Follow the unit or treatment maker's testing schedule",
     'Stop testing once independent bottles hold distilled water'
   ],
   answer: 2,
   fixed: false,
   ex: 'CDC sets no fixed weekly, monthly, or quarterly testing interval; instead, it advises consulting the manufacturer of the dental unit or waterline treatment product for the maintenance method and monitoring frequency. The most tempting wrong answer is monthly output testing under a CDC interval, which confuses manufacturer-set schedules (or state rules) with CDC guidance. Outside a suspected waterborne outbreak, routine cultures for Legionella or Pseudomonas are unnecessary, and distilled water alone does not eliminate biofilm.',
   why: [
     "Invents a federal schedule: CDC specifies no fixed testing frequency (monthly or otherwise), directing practices to follow the manufacturer's instructions.",
     'Confuses outbreak investigation with routine monitoring; CDC finds no rationale for routinely culturing Legionella or Pseudomonas outside a suspected waterborne outbreak.',
     'Correct. CDC directs dentists to follow the monitoring frequency recommended by the manufacturer of the dental unit or waterline treatment product.',
     'Source water quality does not control biofilm; CDC notes that filling an independent bottle with clean or distilled water alone will not stop biofilm contamination.'
   ],
   cue: 'Waterline monitoring: no fixed CDC interval—ask the unit or treatment maker; no routine Legionella testing.',
   refs: [
     'WL-3',
     'WL-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 2,
   diff: 2,
   concept: 'biofilm-remediation',
   sec: 'infect-waterlines',
   phase: 'fu',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0144',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Male, 29 years old',
     cc: `"I'm here for my routine cleaning, even with these itchy blisters." (2 days)`,
     hx: [
       'Diagnosed with chickenpox 2 days ago at urgent care',
       'No dental pain or swelling',
       'Hypertension; amlodipine 5 mg daily',
       'No known drug allergies'
     ],
     findings: [
       'Scattered vesicular lesions on face, neck, and arms',
       'Temperature 37.4°C, BP 126/80, pulse 78',
       'Routine prophylaxis and bitewings scheduled'
     ]
   },
   stem: 'Under CDC guidance, how should this appointment be managed?',
   choices: [
     'Proceed using Standard Precautions alone for routine care',
     'Replace Standard Precautions with Airborne Precautions during care',
     'Proceed under Contact Precautions alone in a side room',
     'Reschedule routine care after he is no longer contagious'
   ],
   answer: 3,
   fixed: false,
   ex: 'Chickenpox (varicella) calls for Airborne Precautions in addition to Standard Precautions because Standard Precautions alone cannot stop airborne spread. Since most dental offices are not equipped for Airborne Precautions, CDC advises postponing elective visits until the person stops being contagious (and referring urgent care to an equipped setting). The most tempting wrong answer is replacing Standard Precautions with Airborne Precautions, yet Transmission-Based Precautions are always added to Standard Precautions, never substituted for them.',
   why: [
     'Underestimates transmission risk: CDC uses Transmission-Based Precautions precisely when Standard Precautions alone cannot prevent spread, as with airborne infections like chickenpox.',
     'Misunderstands the two-tier model: Transmission-Based Precautions always supplement Standard Precautions and are never used instead of them.',
     'Selects the wrong tier and fails to reschedule: chickenpox calls for Airborne Precautions, which routine dental offices are generally not built to provide.',
     'Correct. Because this visit is non-urgent and dental offices typically lack Airborne Precautions capability, CDC advises rescheduling until the patient is no longer infectious.'
   ],
   cue: 'Transmission-Based Precautions add to (never replace) Standard; airborne non-urgent visit = reschedule until noninfectious.',
   refs: [
     'SP-5',
     'SP-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 3,
   diff: 2,
   concept: 'standard-precautions-elements',
   sec: 'infect-chain',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0145',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Female, 38 years old, dental office manager',
     cc: '"Can we return this opened multidose vial to the medication room?" (just now)',
     hx: [
       'Dated 5 days ago; no manufacturer date specified',
       "Kept inside operatory 2 during one patient's visit",
       'Each dose used a fresh needle, syringe, and alcohol wipe'
     ],
     findings: [
       'Half the vial remains; clear, no debris',
       'Next patient in 10 minutes'
     ]
   },
   stem: 'Under CDC safe injection practices, how should this vial be handled?',
   choices: [
     "Discard it immediately after that patient's visit ends",
     'Return it to central storage for 23 more days',
     "Keep it in operatory 2 for today's remaining patients",
     "Label and save it for that patient's next appointment"
   ],
   answer: 0,
   fixed: false,
   ex: 'Although an opened multidose vial kept in a centralized medication area is discarded within 28 days (leaving 28 − 5 = 23 days here), entering the immediate patient treatment area changes the rule. Under CDC safe injection practices, a multidose vial brought into an operatory becomes single-patient only and should be discarded right after use. The most tempting wrong answer is returning it to central storage for the remaining 23 days, which applies the 28-day clock without accounting for operatory exposure.',
   why: [
     'Correct. Bringing a multidose vial into the operatory limits it to that one patient and calls for discarding it right after use, regardless of remaining days or clean draw technique.',
     'Applies the 28-day clock (28 − 5 = 23 days left) incorrectly; that window applies only to shared vials kept strictly inside a centralized medication area, outside operatories.',
     'Violates both practices: shared multidose vials belong outside operatories in a central area, and one brought into a treatment room should not be used on subsequent patients.',
     'Goes beyond single-visit use: CDC directs that a multidose vial entering the immediate treatment area be discarded right after use rather than stored for a later appointment.'
   ],
   cue: 'Multidose vial enters operatory = single patient, toss right after the visit (even before day 28).',
   refs: [
     'SP-7',
     'SP-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 2,
   diff: 2,
   concept: 'safe-injection-practices',
   sec: 'infect-chain',
   phase: 'prev',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0146',
   lec: 'infect',
   type: 'mcq',
   fmt: 'except',
   stem: 'A dental clinic reviews its hand-hygiene habits for staff wearing latex gloves. Each of the following agrees with CDC guidance EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Trimming fingernails short and filing their edges smooth',
     'Adding fresh soap to a half-empty dispenser',
     'Avoiding artificial nails when caring for high-risk patients',
     'Saving petroleum-based hand lotions until the workday ends'
   ],
   answer: 1,
   fixed: false,
   ex: 'CDC advises against adding soap or lotion to a partially empty dispenser—known as topping off—as a Category IA recommendation. The most tempting wrong answer is saving petroleum-based lotion until the end of the workday, which sounds overly cautious yet follows CDC guidance because petroleum and other oil emollients weaken latex gloves and raise their permeability. Short, smooth nails and avoiding artificial nails with high-risk patients are also recommended.',
   why: [
     'Agrees with CDC guidance: keeping fingernails short with smooth, filed edges supports thorough cleaning and helps prevent glove tears.',
     'Correct. This is the exception: CDC advises never topping off a partially empty soap or lotion dispenser.',
     'Agrees with CDC guidance: artificial nails or extenders are not worn when treating high-risk patients and are generally discouraged.',
     'Agrees with CDC guidance: petroleum- or oil-based lotions weaken latex gloves and raise permeability, so they are restricted to the end of the workday.'
   ],
   cue: "Hands & gloves: short smooth nails, no fake nails for high-risk, oil lotions at day's end, never top off soap.",
   refs: [
     'HH-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 1,
   diff: 1,
   concept: 'hand-hygiene-method',
   sec: 'infect-hands-ppe',
   phase: 'prev',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0147',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Female, 29 years old, dental hygienist',
     cc: '"My hands itch and break out the day after work." (3 weeks)',
     hx: [
       'Switched to a new brand of nitrile gloves 1 month ago',
       'Performs cleanings and radiographs only; steam sterilization only',
       'No food allergies; takes a daily multivitamin; nonsmoker'
     ],
     findings: [
       'Red, scaly rash confined to hands and wrists at cuff line',
       'No hives or facial swelling',
       'Positive skin patch test'
     ]
   },
   stem: 'Which exposure best explains this positive patch-test result?',
   choices: [
     'Uncured methacrylate resin during routine scaling',
     'Glutaraldehyde vapor from the steam autoclave',
     'Chemical accelerators inside the nitrile gloves',
     'Latex proteins inside the nitrile gloves'
   ],
   answer: 2,
   fixed: false,
   ex: 'A red, scaly rash confined to the glove contact area that begins the next day and produces a positive patch test indicates delayed (type IV) allergic contact dermatitis. Rubber-processing accelerators are used to manufacture nitrile, neoprene, and latex gloves, so switching away from latex does not eliminate them. The tempting wrong answer is latex proteins, which are absent from nitrile gloves and cause immediate, IgE-mediated (type I) reactions rather than delayed patch-test-positive dermatitis.',
   why: [
     'Methacrylates cause type IV contact allergy, but her duties involve only cleanings and radiographs rather than uncured resin.',
     'Glutaraldehyde can cause type IV allergy, but this office uses steam autoclaves rather than liquid chemical sterilants.',
     'Correct. Type IV allergic contact dermatitis is diagnosed by patch testing and commonly stems from accelerators in nitrile, latex, or neoprene gloves.',
     'Nitrile and vinyl gloves contain no natural rubber latex proteins, and latex proteins trigger immediate type I allergy rather than delayed patch-test reactions.'
   ],
   cue: 'Delayed cuff-line rash + positive patch test = type IV; accelerators hide in nitrile and neoprene too.',
   refs: [
     'LX-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 3,
   diff: 2,
   concept: 'latex-reaction-types',
   sec: 'infect-hands-ppe',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0148',
   lec: 'infect',
   type: 'mcq',
   stem: "After a crown preparation, blood soaks through the sleeve of an assistant's reusable clinic lab coat. She plans to wear it to reception to check out the patient before changing. Under OSHA's Bloodborne Pathogens standard, which action is required?",
   choices: [
     'Remove it inside the work area for employer laundering',
     'Remove it before leaving the work area to launder at home',
     'Wear it to reception, then place it in employer laundering',
     'Blot the sleeve and wear it until her lunch break'
   ],
   answer: 0,
   fixed: false,
   ex: 'Protective clothing penetrated by blood must be changed immediately or as soon as feasible, and OSHA requires all PPE to be removed before leaving the work area and cleaned or laundered by the employer at no cost. The tempting wrong answer removes the coat before entering reception but sends it home for laundering; employees must not be tasked with laundering contaminated PPE themselves.',
   why: [
     'Correct. Blood-penetrated PPE is removed promptly before exiting the work area, and OSHA places cleaning and laundering on the employer at no cost.',
     "Removing the coat before leaving the work area is right, but laundering PPE is the employer's legal duty, not the employee's responsibility at home.",
     'Employer laundering is right, but OSHA forbids wearing PPE outside the work area, including to a patient reception desk.',
     'Waiting until lunch violates the rule to change protective clothing immediately or as soon as feasible once blood penetrates it.'
   ],
   cue: 'Blood through a coat: change now, leave it in the work area, employer launders free.',
   refs: [
     'PPE-5',
     'PPE-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK7',
   cog: 2,
   diff: 2,
   concept: 'ppe-employer-duty',
   sec: 'infect-hands-ppe',
   phase: 'prof',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0149',
   lec: 'infect',
   type: 'mcq',
   stem: 'Between two routine visits with no visible blood on any item, an assistant turns over the operatory. Under CDC guidance, which item requires cleaning followed by an EPA-registered hospital disinfectant?',
   choices: [
     'Plastic-covered light handle, clean beneath an intact barrier',
     'Uncovered chairside keyboard touched by gloved hands',
     'Unsoiled blood pressure cuff used on intact skin',
     'Painted operatory wall without visible dust or soil'
   ],
   answer: 1,
   fixed: false,
   ex: 'An uncovered chairside keyboard is a clinical contact surface touched by gloved hands, so after each patient CDC advises cleaning it first and then applying a low- to intermediate-level EPA-registered hospital disinfectant. The tempting wrong answer is the unsoiled blood pressure cuff; under CDC guidance, a noncritical item that touches only intact skin and is not visibly soiled usually needs only cleaning, whereas visible soil calls for cleaning plus disinfection.',
   why: [
     'A surface under an intact barrier needs cleaning and disinfecting between patients only if inadvertent contamination is visible after removal.',
     'Correct. Clinical contact surfaces without a barrier, including chairside computers, are cleaned and disinfected after each patient with an EPA-registered hospital disinfectant.',
     'Under CDC guidance, a noncritical intact-skin item without visible soil usually requires only cleaning, unlike a visibly soiled one or blood-contaminated item.',
     'Housekeeping surfaces such as walls, blinds, and curtains are cleaned only when visibly dusty or soiled rather than after every routine visit.'
   ],
   cue: 'Unbarriered clinical contact = clean + disinfect every patient; intact barrier (clean) or unsoiled wall/cuff = skip disinfecting.',
   refs: [
     'ES-1',
     'ES-2',
     'ES-3',
     'IP-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 3,
   diff: 2,
   concept: 'clinical-contact-surface-disinfection',
   sec: 'infect-surfaces',
   phase: 'prev',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0150',
   lec: 'infect',
   type: 'mcq',
   stem: 'During a prosthodontic visit, an assistant brings a used wax bite registration and a stainless-steel face-bow fork into the laboratory. Under CDC guidance, how should the face-bow fork be processed before its next clinical use?',
   choices: [
     'Disinfect immediately with an HIV/HBV hospital wipe',
     'Clean, then process with high-level liquid disinfection',
     'Clean, then disinfect with a tuberculocidal product and rinse',
     'Clean, then heat-sterilize it before reuse'
   ],
   answer: 3,
   fixed: false,
   ex: 'A stainless-steel face-bow fork is a heat-tolerant intraoral item, so CDC recommends cleaning and heat-sterilizing it before reuse, just like reusable metal impression trays. The tempting wrong answer is cleaning, tuberculocidal disinfection, and rinsing; that intermediate-level protocol applies to prosthodontic materials such as wax bite registrations and impressions, not to heat-tolerant metal items.',
   why: [
     'Wiping alone skips cleaning, and a low-level disinfectant is inadequate for an intraoral heat-tolerant item.',
     'High-level liquid disinfection is only a minimum fallback for heat-sensitive semicritical items when no heat-tolerant or disposable option exists.',
     'Cleaning, tuberculocidal (intermediate-level) disinfection, and rinsing apply to the wax bite registration and impressions, not to heat-tolerant metal items.',
     'Correct. Heat-tolerant items used in the mouth, such as face-bow forks and metal impression trays, are cleaned and heat-sterilized.'
   ],
   cue: 'Metal tray or face-bow fork = heat-sterilize; impressions and wax bites = clean, tuberculocidal, rinse.',
   refs: [
     'ES-4',
     'IP-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK3',
   cog: 2,
   diff: 2,
   concept: 'lab-case-disinfection',
   sec: 'infect-surfaces',
   phase: 'prev',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0151',
   lec: 'infect',
   type: 'mcq',
   fmt: 'except',
   stem: "A city's boil-water advisory is active during clinic hours. Under CDC guidance, each of the following practices is acceptable EXCEPT one. Which is the EXCEPTION?",
   choices: [
     'Having patients rinse with bottled or distilled water',
     'Using equipment fed by an isolated water source',
     'Using alcohol-based hand rub on hands without visible soil',
     'Using antimicrobial soap and tap water on soiled hands'
   ],
   answer: 3,
   fixed: false,
   ex: 'While a boil-water advisory is active, public water must not be used for dental treatment, patient rinsing, or handwashing, even alongside antimicrobial soap. Visibly soiled hands are washed with bottled water and soap or cleaned with an antiseptic towelette instead. The tempting wrong answer is using equipment fed by an isolated water source, which CDC explicitly allows because it is disconnected from the municipal system.',
   why: [
     'Acceptable: bottled or distilled water is recommended for patient rinsing until the advisory is lifted.',
     'Acceptable: restrictions on public water do not apply to equipment whose water supply is isolated from the municipal system.',
     'Acceptable: waterless products such as alcohol-based hand rubs are recommended when hands are not visibly soiled.',
     'Correct. Public tap water cannot be used for handwashing during an active advisory; visibly soiled hands require bottled water with soap or an antiseptic towelette.'
   ],
   cue: 'Active boil-water advisory: zero public water for care, rinsing, or hands; isolated sources can still run.',
   refs: [
     'WL-8'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC51',
   fk: 'FK7',
   cog: 2,
   diff: 2,
   concept: 'boil-water-advisory',
   sec: 'infect-waterlines',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0152',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Male, 31 years old, dental assistant',
     cc: '"I poked my thumb on a used scaler during cleanup." (30 minutes ago)',
     hx: [
       'Completed hepatitis B vaccine series',
       'Seasonal allergies; cetirizine (Zyrtec®) 10 mg daily',
       'Nonsmoker'
     ],
     findings: [
       'Superficial puncture on left thumb pad; wound washed',
       'Source patient has unknown bloodborne status and consents to testing'
     ]
   },
   stem: "The assistant consents to a baseline blood draw today but declines HIV testing for now. Under OSHA's Bloodborne Pathogens standard, what is the minimum time the employer must keep that sample?",
   choices: [
     '72 hours',
     '10 working days',
     '90 days',
     '3 years'
   ],
   answer: 2,
   fixed: true,
   ex: "Under OSHA's Bloodborne Pathogens standard, if an exposed employee agrees to baseline blood collection but not yet to HIV testing, the sample must be preserved for at least 90 days in case the employee chooses testing later. The tempting wrong answer is 72 hours, which is the window for starting antiretroviral HIV post-exposure prophylaxis rather than storing a baseline blood sample.",
   why: [
     '72 hours is the window to start antiretroviral HIV post-exposure prophylaxis (the sooner the better), not the hold period for a baseline blood sample.',
     "10 working days is OSHA's deadline to offer the hepatitis B vaccine series after an employee's initial assignment, not sample storage.",
     'Correct. OSHA requires keeping a consented baseline blood sample for at least 90 days if the employee declines HIV testing initially.',
     "3 years is OSHA's retention period for bloodborne pathogens training records, not for a stored baseline blood sample."
   ],
   cue: 'Baseline draw saved without HIV test = hold at least 90 days. HIV PEP = start within 72 hours.',
   refs: [
     'BE-5',
     'HIV-3',
     'IM-1',
     'OS-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK7',
   cog: 2,
   diff: 2,
   concept: 'post-exposure-evaluation-duties',
   sec: 'infect-exposure',
   phase: 'prof',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0153',
   lec: 'infect',
   type: 'mcq',
   pbox: {
     patient: 'Female, 26 years old, dental assistant',
     cc: '"I declined the hepatitis B shots at hire, but I want them now." (today)',
     hx: [
       'Hired 18 months ago; routine blood exposure; completed initial training',
       'Signed OSHA declination on file; no prior hepatitis B shots or contraindications',
       'Influenza vaccine last fall'
     ],
     findings: [
       'Continues assisting in restorative operatories'
     ]
   },
   stem: "Under OSHA's Bloodborne Pathogens standard, how must the employer respond?",
   choices: [
     "Wait to offer the series until next year's training",
     'Provide the series to her now at no cost',
     'Offer the series only if she covers the fee',
     'Require antibody prescreening before the first dose'
   ],
   answer: 1,
   fixed: false,
   ex: "Signing OSHA's declination statement does not permanently waive coverage: while the employee remains covered under the standard, an employer must make the hepatitis B series available at no cost when the employee later decides to accept it. The tempting wrong answer is requiring her to cover the fee, assuming her initial refusal forfeited free employer-provided vaccination.",
   why: [
     "She has already completed bloodborne pathogens training and should be given the vaccine at that time, not deferred until next year's training.",
     "Correct. An employee who initially declined and later accepts while still covered under OSHA's standard must receive the series at no cost.",
     'Initial refusal does not shift the expense to the employee; vaccination remains free while covered by the standard.',
     'OSHA forbids requiring a prescreening test before giving an employee the hepatitis B vaccine.'
   ],
   cue: 'Declined HBV at hire? You can change your mind later — still free while covered, no prescreening.',
   refs: [
     'IM-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK7',
   cog: 2,
   diff: 1,
   concept: 'osha-hbv-vaccine-offer',
   sec: 'infect-vaccination',
   phase: 'prof',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0154',
   lec: 'infect',
   type: 'mcq',
   stem: `An assistant checks two hazardous chemical bottles in the supply closet: bottle A carries the signal word "Danger" and bottle B carries the signal word "Warning." Under OSHA's Hazard Communication standard, what does this difference mean?`,
   choices: [
     'Bottle A poses a more severe hazard than bottle B',
     'Bottle B poses a more severe hazard than bottle A',
     'Bottle A requires a safety data sheet; bottle B does not',
     'Bottle B requires staff training on arrival; bottle A does not'
   ],
   answer: 0,
   fixed: false,
   ex: `Under OSHA's Hazard Communication standard, the label signal word "Danger" identifies the more severe hazards, while "Warning" identifies the less severe hazards. The tempting wrong answer reverses the two words. Both products are hazardous chemicals, so both require a readily accessible safety data sheet every shift and employee training when a new hazard enters the work area.`,
   why: [
     `Correct. Under OSHA's Hazard Communication standard, "Danger" denotes the more severe hazards and "Warning" denotes the less severe ones.`,
     'This flips the two signal words: "Warning" marks the less severe hazards, whereas "Danger" marks the more severe ones.',
     'Every hazardous chemical requires a safety data sheet accessible during each work shift, regardless of signal word.',
     `Training is required for every new chemical hazard entering employees' work areas, regardless of whether its label says "Danger" or "Warning."`
   ],
   cue: 'HazCom signal words: Danger = more severe, Warning = less severe; both need SDS and training.',
   refs: [
     'OS-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK3',
   cog: 1,
   diff: 1,
   concept: 'hazard-communication',
   sec: 'infect-osha',
   phase: 'prof',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0155',
   lec: 'infect',
   type: 'mcq',
   stem: "During a routine inspection in March 2026, a general dental office on the city sewer discovers that its amalgam separator, installed in 2015, is malfunctioning. Under the EPA's dental effluent rule, what must the office do?",
   choices: [
     'Leave it unrepaired until June 14, 2027, as grandfathered',
     'Repair or replace it promptly, within 10 calendar days',
     'Repair or replace it promptly, within 10 business days',
     'Wait to replace it until the canister hits maximum fill'
   ],
   answer: 2,
   fixed: false,
   ex: 'A separator installed before June 14, 2017 is deemed to meet the ANSI/ADA 108 or ISO 11143 standard until replacement or June 14, 2027, whichever comes first, but it is never exempt from inspection, repair, or replacement rules. Once a malfunction is discovered, the EPA rule requires repair or replacement as soon as possible and no later than 10 business days afterward. The tempting wrong answer keeps the 10-day number but changes business days to calendar days.',
   why: [
     'Grandfathered status covers design-standard and sizing compliance until replacement or June 14, 2027, not skipping maintenance or malfunction repair.',
     'The deadline is counted in business days, not calendar days.',
     'Correct. A malfunctioning separator must be repaired or replaced as soon as possible, and within 10 business days of discovery, even if grandfathered.',
     'Replacing the amalgam-retaining unit at maximum fill (or per manufacturer schedule) is routine upkeep, not a reason to defer repairing a broken separator.'
   ],
   cue: 'EPA separator broken: fix or replace in 10 BUSINESS days; grandfathered units still need inspection and repair.',
   refs: [
     'WA-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK3',
   cog: 3,
   diff: 3,
   concept: 'amalgam-separator-rule',
   sec: 'infect-waste',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-infect-0156',
   lec: 'infect',
   type: 'mcq',
   fmt: 'not',
   stem: 'After extracting tooth 19, which has a large amalgam restoration, the dentist separates it from gauze and cotton rolls. Under CDC guidance, which action is NOT acceptable?',
   choices: [
     'Returning it to the patient upon request',
     'Putting it in regulated medical waste for incineration',
     'Sending it to a commercial metal recycler',
     'Shipping it hydrated in a biohazard-labeled lab container'
   ],
   answer: 1,
   fixed: false,
   ex: 'Extracted teeth count as regulated medical waste unless given back to the patient, and CDC advises keeping teeth with amalgam out of regulated medical waste destined for incineration. The tempting wrong answer is returning the tooth to the patient, which is permitted on request. Commercial metal recyclers may accept teeth with amalgam, and teeth sent to a dental lab or school travel cleaned and hydrated in a leakproof biohazard-labeled container.',
   why: [
     'Acceptable: extracted teeth may be given back to the patient upon request rather than discarded as regulated medical waste.',
     'Correct. Teeth containing amalgam must not be placed into regulated medical waste destined for incineration.',
     'Acceptable: commercial metal recyclers may accept extracted teeth containing amalgam.',
     'Acceptable: teeth transported to a laboratory or educational institution are cleaned and kept hydrated in a leakproof, biohazard-labeled container.'
   ],
   cue: 'Extracted tooth with amalgam: never incinerate in medical waste; returning to patient is allowed.',
   refs: [
     'WA-5',
     'WA-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK3',
   cog: 2,
   diff: 2,
   concept: 'regulated-waste-definition',
   sec: 'infect-waste',
   phase: 'prev',
   added: '2026-12-26',
   checked: null
 },
];

const cases = [
  { id: "c-infect-0001", units: ["infect"],
    box: {"patient":"Female, 27 years old, dental assistant","cc":"\"I stuck my finger with the anesthetic needle while I was breaking down the tray.\" (a few minutes ago)","hx":["Hypothyroidism","Levothyroxine 75 µg daily","Hepatitis B vaccine: 3 doses completed in 2022 in dental assisting school; anti-HBs 6 weeks after the last dose: 86 mIU/mL","Tdap 2022; influenza vaccine this October","No known drug allergies","Nonsmoker; 2 years at this practice"],"findings":["Puncture wound on the pad of the left index finger through a torn exam glove; small bead of blood","Device: 27-gauge long needle on a reusable aspirating syringe, used minutes earlier for an inferior alveolar nerve block","Source patient: male, 52 years old; chronic hepatitis C on his health history, not treated; HBsAg and HIV status unknown; consents to testing","BP 124/78, pulse 96"]},
    stim: [], items: ["b-infect-0101","b-infect-0102","b-infect-0103"], beats: {}, added: ADDED, checked: R1x2 },

  { id: "c-infect-0002", units: ["infect"],
    box: {"patient":"Female, 41 years old, dental assistant and the practice's infection-control coordinator","cc":"\"The mail-in lab just called: this week's spore test from autoclave B grew.\" (this morning)","hx":["Four-dentist general practice, 14 operatories, about 90 patients a day","Two tabletop gravity-displacement steam autoclaves, A and B","Spore tests weekly on each sterilizer through a mail-in service; autoclave B's last negative test was 8 days before this one","Packs labeled with the date and the sterilizer; event-related shelf life","Pouches are stacked flat in the trays on busy days; one assistant out on leave for 3 weeks"],"findings":["Autoclave B biological indicator (Geobacillus stearothermophilus): growth; the unprocessed control from the same lot also grew","Autoclave B printouts for the week: cycle time, temperature and pressure in range","Internal multiparameter chemical indicators in the week's packs: all changed as expected","Autoclave A: this week's spore test negative"]},
    stim: [], items: ["b-infect-0104","b-infect-0105","b-infect-0106"], beats: {}, added: ADDED, checked: R3 },

  { id: "c-infect-0003", units: ["infect"],
    box: {"patient":"Male, 48 years old, general dentist and practice owner","cc":"\"Our first waterline test results came back, and I'm not sure what they mean for this week.\" (yesterday)","hx":["Solo general practice, 5 operatories; dental units 9 years old, fitted with anti-retraction valves","Independent reservoir bottles on each unit, filled each morning with municipal tap water","Each line flushed for 2 minutes at the start of the day; lines flushed 20-30 seconds between patients; no chemical waterline treatment in use","Thursday: surgical extraction of tooth 17 with a flap and bone removal"],"findings":["In-office test kit, operatory 3 air/water syringe: 2,400 CFU/mL heterotrophic bacteria","In-office test kit, operatory 3 high-speed handpiece line: 1,800 CFU/mL","Municipal tap water from the sterilization-room faucet: under 10 CFU/mL","No boil-water advisory in effect"]},
    stim: [], items: ["b-infect-0107","b-infect-0108","b-infect-0109"], beats: {}, added: ADDED, checked: R1x2 }
];

module.exports = { items, cases };
