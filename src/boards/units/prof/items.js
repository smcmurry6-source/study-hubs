// Behavioral science, communication, ethics, law and practice management (U18): the items and cases of blueprint.json
// (T-21 part B, 2026-12-11), drafted by helper agents from the fact records and checked by fresh checker agents
// (docs/boards/verify/prof-r1 on). Ethics keys follow the ADA Code (revised to March 2023), law keys the federal rule
// (HIPAA, Section 1557, the Americans with Disabilities Act, DEA, NPDB, CAPTA), and guidance keys name their body (AAPD,
// AMA, AHRQ, NIA) in the stem; no state-law number is keyed. Every key traces to the fact ids in `refs`. Of 72 drafted
// items, three failed stage 4b after their one more round and were dropped, their ids retired: b-prof-0104, 0110 and
// 0150 (docs/boards/verify/prof-r3).
const ADDED = '2026-12-11';
const CHECKED_ON = '2026-12-11';
const R1x1 = { on: CHECKED_ON, by: 'claude checker x1, stage 4 (verify/prof-r1; not high-risk)', round: 1 };
const R1x2 = { on: CHECKED_ON, by: 'claude checker x2, stage 4 (verify/prof-r1)', round: 1 };
const R2 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/prof-r2)', round: 2 };
const R3 = { on: CHECKED_ON, by: 'claude checker x2, stage 4b (verify/prof-r3)', round: 3 };
const BASE = {
  lec: 'prof', type: 'mcq',
  ov: { inbde: 'DoD2018/CG2026' },
  added: ADDED, checked: null
};

const items = [
  { ...BASE,
    id: "b-prof-0101",
    case: "c-prof-0001",
    phase: "prof",
    checked: { on: '2026-12-22', by: 'verify', round: 2 },
    stem: "State law permits documented telephone consent for this extraction. Under AAPD guidance, how can the dentist obtain permission to extract tooth 19 today?",
    choices: [
      "Have the grandmother sign the consent form, as the adult who brought her",
      "Call her father, discuss extraction fully, obtain and document consent",
      "Call her mother, discuss extraction fully, obtain and document consent",
      "Have a second dentist confirm in the chart that the extraction is needed"],
    answer: 2,
    ex: "The custody order gives the mother sole legal custody. Calling the father may seem reasonable because either parent can usually consent, but a court order can limit that authority. Here the dentist can call the mother, cover every element of informed consent and record the discussion and her express permission in the chart. AAPD advises having a witness confirm and document the consent.",
    why: [
      "Providing transportation gives the grandmother no authority to consent. The chart contains no written authorization from the mother.",
      "Either parent can usually consent, but the custody order gives the mother sole legal custody here.",
      "Correct. The dentist can obtain consent by phone from the mother, who holds sole legal custody, and document the full discussion and her decision.",
      "A second opinion addresses the need for extraction. It cannot supply permission to proceed."],
    cue: "Check legal authority first. Where phone consent is allowed, document the discussion and decision. A witness is advisable.",
    refs: ["ICR-18","ICR-17"],
    cc: "CC13",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "third-party-adult-authority",
    sec: "prof-capacity" },

  { ...BASE,
    id: "b-prof-0102",
    case: "c-prof-0001",
    phase: "prof",
    checked: { on: '2026-12-22', by: 'verify', round: 2 },
    stem: "The grandmother notes that the mother signed the office's general consent form at the new-patient visit, agreeing to \"any and all treatment deemed necessary.\" Under AAPD guidance, does that form cover today's extraction?",
    choices: ["No; consent must be specific to the procedure, and blanket wording is too broad","Yes; the mother's signature already on file covers all necessary care","No; a general consent form expires 12 months after it is signed","No; federal law requires a newly signed consent form at every visit"],
    answer: 0,
    ex: "AAPD advises that consent forms be procedure specific and avoid overly broad statements, and courts have held blanket wording like this too broad and unspecific to satisfy the duty of informed consent. The most tempting wrong answer is the 12-month expiry, since the form is 14 months old, but the form fails because of its wording, not its age. A signature does not by itself constitute informed consent, and whether written consent is required at all is set by the states, not federal law.",
    why: [
      "Correct. AAPD recommends procedure-specific forms. Courts have found blanket wording like this too broad to satisfy the duty of informed consent.",
      "The signature alone does not establish that the mother gave informed consent for extraction.",
      "The form is 14 months old, but AAPD gives no 12-month cutoff here. The defect is the blanket wording.",
      "The option assumes a federal requirement for a new signature at every visit. Written consent requirements vary by state."],
    cue: "Discuss the specific procedure and document the decision. A blanket signature alone falls short.",
    refs: ["ICR-6","ICR-5"],
    cc: "CC13",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "blanket-consent-form",
    sec: "prof-consent" },

  { ...BASE,
    id: "b-prof-0103",
    case: "c-prof-0001",
    phase: "prof",
    checked: { on: '2026-12-22', by: 'verify', round: 2 },
    stem: "According to AAPD guidance, what part does the 15-year-old's own agreement to the extraction play in the decision?",
    choices: ["Her consent is legally valid and makes the mother's permission unnecessary","Her assent is sought, but her mother is the one who gives consent","Her assent is not sought, because the mother's view alone counts","Her assent overrides the mother's decision if the two disagree"],
    answer: 1,
    ex: "At 15, she can participate in the discussion, and AAPD recommends seeking her assent whenever possible. Her request to have the tooth removed may sound like legal consent, but it expresses her own agreement to care. Her mother decides whether to authorize the extraction.",
    why: [
      "Her clear preference shows that she agrees to treatment. It cannot replace her mother's permission here.",
      "Correct. The dentist should seek her assent and obtain informed consent from her mother.",
      "Having her mother decide does not exclude the teen from the discussion. The dentist should seek her assent whenever possible.",
      "Her assent expresses her wishes. It cannot override her mother's refusal in this case."],
    cue: "Seek her assent. Her mother gives legal permission here.",
    refs: ["ICR-19"],
    cc: "CC13",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "minor-assent",
    sec: "prof-capacity" },

  { ...BASE, added: "2026-12-21",
    id: "b-prof-0173", checked: { on: '2026-12-22', by: 'verify', round: 2 },
    case: "c-prof-0001",
    phase: "plan",
    fixed: false,
    stem: "She asks, \"How can I tell you I need a break with my mouth open?\" Under AAPD guidance, which plan should the dentist practice with her before the extraction?",
    choices: [
      "She raises a hand and the dentist checks in after finishing the current step",
      "She raises a hand and the dentist offers reassurance while continuing to work",
      "She raises a hand and the dentist pauses briefly, then resumes without comment",
      "She raises a hand and the dentist pauses promptly to ask what she needs"],
    answer: 3,
    ex: "After crying through a previous filling, she wants a way to interrupt care without speaking. A practiced hand signal gives her control if the dentist pauses promptly and acknowledges her concern. Finishing the current step first may seem efficient, but it delays the break she requested.",
    why: [
      "Waiting until the end of a step makes the timing depend on the procedure. Her signal calls for a prompt pause.",
      "Reassurance may acknowledge her discomfort, but continuing to work leaves her request for a break unanswered.",
      "A brief pause gives her a break, but silently resuming skips acknowledgment of her concern.",
      "Correct. The raised hand signals a need for a break, and the dentist promptly pauses and addresses her concern."],
    cue: "Practice the signal. When she uses it, pause and check in.",
    refs: ["BEH-14"],
    cc: "CC15",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "dental-anxiety-management",
    sec: "prof-behavior",
    hy: "Measuring dental anxiety (MDAS) and the behavioral tools such as a stop signal, before sedation, are how anxious patients are handled." },

  { ...BASE,
    id: "b-prof-0105",
    case: "c-prof-0002",
    phase: "dx",
    checked: R3,
    stem: "Following the AAPD/AAP clinical report, which single oral or facial finding most raises concern that his injuries were inflicted?",
    choices: ["The torn maxillary labial frenum between the central incisors","The fresh 1 cm laceration of the upper lip","Bruises on the soft tissue of both cheeks","Tooth E, displaced palatally and mobile"],
    answer: 2,
    ex: "The AAPD/AAP report says a history that does not fit the injuries should raise suspicion, and bruising on both cheeks does not fit one fall onto the mouth yesterday. The two bruise colors may tempt you to date them, but color cannot reliably date a bruise; the pattern is what raises concern. The most tempting wrong answer is the torn frenum, but in a mobile child it fits a fall; it points toward abuse mainly in an infant who is not yet mobile. The changing history adds to the concern.",
    why: ["A torn frenum is often the result of abuse in an infant who is not yet mobile; in an active 6-year-old it fits a fall on the mouth.","The lips are the most common site of inflicted oral injury, but a fresh lip laceration is also an expected result of falling onto the mouth.","Correct. Bruising on both cheeks does not fit a single fall onto the mouth yesterday, and injuries that do not fit the history should raise suspicion.","Displaced teeth are among inflicted injuries, but a palatally displaced primary incisor is a typical result of a fall onto the face."],
    cue: "One fall onto the mouth does not bruise both cheeks. Color cannot reliably date a bruise.",
    refs: ["ABU-5"],
    cc: "CC45",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "abuse-red-flags",
    sec: "prof-abuse" },

  { ...BASE,
    id: "b-prof-0106",
    case: "c-prof-0002",
    phase: "dx",
    checked: R1x1,
    stem: "Under the AAPD's guidance on bite marks, the mark on his upper left arm, with its pattern and a 3.5 cm intercanine distance, was most likely made by which of the following?",
    choices: ["An adult human","A young child","A dog","A cat"],
    answer: 0,
    ex: "Opposing curved rows of bruises from compressed, not torn, skin fit a human bite, and the AAPD/AAP report treats an intercanine distance over 3.0 cm as suggesting an adult human bite. The most tempting wrong answer is a young child, such as his 2-year-old sister, but 3.5 cm is past the adult screening threshold. Animal bites tear flesh, and this mark shows bruising only.",
    why: ["Correct. Human bites compress flesh and bruise it, and an intercanine distance over 3.0 cm suggests an adult.","A sibling seems an easy explanation, but 3.5 cm is above the 3.0 cm threshold that suggests an adult human bite.","Dog bites tear flesh; this mark is rows of bruises with no torn tissue, the compression pattern of a human bite.","Cat bites also tear or puncture flesh rather than leaving opposing rows of compression bruises."],
    cue: "Over 3 cm between the canines: think adult human bite.",
    refs: ["ABU-6"],
    cc: "CC45",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "bite-mark-assessment",
    sec: "prof-abuse" },

  { ...BASE,
    id: "b-prof-0107",
    case: "c-prof-0002",
    phase: "prof",
    checked: R3,
    stem: "Before he leaves the office, what is the dentist's responsibility regarding these findings?",
    choices: ["Note the concern in the chart and recheck him at recall","Refer him to a pediatrician to confirm abuse before any report","Ask the mother to explain the bruises before deciding to report","Report the suspicion to child protective services or the police"],
    answer: 3,
    ex: "Every state requires dentists to report suspected child abuse to child protective services or law enforcement, and the reporter needs suspicion and the facts behind it, not proof. The most tempting wrong answer is a referral to confirm abuse first, but the reporter carries no burden of proof and investigation belongs to the agency. The ADA Code also asks members to report suspected cases as state law requires.",
    why: ["Charting alone leaves the suspicion unreported; state law requires dentists to report suspected abuse, not just record it.","Waiting for confirmation treats proof as the threshold; a mandated reporter reports suspicion and does not have to prove abuse occurred.","Taking a history is appropriate, and it has already been taken and has changed; once suspicion exists, the report does not wait on a caregiver's explanation, and further questioning is for the agency that investigates.","Correct. Every state mandates that dentists report suspected abuse to child protective services or law enforcement; proof is not needed."],
    cue: "Suspect, document, report. The agency investigates, not the dentist.",
    refs: ["ABU-2","ABU-3","ETH-19"],
    cc: "CC45",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "report-on-suspicion",
    sec: "prof-abuse" },

  { ...BASE,
    id: "b-prof-0108",
    case: "c-prof-0002",
    phase: "prof",
    checked: R1x2,
    stem: "His mother says the dentist may not share her son's records with anyone without her written permission. What does HIPAA allow?",
    choices: ["Disclosure to the reporting agency only with her signed authorization","Disclosure to the reporting agency without her authorization","Disclosure to the reporting agency only under a court order","No disclosure, because she is his personal representative"],
    answer: 1,
    ex: "The HIPAA Privacy Rule lets a covered entity disclose protected health information, without the patient's or parent's authorization, to a government authority authorized by law to receive child abuse reports. The most tempting wrong answer is requiring her signed authorization, but this disclosure is one HIPAA permits without it. HIPAA only permits the disclosure; the duty to report comes from state law.",
    why: ["Assumes every disclosure needs authorization; HIPAA permits child abuse reports to the authorized agency without the patient's or parent's authorization.","Correct. HIPAA permits disclosure to a government authority authorized by law to receive child abuse reports without authorization.","Treats a court order as the only route; the child abuse reporting permission requires no order or subpoena.","A parent is usually the personal representative, but that does not block this permitted disclosure, and a suspected abuser may be refused that role."],
    cue: "HIPAA permits the child abuse report; state law requires it.",
    refs: ["HPA-10","HPA-22"],
    cc: "CC47",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "abuse-report-hipaa",
    sec: "prof-privacy" },

  { ...BASE,
    id: "b-prof-0109",
    case: "c-prof-0003",
    phase: "plan",
    checked: { on: '2026-12-22', by: 'verify', round: 2 },
    stem: "Under Section 1557, which interpretation arrangement must the practice offer for the discussion about removing tooth 30?",
    choices: [
      "Her grandson, who came with her and offers to help",
      "The front-desk receptionist, who speaks some Spanish",
      "A qualified interpreter the practice provides free of charge",
      "A referral to a qualified interpreter she must arrange and pay for"],
    answer: 2,
    ex: "Because the practice accepts Medicaid, it must offer her a qualified interpreter at no charge. Her grandson is willing to help, but the localized swelling and pain give no indication of an imminent threat to safety or welfare. Only in an emergency with such a threat may a minor interpret, temporarily, while staff find a qualified interpreter if none is immediately available. The qualified interpreter must then confirm or supplement what was said.",
    why: [
      "His willingness to help does not meet the emergency exception for a minor. Nothing here suggests an imminent threat to safety or welfare.",
      "Mistakes some Spanish for qualification; staff who are not qualified interpreters or qualified bilingual staff may not be relied on to communicate with her.",
      "Correct. Section 1557 requires the practice to offer a qualified interpreter at no cost to her.",
      "She may decline the offer, but the practice cannot require her to arrange or pay for interpretation."],
    cue: "For the extraction discussion, offer a qualified interpreter at no charge.",
    refs: ["COM-13","COM-12"],
    cc: "CC15",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "qualified-interpreter",
    sec: "prof-communication" },

  { ...BASE, added: "2026-12-21",
    id: "b-prof-0174", checked: { on: '2026-12-22', by: 'verify', round: 2 },
    case: "c-prof-0003",
    phase: "plan",
    stem: "The dentist explains the diagnosis, what removing tooth 30 involves and how it could help her. They also discuss the risks and benefits of each reasonable alternative, including no treatment. Which question must the dentist still address to complete the clinical disclosure?",
    choices: [
      "What could go wrong if you remove it?",
      "How long have you been performing extractions?",
      "What could I gain by having the tooth removed?",
      "What other options do I have for the tooth?"],
    answer: 0,
    ex: "The dentist has described the extraction and its expected benefit but has yet to explain what could go wrong during or after removal. Her reluctance may suggest revisiting the other options, but the dentist has already covered what she could gain or lose with each alternative.",
    why: [
      "Correct. She needs to hear about possible harms from extraction itself, even after hearing about the risks of the alternatives.",
      "She may reasonably ask about the dentist's experience, but the required clinical disclosure does not include years spent performing extractions.",
      "This asks about the expected benefit, which the dentist covered by explaining how extraction could help her.",
      "Her reluctance makes other options especially relevant, but the dentist has already discussed each reasonable alternative."],
    cue: "Check risks and benefits separately for each option, including the recommended one.",
    refs: ["ICR-2"],
    cc: "CC13",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "disclosure-elements",
    sec: "prof-consent" },

  { ...BASE,
    id: "b-prof-0111",
    case: "c-prof-0003",
    phase: "prof",
    checked: { on: '2026-12-22', by: 'verify', round: 2 },
    stem: "Through an interpreter, the dentist has explained why tooth 30 should come out. Following AHRQ's health literacy guidance, what is the best way to check that she understood?",
    choices: [
      "Ask her, \"Do you understand everything I have just explained?\"",
      "Ask her to explain the recommendation in her own words",
      "Ask her to repeat your explanation back to you word for word",
      "Ask the interpreter whether she seemed to follow your explanation"],
    answer: 1,
    ex: "AHRQ's teach-back method checks understanding by having the patient state in her own words what she needs to know, which tests how well the dentist explained rather than her memory. The tempting choice is asking whether she understands, but patients tend to say yes whether or not they do. Repeating the dentist's words word for word is parroting, not proof of understanding, and an interpreter's impression is not her own account.",
    why: [
      "A yes/no check; AHRQ notes that \"Do you understand?\" is not teach-back because patients tend to answer yes either way.",
      "Correct. Describing the recommendation in her own words shows how she understood the dentist's explanation.",
      "Parroting the dentist's words is not proof of understanding; teach-back asks for her own words.",
      "Relies on a third party's impression; teach-back asks the patient herself to state what she understood."],
    cue: "Teach-back: her words, not yours, and not \"Do you understand?\"",
    refs: ["COM-4","COM-5"],
    cc: "CC15",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "teach-back",
    sec: "prof-communication" },

  { ...BASE,
    id: "b-prof-0112",
    case: "c-prof-0003",
    phase: "dx",
    checked: { on: '2026-12-22', by: 'verify', round: 2 },
    stem: "Her daughter phones from another state, says her mother \"can't decide for herself,\" and asks that the tooth be removed anyway. What determines whether she can make this decision herself?",
    choices: ["What her daughter knows about her lifelong values and habits","How well she scores on a brief cognitive screening test","Whether her choice agrees with the dentist's recommendation","Her ability to understand, appreciate, reason and express a choice"],
    answer: 3,
    ex: "Decision-making capacity rests on four abilities: understanding the information, appreciating how it applies to her, reasoning through the options and expressing a choice; the dentist judges it for this particular decision. The tempting answer is the daughter's view, but a relative's opinion from afar does not establish incapacity. Disagreeing with the recommendation is not one of the four abilities, and needing an interpreter is not incapacity, since the four abilities do not depend on English.",
    why: ["Family knowledge helps, but capacity is a clinical judgment the dentist makes for this decision, based on her own abilities.","A screening score can raise a concern, but capacity is judged for this decision, on the four abilities.","Confuses an unwelcome choice with incapacity; capacity rests on how she understands and reasons, not on which option she picks.","Correct. Capacity rests on understanding, appreciation, reasoning and expressing a choice, judged by the dentist for this specific decision."],
    cue: "For this decision, can she understand, appreciate, reason and express a choice?",
    refs: ["ICR-13","ICR-14"],
    cc: "CC13",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "capacity-four-abilities",
    sec: "prof-capacity" },

  { ...BASE,
    id: "b-prof-0113",
    case: "c-prof-0003",
    phase: "prof",
    checked: { on: '2026-12-22', by: 'verify', round: 2 },
    stem: "The dentist finds that she can make this decision herself. After a full discussion through the interpreter, she still declines the extraction and every alternative. What should the dentist do next?",
    choices: [
      "Ask her daughter to consent to the extraction by telephone",
      "Extract the tooth anyway, because the abscess threatens her health",
      "Review the consequences of declining care and document her refusal",
      "Have her sign a release ending the dentist's duty to meet the standard of care"],
    answer: 2,
    ex: "When a patient declines the proposed and alternative treatments, the dentist must explain the consequences of not accepting treatment and should document the refusal, ideally with a signed informed refusal form kept in the record. The tempting answer is a signed release, but an informed refusal does not release the dentist from the standard of care. A competent adult may refuse recommended care, so neither her daughter's consent nor treating over her refusal is an option.",
    why: ["Swaps in a surrogate; she can decide for herself, and a competent adult's refusal is hers to make, not her daughter's.","Overrides her choice; a competent adult may refuse recommended care, so treatment goes ahead only with her consent.","Correct. The dentist must explain the consequences of not accepting treatment and should document the refusal, ideally on a signed refusal form.","Overstates the form; a signed informed refusal does not release the dentist from providing the standard of care."],
    cue: "Informed refusal: explain what happens without treatment, then document (a signed refusal form is best). It never waives the standard of care.",
    refs: ["ICR-10"],
    cc: "CC13",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "informed-refusal",
    sec: "prof-consent" },

  { ...BASE,
    id: "b-prof-0114",
    case: "c-prof-0004",
    phase: "plan",
    checked: R1x2,
    stem: "A newly hired associate suggests sending him to the hospital dental clinic for the scaling and root planing because of his HIV infection. Under the ADA Code and the Americans with Disabilities Act, which course is most appropriate?",
    choices: ["Refer him to the hospital clinic, whose staff see more patients with HIV","Decline him as a patient, under the Code's discretion in selecting patients","Treat him in this office like any other patient, with standard precautions","Treat him in this office as the last patient of the day, with extra disinfection"],
    answer: 2,
    ex: "His physician's labs show an undetectable viral load, a CD4 count of 720 cells/µL and normal platelets, so nothing in his health calls for skills or equipment the office lacks; the ADA Code says referral and treatment decisions are made on the same basis as for other patients, and referring because of HIV status alone is unethical. The tempting wrong answer is the hospital referral, but the Code allows referral only when the patient needs another's skills or resources, never for fear of infection. Separately, under the Americans with Disabilities Act, Bragdon v. Abbott held that a refusal over a direct threat must rest on objective scientific evidence, not a dentist's good-faith belief.",
    why: ["Refers on HIV status alone; his labs show no need for another's skills, knowledge or equipment, so the Code calls this referral unethical.","Misreads the Code: reasonable discretion in selecting patients does not reach refusing a patient because of a disability, and refusing over HIV status alone is unethical.","Correct. Nothing in his findings needs skills the office lacks, so he is treated on the same basis as other patients, with the standard precautions used for everyone.","Treats him differently because of HIV; the Code asks for treatment decisions on the same basis as other patients, and standard precautions already apply to every patient."],
    cue: "HIV alone is never a reason to refer: refer only for skills or equipment you lack.",
    refs: ["ETH-22","ETH-21","RM-14"],
    cc: "CC45",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "hiv-patient-treatment",
    sec: "prof-ethics" },

  { ...BASE,
    id: "b-prof-0115",
    case: "c-prof-0004",
    phase: "dx",
    checked: R3,
    stem: "From what he says about his smoking, which stage of the Transtheoretical Model is he in?",
    choices: ["Precontemplation","Contemplation","Preparation","Action"],
    answer: 1,
    ex: "He knows smoking is a problem and means to quit within the next few months but has set no date, which fits contemplation: an intention to act within 6 months. The tempting wrong answer is preparation, but that stage means readiness to act within the next 30 days, usually with a plan, and he has not picked a date.",
    why: ["Precontemplation means no intention to act in the foreseeable future; he says he means to quit within a few months.","Correct. He is aware of the problem and intends to quit within 6 months, without a date set in the next 30 days.","Preparation is readiness to act within the next 30 days; 'sometime in the next few months' with no date picked falls short of it.","Action means the behavior has already changed, for less than 6 months; he still smokes a pack a day."],
    cue: "Precontemplation: no intention to act within the next 6 months. Contemplation: within 6 months. Preparation: within 30 days. Action: changed, under 6 months.",
    refs: ["BEH-8","BEH-9"],
    cc: "CC15",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "stages-of-change",
    sec: "prof-behavior" },

  { ...BASE,
    id: "b-prof-0116",
    case: "c-prof-0004",
    phase: "prof",
    checked: R2,
    stem: "During the second quadrant, the dentist's glove tears and blood from the dentist's cut finger enters the patient's mouth. Regarding the patient's exposure, what does the ADA Code require of the dentist?",
    choices: ["Finish the quadrant, chart it, get tested, and tell him at his next visit","Tell him now, refer him, and decline to share the dentist's status or be tested","Chart it, get tested, and tell and refer him only if a result is positive","Tell him now, refer him, give the evaluator the dentist's status, and be tested"],
    answer: 3,
    ex: "The ADA Code requires a dentist, whatever his or her own bloodborne pathogen status, to tell an exposed patient at once that he needs postexposure evaluation and to refer him right away to a qualified practitioner; when the dentist is the source, the dentist gives that evaluating practitioner his or her own status and submits to testing. The tempting wrong answer is telling and referring him while declining to share status or be tested, but that leaves out the source's part of the evaluation.",
    why: ["Delays the disclosure; the Code requires the exposed patient to be told immediately and referred immediately, not at a later visit.","Stops halfway; as the source, the dentist must give his or her bloodborne pathogen status to the evaluating practitioner and submit to testing.","Makes telling him depend on the dentist's result; the Code's duty to inform and refer applies regardless of the dentist's bloodborne pathogen status.","Correct. He is told at once and referred for postexposure evaluation, and the dentist, as the source, shares his or her status with the evaluator and is tested."],
    cue: "Patient exposed to your blood: tell now, refer now, give the evaluator your status, get tested.",
    refs: ["ETH-16"],
    cc: "CC45",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "patient-exposure-duty",
    sec: "prof-ethics" },

  { ...BASE,
    id: "b-prof-0117",
    case: "c-prof-0004",
    phase: "prof",
    checked: R1x1,
    stem: "His employer's human resources office calls for his visit dates and diagnosis to complete a personal medical leave form. Under HIPAA, what must the office have before sending them?",
    choices: ["His valid written authorization for this disclosure","Nothing more, since a leave form is a payment use","His spoken permission given over the phone today","The TPO consent form he signed at his first visit"],
    answer: 0,
    ex: "HIPAA lets a practice use or disclose protected health information for treatment, payment and health care operations without authorization, but an employer's leave form is none of these, so the office needs his valid written authorization. The tempting wrong answer is the TPO consent signed at his first visit, but such a consent is optional under HIPAA and never substitutes for an authorization where one is required.",
    why: ["Correct. A disclosure to his employer for a leave form falls outside treatment, payment and operations, so it needs his valid written authorization.","Mislabels the request; payment means the practice getting paid for care, and an employer's leave form is not part of treatment, payment or operations.","Confuses permission with authorization; HIPAA's authorization for this kind of disclosure must be a valid written one, not a spoken OK.","A TPO consent is optional under HIPAA and does not substitute for an authorization where one is required."],
    cue: "Treatment, payment, operations: no form. Employer wants records: written authorization.",
    refs: ["HPA-5","HPA-4"],
    cc: "CC47",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "employer-request-authorization",
    sec: "prof-privacy" },

  { ...BASE,
    id: "b-prof-0118",
    case: "c-prof-0005",
    phase: "prof",
    checked: R1x1,
    stem: "Under the ADA Code, what does the dentist owe her before he stops treating her?",
    choices: ["End care at once in writing, since the unpaid balance releases him from treatment","Complete all work on teeth 3 and 14, since the Code bars ending care once begun","Obtain the state dental board's approval before ending the treatment relationship","Give adequate notice and a chance to find another dentist, protecting her oral health"],
    answer: 3,
    ex: "She is mid-treatment, with a provisional crown on tooth 3 and an unfinished root canal on tooth 14. The ADA Code lets a dentist end a course of treatment, but only after adequate notice and the opportunity to obtain another dentist, taking care that her oral health is not jeopardized. The tempting wrong answer is finishing all the work first, but the Code does not forbid ending care; it sets the conditions for doing so.",
    why: ["An unpaid bill does not cancel the Code's condition: ending care without adequate notice and time to find another dentist is what the Code forbids.","Overstates the Code: it allows a dentist to discontinue treatment once he gives adequate notice and protects her oral health in the meantime.","Confuses a professional code with a licensing rule: the ADA Code binds its members and asks for notice, not a board's approval.","Correct. The ADA Code requires adequate notice and the opportunity to obtain another dentist, with care that her oral health is not jeopardized."],
    cue: "Leaving mid-treatment: notice, a chance to go elsewhere, no harm meanwhile. The Code names no number of days.",
    refs: ["ETH-17"],
    cc: "CC45",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "abandonment-notice",
    sec: "prof-ethics" },

  { ...BASE,
    id: "b-prof-0119",
    case: "c-prof-0005",
    phase: "prof",
    checked: R1x2,
    stem: "A month later, her new dentist asks for copies of her radiographs and records, and the balance is still unpaid. What does the ADA Code require of the first dentist?",
    choices: ["Send the copies free or for a nominal cost, whether or not the account is paid","Send copies only after she pays the balance or signs a written payment plan","Send a written summary now, keeping the radiographs until the balance is paid","Send the original chart and radiographs, since the patient owns the record"],
    answer: 0,
    ex: "The ADA Code obliges a dentist to furnish copies or summaries of records, radiographs included, free or for a nominal cost to the patient or her new dentist, and the obligation exists whether or not the account is paid in full. The tempting wrong answer is waiting for payment or a payment plan, but the Code rules out an unpaid bill as a reason to withhold records.",
    why: ["Correct. The ADA Code calls for copies, radiographs included, free or for a nominal cost, whether or not the account is paid in full.","Treats the records as leverage for the debt; the Code's obligation exists whether or not the account is paid.","Holds back the radiographs over the bill; the Code names radiographs among what must be furnished, paid or not.","The Code speaks of copies or summaries; patients do not own the original records, so the originals are not handed over."],
    cue: "ADA Code: copies go out, free or nominal, paid or not.",
    refs: ["ETH-9"],
    cc: "CC46",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "records-copy-unpaid-balance",
    sec: "prof-records" },

  { ...BASE,
    id: "b-prof-0120",
    case: "c-prof-0005",
    phase: "prof",
    checked: R1x2,
    stem: "She also sends a written request for a copy of her own record. Under the HIPAA Privacy Rule in force in 2026, how long does the practice have to act on it?",
    choices: ["15 days, with one 15-day extension if she is told why in writing","30 days, with no extension allowed for any reason","30 days, with one 30-day extension if she is told why in writing","60 days, with one 60-day extension if she is told why in writing"],
    answer: 2,
    fixed: true,
    ex: "HIPAA's right of access requires a covered entity to act on a request within 30 days of receiving it, with one extension of no more than 30 more days, given only if the patient gets a written statement of the reason and the expected date within the first 30 days. HHS finalized a rule in November 2026 that cuts the first period to 15 days and keeps the 30-day extension; compliance is required from July 19, 2027. The tempting wrong answer is 15 days with a 15-day extension, which was HHS's 2021 proposal and never took effect.",
    why: ["This was HHS's 2021 proposal, which was not adopted in that form; the 2026 final rule's 15 days keeps a 30-day extension and is not required until July 19, 2027.","Misses the extension: the rule allows one extension of up to 30 more days with a written reason and date.","Correct. HIPAA allows 30 days, and one extension of no more than 30 more days if she gets the reason and expected date in writing.","Doubles both periods; the federal ceiling is 30 days plus a single 30-day extension."],
    cue: "HIPAA access in 2026: 30 + 30, one extension, in writing. From July 19, 2027: 15 + 30.",
    refs: ["HPA-12"],
    cc: "CC47",
    fk: "FK9",
    cog: 1,
    diff: 2,
    concept: "access-request-deadline",
    sec: "prof-privacy" },

  { ...BASE,
    id: "b-prof-0121",
    case: "c-prof-0005",
    phase: "prof",
    checked: R1x1,
    stem: "At her new dentist's office, the provisional crown on tooth 3 has an open margin, and she asks whether the first dentist \"botched\" her care. Under the ADA Code, which response is most appropriate?",
    choices: ["Tell her the work was substandard and that she has grounds for a malpractice claim","Describe her current condition truthfully and ask the first dentist about the circumstances","Report the first dentist to the reviewing agency for faulty treatment and tell her it is filed","Decline to discuss her current condition at all so as not to criticize another dentist"],
    answer: 1,
    ex: "The ADA Code asks that comments on a patient's oral health status be truthful, informed and justifiable, which, if possible, means consulting the previous dentist about the circumstances, and without disparaging the earlier work. One open margin on a provisional crown is not gross or continual faulty treatment, so the tempting report to the reviewing agency does not apply. Saying nothing fails too, because she must still be told her present status.",
    why: ["An uninformed judgment that implies mistreatment; the Code calls for comments that are truthful, informed and justifiable, without disparaging prior services.","Correct. The Code asks for a truthful, informed, justifiable account of her present status, which if possible involves consulting the previous dentist.","The Code's report is for gross or continual faulty treatment; a single open margin on a provisional crown is not that.","Withholding her status fails the Code: patients are to be informed of their present oral health, just without disparaging comment."],
    cue: "Tell the truth about now, check with the first dentist, don't disparage. Report only gross or continual faulty work.",
    refs: ["ETH-25","ETH-24"],
    cc: "CC42",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "prior-treatment-comments",
    sec: "prof-referral" },

  { ...BASE,
    id: "b-prof-0122",
    case: "c-prof-0005",
    phase: "prof",
    checked: R1x1,
    stem: "Two months later, a letter from her attorney arrives, and the office manager suggests adding a note about the fee discussion dated before the letter. What should the practice do with her chart?",
    choices: ["Add the fee note dated before the letter, since the conversation really took place","Line through and initial any entries the attorney might question, then date them","Replace the handwritten visit notes with a typed, more complete version of them","Secure the chart as it stands and make no change to any of its entries"],
    answer: 3,
    ex: "Once a notice letter arrives, the chart is secured without any change, because the whole record is discoverable and any alteration damages the defense. The tempting wrong answer is the line-through correction, but that method is for fixing errors in ordinary charting; once a claim or notice letter arrives, the chart is secured and never altered.",
    why: ["Backdating a new note alters the record after a claim; any change to the chart damages the defense.","The single-line method is for routine corrections; once a notice letter arrives, the chart is secured and never altered.","Rewriting the notes alters the record, and the whole record is discoverable; the chart is secured unchanged.","Correct. After a notice letter, the chart is secured and left unaltered, since any alteration can harm the defense."],
    cue: "Attorney's letter: lock the chart, touch nothing.",
    refs: ["RM-9"],
    cc: "CC44",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "secure-chart-after-claim",
    sec: "prof-risk" },

  { ...BASE,
    id: "b-prof-0123",
    phase: "prof",
    checked: R1x1,
    stem: "A patient declines the implant her dentist recommends for a missing molar and chooses a removable partial denture, an accepted option, and the dentist makes the partial as she asked. Which principle of the ADA Code does the dentist's decision chiefly apply?",
    choices: ["Beneficence","Justice","Patient autonomy","Veracity"],
    answer: 2,
    ex: "Autonomy is the duty to respect the patient's right to self-determination, treating her according to her wishes within the bounds of accepted treatment, which is what the dentist did. The tempting wrong answer is beneficence, but promoting her welfare as the dentist judges it would have pointed toward the recommended implant; following her own accepted choice is autonomy.",
    why: ["Beneficence is the duty to promote the patient's welfare; here the dentist set aside a personal recommendation to honor the patient's own choice, which is autonomy.","Justice is treating people fairly and without prejudice; nothing here turns on fair or unequal treatment.","Correct. Autonomy is respecting the patient's self-determination and treating her as she wishes within the bounds of accepted treatment.","Veracity is communicating truthfully; the decision described is about honoring her choice, not about what was said."],
    cue: "Patient picks among accepted options, dentist follows: autonomy.",
    refs: ["ETH-3","ETH-5","ETH-6","ETH-7"],
    cc: "CC45",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "ethics-principles-and-code",
    sec: "prof-ethics" },

  { ...BASE,
    id: "b-prof-0124",
    phase: "prof",
    checked: R1x1,
    stem: "A dental society checks a member's website ad against the advertising section of the ADA Code of Professional Conduct. Under which Principle of Ethics does that section sit?",
    choices: ["Justice","Beneficence","Patient autonomy","Veracity"],
    answer: 3,
    ex: "Each section of the Code sits under the Principle that predominately applies to it, and the advertising section is part of Section 5, under veracity, the duty to communicate truthfully and without deception. The tempting wrong answer is justice, since advertising touches how the public is treated, but justice holds patient selection, emergency service, criticism, testimony and fees split or rebated, not advertising.",
    why: ["Justice covers patient selection, emergency service, justifiable criticism, expert testimony and rebates; advertising is listed under veracity instead.","Beneficence covers community service, governance, research, patents, abuse reporting and workplace demeanor, not advertising.","Autonomy covers patient involvement and confidentiality of records, not what a practice tells the public.","Correct. Advertising (5.F) is in Section 5, under veracity: communicating truthfully and without deception."],
    cue: "Anything the practice says to the public (fees, ads, names, specialty claims) sits under veracity.",
    refs: ["ETH-1","ETH-3","ETH-5","ETH-6","ETH-7"],
    cc: "CC45",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "ethics-principles-and-code",
    sec: "prof-ethics" },

  { ...BASE,
    id: "b-prof-0125",
    phase: "prof",
    checked: R1x1,
    stem: "A dentist who belongs to the ADA is found to have violated its Code of Professional Conduct. Which sanction can the ADA itself impose?",
    choices: ["Expelling the dentist from the Association","Revoking the dentist's state dental license","Imposing a civil fine on the dentist","Ordering the dentist to pay the patient damages"],
    answer: 0,
    ex: "The Code of Professional Conduct binds ADA members as a condition of membership, and a member found guilty of unethical conduct may be censured, suspended or expelled from the Association. The tempting wrong answer is revoking the license, but licensure is a separate system run by the state dental board under state law; the ADA can act only on membership.",
    why: ["Correct. The ADA's discipline is censure, suspension or expulsion from membership in the Association.","Licensure belongs to the state dental board under state law, a separate system; the ADA can act only on membership.","The Code is a professional code, not a law; its sanctions are about membership, not fines.","Damages come from the legal system, not from a professional association's discipline, which acts only on membership."],
    cue: "ADA Code: aspirational Principles, binding Code (members only), Advisory Opinions; ADA acts on membership, the board on the license.",
    refs: ["ETH-1","ETH-2"],
    cc: "CC45",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "ethics-principles-and-code",
    sec: "prof-ethics" },

  { ...BASE,
    id: "b-prof-0126",
    phase: "prof",
    fmt: "except",
    checked: R2,
    stem: "The ADA Code lets dentists use reasonable discretion in selecting patients but names grounds on which they may not refuse or deny service. Each of the following is one of those named grounds EXCEPT one. Which is the EXCEPTION?",
    choices: ["The patient's disability","The patient's national origin","The patient's age","The patient's gender identity"],
    answer: 2,
    ex: "Code section 4.A, under justice, bars refusing patients or denying service because of race, creed, color, gender, sexual orientation, gender identity, national origin or disability; age is not named in that list. The Code binds only American Dental Association members and is not a law, so other laws can still apply to age; the item asks only what 4.A names. The tempting wrong answer is gender identity, but the current Code names it alongside gender and sexual orientation.",
    why: ["Disability is a named ground in Code 4.A.","National origin is a named ground in Code 4.A.","Correct. Age is not named in Code 4.A's list; whether other laws reach age is a separate question.","Gender identity is named in Code 4.A, alongside gender and sexual orientation."],
    cue: "4.A list: race, creed, color, gender, sexual orientation, gender identity, national origin, disability. Age is not named in it.",
    refs: ["ETH-21"],
    cc: "CC45",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "patient-selection-discrimination",
    sec: "prof-ethics" },

  { ...BASE,
    id: "b-prof-0127",
    phase: "prof",
    checked: R1x1,
    stem: "A dentist relieves the toothache of another dentist's patient in an emergency visit. Under the ADA Code, what should the treating dentist do once the emergency treatment is complete?",
    choices: ["Take over the patient's comprehensive dental care","Return the patient to the regular dentist for care","Refer the patient to a specialist for follow-up care","Keep the patient in the practice for a year of recalls"],
    answer: 1,
    ex: "Code 4.B says a dentist who treats another dentist's patient in an emergency must, on completing that treatment, return the patient to the regular dentist unless the patient expressly prefers otherwise. The tempting wrong answer is taking over comprehensive care, but emergency treatment does not make the patient the treating dentist's own; only the patient's express preference would change that.",
    why: ["The emergency visit does not transfer the patient; the Code requires returning the patient unless the patient expressly prefers otherwise.","Correct. On completing emergency treatment, the dentist returns the patient to the regular dentist unless the patient expressly prefers otherwise.","Nothing in the scenario calls for a specialist; the Code's duty after emergency care is to return the patient to the regular dentist.","Keeping the patient on recall takes the patient from the regular dentist, which the Code's return rule does not allow without the patient's express preference."],
    cue: "Emergency for someone else's patient: treat, then send them home to their own dentist.",
    refs: ["ETH-23"],
    cc: "CC45",
    fk: "FK9",
    cog: 1,
    diff: 1,
    concept: "emergency-care-arrangements",
    sec: "prof-ethics" },

  { ...BASE,
    id: "b-prof-0128",
    phase: "prof",
    checked: R1x1,
    stem: "A general dentist is relocating to another state halfway through a patient's fixed partial denture treatment. Under the ADA Code, what must the dentist do before ending that treatment?",
    choices: ["Finish every planned procedure before moving, whatever the delay","Obtain the patient's signed release from the treatment plan","Refund the full fee paid so far and close the patient's chart","Give adequate notice and a chance to find another dentist"],
    answer: 3,
    ex: "Code 2.F says a dentist who has undertaken a course of treatment should not discontinue it without adequate notice and the opportunity to obtain another dentist's services, taking care that the patient's oral health is not jeopardized. The tempting wrong answer is finishing every procedure first, but the Code allows treatment to end; what it requires is the notice, the chance to find another dentist and protection of oral health in between.",
    why: ["The Code does not require completing the plan before leaving; it requires adequate notice, a chance to find another dentist and protecting oral health.","A signed release is not what Code 2.F asks for; the patient needs adequate notice and the opportunity to obtain another dentist.","A refund does not meet the duty; the Code requires notice, time to find another dentist and care that oral health is not jeopardized.","Correct. Code 2.F: adequate notice, the opportunity to obtain another dentist, and no jeopardy to the patient's oral health in the process."],
    cue: "Leaving mid-treatment: notice, a chance to find someone else, and no harm in between. The Code sets no number of days.",
    refs: ["ETH-17"],
    cc: "CC45",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "abandonment-notice",
    sec: "prof-ethics" },

  { ...BASE,
    id: "b-prof-0129",
    phase: "prof",
    checked: R1x1,
    stem: "A patient with no dentist of record self-refers to an oral surgeon for removal of tooth 17. Under the ADA Code, what is the surgeon's duty once that care is complete?",
    choices: ["Tell the patient when further dental care is needed","Take on the patient's routine general dental care","Close the record, since no dentist made the referral","Choose a general dentist and send the records there"],
    answer: 0,
    ex: "Code 2.B has specialists return patients to the referring dentist, or, if none, the dentist of record; when there is neither, the specialist must inform the patient when there is a need for further dental care. The tempting wrong answer is closing the record because no one referred the patient, but the absence of a referring dentist is exactly when the duty to inform applies.",
    why: ["Correct. With no referring dentist or dentist of record, the specialist must inform the patient when further dental care is needed.","Taking over general care is not the Code's duty; with no dentist to return the patient to, the duty is to tell the patient when more care is needed.","Having no referring dentist does not end the duty; the specialist must still tell the patient when further care is needed.","The Code does not have the specialist assign a dentist; it requires informing the patient of the need for further care."],
    cue: "Specialist done: back to the referrer, else the dentist of record, else tell the patient more care is needed.",
    refs: ["ETH-11"],
    cc: "CC42",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "referral-and-return",
    sec: "prof-referral" },

  { ...BASE,
    id: "b-prof-0130",
    phase: "prof",
    checked: R1x1,
    stem: "On several mornings, a dentist notices that an associate in the same office smells of alcohol, slurs his words and fumbles instruments while treating patients; the associate denies a problem. Under the ADA Code, which response meets the observing dentist's obligation?",
    choices: ["Urge him privately to seek treatment and take no other step","Tell his scheduled patients about the drinking","Report it to a dental society's assistance committee","Wait for a patient complaint before taking any step"],
    answer: 2,
    ex: "The observing dentist has first-hand knowledge that a colleague is practicing while impaired, and Code 2.D gives a dentist with such knowledge an ethical responsibility to report it to the professional assistance committee of a dental society. The tempting wrong answer is urging treatment and stopping there: every dentist should urge an impaired colleague to seek treatment, but first-hand evidence of practicing while impaired also calls for the report.",
    why: ["Urging treatment is an obligation, but with first-hand knowledge of practicing while impaired the Code also calls for a report to the professional assistance committee.","The Code directs the report to a dental society's professional assistance committee, not to the colleague's patients.","Correct. First-hand knowledge of a colleague practicing while impaired carries an ethical responsibility to report it to a dental society's professional assistance committee.","Practicing while impaired is unethical in itself; the responsibility to report rests on first-hand evidence, not on a patient being harmed or complaining."],
    cue: "Saw it yourself: urge treatment AND report to the dental society's well-being (professional assistance) committee.",
    refs: ["ETH-14"],
    cc: "CC42",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "impaired-colleague",
    sec: "prof-referral" },

  { ...BASE,
    id: "b-prof-0131",
    phase: "prof",
    checked: R1x1,
    stem: "Over a year, a dentist sees many new patients from one nearby practice with grossly open crown margins and recurrent caries under them, a pattern well beyond a difference of opinion. Under the ADA Code, what should the dentist do about that pattern?",
    choices: ["Tell each patient that the other dentist was negligent","Report it to the reviewing agency the dental society designates","Say nothing, since the Code bars any criticism of another dentist","Alert local news media so that the public is warned"],
    answer: 1,
    ex: "Code 4.C requires reporting gross or continual faulty treatment by other dentists to the appropriate reviewing agency, as determined by the local or state dental society, while patients are told their present oral health status without disparaging prior services. The tempting wrong answer is saying nothing, but the Code bars unjustified disparagement, not justified reporting of gross or continual faulty treatment.",
    why: ["Patients are told their present oral health status without disparaging comment about prior services; calling the other dentist negligent is not the Code's route.","Correct. Gross or continual faulty treatment is reported to the reviewing agency that the local or state dental society designates.","The Code does not bar all criticism; it requires reporting gross or continual faulty treatment to the reviewing agency.","The report goes to the reviewing agency named by the dental society, not to the press."],
    cue: "Gross or continual faulty work: reviewing agency (via the dental society). To the patient: the truth about today, no disparaging.",
    refs: ["ETH-24","ETH-25"],
    cc: "CC42",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "prior-treatment-comments",
    sec: "prof-referral" },

  { ...BASE,
    id: "b-prof-0132",
    phase: "prof",
    checked: R2,
    stem: "Under AAPD guidance, what actually constitutes informed consent?",
    choices: ["A consent form signed by the patient or by a parent","A discussion giving the patient or parent what they need to decide","A written handout listing every risk of the procedure, however rare","The dentist's choice of the best treatment, made on the patient's behalf"],
    answer: 1,
    ex: "AAPD treats informed consent as a process: a discussion that gives the patient or parent the information needed for a voluntary, educated decision, with any form only documenting it. The tempting wrong answer is the signed form, but AAPD says a signature on the form does not necessarily constitute informed consent. Whether written consent is required at all is set by each state, not by federal law.",
    why: ["A signature is mistaken for the consent itself; AAPD says a signature on the form does not necessarily constitute informed consent.","Correct. AAPD says the oral discussion, not the completion of a form, is the essential element of informed consent.","A handout is a document, not the discussion; AAPD says informed consent is not a document but a process that educates the patient.","Consent is the patient's or parent's own voluntary decision to accept or refuse care, so the dentist cannot make it for them."],
    cue: "Consent is a conversation; the form is only its receipt.",
    refs: ["ICR-1","ICR-5"],
    cc: "CC13",
    fk: "FK9",
    cog: 1,
    diff: 1,
    concept: "consent-is-a-process",
    sec: "prof-consent" },

  { ...BASE,
    id: "b-prof-0133",
    phase: "prof",
    checked: R1x1,
    stem: "A patient consents to extraction of tooth 19 only. While she is anesthetized, the dentist also removes tooth 17, which was not discussed; both extractions are uneventful. Which legal theory best fits her claim over tooth 17?",
    choices: ["Negligence, for failing to disclose a risk","Negligence, for substandard surgical technique","Battery, for treatment beyond the consent given","No claim, since tooth 17 also needed removal"],
    answer: 2,
    ex: "Treatment that exceeds the scope of the consent given is unauthorized, an unconsented touching, which the law treats as battery. The tempting wrong answer is negligence for nondisclosure, but that theory applies when the patient consented to the procedure done and was not told what she needed to choose; here she never consented to removing tooth 17 at all. Battery needs no proof that the care was substandard, and a clinical need for the extra extraction does not authorize it.",
    why: ["Confuses the two theories; nondisclosure negligence applies to a procedure the patient agreed to, and she never agreed to removing tooth 17.","Looks for a breach of technique; battery needs no proof that the care was substandard, and the extraction was uneventful.","Correct. A procedure that exceeds the scope of the patient's consent is unauthorized, which is battery.","Treats clinical need as permission; a procedure beyond the scope of consent is unauthorized even if it was indicated."],
    cue: "Beyond the consent = battery; agreed but not told = negligence.",
    refs: ["ICR-8","RM-8"],
    cc: "CC13",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "battery-vs-negligence",
    sec: "prof-consent" },

  { ...BASE,
    id: "b-prof-0134",
    phase: "prof",
    checked: R1x1,
    stem: "A patient signs a consent form for extraction of tooth 32, and the dentist removes only that tooth. The dentist never mentioned the risk of lasting lip numbness, which then occurs. Which legal theory best fits her claim?",
    choices: ["Negligence, for failing to disclose a material risk","Battery, because she was never told about the risk","No claim, because she signed a consent form","No claim, because only the agreed tooth was removed"],
    answer: 0,
    ex: "She consented to the extraction that was done, so this is not an unconsented touching; the wrong is that the dentist did not give her the information she needed to choose, which is a breach of duty that can amount to negligence (lack of informed consent). The tempting wrong answer is battery, but battery is treatment without consent or beyond its scope. A signature does not by itself constitute informed consent, so the form does not end the claim.",
    why: ["Correct. Obtaining consent without disclosing the information the patient needed to choose is a breach of duty that can amount to negligence.","Mixes up the theories; battery is treatment without consent or beyond its scope, and she consented to this extraction.","Treats the signature as the consent; a signature on a form does not by itself constitute informed consent.","Looks only at scope; staying within the consent rules out battery, but consent without the needed disclosure can still be negligence."],
    cue: "Right tooth, risk not told: negligence, not battery.",
    refs: ["ICR-8","RM-8","ICR-5"],
    cc: "CC13",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "battery-vs-negligence",
    sec: "prof-consent" },

  { ...BASE,
    id: "b-prof-0135",
    phase: "tx",
    checked: R1x1,
    pbox: {"patient":"Male, 6 years old","cc":"Mother reports: \"His bottom back tooth hurts when he eats\" (2 weeks)","hx":["No medical conditions or medications","Two restorations at age 5","No known drug allergies"],"findings":["Deep caries on tooth K; mother consented to a pulpotomy and crown","After caries removal under local anesthesia, tooth K is nonrestorable","Mother is in the waiting room"]},
    stem: "Under AAPD's informed consent guidance, what should the dentist do next about tooth K?",
    choices: ["Extract it now and explain the change to the mother afterward","Extract it now, since the visit's consent covers a change in plan","Update the mother's consent before any extraction is done","Get new written consent, which AAPD says every state requires"],
    answer: 2,
    ex: "Consent covers only the treatment discussed, so when a tooth planned for pulp therapy proves nonrestorable and must be extracted, AAPD says the consent is updated to reflect the change before the new treatment. The tempting wrong answer is to extract and explain afterward, but that performs treatment the mother never agreed to. AAPD notes that the update may be oral or written depending on state law, so no single written form is required everywhere.",
    why: ["Explains after the fact; consent must be updated before the new treatment, not reported once it is done.","Stretches the original consent; consent covers only the treatment discussed, here a pulpotomy and crown.","Correct. AAPD says consent is updated to reflect the change in treatment before the extraction.","Overstates the rule; AAPD says the update may be oral or written depending on state law."],
    cue: "Plan changes in the chair, consent changes first.",
    refs: ["ICR-9"],
    cc: "CC13",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "consent-scope-change",
    sec: "prof-consent" },

  { ...BASE,
    id: "b-prof-0136",
    phase: "tx",
    fmt: "except",
    checked: R2,
    stem: "Under AMA Opinion 2.1.1, each of the following situations allows treatment to begin without prior informed consent EXCEPT one. Which is the EXCEPTION?",
    choices: ["Urgent care is needed; the patient fainted and is unresponsive; no surrogate is available","Urgent care is needed; the patient is tearful but understands the choices; no surrogate is available","Urgent care is needed; the patient is too sedated to follow the discussion; no surrogate is available","Urgent care is needed; the patient is confused after a fall and cannot weigh choices; no surrogate is available"],
    answer: 1,
    ex: "The AMA's emergency exception needs all three conditions at once: an urgent decision, a patient unable to take part in deciding, and no available surrogate. A tearful patient who still understands the choices can take part in deciding, so that patient's own consent is needed however urgent the care. The tempting wrong pick is the sedated patient, but a patient too sedated to follow the discussion cannot take part in deciding, just like an unresponsive or confused one.",
    why: ["Meets all three conditions: urgent, patient unable to take part, no surrogate available.","Correct. Distress is not inability; a patient who understands the choices can take part in deciding and must still consent.","Meets all three conditions; a patient too sedated to follow the discussion cannot take part in deciding.","Meets all three conditions; confusion that leaves the patient unable to weigh choices satisfies the condition as unresponsiveness does."],
    cue: "Emergency exception = urgent + patient can't decide + no surrogate. All three, or ask.",
    refs: ["ICR-12"],
    cc: "CC13",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "emergency-exception",
    sec: "prof-consent" },

  { ...BASE,
    id: "b-prof-0137",
    phase: "plan",
    checked: R1x1,
    pbox: {"patient":"Female, 81 years old","cc":"Daughter reports: \"Her lower partial hasn't fit for months\" (4 months)","hx":["Advanced Alzheimer disease; hypertension","Donepezil (Aricept®) 10 mg daily; amlodipine 5 mg daily","Lower partial denture","Advance directive names her daughter health care agent and asks to keep her own teeth as long as possible"],"findings":["BP 134/80 mm Hg; oriented to person only","Teeth 21-28 present, restorable"]},
    stem: "Her daughter wants all remaining teeth extracted for complete dentures. Under the AMA Code, what standard should guide the daughter?",
    choices: ["What she judges is in her mother's best interest","What the dentist judges the best clinical outcome","What she would choose for herself in that place","What her mother would have chosen, by her wishes"],
    answer: 3,
    ex: "The daughter is the surrogate her mother designated, and the AMA asks a surrogate to decide first by substituted judgment: what the patient would have chosen, based on preferences she expressed, such as in an advance directive. The tempting wrong answer is best interest, but the AMA reserves that standard for when the patient's preferences and values are not known and cannot reasonably be inferred; here the directive states them. The decision belongs to the surrogate, guided by the patient's wishes, not by the dentist's or the daughter's own preferences.",
    why: ["Skips the first step; the AMA uses best interest only when the patient's preferences are unknown and cannot reasonably be inferred.","Moves the decision to the clinician; when a patient lacks capacity, the AMA gives the decision to her surrogate.","Substitutes the surrogate's own values; substituted judgment rests on the patient's preferences and values.","Correct. The AMA asks a surrogate to use substituted judgment first, based on the patient's known preferences such as an advance directive."],
    cue: "Surrogate asks 'what would she want?' before 'what is best for her?'",
    refs: ["ICR-15","ICR-16"],
    cc: "CC13",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "surrogate-substituted-judgment",
    sec: "prof-capacity" },

  { ...BASE,
    id: "b-prof-0138",
    phase: "prof",
    checked: R1x2,
    stem: "A 17-year-old patient presents a court order of emancipation and asks to have tooth 1 extracted. Under AAPD's informed consent guidance, who may consent to the extraction?",
    choices: ["The patient herself","Either parent","Both parents together","A court-appointed guardian"],
    answer: 0,
    ex: "Minors generally cannot give informed consent, so a parent or legal guardian does; but AAPD notes that emancipated minors need no parental permission and take responsibility for their own care. The tempting wrong answer is either parent, which is the general rule for an unemancipated minor and does not apply once a minor is emancipated. Which minors count as emancipated, and any age of consent, vary from state to state.",
    why: ["Correct. AAPD notes that emancipated minors do not require parental permission and assume responsibility for their own health care.","Applies the general rule for minors; an emancipated minor does not require parental permission.","Adds a requirement that does not exist even for unemancipated minors, where either parent alone may generally consent.","Treats her as an unemancipated minor; a guardian acts for a minor who cannot consent, and an emancipated minor can."],
    cue: "Emancipated = consents for herself; the rules on who qualifies are state law.",
    refs: ["ICR-20","ICR-17"],
    cc: "CC13",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "emancipated-minor",
    sec: "prof-capacity" },

  { ...BASE,
    id: "b-prof-0139",
    phase: "prof",
    fmt: "except",
    checked: R1x2,
    stem: "A dentist plans behavior guidance for an anxious 4-year-old. Under AAPD's behavior guidance best practices, each of the following requires informed consent from a parent EXCEPT one. Which is the EXCEPTION?",
    choices: ["Nitrous oxide/oxygen inhalation","Protective stabilization with a restrictive device","Sedation","Tell-show-do"],
    answer: 3,
    ex: "AAPD says communicative behavior guidance, such as tell-show-do, needs no specific consent because it is a basic element of communication, while every other technique requires informed consent from the parent. The tempting wrong pick is nitrous oxide/oxygen, which feels routine, but AAPD names it among the techniques that require consent. Protective stabilization and sedation are advanced techniques, and consent for each is obtained and documented before use.",
    why: ["Requires consent; AAPD lists nitrous oxide/oxygen among the techniques beyond communicative guidance that need informed consent.","Requires consent; AAPD says protective stabilization, with or without a restrictive device, requires informed consent from a parent, documented before use.","Requires consent; AAPD lists sedation as an advanced technique, with parental consent obtained and documented before it is used.","Correct. Tell-show-do is communicative guidance, which AAPD says requires no specific consent."],
    cue: "Talking needs no consent; gas, holding and drugs do.",
    refs: ["ICR-21","ICR-22","BEH-17"],
    cc: "CC13",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "behavior-guidance-consent",
    sec: "prof-capacity" },

  { ...BASE,
    id: "b-prof-0140",
    phase: "prof",
    checked: R1x1,
    stem: "A dentist notices she wrote the wrong tooth number in a paper progress note last week; no complaint or legal claim has been made. Under AAPD recordkeeping guidance, how should she correct it?",
    choices: ["Paint over the wrong number with correction fluid and write the right one on top","Recopy the page with the right number and shred the page that held the error","Draw a single line through the wrong number and add the correction, initials and date","Black out the wrong number fully and write the right one beside it with initials"],
    answer: 2,
    ex: "AAPD's method for correcting a paper record is a single line drawn through the error, with the person's initials or signature and the date placed with the change, so the correction is clearly identified. The tempting wrong answer is blacking out the error and initialing the new entry: it has no date and hides the error instead of using the single-line method. Recopying the page and shredding the original destroys part of the record itself, which can look like tampering if a claim ever follows.",
    why: ["Covering the entry with correction fluid is not the single-line method AAPD gives for identifying a correction in a paper record.","Replacing the page alters the record rather than identifying the correction; a changed chart damages the defense if a claim follows.","Correct. AAPD: draw a single line through the error and place initials or signature and the date with the change.","Initials alone leave out the date, and blacking out the entry is not the single-line method AAPD describes."],
    cue: "Paper: one line, initials, date. Electronic: a separate correcting entry. After a complaint or claim: no changes.",
    refs: ["REC-3","RM-9"],
    cc: "CC46",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "record-correction",
    sec: "prof-records" },

  { ...BASE,
    id: "b-prof-0141",
    phase: "prof",
    checked: R1x1,
    stem: "Under AAPD recordkeeping guidance, which of the following is a required component of a patient's dental record?",
    choices: ["The treating dentist's continuing education transcript","A written interpretation of each radiograph taken","The office's daily appointment schedule for that visit","The practice's full fee schedule for all procedures"],
    answer: 1,
    ex: "AAPD lists the record's core components: medical and dental history, clinical assessment, radiographs or other images with their interpretation, diagnosis, treatment recommendations, consent, progress notes and acknowledgment of the Notice of Privacy Practices. The interpretation belongs in the record because the record is a legal document that shows authorized parties the assessment and care provided. The tempting wrong answer is the fee schedule, a practice-wide document that is not among the components of an individual patient's record.",
    why: ["The dentist's continuing education is a licensing matter, not one of AAPD's listed components of a patient's record.","Correct. AAPD lists radiographs or other images together with their interpretation among the record's required components.","The office schedule is a practice document; the record holds progress notes of the care given, not the day's appointment list.","A practice-wide fee schedule is not among AAPD's components, which describe one patient's history, findings, plan, consent and care."],
    cue: "The record tells one patient's story: histories, exam, images read, diagnosis, plan, consent, progress notes, Notice acknowledgment.",
    refs: ["REC-1","REC-2"],
    cc: "CC46",
    fk: "FK9",
    cog: 1,
    diff: 1,
    concept: "record-components",
    sec: "prof-records" },

  { ...BASE,
    id: "b-prof-0142",
    phase: "prof",
    checked: R2,
    stem: "An office manager plans to shred the charts of child patients not seen in 6 years, citing HIPAA's 6-year retention rule. What is the best response?",
    choices: ["Hold off: follow the jurisdiction's retention rule for child records","Proceed: HIPAA's 6-year rule sets the retention period for charts","Proceed: charts inactive for over 5 years can be securely shredded","Hold off: keep each chart until the child turns 18, then shred it"],
    answer: 0,
    ex: "HIPAA's 6-year rule (45 CFR 164.530(j)(2)) covers the documentation the Privacy Rule requires, such as policies and notices of privacy practices. AAPD says retention of child patients' records varies greatly by jurisdiction, so the dentist must know the local requirement, keep the records secured for that time, and then destroy them securely. The tempting wrong answer is proceeding on HIPAA's 6 years, which stretches that documentation rule to the clinical chart.",
    why: ["Correct. AAPD says retention of child patients' records varies greatly by jurisdiction, and the dentist must know and follow the local requirement.","HIPAA's 6 years covers the documentation its rule requires, such as policies and notices; AAPD ties child-record retention to the jurisdiction.","No single number of years applies everywhere; AAPD says retention of child patients' records varies greatly by jurisdiction.","Age 18 is not a universal end point; AAPD says retention of child patients' records varies greatly by jurisdiction."],
    cue: "HIPAA's 6 years = HIPAA paperwork. Chart retention = the jurisdiction's rule, then secure destruction.",
    refs: ["REC-4","HPA-20"],
    cc: "CC46",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "record-retention",
    sec: "prof-records" },

  { ...BASE,
    id: "b-prof-0143",
    phase: "prof",
    fmt: "except",
    checked: R1x1,
    stem: "Under HIPAA, each of the following outside parties is a business associate of a dental practice EXCEPT one. Which is the EXCEPTION?",
    choices: ["A billing company that submits the practice's insurance claims","An IT vendor that maintains the server holding patient charts","A data-analysis firm that reviews patient records for the practice","An oral surgeon who receives a patient's radiographs on referral"],
    answer: 3,
    ex: "A business associate is a person or company outside the workforce that creates, receives, maintains or transmits PHI on the practice's behalf, such as a claims processor, IT vendor or data-analysis firm, and it needs a business associate contract first. An oral surgeon who receives radiographs on referral uses them for the surgeon's own treatment of the patient, a disclosure HIPAA permits without authorization. The tempting wrong answer is the IT vendor, which never treats patients but still maintains PHI for the practice, so it is a business associate.",
    why: ["A business associate: an outside claims processor handles PHI on the practice's behalf and needs a business associate contract.","A business associate: an outside vendor that maintains PHI for the practice is one, even though it never sees a patient.","A business associate: data analysis of PHI on the practice's behalf by an outside firm fits the definition.","Correct. A provider receiving PHI for its own treatment of the patient is not a business associate; the disclosure is for treatment."],
    cue: "Works FOR the practice with PHI = business associate. Treats the patient on referral = another provider.",
    refs: ["HPA-2","HPA-4"],
    cc: "CC47",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "business-associate",
    sec: "prof-privacy" },

  { ...BASE,
    id: "b-prof-0144",
    phase: "prof",
    checked: R1x1,
    stem: "A general dentist refers an adult patient to an endodontist and plans to send the radiographs and chart notes. Under HIPAA, what must the dentist have before sending them?",
    choices: ["A signed authorization from the patient naming the endodontist","No signed form; HIPAA permits this disclosure for treatment","A business associate agreement signed by the endodontist","A signed patient consent covering treatment, payment and operations"],
    answer: 1,
    ex: "HIPAA lets a covered entity disclose PHI to another provider for that provider's treatment without the patient's written authorization, and minimum necessary does not limit a disclosure to a provider for treatment. The tempting wrong answer is a signed authorization, which many offices collect, but HIPAA does not require one for a referral. A consent for treatment, payment and operations is optional under HIPAA, and a treating provider on referral is not a business associate.",
    why: ["HIPAA permits disclosure to another provider for that provider's treatment without the patient's written authorization.","Correct. Disclosure to a provider for treatment needs no authorization, and minimum necessary does not apply to it.","A business associate handles PHI on the practice's behalf; an endodontist treating the patient is another provider, not one.","HIPAA makes consent for treatment, payment and operations optional, so it is not a precondition for the referral."],
    cue: "Referral = treatment: no authorization, no BAA, no minimum-necessary cap.",
    refs: ["HPA-4","HPA-7","HPA-2"],
    cc: "CC47",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "tpo-minimum-necessary",
    sec: "prof-privacy" },

  { ...BASE,
    id: "b-prof-0145",
    phase: "prof",
    checked: R1x1,
    stem: "To which of the following does HIPAA's minimum necessary standard apply?",
    choices: ["Sending a patient's full chart to an oral surgeon who will treat the patient","Giving a patient a copy of the patient's own record on request","Front-desk staff pulling account details to prepare an insurance claim","Releasing records to a lawyer under the patient's signed authorization"],
    answer: 2,
    ex: "The minimum necessary standard requires reasonable efforts to limit PHI used or disclosed to what the purpose needs, which governs staff using PHI for billing and payment. It does not apply to disclosures to a provider for treatment, to the patient, or under the patient's authorization. The tempting wrong answer is sending the full chart to the oral surgeon, which feels like oversharing, but disclosures for treatment are exempt from minimum necessary and need no authorization.",
    why: ["Disclosures to a health care provider for treatment are exempt from minimum necessary, so the full chart may go.","Disclosures to the patient are exempt from the minimum necessary standard.","Correct. Payment uses such as preparing a claim must be limited to the PHI the task needs.","Disclosures made under the patient's authorization are exempt from the minimum necessary standard."],
    cue: "Minimum necessary: billing and operations, yes. Sharing with a treating provider, the patient, or under authorization: exempt.",
    refs: ["HPA-7","HPA-4"],
    cc: "CC47",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "tpo-minimum-necessary",
    sec: "prof-privacy" },

  { ...BASE,
    id: "b-prof-0146",
    phase: "prof",
    checked: R1x1,
    stem: "A 70-year-old man with full decision-making capacity has two teeth extracted. His wife, who will drive him home and help with his care, comes into the operatory, and he asks that she hear the home-care instructions. Under HIPAA, what should the dentist do?",
    choices: ["Ask the wife to step out until he signs a written HIPAA authorization","Hand the wife his full chart, including unrelated history, to take home","Give the instructions to him alone, since HIPAA bars telling a spouse","Go over the home-care instructions with both of them in the operatory"],
    answer: 3,
    ex: "HIPAA lets a provider share with a family member the PHI directly relevant to that person's involvement in the patient's care, and when a patient with capacity is present, his agreement is enough; no written authorization is needed. The home-care instructions are directly relevant to the wife's role. The tempting wrong answer is waiting for a signed authorization, which HIPAA does not require here; handing over the whole chart fails because only directly relevant information may be shared.",
    why: ["No written authorization is needed to share care-related information with a family member when the patient agrees.","Only the PHI directly relevant to her involvement in his care may be shared, not unrelated history.","HIPAA permits sharing with a family member involved in care when the patient agrees; it does not bar it.","Correct. A present patient with capacity agreed, and the instructions are directly relevant to her role in his care."],
    cue: "Patient present and able: agree, don't object, or inferred OK. Share only what's relevant. No form.",
    refs: ["HPA-9"],
    cc: "CC47",
    fk: "FK9",
    cog: 3,
    diff: 1,
    concept: "family-involvement",
    sec: "prof-privacy" },

  { ...BASE,
    id: "b-prof-0147",
    phase: "prof",
    checked: R1x2,
    stem: "A front-desk employee mistakenly emails one patient's unencrypted treatment plan to a different patient. Under HIPAA's Breach Notification Rule, how should the practice classify the incident?",
    choices: ["A breach unless a risk assessment shows a low probability of compromise","Not a breach, since the employee who sent it acted in good faith","Not a breach, since only one patient's information was involved","A breach only if the wrong recipient confirms having opened the email"],
    answer: 0,
    ex: "An impermissible disclosure of PHI is presumed to be a breach unless the practice shows a low probability of compromise through a risk assessment of at least four factors: the nature and extent of the PHI, who received it, whether it was actually acquired or viewed, and how far the risk was mitigated. The tempting wrong answer is the good-faith exception, but it covers unintentional access or use by a workforce member that leads to no further disclosure, not information sent to someone outside the practice. Whether the email was opened is one factor in the assessment, not the test.",
    why: ["Correct. An impermissible disclosure is presumed a breach unless a four-factor risk assessment shows a low probability of compromise.","The good-faith exception covers a workforce member's access or use with no further disclosure; this went to an outside person.","The definition has no minimum number of people; one patient's PHI sent to the wrong person can be a breach.","Whether PHI was actually viewed is only one of the four factors; the starting point is a presumed breach."],
    cue: "Wrong recipient = presumed breach. Escape only through the four-factor risk assessment.",
    refs: ["HPA-16"],
    cc: "CC47",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "breach-notification",
    sec: "prof-privacy" },

  { ...BASE,
    id: "b-prof-0148",
    phase: "prof",
    checked: R1x2,
    stem: "A practice's unencrypted laptop holding records of 300 patients, all residents of one state, is stolen, and its risk assessment cannot show a low probability of compromise. What does HIPAA's Breach Notification Rule require?",
    choices: ["Notify the patients; no report to HHS is needed for fewer than 500","Notify the patients, local media and HHS, all within 60 days of discovery","Notify the patients, and report it to HHS within 60 days after the year ends","Notify HHS within 60 days; patients are told only if HHS directs it"],
    answer: 2,
    ex: "Each affected patient is notified without unreasonable delay and no later than 60 days after discovery. HHS is told of every breach: for fewer than 500 people, the practice logs it and reports it within 60 days after the calendar year ends. Media notice applies only to more than 500 residents of a state, so the tempting answer that adds local media and same-time HHS notice describes a larger breach than this one.",
    why: ["HHS is notified of every breach; a breach of fewer than 500 is logged and reported after the calendar year ends.","Media notice is required only for more than 500 residents of a state, and contemporaneous HHS notice only for 500 or more.","Correct. Patients are told within 60 days of discovery, and a breach of fewer than 500 goes to HHS within 60 days after year-end.","Each affected individual must be notified directly; individual notice does not wait on HHS."],
    cue: "Patients always (60 days max). Media: over 500 in a state. HHS: always; under 500 in the year-end report.",
    refs: ["HPA-17","HPA-18","HPA-16"],
    cc: "CC47",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "breach-notification",
    sec: "prof-privacy" },

  { ...BASE,
    id: "b-prof-0149",
    phase: "dx",
    checked: R1x2,
    stem: "Under the AAPD/AAP report on oral signs of child abuse, which child's presentation should most raise the dentist's suspicion of physical abuse?",
    choices: ["A 20-month-old with a torn labial frenum after a fall while learning to run at home","A 4-month-old with a torn labial frenum the parent says came from a bump on the crib","A 3-year-old with a cut lower lip after a fall from a playground slide","A 9-year-old with an avulsed central incisor after a pitched ball hit him in a game"],
    answer: 1,
    ex: "AAPD says a history that does not fit the injury or the child's developmental ability should raise suspicion, and that is the key clue here. A 4-month-old is not yet mobile, so a bump on the crib fits poorly, and a torn frenum in an infant who is not yet mobile is often inflicted. The tempting wrong answer is the 20-month-old's torn frenum, but unintentional mouth injuries are common in mobile toddlers and that history fits the child's development.",
    why: ["Same injury, but this toddler is mobile and the fall fits what a 20-month-old does; unintentional mouth injuries are common at this age.","Correct. A 4-month-old is not yet mobile, so a bump on the crib is a poor fit for a torn frenum, an injury often inflicted at this age.","The lips are a common site of inflicted injury, but a fall from a slide fits a 3-year-old; nothing here is discrepant.","Avulsed teeth can be inflicted, but a ball strike during a game fits a 9-year-old's injury and activity; the history matches."],
    cue: "Does the story fit the child? A torn frenum in a baby who is not yet mobile is a warning.",
    refs: ["ABU-5"],
    cc: "CC45",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "abuse-red-flags",
    sec: "prof-abuse" },

  { ...BASE, added: "2026-12-21",
    id: "b-prof-0175", checked: { on: '2026-12-22', by: 'verify', round: 1 },
    phase: "dx",
    fixed: false,
    pbox: {"patient": "Female, 9 years old", "cc": "\"My tooth has hurt for four months.\"", "hx": ["Seasonal allergies", "Mother brings her today"], "findings": ["Deep caries in tooth 30"]},
    stem: "At counseling, a dentist explained the extent of decay, the treatment needed and how to obtain it. Which four-month delay meets the AAPD definition of dental neglect?",
    choices: [
      "Before counseling, her mother declined free treatment at school, unaware of the severity of the decay.",
      "After counseling, her mother declined available appointments because she could not afford treatment.",
      "After counseling, her mother chose to postpone free treatment offered at school each week.",
      "After counseling, her mother mistakenly wrote down a later date for a free appointment at school."],
    answer: 2,
    ex: "The mother understood the need for care and could obtain it at school without charge, yet chose to wait four months while her daughter had pain. Bringing her daughter in today does not erase that delay. Declining free treatment before counseling may look similar, but the mother did not yet know how serious the decay was.",
    why: [
      "Refusing available care was deliberate, but the mother had not yet learned the extent of the decay.",
      "The mother understood the need and declined the visits, but unaffordable treatment is a barrier even when appointments are open.",
      "Correct. After the dentist explained the problem and how to get care, the mother deliberately delayed accessible treatment for four months.",
      "The mother understood the need and had access, but a scheduling mistake does not establish willful delay."],
    cue: "Check what the parent knew, whether care was accessible and why treatment was delayed.",
    refs: ["ABU-7"],
    cc: "CC45",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "dental-neglect-definition",
    sec: "prof-abuse" },

  { ...BASE,
    id: "b-prof-0151",
    phase: "prof",
    checked: R1x2,
    stem: "According to NIA, what must a dentist have before reporting suspected abuse of an older patient to an authority such as adult protective services?",
    choices: ["Only a suspicion based on what was seen","Proof that the abuse has happened more than once","A second person who also witnessed the abuse take place","Confirmation that the patient is at least 65 years old"],
    answer: 0,
    ex: "NIA advises reporting what you see to an authority and says the person reporting does not need to prove abuse; professionals investigate. The tempting wrong answer is an age check, but CDC defines an older adult as 60 or older and state laws define 'elder' or 'vulnerable adult' differently, so no single age is the threshold for reporting.",
    why: ["Correct. The reporter does not need to prove abuse; professionals investigate what is reported.","Proof is not the reporter's job; NIA says professionals investigate, so a pattern need not be shown first.","No witness is needed; the reporter does not personally need to prove that abuse is occurring.","No single age is the legal threshold: CDC uses 60, and state laws define an elder or vulnerable adult differently."],
    cue: "Report what you see; investigators prove it.",
    refs: ["ABU-9","ABU-8"],
    cc: "CC45",
    fk: "FK9",
    cog: 1,
    diff: 1,
    concept: "elder-abuse-reporting",
    sec: "prof-abuse" },

  { ...BASE,
    id: "b-prof-0152",
    phase: "prof",
    checked: R1x1,
    stem: "A dentist explains home-care steps for a new mouth rinse and asks the patient to describe them in his own words; he gets the timing wrong. Under AHRQ's teach-back guidance, what should the dentist do next?",
    choices: ["Repeat the same explanation, then ask him whether he now understands","Hand him a printed sheet of the steps and close the teach-back there","Ask him to repeat the dentist's exact sentences back word for word","Explain it in a different way, then ask him to teach it back again"],
    answer: 3,
    ex: "AHRQ says that when teach-back uncovers a misunderstanding, the clinician explains again using a different approach and asks for teach-back again, until the patient can say it correctly in his own words. The tempting wrong answer is repeating the explanation and asking whether he understands, but 'Do you understand?' is not teach-back, since patients tend to say yes either way.",
    why: ["'Do you understand?' is not teach-back; patients tend to answer yes whether or not they do, and the same words failed once.","Stops before understanding is confirmed; AHRQ has the clinician re-explain and check again until he can say it correctly.","Parroting the clinician's words is not proof of understanding; teach-back asks for the patient's own words.","Correct. A different approach, then teach-back again, repeated until he can state it correctly in his own words."],
    cue: "Missed it? New words, then teach back again.",
    refs: ["COM-5","COM-4","COM-3"],
    cc: "CC15",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "teach-back",
    sec: "prof-communication" },

  { ...BASE,
    id: "b-prof-0153",
    phase: "prof",
    checked: R1x1,
    stem: "A dental practice adopts the approach in AHRQ's Health Literacy Toolkit. With which patients should its staff confirm understanding with teach-back?",
    choices: ["Every patient, at every visit, whatever their schooling or age","Patients who screen positive for limited health literacy","Patients over 65 years old or with less than a high school education","Patients who say that they did not follow an explanation"],
    answer: 0,
    ex: "Universal precautions means structuring information so everyone can understand and use it, and confirming understanding with everyone, not only with patients judged to have limited health literacy; AHRQ advises teach-back with everyone, every time. The tempting wrong answer is screening first and using teach-back only on those who screen positive, which is exactly the selective approach universal precautions replaces.",
    why: ["Correct. Universal precautions confirm understanding with everyone; AHRQ says to use teach-back with everyone, every time.","Targets only those judged at risk; universal precautions apply to everyone, not only patients flagged as having limited health literacy.","Guessing risk from age or schooling is still selective; the precautions confirm understanding with every patient.","Relies on patients to speak up; many say yes whether or not they understand, which is why teach-back is used with everyone."],
    cue: "Universal = everyone, every time. No screening first.",
    refs: ["COM-3","COM-5","COM-4"],
    cc: "CC15",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "teach-back",
    sec: "prof-communication" },

  { ...BASE,
    id: "b-prof-0154",
    phase: "plan",
    fmt: "least",
    checked: R1x2,
    pbox: {"patient":"Male, 52 years old","cc":"Wrote on a notepad: \"I want my biopsy results\" (biopsy 1 week ago)","hx":["Hypertension; deaf since birth, uses American Sign Language","Lisinopril 10 mg once daily","Lives with his wife and 14-year-old daughter, who both sign"],"findings":["BP 134/84 mmHg","Biopsy report: squamous cell carcinoma","No palpable cervical lymph nodes"]},
    stem: "A private dental office will discuss the diagnosis and treatment options with him. Under the Americans with Disabilities Act and NIA's advice, which plan is LEAST appropriate?",
    choices: ["Book a qualified sign language interpreter for the results visit","Have his daughter interpret, since he asks for her to do it","Ask him when scheduling how he prefers to communicate","Face him at eye level while the interpreter is signing"],
    answer: 1,
    ex: "The Americans with Disabilities Act requires a business serving the public to provide auxiliary aids, and an interpreter is generally needed to discuss a serious diagnosis with a patient who signs. An accompanying adult may interpret at the patient's request, but that exception never applies to a minor child outside an emergency, so using the 14-year-old is the least appropriate plan. The tempting wrong answer is asking him how he prefers to communicate, but title III entities are encouraged to consult the person about the aid.",
    why: ["Appropriate: an interpreter is generally needed to discuss a serious diagnosis and its treatment options with a patient who signs.","Correct. The exception letting a companion interpret at the patient's request never applies to minor children, and this is no emergency.","Appropriate: the aid must suit his way of communicating, and title III entities are encouraged to consult the person.","Appropriate: NIA advises facing the person directly at eye level so they can pick up visual cues."],
    cue: "Serious news to a signer: qualified interpreter. A child never interprets, even if asked (emergencies aside).",
    refs: ["COM-14","COM-16"],
    cc: "CC15",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "deaf-patient-interpreter",
    sec: "prof-communication" },

  { ...BASE,
    id: "b-prof-0155",
    phase: "prof",
    fmt: "not",
    checked: R1x1,
    stem: "Ms. Lopez, 78, who manages her own care and has named no health care agent, comes to a new-patient visit with her son, who drove her. Which approach is NOT consistent with NIA's advice for talking with older patients?",
    choices: ["Addressing her as Ms. Lopez unless she asks to be called something else","Letting her finish describing her concerns without cutting her off","Directing the treatment discussion to her son rather than to her","Turning away from the computer to talk with her face to face"],
    answer: 2,
    ex: "NIA advises keeping an older patient involved and not directing remarks only to a companion; without legal authority such as being the named health care agent, a family member does not make her care decisions. The other three follow NIA's advice: formal address by default, no interrupting, and face-to-face talk rather than typing. The tempting wrong answer is the formal title, which can seem stiff, but NIA recommends Mr. or Ms. as the respectful default.",
    why: ["Consistent: NIA recommends formal address such as Ms. as the default and avoiding familiar terms like 'dear'.","Consistent: an interrupted patient is less likely to reveal all of their concerns.","Correct. Remarks should not go only to the companion; without legal authority, the patient makes her own choices.","Consistent: NIA advises against talking with your back turned or while typing."],
    cue: "Talk to the patient, not the companion: Ms., no interrupting, face to face.",
    refs: ["COM-17","COM-15"],
    cc: "CC15",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "older-patient-communication",
    sec: "prof-communication" },

  { ...BASE,
    id: "b-prof-0156",
    phase: "dx",
    checked: R1x1,
    pbox: {"patient":"Male, 34 years old","cc":"\"My gums bleed when I brush.\" (3 months)","hx":["No known medical conditions","Medications: none","Last dental visit 4 years ago","Allergies: none","Social: electrician; no tobacco use; two cups of coffee a day"],"findings":["BP 122/78 mm Hg, pulse 72","Generalized bleeding on probing; probing depths 2-4 mm","Interproximal plaque on most teeth"]},
    stem: "He says, \"I bought floss last weekend, and I'm starting every night this Monday.\" In the Transtheoretical Model, which stage is he in?",
    choices: ["Precontemplation","Contemplation","Preparation","Action"],
    answer: 2,
    ex: "He has floss in hand and a start date days away, which fits preparation: readiness to act within the next 30 days. The tempting wrong answer is action, but action means the behavior has already changed (for less than 6 months), and he has not started. Naming the stage guides counseling, since patients not ready to change respond less well to hygiene instruction.",
    why: ["Precontemplation is no intention to act in the foreseeable future; he has set a start date.","Contemplation is an intention to act within 6 months; a start within days, floss already bought, is the 30-day readiness of preparation.","Correct. Preparation is readiness to act within the next 30 days, and he starts Monday.","Action is a behavior already changed for less than 6 months; he has not begun flossing yet."],
    cue: "No plan: precontemplation. Within 6 months: contemplation. Within 30 days: preparation. Doing it under 6 months: action. 6 months or more: maintenance.",
    refs: ["BEH-8","BEH-9"],
    cc: "CC15",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "stages-of-change",
    sec: "prof-behavior" },

  { ...BASE,
    id: "b-prof-0157",
    phase: "prof",
    checked: R1x1,
    stem: "At a recall visit, a 41-year-old with gingivitis says, \"I know I should floss, but after my night shifts I'm too wiped out to do one more thing.\" Which reply best follows motivational interviewing?",
    choices: ["\"If you don't start flossing, you could end up losing teeth.\"","\"Night shifts leave you drained, and flossing feels like a chore.\"","\"It only takes two minutes, so you really need to make the time.\"","\"Here is a handout showing the right way to floss each night.\""],
    answer: 1,
    ex: "The patient voices sustain talk alongside a reason to change. Motivational interviewing rolls with sustain talk rather than challenging it, and a reflection that shows the patient was heard keeps the talk collaborative. The tempting wrong answer is the two-minute reassurance, which sounds supportive but is the righting reflex: directive persuasion that tends to provoke resistance.",
    why: ["A warning about tooth loss is directive persuasion, the righting reflex, which tends to provoke arguing or denial.","Correct. A reflection restates what the patient feels without challenging it, the MI response to sustain talk.","Telling the patient to make the time is the righting reflex; it challenges the sustain talk instead of rolling with it.","Handing over information unasked skips MI's practice of asking permission before giving information."],
    cue: "Sustain talk? Reflect it, don't fight it. The urge to fix is the righting reflex.",
    refs: ["BEH-3","BEH-5","BEH-6","BEH-1"],
    cc: "CC15",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "mi-reflective-response",
    sec: "prof-behavior" },

  { ...BASE,
    id: "b-prof-0158",
    phase: "prof",
    checked: R1x1,
    stem: "A patient says he drinks soda every afternoon to stay alert at work. The dentist replies, \"You have to cut that out, or you'll keep needing fillings,\" and the patient starts arguing. In motivational interviewing, which describes the dentist's reply?",
    choices: ["An affirmation given before the patient felt understood","A summary offered before the patient finished speaking","A reflection that overstated how strongly he feels","The righting reflex, a directive push to persuade him"],
    answer: 3,
    ex: "The reply tells the patient what to do and warns of consequences, which is the righting reflex: the clinician's instinct to persuade through directive counseling. It tends to provoke resistance such as arguing, which is what followed. The tempting wrong answer is an affirmation, but an affirmation acknowledges that change is hard and recognizes the patient's strengths, and the dentist did neither.",
    why: ["An affirmation acknowledges that change is difficult and recognizes the patient's strengths; the reply did neither.","A summary is an extended reflection that pulls key points together; the dentist gave an order instead.","A reflection restates what the patient said or feels; the reply restated nothing and gave a directive.","Correct. Directive persuasion is the righting reflex, which tends to provoke resistance such as arguing."],
    cue: "Telling = righting reflex = pushback. Reflect instead.",
    refs: ["BEH-3","BEH-5","BEH-6","BEH-1"],
    cc: "CC15",
    fk: "FK9",
    cog: 3,
    diff: 2,
    concept: "mi-reflective-response",
    sec: "prof-behavior" },

  { ...BASE,
    id: "b-prof-0159",
    phase: "tx",
    checked: R1x1,
    stem: "A 52-year-old who smokes 20 cigarettes a day says she wants to quit before her daughter's wedding next month. The dentist has asked about her use, advised her to quit and assessed her willingness. Under the 5 A's, what comes next?",
    choices: ["Assist: counsel her and offer first-line medication","Arrange: set a follow-up call before offering other help","Advise: repeat the advice to quit, more firmly","Ask: record her tobacco use status again at this visit"],
    answer: 0,
    ex: "The 5 A's run Ask, Advise, Assess, Assist, Arrange; once a patient is willing to quit, the dentist assists with counseling and medication such as nicotine replacement, bupropion or varenicline, and can point to the free quitline. The tempting wrong answer is Arrange, but follow-up comes last, after help is given, preferably within the first week after the quit date. Repeating Advise would step backward in the sequence.",
    why: ["Correct. For a patient willing to quit, Assist follows Assess: counseling plus first-line drugs such as nicotine replacement, bupropion or varenicline.","Arrange is the last A: follow-up is scheduled after assistance, preferably within the first week after the quit date.","Advise was already given, and she is willing to quit; once willingness is assessed, the sequence moves on to Assist, not back.","Ask comes first and was done at this visit; once willingness is assessed, the sequence moves on to Assist."],
    cue: "Ask, Advise, Assess, Assist, Arrange. Not ready to quit? The 5 R's.",
    refs: ["BEH-10","TOB-1"],
    cc: "CC15",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "tobacco-5as-5rs",
    sec: "prof-behavior" },

  { ...BASE,
    id: "b-prof-0160",
    phase: "dx",
    checked: R2,
    stem: "A dentist asks an anxious new patient to complete the Modified Dental Anxiety Scale (MDAS). Which describes this instrument?",
    choices: ["A ten-item checklist the dentist fills in while watching the patient","A four-item questionnaire about anticipated dental situations","A five-item questionnaire the patient answers on a five-point scale","A scored scale whose cutoff decides when sedation is required"],
    answer: 2,
    ex: "The MDAS is a brief, validated five-item questionnaire answered on a five-point scale from not anxious to extremely anxious; with Corah's scale and the Dental Fear Survey it is among the most used anxiety measures. The tempting wrong answer is a sedation cutoff: published cutoff scores flag high anxiety, but no score by itself requires sedation. Sedation is weighed for patients who cannot or will not cooperate with behavioral approaches, along with the severity of anxiety, the dental needs and other factors.",
    why: ["The MDAS is a questionnaire the patient answers, not a checklist the dentist fills in, and it has five items, not ten.","The MDAS has five items, not four, each answered on a five-point scale from not anxious to extremely anxious.","Correct. The MDAS is a brief five-item questionnaire with five-point answers from not anxious to extremely anxious.","The MDAS grades how anxious the patient is; no score by itself requires sedation, which is weighed for patients who cannot or will not cooperate with behavioral approaches, along with their dental needs and other factors."],
    cue: "MDAS: five questions, five-point answers, filled in by the patient. No score by itself orders sedation.",
    refs: ["LA-83","LA-84","LA-85"],
    cc: "CC15",
    fk: "FK9",
    cog: 1,
    diff: 1,
    concept: "dental-anxiety-management",
    sec: "prof-behavior" },

  { ...BASE,
    id: "b-prof-0161",
    phase: "prof",
    checked: R1x1,
    stem: "A dentist extracts tooth 32 after the patient signs a consent form naming lasting numbness as a risk. Two expert witnesses agree the evaluation and technique matched what a reasonably prudent dentist would do. The patient has lasting lip numbness and sues for negligence. Which required element is the claim missing?",
    choices: ["A duty arising from the dentist-patient relationship","Damages in the form of an actual injury","Proof that the dentist intended the harm","A breach of the standard of care"],
    answer: 3,
    ex: "Malpractice needs all four elements: duty, breach, causation and damages. The relationship supplies the duty and the numbness is an actual injury, but the experts agree the care met the reasonably prudent dentist's standard, so there is no breach, and negligence may not be inferred from a bad result alone. The tempting wrong answer is damages, but lasting numbness is a real injury; what fails is the breach.",
    why: ["The dentist-patient relationship creates the duty, so this element is present.","Lasting numbness is an actual injury, so damages are present.","Intent is not an element of negligence; the claim needs duty, breach, causation and damages.","Correct. Experts agree the care met the standard, and a bad result alone does not show a breach."],
    cue: "Duty, breach, causation, damages: all four or no claim. A bad result is not a breach.",
    refs: ["RM-1","RM-2","RM-4"],
    cc: "CC44",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "negligence-four-elements",
    sec: "prof-risk" },

  { ...BASE,
    id: "b-prof-0162",
    phase: "prof",
    checked: R1x1,
    stem: "In a malpractice suit against a general dentist, against which of the following is the dentist's care measured?",
    choices: ["What a reasonably prudent peer would do in similar circumstances","The most advanced care offered by the leading experts in dentistry","The result the patient was promised at the treatment consultation","The written protocols that the dentist's own office has adopted"],
    answer: 0,
    ex: "The standard of care is what a reasonably prudent practitioner with similar training and experience would do under the same or similar circumstances, and except in obvious cases expert witnesses establish it and whether it was breached. The tempting wrong answer is the care the leading experts give, but negligence is the failure to use ordinary care, not the highest care possible. A promised result fails too, because negligence may not be inferred from a bad result alone.",
    why: ["Correct. The standard is ordinary care: what a reasonably prudent dentist with similar training would do in similar circumstances.","The measure is ordinary care by a reasonably prudent peer, not the best care the field's leaders can give.","Outcome is not the measure: negligence may not be inferred from a bad result alone.","The measure is what a reasonably prudent peer would do, shown by expert testimony, not an office's own rules."],
    cue: "Standard of care = the reasonably prudent peer, shown by expert witnesses.",
    refs: ["RM-1","RM-2","RM-4"],
    cc: "CC44",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "negligence-four-elements",
    sec: "prof-risk" },

  { ...BASE,
    id: "b-prof-0163",
    phase: "prof",
    checked: R1x2,
    stem: "A plaintiff invokes res ipsa loquitur after a surgical sponge is found left in a wound. What does the doctrine allow?",
    choices: ["Recovery without proof of any injury or loss","An inference of breach without expert testimony","A filing after the usual limitation period has run","Holding an employer liable for an employee's act"],
    answer: 1,
    ex: "Res ipsa loquitur, \"the thing speaks for itself,\" lets a breach of the standard of care be inferred from an obvious error, the classic example being a retained surgical sponge, so no expert witness is needed to show the breach. The tempting wrong answer is recovery without injury, but the doctrine only helps prove breach; damages remain one of the four elements every claim needs.",
    why: ["Damages are still required: every negligence claim needs duty, breach, causation and damages.","Correct. An obvious error such as a retained sponge lets the breach be inferred without an expert to show it.","Late filing is a statute-of-limitations question, such as the discovery rule, not proof of breach.","The doctrine concerns proving a breach from an obvious error, not who answers for another person's act."],
    cue: "The thing speaks for itself: an obvious error (a retained sponge) shows the breach without an expert.",
    refs: ["RM-3","RM-1","RM-6"],
    cc: "CC44",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "res-ipsa-loquitur",
    sec: "prof-risk" },

  { ...BASE,
    id: "b-prof-0164",
    phase: "prof",
    checked: R2,
    stem: "Three years after an extraction, a 45-year-old learns from a new radiograph that an instrument fragment was left in the site; she had no earlier symptoms or reason to have the site imaged. Her state's malpractice limitation period, counted from the treatment date, has passed. Which rule could still let her file suit?",
    choices: ["The minority exception","The discovery rule","Res ipsa loquitur","The statute of repose"],
    answer: 1,
    ex: "Each state sets its own statute of limitations, which generally runs from the date of treatment, but a discovery rule lets a patient who could not discover the basis of a suit file within a reasonable time after discovering it, which fits a fragment she had no reason to suspect. The tempting wrong answer is res ipsa loquitur, because a retained fragment seems to speak for itself, but that doctrine concerns proof, not the filing deadline. A statute of repose does the opposite of what she needs: it bars claims even when the harm has not yet shown itself.",
    why: ["The minority exception delays the start only for a patient who was a minor; she was treated at 42.","Correct. A discovery rule lets a patient who could not discover the basis of a suit file within a reasonable time after discovering it.","Res ipsa loquitur is about proof: it can let negligence be inferred from the circumstances, but it does not change when a suit may be filed.","A statute of repose cuts claims off after the defendant's act, even before an injury shows itself; it would work against her."],
    cue: "The clock starts at treatment, unless the harm couldn't be found (discovery rule) or the patient was a minor. Each state sets it.",
    refs: ["RM-6","RM-21","RM-22"],
    cc: "CC44",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "statute-of-limitations-discovery",
    sec: "prof-risk" },

  { ...BASE,
    id: "b-prof-0165",
    phase: "prof",
    fmt: "except",
    checked: R1x2,
    stem: "Each of the following is consistent with the federal rules for the National Practitioner Data Bank (NPDB) EXCEPT one. Which is the EXCEPTION?",
    choices: ["An insurer that pays a settlement for a dentist reports the payment","A patient may query the NPDB about a dentist before treatment","A state dental board reports its suspension of a dentist's license","A dentist may query the NPDB for reports about himself or herself"],
    answer: 1,
    ex: "NPDB information is confidential and released only to those the regulation authorizes; patients and the general public cannot query it. The tempting wrong answer is the dentist's self-query, which the rule allows, and the subject of a report also receives a copy and may dispute it. Payers report malpractice payments, and licensing boards report actions such as suspensions.",
    why: ["Consistent: any entity, including an insurer, that makes a malpractice payment for a practitioner must report it.","Correct. NPDB information is confidential; patients and the general public cannot query it.","Consistent: dental boards report licensure actions such as revocation, suspension, censure or probation.","Consistent: a practitioner may request the information reported about himself or herself, a self-query."],
    cue: "NPDB: payers and boards report; hospitals, other authorized bodies and the practitioner query; the public cannot.",
    refs: ["RM-10","RM-11","RM-12"],
    cc: "CC44",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "npdb-queries",
    sec: "prof-risk" },

  { ...BASE,
    id: "b-prof-0166",
    phase: "prof",
    fmt: "not",
    checked: R3,
    stem: "Which of the following is NOT permitted under federal DEA rules?",
    choices: ["Filling the second refill of a Schedule III prescription four months after issue","Writing three Schedule II prescriptions on one day for 90 days in all, each later one marked with its earliest fill date","Filling the fifth refill of a Schedule IV prescription five months after issue","Filling the first refill of a Schedule II prescription one month after issue"],
    answer: 3,
    ex: "Federal law prohibits refilling a Schedule II prescription; a prescriber may instead issue several separate Schedule II prescriptions totaling up to a 90-day supply where state law permits, each after the first carrying written instructions on the earliest date it may be filled. The tempting wrong answer is the fifth Schedule IV refill, but Schedule III and IV prescriptions may be refilled up to five times within six months of issue.",
    why: ["Permitted: Schedule III and IV prescriptions may be refilled up to five times within six months of issue, and this is the second refill at four months.","Permitted under the federal rule: multiple Schedule II prescriptions may total up to a 90-day supply, each later one with written instructions giving the earliest date a pharmacy may fill it; the federal rule allows this only where state law permits it.","Permitted: the fifth refill is the last one allowed, and five months is within the six-month limit for Schedule III and IV.","Correct. Federal law prohibits refilling any Schedule II prescription."],
    cue: "Schedule II: no refills (split prescriptions up to 90 days instead). Schedules III and IV: up to 5 refills within 6 months.",
    refs: ["RM-17","RM-19"],
    cc: "CC44",
    fk: "FK9",
    cog: 1,
    diff: 1,
    concept: "dea-prescription-rules",
    sec: "prof-risk" },

  { ...BASE,
    id: "b-prof-0167",
    phase: "prof",
    checked: R1x1,
    stem: "A hygienist scales a patient's teeth while the dentist treats another patient in the next operatory, available if a question comes up. Under the FDI World Dental Federation's definitions, which level of supervision is this?",
    choices: ["Direct","General","Indirect","Remote"],
    answer: 2,
    ex: "FDI defines supervision partly by where the dentist is: present throughout the procedure (direct), on site and available for consultation (indirect), or having authorized it without being present (general); it also defines remote and public health forms. The dentist here is in the office but not with the patient throughout, so this is indirect supervision. The tempting wrong answer is direct, but FDI's direct supervision needs the dentist present for the whole procedure, not just in the building. Under every level the dentist keeps responsibility for the patient's care; the ADA and US states word these levels their own way, so read whose definitions a question uses.",
    why: ["Treats being in the building as being present; FDI's direct supervision needs the dentist present throughout the procedure.","Ignores that the dentist is on site; FDI's general supervision is for a procedure the dentist authorized without needing to be present.","Correct. FDI defines indirect supervision as the dentist being on site and available for consultation during the procedure.","FDI's remote supervision relies on video, telehealth or similar links; here the dentist is on site, which FDI calls indirect supervision."],
    cue: "FDI: direct = present throughout; indirect = on site; general = authorized, not there. ADA and state definitions differ.",
    refs: ["PM-1","PM-2","ETH-13"],
    cc: "CC47",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "supervision-levels",
    sec: "prof-practice" },

  { ...BASE,
    id: "b-prof-0168",
    phase: "prof",
    checked: R2,
    stem: "A dentist submits a claim listing the full fee as the charge, accepts the insurer's payment as payment in full and does not collect the patient's 20% copayment. Under the ADA Code of Professional Conduct, what is the ethical problem?",
    choices: ["Misrepresenting to the insurer the fee actually charged","Giving the patient a discount the plan does not cover","Collecting less than the dentist's usual fee for the service","Splitting the fee between the insurer and the patient"],
    answer: 0,
    ex: "The ADA Code calls accepting the insurer's payment as payment in full, without disclosing that the patient's share will not be collected, overbilling: the claim makes the charge look higher than it really is. The impropriety is the deception, not the waiver itself. The tempting wrong answer is charging less than the usual fee, but a reduced fee is not what the Code objects to; hiding it from the third party is.",
    why: ["Correct. A claim showing the full fee while the copayment goes uncollected makes the charge look higher than it is, which the Code calls overbilling.","Plan coverage of a discount is not the issue; the Code faults hiding the waiver from the insurer, not the waiver.","Waiving the copayment is not itself unethical under the Code; the problem is that the claim does not disclose it.","Fee splitting is sharing fees with a third party, such as a marketing vendor or coupon company; no fee is shared with the patient or insurer here."],
    cue: "Copay waiver: not an ethics problem under the Code if disclosed to the insurer; overbilling if hidden. Contracts and fraud laws are separate.",
    refs: ["ETH-30","ETH-27"],
    cc: "CC55",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "billing-honesty",
    sec: "prof-practice" },

  { ...BASE,
    id: "b-prof-0169",
    phase: "prof",
    checked: R1x1,
    stem: "A patient's annual benefit maximum is used up. The dentist seats a crown on December 28 and, at the patient's request, writes January 3 on the claim so the new year's benefits pay. Under the ADA Code of Professional Conduct, how is this claim judged?",
    choices: ["Ethical, because the patient asked for the later date","Unethical, as a false representation to the insurer","Ethical, because the crown was in fact delivered","Unethical only if the fee charged is raised as well"],
    answer: 1,
    ex: "The ADA Code counts reporting an incorrect treatment date to help a patient get benefits that would otherwise be disallowed as a false or misleading representation to the third party. Helping the patient is no excuse. The tempting wrong answer is that the crown really was delivered, but the misstated date is what makes the claim false, whatever the treatment.",
    why: ["Treats the patient's wish as permission; the Code holds that helping a patient get benefits does not excuse a wrong date.","Correct. Reporting an incorrect treatment date to obtain benefits that would otherwise be disallowed is a false representation to the third party.","The treatment being real does not make the date true; the misreported date is the false representation.","Confuses this with raising a fee because of coverage; a wrong date is unethical on its own, with no fee change needed."],
    cue: "Dates and codes on a claim must be true, even when it helps the patient.",
    refs: ["ETH-33","ETH-31"],
    cc: "CC55",
    fk: "FK9",
    cog: 2,
    diff: 1,
    concept: "billing-honesty",
    sec: "prof-practice" },

  { ...BASE,
    id: "b-prof-0170",
    phase: "prof",
    fmt: "except",
    checked: R1x1,
    stem: "A dentist weighs four ways to pay for marketing; every ad would state only accurate information. Under the ADA Code of Professional Conduct, each of the following is unethical EXCEPT one. Which is the EXCEPTION?",
    choices: ["Paying a marketing firm a percentage of the fees from patients it brings in","Selling a coupon deal through a company that keeps part of each patient's fee","Paying a commercial referral service a set amount for each patient referred","Paying a radio station a flat monthly fee to air the practice's advertisement"],
    answer: 3,
    ex: "The ADA Code bars rebates and split fees with any third party, so paying a vendor a share of collected fees, or a coupon company that keeps a percentage of each fee, is fee splitting, and paying a referral service per patient is also barred. A flat fee for advertising is permitted, and an accurate ad meets the Code's sole standard for advertising, that it not be false or misleading. The tempting wrong answer is the per-patient referral payment, which looks like an advertising cost but is a payment for each referral.",
    why: ["Unethical: paying a marketing vendor a share of the fees collected is fee splitting, which the Code bars with any third party.","Unethical: a social coupon deal in which the company keeps a percentage of the patient's fee is fee splitting under the Code.","Unethical: the Code generally does not permit paying another person or entity for each patient referred.","Correct. A flat advertising fee is not tied to fees collected, and accurate advertising meets the Code's sole standard."],
    cue: "Flat fee for an honest ad: fine. A cut of each patient's fee or a fee per referral: not.",
    refs: ["ETH-27","ETH-38"],
    cc: "CC55",
    fk: "FK9",
    cog: 2,
    diff: 2,
    concept: "fee-splitting-advertising",
    sec: "prof-practice" },

  { ...BASE,
    id: "b-prof-0171",
    phase: "prof",
    checked: R1x1,
    stem: "A group practice chooses quality measures for its pediatric patients. In Donabedian's model, which of the following is a process measure?",
    choices: ["Share of the practice's hygienists trained to place sealants","Share of children at elevated caries risk who received sealants","Rate of new carious lesions in children seen over two years","Number of operatories equipped with a curing light and isolation"],
    answer: 1,
    ex: "Donabedian sorts measures into structure (the setting and resources, including staff and their training), process (what is done in giving care) and outcome (the change in health status the care produces). Whether at-risk children actually received sealants is something done in care, so it is a process measure. The tempting wrong answer is new caries, but that is the health result of care, an outcome.",
    why: ["Staff and their training are resources of care, which Donabedian counts as structure, not process.","Correct. Whether at-risk children received sealants measures what was done in giving care, a process measure.","New caries is a change in health status attributable to care, which is an outcome measure.","Equipment is part of the setting and resources of care, a structure measure."],
    cue: "Structure: what you have. Process: what you do. Outcome: what happens to the patient.",
    refs: ["QI-3"],
    cc: "CC49",
    fk: "FK10",
    cog: 2,
    diff: 1,
    concept: "quality-improvement-tools",
    sec: "prof-practice" },

  { ...BASE,
    id: "b-prof-0172",
    phase: "prof",
    checked: R1x1,
    stem: "After a wrong-tooth extraction, a practice runs a root cause analysis. What is that analysis mainly designed to find?",
    choices: ["The clinician at fault, so that person can be disciplined","One small change to test before it is spread practice-wide","The hidden system problems that let the error happen","Whether the patient's injury supports a malpractice claim"],
    answer: 2,
    ex: "Root cause analysis is a structured, team-based look at a serious adverse event that uses a systems approach: it looks past the active error at the point of care to the latent errors, the hidden system problems behind it, so they can be fixed to prevent recurrence. The tempting wrong answer is finding the clinician at fault, but assigning individual blame is what the method sets aside. Testing a small change and spreading it describes a Plan-Do-Study-Act cycle, a different tool.",
    why: ["Assigning individual blame is what root cause analysis sets aside in favor of a systems approach.","Describes a Plan-Do-Study-Act cycle, which tests a change on a small scale; root cause analysis analyzes an adverse event.","Correct. Root cause analysis looks past the active error to latent system errors, aiming to prevent the event from recurring.","Root cause analysis aims to prevent future harm through system fixes, not to judge legal liability."],
    cue: "RCA asks what in the system let it happen, not who did it.",
    refs: ["QI-5","QI-2"],
    cc: "CC49",
    fk: "FK10",
    cog: 2,
    diff: 1,
    concept: "quality-improvement-tools",
    sec: "prof-practice" },
 {
   id: 'b-prof-0176',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 8 years old',
     cc: 'Mother: "His back tooth looks dark." (2 weeks)',
     hx: [
       'Seasonal allergies; cetirizine 5 mg PRN; NKDA',
       'Mother holds sole legal custody (decree on file)',
       'Stepfather drives him to most dental visits'
     ],
     findings: [
       'Pulse 84, temperature 98.4 °F',
       'Tooth L: shallow occlusal caries; asymptomatic'
     ]
   },
   stem: 'Under AAPD guidance, which option allows the stepparent to authorize future routine dental care when the mother cannot attend?',
   choices: [
     'Verbal assurance from the stepparent that the mother approves planned care',
     'Written consent by proxy or power of attorney from the mother',
     'Automatic parental authority gained by bringing him to regular dental visits',
     "A general office intake form signed solely by the child's stepparent"
   ],
   answer: 1,
   fixed: false,
   ex: 'A stepparent who brings a child to visits does not automatically hold legal authority to consent. Under AAPD guidance, the mother can supply written permission via proxy consent or a signed power-of-attorney document for an adult who regularly brings him. The most tempting wrong answer is assuming regular caregiving confers automatic authority, yet driving a child to appointments creates no legal right to authorize treatment.',
   why: [
     "Relying solely on the stepparent's word provides no legal verification from the parent holding sole legal custody.",
     "Correct. AAPD lists a parent's written proxy consent or power-of-attorney document as an option for authorizing a regular caregiver.",
     'Transporting a child routinely does not grant a stepparent independent legal authority to consent.',
     'A stepparent without documented parental authorization cannot create consent authority simply by signing an intake form.'
   ],
   cue: 'Stepparents lack automatic authority: get written proxy or power of attorney from the custodial parent.',
   refs: [
     'ICR-18',
     'ICR-17'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'third-party-adult-authority',
   sec: 'prof-capacity',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0177',
   lec: 'prof',
   type: 'mcq',
   stem: 'A pediatric office opens in a state requiring only chart notes of the oral consent discussion. Under AAPD guidance, how should it address an intake sheet authorizing "all necessary dental treatment"?',
   choices: [
     'Keep the broad intake sheet because written forms are optional in this state',
     'Rely on signed intake forms alone as proof that consent was validly given',
     'Adopt a federal consent form required across every state for routine dental visits',
     'Use separate procedure-specific forms to lower liability from miscommunication'
   ],
   answer: 3,
   fixed: false,
   ex: 'Even where state law requires only recording an oral discussion, AAPD advises written, procedure-specific consent documents in plain language to record the conversation and lower liability from miscommunication. The most tempting wrong answer is keeping the broad sheet because written consent is optional, yet courts have held blanket wording inadequate to satisfy informed consent. A signature alone does not establish consent, and federal law mandates no uniform dental consent form.',
   why: [
     'Optional written consent does not validate blanket wording; courts deem overly broad phrases inadequate for informed consent.',
     "Confuses the record with the process; a parent's signature by itself does not constitute informed consent.",
     'Invents a federal requirement; written consent rules are set by individual states rather than a federal dental template.',
     'Correct. AAPD recommends procedure-specific written forms even when optional, helping prevent liability from miscommunication.'
   ],
   cue: 'Avoid blanket forms: even when optional, written procedure-specific consent reduces miscommunication risk.',
   refs: [
     'ICR-6',
     'ICR-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'blanket-consent-form',
   sec: 'prof-consent',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0178',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 3 years old',
     cc: 'Mother: "Dark spots on back teeth." (3 weeks)',
     hx: [
       'Healthy; daily multivitamin; NKDA',
       '14-year-old brother sees same dentist'
     ],
     findings: [
       'Pulse 110; cries briefly',
       'Teeth A, J: caries; no swelling'
     ]
   },
   stem: "The mother asks why the dentist sought her older son's agreement last month but only hers today. Under AAPD guidance, why?",
   choices: [
     'Young children lack cognitive ability to join informed consent discussions',
     'Older youths give legally binding assent replacing parental permission for care',
     'Young children must leave the operatory while discussing dental treatment risks',
     'Parental consent applies only after an older child refuses to participate'
   ],
   answer: 0,
   fixed: false,
   ex: "Under AAPD guidance, young children are not yet cognitively able to participate in formal consent talks, whereas older children and adolescents can join in and give assent whenever possible. The most tempting wrong answer is treating an older child's assent as a substitute for parental permission, but minors cannot legally consent and the parent always makes the final decision to accept or refuse care.",
   why: [
     'Correct. AAPD notes young children lack cognitive maturity for consent talks, while older youths can offer assent.',
     'Overstates assent; even when older children participate, parents provide legal consent and make the final decision.',
     'Imposes an unnecessary rule; AAPD does not instruct removing young children from the room during consent talks.',
     "Reverses parental authority; the parent holds authority to consent or refuse regardless of the child's assent."
   ],
   cue: 'Young children lack capacity for consent talks; older youths can assent, but parents consent.',
   refs: [
     'ICR-19',
     'ICR-17'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 2,
   diff: 1,
   concept: 'minor-assent',
   sec: 'prof-capacity',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0179',
   lec: 'prof',
   type: 'mcq',
   fmt: 'except',
   pbox: {
     patient: 'Female, 5 years old',
     cc: 'Parent: "She bumped a cabinet." (2 days ago)',
     hx: [
       'Healthy; no medications; NKDA',
       'Infant brother at home'
     ],
     findings: [
       'Pulse 98; normal oral exam',
       'Left forearm: oval bruises, 3.4 cm canine gap'
     ]
   },
   stem: 'The dentist suspects an adult human bite mark. Under AAPD guidance, each of the following steps is recommended EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Including an ID tag and a scale such as ABFO No. 2',
     'Repeating photos over time, ideally after swabbing for DNA',
     'Shooting at a 45-degree oblique angle to curb flash glare',
     'Holding the camera straight above, parallel to the bite plane'
   ],
   answer: 2,
   fixed: false,
   ex: 'AAPD guidance requires shooting bite-mark photos straight above and parallel to the surface of the bite to prevent distortion. Shooting at a 45-degree oblique angle is the most tempting wrong step because it reduces flash glare in routine intraoral photos, yet it distorts bite-mark geometry and measurements. Documentation also includes an identification tag, a measurement scale like the ABFO No. 2, DNA swabbing ideally beforehand, and repeat photos over time.',
   why: [
     'A recommended step; AAPD recommends including an ID label alongside a reference scale like the ABFO No. 2.',
     'A recommended step; repeat photographs over time, ideally after swabbing for DNA, help preserve evolving forensic evidence.',
     'Correct. Taking the photo obliquely distorts the mark; the lens must sit directly over and parallel to its plane.',
     'A recommended step; keeping the lens directly above and parallel to the bite avoids photographic distortion.'
   ],
   cue: 'Document bite marks straight on in the same plane, with tag, scale, DNA swab, and repeats.',
   refs: [
     'ABU-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC45',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'bite-mark-assessment',
   sec: 'prof-abuse',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0180',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 4 years old',
     cc: 'Father: "Hit by a toy truck." (yesterday)',
     hx: [
       'Eczema; hydrocortisone cream; NKDA',
       'Lives with father, grandmother'
     ],
     findings: [
       'Pulse 100; tooth F displaced',
       'Multi-aged chest and ear bruises'
     ]
   },
   stem: 'The dentist plans to report suspected abuse, and the father threatens a lawsuit if mistaken. Under state laws meeting CAPTA grant criteria, what protects the dentist?',
   choices: [
     'Immunity applies only when investigators confirm abuse actually happened',
     'Good-faith reports carry civil and criminal immunity even if unfounded',
     'CAPTA directly overrides state statutes to grant national reporter immunity',
     'Immunity requires sending written notice to caregivers before calling authorities'
   ],
   answer: 1,
   fixed: false,
   ex: 'CAPTA conditions federal grants on states enforcing laws that grant immunity from civil or criminal liability for good-faith reports of suspected child abuse or neglect. A good-faith report that later proves unfounded still receives protection because mandatory reporters submit suspicion and facts, not proven facts. The tempting distractor assumes immunity requires confirmed abuse, which misunderstands both CAPTA grant conditions and the suspicion threshold.',
   why: [
     'Treats proof as the condition; immunity protects good-faith reports of suspicion even when an investigation finds no abuse.',
     'Correct. State statutes meeting CAPTA grant criteria shield good-faith reporters from civil and criminal liability.',
     'Confuses grant eligibility with direct law; CAPTA requires states to enact reporting and immunity laws, rather than replacing them.',
     'Applies an adult-reporting notification concept wrongly; child abuse immunity does not require prior written notice to the caregiver.'
   ],
   cue: 'Good-faith child abuse reports earn civil and criminal immunity under state law, even if unfounded.',
   refs: [
     'ABU-4',
     'ABU-3',
     'ABU-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC45',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'report-on-suspicion',
   sec: 'prof-abuse',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0181',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 9 years old',
     cc: 'Father: "She hit a doorframe." (yesterday)',
     hx: [
       'Allergic rhinitis; loratadine 5 mg daily; NKDA',
       'Married parents share custody; Medicaid billing'
     ],
     findings: [
       'Tooth 9: enamel-dentin fracture; vital',
       'Bruises of differing ages on arms and neck',
       'Whispers privately father hit her; report filed'
     ]
   },
   stem: 'The next day, the father demands her chart, citing his role as personal representative under HIPAA. How may the practice respond?',
   choices: [
     'Release the full chart because a married parent remains personal representative',
     'Provide full access because HIPAA bars denying records to legal guardians',
     'Hold records only after a court enters a criminal abuse conviction',
     'Decline personal-representative status to protect her best interest'
   ],
   answer: 3,
   fixed: false,
   ex: "Normally, HIPAA treats a parent with legal decision-making authority as a minor's personal representative and permits child abuse reports without authorization. However, the Privacy Rule lets the practice refuse to treat someone as a personal representative when it reasonably suspects that person abused or neglected the child and granting that role would harm the child's best interest. The most tempting wrong answer relies on married custody status, ignoring this explicit exception.",
   why: [
     'States the default rule while overlooking the exception allowing refusal when abuse is reasonably suspected and access harms the child.',
     'Incorrectly calls parental access absolute; HIPAA explicitly allows declining personal-representative status in suspected abuse.',
     'Sets the bar far too high; HIPAA requires reasonable belief of abuse and best-interest judgment, not a conviction.',
     'Correct. With reasonable belief of abuse, HIPAA permits declining personal-representative status to safeguard her best interest.'
   ],
   cue: 'HIPAA lets providers deny personal-representative status if abuse is reasonably suspected and denial protects the child.',
   refs: [
     'HPA-22',
     'HPA-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK9',
   cog: 3,
   diff: 3,
   concept: 'abuse-report-hipaa',
   sec: 'prof-privacy',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0182',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 44 years old',
     cc: '"My upper left tooth hurts." (3 weeks)',
     hx: [
       'Hypertension; lisinopril 10 mg; penicillin allergy',
       'Vietnamese; limited English; Medicaid patient'
     ],
     findings: [
       'BP 128/80',
       'Tooth 14: caries, no swelling',
       'Husband: bilingual, untrained'
     ]
   },
   stem: 'Under Section 1557, what arrangement permits her adult husband to interpret today?',
   choices: [
     'Private request with him absent, qualified interpreter present, his agreement, documentation',
     'Verbal request stated aloud beside him at check-in preferring his translation help',
     'Signed statement from her husband certifying fluency in both English and Vietnamese',
     'Chairside monitoring by an untrained bilingual receptionist verifying key clinical terms accurately'
   ],
   answer: 0,
   fixed: false,
   ex: 'Because this office accepts Medicaid, Section 1557 applies. In a non-emergency visit, relying on a companion lacking interpreter qualification is allowed only when the patient makes a private request with the companion out of the room and a qualified interpreter attending, the companion consents, both steps are recorded in the chart, and using the companion is appropriate. The most tempting wrong answer is accepting her preference stated beside him, which compromises independent choice.',
   why: [
     'Correct. Section 1557 requires a private request, adult absent, qualified interpreter present, agreement, documentation, and appropriate reliance.',
     'Allows coercion risk; consent to an accompanying adult cannot be requested with that adult present or without a qualified interpreter.',
     "No self-attestation replaces qualification; fluency alone does not meet Section 1557's accompanying-adult exception.",
     'Staff who are not qualified interpreters, qualified translators, or qualified bilingual staff cannot serve as interpreters for limited-English patients.'
   ],
   cue: 'Accompanying adult under 1557: private request, interpreter present, adult absent, agreement, documented, appropriate.',
   refs: [
     'COM-13',
     'COM-12'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC15',
   fk: 'FK9',
   cog: 3,
   diff: 3,
   concept: 'qualified-interpreter',
   sec: 'prof-communication',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0183',
   lec: 'prof',
   type: 'mcq',
   fmt: 'not',
   pbox: {
     patient: 'Male, 29 years old',
     cc: '"Small dark spot on my lower molar." (2 weeks)',
     hx: [
       'No medical conditions; no medications; NKDA',
       'Last dental visit 8 months ago'
     ],
     findings: [
       'BP 118/76, pulse 68',
       'Tooth 19: shallow occlusal dentin caries; asymptomatic',
       'Plan: routine occlusal composite restoration'
     ]
   },
   stem: 'Across the informed-consent disclosure standards used by states, which item is generally NOT required to be disclosed before this routine restoration?',
   choices: [
     'The diagnosis and purpose of the proposed restoration',
     'Remote risks commonly recognized in simple dental procedures',
     'Any known risk of serious bodily injury or death',
     'Reasonable alternatives, including declining treatment, and their risks'
   ],
   answer: 1,
   fixed: false,
   ex: 'Although states differ on patient-oriented, practitioner-oriented, hybrid, or subjective disclosure standards, every standard requires sharing material information plus serious injury or fatal risks whenever known, along with diagnosis, proposed treatment, reasonable alternatives including no treatment, and their risks and benefits. Remote risks of simple procedures understood by the profession to be remote are generally excluded. The most tempting wrong answer is known severe risk, which must always be shared whenever recognized.',
   why: [
     'Required; informed-consent disclosure includes the diagnosis and nature and purpose of the proposed procedure.',
     'Correct. Across disclosure standards, remote risks understood to be remote for simple procedures are generally excluded.',
     'Required; any recognized risk of severe harm or death must be shared under every state standard.',
     'Required; disclosing reasonable alternatives, including no treatment, along with their risks and benefits is mandatory.'
   ],
   cue: 'Every standard requires material info and known serious risks; remote risks of simple procedures are excluded.',
   refs: [
     'ICR-7',
     'ICR-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'disclosure-elements',
   sec: 'prof-consent',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0184',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 79 years old',
     cc: '"I want my teeth cleaned." (1 month)',
     hx: [
       "Early Alzheimer's; no court guardian",
       'Hypertension; losartan 50 mg; codeine allergy',
       'Assisted living; daughter pays bills'
     ],
     findings: [
       'BP 134/78; teeth 21–28 mild plaque',
       'Grasps fluoride benefits; requests it',
       'Cannot weigh elective ridge-augmentation risks'
     ]
   },
   stem: 'Which statement best characterizes her ability to consent under the sliding-scale model of decision-making capacity?',
   choices: [
     'Having no court guardian guarantees full clinical capacity for both procedures',
     'Confusion about surgical risks removes her capacity for every dental treatment',
     'She may consent to fluoride yet lack capacity for ridge augmentation',
     "Early Alzheimer's disease requires a court to evaluate her clinical capacity"
   ],
   answer: 2,
   fixed: false,
   ex: 'Clinical decision-making capacity is judged by the clinician, is specific to each decision, and operates on a sliding scale: low-risk, clearly beneficial care requires less capacity than high-risk treatment with uncertain benefit. Capacity also differs from legal competence decided by a court, so a legally competent adult can still lack capacity for a complex surgery. The most tempting wrong answer treats the absence of a court guardian as proof of capacity for every intervention.',
   why: [
     'Conflates legal competence with clinical capacity; legal competence never guarantees decision-specific capacity for complex procedures.',
     'Ignores decision specificity; impaired understanding of complex surgery does not erase capacity for simple preventive care.',
     'Correct. Under the sliding-scale model, low-risk beneficial fluoride demands less capacity than high-risk uncertain surgery.',
     'Confuses competence with capacity; courts decide legal competence, whereas clinicians assess decision-specific capacity.'
   ],
   cue: 'Competence is legal (court); capacity is clinical, decision-specific, and scales with risk.',
   refs: [
     'ICR-14',
     'ICR-13'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'capacity-four-abilities',
   sec: 'prof-capacity',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0185',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 5 years old',
     cc: `Father: "Won't fix baby teeth." (2 months)`,
     hx: [
       'Healthy; NKDA; full dental insurance',
       'Lives two blocks away',
       'Warned 6 weeks ago: infection, treatment, access'
     ],
     findings: [
       'Pulse 96, afebrile; no facial swelling',
       'Tooth K: deep caries, parulis, nocturnal pain'
     ]
   },
   stem: 'The father offers to sign an informed refusal form releasing liability. Under AAPD guidance, what should the dentist do?',
   choices: [
     'File the signed refusal and take no further action regarding tooth K',
     "Extract tooth K over his objection because pain threatens the child's health",
     'Document the refusal and report suspected dental neglect to proper authorities',
     'Wait for exfoliation before acting, because primary teeth lack long-term significance'
   ],
   answer: 2,
   fixed: false,
   ex: 'Under AAPD guidance, dental neglect is the willful failure of a parent, despite adequate access to care, to pursue treatment needed for function and freedom from pain and infection. Here, the insured father living nearby was already informed of the condition, needed treatment, and scheduling access, yet refuses care for a painful, infected tooth. The most tempting wrong answer is accepting the signed refusal alone, but informed refusal never eliminates the duty to report suspected dental neglect.',
   why: [
     'Ignores neglect duties; signing a refusal form never excuses the dentist from meeting professional standards or reporting suspected neglect.',
     'Overrides parental consent without meeting emergency-exception conditions; the legal parent is present, and suspected neglect calls for reporting.',
     "Correct. With prior notification, adequate access, pain, and infection, willful refusal meets AAPD's definition of reportable dental neglect.",
     'Neglects active infection and nocturnal pain; leaving an infected primary tooth untreated harms function and comfort.'
   ],
   cue: 'Informed + access + willful failure with pain/infection = reportable dental neglect, despite signed refusal.',
   refs: [
     'ICR-10',
     'ABU-7',
     'ICR-17'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'informed-refusal',
   sec: 'prof-consent',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0186',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 36 years old',
     cc: '"Cold water zings my lower back tooth." (3 weeks)',
     hx: [
       'Asymptomatic HIV infection; allergic rhinitis',
       'Bictegravir/emtricitabine/tenofovir alafenamide daily; loratadine PRN'
     ],
     findings: [
       'BP 118/74 mm Hg; pulse 68 bpm',
       'Occlusal caries, tooth 19; normal pulp testing'
     ]
   },
   stem: 'Citing sincere fear of infecting staff, the dentist restricts her filling to a hospital. Under Title III of the Americans with Disabilities Act, as construed in Bragdon v. Abbott, what must support a direct-threat refusal?',
   choices: [
     "The dentist's sincere, good-faith belief in an infection risk",
     'Objective, scientific evidence of a significant risk',
     "A professional dental association's policy favoring hospital referrals",
     'Written consensus from the dental staff declining in-office treatment'
   ],
   answer: 1,
   fixed: false,
   ex: "In Bragdon v. Abbott, the Supreme Court held that refusing care as a direct threat under Title III of the Americans with Disabilities Act must rest on objective, scientific evidence of significant risk available to the dentist and profession, not on a good-faith belief. The tempting wrong answer is the dentist's sincere belief, but good faith alone cannot establish a direct threat; the Court vacated and remanded so the lower court could weigh the scientific record rather than finding the dentist liable itself. Note that the Court also treated HIV as a physical impairment from infection and found that patient's HIV limited reproduction without deciding per se disability, while discounting a 1991 professional dental association policy as not coming from a public health authority.",
   why: [
     'Good-faith belief is insufficient under Bragdon v. Abbott; a direct-threat claim requires objective, scientific evidence rather than personal conviction.',
     'Correct. Under Title III of the Americans with Disabilities Act as construed in Bragdon v. Abbott, a direct-threat refusal must rest on objective, scientific evidence of significant risk available to the profession.',
     'Bragdon discounted a professional dental association policy because it came from a professional body rather than a public health authority; separately, referring solely for HIV is unethical.',
     "Staff consensus without scientific risk data does not meet Title III's direct-threat test, and the American Dental Association Code calls for treatment decisions on the same basis as other patients."
   ],
   cue: 'Bragdon direct threat: objective science, not good-faith belief or association policy.',
   refs: [
     'RM-14',
     'ETH-22'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC45',
   fk: 'FK9',
   cog: 3,
   diff: 3,
   concept: 'hiv-patient-treatment',
   sec: 'prof-ethics',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0187',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 29 years old',
     cc: '"My lower wisdom tooth hurts when chewing." (4 days)',
     hx: [
       'Mild asthma; albuterol inhaler PRN',
       'No drug allergies; nonsmoker'
     ],
     findings: [
       'BP 122/76 mm Hg; pulse 74 bpm',
       'Assistant nicks finger; blood enters tooth 32 socket'
     ]
   },
   stem: "Under the ADA Code, how should the dentist manage the patient's exposure and the assistant's role as source?",
   choices: [
     'Tell and refer him now; encourage the assistant to cooperate',
     'Tell and refer him now; compel assistant testing under the Code',
     'Test the assistant first; tell and refer him only if positive',
     'Tell him at post-op; encourage the assistant to cooperate'
   ],
   answer: 0,
   fixed: false,
   ex: "Under Code 2.E, whenever a patient may have been exposed to blood or potentially infectious material in the office, the dentist must immediately inform the patient of the need for postexposure evaluation and refer the patient right away to a qualified practitioner, regardless of bloodborne status. Because a staff member rather than the dentist is the source, Code 2.E directs the dentist to urge cooperation from that employee during the patient's evaluation. The tempting wrong answer is compelling assistant testing under the Code, but only when the dentist is the source does Code 2.E require sharing status and submitting to testing; staff consent and employee exposures fall separately under OSHA's Bloodborne Pathogens standard and state law.",
   why: [
     'Correct. Code 2.E requires immediate notice and referral for the exposed patient, and when a staff member is the source, encouraging that person to cooperate.',
     'Telling and referring right away is required, but Code 2.E does not compel a staff member to test; employee testing consent is governed by law, not this professional code.',
     'Delays patient notice and conditions it on test results; Code 2.E applies regardless of bloodborne pathogen status.',
     "Encouraging cooperation is correct, but waiting until the post-op visit breaks Code 2.E's duty to inform and refer immediately."
   ],
   cue: 'Patient exposed to staff blood: tell now, refer now, encourage staff cooperation.',
   refs: [
     'ETH-16'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC45',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'patient-exposure-duty',
   sec: 'prof-ethics',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0188',
   lec: 'prof',
   type: 'mcq',
   fmt: 'least',
   stem: 'A patient asks why some record releases require her signature while others do not. Under HIPAA, which of the following disclosures is LEAST likely to require her valid written authorization?',
   choices: [
     'Sending visit dates to her employer to complete a leave form',
     'Mailing a third-party paid cosmetic-whitening advertisement to patients',
     'Sharing psychotherapy notes stored in her integrated health record',
     'Sending bitewings to a periodontist for referral treatment'
   ],
   answer: 3,
   fixed: false,
   ex: "Under HIPAA, a practice may disclose protected health information without written authorization for its own billing, operations, or care—and to another provider for that provider's treatment activities, such as sending bitewings to a periodontist on referral. The other three uses fall outside treatment, payment, and operations and require valid written authorization. The tempting wrong answer is the employer leave form, which sounds routine to patients, yet employment documentation is not treatment, payment, or operations and still needs written authorization.",
   why: [
     'Employment leave forms are not treatment, payment, or operations, so HIPAA requires a valid written authorization before disclosure.',
     'Non-face-to-face marketing (not a nominal promotional gift or current-drug refill reminder) requires valid written authorization under HIPAA, and must note if a third party pays.',
     'HIPAA explicitly requires a valid written authorization to disclose psychotherapy notes outside narrow exceptions.',
     "Correct. Sharing radiographs with another provider for treatment activities is permitted without written authorization under HIPAA's treatment rule."
   ],
   cue: 'Specialist referral is treatment (no auth); leave forms, paid ads, and psychotherapy notes need auth.',
   refs: [
     'HPA-4',
     'HPA-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'employer-request-authorization',
   sec: 'prof-privacy',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0189',
   lec: 'prof',
   type: 'mcq',
   fmt: 'except',
   stem: 'A patient with a $920 unpaid balance requests mailed paper copies of her dental chart rather than a summary. Under HIPAA, a reasonable, cost-based fee may include each of the following EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Labor spent copying the requested chart pages',
     'Paper supplies used to produce the copies',
     'Staff time to search and retrieve the chart',
     'Postage required to mail the copied packet'
   ],
   answer: 2,
   fixed: false,
   ex: "HIPAA's right-of-access fee rule limits a practice to a reasonable, cost-based fee drawn from a closed list: copying labor, supplies for paper (or requested portable media), postage if mailed, and preparing an agreed-upon summary or explanation. Search and retrieval time is not on that permitted list, so charging for it violates federal HIPAA rules. The tempting wrong answer is copying labor, which sounds like general staff time, yet labor strictly for copying is permitted whereas searching and retrieving the chart is not. Her unpaid balance is no reason to refuse the copies: non-payment is not among HIPAA's grounds for denying access.",
   why: [
     "Copying labor for requested paper or electronic records is explicitly allowed in HIPAA's reasonable, cost-based fee.",
     "Paper supplies used to create requested paper copies are explicitly allowed under HIPAA's fee rule.",
     "Correct. Search and retrieval costs are not included in HIPAA's closed list of permitted cost-based fee items.",
     'Postage is explicitly allowed when the patient requests that the copies be mailed.'
   ],
   cue: 'HIPAA copy fee allows copy labor, supplies, postage, agreed summary—never search and retrieval.',
   refs: [
     'HPA-13',
     'HPA-12'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC46',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'records-copy-unpaid-balance',
   sec: 'prof-records',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0190',
   lec: 'prof',
   type: 'mcq',
   stem: "On April 1, 2026, an office receives a patient's written request for a copy of her dental record. On April 28, it sends her a written reason for delay and an expected completion date. On May 25, staff propose a second 15-day extension. Under federal HIPAA, what is the latest date allowed to act?",
   choices: [
     'May 1',
     'May 31',
     'June 15',
     'June 30'
   ],
   answer: 1,
   fixed: true,
   ex: 'Under federal HIPAA, a practice must act on a right-of-access request within 30 days—here, May 1 (April has 30 days, so April 1 plus 30 days is May 1). Because the office sent a timely written reason and expected date on April 28 (day 27), it validly invoked the single allowed extension of up to 30 more days, setting a final deadline of May 31. The tempting wrong answer is June 15, which wrongly adds the proposed second 15-day extension; HIPAA permits only one extension on an access request. State laws may require a shorter turnaround. A 2026 final rule cuts the first period to 15 days, with compliance required from July 19, 2027.',
   why: [
     'Uses only the initial 30-day deadline and ignores the valid April 28 written extension sent within those first 30 days.',
     'Correct. April 1 plus 30 days is May 1, and one timely written 30-day extension pushes the federal ceiling to May 31, with no second extension allowed.',
     'Erroneously grants the proposed second 15-day extension; HIPAA explicitly limits right-of-access delays to a single extension.',
     'Confuses the right-of-access clock (30 plus 30 days) with the 60-day initial clock plus 30-day extension used for amendment and accounting requests.'
   ],
   cue: 'HIPAA clocks: access 30+30 (one extension); amendment/accounting 60+30.',
   refs: [
     'HPA-12',
     'HPA-14',
     'HPA-15'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK9',
   cog: 3,
   diff: 3,
   concept: 'access-request-deadline',
   sec: 'prof-privacy',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0191',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 51 years old',
     cc: '"My lower filling broke yesterday." (1 day)',
     hx: [
       'Controlled type 2 diabetes; metformin 500 mg daily',
       'No known drug allergies; nonsmoker'
     ],
     findings: [
       'BP 124/78 mm Hg; pulse 70 bpm',
       'Composite placed on tooth 19; typed "tooth 30" in electronic record'
     ]
   },
   stem: 'The visit ended without a patient complaint or legal notice. Under AAPD recordkeeping guidance, how should this error be corrected?',
   choices: [
     'Add a separate clarifying entry in the record',
     'Edit the original note to replace tooth 30 with 19',
     'Delete the signed entry and enter a clean replacement note',
     'Secure the record unchanged and omit any correcting entry'
   ],
   answer: 0,
   fixed: false,
   ex: 'AAPD recordkeeping guidance advises correcting an electronic dental record by adding a separate clarifying or correcting entry rather than altering or removing the original note; this is professional guidance rather than a statute, though it reflects the standard medicolegal approach. The tempting wrong answer is securing the record without adding any entry, which applies only after a patient complaint, notice letter, or pending legal action. Because no dispute or claim exists here, the inaccuracy should be openly corrected with a separate entry.',
   why: [
     'Correct. With no complaint or pending legal action, AAPD guidance directs clinicians to correct electronic records using a separate clarifying or correcting entry.',
     'Overwriting the original note alters the existing record rather than preserving an audit trail through a separate correcting entry.',
     'Removing the signed entry obscures the chart history instead of documenting the correction separately.',
     'Freezing the chart with zero additions is reserved for after a complaint, notice letter, or pending legal action—not routine pre-claim charting errors.'
   ],
   cue: 'Electronic error before any claim: separate clarifying entry. After a claim: lock and touch nothing.',
   refs: [
     'REC-3',
     'RM-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC44',
   fk: 'FK9',
   cog: 2,
   diff: 1,
   concept: 'secure-chart-after-claim',
   sec: 'prof-risk',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0192',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 34 years old',
     cc: '"I need a checkup; no pain." (1 year)',
     hx: [
       'Well-controlled asthma; albuterol inhaler PRN',
       'Brings a calm dog in a vest; task not obvious'
     ],
     findings: [
       'BP 116/72 mm Hg; pulse 66 bpm',
       'Receptionist reports mild dog allergies; routine exam planned'
     ]
   },
   stem: 'Under Title III of the Americans with Disabilities Act, which action by the front-desk staff is permitted?',
   choices: [
     'Ask the patient to describe her disability for the chart',
     'Require official certification papers before entering the operatory',
     'Decline the visit because the receptionist is allergic to dogs',
     'Ask what task the dog is trained to perform'
   ],
   answer: 3,
   fixed: false,
   ex: "A dental office is a place of public accommodation under Title III of the Americans with Disabilities Act. When a dog's trained task is not obvious, staff may ask only two questions: whether the dog is needed due to a disability, and which specific trained task it performs. The tempting wrong answer is declining due to the receptionist's allergy, because staff allergies or discomfort around dogs cannot justify refusing a service animal; staff also may not ask about the disability itself or demand certification papers.",
   why: [
     "Staff are prohibited from asking about the nature or details of the person's disability under Title III rules.",
     'Title III forbids requiring medical records, special identification, or training certification documents for a service dog.',
     'Staff allergies or fear cannot justify denying access or refusing care to a patient using a service animal.',
     'Correct. When the task is not obvious, Title III allows staff to ask whether the dog is needed due to a disability and which specific trained task it performs.'
   ],
   cue: 'Service dog not obvious? Ask only 2 things: needed for disability? What task trained?',
   refs: [
     'RM-15',
     'RM-13'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC45',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'patient-selection-discrimination',
   sec: 'prof-ethics',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0193',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 42 years old',
     cc: '"My back tooth started throbbing yesterday." (1 day)',
     hx: [
       'Traveler; regular dentist is out of state',
       'Hypertension; amlodipine 5 mg daily'
     ],
     findings: [
       'Calls Friday afternoon; dentist leaving for flight',
       'Localized swelling near tooth 30; no fever'
     ]
   },
   stem: "Under the ADA Code, what is the dentist's ethical duty to the caller?",
   choices: [
     'None, because the caller is not a patient of record',
     "Cancel the flight and personally relieve the caller's pain",
     "Make reasonable arrangements for the caller's emergency care",
     'Treat the caller today and retain him as a patient of record'
   ],
   answer: 2,
   fixed: false,
   ex: 'Code 4.B obligates dentists to make reasonable arrangements for emergency care both for patients of record and, when consulted in an emergency, for patients not of record. That duty does not necessarily require treating the person personally, so canceling the flight is unnecessary as long as reasonable arrangements are made. The tempting wrong answer is assuming no duty applies to a non-patient of record, but Code 4.B explicitly includes callers who are not patients of record. Note that the Code binds American Dental Association members professionally and is not itself a statute.',
   why: [
     'Code 4.B specifically extends the duty to make reasonable emergency-care arrangements to patients not of record who consult the dentist in an emergency.',
     'Overstates the duty; Code 4.B calls for reasonable arrangements, not necessarily personal treatment by the dentist.',
     'Correct. Even for someone not of record, Code 4.B obligates the dentist to make reasonable arrangements for emergency care.',
     'Even if treated personally in an emergency, the dentist must return a patient with a regular dentist unless the patient expressly prefers otherwise.'
   ],
   cue: 'Code 4.B: emergency caller not of record still gets reasonable arrangements—not necessarily you personally.',
   refs: [
     'ETH-23'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC45',
   fk: 'FK9',
   cog: 1,
   diff: 1,
   concept: 'emergency-care-arrangements',
   sec: 'prof-ethics',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0194',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 19 years old',
     cc: '"My orthodontist wants a tooth pulled for braces." (2 weeks)',
     hx: [
       'No medical conditions; takes no daily medications',
       'Dr. Lee is her regular general dentist',
       'Referred by Dr. Patel, orthodontist, for tooth 12'
     ],
     findings: [
       'BP 112/70 mm Hg; pulse 68 bpm',
       'Tooth 12 erupted; brackets placed; no dentist preference stated'
     ]
   },
   stem: 'Once the oral surgeon completes the extraction of tooth 12, whom does the ADA Code direct the surgeon to return her to?',
   choices: [
     'Dr. Patel, the referring orthodontist',
     'Dr. Lee, her dentist of record',
     'No one; only advise her about future care',
     'Whichever dentist has the next open recall'
   ],
   answer: 0,
   fixed: false,
   ex: 'Under Code 2.B, once care is completed, a specialist must return the patient to the referring dentist unless the patient expressly prefers otherwise; the dentist of record comes second, only when there is no referring dentist. Here, Dr. Patel referred her and she expressed no contrary preference, so she returns to Dr. Patel. The tempting wrong answer is Dr. Lee, the regular general dentist, because students expect care to default to the general dentist; however, the Code places the referring dentist ahead of the dentist of record.',
   why: [
     'Correct. With no contrary preference expressed by the patient, Code 2.B directs the specialist to return her to the referring dentist first.',
     'Under Code 2.B, the specialist returns the patient to the dentist of record only if there is no referring dentist.',
     'Simply advising the patient when further dental care is needed applies only when there is neither a referring dentist nor a dentist of record.',
     "Choosing an unrelated provider ignores Code 2.B's return hierarchy when a referring dentist exists and no alternate preference is stated."
   ],
   cue: 'Code 2.B order: express patient preference -> referrer -> dentist of record -> tell patient if more care needed.',
   refs: [
     'ETH-11'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC42',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'referral-and-return',
   sec: 'prof-referral',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0195',
   lec: 'prof',
   type: 'mcq',
   stem: "A 57-year-old dentist develops a progressive neurological condition causing fine hand tremor that might endanger patients or staff during surgery. Under the ADA Code, what is the dentist's ethical obligation regarding continued practice?",
   choices: [
     'Stop practicing dentistry completely and permanently close the clinic',
     'Continue unrestricted practice until a patient is actually harmed',
     'Inform every scheduled patient of the specific medical diagnosis',
     'Limit practice using qualified medical advice to safe areas'
   ],
   answer: 3,
   fixed: false,
   ex: 'Under Advisory Opinion 2.D.1 of the ADA Code, a dentist who develops a disease or impairment that might endanger patients or staff must consult a qualified physician or other authority and limit practice to areas that do not pose a risk, monitoring the condition and adding restrictions as needed. The tempting wrong answer is stopping practice completely, but the Code does not require abandoning all dental practice or telling every patient the diagnosis—it calls for tailoring activities safely on qualified advice. Remember that the ADA Code governs membership conduct (censure, suspension, or expulsion) and is separate from state licensing-board law.',
   why: [
     'Overstates Advisory Opinion 2.D.1; the Code does not require stopping practice altogether, only limiting activities to areas that do not endanger patients or staff.',
     'Waiting for patient harm violates the ethical duty to limit endangering activities once advised by a qualified physician or other authority.',
     'Advisory Opinion 2.D.1 does not require disclosing the personal medical diagnosis to every scheduled patient.',
     'Correct. Advisory Opinion 2.D.1 directs the dentist to consult a qualified physician or other authority, restrict practice to safe areas, and monitor the condition.'
   ],
   cue: 'Code 2.D.1 self-impairment: consult qualified physician, limit to safe areas, monitor—not automatic retirement.',
   refs: [
     'ETH-15',
     'ETH-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC42',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'impaired-colleague',
   sec: 'prof-referral',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0196',
   lec: 'prof',
   type: 'mcq',
   stem: 'A dentist joins a practice in a state that requires only documenting the oral informed consent discussion in the chart. Under AAPD guidance, which statement about using a written consent form is most accurate?',
   choices: [
     'It establishes valid consent once the patient signs it',
     'It is required by federal law before restorative care',
     'It is advisable to reduce miscommunication liability',
     'It replaces the oral discussion as the essential step'
   ],
   answer: 2,
   fixed: false,
   ex: 'AAPD treats written consent as documentation of the oral discussion, required by most states and still advisable even where state law mandates only charting the conversation, because it best lowers liability from miscommunication. The tempting wrong answer is that it establishes valid consent once signed, yet AAPD notes a signature alone does not necessarily constitute informed consent. No federal law mandates written consent forms for routine dental care, and the oral discussion remains the essential element of the consent process.',
   why: [
     'Confuses the signature with consent itself; AAPD states signing a consent form does not necessarily establish valid informed consent.',
     'Misstates the legal authority; whether written consent is mandated varies by state rather than coming from federal law.',
     'Correct. Even without a state mandate, AAPD advises written consent as the best way to lower liability from miscommunication.',
     "Reverses AAPD's core principle; the oral discussion, rather than completing a form, is the essential element of consent."
   ],
   cue: 'State rules vary; no mandate still favors written consent to cut miscommunication risk.',
   refs: [
     'ICR-1',
     'ICR-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'consent-is-a-process',
   sec: 'prof-consent',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0197',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 42 years old',
     cc: '"My lower left tooth hurts when I bite" (3 weeks)',
     hx: [
       'Controlled hypertension; lisinopril 10 mg daily',
       'Mild seasonal rhinitis',
       'Consent discussed and signed for a crown on tooth 19'
     ],
     findings: [
       'Tooth 19 fractures subgingivally; nonrestorable',
       'Dentist extracts tooth 19 mid-visit without updated consent',
       'Uneventful extraction; normal healing'
     ]
   },
   stem: 'Under general U.S. tort law, performing the extraction despite sound clinical technique exposes the dentist to which legal outcome?',
   choices: [
     'Battery for exceeding the scope of consent',
     'Negligence for incomplete disclosure during consent',
     'No claim, because the extraction met standards',
     'No claim, because crown consent covered the change'
   ],
   answer: 0,
   fixed: false,
   ex: 'Under general U.S. tort doctrine, consent covers only the procedure discussed, so extracting a tooth when consent covered only a crown goes beyond the consented scope and constitutes battery. Battery is an unauthorized touching that requires no proof of substandard surgical technique. The tempting wrong answer is negligence for incomplete disclosure, which applies when a clinician obtains consent for the performed procedure but fails to share the information needed to choose among options.',
   why: [
     'Correct. Going beyond what the patient agreed to is unauthorized touching, legally battery, even when performed properly.',
     'Confuses two distinct tort theories; negligence addresses consent obtained without adequate disclosure, whereas this extraction exceeded the agreed procedure.',
     'Assumes sound technique bars liability; battery does not require proof that the treatment was clinically substandard.',
     'Overextends prior consent; informed consent covers only the discussed treatment and must be updated before a different procedure.'
   ],
   cue: 'Beyond consent scope = battery (even if done well). Missing risk talk = negligence.',
   refs: [
     'ICR-9',
     'ICR-8',
     'RM-8'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'consent-scope-change',
   sec: 'prof-consent',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0198',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 54 years old',
     cc: 'EMS reports: "Unresponsive after crash; heavy oral bleeding" (30 minutes)',
     hx: [
       'Penicillin allergy',
       'No surrogate reachable; wallet card ID only'
     ],
     findings: [
       'Urgent bleeding control began without prior consent',
       'Two hours later, he is awake, alert, and oriented',
       'Additional definitive repair is now recommended'
     ]
   },
   stem: 'Under AMA Opinion 2.1.1, what must the dentist do next before starting the additional repair?',
   choices: [
     'Proceed now because emergency status covers follow-up care',
     'Inform him promptly and obtain consent for ongoing care',
     'Locate a surrogate to approve the finished urgent care first',
     'Record the initial treatment and defer consent to discharge'
   ],
   answer: 1,
   fixed: false,
   ex: 'AMA Opinion 2.1.1 allows urgent treatment to start without prior consent only while the patient cannot participate and no surrogate is available. Once the emergency passes and the patient can decide, the clinician must inform him at the earliest opportunity and obtain consent before ongoing treatment. The tempting wrong choice is proceeding under emergency status, which wrongly extends a narrow exception to a now-oriented patient facing additional care.',
   why: [
     'Overextends the exception; AMA allows starting urgent care without consent only while the patient cannot participate, not afterward.',
     'Correct. AMA Opinion 2.1.1 calls for informing the patient promptly and securing consent before providing ongoing treatment.',
     'Defers to a surrogate unnecessarily; the patient is now alert and oriented and can make his own decision.',
     'Delays disclosure too long; informing the patient and getting consent for ongoing care cannot wait until discharge.'
   ],
   cue: 'Emergency exception starts care only; once awake, explain and get consent for what comes next.',
   refs: [
     'ICR-12'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'emergency-exception',
   sec: 'prof-consent',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0199',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 72 years old',
     cc: 'Nurse reports: "Winces chewing soft food" (2 weeks)',
     hx: [
       'Advanced dementia; amlodipine 5 mg daily',
       'No advance directive or prior wishes documented',
       'Court-appointed guardian serves as surrogate',
       'No family knows his values'
     ],
     findings: [
       'BP 128/76 mm Hg; cannot answer questions',
       'Teeth 18, 19: deep caries, periapical radiolucencies'
     ]
   },
   stem: "Under AMA Opinion 2.1.2, what standard should guide the guardian's choice between root canal therapy and extraction?",
   choices: [
     "Substituted judgment using average seniors' preferences",
     'The option the guardian would choose for himself',
     'Automatic deferral to an ethics committee first',
     'Best interest weighing benefit, burden, and pain'
   ],
   answer: 3,
   fixed: false,
   ex: "Under AMA Opinion 2.1.2, substituted judgment comes first when a patient's own preferences and values are known, but here there is no directive, no documented wish, and no family who knows what he wanted. When a patient's wishes are neither known nor reasonably inferable, the surrogate uses the best-interest standard, weighing benefits, burdens, pain, and quality of life for this individual. The tempting wrong answer is substituted judgment using average seniors' preferences, which replaces the patient's own unknown values with a generic assumption.",
   why: [
     "Misapplies substituted judgment; that standard requires the patient's own known or inferable preferences, not typical preferences of peers.",
     'Substitutes personal bias; a surrogate must not base the choice on what the surrogate would personally want.',
     'Triggers consultation without cause; AMA reserves ethics committees for missing surrogates, disputes, or decisions departing from standards.',
     'Correct. With unknown and uninferable wishes, AMA directs the surrogate to weigh benefit, burden, pain, and quality of life.'
   ],
   cue: 'Known wishes -> substituted judgment. Unknown wishes -> best interest (benefit, burden, pain).',
   refs: [
     'ICR-15',
     'ICR-16'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'surrogate-substituted-judgment',
   sec: 'prof-capacity',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0200',
   lec: 'prof',
   type: 'mcq',
   fmt: 'not',
   stem: 'Regarding minor consent to dental care in the United States, which statement is NOT accurate?',
   choices: [
     'Emancipated minors assume responsibility for their own health care',
     'Mature minor consent statutes exist in every U.S. state',
     'Granting emancipation usually involves a court order',
     'Any age threshold for minor consent varies across states'
   ],
   answer: 1,
   fixed: false,
   ex: "Laws governing minors' capacity to consent vary from state to state, and none of the self-consent categories is present in every state's statutes. Mature minor rules apply only in some states to minors meeting statutory capacity criteria, making the claim that every state enacts them inaccurate. The tempting wrong pick is that emancipation usually involves a court order, which accurately reflects the general pattern even though exact criteria differ by state.",
   why: [
     "Accurate under AAPD guidance; emancipated minors consent independently without a parent's approval and oversee their own care.",
     'Correct. Mature minor exceptions exist only in some states, and no minor self-consent category appears in every state.',
     'Accurate general rule; although criteria vary by state, emancipation typically requires a court order.',
     'Accurate legal principle; no single age of consent is national because minor-consent laws differ by state.'
   ],
   cue: 'Minor self-consent rules (emancipated, mature, age) are all state-by-state; none is in every state.',
   refs: [
     'ICR-20'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'emancipated-minor',
   sec: 'prof-capacity',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0201',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 5 years old',
     cc: 'Mother reports: "Her back tooth has a dark spot" (1 month)',
     hx: [
       'Healthy; no medications or allergies',
       'Previous prophylaxis went well',
       'Mother consented to restorative care for tooth T'
     ],
     findings: [
       'Child is calm, cooperative, and holds mouth open easily',
       'Mouth prop placed solely to help rest her jaw'
     ]
   },
   stem: 'Under AAPD behavior guidance best practices, how should the dental team handle informed consent for the mouth prop?',
   choices: [
     'Document protective stabilization consent before use',
     'Obtain a separate written form mandated by AAPD',
     'Get stabilization consent if the parent exits first',
     'Skip stabilization consent since she is compliant'
   ],
   answer: 3,
   fixed: false,
   ex: 'AAPD specifically excludes placing a mouth prop in a compliant child from the definition of protective stabilization, so stabilization consent is unnecessary here. The tempting wrong choice is documenting protective stabilization consent before use, which applies whenever protective stabilization is actually performed, whether or not a restrictive device is used. Likewise, AAPD observes that separate detailed written forms increase awareness of stabilization risks rather than mandating those forms for every case.',
   why: [
     'Misclassifies the prop; AAPD states a mouth prop used in a compliant child does not count as protective stabilization.',
     "Overstates AAPD's position; AAPD notes separate detailed written forms increase parental awareness but does not mandate them.",
     'Confuses a charting item with the trigger; parental exclusion reasons are documented only when protective stabilization actually occurs.',
     'Correct. AAPD does not treat a mouth prop in a compliant child as protective stabilization requiring that consent.'
   ],
   cue: 'Mouth prop in a compliant child != protective stabilization.',
   refs: [
     'ICR-22'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC13',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'behavior-guidance-consent',
   sec: 'prof-capacity',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0202',
   lec: 'prof',
   type: 'mcq',
   stem: "Two weeks after extracting tooth 30, a dentist receives an attorney's notice letter alleging nerve injury and spots an omitted probing note in the electronic chart. Under AAPD recordkeeping guidance, what should the dentist do?",
   choices: [
     "Add a separate clarifying electronic entry with today's date",
     'Secure the chart as it stands without making any changes',
     'Remove the incomplete electronic entry and type a new one',
     'Print the note, strike errors with one line, and initial'
   ],
   answer: 1,
   fixed: false,
   ex: 'Once a patient complaint arrives or the dentist learns of pending legal action, AAPD says no changes should be made to the record, and risk-management guidance advises securing the chart untouched because any alteration damages the defense. The tempting wrong answer is adding a separate clarifying electronic entry, which is the proper method for routine corrections only before a complaint or claim arises. Deleting entries or converting an electronic note to a crossed-out printout also improperly alters an active medicolegal record.',
   why: [
     'Applies the routine electronic correction rule too late; once a notice letter arrives, no chart changes should be made.',
     'Correct. After a complaint or notice of pending legal action, secure the chart unaltered because changes hurt the defense.',
     "Replaces the existing entry improperly; altering or rewriting a chart after a legal notice severely harms the dentist's defense.",
     'Uses the paper correction rule on an electronic record after legal notice, violating the no-alteration rule.'
   ],
   cue: 'Notice letter or complaint arrives = freeze the chart; zero edits.',
   refs: [
     'REC-3',
     'RM-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC46',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'record-correction',
   sec: 'prof-records',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0203',
   lec: 'prof',
   type: 'mcq',
   stem: "Under AAPD recordkeeping guidance, which practice properly maintains a patient's dental chart?",
   choices: [
     "Adding the author's initials or name to each entry",
     "Combining siblings' visits in one shared family chart",
     "Writing subjective impressions of a parent's demeanor",
     'Omitting acknowledgment of the privacy notice receipt'
   ],
   answer: 0,
   fixed: false,
   ex: "AAPD specifies that every chart entry should identify the person making the note with their initials or name, keeping the record authentic and linked to its author. The tempting wrong answer is combining siblings' visits in one family chart, which violates AAPD's rule that each patient must have an individual dental record. Charts must also stay objective and retain the patient's privacy-notice receipt acknowledgment.",
   why: [
     "Correct. AAPD says every entry needs its author's name or initials.",
     'Violates the individual-record rule; AAPD specifies that every patient should have a separate dental record.',
     'Conflicts with objectivity; AAPD states the dental record must remain accurate, legible, and objective rather than opinionated.',
     'Drops a core item; AAPD lists the Notice of Privacy Practices acknowledgment as part of the record.'
   ],
   cue: 'One patient, one objective chart; every note names or initials its author.',
   refs: [
     'REC-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC46',
   fk: 'FK9',
   cog: 1,
   diff: 1,
   concept: 'record-components',
   sec: 'prof-records',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0204',
   lec: 'prof',
   type: 'mcq',
   stem: 'A dental office issued a Notice of Privacy Practices on March 1, 2019, and it was last in effect on March 1, 2022. Under HIPAA, what is the earliest date the office may discard that notice?',
   choices: [
     'March 1, 2025',
     'March 1, 2027',
     'March 1, 2028',
     'March 1, 2029'
   ],
   answer: 2,
   fixed: true,
   ex: 'Under 45 CFR 164.530(j)(2), HIPAA requires retaining Privacy Rule documentation, including written acknowledgments and past Notices of Privacy Practices, for 6 years after creation or final effective date, picking the later date. Six years after creation (March 1, 2019) is March 1, 2025, whereas 6 years after the date last in effect (March 1, 2022) is March 1, 2028, so the later date controls. The tempting wrong answer is March 1, 2025, which forgets the later-date rule; note also that clinical dental chart retention is governed separately by each jurisdiction.',
   why: [
     'Counts 6 years from creation (2019 + 6 = 2025), overlooking that the later date—when last in effect—controls.',
     "Retains the notice only 5 years past March 1, 2022 (2022 + 5 = 2027), falling 1 year short of HIPAA's 6-year rule.",
     'Correct. 2022 + 6 = 2028 is later than 2019 + 6 = 2025, satisfying 6 years from whichever date is later.',
     "Counts 7 years past March 1, 2022 (2022 + 7 = 2029), adding an extra year beyond HIPAA's 6-year requirement."
   ],
   cue: 'HIPAA paperwork: 6 years from creation OR last in effect—pick the later date.',
   refs: [
     'HPA-20',
     'REC-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC46',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'record-retention',
   sec: 'prof-records',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0205',
   lec: 'prof',
   type: 'mcq',
   stem: 'A dental practice hires an outside IT company to store and back up electronic patient charts containing protected health information. Under HIPAA, what must be in place before any charts are transferred?',
   choices: [
     'Written authorization signed by each active patient',
     'Verbal pledge to safeguard the uploaded chart files',
     'Written vendor contract signed after initial upload',
     'Written contract setting allowed uses of the data'
   ],
   answer: 3,
   fixed: false,
   ex: "An outside IT vendor storing electronic charts maintains protected health information on the practice's behalf, making it a business associate under HIPAA. Prior to transmitting data, the practice needs written assurances inside a business associate contract defining allowable and required uses and blocking impermissible ones. The tempting wrong answer is written authorization from every patient, which HIPAA does not require for routine health care operations such as data backup.",
   why: [
     'Confuses a vendor contract with patient authorization; HIPAA lets practices handle health care operations without individual written authorizations.',
     'Relies on an informal promise; HIPAA requires satisfactory assurance documented in a written business associate contract.',
     'Misses the timing requirement; the written business associate contract must be executed before transferring protected health information.',
     'Correct. A business associate needs a written contract beforehand establishing permitted and required uses and disclosures.'
   ],
   cue: 'Outside vendor with PHI = written BAA BEFORE sharing, not patient forms or afterthoughts.',
   refs: [
     'HPA-2',
     'HPA-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'business-associate',
   sec: 'prof-privacy',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0206',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 38 years old',
     cc: '"My lower wisdom teeth ache" (2 months)',
     hx: [
       'Mild asthma; albuterol as needed',
       'Sister will drive her home'
     ],
     findings: [
       'Tooth 17 extracted under sedation',
       'Patient drowsy; unable to converse'
     ]
   },
   stem: "The sister asks for post-extraction instructions and the patient's complete medical history. Under HIPAA, what should the dentist do?",
   choices: [
     'Withhold all details until a written authorization is signed',
     'Give post-extraction instructions and her complete medical history',
     'Share only post-extraction instructions needed for home care',
     'Delay home-care instructions until the patient fully recovers'
   ],
   answer: 2,
   fixed: false,
   ex: "When a patient is incapacitated—such as still sedated in recovery—HIPAA permits the dentist to use professional judgment about the patient's best interest and share with an involved family member only the protected health information directly relevant to that person's role in care. Post-extraction care instructions are directly relevant to the sister driving her home, whereas unrelated medical history is not. The tempting wrong answer is delaying instructions until she recovers, which leaves the caregiver uninformed even though HIPAA explicitly allows relevant sharing during temporary incapacity without written authorization.",
   why: [
     'HIPAA allows family-involvement disclosures without written authorization, unlike uses such as marketing that require one.',
     "Sharing her complete medical history exceeds what is directly relevant to the sister's role in post-extraction care.",
     'Correct. While the patient is incapacitated, the dentist may use professional judgment to share only relevant caregiving details.',
     'Delaying instructions is unnecessary because HIPAA permits best-interest sharing of relevant care details during incapacity.'
   ],
   cue: 'Patient incapacitated: use best-interest judgment, share only care-relevant details, no written form needed.',
   refs: [
     'HPA-9',
     'HPA-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'family-involvement',
   sec: 'prof-privacy',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0207',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 4 years old',
     cc: '"His front teeth are brown" (6 months)',
     hx: [
       'First dental visit',
       'Lives 2 hours away; no car',
       'No known drug allergies'
     ],
     findings: [
       'Rampant decay, maxillary primary incisors',
       'Mild gingivitis; no swelling'
     ]
   },
   stem: 'The mother says she thought baby teeth did not need fillings. Under AAPD guidance on dental neglect, what should the dentist do first?',
   choices: [
     'Explain the decay, needed care, and how to access treatment',
     'Report suspected dental neglect based on the extensive decay',
     'Reschedule for routine recall once she buys reliable transit',
     'Have her sign a refusal form before giving care options'
   ],
   answer: 0,
   fixed: false,
   ex: "Under AAPD guidance, dental neglect involves willful failure despite adequate access, and a parent is considered negligent only after being properly told the condition's nature and extent, the specific treatment needed, and how to obtain it. Lack of knowledge and transportation barriers must be separated from willful failure, and severe early childhood caries alone is not neglect. The tempting wrong answer is reporting immediately for extensive decay, which confuses disease severity with informed, willful inaction. AAPD guidance is professional policy, and statutory definitions of neglect vary by state.",
   why: [
     'Correct. Before considering neglect, the dentist must inform the caregiver about the decay, required care, and access options.',
     'Extensive caries alone does not meet the AAPD definition without prior counseling, access, and willful failure.',
     'Postponing counseling leaves the parent uninformed and fails to help her address the transportation barrier.',
     'Refusal cannot come before the parent has been informed about the condition, needed treatment, and care options.'
   ],
   cue: 'Rampant decay alone is not neglect: educate on extent, care, and access before labeling failure willful.',
   refs: [
     'ABU-7',
     'ABU-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC45',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'dental-neglect-definition',
   sec: 'prof-abuse',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0208',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 81 years old',
     cc: '"My lower denture feels loose" (1 month)',
     hx: [
       'Advanced dementia; son is legal proxy',
       'Hypertension; missed medication refills',
       'Left-knee osteoarthritis'
     ],
     findings: [
       'Unkempt, dry mucosa; wrist bruises',
       'Shifting explanations from the son'
     ]
   },
   stem: 'State law mandates reporting suspected elder abuse. The dentist suspects the son of neglect and abuse and reports to adult protective services. Under HIPAA, what about telling the son?',
   choices: [
     "Obtain the son's signed authorization before reporting",
     'Inform the son promptly because he is the legal proxy',
     'Prove the abuse occurred before notifying any agency',
     'Skip informing the son when he may be the abuser'
   ],
   answer: 3,
   fixed: false,
   ex: "When disclosing adult abuse or neglect to an authorized government agency under HIPAA, a provider generally must promptly inform the patient (or personal representative), except when doing so risks serious harm or when the personal representative is reasonably believed responsible for the abuse or neglect and notice would not be in the patient's best interest. Here the dentist suspects the son, who is the proxy, of neglect (missed essential care and hygiene) and abuse, so notice may be withheld. The tempting wrong answer is promptly informing the son because of his proxy status, which overlooks that exception. Mandatory reporting itself is governed by state law, and NIA notes reporters need not prove abuse.",
   why: [
     'HIPAA permits disclosure to an authorized agency without authorization when state law requires reporting.',
     'Although HIPAA normally calls for prompt notice, an exception covers a proxy reasonably suspected of the abuse.',
     'Reporters do not need to prove abuse before reporting; investigators determine what occurred.',
     'Correct. HIPAA allows withholding notice when the personal representative is suspected of abuse and notice harms best interest.'
   ],
   cue: 'Adult abuse report: normally tell the patient, EXCEPT if it risks harm or the proxy is the suspected abuser.',
   refs: [
     'HPA-11',
     'HPA-22',
     'ABU-8',
     'ABU-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC45',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'elder-abuse-reporting',
   sec: 'prof-abuse',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0209',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 34 years old',
     cc: '"Need a new dentist" (2 months)',
     hx: [
       'Deaf since childhood; uses sign language',
       'Type 1 diabetes; insulin pump',
       'Lives with hearing husband'
     ],
     findings: [
       'Multiple restorations; light calculus',
       'BP 120/76 mmHg'
     ]
   },
   stem: "When scheduling her new-patient medical history, a private dental office asks her to bring her husband to interpret. Under the Americans with Disabilities Act, what is the office's obligation?",
   choices: [
     'Provide a qualified sign language interpreter for the visit',
     'Require her husband to attend as her accompanying interpreter',
     'Skip providing an aid because private offices are exempt',
     'Limit interpreter access only to emergencies or surgery'
   ],
   answer: 0,
   fixed: false,
   ex: "Under Title III of the Americans with Disabilities Act, a private health care office serving the public is a place of public accommodation and must provide auxiliary aids for effective communication. For a patient who uses sign language, an interpreter is generally needed when taking a medical history, and the office cannot require the patient to bring someone to interpret. The tempting wrong answer is requiring her husband, but an accompanying adult may interpret only under narrow circumstances such as the patient's own request—never because the office demands it.",
   why: [
     "Correct. An interpreter is generally required for a sign-language user's medical history, and the office must provide it.",
     'Covered entities may never require a patient to bring an accompanying adult or family member to interpret.',
     'Private health care offices serving the public fall under Title III as places of public accommodation.',
     'Interpreter access is not limited to emergencies; taking a routine medical history generally calls for one.'
   ],
   cue: 'Americans with Disabilities Act Title III: office provides the aid; never force the patient to bring an interpreter.',
   refs: [
     'COM-14',
     'RM-13'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC15',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'deaf-patient-interpreter',
   sec: 'prof-communication',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0210',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 82 years old',
     cc: '"My bridge feels rough" (3 weeks)',
     hx: [
       'Mild hearing loss; lip-reads',
       'Atrial fibrillation; apixaban',
       'Lives independently; drives himself'
     ],
     findings: [
       'Chipped porcelain, tooth 19',
       'Mild plaque along gingival margins'
     ]
   },
   stem: 'During the consultation, he struggles to hear while the dentist types facing the monitor. According to NIA guidance, which adjustment best improves communication?',
   choices: [
     'Raise voice volume sharply while finishing the chart notes',
     'Keep speaking from behind the chair using simpler words',
     'Face him at eye level and speak in a normal tone',
     'Call him by a warm nickname and cut off long answers'
   ],
   answer: 2,
   fixed: false,
   ex: 'For patients with hearing loss, NIA advises speaking clearly in a normal tone and facing the person directly at eye level so they can read lips and catch visual clues. NIA also advises not talking while typing or with your back turned, avoiding familiar terms like "dear," and letting patients finish without interruption. The tempting wrong answer is raising voice volume sharply, which distorts speech sounds and can sound angry while leaving the dentist facing away. This guidance is recommended practice, not law.',
   why: [
     'Shouting distorts speech sounds and can seem angry; typing while talking also blocks visual cues.',
     'Speaking from behind the chair prevents face-to-face contact, lip-reading, and visual cues.',
     'Correct. Eye-level face-to-face contact supports lip-reading, and a normal tone keeps speech clear.',
     'NIA recommends formal address by default and warns that interrupting reduces what patients reveal.'
   ],
   cue: 'Older adult hearing loss: normal tone, eye level, face to face—never shout or talk while typing.',
   refs: [
     'COM-16',
     'COM-15'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC15',
   fk: 'FK9',
   cog: 2,
   diff: 1,
   concept: 'older-patient-communication',
   sec: 'prof-communication',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0211',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 47 years old',
     cc: '"My gums bleed when brushing" (4 months)',
     hx: [
       'Smokes 1 pack cigarettes daily',
       'Controlled hypertension; losartan',
       'Says he is not ready to quit'
     ],
     findings: [
       'Generalized 4 to 5 mm pockets',
       'Moderate subgingival calculus'
     ]
   },
   stem: "Using the 5 R's for an unmotivated smoker, the dentist asks what might get in the way of quitting, such as work stress or coworkers who smoke. Which component is this?",
   choices: [
     'Relevance',
     'Roadblocks',
     'Rewards',
     'Repetition'
   ],
   answer: 1,
   fixed: false,
   ex: "In the 5 R's for tobacco users not ready to quit, Roadblocks focuses on barriers to quitting, such as stress or social triggers. The tempting wrong answer is Relevance, which explores why stopping matters personally to the patient. Rewards highlights benefits of quitting, Risks covers negative consequences of tobacco use, and Repetition means repeating the intervention at every visit with an unmotivated patient.",
   why: [
     'Relevance asks why quitting would matter personally, not what obstacles stand in the way.',
     'Correct. Stress and coworkers who smoke are barriers to quitting, which defines Roadblocks.',
     'Rewards addresses positive benefits of stopping, whereas the prompt asks about obstacles.',
     'Repetition means delivering the motivational message again at future visits with unmotivated patients.'
   ],
   cue: "5 R's: Relevance (why me), Risks (harms), Rewards (benefits), Roadblocks (barriers), Repetition (each visit).",
   refs: [
     'BEH-11'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC15',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'tobacco-5as-5rs',
   sec: 'prof-behavior',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0212',
   lec: 'prof',
   type: 'mcq',
   stem: 'After root canal therapy on tooth 19, a patient develops persistent pain despite an apparently standard obturation, and the alleged error is not obvious. To prove a breach of the standard of care in a malpractice claim, what does the plaintiff generally need?',
   choices: [
     'Proof of an unexpected bad outcome alone',
     'Res ipsa loquitur to infer the breach directly',
     'A federal statute defining ordinary dental care',
     'Testimony from a qualified expert witness'
   ],
   answer: 3,
   fixed: false,
   ex: 'When an alleged clinical error is not obvious, establishing the standard of care and showing a breach generally requires qualified expert witness testimony. The tempting wrong answer is res ipsa loquitur, which lets breach be inferred without an expert only in obvious errors such as a retained surgical sponge. Negligence cannot be inferred from a bad result alone, and dental malpractice is governed by state civil tort law rather than a federal statute.',
   why: [
     'An unfavorable result by itself does not prove negligence or breach of ordinary care.',
     'Res ipsa loquitur applies to obvious errors like a retained sponge, not subtle clinical outcomes.',
     'Dental malpractice is state civil tort law, so no federal statute defines the standard of care.',
     'Correct. Non-obvious errors require an expert witness to establish the standard and any breach.'
   ],
   cue: 'Obvious error: res ipsa loquitur. Non-obvious error: expert witness needed to prove breach.',
   refs: [
     'RM-3',
     'RM-2',
     'RM-1',
     'RM-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC44',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'res-ipsa-loquitur',
   sec: 'prof-risk',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0213',
   lec: 'prof',
   type: 'mcq',
   stem: 'A patient treated at age 10 had an extraction injury recognized that same day, and years later asks whether the claim is time-barred. Under the usual framework for a minor plaintiff, when does the state statute of limitations begin?',
   choices: [
     'Once the patient becomes an adult',
     'On the original date of treatment',
     'When a parent first complains aloud',
     'Only if hidden damage appears later'
   ],
   answer: 0,
   fixed: false,
   ex: 'Malpractice limitation periods are determined individually by each state; while the clock generally begins on the treatment date, an exception for minors delays starting the clock until adulthood. The tempting wrong answer is the original date of treatment, which is the general rule for adults rather than minors. The discovery rule addresses injuries whose basis could not be discovered in time, which does not fit an injury recognized the same day, and exact age and year limits depend on state law.',
   why: [
     'Correct. Under the minority exception, the limitation clock does not begin until the patient reaches adulthood.',
     'Date of treatment is the general starting point for adults, but minority delays it.',
     "A parent's verbal complaint does not trigger the start of a minor's limitation period.",
     'Waiting for hidden damage reflects the discovery rule, which is unnecessary for an injury recognized immediately.'
   ],
   cue: 'State clock: usually starts at treatment; minors wait until adulthood; hidden errors wait for discovery.',
   refs: [
     'RM-6',
     'RM-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC44',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'statute-of-limitations-discovery',
   sec: 'prof-risk',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0214',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Male, 54 years old',
     cc: '"My new crown hurts" (3 weeks)',
     hx: [
       'Bruxism; wears nightguard',
       'Controlled asthma; budesonide inhaler',
       'Penicillin allergy'
     ],
     findings: [
       'High occlusion on tooth 30',
       'No fracture or periapical radiolucency'
     ]
   },
   stem: 'The patient threatens a malpractice suit. His dentist weighs waiving the unpaid balance versus letting the insurer settle a claim. Under federal NPDB rules, which statement is accurate?',
   choices: [
     'An insurer reports a settlement only if malpractice is proven',
     'An insurer has 90 days to submit a required settlement report',
     'Waiving an outstanding debt is not a reportable payment',
     'A dentist has no right to dispute an inaccurate report'
   ],
   answer: 2,
   fixed: false,
   ex: 'Under 45 CFR part 60, waiving an outstanding debt is not treated as a payment and therefore does not require an NPDB report. By contrast, an insurer that pays a malpractice settlement must report it to both the NPDB and the appropriate state licensing board(s) within 30 days, and a settlement payment creates no presumption that malpractice occurred. The tempting wrong answer is that insurers report only when malpractice is proven, which confuses reporting with liability. Reported practitioners also receive a copy and may dispute report accuracy.',
   why: [
     'Insurers must report malpractice settlement payments even without proof of malpractice, and payment creates no presumption of malpractice.',
     'The federal submission deadline for reportable malpractice payments and board actions is 30 days, not 90 days.',
     'Correct. Federal NPDB regulations exclude waiving an unpaid balance from reportable malpractice payments.',
     'Practitioners routinely receive a copy of any filed report and have the right to dispute its accuracy.'
   ],
   cue: 'NPDB: debt waiver is NOT a payment; insurer settlements report within 30 days with no presumption of fault.',
   refs: [
     'RM-10',
     'RM-11',
     'RM-12'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC44',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'npdb-queries',
   sec: 'prof-risk',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0215',
   lec: 'prof',
   type: 'mcq',
   fmt: 'except',
   stem: 'Each of the following complies with federal DEA rules for controlled substances EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Keeping required office controlled-substance inventories at least 2 years for inspection',
     'Filling refill four on July 12 for a Schedule III order issued January 5',
     'Delivering a written Schedule II order 5 days after an emergency oral order',
     'Issuing three 28-day Schedule II orders if allowed, later ones carrying earliest-fill dates'
   ],
   answer: 1,
   fixed: false,
   ex: 'Schedule III and IV prescriptions have two separate federal limits: no more than five refills and no filling or refilling more than six months after the issue date. Six months after January 5 is July 5, so filling refill four on July 12 is seven days late even though fewer than five refills were used. The tempting wrong answer is the three 28-day Schedule II orders, which total 84 days—within the 90-day federal maximum when state law allows and the later orders list earliest-fill dates. Two years is the federal minimum retention for required controlled-substance records (states may require longer), and emergency oral Schedule II orders allow 7 days for written follow-up.',
   why: [
     'Complies: required controlled-substance inventories and records must be kept at least 2 years for DEA inspection and copying.',
     'Correct. Six months after January 5 is July 5; refilling on July 12 violates the 6-month limit despite being refill four.',
     'Complies: after an emergency oral Schedule II order limited to the emergency period, a written order is due within 7 days.',
     'Complies: three 28-day orders total 84 days (under the 90-day cap) when permitted by state law with earliest-fill dates on later orders.'
   ],
   cue: 'Schedule III/IV: 5 refills OR 6 months from issue—whichever comes first. Schedule II split: up to 90 days. Records: 2 years.',
   refs: [
     'RM-17',
     'RM-18',
     'RM-19',
     'RM-20'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC44',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'dea-prescription-rules',
   sec: 'prof-risk',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0216',
   lec: 'prof',
   type: 'mcq',
   pbox: {
     patient: 'Female, 48 years old',
     cc: '"My gums are still sore" (2 weeks)',
     hx: [
       'Controlled hypertension (lisinopril 10 mg daily)',
       'Hygienist recall visit authorized while dentist-owner was off site'
     ],
     findings: [
       'Healing gingival laceration near tooth 30',
       'Probing depths 2–3 mm'
     ]
   },
   stem: 'The state permits this preventive service under general supervision. The hygienist negligently caused the laceration while acting within her job duties. Under FDI World Dental Federation policy and respondeat superior, which statement describes the dentist-owner?',
   choices: [
     'Retains care responsibility and can face vicarious liability',
     'Retains care responsibility but cannot face vicarious liability',
     'Transfers care responsibility but can face vicarious liability',
     'Transfers care responsibility and cannot face vicarious liability'
   ],
   answer: 0,
   fixed: true,
   ex: "Under FDI policy (an international professional statement, not a law), general supervision lets the dentist authorize care without being present, yet clinical responsibility stays with the dentist at every supervision level. Separately, under the tort doctrine of respondeat superior, an employer or supervising dentist can be held vicariously liable for an employee's negligent act committed within the scope of employment. The most tempting wrong answer accepts that care responsibility remains while denying vicarious liability because the dentist was absent, but physical absence does not block respondeat superior when the injury happens during assigned work. Each state's dental practice act decides which tasks are delegable and under which level of supervision.",
   why: [
     'Correct. FDI policy keeps responsibility for patient care with the dentist under general supervision, and respondeat superior allows vicarious liability for negligence during job duties.',
     'Wrongly treats physical absence as a shield from vicarious liability; respondeat superior depends on whether the negligent act occurred within employment duties, not room presence.',
     'Assumes valid delegation shifts clinical responsibility to the hygienist, contradicting FDI policy that the supervising dentist keeps responsibility for care under every level.',
     'Mistakes general supervision rules for a liability waiver; neither FDI policy nor respondeat superior transfers care responsibility or bars employer liability here.'
   ],
   cue: 'Delegation moves the task, never responsibility; scope-of-employment negligence can still reach the employer.',
   refs: [
     'PM-1',
     'PM-2',
     'RM-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC47',
   fk: 'FK9',
   cog: 3,
   diff: 2,
   concept: 'supervision-levels',
   sec: 'prof-practice',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-prof-0217',
   lec: 'prof',
   type: 'mcq',
   stem: 'An ADA-member dentist pays a local magazine a flat monthly fee for promotional ads; every statement is factually true. Under the ADA Code of Professional Conduct, which proposed advertisement violates the Code?',
   choices: [
     'Mailing practice announcements directly to local residents',
     'Listing exam fees despite a stricter component society code',
     'Posting a negative HIV test result without further context',
     'Running repeated ads announcing newly added evening hours'
   ],
   answer: 2,
   fixed: false,
   ex: "Paying a flat fee for advertising does not violate the ADA Code's ban on split fees, so the ethical test here is whether an ad is materially false or misleading. Under Advisory Opinion 5.F.5, promoting a negative HIV test without explaining what that test means scientifically misleads by omission unless a clear disclaimer notes the result cannot guarantee current HIV-free status. The most tempting wrong answer is listing exam fees against a stricter component society code, but the ADA Code makes false or misleading content the sole ethical standard and notes that differently worded local codes conflict with it. Remember that the ADA Code binds only ADA members and is not a law; state dental boards regulate advertising separately.",
   why: [
     'Permitted: the ADA Code allows dentists to advertise or solicit patients in any communication medium as long as the message is not false or misleading.',
     'Permitted under the ADA Code: false or misleading content is the sole ethical standard, so a stricter component society code conflicts with the ADA Code.',
     'Correct. Omitting what a negative HIV test means scientifically creates a misleading omission unless a disclaimer clarifies it cannot guarantee current HIV-free status.',
     "Permitted: truthful announcements of evening hours meet the sole standard, and paying a flat magazine fee avoids the Code's prohibition on split fees."
   ],
   cue: 'True facts still mislead without context; HIV-negative ads need a non-guarantee disclaimer.',
   refs: [
     'ETH-27',
     'ETH-38',
     'ETH-40'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC55',
   fk: 'FK9',
   cog: 2,
   diff: 2,
   concept: 'fee-splitting-advertising',
   sec: 'prof-practice',
   added: '2026-12-27',
   checked: null
 },
];

const cases = [
  { id: "c-prof-0001", units: ["prof"],
    box: {"patient":"Female, 15 years old","cc":"\"My lower left back tooth has been killing me for four days.\"","hx":["No medical conditions","Ibuprofen 400 mg as needed, bought over the counter, last dose this morning","Last dental visit 14 months ago at this office (new-patient examination)","No known drug allergies","Lives with her mother, who has sole legal custody after a divorce (copy of the custody order in the chart); 10th grade; plays club soccer","Brought today by her maternal grandmother, who drives her to most appointments; no written authorization from the mother for the grandmother is on file"],"findings":["BP 112/70, pulse 92, temperature 98.8 °F","Tooth 19: large carious lesion extending into the furcation; tender to percussion; no swelling","Periapical radiograph, tooth 19: caries reaching the pulp and the furcation; apical radiolucency on the mesial and distal roots","The dentist and the patient agree that tooth 19 is not restorable; the plan is extraction today","The mother is at work and can be reached by phone","The patient says she wants the tooth \"out today\", and that she cried through a filling at another office last year and \"hated every second\""]},
    stim: [], items: ["b-prof-0101", "b-prof-0102", "b-prof-0103", "b-prof-0173"], beats: {}, added: ADDED, checked: { on: '2026-12-22', by: 'verify', round: 2 } },

  { id: "c-prof-0002", units: ["prof"],
    box: {"patient":"Male, 6 years old","cc":"Mother: \"He fell off the couch and hit his mouth.\" (yesterday evening)","hx":["Attention-deficit/hyperactivity disorder","Methylphenidate extended-release 18 mg each morning","Missed his last two recall appointments; last seen 11 months ago with no caries","No known drug allergies","Lives with his mother, her boyfriend and a 2-year-old sister; first grade"],"findings":["Brought by his mother; her boyfriend waits in the reception area","Pulse 104; temperature 98.6 °F; quiet, looks at his mother before answering and does not say how he was hurt","Tooth E displaced palatally and mobile; tooth F intact; fresh 1 cm laceration of the upper lip; torn maxillary labial frenum","Bruises on both cheeks: purple on the left, yellow-green on the right","Upper left arm, seen when he takes off his jacket: two opposing curved rows of small bruises forming an oval; intercanine distance measured at 3.5 cm","Asked again later, the mother says he fell at the playground"]},
    stim: [], items: ["b-prof-0105","b-prof-0106","b-prof-0107","b-prof-0108"], beats: {}, added: ADDED, checked: R3 },

  { id: "c-prof-0003", units: ["prof"],
    box: {"patient":"Female, 68 years old","cc":"\"I don't want you to pull my tooth.\" (in Spanish, as translated by her grandson; lower right pain for 2 weeks)","hx":["Type 2 diabetes; hypertension","Metformin 1,000 mg twice daily; amlodipine 5 mg daily","Last dental visit 6 years ago, in another country","Allergy: sulfa drugs (rash)","Speaks Spanish; reads and speaks little English; finished fourth grade","Lives alone, pays her own bills and takes the bus to her appointments; her daughter lives in another state"],"findings":["BP 142/86, pulse 80, temperature 99.1 °F; random blood glucose by fingerstick 168 mg/dL","Tooth 30: fractured to the gingiva with recurrent caries; tender to percussion; localized buccal swelling, no fever","Periapical radiograph, tooth 30: caries into the pulp chamber; 5 mm apical radiolucency on the distal root","The dentist judges tooth 30 nonrestorable","The practice accepts Medicaid; the front-desk receptionist speaks some Spanish and has no interpreter training","Her 12-year-old grandson came with her and offers to translate"]},
    stim: [], items: ["b-prof-0109", "b-prof-0174", "b-prof-0111", "b-prof-0112", "b-prof-0113"], beats: {}, added: ADDED, checked: { on: '2026-12-22', by: 'verify', round: 2 } },

  { id: "c-prof-0004", units: ["prof"],
    box: {"patient":"Male, 44 years old","cc":"\"My gums bleed when I brush, and my old dentist retired.\" (3 months)","hx":["HIV infection, diagnosed 2015; hyperlipidemia","Bictegravir/emtricitabine/tenofovir alafenamide (Biktarvy®) one tablet daily; atorvastatin 20 mg daily","Last dental cleaning 2 years ago","No known drug allergies","Smokes 1 pack a day for 25 years; says he has been \"thinking about quitting sometime in the next few months\" but has not picked a date","Warehouse shift supervisor; lives with his partner"],"findings":["BP 128/82, pulse 76","Labs from his physician last month: HIV viral load undetectable; CD4 count 720 cells/µL; platelets 240,000/µL","Generalized 4-6 mm probing depths with bleeding on probing; heavy subgingival calculus","Radiographs: generalized horizontal bone loss to the middle third of the roots","Plan: scaling and root planing in four quadrants","He wrote his HIV status on the health history form and asks who will see it"]},
    stim: [], items: ["b-prof-0114","b-prof-0115","b-prof-0116","b-prof-0117"], beats: {}, added: ADDED, checked: R3 },

  { id: "c-prof-0005", units: ["prof"],
    box: {"patient":"Female, 52 years old","cc":"\"My insurance didn't pay what you told me it would, and I'm not paying the rest.\" (2 weeks)","hx":["Hypertension","Lisinopril 10 mg daily","Tooth 3: crown preparation 3 weeks ago, provisional crown on temporary cement; tooth 14: pulpectomy and temporary restoration 2 weeks ago, canals not yet obturated","Allergy: penicillin (hives)","Nonsmoker; works as a paralegal"],"findings":["Balance of $1,840 after her insurer paid less than the estimate; she told the front desk on the phone today that she will not pay it","She posted a one-star online review of the practice yesterday","Her next appointment, to finish tooth 14, is in 5 days; she reports no pain today","The dentist tells the office manager he no longer wants to treat her"]},
    stim: [], items: ["b-prof-0118","b-prof-0119","b-prof-0120","b-prof-0121","b-prof-0122"], beats: {}, added: ADDED, checked: R1x2 }
];

module.exports = { items, cases };
