// Local anesthesia, sedation and pain control (U14). Retired IDs remain in the registry.
// Keys follow the FDA labels on DailyMed, the ADA's 2025 sedation guideline, the AAPD's local anesthesia
// and nitrous oxide best practices (named in the stem) and the cited reviews; every key traces to the fact ids in `refs`.
const ADDED = '2026-12-10';
// The second question for each concept, checked before joining the hub.
const QB03R6 = { on: '2026-12-30', by: 'claude checker x2, stage 4b (verify/qb-03-r5, r6, r6b)', round: 6 };
const QB03R7 = { on: '2026-12-30', by: 'claude checker x2, stage 4b (verify/qb-03-r7, r7b)', round: 7 };
const SECOND1 = { on: '2026-12-29', by: 'claude checker, stage 4 (verify/anes-second-r1; twice if high-risk)', round: 1 };
const SECOND2 = { on: '2026-12-29', by: 'claude checker x2, stage 4b (verify/anes-second-r2)', round: 2 };
const SECOND3 = { on: '2026-12-29', by: 'claude checker x2, stage 4b (verify/anes-second-r3)', round: 3 };
const CHECKED_ON = '2026-12-10';
const R1x1 = { on: CHECKED_ON, by: 'claude checker x1, stage 4 (verify/anes-r1; not high-risk)', round: 1 };
const R1x2 = { on: CHECKED_ON, by: 'claude checker x2, stage 4 (verify/anes-r1)', round: 1 };
const R2 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/anes-r2)', round: 2 };
const R3 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/anes-r3)', round: 3 };
const R5 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/anes-r5)', round: 5 };
const QB05D = { on: '2026-12-30', by: 'claude checker x2, stage 4b (verify/qb-05-r4, r4b)', round: 4 };
const QB09_1 = { on: '2026-12-31', by: 'verify', round: 1 };
const BASE = {
  lec: 'anes', type: 'mcq',
  ov: { inbde: 'DoD2018/CG2026' },
  added: ADDED, checked: null
};
const BASE09 = { ...BASE, added: '2026-12-31' };

const items = [

  // ---------- c-anes-0001: an adult hot tooth 30 with an incomplete block ----------
  { ...BASE, id: 'b-anes-0102', case: 'c-anes-0001', phase: 'tx', checked: R3,
    stem: 'Before the first injection, based on the label for 2% lidocaine with epinephrine 1:100,000, what is his upper limit for lidocaine, in mg, at one visit?',
    choices: ['262 mg',
      '361 mg',
      '500 mg',
      '574 mg'],
    answer: 2, fixed: true,
    calc: "min(F['LA-1'].lidocaine_2_epi.max_mg_kg * 82, F['LA-1'].lidocaine_2_epi.max_mg)",
    ex: 'The lidocaine label sets two limits, 7 mg/kg and a total kept below 500 mg, and the lower one applies. At 82 kg, 7 x 82 = 574 mg, which is above 500 mg, so the 500-mg total is his upper limit. The tempting wrong answer is 574 mg, the weight-based figure with the 500-mg total forgotten. The 500 mg is the lidocaine limit, not a cartridge target: with epinephrine 1:100,000, the 0.2-mg epinephrine maximum commonly given for a healthy adult is reached first, at about 20 mL (roughly 11 cartridges).',
    why: ['Multiplies 3.2 by his weight in kilograms (3.2 x 82 = 262), but 3.2 mg is the per-pound limit; per kilogram it is 7 mg.',
      'Uses 4.4 mg/kg (4.4 x 82 = 361), the AAPD\'s pediatric maximum for lidocaine; the label\'s limit is 7 mg/kg, with the total kept below 500 mg.',
      'Correct. 7 mg/kg x 82 kg = 574 mg, which is above the label\'s 500-mg total, so the lower limit, 500 mg, applies.',
      '7 mg/kg x 82 kg = 574 mg, but the label also keeps the total below 500 mg, and the lower of the two limits wins.'],
    cue: 'Lidocaine: 7 mg/kg, but under 500 mg in all; above about 71 kg, the 500-mg total is the limit.',
    refs: ['LA-1', 'LA-5', 'VC-1'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'la-max-dose-calc', sec: 'anes-max-doses', hy: 'Two limits can apply: mg/kg and an absolute total; the lower wins.' },

  { ...BASE, id: 'b-anes-0101', case: 'c-anes-0001', phase: 'tx', checked: R3,
    stem: 'Ten minutes after an inferior alveolar nerve block with 2% lidocaine with epinephrine 1:100,000, his lower lip and tongue are numb, but he feels sharp pain as access to tooth 30 begins. What is the best next step?',
    choices: ["Wait ten more minutes, then resume the access","Prescribe an antibiotic and reschedule the treatment","Give a buccal infiltration of 4% articaine","Repeat the inferior alveolar block with 4% articaine"],
    answer: 2,
    ex: 'His lip and tongue are numb, yet sharp pain at access shows the pulp is not, and anesthesia is harder to achieve in a tooth in acute pain. With the lidocaine block already given, the 2025 review\'s first line for the lower arch adds a 4% articaine buccal infiltration, and intraosseous or intraligamentary injections follow if pain remains. The most tempting wrong answer is repeating the block with articaine, which the review lists only as a second-line consideration.',
    why: ["His lip and tongue are already numb, so the block has reached soft tissue; the review answers a painful pulp with added anesthetic, not more waiting.","An antibiotic does not numb the pulp, and delay is not required: the review lists added injections for a tooth in acute pain.","Correct. With the lidocaine block given, the review's first line for a lower tooth adds a 4% articaine buccal infiltration, then further supplements if needed.","The review lists an articaine block only as a second-line consideration; its first line keeps the lidocaine block and adds a 4% articaine buccal infiltration."],
    cue: 'Numb lip, painful pulp: add a 4% articaine buccal infiltration, then supplemental injections (intraosseous, intraligamentary).',
    refs: ['LA-71', 'LA-35', 'LA-36'], cc: 'CC19', fk: 'FK1', fk2: ['FK8'], cog: 3, diff: 2,
    concept: 'supplemental-anesthesia-hot-tooth', sec: 'anes-techniques', hy: 'Anesthesia is harder in acute pulpitis; the 2025 review adds a 4% articaine buccal infiltration to the block first, then supplemental (intraosseous, intraligamentary) injections.' },

  { ...BASE, id: 'b-anes-0104', case: 'c-anes-0001', phase: 'plan', checked: R3,
    stem: 'The visit ends before the pulp of tooth 30 is removed, and the tooth still throbs. Which premedication, taken one hour before his next appointment, is most likely to improve the success of his local anesthesia at that visit?',
    choices: ['Acetaminophen',
      'Amoxicillin',
      'Hydrocodone with acetaminophen',
      'Ibuprofen'],
    answer: 3,
    ex: 'Nothing in his history argues against an NSAID, and a 2025 review suggests that a patient in pain take ibuprofen an hour before the appointment, citing systematic reviews in which an NSAID taken before the procedure improved local anesthetic success in symptomatic irreversible pulpitis. The tempting wrong answer is hydrocodone with acetaminophen, but the evidence for a better anesthetic is for an NSAID, and the ADA guideline keeps opioids for when an NSAID, alone or with acetaminophen, is insufficient or contraindicated. Acetaminophen alone is the ADA\'s suggestion for when an NSAID is contraindicated, and the ADA advises against antibiotics for symptomatic irreversible pulpitis.',
    why: ['The review\'s evidence of better anesthetic success is for an NSAID taken beforehand, which acetaminophen is not; the ADA guideline suggests acetaminophen alone for when an NSAID is contraindicated, and nothing in his history rules one out.',
      'The ADA advises against antibiotics for symptomatic irreversible pulpitis, whether or not definitive care is available at once, and pulp treatment, not an antibiotic, is its emergency care; the review\'s anesthetic benefit is for an NSAID.',
      'The better anesthetic success the review cites is for an NSAID taken beforehand; the ADA guideline also makes an NSAID, alone or with acetaminophen, first-line for toothache and keeps opioids for when that is insufficient or contraindicated.',
      'Correct. Systematic reviews suggest that an NSAID such as ibuprofen taken before the procedure improves local anesthetic success in symptomatic irreversible pulpitis; the review suggests it an hour before the appointment for a patient in pain, when it is safe.'],
    cue: 'Painful pulpitis, next visit: an NSAID such as ibuprofen an hour before improves the anesthetic\'s success.',
    refs: ['LA-72', 'RX-1', 'RX-2', 'AB-1', 'EN-99'], cc: "CC19", fk: 'FK8', cog: 2, diff: 2,
    concept: 'preemptive-nsaid-in-pulpitis', sec: 'anes-anxiety-pain' },


  // ---------- c-anes-0002: an anxious teen with nitrous oxide/oxygen (AAPD) ----------
  { ...BASE, id: 'b-anes-0105', case: 'c-anes-0002', phase: 'plan', checked: { on: '2026-12-22', by: 'verify', round: 3 },
    stem: 'Restoring both teeth at one visit with nitrous oxide/oxygen is planned. According to the AAPD, which of the following argues against using the gas at this visit?',
    choices: ['His mild intermittent asthma',
      'His fear of dental visits',
      'His acute otitis media',
      'His strong gag reflex'],
    answer: 2,
    ex: 'The AAPD lists a recent middle ear disturbance or infection among the possible contraindications to nitrous oxide/oxygen, and his otitis media was diagnosed 5 days ago and is still being treated. The tempting wrong answer is his asthma, but the AAPD says the gas does not irritate the trachea or bronchial tree, so asthma is not a contraindication. His fear and his gag reflex are reasons the AAPD gives for using the gas, not against it.',
    why: ['Asthma is not a contraindication: the AAPD notes the gas does not irritate the airway and, by easing stress, can lower the risk of an attack.',
      'A fearful or anxious patient is one of the AAPD\'s indications for nitrous oxide/oxygen, not a contraindication.',
      'Correct. A recent middle ear disturbance or infection is on the AAPD\'s list of possible contraindications, and his was diagnosed 5 days ago.',
      'A strong gag reflex that interferes with care is one of the AAPD\'s indications for the gas, not a reason to avoid it.'],
    cue: "A recent middle ear infection may argue against nitrous oxide. Mild, well-controlled asthma alone is compatible with its use.",
    refs: ['LA-53', 'RES-11', 'LA-56'], cc: 'CC19', fk: 'FK8', cog: 3, diff: 2,
    concept: 'nitrous-contraindication-screen', sec: 'anes-nitrous-sedation', hy: 'Recent middle-ear infection is on the AAPD list; asthma is not a contraindication.' },

  { ...BASE, id: 'b-anes-0106', case: 'c-anes-0002', phase: 'tx', checked: { on: '2026-12-22', by: 'verify', round: 3 },
    stem: "At a later visit, the dentist reassesses him and finds him eligible for nitrous oxide/oxygen. According to the AAPD, what is the gas expected to do during the restorations?",
    choices: ['Calm him and block pulpal pain in teeth 19 and 30',
      'Calm him, leaving pulpal sensitivity unchanged',
      'Calm him and relieve pain for hours after the visit',
      'Calm him, but not until about 20 minutes in'],
    answer: 1,
    ex: 'The AAPD uses nitrous oxide/oxygen for an anxious patient, but reports that the gas does not affect pulpal sensitivity, so teeth 19 and 30, which respond normally to cold and have caries into dentin, still need local anesthesia. The tempting wrong answer is blocking pulpal pain, picked when a calm patient is taken for an anesthetized one; the AAPD also counts weak potency among the gas\'s disadvantages.',
    why: ['The AAPD reports that nitrous oxide does not affect pulpal sensitivity, so it does not replace local anesthesia for the two teeth.',
      'Correct. An anxious patient is an AAPD indication for the gas, but pulpal sensitivity is unaffected, so local anesthesia is still given.',
      'The gas is cleared from the body so quickly that the AAPD says it gives no postoperative analgesia.',
      'Nitrous oxide starts working within 2 to 3 minutes, the AAPD notes, not 20.'],
    cue: 'Nitrous oxide calms; it does not numb the pulp.',
    refs: ['LA-56', 'LA-74'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'nitrous-is-not-local-anesthesia', sec: 'anes-nitrous-sedation' },

  { ...BASE, added: "2026-12-21",
    id: "b-anes-0136", checked: { on: '2026-12-22', by: 'verify', round: 3 },
    case: "c-anes-0002",
    phase: "plan",
    fixed: true,
    stem: "Suppose the dentist planned to give oral midazolam for the restorations instead of nitrous oxide. According to the AAPD, how should the dentist calculate his maximum total dose of mepivacaine?",
    choices: [
      "Use 2 mg/kg and retain the calculated limit",
      "Use 2 mg/kg and lower the calculated limit",
      "Use 4.4 mg/kg and retain the calculated limit",
      "Use 4.4 mg/kg and lower the calculated limit"],
    answer: 3,
    ex: "Before treatment, the dentist should record his weight and calculate the initial mepivacaine limit of 50 kg × 4.4 mg/kg = 220 mg. Keeping the limit at 220 mg overlooks the possibility that a local anesthetic can deepen sedation. The AAPD advises lowering the maximum when another drug depresses the CNS but specifies no percentage reduction. With midazolam, his maximum should therefore be below 220 mg.",
    why: [
      "The 2 mg figure applies to each pound of body weight. This plan also omits the reduction for the sedative.",
      "Lowering the total is appropriate, but 2 mg is the limit per pound. His weight in kilograms calls for 4.4 mg/kg before adjustment.",
      "The 4.4 mg/kg starting point is right, but the planned CNS depressant calls for a lower total.",
      "Correct. The initial limit is 50 kg × 4.4 mg/kg = 220 mg. With midazolam, the dentist should lower the maximum below 220 mg."],
    cue: "Mepivacaine in children starts at a limit of 4.4 mg/kg or 2 mg/lb. A CNS depressant lowers that limit.",
    refs: ["LA-25", "LA-5"],
    cc: "CC19",
    fk: "FK8",
    cog: 2,
    diff: 2,
    concept: "dose-planning-with-sedation",
    sec: "anes-max-doses" },

  { ...BASE, id: 'b-anes-0108', case: 'c-anes-0002', phase: 'fu', checked: { on: '2026-12-22', by: 'verify', round: 3 },
    stem: 'The restorations are finished, and the nitrous oxide is turned off. Following the AAPD, what should he breathe next, and for how long?',
    choices: ['100% oxygen for about 2 to 3 minutes',
      '100% oxygen for at least 5 minutes',
      'Room air for about 2 to 3 minutes',
      'Room air for at least 5 minutes'],
    answer: 1, fixed: false,
    ex: "After stopping nitrous oxide, the dentist should follow the AAPD recommendation to give at least 5 minutes of 100% oxygen and continue until he returns to his pretreatment state. Oxygen helps prevent diffusion hypoxia as nitrous oxide rapidly leaves the blood and dilutes the oxygen in the alveoli. Although recovery typically takes 2 to 3 minutes, stopping oxygen then would fall short of the recommended minimum. The dentist should discharge him only after he regains his usual level of responsiveness.",
    why: [
      "The usual recovery time of 2 to 3 minutes is shorter than the recommended minimum of 5 minutes on oxygen.",
      "Correct. The dentist should give 100% oxygen for a minimum of 5 minutes and continue until he returns to his pretreatment state.",
      "Room air provides less oxygen than recommended to prevent diffusion hypoxia, and 2 to 3 minutes falls short of the 5-minute minimum.",
      "The minimum duration is right, but he needs 100% oxygen because nitrous oxide moving into the alveoli dilutes the oxygen there."],
    cue: 'Gas off, 100% oxygen on: at least 5 minutes (diffusion hypoxia).',
    refs: ['LA-52', 'LA-75', 'LA-74'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'post-nitrous-oxygen', sec: 'anes-nitrous-sedation' },

  { ...BASE, id: 'b-anes-0109', case: 'c-anes-0002', phase: 'fu', checked: { on: '2026-12-22', by: 'verify', round: 3 },
    stem: 'Both mandibular blocks were given at this visit. Following the AAPD, what should the dentist tell him and his mother before they leave?',
    choices: ['His teeth will stay numb longer than his lip; he should take precautions against biting',
      'His lip will stay numb longer than his teeth; he should take precautions against biting',
      'His lip and teeth will regain feeling together; he should take precautions against biting',
      'His teeth will stay numb longer than his lip; precautions can stop once his lip feels normal'],
    answer: 1,
    ex: 'For every local anesthetic, soft-tissue anesthesia lasts longer than dentinal anesthesia, so his lip stays numb after his teeth recover; the AAPD says advising the patient or caregiver of a realistic duration of numbness and the precautions to take is necessary to lower the risk of lip and cheek biting. His two mandibular blocks may raise that risk compared with a block on one side. The tempting wrong answer reverses the order, as if the teeth stayed numb longest.',
    why: ['The precautions are right, but the order is reversed: for every local anesthetic, soft-tissue numbness lasts longer than dentinal anesthesia.',
      'Correct. Soft-tissue numbness outlasts dentinal anesthesia, and the AAPD calls advising a realistic duration and precautions against biting necessary.',
      'The precautions are right, but the two do not wear off together: soft-tissue numbness outlasts dentinal anesthesia.',
      'The order is reversed: the lip stays numb after the teeth recover, so precautions matter until feeling returns to the lip and cheek.'],
    cue: 'Two lower blocks: the lip outlasts the teeth; tell them how long, and to guard the lip and cheek.',
    refs: ['LA-73'], cc: 'CC27', fk: 'FK8', cog: 2, diff: 2,
    concept: 'soft-tissue-self-injury', sec: 'anes-complications' },

  { ...BASE, id: 'b-anes-0103', case: 'c-anes-0002', phase: 'fu', checked: { on: '2026-12-22', by: 'verify', round: 3 },
    stem: "The afternoon after treatment, the left side of his tongue is still numb. All other numbness wore off the evening of treatment. He recalls an electric-shock feeling during the left block. Which statement agrees with the AAPD's guidance?",
    choices: ['The shock showed the needle was on target, so this numbness is to be expected',
      'The shock he felt during the block was a warning sign of persistent numbness',
      'His numbness is paresthesia, which the AAPD reports more often with 2% than 4% solutions',
      'Despite the shock, numbness without tingling is a different problem from paresthesia'],
    answer: 1,
    ex: 'The AAPD defines paresthesia as persistent anesthesia beyond the expected duration, and the left side of his tongue is still numb the next afternoon, long after all other numbness wore off. The AAPD names trauma to the nerve from the needle as one cause and warns that a patient who feels an electric-shock sensation during the injection may have persistent anesthesia. The tempting wrong answer reads the shock as a sign of a well-placed needle and the numbness as expected; the AAPD treats the shock as a warning sign.',
    why: [
      "Misreads the shock: the AAPD warns that a patient who feels an electric-shock sensation during the injection may have persistent anesthesia, and numbness beyond its expected duration is how it defines paresthesia.",
      "Correct. The AAPD notes that a patient who feels an electric-shock sensation during the injection may have persistent anesthesia; needle trauma to the nerve is one cause.",
      "His numbness does fit the AAPD's definition of paresthesia, but the comparison is reversed: the AAPD reports it more often with 4% solutions than with lower concentrations.",
      "The AAPD definition does not require tingling. His tongue numbness alone qualifies as paresthesia because it lasted longer than expected."],
    cue: 'AAPD: paresthesia = numbness beyond its expected duration; a shock during the injection is a warning sign.',
    refs: ['LA-41', 'LA-11'], cc: 'CC27', fk: 'FK1', cog: 2, diff: 2,
    concept: 'paresthesia-definition-and-warning', sec: 'anes-complications' },


  // ---------- c-anes-0003: an older adult's "Novocaine allergy" on nortriptyline ----------
  { ...BASE, added: "2026-12-21",
    id: "b-anes-0137", checked: QB03R7,
    case: "c-anes-0003",
    phase: "dx",
    stem: "What most likely caused her symptoms at the 1998 visit?",
    choices: [
      "An allergy to the local anesthetic",
      "A vasovagal response brought on by stress",
      "Anxiety-induced hyperventilation",
      "An allergy to a cartridge additive"],
    answer: 1,
    ex: "Needle insertion can trigger a vasovagal episode before any anesthetic enters the tissues. Her pallor, sweating, nausea and lightheadedness followed by quick relief on reclining fit vasovagal presyncope. Anxiety-induced hyperventilation can also cause lightheadedness, but the history gives no indication of rapid, uncontrolled breathing. The symptoms began too early for an allergic reaction to the contents of the syringe.",
    why: [
      "Her allergy label suggests a drug reaction, but the symptoms preceded exposure to the injected anesthetic.",
      "Correct. The needle could trigger presyncope, which explains her pallor, sweating and faintness before any solution was given.",
      "Anxiety can cause overbreathing and dizziness, but no rapid breathing was reported. Her pallor, sweating and quick recovery on reclining favor presyncope.",
      "An additive is another possible allergen, but the timing also rules out exposure to additives from that injection."],
    cue: "When a patient reports an injection reaction, ask when the first symptom appeared.",
    refs: ["LA-65", "SYN-2", "SYN-3", "SYN-11"],
    cc: "CC27",
    fk: "FK8",
    cog: 3,
    diff: 2,
    concept: "allergy-versus-psychogenic-reaction",
    sec: "anes-complications",
    hy: "True amide allergy is exceedingly rare; most reactions are psychogenic or to another cartridge component." },

  { ...BASE, id: 'b-anes-0111', case: 'c-anes-0003', phase: 'plan', checked: QB03R7,
    stem: "Compared with a patient who takes no medications, how does her risk of an exaggerated blood pressure response to each vasoconstrictor differ?",
    choices: [
      "Increased for epinephrine, unchanged for levonordefrin",
      "Unchanged for epinephrine, increased for levonordefrin",
      "Increased for epinephrine, increased for levonordefrin",
      "Unchanged for epinephrine, unchanged for levonordefrin"],
    answer: 2,
    ex: "Nortriptyline is a tricyclic antidepressant that blocks norepinephrine reuptake. It can intensify and prolong the response to injected epinephrine, and switching to levonordefrin does not avoid the risk, because tricyclics enhance its effects too. Severe, prolonged hypertension is possible with epinephrine. Avoid the combination when possible. If it can't be avoided, inject the lowest effective dose slowly and monitor blood pressure and pulse.",
    why: [
      "Switching away from epinephrine may seem protective, but tricyclics can also amplify the rise in blood pressure with levonordefrin.",
      "Levonordefrin acts mainly on blood pressure, but epinephrine also carries a warning about severe, prolonged hypertension with tricyclics.",
      "Correct. Nortriptyline can enhance the blood pressure response to either vasoconstrictor.",
      "Tricyclics can intensify the blood pressure response to both agents, so neither risk is unchanged."],
    cue: "With a tricyclic, levonordefrin is no way around epinephrine. If a vasoconstrictor is needed, inject the lowest effective dose slowly and monitor BP and pulse.",
    refs: ["VC-5", "VC-3"], cc: 'CC19', fk: 'FK8', cog: 3, diff: 2,
    concept: 'tca-vasoconstrictor-choice', sec: 'anes-vasoconstrictors', hy: 'TCAs and SNRIs can amplify vasoconstrictor effects.' },

  { ...BASE, id: 'b-anes-0112', case: 'c-anes-0003', phase: 'tx', checked: QB03R7,
    stem: "After a posterior superior alveolar block alone, where in tooth 14 is pulpal sensation most likely to remain?",
    choices: ["In the mesiobuccal root","In the distobuccal root","In the palatal root","In all three of the roots"],
    answer: 0,
    ex: "Tooth 14 is the maxillary left first molar, where a posterior superior alveolar block may spare the pulp in the mesiobuccal root. When the middle superior alveolar nerve is present, a block of that nerve covers this area. The fractured mesiopalatal cusp may draw attention to the palatal root, but the posterior superior alveolar block usually anesthetizes the pulp in that root. Anesthesia of the palatal gingiva is a separate consideration.",
    why: ["Correct. The PSA block can leave out the first molar's mesiobuccal root, which an MSA block reaches when that nerve is present.","The distobuccal root is within the PSA block's coverage; the root it can leave out is the mesiobuccal.","The fractured cusp is on the palatal side, but the PSA block usually anesthetizes the pulp of this root; palatal gingiva is separate.","The PSA block usually anesthetizes the distobuccal and palatal pulps; the one it can miss is in the mesiobuccal root."],
    cue: 'PSA: the maxillary molars, though it can miss the first molar\'s mesiobuccal root; an MSA block covers that when the nerve is there.',
    refs: ['LA-29', 'LA-30'], cc: 'CC19', fk: 'FK1', cog: 2, diff: 2,
    concept: 'psa-msa-first-molar', sec: 'anes-techniques' },


  { ...BASE, added: "2026-12-21",
    id: "b-anes-0138", checked: QB03R7,
    case: "c-anes-0003",
    phase: "tx",
    stem: "During her nerve block, the needle tip enters a vessel, but aspiration draws no blood. Which setup makes this false-negative result most likely?",
    choices: ["30-gauge needle, bevel free in the vessel", "25-gauge needle, bevel against the vessel wall", "25-gauge needle, bevel free in the vessel", "30-gauge needle, bevel against the vessel wall"],
    answer: 3,
    ex: "A clear aspiration does not prove that the tip is outside a vessel. With the bevel against the vessel wall, drawing back can pull the wall over the opening so that no blood enters, and a thin needle can also fail to draw blood. A 30-gauge needle is thinner than a 25-gauge one, because a higher gauge number means a thinner needle. The most tempting wrong answer has the bevel against the wall but reads 25 gauge as the thinner needle.",
    why: ["Only one of the two causes is present. The needle is thin, but with the bevel free in the vessel, nothing covers its opening.", "Only one of the two causes is present. The wall can cover the bevel, but 25 gauge is the wider of these two needles.", "Neither cause is present: this is the wider needle, with nothing covering its opening.", "Correct. The vessel wall can cover the opening, and 30 gauge is the thinner needle. Each is a named cause of a false negative."],
    cue: "A negative aspiration can miss a vessel: bevel on the wall, or a thin needle (a high gauge number).",
    refs: ["LA-37"],
    cc: "CC19",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "aspiration-false-negative",
    sec: "anes-techniques" },

  // ---------- standalones ----------
  { ...BASE, id: 'b-anes-0114', phase: 'tx', checked: R1x1,
    stem: 'A local anesthetic is deposited next to the inferior alveolar nerve. By which action does it stop nerve impulses from traveling past the injection site?',
    choices: ['Opening potassium channels so the membrane hyperpolarizes',
      'Blocking calcium entry into the nerve terminals',
      'Binding sodium channels to keep sodium out of the nerve',
      'Blocking acetylcholine receptors on the nerve membrane'],
    answer: 2,
    ex: 'Local anesthetics bind sodium channels in the nerve and keep sodium from entering, so the membrane cannot depolarize and the action potential stops at the anesthetized segment. The tempting wrong answer is opening potassium channels, which also sounds like a way to quiet a nerve, but the target of the drug is the sodium channel.',
    why: ['The drug acts on sodium channels, not potassium channels: keeping sodium out is what prevents depolarization.',
      'The block is of sodium, not calcium: the drug binds sodium channels in the nerve, so the impulse is not conducted.',
      'Correct. Bound sodium channels keep sodium out, the membrane cannot depolarize, and the action potential stops at the block.',
      'The mechanism is a sodium-channel block, not a receptor block: with sodium kept out, the membrane cannot depolarize.'],
    cue: 'Local anesthetic: sodium channel blocked, no depolarization, no impulse.',
    refs: ['LA-13'], cc: 'CC19', fk: 'FK8', cog: 1, diff: 1,
    concept: 'sodium-channel-block', sec: 'anes-mechanism' },

  { ...BASE, id: 'b-anes-0115', phase: 'tx', checked: R1x1,
    pbox: { patient: 'Male, 41 years old', cc: '"My upper tooth throbs and my gum is swollen." (3 days)',
      hx: ['Hypertension', 'Lisinopril (Zestril®) 10 mg daily', 'No known drug allergies'],
      findings: ['BP 132/84, pulse 88', 'Tooth 12: no response to cold; tender to percussion', 'Fluctuant buccal swelling over the apex of tooth 12'] },
    stem: 'Buccal infiltration of lidocaine with epinephrine next to the swelling gives little anesthesia of tooth 12. Which change at the injection site best explains this?',
    choices: ['Lower tissue pH favoring the uncharged form',
      'Lower tissue pH favoring the ionized form',
      'Higher tissue pH favoring the ionized form',
      'Higher tissue pH favoring the uncharged form'],
    answer: 1,
    ex: 'Infection lowers tissue pH, and at a lower pH more of the injected anesthetic stays in the ionized, water-soluble form. Only the uncharged, lipid-soluble form crosses the nerve membrane well, so less drug gets into the nerve and the infiltration fails. The tempting wrong answer pairs the low pH with the uncharged form, but the low pH is what shrinks the uncharged share.',
    why: ['Infection does lower the pH, but a low pH shifts the drug toward the ionized form, not the uncharged form that crosses the membrane.',
      'Correct. The low pH of infected tissue favors the ionized, water-soluble form, which crosses the nerve membrane poorly.',
      'Infected tissue is more acidic, not more alkaline; the ionized form is the problem, but it is the low pH that produces it.',
      'Infected tissue is more acidic, not more alkaline, and a larger uncharged share would help the drug cross the membrane, not hinder it.'],
    cue: 'Acidic infection = more ionized drug = less crosses into the nerve.',
    refs: ['LA-17', 'LA-16'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'infected-tissue-and-ionization', sec: 'anes-mechanism', hy: 'Low tissue pH leaves more anesthetic ionized, so less crosses the nerve membrane.' },

  { ...BASE, id: 'b-anes-0116', phase: 'tx', fmt: 'except', checked: R1x1,
    stem: 'A dental student lists factors that shape how fast a local anesthetic works and how long it lasts. Each of the following is paired with its usual effect EXCEPT one. Which is the EXCEPTION?',
    choices: ['A lower pKa, which speeds onset',
      'An added vasoconstrictor, which prolongs duration',
      'Slower removal from the injection site, which prolongs duration',
      'Weaker protein binding, which prolongs duration'],
    answer: 3,
    ex: 'Greater protein binding goes with longer duration, so weaker binding would shorten anesthesia, not prolong it: that pairing is the exception. A lower pKa leaves more drug uncharged at body pH and generally speeds onset; a vasoconstrictor slows absorption into the blood, and slower removal from the site keeps the drug at the nerve longer. The tempting wrong answer is the lower pKa, for anyone who reverses the rule: a higher pKa leaves fewer molecules in the lipid-soluble form and delays onset.',
    why: ['True: a lower pKa leaves a larger uncharged, lipid-soluble share at body pH, which generally speeds onset; a higher pKa delays it.',
      'True: a vasoconstrictor slows absorption into the bloodstream and can lengthen the local effect.',
      'True: duration depends largely on diffusion away from the site, so slower removal keeps the drug at the nerve longer.',
      'Correct. Greater protein binding goes with longer duration; weaker binding would shorten it, so this pairing is wrong.'],
    cue: 'Onset: pKa. Duration: protein binding, vasoconstrictor, removal from the site.',
    refs: ['LA-16', 'LA-18', 'VC-9'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'onset-and-duration-factors', sec: 'anes-mechanism' },

  { ...BASE, id: 'b-anes-0117', phase: 'tx', fmt: 'except', checked: R1x2,
    stem: 'A dental student sorts the local anesthetics stocked in the school clinic by their chemical class. Each of the following is an amide EXCEPT one. Which is the EXCEPTION?',
    choices: ['Tetracaine 4% topical',
      'Articaine 4% with epinephrine',
      'Lidocaine 5% topical',
      'Mepivacaine 3% plain'],
    answer: 0,
    ex: 'Tetracaine, like benzocaine, is an ester; the dental injectables lidocaine, mepivacaine, articaine, prilocaine and bupivacaine are amides, and lidocaine is also used as a 5% topical. The tempting wrong answer is articaine, which carries an extra ester linkage but is still classed as an amide.',
    why: ['Correct. Tetracaine is an ester, as is benzocaine; it is used as a 4% topical.',
      'Articaine has an additional ester linkage, but it is an amide-type agent, not an ester-class drug.',
      'Lidocaine is an amide whether it is injected or applied as the 5% topical.',
      'Mepivacaine is one of the amides used for dental injection, here as the 3% plain solution.'],
    cue: 'Benzocaine and tetracaine: esters. Lidocaine, mepivacaine, articaine, prilocaine, bupivacaine: amides.',
    refs: ['LA-14', 'LA-19', 'LA-1'], cc: 'CC19', fk: 'FK8', cog: 1, diff: 1,
    concept: 'amide-ester-classes', sec: 'anes-amides-esters' },

  { ...BASE, id: 'b-anes-0118', phase: 'plan', checked: R1x2,
    pbox: { patient: 'Female, 58 years old', cc: '"Part of my back tooth broke off." (1 week)',
      hx: ['Cirrhosis from past alcohol use; no alcohol for 5 years', 'Type 2 diabetes, diet controlled', 'Spironolactone (Aldactone®) 50 mg daily', 'No known drug allergies'],
      findings: ['BP 124/78, pulse 74', 'Tooth 13: fractured buccal cusp; no caries; normal response to cold'] },
    stem: 'Articaine 4% with epinephrine is planned, and her hepatologist asks how the drug is cleared. By which process is most of the articaine inactivated?',
    choices: ['Excretion of the unchanged drug by the kidneys',
      'Oxidation by cytochrome P450 enzymes in the liver',
      'Hydrolysis by plasma carboxyesterase in the blood',
      'Conjugation with glucuronic acid in the liver'],
    answer: 2,
    ex: 'Articaine is an amide, and amides as a class are metabolized mainly in the liver, but articaine is the usual exception: plasma carboxyesterase hydrolyzes most of it in the blood to inactive articainic acid, and the liver\'s P450 system handles only about 5% to 10%. The tempting wrong answer is P450 oxidation in the liver, the class rule for amides. The articaine label still advises caution in severe liver disease.',
    why: ['Most of the drug is converted in the blood to articainic acid by plasma carboxyesterase; it is not mainly cleared unchanged.',
      'Liver metabolism is the class rule for amides, but the liver\'s P450 system handles only about 5% to 10% of articaine.',
      'Correct. Plasma carboxyesterase converts most of an articaine dose to inactive articainic acid.',
      'The liver handles only a small share of articaine; most of it is hydrolyzed in the blood by plasma carboxyesterase.'],
    cue: 'Articaine: an amide cleared like an ester, mostly by plasma carboxyesterase.',
    refs: ['LA-64', 'LA-15', 'LIV-6'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'articaine-plasma-metabolism', sec: 'anes-amides-esters', hy: 'Articaine is the amide cleared mostly by plasma esterases.' },

  { ...BASE, id: 'b-anes-0119', phase: 'plan', checked: R1x1,
    pbox: { patient: 'Female, 27 years old', cc: '"I\'m back to finish my fillings." (2 weeks since the last visit)',
      hx: ['Mild asthma', 'Albuterol (ProAir®) inhaler as needed', 'Last visit: ulcers resembling aphthae at the site where 20% benzocaine was applied, healed within a week', 'No known drug allergies'],
      findings: ['BP 112/70, pulse 68', 'Oral mucosa: no lesions today', 'Tooth 3: occlusal caries into dentin'] },
    stem: 'Tooth 3 will be restored today after a buccal infiltration. Which surface anesthetic plan before the injection is best?',
    choices: ['Topical 20% benzocaine',
      'Topical 4% tetracaine',
      'No topical agent',
      'Topical 5% lidocaine'],
    answer: 3,
    ex: 'Ulcers resembling aphthae after benzocaine are a possible sign of sensitivity to it, and benzocaine is an ester, one of the more allergenic agents in a dental office; topical lidocaine, an amide, is the better choice at later visits. The tempting wrong answer is 4% tetracaine, which avoids benzocaine but is another ester. Going without a topical gives up its benefit, since it eases needle entry through the mucosa.',
    why: ['Benzocaine is the agent that preceded the ulcers; the advice after such ulcers is to switch to topical lidocaine.',
      'Tetracaine avoids benzocaine but is also an ester; the amide topical, lidocaine, is the advised switch.',
      'A topical eases needle penetration of the mucosa, and an amide topical is available, so there is no need to go without one.',
      'Correct. Lidocaine is an amide topical, the choice advised for later visits after ulcers that follow benzocaine.'],
    cue: 'Ulcers after benzocaine (an ester): switch to topical lidocaine (an amide).',
    refs: ['LA-66', 'LA-14', 'LA-19', 'LA-20'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'ester-topical-sensitivity', sec: 'anes-amides-esters' },

  { ...BASE, id: 'b-anes-0120', phase: 'tx', checked: R1x2,
    stem: 'A patient says lidocaine 2% with epinephrine 1:100,000 stung more than the mepivacaine 3% plain she had last time. According to the AAPD, which property of the epinephrine solution may explain the difference?',
    choices: ['Its alkalinity, set to speed the anesthetic onset',
      'Its acidity, set to prolong the epinephrine shelf life',
      'Its vasoconstriction, which slows drug absorption',
      'Its higher anesthetic concentration than the plain one'],
    answer: 1,
    ex: 'The AAPD notes that epinephrine-containing solutions are made acidic, about pH 4.5, to give the vasoconstrictor a longer shelf life, and that the acidity may stimulate acid-sensing nociceptors and increase injection pain; it may also slow onset. The tempting wrong answer is the vasoconstriction itself, but its effect is slower absorption and a longer local effect; the AAPD ties the sting to the acidity.',
    why: ['The solutions are acidic (about pH 4.5), not alkaline, and the AAPD says the acidity may slow onset rather than speed it.',
      'Correct. The AAPD links the extra sting to the acidity used to prolong the shelf life of the epinephrine.',
      'Vasoconstriction slows absorption and lengthens the local effect; the AAPD ties the sting to the acidity of the solution.',
      '2% lidocaine holds 20 mg/mL, less than the 30 mg/mL of 3% mepivacaine, so its concentration is not higher.'],
    cue: 'Epinephrine solutions are acidic (about pH 4.5) for shelf life: more sting, possibly slower onset.',
    refs: ['VC-10', 'VC-9', 'LA-1'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'epinephrine-solution-acidity', sec: 'anes-vasoconstrictors' },

  { ...BASE, id: 'b-anes-0121', phase: 'tx', checked: R1x2,
    pbox: { patient: 'Male, 6 years old', cc: 'His mother: "He says his back tooth hurts when he eats candy." (2 weeks)',
      hx: ['No medical conditions', 'Takes no medications', 'First restorative visit', 'No known drug allergies'],
      findings: ['Weight 20 kg (44 lb)', 'Tooth T: deep occlusal caries; no swelling', 'Cooperative with tell-show-do'] },
    stem: 'Based on the AAPD maximum for lidocaine, at most how many full cartridges of 2% lidocaine with epinephrine 1:100,000 (34 mg per 1.7-mL cartridge) may he receive at this visit?',
    choices: ['1',
      '2',
      '3',
      '4'],
    answer: 1, fixed: true,
    calc: "floor(4.4 * 20 / F['LA-1'].lidocaine_2_epi.mg_per_cart)",
    ex: 'The AAPD maximum for lidocaine in children is 4.4 mg/kg: 4.4 x 20 kg = 88 mg, and 88 / 34 mg = 2.6, so 2 full cartridges; a third would bring the total to 102 mg. The tempting wrong answer is 4, from the 7 mg/kg label maximum that the AAPD notes (140 mg). A maximum is a ceiling: the label adds that a child under 10 rarely needs more than half a cartridge for a procedure on a single tooth.',
    why: ['Uses 2 mg/kg (the AAPD\'s 2 mg/lb read as mg/kg): 40 mg / 34 = 1.2.',
      'Correct. 4.4 mg/kg x 20 kg = 88 mg; 88 / 34 = 2.6, so 2 full cartridges.',
      'Rounds 2.6 up: three cartridges hold 102 mg, over the 88-mg AAPD maximum.',
      'Uses the 7 mg/kg label maximum: 140 mg / 34 = 4.1. The AAPD value for lidocaine in children is 4.4 mg/kg.'],
    cue: 'AAPD lidocaine for children: 4.4 mg/kg (2 mg/lb); round cartridges down.',
    refs: ['LA-5', 'LA-1', 'LA-4'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'pediatric-aapd-max-dose', sec: 'anes-max-doses' },

  // Benchmark item (docs/boards/bench/items.js, two passes in docs/boards/bench/recheck-3, 2026-10-11), moved here by T-21
  // with its id and checked record: the standalone sibling of la-max-dose-calc.
  { ...BASE, id: 'b-anes-0003', phase: 'tx', added: '2026-10-11', checked: { on: '2026-10-11', by: 'claude checker x2 (docs/boards/bench/recheck-3)', round: 1 },
    stem: 'A healthy adult weighing 55 kg (121 lb) needs anesthesia with 4% prilocaine plain (72 mg per 1.8-mL cartridge). Based on the label maximum for patients under 70 kg, what is the greatest number of full cartridges that may be given at this visit?',
    choices: ['3',
      '5',
      '6',
      '8'],
    answer: 2, fixed: true,
    calc: "floor(F['LA-1'].prilocaine_4.max_mg_kg * 55 / F['LA-1'].prilocaine_4.mg_per_cart)",
    ex: 'Under 70 kg the prilocaine label allows 8 mg/kg: 8 x 55 = 440 mg; 440 / 72 mg = 6.1, so 6 full cartridges. The tempting wrong answer is 8, the fixed limit of 600 mg (8 cartridges) that applies only at 70 kg (150 lb) or more.',
    why: ['Uses 4 mg/kg (the label\'s 4 mg/lb read as mg/kg): 220 mg / 72 = 3.1.',
      'Uses 7 mg/kg, the lidocaine and articaine maximum: 385 mg / 72 = 5.3.',
      'Correct. 8 mg/kg x 55 kg = 440 mg; 440 / 72 = 6.1, so 6 full cartridges.',
      'The 600-mg (8-cartridge) limit is for patients of 70 kg (150 lb) or more.'],
    cue: 'Prilocaine: 8 mg/kg under 70 kg; 600 mg flat at 70 kg or more.',
    refs: ['LA-1'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 3,
    concept: 'la-max-dose-calc', sec: 'anes-max-doses' },

  { ...BASE, id: 'b-anes-0122', phase: 'plan', checked: R3,
    stem: 'A dentist reviews the medication histories of four adults scheduled for crown preparations with 2% lidocaine with epinephrine 1:100,000. Each takes one antidepressant at a usual daily dose. Which of these antidepressants is a reason to minimize the epinephrine dose?',
    choices: ['Trazodone',
      'Duloxetine',
      'Mirtazapine',
      'Sertraline'],
    answer: 1,
    ex: 'Duloxetine is a serotonin-norepinephrine reuptake inhibitor (SNRI), and SNRIs, like the tricyclics, can exaggerate and prolong the effects of injected epinephrine, so the epinephrine dose is kept to a minimum or given over time and injected slowly. SSRIs and the atypical antidepressants trazodone, mirtazapine and bupropion have no significant epinephrine interactions. The tempting wrong answer is sertraline, another reuptake inhibitor; but it is an SSRI, not an SNRI.',
    why: ['Not every antidepressant interacts: trazodone is one of the atypical antidepressants with no significant epinephrine interactions.',
      'Correct. Duloxetine is an SNRI, and SNRIs, like the tricyclics, can exaggerate and prolong epinephrine\'s effects.',
      'Mirtazapine is an antidepressant too, but it is one of the atypical ones with no significant epinephrine interactions.',
      'Sertraline is a reuptake inhibitor too, but an SSRI, and SSRIs have no significant epinephrine interactions.'],
    cue: 'TCAs and SNRIs exaggerate epinephrine; SSRIs, trazodone, mirtazapine and bupropion do not.',
    refs: ['VC-5'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'tca-vasoconstrictor-choice', sec: 'anes-vasoconstrictors', hy: 'TCAs and SNRIs can amplify vasoconstrictor effects.' },

  { ...BASE, id: 'b-anes-0123', phase: 'plan', checked: R1x2,
    pbox: { patient: 'Male, 15 years old', cc: '"My back tooth hurts when I eat candy." (3 weeks)',
      hx: ['Mild asthma', 'Albuterol inhaler as needed, about once a month', 'Orthodontic braces removed 1 year ago', 'Allergies: sulfites (wheezing); amoxicillin (rash)', 'Plays basketball; does not vape'],
      findings: ['Weight 60 kg (132 lb); BP 112/70, pulse 78', 'Tooth 30: occlusal caries into dentin; brief response to cold', 'Plan: composite restoration of tooth 30 today'] },
    stem: 'Following AAPD guidance, which local anesthetic is most appropriate for restoring tooth 30?',
    choices: ['3% mepivacaine with no vasoconstrictor',
      '2% mepivacaine with levonordefrin 1:20,000',
      '4% articaine with epinephrine 1:200,000',
      '2% lidocaine with epinephrine 1:100,000'],
    answer: 0,
    ex: 'He has a sulfite sensitivity that makes him wheeze. Cartridges with epinephrine contain a bisulfite antioxidant that can set off an allergic-type reaction or an asthma attack, so the AAPD indicates a local anesthetic without a vasoconstrictor, such as plain 3% mepivacaine. The tempting wrong answer is articaine with epinephrine 1:200,000, picked to keep the epinephrine low; a weaker epinephrine solution still carries the antioxidant.',
    why: ['Correct. The bisulfite comes with the vasoconstrictor; the AAPD indicates a plain anesthetic, and plain 3% mepivacaine is sulfite free.',
      'Levonordefrin is a vasoconstrictor too; the AAPD advice is a solution without one.',
      'Less epinephrine does not help: cartridges with epinephrine, articaine included, contain a metabisulfite antioxidant.',
      'Its epinephrine comes with a bisulfite antioxidant, which can trigger an asthma attack in a sulfite-sensitive patient.'],
    cue: 'Sulfite allergy: leave out the vasoconstrictor, and the bisulfite goes with it.',
    refs: ['VC-11', 'LA-10'], cc: 'CC19', fk: 'FK8', cog: 3, diff: 2,
    concept: 'sulfite-sensitivity-plain-anesthetic', sec: 'anes-vasoconstrictors', hy: 'The bisulfite comes with the vasoconstrictor: a plain anesthetic avoids it.' },

  { ...BASE, id: 'b-anes-0124', phase: 'plan', checked: R1x2,
    pbox: { patient: 'Male, 27 years old', cc: '"My front teeth have dark spots near the gums." (6 months)',
      hx: ['No medical conditions reported', 'Takes no prescription medications', 'Last dental visit 6 years ago', 'No known drug allergies', 'Smokes methamphetamine, last use about 3 hours ago; smokes 10 cigarettes a day'],
      findings: ['BP 150/94, pulse 108, respirations 18', 'Cervical caries on the facial surfaces of teeth 6 through 11; no spontaneous pain', 'Probing depths 2-4 mm; generalized plaque'] },
    stem: 'What is the earliest that his elective restorations can usually go ahead?',
    choices: ['Today, if the anesthetic has no vasoconstrictor',
      '12 hours after his last use',
      '24 hours after his last use',
      '72 hours after his last use'],
    answer: 2, fixed: true,
    ex: 'Methamphetamine is a sympathomimetic stimulant, and he used it 3 hours ago. Elective care can usually go ahead 24 hours after the last stimulant use, whatever anesthetic is chosen. The tempting wrong answer is 12 hours, the outer end of methamphetamine\'s 8-12 hours of action; the wait for elective care is still 24 hours from the last use.',
    why: ['Leaving out the epinephrine does not change the timing: elective care still waits 24 hours after the last stimulant use.',
      'Methamphetamine acts for about 8-12 hours, but the wait for elective care after stimulant use is 24 hours.',
      'Correct. Elective care can usually go ahead 24 hours after the last stimulant (cocaine, crack, amphetamine) use.',
      'Longer than needed: elective care can usually go ahead once 24 hours have passed since the last stimulant use.'],
    cue: 'Stimulant today, elective dentistry tomorrow: 24 hours after the last use.',
    refs: ['VC-7'], cc: 'CC19', fk: 'FK8', cog: 3, diff: 2,
    concept: 'recent-stimulant-use', sec: 'anes-vasoconstrictors' },

  { ...BASE, id: 'b-anes-0125', phase: 'tx', checked: R1x1,
    stem: 'A conventional inferior alveolar nerve block, placed with careful technique, leaves tooth 19 numb except that pain is felt as its mesial canals are opened. Which nerve is most likely carrying accessory sensory fibers to that root?',
    choices: ['Lingual nerve',
      'Mylohyoid nerve',
      'Auriculotemporal nerve',
      'Incisive nerve'],
    answer: 1,
    ex: 'With technique ruled out, the other broad cause of a failed inferior alveolar block is anatomical variation, including accessory innervation. The mylohyoid nerve is one of the accessory nerves that can carry extra sensory fibers to the lower teeth, and it may supply the mesial root of the mandibular first molar. The tempting wrong answer is the lingual nerve, a branch of the same posterior division, but it is not the classic source for this root.',
    why: ['The lingual nerve supplies the tongue side; the mylohyoid nerve is the one classically linked to the first molar\'s mesial root.',
      'Correct. The mylohyoid nerve can carry accessory fibers to the lower teeth and may supply the mesial root of the mandibular first molar.',
      'The auriculotemporal nerve is not the source classically linked to this root; the mylohyoid nerve is.',
      'The incisive nerve is a terminal branch of the inferior alveolar nerve itself, not an accessory source of fibers.'],
    cue: 'Good IANB, first molar mesial root still sore: think mylohyoid.',
    refs: ['LA-67', 'LA-68'], cc: 'CC19', fk: 'FK1', cog: 2, diff: 2,
    concept: 'ianb-failure-accessory-innervation', sec: 'anes-techniques' },

  { ...BASE, id: 'b-anes-0126', phase: 'tx', checked: R1x1,
    stem: 'A patient who can open only 18 mm because of a temporomandibular joint disorder needs a restoration on tooth 30. Which mandibular block technique is the alternative designed for limited mouth opening?',
    choices: ['Gow-Gates block',
      'Conventional inferior alveolar nerve block',
      'Akinosi block',
      'Long buccal nerve block'],
    answer: 2,
    ex: 'The Akinosi block is a closed-mouth technique: the needle passes into the pterygomandibular space without bony contact, which makes it the alternative for a patient who cannot open wide. The tempting wrong answer is the Gow-Gates block, the higher block that in most cases also numbs the long buccal and auriculotemporal nerves; but it is aimed at the condylar neck and ends on bone, and it is not the closed-mouth option.',
    why: ['The Gow-Gates block is aimed at the anterolateral condylar neck and ends on bone; the review offers the closed-mouth Akinosi technique for limited opening.',
      'The conventional block is placed near the mandibular foramen, with the coronoid notch and pterygomandibular raphe as landmarks; the Akinosi technique is its alternative for limited opening.',
      'Correct. The Akinosi closed-mouth block enters the pterygomandibular space without bony contact and is the alternative for limited opening.',
      'The long buccal nerve is an anterior-division branch, separate from the inferior alveolar nerve; a buccal injection supplements a mandibular block rather than replacing it.'],
    cue: 'Can\'t open wide? Akinosi: mouth closed, no bony contact.',
    refs: ['LA-34', 'LA-33', 'LA-27', 'LA-68', 'LA-28'], cc: 'CC19', fk: 'FK1', cog: 2, diff: 1,
    concept: 'limited-opening-mandibular-block', sec: 'anes-techniques' },

  { ...BASE, id: 'b-anes-0127', phase: 'tx', checked: R2,
    stem: 'A patient getting veneers on the six maxillary anterior teeth needs pulpal anesthesia of all six from one injection, without numbing the upper lip, so the smile line can be judged. Which injection is designed to provide this?',
    choices: ['Palatal approach anterior superior alveolar block',
      'Anterior middle superior alveolar block',
      'Anterior superior alveolar injection at the canine',
      'Infraorbital nerve block at the infraorbital foramen'],
    answer: 0,
    ex: 'The six maxillary anterior teeth run canine to canine across both sides. The palatal approach anterior superior alveolar (P-ASA) block is designed to give pulpal anesthesia to all six from one palatal injection, with no extraoral anesthesia, so the upper lip does not droop. The tempting wrong answer is the AMSA block, which also leaves the lip unaffected but reaches only the incisors, canine and premolars on the side injected.',
    why: ['Correct. The P-ASA block gives pulpal anesthesia canine to canine on both sides, with no extraoral anesthesia.',
      'The AMSA block leaves the lip unaffected too, but it reaches only the incisors, canine and premolars on the side injected.',
      'The anterior superior alveolar injection at the canine does reach anterior teeth, but only from the canine to the midline on one side, so it misses the other side\'s three.',
      'Choosing it overlooks the lip: the infraorbital block numbs the cheek, the side of the nose and half of the upper lip.'],
    cue: 'Six anterior pulps, lip untouched: P-ASA (one side, back to the premolars: AMSA).',
    refs: ['LA-69', 'LA-31', 'LA-32'], cc: 'CC19', fk: 'FK1', cog: 2, diff: 2,
    concept: 'palatal-approach-anterior-blocks', sec: 'anes-techniques' },

  { ...BASE, id: 'b-anes-0128', phase: 'tx', checked: R1x2,
    pbox: { patient: 'Female, 71 years old', cc: '"My gums bleed when I brush." (2 months)',
      hx: ['Osteoarthritis', 'Acetaminophen as needed', 'Codeine intolerance (nausea)', 'Retired; does not smoke'],
      findings: ['Weight 44 kg (97 lb); BP 128/78, pulse 74 at the start', 'Root planing of three quadrants; the sixth cartridge of 4% articaine with epinephrine 1:100,000 is being given', 'She turns talkative and restless, hears ringing, feels tingling around her mouth; her hands twitch'] },
    stem: 'The dentist stops the injection. What should be done next?',
    choices: ["Let her rest, then resume when she settles","Protect her airway and support her ventilation","Give an anticonvulsant to stop the twitching","Give intramuscular epinephrine from the kit"],
    answer: 1,
    ex: 'Five cartridges of 4% articaine are already 340 mg, above her label maximum of 7 mg/kg (about 308 mg at 44 kg). Talkativeness, restlessness, ringing in the ears, perioral tingling and twitching are the excitation phase of systemic toxicity, which can progress to a seizure and then depression. After stopping the drug, protect the airway and ventilation; the most tempting wrong answer, an anticonvulsant, is reserved for seizures that persist despite ventilation.',
    why: ["Her signs are the excitation phase of toxicity, which can progress to a seizure and then depression; resuming the anesthetic would add to the overdose.","Correct. After the anesthetic is stopped, toxicity management puts airway and ventilation first.","An anticonvulsant is for seizures that persist despite ventilation; airway and ventilation come first.","Her signs fit anesthetic toxicity; epinephrine is not among its first steps, which are stopping the drug, airway and ventilation."],
    cue: 'Anesthetic toxicity: excitation, then depression. Stop the drug, then airway and ventilation.',
    refs: ['LA-7', 'LA-8', 'LA-1'], cc: 'CC27', fk: 'FK8', cog: 3, diff: 2,
    concept: 'systemic-toxicity-recognition-and-response', sec: 'anes-complications', hy: 'Toxicity is excitation then depression; stop the drug and secure airway and ventilation first.' },

  { ...BASE, id: 'b-anes-0129', phase: 'dx', checked: R1x2,
    pbox: { patient: 'Male, 26 years old', cc: '"My back tooth is sensitive to cold." (1 month)',
      hx: ['Hypothyroidism', 'Glucose-6-phosphate dehydrogenase (G6PD) deficiency', 'Fainted once during a blood draw (2 years ago)', 'Levothyroxine 50 mcg daily', 'Allergy: penicillin (hives)', 'Graduate student; does not smoke'],
      findings: ['Before treatment: BP 118/76, pulse 70', 'Tooth 19 restored after two cartridges of 4% prilocaine plain', '40 minutes after the injections: gray-blue skin, headache, short of breath, pulse 112; alert and talking'] },
    stem: 'Which item in his history does the prilocaine label list as a risk factor for the reaction these findings point to?',
    choices: ['Hypothyroidism',
      'G6PD deficiency',
      'Fainting at a blood draw',
      'Penicillin allergy'],
    answer: 1,
    ex: 'Prilocaine\'s metabolite forms methemoglobin, and the prilocaine label lists pale, gray or blue skin, headache, a fast pulse and shortness of breath among the signs of methemoglobinemia, appearing right away or hours later. G6PD deficiency is one of the risk factors the label names. The tempting wrong answer is the penicillin allergy, picked when the reaction is taken for an allergy; drug allergies are not among the label\'s risk factors.',
    why: ['Hypothyroidism is not among the label\'s risk factors: G6PD deficiency, congenital or idiopathic methemoglobinemia, cardiac or pulmonary compromise, infants under 6 months and other oxidizing drugs.',
      'Correct. Gray-blue skin, headache, shortness of breath and a fast pulse after prilocaine fit methemoglobinemia, and the label names G6PD deficiency among its risk factors.',
      'Reading the episode as a faint leads here, but the label does not list a past faint among its risk factors, and gray-blue skin with a fast pulse matches its methemoglobinemia signs.',
      'Reading the episode as an allergy leads here, but a drug allergy is not among the label\'s methemoglobinemia risk factors.'],
    cue: 'Prilocaine or benzocaine, then gray-blue skin: think methemoglobinemia; G6PD deficiency raises the risk.',
    refs: ['LA-9', 'LA-22'], cc: 'CC27', fk: 'FK8', cog: 2, diff: 2,
    concept: 'methemoglobinemia-risk-and-signs', sec: 'anes-complications' },

  { ...BASE, id: 'b-anes-0130', phase: 'fu', fmt: 'except', checked: R2,
    stem: 'After a restoration under lidocaine with epinephrine, a dentist considers phentolamine mesylate (OraVerse) for an adult\'s lingering numbness. Each of the following is supported by its label EXCEPT one. Which is the EXCEPTION?',
    choices: ['It reverses pulpal anesthesia of the treated teeth',
      'Its dose follows the number of cartridges given',
      'It is injected at the same sites, by the same technique',
      'Its safety is not established under age 3'],
    answer: 0,
    ex: 'Phentolamine (OraVerse) is labeled for reversing soft-tissue anesthesia (the lip and tongue, with the functional deficits that go with it) after an injection of anesthetic with a vasoconstrictor; its effect on anesthesia of the teeth has not been assessed, so the label gives no support for reversing pulpal anesthesia. The other three are in the label. The tempting wrong answer is the age statement, which sounds like a general pediatric rule but is the label’s own: safety and efficacy are not established under 3 years.',
    why: ['Correct. Phentolamine\'s labeled indication is soft-tissue anesthesia of the lip and tongue; its effect on numbness of the teeth and jaws has not been assessed.',
      'The label bases the phentolamine dose on the number of cartridges of anesthetic with vasoconstrictor that were given.',
      'The label directs giving phentolamine after the procedure at the same locations and by the same technique (infiltration or block) as the anesthetic.',
      'The label states that safety and efficacy have not been established in patients younger than 3 years.'],
    cue: 'Phentolamine (OraVerse) is labeled for lip and tongue numbness; its label does not assess the teeth.',
    refs: ['LA-42', 'LA-43', 'LA-44', 'LA-45'], cc: 'CC27', fk: 'FK8', cog: 2, diff: 2,
    concept: 'oraverse-reversal-limits', sec: 'anes-complications' },

  { ...BASE, id: 'b-anes-0131', phase: 'tx', checked: R1x2,
    pbox: { patient: 'Female, 46 years old', cc: '"I need my wisdom teeth out, but I panic in the chair." (6 months)',
      hx: ['Hypertension, controlled', 'Lisinopril 10 mg daily', 'Allergy: codeine (nausea)', 'Accountant; drinks wine on weekends'],
      findings: ['Baseline: BP 128/82, pulse 76, SpO2 99%', 'Incremental sedation for removing teeth 1, 16, 17 and 32; intended level: moderate', 'Now: no reply to her name or to a light tap', 'After repeated loud calls of her name and a shoulder squeeze, she opens her eyes and answers a question', 'Respirations 14/min, SpO2 97%, BP 116/74, pulse 66'] },
    stem: 'Under the ADA definitions, which level is she in now?',
    choices: ['Minimal sedation',
      'Moderate sedation',
      'Deep sedation',
      'General anesthesia'],
    answer: 2, fixed: true,
    ex: 'The ADA defines the levels by response: moderate sedation keeps a purposeful response to verbal command, alone or with a light touch, while a deeply sedated patient cannot be easily aroused but responds purposefully after repeated or painful stimulation. She answers only after repeated loud calls and a squeeze, so she is deep. The tempting wrong answer is moderate sedation, chosen because her breathing and vital signs are fine; but the ADA sets the level by response, and in deep sedation cardiovascular function is usually maintained. If the dentist is qualified only for moderate sedation, the ADA says to stop the procedure until she returns to the intended level.',
    why: ['Minimal sedation keeps a normal response to verbal command; she does not reply to her name.',
      'Moderate sedation keeps a purposeful response to verbal command, alone or with light tactile stimulation; she needs repeated loud calls and a squeeze.',
      'Correct. Not easily aroused, but a purposeful response after repeated or painful stimulation, is the ADA\'s deep sedation.',
      'Under general anesthesia the patient is not arousable even by painful stimulation; she opens her eyes and answers.'],
    cue: 'Answers to voice or a light touch = moderate; answers only after repeated or painful stimulation = deep.',
    refs: ['LA-57', 'LA-58', 'LA-79', 'LA-50'], cc: 'CC19', fk: 'FK8', cog: 3, diff: 2,
    concept: 'sedation-level-drift', sec: 'anes-nitrous-sedation', hy: 'Purposeful response to voice marks moderate sedation; needing repeated or painful stimulation is deep.' },

  { ...BASE, id: 'b-anes-0132', phase: 'tx', fmt: 'except', checked: R1x2,
    stem: 'A healthy adult takes one dose of an oral sedative, within the FDA maximum recommended dose for unmonitored home use, before a restoration. Each of the following is an ADA requirement for this minimal sedation EXCEPT one. Which is the EXCEPTION?',
    choices: ['End-tidal CO2 monitoring throughout the whole visit',
      'Continual assessment of the level of sedation',
      'Another BLS-trained person besides the dentist',
      'Positive-pressure oxygen immediately available'],
    answer: 0,
    ex: 'A single oral dose within the FDA maximum recommended dose for unmonitored home use is how the ADA doses minimal sedation, though the patient\'s response sets the actual level. There the ADA requires continual assessment of the level of sedation, a second person trained in BLS and positive-pressure oxygen at hand, and it checks breathing by observing chest excursions and verifying respirations; end-tidal CO2 monitoring is required at the moderate level, unless the patient, procedure or equipment precludes it. The tempting wrong answer is the second BLS-trained person, which can sound like a rule for deeper sedation only.',
    why: ['Correct. End-tidal CO2 is the ADA\'s moderate-sedation standard for ventilation; under minimal sedation the ADA asks for observing chest excursions and verifying respirations.',
      'The ADA requires the level of sedation (such as the response to verbal commands) to be continually assessed under minimal sedation.',
      'The ADA requires at least one additional person trained in BLS to be present besides the dentist.',
      'The ADA requires a positive-pressure oxygen delivery system to be immediately available.'],
    cue: 'Minimal sedation: watch the chest and check responsiveness; end-tidal CO2 starts at moderate.',
    refs: ['LA-59', 'LA-47', 'LA-63', 'LA-49'], cc: 'CC19', fk: 'FK8', cog: 2, diff: 2,
    concept: 'minimal-sedation-monitoring', sec: 'anes-nitrous-sedation' },

  { ...BASE, id: 'b-anes-0133', phase: 'plan', checked: R1x2,
    pbox: { patient: 'Female, 41 years old', cc: '"I want these broken teeth out, but not while awake." (3 months)',
      hx: ['No medical conditions (ASA I)', 'Multivitamin daily', 'Avoided dental care for 6 years', 'Allergy: latex (rash)', 'Pharmacist; does not smoke; drinks socially'],
      findings: ['BP 124/80, pulse 78; BMI 24', 'Teeth 3 and 14: nonrestorable fractured crowns; elective extractions under moderate sedation today', 'This morning: a light meal (dry toast) at 6:00 am; a clear liquid (water) at 9:00 am'] },
    stem: 'Under the ASA minimum fasting periods in the ADA moderate sedation guideline, what is the earliest start time for the sedation?',
    choices: ['10:00 am',
      '11:00 am',
      '12:00 noon',
      '2:00 pm'],
    answer: 2, fixed: true,
    ex: 'For moderate sedation the ADA calls for a review of NPO status and fasting instructions based on the ASA table, whose minimums for healthy patients having elective procedures are 2 hours after clear liquids and 6 hours after a light meal. The water at 9:00 allows a start at 11:00, but the toast at 6:00 allows one only at noon, so the later time governs. The tempting wrong answer is 11:00 am, which counts only from the last drink.',
    why: ['Uses 4 hours, the ASA minimum after breast milk, instead of the 6 hours after a light meal.',
      'Two hours after the water meets the clear-liquid minimum, but the 6:00 am light meal still needs 6 hours.',
      'Correct. Six hours after the 6:00 am light meal is noon, later than the 11:00 am clear-liquid time.',
      'Eight hours or more is what fried or fatty food or meat may need; dry toast is a light meal, with a 6-hour minimum.'],
    cue: 'Clear liquids 2 h, light meal 6 h: count from each and take the later time.',
    refs: ['LA-80', 'LA-48'], cc: 'CC19', fk: 'FK8', cog: 3, diff: 2,
    concept: 'moderate-sedation-fasting-and-preparation', sec: 'anes-nitrous-sedation' },

  { ...BASE, id: 'b-anes-0134', phase: 'plan', checked: R1x1,
    pbox: { patient: 'Male, 38 years old', cc: '"I chipped my front tooth playing basketball." (1 week)',
      hx: ['Mild intermittent asthma', 'Albuterol inhaler as needed', 'Last dental visit 3 years ago; got through a cleaning with breaks', 'No known drug allergies', 'Firefighter; does not smoke'],
      findings: ['BP 134/84, pulse 94', 'Modified Dental Anxiety Scale completed at intake', 'Says: "The worst part is never knowing what you\'re about to do"; wants to stay awake', 'Tooth 8: incisal enamel-dentin fracture, no pulp exposure; normal response to cold'] },
    stem: 'Which behavioral technique most directly addresses the fear he describes?',
    choices: ['Guided imagery during treatment',
      'Tell-show-do before each step',
      'Progressive muscle relaxation beforehand',
      'Positive reinforcement after each step'],
    answer: 1,
    ex: 'The MDAS he completed is a validated anxiety questionnaire, and a patient who can cooperate and wants to stay awake meets none of the review\'s indications for sedation, so behavioral methods fit. What he fears is not knowing what comes next, and tell-show-do works by reducing uncertainty and making each step predictable. The tempting wrong answer is progressive muscle relaxation, a sound behavioral method, but not the one aimed at the unknown.',
    why: ['Guided imagery is a behavioral option, but the review ties reducing uncertainty and making the visit predictable to tell-show-do, not to imagery.',
      'Correct. Tell-show-do shapes behavior by reducing uncertainty and making each step predictable, which is the fear he names.',
      'Progressive muscle relaxation is a behavioral relaxation method, but the review links predictability to tell-show-do, not to relaxation.',
      'Positive reinforcement is a behavioral option, but it does not tell him what is coming; the review ties predictability to tell-show-do.'],
    cue: 'Afraid of the unknown? Tell-show-do makes each step predictable.',
    refs: ['LA-84', 'LA-83', 'LA-85'], cc: 'CC15', fk: 'FK9', cog: 3, diff: 2,
    concept: 'anxiety-assessment-and-behavioral-plan', sec: 'anes-anxiety-pain', hy: 'Measure anxiety with a validated scale; behavioral methods come first for most patients.' },

  { ...BASE, id: 'b-anes-0135', phase: 'plan', fmt: 'least', checked: R2,
    stem: 'For which patient is sedation or general anesthesia for dental anxiety LEAST indicated?',
    choices: ['A dental-phobic adult who needs several extractions',
      'An anxious adult who refuses to try behavioral methods',
      'An anxious adult not yet offered behavioral methods',
      'An anxious adult unable to cooperate with behavioral methods'],
    answer: 2,
    ex: 'A 2016 literature review on dental anxiety (Appukuttan) says sedation or general anesthesia should be sought when a patient cannot respond to or cooperate with psychotherapeutic (behavioral) methods, is unwilling to undergo them or is dental-phobic (special needs and some clinical situations can also call for it), after weighing the drugs\' risks against behavioral therapy. An anxious adult who has not yet been offered behavioral methods has shown none of these. The tempting wrong answer is the adult who refuses them, who can seem merely uncooperative, but unwillingness is itself an indication.',
    why: ['Cognitive behavior therapy is the most accepted psychological treatment for phobia, but the review also names dental phobia as an indication, and the extent of dental needs is weighed too.',
      'Refusal can look like mere difficulty, but unwillingness to undergo psychotherapeutic (behavioral) treatment is one of the review\'s indications.',
      'Correct. For anxiety, the review turns to drugs when a patient cannot cooperate with behavioral methods, will not undergo them or is dental-phobic; an adult not yet offered them has shown none of these.',
      'More behavioral attempts are not the answer here: inability to respond to and cooperate with behavioral methods is one of the review\'s indications.'],
    cue: 'Drugs for anxiety when behavioral care cannot work: cannot cooperate, will not try, or phobic.',
    refs: ['LA-85', 'LA-84'], cc: 'CC15', fk: 'FK9', cog: 2, diff: 2,
    concept: 'when-to-choose-pharmacologic-anxiety-control', sec: 'anes-anxiety-pain' },
 {
   id: 'b-anes-0139',
   lec: 'anes',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   pbox: {
     patient: 'Female, 38 years old',
     cc: '"My lower left back tooth throbs at night." (3 days)',
     hx: [
       'Seasonal allergies; cetirizine as needed',
       'No known drug allergies',
       'Dental hygienist; nonsmoker'
     ],
     findings: [
       'BP 122/76, pulse 80',
       'Tooth 19: deep occlusal caries; lingering cold pain',
       'Tender to percussion; no swelling'
     ]
   },
   stem: 'After a 2% lidocaine mandibular block and buccal infiltration with 4% articaine, lip and tongue are numb, yet tooth 19 hurts sharply during access. Per a 2025 review, which supplemental technique showed superior success rates in large studies?',
   choices: [
     'Intraligamentary injection',
     'Intraosseous injection',
     'High mandibular block',
     'Intrapulpal injection'
   ],
   answer: 1,
   fixed: false,
   ex: 'Acute pulpitis often resists standard anesthesia, and lip or tongue numbness does not guarantee a numb pulp. The first-line lower-arch step from the 2025 review—a 2% lidocaine block plus a 4% articaine buccal infiltration—has already been given without pulpal success. In large studies cited by that review, intraosseous injections achieved superior success rates over alternative supplementary options by depositing anesthetic directly into cancellous alveolar bone next to the tooth. The most tempting wrong answer is the intraligamentary injection, which is also a listed supplemental option but lacks that superior-success finding.',
   why: [
     'The periodontal ligament injection is a listed supplemental option that produces localized soft-tissue and single-tooth pulpal anesthesia, yet the 2025 review singles out intraosseous—not intraligamentary—injections for superior success rates in large studies.',
     'Correct. Depositing anesthetic into cancellous alveolar bone beside tooth 19 gives rapid pulpal anesthesia with less extra soft-tissue numbness than a block, and large studies cited in the 2025 review showed superior success rates over alternatives.',
     'High mandibular blocks appear among supplementary options for acute pain in the 2025 review, but they were not cited as having superior success rates over alternatives in large studies.',
     'Intrapulpal injection is also listed as a supplementary option for persistent pain, yet the 2025 review attributes superior success rates in large studies specifically to intraosseous delivery.'
   ],
   cue: 'Hot lower molar past block plus articaine infiltration: intraosseous leads large studies for supplemental success.',
   refs: [
     'LA-71',
     'LA-36',
     'LA-35'
   ],
   cc: 'CC19',
   fk: 'FK1',
   fk2: [
     'FK8'
   ],
   cog: 3,
   diff: 2,
   concept: 'supplemental-anesthesia-hot-tooth',
   sec: 'anes-techniques',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0140',
   lec: 'anes',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   pbox: {
     patient: 'Male, 44 years old',
     cc: '"Cold coffee sets off a deep ache in my lower right molar." (4 days)',
     hx: [
       'No medical conditions; takes no medications',
       'No known drug allergies',
       'Accountant; runs 3 times weekly'
     ],
     findings: [
       'BP 126/78, pulse 72',
       'Tooth 31: deep distal caries; prolonged cold pain',
       'No swelling or sinus tract'
     ]
   },
   stem: "Root canal therapy on tooth 31 is booked in 2 days, and the dentist advises him to take ibuprofen before the visit. Which action of the drug can help after treatment?",
   choices: ["Lowers prostaglandin synthesis to reduce inflammation","Lowers leukotriene synthesis to reduce sensitization","Blocks histamine receptors to reduce inflammation","Activates central opioid receptors to reduce sensitization"],
   answer: 0,
   fixed: false,
   ex: 'In symptomatic irreversible pulpitis, an NSAID taken before treatment can improve local anesthetic success when it is safe for the patient. Because it also lowers prostaglandin synthesis, postoperative inflammation and sensitization may be reduced. The most tempting wrong answer is lower leukotriene synthesis, which is not the pathway behind this benefit.',
   why: ["Correct. Ibuprofen cuts prostaglandin production, so inflammation and sensitization after treatment can be lower.","The effect described for a preoperative NSAID is on prostaglandins, not leukotrienes.","This describes an antihistamine; the NSAID benefit comes from lower prostaglandin production.","This describes an opioid; ibuprofen's benefit here comes from lower prostaglandin production."],
   cue: 'Preop NSAID in pulpitis: better anesthesia, fewer prostaglandins afterward.',
   refs: ["LA-72"],
   cc: "CC19",
   fk: 'FK8',
   fk2: [
     'FK1'
   ],
   cog: 2,
   diff: 2,
   concept: 'preemptive-nsaid-in-pulpitis',
   sec: 'anes-anxiety-pain',
   added: '2026-12-26',
   checked: SECOND3
 },
 {
   id: 'b-anes-0141',
   lec: 'anes',
   type: 'mcq',
   fmt: 'except',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   stem: 'Before planning nitrous oxide/oxygen for restorations in an anxious 16-year-old female, the dentist reviews her medical history. According to the AAPD, each of the following is a possible contraindication to nitrous oxide/oxygen EXCEPT one. Which is the EXCEPTION?',
   choices: ["Asthma","Sinusitis","Bleomycin therapy","First-trimester pregnancy"],
   answer: 0,
   fixed: false,
   ex: 'The AAPD states that nitrous oxide/oxygen is not contraindicated in asthma, since it does not irritate the airway and, by easing stress, may lower the risk of an attack. First-trimester pregnancy, bleomycin treatment, and sinusitis are all listed as possible contraindications. The most tempting wrong answer is sinusitis, which seems minor but interferes with nasal breathing.',
   why: ["Correct. The AAPD does not treat asthma as a contraindication; the gas does not irritate the airway, and lowering stress can help prevent an attack.","Sinusitis is on the AAPD list because it can hinder breathing through the nose.","Bleomycin treatment appears on the AAPD list of possible contraindications.","The first trimester is on the AAPD list, and the prenatal provider should be consulted before any use in pregnancy."],
   cue: 'Asthma is acceptable for nitrous; blocked nose, bleomycin, and first trimester are cautions.',
   refs: [
     'LA-53',
     'RES-11',
     'LA-78'
   ],
   cc: 'CC19',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'nitrous-contraindication-screen',
   sec: 'anes-nitrous-sedation',
   added: '2026-12-26',
   checked: SECOND2
 },
 {
   id: 'b-anes-0142',
   lec: 'anes',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   pbox: {
     patient: 'Female, 9 years old, 30 kg (66 lb)',
     cc: '"I get scared when the dentist checks my teeth." (since age 5)',
     hx: [
       'No medical conditions; takes no medications',
       'No known drug allergies',
       'Plays soccer; enjoys drawing'
     ],
     findings: [
       'BP 106/66, pulse 86',
       'Tooth 14: occlusal caries into dentin',
       'Normal brief cold response; no swelling'
     ]
   },
   stem: 'Nitrous oxide/oxygen is titrated to 35% for restoring tooth 14, and the child appears relaxed after 3 minutes. Under AAPD guidance, what is the most appropriate next step?',
   choices: ["Give local anesthetic, then prepare tooth 14","Raise nitrous oxide to 50%, then prepare tooth 14","Wait 5 minutes longer, then prepare tooth 14","Check for numbness with an explorer, then prepare tooth 14"],
   answer: 0,
   fixed: false,
   ex: 'Nitrous oxide/oxygen at 30% to 40% usually gives analgesia and anxiolysis, but the AAPD reports that it leaves pulpal sensitivity unaffected. A vital tooth with caries into dentin therefore still needs local anesthetic before preparation. The most tempting wrong answer is raising the concentration, which is no substitute for local anesthesia.',
   why: ["Correct. Nitrous oxide eases anxiety and pressure pain, but the pulp can still feel, so a responsive tooth with dentin caries needs local anesthetic.","A stronger mixture does not replace local anesthetic; 30% to 40% already gives the usual analgesia and anxiolysis.","Onset takes about 2 to 3 minutes, and further waiting does not produce pulpal anesthesia.","A mild response to the explorer can mislead, because nitrous oxide dulls pressure pain while pulpal sensitivity is unaffected."],
   cue: 'Relaxed on nitrous is not numb: still give local anesthetic.',
   refs: [
     'LA-56',
     'LA-51',
     'LA-74'
   ],
   cc: 'CC19',
   fk: 'FK8',
   cog: 2,
   diff: 1,
   concept: 'nitrous-is-not-local-anesthesia',
   sec: 'anes-nitrous-sedation',
   added: '2026-12-26',
   checked: SECOND2
 },
 {
   id: 'b-anes-0143',
   lec: 'anes',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   pbox: {
     patient: 'Male, 8 years old, 25 kg (55 lb)',
     cc: '"Cold juice bothers my back teeth." (2 weeks)',
     hx: [
       'Healthy; takes no medications',
       'No drug allergies',
       'Prior dental anxiety; likes baseball'
     ],
     findings: [
       'BP 108/68, pulse 84',
       'Teeth 19, 30: dentin caries; normal cold test'
     ]
   },
   stem: 'Oral midazolam and 2% lidocaine (34 mg/1.7 mL) are planned. Per the AAPD, which approach to the lidocaine maximum is appropriate?',
   choices: ["Start at 110 mg, then set a lower limit","Start at 175 mg, then set a lower limit","Keep 110 mg as the limit, with no reduction","Keep 175 mg as the limit, with no reduction"],
   answer: 0,
   fixed: false,
   ex: 'For a 25 kg child, the AAPD lidocaine limit of 4.4 mg/kg gives 110 mg before any adjustment. Because a local anesthetic given with a sedative may enhance sedation, the AAPD advises lowering that figure, with no set formula, and recording every drug by time. The most tempting wrong answer keeps 110 mg and ignores the added CNS depressant.',
   why: ["Correct. 25 kg at 4.4 mg/kg gives 110 mg, and the AAPD advises a lower figure when a CNS depressant is added.","Lowering is right, but 175 mg comes from the 7 mg/kg label maximum, not the AAPD's 4.4 mg/kg.","110 mg is the unadjusted AAPD figure for 25 kg; with midazolam the planned maximum should be lower.","This starts from the label's 7 mg/kg and also ignores the added sedative."],
   cue: 'Sedative plus lidocaine: start from 4.4 mg/kg, go lower, time-log every drug.',
   refs: [
     'LA-5',
     'LA-25'
   ],
   cc: 'CC19',
   fk: 'FK8',
   cog: 3,
   diff: 2,
   concept: 'dose-planning-with-sedation',
   sec: 'anes-max-doses',
   added: '2026-12-26',
   checked: SECOND3
 },
 {
   id: 'b-anes-0144',
   lec: 'anes',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   pbox: {
     patient: 'Female, 12 years old, 40 kg (88 lb)',
     cc: '"My upper molar aches with sweets." (1 month)',
     hx: [
       'Mild eczema; topical cream',
       'No drug allergies',
       'Competitive swimmer'
     ],
     findings: [
       'BP 110/70, pulse 78',
       'Tooth 3: dentin caries; normal cold test'
     ]
   },
   stem: 'After restoring tooth 3 under 40% nitrous oxide/oxygen, the hood comes off immediately so she breathes room air. Per the AAPD, what explains diffusion hypoxia?',
   choices: [
     'Gas irritates bronchi, impairing airway oxygen exchange',
     'Gas lingers for hours, delaying patient recovery',
     'Gas leaves blood into alveoli, diluting oxygen',
     'Gas remains locally, prolonging pulpal pain relief'
   ],
   answer: 2,
   fixed: false,
   ex: 'Skipping the AAPD-recommended minimum of 5 minutes on 100% oxygen after shutting off nitrous oxide risks diffusion hypoxia. As nitrous oxide exits the bloodstream quickly into the alveoli, it lowers the alveolar oxygen concentration. The most tempting wrong answer is that gas lingers for hours, yet the AAPD reports rapid clearance and recovery in 2 to 3 minutes—precisely why rapid exit into the alveoli is the issue rather than prolonged retention.',
   why: [
     'According to AAPD guidance, nitrous oxide avoids irritating the trachea and bronchi, so airway constriction does not cause diffusion hypoxia.',
     'Nitrous oxide clears rapidly with a 2-to-3-minute recovery time; its quick outward diffusion, not prolonged retention in blood, dilutes alveolar oxygen.',
     'Correct. Once nitrous oxide flow stops, rapid movement of the gas from blood into the alveoli dilutes oxygen there, which is why the AAPD calls for at least 5 minutes of 100% oxygen.',
     'Rapid clearance leaves no postoperative analgesia, and the AAPD reports that pulpal sensitivity is unaffected during nitrous oxide/oxygen delivery.'
   ],
   cue: 'Diffusion hypoxia: fast exit of nitrous from blood to alveoli dilutes alveolar O2—give 100% O2 for ≥5 min.',
   refs: [
     'LA-75',
     'LA-52',
     'LA-74',
     'LA-56',
     'RES-11'
   ],
   cc: 'CC19',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'post-nitrous-oxygen',
   sec: 'anes-nitrous-sedation',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0145',
   lec: 'anes',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   pbox: {
     patient: 'Male, 13 years old, 45 kg (99 lb)',
     cc: '"Both lower back teeth hurt when he chews." (3 weeks)',
     hx: [
       'Mild intellectual disability; lives with parents',
       'No other conditions; no drug allergies',
       'Enjoys puzzles; attends eighth grade'
     ],
     findings: [
       'BP 114/72, pulse 80',
       'Teeth 19, 30: unrestorable caries; extractions planned',
       'No facial swelling or trismus'
     ]
   },
   stem: 'After bilateral mandibular blocks for extracting teeth 19 and 30, the dentist considers 0.5% bupivacaine with epinephrine 1:200,000 for longer pain control. Per the AAPD, which decision is appropriate?',
   choices: ["Use it; at 13 he is past the 12-year age limit","Use it; warning his parents offsets the biting risk","Avoid it; prolonged numbness invites self-injury","Avoid it; it is not advised for anyone under 16"],
   answer: 2,
   fixed: false,
   ex: "At 13 he is past the age below which bupivacaine is not recommended, but he has an intellectual disability. The AAPD contraindicates it in that group because its long soft-tissue effect raises the risk of self-inflicted injury, and bilateral mandibular blocks may add to that risk. The most tempting wrong answer is using it because he is over 12.",
   why: ["Passing age 12 removes only the age caution; the AAPD still contraindicates bupivacaine with intellectual disability.","Caregivers should be warned about biting after any block, but a warning does not lift the contraindication.","Correct. Long soft-tissue anesthesia raises the risk of biting injury, so the AAPD contraindicates bupivacaine for intellectually disabled patients.","The AAPD age line is 12, so at 13 his age is not the reason to avoid it."],
   cue: 'Bupivacaine: being 12 or older does not override intellectual disability (biting risk).',
   refs: [
     'LA-24',
     'LA-73',
     'LA-5'
   ],
   cc: 'CC27',
   fk: 'FK8',
   cog: 3,
   diff: 2,
   concept: 'soft-tissue-self-injury',
   sec: 'anes-complications',
   added: '2026-12-26',
   checked: SECOND2
 },
 {
   id: 'b-anes-0146',
   lec: 'anes',
   type: 'mcq',
   fmt: 'not',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   stem: 'A 14-year-old male reports persistent lower lip numbness 24 hours after a mandibular block. Per the AAPD, which statement about paresthesia is NOT accurate?',
   choices: [
     'It means persistent anesthesia beyond expected duration',
     'It is reported less often with 4% solutions',
     'It may follow trauma from the injection needle',
     'An electric shock during injection signals possible risk'
   ],
   answer: 1,
   fixed: false,
   ex: "Under AAPD pediatric guidance, higher rates of paresthesia are reported for 4% agents (articaine, prilocaine) than for lower-concentration solutions, making the claim that it is less common with 4% solutions inaccurate. Note that this concentration comparison reflects the AAPD's report; a 2025 review indicates recent high-quality evidence suggesting 4% articaine may not increase sensory disturbance relative to 2% lidocaine. The most tempting wrong answer is dismissing the electric-shock sensation, yet the AAPD warns that it can precede persistent numbness.",
   why: [
     'The AAPD accurately defines paresthesia as persistent anesthesia lasting beyond its expected duration.',
     'Correct. This statement is inaccurate under AAPD guidance, which reports higher rates for 4% agents (articaine, prilocaine) than for lower-concentration solutions (though a 2025 review notes newer evidence suggests 4% articaine may not raise sensory disturbance risk over 2% lidocaine).',
     'The AAPD identifies trauma to the nerve, including needle trauma during injection, as a possible cause of paresthesia.',
     'The AAPD warns that a patient experiencing an electric-shock sensation during injection may develop persistent anesthesia.'
   ],
   cue: 'AAPD paresthesia report: 4% solutions cited more often (note 2025 review disagrees for articaine vs 2% lidocaine).',
   refs: [
     'LA-41',
     'LA-11',
     'LA-71'
   ],
   cc: 'CC27',
   fk: 'FK1',
   fk2: [
     'FK8'
   ],
   cog: 2,
   diff: 2,
   concept: 'paresthesia-definition-and-warning',
   sec: 'anes-complications',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0147',
   lec: "anes",
   type: "mcq",
   ov: {"inbde":"DoD2018/CG2026"},
   pbox: {"patient":"Female, 46 years old, 66 kg (145 lb)","cc":"\"A piece of my lower left back tooth chipped off.\" (2 weeks)","hx":["Hyperlipidemia; atorvastatin 20 mg daily","Reports hives and wheezing 5 minutes after lidocaine with epinephrine in 2021 (US clinic)","Elementary teacher; walks her dog daily"],"findings":["BP 124/78, pulse 74","Tooth 19: fractured lingual cusp; normal cold test","No pain or swelling; crown planned"]},
   stem: "What is the best next step before her crown preparation?",
   choices: ["Refer her for skin testing, then a challenge if needed","Give a small test dose of plain mepivacaine in the chair","Premedicate with an antihistamine, then use lidocaine","Record a sulfite allergy, and use plain solutions from now on"],
   answer: 0,
   fixed: false,
   ex: "True allergy to an amide anesthetic is exceedingly rare, but hives with wheezing soon after an injection cannot be dismissed. With no pain or swelling, the crown can wait, so she should see an allergist or immunologist, whose testing can rule out allergy before re-exposure. The most tempting wrong answer is a test dose of plain mepivacaine, which avoids sulfite but exposes her to another amide before the cause is known.",
   why: ["Correct. Hives and wheezing make allergy possible, so an allergist's intradermal testing, and a challenge if needed, should come before she is given it again.","A plain solution avoids sulfite, but this exposes her to another amide before anyone knows the cause. Testing belongs with an allergist who can treat a reaction.","Premedicating doesn't show whether she is allergic, and it gives her the suspected drug again before anyone knows.","Sulfite is one possible cause, but nothing has shown it. Labeling her without testing could leave the real cause in use."],
   cue: "Suspected anesthetic allergy and elective care: test first.",
   refs: ["LA-65","LA-10"],
   cc: "CC27",
   fk: "FK8",
   cog: 3,
   diff: 2,
   concept: "allergy-versus-psychogenic-reaction",
   sec: "anes-complications",
   added: "2026-12-26",
   checked: QB03R7
 },
 {
   id: 'b-anes-0148',
   lec: 'anes',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   pbox: {
     patient: 'Male, 52 years old',
     cc: '"My upper right fillings cracked." (1 month)',
     hx: [
       'GERD; omeprazole 20 mg daily',
       'No drug allergies',
       'Dispatcher; former smoker'
     ],
     findings: [
       'BP 130/82, pulse 76',
       'Teeth 3, 4: cracked amalgams; normal cold test'
     ]
   },
   stem: "A posterior superior alveolar block has been given to restore teeth 3 and 4. Assume all three superior alveolar nerves are present on this side. Which additional injection best completes pulpal anesthesia of both teeth?",
   choices: ["Anterior superior alveolar infiltration above the canine","Second posterior superior alveolar injection","Middle superior alveolar injection","Greater palatine nerve block"],
   answer: 2,
   fixed: false,
   ex: "A posterior superior alveolar block numbs the maxillary molars except the mesiobuccal part of the first molar. The middle superior alveolar injection covers that part and both premolars, so together they numb teeth 3 and 4. The tempting wrong answer is a second posterior superior alveolar injection, which would repeat the same coverage. In many people the middle superior alveolar nerve is absent, so test both teeth before starting.",
   why: ["Given above the canine, this numbs the canine and the teeth in front of it. The middle superior alveolar nerve still supplies the premolars.","The first one already covers most of tooth 3. A second would still miss tooth 4 and the mesiobuccal part of tooth 3.","Correct. It covers both premolars and the mesiobuccal part of the first molar, the areas a posterior superior alveolar block leaves out.","That block numbs palatal soft tissue and bone, not the pulps of teeth 3 and 4."],
   cue: "PSA for the molars; MSA for the premolars and the first molar's mesiobuccal part.",
   refs: ["LA-29","LA-30"],
   cc: 'CC19',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'psa-msa-first-molar',
   sec: 'anes-techniques',
   added: '2026-12-26',
   checked: QB05D
 },
 {
   id: 'b-anes-0150',
   lec: 'anes',
   type: 'mcq',
   stem: 'After buccal infiltration of 3% mepivacaine plain next to the nerve supplying tooth 4, local anesthetic molecules bind their target channels. Which membrane event fails to occur at that anesthetized segment, halting a propagating action potential?',
   choices: [
     'Hyperpolarization of the nerve membrane',
     'Repolarization of the nerve membrane',
     'Afterhyperpolarization of the nerve membrane',
     'Depolarization of the nerve membrane'
   ],
   answer: 3,
   fixed: false,
   ex: 'Local anesthetics bind sodium channels in nerve cells and keep sodium from entering, which prevents membrane depolarization and stops the action potential from advancing. The tempting wrong answer is hyperpolarization, which is another way to quiet an excitable membrane, but local anesthetics act by preventing depolarization rather than forcing hyperpolarization.',
   why: [
     'Local anesthetics block sodium entry to prevent depolarization rather than preventing hyperpolarization.',
     'Impulse arrest comes from keeping sodium out so depolarization cannot occur, not from blocking repolarization.',
     'The shared mechanism stops propagating impulses by preventing depolarization, not afterhyperpolarization.',
     'Correct. Blocking sodium entry keeps the nerve membrane from depolarizing, so the action potential stops traveling past that segment.'
   ],
   cue: 'Sodium blocked -> no depolarization -> action potential halts.',
   refs: [
     'LA-13'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 1,
   diff: 1,
   concept: 'sodium-channel-block',
   sec: 'anes-mechanism',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0151',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Female, 33 years old',
     cc: '"My upper front tooth throbs and looks puffy." (4 days)',
     hx: [
       'Hypothyroidism',
       'Levothyroxine 50 mcg daily',
       'No known drug allergies',
       'Drinks coffee daily'
     ],
     findings: [
       'BP 118/76, pulse 82',
       'Tooth 9: no cold response; tender to percussion',
       'Fluctuant buccal swelling over tooth 9 apex'
     ]
   },
   stem: 'Lidocaine 2% with epinephrine infiltrated beside the swelling (roughly pH 5.2) gives poor anesthesia. Which statement accurately describes the anesthetic behavior at that site?',
   choices: [
     'More molecules stay lipid-soluble, speeding nerve entry',
     'Local infection guarantees complete anesthesia failure',
     'More molecules stay water-soluble, limiting entry',
     'Weak protein binding shortens local pulpal duration'
   ],
   answer: 2,
   fixed: false,
   ex: 'Lower pH in infected tissue shifts more local anesthetic toward the water-soluble, ionized form, which crosses the nerve membrane poorly and makes profound anesthesia harder to obtain. The tempting wrong answer is that local infection guarantees complete failure, but the lower pH makes anesthesia harder rather than making failure inevitable. Protein binding relates to duration rather than the pH-driven difficulty in achieving initial nerve entry.',
   why: [
     'Low tissue pH shifts drug away from the lipid-soluble, uncharged form that crosses the membrane readily.',
     'Infection makes anesthesia harder to achieve, not guaranteed to fail in every case.',
     'Correct. Acidic infected tissue favors the water-soluble, ionized form, which penetrates the nerve membrane poorly.',
     'Protein binding influences duration of action, not the low-pH barrier to crossing the nerve membrane.'
   ],
   cue: 'Acidic site (~pH 5.2) = more water-soluble drug = harder, not impossible.',
   refs: [
     'LA-17',
     'LA-16',
     'LA-18'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 3,
   diff: 2,
   concept: 'infected-tissue-and-ionization',
   sec: 'anes-mechanism',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0152',
   lec: 'anes',
   type: 'mcq',
   fmt: 'least',
   pbox: {
     patient: 'Female, 44 years old',
     cc: '"Two upper left teeth need crowns." (3 weeks)',
     hx: [
       'Mild gastroesophageal reflux',
       'Omeprazole 20 mg daily',
       'No known drug allergies',
       'Teaches third grade'
     ],
     findings: [
       'BP 116/72, pulse 66',
       'Teeth 13 and 14: cracked restorations; normal cold response',
       'Long restorative visit planned'
     ]
   },
   stem: 'The dentist reviews pharmacologic variables so anesthesia will last through both crown preparations. Which factor is LEAST likely to prolong the duration of anesthesia?',
   choices: [
     'Lower pKa of the local anesthetic',
     'Greater protein binding of the anesthetic',
     'Adding a vasoconstrictor to the solution',
     'Reduced vascularity at the injection site'
   ],
   answer: 0,
   fixed: false,
   ex: 'A lower pKa leaves a larger lipid-soluble, uncharged fraction at physiologic pH, so it generally speeds onset rather than lengthening duration. Longer duration is tied to greater protein binding, adding a vasoconstrictor, and slower removal due to lower local vascularity. The tempting wrong answer is reduced vascularity, for someone who forgets that less blood flow slows diffusion away and keeps drug at the nerve longer.',
   why: [
     'Correct. A lower pKa generally speeds onset by increasing the uncharged fraction; it is not a primary factor prolonging duration.',
     'Greater protein binding is associated with longer anesthetic duration.',
     'Adding a vasoconstrictor reduces local uptake into the circulation, extending anesthesia at the site.',
     'Local vascularity governs redistribution away from the site, so reduced vascularity helps keep the drug longer.'
   ],
   cue: 'pKa drives onset; protein binding, vasoconstrictor, and vascularity drive duration.',
   refs: [
     'LA-16',
     'LA-18',
     'VC-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'onset-and-duration-factors',
   sec: 'anes-mechanism',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0153',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Male, 47 years old',
     cc: '"My lower left back tooth broke." (5 days)',
     hx: [
       'Seasonal allergies',
       'Loratadine 10 mg daily',
       'Knee osteoarthritis; acetaminophen as needed',
       'No known drug allergies'
     ],
     findings: [
       'BP 122/76, pulse 72',
       'Tooth 19: fractured lingual cusp; brief cold response',
       'Plan: crown preparation today'
     ]
   },
   stem: 'The dentist applies 20% benzocaine gel before injecting 4% articaine with epinephrine 1:100,000. Which chemical-class pairing matches the topical agent followed by the injectable agent?',
   choices: [
     'Ester followed by ester',
     'Ester followed by amide',
     'Amide followed by ester',
     'Amide followed by amide'
   ],
   answer: 1,
   fixed: false,
   ex: "Benzocaine is an ester-class topical anesthetic, whereas articaine is classed as an amide injectable even though it carries an extra ester linkage. The tempting wrong answer is ester followed by ester, a common slip caused by articaine's ester linkage. Amide followed by amide would match topical 5% lidocaine followed by articaine, not benzocaine.",
   why: [
     'Benzocaine is an ester, but articaine remains an amide-type anesthetic despite its extra ester linkage.',
     'Correct. Benzocaine is an ester and articaine is classed as an amide.',
     'This reverses both classes: benzocaine is an ester, and articaine is an amide.',
     'Articaine is an amide, but benzocaine is an ester rather than an amide (unlike 5% lidocaine topical).'
   ],
   cue: 'Benzocaine = ester; articaine = amide carrying an extra ester linkage.',
   refs: [
     'LA-14',
     'LA-19',
     'LA-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'amide-ester-classes',
   sec: 'anes-amides-esters',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0154',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Male, 63 years old',
     cc: '"My upper right molar feels sharp." (1 week)',
     hx: [
       'Cirrhosis from chronic hepatitis C',
       'Lactulose daily',
       'Vitamin D 1,000 IU daily',
       'No known drug allergies'
     ],
     findings: [
       'BP 118/72, pulse 78',
       'Tooth 3: lost disto-occlusal amalgam; brief cold response',
       'No swelling or percussion tenderness'
     ]
   },
   stem: 'Articaine 4% with epinephrine 1:100,000 is considered for tooth 3. Given his liver status, which statement about articaine clearance is most accurate?',
   choices: ["Mainly in blood; severe liver disease still calls for caution","Mainly in blood; severe liver disease calls for no caution","Mainly in liver; severe liver disease may double its half-life","Mainly in liver; severe liver disease forbids its use"],
   answer: 0,
   fixed: false,
   ex: 'Plasma carboxyesterase converts most articaine to inactive articainic acid, with only about 5% to 10% handled by liver P450. Even so, product labeling advises caution in severe liver disease. The most tempting wrong answer pairs blood clearance with no need for caution.',
   why: ["Correct. Plasma carboxyesterase clears most of the drug in blood, yet its label still advises caution in severe liver disease.","Blood clearance is right, but the Septocaine label still advises caution with severe hepatic disease.","Articaine is cleared mostly in blood; a half-life that can double or more is described for lidocaine.","Liver P450 handles only about 5% to 10% of the dose, and the label advises caution rather than barring use."],
   cue: 'Articaine: cleared mostly in blood, but still be careful in severe liver disease.',
   refs: [
     'LA-64',
     'LA-15',
     'LIV-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 3,
   diff: 3,
   concept: 'articaine-plasma-metabolism',
   sec: 'anes-amides-esters',
   added: '2026-12-26',
   checked: SECOND2
 },
 {
   id: 'b-anes-0155',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Male, 39 years old',
     cc: '"Little sores appeared where the numbing gel sat." (3 days)',
     hx: [
       'Visit 5 days ago: 20% benzocaine gel before tooth 14 infiltration',
       'Occasional migraines; sumatriptan as needed',
       'No prior drug allergies reported'
     ],
     findings: [
       'BP 120/78, pulse 72',
       'Shallow aphthous-like ulcers at tooth 14 buccal vestibule',
       'Restoration intact; normal occlusion'
     ]
   },
   stem: 'Which interpretation of these ulcers is most accurate before planning future dental visits?',
   choices: [
     'Confirmed diagnosis of true benzocaine allergy',
     'Possible cross-reaction with topical amide lidocaine',
     'Possible sensitivity to an ester topical',
     'Routine irritation needing no agent change'
   ],
   answer: 2,
   fixed: false,
   ex: 'Aphthous-like ulcers following topical benzocaine may signal sensitivity to that ester agent, and amide topical lidocaine is preferred at later visits. The tempting wrong answer labels the ulcers a confirmed allergy, yet they suggest possible sensitivity rather than proof of allergy. Leaving benzocaine unchanged overlooks the advice to switch agents, and lidocaine is a different chemical class (amide) recommended for future appointments.',
   why: [
     'Aphthous-like ulcers after benzocaine indicate possible sensitivity, not proof of an allergy.',
     'Benzocaine is an ester, whereas lidocaine is an amide and is recommended as the topical replacement.',
     'Correct. Ulcers after benzocaine suggest possible sensitivity to an ester-class topical anesthetic.',
     'Switching to topical lidocaine at future appointments is advised rather than repeating benzocaine.'
   ],
   cue: 'Ulcers after benzocaine = possible ester sensitivity (not proven allergy); switch to amide lidocaine.',
   refs: [
     'LA-66',
     'LA-14'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'ester-topical-sensitivity',
   sec: 'anes-amides-esters',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0156',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Male, 9 years old',
     cc: '"My lower back tooth hurts with cold drinks." (1 week)',
     hx: [
       'Mild intermittent asthma',
       'Albuterol inhaler as needed',
       'Plays soccer',
       'No known drug allergies'
     ],
     findings: [
       'Weight 30 kg (66 lb)',
       'Tooth K: deep distal caries; brief cold response; no swelling',
       'Cooperative with tell-show-do'
     ]
   },
   stem: 'A dentist uses 2% lidocaine with epinephrine 1:100,000 (roughly pH 4.5). According to the AAPD, besides potentially increasing injection pain, which additional effect may this acidity have?',
   choices: [
     'Speeding the onset of anesthesia',
     'Shortening the duration of anesthesia',
     'Shortening the vasoconstrictor shelf life',
     'Slowing the onset of anesthesia'
   ],
   answer: 3,
   fixed: false,
   ex: 'Per the AAPD, epinephrine-containing anesthetic solutions are acidified to roughly pH 4.5 to prolong vasoconstrictor shelf life, and that acidity may activate acid-sensing nociceptors and slow anesthetic onset. The tempting wrong answer is speeding onset, which reverses the acid-ionization effect: lower pH reduces the lipid-soluble fraction able to cross the nerve membrane. Vasoconstriction slows systemic absorption and lengthens local duration rather than shortening it.',
   why: [
     'Higher acidity lowers the uncharged, lipid-soluble fraction; the AAPD states it may slow onset rather than speed it.',
     'Vasoconstriction slows absorption into the bloodstream and lengthens duration rather than shortening it.',
     'The acidic pH is chosen specifically to prolong, not shorten, the epinephrine shelf life.',
     'Correct. The AAPD states that the greater acidity of epinephrine-containing solutions may slow anesthetic onset.'
   ],
   cue: 'Acidic epi solution (~pH 4.5): longer shelf life, may sting more and slow onset.',
   refs: [
     'VC-10',
     'VC-9',
     'LA-16',
     'LA-17'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'epinephrine-solution-acidity',
   sec: 'anes-vasoconstrictors',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0157',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Female, 11 years old',
     cc: '"My back teeth ache with cold water." (2 weeks)',
     hx: [
       'No medical conditions',
       'No daily medications',
       'No known drug allergies',
       'Plays clarinet'
     ],
     findings: [
       'Weight 40 kg (88 lb)',
       'Teeth 19 and 20: occlusal caries into dentin',
       'Normal cold response; no swelling'
     ]
   },
   stem: 'She has received two 1.7-mL cartridges of 3% mepivacaine plain. Under AAPD guidance, how many additional milligrams of mepivacaine remain available at this visit?',
   choices: [
     '74 mg',
     '108 mg',
     '162 mg',
     '176 mg'
   ],
   answer: 0,
   fixed: true,
   ex: 'The AAPD maximum for mepivacaine is 4.4 mg/kg (2 mg/lb), giving 4.4 × 40 kg = 176 mg total (well below the 400-mg adult ceiling). Each 1.7-mL cartridge of 3% mepivacaine holds 51 mg, so two cartridges deliver 102 mg, leaving 176 − 102 = 74 mg (at most one more full cartridge). The tempting wrong answer is 162 mg, which substitutes the 6.6 mg/kg label maximum (264 mg total) instead of the AAPD figure.',
   why: [
     'Correct. AAPD max = 4.4 mg/kg × 40 kg = 176 mg; minus two 51-mg cartridges (102 mg) leaves 74 mg.',
     'Uses 34 mg per cartridge (a 2% solution) instead of 51 mg for 3%: 176 − 68 = 108 mg.',
     "Uses the 6.6 mg/kg label maximum (264 mg) instead of AAPD's 4.4 mg/kg: 264 − 102 = 162 mg.",
     'Reports the full 176-mg AAPD ceiling without subtracting the 102 mg already administered.'
   ],
   cue: 'AAPD mepivacaine: 4.4 mg/kg (2 mg/lb); 3% plain = 51 mg/1.7 mL; subtract given dose.',
   refs: [
     'LA-5',
     'LA-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 3,
   diff: 2,
   concept: 'pediatric-aapd-max-dose',
   sec: 'anes-max-doses',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0158',
   lec: "anes",
   type: "mcq",
   pbox: {"patient":"Female, 16 years old","cc":"\"Numbing shots make me wheeze.\" (2 years)","hx":["Mild asthma; albuterol inhaler rarely","Has only had dental cartridges with epinephrine; skin tests to lidocaine and articaine were negative","Wheezing after eating dried apricots","Tonsillectomy at age 7"],"findings":["Weight 55 kg (121 lb); BP 110/70, pulse 74","Tooth 13: mesio-occlusal caries into dentin; normal cold response"]},
   stem: "Which ingredient of the cartridges most likely explains the wheezing?",
   choices: ["Articaine hydrochloride","Epinephrine","Methylparaben","Sodium metabisulfite"],
   answer: 3,
   fixed: false,
   ex: "Epinephrine and levonordefrin are protected by a sulfite antioxidant, so any cartridge with a vasoconstrictor can bring on asthma in a sulfite-sensitive person, whichever anesthetic drug it holds. Dried fruit is often preserved with sulfites, which fits her history. Plain 3% mepivacaine has no vasoconstrictor and is labeled sulfite free. The most tempting wrong answer is methylparaben, a preservative that has been taken out of US dental cartridges.",
   why: ["Her skin test to articaine was negative, and a true allergy to an amide anesthetic is exceedingly rare.","Epinephrine relaxes the airways. It can cause a racing heart and tremor, but not wheezing.","Dental cartridges sold in the US no longer contain methylparaben.","Correct. This antioxidant protects the epinephrine, and it can set off asthma in sulfite-sensitive people. Dried apricots are often preserved with sulfites too."],
   cue: "The sulfite travels with the vasoconstrictor, not with the anesthetic drug. Choose a plain solution.",
   refs: ["LA-10","LA-65"],
   ov: {"inbde":"DoD2018/CG2026"},
   cc: "CC19",
   fk: "FK8",
   cog: 3,
   diff: 2,
   concept: "sulfite-sensitivity-plain-anesthetic",
   sec: "anes-vasoconstrictors",
   added: "2026-12-26",
   checked: QB03R6
 },
 {
   id: 'b-anes-0159',
   lec: "anes",
   type: "mcq",
   pbox: {"patient":"Male, 33 years old","cc":"\"I broke a front tooth and it really hurts.\" (1 hour)","hx":["No medical conditions; takes no medications","No known drug allergies","Snorted cocaine about 2 hours ago","Drinks 2 cups of coffee daily"],"findings":["BP 148/92, pulse 106, respirations 18; alert, no chest pain","Tooth 8: crown fracture with exposed pulp; painful","Teeth 29 and 30: small occlusal caries, no symptoms; fillings were booked for today"]},
   stem: "The dentist decides that the exposed pulp must be treated today. Which plan is best?",
   choices: ["Treat tooth 8 with 3% plain mepivacaine; do the fillings another day","Treat tooth 8 with 3% plain mepivacaine; do the fillings today too","Treat tooth 8 with lidocaine and epinephrine; do the fillings another day","Treat tooth 8 with lidocaine and epinephrine; do the fillings today too"],
   answer: 0,
   fixed: false,
   ex: "Cocaine already drives up his blood pressure and pulse, and epinephrine could add to that, so the urgent care is done with a solution that has no vasoconstrictor, with his vital signs watched. Care that can wait should wait at least 24 hours after his last use. The most tempting wrong answer adds the fillings because the plain solution adds no vasoconstrictor, but elective care is put off whatever anesthetic is used.",
   why: ["Correct. A plain solution avoids adding a vasoconstrictor to cocaine's effects, and the symptom-free teeth can wait at least 24 hours after his last use.","The anesthetic choice is right, but fillings on symptom-free teeth are elective and should wait at least 24 hours after his last use.","Putting off the fillings is right, but epinephrine may be contraindicated right after cocaine, which already raises blood pressure and pulse.","Both parts are wrong: epinephrine may be contraindicated right after cocaine use, and the fillings can wait."],
   cue: "Just used cocaine: urgent care only, no vasoconstrictor. Elective care waits at least 24 hours.",
   refs: ["VC-7","LA-10"],
   ov: {"inbde":"DoD2018/CG2026"},
   cc: "CC19",
   fk: "FK8",
   cog: 3,
   diff: 2,
   concept: "recent-stimulant-use",
   sec: "anes-vasoconstrictors",
   added: "2026-12-26",
   checked: QB03R6
 },
 {
   id: 'b-anes-0160',
   lec: 'anes',
   type: 'mcq',
   fmt: 'not',
   stem: 'After poor operator technique is ruled out for a failed conventional inferior alveolar nerve block, anatomical variation is considered. Which nerve is NOT a potential source of accessory sensory innervation to the mandibular teeth?',
   choices: [
     'Greater auricular nerve',
     'Bifid inferior alveolar nerve',
     'Long buccal nerve',
     'Mental nerve'
   ],
   answer: 3,
   fixed: false,
   ex: 'Once technique errors are excluded, block failure may reflect anatomical variation, including accessory fibers from the mylohyoid, long buccal, or greater auricular nerves or a bifid inferior alveolar nerve. The mental nerve branches terminally off the inferior alveolar nerve itself, exiting the mental foramen to supply chin skin and lower-lip mucosa and skin, so it is not an accessory source. The tempting wrong answer is the greater auricular nerve, which sounds unrelated to teeth because it lies near the ear and neck, yet reviews include it among possible accessory pathways.',
   why: [
     'Although distant from the dentition in name, the greater auricular nerve is listed among nerves that can carry accessory sensory fibers to mandibular teeth.',
     'A bifid inferior alveolar nerve is a recognized anatomical variant that can supply additional sensory innervation and cause block failure.',
     "The long buccal nerve, a sensory branch of the mandibular nerve's anterior division, is listed as a possible source of accessory innervation to mandibular teeth.",
     'Correct. The mental nerve branches terminally off the inferior alveolar nerve to serve chin skin and lower-lip skin and mucosa, not as an accessory pathway to the teeth.'
   ],
   cue: 'Accessory IANB culprits: mylohyoid, long buccal, greater auricular, bifid IAN—not terminal mental.',
   refs: [
     'LA-67',
     'LA-68',
     'CNV-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'ianb-failure-accessory-innervation',
   sec: 'anes-techniques',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0161',
   lec: 'anes',
   type: 'mcq',
   pbox: {"patient":"Female, 29 years old","cc":"\"My jaw will barely open.\" (5 days)","hx":["Seasonal allergies; cetirizine as needed","Tooth 18 extracted 1 week ago under an inferior alveolar block","No known drug allergies","Non-smoker"],"findings":["Opening 16 mm; no fever or dysphagia","No facial swelling, redness, or purulence","BP 118/74, pulse 72","Tooth 19: deep caries, lingering cold pain"]},
   stem: 'An Akinosi closed-mouth block is selected for tooth 19. Which disadvantage is associated with this technique?',
   choices: ["Uncertain needle-tip location","Required contact at the condylar neck","Required contact with the lingula","More frequent positive aspiration"],
   answer: 0,
   fixed: false,
   ex: 'Limited opening after a recent mandibular injection, with no signs of infection, fits trismus from muscle passage or hematoma, making the closed-mouth Akinosi block useful here. Because the needle enters the pterygomandibular space without hitting bone, its noted disadvantage is uncertainty over where the needle tip sits. The most tempting wrong answer is required contact at the condylar neck, which describes the target of the Gow-Gates block.',
   why: ["Correct. The Akinosi technique avoids bony contact, which creates uncertainty about the exact needle-tip location.","The condylar neck is the target of the Gow-Gates block; the Akinosi needle does not contact bone.","The Akinosi needle enters the pterygomandibular space without touching bone, so no bony landmark such as the lingula is contacted.","The drawback noted for this technique is the unseen position of the needle tip, not a higher rate of positive aspiration."],
   cue: 'Akinosi skips bone to stay closed-mouth, leaving needle-tip location uncertain.',
   refs: [
     'LA-34',
     'LA-33',
     'LA-27',
     'LA-39'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'limited-opening-mandibular-block',
   sec: 'anes-techniques',
   added: '2026-12-26',
   checked: SECOND3
 },
 {
   id: 'b-anes-0162',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Female, 36 years old',
     cc: '"I want these right teeth bonded to match." (4 months)',
     hx: [
       'Mild anemia; takes iron daily',
       'Penicillin allergy (rash)',
       'No tobacco or alcohol use',
       'Works as a teacher'
     ],
     findings: [
       'BP 120/76, pulse 70, respirations 14',
       'Teeth 4, 5, 6, 7, and 8 need resin veneers',
       'High smile line; healthy gingiva'
     ]
   },
   stem: 'Which single injection is designed to provide pulpal anesthesia to all five teeth without numbing the upper lip?',
   choices: [
     'Palatal approach anterior superior alveolar block',
     'Anterior superior alveolar block at the canine',
     'Anterior middle superior alveolar block',
     'Middle superior alveolar block'
   ],
   answer: 2,
   fixed: false,
   ex: 'Teeth 4 through 8 are the right premolars, canine, and incisors—all on the injected side. The anterior middle superior alveolar (AMSA) palatal block is designed to anesthetize the incisors, canine, and premolars on one side with no extraoral lip numbness, preserving the smile line. The tempting wrong answer is the P-ASA block (palatal approach, anterior superior alveolar), which also spares the upper lip but targets the six anterior teeth bilaterally and misses premolars 4 and 5.',
   why: [
     'The P-ASA block spares the lip too, yet it targets the six anterior teeth from canine to canine across both sides, missing teeth 4 and 5.',
     'The canine anterior superior alveolar injection covers canine to midline on one side (and may still face midline crossover), missing premolars 4 and 5.',
     'Correct. The AMSA palatal block is designed to numb the incisors, canine, and premolars on the injected side with no extraoral anesthesia.',
     'The middle superior alveolar buccal block targets both premolars and the mesiobuccal first molar—and the nerve is absent in many people—missing teeth 6, 7, and 8.'
   ],
   cue: 'One side, incisors back to premolars, lip intact = AMSA; bilateral 6 anteriors = P-ASA.',
   refs: [
     'LA-69',
     'LA-31',
     'LA-30'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'palatal-approach-anterior-blocks',
   sec: 'anes-techniques',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0163',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Male, 38 years old',
     cc: '"My lower right molar aches with cold." (2 weeks)',
     hx: [
       'Mild hypertension, controlled',
       'Hydrochlorothiazide 25 mg daily',
       'Allergy: penicillin (hives)',
       'No tobacco use'
     ],
     findings: [
       'Weight 80 kg; BP 124/78, pulse 74',
       'One 1.7 mL cartridge of 4% articaine with epinephrine 1:100,000 given',
       'During injection: dizziness, tinnitus, blurred vision, tremors'
     ]
   },
   stem: 'Which mechanism best explains this reaction after only one cartridge?',
   choices: [
     'Exceeding the weight-based maximum dose',
     'Intra-arterial injection with retrograde flow',
     'True allergic reaction to the amide drug',
     'Allergic-type reaction to the bisulfite additive'
   ],
   answer: 1,
   fixed: false,
   ex: "One 1.7 mL cartridge of 4% articaine holds 68 mg, only about 12% of an 80 kg adult's 560 mg label maximum (7 mg/kg). Dizziness, tinnitus, blurred vision, and tremors during the injection are classic early CNS toxicity signs, which can occur from a small dental dose through intra-arterial injection with retrograde flow to the brain. The tempting wrong answer is an allergic-type reaction to bisulfite, which triggers allergy-like symptoms or asthma attacks rather than this immediate pattern of early CNS excitation.",
   why: [
     '68 mg in one cartridge is far below his 560 mg adult label maximum (80 kg × 7 mg/kg), ruling out a weight-based overdose.',
     'Correct. Even a small dental dose can cause rapid CNS toxicity via intra-arterial injection with retrograde flow toward the cerebral circulation.',
     'True documented allergy to an amide local anesthetic is exceedingly rare, and his signs match early CNS toxicity rather than hypersensitivity.',
     'Sodium metabisulfite in epinephrine-containing cartridges causes allergic-type reactions and asthma attacks in sensitive people, not tinnitus, blurred vision, and tremors.'
   ],
   cue: 'Tiny dose, instant tinnitus and tremors: think intra-arterial retrograde flow to the brain.',
   refs: [
     'LA-8',
     'LA-7',
     'LA-1',
     'LA-65',
     'LA-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC27',
   fk: 'FK8',
   cog: 3,
   diff: 2,
   concept: 'systemic-toxicity-recognition-and-response',
   sec: 'anes-complications',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0164',
   lec: 'anes',
   type: 'mcq',
   pbox: {"patient":"Male, 62 years old","cc":"\"I feel short of breath.\" (20 minutes)","hx":["Hyperlipidemia; atorvastatin 20 mg daily","Osteoarthritis; knee replacement (4 years ago)","No known G6PD deficiency; takes no serotonergic drugs","No known drug allergies","Non-smoker"],"findings":["Weight 60 kg (132 lb); pulse 116, BP 118/72","Four cartridges 4% prilocaine plain (2 hours ago)","Gray-blue skin, headache, fatigue, dark blood"]},
   stem: 'EMS has been called, prilocaine and other oxidizing agents are stopped, and oxygen with hydration is started, but severe symptoms persist. Per the prilocaine FDA label, what intravenous methylene blue dose is indicated over 5 minutes?',
   choices: [
     '6 to 12 mg',
     '30 to 60 mg',
     '60 to 120 mg',
     '132 to 264 mg'
   ],
   answer: 2,
   fixed: true,
   ex: 'His cyanosis, dark blood, headache, fatigue, tachycardia, and dyspnea 2 hours after 4% prilocaine (288 mg total, under his 480 mg maximum at 8 mg/kg) fit methemoglobinemia. When severe symptoms need reversal, the prilocaine FDA label specifies intravenous methylene blue at 1 to 2 mg/kg over 5 minutes: for 60 kg, that is 60 to 120 mg. The tempting wrong answer is 132 to 264 mg, which mistakenly multiplies pounds instead of kilograms by 1 to 2.',
   why: [
     "Calculates 0.1 to 0.2 mg/kg, a tenfold decimal error below the label's 1 to 2 mg/kg range.",
     'Calculates 0.5 to 1 mg/kg, half the dose range specified on the prilocaine FDA label.',
     "Correct. At 60 kg, the prilocaine FDA label's 1 to 2 mg/kg intravenous dose over 5 minutes equals 60 to 120 mg.",
     'Multiplies body weight in pounds (132) instead of kilograms (60) by 1 to 2, delivering more than double the intended dose.'
   ],
   cue: 'Severe methemoglobinemia (prilocaine label): methylene blue 1-2 mg/kg IV over 5 min—use kg.',
   refs: [
     'LA-9',
     'LA-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC27',
   fk: 'FK8',
   cog: 3,
   diff: 2,
   concept: 'methemoglobinemia-risk-and-signs',
   sec: 'anes-complications',
   added: '2026-12-26',
   checked: SECOND2
 },
 {
   id: 'b-anes-0165',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Female, 7 years old',
     cc: '"Her lip and tongue still feel really numb." (10 minutes)',
     hx: [
       'Healthy (ASA I); no medications',
       'No known drug allergies',
       'Past mild lip biting after anesthesia',
       'Enjoys soccer'
     ],
     findings: [
       'Weight 25 kg (55 lb); BP 98/64, pulse 88',
       'Two cartridges 2% lidocaine with epinephrine 1:100,000 given',
       'Restorations completed on teeth A, B, S, and T'
     ]
   },
   stem: 'The dentist plans phentolamine mesylate (OraVerse) to reverse her soft-tissue anesthesia. What is the maximum labeled dose?',
   choices: [
     'Not recommended for this child',
     'One-half cartridge (0.2 mg)',
     'One cartridge (0.4 mg)',
     'Two cartridges (0.8 mg)'
   ],
   answer: 1,
   fixed: true,
   ex: "At 7 years old and 25 kg, she clears the OraVerse label's age-3 and 15 kg (33 lb) minimums, so reversal is permitted. However, for pediatric patients weighing 15 to 30 kg, the labeled maximum is one-half cartridge (0.2 mg), regardless of the number of local anesthetic cartridges given. The tempting wrong answer is two cartridges (0.8 mg), which applies the cartridge-matching adult dosing rule without checking the pediatric weight cap.",
   why: [
     'OraVerse is not recommended under age 3 or under 15 kg (33 lb); at 7 years and 25 kg, this child is eligible.',
     'Correct. For children weighing 15 to 30 kg, the OraVerse label caps the maximum recommended dose at one-half cartridge (0.2 mg).',
     'Exceeds the 15 to 30 kg weight limit; the label notes only that more than one cartridge (0.4 mg) has not been studied below age 4.',
     'Matches the two cartridges of local anesthetic given, which reflects the adult dosing scheme and ignores the 15 to 30 kg pediatric cap.'
   ],
   cue: 'OraVerse kids: under 3 yr or 15 kg = no; 15-30 kg = max 1/2 cartridge (0.2 mg).',
   refs: [
     'LA-44',
     'LA-43',
     'LA-42'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC27',
   fk: 'FK8',
   cog: 3,
   diff: 2,
   concept: 'oraverse-reversal-limits',
   sec: 'anes-complications',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0166',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Male, 54 years old',
     cc: '"I gag and panic during fillings." (2 years)',
     hx: [
       'Controlled hypertension; lisinopril 10 mg daily',
       'No known drug allergies',
       'Graphic designer; non-smoker',
       'No prior sedation issues'
     ],
     findings: [
       'BP 126/80, pulse 74, SpO2 98%',
       'Dentist qualified for minimal sedation only',
       'Oral sedative plus nitrous oxide/oxygen given',
       'Opens eyes purposefully only to voice plus shoulder tap; airway patent, breathing adequate'
     ]
   },
   stem: 'Under ADA guidelines, what immediate step must the dentist take regarding the procedure?',
   choices: [
     'Lower the nitrous oxide and keep working',
     'Continue care while adding end-tidal CO2',
     'Reverse the drug and discharge him home',
     'Stop care until minimal sedation returns'
   ],
   answer: 3,
   fixed: false,
   ex: "Combining nitrous oxide/oxygen with an oral sedative can produce minimal, moderate, or deeper sedation rather than a fixed minimal level. Purposeful response to verbal command with light tactile stimulation defines ADA moderate sedation—deeper than this dentist is qualified to provide—so the ADA directs stopping dental treatment until the intended sedation depth is restored (alongside any required rescue measures). The tempting wrong answer is lowering nitrous oxide while continuing to work, which leaves treatment running past the dentist's authorized depth.",
   why: [
     'Reducing the gas alone keeps dental treatment going while the patient is deeper than the dentist is qualified to manage, violating ADA direction to stop.',
     'Adding end-tidal CO2 monitors ventilation for moderate sedation but does not authorize a minimal-sedation-qualified dentist to keep working.',
     'If a reversal agent is given before moderate-sedation discharge criteria are met, the patient needs longer monitoring—not immediate discharge—because re-sedation can occur.',
     'Correct. When a patient enters a deeper level than the dentist is qualified to provide, ADA directs stopping the procedure until the intended level returns.'
   ],
   cue: 'Drifted past your sedation qualification? Stop the dental procedure until the intended level returns.',
   refs: [
     'LA-50',
     'LA-58',
     'LA-60',
     'LA-81'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'sedation-level-drift',
   sec: 'anes-nitrous-sedation',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0167',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Female, 39 years old',
     cc: '"I need two crowns, and I panic easily." (3 months)',
     hx: [
       'Healthy (ASA I); multivitamin daily',
       'No known drug allergies',
       'Non-smoker'
     ],
     findings: [
       'BP 118/76, pulse 72, RR 14, SpO2 99%',
       'Oral sedative in two divided doses; total exceeds FDA home-use maximum',
       'Responds normally to her name'
     ]
   },
   stem: 'Under ADA guidelines, which statement describes the supervision required for this appointment?',
   choices: [
     'Minimal rules apply because verbal response stayed normal',
     'Moderate rules apply; dentist stays in the operatory',
     'A trained assistant may monitor alone without the dentist',
     'The dentist may leave once pulse oximetry reads stable'
   ],
   answer: 1,
   fixed: false,
   ex: 'Enteral dosing stays minimal only when single or divided doses remain at or below the unmonitored home-use FDA ceiling. Exceeding that dose in one appointment counts as ADA moderate sedation even if verbal response looks unchanged, so moderate-sedation guidelines apply—including continuous presence of the qualified dentist in the operatory. The tempting wrong answer is keeping minimal rules because she still answers normally, which ignores the single-appointment dosing rule.',
   why: [
     'Once divided oral doses exceed the FDA home-use maximum in one appointment, ADA classifies the visit as moderate sedation regardless of a normal verbal reply.',
     'Correct. Exceeding the home-use maximum triggers ADA moderate-sedation guidelines, under which the qualified dentist must remain in the operatory to monitor continuously.',
     'Allowing an appropriately trained individual to monitor continuously in place of the dentist applies to minimal sedation, not moderate sedation.',
     'For moderate sedation and deeper, the dentist stays on site until discharge criteria are met and the patient is discharged.'
   ],
   cue: 'Oral dose above home-use MRD in one visit = moderate sedation rules (dentist stays in room).',
   refs: [
     'LA-59',
     'LA-49',
     'LA-47',
     'LA-81'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'minimal-sedation-monitoring',
   sec: 'anes-nitrous-sedation',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0168',
   lec: "anes",
   type: "mcq",
   pbox: {"patient":"Female, 52 years old","cc":"\"I want this molar out while sedated.\" (2 months)","hx":["Obesity; weekly semaglutide injection, dose raised last month","Some nausea and early fullness this week","No known drug allergies","Editor; non-smoker"],"findings":["BP 126/82, pulse 76; BMI 31","Dry toast 7 hours ago; water 3 hours ago","Planned: elective extraction of tooth 30, adult moderate sedation"]},
   stem: "Considering the ADA's fasting guidance for moderate sedation, what should be done about today's sedation, and why?",
   choices: ["Hold it; her drug can keep food in the stomach longer","Hold it; a light meal such as toast needs a full 8-hour fast","Start it; she has met the fasting times for food and water","Start it; her drug matters only if she injected it today"],
   answer: 0,
   fixed: false,
   ex: "She has met the usual minimums of 2 hours for clear liquids and 6 hours for a light meal, but those apply to healthy patients and don't guarantee an empty stomach. Semaglutide is a GLP-1 agonist, which slows stomach emptying, and her nausea and fullness add to the concern, so her aspiration risk is reassessed before any sedation. The most tempting wrong answer starts because both times are met.",
   why: ["Correct. A GLP-1 agonist slows stomach emptying, so the usual fasting times may not be enough, and her symptoms add to the concern.","Holding is right, but the reason isn't: a light meal needs 6 hours. Fried or fatty food or meat may need 8 hours or more.","The usual times don't guarantee an empty stomach, and they should be reconsidered with a drug that slows stomach emptying.","The dose is weekly, but a GLP-1 agonist slows stomach emptying, which is why fasting plans should be reconsidered."],
   cue: "GLP-1 agonist: meeting 2 h and 6 h may not be enough; rethink fasting.",
   refs: ["LA-80","LA-48"],
   ov: {"inbde":"DoD2018/CG2026"},
   cc: "CC19",
   fk: "FK8",
   cog: 3,
   diff: 2,
   concept: "moderate-sedation-fasting-and-preparation",
   sec: "anes-nitrous-sedation",
   added: "2026-12-26",
   checked: QB03R6
 },
 {
   id: 'b-anes-0169',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Female, 32 years old',
     cc: '"I want to beat my fear without drugs." (10 years)',
     hx: [
       'Seasonal allergies; loratadine as needed',
       'No known drug allergies; graphic designer',
       'No routine dental visits since age 22'
     ],
     findings: [
       'BP 118/74, pulse 78, RR 14',
       "Corah's Dental Anxiety Scale completed",
       'Two small carious lesions; no infection',
       'Phobic distress during prior oral exams'
     ]
   },
   stem: 'She declines medication and wants psychological care targeting her phobia before scheduling restorations. Which option best fits her goal?',
   choices: [
     'Relaxation breathing training',
     'Behavioral modeling sessions',
     'Cognitive behavior therapy',
     'Chairside distraction methods'
   ],
   answer: 2,
   fixed: false,
   ex: "Assessing anxiety with a validated tool such as Corah's Dental Anxiety Scale informs care planning before treatment begins. When a dental-phobic adult declines medication and wants psychological treatment aimed directly at the phobia, cognitive behavior therapy is the strongest match because it unites cognitive and behavioral work as the leading psychological therapy for anxiety and phobia. The tempting wrong answer is behavioral modeling sessions, which provide an exposure-based behavioral option but omit the cognitive component of cognitive behavior therapy. Deep breathing and distraction serve as chairside coping options rather than the primary therapy for phobia.",
   why: [
     'Deep breathing is a behavioral relaxation option, but it does not pair cognitive and behavioral work as the leading psychological therapy for dental phobia.',
     'Behavioral modeling is an exposure-based option, yet it lacks the cognitive component of the most widely accepted psychological therapy for dental phobia.',
     'Correct. Cognitive behavior therapy pairs cognitive and behavioral work, making it the leading accepted psychological therapy for dental anxiety and phobia.',
     'Distraction is a behavioral coping option during appointments rather than the primary psychological therapy aimed at dental phobia.'
   ],
   cue: 'Phobia care beyond coping aids: CBT combines cognitive and behavioral therapy.',
   refs: [
     'LA-84',
     'LA-83'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC15',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'anxiety-assessment-and-behavioral-plan',
   sec: 'anes-anxiety-pain',
   added: '2026-12-26',
   checked: SECOND1
 },
 {
   id: 'b-anes-0170',
   lec: 'anes',
   type: 'mcq',
   pbox: {"patient":"Male, 51 years old","cc":"\"My lower molar hurts, and I need sedation.\" (3 months)","hx":["Controlled hypertension; lisinopril 10 mg daily","Dental phobia; no visits for 12 years","No known drug allergies; accountant"],"findings":["BP 126/78, pulse 88, RR 16","Tooth 30 requires surgical extraction","Six carious lesions in four quadrants","Two visits halted despite progressive muscle relaxation exercises"]},
   stem: 'The dentist is trained in minimal sedation, and a BLS-certified assistant will stay in the room. The only oxygen on hand is a portable tank with a nasal cannula. Under ADA guidance, what is the best plan for the oral sedation?',
   choices: ["Defer sedation until positive-pressure oxygen is ready","Defer sedation until a second dentist can be present","Sedate today, keeping the nasal cannula as oxygen backup","Sedate today, keeping continuous pulse oximetry as backup"],
   answer: 0,
   fixed: false,
   ex: 'Dental phobia with failed attempts at relaxation supports pharmacologic anxiety control, and the dentist\'s training and the BLS-certified assistant are in place. ADA minimal sedation also requires positive-pressure oxygen to be immediately available, which the cannula setup does not provide, so sedation should wait. The most tempting wrong answer is proceeding with the cannula as backup.',
   why: ["Correct. A positive-pressure oxygen delivery system has to be at hand for minimal sedation, and a tank with only a cannula is not one.","The required extra person needs BLS training, not a dental degree, and the assistant already meets this.","A cannula can supplement breathing but cannot serve as the required positive-pressure system.","A pulse oximeter monitors saturation but delivers no oxygen, so the equipment requirement stays unmet."],
   cue: 'Minimal sedation needs an extra BLS person and positive-pressure oxygen, or it waits.',
   refs: [
     'LA-85',
     'LA-63',
     'LA-62',
     'LA-84'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC19",
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'when-to-choose-pharmacologic-anxiety-control',
   sec: 'anes-anxiety-pain',
   added: '2026-12-26',
   checked: SECOND2
 },
  // ---------- QB-09-01: sedation safety, consent around sedation, and dose arithmetic ----------
  { ...BASE09, id: 'b-anes-0171',
    pbox: { patient: 'Male, 52 years old', cc: '"I want to sleep through this."',
      hx: ['High blood pressure; the form lists nothing else', 'His snoring wakes the house', 'Dozed off twice in the waiting room'],
      findings: ['BMI 39; 18-inch neck', 'BP 138/86'] },
    stem: 'He asks for oral triazolam for a long, non-urgent crown visit. What is the best plan for the sedative?',
    choices: ['Give the usual dose, since his form lists no sleep disease',
      'Give half the dose, which is usually too little to affect breathing',
      'Hold it for now, and refer him for a sleep evaluation',
      'Hold it for now, and make an oral appliance to treat his snoring'],
    answer: 2,
    ex: 'Loud snoring, dozing off by day, obesity, a large neck and high blood pressure together point to obstructive sleep apnea that no one has diagnosed. A sedative relaxes the throat, and in sleep apnea even a very small dose can let the airway close. The sedative can wait for a physician or sleep specialist to evaluate him, and the crown can still be done with local anesthesia alone if he agrees. The most tempting wrong answer is half a dose, but a smaller dose doesn\'t remove the risk.',
    why: ['A blank form doesn\'t clear him. Sleep apnea often goes undiagnosed, and his snoring, daytime sleepiness and size all point to it.',
      'In sleep apnea the airway can close even with a minimal dose, so cutting the dose in half doesn\'t make the plan safe.',
      'Correct. His findings suggest undiagnosed sleep apnea, the sedative isn\'t urgent, and a physician or sleep specialist makes the diagnosis.',
      'An oral appliance treats sleep apnea that a physician has diagnosed. Making one first would skip the diagnosis.'],
    cue: 'Loud snoring, daytime sleepiness and obesity: get a sleep evaluation before an elective sedative.',
    refs: ['LA-86'], cc: 'CC1', fk: 'FK8', fk2: ['FK2'], cog: 3, diff: 2,
    concept: 'suspected-sleep-apnea-before-sedation', sec: 'anes-nitrous-sedation', phase: 'plan' },

  { ...BASE09, id: 'b-anes-0172',
    stem: 'A healthy 45-kg (99-lb) woman has received three 1.7-mL cartridges of 4% articaine with epinephrine 1:200,000. By body weight, the label\'s maximum dose allows at most how many more full cartridges of the same solution at this visit?',
    choices: ['1', '2', '4', '6'],
    answer: 0, fixed: true,
    calc: "floor((F['LA-1'].articaine_4_epi.max_mg_kg * 45 - 3 * F['LA-1'].articaine_4_epi.mg_per_cart) / F['LA-1'].articaine_4_epi.mg_per_cart)",
    ex: 'A 4% solution holds 40 mg in each mL, so a 1.7-mL cartridge holds 68 mg. The label\'s limit is 7 mg/kg: 7 x 45 = 315 mg. She has had 3 x 68 = 204 mg, which leaves 111 mg. 111 / 68 = 1.6, so only one more full cartridge fits. The most tempting wrong answer is 2, from rounding 1.6 up, which would bring her to 340 mg.',
    why: ['Correct. 315 mg allowed minus 204 mg given leaves 111 mg, enough for one 68-mg cartridge but not two.',
      'Rounds 1.6 up. Two more would bring the total to 5 x 68 = 340 mg, over her 315-mg limit.',
      'This is the limit for the entire visit (315 / 68 = 4.6). It forgets the three cartridges she has already had.',
      'Uses 34 mg per cartridge, the amount in a 2% solution (315 / 34 = 9, minus the 3 given). A 4% cartridge holds 68 mg.'],
    cue: 'Percent x 10 = mg per mL. Subtract what was given, then round down.',
    refs: ['LA-1'], cc: 'CC19', fk: 'FK10', fk2: ['FK8'], cog: 2, diff: 2,
    concept: 'la-cartridges-left-small-adult', sec: 'anes-max-doses', phase: 'tx' },

  { ...BASE09, id: 'b-anes-0173',
    pbox: { patient: 'Female, 34 years old', cc: '"Needles are fine. I just can\'t do that part."',
      hx: ['Healthy; no medicines', 'Left two past visits soon after the chair went back'],
      findings: ['Relaxed while sitting up', 'As the chair tips back and the nitrous oxide mask nears her nose, she freezes, then pushes it away'] },
    stem: 'She still wants her two small fillings done today. What should the dentist do next?',
    choices: ['Ask her to explain what happened to cause this before going on',
      'Ask if sitting up with no mask would help, and agree on a stop signal',
      'Tell her the mask feels strange at first, and bring it back slowly',
      'Rebook under deeper sedation, so she isn\'t aware of the chair'],
    answer: 1,
    ex: 'Her fear isn\'t of needles or of fillings. It comes when she is leaned back and her nose is covered, which can bring back past trauma. Taking those two things away and giving her a way to stop puts her back in control, and two small fillings can be done with her more upright. Whatever the cause, the same steps help. The most tempting wrong answer is asking what happened, but many patients don\'t want to tell, and they don\'t have to.',
    why: ['She doesn\'t have to share her history to get this care. It\'s better to ask what would make her comfortable than to ask for the story.',
      'Correct. It offers to remove both triggers and gives her control, which is the core of trauma-informed care.',
      'She has just pushed the mask away. Bringing it back, even slowly, repeats the trigger without her permission.',
      'Deeper sedation adds risk and takes away more control. It isn\'t the next step before simple changes have been tried.'],
    cue: 'Leaning back or a covered nose sets off panic: remove the trigger, ask permission, agree on a stop signal.',
    refs: ['LA-95', 'LA-84', 'LA-85'], cc: 'CC14', fk: 'FK9', cog: 3, diff: 2,
    concept: 'trauma-informed-chair-and-mask', sec: 'anes-anxiety-pain', phase: 'tx' },

  { ...BASE09, id: 'b-anes-0174',
    stem: 'A dentist is called away mid-visit, and a colleague takes over. The patient, a healthy 75-kg man, needs more anesthetic. The chart says: "9:10 am. Mepivacaine, two 1.7-mL cartridges. Right inferior alveolar and long buccal blocks." To work out how many more milligrams he may have, which missing detail does the colleague need most?',
    choices: ['How the two cartridges were split between the two blocks',
      'Whether the solution was plain or had a vasoconstrictor',
      'What time the second of the two blocks was finished',
      'Whether blood was seen when the dentist aspirated'],
    answer: 1,
    ex: 'Cartridges aren\'t milligrams. Plain mepivacaine is a 3% solution with 51 mg in a 1.7-mL cartridge, and mepivacaine with levonordefrin is a 2% solution with 34 mg. So he has had either 102 mg or 68 mg, and the note doesn\'t say which. The most tempting wrong answer is the time, but the label\'s limit covers one entire sitting, so minutes between injections don\'t change it. His limit is 400 mg for the sitting (3 mg/lb would be 495 mg), so he has 298 mg left if it was plain and 332 mg if it wasn\'t.',
    why: ['The limit is on the total from all sites together, so how it was split doesn\'t change what is left.',
      'Correct. It tells the colleague the strength: 3% if plain (102 mg given) or 2% with levonordefrin (68 mg given).',
      'The label\'s limit is for one dental sitting. The dose already given still counts in full, whatever the time.',
      'Aspiration shows whether the needle was in a vessel. It matters for safety but doesn\'t change the milligrams given.'],
    cue: 'Chart the drug, percent, vasoconstrictor and total mg. "Two cartridges" isn\'t a dose.',
    refs: ['LA-96', 'LA-1'], cc: 'CC46', fk: 'FK10', fk2: ['FK8'], cog: 3, diff: 2,
    concept: 'anesthetic-chart-entry-strength', sec: 'anes-max-doses', phase: 'prof' },

  { ...BASE09, id: 'b-anes-0175',
    pbox: { patient: 'Female, 29 years old', cc: '"My sister had to work. I\'ll take a ride-share home and sign whatever you need."',
      hx: ['Healthy; no medicines', 'Booked for non-urgent fillings with oral triazolam', 'No one else can come today'],
      findings: ['Nervous but cooperative', 'The triazolam has not been given'] },
    stem: 'What should the dentist do about the triazolam?',
    choices: ['Give it, and have a staff member walk her to the ride-share',
      'Give it, and keep her until she can walk and talk normally',
      'Hold it, and give a sedating antihistamine by mouth instead',
      'Hold it, and offer local anesthesia alone or a new date'],
    answer: 3,
    ex: 'After an oral sedative she needs a responsible adult to take her home. She shouldn\'t drive or make important decisions for 24 hours, and triazolam can leave gaps in memory. The fillings aren\'t urgent, so she can have them today without a sedative or come back with an adult. The most tempting wrong answer is keeping her until she seems normal, but looking steady at the door doesn\'t mean the drug has worn off.',
    why: ['A ride-share driver isn\'t an adult who is responsible for her, and no one would be with her when she gets out.',
      'The effects can outlast the visit, so she still needs an adult to take her home even when she seems steady.',
      'Any oral sedative calls for an escort, so changing the drug doesn\'t solve the problem.',
      'Correct. No escort means no oral sedative. She can still choose treatment without it, or wait.'],
    cue: 'No responsible adult to take the patient home: no oral sedative. A waiver doesn\'t replace the escort.',
    refs: ['LA-87'], cc: 'CC44', fk: 'FK8', cog: 2, diff: 2,
    concept: 'oral-sedation-escort', sec: 'anes-nitrous-sedation', phase: 'plan' },

  { ...BASE09, id: 'b-anes-0176',
    stem: 'A healthy 4-year-old boy is booked for fillings with oral midazolam. The office is 90 minutes from home, and his father asks for the dose to give before they leave because the boy screams the entire drive. How should the dose be given?',
    choices: ['At home, if a second adult can sit next to him and watch his breathing',
      'At home, at half strength, with the other half given at the office',
      'At the office, and his father then watches him in the waiting room until his turn',
      'At the office, and staff then watch him directly from the dose onward'],
    answer: 3,
    ex: 'A child\'s sedative is given only where trained dental or medical staff are watching directly. Children have died after being sedated at home, and a sleepy preschooler in a car seat can drop his head forward and block his own airway. The most tempting wrong answer is a second adult in the back seat, but a parent has neither the training nor the equipment to open an airway.',
    why: ['A watching adult doesn\'t replace trained staff with rescue equipment, and the car seat adds its own risk to the airway.',
      'A smaller dose is still sedation without trained supervision, and children vary in how they respond.',
      'His father isn\'t trained to see or treat a blocked airway. Staff need to watch the boy from the moment he takes the dose.',
      'Correct. Trained staff watch him directly from the dose until he is fit to leave, with the equipment to help him breathe.'],
    cue: 'A child\'s procedural sedative is given in the office under trained eyes, never at home or in the car.',
    refs: ['LA-89'], cc: 'CC44', fk: 'FK8', fk2: ['FK9'], cog: 2, diff: 2,
    concept: 'no-home-sedation-for-children', sec: 'anes-nitrous-sedation', phase: 'plan' },

  { ...BASE09, id: 'b-anes-0177',
    pbox: { patient: 'Male, 58 years old', cc: '"Just pull it, doc."',
      hx: ['Took triazolam 0.25 mg in the office 40 minutes ago', 'Before that, signed consent for a crown on tooth 19 and for the sedation', 'His wife is waiting to drive him home'],
      findings: ['Tooth 19 proves to be split and can\'t be saved', 'No pain or swelling', 'Slow speech; nods off between questions'] },
    stem: 'What should the dentist do next?',
    choices: ['Extract the tooth now, since he has asked for it out loud',
      'Extract the tooth now, once his wife has signed for him',
      'Cover the tooth, and send the extraction form home for him to sign tonight',
      'Cover the tooth, and discuss extraction with him on another day'],
    answer: 3,
    ex: 'He agreed to a crown, not to losing the tooth. He is now too drowsy to weigh a permanent choice and what would replace the tooth, and for 24 hours after an oral sedative he shouldn\'t make important decisions. With no pain or swelling, nothing forces the choice today. The most tempting wrong answer is taking his "pull it" as consent, but a drowsy yes to a new treatment isn\'t informed consent.',
    why: ['His request comes from a man who nods off between questions. He hasn\'t heard, or weighed, the risks and the options.',
      'He is an adult whose judgment will return by tomorrow, and nothing is urgent. His wife shouldn\'t decide this for him.',
      'Tonight is still within 24 hours of the sedative, and signing a form at home doesn\'t replace a discussion with the dentist.',
      'Correct. The new treatment needs a new discussion with a clear head, and the tooth can be protected until then.'],
    cue: 'Plan changes after the sedative: do only what can\'t wait, and get consent for the rest on another day.',
    refs: ['LA-88', 'ICR-4', 'ICR-9'], cc: 'CC45', fk: 'FK9', fk2: ['FK8'], cog: 3, diff: 2,
    concept: 'change-of-plan-after-sedative', sec: 'anes-nitrous-sedation', phase: 'prof' },

  { ...BASE09, id: 'b-anes-0178',
    stem: 'A healthy 40-year-old woman is under moderate sedation with intravenous midazolam, breathing oxygen through a nasal cannula. She begins to snore loudly, and her oxygen saturation falls from 98% to 88%. Her chest is heaving. The dentist stops and clears her mouth. What should be done next?',
    choices: ['Tilt her head back and lift her chin', 'Turn up the flow of oxygen to her nose',
      'Give flumazenil through her IV line', 'Begin breaths with a bag-valve-mask'],
    answer: 0,
    ex: 'Snoring with a heaving chest means that she is trying to breathe against a partly blocked airway, most often because the tongue has fallen back. Tilting the head and lifting the chin pulls the tongue forward and takes seconds. Then her breathing is checked, and a bag-valve-mask is used if it isn\'t enough. The most tempting wrong answer is more oxygen, but it doesn\'t open the airway, and too little of it gets past the tongue.',
    why: ['Correct. The airway comes first, and this simple move often clears it.',
      'More oxygen helps only once enough of it can reach the lungs. Her airway is still partly blocked.',
      'Reversal takes time and doesn\'t replace opening the airway. It may follow if she doesn\'t recover.',
      'Bag-mask breaths come next if she still isn\'t breathing well, and they also need an open airway to work.'],
    cue: 'Snoring and falling saturation under sedation: stop, tilt the head, lift the chin, then check breathing.',
    refs: ['LA-91'], cc: 'CC16', fk: 'FK8', fk2: ['FK2'], cog: 2, diff: 1,
    concept: 'airway-first-in-sedation', sec: 'anes-nitrous-sedation', phase: 'tx' },

  { ...BASE09, id: 'b-anes-0179',
    stem: 'A meter clipped to a dental assistant reads high for nitrous oxide during treatment of an 8-year-old. The assistant wears a surgical mask. The room\'s fresh-air system was serviced last month, the scavenging vacuum runs at 45 L/min, and the office buys one standard nasal hood for all its patients. Which change would protect the assistant best?',
    choices: ['Use a hood that seals around his nose', 'Raise the vacuum flow above 45 L/min',
      'Give the assistant an N95 respirator', 'Bring more fresh air into the room'],
    answer: 0,
    ex: 'The vacuum is at the recommended 45 L/min and the room\'s air system works. The weak point is the hood: one standard size is likely to gape on a child\'s small nose, and gas escapes at the edges. A hood that fits snugly catches the gas where it leaves the patient. The most tempting wrong answer is more fresh air, which only thins the gas after it has reached the assistant.',
    why: ['Correct. A snug hood stops the leak at its source, so the vacuum can catch what he breathes out.',
      'The vacuum is already at the recommended flow. Pulling harder doesn\'t close the gap around a loose hood.',
      'An N95 filters particles. Nitrous oxide is a gas and passes straight through it.',
      'Fresh air dilutes gas that has already escaped. It helps, but stopping the leak protects the assistant more.'],
    cue: 'Nitrous leak with good hoses and vacuum: check the fit of the hood. Masks don\'t stop a gas.',
    refs: ['LA-94'], cc: 'CC47', fk: 'FK7', cog: 3, diff: 2,
    concept: 'nitrous-leak-hood-fit', sec: 'anes-nitrous-sedation', phase: 'prev' },

  { ...BASE09, id: 'b-anes-0180',
    pbox: { patient: 'Male, 41 years old', cc: '"It\'s not doing anything. Can I have another?"',
      hx: ['Healthy; no other medicines', 'Took triazolam 0.25 mg by mouth in the office 25 minutes ago', 'His brother will drive him home'],
      findings: ['Wide awake, gripping the armrests', 'BP 128/80, pulse 88, SpO2 98%'] },
    stem: 'The plan is minimal sedation. What should the dentist do now?',
    choices: ['Give another 0.25 mg now, for a total of 0.5 mg',
      'Decide about more at about 35 minutes after the first dose',
      'Decide about more at 75 minutes to 2 hours after the first dose',
      'Decide about more at about 5 hours after the first dose'],
    answer: 2, fixed: true,
    ex: 'Swallowed triazolam usually begins to work within about 30 minutes, but its blood level peaks at about 75 minutes and can take up to 2 hours. Until then, no one can tell how far the first tablet will take him. A second dose given earlier could peak on top of it and take him deeper than planned. The most tempting wrong answer is another 0.25 mg now: the 0.5-mg total is within the label\'s maximum, but the timing is unsafe.',
    why: ['The total would be allowed, but the first dose hasn\'t peaked. The two could add up to more than minimal sedation.',
      'By 35 minutes the drug has only begun to work. Its level is still climbing, so this is too early to judge.',
      'Correct. By then the first dose has peaked, so its full effect can be seen before any more is given.',
      'The half-life is 1.5 to 5.5 hours, so by then much of the first dose may be gone and the effect is long past its peak.'],
    cue: 'Oral triazolam peaks at about 75 minutes. Don\'t stack a second dose before the first has peaked.',
    refs: ['LA-93'], cc: 'CC26', fk: 'FK8', cog: 2, diff: 2,
    concept: 'dont-stack-oral-sedative', sec: 'anes-nitrous-sedation', phase: 'tx' },

  { ...BASE09, id: 'b-anes-0181',
    stem: 'A 50-year-old woman who has taken clonazepam every night for 8 years for panic disorder becomes too deeply sedated after intravenous midazolam. She has had no opioid. Her own breaths are shallow, but with her airway held open and bag-mask breaths her chest rises well and her oxygen saturation stays at 99%. Her pulse and blood pressure are normal. What is the best decision about flumazenil?',
    choices: ['Give it now, because it restores breathing more surely than a mask',
      'Give it now, because clonazepam has added to the midazolam\'s effect',
      'Hold it for now, because it could set off a withdrawal seizure',
      'Hold it for now, because it doesn\'t reverse midazolam given by vein'],
    answer: 2,
    ex: 'Flumazenil does reverse midazolam. But after 8 years of nightly clonazepam her body depends on a benzodiazepine, and suddenly blocking its effect can cause withdrawal seizures. She is well oxygenated with assisted breaths, and midazolam wears off, so the benefit now doesn\'t outweigh that risk. The team calls for emergency help and keeps assisting her; if they couldn\'t ventilate her well, the balance would change. The most tempting wrong answer is giving it because it is the antidote, but it adds to good airway care and doesn\'t replace it.',
    why: ['Assisted breaths are already working. Flumazenil is an addition to airway care, never a substitute for it.',
      'The two may well have added up, but her nightly clonazepam is the very reason that reversal is risky for her.',
      'Correct. Long-term nightly clonazepam brings dependence, and her breathing is well supported while the midazolam wears off.',
      'It reverses midazolam whatever the route. The seizure risk is the reason to hold it.'],
    cue: 'Daily benzodiazepine user: flumazenil can cause seizures. Support breathing first.',
    refs: ['LA-92', 'LA-91'], cc: 'CC27', fk: 'FK8', cog: 3, diff: 3,
    concept: 'flumazenil-in-benzodiazepine-dependence', sec: 'anes-nitrous-sedation', phase: 'tx' },

  { ...BASE09, id: 'b-anes-0182',
    stem: 'During intravenous sedation, a 35-year-old man is receiving extra oxygen by nasal cannula. His exhaled carbon dioxide tracing suddenly goes flat. The sampling line, which collects from both his nose and his mouth, is in place and clear. His pulse is strong, and the pulse oximeter reads 98%. What do these readings most likely mean?',
    choices: ['He is breathing well, and the carbon dioxide reading is a false alarm',
      'He is moving no air, and the oxygen reading has not dropped yet',
      'He is breathing so fast that he has no carbon dioxide left to exhale',
      'His heart is pumping too little blood to carry carbon dioxide to his lungs'],
    answer: 1,
    ex: 'Each breath out normally makes a wave of carbon dioxide. No wave, with a working line at his nose and mouth, is treated as no airflow until he has been checked: he has stopped breathing or his airway is blocked. Extra oxygen fills the lungs with a reserve, so the oximeter can stay normal for several minutes. The most tempting wrong answer is trusting the 98%, but an oximeter shows oxygen in the blood, not breathing.',
    why: ['The line works and covers his nose and mouth, so the flat tracing is believed until he has been checked. A 98% reading doesn\'t prove that he is breathing.',
      'Correct. The tracing shows airflow at once. The oximeter falls late, more so with extra oxygen.',
      'Fast breathing makes many small waves close together. It doesn\'t make the tracing flat.',
      'Very low blood flow can flatten the tracing, but his pulse is strong and the oximeter is reading well.'],
    cue: 'Flat CO2 tracing with a normal SpO2 on oxygen: no airflow. Check the airway now.',
    refs: ['LA-90'], cc: 'CC7', fk: 'FK2', fk2: ['FK8'], cog: 2, diff: 2,
    concept: 'flat-capnograph-normal-oximeter', sec: 'anes-nitrous-sedation', phase: 'dx' },

  { ...BASE09, id: 'b-anes-0183',
    stem: 'Four healthy adults ask for oral sedation for their fillings. Whose history gives the strongest reason to sedate?',
    choices: ['Scores high on a fear questionnaire at the first visit to this office',
      'Managed her last filling with a stop signal, but would rather take a pill',
      'Tried slow breathing and a stop signal at two visits, but had to leave both',
      'Needs eight fillings and wants them all done at a single long visit'],
    answer: 2,
    ex: 'For a fearful patient, sedation is mainly for someone who can\'t cooperate with behavioral methods, won\'t try them, or has a true dental phobia. This patient tried two methods at two visits and couldn\'t finish either, so the simpler path has failed. The most tempting wrong answer is the high questionnaire score: it measures fear, but it doesn\'t show whether breathing, distraction or a stop signal would be enough.',
    why: ['A score measures fear. It has no cutoff that calls for sedation, and behavioral methods haven\'t been tried yet.',
      'The stop signal worked. A preference alone is a weaker reason than a method that failed.',
      'Correct. Two behavioral methods at two visits weren\'t enough for treatment to be completed.',
      'The amount of treatment is weighed too, but nothing here shows that fear stops this patient from cooperating.'],
    cue: 'Sedate when behavioral methods have failed, are refused, or the patient is phobic, not on a score alone.',
    refs: ['LA-85', 'LA-84', 'LA-83'], cc: 'CC15', fk: 'FK9', cog: 2, diff: 2,
    concept: 'when-sedation-is-justified', sec: 'anes-anxiety-pain', phase: 'plan' },
];

const cases = [
  { id: 'c-anes-0001', units: ['anes'],
    box: { patient: 'Male, 29 years old, 82 kg (181 lb)', cc: '"Cold drinks make my lower right back tooth ache a long time, and last night it started throbbing." (2 days)',
      hx: ['No medical conditions; takes no medications',
        'Last dental visit 3 years ago',
        'No known drug allergies',
        'Night-shift warehouse supervisor; 2-3 beers on weekends; does not smoke'],
      findings: ['BP 128/80, pulse 84',
        'Tooth 30: deep distal caries; cold pain lasts about 45 seconds after the stimulus is removed',
        'Tooth 30: mildly tender to percussion; no swelling or sinus tract',
        'Teeth 29 and 31: brief cold response that fades within 2 seconds',
        'Light plaque; probing depths 2-3 mm'] },
    stim: [], items: ['b-anes-0102', 'b-anes-0101', 'b-anes-0104'], beats: {}, added: ADDED, checked: R3 },

  { id: 'c-anes-0002', units: ['anes', 'peds'],
    box: { patient: 'Male, 15 years old, 50 kg (110 lb)', cc: '"I hate the dentist, and the mirror makes me gag." (since childhood)',
      hx: ['Mild intermittent asthma; albuterol inhaler as needed, last used 3 months ago',
        'Acute otitis media diagnosed 5 days ago; amoxicillin, day 5 of 10',
        'No known drug allergies',
        'Plays trumpet in the school band'],
      findings: ['BP 112/70, pulse 88',
        'Teeth 19 and 30: occlusal-buccal caries into dentin on bitewings; normal response to cold',
        'Strong gag reflex when the mirror reaches the posterior tongue'] },
    stim: [], items: ["b-anes-0105", "b-anes-0106", "b-anes-0136", "b-anes-0108", "b-anes-0109", "b-anes-0103"], beats: {}, added: ADDED, checked: { on: '2026-12-22', by: 'verify', round: 3 } },

  { id: 'c-anes-0003', units: ['anes'],
    box: { patient: 'Female, 66 years old, 61 kg (134 lb)', cc: '"My upper left back tooth broke on a popcorn kernel." (1 week)',
      hx: ['Hypertension, controlled; nerve pain since shingles; knee osteoarthritis',
        'Lisinopril 20 mg daily; nortriptyline 75 mg at bedtime; acetaminophen as needed',
        'Says she is allergic to "Novocaine": in 1998, as the needle went in, before any solution was injected, she felt lightheaded, nauseated and sweaty and turned pale; it passed within minutes as she lay back, with no medication; no rash, hives, swelling or wheezing',
        'Retired bookkeeper; never smoked'],
      findings: ['BP 128/78, pulse 76',
        'Tooth 14: mesiopalatal cusp fractured under a large MOD amalgam; brief response to cold; not tender to percussion; crown preparation planned'] },
    stim: [], items: ["b-anes-0137", "b-anes-0111", "b-anes-0112", "b-anes-0138"], beats: {}, added: ADDED, checked: QB03R7 },

];

module.exports = { items, cases };
