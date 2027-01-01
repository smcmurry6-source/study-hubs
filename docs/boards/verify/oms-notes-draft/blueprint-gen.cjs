// Builds blueprint.json for the boards unit oms. Run: node gen.cjs
const fs = require('fs');
const path = require('path');

const S = (sec, standalone, in_cases, fk, cc) => ({ sec, standalone, in_cases, fk, cc });
const sections = [
  S('oms-preop', 4, 2, ['FK6'], ['CC32']),
  S('oms-exodontia', 3, 0, ['FK1'], ['CC33']),
  S('oms-third-molars', 3, 3, ['FK1', 'FK6'], ['CC32', 'CC33']),
  S('oms-complications', 3, 6, ['FK1', 'FK6'], ['CC18', 'CC33']),
  S('oms-infections', 3, 3, ['FK7', 'FK1'], ['CC18', 'CC17']),
  S('oms-biopsy', 1, 3, ['FK6'], ['CC32', 'CC33']),
  S('oms-preprosthetic', 2, 0, ['FK1'], ['CC36', 'CC33']),
  S('oms-trauma', 3, 4, ['FK1'], ['CC18', 'CC17']),
  S('oms-mronj-orn', 1, 2, ['FK6'], ['CC32']),
  S('oms-implants', 1, 1, ['FK1'], ['CC36', 'CC32']),
];

const C = (concept, sec, refs, hy, siblings, cog, phase, fmt) => {
  const o = { concept, sec, refs, hy, siblings, cog, phase };
  if (fmt) o.fmt = fmt;
  return o;
};
const concepts = [
  // preop
  C('asa-classification', 'oms-preop', ['ASA-4', 'ASA-3', 'ASA-6'], null, 1, 1, 'clear'),
  C('bp-thresholds-ada', 'oms-preop', ['BP-3', 'BP-4'], null, 1, 2, 'clear'),
  C('ie-prophylaxis-who', 'oms-preop', ['IE-2', 'IE-3', 'IE-4', 'PJ-1'], null, 1, 2, 'plan', 'except'),
  C('antithrombotics-before-extraction', 'oms-preop', ['AC-1', 'AC-4', 'AC-5', 'AC-3'],
    'The medically complex extraction the INBDE asks most: warfarin continued at INR 3.5 or less and antiplatelets never stopped by the dentist, with bleeding controlled locally.', 2, 2, 'plan'),
  C('ie-prophylaxis-regimen', 'oms-preop', ['IE-5', 'IE-2', 'IE-7', 'IE-6'], null, 1, 3, 'plan'),
  // exodontia
  C('forceps-motions', 'oms-exodontia', ['EXO-3'], null, 1, 1, 'tx'),
  C('elevator-fulcrum', 'oms-exodontia', ['EXO-4'], null, 1, 2, 'tx', 'least'),
  C('relieving-incision-mental-nerve', 'oms-exodontia', ['EXO-6'], null, 1, 2, 'tx'),
  // third molars
  C('third-molar-indications', 'oms-third-molars', ['TMX-1', 'TMX-2', 'TMX-3', 'TMX-4'],
    'When to remove a third molar (AAOMS: disease or high risk, decide before about 25; NICE: pathology only, a second pericoronitis) is a standing INBDE question.', 2, 2, 'plan'),
  C('pericoronitis-management', 'oms-third-molars', ['TMX-13', 'TMX-14'], null, 1, 2, 'tx', 'except'),
  C('pell-gregory-classification', 'oms-third-molars', ['TMX-6', 'TMX-5'], null, 1, 2, 'dx'),
  C('ian-proximity-third-molar', 'oms-third-molars', ['TMX-9', 'TMX-10', 'TMX-12', 'NVI-3'],
    'Third molar risk to the inferior alveolar nerve (panoramic signs, the CBCT that follows, coronectomy) is the third molar topic the exam weights most.', 2, 3, 'plan'),
  // complications
  C('oac-size-management', 'oms-complications', ['OAC-3', 'OAC-4'], null, 1, 3, 'tx'),
  C('oac-diagnosis', 'oms-complications', ['OAC-2', 'OAC-6'], null, 1, 2, 'dx', 'except'),
  C('nerve-injury-classes', 'oms-complications', ['NVI-4'], null, 1, 1, 'dx', 'least'),
  C('nerve-injury-followup', 'oms-complications', ['NVI-6', 'NVI-1'], null, 1, 2, 'fu'),
  C('post-extraction-bleeding-first-step', 'oms-complications', ['PXB-2', 'PXB-1'], null, 1, 2, 'fu'),
  C('dry-socket-diagnosis', 'oms-complications', ['DSO-1', 'DSO-2'], null, 1, 2, 'dx'),
  C('dry-socket-management', 'oms-complications', ['DSO-6', 'DSO-5'],
    'Dry socket is the commonest post-extraction complication visit: local irrigation, a medicated dressing and analgesia, no antibiotic without signs of infection.', 2, 2, 'tx'),
  C('dry-socket-prevention', 'oms-complications', ['DSO-4'], null, 1, 2, 'prev'),
  // infections
  C('source-control-first', 'oms-infections', ['ODI-3', 'AB-3', 'AB-4', 'AB-7'],
    'Drain and remove the source first, antibiotics only as an adjunct for spread or systemic signs: the rule behind most odontogenic infection items.', 2, 2, 'tx'),
  C('fascial-space-perforation', 'oms-infections', ['ODI-5', 'ODI-6'], null, 1, 2, 'dx'),
  C('ludwig-angina', 'oms-infections', ['ODI-9', 'ODI-7'], null, 1, 3, 'dx'),
  C('odontogenic-flora', 'oms-infections', ['ODI-2'], null, 1, 1, 'dx'),
  C('infection-emergency-referral', 'oms-infections', ['ODI-11', 'ODI-10', 'AB-4', 'ODI-4'], null, 1, 3, 'plan'),
  // biopsy
  C('adjuncts-vs-biopsy', 'oms-biopsy', ['BX-1', 'BX-2', 'BX-3', 'BX-4'],
    'No adjunct (brush cytology, toluidine blue, autofluorescence) replaces a biopsy of a suspicious lesion: the ADA rule, renewed in its 2026 living guideline.', 2, 2, 'plan'),
  C('incisional-vs-excisional', 'oms-biopsy', ['BX-5'], null, 1, 3, 'plan'),
  C('biopsy-technique', 'oms-biopsy', ['BX-7'], null, 1, 2, 'tx'),
  // preprosthetic
  C('torus-removal-indications', 'oms-preprosthetic', ['PPS-1'], null, 1, 2, 'plan', 'except'),
  C('ridge-preservation', 'oms-preprosthetic', ['PPS-12', 'EXO-12'], null, 1, 2, 'plan'),
  // trauma
  C('trauma-primary-survey', 'oms-trauma', ['MFX-1', 'MFX-3'], null, 1, 2, 'clear'),
  C('mandible-fracture-second-site', 'oms-trauma', ['MFX-5', 'MFX-6'], null, 1, 3, 'dx'),
  C('facial-fracture-imaging', 'oms-trauma', ['MFX-9'], null, 1, 2, 'dx'),
  C('tooth-in-fracture-line', 'oms-trauma', ['MFX-8'], null, 1, 2, 'tx'),
  C('le-fort-and-zmc', 'oms-trauma', ['MFX-12', 'MFX-13', 'MFX-14'],
    'Telling the midface fractures apart by their signs (Le Fort I, II, III, the zygomaticomaxillary complex) is the facial fracture item asked most.', 2, 2, 'dx'),
  C('orbital-blowout-trapdoor', 'oms-trauma', ['MFX-16', 'MFX-15'], null, 1, 3, 'plan'),
  // mronj/orn
  C('mronj-vs-orn', 'oms-mronj-orn', ['MR-1', 'ORN-1', 'ORN-4', 'ORN-5'],
    'MRONJ needs antiresorptive or antiangiogenic exposure, bone exposed over 8 weeks and no jaw radiation; jaw radiation makes it ORN. Both turn up in medically complex extraction items.', 2, 3, 'dx'),
  C('mronj-tooth-during-therapy', 'oms-mronj-orn', ['MR-6'], null, 1, 3, 'plan'),
  // implants
  C('implant-nerve-distance', 'oms-implants', ['IMP-9', 'IMP-10'], null, 1, 2, 'plan'),
  C('implants-antiresorptives', 'oms-implants', ['IMP-19', 'MR-6'], null, 1, 2, 'plan'),
];

const I = (phase, concept, refs, cog, stem) => ({ phase, concept, refs, cog, stem });
const cases = [
  {
    id: 'c-oms-0001', units: ['oms'],
    outline: 'A 23-year-old with two episodes of pericoronitis around tooth 17, quiet today, whose panoramic radiograph shows two signs of a close root-to-canal relation. Items: the Pell and Gregory position and class from the radiograph read in words (key B, II); the next imaging step before surgery (key CBCT, to show the canal in three planes and plan the approach; never keyed as preventing nerve injury, TMX-10); the procedure that removes the source while lowering the risk to the nerve once the roots are confirmed against the canal (key coronectomy, which AAOMS calls an alternative, not a standard of care; the stem says the tooth is not mobile and not acutely infected, TMX-12); and the first step for lower-lip numbness a week after surgery (key record sensation with neurosensory tests now and review, refer if it does not resolve, NVI-6; no exact week keyed). The box describes the tooth\'s depth and ramus space in words but never names a class, never says "close relation", "high risk" or CBCT, and never names coronectomy. Item 3\'s stem gives the 3D finding without naming the modality (item 2\'s key); item 4 says only "after the surgery", never the procedure (item 3\'s key). Distractors in item 3 are concrete courses (full removal with lingual flap retraction to protect the nerve, retention with no follow-up, operculectomy alone), not one cautious option among rash ones.',
    box: {
      patient: 'Male, 23 years old',
      cc: '"My lower left back gum keeps getting swollen and sore. This is the second time this year." (last flare-up settled 3 weeks ago)',
      hx: [
        'Mild intermittent asthma',
        'Albuterol inhaler as needed, last used 2 months ago',
        'Two episodes of pain and swelling around tooth 17 in the past 8 months, the first treated at an urgent care clinic with irrigation and a chlorhexidine rinse',
        'Occlusal composite on tooth 19 placed 3 years ago',
        'No known drug allergies',
        'Graduate student; does not smoke; drinks alcohol on weekends',
      ],
      findings: [
        'BP 118/74 mmHg, pulse 72/min, temperature 36.8 °C',
        'Tooth 17 partially erupted with an operculum over its distal half; no swelling, pus or trismus today (maximal opening 46 mm)',
        'Teeth 1, 16 and 32 erupted and in occlusion',
        'Lower lip, chin and tongue sensation normal on both sides',
        'Panoramic radiograph, tooth 17: tilted mesially about 45 degrees toward tooth 18; its occlusal surface lies below the occlusal plane of tooth 18 but above tooth 18\'s cervical line; the space between the anterior border of the ramus and the distal of tooth 18 is less than the mesiodistal width of tooth 17\'s crown',
        'Panoramic radiograph, roots of tooth 17: the roots look darker where they cross the canal, and the canal\'s upper white line is interrupted over them',
      ],
    },
    items: [
      I('dx', 'pell-gregory-classification', ['TMX-6'], 2, 'Asks the Pell and Gregory position and ramus class of tooth 17 from the radiograph\'s description (key: position B, class II).'),
      I('plan', 'ian-proximity-third-molar', ['TMX-9', 'TMX-10'], 3, 'Asks which imaging comes next before surgery on tooth 17 (key: CBCT, to show the canal relative to the roots in three planes and plan the approach).'),
      I('plan', 'ian-proximity-third-molar', ['TMX-12', 'TMX-10'], 3, 'The surgeon confirms the roots lie in direct contact with the canal; the tooth is not mobile and has no acute infection. Asks which procedure removes the source of his pericoronitis while lowering the risk to the inferior alveolar nerve (key: coronectomy, removing the crown and leaving the roots).'),
      I('fu', 'nerve-injury-followup', ['NVI-6', 'NVI-1'], 2, 'One week after the surgery he reports numbness of the left lower lip and chin. Asks the next step (key: map and record the altered sensation with neurosensory tests now and review it, referring to a specialist if it does not resolve over the following weeks).'),
    ],
  },
  {
    id: 'c-oms-0002', units: ['oms'],
    outline: 'A 71-year-old with a mechanical mitral valve on warfarin (INR 2.8 this morning) and a history of hives and lip swelling with penicillin needs tooth 30 extracted. Items: how to handle the warfarin (key continue it unchanged and use local measures, AC-1 at INR 3.5 or less, AC-5); which premedication (key azithromycin 500 mg 30-60 minutes before: a prosthetic valve qualifies, IE-2; hives and angioedema rule out cephalexin, IE-7; clindamycin is no longer recommended, IE-6; options: no premedication, cephalexin 2 g, clindamycin 600 mg, azithromycin 500 mg); and the first instruction when he calls that evening with an oozing socket (key bite on moistened gauze for 20 minutes, PXB-2; on an anticoagulant he seeks emergency care if it fails or restarts). The box gives the valve, the drug, the INR and the allergy but never says whether to stop warfarin or premedicate. Item 3\'s stem never says he kept taking warfarin (item 1\'s key) or names the premedication. No item keys the INR timing (AC-2 is partial) or a factor level.',
    box: {
      patient: 'Male, 71 years old',
      cc: '"This back tooth broke and it hurts when I chew." (2 weeks)',
      hx: [
        'Mechanical mitral valve replacement 6 years ago; hypertension; type 2 diabetes',
        'Warfarin (Coumadin®) 5 mg daily; lisinopril 20 mg daily; metformin 1000 mg twice daily',
        'INR followed monthly by his anticoagulation clinic',
        'Scaling and root planing 2 years ago; last cleaning 8 months ago',
        'Penicillin: hives and swollen lips 20 years ago',
        'Retired machinist; former smoker, quit 15 years ago',
      ],
      findings: [
        'BP 136/82 mmHg, pulse 70/min and regular',
        'INR 2.8, measured this morning at his anticoagulation clinic; HbA1c 6.9% last month',
        'Tooth 30: crown fractured mesiodistally to below the bone level; unrestorable',
        'Periapical radiograph, tooth 30: two separate roots; no periapical radiolucency',
        'Generalized probing depths 2-4 mm; no mobility',
      ],
    },
    items: [
      I('plan', 'antithrombotics-before-extraction', ['AC-1', 'AC-5'], 2, 'Asks how to manage his warfarin for the simple extraction of tooth 30 (key: continue it unchanged and control bleeding with local measures).'),
      I('plan', 'ie-prophylaxis-regimen', ['IE-5', 'IE-2', 'IE-7', 'IE-6'], 3, 'Asks which antibiotic premedication, if any, he takes before the extraction (key: azithromycin 500 mg by mouth 30 to 60 minutes before).'),
      I('fu', 'post-extraction-bleeding-first-step', ['PXB-2', 'PXB-1'], 2, 'That evening he calls: the socket of tooth 30 is oozing and his mouth keeps filling with blood. Asks the first instruction (key: bite firmly on a rolled, moistened gauze over the socket for 20 minutes).'),
    ],
  },
  {
    id: 'c-oms-0003', units: ['oms'],
    outline: 'A 66-year-old with metastatic breast cancer (spine and pelvis) on IV zoledronic acid every 4 weeks for 2 years has an infected, unhealed socket of tooth 19, 13 weeks after an extraction, and an unrestorable but asymptomatic tooth 3. Items: the diagnosis (key MRONJ, all three AAOMS 2022 criteria, MR-1; the spine radiation is the ORN distractor, ORN-1; others dry socket and jaw metastasis, which the imaging line rules out); how to treat tooth 3 while she stays on the drug (key keep the roots: root canal treatment and remove the crown rather than extract, MR-6); and whether an implant can replace tooth 19 (key avoid implants while she receives IV antiresorptive therapy for cancer, IMP-19). The box gives the drug, dose and duration, the exposed bone and its duration, "no head or neck radiation" and "no lesion suggesting metastasis in the jaws", but never names MRONJ, ORN or a stage. Items 2 and 3 name the drug (already in the box), never the diagnosis (item 1\'s key). No stage item (it would have to name MRONJ); no item keys a drug holiday (MR-5) or a single risk percentage (MR-3).',
    box: {
      patient: 'Female, 66 years old',
      cc: '"The spot where my tooth was pulled never healed, and now it hurts and tastes bad." (3 months)',
      hx: [
        'Breast cancer with metastases to the spine and pelvis, diagnosed 3 years ago; hypothyroidism',
        'Zoledronic acid (Zometa®) 4 mg IV every 4 weeks for 2 years; letrozole 2.5 mg daily; levothyroxine 75 mcg daily',
        'Radiation to the lumbar spine 2 years ago; no radiation to the head or neck',
        'Tooth 19 extracted at another office 13 weeks ago for a cracked root',
        'Sulfa drugs: rash',
        'Never smoked; lives with her husband',
      ],
      findings: [
        'BP 128/76 mmHg, pulse 80/min, temperature 37.2 °C',
        'Socket of tooth 19: 8 x 6 mm area of exposed yellow-white bone; surrounding mucosa red and swollen; pus on pressure; tender',
        'No extraoral fistula; lower lip sensation normal',
        'Tooth 3: caries has destroyed most of the crown; no pain; roots and periodontium sound; no mobility',
        'Panoramic radiograph: poorly healed socket of tooth 19 with sclerotic margins, confined to the alveolar process; no pathologic fracture; no lesion suggesting metastasis in the jaws; tooth 3 without periapical radiolucency',
      ],
    },
    items: [
      I('dx', 'mronj-vs-orn', ['MR-1', 'ORN-1'], 3, 'Asks the diagnosis of the unhealed site of tooth 19 (key: medication-related osteonecrosis of the jaw).'),
      I('plan', 'mronj-tooth-during-therapy', ['MR-6'], 3, 'Asks how to manage tooth 3 while she continues zoledronic acid (key: keep the roots, with root canal treatment and removal of the crown, rather than extracting).'),
      I('plan', 'implants-antiresorptives', ['IMP-19', 'MR-6'], 2, 'She asks about an implant to replace tooth 19 once the site heals. Asks the appropriate answer (key: implants are avoided while she receives IV antiresorptive therapy for cancer).'),
    ],
  },
  {
    id: 'c-oms-0004', units: ['oms'],
    outline: 'A 38-year-old with poorly controlled type 2 diabetes and a necrotic tooth 18 has 3 days of firm swelling under the chin and both sides of the jaw, a raised floor of mouth, a pushed-back tongue, drooling, a muffled voice, fever 39.1 °C and opening of 18 mm. Items: the diagnosis (key Ludwig\'s angina, bilateral submandibular and sublingual plus submental, ODI-9; distractors a unilateral submandibular space abscess, a buccal space infection, angioedema); the usual microbiology (key mixed aerobic and anaerobic, anaerobes predominating as it advances, ODI-2; no percentage keyed); and what to do now (key emergency transfer to a hospital for airway protection, then drainage in the operating room with IV antibiotics, ODI-11, AB-4, ODI-4; distractors chairside incision and drainage with oral amoxicillin, extraction of tooth 18 today in the office, oral antibiotics with a 3-day recheck). The box describes the spaces as swellings by location, never names a space, Ludwig\'s angina or the airway as threatened. No mortality figure is keyed (ODI-9). The 39.5 °C threshold is RCS\'s and is not used.',
    box: {
      patient: 'Male, 38 years old',
      cc: '"My jaw and neck are swollen and I can hardly swallow." (3 days, much worse since last night)',
      hx: [
        'Type 2 diabetes, diagnosed 5 years ago',
        'Metformin 500 mg twice daily, often missed',
        'Tooth 18 has ached on and off for 2 months; no dental visit in 4 years',
        'No known drug allergies',
        'Smokes 15 cigarettes a day; works as a delivery driver',
      ],
      findings: [
        'Temperature 39.1 °C, pulse 112/min, respirations 22/min, BP 132/84 mmHg, oxygen saturation 96% on room air; random blood glucose 260 mg/dL',
        'Firm, tender, board-like swelling under the chin and under both sides of the mandible; no fluctuance',
        'Floor of the mouth raised on both sides; tongue elevated and pushed back; drooling; muffled voice',
        'Maximal mouth opening 18 mm',
        'Tooth 18: deep distal caries into the pulp; tender to percussion; teeth 3 and 14 missing',
        'Panoramic radiograph: periapical radiolucency at tooth 18',
      ],
    },
    items: [
      I('dx', 'ludwig-angina', ['ODI-9', 'ODI-7'], 3, 'Asks the diagnosis (key: Ludwig\'s angina).'),
      I('dx', 'odontogenic-flora', ['ODI-2'], 1, 'Asks the usual microbiology of an infection of this kind (key: mixed aerobic and anaerobic bacteria, with anaerobes predominating as it advances).'),
      I('plan', 'infection-emergency-referral', ['ODI-11', 'ODI-10', 'AB-4', 'ODI-4'], 3, 'Asks the most appropriate action now (key: emergency transfer to a hospital for airway protection and surgical drainage with IV antibiotics).'),
    ],
  },
  {
    id: 'c-oms-0005', units: ['oms'],
    outline: 'A 27-year-old had a fully bony impacted tooth 32 removed surgically 3 days ago and has worsening pain since yesterday, an empty socket with exposed bone and food debris, bad odor, no fever, no swelling and no pus; tooth 17 is to come out next month. Items: the diagnosis (key alveolar osteitis, DSO-1; onset typically day 2-3; distractors postoperative infection, a retained root, which the radiograph line rules out, and pulpitis of tooth 31, which the cold test rules out); the treatment today (key saline irrigation, a medicated dressing such as zinc oxide eugenol, and analgesia, DSO-6: curettage is never the key and never the named wrong answer, since DSO-6 is partial on it; no dressing is keyed as better than another); whether she needs an antibiotic (key no, without signs of infection; the stem names the Ghosh 2022 review, DSO-5); and prevention before tooth 17 (key chlorhexidine 0.12% or 0.2% rinse before and after, or 0.2% gel in the socket, Cochrane, DSO-4; no antibiotic among the distractors, since DSO-5 reports a small preventive benefit at NNT 13; distractors warm saltwater rinses from the first evening, hydrogen peroxide rinses, ice packs). The box never says "dry socket" or "alveolar osteitis". Her smoking and oral contraceptive are realistic background only: never keyed as proven causes (DSO-3).',
    box: {
      patient: 'Female, 27 years old',
      cc: '"The pain where my wisdom tooth was taken out is getting worse, not better." (since yesterday; extraction 3 days ago)',
      hx: [
        'Migraine without aura',
        'Combined oral contraceptive daily; sumatriptan as needed; ibuprofen 400 mg every 6 hours since the surgery, with little relief',
        'Tooth 32, a full bony impaction, removed surgically 3 days ago with bone removal and sectioning; tooth 17, partly bony, to be removed next month',
        'No known drug allergies',
        'Smokes about 5 cigarettes a day; graduate student',
      ],
      findings: [
        'Temperature 36.9 °C; no facial swelling; no lymphadenopathy; maximal opening 38 mm',
        'Socket of tooth 32: no clot, bare bony walls, food debris, foul odor; adjacent gingiva mildly red; no pus',
        'Tooth 31: not tender to percussion; normal response to cold',
        'Periapical radiograph of the site: empty socket; no retained root fragment or foreign body',
      ],
    },
    items: [
      I('dx', 'dry-socket-diagnosis', ['DSO-1', 'DSO-2'], 2, 'Asks the diagnosis (key: alveolar osteitis).'),
      I('tx', 'dry-socket-management', ['DSO-6'], 2, 'Asks the treatment at this visit (key: irrigate the socket with saline, place a medicated dressing such as zinc oxide eugenol, and give analgesia).'),
      I('tx', 'dry-socket-management', ['DSO-5', 'DSO-6'], 2, 'She asks for an antibiotic to be safe. Asks the best response, by the Ghosh 2022 scoping review (key: no antibiotic, because she has no signs of infection).'),
      I('prev', 'dry-socket-prevention', ['DSO-4'], 2, 'For the removal of tooth 17, asks which measure Cochrane found probably lowers the risk of the complication she has now (key: chlorhexidine rinse before and after the extraction, or chlorhexidine gel placed in the socket).'),
    ],
  },
  {
    id: 'c-oms-0006', units: ['oms'],
    outline: 'A 22-year-old punched on the left jaw last night, talking in full sentences, with mild neck soreness, a step between teeth 22 and 23, left sublingual ecchymosis, left lower-lip numbness, tenderness in front of the right ear and opening of 25 mm. Items: what comes first (key the ATLS primary survey, airway with cervical spine protection, before the fractures, MFX-1); where a second fracture is most likely (key the right condyle: the mandible is a ring, MFX-5, and the box\'s right preauricular tenderness points there; MFX-5 says "usually", so the key is the likely site, never "always"); the imaging of choice (key CT, MFX-9); and what to do with tooth 22 in the fracture line (key keep it, MFX-8; its health is in the stem only). The box never names a fracture, the condyle or CT. Item 3\'s stem says "the injury", not "fractures" (plural would give away item 2); item 4 never names the imaging. No item keys the commonest mandible fracture site (MFX-4) or an antibiotic regimen (MFX-11 is partial).',
    box: {
      patient: 'Male, 22 years old',
      cc: '"I got punched in the jaw and my teeth don\'t fit together right." (since last night)',
      hx: [
        'No medical conditions',
        'No medications',
        'Last dental visit 2 years ago; no restorations',
        'No known drug allergies',
        'College student; drinks alcohol most weekends, including last night; came in with a friend',
      ],
      findings: [
        'Awake and talking in full sentences; reports mild neck soreness; BP 128/78 mmHg, pulse 96/min, respirations 18/min, oxygen saturation 98%',
        'Swelling and tenderness over the left anterior mandible; step in the occlusal plane between teeth 22 and 23; sublingual ecchymosis on the left',
        'Numbness of the left lower lip and chin',
        'Tenderness in front of the right ear; maximal opening 25 mm; teeth do not meet evenly',
        'Small laceration of the lower lip; no loose or missing teeth',
      ],
    },
    items: [
      I('clear', 'trauma-primary-survey', ['MFX-1', 'MFX-3'], 2, 'Asks what comes first in his assessment (key: the ATLS primary survey, airway with cervical spine protection, before the fracture examination).'),
      I('dx', 'mandible-fracture-second-site', ['MFX-5', 'MFX-6'], 3, 'Asks where a second fracture is most likely (key: the right condyle).'),
      I('dx', 'facial-fracture-imaging', ['MFX-9'], 2, 'Asks the imaging of choice to assess the injury (key: CT).'),
      I('tx', 'tooth-in-fracture-line', ['MFX-8'], 2, 'Tooth 22 lies in the fracture line; it is intact, not mobile apart from the segment, responds normally to cold and has no periapical radiolucency. Asks what to do with it (key: keep it).'),
    ],
  },
  {
    id: 'c-oms-0007', units: ['oms'],
    outline: 'A 62-year-old heavy smoker and drinker has a firm, 2.5 x 1.5 cm red-and-white patch with a central ulcer on the left floor of mouth and ventral tongue for about 2 months, unchanged after his partial denture was adjusted 6 weeks ago. Items: why a brush sample cannot replace a scalpel or punch biopsy (key it collects only surface cells, without the architecture to grade dysplasia or show invasion, BX-4, BX-2); which kind of biopsy (key incisional, so the borders stay for a wide resection if it is malignant, BX-5; no size cutoff keyed); and which technique choice preserves the specimen (key a sharp scalpel; distractors laser, electrosurgical loop, toothed forceps on the specimen, BX-7). The box never names a diagnosis, cancer or a biopsy type. Item 1 brings in his question about a brush test, so no later stem repeats its key; items 2 and 3 never say incisional or excisional in the stem. No item keys a "2-week" or "3-week" rule (BX-11 is the NICE rule), a formalin volume (BX-8 partial) or a margin of normal tissue (BX-6 partial).',
    box: {
      patient: 'Male, 62 years old',
      cc: '"There\'s a sore spot under my tongue that won\'t go away." (about 2 months)',
      hx: [
        'Hypertension; gastroesophageal reflux',
        'Amlodipine 5 mg daily; omeprazole 20 mg daily',
        'Lower removable partial denture, 8 years old; clasp and flange adjusted 6 weeks ago with no change in the sore',
        'No known drug allergies',
        'Smokes 20 cigarettes a day for 40 years; drinks 3 to 4 beers a day',
      ],
      findings: [
        'BP 142/88 mmHg, pulse 76/min',
        'Left floor of mouth and ventral tongue: 2.5 x 1.5 cm red-and-white patch with a 6 mm central ulcer, firm at its base, not tender',
        'Denture flange does not touch the area',
        'No palpable cervical lymph nodes',
        'Generalized moderate plaque; teeth 18, 19 and 30 replaced by the partial denture',
      ],
    },
    items: [
      I('plan', 'adjuncts-vs-biopsy', ['BX-4', 'BX-2'], 2, 'He asks whether a brush test could be done instead of cutting tissue. Asks why a brush sample cannot replace a scalpel or punch biopsy here (key: it collects only surface cells, without the tissue architecture needed to grade dysplasia or show invasion).'),
      I('plan', 'incisional-vs-excisional', ['BX-5'], 3, 'Asks which kind of biopsy suits the lesion (key: incisional, from a representative area, leaving the borders intact for definitive resection).'),
      I('tx', 'biopsy-technique', ['BX-7'], 2, 'Asks which technique choice best preserves the specimen for the pathologist (key: cutting with a sharp scalpel).'),
    ],
  },
];

const notes = []; // filled below
const bp = {
  unit: 'oms', items_total: 48, case_items: 24,
  plan: { cog: {}, negatives: {}, notes },
  sections, concepts, cases,
};

// tallies
const caseCount = {};
for (const c of cases) for (const it of c.items) caseCount[it.concept] = (caseCount[it.concept] || 0) + 1;
const cog = { 1: 0, 2: 0, 3: 0 };
for (const k of concepts) cog[k.cog] += k.siblings - (caseCount[k.concept] || 0);
for (const c of cases) for (const it of c.items) cog[it.cog]++;
bp.plan.cog = cog;
const neg = concepts.filter(k => k.fmt);
bp.plan.negatives = { count: neg.length, concepts: neg.map(k => k.concept) };

// uncovered records
const F = n => require(path.join('/home/user/study-hubs/src/boards/facts', n + '.json')).facts;
const oms = F('oms');
const cited = new Set([...concepts.flatMap(k => k.refs), ...cases.flatMap(c => c.items.flatMap(i => i.refs))]);
const uncovered = oms.filter(r => !cited.has(r.id)).map(r => r.id);
const reused = [];
for (const [f, pre] of [['medcx', ['ASA-', 'BP-', 'AC-', 'BLD-', 'PJ-', 'MR-', 'ORN-']], ['pharm', ['IE-', 'AB-']], ['pros', ['IMP-']], ['endo', ['EN-117', 'EN-118', 'EN-119', 'EN-120']], ['anes', ['LA-40', 'LA-41']]]) {
  for (const r of F(f)) if (pre.some(p => p.endsWith('-') ? r.id.startsWith(p) : r.id === p) && !cited.has(r.id)) {
    if (f === 'pharm' && r.id.startsWith('AB-') && !/^AB-[1-7]$/.test(r.id)) continue;
    reused.push(r.id);
  }
}

const L3 = [], L1 = [];
for (const k of concepts) { const s = k.siblings - (caseCount[k.concept] || 0); if (s && k.cog === 3) L3.push(k.concept + (s > 1 ? ' x' + s : '')); if (s && k.cog === 1) L1.push(k.concept); }
const L3c = cases.flatMap(c => c.items.filter(i => i.cog === 3).map(i => c.id + ' ' + i.concept));
const L1c = cases.flatMap(c => c.items.filter(i => i.cog === 1).map(i => c.id + ' ' + i.concept));

notes.push(
  `Level 3 is ${cog[3]} of 48 (${Math.round(cog[3] / 48 * 100)}%) and level 1 is ${cog[1]} of 48 (${Math.round(cog[1] / 48 * 100)}%); level 2 is ${cog[2]}. Up to two level-3 items can be dropped in review and the unit stays at 20% or more (10 of 46). A concept's siblings count all its items, case uses included; its cog is for its standalone items (for a case-only concept, the cog its case rows carry), a case row's cog for that item. Level 3 sits in ${L3c.length} case items (${L3c.join(', ')}) and ${L3.length} standalones (${L3.join(', ')}); level 1 is ${L1.join(', ')} and ${L1c.join(', ')}.`,
  `Negatives (fmt except or least, in capitals): ${neg.length} of 48 (${Math.round(neg.length / 48 * 100)}%), all standalones, each on a concept with one item: ie-prophylaxis-who (EXCEPT: the patient who does not need prophylaxis, a prosthetic knee per PJ-1 or a native valve disease or stent per IE-3; the other three options are AHA highest-risk groups from IE-2, for an extraction, IE-4); elevator-fulcrum (LEAST appropriate dorsal contact: the healthy neighboring tooth, which EXO-4 calls generally discouraged, never 'never'); pericoronitis-management (EXCEPT: a systemic antibiotic for localized pericoronitis with no spread or systemic signs; the other options are irrigation, debridement, occlusal relief or chlorhexidine rinse, TMX-13); oac-diagnosis (EXCEPT: probing the communication into the sinus; others the nose-blowing test, a panoramic radiograph for a displaced root, asking about fluid passing to the nose, OAC-2, OAC-6); nerve-injury-classes (LEAST likely to recover without surgical repair: neurotmesis, NVI-4); torus-removal-indications (EXCEPT: a small, symptom-free mandibular torus in a dentate patient; others a torus blocking a planned denture, repeated ulceration over it, deep undercuts, PPS-1). No negative in any case item; no 'Which statement is false'.`,
  'Partial records, keyed only within their conditions: DSO-6 (dry-socket-management in c-oms-0005): key saline irrigation, a medicated dressing such as zinc oxide eugenol or Alvogyl, and analgesia; curettage is neither the key nor named as the wrong answer, and no dressing is keyed as better than another. No other partial record is a ref of any concept or case item. Partial records not cited, never to be keyed by a writer: ODI-1 (no per-stage table), NVI-5 (anesthesia and dysesthesia definitions), BX-6 (margin of normal tissue), BX-8 (formalin volume; 10% neutral buffered formalin only as a why-line), PPS-10, PPS-11 (Tan figures, name Tan if used in a why-line), MFX-11 (no antibiotic regimen), AC-2 (INR timing), BP-2, IE-8, IMP-5, IMP-11. ASA-7 is a teaching convention: never the reason a key is right (asa-classification keys the class itself, ASA IV for an MI within 3 months, ASA-4).',
  'Key nothing past these verified records\' conditions: EXO-3 (only apical pressure first and traction last; rotation only for a conical single root); EXO-4 ("generally discouraged", hence LEAST); EXO-6 (relieving incisions not between the mandibular premolars; never the broad-base rule); TMX-1 and TMX-2 (AAOMS: disease or high risk managed surgically, disease-free watched, decide before about 25; percentages only with the study named); TMX-3 and TMX-4 (NICE, UK 2000: pathology only; a second episode of pericoronitis is an indication, a first mild one is not); TMX-6 (the stem describes depth and ramus space in words); TMX-10 (CBCT plans the approach; never "CBCT reduces nerve injury"); TMX-12 (coronectomy an alternative, not a standard of care; acute infection and mobility exclude it; horizontal along the canal is not an absolute contraindication); TMX-13 (whether to extract during the acute phase is not keyed); NVI-1 (mostly temporary, over 6 months permanent; figures only with Sarikov 2014 named); NVI-6 (record early, refer if not resolving, microsurgery around 3 months; no exact week keyed); DSO-1 (a few days after, typically day 2-3); DSO-4 (Cochrane; no antibiotic as a distractor in the prevention item); DSO-5 (name Ghosh 2022); PXB-1 and PXB-2 (the 20-minute moist gauze is SDCEP\'s; no hours or days of bleeding keyed); OAC-2 (never probe into the sinus); OAC-3 (oac-size-management: a 1.5 mm communication without infection heals by itself; a cutoff only as "under 2 mm" or with Khandelwal 2017 or Oliva 2024 named; large or infected ones closed surgically, ideally within 24 hours); ODI-3 with AB-3, AB-4, AB-7 (source-control-first: a localized abscess treated definitively by incision and drainage or pulpectomy needs no antibiotic; fever, nodes or spread add amoxicillin or penicillin VK to urgent definitive treatment; doses from AB-3 only); ODI-5 and ODI-6 (the mylohyoid and buccinator principle; never a specific tooth); ODI-9 (no mortality figure); ODI-11 (SDCEP; emergency number 911 in a US stem; 39.5 °C only with RCS named); BX-1 to BX-3 (ADA 2017 and its 2026 living guideline: biopsy is the reference standard; the adjuncts get conditional recommendations against, not bans); BX-5 (no size cutoff); PPS-1 (never relief versus removal); PPS-12 (name Avila-Ortiz; grafting limits but does not prevent ridge loss; no best graft material; the flap and membrane benefit is for height only); MFX-5 ("usually", never "always"); MFX-4 (no item keys the commonest mandible fracture site); MFX-9 (CT; the 100% versus 86% sensitivity only as one cited study); MFX-12 to MFX-14 (le-fort-and-zmc: unique markers and signs; a mobile maxilla is not required); MFX-16 (urgent release, no hour window); MR-1 and ORN-1 (all three criteria; jaw radiation means ORN); ORN-4 (3 months with tumor excluded is the classic definition only; ORN-5 drops the time rule); MR-6 (root retention is "consider", so the key is phrased as the preferred approach, with extraction-based options as distractors); IMP-9 (2 mm to the canal as the conventional margin); IMP-10 (about 4 mm in front of the mental foramen for the anterior loop, with the review named, and no reliance on a panoramic image); IMP-19 (oncology patients on parenteral antiresorptives only; nothing about osteoporosis keyed); AC-1 (INR 3.5 or less for a simple extraction); AC-4 (dual antiplatelet therapy with a stent: not stopped; the cardiologist decides any change); BP-3 and BP-4 (bp-thresholds-ada: ADA body thresholds 160/100 and 180/109, name ADA; avoid diastolic values 101-109; 180/110 only as ACC/AHA\'s surgical threshold); IE-5 to IE-7 (amoxicillin 2 g, azithromycin or clarithromycin 500 mg, doxycycline 100 mg, 30-60 minutes before; no cephalosporin after hives or angioedema; clindamycin out).',
  'Name the body or source in the stem as the records\' stem_names say: AAOMS for TMX-1, TMX-2, TMX-10, TMX-12, IMP-19 (and MR-1 as AAOMS 2022); NICE for TMX-3, TMX-4 (and BX-11 if used); Cochrane for DSO-2, DSO-4; Ghosh 2022 for DSO-5; Sarikov 2014 for NVI-1 figures; Tank 2025 for NVI-6 if a time is stated; SDCEP for PXB-6 and ODI-11 (RCS for its list); Khandelwal 2017 or Oliva 2024 for an OAC-3 cutoff, Oliva 2024 for OAC-1; Flynn for ODI-8; ADA for BX-1 to BX-3, BP-3, AB-3, AB-5; Avila-Ortiz for PPS-12; Pickrell for MFX-3 (and MFX-4, MFX-18); Oruç for MFX-4; Tarnow for IMP-6; Lekholm and Zarb for IMP-14; ITI for IMP-15, IMP-16. "ADA" in a stem means the American Dental Association.',
  'Siblings: antithrombotics-before-extraction: the standalone is a patient on aspirin and clopidogrel after a coronary stent needing an extraction (key: do not stop either; local measures, AC-4, AC-5), the case item warfarin at INR 2.8 (AC-1). third-molar-indications: one asks the AAOMS stance for a disease-free, low-risk tooth in a 19-year-old (key: active clinical and radiographic surveillance, deciding before about 25), one the NICE indication (key: a second episode of pericoronitis; a first mild episode and plaque alone are distractors). ian-proximity-third-molar: both in c-oms-0001 (the imaging step, then coronectomy). dry-socket-management: both in c-oms-0005 (treatment, then no antibiotic). source-control-first: one a localized vestibular abscess on tooth 30 with no fever (key: incision and drainage with pulpectomy or extraction, no antibiotic), one the same with fever and submandibular node involvement but no airway signs (key: urgent definitive treatment plus amoxicillin); neither repeats c-oms-0004\'s hospital key. adjuncts-vs-biopsy: the standalone asks the ADA 2026 living guideline\'s next step for a suspicious leukoplakia (key: biopsy or referral for one; distractors toluidine blue, autofluorescence, brush cytology), the case item why a brush sample cannot replace a biopsy (BX-4). le-fort-and-zmc: one a Le Fort II from raccoon eyes, a step at the infraorbital rim and infraorbital numbness, one a ZMC fracture from a flat cheek, rim step and limited opening after a blow to the cheek. mronj-vs-orn: the standalone is a patient with 66 Gy to the mandible for oropharyngeal cancer who also takes oral alendronate, with bone exposed for 4 months after an extraction (key: osteoradionecrosis, since jaw radiation excludes MRONJ, ORN-1, MR-1), the case item MRONJ in c-oms-0003. Other standalones: oac-size-management, orbital-blowout-trapdoor (a 9-year-old with a white eye, blocked upward gaze and bradycardia: urgent surgical release, MFX-16), implant-nerve-distance (2 mm above the canal), ridge-preservation, fascial-space-perforation (pus perforating the lingual cortex below the mylohyoid: submandibular space), relieving-incision-mental-nerve, forceps-motions (apical pressure first), asa-classification, bp-thresholds-ada (172/94: repeat the reading, ADA).',
  'Lessons from earlier units: no key that is the one cautious option among confident ones; no second defensible answer (check every distractor against the record\'s conditions: e.g. no preventive antibiotic among dry socket prevention distractors, no "remove it with consent" option beside coronectomy without a reason it fails in the stem); no mirror-pair options; no hedge only in the key; no case stem or box that names what a later item asks or what an earlier item keyed; INBDE format only (single best answer, 3-5 options, no all or none of the above; teeth as "tooth 30").',
  'Overlaps: medcx owns MRONJ staging, drug holidays and ORN prevention before radiation, hemophilia and the blood pressure categories; oms asks them only at the surgical chair (antithrombotics, MRONJ versus ORN, a tooth during cancer-dose therapy, the ADA blood pressure step). pharm owns antibiotic doses and the IE regimen\'s pharmacology; oms\'s IE items ask who qualifies and the drug for an allergic patient. pros owns implant prosthetics; oms asks only nerve distances and implants with antiresorptives. endo owns avulsion and splinting (EN-117 to EN-120, not cited); anes owns post-injection paresthesia (LA-40, LA-41, not cited). opath owns the white lesion\'s differential; c-oms-0007 asks only biopsy choices.',
  `Not covered by an item (in the notes only): ${uncovered.join(', ')}. Reused records from other units not cited: ${reused.join(', ')}. A writer may cite them as supporting refs for a distractor's why-line within their conditions.`,
  'Fact gaps (INBDE topics no record covers): local and systemic contraindications to extraction (EXO-1); the flap base broader than its margin (EXO-6); the elevator-to-machine pairing (EXO-2); the hardest maxillary impaction (TMX-8); curettage of a dry socket either way (DSO-6) and onset "day 2-4" or pain to the ear (DSO-1); bone wax (PXB-3); the inoculation, cellulitis and abscess table (ODI-1); which teeth\'s apices lie below the mylohyoid (ODI-5); the canine space and masticator space grouping (ODI-7); culture triggers beyond severity (ODI-12); aspirating a jaw radiolucency before opening it (BX-10); a margin of normal tissue in an incisional biopsy (BX-6); 10-20 times formalin volume (BX-8); the US "2 weeks after removing an irritant" rule (BX-11); relief versus removal of a torus (PPS-1); nasal intubation and basilar skull fracture, jaw thrust over chin lift (MFX-1, MFX-2); draining a septal hematoma as a quoted step (MFX-17); antibiotic regimens for mandible fractures (MFX-11); the trapdoor timing window (MFX-16); TMJ dislocation and its reduction; the INR check timing (AC-2).',
  'Part B writes ids b-oms-0101 on; cases c-oms-0001 to c-oms-0007. Blueprint dated 2026-12-16.',
);

fs.writeFileSync(path.join(__dirname, 'blueprint.json'), JSON.stringify(bp, null, 1) + '\n');
console.log('written', cog, neg.length, 'uncovered', uncovered.length, 'reused', reused.length);
