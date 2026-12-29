// Local anesthesia, sedation and pain control (U14). Retired IDs remain in the registry.
// Keys follow the FDA labels on DailyMed, the ADA's 2025 sedation guideline, the AAPD's local anesthesia
// and nitrous oxide best practices (named in the stem) and the cited reviews; every key traces to the fact ids in `refs`.
const ADDED = '2026-12-10';
const CHECKED_ON = '2026-12-10';
const R1x1 = { on: CHECKED_ON, by: 'claude checker x1, stage 4 (verify/anes-r1; not high-risk)', round: 1 };
const R1x2 = { on: CHECKED_ON, by: 'claude checker x2, stage 4 (verify/anes-r1)', round: 1 };
const R2 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/anes-r2)', round: 2 };
const R3 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/anes-r3)', round: 3 };
const R5 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/anes-r5)', round: 5 };
const BASE = {
  lec: 'anes', type: 'mcq',
  ov: { inbde: 'DoD2018/CG2026' },
  added: ADDED, checked: null
};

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
    choices: ['Continue the access, since his numb lip and tongue show that the pulp is numb too',
      'Stop and reschedule, since more injections will not numb a tooth this painful',
      'Add a 4% articaine buccal infiltration, since it outperforms 2% lidocaine for this',
      'Repeat the block with 4% articaine, since that is the first-line block in acute pain'],
    answer: 2,
    ex: 'His lip and tongue are numb, yet the sharp pain at access shows the pulp is not anesthetized; anesthesia is often harder to achieve in a tooth in acute pain. With the lidocaine block given, the 2025 review\'s first line for the lower arch adds a 4% articaine buccal infiltration, since 4% articaine for the block and buccal infiltration has been shown more effective than 2% lidocaine; supplemental intraosseous or intraligamentary injections follow if pain remains. The tempting wrong answer is repeating the block with articaine, which the review lists only as a second-line consideration.',
    why: ['Soft-tissue numbness does not prove pulpal anesthesia (supplemental injections numb the pulp with little soft-tissue effect, which shows the two differ), and his sharp pain at access shows the pulp is not numb.',
      'Added injections do help here: the review lists a 4% articaine buccal infiltration and intraosseous or intraligamentary injections for a patient in acute pain, and intraosseous injections had superior success rates in large studies.',
      'Correct. 4% articaine for the block and buccal infiltration has been shown more effective than 2% lidocaine; with the lidocaine block given, the review\'s first line for the lower arch adds a 4% articaine buccal infiltration, with supplemental injections next if pain remains.',
      'The review lists an articaine block only as a second-line consideration; its first line keeps the lidocaine block and adds a 4% articaine buccal infiltration.'],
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
    refs: ['LA-72', 'RX-1', 'RX-2', 'AB-1', 'EN-99'], cc: 'CC15', fk: 'FK8', cog: 2, diff: 2,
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
    answer: 1, fixed: true,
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
    id: "b-anes-0137", checked: { on: '2026-12-22', by: 'verify', round: 3 },
    case: "c-anes-0003",
    phase: "dx",
    stem: "What most likely caused her symptoms at the 1998 visit?",
    choices: [
      "An allergy to the local anesthetic",
      "A vasovagal response to stress",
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

  { ...BASE, id: 'b-anes-0111', case: 'c-anes-0003', phase: 'plan', checked: { on: '2026-12-22', by: 'verify', round: 3 },
    stem: "After weighing alternatives, the dentist determines that a vasoconstrictor is necessary. The dentist will inject the lowest effective dose slowly and monitor blood pressure and pulse closely. Which pattern of risk for an exaggerated blood pressure response should the dentist consider because of her medication history?",
    choices: [
      "Increased for epinephrine, unchanged for levonordefrin",
      "Unchanged for epinephrine, increased for levonordefrin",
      "Increased for epinephrine, increased for levonordefrin",
      "Unchanged for epinephrine, unchanged for levonordefrin"],
    answer: 2,
    ex: "Nortriptyline is a tricyclic antidepressant that blocks norepinephrine reuptake. It can intensify and prolong the response to injected epinephrine, and switching to levonordefrin does not avoid the risk, because tricyclics enhance its effects too. Although the interaction may be less likely at her low dose, severe, prolonged hypertension is possible with epinephrine. Avoid combining epinephrine with a tricyclic when possible and use the planned precautions if the combination is unavoidable.",
    why: [
      "Switching away from epinephrine may seem protective, but tricyclics can also amplify the rise in blood pressure with levonordefrin.",
      "Levonordefrin acts mainly on blood pressure, but epinephrine also carries a warning about severe, prolonged hypertension with tricyclics.",
      "Correct. Nortriptyline can enhance the blood pressure response to either vasoconstrictor.",
      "Her low nortriptyline dose may make an interaction less likely, but it does not rule out an exaggerated response to either agent."],
    cue: "With a tricyclic, levonordefrin is no way around epinephrine. If a vasoconstrictor is needed, inject the lowest effective dose slowly and monitor BP and pulse.",
    refs: ["VC-5", "VC-3"], cc: 'CC19', fk: 'FK8', cog: 3, diff: 2,
    concept: 'tca-vasoconstrictor-choice', sec: 'anes-vasoconstrictors', hy: 'TCAs and SNRIs can amplify vasoconstrictor effects.' },

  { ...BASE, id: 'b-anes-0112', case: 'c-anes-0003', phase: 'tx', checked: { on: '2026-12-22', by: 'verify', round: 3 },
    stem: "Which root of tooth 14 is most likely to keep its pulpal sensation after a posterior superior alveolar block alone?",
    choices: ["The mesiobuccal root","The distobuccal root","The palatal root","The distobuccal and palatal roots"],
    answer: 0,
    ex: "Tooth 14 is the maxillary left first molar, where a posterior superior alveolar block may spare the pulp in the mesiobuccal root. When the middle superior alveolar nerve is present, a block of that nerve covers this area. The fractured mesiopalatal cusp may draw attention to the palatal root, but the posterior superior alveolar block usually anesthetizes the pulp in that root. Anesthesia of the palatal gingiva is a separate consideration.",
    why: ["Correct. The PSA block can leave out the first molar's mesiobuccal root, which an MSA block reaches when that nerve is present.","The distobuccal root is within the PSA block's coverage; the root it can leave out is the mesiobuccal.","The fractured cusp is on the palatal side, but the PSA block usually anesthetizes the pulp of this root; palatal gingiva is separate.","The PSA block usually anesthetizes both of these pulps; the one it can miss is in the mesiobuccal root."],
    cue: 'PSA: the maxillary molars, though it can miss the first molar\'s mesiobuccal root; an MSA block covers that when the nerve is there.',
    refs: ['LA-29', 'LA-30'], cc: 'CC19', fk: 'FK1', cog: 2, diff: 2,
    concept: 'psa-msa-first-molar', sec: 'anes-techniques' },


  { ...BASE, added: "2026-12-21",
    id: "b-anes-0138", checked: { on: '2026-12-22', by: 'verify', round: 3 },
    case: "c-anes-0003",
    phase: "tx",
    stem: "The dentist aspirates before injecting for her nerve block and sees no blood, although the needle tip is inside a vessel. Which most plausibly explains this?",
    choices: ["A wide-gauge needle, which lets blood flow back too freely","The vasoconstrictor, which keeps blood out of the cartridge","The anesthetic, which dilutes the blood until it is unseen","The needle's bevel lying against the inner wall of the vessel"],
    answer: 3,
    ex: "A clear aspiration does not prove that the tip is outside a vessel. With the bevel against the vessel wall, drawing back can pull the wall over the opening so that no blood enters, and the result is falsely negative. The tempting wrong answer blames the vasoconstrictor, but little or no solution has been deposited when the dentist aspirates.",
    why: ["A wider needle makes it easier to draw blood back; a fine needle is the one more likely to miss it.","Little or no solution has been deposited when the dentist aspirates, so the vasoconstrictor has not acted to keep blood out.","Blood drawn into the cartridge shows as a red trace in the clear solution, so dilution does not hide it.","Correct. With the bevel against the vessel wall, drawing back can close the opening, so no blood appears although the tip is inside."],
    cue: "A negative aspiration can miss a vessel: bevel on the wall, or a fine needle.",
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
    stem: 'What is the first step in managing her reaction?',
    choices: ['Reassure her and finish the root planing',
      'Stop injecting and secure her airway and ventilation',
      'Give an anticonvulsant to control the twitching',
      'Give intramuscular epinephrine from the emergency kit'],
    answer: 1,
    ex: 'Five cartridges of 4% articaine are already 340 mg, above her label maximum of 7 mg/kg (about 308 mg at 44 kg). Talkativeness, restlessness, ringing in the ears, tingling around the mouth and twitching are the excitation phase of systemic toxicity, which can progress to a seizure and then depression. Management begins by stopping the anesthetic and securing airway and ventilation; the tempting wrong answer is an anticonvulsant, which is for seizures that persist despite ventilation.',
    why: ['Restlessness and talkativeness can pass for nerves, but with ringing ears, perioral tingling and twitching after an overdose they are early toxicity signs; the first step is to stop the drug.',
      'Correct. Toxicity is managed by stopping the anesthetic and securing airway and ventilation first.',
      'An anticonvulsant is for seizures that persist despite ventilation; airway and ventilation come first.',
      'Her signs match the early CNS signs of anesthetic toxicity; epinephrine is not part of that response, which starts with stopping the drug and the airway.'],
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
    choices: ['End-tidal CO2 monitoring throughout the visit',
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
   checked: null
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
   stem: "Root canal therapy on tooth 31 is booked in 2 days, and the dentist advises oral ibuprofen 1 hour beforehand to aid local anesthesia. Which additional benefit comes from this premedication's mechanism?",
   choices: [
     'Blocks sodium channels to stop nerve conduction',
     'Constricts local vessels to slow drug absorption',
     'Lowers prostaglandin synthesis to reduce inflammation',
     'Acidifies tissue to raise the uncharged fraction'
   ],
   answer: 2,
   fixed: false,
   ex: 'In symptomatic irreversible pulpitis, taking an NSAID such as ibuprofen before treatment improves local anesthetic success when it is safe for the patient. Beyond that effect, a 2025 review notes that NSAIDs suppress prostaglandin synthesis, which can decrease postoperative inflammation and sensitization. The most tempting wrong answer is blocking sodium channels, which describes how the local anesthetic itself stops nerve conduction rather than how ibuprofen works. Acidifying tissue actually reverses local-anesthetic chemistry by shifting more drug into the ionized form that crosses nerve membranes poorly.',
   why: [
     'Binding sodium channels to halt depolarization is the shared mechanism of local anesthetic molecules, not of a preemptive NSAID.',
     'Slowing systemic absorption through local vasoconstriction describes a vasoconstrictor such as epinephrine or levonordefrin, not ibuprofen.',
     'Correct. Besides raising local anesthetic success in symptomatic irreversible pulpitis, preemptive NSAIDs curb prostaglandin synthesis, helping lessen postoperative inflammation and sensitization.',
     'Acidic tissue lowers pH and favors the water-soluble, ionized anesthetic form—reducing nerve penetration—which is neither beneficial nor how ibuprofen acts.'
   ],
   cue: 'Preemptive NSAID in pulpitis: better block success plus fewer prostaglandins for less postoperative inflammation.',
   refs: [
     'LA-72',
     'LA-13',
     'VC-9',
     'LA-16',
     'LA-17'
   ],
   cc: 'CC15',
   fk: 'FK8',
   fk2: [
     'FK1'
   ],
   cog: 2,
   diff: 2,
   concept: 'preemptive-nsaid-in-pulpitis',
   sec: 'anes-anxiety-pain',
   added: '2026-12-26',
   checked: null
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
   choices: [
     'Mild, well-controlled asthma',
     'First trimester of pregnancy',
     'Current bleomycin sulfate therapy',
     'Sinusitis inhibiting nasal breathing'
   ],
   answer: 0,
   fixed: false,
   ex: 'The AAPD notes that nitrous oxide/oxygen avoids irritating the trachea or bronchi; by easing anxiety, it may also lower the chance of an asthma attack, so mild, well-controlled asthma is not a contraindication. The most tempting wrong answer is sinusitis inhibiting nasal breathing, which students may view as minor, yet the AAPD explicitly includes sinusitis and other conditions blocking nasal airflow among possible contraindications. First-trimester pregnancy and bleomycin sulfate therapy are both listed as possible contraindications as well.',
   why: [
     'Correct. Asthma is not a contraindication under AAPD guidance because nitrous oxide/oxygen avoids airway irritation and eases stress that could trigger an attack.',
     'The AAPD includes the first trimester of pregnancy among possible contraindications and advises consulting the prenatal medical provider before using nitrous oxide at any stage of pregnancy.',
     'Active treatment with bleomycin sulfate appears on the AAPD list of possible contraindications to nitrous oxide/oxygen inhalation.',
     'Current sinusitis and other conditions that obstruct nasal breathing are listed by the AAPD as possible contraindications to nitrous oxide/oxygen.'
   ],
   cue: 'AAPD nitrous screen: first trimester, bleomycin, and blocked nose caution against gas; well-controlled asthma does not.',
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
   checked: null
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
   stem: 'Nitrous oxide/oxygen is titrated to 35% for restoring tooth 14, and the child appears relaxed after 3 minutes. According to the AAPD, what should the dentist do before beginning cavity preparation?',
   choices: [
     'Begin preparing tooth 14 right away',
     'Raise nitrous oxide past 50% first',
     'Wait 20 minutes for peak gas onset',
     'Give local anesthesia first'
   ],
   answer: 3,
   fixed: false,
   ex: 'Nitrous oxide/oxygen at 30% to 40% typically achieves anxiolysis and analgesia, but the AAPD reports that pulpal sensitivity remains unaffected. Because tooth 14 has dentin caries and a normal cold response, a local anesthetic injection is still needed before preparation. The most tempting wrong answer is raising the gas above 50%, yet the AAPD warns against routinely exceeding 50% and lists weak potency as a limitation. Waiting 20 minutes misunderstands the rapid 2-to-3-minute onset.',
   why: [
     'A relaxed appearance reflects anxiolysis rather than pulpal anesthesia; AAPD guidance reports that nitrous oxide leaves pulpal sensitivity unchanged.',
     'The AAPD advises not routinely exceeding 50% nitrous oxide, notes that 30% to 40% usually suffices for anxiolysis, and lists weak potency as a drawback.',
     'According to the AAPD, nitrous oxide has a rapid onset of 2 to 3 minutes, so 3 minutes has already reached typical onset.',
     'Correct. Because nitrous oxide does not eliminate pulpal sensitivity, local anesthesia must be delivered before preparing a vital tooth with caries into dentin.'
   ],
   cue: 'AAPD: relaxed at 35% nitrous still needs local anesthesia—onset is 2–3 minutes, not routinely above 50%.',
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
   checked: null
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
   stem: 'Oral midazolam and 2% lidocaine (34 mg/1.7 mL) are planned. Per the AAPD, which maximum-dose and documentation plan is appropriate?',
   choices: [
     'Keep at 110 mg; time-log midazolam only',
     'Lower below 110 mg; no fixed % cut',
     'Cut to 77 mg; fixed 30% sedation rule',
     'Set at 175 mg after care; table value'
   ],
   answer: 1,
   fixed: false,
   ex: 'Using the AAPD pediatric lidocaine limit of 4.4 mg/kg (2 mg/lb), the unadjusted ceiling for a 25 kg (55 lb) child is 110 mg. Because midazolam depresses the CNS and local anesthetics can deepen sedation, the AAPD advises reducing that total below 110 mg before treatment without specifying a fixed percentage formula, and logging every drug dose by time. The most tempting wrong answer is cutting to 77 mg via a 30% rule, which misapplies the AAPD infant-under-6-months amide reduction to sedation.',
   why: [
     'The 110 mg starting figure is correct (25 kg × 4.4 mg/kg), but with a CNS depressant the limit must drop below 110 mg, and doses of all agents—not only midazolam—belong on a time-based record.',
     'Correct. Preoperative weight gives an initial ceiling of 25 kg × 4.4 mg/kg = 110 mg (55 lb × 2 mg/lb = 110 mg), which must be reduced below 110 mg with midazolam; the AAPD provides no fixed percentage cut for sedation.',
     'Subtracting 30% (33 mg) gives 77 mg, but the AAPD specifies that 30% amide reduction for infants younger than 6 months, not as a fixed formula for CNS-depressant sedation.',
     'The 7 mg/kg rate (25 kg × 7 mg/kg = 175 mg) is the manufacturer label maximum noted by the AAPD, not the 4.4 mg/kg table value, and calculations must be done preoperatively rather than after care.'
   ],
   cue: 'AAPD lidocaine + sedative: calculate 4.4 mg/kg preop, drop it (no fixed %), time-log every agent.',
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
   checked: null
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
   checked: null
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
   choices: [
     'Use bupivacaine; age 13 clears the 12-year rule',
     'Use bupivacaine; bilateral blocks lower injury risk',
     'Avoid bupivacaine; prolonged numbness risks injury',
     'Avoid bupivacaine; adults gain no lasting benefit'
   ],
   answer: 2,
   fixed: false,
   ex: "Although bupivacaine is not recommended below age 12, passing age 12 does not make it appropriate here. The AAPD states that bupivacaine's extended soft-tissue effect raises the risk of self-inflicted soft-tissue trauma, making it contraindicated in children and intellectually disabled patients; bilateral mandibular blocks may also elevate that biting risk compared with a unilateral block. The most tempting wrong answer is using bupivacaine solely because age 13 exceeds the 12-year cutoff, overlooking his intellectual disability.",
   why: [
     'Being 13 clears the under-12 age caution, but the AAPD still contraindicates bupivacaine for intellectually disabled patients because of increased self-inflicted soft-tissue injury risk.',
     'The direction is reversed: AAPD guidance notes that bilateral mandibular blocks may increase—not reduce—lip- and cheek-biting risk compared with a unilateral block or ipsilateral maxillary infiltration.',
     'Correct. Prolonged soft-tissue anesthesia heightens self-injury risk, so the AAPD contraindicates bupivacaine in children and patients with intellectual disability.',
     "AAPD guidance recognizes that bupivacaine's prolonged soft-tissue duration may be useful for postoperative pain control in adults; the concern here is injury risk in this population."
   ],
   cue: 'AAPD bupivacaine: age ≥12 still does not override intellectual disability—prolonged soft-tissue numbness risks biting injury.',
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
   checked: null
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
   checked: null
 },
 {
   id: 'b-anes-0147',
   lec: 'anes',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   pbox: {
     patient: 'Female, 46 years old, 66 kg (145 lb)',
     cc: '"My lower left back crown feels loose." (2 weeks)',
     hx: [
       'Hyperlipidemia; atorvastatin 20 mg daily',
       'Reports hives and wheezing 5 minutes after lidocaine with epinephrine in 2021 (US clinic)',
       'Elementary teacher; walks her dog daily'
     ],
     findings: [
       'BP 124/78, pulse 74',
       'Tooth 19: fractured lingual cusp; normal cold test',
       'No pain or swelling; elective crown planned'
     ]
   },
   stem: 'Before injecting local anesthetic for this elective crown preparation, what is the best next step?',
   choices: [
     'Inject 2% lidocaine; methylparaben caused that reaction',
     'Inject 4% articaine with epinephrine, avoiding sulfites',
     'Apply topical benzocaine; esters rarely cause allergy',
     'Refer to an allergist for formal testing'
   ],
   answer: 3,
   fixed: false,
   ex: 'Confirmed allergies to amide anesthetics are remarkably uncommon, yet hives and wheezing shortly after an epinephrine-containing injection in an elective case warrant formal evaluation before re-exposure. A 2021 review advises referring a suspected local-anesthetic allergy to an allergist or immunologist for intradermal testing and, if needed, a provocation challenge. The most tempting wrong answer is switching to 4% articaine with epinephrine, yet cartridges containing epinephrine still include sodium metabisulfite antioxidant.',
   why: [
     'North American manufacturers removed methylparaben from dental cartridges by 1984, so it would not explain a 2021 US dental cartridge reaction.',
     'Dental local-anesthetic cartridges containing epinephrine still contain a bisulfite or metabisulfite antioxidant, so switching to 4% articaine with epinephrine does not eliminate sulfites.',
     'Ester agents such as benzocaine are among the more allergenic dental-office agents, and topical anesthetics numb only 2 to 3 mm of surface tissue rather than providing pulpal anesthesia for crown preparation.',
     'Correct. Rare is not impossible, and hives plus wheezing warrant referral to an allergist or immunologist for intradermal testing (and provocation challenge if needed) before elective re-exposure.'
   ],
   cue: 'Suspected LA allergy (hives, wheezing): refer for allergy testing; no methylparaben in US since 1984, epi cartridges carry sulfite.',
   refs: [
     'LA-65',
     'LA-10',
     'LA-66',
     'LA-20'
   ],
   cc: 'CC27',
   fk: 'FK8',
   cog: 3,
   diff: 2,
   concept: 'allergy-versus-psychogenic-reaction',
   sec: 'anes-complications',
   added: '2026-12-26',
   checked: null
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
   stem: 'After a posterior superior alveolar block and a properly placed middle superior alveolar block, tooth 4 and the mesiobuccal aspect of tooth 3 remain sensitive. What best explains this?',
   choices: [
     'The middle superior alveolar nerve may be absent',
     'The middle superior alveolar block never covers tooth 4',
     'The posterior superior alveolar block numbs premolars',
     'The infraorbital block numbs first molar pulps'
   ],
   answer: 0,
   fixed: false,
   ex: "A PSA block numbs maxillary molars apart from tooth 3's mesiobuccal root, leaving tooth 4 and that mesiobuccal area unanesthetized. When an accurately placed middle superior alveolar block fails to cover that gap, the likely explanation is that the MSA nerve is absent, as seen in many patients; an anterior superior alveolar injection then covers the premolar region. The most tempting wrong answer is assuming the MSA block never covers tooth 4, when that block actually covers both premolars when the nerve is present.",
   why: [
     'Correct. The middle superior alveolar nerve is absent in many patients, explaining persistent sensitivity after a well-placed block; an anterior superior alveolar injection then anesthetizes the premolar region.',
     "When the MSA nerve is present, an MSA block covers both premolars (including tooth 4) along with the first molar's mesiobuccal area.",
     "A PSA block reaches maxillary molars other than the first molar's mesiobuccal region and does not cover premolars.",
     'The described infraorbital block territory covers facial skin and vestibular mucosa without guaranteeing pulpal anesthesia of any maxillary tooth.'
   ],
   cue: 'PSA skips tooth 3 MB; if a good MSA fails too, the MSA nerve may be absent (use ASA for premolars).',
   refs: [
     'LA-29',
     'LA-30',
     'LA-32'
   ],
   cc: 'CC19',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'psa-msa-first-molar',
   sec: 'anes-techniques',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-anes-0149',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Male, 36 years old',
     cc: '"My lower right back tooth aches with cold." (1 week)',
     hx: [
       'Seasonal rhinitis',
       'Cetirizine 10 mg daily as needed',
       'No known drug allergies',
       'Former swimmer'
     ],
     findings: [
       'BP 118/74, pulse 70',
       'Tooth 30: deep distal caries; brief cold response',
       'Plan: inferior alveolar block, 2% lidocaine with epinephrine'
     ]
   },
   stem: 'During aspiration before injecting, no blood enters the cartridge. Which factor best explains this finding while the needle tip stays inside a vessel?',
   choices: [
     'A needle bevel pressed against the vessel wall',
     'A large-gauge needle blocking blood entry',
     'A vasoconstrictor closing the targeted vessel lumen',
     'A topical gel sealing the deep vessel opening'
   ],
   answer: 0,
   fixed: false,
   ex: 'A negative aspiration does not rule out intravascular placement because false negatives happen when the bevel rests against the vessel wall or a small-gauge needle is used. The tempting wrong answer is the vasoconstrictor closing the lumen; vasoconstrictors slow drug absorption into the bloodstream over time rather than blocking blood reflux during aspiration. Topical anesthetics act only on surface tissues 2 to 3 mm deep and do not reach deep nerve-block vessels.',
   why: [
     'Correct. Pressing the bevel against the vessel wall can prevent blood from entering the cartridge, causing a false-negative aspiration.',
     'False negatives are linked to small-gauge needles, not large-gauge ones.',
     'Vasoconstrictors slow systemic anesthetic absorption rather than sealing a vessel lumen to block aspiration.',
     'Topical anesthetics work only on surface tissue up to 2 to 3 mm deep, not at deep block vessels.'
   ],
   cue: 'False-negative aspiration: bevel on the vessel wall or small-gauge needle.',
   refs: [
     'LA-37',
     'VC-9',
     'LA-20'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'aspiration-false-negative',
   sec: 'anes-techniques',
   added: '2026-12-26',
   checked: null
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
   checked: null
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
   checked: null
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
   checked: null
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
   fixed: true,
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
   checked: null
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
   choices: [
     'Liver P450 clears most, doubling half-life in cirrhosis',
     'Severe liver disease needs caution despite blood clearance',
     'Plasma esterases clear all, removing any liver caution',
     'Plasma enzymes form an active metabolite raising toxicity'
   ],
   answer: 1,
   fixed: false,
   ex: 'Plasma carboxyesterase converts most articaine to inactive articainic acid, while hepatic P450 processes roughly 5% to 10% of the dose, and Septocaine labeling still recommends caution with severe hepatic disease. The tempting wrong answer claims plasma esterases remove any liver caution, overstating the clearance exception. Relying on liver P450 for most clearance and a doubled half-life confuses articaine with lidocaine, whose label warns that half-life may double or more in liver dysfunction.',
   why: [
     'Hepatic P450 processes roughly 5% to 10% of the dose; a prolonged half-life of two-fold or more applies to lidocaine, not articaine.',
     'Correct. Articaine is cleared mostly in blood, yet Septocaine labeling recommends caution with severe hepatic disease.',
     'Plasma carboxyesterase clears most—not all—articaine, and product labeling still recommends caution with severe hepatic disease.',
     "Articaine's primary metabolite, articainic acid, is inactive rather than active."
   ],
   cue: 'Articaine: mostly blood clearance to inactive articainic acid; still use caution in severe liver disease.',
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
   checked: null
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
   checked: null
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
   checked: null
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
   checked: null
 },
 {
   id: 'b-anes-0158',
   lec: 'anes',
   type: 'mcq',
   fmt: 'except',
   pbox: {
     patient: 'Female, 16 years old',
     cc: `"I'm allergic to numbing shots." (2 years)`,
     hx: [
       'Mild asthma; albuterol inhaler rarely',
       'Wheezing after eating dried apricots',
       'Chest tightness after an epinephrine-containing dental injection',
       'Tonsillectomy at age 7'
     ],
     findings: [
       'Weight 55 kg (121 lb); BP 110/70, pulse 74',
       'Tooth 13: mesio-occlusal caries into dentin; normal cold response'
     ]
   },
   stem: 'According to the AAPD and product labeling, each of the following statements about her reported reaction is accurate EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Epinephrine cartridges carry a metabisulfite preservative',
     'Bisulfite sensitivity can mimic local-anesthetic allergy',
     'Plain 4% prilocaine contains no vasoconstrictor',
     'Dilute epinephrine cartridges omit the preservative'
   ],
   answer: 3,
   fixed: false,
   ex: 'Dental anesthetic cartridges containing epinephrine include a bisulfite or metabisulfite antioxidant preservative regardless of epinephrine dilution, so weaker epinephrine solutions do not avoid it. Reported local-anesthetic allergies often reflect sensitivity to this preservative rather than the anesthetic molecule itself, and the AAPD indicates a plain solution without a vasoconstrictor. The tempting wrong answer is plain 4% prilocaine, which some overlook because 3% mepivacaine is more familiar, yet both lack a vasoconstrictor.',
   why: [
     'True: epinephrine-containing dental cartridges include a bisulfite or metabisulfite preservative.',
     'True: patients may report an anesthetic allergy when they actually reacted to the metabisulfite preservative.',
     'True: like plain 3% mepivacaine, plain 4% prilocaine contains no vasoconstrictor.',
     'Correct. Cartridges with epinephrine still contain the metabisulfite antioxidant even at lower epinephrine concentrations, making this statement false.'
   ],
   cue: 'Reported LA allergy + asthma: suspect metabisulfite; even dilute epi still has it.',
   refs: [
     'VC-11',
     'LA-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 3,
   diff: 2,
   concept: 'sulfite-sensitivity-plain-anesthetic',
   sec: 'anes-vasoconstrictors',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-anes-0159',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Male, 33 years old',
     cc: '"I chipped a front tooth." (1 hour)',
     hx: [
       'No medical conditions; takes no medications',
       'No known drug allergies',
       'Snorted cocaine about 2 hours ago',
       'Drinks 2 cups of coffee daily'
     ],
     findings: [
       'BP 148/92, pulse 106, respirations 18',
       'Tooth 8: minor incisal chip, no pain',
       'Probing depths 2-3 mm'
     ]
   },
   stem: 'The dentist avoids epinephrine-containing local anesthetic and epinephrine retraction cord. Which additional option may also be contraindicated right after his cocaine use?',
   choices: [
     'Plain 3% mepivacaine local anesthetic',
     'Plain 4% prilocaine local anesthetic',
     'Alum hemostatic retraction agent',
     'Nitrous oxide inhalation sedation'
   ],
   answer: 3,
   fixed: false,
   ex: 'Cocaine is a sympathomimetic stimulant, and right after its use epinephrine-containing local anesthetic, epinephrine retraction cord, and nitrous oxide may all be contraindicated; elective treatment also typically waits 24 hours after the last use. The tempting wrong answer is the alum hemostatic retraction agent, chosen by grouping all retraction agents with epinephrine cord, but alum lacks epinephrine and is recommended as a safer substitute with fewer systemic effects.',
   why: [
     'Plain 3% mepivacaine has no vasoconstrictor and is not among the three agents specifically cautioned against after recent cocaine use, though elective care still waits 24 hours.',
     'Plain 4% prilocaine has no vasoconstrictor and is not among the three agents specifically cautioned against after recent cocaine use, though elective care still waits 24 hours.',
     'Choosing alum treats every retraction agent like epinephrine cord; alum is a safer substitute for epinephrine retraction cord with fewer systemic effects.',
     'Correct. Because cocaine is sympathomimetic, nitrous oxide may be contraindicated right after use, alongside epinephrine-containing local anesthetic and epinephrine retraction cord.'
   ],
   cue: 'Just used cocaine? Skip epi LA, epi cord, and nitrous oxide; wait 24 hours for elective care.',
   refs: [
     'VC-7',
     'LA-10',
     'IMR-11'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'recent-stimulant-use',
   sec: 'anes-vasoconstrictors',
   added: '2026-12-26',
   checked: null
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
   checked: null
 },
 {
   id: 'b-anes-0161',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Female, 29 years old',
     cc: '"My jaw will barely open." (5 days)',
     hx: [
       'Seasonal allergies; cetirizine as needed',
       'Tooth 18 extracted 1 week ago',
       'No known drug allergies',
       'Non-smoker'
     ],
     findings: [
       'Opening 16 mm; no fever or dysphagia',
       'BP 118/74, pulse 72',
       'Tooth 19: deep caries, lingering cold pain'
     ]
   },
   stem: 'An Akinosi closed-mouth block is selected for tooth 19. Which disadvantage is associated with this technique?',
   choices: [
     'Uncertain location of the needle tip',
     'Required contact at the condylar neck',
     'Reliance on coronoid notch palpation',
     'Slower onset than a conventional block'
   ],
   answer: 0,
   fixed: false,
   ex: 'Limited opening after a recent mandibular injection fits trismus from muscle passage or hematoma, making the closed-mouth Akinosi block useful here. Because the needle enters the pterygomandibular space without hitting bone, its noted disadvantage is uncertainty over where the needle tip sits. The tempting wrong answer is slower onset than a conventional block, which is a drawback associated with the Gow-Gates block rather than the Akinosi technique.',
   why: [
     'Correct. The Akinosi technique avoids bony contact, which creates uncertainty about the exact needle-tip location.',
     'Bony contact at the anterolateral condylar neck characterizes the Gow-Gates block, not the Akinosi closed-mouth approach.',
     'Palpating the coronoid notch and pterygomandibular raphe guides the conventional inferior alveolar nerve block, not the Akinosi technique.',
     'Potentially slower onset than a conventional inferior alveolar block is a reported caveat for the Gow-Gates block, not the defining drawback of Akinosi.'
   ],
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
   checked: null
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
   checked: null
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
   checked: null
 },
 {
   id: 'b-anes-0164',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Male, 62 years old',
     cc: '"I feel short of breath." (20 minutes)',
     hx: [
       'Hyperlipidemia; atorvastatin 20 mg daily',
       'Osteoarthritis; knee replacement (4 years ago)',
       'No known drug allergies',
       'Non-smoker'
     ],
     findings: [
       'Weight 60 kg (132 lb); pulse 116, BP 118/72',
       'Four cartridges 4% prilocaine plain (2 hours ago)',
       'Gray-blue skin, headache, fatigue, dark blood'
     ]
   },
   stem: 'Prilocaine and other oxidizing agents are stopped and oxygen with hydration is started, but severe symptoms persist. Per the prilocaine FDA label, what intravenous methylene blue dose is indicated over 5 minutes?',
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
   checked: null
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
   checked: null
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
   checked: null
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
   checked: null
 },
 {
   id: 'b-anes-0168',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Female, 52 years old',
     cc: '"I want this molar out while sedated." (2 months)',
     hx: [
       'No other conditions; weekly GLP-1 agonist',
       'No known drug allergies',
       'Editor; non-smoker',
       'Elective extraction of tooth 30'
     ],
     findings: [
       'BP 126/82, pulse 76; BMI 31',
       'Dry toast 7 hours ago; water 3 hours ago',
       'Planned: adult moderate sedation'
     ]
   },
   stem: 'Under the ADA moderate sedation guideline and ASA fasting recommendations, which statement best guides fasting before her sedation?',
   choices: [
     'Modified fasting times should be considered',
     'Standard minimums guarantee an empty stomach',
     'A fixed 8-hour fast replaces the table rules',
     'The fasting table excludes adults over age 50'
   ],
   answer: 0,
   fixed: false,
   ex: 'Although she has passed the standard ASA minimums (2 hours for clear liquids, 6 hours for a light meal), GLP-1 agonists delay gastric emptying. For conditions or medicines that delay gastric emptying, the ASA table reproduced in the ADA guideline calls for considering modifications to the standard fasting periods rather than prescribing one fixed longer fast. The tempting wrong answer is assuming standard minimums guarantee an empty stomach, which the table explicitly disclaims even for healthy patients.',
   why: [
     'Correct. With medications that delay gastric emptying such as GLP-1 agonists, the ASA recommendations advise considering modifications to the minimum fasting periods.',
     'Even when standard minimums are met, the ASA fasting table does not guarantee an empty stomach—and delayed gastric emptying warrants considering modifications.',
     'Eight hours or more may be needed for fried or fatty food or meat, not as a fixed universal rule replacing the table for GLP-1 agonists.',
     'The ASA minimum fasting periods apply to all ages for healthy patients undergoing elective procedures, not just adults under 50.'
   ],
   cue: "GLP-1 agonist: standard 2 h / 6 h isn't guaranteed empty—consider modified fasting times.",
   refs: [
     'LA-80',
     'LA-48'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK8',
   cog: 3,
   diff: 2,
   concept: 'moderate-sedation-fasting-and-preparation',
   sec: 'anes-nitrous-sedation',
   added: '2026-12-26',
   checked: null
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
   checked: null
 },
 {
   id: 'b-anes-0170',
   lec: 'anes',
   type: 'mcq',
   pbox: {
     patient: 'Male, 51 years old',
     cc: '"My lower molar hurts, and I need sedation." (3 months)',
     hx: [
       'Controlled hypertension; lisinopril 10 mg daily',
       'Dental phobia; no visits for 12 years',
       'No known drug allergies; accountant'
     ],
     findings: [
       'BP 126/78, pulse 88, RR 16',
       'Tooth 30 requires surgical extraction',
       'Six carious lesions in four quadrants',
       'Two visits halted despite muscle relaxation'
     ]
   },
   stem: 'The dentist lacks sedation training, additional BLS-trained staff, and positive-pressure oxygen. Under ADA minimal-sedation guidance, what is the best next step?',
   choices: [
     'Refer to a qualified sedation provider',
     'Provide minimal oral sedation here today',
     'Extract tooth 30 with local anesthesia',
     'Delay care to retry muscle relaxation'
   ],
   answer: 0,
   fixed: false,
   ex: 'A dental-phobic adult who could not finish two visits despite relaxation and needs extensive care (surgical extraction of tooth 30 and six carious lesions) meets indications for pharmacologic anxiety control, and for medically stable ASA II hypertension, ADA evaluation centers on reviewing current medical history and medication use (whereas ASA III–IV patients may need specialist consultation). However, the dentist must weigh training, equipment, and monitoring before choosing sedation, and ADA minimal-sedation rules require an additional BLS-trained person plus immediately available positive-pressure oxygen. Referring to a qualified sedation provider is therefore the best next step. The tempting wrong answer is providing minimal oral sedation here today, which addresses his anxiety but violates those training, staffing, and equipment requirements.',
   why: [
     'Correct. Dental phobia, failed relaxation visits, and extensive needs support pharmacologic anxiety control, and referring directs him to a provider meeting training, staffing, and equipment standards.',
     'Tempting because he meets anxiety-control indications, yet ADA minimal oral sedation still demands provider training, an additional BLS-trained person, and immediately available positive-pressure oxygen.',
     'He has dental phobia, halted two visits despite relaxation, and extensive needs, so local anesthesia alone misses the indications for pharmacologic anxiety control.',
     'Delaying care solely to repeat relaxation overlooks two failed visits, dental phobia, and extensive needs, all of which support pharmacologic anxiety control.'
   ],
   cue: 'Indicated for sedation? Verify training, BLS backup, and positive-pressure oxygen.',
   refs: [
     'LA-85',
     'LA-63',
     'LA-62',
     'LA-84'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC15',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'when-to-choose-pharmacologic-anxiety-control',
   sec: 'anes-anxiety-pain',
   added: '2026-12-26',
   checked: null
 },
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
        'Lisinopril 20 mg daily; nortriptyline 25 mg at bedtime; acetaminophen as needed',
        'Says she is allergic to "Novocaine": in 1998, as the needle went in, before any solution was injected, she felt lightheaded, nauseated and sweaty and turned pale; it passed within minutes as she lay back, with no medication; no rash, hives, swelling or wheezing',
        'Retired bookkeeper; never smoked'],
      findings: ['BP 128/78, pulse 76',
        'Tooth 14: mesiopalatal cusp fractured under a large MOD amalgam; brief response to cold; not tender to percussion; crown preparation planned'] },
    stim: [], items: ["b-anes-0137", "b-anes-0111", "b-anes-0112", "b-anes-0138"], beats: {}, added: ADDED, checked: { on: '2026-12-22', by: 'verify', round: 3 } },

];

module.exports = { items, cases };
