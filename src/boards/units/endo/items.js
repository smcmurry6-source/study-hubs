// Endodontics and dental pain diagnosis (U8). Retired IDs remain in the registry. Keys
// follow the AAE diagnostic terms, the ESE S3 guideline (2023), the IADT trauma guidelines (2020), the AAE antibiotic
// guidance (2017) and the ADA's antibiotic (2019) and analgesic guidelines; every key traces to the fact ids in `refs`.
const ADDED = '2026-12-09';
const CHECKED_ON = '2026-12-09';
const R1x1 = { on: CHECKED_ON, by: 'claude checker x1, stage 4 (verify/endo-r1; not high-risk)', round: 1 };
const R1x2 = { on: CHECKED_ON, by: 'claude checker x2, stage 4 (verify/endo-r1)', round: 1 };
const R2 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/endo-r2)', round: 2 };
const R3 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/endo-r3)', round: 3 };
const R4 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/endo-r4)', round: 4 };
const R5 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/endo-r5)', round: 5 };
const BASE = {
  lec: 'endo', type: 'mcq',
  ov: { inbde: 'DoD2018/CG2026' },
  added: ADDED, checked: null
};

const HY = {
  infection: 'Explains why drainage and disinfection, not antibiotics, treat endodontic infection.',
  coldEpt: 'Cold duration sorts the pulpal diagnoses; EPT cannot grade inflammation.',
  falseNeg: 'A negative test after trauma or calcification is not necrosis.',
  sip: 'The most-tested pulpal diagnosis.',
  sap: 'Percussion pain names the apical diagnosis, not the pulpal one.',
  abscess: 'Pace, swelling and a sinus tract separate the two abscesses.',
  splitVrf: 'An isolated deep narrow pocket points to a split tooth or VRF.',
  tn: 'Anesthetic relief does not prove a dental cause.',
  vptChoice: 'Spontaneous pain: full pulpotomy or RCT, not only pulpectomy.',
  noAbx: 'Antibiotics do not relieve pulpitis or symptomatic apical periodontitis.',
  adjunct: 'Fever, malaise or spread changes the antibiotic decision.',
  avulsion: 'Replant at once; 60 minutes dry marks nonviable PDL cells.',
  anatomy: 'MB2 in the maxillary first molar.',
  irrigants: 'Each irrigant has one job the others cannot do.',
  coronal: 'Coronal seal matters as much as the root filling.',
};

const items = [
  // ---------- c-endo-0001: symptomatic irreversible pulpitis, waiting for treatment ----------
  { ...BASE, id: 'b-endo-0101', case: 'c-endo-0001', phase: 'dx', checked: R2,
    stem: 'Which pulpal diagnosis fits tooth 30?',
    choices: ['Reversible pulpitis', 'Symptomatic irreversible pulpitis', 'Asymptomatic irreversible pulpitis', 'Pulp necrosis'],
    answer: 1,
    ex: 'Cold pain that lingers well after the stimulus is removed, with pain that wakes him at night, marks a vital pulp that is inflamed and cannot heal: symptomatic irreversible pulpitis. The percussion tenderness belongs to the apical diagnosis, not the pulpal one, so it does not argue for necrosis. The tempting wrong answer is pulp necrosis, chosen when a tender tooth is assumed to be dead; but a necrotic pulp does not respond to cold at all.',
    why: ['Reversible pulpitis gives cold discomfort that stops quickly, with no spontaneous pain; his cold pain lingers and the tooth keeps him up at night.',
      'Correct. Lingering cold pain and spontaneous pain in a tooth that still responds = symptomatic irreversible pulpitis.',
      'Asymptomatic irreversible pulpitis has no symptoms and usually a normal cold response; he has lingering cold pain and spontaneous pain.',
      'A necrotic pulp usually gives no response to cold; tooth 30 responds with lingering pain.'],
    cue: 'Lingering cold pain or spontaneous pain in a tooth that still responds = symptomatic irreversible pulpitis.',
    refs: ['EN-4', 'EN-13', 'EN-32', 'EN-14'], cc: 'CC20', fk: 'FK6', cog: 2, diff: 1,
    concept: 'symptomatic-irreversible-pulpitis-dx', sec: 'endo-pulpal-dx', hy: HY.sip },

  { ...BASE, id: 'b-endo-0102', case: 'c-endo-0001', phase: 'dx', checked: R2,
    stem: 'Which apical diagnosis fits tooth 30?',
    choices: ['Normal apical tissues', 'Asymptomatic apical periodontitis', 'Symptomatic apical periodontitis', 'Acute apical abscess'],
    answer: 2,
    ex: 'The apical diagnosis is made separately from the pulpal one. Tooth 30 is tender to percussion, which is symptomatic apical periodontitis, and the slightly widened PDL space fits it; the diagnosis does not need a periapical radiolucency. The tempting wrong answer is normal apical tissues, chosen when a vital pulp is assumed to leave the apex untouched.',
    why: ['Normal apical tissues are not tender to percussion or palpation; tooth 30 is tender to percussion.',
      'Asymptomatic apical periodontitis causes no clinical symptoms; tooth 30 is tender to percussion.',
      'Correct. Pain to percussion or biting, without the swelling of an abscess, = symptomatic apical periodontitis, with or without a radiolucency.',
      'An acute apical abscess comes from a necrotic pulp, with swelling and pus; tooth 30 responds to cold and has no swelling.'],
    cue: 'Percussion pain without swelling = symptomatic apical periodontitis, whether the pulp is vital or not.',
    refs: ['EN-9', 'EN-14', 'EN-21', 'EN-38'], cc: 'CC20', fk: 'FK6', cog: 2, diff: 2,
    concept: 'symptomatic-apical-periodontitis-dx', sec: 'endo-apical-dx', hy: HY.sap },

  { ...BASE, id: 'b-endo-0103', case: 'c-endo-0001', phase: 'dx', checked: R2,
    stem: 'An electric pulp test of tooth 30 gives a response at a reading close to that of the adjacent teeth. What does this result add to the diagnosis?',
    choices: ['Pulp nerve fibers respond, which cannot tell an inflamed pulp from a healthy one',
      'The pulp has an intact blood supply, which confirms that it is healthy',
      'The pulp responds like its neighbors, so its inflammation is mild enough to heal',
      'The pulp responds, so the percussion tenderness cannot have an apical cause'],
    answer: 0,
    ex: 'The electric pulp test is a sensibility test: a response says that the pulp\'s nerve fibers respond, not that the pulp has a blood supply or is healthy, and the reading does not grade inflammation. So it does not overturn the lingering cold pain; the cold response, read against the control teeth, is what separates the pulpal diagnoses. The tempting wrong answer is the intact blood supply, which mistakes a sensibility test for a vitality test.',
    why: ['Correct. An EPT response shows that pulp nerve fibers respond; it cannot tell an inflamed pulp from a healthy one, so the lingering cold pain still stands.',
      'EPT tests a sensory nerve response, not blood flow, and a response does not show that the pulp is healthy.',
      'EPT readings do not grade inflammation; a reading close to the neighbors\' does not show that the pulp can heal.',
      'A vital, inflamed pulp can still inflame the apical tissues; the percussion tenderness is read in the apical diagnosis.'],
    cue: 'EPT says the nerves respond; the length of the cold response sorts the pulpal diagnosis.',
    refs: ['EN-25', 'EN-13', 'EN-18'], cc: 'CC20', cc2: ['CC6'], fk: 'FK1', cog: 2, diff: 2,
    concept: 'cold-and-ept-interpretation', sec: 'endo-tests', hy: HY.coldEpt },

  { ...BASE, id: 'b-endo-0104', case: 'c-endo-0001', phase: 'tx', checked: R2,
    stem: 'The first opening for definitive treatment of tooth 30 is in 5 days, and he asks for an antibiotic to get him through until then. Which plan follows the ADA\'s 2019 guideline?',
    choices: ['No antibiotic; cancel the appointment if the pain has settled by then',
      'Amoxicillin until the appointment, then stop once the tooth is treated',
      'No antibiotic; pain relief until the pulp is treated at the appointment',
      'A delayed amoxicillin prescription, to fill only if the pain wakes him again'],
    answer: 2,
    ex: 'For symptomatic irreversible pulpitis, with or without symptomatic apical periodontitis, the ADA\'s 2019 guideline recommends no antibiotic, whether or not definitive care is available right away, and the ESE recommends treating the pulp rather than prescribing a systemic antibiotic. Analgesics bridge the wait, and the inflamed pulp still needs treatment even if the pain eases. The tempting wrong answer is the delayed prescription, which the guideline offers for a localized abscess with no care available, not for pulpitis.',
    why: ['Pain that settles does not mean the pulp has healed; an irreversibly inflamed pulp still needs treatment, and it can go on to necrosis.',
      'An antibiotic until the appointment is what the guideline recommends against for pulpitis when care is delayed.',
      'Correct. No antibiotic for symptomatic irreversible pulpitis, even when definitive care has to wait; manage the pain and treat the pulp.',
      'A delayed prescription is suggested for a localized abscess when care is not available, not for irreversible pulpitis.'],
    cue: 'Pulpitis: no antibiotic, even when treatment has to wait.',
    refs: ['AB-1', 'EN-99', 'EN-4'], cc: 'CC17', cc2: ['CC26'], fk: 'FK7', fk2: ['FK8'], cog: 3, diff: 2,
    concept: 'no-antibiotics-for-pulpitis', sec: 'endo-emergency', hy: HY.noAbx },

  { ...BASE, id: 'b-endo-0105', case: 'c-endo-0001', phase: 'tx', checked: R2,
    stem: 'Which analgesic is the best first choice for him until the appointment?',
    choices: ['Hydrocodone 5 mg with acetaminophen 325 mg', 'Acetaminophen 1,000 mg alone', 'Tramadol 50 mg alone',
      'Ibuprofen 400 mg with acetaminophen 500 mg'],
    answer: 3,
    ex: 'For toothache before definitive care, the ADA\'s analgesic guideline puts nonopioid drugs first: an NSAID alone or with acetaminophen, such as ibuprofen 400 mg with acetaminophen 500 mg. He has no reason to avoid an NSAID, so acetaminophen alone is not the first choice, and opioids are kept for the rare case where first-line drugs fail. The tempting wrong answer is the hydrocodone combination, reached for because the pain keeps him awake.',
    why: ['An opioid combination is kept for the rare cases where an NSAID with or without acetaminophen is not enough; it is not the first choice.',
      'Acetaminophen alone at full dose is the choice when an NSAID is contraindicated; he has no contraindication.',
      'Tramadol is an opioid, and opioids are not first-line for toothache.',
      'Correct. An NSAID, alone or with acetaminophen, is first-line for toothache before definitive care.'],
    cue: 'Toothache: NSAID with or without acetaminophen first; opioids rarely.',
    refs: ['RX-1', 'RX-2', 'RX-3'], cc: 'CC17', cc2: ['CC27'], fk: 'FK8', cog: 2, diff: 1,
    concept: 'dental-pain-analgesic', sec: 'endo-emergency' },

  // ---------- c-endo-0002: necrosis with a localized acute apical abscess ----------
  { ...BASE, id: 'b-endo-0106', case: 'c-endo-0002', phase: 'dx', checked: { on: '2026-12-22', by: 'verify', round: 4 },
    stem: 'Which pulpal diagnosis fits tooth 8?',
    choices: ['Normal pulp', 'Symptomatic irreversible pulpitis', 'Asymptomatic irreversible pulpitis', 'Pulp necrosis'],
    answer: 3,
    ex: "Tooth 8 fails both cold and electric testing while its neighbors respond normally to cold. Calcification can mask a response in a vital tooth, so the tests alone cannot establish necrosis. Here the periapical radiolucency and fluctuant swelling together with both negative tests strongly favor an infected necrotic pulp. The throbbing may suggest symptomatic irreversible pulpitis, but that condition typically causes lingering pain on thermal testing.",
    why: [
      "A normal pulp typically responds briefly to cold. The absent responses and the changes around the apex argue against a normal pulp.",
      "Symptomatic irreversible pulpitis typically causes lingering thermal pain. Tooth 8 gives no response to cold or EPT and has swelling over its apex.",
      "Asymptomatic irreversible pulpitis usually gives a normal thermal response. The negative tests and apical findings together favor necrosis.",
      "Correct. Both negative tests, the periapical radiolucency and the fluctuant swelling together strongly support pulp necrosis."],
    cue: "Negative cold and electric tests raise suspicion. The apical radiolucency and fluctuant swelling strengthen the case for necrosis.",
    refs: ["EN-6", "EN-34", "EN-13", "EN-26", "EN-4", "EN-5", "EN-40"], cc: 'CC20', fk: 'FK6', cog: 2, diff: 1,
    concept: 'necrosis-and-treated-categories', sec: 'endo-pulpal-dx' },

  { ...BASE, id: 'b-endo-0107', case: 'c-endo-0002', phase: 'dx', checked: { on: '2026-12-22', by: 'verify', round: 4 },
    stem: 'Which apical diagnosis fits tooth 8?',
    choices: ['Symptomatic apical periodontitis', 'Acute apical abscess', 'Chronic apical abscess', 'Asymptomatic apical periodontitis'],
    answer: 1,
    ex: "Tenderness to percussion fits symptomatic apical periodontitis, but the fluctuant swelling over the apex suggests a collection of pus. The swelling and throbbing developed over just 2 days, which favors an acute apical abscess. A chronic apical abscess usually causes little discomfort and drains intermittently through a sinus tract.",
    why: [
      "Percussion tenderness fits symptomatic apical periodontitis. The new fluctuant swelling suggests an abscess.",
      "Correct. Two days of throbbing, marked percussion tenderness and fluctuant swelling over the apex favor an acute apical abscess.",
      "The radiolucency could accompany a chronic abscess, but the painful swelling developed quickly and there is no sinus tract.",
      "A radiolucency can occur with asymptomatic apical periodontitis, but she reports throbbing and tooth 8 is very tender to percussion."],
    cue: 'Swelling + fast + painful = acute abscess. Sinus tract + slow + quiet = chronic abscess.',
    refs: ["EN-40", "EN-11", "EN-14", "EN-10"], cc: 'CC20', fk: 'FK6', cog: 2, diff: 2,
    concept: 'abscess-acute-versus-chronic', sec: 'endo-apical-dx', hy: HY.abscess },

  { ...BASE, id: 'b-endo-0108', case: 'c-endo-0002', phase: 'tx', checked: { on: '2026-12-22', by: 'verify', round: 4 },
    stem: "Tooth 8 is restorable, and she wants to keep it. Which treatment is most appropriate at this visit?",
    choices: ['Amoxicillin for 7 days, then root canal treatment once the swelling resolves',
      'Extraction of tooth 8 to remove the source of the infection',
      'Analgesics and warm rinses, with root canal treatment after the swelling settles',
      'Debridement of the canal with incision and drainage of the swelling'],
    answer: 3,
    ex: 'A localized acute apical abscess is managed by removing its source and draining it: debride the infected canal and incise and drain the localized swelling, which the ADA\'s guideline counts as definitive conservative treatment. Waiting for the swelling to settle on antibiotics or rinses leaves the infection in place, and extraction is not preferred for a tooth that can be kept. The tempting wrong answer is antibiotics first, the reflex for any swelling.',
    why: [
      "An antibiotic first delays the treatment that removes the source; for a localized abscess the canal is debrided and the swelling drained now.",
      "Extraction removes the source, but tooth 8 is restorable and she prefers to keep it. Root canal treatment meets both goals.",
      "Analgesics and rinses alone leave the infected canal and the pus in place.",
      "Correct. Debriding the infected canal and draining the localized swelling treats the source of the abscess."],
    cue: 'Localized abscess: debride the canal and drain the swelling at this visit.',
    refs: ['EN-59', 'AB-7', 'EN-98'], cc: 'CC17', cc2: ['CC20'], fk: 'FK7', cog: 2, diff: 2,
    concept: 'abscess-drainage-first', sec: 'endo-emergency' },

  { ...BASE, added: "2026-12-21",
    id: "b-endo-0172", checked: { on: '2026-12-22', by: 'verify', round: 4 },
    case: "c-endo-0002",
    phase: "tx",
    stem: "She is immunocompetent and denies malaise. Under the 2019 ADA guideline, how should access to definitive care affect oral antibiotic use for tooth 8?",
    choices: [
      "Offer an antibiotic only if immediate care is unavailable",
      "Offer an antibiotic only as an adjunct to immediate care",
      "Offer an antibiotic whether care is immediate or delayed",
      "Omit antibiotics whether care is immediate or delayed"],
    answer: 0,
    ex: "The tender tooth and recent fluctuant swelling suggest a localized collection of pus without fever, malaise or signs of spread. Withholding antibiotics in both settings overlooks the ADA's suggestion to prescribe amoxicillin or penicillin VK if immediate care is unavailable. Arrange definitive treatment as soon as possible even if she starts an antibiotic. After adequate local treatment, adding an antibiotic does not improve symptoms.",
    why: [
      "Correct. Given these localized findings, the ADA suggests an antibiotic if definitive care is unavailable right away and recommends against adding one to immediate treatment.",
      "This reverses the indication. An antibiotic adds no symptom relief after adequate local care.",
      "The swelling alone does not justify an antibiotic once the localized infection has received definitive treatment.",
      "With symptomatic irreversible pulpitis alone, a delay would still leave antibiotics unwarranted. The new fluctuant swelling puts tooth 8 in a different category."],
    cue: "With localized pus and no systemic signs, check access to definitive care.",
    refs: ["AB-3", "EN-60", "AB-1", "EN-11", "EN-59"],
    cc: "CC17",
    cc2: ["CC26"],
    fk: "FK7",
    fk2: ["FK8"],
    cog: 3,
    diff: 3,
    concept: "no-antibiotics-for-pulpitis",
    sec: "endo-emergency",
    hy: "Antibiotics do not relieve pulpitis or symptomatic apical periodontitis." },

  { ...BASE, id: 'b-endo-0110', case: 'c-endo-0002', fmt: "least", phase: "tx", checked: { on: '2026-12-22', by: 'verify', round: 4 },
    stem: "If she took amoxicillin by mouth, which tissue at tooth 8 would receive the LEAST drug from the bloodstream?",
    choices: [
      "Periodontal ligament near the apex",
      "Pulp in the root canal",
      "Alveolar bone along the root",
      "Gingiva at the labial margin"],
    answer: 1,
    ex: "The absent responses to cold and EPT, together with the apical radiolucency and swelling, strongly suggest pulp necrosis. The necrotic pulp lacks the blood supply that would carry amoxicillin to bacteria in the canal. Percussion tenderness points to inflammation of the apical periodontal ligament, but circulating drug can still reach that tissue. Cleaning the canal directly reduces the bacterial load.",
    why: [
      "Percussion tenderness suggests apical inflammation. It gives no reason to expect loss of blood flow to the periodontal ligament.",
      "Correct. The findings suggest that the pulp has lost its blood supply, limiting delivery of amoxicillin inside the canal.",
      "The radiolucency at the apex does not imply loss of blood flow to the bone along the root. Circulating drug can reach that bone.",
      "The swelling over the apex may contain pus that limits drug delivery there. The marginal gingiva lies outside the swelling and retains its blood supply."],
    cue: "Systemic antibiotics depend on blood flow. Necrotic pulp lacks that supply.",
    refs: ["EN-20", "EN-94", "EN-34", "EN-40", "EN-14"], cc: 'CC18', cc2: ['CC20'], fk: 'FK7', cog: 2, diff: 2,
    concept: 'canal-infection-and-source-control', sec: 'endo-biology', hy: HY.infection },

  // ---------- c-endo-0003: spreading abscess with systemic signs, penicillin allergy ----------
  { ...BASE, id: 'b-endo-0111', case: 'c-endo-0003', phase: 'dx', checked: R4,
    stem: 'Which apical diagnosis of tooth 19, with its reason, is accurate?',
    choices: ['A chronic apical abscess, because the tooth has been broken for months',
      'Symptomatic apical periodontitis, because the tooth is tender to percussion',
      'An acute apical abscess, because of the rapid onset of pain and swelling',
      'Asymptomatic apical periodontitis, because a periapical radiolucency is present'],
    answer: 2,
    ex: 'A necrotic tooth with throbbing pain, a 2-day swelling, tenderness, fever, malaise and enlarged nodes has an acute apical abscess; the AAE notes that fever, malaise and lymphadenopathy often come with it. How long the tooth has been broken does not make the abscess chronic: that needs gradual onset, little discomfort and a sinus tract. The tempting wrong answer is chronic apical abscess, chosen from the months-long history.',
    why: ['A chronic apical abscess has gradual onset, little or no discomfort and a sinus tract; he has 2 days of painful swelling and fever.',
      'He is tender to percussion, but symptomatic apical periodontitis is tenderness without the swelling of an abscess; he has a facial swelling.',
      'Correct. Rapid onset, throbbing pain, tenderness and swelling from a necrotic pulp = acute apical abscess, often with fever, malaise and enlarged nodes.',
      'Asymptomatic apical periodontitis causes no clinical symptoms; he has throbbing pain, tenderness and a swelling.'],
    cue: 'Fast, painful and swollen = acute apical abscess, with or without fever and nodes.',
    refs: ['EN-40', 'EN-11', 'EN-14'], cc: 'CC20', fk: 'FK6', cog: 2, diff: 2,
    concept: 'abscess-acute-versus-chronic', sec: 'endo-apical-dx', hy: HY.abscess },

  { ...BASE, id: 'b-endo-0112', case: 'c-endo-0003', phase: 'tx', checked: R4,
    stem: 'Which plan is most appropriate today?',
    choices: ['Debride the canal to establish drainage, and add a systemic antibiotic',
      'Debride the canal to establish drainage; an antibiotic adds nothing to it',
      'Start an antibiotic, and debride the canal once the fever has resolved',
      'Prescribe an antibiotic and an analgesic, and plan treatment in 3 days'],
    answer: 0,
    ex: 'Fever, malaise and enlarged nodes are signs of systemic involvement, so he needs urgent source control, debriding the canal for drainage, with a systemic antibiotic as an adjunct. Without those signs a drained, localized abscess would get no antibiotic; with them, source control alone is not enough. The tempting wrong answer is starting the antibiotic and waiting, which leaves the source of the infection in place.',
    why: ['Correct. Systemic involvement (fever, malaise, nodes) calls for urgent debridement and drainage plus an adjunctive antibiotic.',
      'No antibiotic is right for a localized abscess once drained; his fever, malaise and nodes are systemic involvement.',
      'The antibiotic is an adjunct to source control, not a reason to delay it; debridement should not wait for the fever to break.',
      'Delaying treatment for 3 days leaves the source in place while the infection is spreading beyond the tooth.'],
    cue: 'Fever, malaise or nodes: treat the source now and add an antibiotic.',
    refs: ['EN-61', 'AB-4', 'EN-59'], cc: 'CC17', cc2: ['CC26'], fk: 'FK7', fk2: ['FK8'], cog: 3, diff: 2,
    concept: 'adjunct-antibiotic-systemic-signs', sec: 'endo-emergency', hy: HY.adjunct },

  { ...BASE, id: 'b-endo-0113', case: 'c-endo-0003', phase: 'tx', checked: R4,
    stem: 'If he is given an antibiotic, which one does the ADA\'s 2019 guideline suggest for him?',
    choices: ['Amoxicillin', 'Cephalexin', 'Penicillin VK', 'Azithromycin'],
    answer: 3,
    ex: 'He reports hives after amoxicillin. The ADA\'s 2019 guideline keeps cephalexin for a penicillin allergy without anaphylaxis, angioedema or hives; with a history of any of those, it suggests azithromycin or clindamycin. Amoxicillin and penicillin VK are both penicillins. The tempting wrong answer is cephalexin, the alternative for a milder allergy history.',
    why: ['Amoxicillin is the first choice without an allergy, but he reports hives after it.',
      'Cephalexin is for a penicillin allergy without anaphylaxis, angioedema or hives; his history is hives.',
      'Penicillin VK is a penicillin, like the amoxicillin that gave him hives.',
      'Correct. With a history of hives, the guideline suggests azithromycin (or clindamycin).'],
    cue: 'Penicillin allergy with hives, angioedema or anaphylaxis: azithromycin or clindamycin; milder history: cephalexin.',
    refs: ['AB-5'], cc: 'CC17', cc2: ['CC26'], fk: 'FK8', cog: 2, diff: 2,
    concept: 'penicillin-allergy-alternatives', sec: 'endo-emergency' },

  { ...BASE, id: 'b-endo-0114', case: 'c-endo-0003', phase: 'tx', checked: R4,
    stem: 'He returns the next day. Which new finding at that visit would most strongly suggest that the infection has spread into the deep fascial spaces?',
    choices: ['Opening down to 15 mm, with difficulty swallowing and breathing', 'A temperature of 39.2 °C (102.6 °F), with chills',
      'A soft, fluctuant swelling over tooth 19, tender to touch', 'Tooth 19 more tender to biting, and now slightly mobile'],
    answer: 0,
    ex: 'The AAE pairs trismus, difficulty breathing and difficulty swallowing with possible spread into poorly vascularized fascial spaces, and manages it with hospitalization, culture and sensitivity, and IV antibiotics. A rising fever with chills is serious and needs urgent review, but on its own it does not point to deep space spread the way those three signs together do; a swelling that has become fluctuant can be incised and drained, and a more tender, slightly mobile tooth is a local sign. The tempting wrong answer is the rising fever, which is alarming but is not one of the signs the AAE pairs with deep spread.',
    why: ['Correct. Trismus with difficulty swallowing and breathing together points to deep fascial space spread, which calls for hospital care.',
      'A rising fever with chills needs urgent review, but on its own it is not among the signs the AAE pairs with deep space spread.',
      'A fluctuant swelling can be incised and drained; it is not one of the signs of deep space spread.',
      'More tenderness and slight mobility are local signs at the tooth; they are not among the signs of deep space spread.'],
    cue: 'Trismus + trouble swallowing + trouble breathing = deep space spread: hospital, cultures, IV antibiotics.',
    refs: ['EN-62', 'AB-4'], cc: 'CC17', fk: 'FK7', cog: 3, diff: 2,
    concept: 'deep-space-spread-signs', sec: 'endo-emergency' },

  // ---------- c-endo-0004: cracked tooth ----------
  { ...BASE, added: "2026-12-21",
    id: "b-endo-0173", checked: { on: '2026-12-22', by: 'verify', round: 3 },
    case: "c-endo-0004",
    phase: "dx",
    stem: "Which finding best localizes the suspected crack in tooth 14?",
    choices: [
      "A heavy contact on the distobuccal cusp",
      "Pain on loading the mesiopalatal cusp",
      "Pain on release when chewing on the left",
      "A large amalgam spanning both marginal ridges"],
    answer: 1,
    ex: "The heavy contact marks the distobuccal cusp, but it does not tell us whether that cusp hurts. Loading the mesiopalatal cusp alone reproduces her chewing pain, making that cusp the first place to look for a crack.",
    why: [
      "The contact mark shows where the opposing tooth meets tooth 14. It does not link that cusp to her pain.",
      "Correct. Loading the mesiopalatal cusp in isolation reproduces her familiar pain and helps localize the suspected crack.",
      "Pain on release is consistent with a crack, but her report alone does not identify a particular cusp.",
      "The large MOD amalgam draws attention to tooth 14, but its extent does not identify a painful cusp."],
    cue: "Look for the cusp that reproduces the familiar pain.",
    refs: ["EN-44", "EN-28", "EN-43"],
    cc: "CC20",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "cracked-tooth-diagnosis",
    sec: "endo-cracks" },

  { ...BASE, id: 'b-endo-0116', checked: { on: '2026-12-22', by: 'verify', round: 3 }, case: 'c-endo-0004', phase: 'dx',
    stem: 'Which added examination would best help show whether tooth 14 has a crack?',
    choices: [
      "Transillumination with magnification",
      "An electric pulp test",
      "A small-field CBCT scan",
      "Percussion from several directions"],
    answer: 0,
    ex: "A crack interrupts transmitted light, and magnification helps distinguish a structural crack from a craze line. A small-field CBCT scan may seem more precise, but the amalgam can produce artifacts that obscure detail. An electric pulp test assesses nerve response and cannot show the fracture.",
    why: [
      "Correct. A crack blocks transmitted light, and magnification helps separate it from a craze line.",
      "An electric pulp test checks the pulp's nerve response; it does not show a crack.",
      "Even with a small field of view, metal artifacts from the amalgam can obscure detail on CBCT.",
      "Percussion tests for tenderness of the tissues around the root. Changing the direction of tapping cannot reveal a fracture line."],
    cue: 'Use light and magnification to look for a crack.',
    refs: ["EN-44", "EN-46", "EN-25", "EN-14"], cc: 'CC20', cc2: ['CC6'], fk: 'FK6', cog: 2, diff: 2,
    concept: 'cracked-tooth-diagnosis', sec: 'endo-cracks' },

  { ...BASE, id: 'b-endo-0117', case: 'c-endo-0004', phase: "dx", checked: { on: '2026-12-22', by: 'verify', round: 3 },
    stem: 'She asks how a worsening crack would show. Which finding at a later visit would most suggest that the crack had split tooth 14?',
    choices: [
      "A cold response that lingers for a minute",
      "New tenderness to vertical percussion",
      "A single 8-mm palatal probing depth",
      "A craze line visible in the buccal enamel"],
    answer: 2,
    ex: "Probing depths were initially 2 to 3 mm throughout. A new 8-mm pocket at just one site suggests that the crack may extend below the gingiva and raises concern for a split tooth. A craze line can resemble a structural crack, but it does not show that the tooth has split.",
    why: [
      "Lingering cold pain points to irreversible pulpitis; it does not show that the tooth has split.",
      "New percussion tenderness can reflect apical inflammation and does not establish a split.",
      "Correct. The change from shallow probing depths to one deep pocket suggests a possible split.",
      "A craze line lies in the enamel and can be mistaken for a structural crack; it does not show a split."],
    cue: 'Isolated deep, narrow probing depth by a crack = suspect a split tooth.',
    refs: ["EN-45", "EN-44", "EN-4", "EN-14"], cc: 'CC20', fk: 'FK6', cog: 2, diff: 2,
    concept: 'split-tooth-and-vrf-prognosis', sec: 'endo-cracks', hy: HY.splitVrf },

  { ...BASE, id: 'b-endo-0118', case: 'c-endo-0004', phase: 'tx', checked: { on: '2026-12-22', by: 'verify', round: 3 },
    stem: "Months later, spontaneous pain develops and tooth 14 undergoes root canal treatment. The crack stops short of the pulp chamber floor. After amalgam removal, the axial walls are sound and the margins are accessible. Which final restoration is most appropriate?",
    choices: [
      "An intracoronal MOD bonded composite restoration",
      "An intracoronal MOD amalgam over a glass ionomer base",
      "A crown after 6 months in a temporary restoration",
      "A cuspal-coverage onlay placed without delay"],
    answer: 3,
    ex: "Tooth 14 has lost both marginal ridges, and clenching adds to the load on the cusps. An onlay can cover the cusps while preserving the sound axial walls. A crown would also protect the cusps, but the proposed delay would leave the tooth under a temporary restoration for six months. Prolonged use of temporary restorations is associated with more failures.",
    why: [
      "Bonding the composite does not provide cuspal coverage in the proposed intracoronal design.",
      "The glass ionomer base does not change the fact that this intracoronal amalgam leaves the cusps uncovered.",
      "Coverage is right, but a temporary left for months is linked with more failures; the definitive restoration goes on as soon as possible.",
      "Correct. With both marginal ridges lost in a root-filled posterior tooth, cuspal coverage is strongly indicated, and it should not wait."],
    cue: 'Root-filled posterior tooth, marginal ridges lost: cover the cusps, and do not wait.',
    refs: ['EN-115', 'EN-114'], cc: 'CC28', fk: 'FK1', cog: 3, diff: 2,
    concept: 'cuspal-coverage-decision', sec: 'endo-restoration' },

  // ---------- c-endo-0005: previously treated tooth 3 with a persistent lesion ----------
  { ...BASE, id: 'b-endo-0119', case: 'c-endo-0005', phase: 'dx', checked: R3,
    stem: 'Which pulpal diagnosis fits tooth 3?',
    choices: ['Pulp necrosis', 'Previously initiated therapy', 'Previously treated', 'Asymptomatic irreversible pulpitis'],
    answer: 2,
    ex: 'A tooth whose canals have already been filled is recorded as previously treated, and such a tooth typically does not respond to cold or EPT. Previously initiated therapy is for partial treatment, such as a pulpotomy or an access, without a root filling. The tempting wrong answer is pulp necrosis, chosen from the absent cold and EPT responses.',
    why: ['No response is expected after root canal treatment; a tooth with filled canals is recorded as previously treated, not necrotic.',
      'Previously initiated therapy is partial treatment (a pulpotomy, pulpectomy or access) without a completed root filling.',
      'Correct. Canals already filled with root filling material = previously treated.',
      'Irreversible pulpitis needs a vital pulp; tooth 3 has a root filling.'],
    cue: 'Filled canals = previously treated; begun but unfinished = previously initiated therapy.',
    refs: ['EN-7', 'EN-35', 'EN-36'], cc: 'CC20', fk: 'FK6', cog: 1, diff: 1,
    concept: 'necrosis-and-treated-categories', sec: 'endo-pulpal-dx' },

  { ...BASE, id: 'b-endo-0120', case: 'c-endo-0005', phase: 'dx', checked: R3,
    stem: 'Which apical diagnosis fits tooth 3?',
    choices: ['Asymptomatic apical periodontitis', 'Symptomatic apical periodontitis', 'Chronic apical abscess', 'Normal apical tissues'],
    answer: 0,
    ex: 'An apical radiolucency of pulpal origin with no tenderness and no symptoms is asymptomatic apical periodontitis. There is no sinus tract, so it is not a chronic apical abscess, and no tenderness, so it is not symptomatic. The tempting wrong answer is chronic apical abscess, chosen for any long-standing lesion; but that diagnosis needs a draining sinus tract.',
    why: ['Correct. A periapical radiolucency with no tenderness and no symptoms = asymptomatic apical periodontitis.',
      'Symptomatic apical periodontitis is tender to biting, percussion or palpation; tooth 3 is not.',
      'A chronic apical abscess drains through a sinus tract; tooth 3 has none.',
      'Normal apical tissues have a uniform PDL space and an intact lamina dura; tooth 3 has a 4 mm radiolucency.'],
    cue: 'Radiolucency, no tenderness, no sinus tract = asymptomatic apical periodontitis.',
    refs: ['EN-10', 'EN-39', 'EN-41', 'EN-8'], cc: 'CC20', cc2: ['CC6'], fk: 'FK6', cog: 2, diff: 1,
    concept: 'asymptomatic-ap-and-condensing-osteitis', sec: 'endo-apical-dx' },

  { ...BASE, id: 'b-endo-0121', case: 'c-endo-0005', phase: 'dx', checked: R3,
    stem: 'Which is the most likely reason the lesion persists at the mesiobuccal root of tooth 3?',
    choices: ['A vertical root fracture of the mesiobuccal root', 'A second mesiobuccal canal left uncleaned and unfilled',
      'Coronal leakage around the crown margins', 'An extra canal in the distobuccal root'],
    answer: 1,
    ex: 'The mesiobuccal root of a maxillary first molar often has a second canal, and the radiograph shows only one canal filled in that root; a missed canal is among the frequent reasons a root canal treatment fails. Normal probing, no sinus tract and a lesion at the apex argue against a vertical root fracture, and the crown margins are intact. The tempting wrong answer is a vertical root fracture, which can also keep a lesion going.',
    why: ['A vertical root fracture may bring a narrow deep pocket, a sinus tract or a halo-shaped lesion; he has none, and a missed canal in this root is the likelier cause.',
      'Correct. The mesiobuccal root often holds a second canal, and only one is filled in it; the missed canal keeps the infection going.',
      'The crown margins are intact, which argues against coronal leakage here.',
      'The second canal to expect is in the mesiobuccal root, not the distobuccal one, and the lesion is at the mesiobuccal root.'],
    cue: 'Maxillary first molar: search the mesiobuccal root for MB2.',
    refs: ['EN-68', 'EN-86', 'EN-95', 'EN-46'], cc: 'CC28', fk: 'FK1', cog: 3, diff: 2,
    concept: 'canal-anatomy-by-tooth', sec: 'endo-access', hy: HY.anatomy },

  { ...BASE, id: 'b-endo-0122', case: 'c-endo-0005', phase: 'plan', checked: R3,
    stem: 'Which treatment is most appropriate for tooth 3?',
    choices: ['Resection of the mesiobuccal root', 'Intentional replantation of the tooth', 'Nonsurgical retreatment',
      'Extraction and an implant in its place'],
    answer: 2,
    ex: 'Persistent disease after root canal treatment does not mean extraction. A missed canal is one of the problems that nonsurgical retreatment can correct, and the ESE does not suggest root resection or intentional replantation as alternatives to retreatment or apical surgery. The tempting wrong answer is extraction and an implant, chosen because the first treatment failed.',
    why: ['The ESE does not suggest root resection as an alternative to retreatment or apical surgery, and a missed canal can be treated without removing the root.',
      'The ESE does not suggest intentional replantation as an alternative to retreatment or apical surgery.',
      'Correct. A missed canal is a cause that nonsurgical retreatment can correct, keeping the tooth.',
      'Persistent disease does not necessitate extraction, and a missed canal is a cause that retreatment can correct.'],
    cue: 'Failed treatment with a correctable cause (a missed canal): retreat before you remove.',
    refs: ['EN-86', 'EN-91', 'EN-113'], cc: 'CC28', fk: 'FK6', cog: 3, diff: 2,
    concept: 'retreatment-or-apical-surgery', sec: 'endo-planning' },

  { ...BASE, id: 'b-endo-0123', case: 'c-endo-0005', phase: 'fu', checked: R3,
    stem: 'He asks what affects whether the lesion will heal after treatment. Which factor is associated with a less favorable outcome?',
    choices: ['His age of 61 at the time of treatment', 'Being male rather than female', 'The intact margins of his crown',
      'A larger lesion before treatment'],
    answer: 3,
    ex: 'A larger periapical lesion before treatment predicts a less favorable outcome, while neither age nor sex has been shown to change it. A good coronal restoration, like his crown with intact margins, is linked with healing, not against it. The tempting wrong answer is his age, which patients often assume works against healing.',
    why: ['Patient age has not been shown to affect the outcome significantly.',
      'Patient sex has not been shown to affect the outcome significantly.',
      'A good coronal restoration is linked with periapical healing; it is a favorable factor.',
      'Correct. A larger preoperative lesion predicts a less favorable outcome.'],
    cue: 'Bigger lesion, worse odds; age and sex do not matter.',
    refs: ['EN-111', 'EN-114'], cc: 'CC28', fk: 'FK6', cog: 2, diff: 2,
    concept: 'prognostic-factors', sec: 'endo-outcomes' },

  // ---------- c-endo-0006: avulsion, and a subluxated neighbor ----------
  { ...BASE, id: 'b-endo-0124', case: 'c-endo-0006', phase: 'tx', checked: R5,
    stem: 'Which is the most appropriate next step for tooth 8?',
    choices: ['Hold it by the crown, rinse it gently with saline, and replant it', 'Scrub the root surface clean with gauze, then replant it',
      'Let the root air-dry on gauze for a clean field, then replant it', 'Fill its root canal outside the mouth first, then replant it'],
    answer: 0,
    ex: 'An avulsed permanent tooth that has been kept in milk, with only about 5 minutes dry, should be replanted now: hold it by the crown, rinse it gently and replant it. Scrubbing or drying the root harms the PDL cells the tooth needs (they are likely nonviable after more than 60 minutes of dry time), and the root canal treatment of a mature tooth follows replantation. The tempting wrong answer is scrubbing the root, chosen to clean it; but the root is only rinsed.',
    why: ['Correct. Hold the tooth by the crown, rinse it gently and replant it as soon as possible.',
      'Scrubbing the root strips the PDL cells; the root is rinsed, never scrubbed.',
      'Drying the root kills PDL cells; it is the dry time that counts, so the tooth stays moist until it is replanted.',
      'For a tooth stored in milk with a short dry time, replantation comes first and root canal treatment follows later.'],
    cue: 'Avulsed permanent tooth: hold the crown, rinse, replant now; 60 minutes dry is the line.',
    refs: ['EN-119', 'EN-83'], cc: 'CC17', fk: 'FK6', cog: 2, diff: 1,
    concept: 'avulsion-first-aid-and-dry-time', sec: 'endo-emergency', hy: HY.avulsion },

  { ...BASE, id: 'b-endo-0125', case: 'c-endo-0006', phase: 'tx', checked: R5,
    stem: 'Tooth 8 is replanted. How should it be stabilized?',
    choices: ['A passive, flexible splint for about 2 weeks', 'A rigid splint for about 4 weeks', 'A rigid splint for about 2 weeks',
      'A passive, flexible splint for about 4 weeks'],
    answer: 0,
    ex: 'The IADT recommends a passive, flexible splint for 2 weeks after an avulsed tooth is replanted. A more rigid splint, for about 4 weeks, is kept for an avulsion with an alveolar or jaw fracture, which he does not have. The tempting wrong answer is a rigid splint for 4 weeks, chosen on the idea that firmer and longer is safer.',
    why: ['Correct. A passive, flexible splint for 2 weeks after replantation of an avulsed tooth.',
      'A more rigid splint, for about 4 weeks, is for an avulsion with an alveolar or jaw fracture; he has none.',
      'The splint for an avulsion without a fracture is flexible, not rigid.',
      'Two weeks, not four, is the splinting time for an avulsion without a fracture.'],
    cue: 'Avulsion: flexible splint, 2 weeks (rigid, about 4 weeks, only with a bone fracture).',
    refs: ['EN-120'], cc: 'CC17', fk: 'FK6', cog: 2, diff: 2,
    concept: 'avulsion-splint-and-rct-timing', sec: 'endo-emergency' },

  { ...BASE, id: 'b-endo-0126', case: 'c-endo-0006', phase: 'tx', checked: R5,
    stem: 'When should root canal treatment of tooth 8 begin?',
    choices: ['Only if follow-up shows necrosis, since the pulp may revascularize', 'Within 2 weeks after replantation',
      'Not until a periapical radiolucency appears', 'About 3 months after replantation'],
    answer: 1,
    ex: 'For a replanted permanent tooth with a closed apex, the IADT recommends starting root canal treatment within 2 weeks of replantation. Waiting for revascularization is the plan for an open apex, which tooth 8 does not have, and waiting for a radiolucency is not the IADT\'s plan for a mature tooth. The tempting wrong answer is waiting for necrosis, which is right only for an immature tooth.',
    why: ['Waiting for signs of necrosis is the plan for an open apex, where revascularization may occur; tooth 8 has a closed apex.',
      'Correct. Closed apex, replanted: start root canal treatment within 2 weeks.',
      'The IADT does not wait for a radiolucency in a replanted mature tooth; treatment starts within 2 weeks.',
      'Three months is well past the window; for a replanted tooth with a closed apex, the IADT starts root canal treatment within 2 weeks.'],
    cue: 'Replanted, closed apex: root canal treatment within 2 weeks; open apex: wait and watch for revascularization.',
    refs: ['EN-83', 'EN-84', 'EN-117'], cc: 'CC17', fk: 'FK7', cog: 3, diff: 2,
    concept: 'avulsion-splint-and-rct-timing', sec: 'endo-emergency' },

  { ...BASE, id: 'b-endo-0127', case: 'c-endo-0006', phase: 'dx', checked: R5,
    stem: 'At the 2-week visit, tooth 9 is no longer tender but gives no response to cold or EPT; neither the exam nor the periapical radiograph shows anything else new. What does this result most likely mean?',
    choices: ['A temporary loss of response; retest at each follow-up', 'Pulp necrosis; begin root canal treatment of tooth 9',
      'Irreversible pulpitis from the injury; begin treatment', 'A normal pulp; no further testing is needed'],
    answer: 0,
    ex: 'A temporary loss of response to pulp testing is common after trauma, especially luxation injuries, so with nothing else new on the exam or the radiograph, the response tooth 9 has lost since the first visit is not conclusive for necrosis. The IADT advises testing at the first visit and again at each follow-up to watch for change. The tempting wrong answer is pulp necrosis, chosen because no response usually means necrosis in a tooth that has not been injured.',
    why: ['Correct. Loss of response is common and often temporary after trauma; retest at each follow-up.',
      'A loss of response after trauma does not establish necrosis, and tooth 9 shows nothing else new; more findings are needed before treatment.',
      'Irreversible pulpitis is a vital pulp that still responds to testing; tooth 9 has stopped responding since the injury.',
      'A tooth that does not respond cannot be called normal; it needs testing again at each follow-up.'],
    cue: 'After trauma, no response is not necrosis: retest at every follow-up.',
    refs: ['EN-82', 'EN-26'], cc: 'CC20', cc2: ['CC6'], fk: 'FK1', cog: 3, diff: 2,
    concept: 'false-negative-sensibility', sec: 'endo-tests', hy: HY.falseNeg },

  { ...BASE, id: 'b-endo-0128', case: 'c-endo-0006', phase: 'fu', checked: R5,
    stem: 'At the 3-month visit, which set of findings at tooth 9 would most support a diagnosis of pulp necrosis?',
    choices: ['No response to cold or EPT, and a canal narrowing on the radiograph', 'Tenderness to percussion, with no discoloration and a normal PDL space',
      'Gray discoloration and a new apical radiolucency', 'A brief response to cold that fades, and a normal PDL space'],
    answer: 2,
    ex: 'Necrosis after trauma is diagnosed from signs that add up, commonly two or more: discoloration, a sinus tract or swelling, tenderness, and on the radiograph a widened PDL space or an apical radiolucency. A lack of response is not one of them on its own, since a recently injured or calcifying tooth can stop responding while its pulp stays vital, and a brief response that fades is a normal response. The tempting wrong answer is the lack of response with a narrowing canal, which can come with a pulp that is still vital.',
    why: ['A calcifying canal can fail to respond while the pulp stays vital, so this pair does not establish necrosis.',
      'Tenderness is one sign, but with no discoloration and a normal PDL space it stands alone; necrosis is commonly diagnosed from two or more signs.',
      'Correct. Discoloration and a new apical radiolucency are two signs of necrosis after trauma.',
      'A brief response that fades is a normal response, and a normal PDL space shows no apical change; both argue against necrosis.'],
    cue: 'Trauma necrosis takes two or more signs: color, sinus tract, swelling, tenderness, a radiolucency.',
    refs: ['EN-118', 'EN-82', 'EN-26'], cc: 'CC20', fk: 'FK6', cog: 3, diff: 2,
    concept: 'trauma-necrosis-signs', sec: 'endo-emergency' },

  // ---------- c-endo-0007: trigeminal neuralgia mimicking toothache ----------
  { ...BASE, id: 'b-endo-0129', checked: { on: '2026-12-22', by: 'verify', round: 2 }, case: 'c-endo-0007', phase: 'dx',
    stem: 'Which is the most likely cause of her pain?',
    choices: ['Trigeminal neuralgia', 'Burning mouth syndrome', 'Cracked tooth', 'Symptomatic irreversible pulpitis'],
    answer: 0,
    ex: "Brief, one-sided jolts triggered by brushing or lightly touching the lip point to trigeminal neuralgia. Pain felt in the teeth can suggest symptomatic irreversible pulpitis, which often causes lingering pain after cold stimulation. Her brief, symmetric cold responses and the ability to provoke a seconds-long attack by touching her lip together favor neuralgia.",
    why: [
      "Correct. Sudden one-sided stabbing pain lasting seconds, set off by a light touch, with normal teeth = trigeminal neuralgia.",
      "Burning mouth syndrome is a burning of the tongue or other oral mucosa that goes on for months, not seconds-long attacks set off by touch.",
      "A cracked tooth can hurt on biting or release; her pain comes from light touch and brushing, and no tooth is tender.",
      "Symptomatic irreversible pulpitis often causes lingering thermal pain. Her brief, symmetric cold responses and attacks provoked by touching the lip make a pulpal cause less likely."],
    cue: 'Seconds-long stabbing pain set off by a light touch, with normal teeth = think trigeminal neuralgia.',
    refs: ['EN-49', 'EN-50', 'EN-43', 'EN-4'], cc: 'CC20', fk: 'FK1', cog: 3, diff: 2,
    concept: 'trigeminal-neuralgia-mimic', sec: 'endo-nonodontogenic', hy: HY.tn },

  { ...BASE, added: "2026-12-21",
    id: "b-endo-0174", checked: { on: '2026-12-22', by: 'verify', round: 2 },
    case: "c-endo-0007",
    phase: "dx",
    stem: "At the restoration visit, brushing was painless while her upper right teeth and lip were numb. Which effect of local anesthesia best explains the relief?",
    choices: [
      "Blocking input from a restored tooth",
      "Blocking input from a painful lip lesion",
      "Blocking input from a lip trigger zone",
      "Blocking input from an adjacent diseased tooth"],
    answer: 2,
    ex: "Relief during dental anesthesia might implicate a restored tooth, but the teeth test normally and even a light touch on the lip can provoke an attack. Numbing that trigger zone can temporarily prevent brushing from setting off pain felt in the teeth.",
    why: [
      "Both the lip and the teeth were numb, so relief cannot single out a restored tooth. The teeth also test normally.",
      "Light touch on the lip provokes brief jolts in the teeth. This identifies a trigger without establishing a lesion at that spot.",
      "Correct. Blocking sensory input from the spot where light touch provokes attacks can temporarily prevent them.",
      "Another tooth can refer pain, but the relief does not single one out and the upper right teeth test normally."],
    cue: "Temporary relief can occur with more than one source of pain.",
    refs: ["EN-49", "EN-48"],
    cc: "CC20",
    fk: "FK6",
    cog: 3,
    diff: 2,
    concept: "trigeminal-neuralgia-mimic",
    sec: "endo-nonodontogenic",
    hy: "Anesthetic relief does not prove a dental cause." },

  { ...BASE, added: "2026-12-21",
    id: "b-endo-0175", checked: { on: '2026-12-22', by: 'verify', round: 2 },
    case: "c-endo-0007",
    phase: "plan",
    stem: "She now points to tooth 4 and asks for a root canal. Which plan is most appropriate?",
    choices: [
      "Treat tooth 4 and reassess the attacks afterward",
      "Defer treatment and monitor tooth 4 at recall",
      "Treat tooth 4 while investigating other pain sources",
      "Defer treatment and investigate other pain sources"],
    answer: 3,
    ex: "She can point to a tooth, but her examination gives no evidence that tooth 4 is causing the attacks. Trying a root canal first risks treating a healthy tooth because pain can be felt away from its source. The recurring attacks triggered by light touch warrant further evaluation now.",
    why: [
      "Using a root canal as a diagnostic trial risks unnecessary treatment when no finding implicates tooth 4.",
      "Waiting for recall leaves four months of recurring pain unexplored despite a reproducible trigger at the lip.",
      "Looking for another source is appropriate, but the normal findings give no basis for treating tooth 4 in parallel.",
      "Correct. The reported location alone cannot justify a root canal, and the lip trigger warrants a broader evaluation."],
    cue: "Check that the findings support the tooth she names before treating it.",
    refs: ["EN-49", "EN-48"],
    cc: "CC20",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "trigeminal-neuralgia-mimic",
    sec: "endo-nonodontogenic",
    hy: "Anesthetic relief does not prove a dental cause." },

  // ---------- c-endo-0008: symptomatic irreversible pulpitis and vital pulp therapy ----------
  { ...BASE, id: 'b-endo-0132', case: 'c-endo-0008', phase: 'dx', checked: { on: '2026-12-22', by: 'verify', round: 2 },
    stem: 'Which pair of diagnoses fits tooth 19?',
    choices: ['Symptomatic irreversible pulpitis; symptomatic apical periodontitis', 'Symptomatic irreversible pulpitis; normal apical tissues',
      'Asymptomatic irreversible pulpitis; normal apical tissues', 'Reversible pulpitis; symptomatic apical periodontitis'],
    answer: 1,
    ex: 'Spontaneous throbbing and lingering cold pain in a tooth that still responds are symptomatic irreversible pulpitis. The apical diagnosis is separate: no tenderness to percussion or palpation and a normal PDL space and lamina dura are normal apical tissues. The tempting wrong answer adds symptomatic apical periodontitis, chosen because the tooth hurts; but that needs tenderness to biting, percussion or palpation.',
    why: ['Symptomatic apical periodontitis needs tenderness to biting, percussion or palpation; tooth 19 is not tender.',
      'Correct. Spontaneous and lingering cold pain = symptomatic irreversible pulpitis; no tenderness and a normal PDL = normal apical tissues.',
      'Asymptomatic irreversible pulpitis has no symptoms; her tooth throbs on its own and her cold pain lingers.',
      'Reversible pulpitis has no spontaneous pain, and the apex is not tender; both halves are wrong.'],
    cue: 'Name both: the pulp from cold and the history, the apex from percussion and the radiograph.',
    refs: ["EN-4", "EN-32", "EN-3", "EN-8", "EN-15", "EN-5", "EN-9", "EN-14"], cc: 'CC20', fk: 'FK6', cog: 2, diff: 1,
    concept: 'symptomatic-irreversible-pulpitis-dx', sec: 'endo-pulpal-dx', hy: HY.sip },

  { ...BASE, id: 'b-endo-0133', case: 'c-endo-0008', phase: 'tx', checked: { on: '2026-12-22', by: 'verify', round: 2 },
    stem: 'She wants to keep tooth 19 vital if that is a sound option. Which treatment is consistent with both the AAE\'s 2021 vital pulp therapy statement and the ESE\'s 2023 S3 guideline?',
    choices: ['Indirect pulp capping, leaving the deepest caries over the pulp', 'Direct pulp capping', 'A revitalization (regenerative) procedure', 'A full pulpotomy'],
    answer: 3,
    ex: "For a permanent tooth with spontaneous pain from pulpitis, the ESE suggests that full pulpotomy or root canal treatment could be effective. Of those two options, only full pulpotomy aims to keep the radicular pulp vital. The AAE includes complete pulpotomy among the conservative treatments that may be considered for irreversible pulpitis. Direct pulp capping may seem appealing for a vital tooth, but the ESE suggests it for cases without spontaneous pain.",
    why: [
      "Leaving dentin over the pulp can avoid exposure, but the ESE does not list indirect capping among its options for pulpitis with spontaneous pain.",
      "The ESE suggests direct pulp capping only for pulpitis with no pain or non-spontaneous pain; with her spontaneous pain it is not consistent with both.",
      "Revitalization is for an immature tooth whose pulp has died; tooth 19 has a vital pulp and mature roots, and the ESE does not suggest it for mature teeth.",
      "Correct. The ESE suggests a full pulpotomy (or root canal treatment) could be effective with spontaneous pain, and the AAE says conservative treatment, complete pulpotomy included, could be considered."],
    cue: "With spontaneous pain, consider a full pulpotomy to preserve vital radicular pulp if the tissue is suitable.",
    refs: ['EN-100', 'EN-58', 'EN-55', 'EN-53', 'EN-102'], cc: 'CC20', cc2: ['CC28'], fk: 'FK6', cog: 3, diff: 2,
    concept: 'vpt-choice-by-symptoms', sec: 'endo-planning', hy: HY.vptChoice },
  { ...BASE, added: "2026-12-21",
    id: "b-endo-0176", checked: { on: '2026-12-22', by: 'verify', round: 2 },
    case: "c-endo-0008",
    phase: "tx",
    stem: "After six minutes of sodium hypochlorite application to the cut pulp of tooth 19, brisk bleeding has slowed to slight oozing. What is the best next step?",
    choices: [
      "Continue the soak and reassess bleeding",
      "Cover the pulp now that the flow has slowed",
      "Begin pulpectomy because five minutes have passed",
      "Cover the pulp at ten minutes if flow remains slight"],
    answer: 0,
    ex: "Slight oozing means the dentist still needs to control bleeding before covering the pulp. The AAE describes a typical sodium hypochlorite soak of five to ten minutes, with some variation. At six minutes, the flow is decreasing, so continuing the soak and checking again is reasonable. Starting a pulpectomy simply because five minutes have passed treats a common recommendation as a deadline.",
    why: [
      "Correct. The flow is decreasing within the usual soaking period, so continue the application and check whether bleeding stops.",
      "A slower flow can look reassuring, but even slight oozing means hemostasis has yet to be achieved.",
      "Five minutes is a common target. Consider pulpectomy if bleeding proves uncontrollable, which the elapsed time alone cannot establish.",
      "Ten minutes is the upper end of a typical soaking interval. Residual bleeding still precludes covering the pulp."],
    cue: "Check whether the bleeding has stopped, even when the usual soaking time has elapsed.",
    refs: ["EN-101", "EN-56"],
    cc: "CC28",
    fk: "FK6",
    cog: 3,
    diff: 2,
    concept: "pulpotomy-hemostasis",
    sec: "endo-planning" },

  { ...BASE, added: "2026-12-21",
    id: "b-endo-0177", checked: { on: '2026-12-22', by: 'verify', round: 2 },
    case: "c-endo-0008",
    phase: "tx",
    stem: "The operative note for tooth 19 lists MTA as the material placed over the pulp. Which material class should the dentist enter in the treatment record?",
    choices: [
      "Calcium hydroxide cement",
      "Calcium silicate cement",
      "Glass ionomer cement",
      "Resin cement"],
    answer: 1,
    ex: "The AAE classifies MTA as a tricalcium silicate, so the record should list a calcium silicate cement. Calcium hydroxide cement shares the word calcium, but the silicate in MTA identifies its class.",
    why: [
      "Choosing by calcium alone overlooks the distinction between a hydroxide cement and the tricalcium silicate listed for MTA.",
      "Correct. MTA belongs to the tricalcium silicate family of cements.",
      "The general term cement could suggest glass ionomer, but the AAE specifically classifies MTA as a tricalcium silicate.",
      "Choosing a resin cement confuses the material families. The AAE identifies the MTA in the note as a tricalcium silicate."],
    cue: "File MTA under calcium silicates.",
    refs: ["EN-57"],
    cc: "CC28",
    fk: "FK6",
    cog: 1,
    diff: 1,
    concept: "vpt-terms-and-material",
    sec: "endo-planning" },

  { ...BASE, id: 'b-endo-0136', case: 'c-endo-0008', phase: 'tx', checked: { on: '2026-12-22', by: 'verify', round: 2 },
    stem: "Fourteen months after vital pulp treatment, the dentist completes root canal treatment through the MOD composite on tooth 19. Which plan for its final restoration is most appropriate?",
    choices: ['A temporary restoration for 6 months to confirm healing first', 'A post to reinforce the tooth, then a crown once it has healed',
      'A cuspal-coverage restoration placed as soon as practical', 'A bonded composite sealing the access, cusps uncovered'],
    answer: 2,
    ex: 'A good coronal restoration predicts both healing and tooth survival, and the definitive restoration should go on as soon as possible, since temporary restorations are linked with more failures. With both marginal ridges lost to the MOD cavity in a root-filled molar, that restoration should cover the cusps. The tempting wrong answer is a temporary for 6 months, chosen to watch for healing first; but a temporary left in place is a leakage risk.',
    why: ['A temporary left for months is linked with more failures; the definitive restoration goes on as soon as possible.',
      'A post does not reinforce a root-filled tooth; it retains a core, and waiting delays the coronal seal.',
      'Correct. Restore as soon as possible, with cuspal coverage for a root-filled molar that has lost both marginal ridges.',
      'Sealing the access in the composite leaves the cusps uncovered; a root-filled molar that has lost both marginal ridges needs coverage.'],
    cue: 'Seal it soon and cover the cusps: delay and missing cuspal coverage both cost root-filled teeth.',
    refs: ['EN-114', 'EN-115', 'EN-116'], cc: 'CC28', fk: 'FK1', cog: 3, diff: 2,
    concept: 'coronal-seal-and-timing', sec: 'endo-restoration', hy: HY.coronal },

  // ---------- standalone items ----------
  // endo-biology
  { ...BASE, id: 'b-endo-0137', phase: 'dx', checked: R1x2,
    stem: 'A patient with apical periodontitis of tooth 30 asks what root canal treatment is meant to do. Which answer is accurate?',
    choices: ['Reduce the bacteria in the canal system and prevent reinfection', 'Restore the blood supply to the necrotic pulp',
      'Remove the inflamed bone around the root tip', 'Seal the tooth so that antibiotics can reach the canal'],
    answer: 0,
    ex: 'Apical periodontitis usually follows infection of the pulp, with necrosis and bacteria colonizing the root canal system; root canal treatment aims to lower that bacterial load and keep the canals from being reinfected. The necrotic pulp has no blood supply to restore, and antibiotics cannot reach it, which is why the canal itself is disinfected. The tempting wrong answer is restoring the blood supply, which mixes up root canal treatment with revitalization of immature teeth.',
    why: ['Correct. Root canal treatment aims to reduce the bacteria in the canal system and prevent reinfection.',
      'Root canal treatment removes the necrotic pulp rather than restoring its blood supply.',
      'The bone heals once the infection in the canal is controlled; root canal treatment works inside the canal, not on the bone.',
      'Sealing the tooth does not bring antibiotics into a canal with no blood supply; the canal itself is cleaned and disinfected.'],
    cue: 'Root canal treatment = cut the bacterial load and keep it from coming back.',
    refs: ['EN-94', 'EN-20'], cc: 'CC18', cc2: ['CC20'], fk: 'FK7', cog: 2, diff: 1,
    concept: 'canal-infection-and-source-control', sec: 'endo-biology', hy: HY.infection },

  { ...BASE, id: 'b-endo-0138', phase: 'dx', checked: R2,
    stem: 'A tooth responds normally to cold and to the electric pulp test. What does that response directly show?',
    choices: ['The pulp has an intact blood supply', 'The pulp is free of inflammation', 'Nerve fibers in the pulp can conduct a stimulus',
      'The apical tissues are healthy'],
    answer: 2,
    ex: 'Cold and electric tests stimulate the pulp\'s sensory nerves and infer its status from the response, which is why they are called sensibility tests; they do not show blood flow, which is what vitality means, and the link between a nerve response and the pulp\'s histology is weak. Vitality tests, such as laser Doppler flowmetry and pulse oximetry, aim to measure blood flow but have practical limits. The tempting wrong answer is an intact blood supply, the vitality the tests are often wrongly said to show.',
    why: ['A blood supply is what vitality tests try to measure; cold and EPT do not show it.',
      'A nerve response does not show the pulp\'s histologic state; an inflamed pulp can still respond normally.',
      'Correct. Cold and EPT are sensibility tests: they show that pulp nerve fibers respond, not that blood flows.',
      'Cold and EPT test the pulp, not the apical tissues; percussion and palpation test the apex.'],
    cue: 'Sensibility = nerves answer; vitality = blood flows. Cold and EPT test the nerves.',
    refs: ['EN-18', 'EN-19', 'EN-24', 'EN-27'], cc: 'CC20', fk: 'FK1', cog: 1, diff: 1,
    concept: 'sensibility-versus-vitality', sec: 'endo-biology' },

  { ...BASE, id: 'b-endo-0139', phase: 'dx', checked: R1x1,
    pbox: { patient: 'Male, 35 years old', cc: '"My dentist said something showed up on an X-ray of my front tooth." (1 week)',
      hx: ['No medical conditions; takes no medications', 'Fell from a bicycle 4 years ago and hit tooth 9', 'No known drug allergies',
        'Software developer; does not smoke'],
      findings: ['Tooth 9: no symptoms; normal color; brief response to cold, like tooth 8',
        'Periapical radiograph: an oval, ballooning radiolucency in the middle third of the root, continuous with the canal',
        'Second periapical radiograph at a different horizontal angle: the defect stays centered on the canal'] },
    stem: 'Which type of resorption is most likely?',
    choices: ['Internal resorption', 'External cervical resorption', 'External inflammatory resorption', 'External surface resorption'],
    answer: 0,
    ex: 'An oval, ballooning widening of the canal that stays centered on the canal when the radiograph angle changes is internal resorption; an external defect sits on the root surface and shifts with the angle. Internal inflammatory resorption begins on the canal wall once its protective predentin layer is lost. The tempting wrong answer is external inflammatory resorption, which follows the same kind of injury but starts on the root surface.',
    why: ['Correct. A ballooning of the canal that stays with the canal on an angled radiograph = internal resorption.',
      'External cervical resorption begins on the root surface near the neck of the tooth; this defect is mid-root and stays with the canal.',
      'External inflammatory resorption starts on the root surface and is sustained by an infected necrotic pulp; this pulp responds, and the defect stays with the canal.',
      'External surface resorption is on the root surface; this defect stays centered on the canal when the angle changes.'],
    cue: 'Shift the angle: stays with the canal = internal; moves off it = external.',
    refs: ['EN-81', 'EN-80', 'EN-79'], cc: 'CC20', cc2: ['CC6'], fk: 'FK1', cog: 2, diff: 2,
    concept: 'resorption-internal-external', sec: 'endo-biology' },

  // endo-tests
  { ...BASE, id: 'b-endo-0140', phase: 'dx', checked: R3, fmt: 'except',
    stem: 'Each of the following is a correct reading of a pulp test result EXCEPT one. Which is the EXCEPTION?',
    choices: ['A cold response that lingers points to symptomatic irreversible pulpitis', 'No response to cold is the usual finding with pulp necrosis',
      'An electric pulp test may give no response in a vital tooth after recent trauma', 'The electric pulp test reading generally reflects how inflamed the pulp is'],
    answer: 3,
    ex: 'The length of the cold response sorts the pulpal diagnoses: lingering for symptomatic irreversible pulpitis, and usually none for necrosis. An electric pulp test response shows only that nerve fibers in the pulp respond; it cannot show whether the pulp is healthy or inflamed, let alone how inflamed, and a recently injured tooth can fail to respond while its pulp is vital. The tempting wrong answer is the trauma statement, which sounds like a test failure but is a known false negative.',
    why: ['A lingering cold response is a descriptor of symptomatic irreversible pulpitis.',
      'Necrosis usually gives no response to cold.',
      'A recently injured tooth can fail to respond to pulp testing while its pulp is still vital.',
      'Correct. An EPT response shows only that pulp nerve fibers respond; the reading does not reflect how inflamed the pulp is.'],
    cue: 'Cold length sorts the pulp; EPT only says the nerves answer.',
    refs: ['EN-13', 'EN-25', 'EN-34', 'EN-26'], cc: 'CC20', cc2: ['CC6'], fk: 'FK1', cog: 2, diff: 2,
    concept: 'cold-and-ept-interpretation', sec: 'endo-tests', hy: HY.coldEpt },

  { ...BASE, id: 'b-endo-0141', phase: 'dx', checked: R2,
    stem: 'A patient reports cold pain in a lower molar. In what order should the cold test be done?',
    choices: ['The suspected tooth first, then the adjacent teeth to confirm', 'Adjacent and contralateral teeth first, then the suspected tooth',
      'The suspected tooth only, to spare the patient discomfort', 'Teeth in the opposing arch first, then the suspected tooth'],
    answer: 1,
    ex: 'Adjacent and contralateral teeth are tested first so the patient knows what a normal cold response feels like, and the suspected tooth is then compared with them; percussion and palpation testing also start with normal teeth. Pulp tests have limited accuracy, so a result is read against these controls and the rest of the exam. The tempting wrong answer is starting with the suspected tooth, which leaves the patient with nothing to compare it to.',
    why: ['Testing the suspected tooth first leaves the patient no normal response to judge it by.',
      'Correct. Adjacent and contralateral teeth first, so the patient knows a normal response, then the suspected tooth.',
      'A result read without control teeth has no baseline; the normal teeth are tested too, and first.',
      'Opposing teeth are not the baseline; the adjacent and contralateral teeth are.'],
    cue: 'Test the normal teeth first: adjacent and contralateral set the baseline.',
    refs: ['EN-23', 'EN-17'], cc: 'CC20', cc2: ['CC6'], fk: 'FK1', cog: 1, diff: 1,
    concept: 'test-sequence-and-controls', sec: 'endo-tests' },

  { ...BASE, id: 'b-endo-0142', phase: 'dx', checked: R3,
    stem: 'A patient is suspected of having apical periodontitis of a lower molar. Which imaging approach follows the ESE\'s 2023 S3 guideline?',
    choices: ['Periapical radiography; CBCT only if the diagnosis stays in doubt', 'A small-field CBCT as the first image',
      'A panoramic radiograph first; a periapical only if it shows a lesion', 'Periapical radiography plus a small-field CBCT of the molar'],
    answer: 0,
    ex: 'The ESE strongly recommends periapical radiography as the routine image for suspected apical periodontitis; CBCT may be considered as an extra step when the diagnosis is still in doubt, not as a routine first image or a routine addition. Radiopaque material in or around the canal also reduces CBCT\'s accuracy. The tempting wrong answer is CBCT as the first image, chosen because a three-dimensional image sounds better.',
    why: ['Correct. Periapical radiography is the routine image; CBCT is an addition when the diagnosis stays in doubt.',
      'CBCT is not the routine first image; it is considered when periapical radiography leaves the diagnosis in doubt.',
      'A panoramic radiograph is not the routine image for suspected apical periodontitis; the ESE strongly recommends periapical radiography.',
      'CBCT is not added routinely, even for a molar; it is considered only when the diagnosis is still in doubt.'],
    cue: 'Periapical first; CBCT only when still in doubt.',
    refs: ['EN-97', 'EN-29', 'EN-27'], cc: 'CC20', cc2: ['CC6'], fk: 'FK1', cog: 2, diff: 1,
    concept: 'apical-tests-and-imaging', sec: 'endo-tests' },

  { ...BASE, id: 'b-endo-0143', phase: 'dx', checked: R3,
    pbox: { patient: 'Male, 72 years old', cc: '"Just here for my cleaning." (recall visit)',
      hx: ['Hypertension; amlodipine 5 mg daily', 'No known drug allergies', 'Retired mail carrier; former smoker'],
      findings: ['Tooth 24: no response to cold or EPT; teeth 23 and 25 respond briefly',
        'Tooth 24: not tender to percussion or palpation; normal color; no sinus tract; no caries or restorations',
        'Periapical radiograph: the canal of tooth 24 is narrowed and barely visible; intact lamina dura and normal PDL space'] },
    stem: 'What is the most appropriate management of tooth 24?',
    choices: ['Root canal treatment for pulp necrosis', 'A small-field CBCT now to look for apical periodontitis',
      'No endodontic treatment now; review it at recalls', 'Root canal treatment now, before the canal calcifies further'],
    answer: 2,
    ex: 'A calcified canal can keep a tooth from responding to both cold and EPT while its pulp is still vital, so negative sensibility tests alone, without symptoms or radiographic signs, do not establish necrosis. With no symptoms, no caries or restoration, and normal apical tissues on the radiograph, there is nothing to treat; the tooth is reviewed at recalls. The tempting wrong answer is root canal treatment for necrosis, chosen from the test result alone.',
    why: ['Negative cold and EPT results in a calcified tooth do not establish necrosis, and nothing else here points to it.',
      'With no symptoms and normal apical tissues on the periapical radiograph, nothing calls for CBCT; it is kept for when the diagnosis is in doubt.',
      'Correct. With no other sign of disease, a calcified tooth that does not respond is reviewed, not treated.',
      'A calcifying canal with no sign of disease is not a reason to treat; its lack of response does not show necrosis.'],
    cue: 'Calcified and silent, with normal apical tissues: negative tests alone are not necrosis.',
    refs: ['EN-26', 'EN-17', 'EN-8', 'EN-97'], cc: 'CC20', cc2: ['CC6'], fk: 'FK1', cog: 2, diff: 2,
    concept: 'false-negative-sensibility', sec: 'endo-tests', hy: HY.falseNeg },

  // endo-pulpal-dx
  { ...BASE, id: 'b-endo-0144', phase: 'dx', checked: R1x1,
    pbox: { patient: 'Male, 41 years old', cc: '"My upper tooth aches by itself, and cold makes it worse." (4 days)',
      hx: ['Gastroesophageal reflux; omeprazole 20 mg daily', 'Distal caries on tooth 14 found a year ago; not treated', 'No known drug allergies',
        'Bus driver; smokes 5 cigarettes a day'],
      findings: ['Tooth 14: cold produces pain that lasts about 10 seconds after the stimulus is removed; adjacent and contralateral teeth: brief response that fades',
        'Tooth 14: not tender to percussion or palpation',
        'Radiographs: deep distal caries on tooth 14 near the pulp; normal apical PDL space'] },
    stem: 'Which pulpal diagnosis fits tooth 14?',
    choices: ['Normal pulp', 'Reversible pulpitis', 'Symptomatic irreversible pulpitis', 'Asymptomatic irreversible pulpitis'],
    answer: 2,
    ex: 'Spontaneous aching plus cold pain that outlasts the stimulus, in a tooth that still responds, is symptomatic irreversible pulpitis. Lingering pain is often 30 seconds or more, but the AAE does not set a fixed cutoff: its own examples with 8 and 12 seconds of lingering were diagnosed this way, and the spontaneous pain settles it. The tempting wrong answer is reversible pulpitis, chosen because 10 seconds sounds short.',
    why: ['A normal pulp gives a brief response to cold and no spontaneous pain; tooth 14 aches on its own.',
      'Reversible pulpitis has no spontaneous pain, and its cold discomfort stops quickly; tooth 14 aches on its own, and its cold pain outlasts the stimulus.',
      'Correct. Spontaneous pain and cold pain that lingers after the stimulus, in a responsive tooth = symptomatic irreversible pulpitis.',
      'Asymptomatic irreversible pulpitis has no symptoms; tooth 14 aches on its own.'],
    cue: 'Spontaneous pain decides it: lingering need not reach 30 seconds.',
    refs: ['EN-4', 'EN-32', 'EN-13', 'EN-3'], cc: 'CC20', fk: 'FK6', cog: 2, diff: 2,
    concept: 'symptomatic-irreversible-pulpitis-dx', sec: 'endo-pulpal-dx', hy: HY.sip },

  { ...BASE, id: 'b-endo-0145', phase: 'dx', checked: R1x1,
    pbox: { patient: 'Female, 30 years old', cc: '"I just want a cleaning; nothing hurts." (recall visit)',
      hx: ['No medical conditions; daily multivitamin', 'Last dental visit 4 years ago', 'No known drug allergies', 'Nurse; does not smoke'],
      findings: ['Tooth 3: brief response to cold that fades, like the adjacent and contralateral teeth; not tender to percussion or palpation',
        'Bitewing and periapical radiographs: occlusal caries on tooth 3 extending to the pulp; normal apical PDL space and lamina dura'] },
    stem: 'Which AAE pulpal diagnosis fits tooth 3?',
    choices: ['Normal pulp', 'Reversible pulpitis', 'Asymptomatic irreversible pulpitis', 'Symptomatic irreversible pulpitis'],
    answer: 2,
    ex: 'Asymptomatic irreversible pulpitis is a vital, inflamed pulp that cannot heal, with no symptoms and usually a normal cold response; the clue is objective, here caries that reaches the pulp. Normal tests do not make the pulp normal, and with no symptoms it is not symptomatic. The tempting wrong answer is normal pulp, chosen because every test is normal.',
    why: ['The tests are normal, but caries reaching the pulp makes an inflamed pulp that cannot heal likely; a normal pulp is not the best fit.',
      'Reversible pulpitis causes brief discomfort to cold or sweet; she has no symptoms, and her caries already reaches the pulp.',
      'Correct. No symptoms and a normal cold response, with caries reaching the pulp = asymptomatic irreversible pulpitis.',
      'Symptomatic irreversible pulpitis has lingering or spontaneous pain; she has no symptoms.'],
    cue: 'No symptoms, normal tests, but caries into the pulp = asymptomatic irreversible pulpitis.',
    refs: ['EN-5', 'EN-33', 'EN-31', 'EN-30'], cc: 'CC20', fk: 'FK6', cog: 2, diff: 2,
    concept: 'reversible-versus-asymptomatic-irreversible', sec: 'endo-pulpal-dx' },

  { ...BASE, id: 'b-endo-0146', phase: 'dx', checked: R2,
    stem: 'A tooth had its pulp removed at an emergency visit 3 months ago, and its canals were never filled. It now has a periapical radiolucency and a sinus tract that drains now and then, with little discomfort. Which pair of AAE diagnoses fits it?',
    choices: ['Previously treated; chronic apical abscess', 'Previously initiated therapy; chronic apical abscess',
      'Previously initiated therapy; asymptomatic apical periodontitis', 'Previously treated; asymptomatic apical periodontitis'],
    answer: 1,
    ex: 'An endodontic diagnosis names a pulpal and an apical diagnosis for each tooth. Treatment that was begun, such as a pulpectomy, without a root filling is recorded as previously initiated therapy; previously treated is for canals already filled. A periapical lesion that drains now and then through a sinus tract, with little discomfort, is a chronic apical abscess. The tempting wrong answer is previously treated, chosen because the pulp has already been removed.',
    why: ['Previously treated needs filled canals; these canals were opened but never filled.',
      'Correct. Treatment begun but canals never filled = previously initiated therapy; a draining sinus tract with little discomfort = chronic apical abscess.',
      'A sinus tract that drains makes the apical diagnosis a chronic apical abscess, not asymptomatic apical periodontitis.',
      'The canals were never filled, and the tooth has a draining sinus tract; both halves are wrong.'],
    cue: 'Begun but not filled = previously initiated therapy; filled = previously treated. A sinus tract makes it a chronic abscess.',
    refs: ['EN-15', 'EN-7', 'EN-36', 'EN-11', 'EN-41'], cc: 'CC20', fk: 'FK6', cog: 2, diff: 2,
    concept: 'diagnosis-pair-pulpal-apical', sec: 'endo-pulpal-dx' },

  // endo-apical-dx
  // Benchmark item (docs/boards/bench/items.js, verified in 2026-10), moved here by T-21 with its id and checked record
  // (options in the bench file's exported order, after its rotation).
  { ...BASE, id: 'b-endo-0001', phase: 'dx',
    pbox: { patient: 'Female, 34 years old', cc: '"My lower left back tooth hurts when I bite down." (5 days)',
      hx: ['Asthma, mild', 'Albuterol inhaler as needed', 'Root canal treatment of tooth 19 two weeks ago, by another dentist', 'No known drug allergies', 'Graduate student; does not smoke'],
      findings: ['Tooth 19: temporary filling intact; root canal filling seen on the radiograph', 'Percussion and biting on tooth 19: sharp pain',
        'Palpation of the buccal mucosa: normal; no sinus tract', 'Periapical radiograph: no periapical radiolucency', 'Probing depths 2-3 mm'] },
    stem: 'Which apical diagnosis fits tooth 19?',
    choices: ['Chronic apical abscess', 'Normal apical tissues', 'Symptomatic apical periodontitis', 'Asymptomatic apical periodontitis'],
    answer: 2,
    ex: 'Apical diagnoses come from symptoms and tests, not from the radiograph alone. A painful response to biting and percussion is symptomatic apical periodontitis, and that diagnosis may or may not show an apical radiolucency. The tempting wrong answer is normal apical tissues, chosen when the clean radiograph is read before the percussion test.',
    why: ['A chronic apical abscess drains through a sinus tract with little or no discomfort; there is no sinus tract here.',
      'Normal apical tissues are not tender to percussion or biting; tooth 19 is.',
      'Correct. A painful response to biting or percussion; an apical radiolucency may or may not be present.',
      'Asymptomatic apical periodontitis shows an apical radiolucency and no clinical symptoms; this tooth has symptoms and no radiolucency.'],
    cue: 'Tap tells the apex: tender = symptomatic apical periodontitis, with or without a radiolucency.',
    refs: ['EN-9', 'EN-10', 'EN-11', 'EN-14'], cc: 'CC20', fk: 'FK6', cog: 2, diff: 2,
    concept: 'symptomatic-apical-periodontitis-dx', sec: 'endo-apical-dx', hy: HY.sap,
    added: '2026-10-11', checked: { on: '2026-10-11', by: 'claude-sonnet subagent x2 (same family as writer)', round: 1 } },

  { ...BASE, id: 'b-endo-0147', phase: 'dx', checked: R1x1,
    pbox: { patient: 'Male, 50 years old', cc: '"There\'s a bump on my gum that comes and goes." (3 months)',
      hx: ['Gout; allopurinol 300 mg daily', 'Large restoration on tooth 29, placed 9 years ago', 'No known drug allergies', 'Plumber; smokes 15 cigarettes a day'],
      findings: ['Temperature 36.9 °C (98.4 °F)',
        'A small opening on the buccal gingiva near the apex of tooth 29 drains pus when pressed; no swelling',
        'Tooth 29: no response to cold or EPT; not tender to percussion; he reports little discomfort',
        'A gutta-percha cone placed in the opening traces to a periapical radiolucency at tooth 29'] },
    stem: 'Which apical diagnosis fits tooth 29?',
    choices: ['Chronic apical abscess', 'Acute apical abscess', 'Asymptomatic apical periodontitis', 'Symptomatic apical periodontitis'],
    answer: 0,
    ex: 'A necrotic tooth with a sinus tract that drains now and then, little discomfort and a slow course has a chronic apical abscess; the gutta-percha cone traced through the opening confirms that the tract comes from tooth 29. An acute abscess comes on fast, with pain and swelling. The tempting wrong answer is asymptomatic apical periodontitis, which fits the painless radiolucency but leaves out the sinus tract.',
    why: ['Correct. Gradual onset, little or no discomfort and intermittent drainage through a sinus tract = chronic apical abscess.',
      'An acute apical abscess has rapid onset, spontaneous pain and swelling; he has a slow, quiet course with a sinus tract.',
      'Asymptomatic apical periodontitis is a painless radiolucency without a sinus tract; tooth 29 has a draining tract.',
      'Symptomatic apical periodontitis is tenderness to biting or percussion; tooth 29 is not tender.'],
    cue: 'Sinus tract + slow + quiet = chronic apical abscess; trace the tract with a gutta-percha cone.',
    refs: ['EN-11', 'EN-41', 'EN-14'], cc: 'CC20', fk: 'FK6', cog: 2, diff: 1,
    concept: 'abscess-acute-versus-chronic', sec: 'endo-apical-dx', hy: HY.abscess },

  // endo-cracks
  { ...BASE, id: 'b-endo-0148', phase: 'plan', checked: R1x2,
    pbox: { patient: 'Female, 63 years old', cc: '"My gum by my lower right molar keeps getting a pimple." (2 months)',
      hx: ['Osteoarthritis; acetaminophen as needed', 'Root canal treatment and a crown on tooth 30, 7 years ago', 'No known drug allergies', 'Retired teacher; never smoked'],
      findings: ['Tooth 30: an isolated, narrow 9 mm probing depth on the buccal of the mesial root; other sites 2-3 mm',
        'A small sinus tract over the mesial root',
        'Periapical radiograph: a J-shaped radiolucency along the mesial root; the distal root looks normal',
        'An exploratory flap shows a fracture line running the length of the mesial root'] },
    stem: 'She wants to keep the tooth if a sound option exists. Which option can be offered?',
    choices: ['Nonsurgical retreatment of the mesial canals', 'Removal of the fractured mesial root (hemisection)',
      'Bonding the fracture with resin through the flap', 'Apical surgery with a root-end filling on the mesial root'],
    answer: 1,
    ex: 'Retreatment and apical surgery leave a vertical root fracture in place, but in a multirooted tooth the fractured root can be removed (root resection or hemisection) and the rest of the tooth kept, which may need a specialist. For a single-rooted tooth with a vertical fracture, extraction is generally needed. The tempting wrong answer is bonding the fracture, which appears in case reports but is not an accepted treatment.',
    why: ['Retreatment cleans the canals again but leaves the fractured root in place.',
      'Correct. In a multirooted tooth, removing the fractured root (root resection or hemisection) may be offered.',
      'Bonded repairs of vertical root fractures are reported only in case reports and are not an accepted treatment.',
      'Apical surgery treats the root tip; the fracture runs the length of the root and stays.'],
    cue: 'Vertical root fracture: single root, extract; multirooted, the fractured root can go.',
    refs: ['EN-47', 'EN-46'], cc: 'CC20', cc2: ['CC28'], fk: 'FK6', cog: 3, diff: 3,
    concept: 'split-tooth-and-vrf-prognosis', sec: 'endo-cracks', hy: HY.splitVrf },

  // endo-nonodontogenic
  { ...BASE, id: 'b-endo-0149', phase: 'dx', checked: R2,
    pbox: { patient: 'Male, 45 years old', cc: '"My left sinus has been stuffy and smells bad for weeks." (2 months)',
      hx: ['Seasonal allergies; fluticasone nasal spray', 'Two antibiotic courses for sinusitis from his physician, with no lasting relief',
        'Deep restoration on tooth 14, placed 3 years ago', 'No known drug allergies', 'Sales manager; does not smoke'],
      findings: ['Tooth 14: no toothache; no response to cold or EPT; not tender to percussion',
        'Periapical radiograph: a radiolucency at the palatal root apex of tooth 14, next to the sinus floor',
        'CT from his physician: the left maxillary sinus is opacified; the right sinus is clear'] },
    stem: 'Which conclusion is best supported?',
    choices: ['Tooth 14 is a likely source of the sinus disease', 'Tooth 14 is unlikely to be the source, since it is painless and not tender',
      'The radiolucency is likely the sinus floor superimposed on the apex', 'Sinus surgery comes first; tooth 14 is evaluated only if the sinusitis persists'],
    answer: 0,
    ex: 'Odontogenic sinusitis is usually one-sided and is a common cause of one-sided maxillary sinus disease, and the tooth is often painless, so no toothache does not rule it out. A nonresponsive tooth 14 with a periapical lesion against the floor of the one diseased sinus makes it a likely source, to be evaluated together with the sinus findings. The tempting wrong answer is that a painless tooth is not the source, which is exactly how odontogenic sinusitis is missed.',
    why: ['Correct. One-sided sinus disease next to a necrotic tooth with a periapical lesion points to an odontogenic source, even with no toothache.',
      'Dental pain is often absent in odontogenic sinusitis, so a painless tooth is not ruled out as the source.',
      'A tooth that does not respond to cold or EPT, with a radiolucency at its apex, points to apical disease, not to an overlap of the sinus.',
      'The dental evaluation goes together with the sinus findings, not after sinus treatment has failed.'],
    cue: 'One-sided sinus disease that will not clear: check the maxillary teeth, even if they do not hurt.',
    refs: ['EN-51', 'EN-34'], cc: 'CC20', cc2: ['CC6'], fk: 'FK6', cog: 2, diff: 2,
    concept: 'referred-pain-and-sinusitis', sec: 'endo-nonodontogenic' },

  { ...BASE, id: 'b-endo-0150', phase: 'dx', checked: R1x1, fmt: 'except',
    stem: 'A patient is sure that the pain is in tooth 3, but tooth 3 tests normally. Each of the following is a sound step EXCEPT one. Which is the EXCEPTION?',
    choices: ['Testing the lower teeth on the same side as well', 'Comparing tooth 3 with the contralateral tooth',
      'Considering a nondental cause if no tooth explains the pain', 'Treating tooth 3 because the patient points to it'],
    answer: 3,
    ex: 'Pain felt in one tooth can be referred from another tooth or from another structure, so where the patient points may not be the source. Testing the other teeth in the area, using the contralateral tooth as a control and considering a nondental cause all follow from that; treating the tooth the patient points to, with nothing else pointing to it, leads to unnecessary treatment. The tempting wrong answer is testing the lower teeth, which can seem off target but is how a referred source is found.',
    why: ['Pain can be referred from another tooth, including one in the opposing arch, so the other teeth on that side are tested too.',
      'Comparing with the contralateral tooth gives a baseline for the patient\'s responses.',
      'When no tooth explains the pain, a nondental cause is considered.',
      'Correct. Where the patient points may not be the source; treating a tooth that tests normally risks unnecessary treatment.'],
    cue: 'The tooth that hurts may not be the tooth that is sick: test around it before treating.',
    refs: ['EN-48', 'EN-23', 'EN-49'], cc: 'CC20', fk: 'FK6', cog: 2, diff: 2,
    concept: 'referred-pain-and-sinusitis', sec: 'endo-nonodontogenic' },

  // endo-planning
  { ...BASE, id: 'b-endo-0151', phase: 'plan', checked: R2,
    pbox: { patient: 'Female, 39 years old', cc: '"Just pull it and give me an implant; root canals never last." (1 week)',
      hx: ['No medical conditions; takes no medications', 'Large amalgam on tooth 19, placed 15 years ago', 'No known drug allergies', 'Architect; does not smoke'],
      findings: ['Tooth 19: no response to cold or EPT; tender to percussion',
        'Periapical radiograph: a periapical radiolucency at the mesial root',
        'Sound tooth structure around the amalgam; probing depths 2-3 mm; judged restorable'] },
    stem: 'What should she be told about her options for tooth 19?',
    choices: ['Extraction and an implant are preferred once an apical lesion is present', 'Root canal treatment and a restoration are preferable to extraction',
      'Extraction alone is best, since the lesion means the tooth is lost', 'An antibiotic first, then a decision once the lesion heals'],
    answer: 1,
    ex: 'For a restorable tooth with apical periodontitis, the ESE\'s 2023 S3 guideline holds root canal treatment, a restoration and supportive care preferable to extraction, and an apical lesion does not by itself mean the tooth is lost. Her wishes still count, so she should hear that recommendation before deciding. The tempting wrong answer is the implant, offered because a lesion is present.',
    why: ['For a restorable tooth with apical periodontitis, the guideline holds root canal treatment and a restoration preferable to extraction; a lesion does not make an implant the better choice.',
      'Correct. For a restorable tooth with apical periodontitis, root canal treatment, a restoration and supportive care are preferable to extraction.',
      'A periapical lesion is what root canal treatment treats; it does not mean the tooth is lost.',
      'Antibiotics are not the treatment for apical periodontitis; the infected canal needs treatment to heal.'],
    cue: 'Restorable tooth with apical periodontitis: root canal treatment beats extraction.',
    refs: ['EN-98', 'EN-91', 'EN-99'], cc: 'CC28', fk: 'FK6', cog: 2, diff: 1,
    concept: 'keep-restorable-tooth', sec: 'endo-planning' },

  { ...BASE, id: 'b-endo-0152', phase: 'tx', checked: R2,
    pbox: { patient: 'Male, 27 years old', cc: '"My back tooth hurts when I drink something cold." (3 weeks)',
      hx: ['No medical conditions; takes no medications', 'Deep occlusal caries on tooth 30', 'No known drug allergies', 'Mechanic; does not smoke'],
      findings: ['Tooth 30: cold produces discomfort that lingers a little; no spontaneous pain; not tender to percussion',
        'Periapical radiograph: deep caries near the pulp; normal PDL space; closed apices',
        'Under a dental dam, caries removal exposes the pulp; the bleeding stops with gentle pressure'] },
    stem: 'Which is the most conservative treatment that the ESE\'s 2023 S3 guideline suggests may be considered for tooth 30?',
    choices: ['Indirect pulp capping', 'Direct pulp capping', 'Partial pulpotomy', 'Full pulpotomy'], answer: 1, fixed: true,
    ex: 'For pulpitis with no pain or non-spontaneous pain in a permanent tooth, the ESE\'s 2023 S3 guideline suggests that direct pulp capping or a partial or full pulpotomy may be considered; of those, direct capping removes no pulp, so it is the most conservative. A full pulpotomy may also be considered here (and is the guideline\'s vital option when pain is spontaneous), but it removes the most pulp. The tempting wrong answer is indirect pulp capping, the gentlest treatment of all, which is no longer possible once the pulp is exposed.',
    why: ['Indirect pulp capping leaves carious dentin over an unexposed pulp; this pulp is already exposed.',
      'Correct. With non-spontaneous pain, direct pulp capping may be considered, and it removes no pulp tissue.',
      'A partial pulpotomy may be considered, but it removes some coronal pulp, so it is less conservative than direct capping.',
      'A full pulpotomy removes the whole coronal pulp; it is the least conservative of the options here.'],
    cue: 'Non-spontaneous pain and an exposure: direct capping, partial or full pulpotomy may all be considered.',
    refs: ['EN-100', 'EN-53', 'EN-55'], cc: 'CC20', cc2: ['CC28'], fk: 'FK6', cog: 3, diff: 3,
    concept: 'vpt-choice-by-symptoms', sec: 'endo-planning', hy: HY.vptChoice },

  { ...BASE, id: 'b-endo-0153', phase: 'tx', checked: R1x1, fmt: 'except',
    stem: 'Each of the following matches the AAE glossary\'s definition of the term EXCEPT one. Which is the EXCEPTION?',
    choices: ['Indirect pulp cap: material over a thin layer of carious dentin left so the pulp is not exposed',
      'Direct pulp cap: material placed directly on a vital pulp exposed by mechanical or traumatic injury',
      'Partial pulpotomy: removal of a small part of the coronal pulp, keeping the rest',
      'Pulpotomy: removal of the entire pulp, coronal and radicular'],
    answer: 3,
    ex: 'A pulpotomy removes the coronal portion of a vital pulp to preserve the radicular pulp; removing the whole pulp, coronal and radicular, is a pulpectomy. The glossary\'s other definitions are as given: an indirect cap over carious dentin left to avoid an exposure, a direct cap on a pulp exposed by mechanical or traumatic injury, and a partial pulpotomy that takes only a little of the coronal pulp. The tempting wrong answer is the direct cap, because it leaves out carious exposures; but that is how the glossary words it.',
    why: ['The glossary defines an indirect pulp cap as material over a thin layer of carious dentin left in place to avoid exposing the pulp.',
      'The glossary defines a direct pulp cap as material placed directly on a vital pulp exposed by mechanical or traumatic injury.',
      'The glossary defines a partial pulpotomy as removing a small part of the vital coronal pulp and keeping the rest.',
      'Correct. A pulpotomy removes only the coronal pulp, keeping the radicular pulp vital; removing all of it is a pulpectomy.'],
    cue: 'Pulpotomy keeps the root pulp; pulpectomy takes it all.',
    refs: ['EN-53', 'EN-54', 'EN-55'], cc: 'CC28', fk: 'FK6', cog: 2, diff: 2,
    concept: 'vpt-terms-and-material', sec: 'endo-planning' },

  { ...BASE, id: 'b-endo-0154', phase: 'plan', checked: R1x2,
    pbox: { patient: 'Male, 9 years old', cc: '"There\'s a bump on his gum above his front tooth," his mother says. (2 weeks)',
      hx: ['No medical conditions; no medications', 'Fell on the playground 6 months ago and chipped tooth 8; not seen by a dentist', 'No known drug allergies', 'Fourth grader'],
      findings: ['Tooth 8: small enamel-dentin fracture; no response to cold or EPT; teeth 7 and 9 respond',
        'A sinus tract on the labial gingiva over tooth 8',
        'Periapical radiograph: tooth 8 has a wide-open apex, thin dentin walls and a shorter root than tooth 9, with a periapical radiolucency'] },
    stem: 'Under the ESE\'s 2023 S3 guideline, which treatment may be considered for tooth 8?',
    choices: ['Waiting for revascularization, since the apex is open', 'Conventional obturation to the radiographic apex', 'A calcium silicate apical plug',
      'Extraction and a space maintainer'],
    answer: 2,
    ex: 'For an immature permanent tooth with pulp necrosis, with or without apical periodontitis, the ESE\'s 2023 S3 guideline suggests a calcium silicate apical plug or a revitalization procedure may be considered. Spontaneous revascularization is what may happen after an open-apex tooth is replanted, but this tooth is already necrotic and infected, with a sinus tract. The tempting wrong answer is waiting, chosen because the apex is open.',
    why: ['Waiting is for a replanted open-apex tooth that may revascularize; tooth 8 already shows necrosis and infection.',
      'Conventional obturation is not what the guideline names for an immature necrotic tooth; it names an apical plug or revitalization.',
      'Correct. For an immature necrotic tooth, a calcium silicate apical plug (or revitalization) may be considered.',
      'The guideline suggests root canal treatment of a tooth with a non-vital pulp, not extraction; tooth 8 can be kept.'],
    cue: 'Immature and necrotic: calcium silicate apical plug or revitalization.',
    refs: ['EN-102', 'EN-84'], cc: 'CC28', cc2: ['CC17'], fk: 'FK6', cog: 2, diff: 2,
    concept: 'necrotic-immature-tooth', sec: 'endo-planning' },

  // endo-emergency
  { ...BASE, id: 'b-endo-0155', phase: 'tx', checked: R2, fmt: 'not',
    stem: 'For the emergency care of symptomatic irreversible pulpitis in a restorable tooth of a healthy adult, which is NOT appropriate?',
    choices: ['A full pulpotomy at the emergency visit', 'Root canal treatment begun at the emergency visit', 'An NSAID with acetaminophen for the pain',
      'A systemic antibiotic until definitive care'],
    answer: 3,
    ex: 'The ESE\'s S3 guideline treats symptomatic pulpitis in a restorable tooth with root canal treatment or vital pulp treatment, not extraction or an antibiotic, and the ADA\'s 2019 guideline recommends no antibiotic for it, whether or not definitive care can be given at once. An NSAID with acetaminophen is first-line pain relief. The tempting wrong answer is the full pulpotomy, which can sound too conservative for an emergency but is a vital pulp treatment the guideline accepts.',
    why: ['A full pulpotomy is a vital pulp treatment, appropriate for the emergency care of pulpitis.',
      'Starting root canal treatment at the emergency visit is appropriate for symptomatic pulpitis.',
      'An NSAID with acetaminophen is first-line relief for toothache.',
      'Correct. Antibiotics do not relieve pulpitis and are not recommended for it, even when definitive care is delayed.'],
    cue: 'Pulpitis emergencies: remove the inflamed pulp and give an NSAID; no antibiotic.',
    refs: ['EN-99', 'AB-1', 'EN-60', 'RX-1'], cc: 'CC17', cc2: ['CC26'], fk: 'FK7', fk2: ['FK8'], cog: 2, diff: 2,
    concept: 'no-antibiotics-for-pulpitis', sec: 'endo-emergency', hy: HY.noAbx },

  { ...BASE, id: 'b-endo-0156', phase: 'tx', checked: R1x2,
    pbox: { patient: 'Female, 55 years old', cc: '"My gum by my lower tooth swelled up yesterday." (1 day)',
      hx: ['Kidney transplant 3 years ago', 'Tacrolimus 2 mg twice daily; mycophenolate 500 mg twice daily; prednisone 5 mg daily',
        'Large composite on tooth 20, placed 5 years ago', 'No known drug allergies', 'Bank teller; never smoked'],
      findings: ['Temperature 37.1 °C (98.8 °F); no malaise',
        'Small fluctuant buccal swelling over tooth 20; no facial swelling; no enlarged nodes',
        'Tooth 20: no response to cold; tender to percussion',
        'Periapical radiograph: periapical radiolucency at tooth 20'] },
    stem: 'Under the AAE\'s 2017 antibiotic guidance, which plan is most appropriate today?',
    choices: ['Debridement and drainage, with an antibiotic because she is immunosuppressed',
      'Debridement and drainage with no antibiotic, as for any localized abscess',
      'An antibiotic, with debridement once her physician has been consulted',
      'Debridement and drainage, with an antibiotic only if a fever develops'],
    answer: 0,
    ex: 'The AAE\'s 2017 guidance says a localized abscess gets no adjunctive antibiotic once it is debrided and drained, but it handles immunocompromised patients separately and advises that they be medicated prophylactically. Her transplant drugs suppress her immune system, so she gets source control and an antibiotic today. The tempting wrong answer is no antibiotic, which is right for a healthy patient with the same abscess.',
    why: ['Correct. Source control today, with an antibiotic, because the AAE handles immunocompromised patients separately and advises medicating them.',
      'No antibiotic is right for a localized abscess in a healthy patient; she is immunosuppressed by her transplant drugs.',
      'An antibiotic does not replace debridement and drainage, which should not wait.',
      'Waiting for a fever ignores the AAE\'s separate advice for immunocompromised patients, who are medicated without waiting for systemic signs.'],
    cue: 'Immunosuppressed patient with an endodontic abscess: drain it and add an antibiotic.',
    refs: ['EN-61', 'EN-59', 'EN-60'], cc: 'CC17', cc2: ['CC8'], fk: 'FK7', fk2: ['FK5'], cog: 3, diff: 3,
    concept: 'adjunct-antibiotic-systemic-signs', sec: 'endo-emergency', hy: HY.adjunct },

  { ...BASE, id: 'b-endo-0157', phase: 'tx', checked: R1x2, fmt: 'except',
    stem: 'A parent calls: their 12-year-old\'s permanent front tooth was knocked out 5 minutes ago at a park. Each of the following is correct advice EXCEPT one. Which is the EXCEPTION?',
    choices: ['Hold the tooth by its crown, not by the root', 'Rinse a dirty tooth briefly in milk or saline', 'Replant the tooth right away if the child allows it',
      'Wrap the tooth in a dry tissue to bring it in'],
    answer: 3,
    ex: 'The IADT says immediate replantation at the place of the accident is the best treatment for an avulsed permanent tooth: hold it by the crown, rinse a dirty tooth gently in milk, saline or saliva, and replant. If it cannot be replanted, it travels in a storage medium such as milk; kept dry, its PDL cells are likely lost after 60 minutes. The tempting wrong answer is replanting at the park, which sounds like a job for the dentist but is the best treatment.',
    why: ['The IADT advises holding the tooth by the crown, not the root.',
      'A dirty tooth is rinsed gently in milk, saline or saliva before it is replanted.',
      'Immediate replantation at the place of the accident is the best treatment.',
      'Correct. A tooth kept dry loses PDL cell viability; if it cannot be replanted, it travels in milk or another storage medium.'],
    cue: 'Phone advice: crown only, rinse if dirty, replant now, or carry it in milk.',
    refs: ['EN-119'], cc: 'CC17', fk: 'FK6', cog: 2, diff: 1,
    concept: 'avulsion-first-aid-and-dry-time', sec: 'endo-emergency', hy: HY.avulsion },

  // endo-access
  { ...BASE, id: 'b-endo-0158', phase: 'tx', checked: R1x1, fmt: 'except',
    stem: 'Each of the following statements about root canal anatomy is accurate EXCEPT one. Which is the EXCEPTION?',
    choices: ['Maxillary first premolars most often have two canals', 'Mandibular lateral incisors have a second canal more often than centrals',
      'C-shaped canals are a recognized variation in mandibular second molars', 'Mandibular second premolars usually have two canals'],
    answer: 3,
    ex: 'Mandibular second premolars are more often single-canal, though they vary; it is the maxillary first premolar that most often has two canals. A second canal is more common in mandibular lateral incisors than in centrals, and C-shaped canals are a recognized variation of the mandibular second molar. The tempting wrong answer is the lateral incisor statement, which sounds too specific to be true.',
    why: ['Maxillary first premolars most often have two canals.',
      'A second canal is more common in mandibular lateral incisors than in central incisors.',
      'C-shaped canals are a recognized variation in mandibular second molars.',
      'Correct. Mandibular second premolars are more often single-canal, though they can vary.'],
    cue: 'Two canals: usually the maxillary first premolar; the mandibular second premolar usually has one.',
    refs: ['EN-66', 'EN-65', 'EN-71', 'EN-67'], cc: 'CC28', fk: 'FK1', cog: 1, diff: 2,
    concept: 'canal-anatomy-by-tooth', sec: 'endo-access', hy: HY.anatomy },

  { ...BASE, id: 'b-endo-0159', phase: 'tx', checked: R1x1,
    stem: 'During access of a two-rooted mandibular first molar, which canal pattern should the dentist expect to find most often?',
    choices: ['One canal in each root', 'Two mesial canals and one distal canal', 'One mesial canal and two distal canals', 'Two canals in each root'],
    answer: 1, fixed: true,
    ex: 'In double-rooted mandibular first molars, micro-CT studies find that the mesial root most often has two canals and the distal root most often has one. Some teeth and some populations show a middle mesial canal or an extra distal canal. The tempting wrong answer is one canal per root, which misses the second mesial canal.',
    why: ['The mesial root most often has two canals, not one.',
      'Correct. Two mesial canals and one distal canal is the most common pattern.',
      'The distal root most often has one canal, and the mesial root two.',
      'The distal root most often has one canal, not two.'],
    cue: 'Mandibular first molar: two mesial, one distal, as a rule.',
    refs: ['EN-70'], cc: 'CC28', fk: 'FK1', cog: 1, diff: 1,
    concept: 'canal-anatomy-by-tooth', sec: 'endo-access', hy: HY.anatomy },

  { ...BASE, id: 'b-endo-0160', phase: 'tx', checked: R1x1,
    stem: 'Which statement about determining working length is accurate?',
    choices: ['A periapical radiograph shows the apical constriction reliably', 'Canal preparation should end exactly at the radiographic apex',
      'With an apex locator, no radiograph is needed at any stage of treatment', 'An apex locator finds the apical constriction better than a radiograph'],
    answer: 3,
    ex: 'An electronic apex locator is more accurate than a working length radiograph for finding the apical constriction, which a radiograph does not show reliably. The AAE places the ideal end of the preparation short of the anatomical apex (0.5 to 1.0 mm, a figure it calls empirical) and recommends the apex locator with verifying radiographs, which are still used during treatment. The tempting wrong answer is ending at the radiographic apex, which is not where the constriction lies.',
    why: ['The apical constriction is not found reliably on a radiograph.',
      'The ideal end point lies short of the anatomical apex, not exactly at the radiographic apex.',
      'Radiographs are still used alongside an apex locator during treatment, for example to check the master cone.',
      'Correct. An electronic apex locator is more accurate than a radiograph for locating the apical constriction.'],
    cue: 'Apex locator finds the constriction; radiographs still check the work.',
    refs: ['EN-73', 'EN-72'], cc: 'CC28', fk: 'FK1', cog: 2, diff: 2,
    concept: 'working-length-and-apex-locator', sec: 'endo-access' },

  { ...BASE, id: 'b-endo-0161', phase: 'tx', checked: R2,
    stem: 'A molar\'s canals have been shaped, with sodium hypochlorite used throughout as the irrigant. The dentist now wants to remove the smear layer that the instruments left on the canal walls. Which irrigant is used for that step?',
    choices: ['Sodium hypochlorite at full strength', 'EDTA', 'Chlorhexidine gluconate', 'Sterile saline'],
    answer: 1,
    ex: 'EDTA chelates calcium and removes inorganic debris and the smear layer, which hypochlorite alone does not; sodium hypochlorite\'s job is dissolving organic tissue and killing bacteria, which EDTA does not do. Chlorhexidine is antimicrobial but neither dissolves tissue nor removes the smear layer. The tempting wrong answer is more sodium hypochlorite, chosen because it is the main irrigant.',
    why: ['Sodium hypochlorite dissolves organic tissue and kills bacteria, but it does not remove the mineral part of the smear layer; that needs a chelator.',
      'Correct. EDTA chelates calcium and removes the smear layer.',
      'Chlorhexidine is antimicrobial but cannot remove the smear layer.',
      'Saline flushes loose debris but does not remove the smear layer.'],
    cue: 'Hypochlorite for tissue and bacteria, EDTA for the smear layer.',
    refs: ['EN-75', 'EN-74', 'EN-76'], cc: 'CC28', fk: 'FK1', cog: 2, diff: 1,
    concept: 'irrigant-roles', sec: 'endo-access', hy: HY.irrigants },

  { ...BASE, id: 'b-endo-0162', phase: 'tx', checked: R2, fmt: 'except',
    stem: 'Each of the following statements about irrigating the canals is correct EXCEPT one. Which is the EXCEPTION?',
    choices: ['Instruments leave a large share of the canal walls untouched, so irrigation is essential', 'Sodium hypochlorite dissolves organic tissue',
      'Chlorhexidine dissolves organic tissue as well as sodium hypochlorite does', 'Sodium hypochlorite and chlorhexidine together form a precipitate'],
    answer: 2,
    ex: 'Chlorhexidine is antimicrobial but cannot dissolve tissue or remove the smear layer, so it does not replace sodium hypochlorite and EDTA; it suits a final rinse in some cases. Instruments leave a large share of the canal walls untouched, which is why irrigation matters, and hypochlorite and chlorhexidine form a precipitate, so the canal is rinsed between them. The tempting wrong answer is the precipitate statement, which sounds like a laboratory detail but is why the two are not mixed.',
    why: ['Instruments leave a large share of canal walls (about 43% to 49%) untouched, so irrigation is essential.',
      'Sodium hypochlorite dissolves organic tissue and is antimicrobial.',
      'Correct. Chlorhexidine is antimicrobial but cannot dissolve tissue or remove the smear layer, so it cannot stand in for sodium hypochlorite.',
      'Sodium hypochlorite and chlorhexidine form a brown precipitate, so the canal is rinsed between them.'],
    cue: 'Chlorhexidine kills bacteria but dissolves nothing: it cannot stand in for hypochlorite.',
    refs: ['EN-76', 'EN-106', 'EN-74'], cc: 'CC28', fk: 'FK1', cog: 2, diff: 2,
    concept: 'irrigant-roles', sec: 'endo-access', hy: HY.irrigants },

  { ...BASE, id: 'b-endo-0163', phase: 'tx', checked: R3,
    stem: 'Which irrigation technique best lowers the risk of forcing sodium hypochlorite past the apex?',
    choices: ['A needle bound in the canal at working length, with gentle pressure', 'A loose needle short of working length, with gentle pressure',
      'A loose needle at working length, with firm pressure to flush debris', 'A needle bound in the canal short of working length, with firm pressure'],
    answer: 1,
    ex: 'Extruded hypochlorite can injure the periapical tissues, so every part of the delivery counts: the needle fits loosely, stays short of working length (about 2 mm) and moves back and forth, with gentle pressure on the syringe. Placing it at working length, binding it in the canal or pressing hard each raises the risk of driving irrigant past the apex. The tempting wrong answer is the loose needle at working length with firm pressure, chosen to flush debris from the apex.',
    why: ['A needle that binds at working length lets pressure build right at the apex, even with gentle pressure; it fits loosely and stays short.',
      'Correct. A loose needle short of working length, moved back and forth with gentle pressure, lowers the risk of extrusion.',
      'At working length and with firm pressure, irrigant is driven straight at the apex; the needle stays short and the pressure gentle.',
      'A bound needle and firm pressure both build pressure behind the irrigant, even short of working length.'],
    cue: 'Loose needle, short of length, gentle pressure: keep the hypochlorite in the canal.',
    refs: ['EN-77', 'EN-74'], cc: 'CC28', fk: 'FK1', cog: 2, diff: 2,
    concept: 'hypochlorite-extrusion-prevention', sec: 'endo-access' },

  // endo-errors
  { ...BASE, id: 'b-endo-0164', phase: 'fu', checked: R3,
    stem: 'Each perforation below was repaired at the visit it happened. Which carries the most favorable prognosis?',
    choices: ['A small perforation in the coronal third of the root, at the level of the crestal bone', 'A small perforation in the apical third of the root',
      'A small perforation at the mid-root level', 'A large perforation at the mid-root level'],
    answer: 1,
    ex: 'A perforation significantly lowers the success of root canal treatment, particularly at the coronal or mid-root level, and its size and the timing of its repair also matter. With every repair made at once, the small perforation in the apical third is the most favorable on both level and size. The tempting wrong answer is the small mid-root perforation, chosen for its size; but its level counts against it.',
    why: ['A perforation in the coronal third, near the crestal bone, significantly lowers success; the apical third is the more favorable level.',
      'Correct. Small, in the apical third and repaired at once: level, size and timing all count in its favor.',
      'A perforation at the mid-root level significantly lowers success, more than one in the apical third.',
      'The mid-root level counts against it, and a large perforation does worse than a small one.'],
    cue: 'Perforation prognosis: level (coronal or mid-root worst), size, and how soon it is repaired.',
    refs: ['EN-107'], cc: 'CC28', fk: 'FK1', cog: 2, diff: 2,
    concept: 'procedural-errors-and-outcome', sec: 'endo-errors' },

  { ...BASE, id: 'b-endo-0165', phase: 'fu', checked: R1x1, fmt: 'except',
    stem: 'Each of the following is associated with a poorer outcome of root canal treatment EXCEPT one. Which is the EXCEPTION?',
    choices: ['A ledge that leaves the root filling short of the canal\'s length', 'A perforation of the canal wall at the mid-root level',
      'A perforation that was repaired months after it happened', 'A separated file bypassed, with the canal then fully treated'],
    answer: 3,
    ex: 'A separated instrument that is bypassed or removed has no negative effect on outcome; the outcome becomes less predictable only when it can be neither and a periapical lesion is present. A ledged or blocked canal acts like a short root filling, and mid-root perforations and late repairs lower success. The tempting wrong answer is the ledge, which sounds minor but leaves part of the canal infected.',
    why: ['A ledge that leaves the filling short acts like a short root filling, with poorer outcomes from persistent infection.',
      'A perforation at the mid-root level significantly lowers success.',
      'The timing of repair matters; a late repair worsens the outlook.',
      'Correct. A bypassed or removed separated instrument has no negative effect on outcome.'],
    cue: 'A separated file you can bypass or remove does not hurt the outcome.',
    refs: ['EN-108', 'EN-107'], cc: 'CC28', fk: 'FK1', cog: 2, diff: 2,
    concept: 'procedural-errors-and-outcome', sec: 'endo-errors' },

  { ...BASE, id: 'b-endo-0166', phase: 'plan', checked: R2,
    pbox: { patient: 'Male, 47 years old', cc: '"My dentist says the root canal on my upper tooth still hasn\'t healed." (2 years)',
      hx: ['Hyperlipidemia; rosuvastatin 10 mg daily', 'Root canal treatment of tooth 14, about 2.5 years ago',
        'Nonsurgical retreatment by an endodontist 14 months ago could not get past a ledge in the mesiobuccal canal', 'No known drug allergies', 'Firefighter; does not smoke'],
      findings: ['Tooth 14: crown intact; mild tenderness to percussion; probing depths 2-3 mm',
        'Periapical radiograph: the radiolucency at the mesiobuccal root is unchanged in size since the retreatment; the mesiobuccal root filling ends short'] },
    stem: 'Under the AAE\'s Treatment Standards summary, which is the most appropriate next step?',
    choices: ['Surgical treatment by an endodontic specialist', 'Extraction and an implant', 'A third nonsurgical attempt by the general dentist',
      'An antibiotic course, then a recall radiograph'],
    answer: 0,
    ex: 'When a procedural error such as a ledge cannot be corrected by nonsurgical retreatment, the AAE\'s Treatment Standards summary calls surgery by an endodontic specialist the best approach, and for complex retreatment it prefers referral to extraction. Persistent disease after treatment does not necessitate extraction. The tempting wrong answer is extraction and an implant, chosen because two treatments have already failed.',
    why: ['Correct. An error that nonsurgical retreatment could not correct calls for surgery by an endodontic specialist.',
      'Persistent disease does not necessitate extraction; specialist surgery is preferred for an error that retreatment could not fix.',
      'A specialist\'s retreatment has already failed to pass the ledge; another nonsurgical attempt does not address it.',
      'An antibiotic does not treat a persistent lesion from an uncorrected canal problem.'],
    cue: 'Retreatment could not fix the error: refer for specialist endodontic surgery.',
    refs: ['EN-87', 'EN-91'], cc: 'CC28', fk: 'FK6', cog: 2, diff: 2,
    concept: 'uncorrectable-error-referral', sec: 'endo-errors' },

  // endo-outcomes
  { ...BASE, id: 'b-endo-0167', phase: 'fu', checked: R1x1, fmt: 'except',
    stem: 'Each of the following matches a standard definition of an endodontic outcome measure EXCEPT one. Which is the EXCEPTION?',
    choices: ['Clinical success: a functional tooth with no signs of persistent disease', 'Radiographic success, strict criteria: the lesion has fully resolved',
      'Radiographic success, loose criteria: the lesion has resolved or shrunk', 'Tooth survival: the tooth is retained and its lesion has healed'],
    answer: 3,
    ex: 'Tooth survival is retention of the tooth with no further intervention, whatever its disease status; a tooth can survive with a lesion that has not healed. Clinical success is a functional tooth without signs of persistent disease, and radiographic success by strict criteria needs complete resolution of the lesion, by loose criteria resolution or reduction. The tempting wrong answer is the loose criteria, which sound too lenient to count as success.',
    why: ['Clinical success is a functional tooth without signs of persistent disease.',
      'By strict criteria, radiographic success is complete resolution of the lesion.',
      'By loose criteria, radiographic success is resolution or reduction of the lesion.',
      'Correct. Survival is retention of the tooth with no further intervention, whatever its disease status; healing is not required.'],
    cue: 'Survival counts teeth kept, healed or not; success counts healing.',
    refs: ['EN-110'], cc: 'CC28', fk: 'FK6', cog: 2, diff: 2,
    concept: 'outcome-measures-and-rates', sec: 'endo-outcomes' },

  { ...BASE, id: 'b-endo-0168', phase: 'fu', checked: R1x1,
    pbox: { patient: 'Female, 44 years old', cc: '"My lower tooth that had the root canal is sore again." (3 weeks)',
      hx: ['Migraine; rizatriptan as needed', 'Root canal treatment of tooth 30 three years ago, with a temporary filling; she never returned for the crown',
        'No known drug allergies', 'Hairdresser; smokes 5 cigarettes a day'],
      findings: ['Tooth 30: temporary filling largely washed out, canal orifices exposed; tender to percussion; probing depths 2-3 mm',
        'Periapical radiograph: root filling of good length and density in both roots; new periapical radiolucencies at both roots; no J-shaped lesion'] },
    stem: 'What is the most likely cause of the new lesions?',
    choices: ['A vertical root fracture that the radiograph cannot show', 'Reinfection of the canals through coronal leakage',
      'Slow healing because she smokes 5 cigarettes a day', 'Overextension of the root filling beyond the apex'],
    answer: 1,
    ex: 'Failure after root canal treatment is most often from infection, either persisting in the canals or let back in by coronal leakage. A root filling of good quality under a temporary that has washed out over three years points to recontamination from the mouth; a good coronal restoration predicts healing as much as the root filling does. The tempting wrong answer is a hidden root fracture, possible but unsupported here, with normal probing and no J-shaped lesion.',
    why: ['A fracture can hide on a radiograph, but normal probing and no J-shaped lesion give no sign of one, while the exposed orifices explain the lesions.',
      'Correct. With the orifices exposed for years, the canals were recontaminated through coronal leakage.',
      'Smoking does not explain new lesions at both roots of a tooth whose canals have been open to the mouth.',
      'The root filling is of good length, not overextended.'],
    cue: 'Good root filling, lost coronal seal: think reinfection through leakage.',
    refs: ['EN-95', 'EN-114', 'EN-46'], cc: 'CC28', fk: 'FK6', fk2: ['FK7'], cog: 3, diff: 2,
    concept: 'prognostic-factors', sec: 'endo-outcomes' },

  { ...BASE, id: 'b-endo-0169', phase: 'fu', checked: R1x1,
    pbox: { patient: 'Male, 53 years old', cc: '"I\'m back for my one-year check on the root canal." (recall visit)',
      hx: ['Hypertension; losartan 50 mg daily', 'Root canal treatment of tooth 19 one year ago for pulp necrosis with a 5 mm periapical lesion; crown placed 3 weeks later',
        'No known drug allergies', 'Truck dispatcher; former smoker'],
      findings: ['Tooth 19: no symptoms; not tender to percussion or palpation; crown intact; probing depths 2-3 mm',
        'Periapical radiograph: the lesion is smaller, about 2 mm, but not fully resolved'] },
    stem: 'Which plan is most appropriate?',
    choices: ['Nonsurgical retreatment, because the lesion has not fully healed', 'Continued clinical and radiographic review, since healing is incomplete',
      'Discharge from endodontic follow-up, since he has no symptoms', 'Apical surgery, because one year is enough time to heal'],
    answer: 1,
    ex: 'A lesion that is shrinking at one year in a tooth with no symptoms is healing but has not finished, so the case stays under review: guidelines suggest a review at one year and then yearly for four years, and the ESE advises extending monitoring when healing is uncertain. Retreatment or surgery is for disease that persists, not for a lesion still shrinking. The tempting wrong answer is retreatment, chosen because the radiograph is not yet clear.',
    why: ['A lesion that is shrinking is healing; retreatment is for disease that persists.',
      'Correct. Healing is under way but incomplete, so clinical and radiographic review continues.',
      'No symptoms does not mean healed; the lesion has not resolved, so review continues.',
      'Healing can take several years; a lesion still shrinking at one year does not call for surgery.'],
    cue: 'Smaller but not gone: keep watching; retreat only disease that persists.',
    refs: ['EN-112', 'EN-110', 'EN-91'], cc: 'CC28', fk: 'FK6', cog: 2, diff: 2,
    concept: 'follow-up-schedule', sec: 'endo-outcomes' },

  // endo-restoration
  { ...BASE, id: 'b-endo-0170', phase: 'tx', checked: R2,
    stem: 'Four root-filled premolars are being planned for final restorations. Which one has the strongest indication for cuspal coverage?',
    choices: ['Tooth 5: a conservative access cavity, both marginal ridges intact, light occlusion', 'Tooth 13: an MOD cavity with both marginal ridges lost, light occlusion',
      'Tooth 20: an MO cavity with one marginal ridge lost, light occlusion', 'Tooth 12: a conservative access cavity, both marginal ridges intact, heavy occlusion from bruxism'],
    answer: 1,
    ex: 'Cuspal coverage significantly improves the survival of root-filled posterior teeth, and the decision is made tooth by tooth: loss of the proximal walls (the marginal ridges) is a strong indication, and tooth position, contacts and occlusal forces also count. Tooth 13 has lost both marginal ridges, the strong indication, even under light occlusion. The tempting wrong answer is tooth 12, chosen for its heavy occlusion, though both of its ridges are intact.',
    why: ['An access cavity with both ridges intact under light occlusion is the weakest case for coverage.',
      'Correct. Loss of both marginal ridges is the strong indication for cuspal coverage, even under light occlusion.',
      'Losing one marginal ridge weakens a tooth less than losing both.',
      'Heavy forces count, but with both ridges intact the indication is weaker than the loss of both ridges.'],
    cue: 'Lost marginal ridges are the strong call for cuspal coverage; heavy forces add to it.',
    refs: ['EN-115'], cc: 'CC28', fk: 'FK1', cog: 3, diff: 2,
    concept: 'cuspal-coverage-decision', sec: 'endo-restoration' },

  { ...BASE, id: 'b-endo-0171', phase: 'tx', checked: R2, fmt: 'except',
    stem: 'Each of the following statements about posts in root-filled teeth is true EXCEPT one. Which is the EXCEPTION?',
    choices: ['A post serves to retain a core', 'Preparing a post space removes tooth tissue and weakens the root',
      'The amount of remaining coronal tooth structure is linked with prognosis', 'An adhesively luted post reinforces the root'],
    answer: 3,
    ex: 'A post does not reinforce a root-filled tooth, even when it is bonded: preparing its space removes tooth tissue and weakens what remains, and its job is to retain a core. The amount of remaining coronal tooth structure correlates with prognosis. The tempting wrong pick is the post-space statement: anyone taught that posts strengthen teeth may doubt that preparing one weakens the root, but it does.',
    why: ['A post serves to retain a core.',
      'Removing tooth tissue to place a post weakens the remaining structure.',
      'Remaining coronal tooth structure correlates significantly with prognosis.',
      'Correct. A post does not reinforce the root, even when it is bonded with adhesive.'],
    cue: 'Posts hold cores; they do not strengthen roots.',
    refs: ['EN-116'], cc: 'CC28', fk: 'FK1', cog: 1, diff: 1,
    concept: 'posts-do-not-reinforce', sec: 'endo-restoration' },
 {
   id: 'b-endo-0178',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Female, 58 years old',
     cc: '"My lower left tooth throbs at night." (2 days)',
     hx: [
       'History of peptic ulcer; physician advised avoiding all NSAIDs',
       'Hypertension; lisinopril 10 mg daily',
       'No known drug allergies',
       'Librarian; never smoked'
     ],
     findings: [
       'BP 128/80, pulse 74; temperature 36.7 °C (98.1 °F)',
       'Tooth 20: lingering cold pain; no swelling; deep mesio-occlusal caries',
       'Scheduled for endodontic care in 2 days; no analgesics taken yet'
     ]
   },
   stem: 'Until the endodontic appointment, which temporary analgesic regimen best fits the ADA guideline?',
   choices: [
     'Naproxen sodium 440 mg alone, starting now',
     'Acetaminophen 1,000 mg alone, starting now',
     'Oxycodone 5 mg with acetaminophen 325 mg, 5-day supply',
     'Hydrocodone 5 mg with acetaminophen 325 mg, delayed prescription'
   ],
   answer: 1,
   fixed: false,
   ex: 'When an NSAID is contraindicated for acute toothache before definitive care, the ADA guideline advises full-dose acetaminophen alone, such as 1,000 mg. Naproxen sodium is an NSAID and must be avoided here. Opioids are kept for rare cases where nonopioid options fail, rarely exceed 3 days, and delayed "just-in-case" prescriptions should be avoided. The tempting wrong answer is naproxen sodium, picked by overlooking that it belongs to the NSAID class.',
   why: [
     'Naproxen sodium is an NSAID, which her physician instructed her to avoid due to her ulcer history.',
     'Correct. When NSAIDs are contraindicated for toothache, full-dose acetaminophen alone is the recommended initial analgesic.',
     'Opioids are reserved for rare refractory cases at the shortest course (rarely over 3 days); nonopioid acetaminophen has not been tried yet.',
     'The guideline advises against writing delayed "just-in-case" opioid prescriptions; full-dose acetaminophen should be started instead.'
   ],
   cue: 'NSAID contraindicated in toothache: full-dose acetaminophen alone; avoid delayed opioid prescriptions.',
   refs: [
     'RX-1',
     'RX-2',
     'RX-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC17',
   cc2: [
     'CC27'
   ],
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'dental-pain-analgesic',
   sec: 'endo-emergency',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0179',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Male, 38 years old',
     cc: '"My upper gum swelled and hurts to bite." (2 days)',
     hx: [
       'Healthy; no medications or drug allergies',
       'Mail carrier; never smoked'
     ],
     findings: [
       'BP 120/76, pulse 72; temperature 36.9 °C (98.4 °F)',
       'Localized fluctuant swelling over tooth 14; no lymphadenopathy',
       'Tooth 14: restorable, cold-negative, percussion-tender; MB apical radiolucency'
     ]
   },
   stem: 'He asks for pills instead of opening tooth 14. Per endodontic principles and the ADA guideline, why is drainage and debridement required first?',
   choices: [
     'Oral antibiotics fail to reach surrounding periapical tissues',
     'Amoxicillin is ineffective against apical abscess bacteria',
     'Oral drugs cannot enter the avascular necrotic pulp canal',
     'Drainage works only to speed absorption of oral penicillins'
   ],
   answer: 2,
   fixed: false,
   ex: 'In an advanced endodontic infection, the necrotic pulp lacks a blood supply, so oral antibiotics cannot enter the canal and reach only the surrounding tissues. Pus further limits local blood supply, so source control through canal debridement and incision and drainage must come first; adjunctive antibiotics add no benefit for an immunocompetent patient with a localized abscess once adequate local care is done. The tempting wrong answer is blaming bacterial resistance to amoxicillin, which is actually a first-line agent when systemic signs require antibiotics.',
   why: [
     'Oral antibiotics do reach surrounding tissues; the barrier is the bloodless necrotic canal space itself, not periapical tissue perfusion.',
     'Amoxicillin is a first-line ADA choice when antibiotics are indicated for acute apical abscess, so lack of spectrum is not why drainage comes first.',
     'Correct. Because the necrotic pulp has no blood supply, oral antibiotics cannot reach inside the canal, making local debridement and drainage primary.',
     'Drainage removes pus and relieves the source to prevent spread as cellulitis; it does not function to improve drug absorption.'
   ],
   cue: 'No blood in a necrotic canal = no oral drug inside it; drain and debride the source first.',
   refs: [
     'EN-20',
     'EN-59',
     'AB-3',
     'ODI-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC17',
   cc2: [
     'CC20'
   ],
   fk: 'FK7',
   cog: 2,
   diff: 2,
   concept: 'abscess-drainage-first',
   sec: 'endo-emergency',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0180',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Female, 52 years old',
     cc: '"My back tooth aches and I feel feverish." (2 days)',
     hx: [
       'Hypothyroidism; levothyroxine 50 mcg daily',
       'Penicillin allergy: flat rash (no hives, angioedema, or anaphylaxis)',
       'Nurse; never smoked'
     ],
     findings: [
       'Temperature 38.5 °C (101.3 °F); pulse 94; BP 130/82',
       'Tender left submandibular nodes; swallowing, breathing normal',
       'Tooth 31: carious exposure, cold-negative, percussion-tender, localized swelling'
     ]
   },
   stem: 'Alongside urgent debridement and drainage, which antibiotic regimen does the ADA guideline suggest?',
   choices: [
     'Cephalexin 500 mg four times daily, 3 to 7 days',
     'Azithromycin 500 mg load, then 250 mg for 4 days',
     'Clindamycin 300 mg four times daily, 3 to 7 days',
     'Amoxicillin 500 mg three times daily, 3 to 7 days'
   ],
   answer: 0,
   fixed: false,
   ex: 'Fever and lymphadenopathy indicate systemic involvement requiring urgent local care plus an adjunctive antibiotic. Because her reported penicillin reaction involved no anaphylaxis, angioedema, or hives, the ADA guideline suggests oral cephalexin 500 mg four times daily for 3 to 7 days. Azithromycin and clindamycin are kept for reactions with those three severe features due to higher resistance and Clostridioides difficile risk, respectively. The tempting wrong answer is azithromycin, recalled as the default penicillin-allergy drug regardless of reaction type.',
   why: [
     'Correct. Without anaphylaxis, angioedema, or hives, the ADA guideline suggests cephalexin 500 mg four times daily for 3 to 7 days.',
     'Azithromycin is reserved for penicillin allergy with anaphylaxis, angioedema, or hives and carries higher bacterial resistance.',
     'Clindamycin is reserved for severe allergy histories (anaphylaxis, angioedema, or hives) and elevates Clostridioides difficile risk even after one dose.',
     'Amoxicillin is first-line only when there is no reported penicillin allergy; her history directs use of a non-penicillin alternative.'
   ],
   cue: 'Mild penicillin rash (no hives, angioedema, or anaphylaxis): ADA suggests cephalexin.',
   refs: [
     'AB-4',
     'AB-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC17',
   cc2: [
     'CC26'
   ],
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'penicillin-allergy-alternatives',
   sec: 'endo-emergency',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0181',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Male, 41 years old',
     cc: `"My jaw tightened up and it's hard to swallow." (1 day)`,
     hx: [
       'No medical conditions; takes no medications',
       'Unrestored fractured tooth 18 for several months',
       'No known drug allergies; welder; smokes occasionally'
     ],
     findings: [
       'Temperature 39.0 °C (102.2 °F); pulse 108; BP 136/86',
       'Firm swelling below the left mandibular border',
       'Maximal opening 16 mm; dysphagia and mild dyspnea present',
       'Tooth 18: necrotic, severely tender to percussion'
     ]
   },
   stem: 'Which immediate management plan is most appropriate?',
   choices: [
     'In-office canal debridement, oral amoxicillin, and next-day review',
     'In-office drainage, oral amoxicillin/clavulanate, and 3-day review',
     'Hospital admission for IV antibiotics with culture and sensitivity',
     'Oral metronidazole added to penicillin VK until opening improves'
   ],
   answer: 2,
   fixed: false,
   ex: 'Trismus, dysphagia, and dyspnea occurring together point to possible spread into poorly vascularized deep fascial spaces such as the submandibular, sublingual, masseteric, parapharyngeal, or retropharyngeal spaces. The AAE lists hospitalization, culture and sensitivity testing, and IV antibiotics as the management for this triad. In-office oral therapy is insufficient here, and adding metronidazole or switching to amoxicillin/clavulanate applies only when an outpatient infection fails to respond to first-line therapy. The tempting wrong answer is urgent in-office drainage with broadened oral antibiotics.',
   why: [
     'Outpatient debridement with oral amoxicillin fits systemic abscess signs without deep fascial space spread, not the triad seen here.',
     'Amoxicillin/clavulanate is an outpatient step-up when first-line therapy fails; this presentation requires hospital-level care.',
     'Correct. Together, trismus, dysphagia, and dyspnea signal possible deep fascial space spread needing hospitalization, culture and sensitivity, and IV antibiotics.',
     'Adding metronidazole to penicillin VK is used for poor response to first-line outpatient therapy and delays urgent hospital care.'
   ],
   cue: 'Trismus + dysphagia + dyspnea already present: admit for IV antibiotics and cultures.',
   refs: [
     'EN-62',
     'EN-59',
     'AB-4',
     'AB-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC17',
   fk: 'FK7',
   cog: 3,
   diff: 2,
   concept: 'deep-space-spread-signs',
   sec: 'endo-emergency',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0182',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Female, 44 years old',
     cc: '"Just here for my routine cleaning; nothing hurts." (recall visit)',
     hx: [
       'Mild asthma; albuterol inhaler as needed',
       'Deep amalgam restoration on tooth 19, placed 10 years ago',
       'No known drug allergies; graphic designer; never smoked'
     ],
     findings: [
       'BP 118/74, pulse 68; no cortical expansion',
       'Tooth 19: no cold or EPT response; nontender; probing 2-3 mm',
       'Teeth 18 and 20: brief cold response that fades',
       'Periapical radiograph: poorly marginated radiopacity at tooth 19 distal apex; root outline intact and separate'
     ]
   },
   stem: 'Which diagnosis best explains the periapical radiopacity at tooth 19?',
   choices: [
     'Idiopathic osteosclerosis',
     'Cementoblastoma',
     'Focal cemento-osseous dysplasia',
     'Condensing osteitis'
   ],
   answer: 3,
   fixed: false,
   ex: 'A poorly marginated, nonexpansile radiopacity in the posterior mandible at the apex of a nonvital tooth with a deep restoration fits condensing osteitis, a localized bone reaction to low-grade inflammation that does not fuse to the root. Idiopathic osteosclerosis is well-defined with no evident inflammatory cause and a vital tooth. Cementoblastoma fuses to the root and typically affects younger patients, while cemento-osseous dysplasia occurs at vital teeth. The tempting wrong answer is idiopathic osteosclerosis, overlooking the pulp necrosis and indistinct margins.',
   why: [
     'Idiopathic osteosclerosis presents as a well-defined radiopacity with no evident cause at a vital tooth; tooth 19 has a deep restoration and no sensibility response.',
     "Cementoblastoma is a dense mass fused to the root that can expand bone, obscure the root outline, and usually occurs before age 30; tooth 19's root outline stays separate.",
     'Cemento-osseous dysplasia involves vital teeth and often shows a radiolucent rim with a thin sclerotic border; tooth 19 fails to respond to cold or EPT.',
     'Correct. Condensing osteitis is a poorly marginated, nonexpansile posterior mandibular radiopacity separate from the root, triggered by low-grade inflammation from an inflamed or necrotic pulp.'
   ],
   cue: 'Indistinct posterior mandibular opacity + nonvital tooth + intact root outline = condensing osteitis.',
   refs: [
     'EN-12',
     'EN-42',
     'FOB-10',
     'FOB-2',
     'OTU-11'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC20',
   cc2: [
     'CC6'
   ],
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'asymptomatic-ap-and-condensing-osteitis',
   sec: 'endo-apical-dx',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0183',
   lec: 'endo',
   type: 'mcq',
   fmt: 'except',
   stem: 'According to the AAE Treatment Standards summary, each of the following is a frequent cause of root canal failure correctable by retreatment EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Poor obturation of a filled canal',
     'Vertical fracture of a single root',
     'Coronal leakage past a restoration',
     'Incomplete treatment of a canal'
   ],
   answer: 1,
   fixed: false,
   ex: 'The AAE Treatment Standards summary names four frequent, retreatable causes of endodontic failure: leaking coronal restorations, inadequate obturation, canals left unlocated, and incomplete therapy. By contrast, no successful treatment has been developed for a vertical root fracture in a single-rooted tooth, so those teeth generally require extraction. The tempting wrong answer is coronal leakage, sometimes thought to require extraction rather than retreatment.',
   why: [
     'Poor obturation is explicitly named in the AAE summary as a frequent cause of failure that retreatment can correct.',
     'Correct. A vertical root fracture in a single-rooted tooth has no developed successful treatment and generally requires extraction, not retreatment.',
     'Coronal leakage is explicitly named in the AAE summary as a frequent failure cause correctable by retreatment.',
     'Incomplete treatment is explicitly named in the AAE summary as a frequent failure cause correctable by retreatment.'
   ],
   cue: 'Retreatable quartet: incomplete treatment, missed canals, poor obturation, coronal leakage; single-root VRF = extract.',
   refs: [
     'EN-86',
     'EN-47'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   fk: 'FK6',
   cog: 1,
   diff: 1,
   concept: 'retreatment-or-apical-surgery',
   sec: 'endo-planning',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0184',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Female, 8 years old',
     cc: '"My front tooth feels fine." (4-week follow-up)',
     hx: [
       'Tooth 8 avulsed; stored in milk within 5 minutes',
       'Replanted at 25 minutes; flexible splint removed at 2 weeks',
       'Healthy; tetanus current'
     ],
     findings: [
       'Normal color; nontender; no swelling or sinus tract',
       'No response to cold or EPT',
       'Radiograph: open apex, intact PDL, no radiolucency'
     ]
   },
   stem: 'What is the most appropriate next step for tooth 8?',
   choices: [
     'Continue periodic clinical and radiographic follow-up',
     'Start root canal treatment because cold is negative',
     'Begin apexification while the root apex stays open',
     'End follow-up visits since the tooth feels comfortable'
   ],
   answer: 0,
   fixed: false,
   ex: 'In an avulsed permanent tooth with an open apex, spontaneous pulp-space revascularization may occur, so endodontic intervention is avoided unless follow-up shows pulp necrosis and infection. Temporary loss of sensibility is common after trauma, and a negative test alone does not confirm necrosis when pain, discoloration, swelling, sinus tract, tenderness, and radiographic changes are all absent. Because inflammatory resorption can progress rapidly in children, follow-up cannot be stopped early. The tempting wrong answer is starting root canal treatment from the negative cold test alone.',
   why: [
     'Correct. Open-apex replanted teeth can revascularize, and isolated negative sensibility without signs of necrosis calls for repeat testing and radiographic monitoring.',
     'Temporary loss of sensibility is common after trauma; a lack of cold or EPT response alone is not conclusive for necrosis.',
     'Apexification is reserved for open-apex teeth only after pulp necrosis and infection are confirmed during follow-up, not prophylactically.',
     'Stopping monitoring risks missing rapid infection-related resorption; IADT advises repeat sensibility testing and radiographs at each follow-up.'
   ],
   cue: 'Open apex, isolated negative test, no necrosis signs: keep watching, do not rush into the canal.',
   refs: [
     'EN-82',
     'EN-26',
     'EN-84',
     'EN-118',
     'EN-120'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC20',
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'trauma-necrosis-signs',
   sec: 'endo-emergency',
   phase: 'fu',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0185',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Male, 18 years old',
     cc: '"I chipped my front tooth playing soccer." (2 hours ago)',
     hx: [
       'No medical conditions; takes no medications',
       'No known drug allergies; college freshman; never smoked'
     ],
     findings: [
       'BP 118/72, pulse 70; no soft-tissue lacerations',
       'Tooth 9: restorable complicated crown fracture; exposed pulp bleeds brightly',
       'Radiograph: mature root with closed apex; no root fracture',
       'After partial then full pulpotomy, brisk bleeding persists despite extended sodium hypochlorite soaking'
     ]
   },
   stem: 'What is the most appropriate next step for tooth 9?',
   choices: [
     'Cap the bleeding pulp directly with calcium silicate',
     'Extract the tooth because vital therapy failed',
     'Place a temporary filling and re-evaluate next week',
     'Proceed with pulpectomy and root canal treatment'
   ],
   answer: 3,
   fixed: false,
   ex: 'In vital pulp therapy, pulpal bleeding serves as a marker of inflammation, and hemostasis must be achieved before covering the cut pulp. When brisk bleeding persists and cannot be controlled even after extended sodium hypochlorite soaking during an attempted pulpotomy for a complicated crown fracture, pulpectomy and root canal treatment are indicated. Capping over active bleeding omits required hemostasis, and extraction is inappropriate for a restorable tooth with pulpitis. The tempting wrong answer is placing calcium silicate directly over the bleeding pulp to finish the visit.',
   why: [
     'Bleeding must stop completely after pulpotomy before placing a capping material; covering an actively bleeding exposure skips that required step.',
     'For a restorable tooth with pulpitis, root canal treatment with restoration is preferable to extraction.',
     'Sealing a temporary restoration over a still-bleeding exposed pulp leaves the inflamed exposure untreated without achieving hemostasis.',
     'Correct. When hemostasis cannot be achieved during an attempted pulpotomy on a complicated crown fracture, pulpectomy and root canal treatment are indicated.'
   ],
   cue: 'Uncontrollable pulpotomy bleeding = deeper inflammation: pivot to pulpectomy and RCT.',
   refs: [
     'EN-101',
     'EN-117',
     'EN-55',
     'EN-56',
     'EN-98'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'pulpotomy-hemostasis',
   sec: 'endo-planning',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0186',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Male, 49 years old',
     cc: '"My upper molar feels slightly tender when biting." (3 weeks)',
     hx: [
       'Hypertension; hydrochlorothiazide 25 mg daily',
       'Tooth 3 RCT 3 years ago; crown never placed',
       'No drug allergies; former smoker'
     ],
     findings: [
       'Fractured temporary with open marginal gaps',
       'Mild percussion tenderness; probing 2-3 mm; no crack',
       'Radiograph: dense, full-length fillings; new 4 mm radiolucency'
     ]
   },
   stem: 'Which factor most likely accounts for the new periapical radiolucency at tooth 3?',
   choices: [
     'Canal recontamination through coronal leakage',
     'Absence of a metal post to reinforce the root',
     'Patient age impairing apical bone regeneration',
     'Normal bone remodeling before a 5-year review'
   ],
   answer: 0,
   fixed: false,
   ex: 'A good coronal seal is as important as the root canal filling for treatment success, and temporary restorations left in place are linked with more failures because a leaking restoration can undermine an otherwise adequate canal treatment. Posts do not reinforce roots, patient age has not been shown to significantly alter outcome, and a new 4 mm radiolucency represents disease rather than healing. The tempting wrong answer is blaming normal remodeling before 5 years, misreading a new lesion as expected healing.',
   why: [
     'Correct. Open margins in a fractured long-term temporary allow coronal leakage, undermining an otherwise adequate canal filling.',
     'Posts retain a core when coronal structure is lacking; even bonded posts do not reinforce root-filled teeth.',
     'Prospective outcome data show patient age and sex do not significantly affect endodontic treatment outcomes.',
     'Radiographic success means resolution or reduction of an existing lesion; a new 4 mm radiolucency indicates post-treatment disease, not normal healing.'
   ],
   cue: 'Good root filling + fractured long-term temporary = coronal leakage can undo the seal.',
   refs: [
     'EN-92',
     'EN-95',
     'EN-114',
     'EN-116',
     'EN-111',
     'EN-110'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'coronal-seal-and-timing',
   sec: 'endo-restoration',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0187',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Female, 36 years old',
     cc: '"My lower back tooth aches deeply when chewing." (1 week)',
     hx: [
       'Seasonal allergies; cetirizine 10 mg as needed',
       'Deep composite on tooth 30, 6 years ago',
       'No drug allergies; bus driver; never smoked'
     ],
     findings: [
       'BP 122/78, pulse 72; no swelling or sinus tract',
       'Tooth 30: cold-negative; percussion-tender; probing 2-3 mm',
       'Accessing deeper pulp evokes intense dull, aching pain'
     ]
   },
   stem: 'Which explanation best accounts for the pain despite the negative cold test?',
   choices: [
     'Cold testing detects blood flow rather than nerves',
     'A-delta fibers outlast deeper central pulp hypoxia',
     'Laser Doppler flowmetry checks C-fiber conduction',
     'C fibers resist hypoxia longer than A-delta fibers'
   ],
   answer: 3,
   fixed: false,
   ex: 'Cold testing is a sensibility test that relies on superficial myelinated A-delta fibers rather than measuring blood supply. Because thick A-delta axons have higher oxygen demand, they fail early during pulpal hypoxia, yielding a falsely negative cold test while deeper unmyelinated C fibers remain viable and cause intense dull, aching pain on instrumentation. Laser Doppler flowmetry aims to assess blood flow, not nerve conduction. The tempting wrong answer reverses the survival order, assuming A-delta fibers outlast deeper C fibers.',
   why: [
     'Cold testing is a sensibility test that checks sensory nerve conduction, not blood flow; vitality tests target blood flow.',
     'This reverses pulpal neurobiology: higher-oxygen-demand A-delta fibers lose function earlier than C fibers under hypoxic conditions.',
     'Laser Doppler flowmetry attempts to measure pulpal blood flow (vitality) and has practical limits; it does not evaluate C-fiber conduction.',
     'Correct. Unmyelinated C fibers tolerate hypoxia far longer than A-delta fibers, explaining intense dull pain during deeper access after a negative cold test.'
   ],
   cue: 'Cold test silent, deep pulp hurts: A-delta quits first in hypoxia; C fibers hold on.',
   refs: [
     'EDP-9',
     'EDP-8',
     'EN-18',
     'EN-19',
     'EN-24'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC20',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'sensibility-versus-vitality',
   sec: 'endo-biology',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0188',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Female, 28 years old',
     cc: '"My top front tooth has turned gray lately." (2 months)',
     hx: [
       'Healthy; no medications or drug allergies',
       'Struck tooth 8 in a bike fall 2 years ago',
       'Graphic designer; nonsmoker'
     ],
     findings: [
       'Tooth 8: gray, percussion-tender; no cold/EPT response',
       'Periapical radiographs: intact canal; mid-root defect shifts off canal on angled view; apical radiolucency'
     ]
   },
   stem: 'Which mechanism best explains the progressing mid-root defect on tooth 8?',
   choices: [
     'Loss of predentin protection inside the canal wall',
     'Canal wall perforation from advanced cervical resorption',
     'Root-surface injury driven by an infected necrotic pulp',
     'Transient apical resorption resolving within one year'
   ],
   answer: 2,
   fixed: false,
   ex: 'A defect that shifts away from an intact canal outline on an angled radiograph is external resorption. Combined with discoloration, percussion tenderness, an apical radiolucency, and absent sensibility responses indicating pulp necrosis, this mid-root lesion represents external inflammatory resorption, which starts on the root surface and continues while the pulp remains necrotic and infected. The most tempting wrong answer is loss of predentin protection, which initiates internal rather than external inflammatory resorption.',
   why: [
     'Damage to predentin and odontoblasts initiates internal inflammatory resorption inside the canal, but this defect shifts off an intact canal outline.',
     'Advanced external cervical resorption can perforate the canal wall, whereas this lesion lies mid-root and leaves the canal outline intact.',
     'Correct. External inflammatory resorption starts at the root surface and persists because an infected, necrotic pulp sustains the inflammatory process.',
     'Transient apical resorption sits at the apex and typically resolves spontaneously within a year, unlike a mid-root defect with necrotic pulp signs.'
   ],
   cue: 'Shifts off canal + necrotic signs = external inflammatory resorption sustained by infection.',
   refs: [
     'EN-80',
     'EN-81',
     'EN-79',
     'EN-118'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC20',
   cc2: [
     'CC6'
   ],
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'resorption-internal-external',
   sec: 'endo-biology',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0189',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Male, 22 years old',
     cc: '"I bumped my front tooth playing soccer." (10 days)',
     hx: [
       'Healthy; no medications or drug allergies',
       'No displacement, swelling, or bleeding at injury',
       'Graduate student; nonsmoker'
     ],
     findings: [
       'Teeth 7, 9: brief cold response; normal percussion',
       'Tooth 8: normal color, firm; no cold/EPT response; normal percussion and palpation',
       'Periapical image: normal PDL, no fracture or lesion'
     ]
   },
   stem: 'With adjacent control teeth tested first, which conclusion fits tooth 8?',
   choices: [
     'Pulp necrosis is confirmed; start root canal therapy soon',
     'Negative cold testing proves absent pulpal blood supply',
     'Laser Doppler flowmetry replaces routine sensibility testing',
     'Results are inconclusive; retest at follow-up appointments'
   ],
   answer: 3,
   fixed: false,
   ex: 'Testing adjacent and contralateral teeth establishes a baseline, yet temporary loss of nerve response is common after dental trauma, so negative sensibility tests alone do not prove pulp necrosis. Clinicians combine history, exam, and radiographs and repeat testing at follow-up visits to track change. The most tempting wrong answer is confirming pulp necrosis right away, which ignores post-trauma sensibility shock.',
   why: [
     'A single negative cold or EPT finding in a recently traumatized tooth cannot establish necrosis, especially with no other clinical or radiographic signs.',
     'Cold and electric tests are sensibility tests measuring sensory nerve response; they do not directly detect or measure pulp blood flow.',
     'Laser Doppler flowmetry assesses blood flow but carries practical limitations, such as signal contamination, and has not displaced sensibility tests routinely.',
     'Correct. Because temporary loss of sensibility is common after trauma, findings remain inconclusive and require repeat clinical and radiographic follow-up.'
   ],
   cue: 'Recent trauma + lone negative test = retest later; sensibility is not blood flow.',
   refs: [
     'EN-23',
     'EN-26',
     'EN-82',
     'EN-18',
     'EN-19',
     'EN-17'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC20',
   cc2: [
     'CC6'
   ],
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'test-sequence-and-controls',
   sec: 'endo-tests',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0190',
   lec: 'endo',
   type: 'mcq',
   fmt: 'except',
   stem: 'Each of the following statements about apical testing and imaging for suspected apical periodontitis is accurate EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Radiopaque canal or apical materials can reduce CBCT accuracy',
     'Normal PDL width rules out symptomatic apical periodontitis',
     'Percussion and palpation test apical tissues, not pulp sensibility',
     'CBCT may be added when periapical imaging leaves diagnostic doubt'
   ],
   answer: 1,
   fixed: false,
   ex: 'Symptomatic apical periodontitis produces pain on biting, percussion, or palpation, yet early stages may show a normal-width periodontal ligament space with no radiolucency, so normal imaging does not exclude it. The other statements match AAE diagnostic terms and ESE S3 imaging guidance. The most tempting wrong answer is that radiopaque materials reduce CBCT accuracy, which is true under the ESE S3 summary.',
   why: [
     'True statement. Under the ESE S3 summary, radiopaque materials in the root canal or periapical area can lower CBCT accuracy.',
     'Correct. This is the exception because symptomatic apical periodontitis can appear early with a normal-width PDL space and no apical radiolucency.',
     'True statement. AAE terminology specifies that percussion and palpation assess the apical tissues rather than sensory pulp sensibility.',
     'True statement. Periapical radiography is routine first-line imaging, and CBCT may be added case by case when diagnosis remains in doubt.'
   ],
   cue: 'Early symptomatic apical periodontitis can still have a normal-width PDL space.',
   refs: [
     'EN-97',
     'EN-29',
     'EN-27',
     'EN-21',
     'EN-38'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC20',
   cc2: [
     'CC6'
   ],
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'apical-tests-and-imaging',
   sec: 'endo-tests',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0191',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Male, 34 years old',
     cc: '"Cold water gives my upper tooth a quick twinge." (3 weeks)',
     hx: [
       'No medical conditions; takes no medications',
       'No spontaneous pain or sleep disruption',
       'No known drug allergies',
       'High school teacher; does not smoke'
     ],
     findings: [
       'Tooth 13: cold gives brief pain fading in seconds; normal percussion and palpation',
       'Bitewing radiograph: defective amalgam margin with moderate caries well short of the pulp; normal apical tissues'
     ]
   },
   stem: 'Under ADA 2023 guidance, which management plan best fits tooth 13?',
   choices: [
     'Non-selective removal to hard dentin with final restoration',
     'Selective removal, restoration, and follow-up reassessment',
     'Root canal treatment followed by a definitive restoration',
     'Observation only, with repeat cold testing at recall'
   ],
   answer: 1,
   fixed: false,
   ex: "Stimulus-evoked cold pain that fades within seconds, without spontaneous pain, percussion tenderness, or radiographic apical change, indicates reversible pulpitis rather than asymptomatic irreversible pulpitis, because the moderate lesion is well short of the pulp. Management removes the cause—using ADA 2023's preferred selective carious tissue removal for moderate vital lesions—restores the tooth, and reassesses to confirm return to normal. The most tempting wrong answer is non-selective removal, which removes more dentin than ADA recommends for a moderate lesion.",
   why: [
     'For moderate carious lesions in vital permanent teeth, ADA 2023 suggests prioritizing selective carious tissue removal over non-selective removal to hard dentin.',
     'Correct. Reversible pulpitis calls for conservative removal of the cause—selective caries removal and restoration—followed by reassessment to confirm resolution.',
     'Root canal treatment targets irreversible pulpitis or necrosis, not reversible pulpitis with a moderate lesion well short of the pulp.',
     'Dentinal sensitivity can mimic reversible pulpitis, yet active moderate caries under a defective margin requires restorative removal of the cause rather than watching alone.'
   ],
   cue: 'Quick cold fade + moderate caries = reversible pulpitis: selective removal, restore, reassess.',
   refs: [
     'EN-3',
     'EN-31',
     'EN-33',
     'RST-3',
     'RST-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   cc2: [
     'CC20'
   ],
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'reversible-versus-asymptomatic-irreversible',
   sec: 'endo-pulpal-dx',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0192',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Female, 52 years old',
     cc: '"It hurts when I chew on my lower right molar." (5 days)',
     hx: [
       'Hypertension; lisinopril 10 mg daily',
       'Root canal and crown on tooth 30 done 6 years ago',
       'No known drug allergies',
       'Accountant; does not smoke'
     ],
     findings: [
       'Tooth 30: no cold or EPT response; moderate pain to percussion and biting; no swelling or sinus tract',
       'Periapical radiograph: obturated canals; normal-width PDL space; no radiolucency'
     ]
   },
   stem: 'Which pair of AAE diagnoses best describes tooth 30?',
   choices: [
     'Previously treated; symptomatic apical periodontitis',
     'Previously treated; normal apical tissues',
     'Pulp necrosis; symptomatic apical periodontitis',
     'Previously initiated therapy; acute apical abscess'
   ],
   answer: 0,
   fixed: false,
   ex: 'Each tooth receives both a pulpal and an apical AAE diagnosis. Obturated canals classify the tooth as previously treated regardless of nonresponsive sensibility tests, while painful percussion and biting confirm symptomatic apical periodontitis even when an early radiograph still shows a normal-width PDL space. The most tempting wrong answer is previously treated with normal apical tissues, chosen by relying on the normal radiograph while overlooking percussion tenderness.',
   why: [
     'Correct. Obturated canals indicate previously treated, and biting plus percussion pain indicate symptomatic apical periodontitis even without a radiolucency.',
     'Normal apical tissues must not be tender to percussion or palpation; early symptomatic apical periodontitis can still display a normal-width PDL space.',
     'Pulp necrosis applies to untreated teeth with dead pulp, whereas these canals are already obturated with root filling material.',
     'Previously initiated therapy means partial treatment without obturation, and acute apical abscess presents with rapid onset, swelling, and pus formation.'
   ],
   cue: 'Obturated = previously treated; percussion pain = symptomatic apical periodontitis even with normal PDL.',
   refs: [
     'EN-15',
     'EN-35',
     'EN-34',
     'EN-36',
     'EN-7',
     'EN-8',
     'EN-21',
     'EN-38',
     'EN-40'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC20',
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'diagnosis-pair-pulpal-apical',
   sec: 'endo-pulpal-dx',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0193',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Male, 42 years old',
     cc: '"I heard root canals mostly fail—what are my real odds?" (1 week)',
     hx: [
       'No medical conditions; takes no medications',
       'No known drug allergies',
       'School bus driver; does not smoke'
     ],
     findings: [
       'Tooth 19: restorable crown; no cold or EPT response; mild percussion tenderness',
       'Periapical radiograph: 6 mm apical radiolucency; probing depths 2-3 mm'
     ]
   },
   stem: 'When counseling with Ng et al. outcome reviews, which statement about primary root canal treatment is accurate?',
   choices: [
     'Tooth survival exceeds strict clinical-radiographic success',
     'Strict radiographic success exceeds long-term tooth survival',
     'Larger preoperative lesions improve expected success rates',
     'Older patient age significantly lowers treatment outcome'
   ],
   answer: 0,
   fixed: false,
   ex: 'Saving a restorable tooth with apical periodontitis via root canal therapy and restoration beats extraction, so patients deserve accurate outcome definitions. In the Ng et al. reviews, tooth survival is higher than strict success because survival counts any retained tooth without further intervention regardless of disease status, whereas strict success demands complete resolution of the periapical radiolucency. The most tempting wrong answer is assuming older age lowers outcome, which has not been demonstrated.',
   why: [
     'Correct. Tooth survival (retention without further intervention) consistently exceeds strict success, which requires complete radiolucency resolution and no signs of disease.',
     'This reverses the relationship: strict criteria are the hardest threshold to meet, so strict radiographic success is lower than tooth survival.',
     'A larger preoperative periapical lesion predicts a less favorable outcome, not an improved chance of success.',
     'Neither patient age nor sex significantly changes treatment outcome.'
   ],
   cue: 'Survival beats loose beats strict; big lesion hurts odds, age and sex do not.',
   refs: [
     'EN-109',
     'EN-110',
     'EN-111',
     'EN-98'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   cc2: [
     'CC20'
   ],
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'keep-restorable-tooth',
   sec: 'endo-planning',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0194',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Male, 8 years old',
     cc: '"His front tooth was knocked out on grass." (30 minutes)',
     hx: [
       'Healthy; no medications or drug allergies',
       'Dry 10 minutes; milk-rinsed, replanted; third grader'
     ],
     findings: [
       'Tooth 9 (permanent): seated; 2-week passive flexible splint',
       'No cold/EPT response today; no swelling or sinus tract',
       'Periapical image: wide-open apex, thin walls'
     ]
   },
   stem: 'Under IADT 2020, which endodontic plan is best for tooth 9?',
   choices: [
     'Initiate root canal treatment within two weeks of replantation',
     'Place a calcium silicate apical plug at the next visit',
     'Extract tooth 9 instead of maintaining a replanted tooth',
     'Monitor closely; treat only if necrosis and infection develop'
   ],
   answer: 3,
   fixed: false,
   ex: 'A freshly replanted permanent tooth with an open apex and short extra-oral dry time (under 60 minutes) may undergo spontaneous pulp-space revascularization, so IADT advises avoiding root canal treatment unless follow-up shows pulp necrosis and infection. Early negative sensibility tests are unreliable after trauma and in immature teeth with incomplete Raschkow plexus maturation, while close follow-up catches rapid inflammatory resorption in children. The most tempting wrong answer is starting root canal treatment within two weeks, which applies to closed-apex avulsions.',
   why: [
     'Starting root canal treatment within two weeks is the IADT recommendation for a replanted avulsed permanent tooth with a closed apex, not an open apex.',
     'A calcium silicate apical plug is considered after pulp necrosis is diagnosed in an immature tooth, not acutely after rapid replantation with 10 minutes dry.',
     'Primary teeth are not replanted, but tooth 9 is a permanent tooth replanted quickly where spontaneous revascularization may occur.',
     'Correct. With an open apex and dry time under 60 minutes, avoid root canal treatment unless follow-up demonstrates pulp necrosis and infection.'
   ],
   cue: 'Avulsed open apex (<60 min dry): wait and watch closely; closed apex: RCT within 2 weeks.',
   refs: [
     'EN-84',
     'EN-83',
     'EN-117',
     'EN-119',
     'EN-102',
     'EN-82',
     'ERP-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   cc2: [
     'CC17'
   ],
   fk: 'FK6',
   cog: 3,
   diff: 3,
   concept: 'necrotic-immature-tooth',
   sec: 'endo-planning',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0195',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Female, 36 years old',
     cc: '"My front tooth darkened and aches when I bite." (3 weeks)',
     hx: [
       'Healthy; no medications or drug allergies',
       'Bumped tooth 8 on a doorframe 10 years ago',
       'Florist; nonsmoker'
     ],
     findings: [
       'Tooth 8: percussion-tender; no cold/EPT response',
       'Periapical image: blunted apex, apical resorption, radiolucency',
       'Apex locator readings jump erratically during access'
     ]
   },
   stem: 'Which working length approach is most appropriate for tooth 8?',
   choices: [
     'Use a radiograph; resorption may erase the constriction',
     'Advance past the apex until the locator stabilizes',
     'Instrument directly to the visible radiographic apex',
     'Rely solely on the locator without verifying radiographs'
   ],
   answer: 0,
   fixed: false,
   ex: "Although an electronic apex locator usually finds the apical constriction more accurately than a radiograph, open apices and apical resorption can eliminate that constriction and produce erratic readings. In that situation, a verifying working length radiograph guides stopping roughly half to one millimeter short of the anatomical apex, AAE's empirical target. The most tempting wrong answer is preparing to the radiographic apex, which ignores that the intended end point lies short of the apex.",
   why: [
     'Correct. With apical resorption or an open apex, the apical constriction may be lost, so a radiograph is needed alongside erratic apex locator readings.',
     'Advancing past the apex extends beyond the intended termination and does not restore a lost constriction; preparation ends short of the anatomical apex.',
     'The ideal end of canal preparation sits empirically 0.5-1.0 mm shy of the anatomical apex, not directly at the radiographic apex.',
     'Verifying radiographs are still used with electronic apex locators, especially when resorption or inconsistent readings compromise accuracy.'
   ],
   cue: 'Open apex or resorption can erase the constriction -> verify working length with a radiograph.',
   refs: [
     'EN-72',
     'EN-73'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'working-length-and-apex-locator',
   sec: 'endo-access',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0196',
   lec: 'endo',
   type: 'mcq',
   fmt: 'not',
   stem: 'A clinician considers switching irrigants to lower the risk of sodium hypochlorite extrusion injury. Which statement about endodontic irrigants is NOT accurate?',
   choices: [
     'EDTA chelates calcium to clear the smear layer without tissue dissolution',
     'Chlorhexidine kills bacteria without dissolving tissue or removing smear layer',
     'Higher sodium hypochlorite concentration increases both dissolution and toxicity',
     'Chlorhexidine alone replaces both sodium hypochlorite and EDTA safely'
   ],
   answer: 3,
   fixed: false,
   ex: 'Extrusion toxicity is managed by controlled delivery—rubber dam, loose needle kept about 2 mm short of working length, back-and-forth motion, and gentle pressure—rather than substituting chlorhexidine alone. Chlorhexidine provides antimicrobial action but cannot dissolve organic tissue or remove the smear layer, so it cannot replace sodium hypochlorite and EDTA. The most tempting wrong answer is that higher sodium hypochlorite concentration raises toxicity, which is true because concentration increases both tissue dissolution and toxicity.',
   why: [
     "True statement. EDTA acts as a calcium chelator that removes inorganic debris and the smear layer but lacks sodium hypochlorite's organic tissue dissolution.",
     'True statement. Chlorhexidine is antimicrobial but neither dissolves organic tissue nor removes the smear layer.',
     'True statement. Higher concentration, temperature, volume, and exposure time all increase both organic tissue dissolution and toxicity of sodium hypochlorite.',
     'Correct. Because chlorhexidine cannot dissolve tissue or clear the smear layer, it cannot replace sodium hypochlorite and EDTA.'
   ],
   cue: 'Prevent NaOCl extrusion with technique—CHX cannot dissolve tissue or clear the smear layer.',
   refs: [
     'EN-74',
     'EN-77',
     'EN-76',
     'EN-75'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   fk: 'FK1',
   cog: 1,
   diff: 2,
   concept: 'hypochlorite-extrusion-prevention',
   sec: 'endo-access',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0197',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Female, 38 years old',
     cc: '"A file broke during my root canal, and I feel fine." (2 weeks)',
     hx: [
       'No medical conditions; takes no medications',
       'No known drug allergies',
       'Public librarian; does not smoke'
     ],
     findings: [
       'Tooth 20: asymptomatic; normal percussion and palpation; probing depths 2-3 mm',
       'Periapical radiograph: small separated fragment completely bypassed; canal filled to working length; baseline apical radiolucency present'
     ]
   },
   stem: 'How does the bypassed fragment affect the expected prognosis and immediate plan for tooth 20?',
   choices: [
     'Less predictable outcome; refer now for apical surgery',
     'Poor prognosis; extract tooth 20 and place an implant',
     'No negative effect on outcome; monitor at recalls',
     'Same risk as mid-root perforation; operate immediately'
   ],
   answer: 2,
   fixed: false,
   ex: 'A separated instrument that is successfully removed or bypassed has no negative effect on treatment outcome, even when a baseline apical radiolucency is present; outcome becomes less predictable only when the fragment can be neither removed nor bypassed alongside a lesion. Surgical treatment by an endodontic specialist is reserved for procedural errors that nonsurgical care cannot correct. The most tempting wrong answer is referring for apical surgery right away, confusing a bypassed fragment with an uncorrectable obstruction.',
   why: [
     'Outcome becomes less predictable and specialist surgery may be indicated when a separated instrument cannot be removed or bypassed, not after complete bypassing.',
     'Neither a bypassed fragment nor persistent disease automatically necessitates extraction; monitoring is appropriate when obturation reached working length.',
     'Correct. Removing or bypassing a separated instrument eliminates its negative outcome effect, so standard clinical and radiographic recall follows.',
     'Mid-root and coronal perforations significantly reduce treatment success, unlike a separated instrument that was successfully bypassed.'
   ],
   cue: 'Removed or bypassed = no outcome penalty; uncorrectable + lesion = specialist surgery.',
   refs: [
     'EN-108',
     'EN-88',
     'EN-107',
     'EN-112',
     'EN-91'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   cc2: [
     'CC20'
   ],
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'uncorrectable-error-referral',
   sec: 'endo-errors',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0198',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Female, 39 years old',
     cc: '"How likely are these root canals to work?" (consult)',
     hx: [
       'Hypothyroidism; levothyroxine 50 mcg daily',
       'Tooth 14: pulp necrosis, 4 mm periapical lesion',
       'Tooth 30: prior root canal, persistent lesion; considering retreatment',
       'No drug allergies; accountant'
     ],
     findings: [
       'Tooth 14: no cold response; tender to percussion',
       'Tooth 30: intact crown; probing 2-3 mm'
     ]
   },
   stem: 'Based on systematic reviews by Ng et al., which statement accurately compares expected outcomes?',
   choices: [
     'Primary treatment shows higher strict than loose success',
     'Tooth survival falls below strict radiographic success',
     'Nonsurgical retreatment nears strict primary success',
     'Primary treatment stays under half by strict criteria'
   ],
   answer: 2,
   fixed: false,
   ex: 'In systematic reviews by Ng et al., primary root canal treatment achieves roughly 75% success under strict criteria and 85% under loose criteria, while nonsurgical retreatment achieves about 77%—nearly matching strict primary success. Loose criteria yield higher rates than strict criteria because shrinking lesions count alongside resolved ones, and tooth survival exceeds strict success because retained teeth count whether or not disease has healed. The tempting wrong choice claims survival falls below strict success, confusing persistent radiographic lesions with tooth loss.',
   why: [
     'Strict criteria require full resolution of the lesion, whereas loose criteria also accept reduction, so loose success exceeds strict success (about 85% versus 75% in Ng et al.).',
     'Tooth survival counts any retained tooth with no further intervention regardless of disease status, so survival exceeds strict success in Ng et al. rather than falling below it.',
     'Correct. Ng et al. report roughly 77% success for nonsurgical retreatment and about 75% strict success for primary root canal treatment, placing both near the same rate.',
     'Ng et al. report roughly 75% success for primary root canal treatment under strict criteria, well above half.'
   ],
   cue: 'Strict (~75%) and retreatment (~77%) sit close; loose (~85%) and survival sit higher.',
   refs: [
     'EN-109',
     'EN-110'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'outcome-measures-and-rates',
   sec: 'endo-outcomes',
   phase: 'fu',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0199',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Male, 62 years old',
     cc: `"It doesn't hurt, so I guess we're done." (recall)`,
     hx: [
       'Hyperlipidemia; atorvastatin 20 mg daily',
       'Root canal on tooth 18 four years ago; baseline lesion 4 mm',
       'Crown placed promptly; no drug allergies',
       'Retired plumber; never smoked'
     ],
     findings: [
       'Tooth 18: no pain or swelling; intact crown',
       'Probing depths 2-3 mm; no mobility',
       'Periapical radiograph: radiolucency now measures 6 mm'
     ]
   },
   stem: 'What is the most appropriate next step?',
   choices: [
     'Assess the cause and discuss options with the patient',
     'Extract tooth 18 promptly since the lesion grew larger',
     'Discharge from follow-up since the tooth causes no pain',
     'Continue periodic radiographs since healing can be slow'
   ],
   answer: 0,
   fixed: false,
   ex: "A periapical lesion that has enlarged from 4 mm to 6 mm four years after treatment signals progressing post-treatment disease, not slow or uncertain healing. Even without pain, discharge or passive watching is inappropriate; the dentist should evaluate clinically and with imaging to find the cause, then discuss options such as nonsurgical retreatment, apical surgery, specialist referral, or extraction with the patient's preferences and prognosis in mind. The tempting wrong answer is continued periodic radiographs, which fits a shrinking lesion at one year rather than a lesion growing larger at four years.",
   why: [
     'Correct. Persistent or enlarging disease calls for clinical and radiographic evaluation of the cause and shared discussion of retreatment, surgery, specialist referral, or extraction.',
     'Ongoing post-treatment disease does not mandate tooth removal; investigate the cause and review tooth-saving options and patient preferences first.',
     'Absence of pain does not equal radiographic healing; the enlarged lesion indicates persistent disease that cannot be discharged.',
     'Extended monitoring fits uncertain healing or a shrinking lesion, not a radiolucency that has clearly grown larger at four years.'
   ],
   cue: 'Shrinking lesion: watch longer; growing lesion: find the cause and review options.',
   refs: [
     'EN-112',
     'EN-90',
     'EN-91',
     'EN-110'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'follow-up-schedule',
   sec: 'endo-outcomes',
   phase: 'fu',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-endo-0200',
   lec: 'endo',
   type: 'mcq',
   pbox: {
     patient: 'Male, 47 years old',
     cc: '"I want this tooth crowned before it splits." (restoration)',
     hx: [
       'Seasonal allergies; cetirizine 10 mg daily',
       'Root canal on tooth 3 completed two weeks ago',
       'Prior MOD composite; both marginal ridges lost',
       'No drug allergies; engineer'
     ],
     findings: [
       'Tooth 3: no symptoms; probing depths 2-3 mm',
       'Deep pulp chamber; intact buccal and palatal walls',
       'Radiograph: dense root fillings to length, three roots'
     ]
   },
   stem: 'Which restorative plan is most appropriate for tooth 3?',
   choices: [
     'Bonded fiber post to reinforce root, with cuspal coverage',
     'Pulp-chamber bonded core, no post, with cuspal coverage',
     'Pulp-chamber bonded core, no post, no cuspal coverage',
     'Metal post past two-thirds of root, with cuspal coverage'
   ],
   answer: 1,
   fixed: false,
   ex: 'Posts do not reinforce root-filled teeth—even adhesively luted fiber posts cannot strengthen dentin, and cutting a post space weakens the root. A post is indicated only when coronal loss leaves the core needing canal retention; in a molar with a deep pulp chamber and intact buccal and palatal walls, an adhesive core retained in the chamber avoids unnecessary dentin removal, and loss of both marginal ridges strongly calls for cuspal coverage. The tempting wrong answer is the bonded fiber post, chosen under the misconception that bonding a flexible post strengthens the tooth.',
   why: [
     'Even an adhesively bonded fiber post fails to strengthen a root; drilling a post space sacrifices radicular dentin and reduces structural strength.',
     'Correct. The deep pulp chamber can retain a bonded core without a post, preserving dentin, while cuspal coverage addresses the lost marginal ridges.',
     'Skipping a post preserves dentin, but leaving a root-filled molar without cuspal coverage after losing both marginal ridges raises fracture and failure risk.',
     'A metal post does not reinforce the root, is roughly ten times stiffer than dentin (raising fracture risk), and extending past two-thirds of the root increases apical stress.'
   ],
   cue: 'Chamber holds the core? Skip the post, save the dentin, cover the cusps.',
   refs: [
     'EN-116',
     'PCR-1',
     'PCR-2',
     'PCR-3',
     'PCR-4',
     'EN-115'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC28',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'posts-do-not-reinforce',
   sec: 'endo-restoration',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
];

const cases = [
  { id: 'c-endo-0001', units: ['endo'],
    box: { patient: 'Male, 34 years old', cc: '"My lower back tooth keeps me up at night." (3 days)',
      hx: ['No medical conditions', 'Takes no medications', 'Large occlusal restoration on tooth 30, placed 2 years ago', 'No known drug allergies',
        'Electrician; does not smoke'],
      findings: ['BP 118/76, pulse 76; temperature 36.8 °C (98.2 °F)',
        'Tooth 30: cold produces sharp pain that persists well after the stimulus is removed; adjacent and contralateral teeth: brief response that fades',
        'Tooth 30: tender to percussion; palpation normal; probing depths 2-3 mm',
        'Periapical radiograph: deep restoration close to the pulp; slightly widened apical PDL space',
        'No swelling'] },
    stim: [], items: ['b-endo-0101', 'b-endo-0102', 'b-endo-0103', 'b-endo-0104', 'b-endo-0105'], beats: {}, added: ADDED, checked: R2 },

  { id: 'c-endo-0002', units: ['endo'],
    box: { patient: 'Female, 46 years old', cc: '"My gum is swollen above my front tooth, and it throbs." (2 days)',
      hx: ['Hypertension', 'Lisinopril 10 mg daily', 'Tooth 8 was hit by a ball years ago and has slowly darkened', 'No known drug allergies',
        'Teacher; never smoked'],
      findings: ['BP 132/84, pulse 72; temperature 37.0 °C (98.6 °F)',
        'Localized fluctuant swelling of the labial gingiva over the apex of tooth 8; no sinus tract or drainage; no facial swelling; no enlarged lymph nodes; opens normally',
        'Tooth 8: darker than its neighbors; intact crown with no caries or restorations; no response to cold or EPT; very tender to percussion; probing depths 2-3 mm; not mobile',
        'Teeth 7 and 9: normal brief response to cold; not tender',
        'Periapical radiograph: periapical radiolucency at tooth 8'] },
    stim: [], items: ["b-endo-0106", "b-endo-0107", "b-endo-0108", "b-endo-0172", "b-endo-0110"], beats: {}, added: ADDED, checked: { on: '2026-12-22', by: 'verify', round: 4 } },

  { id: 'c-endo-0003', units: ['endo'],
    box: { patient: 'Male, 29 years old', cc: '"My face is swollen, my tooth throbs and I feel sick." (2 days)',
      hx: ['No medical conditions', 'Takes no medications', 'Tooth 19 broke months ago; he has put off seeing a dentist',
        'Allergy: amoxicillin (hives, as a child)', 'Line cook; smokes 10 cigarettes a day'],
      findings: ['Temperature 38.6 °C (101.5 °F); pulse 96; BP 128/82; reports malaise',
        'Tender, enlarged left submandibular lymph nodes',
        'Firm swelling of the left lower face; maximal opening 42 mm; swallowing and breathing normal',
        'Tooth 19: carious exposure; no response to cold; tender to percussion',
        'Periapical radiograph: periapical radiolucency at tooth 19'] },
    stim: [], items: ['b-endo-0111', 'b-endo-0112', 'b-endo-0113', 'b-endo-0114'], beats: {}, added: ADDED, checked: R4 },

  { id: 'c-endo-0004', units: ['endo'],
    box: { patient: 'Female, 52 years old', cc: '"It hurts when I chew on the left, and sometimes when I let go." (6 weeks)',
      hx: ['Migraine; sumatriptan as needed', 'Clenches her teeth at night; no night guard', 'Large MOD amalgam on tooth 14, placed 12 years ago',
        'No known drug allergies', 'Pharmacist; never smoked'],
      findings: ['BP 118/74, pulse 70',
        'Tooth 14: brief response to cold that fades, like the adjacent teeth; not tender to percussion',
        'Biting on one cusp at a time: the pain is reproduced on the mesiopalatal cusp of tooth 14',
        'A heavy occlusal contact marks the distobuccal cusp of tooth 14',
        'Probing depths 2-3 mm around tooth 14',
        'Bitewing and periapical radiographs: no caries; no apical change'] },
    stim: [], items: ["b-endo-0173", "b-endo-0116", "b-endo-0117", "b-endo-0118"], beats: {}, added: ADDED, checked: { on: '2026-12-22', by: 'verify', round: 3 } },

  { id: 'c-endo-0005', units: ['endo'],
    box: { patient: 'Male, 61 years old', cc: '"Just here for my checkup; nothing hurts." (recall visit)',
      hx: ['Type 2 diabetes; HbA1c 6.9% last month', 'Metformin 500 mg twice daily', 'Hyperlipidemia; atorvastatin 20 mg daily',
        'Root canal treatment of tooth 3 six years ago; crown with intact margins', 'No known drug allergies', 'Retired accountant; former smoker'],
      findings: ['BP 134/82, pulse 70',
        'Tooth 3: no response to cold or EPT; not tender to percussion or palpation; no sinus tract; probing depths 2-3 mm',
        'Periapical radiograph: root filling in three canals, one in each root; a 4 mm periapical radiolucency at the mesiobuccal root'] },
    stim: [], items: ['b-endo-0119', 'b-endo-0120', 'b-endo-0121', 'b-endo-0122', 'b-endo-0123'], beats: {}, added: ADDED, checked: R3 },

  { id: 'c-endo-0006', units: ['endo'],
    box: { patient: 'Male, 17 years old', cc: '"My front tooth got knocked out playing basketball." (40 minutes ago)',
      hx: ['No medical conditions; no medications', 'Tetanus immunization up to date', 'No known drug allergies', 'High school student; plays on the school team'],
      findings: ['The coach put the tooth in a cup of milk within about 5 minutes of the injury; it has been in the milk since',
        'Tooth 8: out of its socket; no alveolar fracture felt or seen',
        'The avulsed tooth: intact, with a fully formed root and a closed apex',
        'Tooth 9: in position; not displaced; tender to percussion; slight mobility; brief response to cold',
        'No other injuries'] },
    stim: [], items: ['b-endo-0124', 'b-endo-0125', 'b-endo-0126', 'b-endo-0127', 'b-endo-0128'], beats: {}, added: ADDED, checked: R5 },

  { id: 'c-endo-0007', units: ['endo'],
    box: { patient: 'Female, 58 years old', cc: '"I get jolts of pain in my upper right teeth when I brush." (4 months)',
      hx: ['Hypothyroidism; levothyroxine 75 mcg daily', 'Osteopenia; calcium and vitamin D',
        'Two restorations on the upper right replaced last month; the pain continued', 'No known drug allergies', 'Librarian; never smoked'],
      findings: ['BP 126/80, pulse 68',
        'Each attack is sharp, lasts a few seconds and can be set off by lightly touching her right upper lip',
        'Upper right teeth: brief response to cold that fades, like the left side; not tender to percussion or palpation; probing depths 2-3 mm; no exposed root surfaces or cervical lesions',
        'Bitewing and periapical radiographs: no caries; no apical change; restorations well adapted'] },
    stim: [], items: ["b-endo-0129", "b-endo-0174", "b-endo-0175"], beats: {}, added: '2026-12-21', checked: { on: '2026-12-22', by: 'verify', round: 2 } },

  { id: 'c-endo-0008', units: ['endo'],
    box: { patient: 'Female, 24 years old', cc: '"My back tooth throbs on its own." (2 days)',
      hx: ['Seasonal allergies; loratadine 10 mg as needed', 'Deep mesio-occlusal-distal caries on tooth 19, diagnosed 6 months ago and not yet treated',
        'No known drug allergies', 'Graduate student; does not smoke'],
      findings: ['BP 112/70, pulse 74',
        'Tooth 19: cold produces pain that lingers; not tender to percussion or palpation; probing depths 2-3 mm',
        'Periapical radiograph: caries reaching the pulp; normal apical PDL space and lamina dura; mature roots with closed apices',
        'Tooth 19: restorable once the caries is removed'] },
    stim: [], items: ["b-endo-0132", "b-endo-0133", "b-endo-0176", "b-endo-0177", "b-endo-0136"], beats: {}, added: ADDED, checked: { on: '2026-12-22', by: 'verify', round: 2 } },
];

module.exports = { items, cases };
