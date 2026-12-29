// Oral and maxillofacial surgery, infection and trauma (U13): the items and cases of blueprint.json (T-21 part B,
// 2026-12-16), drafted by helper agents from the fact records and checked by fresh checker agents
// (docs/boards/verify/oms-r1 on). Every key traces to the fact ids in `refs`.
const ADDED = '2026-12-16';
const R1x1 = {"on":"2026-12-16","by":"claude checker x1, stage 4 (verify/oms-r1; not high-risk)","round":1};
const R1x2 = {"on":"2026-12-16","by":"claude checker x2, stage 4 (verify/oms-r1)","round":1};
const R2 = {"on":"2026-12-16","by":"claude checker x2, stage 4b (verify/oms-r2)","round":2};
const R3 = {"on":"2026-12-16","by":"claude checker x2, stage 4b (verify/oms-r3)","round":3};
const R4 = {"on":"2026-12-22","by":"claude checker x2, stage 4b (verify/oms-r4)","round":4};
const R5 = {"on":"2026-12-22","by":"claude checker x2, stage 4b (verify/oms-r5)","round":5};
const ADDED2 = '2026-12-22'; // the three that replace 0123, 0133 and 0137
const BASE = {
  lec: 'oms', type: 'mcq',
  ov: { inbde: 'DoD2018/CG2026' },
  added: ADDED, checked: null
};

const items = [
  { ...BASE,
    id: "b-oms-0101",
    case: "c-oms-0001",
    phase: "dx",
    checked: R1x2,
    stem: "Reading the panoramic description of tooth 17's depth against tooth 18 and the space in front of the ramus, what is its Pell and Gregory position and class?",
    choices: ["Position A, class II","Position B, class II","Position B, class I","Position C, class III"],
    answer: 1,
    fixed: false,
    ex: "Tooth 17's highest point sits below the occlusal plane of tooth 18 but above its cervical line, which is position B, and the space between the ramus and tooth 18 is narrower than tooth 17's crown, which is class II. The tempting wrong answer is position B, class I, from reading the depth correctly but taking any visible space behind tooth 18 as room for the crown; class I needs enough space for the whole crown.",
    why: ["Reads the depth wrong: position A needs the highest point at or above the second molar's occlusal plane, and tooth 17 lies below it.","Correct. Below tooth 18's occlusal plane but above its cervical line is position B, and ramus space smaller than the crown's mesiodistal width is class II.","Reads the ramus space wrong: class I needs room for the whole third molar crown, and his space is less than its width.","Overstates both: position C lies below the second molar's cervical line and class III puts most of the crown inside the ramus; neither fits."],
    cue: "Pell and Gregory: the letter is depth against the second molar (A at the occlusal plane, B above its cervical line, C below), the number is ramus room (I fits, II short, III in the ramus).",
    refs: ["TMX-6"],
    cc: "CC32",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "pell-gregory-classification",
    sec: "oms-third-molars"
  },
  { ...BASE,
    id: "b-oms-0102",
    case: "c-oms-0001",
    phase: "plan",
    checked: R1x2,
    stem: "Given the root and canal findings on his panoramic radiograph, which next imaging step does the AAOMS review support before surgery on tooth 17 is planned?",
    choices: ["Repeat the panoramic radiograph in 6 months to see whether the signs change","A periapical radiograph of tooth 17 to confirm the two panoramic signs","No further imaging; the two signs already confirm root contact with the canal","A cone-beam CT to show the canal's position against the roots in three planes"],
    answer: 3,
    fixed: false,
    ex: "Darkening of the roots and interruption of the canal's white line are panoramic signs of a close root-to-canal relation, and a cone-beam CT is used when such signs suggest contact, to show the canal in three planes and plan removal, coronectomy or monitoring. The tempting wrong answer is no further imaging, but panoramic signs have a poor positive predictive value (about 30-70%), so they raise suspicion without confirming contact. The CBCT plans the approach; the AAOMS review found no substantive evidence that routine CBCT itself lowers nerve injury.",
    why: ["Delays the decision: a second two-dimensional view shows the same projection, while planning needs the canal's position in three planes.","Swaps one two-dimensional view for another: a periapical image cannot show where the canal runs in three planes, which is what the approach depends on.","Overreads the signs: panoramic signs have high specificity but a poor positive predictive value (about 30-70%), so they suggest contact without confirming it.","Correct. When panoramic signs such as root darkening or an interrupted canal wall suggest contact, a CBCT shows the canal in three planes to plan the approach."],
    cue: "Panoramic signs flag the nerve; CBCT maps the canal in three planes to plan the surgery, not to prevent injury by itself.",
    refs: ["TMX-9","TMX-10"],
    cc: "CC32",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "ian-proximity-third-molar",
    sec: "oms-third-molars",
    hy: "Third molar risk to the inferior alveolar nerve (panoramic signs, the CBCT that follows, coronectomy) is the third molar topic the exam weights most."
  },
  { ...BASE,
    id: "b-oms-0103",
    case: "c-oms-0001",
    phase: "plan",
    checked: R1x2,
    stem: "Further imaging confirms his roots lie in direct contact with the canal; tooth 17 is not mobile and has no acute infection. Which procedure does AAOMS say to consider to remove the source of his pericoronitis while limiting the risk to the inferior alveolar nerve?",
    choices: ["Coronectomy of tooth 17","Surgical removal with lingual flap retraction","Operculectomy over tooth 17","Observation with no further review"],
    answer: 0,
    fixed: false,
    ex: "He has had two episodes of pericoronitis, so tooth 17 still needs removing, but his roots lie against the canal; AAOMS says to consider coronectomy in exactly that case, taking the crown and leaving the roots near the nerve, as an alternative rather than a standard of care. Coronectomy fits him because the tooth is neither mobile nor acutely infected, the conditions that exclude it. The tempting wrong answer is full removal with lingual retraction, but that guards the lingual nerve, and extracting the whole tooth still disturbs the roots that touch the canal.",
    why: ["Correct. With roots against the canal and a tooth that still needs removal, AAOMS says to consider coronectomy: the crown comes off and those roots stay.","This removes the source but not the risk: lingual retraction guards the lingual nerve, and removing the roots disturbs them at the canal.","This treats only the soft tissue: excising the flap leaves the tooth, the source of the problem, in place.","Two episodes of pericoronitis mean the tooth still needs removal, and leaving it with no review removes no source."],
    cue: "Roots hugging the canal: take the crown, leave the roots, unless the tooth is mobile or acutely infected.",
    refs: ["TMX-12","TMX-10"],
    cc: "CC32",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "ian-proximity-third-molar",
    sec: "oms-third-molars"
  },
  { ...BASE,
    id: "b-oms-0104",
    case: "c-oms-0001",
    phase: "fu",
    checked: R1x2,
    stem: "One week after the surgery he reports numbness of his left lower lip and chin. Following the reviews by Sarikov 2014 and Tank 2025, what is the best next step?",
    choices: ["Refer now for microsurgical repair, since early repair gives the best recovery","Reassure him that it is temporary and needs no further testing or review","Record it with neurosensory testing now, review it, and refer if it persists","Wait 6 months before any testing, since only then is it called permanent"],
    answer: 2,
    fixed: false,
    ex: "Altered sensation after third molar surgery should be assessed and documented early with structured neurosensory tests, then followed, with referral for specialist evaluation if it does not resolve over the following weeks. Most such injuries are temporary, which makes reassurance alone tempting, but a deficit lasting past 6 months is considered permanent, so it must be recorded and tracked rather than left. For numbness first reported after surgery, as his was, microsurgery is weighed when there is no recovery by about 3 months.",
    why: ["Moves too fast: microsurgery is considered when there is no recovery by about 3 months, and the 48-hour repair window applies to a nerve compromised during root canal treatment.","Skips the record: most injuries are temporary, but some persist past 6 months and become permanent, so sensation is tested, documented and followed.","Correct. Structured neurosensory testing documents the deficit now, and referral follows if the altered sensation does not resolve.","Confuses the definition with the timing: 6 months is when a deficit counts as permanent, while testing belongs at the first report and referral comes far sooner."],
    cue: "Numb lip after surgery: test and document now, refer if it is not resolving, think surgery at about 3 months.",
    refs: ["NVI-6","NVI-1"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "nerve-injury-followup",
    sec: "oms-complications"
  },
  { ...BASE,
    id: "b-oms-0105",
    case: "c-oms-0002",
    phase: "plan",
    checked: R1x2,
    stem: "His dentist plans an uncomplicated extraction of tooth 30. How should his warfarin be managed?",
    choices: ["Stop warfarin 5 days before the extraction and resume it the day after","Continue his usual warfarin dose and control bleeding with local measures","Halve his warfarin dose for 3 days before and resume the full dose after","Delay the extraction until his physician lowers his INR to below 2.0"],
    answer: 1,
    fixed: false,
    ex: "His INR this morning is 2.8, under the 3.5 at or below which an uncomplicated extraction goes ahead without changing warfarin, and continuing it has not been shown to raise bleeding compared with stopping or adjusting it. Bleeding is controlled locally with pressure, a hemostatic agent, sutures or tranexamic acid. The tempting wrong answer is stopping warfarin for a few days, which gains nothing in bleeding and exposes a mechanical valve to thromboembolism and stroke.",
    why: ["Treats warfarin as something to stop before surgery; continuing it did not raise bleeding versus stopping, and stopping risks thromboembolism, stroke and MI, which generally outweigh prolonged bleeding.","Correct. With the INR at 3.5 or less (his is 2.8), a simple extraction proceeds on his usual warfarin dose, with pressure, hemostatic agents, sutures or tranexamic acid for bleeding.","Assumes a lower dose makes the extraction safer; modifying the dose gave no less bleeding than continuing the regular dose.","Sets the target too low; an INR of 2.8 is within the 3.5-or-less range for a simple extraction, so neither a delay nor an INR change is needed."],
    cue: "INR 3.5 or less: keep the warfarin, bring the gauze, sutures and hemostatic agent.",
    refs: ["AC-1","AC-5"],
    cc: "CC32",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "antithrombotics-before-extraction",
    sec: "oms-preop",
    hy: "The medically complex extraction the INBDE asks most: warfarin continued at INR 3.5 or less and antiplatelets never stopped by the dentist, with bleeding controlled locally."
  },
  { ...BASE,
    id: "b-oms-0106",
    case: "c-oms-0002",
    phase: "plan",
    checked: R1x2,
    stem: "Which antibiotic premedication, if any, should he take before tooth 30 is extracted?",
    choices: ["No antibiotic premedication is indicated before the extraction","Cephalexin 2 g by mouth 30-60 minutes before","Clindamycin 600 mg by mouth 30-60 minutes before","Azithromycin 500 mg by mouth 30-60 minutes before"],
    answer: 3,
    fixed: false,
    ex: "A prosthetic heart valve is one of the conditions for which the AHA suggests prophylaxis, so he needs a single dose 30-60 minutes before the extraction. His penicillin reaction was hives and lip swelling (urticaria and angioedema), which rules out any cephalosporin, and clindamycin is no longer recommended, leaving azithromycin 500 mg among the oral alternatives. The most tempting wrong answer is cephalexin, the usual alternative for a penicillin allergy, but not after urticaria or angioedema.",
    why: ["Misses the valve; a prosthetic cardiac valve is among the conditions for which prophylaxis is suggested.","Picks the usual penicillin-allergy alternative; a cephalosporin is not used after anaphylaxis, angioedema or urticaria with penicillin, and his reaction was hives with swollen lips.","Recalls an older regimen; clindamycin is no longer recommended for dental prophylaxis because of more frequent and severe reactions, including fatal C. difficile infection.","Correct. With a prosthetic valve and hives and angioedema from penicillin, azithromycin 500 mg by mouth 30-60 minutes before is a listed alternative that avoids a cephalosporin."],
    cue: "Valve: premedicate. Hives or swelling with penicillin: no cephalosporin. Clindamycin is out. Azithromycin fits.",
    refs: ["IE-5","IE-2","IE-7","IE-6"],
    cc: "CC32",
    fk: "FK6",
    cog: 3,
    diff: 3,
    concept: "ie-prophylaxis-regimen",
    sec: "oms-preop"
  },
  { ...BASE,
    id: "b-oms-0107",
    case: "c-oms-0002",
    phase: "fu",
    checked: R1x2,
    stem: "That evening he calls: the socket of tooth 30 is oozing and his mouth keeps filling with blood. Following SDCEP guidance, what should he be told to do first?",
    choices: ["Rinse vigorously with warm salt water until the oozing stops","Lie flat and hold an ice pack on his cheek for about an hour","Bite firmly on a rolled, moistened gauze over the socket for 20 minutes","Go to the emergency department now to have the socket packed"],
    answer: 2,
    fixed: false,
    ex: "Oozing a few hours after an extraction is reactionary bleeding, and the first step is pressure: he bites firmly on a rolled gauze moistened with saline or water over the socket for 20 minutes, then checks. The tempting wrong answer is going to the emergency department at once; for a patient on an anticoagulant that is the step if pressure fails or the bleeding restarts, not before trying it.",
    why: ["Thinks rinsing clears the bleeding; vigorous rinsing disturbs the clot, which he should avoid, and does not apply pressure to the socket.","Confuses swelling care with bleeding control; he should keep his head raised, not lie flat, and the first step is pressure on the socket.","Correct. First-line management is firm biting on a rolled gauze moistened with saline or water over the socket for 20 minutes before checking.","Skips the first step; he seeks emergency care if 20 minutes of pressure fails to stop the bleeding or it restarts."],
    cue: "Bleeding socket: wet gauze, bite hard, 20 minutes, head up.",
    refs: ["PXB-2","PXB-1"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "post-extraction-bleeding-first-step",
    sec: "oms-complications"
  },
  { ...BASE,
    id: "b-oms-0108",
    case: "c-oms-0003",
    phase: "dx",
    checked: R2,
    stem: "Which is the most likely diagnosis of the unhealed socket of tooth 19?",
    choices: ["Alveolar osteitis of the extraction socket","Medication-related osteonecrosis of the jaw","Osteoradionecrosis of the mandible","Metastatic breast carcinoma in the mandible"],
    answer: 1,
    fixed: false,
    ex: "She has received IV zoledronic acid for 2 years, bone has been exposed in the socket of tooth 19 for 13 weeks (more than 8), and she has had no radiation to the jaws and no imaging sign of jaw metastasis, so she meets all three AAOMS 2022 criteria for medication-related osteonecrosis of the jaw. The tempting wrong answer is osteoradionecrosis, prompted by her radiation history, but that radiation was to the lumbar spine; only radiation to the jaws excludes this diagnosis and points to osteoradionecrosis instead.",
    why: ["Reading the pain and poor healing as a dry socket: exposed bone with pus persisting 13 weeks in a patient on an antiresorptive, with no jaw radiation or jaw metastasis, is what the AAOMS case definition describes, not a dry socket.","Correct. All three AAOMS 2022 criteria are met: current zoledronic acid, bone exposed in the maxillofacial region for more than 8 weeks, and no radiation to the jaws or metastatic disease in the jaws.","Reading any radiation history as jaw radiation: osteoradionecrosis is exposed irradiated bone that fails to heal, and her radiation was to the lumbar spine, with none to the head or neck.","Assuming her spine and pelvic metastases have reached the jaw: the panoramic radiograph shows no lesion suggesting metastasis in the jaws, the third AAOMS criterion."],
    cue: "Drug + bone exposed over 8 weeks + no jaw radiation and no jaw metastasis = MRONJ; radiation to the jaws makes it ORN.",
    refs: ["MR-1","ORN-1","ORN-4"],
    cc: "CC32",
    fk: "FK6",
    cog: 3,
    diff: 2,
    concept: "mronj-vs-orn",
    sec: "oms-mronj-orn",
    hy: "MRONJ needs antiresorptive or antiangiogenic exposure, bone exposed over 8 weeks and no jaw radiation; jaw radiation makes it ORN. Both turn up in medically complex extraction items."
  },
  { ...BASE,
    id: "b-oms-0109",
    case: "c-oms-0003",
    phase: "plan",
    checked: R2,
    stem: "According to AAOMS 2022, which is the preferred management of tooth 3 while she continues zoledronic acid?",
    choices: ["Forceps extraction of tooth 3 with antibiotic coverage and primary closure","Root canal treatment of tooth 3, then a post, core and crown to restore it","Root canal treatment of tooth 3, then remove the remaining crown and keep the roots","Surgical extraction of tooth 3 with a flap, bone removal and primary closure"],
    answer: 2,
    fixed: false,
    ex: "During cancer-dose antiresorptive therapy, AAOMS advises avoiding dentoalveolar surgery where possible and considering root retention instead of extraction. Tooth 3's crown is not restorable, but its roots and periodontium are sound and its canals treatable, so root canal treatment with the roots kept in place avoids a new socket. The tempting answer is forceps extraction with antibiotics and primary closure: those reduce risk when surgery must be done, but they still leave the extraction wound the guidance tries to avoid during therapy.",
    why: ["Treating risk reducers as making extraction safe: antibiotics and primary closure lower risk when surgery is unavoidable, but during cancer-dose therapy AAOMS advises avoiding dentoalveolar surgery and considering root retention instead.","Keeping the whole tooth: the box states the crown is not restorable, with most of it destroyed by caries, so a post, core and crown is not an option; only the roots can be kept.","Correct. During cancer-dose antiresorptive therapy AAOMS advises considering root retention to avoid extractions; tooth 3's roots and periodontium are sound and its canals treatable.","Choosing the more thorough removal: a flap and bone removal are more surgery, not less, and AAOMS advises avoiding dentoalveolar surgery during cancer-dose therapy."],
    cue: "Cancer-dose antiresorptive running and the crown is lost: treat the canals, keep the roots, don't make a socket.",
    refs: ["MR-6"],
    cc: "CC32",
    fk: "FK6",
    cog: 3,
    diff: 2,
    concept: "mronj-tooth-during-therapy",
    sec: "oms-mronj-orn"
  },
  { ...BASE,
    id: "b-oms-0110",
    case: "c-oms-0003",
    phase: "plan",
    checked: R2,
    stem: "Once the site of tooth 19 heals, she asks about an implant to replace it. Which answer does AAOMS support?",
    choices: ["No, while she receives IV zoledronic acid for cancer","Yes, after informed consent about the small added risk","Yes, after a 2-month pause in zoledronic acid","No, because of the radiation to her lumbar spine"],
    answer: 0,
    fixed: false,
    ex: "AAOMS advises avoiding implant placement in oncology patients receiving parenteral antiresorptive therapy, and she receives IV zoledronic acid every 4 weeks for metastatic breast cancer. The tempting answer is placing the implant after informed consent about the low risk: that is AAOMS's approach for patients taking antiresorptives for osteoporosis, not for cancer-dose IV therapy.",
    why: ["Correct. AAOMS 2022: implants should be avoided in oncology patients receiving parenteral antiresorptive therapy, which describes her IV zoledronic acid for metastatic breast cancer.","Applying the osteoporosis advice to a cancer patient: consent about the low risk with long-term recall is AAOMS's approach for osteoporosis, not for cancer-dose IV therapy.","A short pause does not change the advice: AAOMS advises against implants while she receives parenteral antiresorptive therapy for cancer.","The lumbar spine is far from the jaws; the reason to avoid implants is her IV antiresorptive therapy."],
    cue: "Antiresorptive at cancer doses = no implants; at osteoporosis doses, oral or injected = implant possible with consent and recall.",
    refs: ["IMP-19","MR-6"],
    cc: "CC36",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "implants-antiresorptives",
    sec: "oms-implants"
  },
  { ...BASE,
    id: "b-oms-0111",
    case: "c-oms-0004",
    phase: "dx",
    checked: R2,
    stem: "Based on his history and examination findings, which is the most likely diagnosis?",
    choices: ["Buccal space infection spreading from tooth 18","Angioedema of the floor of the mouth and tongue","Ludwig's angina spreading from tooth 18","Left submandibular space abscess from tooth 18"],
    answer: 2,
    fixed: false,
    ex: "The box shows firm, board-like swelling under the chin and under both sides of the mandible with the floor of the mouth raised on both sides: the submental space plus both submandibular and both sublingual spaces, which is Ludwig's angina. Drooling, a muffled voice and a tongue pushed up and back fit it, and a necrotic mandibular molar, tooth 18, is its usual source. The most tempting wrong answer is a submandibular space abscess, but that is one side, and his swelling is bilateral and extends under the chin.",
    why: ["Reading the swelling as cheek swelling leads here; a buccal space infection swells the cheek, while his swelling is under the chin and both sides of the mandible with a raised floor of the mouth.","Floor-of-mouth swelling suggests angioedema, but fever, a necrotic tooth 18 with a periapical radiolucency and firm, tender swelling point to a spreading infection of tooth origin.","Correct. Submental plus both submandibular and both sublingual spaces, with drooling, a muffled voice and the tongue pushed up and back, is Ludwig's angina, usually from a mandibular molar.","Tooth 18 can spread to one submandibular space, but his swelling and raised floor of the mouth are on both sides and under the chin, more than a single space."],
    cue: "Ludwig's = both sides + under the chin + floor of mouth up: tongue up and back, drooling, muffled voice.",
    refs: ["ODI-9","ODI-7"],
    cc: "CC18",
    fk: "FK7",
    cog: 3,
    diff: 2,
    concept: "ludwig-angina",
    sec: "oms-infections"
  },
  { ...BASE,
    id: "b-oms-0112",
    case: "c-oms-0004",
    phase: "dx",
    checked: R2,
    stem: "Which organisms most often cause a spreading infection of tooth origin like his?",
    choices: ["Staphylococcus aureus, carried in from the skin of his neck","Mixed aerobes and anaerobes, with anaerobes dominating as it spreads","Candida albicans, an overgrowth favored by his poorly controlled diabetes","Mostly aerobic streptococci, with aerobes dominating as it spreads"],
    answer: 1,
    fixed: false,
    ex: "Infections of tooth origin are usually polymicrobial, a mix of aerobic and anaerobic bacteria, and the anaerobes take over as the load grows and the infection spreads. His source is the necrotic pulp of tooth 18, not his skin. The most tempting wrong answer is mostly aerobic streptococci, since streptococci are among the common genera, but in a spreading infection the balance shifts toward anaerobes, not aerobes.",
    why: ["Thinking of a skin organism leads here, but his source is tooth 18, not the skin of the neck, and infections of tooth origin are usually polymicrobial rather than one species.","Correct. Odontogenic infections are usually a mix of aerobic and anaerobic bacteria, and anaerobes come to dominate as the infection progresses.","Diabetes tempts toward a fungus, but severe odontogenic infections are bacterial, with genera such as Prevotella, Peptostreptococcus and Fusobacterium.","Streptococci are common in these infections, which tempts here, but as an infection progresses the anaerobes, not the aerobes, come to dominate."],
    cue: "Tooth infections are a mixed crowd; the farther they spread, the more anaerobic they get.",
    refs: ["ODI-2"],
    cc: "CC18",
    fk: "FK7",
    cog: 1,
    diff: 1,
    concept: "odontogenic-flora",
    sec: "oms-infections"
  },
  { ...BASE,
    id: "b-oms-0113",
    case: "c-oms-0004",
    phase: "plan",
    checked: R3,
    stem: "According to SDCEP guidance, which is the most appropriate action for him now?",
    choices: ["Incise and drain the swelling in the chair today","Extract tooth 18 in the office this afternoon","Start oral amoxicillin and recheck him in 3 days","Call 911 for emergency transfer to a hospital"],
    answer: 3,
    fixed: false,
    ex: "Floor-of-mouth swelling, difficulty swallowing, significant trismus (18 mm) and deep spaces on both sides are SDCEP's reasons to send a patient to hospital as an emergency, and with a tongue pushed back, drooling and a muffled voice his airway may be compromised, so emergency services are called (911 in the US). An infection that has spread into the fascial spaces needs hospital admission and drainage in the operating room. The most tempting wrong answer is chairside incision and drainage, which suits a localized infection, not deep spaces with airway risk.",
    why: ["Drainage is part of the cure, which tempts here, but chairside drainage suits a localized infection; once it has spread into the fascial spaces it needs drainage in the operating room.","Removing the source matters, but an office extraction through an 18 mm opening does not treat deep-space spread, and limited opening is linked to difficult airway management.","Antibiotics with a wait fit none of his signs: floor-of-mouth swelling, difficulty swallowing and trismus call for emergency transfer, and any delay can be fatal.","Correct. SDCEP sends floor-of-mouth swelling, difficulty swallowing and significant trismus to hospital as an emergency, and calls emergency services when the airway may be compromised."],
    cue: "Floor of mouth up, can't swallow, can't open: 911, airway first, drain in the OR.",
    refs: ["ODI-11","ODI-10","ODI-4"],
    cc: "CC18",
    fk: "FK7",
    cog: 3,
    diff: 2,
    concept: "infection-emergency-referral",
    sec: "oms-infections"
  },
  { ...BASE,
    id: "b-oms-0114",
    case: "c-oms-0005",
    phase: "dx",
    checked: R1x2,
    stem: "Based on her history and findings, which is the most likely diagnosis?",
    choices: ["Bacterial infection of the tooth 32 socket","Alveolar osteitis of the tooth 32 socket","A retained root fragment in the tooth 32 socket","Irreversible pulpitis of the adjacent tooth 31"],
    answer: 1,
    fixed: false,
    ex: "Pain that worsens from about day 2 to 3 after removing a mandibular third molar, in a socket empty of its clot with bare bone, debris and a foul odor, is alveolar osteitis, once other causes of pain on that side are excluded. The most tempting wrong answer is a socket infection, because of the odor and red gingiva, but she has no fever, swelling, nodes or pus. Her radiograph shows no root fragment, and tooth 31 responds normally.",
    why: ["Odor and mild redness suggest infection, but she has no fever, no swelling, no lymphadenopathy and no pus; an empty socket with bare bone and debris at day 3 is the picture of alveolar osteitis.","Correct. Severe pain starting about 2 to 3 days after extraction, a socket empty of its clot with denuded bone, debris and halitosis, and other local causes excluded define alveolar osteitis.","A retained root can keep a socket painful, but her periapical radiograph shows an empty socket with no root fragment or foreign body.","Pain near an extraction can be referred from a neighbor, but tooth 31 is not tender to percussion and responds normally to cold, which excludes it as the source."],
    cue: "Day 2-3, empty socket, bare bone, bad smell, no fever or pus: dry socket.",
    refs: ["DSO-1"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "dry-socket-diagnosis",
    sec: "oms-complications"
  },
  { ...BASE,
    id: "b-oms-0115",
    case: "c-oms-0005",
    phase: "tx",
    checked: R1x2,
    stem: "Which is the best management of her socket at today's visit?",
    choices: ["Saline irrigation, a zinc oxide eugenol dressing, and analgesia","Warm saltwater rinses at home, with a review in one week","An opioid analgesic in place of ibuprofen, with review in a week","A flap raised to close the socket with sutures over a fresh clot"],
    answer: 0,
    fixed: false,
    ex: "An established dry socket is managed locally and for symptoms: saline irrigation to clear the debris from the bare bone, a medicated dressing such as zinc oxide eugenol, and suitable analgesia, reviewed and repeated as needed. The most tempting wrong answer is a stronger painkiller alone, since her ibuprofen is failing, but analgesia without cleaning and dressing the socket leaves the debris on the denuded bone. Home rinses alone and surgical closure are not the recommended care.",
    why: ["Correct. Saline irrigation, a medicated dressing (zinc oxide eugenol or another) and analgesia are the local, symptomatic care for an established dry socket.","Waiting it out with home rinses skips the in-office irrigation and dressing that clear the debris from the bare socket bone and ease her pain.","Analgesia is part of the care, but on its own it leaves the debris and bacteria on the denuded bone; irrigation and a dressing come first.","Treating it as a wound to reopen and close overreaches: the condition is self-limiting, lasting about 5 days, and is managed locally with irrigation and a dressing."],
    cue: "Dry socket today: rinse it out, pack it, treat the pain.",
    refs: ["DSO-6","DSO-1"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "dry-socket-management",
    sec: "oms-complications",
    hy: "Dry socket is the commonest post-extraction complication visit: local irrigation, a medicated dressing and analgesia, no antibiotic without signs of infection."
  },
  { ...BASE,
    id: "b-oms-0116",
    case: "c-oms-0005",
    phase: "tx",
    checked: R1x2,
    stem: "After her socket is treated, she asks for an antibiotic to be safe. According to the Ghosh 2022 scoping review, which is the best response?",
    choices: ["Amoxicillin for 5 days, because bone is exposed in the socket","Metronidazole for 5 days, because the socket has a foul odor","Amoxicillin to start only if the pain lasts 2 more days","No antibiotic, because she shows no signs of infection"],
    answer: 3,
    fixed: false,
    ex: "The Ghosh 2022 scoping review calls antibiotics inappropriate to treat dry socket in a patient without signs of infection, and their use adds to antimicrobial resistance. She has no fever, swelling, nodes or pus, so no antibiotic is given. The most tempting wrong answer is a backup prescription if pain persists, but pain over the next few days is expected: the condition lasts about 5 days on average.",
    why: ["Exposed bone is part of a dry socket itself, not a sign of infection; the review advises against antibiotics without signs of infection.","Bad odor comes from debris and bacteria on the bare socket bone in a dry socket; without fever, swelling or pus, an antibiotic is not justified.","A backup prescription still treats a dry socket with an antibiotic; pain for a few more days is expected, since the condition lasts about 5 days on average.","Correct. Ghosh 2022 judges antibiotics inappropriate for dry socket in the absence of signs of infection, adding to antimicrobial resistance."],
    cue: "Dry socket is a local problem: no fever, no pus, no antibiotic.",
    refs: ["DSO-5","DSO-6","DSO-1"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "dry-socket-management",
    sec: "oms-complications"
  },
  { ...BASE,
    id: "b-oms-0117",
    case: "c-oms-0005",
    phase: "prev",
    checked: R1x2,
    stem: "Tooth 17 is to come out next month. Which measure did a Cochrane review find probably lowers her risk of the same complication at that socket?",
    choices: ["Warm saltwater rinses starting the first evening after surgery","Hydrogen peroxide rinses starting the day after surgery","Chlorhexidine 0.12% rinses before and after the extraction","Ice packs on the cheek for the first 24 hours after surgery"],
    answer: 2,
    fixed: false,
    ex: "Cochrane 2022 found moderate-certainty evidence that chlorhexidine, as a 0.12% or 0.2% rinse before and after extraction or as 0.2% gel in the socket, probably reduces dry socket, and the benefit is largest where the baseline risk is high, as in third molar surgery. The most tempting wrong answer is warm saltwater rinses, familiar aftercare advice, but the review's finding is for chlorhexidine, not for saltwater, hydrogen peroxide or ice.",
    why: ["Saltwater rinses are common aftercare advice, but the Cochrane review's moderate-certainty finding for preventing dry socket is chlorhexidine.","Hydrogen peroxide is another antiseptic rinse, but the measure Cochrane found probably reduces dry socket is chlorhexidine rinse or gel.","Correct. Cochrane 2022: chlorhexidine 0.12% or 0.2% rinse before and after extraction (or 0.2% gel in the socket) probably reduces dry socket (rinse vs placebo OR 0.38).","Cold packs are routine aftercare, but the measure Cochrane found probably lowers the risk of dry socket is chlorhexidine."],
    cue: "Prevent dry socket with chlorhexidine around the extraction; it pays off most where the risk is highest.",
    refs: ["DSO-4"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "dry-socket-prevention",
    sec: "oms-complications"
  },
  { ...BASE,
    id: "b-oms-0118",
    case: "c-oms-0006",
    phase: "clear",
    checked: R3,
    stem: "He arrives at the clinic with his friend the morning after the punch. Which step comes first in assessing him?",
    choices: ["Bimanual palpation of the mandible for segment mobility","A panoramic radiograph to show the extent of the jaw injury","An ATLS primary survey, including airway and cervical spine","Sensory testing of his left lower lip and chin to record the deficit"],
    answer: 2,
    fixed: false,
    ex: "Any facial trauma patient is assessed first with the ATLS primary survey, xABCDE since ATLS 11: exsanguinating external bleeding is controlled first, and he has none, so the airway comes next, with the cervical spine treated as injured until excluded; his neck soreness and drinking make that protection matter. The tempting wrong answer is examining the jaw because he is talking and the malocclusion is obvious, but fracture assessment is the secondary survey and waits until life threats are managed.",
    why: ["Palpating the segments is fracture assessment, which belongs to the secondary survey and waits until the primary survey has dealt with life threats.","Imaging the jaw is also part of fracture assessment; it comes after the primary survey, and his neck must be treated as injured until excluded.","Correct. The primary survey comes before the jaw; with no massive bleeding to control, it moves to the airway, protecting the cervical spine until injury is ruled out.","Lip and chin numbness is a sign of the mandible injury (inferior alveolar nerve), so testing it is fracture assessment, which follows the primary survey."],
    cue: "Primary survey (xABCDE) before the jaw: massive bleeding first, then airway with the C-spine held still.",
    refs: ["MFX-1","MFX-6"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "trauma-primary-survey",
    sec: "oms-trauma"
  },
  { ...BASE,
    id: "b-oms-0119",
    case: "c-oms-0006",
    phase: "dx",
    checked: R3,
    stem: "He was struck on the left side, and his left-sided findings fit a fracture of the mandibular body between teeth 20 and 21. Where is a second fracture most likely?",
    choices: ["The right condylar process","The left condylar process","The right mandibular angle","The left mandibular angle"],
    answer: 0,
    fixed: false,
    ex: "The mandible and both joints form a ring, so a blow usually breaks it in two or more places, and the classical bifocal pattern is a body fracture with a fracture of the opposite condyle. His opening is limited to 25 mm and his chin deviates to the right on opening, which fits the right ramus-condyle unit. The tempting wrong answer is the left condyle, on the side of the blow, but the classical partner is on the opposite side and the deviation is to the right.",
    why: ["Correct. The ring's classical bifocal pattern pairs a body fracture with the opposite condyle, and his limited opening with the chin deviating to the right fits the right ramus-condyle unit.","Reading the second break as on the side of the blow leads here, but the classical partner of a body fracture is the opposite condyle, and his chin deviates to the right, not the left.","The angle is another site on the ring, but retromolar ecchymosis, the sign that suggests an angle fracture, is absent, which makes it less likely than the classical opposite-condyle partner.","This is on the same side as the blow and the body fracture; he has no retromolar ecchymosis, and the classical second site is the opposite condyle."],
    cue: "Mandible is a ring: break the body on one side, look at the opposite condyle.",
    refs: ["MFX-5","MFX-6"],
    cc: "CC18",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "mandible-fracture-second-site",
    sec: "oms-trauma"
  },
  { ...BASE,
    id: "b-oms-0120",
    case: "c-oms-0006",
    phase: "dx",
    checked: R3,
    stem: "He is then sent to a hospital emergency department, where every kind of imaging is available. Which study is the first choice to assess the injury to his face and jaw?",
    choices: ["A panoramic radiograph of both jaws","Magnetic resonance imaging of the face","Periapical radiographs of teeth 19 to 22","Computed tomography of the face and jaws"],
    answer: 3,
    fixed: false,
    ex: "In facial trauma, mandible fractures included, CT is the first-choice imaging, and it shows the whole ring in every plane, which matters when a second break is likely; his sore neck is still treated as injured until it is cleared. The tempting wrong answer is a panoramic radiograph: it shows the whole mandible and is the fallback where CT is not available, but here it is, and in one cited comparison the panoramic image caught 86% of fractures against 100% for helical CT, missing some in the posterior mandible and showing displacement in one plane only.",
    why: ["Thinking like a dental office leads here: a panoramic radiograph is the fallback when CT is not available, which it is here, and it can miss posterior mandible fractures (86% versus 100% sensitivity for CT in one cited study) and shows displacement in one plane only.","Choosing a soft-tissue study leads here, but CT, not MRI, is the first-choice imaging test for facial trauma.","Looking only at the obvious site leads here; a second fracture elsewhere in the ring is likely, and CT is the first choice to show the whole face and mandible.","Correct. Multidetector CT is the first-choice imaging in facial trauma, mandible fractures included."],
    cue: "Face hit hard: CT first; the panoramic is only the fallback when there is no CT.",
    refs: ["MFX-9","MFX-5","MFX-1"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "facial-fracture-imaging",
    sec: "oms-trauma"
  },
  { ...BASE,
    id: "b-oms-0121",
    case: "c-oms-0006",
    phase: "tx",
    checked: R3,
    stem: "Tooth 21 lies in the fracture line. It is intact, not mobile in its socket, responds normally to cold and has no periapical radiolucency. What should be done with it?",
    choices: ["Extract it now, as a tooth in the line raises infection risk","Keep it, after root canal treatment to lower the infection risk","Keep it and monitor it, as it may help stabilize the fracture","Keep it for now and extract it after healing, to prevent late infection"],
    answer: 2,
    fixed: false,
    ex: "A healthy tooth in the fracture line does not raise the infection rate and may help stabilize the fracture, so it is kept and watched. Tooth 21 meets none of the reasons for removal: nothing suggests it blocks reduction, it is not mobile, it is not fractured and it has no radiolucency or drainage. At follow-up, its pulp response and radiographs are rechecked. The tempting wrong answers treat it as an infection risk, by extracting it or by treating its canal first, which the evidence does not support for a healthy tooth.",
    why: ["Fear of infection leads here, but healthy teeth in the fracture line do not increase the incidence of infection.","Keeps the tooth for the wrong reason: a healthy tooth in the line does not raise infection rates, and tooth 21 responds normally to cold with no radiolucency, so there is nothing to treat.","Correct. A healthy tooth in the line is kept: it does not raise infection rates and may aid stabilization.","Removing a healthy tooth after healing as a precaution has no basis: it does not raise infection rates, and it comes out only for a problem such as a radiolucency or drainage."],
    cue: "Healthy tooth in the line? Keep it and recheck it; it can act as a splint.",
    refs: ["MFX-8"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "tooth-in-fracture-line",
    sec: "oms-trauma"
  },
  { ...BASE,
    id: "b-oms-0122",
    case: "c-oms-0007",
    phase: "plan",
    checked: R2,
    stem: "He asks whether a brush test could be done instead of cutting tissue. The ADA still makes biopsy the first choice for a definitive diagnosis; what is the main reason a brush sample cannot replace one?",
    choices: ["It collects only loose cells, so tissue architecture is lost","It samples tissue below the epithelium, so surface cells are lost","It yields too few cells for a pathologist to read at all","It can show invasion, but it lacks the cells to grade dysplasia"],
    answer: 0,
    fixed: false,
    ex: "A brush collects loose epithelial cells, so the pathologist gets no tissue architecture, and architecture is what grading dysplasia and diagnosing invasion depend on; a scalpel or punch biopsy keeps it and reaches below the epithelium. The tempting answer is that a brush shows invasion but cannot grade dysplasia, yet invasion is seen only in tissue from below the epithelium, which a brush does not sample.",
    why: ["Correct. A brush yields separated epithelial cells, so it lacks the architecture needed to grade dysplasia and diagnose invasive carcinoma.","Reversed: a brush picks up epithelial cells, not the tissue below them; scalpel and punch biopsies are the ones that reach below the epithelium.","Overstates the limit: brush cytology gives a readable result and is used in the US as an adjunct, with abnormal or indeterminate findings followed by a scalpel or punch biopsy.","Invasion is judged in tissue below the epithelium, which a brush does not sample, and without architecture it cannot grade dysplasia either."],
    cue: "Brush = loose cells: no architecture, so no grade and no invasion. Cut tissue to see below the epithelium.",
    refs: ["BX-4","BX-2"],
    cc: "CC32",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "adjuncts-vs-biopsy",
    sec: "oms-biopsy",
    hy: "No adjunct (brush cytology, toluidine blue, autofluorescence) replaces a biopsy of a suspicious lesion: the ADA rule, renewed in its 2026 living guideline."
  },
  { ...BASE,
    id: "b-oms-0149",
    case: "c-oms-0007",
    phase: "plan",
    checked: R5,
    added: ADDED2,
    stem: "Given his findings and the ADA's advice on suspicious oral lesions, which step is best for diagnosing the patch?",
    choices: ["Excisional biopsy, removing all of the patch","Fine needle aspiration of the patch's firm base","Incisional biopsy, sampling part of the patch","Denture reline, then biopsy if the patch persists"],
    answer: 2,
    fixed: false,
    ex: "A large, firm, ulcerated red-and-white patch in a heavy smoker and drinker may be malignant, and the ADA calls for biopsy or referral without delay. Incisional biopsy suits large or possibly malignant lesions because it leaves the borders that a surgeon would measure a wide resection from. The tempting answer is excisional biopsy, which samples everything and so minimizes sampling error, but it would remove those borders.",
    why: ["Excision minimizes sampling error, but it is avoided when malignancy is a concern because it takes away the borders needed for a definitive resection.","Borrows the test for a neck lump: needle aspiration is used to assess those, and he has no palpable nodes. For a suspicious patch of oral mucosa, tissue biopsy is the first choice.","Correct. Incisional biopsy is used for large or possibly malignant lesions, and it leaves the borders in place for definitive resection.","Blames the denture: the flange does not touch the area and an adjustment 6 weeks ago changed nothing, so a reline only delays the biopsy."],
    cue: "Large or maybe malignant? Sample a part and leave the borders for the surgeon.",
    refs: ["BX-5","BX-1","BX-2","BX-10"],
    cc: "CC32",
    fk: "FK6",
    cog: 3,
    diff: 2,
    concept: "incisional-vs-excisional",
    sec: "oms-biopsy"
  },
  { ...BASE,
    id: "b-oms-0124",
    case: "c-oms-0007",
    phase: "tx",
    checked: R5,
    stem: "During the biopsy, which choice best preserves the specimen for the pathologist?",
    choices: ["Cutting the sample with a carbon dioxide laser","Cutting the sample with an electrosurgical loop","Holding the sample with toothed tissue forceps","Cutting the sample with a sharp scalpel blade"],
    answer: 3,
    fixed: false,
    ex: "A sharp scalpel gives the cleanest specimen; laser and electrosurgery alter the tissue with artifacts, and crushing or puncturing it with forceps does the same. The tempting answer is a laser or electrosurgical loop because they control bleeding, but the heat changes the very tissue the pathologist must read.",
    why: ["A laser may control bleeding, but it leaves artifacts in the sample that make it harder to read.","An electrosurgical loop has the same problem as a laser: the cut itself distorts the tissue to be read.","The teeth puncture and squeeze the sample. Steady it with a loosely tied retraction suture, gauze or a chalazion forceps instead.","Correct. A sharp blade cuts cleanly, without the crushing or artifacts that the other choices bring."],
    cue: "Cold steel, no crush: scalpel, no laser, no cautery, no toothed forceps on the specimen.",
    refs: ["BX-7"],
    cc: "CC32",
    fk: "FK6",
    cog: 2,
    diff: 1,
    concept: "biopsy-technique",
    sec: "oms-biopsy"
  },
  { ...BASE,
    id: "b-oms-0125",
    phase: "clear",
    checked: R1x1,
    stem: "A 66-year-old man had a myocardial infarction 2 months ago and has had no chest pain since; he takes aspirin and metoprolol. He requests elective extraction of tooth 3. Under the 2020 ASA physical status classification, which class is he?",
    choices: ["ASA II","ASA III","ASA IV","ASA IV-E"],
    answer: 2,
    fixed: true,
    ex: "The 2020 ASA examples place a myocardial infarction within the last 3 months in ASA IV, severe systemic disease that is a constant threat to life, even when he feels well now. The tempting answer is ASA III, but that class holds an infarction more than 3 months ago; his was 2 months ago. The E suffix does not apply because the extraction is elective.",
    why: ["ASA II is two classes too low: a myocardial infarction within 3 months is one of the ASA's own examples of ASA IV.","ASA III includes an infarction more than 3 months ago; his was 2 months ago, which the ASA lists under ASA IV.","Correct. An infarction within the last 3 months is an ASA IV example: severe systemic disease that is a constant threat to life.","E is added only for an emergency, where delay would raise the threat to life or a body part; an elective extraction is not one."],
    cue: "MI under 3 months = IV; over 3 months = III. E only for emergencies.",
    refs: ["ASA-4","ASA-3","ASA-6"],
    cc: "CC32",
    fk: "FK6",
    cog: 1,
    diff: 1,
    concept: "asa-classification",
    sec: "oms-preop"
  },
  { ...BASE,
    id: "b-oms-0126",
    phase: "clear",
    checked: R1x2,
    stem: "A 58-year-old woman with treated hypertension and no symptoms has a blood pressure of 172/94 mm Hg at the start of a visit for an elective extraction. According to the ADA Practical Guide, what is the next step?",
    choices: ["Proceed with the extraction without modification","Repeat the measurement, then decide on elective care","Consult her physician before any treatment today","Send her for urgent medical evaluation right away"],
    answer: 1,
    fixed: false,
    ex: "Her reading is over 160/100, so the ADA guide's first step is to repeat the measurement: if it comes down, or is within her physician's written guidance, she can proceed, and if it is confirmed, elective care is deferred and she is referred. The tempting answer is to consult the physician first, but that step is for a confirmed reading over 180 systolic or 109 diastolic, which she does not have.",
    why: ["Treating without modification is for readings under 160/100; her systolic of 172 is over that threshold.","Correct. Over 160/100, the ADA guide says to repeat the measurement and proceed only if it comes down or is within a physician's written guidance; if confirmed, defer elective care.","Consulting the physician before proceeding is the ADA step for a confirmed reading over 180 systolic or 109 diastolic; hers is 172/94 and not yet confirmed.","Urgent medical evaluation is for very high readings in a patient with symptoms; she has none and her reading is below 180."],
    cue: "ADA: over 160/100, measure again before you decide; over 180/109 confirmed, call the physician first.",
    refs: ["BP-3","BP-4"],
    cc: "CC32",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "bp-thresholds-ada",
    sec: "oms-preop"
  },
  { ...BASE,
    id: "b-oms-0127",
    phase: "plan",
    fmt: "except",
    checked: R1x2,
    stem: "Each of the following conditions, in an adult scheduled for extraction of a molar, makes antibiotic prophylaxis against infective endocarditis suggested under the 2021 AHA guidance EXCEPT one. Which is the EXCEPTION?",
    choices: ["A mechanical mitral valve placed 3 years ago","A previous episode of infective endocarditis","Unrepaired cyanotic congenital heart disease","A coronary artery stent placed 2 years ago"],
    answer: 3,
    fixed: false,
    ex: "An extraction manipulates gingival tissue, so prophylaxis is suggested for every patient in the AHA's highest-risk groups: prosthetic valves, previous endocarditis and unrepaired cyanotic congenital heart disease. Coronary and other vascular stents are on the list of devices for which prophylaxis is not suggested. The most tempting wrong pick is the mechanical valve, years after surgery, but a prosthetic valve qualifies with no time limit; the 6-month window applies only to a congenital defect repaired with prosthetic material.",
    why: ["A prosthetic cardiac valve is a highest-risk condition, with no 6-month window like a repaired congenital defect's, so prophylaxis is suggested for an extraction.","A previous episode of infective endocarditis is one of the highest-risk conditions, so prophylaxis is suggested.","Unrepaired cyanotic congenital heart disease is on the highest-risk list, so prophylaxis is suggested.","Correct. Coronary and other vascular stents are among the devices for which the AHA does not suggest prophylaxis."],
    cue: "Valve, past IE, cyanotic CHD, transplant valvulopathy: yes. Stents, pacemakers, grafts: no.",
    refs: ["IE-2","IE-3","IE-4"],
    cc: "CC32",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "ie-prophylaxis-who",
    sec: "oms-preop"
  },
  { ...BASE,
    id: "b-oms-0128",
    phase: "plan",
    checked: R1x2,
    pbox: {"patient":"Male, 61 years old","cc":"\"My bottom back tooth broke and it hurts when I chew.\" (3 weeks)","hx":["Coronary artery disease; drug-eluting coronary stent placed 8 months ago","Hypertension","Aspirin 81 mg daily; clopidogrel (Plavix®) 75 mg daily; atorvastatin; lisinopril","No known drug allergies"],"findings":["BP 132/80 mm Hg; pulse 70/min","Tooth 19 fractured to the gingival margin; nonrestorable","No swelling or sinus tract"]},
    stem: "Which antiplatelet plan is best for extracting tooth 19?",
    choices: ["Stop clopidogrel 5 days before; keep taking aspirin","Stop both drugs 7 days before and resume the next day","Continue both drugs; control bleeding with local measures","Skip both drugs on the morning of the extraction only"],
    answer: 2,
    fixed: false,
    ex: "He is on dual antiplatelet therapy for a coronary stent, and bleeding after minor oral surgery is clinically similar with dual, single or no antiplatelet therapy and is controlled locally with pressure, hemostatic agents, sutures or tranexamic acid. Stopping either drug risks stent thrombosis, infarction and death, and any change is the cardiologist's decision. The tempting answer is stopping clopidogrel while keeping aspirin, but that trades a manageable bleed for a stent thrombosis.",
    why: ["Stopping clopidogrel exposes the stent to thrombosis, and bleeding after an extraction on dual therapy is controlled locally; any change is for the cardiologist.","Stopping both antiplatelets is the most dangerous choice: premature stopping risks stent thrombosis, infarction and death.","Correct. Antiplatelets are not stopped for dental procedures; bleeding rates are similar on dual therapy and are controlled with local measures.","Skipping a day's doses is still stopping without the cardiologist and gains nothing, since bleeding on dual therapy is controlled locally."],
    cue: "Stent plus aspirin plus clopidogrel: the dentist stops nothing; gauze, sutures and tranexamic acid do the work.",
    refs: ["AC-4","AC-5"],
    cc: "CC32",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "antithrombotics-before-extraction",
    sec: "oms-preop"
  },
  { ...BASE,
    id: "b-oms-0129",
    phase: "tx",
    checked: R1x1,
    stem: "A 45-year-old needs tooth 20 extracted because of nonrestorable caries, and a simple forceps extraction is planned. Once the forceps beaks are placed on the root, which motion is applied first?",
    choices: ["Apical pressure","Buccal pressure","Rotational force","Tractional force"],
    answer: 0,
    fixed: false,
    ex: "The beaks are first driven apically into the PDL space, which moves the center of rotation toward the apex and gains mechanical advantage before the socket is expanded. The tempting answer is rotation, because tooth 20 has a single conical root, but rotation is used once the beaks are seated. Traction comes last, to deliver the tooth from the expanded socket.",
    why: ["Correct. Apical pressure seats the beaks in the PDL space and moves the center of rotation apically; it comes first.","Buccal force expands the buccal plate at the crest, but only after apical pressure has seated the beaks.","Rotation suits a single conical root like tooth 20's, but it is not the first motion; the beaks are seated apically first.","Traction delivers the tooth only after the socket has been expanded, so it is the last motion, not the first."],
    cue: "Forceps: push down first, pull out last.",
    refs: ["EXO-3"],
    cc: "CC33",
    fk: "FK1",
    cog: 1,
    diff: 1,
    concept: "forceps-motions",
    sec: "oms-exodontia"
  },
  { ...BASE,
    id: "b-oms-0130",
    phase: "tx",
    fmt: "least",
    checked: R1x1,
    stem: "The mesial root of tooth 30 remains in its socket after the distal root was removed. Which surface is the LEAST appropriate dorsal contact (fulcrum) for a straight elevator used to luxate it?",
    choices: ["The interradicular bone of the empty distal socket","The crown of the healthy neighboring tooth 29","The interdental bone between teeth 29 and 30","The distal bony wall of the empty distal socket"],
    answer: 1,
    fixed: false,
    ex: "An elevator levers a root only when its tip touches the root on one side and a hard point on the other, and that dorsal point is meant to be alveolar bone: the septum or the socket wall. Using a healthy neighboring tooth as the fulcrum is generally discouraged, since it can loosen that tooth. The tempting pick is the interradicular bone, which looks thin and fragile, but it is the septum the elevator is designed to rest on.",
    why: ["The interradicular septum of the empty distal socket is alveolar bone, an appropriate dorsal contact.","Correct. A healthy neighboring tooth as the fulcrum is generally discouraged; if it cannot be avoided, only a small force is used.","The interdental septum is alveolar bone, the intended dorsal contact for an elevator.","The socket wall is alveolar bone, an appropriate dorsal contact for the elevator."],
    cue: "Elevator fulcrum on bone, not on the neighbor.",
    refs: ["EXO-4"],
    cc: "CC33",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "elevator-fulcrum",
    sec: "oms-exodontia"
  },
  { ...BASE,
    id: "b-oms-0131",
    phase: "tx",
    checked: R2,
    stem: "A buccal flap is raised to remove a fractured root of tooth 28 with some buccal bone. Where should its vertical relieving incision be placed?",
    choices: ["Between teeth 26 and 27, mesial to the canine","Between teeth 28 and 29, distal to the root","Below tooth 29, directly over the mental foramen","Over the buccal bone the surgery will remove"],
    answer: 0,
    fixed: false,
    ex: "A relieving incision must lie over sound bone, away from foramina, and well lateral to the bone the surgery will remove, or the wound may break down. In the mandible it is never carried down between the premolars, where the mental neurovascular bundle runs. The tempting answer is between teeth 28 and 29, closest to the root, but that is exactly the premolar site the mental bundle makes unsafe.",
    why: ["Correct. Between teeth 26 and 27 the incision stays out of the premolar region and its mental bundle, and rests on sound bone lateral to the defect at tooth 28.","Carrying a relieving incision down between the lower premolars risks the mental neurovascular bundle.","Flap incisions avoid foramina; one over the mental foramen puts the mental nerve and vessels at risk.","Wound margins over bone that will be removed lose their support and may break down; they must rest on sound bone lateral to the defect."],
    cue: "Lower premolars: no vertical cut between them or over the foramen; cut on sound bone, away from the window.",
    refs: ["EXO-6"],
    cc: "CC33",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "relieving-incision-mental-nerve",
    sec: "oms-exodontia"
  },
  { ...BASE,
    id: "b-oms-0132",
    phase: "plan",
    checked: R1x2,
    stem: "A 19-year-old's tooth 17 is fully erupted, in function against tooth 16 and cleansable, with no caries, pocketing or other disease, and no orthodontic or prosthetic plans. According to the AAOMS position, how should tooth 17 be managed?",
    choices: ["Active clinical and radiographic surveillance","Removal now, because surgery is harder with age","Coronectomy to lower the risk to the nerve","No review unless symptoms or swelling develop"],
    answer: 0,
    fixed: false,
    ex: "AAOMS manages surgically a third molar with disease or at high risk of it; a disease-free, functional tooth with no significant risk gets active clinical and radiographic surveillance, with a decision to remove or keep observing made before about age 25. The tempting answer is removal now because surgery gets harder with age, but AAOMS uses age to time the decision, not as a reason to remove a healthy, functional tooth.",
    why: ["Correct. AAOMS: without disease or significant risk of disease, active clinical and radiographic surveillance is indicated.","Age makes surgery harder, so AAOMS says to decide before about 25, but a disease-free, functional tooth is watched, not removed.","Coronectomy is a surgical option for a tooth that needs management; this tooth has no disease or high risk to manage.","AAOMS calls for active surveillance, not waiting for symptoms; disease at third molars can be present without them."],
    cue: "AAOMS: diseased or high risk, treat; healthy, watch actively; decide by about 25.",
    refs: ["TMX-1","TMX-2"],
    cc: "CC32",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "third-molar-indications",
    sec: "oms-third-molars",
    hy: "When to remove a third molar (AAOMS: disease or high risk, decide before about 25; NICE: pathology only, a second pericoronitis) is a standing INBDE question."
  },
  { ...BASE,
    id: "b-oms-0150",
    phase: "plan",
    checked: R5,
    added: ADDED2,
    stem: "An impacted tooth 32 is keeping a 16-year-old's tooth 31 from erupting. Tooth 32 is free of disease, and its developing roots lie well clear of the mandibular canal. Which plan for tooth 32 fits the AAOMS position?",
    choices: ["Active surveillance until about age 25","Removal without waiting for disease","Coronectomy, leaving the roots in place","Surgical exposure so tooth 32 can erupt"],
    answer: 1,
    fixed: false,
    ex: "AAOMS favors removing a disease-free third molar in certain situations, and one is a third molar that keeps the second molar from erupting. The tempting answer is surveillance, which suits a disease-free tooth with no such problem; here waiting would leave tooth 31 blocked.",
    why: ["Applies the rule for a healthy tooth that causes no problem. About 25 is the age to have decided by, not a reason to wait while tooth 31 stays blocked.","Correct. AAOMS favors removal of a disease-free third molar when it prevents the second molar from erupting.","Coronectomy is considered when the roots are intimately related to the canal; these roots lie well clear of it.","Exposure is one of the options AAOMS lists for third molars, but it leaves tooth 32 in the path of tooth 31, which is the problem to solve."],
    cue: "No disease can still mean remove: a third molar blocking the second molar comes out.",
    refs: ["TMX-2","TMX-1","TMX-12"],
    cc: "CC32",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "third-molar-indications",
    sec: "oms-third-molars"
  },
  { ...BASE,
    id: "b-oms-0134",
    phase: "tx",
    fmt: "except",
    checked: R1x2,
    stem: "A 22-year-old woman has pain and a swollen operculum over partly erupted tooth 32, with no fever, lymphadenopathy, trismus or facial swelling. Each of the following is appropriate initial management EXCEPT one. Which is the EXCEPTION?",
    choices: ["Irrigating beneath the operculum with saline","Adjusting tooth 1 if it bites on the operculum","Rinsing with 0.12% chlorhexidine twice daily","Prescribing a course of oral amoxicillin"],
    answer: 3,
    fixed: false,
    ex: "Localized pericoronitis is treated locally: irrigate and debride beneath the operculum, relieve trauma from the opposing tooth and have the patient rinse with chlorhexidine. Antibiotics are reserved for severe cases with spreading infection or systemic signs, and she has none: no fever, nodes, trismus or swelling. The tempting wrong pick is the occlusal adjustment, which sounds unrelated, but relieving a biting opposing tooth is part of local care.",
    why: ["Irrigating the pericoronal space with saline or an antiseptic is first-line local care.","Relieving traumatic occlusion from the opposing tooth, by adjustment or even its extraction, is part of local care.","A 0.12-0.2% chlorhexidine rinse twice daily is part of local management.","Correct. Antibiotics are reserved for severe pericoronitis with spreading infection or systemic signs, none of which are present."],
    cue: "Pericoronitis: wash, clean, unload, rinse; antibiotics only when it spreads or the patient is sick.",
    refs: ["TMX-13","TMX-14"],
    cc: "CC32",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "pericoronitis-management",
    sec: "oms-third-molars"
  },
  { ...BASE,
    id: "b-oms-0135",
    phase: "tx",
    checked: R2,
    pbox: {"patient":"Female, 46 years old","cc":"\"Water came out of my nose when I rinsed.\" (since the extraction today)","hx":["Hypertension; amlodipine 5 mg daily","Tooth 3 extracted today for nonrestorable caries","No known drug allergies"],"findings":["Temperature 98.4 °F (36.9 °C)","Blood bubbles at the socket on a gentle nose-blowing test","On examination: a communication about 1.5 mm across at the socket floor","Panoramic radiograph: no root or fragment in the sinus","No nasal discharge or sinus tenderness"]},
    stem: "Following Khandelwal 2017, what is the best management of the communication at the tooth 3 socket?",
    choices: ["Close it with a buccal advancement flap within 24 hours","Close it with a pedicled buccal fat pad flap today","No flap: protect the clot, give sinus precautions and review","Open a lateral antrostomy to explore the sinus floor"],
    answer: 2,
    fixed: false,
    ex: "Her communication is about 1.5 mm across on clinical examination, with no sign of sinus infection, and Khandelwal 2017 says defects under 2 mm without infection heal on their own as the blood clot forms and heals by second intention. Sinus precautions, such as no nose blowing and sneezing with the mouth open, protect the clot while it heals. The most tempting wrong answer is a buccal advancement flap within 24 hours: that is the timing for a large defect that needs closing, not hers. Her radiograph shows no root in the sinus, so there is nothing to retrieve through an antrostomy.",
    why: ["Prompt flap closure is for a large communication, and an infected sinus is cleared before closure; hers is about 1.5 mm and uninfected, so it can heal by itself.","A buccal fat pad flap gives good closure of larger defects, but closure is not needed for an uninfected defect under 2 mm.","Correct. Without sinus infection, a defect under 2 mm can heal as the blood clot organizes; sinus precautions and review protect it meanwhile.","A lateral (Caldwell-Luc) antrostomy is one route to retrieve a root displaced into the sinus; her radiograph shows none."],
    cue: "Small and clean: protect the clot and give sinus precautions. Big: close it within a day. Infected: clear the sinus first.",
    refs: ["OAC-3","OAC-4","OAC-5","OAC-6"],
    cc: "CC18",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "oac-size-management",
    sec: "oms-complications"
  },
  { ...BASE,
    id: "b-oms-0136",
    phase: "dx",
    fmt: "except",
    checked: R1x1,
    stem: "An oroantral communication is suspected after tooth 14 is extracted in a 52-year-old man. Each of the following is an appropriate way to assess it EXCEPT one. Which is the EXCEPTION?",
    choices: ["Passing a probe through the socket into the sinus","Having him blow gently against pinched nostrils","Taking a panoramic radiograph to look for a displaced root","Asking whether liquids pass from his mouth to his nose"],
    answer: 0,
    fixed: false,
    ex: "An oroantral communication is diagnosed by the nose-blowing test, by symptoms such as fluid passing from mouth to nose, and by a panoramic radiograph that sizes the bony defect and shows a root displaced into the sinus. Probing through the socket into the antrum should never be attempted. The tempting wrong pick is the radiograph, as if imaging were optional, but it is how a displaced root, which must be retrieved, is found.",
    why: ["Correct. A probe should never be passed through the communication into the antrum.","The nose-blowing test, with the nostrils pinched and air or bubbles seen at the socket, is a standard diagnostic test.","A panoramic radiograph estimates the bony defect and shows any root displaced into the sinus, which then needs retrieval.","Fluid passing from the mouth to the nose is a typical symptom, so asking about it is part of the assessment."],
    cue: "Blow, ask, take a radiograph; never probe the antrum.",
    refs: ["OAC-2","OAC-6"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "oac-diagnosis",
    sec: "oms-complications"
  },
  { ...BASE,
    id: "b-oms-0151",
    phase: "dx",
    fmt: "except",
    checked: R4,
    added: ADDED2,
    stem: "A lingual nerve injury during removal of tooth 17 is classed as axonotmesis. Each of the following fits this class of injury EXCEPT one. Which is the EXCEPTION?",
    choices: ["The axons of the nerve are disrupted","The nerve trunk remains in continuity","It falls within Sunderland grades II to IV","It typically resolves within 4 to 6 weeks"],
    answer: 3,
    fixed: false,
    ex: "In axonotmesis the axons are broken but the nerve is still continuous, so recovery waits for axons to regrow and takes months. Resolving within 4 to 6 weeks is typical of neurapraxia, where only the myelin is damaged. The tempting choice is continuity, but it is complete transection, neurotmesis, that breaks the nerve's continuity.",
    why: ["Fits: disrupted axons separate axonotmesis from neurapraxia, in which the axons stay intact.","Fits: the connective tissue still holds the nerve together. Continuity is lost in neurotmesis.","Fits: Sunderland split axonotmesis into grades II to IV by how much connective tissue is damaged; grade I is neurapraxia and grade V is neurotmesis.","Correct. This is the exception: recovery in 4 to 6 weeks is typical of neurapraxia, while axonotmesis recovers over months as the axons regrow."],
    cue: "Neurapraxia: weeks. Axonotmesis: months. Neurotmesis: needs repair.",
    refs: ["NVI-4"],
    cc: "CC18",
    fk: "FK1",
    cog: 1,
    diff: 2,
    concept: "nerve-injury-classes",
    sec: "oms-complications"
  },
  { ...BASE,
    id: "b-oms-0138",
    phase: "tx",
    checked: R1x2,
    pbox: {"patient":"Male, 34 years old","cc":"\"My gum by my back tooth is swollen and sore.\" (2 days)","hx":["Seasonal allergies; loratadine 10 mg as needed","Large amalgam restoration on tooth 30","No known drug allergies"],"findings":["Temperature 98.6 °F (37.0 °C)","Fluctuant swelling in the buccal vestibule at tooth 30; no facial swelling","No palpable lymph nodes; opens fully; swallows normally","Tooth 30: no response to cold, tender to percussion, periapical radiolucency"]},
    stem: "According to the ADA guideline on antibiotics for dental pain and swelling, what is the best management today?",
    choices: ["Amoxicillin now, with pulpectomy once the swelling settles","Incision and drainage with pulpectomy, and no antibiotic","Pulpectomy alone, with penicillin VK for 3-7 days","Emergency department referral for intravenous antibiotics"],
    answer: 1,
    fixed: false,
    ex: "He has a localized abscess at tooth 30 with no fever, nodes or spread, so the source is drained and removed today. The ADA gives a strong recommendation against antibiotics as an adjunct when definitive treatment such as pulpectomy or incision and drainage is done. The tempting wrong answer is amoxicillin first, but that is only for when definitive care is not immediately available.",
    why: ["Amoxicillin alone is for when definitive care cannot be given right away; delaying drainage lets the infection spread.","Correct. A localized abscess treated definitively by incision and drainage and pulpectomy needs no antibiotic (ADA, strong recommendation).","Adding penicillin VK to definitive treatment of a localized abscess is what the ADA strongly recommends against when definitive treatment is done.","Emergency referral is for rapidly spreading swelling or airway risk; he has a localized vestibular swelling and no systemic signs."],
    cue: "Pus with no fever: drain it, clean it, skip the pill.",
    refs: ["ODI-3","AB-3","AB-4","AB-7"],
    cc: "CC18",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "source-control-first",
    sec: "oms-infections",
    hy: "Drain and remove the source first, antibiotics only as an adjunct for spread or systemic signs: the rule behind most odontogenic infection items."
  },
  { ...BASE,
    id: "b-oms-0139",
    phase: "tx",
    checked: R1x2,
    pbox: {"patient":"Female, 41 years old","cc":"\"My jaw is swollen and I feel feverish.\" (3 days)","hx":["Hypothyroidism; levothyroxine 75 mcg daily","Deep carious lesion on tooth 30, untreated","No known drug allergies"],"findings":["Temperature 101.3 °F (38.5 °C)","Fluctuant swelling in the buccal vestibule at tooth 30","Tender, enlarged right submandibular lymph node","Floor of mouth soft; swallows normally; breathing unlabored","Tooth 30: no response to cold; periapical radiolucency"]},
    stem: "Which management follows the ADA guideline on antibiotics for dental pain and swelling?",
    choices: ["Amoxicillin alone, with pulpectomy once the fever settles","Incision and drainage alone, since drainage replaces antibiotics","Hospital admission for intravenous antibiotics and airway monitoring","Urgent pulpectomy and drainage, with amoxicillin for 3-7 days"],
    answer: 3,
    fixed: false,
    ex: "Her abscess has systemic involvement (fever and a tender submandibular node), so the ADA calls for urgent definitive conservative treatment together with amoxicillin or penicillin VK. Drainage still comes first, but the systemic signs make antibiotics a needed adjunct. The tempting wrong answer is hospital admission, which is for rapidly spreading swelling or airway risk, and her floor of mouth, swallowing and breathing are normal.",
    why: ["An antibiotic alone delays source control; with systemic signs the ADA pairs urgent definitive treatment with the antibiotic, not one instead of the other.","Drainage alone suits a localized abscess; fever and node involvement make antibiotics a needed adjunct.","Hospital care is for rapidly spreading swelling or airway risk; she has neither.","Correct. Fever and lymph node involvement call for urgent definitive conservative treatment plus amoxicillin (or penicillin VK) for 3-7 days."],
    cue: "Fever or nodes: drain it AND add amoxicillin; airway signs: send her out.",
    refs: ["ODI-3","AB-3","AB-4","AB-7"],
    cc: "CC18",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "source-control-first",
    sec: "oms-infections"
  },
  { ...BASE,
    id: "b-oms-0140",
    phase: "dx",
    checked: R2,
    stem: "CT shows that pus from the apex of a mandibular molar has perforated the lingual cortex below the attachment of the mylohyoid muscle. Into which space has the infection spread?",
    choices: ["Submandibular space","Sublingual space","Submental space","Pterygomandibular space"],
    answer: 0,
    fixed: false,
    ex: "For a mandibular molar, the level of a lingual perforation relative to the mylohyoid decides the space: above the muscle the pus enters the sublingual space, below it the submandibular space. The tempting wrong answer is the sublingual space, which is right only for a perforation above the muscle. The submental and pterygomandibular spaces are not where the mylohyoid principle sends a molar's lingual perforation below the muscle.",
    why: ["Correct. A molar's lingual perforation below the mylohyoid attachment spreads into the submandibular space.","Mixing up the two levels leads here: the sublingual space is entered when the lingual perforation lies above the mylohyoid, not below it.","Thinking of the floor of the mouth below the muscle in general leads here, but a molar's lingual perforation below the mylohyoid enters the submandibular space, not the submental space.","Thinking of spread behind the molars leads here, but the mylohyoid principle places a lingual perforation below the muscle in the submandibular space, not the pterygomandibular space."],
    cue: "Mylohyoid is the floor line: above it sublingual, below it submandibular.",
    refs: ["ODI-5"],
    cc: "CC18",
    fk: "FK7",
    cog: 2,
    diff: 2,
    concept: "fascial-space-perforation",
    sec: "oms-infections"
  },
  { ...BASE,
    id: "b-oms-0141",
    phase: "plan",
    checked: R1x2,
    pbox: {"patient":"Male, 61 years old","cc":"\"There's a white spot on my tongue that won't rub off.\" (about 6 weeks)","hx":["Type 2 diabetes; metformin 1000 mg twice daily","No known drug allergies","Smokes 20 cigarettes a day for 35 years","Lives near an oral surgeon; wants the spot checked"],"findings":["Left lateral tongue: 1.5 cm white, nonwipeable plaque with a small red area","No sharp cusp or rough restoration nearby","No palpable neck lymph nodes"]},
    stem: "According to the ADA's 2026 living guideline, what is the best next step for the lesion?",
    choices: ["Brush cytology, with biopsy only if the cells look abnormal","Scalpel or punch biopsy, or referral to a surgeon for one","Toluidine blue staining to decide whether to biopsy","Autofluorescence imaging to decide whether to biopsy"],
    answer: 1,
    fixed: false,
    ex: "A suspicious white and red lesion needs a definitive diagnosis, and the ADA's 2026 living guideline keeps biopsy as the reference standard, with immediate biopsy or specialist referral as the core step. The tempting wrong answer is brush cytology, but the guideline recommends against cytology adjuncts except when a biopsy is not possible, and he can reach a surgeon. A brush sample also lacks the tissue architecture needed to grade dysplasia or show invasion.",
    why: ["Brush cytology collects loose cells, without the architecture to grade dysplasia, and the ADA recommends against it when a biopsy is possible.","Correct. Biopsy is the reference standard for an oral potentially malignant disorder, and immediate biopsy or referral is the ADA's key step.","The ADA's living guideline makes a conditional recommendation against vital staining such as toluidine blue as an adjunct.","The ADA's living guideline makes a conditional recommendation against light-based adjuncts such as autofluorescence."],
    cue: "Suspicious lesion: cut a piece, don't paint it, light it or brush it.",
    refs: ["BX-1","BX-2","BX-3","BX-4"],
    cc: "CC32",
    fk: "FK6",
    cog: 2,
    diff: 1,
    concept: "adjuncts-vs-biopsy",
    sec: "oms-biopsy"
  },
  { ...BASE,
    id: "b-oms-0142",
    phase: "plan",
    fmt: "except",
    checked: R2,
    stem: "Each of the following is an indication to remove a torus EXCEPT one. Which is the EXCEPTION?",
    choices: ["A palatal torus whose covering mucosa ulcerates again and again","A mandibular torus that keeps a planned complete denture from seating","A small mandibular torus causing no symptoms in a dentate patient","A lobulated torus with deep undercuts in an edentulous patient"],
    answer: 2,
    fixed: false,
    ex: "A torus is benign bone, and in a dentate patient it usually needs no removal unless it interferes with function or causes discomfort, so a small, symptom-free torus in a dentate mouth is left alone. Mucosa over a torus that keeps ulcerating, a torus that blocks a denture, and deep undercuts or multiple nodules are each listed indications. The tempting wrong pick is the lobulated torus, but deep undercuts and nodules are a listed indication, and in an edentulous patient a torus hinders the denture.",
    why: ["Mucosa over a torus that is traumatized with repeated ulceration is a listed indication for removal.","A torus that prevents a denture from seating in an edentulous patient is removed before the denture is made.","Correct. In a dentate patient a torus usually needs no removal unless it interferes with function or causes discomfort, and this one does neither.","Deep undercuts and multiple nodules are a listed indication, and in an edentulous patient a torus that hinders denture placement is removed first."],
    cue: "Leave a quiet torus in a dentate mouth; remove one that blocks a denture, ulcerates or hides deep undercuts.",
    refs: ["PPS-1"],
    cc: "CC36",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "torus-removal-indications",
    sec: "oms-preprosthetic"
  },
  { ...BASE,
    id: "b-oms-0143",
    phase: "plan",
    checked: R2,
    stem: "Tooth 8 will be extracted and later replaced with an implant. In the Avila-Ortiz meta-analysis, how did grafting the socket at extraction compare with extraction alone?",
    choices: ["Ridge loss was the same as with extraction alone","The ridge kept its full width and height after extraction","More ridge height was kept, but width loss was unchanged","Less ridge width and height were lost than without a graft"],
    answer: 3,
    fixed: false,
    ex: "After an extraction the ridge resorbs, up to about half its width, more on the buccal side. Avila-Ortiz pooled randomized trials in nonmolar sites and found that grafting the socket preserved about 1.89 mm more width and 2.07 mm more midbuccal height than extraction alone: less loss, but not none. The tempting wrong answer is that the grafted ridge kept its full dimensions, but grafted sites still lost bone, only less.",
    why: ["Assuming a graft only fills the socket leads here, but grafting was effective in limiting ridge reduction compared with extraction alone.","Overstating the effect leads here: grafting limited ridge loss but did not prevent it, so the ridge did not keep its full dimensions.","Remembering only the height benefit leads here, but grafting also preserved about 1.89 mm more buccolingual width.","Correct. Socket grafting preserved about 1.89 mm more width and 2.07 mm more midbuccal height than extraction alone: less ridge loss, not none."],
    cue: "Ridge preservation preserves some ridge, not all: about 2 mm of width and 2 mm of height saved.",
    refs: ["PPS-12","EXO-12"],
    cc: "CC36",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "ridge-preservation",
    sec: "oms-preprosthetic"
  },
  { ...BASE,
    id: "b-oms-0144",
    phase: "dx",
    checked: R1x1,
    stem: "After a frontal blow in a car crash, a 34-year-old man has bilateral circumorbital ecchymosis, epistaxis, a lengthened face with his posterior teeth meeting first, a step at both infraorbital rims and numbness of both cheeks. Which fracture is most likely?",
    choices: ["Le Fort II fracture","Le Fort I fracture","Le Fort III fracture","Zygomaticomaxillary complex fracture"],
    answer: 0,
    fixed: false,
    ex: "Raccoon eyes, epistaxis and a lengthened face with posterior gagging of the occlusion point to a Le Fort II or III fracture. The step at the infraorbital rims, the Le Fort II line's unique marker, and infraorbital nerve numbness distinguish Le Fort II from III. The tempting wrong answer is Le Fort III, which gives the same gross midface signs, but its line runs through the zygomatic arch and frontozygomatic region rather than the infraorbital rim.",
    why: ["Correct. Raccoon eyes and a lengthened face with posterior gagging plus a step at the infraorbital rim and infraorbital numbness are the Le Fort II pattern; the rim is its unique marker.","Le Fort I runs low, below the zygomatic buttress, separating only the tooth-bearing maxilla, with little facial swelling and no orbital or rim signs.","Le Fort III shares the raccoon eyes and dish face, but a step at the infraorbital rim distinguishes II from III; III's unique marker is the zygomatic arch.","A ZMC fracture follows a blow to one cheek and gives one-sided signs with a flat malar prominence, not a bilateral, lengthened face with posterior gagging."],
    cue: "Le Fort markers: I = edge of the nasal aperture, II = infraorbital rim, III = zygomatic arch.",
    refs: ["MFX-12","MFX-13","MFX-14"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "le-fort-and-zmc",
    sec: "oms-trauma",
    hy: "Telling the midface fractures apart by their signs (Le Fort I, II, III, the zygomaticomaxillary complex) is the facial fracture item asked most."
  },
  { ...BASE,
    id: "b-oms-0145",
    phase: "dx",
    checked: R1x2,
    stem: "A 22-year-old man was punched on the left cheek 2 days ago. His left malar prominence looks flat, a step is felt at the left infraorbital rim, his left upper lip and side of the nose are numb, and he cannot open his mouth fully. Which fracture best explains these findings?",
    choices: ["Le Fort I fracture","Le Fort III fracture","Zygomaticomaxillary complex fracture","Isolated orbital floor blowout fracture"],
    answer: 2,
    fixed: false,
    ex: "A blow to one cheek followed by a flat malar prominence, a step at the infraorbital rim, infraorbital nerve numbness and limited opening is the zygomaticomaxillary complex fracture: the depressed zygoma or arch blocks the coronoid process. The tempting wrong answer is an orbital floor blowout, which can also numb the infraorbital nerve, but in a blowout the orbital rim stays intact, so a palpable rim step rules it out.",
    why: ["Le Fort I separates the tooth-bearing maxilla below the zygomatic buttress; it gives malocclusion and a mobile maxilla, not a flat cheek or a rim step.","Le Fort III separates the whole midface from the skull base with bilateral signs such as raccoon eyes and a dish face, not a one-sided flat cheek after a punch.","Correct. Flattened malar prominence, an infraorbital rim step, infraorbital paresthesia and limited opening from the zygoma impinging on the coronoid process are the ZMC signs after a blow to the cheek.","A blowout fracture displaces the orbital floor while the orbital rim stays intact, so it does not produce a rim step or a flat cheek."],
    cue: "Flat cheek + rim step + numb lip + can't open = ZMC (the zygoma hits the coronoid).",
    refs: ["MFX-14","MFX-12","MFX-13","MFX-15"],
    cc: "CC18",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "le-fort-and-zmc",
    sec: "oms-trauma"
  },
  { ...BASE,
    id: "b-oms-0146",
    phase: "plan",
    checked: R1x2,
    stem: "A 9-year-old boy was hit in the right eye by a baseball an hour ago. The eye shows no bruising or subconjunctival hemorrhage, but he cannot look up with it and his pulse is 52/min. What is the most appropriate management?",
    choices: ["Observation, with repair only if double vision persists after 2 weeks","Urgent surgical release of the trapped inferior rectus muscle","Floor repair only if CT shows a defect over half of the orbital floor","Oral corticosteroids, with reassessment of eye movement in 1 week"],
    answer: 1,
    fixed: false,
    ex: "A quiet, white eye with severely restricted upward gaze and bradycardia in a child is the white-eyed (trapdoor) blowout: the floor fragment has snapped back and trapped the inferior rectus, and the oculocardiac reflex slows the pulse. It is a surgical emergency and, with vagal signs, an absolute indication for immediate repair. The tempting wrong answer is watching and waiting, because the eye looks so benign, but the missing bruising is the hallmark of the trapdoor, not reassurance.",
    why: ["Waiting 2 weeks treats it like an uncomplicated adult floor fracture; a white-eyed blowout with restricted gaze and vagal signs is a surgical emergency needing immediate intervention.","Correct. A child with a white eye, severely restricted upward gaze and bradycardia has a trapdoor fracture trapping the inferior rectus, a surgical emergency and an absolute indication for repair.","A floor defect over half the orbital floor is only a relative indication; in a trapdoor fracture the fragment returns to place, and entrapment with vagal signs is an absolute indication whatever the defect size.","Delaying for a week of medical treatment ignores that the white-eyed blowout is a surgical emergency needing immediate intervention."],
    cue: "White eye + can't look up + slow pulse in a child = trapdoor: release it now.",
    refs: ["MFX-16","MFX-15"],
    cc: "CC18",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "orbital-blowout-trapdoor",
    sec: "oms-trauma"
  },
  { ...BASE,
    id: "b-oms-0147",
    phase: "dx",
    checked: R1x2,
    stem: "A 63-year-old man had 66 Gy to the mandible for oropharyngeal cancer 2 years ago and has taken oral alendronate for 3 years. Bone has been exposed in the tooth 19 socket for 4 months since its extraction, and a biopsy shows no tumor. Applying the AAOMS 2022 MRONJ case definition, which diagnosis fits best?",
    choices: ["Osteoradionecrosis","Medication-related osteonecrosis of the jaw","Combined MRONJ and osteoradionecrosis","Recurrent carcinoma in the mandible"],
    answer: 0,
    fixed: false,
    ex: "He meets two of the three MRONJ criteria (antiresorptive therapy and bone exposed over 8 weeks), but the AAOMS definition requires no history of radiation to the jaws, so his mandibular radiation excludes MRONJ. Exposed irradiated bone that has failed to heal for over 3 months with no tumor is osteoradionecrosis. The tempting wrong answer is MRONJ, because of the alendronate, but jaw radiation rules it out whatever drug he takes.",
    why: ["Correct. Jaw radiation excludes MRONJ, and irradiated bone exposed and unhealed for over 3 months with tumor excluded is osteoradionecrosis.","Alendronate and exposure over 8 weeks meet two criteria, but all three are required, and a history of jaw radiation fails the third.","A dual label assumes the drug adds an MRONJ diagnosis, but the MRONJ definition excludes anyone with jaw radiation, so only osteoradionecrosis applies.","The biopsy shows no tumor, and nonhealing irradiated bone without persisting or recurrent tumor is defined as osteoradionecrosis."],
    cue: "Radiation to the jaw trumps the pill: never call it MRONJ; rule out tumor, then call nonhealing exposed bone ORN.",
    refs: ["MR-1","ORN-1","ORN-4","ORN-5"],
    cc: "CC32",
    fk: "FK6",
    cog: 3,
    diff: 2,
    concept: "mronj-vs-orn",
    sec: "oms-mronj-orn"
  },
  { ...BASE,
    id: "b-oms-0148",
    phase: "plan",
    checked: R1x2,
    stem: "An implant is planned for the tooth 30 site, and CBCT shows 14 mm of bone from the crest to the roof of the inferior alveolar canal. Keeping the conventional safety margin above the canal, what is the longest implant that fits?",
    choices: ["10 mm","12 mm","13 mm","14 mm"],
    answer: 1,
    fixed: true,
    ex: "The conventional safety distance between a mandibular implant and the inferior alveolar canal is 2 mm, still the standard reference in the CBCT era, so 14 mm minus 2 mm leaves 12 mm. The tempting wrong answer is 13 mm, from a recent review suggesting 1 mm might be safe, but 1 mm is not the conventional margin. 10 mm applies the 4 mm anterior-loop margin, which belongs in front of the mental foramen, not above the canal.",
    why: ["10 mm leaves 4 mm, the margin recommended in front of the mental foramen for the anterior loop, not the margin above the canal.","Correct. 14 mm minus the conventional 2 mm safety margin above the inferior alveolar canal is 12 mm.","13 mm leaves only 1 mm; a review suggests 1 mm might be safe, but the conventional standard margin is 2 mm.","14 mm leaves no margin at all, putting the implant tip at the canal roof."],
    cue: "Canal: stay 2 mm above. Mental foramen: stay about 4 mm in front.",
    refs: ["IMP-9","IMP-10"],
    cc: "CC36",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "implant-nerve-distance",
    sec: "oms-implants"
  },
 {
   id: 'b-oms-0152',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Female, 29 years old',
     cc: '"My referral says my lower right wisdom tooth is impacted." (1 week)',
     hx: [
       'Seasonal allergies; loratadine 10 mg daily',
       'Oral surgeon referral notes tooth 32 is Pell and Gregory position C, class I',
       'No drug allergies; graphic designer; nonsmoker'
     ],
     findings: [
       'BP 116/72 mmHg, pulse 68/min',
       'Tooth 32 unerupted; mucosa intact; opening 45 mm'
     ]
   },
   stem: 'Which panoramic radiograph description of tooth 32 matches that classification relative to tooth 31?',
   choices: [
     'Below occlusal plane; ramus space narrower than crown',
     'Below cervical line; most of crown inside ramus',
     'Below cervical line; ramus space fits entire crown',
     'At occlusal plane; ramus space fits entire crown'
   ],
   answer: 2,
   fixed: false,
   ex: "In the Pell and Gregory classification, position C places tooth 32's highest point beneath tooth 31's cervical line, while class I means anterior-ramus space accommodates the entire crown. The most tempting wrong answer is position C, class III (crown inside the ramus), which gets depth right but confuses class I with the most restricted ramus space.",
   why: [
     'Matches position B, class II: below the occlusal plane but not below the cervical line, with less space than the crown width.',
     'Gets position C right but misreads class I as class III, where most or all of the crown sits inside the ramus.',
     "Correct. Position C locates tooth 32 below tooth 31's cervical line, and class I provides clearance in front of the ramus for the whole crown.",
     "Matches position A, class I: ramus clearance is adequate, yet tooth 32 sits level with or higher than tooth 31's occlusal plane."
   ],
   cue: 'Pell and Gregory: C = below cervical line (deepest); I = whole crown fits ahead of the ramus.',
   refs: [
     'TMX-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC32',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'pell-gregory-classification',
   sec: 'oms-third-molars',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0153',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Female, 34 years old',
     cc: '"My lower left lip feels slightly numb, though much better now." (3 months)',
     hx: [
       'Surgical extraction of tooth 17 three months ago',
       'Migraine; sumatriptan as needed; nonsmoker',
       'Mild hypoesthesia is steadily improving and well tolerated'
     ],
     findings: [
       'BP 120/76 mmHg, pulse 70/min',
       'Socket healed; normal tongue sensation; no pain or dysesthesia',
       'Two-point discrimination mildly reduced but improved since baseline'
     ]
   },
   stem: 'According to Tank 2025 and Sarikov 2014, what is the best management now?',
   choices: [
     'Monitor with periodic neurosensory testing',
     'Refer immediately for microsurgical nerve repair',
     'Declare the deficit permanent and end follow-up',
     'Explore the canal surgically for decompression'
   ],
   answer: 0,
   fixed: false,
   ex: 'Although persistent lack of recovery around 3 months generally prompts consideration of microsurgery, Tank 2025 specifically notes that microsurgical repair is contraindicated when sensory function is improving or hypoesthesia is well tolerated. Because her sensation has steadily improved without dysesthesia or worsening symptoms, continued monitoring is best. The most tempting wrong answer is immediate referral for microsurgery, triggered by the 3-month mark while overlooking her recovery.',
   why: [
     'Correct. Tank 2025 advises against microsurgery when sensation is improving or hypoesthesia is well tolerated, favoring continued observation and testing.',
     'Applies the 3-month surgery benchmark mechanically; Tank 2025 lists improving sensation and well-tolerated hypoesthesia as contraindications to microsurgical repair.',
     'Confuses 3 months with the definition of permanence; Sarikov 2014 states a deficit is considered permanent only past 6 months.',
     'Proposes unnecessary invasive surgery despite steady recovery and absent dysesthesia or worsening hypoesthesia, which Tank 2025 advises against.'
   ],
   cue: '3 months with no recovery = weigh repair; improving or well-tolerated = keep watching; permanent = past 6 months.',
   refs: [
     'NVI-6',
     'NVI-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'nerve-injury-followup',
   sec: 'oms-complications',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0154',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 8 years old (24 kg)',
     cc: '"My lower left baby tooth hurts when I bite." (2 weeks)',
     hx: [
       'Cyanotic heart defect repaired with prosthetic patch 4 months ago',
       'Amoxicillin: widespread hives and lip swelling 2 years ago',
       'Seasonal allergies; cetirizine 5 mg as needed'
     ],
     findings: [
       'BP 102/64 mmHg, pulse 88/min, temperature 36.7 °C',
       'Primary tooth K: nonrestorable caries; extraction planned'
     ]
   },
   stem: 'Under AHA prophylaxis guidance, which oral dose should be given 30 to 60 minutes before extraction?',
   choices: [
     'Clarithromycin 1,200 mg',
     'Azithromycin 360 mg',
     'Cephalexin 1,200 mg',
     'Azithromycin 500 mg'
   ],
   answer: 1,
   fixed: false,
   ex: 'A congenital heart defect completely repaired with prosthetic material requires prophylaxis during the first 6 months after repair. Because penicillin caused hives and lip swelling (urticaria and angioedema), cephalosporins must be avoided, leaving a macrolide at the pediatric dose of 15 mg/kg: 24 kg x 15 mg/kg = 360 mg of azithromycin. The most tempting wrong answer is cephalexin 1,200 mg (50 mg/kg), which violates the allergy restriction.',
   why: [
     'Applies the 50 mg/kg penicillin/cephalosporin multiplier instead of the 15 mg/kg macrolide pediatric dose (24 x 15 = 360 mg, not 1,200 mg).',
     'Correct. Within 6 months of prosthetic patch repair and with urticaria/angioedema to amoxicillin, azithromycin at 15 mg/kg gives 24 x 15 = 360 mg.',
     'Contraindicated by the allergy history; cephalosporins are avoided when penicillin caused anaphylaxis, angioedema, or urticaria.',
     'Gives the fixed adult dose without weight-adjusting; at 24 kg, the 15 mg/kg pediatric dose is 360 mg rather than 500 mg.'
   ],
   cue: 'Repaired CHD with prosthetic material: cover for 6 months. Hives/swelling: no cephalexin. Macrolide child dose = 15 mg/kg.',
   refs: [
     'IE-2',
     'IE-5',
     'IE-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC32',
   fk: 'FK6',
   cog: 3,
   diff: 3,
   concept: 'ie-prophylaxis-regimen',
   sec: 'oms-preop',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0155',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 39 years old',
     cc: '"The tooth socket is still slowly oozing blood." (4 hours post-extraction)',
     hx: [
       'Routine extraction of tooth 14 earlier today',
       'Hypothyroidism; levothyroxine 50 mcg daily; no blood thinners',
       'Bit firmly on moistened gauze for 20 minutes once; oozing persists'
     ],
     findings: [
       'Alert, no dizziness, speaks normally',
       'Slow ooze described; no pulsatile bleeding or swelling'
     ]
   },
   stem: 'Following SDCEP guidance, what should he be advised to do next?',
   choices: [
     'Rinse gently with warm salt water to clear blood',
     'Go straight to the emergency department for packing',
     'Lie flat and hold ice firmly against his cheek',
     'Repeat 20 minutes of firm biting on moist gauze'
   ],
   answer: 3,
   fixed: false,
   ex: 'Persistent oozing a few hours after extraction represents reactionary bleeding. Under SDCEP guidance, a patient who is not taking anticoagulant or antiplatelet medication may repeat firm biting on a moistened rolled gauze pad for 20 minutes once before seeking emergency care. The most tempting wrong answer is going straight to the emergency department, which applies immediately when bleeding fails to stop in a patient on antithrombotic drugs.',
   why: [
     'Rinsing disturbs clot formation and fails to deliver socket compression, so it should be avoided.',
     'Skips the extra home trial; immediate emergency care after one failed attempt applies to patients taking anticoagulants or antiplatelets.',
     'Lying flat is discouraged (keep the head raised), and external ice does not replace direct pressure on the socket.',
     'Correct. Without anticoagulant or antiplatelet use, SDCEP allows repeating firm pressure with moistened gauze for 20 minutes once before emergency care.'
   ],
   cue: 'No blood thinners: failed 20-minute gauze bite can be repeated once before going to the ER.',
   refs: [
     'PXB-2',
     'PXB-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'post-extraction-bleeding-first-step',
   sec: 'oms-complications',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0156',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 68 years old',
     cc: '"My oncologist wants my teeth cleared before IV bone medication." (1 week)',
     hx: [
       'Prostate cancer with bone metastases; no prior jaw radiation',
       'Scheduled to begin IV zoledronic acid; brief delay approved by oncologist',
       'Hypertension; amlodipine 5 mg daily; former smoker'
     ],
     findings: [
       'BP 132/78 mmHg, pulse 74/min',
       'Tooth 31: gross caries into furcation; poor prognosis; apical radiolucency'
     ]
   },
   stem: 'According to AAOMS 2022, what is the preferred management of tooth 31?',
   choices: [
     'Start zoledronic acid first, then retain the roots',
     'Extract tooth 31 now and delay therapy until healing',
     'Place on antimicrobial rinses and observe during therapy',
     'Perform root canal treatment later once therapy starts'
   ],
   answer: 1,
   fixed: false,
   ex: 'Before starting cancer-dose antiresorptive therapy, AAOMS 2022 advises completing a full dental exam with radiographs, extracting nonrestorable or poor-prognosis teeth first, and delaying the medication if the systemic condition permits until mucosalization or bone healing occurs. Because his oncologist cleared a brief delay, extracting tooth 31 now avoids surgery during therapy. The most tempting wrong answer is starting therapy and retaining the roots, which is reserved for teeth managed during ongoing cancer-dose therapy.',
   why: [
     'Confuses active-therapy management with pre-therapy optimization; root retention is weighed during therapy, not before starting when delay is safe.',
     'Correct. Before cancer-dose antiresorptives, poor-prognosis teeth should be extracted first, delaying therapy until healing when medically permitted.',
     'Leaves a hopeless infected tooth in place during high-risk therapy instead of eliminating the source beforehand.',
     'Defers invasive care into the higher-risk treatment window despite the oncologist approving a brief delay for pre-therapy clearance.'
   ],
   cue: 'Cancer antiresorptive NOT started yet: pull hopeless teeth first and let heal; ALREADY running: consider keeping roots.',
   refs: [
     'MR-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC32',
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'mronj-tooth-during-therapy',
   sec: 'oms-mronj-orn',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0157',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Female, 70 years old',
     cc: '"My back implant feels loose and the gum looks raw." (10 weeks)',
     hx: [
       'Osteoporosis; alendronate (Fosamax®) 70 mg weekly for 6 years',
       'Implant 19 placed 8 years ago; no jaw radiation',
       'No cancer; nonsmoker'
     ],
     findings: [
       'BP 126/74 mmHg, pulse 72/min',
       'Exposed bone at site 19 for 10 weeks; no jaw metastasis',
       'Implant 19 moves inside loose bone; threads flush to bone'
     ]
   },
   stem: 'According to AAOMS 2022, which description best fits this complication?',
   choices: [
     'Peri-implantitis with gradual crestal bone loss',
     'Early failure from poor stability at placement',
     'Late en bloc failure within a bone sequestrum',
     'Unrelated event since placement preceded therapy'
   ],
   answer: 2,
   fixed: false,
   ex: 'Exposed bone persisting longer than 8 weeks with antiresorptive exposure and no jaw radiation or metastasis meets the MRONJ case definition. AAOMS 2022 notes that most bisphosphonate-related implant necrosis occurs late (more than 12 months), often at implants placed before therapy began, and presents as en bloc failure with osseointegration preserved inside the sequestrum. The most tempting wrong answer is dismissing it as unrelated because placement came before alendronate.',
   why: [
     'Expects classic thread-surface bone loss with a loosening implant, whereas this implant stays tightly attached inside a detached necrotic block.',
     'Early surgical failure occurs near initial placement; this implant functioned for 8 years before failing late.',
     'Correct. AAOMS 2022 reports most implant-related necrosis is late (>12 months), often at pre-therapy implants, presenting as en bloc failure inside the sequestrum.',
     'Assumes pre-therapy placement protects the implant; AAOMS 2022 specifically notes necrosis often affects implants placed before bisphosphonates began.'
   ],
   cue: 'Implant + bisphosphonate: late (>12 mo), even if placed first, fails en bloc still fused to dead bone.',
   refs: [
     'IMP-19',
     'MR-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC36',
   fk: 'FK1',
   cog: 2,
   diff: 3,
   concept: 'implants-antiresorptives',
   sec: 'oms-implants',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0158',
   lec: 'oms',
   type: 'mcq',
   fmt: 'not',
   pbox: {
     patient: 'Female, 54 years old',
     cc: '"My tongue feels pushed up and it hurts to swallow." (2 days)',
     hx: [
       'Type 2 diabetes; metformin 500 mg twice daily',
       'Hypertension; lisinopril 10 mg daily; no drug allergies',
       'Necrotic tooth 31 untreated for 6 months'
     ],
     findings: [
       'Temperature 38.9 °C, pulse 108/min, BP 134/86 mmHg',
       "Clinical exam and CT confirm Ludwig's angina"
     ]
   },
   stem: "Which fascial space is NOT part of the classic definition of Ludwig's angina?",
   choices: [
     'Pterygomandibular space',
     'Right submandibular space',
     'Left sublingual space',
     'Submental space'
   ],
   answer: 0,
   fixed: false,
   ex: "Ludwig's angina is classically defined by bilateral involvement of both submandibular spaces, both sublingual spaces, and the submental space. The pterygomandibular space is not part of that classic definition, making it the correct answer. It is the most tempting wrong choice to overlook because infections from mandibular third molars can spread directly into the pterygomandibular space, though doing so falls outside the defining triad.",
   why: [
     "Correct. Classic Ludwig's angina involves the submental and bilateral submandibular and sublingual spaces, not the pterygomandibular space.",
     "Part of the defining involvement; Ludwig's angina always involves both submandibular spaces bilaterally.",
     'Part of the defining involvement; both sublingual spaces are included, elevating the floor of the mouth and tongue.',
     'Part of the defining involvement; the unpaired submental space is involved along with the bilateral floor-of-mouth spaces.'
   ],
   cue: "Ludwig's 5-space classic set: 1 submental + 2 submandibular + 2 sublingual (no pterygomandibular).",
   refs: [
     'ODI-9',
     'ODI-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK7',
   cog: 2,
   diff: 2,
   concept: 'ludwig-angina',
   sec: 'oms-infections',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0159',
   lec: 'oms',
   type: 'mcq',
   fmt: 'except',
   stem: 'A patient is admitted with a severe spreading odontogenic infection arising from a necrotic mandibular molar. According to the 2022 Biology review, each of the following bacterial genera is among the five most common in severe odontogenic infections EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Peptostreptococcus',
     'Fusobacterium',
     'Porphyromonas',
     'Staphylococcus'
   ],
   answer: 3,
   fixed: false,
   ex: 'The 2022 Biology review lists five most common genera in severe odontogenic infections: Prevotella, Peptostreptococcus, Fusobacterium, Porphyromonas, and Streptococcus. Staphylococcus is not among those five genera, though it is easily confused with Streptococcus.',
   why: [
     'Peptostreptococcus is one of the five most common genera listed for severe odontogenic infections in the 2022 Biology review.',
     'Fusobacterium is one of the five most common genera listed for severe odontogenic infections in the 2022 Biology review.',
     'Porphyromonas is one of the five most common genera listed for severe odontogenic infections in the 2022 Biology review.',
     'Correct. Staphylococcus is absent from the five most common genera listed in the 2022 Biology review and is easily confused with Streptococcus.'
   ],
   cue: 'Top 5 severe tooth-infection genera: 4 anaerobes (Prevotella, Peptostreptococcus, Fusobacterium, Porphyromonas) + Streptococcus.',
   refs: [
     'ODI-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK7',
   cog: 1,
   diff: 2,
   concept: 'odontogenic-flora',
   sec: 'oms-infections',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0160',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 44 years old',
     cc: '"My cheek swelled shut and I feel dizzy." (2 days)',
     hx: [
       'Hypertension; lisinopril 10 mg daily; immunocompetent',
       'Broken tooth 11 untreated; no allergies; nonsmoker'
     ],
     findings: [
       'Temperature 39.7 °C, pulse 116/min, BP 102/68 mmHg',
       'Infraorbital swelling closing left eye; lethargic',
       'Opening 42 mm; floor of mouth soft; swallows easily'
     ]
   },
   stem: 'Under FGDP(UK)/FDS RCS England 2020 guidance, what is the best next step?',
   choices: [
     'Extract tooth 11 now with oral amoxicillin',
     'Refer urgently to a hospital specialist',
     'Start oral antibiotics and recheck in 48 hours',
     'Incise and drain chairside, then send home'
   ],
   answer: 1,
   fixed: false,
   ex: 'Normal mouth opening and easy swallowing do not make this a localized outpatient case. Under FGDP(UK)/FDS RCS England 2020 guidance, a temperature above 39.5 °C, tachycardia, lethargy, dizziness suggesting dehydration, and swelling closing the eye are each urgent hospital-specialist referral criteria. The strongest distractor is chairside drainage with discharge, an option limited to localized disease lacking signs suggesting septicemia or orbital closure.',
   why: [
     'Source control alone in the office leaves signs suggesting septicemia (>39.5 °C, tachycardia, lethargy) and eye-closing swelling untreated.',
     'Correct. RCS 2020 calls for urgent referral to a hospital specialist for fever above 39.5 °C, lethargy, tachycardia, dehydration, or swelling closing the eye.',
     'Oral antibiotics with delayed review dangerously postpones hospital care despite signs suggesting septicemia and eye closure.',
     'Chairside drainage suits localized infections without systemic spread; RCS 2020 directs patients with these red flags to hospital care.'
   ],
   cue: "Normal opening doesn't clear red flags: RCS temp >39.5 °C, tachycardia, lethargy, or eye closure = urgent hospital referral.",
   refs: [
     'ODI-11',
     'ODI-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK7',
   cog: 3,
   diff: 2,
   concept: 'infection-emergency-referral',
   sec: 'oms-infections',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0161',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 36 years old',
     cc: '"My extraction site aches worse and tastes bad." (3 days post-extraction)',
     hx: [
       'Surgical removal of tooth 32 three days ago',
       'Mild asthma; albuterol as needed; nonsmoker'
     ],
     findings: [
       'Temperature 38.5 °C; mild right cheek swelling',
       'Tender right submandibular lymph node; opening 34 mm',
       'Tooth 32 socket: pus draining, red margins; no retained root on radiograph'
     ]
   },
   stem: 'Which is the most likely diagnosis for the painful tooth 32 site?',
   choices: [
     'Alveolar osteitis of tooth 32',
     'Normal day-3 healing pain',
     'Bacterial socket infection',
     'Retained root fragment'
   ],
   answer: 2,
   fixed: false,
   ex: 'Although worsening pain and bad taste at day 3 mimic alveolar osteitis, dry socket is diagnosed only after other causes are excluded and lacks systemic or spreading infection signs. Fever (38.5 °C), facial swelling, tender lymphadenopathy, and purulent drainage point to a bacterial infection requiring source drainage and adjunct antibiotics. The most tempting wrong answer is alveolar osteitis, triggered solely by the day-3 timing and bad taste.',
   why: [
     'Anchors on day-3 timing and foul taste while ignoring fever, cheek swelling, tender lymphadenopathy, and pus, which indicate infection rather than dry socket.',
     'Underestimates pathology; fever, lymph node tenderness, swelling, and purulent discharge are not normal day-3 healing findings.',
     'Correct. Fever, cheek swelling, tender lymph node, and draining pus identify bacterial infection rather than alveolar osteitis.',
     'Excluded directly by the periapical radiograph showing no retained root fragment in the socket.'
   ],
   cue: 'Day 3 + bad taste looks like dry socket, but fever + swelling + tender node + pus = infection.',
   refs: [
     'DSO-1',
     'ODI-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'dry-socket-diagnosis',
   sec: 'oms-complications',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0162',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 23 years old',
     cc: '"How do I avoid dry socket?" (surgery next week)',
     hx: [
       'Healthy; no medications or allergies',
       'Planned surgical removal of impacted tooth 17'
     ],
     findings: [
       'BP 118/72 mmHg, pulse 68/min; afebrile',
       'Tooth 17: full bony impaction, no swelling or pus'
     ]
   },
   stem: 'He asks about intrasocket 0.2% chlorhexidine gel instead of rinsing. Based on Cochrane 2022 and Ghosh 2022, which statement is accurate?',
   choices: [
     'Intrasocket 0.2% chlorhexidine gel outperforms 0.12% rinse',
     'Routine extractions exceed 30% dry socket rates',
     'Chlorhexidine rinse yields lower NNT than routine care',
     'Intra-alveolar chlorhexidine carries no fatal allergy risk'
   ],
   answer: 2,
   fixed: false,
   ex: "Cochrane 2022 reports dry socket rates above 30% for surgical third molar removals versus 1% to 5% for routine extractions, lowering chlorhexidine rinse's number needed to treat (NNT) from 162 (at 1%) and 33 (at 5%) to 7 (at 30%). The most tempting wrong choice is gel outperforming rinse, but Cochrane found low-certainty evidence with no superiority (relative risk 0.74; confidence interval crosses 1). Ghosh 2022 notes two fatal allergic reactions linked to intra-alveolar chlorhexidine.",
   why: [
     'Assuming a concentrated local gel beats a rinse leads here, yet Cochrane 2022 found 0.2% gel was not superior to 0.12% rinse (relative risk 0.74, P = 0.22; low-certainty evidence).',
     'Routine extractions cause dry socket in roughly 1% to 5% of cases; rates above 30% occur after surgical removal of impacted mandibular third molars.',
     'Correct. With baseline risk of 30% or more in impacted mandibular third molar surgery (versus 1% to 5% routine), chlorhexidine rinse NNT falls to about 7 rather than 33 or 162.',
     'Assuming topical antiseptics lack severe systemic risk leads here, yet Ghosh 2022 reports two fatal hypersensitivity cases associated with intra-alveolar chlorhexidine.'
   ],
   cue: 'Higher baseline risk drops CHX rinse NNT to 7; gel does not beat rinse; skip antibiotics without infection.',
   refs: [
     'DSO-4',
     'DSO-5',
     'DSO-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'dry-socket-prevention',
   sec: 'oms-complications',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0163',
   lec: 'oms',
   type: 'mcq',
   fmt: 'least',
   pbox: {
     patient: 'Male, 34 years old',
     cc: `"I can't... breathe right..." (40 min after bike crash)`,
     hx: [
       'Face-first guardrail impact; no helmet',
       'No medical problems, medications, or allergies'
     ],
     findings: [
       'Agitated, 28 breaths/min, cannot finish sentences',
       'BP 134/82 mmHg, pulse 112/min, SpO2 93%',
       'Mobile maxilla, intraoral blood; missing lower partial',
       'Bilateral anterior mandibular steps; mild neck tenderness'
     ]
   },
   stem: 'During the ATLS primary survey, which step is LEAST appropriate for managing or monitoring the airway?',
   choices: [
     'Restricting neck motion throughout the survey',
     'Advancing a nasal endotracheal tube',
     'Clearing blood and dislodged appliances',
     'Watching breathing rate and full sentences'
   ],
   answer: 1,
   fixed: false,
   ex: 'He has midface instability and a bilateral anterior mandible fracture, risking nasopharyngeal obstruction and posterior tongue fall; nasal endotracheal intubation must be avoided in facial and midface injury. The most tempting wrong pick is watching breathing rate and sentences as supposedly too passive, yet tachypnea and inability to speak sentences are the early signs of airway compromise, and agitation points to hypercarbia. Cervical spine restriction and clearing debris remain core primary-survey priorities.',
   why: [
     'Trauma patients are treated for possible cervical spine injury until excluded, so flexing, extending, or rotating the neck must be prevented during airway care.',
     'Correct. The nasal route for intubation should not be used in facial and midface injury; tracheotomy may be required if airway control cannot otherwise be secured.',
     'Blood, secretions, avulsed teeth, and dislodged dentures can obstruct airflow and should be cleared promptly during the primary survey.',
     'Mistaking monitoring for delay leads here, yet rapid breathing and broken speech are classic early signs of airway compromise, while agitation flags hypercarbia.'
   ],
   cue: 'Midface injury: skip the nasal tube, protect the C-spine, clear debris, watch rate and speech.',
   refs: [
     'MFX-1',
     'MFX-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'trauma-primary-survey',
   sec: 'oms-trauma',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0164',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 8 years old',
     cc: '"I landed on my chin on the steps." (2 hours ago)',
     hx: [
       'Fell forward onto concrete; no loss of consciousness',
       'Healthy; no allergies; mixed dentition'
     ],
     findings: [
       'Submental laceration; neck nontender; clear speech',
       'Step between teeth 24 and 25; sublingual bruising',
       'Early molar contacts; anterior open bite',
       'Opening 20 mm; clear retromolar trigones bilaterally'
     ]
   },
   stem: 'Given the symphyseal injury, occlusal pattern, and pediatric site frequency in Pickrell 2017, which additional fracture pattern is most likely?',
   choices: [
     'Bilateral condylar fractures',
     'Bilateral mandibular angle fractures',
     'Unilateral left condylar fracture',
     'Unilateral right body fracture'
   ],
   answer: 0,
   fixed: false,
   ex: 'Force from a chin impact travels around the mandibular ring, and early molar contact plus an anterior open bite reflects bilateral breaks of either the condyles or the angles. The most tempting wrong choice is bilateral mandibular angle fractures, which share that bite change, but retromolar bruising is absent on both sides and Pickrell 2017 reports that pediatric mandible fractures involve the condyle in 40% to 70% of cases. Closed care with early mobilization helps avoid hemarthrosis and ankylosis.',
   why: [
     'Correct. Early posterior contact and open anterior bite point to bilateral condyle or angle breaks; clear retromolar trigones and 40% to 70% pediatric condyle frequency favor both condyles.',
     'Matches the same open-bite pattern, yet retromolar trigone bruising (the clue to angle breaks) is absent bilaterally, and the condyle dominates in children.',
     'Overlooks the symmetric midline impact and bilateral bite change, which a unilateral break does not explain as well as bilateral fractures.',
     'Fails to account for early posterior contact with an open anterior bite, and no lateral body step is noted.'
   ],
   cue: 'Kid chin blow + anterior open bite + clear retromolar trigones = bilateral condyles.',
   refs: [
     'MFX-5',
     'MFX-6',
     'MFX-18'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'mandible-fracture-second-site',
   sec: 'oms-trauma',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0165',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 41 years old',
     cc: '"My left jaw aches after a fall." (3 hours ago)',
     hx: [
       'Hypertension on lisinopril 10 mg daily; no allergies',
       'Rural clinic: panoramic and plain units only; no CT'
     ],
     findings: [
       'BP 138/86 mmHg, pulse 80/min; neck nontender',
       'Left angle swelling; left retromolar trigone bruising',
       'Mild malocclusion; maximal opening 28 mm',
       'Panoramic radiograph shows no clear displacement'
     ]
   },
   stem: 'Given the negative panoramic view and limitations cited by Pickrell 2017, which radiographic step comes next?',
   choices: [
     'Rule out a fracture with routine follow-up visits',
     'Order facial MRI for cortical mandibular breaks',
     'Repeat the panoramic radiograph with teeth closed',
     'Add a second plain radiograph at right angles'
   ],
   answer: 3,
   fixed: false,
   ex: 'Pickrell 2017 contrasts 86% panoramic sensitivity with 100% helical CT sensitivity (roughly a 14% miss rate, about 1 in 7 fractures), highlighting that posterior mandible breaks can be overlooked. Panoramic images also depict displacement in just one plane, so plain-radiograph assessment adds a second projection at right angles. The most tempting wrong pick is ruling out fracture after a negative panoramic image, despite classic retromolar bruising, malocclusion, and trismus.',
   why: [
     'Overtrusting the negative panoramic leads here, yet its cited sensitivity is only 86% (missing about 14%), and posterior mandible fractures are often missed.',
     'Substituting soft-tissue imaging leads here; CT, rather than MRI, is the primary study for facial trauma when available.',
     'Repeating the identical projection keeps the same single-plane blind spot and still risks missing an angle break.',
     'Correct. Without CT, adding a second plain radiograph at right angles offsets the panoramic image showing displacement in one plane only.'
   ],
   cue: 'Negative panoramic and no CT? It misses ~14% (posterior mandible); add a right-angle view.',
   refs: [
     'MFX-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'facial-fracture-imaging',
   sec: 'oms-trauma',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0166',
   lec: 'oms',
   type: 'mcq',
   fmt: 'except',
   stem: 'Each of the following findings, by itself, warrants removal of a tooth located in a mandibular fracture line EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Mobility caused by periodontal disease',
     'Drainage with periapical radiolucency',
     'Interference with bony segment reduction',
     'Lower-lip paresthesia on the same side'
   ],
   answer: 3,
   fixed: false,
   ex: 'Teeth in a mandibular fracture line are extracted when they block segment alignment, sit in infected bone, show mobility from fracture or periodontal disease, exhibit drainage or periapical radiolucency, or are themselves broken. Same-side lower-lip paresthesia reflects inferior alveolar nerve injury distal to the mandibular foramen from the jaw break itself, not grounds to pull a healthy tooth. The most tempting wrong choice is periodontal mobility, yet the rule covers mobility from either trauma or periodontal disease.',
   why: [
     'Mobility from either fracture or periodontal disease is an explicit reason to extract a tooth in the fracture line.',
     'Drainage and periapical radiolucency signal infection and apical pathology, both clear indications for removal.',
     'A tooth that blocks adequate alignment of the fractured segments should be removed so the bone can be reduced.',
     'Correct. Ipsilateral lower-lip paresthesia signals inferior alveolar nerve injury distal to the mandibular foramen and does not by itself require removing an otherwise healthy tooth.'
   ],
   cue: 'Pull in fracture line for block, break, bug, or wobble; numb lip alone comes from the jaw break.',
   refs: [
     'MFX-8',
     'MFX-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'tooth-in-fracture-line',
   sec: 'oms-trauma',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0167',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Female, 59 years old',
     cc: `"This rough cheek patch won't heal." (5 months)`,
     hx: [
       'Two prior incisional biopsies: benign hyperkeratosis only',
       'Diabetes on metformin 500 mg twice daily; former smoker'
     ],
     findings: [
       'BP 126/78 mmHg, pulse 72/min; no neck nodes',
       'Left buccal mucosa: firm white plaque with red areas',
       'Teeth 18 and 19 have smooth, intact restorations'
     ]
   },
   stem: 'Given two discordant incisional biopsies and the ADA 2026 living guideline, which step is most appropriate?',
   choices: [
     'Excisional biopsy removing the entire lesion',
     'Brush cytology of the red and white areas',
     'Toluidine blue stain with six-month follow-up',
     'Reassurance from two benign biopsy results'
   ],
   answer: 0,
   fixed: false,
   ex: 'Incisional biopsy is usually chosen first for possibly malignant lesions to preserve borders, yet repeated incisional biopsies that are nondiagnostic or conflict with clinical suspicion call for considering excision to sample the whole lesion and cut sampling error. The most tempting wrong answer is brush cytology, but the ADA 2026 living guideline conditionally advises against cytology adjuncts, and a brush collects cells without the tissue architecture needed to grade dysplasia or show invasion. Vital staining is similarly not advised as a biopsy substitute.',
   why: [
     'Correct. When multiple incisional biopsies fail to reach a diagnosis or disagree with a suspicious clinical picture, excisional biopsy should be considered to minimize sampling error.',
     'Seeking a noninvasive tie-breaker leads here, yet ADA 2026 conditionally advises against cytology adjuncts, and brush samples lack the tissue architecture needed to diagnose invasion or grade dysplasia.',
     'Favoring chairside staining leads here, yet ADA 2026 conditionally recommends against toluidine blue on very low certainty evidence, and observation risks delay.',
     'Accepting benign pathology uncritically leads here, but two reports conflicting with a persistent, firm red-and-white plaque should not halt further diagnosis.'
   ],
   cue: 'Repeat discordant incisional biopsies? Consider excision; adjuncts lack tissue architecture.',
   refs: [
     'BX-5',
     'BX-2',
     'BX-3',
     'BX-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC32',
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'incisional-vs-excisional',
   sec: 'oms-biopsy',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0168',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 48 years old',
     cc: '"This lip bump bothers me." (4 months)',
     hx: [
       'Healthy; takes a daily multivitamin; no allergies',
       'Nonsmoker; occasional lip biting'
     ],
     findings: [
       'BP 122/76 mmHg, pulse 70/min; no neck nodes',
       'Lower labial mucosa at tooth 23: soft movable nodule',
       'Intact overlying mucosa; no bleeding or ulcer'
     ]
   },
   stem: 'Before scalpel biopsy, which anesthesia or stabilization step best preserves specimen histology?',
   choices: [
     'Injecting local anesthetic into the lesion center',
     'Tying a retraction suture tightly on the surface',
     'Tying a retraction suture loosely nearby',
     'Grasping the edge with toothed tissue forceps'
   ],
   answer: 2,
   fixed: false,
   ex: 'Placing a deep retraction suture with a loose knot beside the margin holds tissue steady without crushing it and also helps the pathologist orient the sample. The most tempting wrong answer is tying the retraction suture tightly, which seems more secure during cutting yet crushes superficial tissue and introduces artifact. Direct intralesional anesthetic injection and toothed forceps likewise distort, puncture, or compress the sample.',
   why: [
     'Targeting the lesion directly leads here, but local anesthetic (typically with vasoconstrictor) should not be injected straight into lesional tissue.',
     'Snugging a knot for firmer traction leads here, yet a tight knot crushes superficial tissue and impairs histologic reading.',
     'Correct. A loose retraction suture near the specimen avoids crush damage while stabilizing tissue and aiding orientation for the pathologist.',
     'Trying to steady slippery mucosa leads here, but toothed forceps puncture, tear, void, and compress the specimen.'
   ],
   cue: 'Keep the needle out of the lesion; loose suture nearby, never tight or toothed.',
   refs: [
     'BX-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC32',
   fk: 'FK6',
   cog: 2,
   diff: 1,
   concept: 'biopsy-technique',
   sec: 'oms-biopsy',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0169',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Female, 57 years old',
     cc: '"My lower molar aches and I want it pulled." (3 weeks)',
     hx: [
       'End-stage renal disease on regular hemodialysis (Mon/Wed/Fri)',
       'Ischemic stroke 8 months ago; mild left-hand weakness',
       'Implanted pacemaker; controlled hypertension on lisinopril 20 mg',
       'Aspirin 81 mg daily; no drug allergies'
     ],
     findings: [
       'BP 134/82 mmHg, pulse 72/min; afebrile, comfortable',
       'Tooth 19: deep caries, mild percussion tenderness, no swelling',
       'Maximal opening 44 mm; no airway compromise'
     ]
   },
   stem: 'Using 2020 ASA physical status criteria, which class fits before elective extraction of tooth 19?',
   choices: [
     'ASA II',
     'ASA III',
     'ASA IV',
     'ASA IV-E'
   ],
   answer: 1,
   fixed: true,
   ex: 'The 2020 ASA examples group an implanted pacemaker, end-stage renal disease (ESRD) on regularly scheduled dialysis, and a stroke more than 3 months ago in ASA III (marked systemic illness causing substantive limitation). The most tempting wrong pick is ASA IV, which holds a stroke under 3 months ago or ESRD not on regularly scheduled dialysis; hers is 8 months out and on regular dialysis. Controlled hypertension alone is ASA II, and E applies only to emergencies.',
   why: [
     'Controlled hypertension alone fits ASA II, but her pacemaker, scheduled dialysis, and past stroke each meet ASA III.',
     'Correct. An implanted pacemaker, ESRD on regularly scheduled dialysis, and a stroke over 3 months ago are all 2020 ASA III examples.',
     'Overrating dialysis or older stroke leads here; ASA IV reserves those for stroke under 3 months or ESRD without regularly scheduled dialysis.',
     'E is added solely when delay raises danger to life or limb, and her chronic conditions do not reach ASA IV.'
   ],
   cue: 'Regular dialysis, pacemaker, stroke >3 months = ASA III; no regular dialysis or <3 months = ASA IV.',
   refs: [
     'ASA-2',
     'ASA-3',
     'ASA-4',
     'ASA-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC32',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'asa-classification',
   sec: 'oms-preop',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0170',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 49 years old',
     cc: '"This tooth kept me awake throbbing." (2 days)',
     hx: [
       'Hypertension on hydrochlorothiazide 25 mg daily',
       'Diabetes on metformin 1000 mg daily; nonsmoker',
       'No headache, chest pain, vision changes, or dyspnea'
     ],
     findings: [
       'BP 174/96 mmHg; repeated 5 min later: 172/96 mmHg',
       'Pulse 88/min, afebrile; alert, visibly uncomfortable',
       'Tooth 30: necrotic, fluctuant buccal swelling, severe pain'
     ]
   },
   stem: 'Under the ADA Practical Guide, which step is most appropriate for tooth 30 today?',
   choices: [
     'Defer care and refer to his physician',
     'Send for urgent hospital evaluation',
     'Consult physician before emergency care',
     'Proceed now; check BP every 10–15 min'
   ],
   answer: 3,
   fixed: false,
   ex: 'For emergency care at confirmed 160 to 180 systolic and/or 100 to 109 diastolic when pain drives BP, the ADA Practical Guide advises initiating care while checking BP every 10 to 15 minutes and considering anxiety reduction. The most tempting wrong pick is consulting his physician first, which applies to confirmed systolic above 180 or diastolic above 109. Deferral is for elective care over 160/100, and urgent medical evaluation applies to symptomatic readings above 180 systolic or 100 diastolic.',
   why: [
     'Applying the elective threshold leads here: confirmed readings above 160/100 stop elective procedures, not urgent pain-driven infection care.',
     'Reacting to elevated BP as a crisis leads here; urgent evaluation is for symptomatic patients over 180 systolic or 100 diastolic, whereas he has no systemic symptoms at 172/96.',
     'Using the higher cutoff leads here: consulting a physician beforehand is for confirmed systolic over 180 or diastolic over 109, not 172/96.',
     'Correct. For emergency care driven by pain at confirmed 160 to 180 systolic (here 172/96), treat with BP checks every 10 to 15 minutes and consider anxiety reduction.'
   ],
   cue: 'ADA emergency + pain at confirmed 160–180/100–109: treat, check q10–15 min, reduce anxiety.',
   refs: [
     'BP-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC32',
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'bp-thresholds-ada',
   sec: 'oms-preop',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0171',
   lec: 'oms',
   type: 'mcq',
   stem: 'An adult with no drug allergies is scheduled for extraction of tooth 19. Under the 2021 AHA guidance, which cardiac history warrants antibiotic prophylaxis against infective endocarditis?',
   choices: [
     'Repaired congenital defect with persistent leak at prosthetic patch',
     'Congenital defect fully repaired with prosthetic patch 14 months ago',
     'Hemodialysis arteriovenous vascular graft placed 3 months ago',
     'Bicuspid aortic valve with native disease on routine cardiology care'
   ],
   answer: 0,
   fixed: false,
   ex: 'Extraction manipulates gingival tissue, so highest-risk adults under 2021 AHA guidance receive prophylaxis; repaired congenital heart disease with persistent defects adjacent to prosthetic patches or devices remains covered with no time limit. The most tempting wrong answer is complete repair 14 months ago, which qualifies only during the first 6 months post-procedure. Peripheral vascular grafts (including hemodialysis grafts) and native valve conditions like bicuspid aortic valve do not warrant prophylaxis.',
   why: [
     'Correct. Repaired congenital heart disease with persistent defects adjacent to prosthetic patches or devices stays on the prophylaxis list beyond 6 months.',
     'Forgetting the 6-month window leads here: complete repair using prosthetic material qualifies only for the first 6 months, not at 14 months.',
     'Assuming recent hardware needs coverage leads here, yet peripheral vascular grafts and hemodialysis grafts are excluded from AHA prophylaxis.',
     'Assuming any abnormal valve qualifies leads here; bicuspid aortic valve and other native valve diseases were reviewed and not added.'
   ],
   cue: 'Repaired CHD: 6 months if complete, no cutoff if persistent defect at patch; grafts and bicuspid valve = no.',
   refs: [
     'IE-2',
     'IE-3',
     'IE-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC32',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'ie-prophylaxis-who',
   sec: 'oms-preop',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0172',
   lec: 'oms',
   type: 'mcq',
   fmt: 'not',
   stem: 'A 42-year-old woman needs tooth 14 extracted for nonrestorable caries; periapical radiographs show three widely divergent roots. During simple forceps extraction, which motion is NOT suited to its root anatomy?',
   choices: [
     'Buccal force',
     'Palatal force',
     'Tractional force',
     'Rotational force'
   ],
   answer: 3,
   fixed: false,
   ex: 'Rotational force works best for single-rooted teeth with conical roots, not multirooted teeth such as tooth 14 with three divergent roots. Buccal and palatal forces wedge the forceps beaks to expand the socket walls before delivery. The most tempting wrong answer is tractional force, which may sound aggressive for divergent roots, but traction is properly applied at the end to deliver the tooth after adequate bone expansion.',
   why: [
     'Buccal force expands the buccal cortical plate at the crest, so it is appropriate when removing tooth 14.',
     'Palatal force complements buccal force to wedge and widen the socket, making it suitable for a maxillary molar.',
     'Choosing tractional force is a common mistake; once the socket is expanded, traction is the final motion used to deliver the tooth.',
     'Correct. Rotational force is intended mainly for conical single-rooted teeth rather than multirooted teeth with divergent roots like tooth 14.'
   ],
   cue: 'Rotate a cone, never a tripod.',
   refs: [
     'EXO-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC33',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'forceps-motions',
   sec: 'oms-exodontia',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0173',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 54 years old',
     cc: '"My lower right molar broke off." (3 days)',
     hx: [
       'Hypertension; lisinopril 10 mg daily',
       'No drug allergies'
     ],
     findings: [
       'Retained root of tooth 30; surrounding bone septum absent',
       'Tooth 29 healthy and nonmobile',
       'BP 126/78 mm Hg'
     ]
   },
   stem: 'If healthy tooth 29 cannot be avoided as the dorsal contact point for a straight elevator, how should the elevator be applied?',
   choices: [
     'With firm apical pressure straight down along the crown',
     'With small force while adjusting the leverage angle',
     'With heavy rapid force to shorten contact time',
     'With both blade surfaces seated against tooth 29'
   ],
   answer: 1,
   fixed: false,
   ex: 'An elevator leverages a root only when its tip touches two hard points at once: the ventral surface on the target root and the dorsal surface on alveolar bone. Resting against a healthy neighbor is generally discouraged, and when there is no alternative, limit force to a light load while altering the leverage angle so tooth 29 stays immobile. The most tempting wrong answer is heavy rapid force to minimize contact time, which risks loosening the healthy neighbor instead of protecting it.',
   why: [
     'Expecting straight-line force to spare the neighbor fails because firm force exceeds the light load allowed when a healthy tooth must serve as the fulcrum.',
     'Correct. When tooth 29 is the sole available dorsal contact, use minimal force and alter the leverage angle to keep it from moving.',
     'Assuming a quick burst reduces trauma leads here, yet heavy force risks luxating tooth 29 rather than keeping it still.',
     'Pressing both surfaces onto tooth 29 violates the two-point rule: the ventral surface must contact the retained root while the dorsal surface contacts the fulcrum.'
   ],
   cue: 'Forced onto a neighbor: light force, shift the angle.',
   refs: [
     'EXO-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC33',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'elevator-fulcrum',
   sec: 'oms-exodontia',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0174',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Female, 37 years old',
     cc: '"The back gum stitches opened up." (10 days)',
     hx: [
       'Allergic rhinitis; cetirizine daily',
       'Tooth 19 root removed 10 days ago'
     ],
     findings: [
       'Breakdown along buccal releasing incision at tooth 19',
       'Vertical cut crossed osteotomy window',
       'Gentle closure, 4 mm bites, slight eversion',
       'No lip or chin paresthesia'
     ]
   },
   stem: 'Which flap-design error best explains this postoperative complication?',
   choices: [
     'Wound margins lacked support on sound bone',
     'Relieving incision risked the mental bundle',
     'Suture bites were placed too close together',
     'Wound margins were closed with excess tension'
   ],
   answer: 0,
   fixed: false,
   ex: 'Vertical relieving incisions must be placed over sound bone and well lateral to the bony defect created by surgery; otherwise the wound margins lose support and risk breakdown and poor healing. Because the vertical cut ran across the tooth 19 osteotomy window, healing failed along the incision line. The most tempting wrong answer is excess suture tension, which causes pain and potential tissue necrosis, but the documented gentle closure with slightly everted 4 mm bites rules that out.',
   why: [
     'Correct. Wound margins positioned over removed bone rather than sound, uncompromised bone lose support and are prone to breakdown and poor healing.',
     'Confusing mandibular flap rules leads here, but the mental neurovascular bundle sits between the premolars, not at tooth 19, and no paresthesia occurred.',
     'Intraoral relieving incisions typically use 3 to 5 mm suture bites, so the documented 4 mm bites were appropriately spaced.',
     'Excessive suture tension is tempting because it harms healing by causing pain and potential necrosis, yet gentle closure with slight eversion is documented here.'
   ],
   cue: 'Flap edges sit on solid bone, not over the hole.',
   refs: [
     'EXO-6',
     'EXO-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC33',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'relieving-incision-mental-nerve',
   sec: 'oms-exodontia',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0175',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 24 years old',
     cc: '"My lower jaw hurts and swallowing is hard." (4 days)',
     hx: [
       'No medical conditions or drug allergies',
       'Last dental visit 2 years ago'
     ],
     findings: [
       'Temperature 101.8 °F (38.8 °C); pulse 108/min',
       'Swollen operculum over tooth 17',
       'Bilateral lymphadenopathy; facial asymmetry',
       'Trismus; elevated floor of mouth'
     ]
   },
   stem: 'What is the most appropriate next step in management?',
   choices: [
     'Irrigate under the operculum and review in 2 days',
     'Prescribe oral antibiotics and chlorhexidine rinse',
     'Transfer immediately to a hospital for care',
     'Perform operculectomy under local anesthesia today'
   ],
   answer: 2,
   fixed: false,
   ex: "Fever, bilateral lymphadenopathy, facial asymmetry, dysphagia, and trismus are warning signs of pericoronitis spreading into deep head and neck spaces. With an elevated floor of mouth, Ludwig's angina and rapid airway obstruction are real risks, so emergency hospital treatment is required. The most tempting wrong answer is outpatient oral antibiotics with chlorhexidine rinse, which fails to address the acute airway risk of deep-space spread.",
   why: [
     'Local irrigation and follow-up are for mild, localized pericoronitis, not severe infection with systemic signs and deep-space involvement.',
     'Oral antibiotics and chlorhexidine are tempting because systemic signs warrant antibiotics, yet floor-of-mouth elevation, dysphagia, and trismus require emergency hospital management.',
     "Correct. Signs of spreading pericoronitis and possible Ludwig's angina threaten the airway and must be treated urgently in a hospital.",
     'Operculectomy is a definitive alternative to extraction after local stabilization; acute surgical intervention is controversial and unsafe during potential airway compromise.'
   ],
   cue: 'Fever, trismus, hard swallow, raised floor: send to the hospital door.',
   refs: [
     'TMX-13',
     'TMX-14'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC32',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'pericoronitis-management',
   sec: 'oms-third-molars',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0176',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 57 years old',
     cc: '"Air rushed through when I rinsed." (today)',
     hx: [
       'Hyperlipidemia; atorvastatin 20 mg daily',
       'Tooth 14 extracted today',
       'No drug allergies'
     ],
     findings: [
       'Temperature 98.4 °F (36.9 °C)',
       'Bubbles on gentle nose-blowing test',
       'Socket defect measures 6 mm',
       'Panoramic radiograph: no sinus root fragment',
       'No nasal discharge or sinus tenderness'
     ]
   },
   stem: 'Under Khandelwal 2017, how should this opening be managed?',
   choices: [
     'Monitor healing until the blood clot organizes',
     'Close surgically with a flap within 24 hours',
     'Defer surgical flap closure for 2 to 3 weeks',
     'Open a lateral antrostomy to inspect the antrum'
   ],
   answer: 1,
   fixed: false,
   ex: "A 6 mm opening exceeds Khandelwal 2017's 4 mm threshold at which spontaneous closure is put at risk, and nothing suggests sinus infection, so prompt surgical flap closure is indicated within 24 hours to prevent sinusitis and a chronic oroantral fistula. The most tempting wrong answer is deferring closure for 2 to 3 weeks, which increases the chance of sinus infection and fistula formation instead of preventing them. Observation suits uninfected defects under 2 mm, and the panoramic radiograph shows no displaced root requiring a lateral antrostomy.",
   why: [
     'Applying the rule for small defects leads here, but healing via clot organization applies to uninfected communications under 2 mm, not a 6 mm opening.',
     'Correct. Because a 6 mm defect puts spontaneous closure at risk under Khandelwal 2017, surgical flap closure is recommended within 24 hours.',
     'Waiting weeks to let soft tissue thicken is tempting, yet delaying closure past 24 hours raises the risk of sinusitis and a chronic oroantral fistula.',
     'A lateral antrostomy (Caldwell-Luc) serves to retrieve a displaced sinus fragment, yet the panoramic radiograph shows no root inside the antrum.'
   ],
   cue: "Over 4 mm and no sinus infection: don't wait on the clot; close it within a day.",
   refs: [
     'OAC-3',
     'OAC-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'oac-size-management',
   sec: 'oms-complications',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0177',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Female, 49 years old',
     cc: '"My nose bled right after the root broke." (today)',
     hx: [
       'Hypothyroidism; levothyroxine 75 mcg daily',
       'Tooth 3 palatal root vanished during extraction'
     ],
     findings: [
       'Light right-sided epistaxis; altered voice resonance',
       'Muffled sounds noted during socket suction',
       'Palatal root tip absent from socket',
       'Panoramic radiograph: inconclusive for root location'
     ]
   },
   stem: 'What is the most appropriate next diagnostic step?',
   choices: [
     'Probe the socket into the maxillary sinus',
     'Ask her to blow firmly to expel the root',
     'Wait 2 weeks unless sinus pain develops',
     'Order CBCT imaging to locate the root'
   ],
   answer: 3,
   fixed: false,
   ex: 'Right-sided epistaxis, altered voice resonance, and muffled suction sounds point to an oroantral communication, and maxillary first molars are a common source of sinus root displacement. When plain radiography is inconclusive, CT or CBCT is used to accurately locate the fragment before retrieval. The most tempting wrong answer is waiting unless pain develops, but displaced roots should be removed even when asymptomatic to avoid sinus disease.',
   why: [
     'Wanting to feel the lost fragment leads here, yet probing into the antrum through the communication should never be attempted.',
     'Nose-blowing is a gentle diagnostic test for air bubbles, not a forceful maneuver to push out a root; displaced roots need imaging and surgical retrieval.',
     'Deferring care when pain is absent is tempting, but a displaced root should be located and retrieved even in asymptomatic patients to prevent sinus pathology.',
     'Correct. Because the panoramic radiograph was inconclusive and OAC signs are present, CBCT is indicated to pinpoint the missing root for retrieval.'
   ],
   cue: 'Missing sinus root and fuzzy radiograph: get CBCT, never probe.',
   refs: [
     'OAC-2',
     'OAC-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'oac-diagnosis',
   sec: 'oms-complications',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0178',
   lec: 'oms',
   type: 'mcq',
   stem: 'A mandibular fracture causes an inferior alveolar nerve injury with disrupted axons and damage to the perineurium, while the outer nerve trunk remains continuous. Which Sunderland grade and Seddon class apply?',
   choices: [
     'Grade II (axonotmesis)',
     'Grade III (axonotmesis)',
     'Grade IV (axonotmesis)',
     'Grade V (neurotmesis)'
   ],
   answer: 2,
   fixed: true,
   ex: "Sunderland expanded Seddon's axonotmesis into grades II through IV according to progressively greater connective-tissue damage while nerve continuity is preserved. Grade III damages the endoneurium, whereas grade IV damages the perineurium. The most tempting wrong answer is grade III, which is one level milder and spares the perineurium; grade V reflects complete transection (neurotmesis).",
   why: [
     'Grade II represents axonal disruption without damage to the connective-tissue sheaths, so perineurial involvement places the injury higher.',
     'Mixing up the middle sheath layers leads here: grade III involves the endoneurium, not the perineurium.',
     'Correct. Grades II to IV are all forms of axonotmesis, and grade IV specifically includes damage to the perineurium while the nerve stays continuous.',
     'Grade V equals neurotmesis, a complete transection of axons and all connective-tissue layers with loss of continuity, which is not present here.'
   ],
   cue: 'Sunderland II-IV: axon, endo (III), peri (IV); V cuts the whole nerve.',
   refs: [
     'NVI-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'nerve-injury-classes',
   sec: 'oms-complications',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0179',
   lec: 'oms',
   type: 'mcq',
   stem: 'Imaging in a patient with a mandibular odontogenic infection shows pus has perforated the lateral cortex past the attachment of the buccinator muscle, away from the oral vestibule. Into which space does it spread?',
   choices: [
     'Buccal space',
     'Vestibular space',
     'Sublingual space',
     'Submandibular space'
   ],
   answer: 0,
   fixed: false,
   ex: 'For lateral cortical perforations, the buccinator muscle attachment determines the route: pus exiting on the vestibular side forms a vestibular abscess, while pus exiting beyond it enters the buccal space. The most tempting wrong answer is the vestibular space, which applies only when perforation stays on the vestibular side of the attachment. The sublingual and submandibular spaces are reached by lingual cortical perforations judged against the mylohyoid muscle.',
   why: [
     'Correct. Perforation of the lateral cortex beyond the buccinator attachment, away from the oral vestibule, spreads into the buccal space.',
     'Mixing up the two sides of the buccinator attachment leads here; the vestibular space is entered when perforation stays on the vestibular side.',
     'Confusing lateral and medial cortex pathways leads here; the sublingual space results from a lingual perforation above the mylohyoid muscle.',
     'Confusing the buccinator and mylohyoid principles leads here; the submandibular space results from a lingual perforation below the mylohyoid muscle.'
   ],
   cue: 'Medial = mylohyoid (sublingual vs submandibular); lateral = buccinator (vestibular vs buccal).',
   refs: [
     'ODI-5',
     'ODI-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK7',
   cog: 2,
   diff: 2,
   concept: 'fascial-space-perforation',
   sec: 'oms-infections',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0180',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Male, 63 years old',
     cc: '"These lower bumps block a denture." (3 years)',
     hx: [
       'Osteoarthritis; acetaminophen daily',
       'Lower teeth extracted 6 months ago',
       'Planned lower denture and anterior augmentation'
     ],
     findings: [
       'Bilateral bony nodules, lingual canine-premolar ridge',
       'Deep undercuts; normal overlying mucosa',
       'No ulceration'
     ]
   },
   stem: 'Once these mandibular tori are removed for denture seating, how can the excised bone best support the planned care?',
   choices: [
     'Reimplant it to prevent jaw fracture',
     'Store it as an allograft for others',
     'Test it routinely for malignant change',
     'Use it as an autogenous graft'
   ],
   answer: 3,
   fixed: false,
   ex: 'Bilateral lingual mandibular tori with deep undercuts that block complete denture seating require removal beforehand. Because tori are benign bony outgrowths, the excised bone can serve as an autogenous donor source for intraoral grafting procedures such as the planned anterior augmentation. The most tempting wrong answer is storing it as an allograft, which confuses bone transplanted between different people with autogenous bone reused in the same patient.',
   why: [
     'Assuming tori reinforce mandibular strength leads here, but they are benign excess outgrowths rather than structural bone needing reimplantation.',
     'Confusing graft terms leads here: an allograft comes from a different human donor, whereas torus bone placed in the same patient is autogenous.',
     'Worrying about cancer leads here, but tori are innocuous benign bony outgrowths under normal mucosa, not high-risk lesions requiring routine testing.',
     'Correct. Removed tori can serve as a donor source of autogenous bone for intraoral grafting procedures in the same patient.'
   ],
   cue: 'Removed torus = bonus self-graft (autogenous), not waste.',
   refs: [
     'PPS-1',
     'PPS-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC36',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'torus-removal-indications',
   sec: 'oms-preprosthetic',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0181',
   lec: 'oms',
   type: 'mcq',
   stem: 'A dentist plans socket grafting for tooth 7 and reviews the Avila-Ortiz meta-analysis of nonmolar ridge preservation. Subgroup analyses linked flap elevation, a membrane, and a xenograft or allograft most notably to superior preservation of which dimension?',
   choices: [
     'Buccolingual width of the ridge',
     'Midbuccal and midlingual height',
     'Thickness of the palatal cortex',
     'Density of radiographic bone fill'
   ],
   answer: 1,
   fixed: false,
   ex: 'In the Avila-Ortiz meta-analysis of randomized trials at nonmolar sites, socket grafting overall saved roughly 1.89 mm of width and 2.07 mm of midbuccal height compared with leaving the socket ungrafted. Subgroup analyses associated flap elevation, a barrier membrane, and a xenograft or allograft with superior results particularly for midbuccal and midlingual height. The most tempting wrong answer is buccolingual width, which benefited overall (unassisted sockets can resorb up to half their width, more buccally than palatally) but was not the standout subgroup finding.',
   why: [
     'Recalling the 1.89 mm overall width gain makes this tempting, but the subgroup advantage was noted particularly for vertical height rather than width.',
     'Correct. Avila-Ortiz subgroup analyses linked flap elevation, a membrane, and a xenograft or allograft most notably to midbuccal and midlingual height preservation.',
     'After extraction, resorption is greater buccally than palatally; this subgroup analysis reported height outcomes, not thickness of the palatal cortex.',
     'Radiographic bone fill appears roughly 3 to 6 months after extraction, whereas the cited subgroup finding measured vertical ridge height, not density.'
   ],
   cue: 'Avila-Ortiz subgroup bonus: flap + membrane + xeno/allo = height, not width.',
   refs: [
     'PPS-12',
     'EXO-12'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC36',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'ridge-preservation',
   sec: 'oms-preprosthetic',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0182',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Female, 11 years old',
     cc: '"A soccer ball hit my eye and I see double" (2 hours)',
     hx: [
       'Mild asthma; albuterol inhaler as needed',
       'Tetanus booster current'
     ],
     findings: [
       'Alert; intact orbital rim',
       'Quiet white eye without eyelid bruising or bleeding',
       'Coronal CT: aligned floor; inferior rectus protruding into maxillary sinus'
     ]
   },
   stem: 'Which gaze restriction and potential autonomic heart-rate change best characterize this fracture?',
   choices: [
     'Restricted downward gaze and bradycardia',
     'Restricted downward gaze and tachycardia',
     'Restricted upward gaze and bradycardia',
     'Restricted upward gaze and tachycardia'
   ],
   answer: 2,
   fixed: true,
   ex: 'A child with blunt globe trauma, an intact orbital rim, no bruising or hemorrhage, and an aligned floor with the inferior rectus protruding into the maxillary sinus on coronal CT has a white-eyed (trapdoor) orbital blowout fracture. Because the fractured floor fragment recoils into place and incarcerates the inferior rectus, it severely restricts upward (superior) gaze and can trigger the oculocardiac reflex, slowing heart rate (bradycardia). The most tempting wrong answer is restricted upward gaze with tachycardia, assuming pain or stress speeds the pulse; however, trapdoor incarceration of the inferior rectus is the leading traumatic cause of the oculocardiac reflex, producing bradycardia rather than tachycardia. Downward-gaze choices mismatch the superior-gaze limitation characteristic of this injury.',
   why: [
     'Although bradycardia matches the oculocardiac reflex from inferior rectus incarceration, trapdoor orbital floor fractures restrict upward (superior) gaze, not downward gaze.',
     'Both findings are reversed: inferior rectus entrapment restricts upward (superior) gaze, and the associated oculo-vagal response slows the pulse rather than accelerating it.',
     'Correct. A quiet white eye in a child with an aligned floor and inferior rectus displaced into the maxillary sinus indicates a trapdoor blowout fracture, which restricts superior (upward) gaze and can cause bradycardia through the oculocardiac reflex.',
     'Restricted upward gaze fits inferior rectus entrapment, but expecting tachycardia from trauma pain or anxiety misses the oculocardiac reflex, the vagal response that produces bradycardia.'
   ],
   cue: "Quiet eye + muscle below aligned floor on CT = trapdoor: can't look up, pulse drops.",
   refs: [
     'MFX-16',
     'MFX-15'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC18',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'orbital-blowout-trapdoor',
   sec: 'oms-trauma',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-oms-0183',
   lec: 'oms',
   type: 'mcq',
   pbox: {
     patient: 'Female, 62 years old',
     cc: '"My lower denture keeps shifting" (2 years)',
     hx: [
       'Hyperlipidemia; atorvastatin 20 mg daily',
       'Nonsmoker; no allergies'
     ],
     findings: [
       'Edentulous mandible; 4 interforaminal implants planned',
       'Panoramic radiograph: foramina seen, no anterior loop'
     ]
   },
   stem: "A colleague plans the distal surface of the posterior-most implant 2 mm anterior to the mental foramen's most anterior point. Per the Juodzbalys 2010 review, which change is best?",
   choices: [
     'Move to about 4 mm anterior; panoramic views are unreliable',
     'Keep at 2 mm anterior; it is the conventional nerve margin',
     'Reduce to 1 mm anterior; 1–2 mm from canal had 0% injury',
     'Place at the foramen edge; panoramic showed no anterior loop'
   ],
   answer: 0,
   fixed: false,
   ex: "The mental nerve can curve forward inside bone as an intraosseous anterior loop before exiting the mental foramen, and panoramic radiographs carry high false-positive and false-negative rates for identifying it. Per the Juodzbalys 2010 review, clinicians should not rely on a panoramic image to exclude a loop and should plan about 4 mm anterior to the foramen's most anterior point. The most tempting wrong answer is keeping 2 mm anterior to the foramen, which misapplies the conventional vertical margin above the inferior alveolar canal (Misch and Crawford, corroborated by Bartling) to the horizontal zone ahead of the foramen. Choosing 1 mm also fails because the 2025 meta-analysis's 0% neurosensory-alteration rate at 1–2 mm measured distance from the mandibular canal across few pooled studies, not panoramic-based planning ahead of the mental foramen.",
   why: [
     "Correct. Because an intraosseous anterior loop may extend ahead of the mental foramen and panoramic radiographs are unreliable for identifying it, the Juodzbalys 2010 review advises planning about 4 mm anterior to the foramen's most anterior point.",
     'This confuses the horizontal mental-foramen zone with the mandibular canal: 2 mm is the conventional vertical safety margin above the inferior alveolar canal, still referenced in the CBCT era, not the recommended buffer in front of the foramen.',
     "The 2025 meta-analysis's 0% rate at 1–2 mm applied to distance from the mandibular canal (from few pooled studies) and concluded 1 mm only might be safe; although one other source cited 1 mm anterior to the foramen, Juodzbalys 2010 recommends about 4 mm.",
     'Trusting a negative panoramic image ignores its high false-negative rate for the anterior loop; placing the implant flush with the foramen leaves no buffer if the mental nerve loops forward inside bone.'
   ],
   cue: 'Negative panoramic misses loops: plan about 4 mm in front of the foramen, 2 mm above the canal.',
   refs: [
     'IMP-10',
     'IMP-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC36',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'implant-nerve-distance',
   sec: 'oms-implants',
   added: '2026-12-27',
   checked: null
 },
];

const cases = [
  { id: "c-oms-0001", units: ["oms"],
    box: {"patient":"Male, 23 years old","cc":"\"My lower left back gum keeps getting swollen and sore. This is the second time this year.\" (last flare-up settled 3 weeks ago)","hx":["Mild intermittent asthma","Albuterol inhaler as needed, last used 2 months ago","Two episodes of pain and swelling around tooth 17 in the past 8 months, the first treated at an urgent care clinic with irrigation and a chlorhexidine rinse","Occlusal composite on tooth 19 placed 3 years ago","No known drug allergies","Graduate student; does not smoke; drinks alcohol on weekends"],"findings":["BP 118/74 mmHg, pulse 72/min, temperature 36.8 °C","Tooth 17 partially erupted with an operculum over its distal half; no swelling, pus or trismus today (maximal opening 46 mm)","Teeth 1, 16 and 32 erupted and in occlusion","Lower lip, chin and tongue sensation normal on both sides","Panoramic radiograph, tooth 17: tilted mesially about 45 degrees toward tooth 18; its highest point lies below the occlusal plane of tooth 18 but above tooth 18's cervical line; the space between the anterior border of the ramus and the distal of tooth 18 is less than the mesiodistal width of tooth 17's crown","Panoramic radiograph, roots of tooth 17: the roots look darker where they cross the canal, and the canal's upper white line is interrupted over them"]},
    stim: [], items: ["b-oms-0101","b-oms-0102","b-oms-0103","b-oms-0104"], beats: {}, added: ADDED, checked: R1x2 },
  { id: "c-oms-0002", units: ["oms"],
    box: {"patient":"Male, 71 years old","cc":"\"This back tooth broke and it hurts when I chew.\" (2 weeks)","hx":["Mechanical mitral valve replacement 6 years ago; hypertension; type 2 diabetes","Warfarin (Coumadin®) 5 mg daily; lisinopril 20 mg daily; metformin 1000 mg twice daily","INR followed monthly by his anticoagulation clinic","Scaling and root planing 2 years ago; last cleaning 8 months ago","Penicillin: hives and swollen lips 20 years ago","Retired machinist; former smoker, quit 15 years ago"],"findings":["BP 136/82 mmHg, pulse 70/min and regular","INR 2.8, measured this morning at his anticoagulation clinic; HbA1c 6.9% last month","Tooth 30: crown fractured to the gingival margin; unrestorable","Periapical radiograph, tooth 30: two separate roots; no periapical radiolucency","Generalized probing depths 2-4 mm; no mobility"]},
    stim: [], items: ["b-oms-0105","b-oms-0106","b-oms-0107"], beats: {}, added: ADDED, checked: R1x2 },
  { id: "c-oms-0003", units: ["oms"],
    box: {"patient":"Female, 66 years old","cc":"\"The spot where my tooth was pulled never healed, and now it hurts and tastes bad.\" (3 months)","hx":["Breast cancer with metastases to the spine and pelvis, diagnosed 3 years ago; hypothyroidism","Zoledronic acid (Zometa®) 4 mg IV every 4 weeks for 2 years; letrozole 2.5 mg daily; levothyroxine 75 mcg daily","Radiation to the lumbar spine 2 years ago; no radiation to the head or neck","Tooth 19 extracted at another office 13 weeks ago for a cracked root","Sulfa drugs: rash","Never smoked; lives with her husband"],"findings":["BP 128/76 mmHg, pulse 80/min, temperature 37.2 °C","Socket of tooth 19: 8 x 6 mm area of exposed yellow-white bone; surrounding mucosa red and swollen; pus on pressure; tender","No extraoral fistula; lower lip sensation normal","Tooth 3: caries has destroyed most of the crown down to the gingival margin; not restorable; no pain; roots and periodontium sound; canals treatable; no mobility","Panoramic radiograph: poorly healed socket of tooth 19 with sclerotic margins, confined to the alveolar process; no pathologic fracture; no lesion suggesting metastasis in the jaws; tooth 3 without periapical radiolucency"]},
    stim: [], items: ["b-oms-0108","b-oms-0109","b-oms-0110"], beats: {}, added: ADDED, checked: R2 },
  { id: "c-oms-0004", units: ["oms"],
    box: {"patient":"Male, 38 years old","cc":"\"My jaw and neck are swollen and I can hardly swallow.\" (3 days, much worse since last night)","hx":["Type 2 diabetes, diagnosed 5 years ago","Metformin 500 mg twice daily, often missed","Tooth 18 has ached on and off for 2 months; no dental visit in 4 years","No known drug allergies","Smokes 15 cigarettes a day; works as a delivery driver"],"findings":["Temperature 39.1 °C, pulse 112/min, respirations 22/min, BP 132/84 mmHg, oxygen saturation 96% on room air; random blood glucose 260 mg/dL","Firm, tender, board-like swelling under the chin and under both sides of the mandible; no fluctuance","Floor of the mouth raised on both sides; tongue elevated and pushed back; drooling; muffled voice","Maximal mouth opening 18 mm","Tooth 18: deep distal caries into the pulp; tender to percussion; teeth 3 and 14 missing","Panoramic radiograph: periapical radiolucency at tooth 18"]},
    stim: [], items: ["b-oms-0111","b-oms-0112","b-oms-0113"], beats: {}, added: ADDED, checked: R3 },
  { id: "c-oms-0005", units: ["oms"],
    box: {"patient":"Female, 27 years old","cc":"\"The pain where my wisdom tooth was taken out is getting worse, not better.\" (since yesterday; extraction 3 days ago)","hx":["Migraine without aura","Combined oral contraceptive daily; sumatriptan as needed; ibuprofen 400 mg every 6 hours since the surgery, with little relief","Tooth 32, a full bony impaction, removed surgically 3 days ago with bone removal and sectioning; tooth 17, partly bony, to be removed next month","No known drug allergies","Smokes about 5 cigarettes a day; graduate student"],"findings":["Temperature 36.9 °C; no facial swelling; no lymphadenopathy; maximal opening 38 mm","Socket of tooth 32: no clot, bare bony walls, food debris, foul odor; adjacent gingiva mildly red; no pus","Tooth 31: not tender to percussion; normal response to cold","Periapical radiograph of the site: empty socket; no retained root fragment or foreign body"]},
    stim: [], items: ["b-oms-0114","b-oms-0115","b-oms-0116","b-oms-0117"], beats: {}, added: ADDED, checked: R1x2 },
  { id: "c-oms-0006", units: ["oms"],
    box: {"patient":"Male, 22 years old","cc":"\"I got punched in the jaw and my teeth don't fit together right.\" (since last night)","hx":["No medical conditions","No medications","Last dental visit 2 years ago; no restorations","No known drug allergies","College student; drinks alcohol most weekends, including last night; came in with a friend"],"findings":["Awake and talking in full sentences; reports mild neck soreness; BP 128/78 mmHg, pulse 96/min, respirations 18/min, oxygen saturation 98%","Swelling and tenderness over the left mandibular body; step in the occlusal plane between teeth 20 and 21; sublingual ecchymosis on the left","Numbness of the left lower lip and chin","Maximal opening 25 mm, with the chin deviating to the right on opening; teeth do not meet evenly","No ecchymosis in either retromolar area","Small laceration of the lower lip; no loose or missing teeth"]},
    stim: [], items: ["b-oms-0118","b-oms-0119","b-oms-0120","b-oms-0121"], beats: {}, added: ADDED, checked: R3 },
  { id: "c-oms-0007", units: ["oms"],
    box: {"patient":"Male, 62 years old","cc":"\"There's a sore spot under my tongue that won't go away.\" (about 2 months)","hx":["Hypertension; gastroesophageal reflux","Amlodipine 5 mg daily; omeprazole 20 mg daily","Lower removable partial denture, 8 years old; clasp and flange adjusted 6 weeks ago with no change in the sore","No known drug allergies","Smokes 20 cigarettes a day for 40 years; drinks 3 to 4 beers a day"],"findings":["BP 142/88 mmHg, pulse 76/min","Left floor of mouth and ventral tongue: 2.5 x 1.5 cm red-and-white patch with a 6 mm central ulcer, firm at its base, not tender","Denture flange does not touch the area","No palpable cervical lymph nodes","Generalized moderate plaque; teeth 18, 19 and 30 replaced by the partial denture"]},
    stim: [], items: ["b-oms-0122","b-oms-0149","b-oms-0124"], beats: {}, added: ADDED, checked: R5 }
];

module.exports = { items, cases };
