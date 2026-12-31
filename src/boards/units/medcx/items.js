const ADDED = '2026-10-13';
// The second question for each concept, checked before joining the hub.
const QB03R6 = { on: '2026-12-30', by: 'claude checker x2, stage 4b (verify/qb-03-r5, r6, r6b)', round: 6 };
const SECOND1 = { on: '2026-12-29', by: 'claude checker, stage 4 (verify/medcx-second-r1; twice if high-risk)', round: 1 };
const SECOND2 = { on: '2026-12-29', by: 'claude checker x2, stage 4b (verify/medcx-second-r2)', round: 2 };
const SECOND3 = { on: '2026-12-29', by: 'claude checker x2, stage 4b (verify/medcx-second-r3)', round: 3 };
const QB05C = { on: '2026-12-30', by: 'claude checker x2, stage 4b (verify/qb-05-r3, r3b)', round: 3 };
const QB05D = { on: '2026-12-30', by: 'claude checker x2, stage 4b (verify/qb-05-r4, r4b)', round: 4 };
const BASE = {
  lec: 'medcx', type: 'mcq',
  ov: { inbde: 'DoD2018/CG2026' },
  added: ADDED, checked: null
};

const BASE12 = { ...BASE, added: '2026-12-31' };
const QB12_1 = { on: '2026-12-31', by: 'verify', round: 1 };

const items = [
  { ...BASE, id: 'b-medcx-0101', case: 'c-medcx-0001', phase: 'clear',
    stem: 'Her physician records her ASA Physical Status as III. Which new history item would move her to ASA IV?',
    choices: ['A myocardial infarction 8 months ago',
      'A transient ischemic attack 6 weeks ago',
      'A coronary stent placed 2 years ago',
      'Starting to smoke cigarettes daily'], answer: 1,
    ex: 'ASA IV is severe systemic disease, a constant threat to life, and the ASA lists a myocardial infarction, stroke, TIA or coronary stent within the last 3 months among its examples. The same events more than 3 months ago are ASA III examples. The tempting wrong answer is the older myocardial infarction, which sounds more serious than a TIA but is outside the 3-month window.',
    why: ['A myocardial infarction more than 3 months ago is an ASA III example; only one within the last 3 months is listed under ASA IV.',
      'Correct. A TIA within the last 3 months is one of the ASA IV examples.',
      'A coronary stent placed more than 3 months ago is an ASA III example, not ASA IV.',
      'Current smoking is an ASA II example; it does not raise a patient already at ASA III to ASA IV.'],
    cue: 'ASA IV: MI, stroke, TIA or stent within 3 months; older than 3 months is ASA III.',
    refs: ['ASA-3', 'ASA-4', 'ASA-2'], cc: 'CC8', fk: 'FK6', cog: 3, diff: 2,
    concept: 'asa-status-and-functional-limitation', sec: 'medcx-history-asa',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-10-13',
    checked: { on: '2026-12-20', by: 'verify', round: 2 },
    id: 'b-medcx-0104',
    case: 'c-medcx-0001',
    phase: 'plan',
    stem: 'Under the AHA recommendations, which oral drug, as a single dose 30 to 60 minutes before the extraction, fits her history?',
    choices: [ 'Amoxicillin', 'Clindamycin', 'Cephalexin', 'Azithromycin' ],
    answer: 0,
    ex: 'Her transcatheter aortic valve places her in a high-risk group, and extracting tooth 19 will disturb the gingiva. With no drug allergies, she can take amoxicillin, the AHA’s first-line oral agent. Clindamycin was once an alternative, but the AHA removed it because of serious adverse reactions. Avoid cephalexin and other cephalosporins if penicillin or ampicillin has caused anaphylaxis, angioedema or urticaria.',
    why: [
      'Correct. The AHA recommends a single oral dose of amoxicillin 30 to 60 minutes before extraction when there is no penicillin allergy.',
      'Clindamycin carries a higher risk of serious reactions, including C. difficile infection, so the AHA no longer recommends it for dental prophylaxis.',
      'She has no allergy requiring an alternative such as cephalexin. The AHA advises against cephalosporins when penicillin or ampicillin has caused urticaria, angioedema or anaphylaxis.',
      'Azithromycin is an alternative for patients allergic to penicillin or ampicillin. She reports no drug allergies.'
    ],
    cue: 'When prophylaxis is indicated and there is no drug allergy, choose oral amoxicillin if the patient can swallow it.',
    refs: [ 'IE-2', 'IE-4', 'IE-5', 'IE-6', 'IE-7' ],
    cc: "CC26",
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'ie-prophylaxis-regimen-and-allergy',
    sec: 'medcx-cardio-ie',
    hy: 'The timing, drug choice, allergy history, and removal of clindamycin are commonly tested together.'
  },

  { ...BASE, id: 'b-medcx-0105', case: 'c-medcx-0002', phase: 'dx',
    stem: 'What is the lowest A1C that meets the laboratory criterion for diabetes?',
    choices: ['At least 5.7%', 'At least 6.5%', 'At least 7.0%', 'At least 8.0%'], answer: 1, fixed: true,
    ex: 'An A1C of 6.5% or higher meets the diabetes criterion. A value near 7% is often discussed as an individualized treatment goal, which is the tempting mix-up here.',
    why: ['This is within the prediabetes range, not the diabetes threshold.',
      'Correct. An A1C of 6.5% or higher meets the laboratory criterion for diabetes.',
      'Below 7% is a common treatment goal for many patients; 7.0% is not the diagnostic cutoff.',
      'This higher value also indicates diabetes, but it is not the threshold asked for.'],
    cue: 'A1C 6.5% diagnoses diabetes; the treatment goal is individualized.',
    refs: ['DM-1', 'DM-2'], cc: "CC7", fk: 'FK6', cog: 1, diff: 1,
    concept: 'diabetes-diagnostic-cutoffs', sec: 'medcx-diabetes',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0106', case: 'c-medcx-0002', phase: 'tx',
    stem: 'At a glucose of 58 mg/dL, he is awake and able to swallow. Considering his medical history, which treatment is best?',
    choices: ['Peanut butter crackers and a glass of milk',
      'A can of diet soda, with a recheck in 15 minutes',
      'One tube of glucose gel, with a recheck in 15 minutes',
      'Half a cup of orange juice, with a recheck in 15 minutes'], answer: 2,
    ex: 'His glucose is below 70 mg/dL and he can swallow, so he needs 15 to 20 g of fast carbohydrate, a 15-minute wait and a recheck. His kidney disease changes the choice of carbohydrate: orange juice is high in potassium, so a tube of glucose gel is the better source. The tempting wrong answer is the orange juice, the classic fast sugar, which ignores his CKD.',
    why: ['Fat and protein slow the rise in glucose; hypoglycemia is treated first with fast carbohydrate.',
      'Diet soda contains no sugar, so it does not raise blood glucose.',
      'Correct. One tube of glucose gel gives fast carbohydrate without the potassium load of orange juice, and the 15-minute recheck follows.',
      'Orange juice is a fast carbohydrate, but patients with kidney disease should avoid it because of its potassium.'],
    cue: 'Awake and swallowing: 15 to 20 g of fast carbohydrate, recheck in 15 minutes; with CKD, avoid orange juice.',
    refs: ['DM-3', 'DM-4'], cc: "CC16", fk: 'FK6', cog: 3, diff: 2,
    concept: 'conscious-hypoglycemia-15-15', sec: 'medcx-diabetes',
    hy: 'Recognizing glucose below 70 and choosing oral carbohydrate is a frequent chairside decision.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0107', case: 'c-medcx-0002', phase: 'tx',
    stem: 'After the initial oral-carbohydrate treatment, he becomes less responsive and cannot swallow safely; EMS is being called. Which immediate glucose-raising treatment is appropriate?',
    choices: ['Give 15 to 20 g of oral glucose gel',
      'Inject glucagon 0.5 mg intramuscularly',
      'Inject glucagon 1 mg intramuscularly',
      'Wait for EMS to give intravenous dextrose'], answer: 2,
    ex: 'He cannot swallow safely, so nothing goes by mouth and injectable glucagon is given while EMS is on the way. He weighs 86 kg, so the injection dose is 1 mg; the tempting wrong answer is the 0.5 mg dose, which is for a child under 20 kg.',
    why: ['Nothing is given by mouth to a person who cannot swallow safely.',
      'The 0.5 mg injection dose is for a child weighing under 20 kg.',
      'Correct. An adult or child of 20 kg or more who cannot swallow gets 1 mg of glucagon by injection.',
      'Glucagon is given right away while EMS is on the way; waiting delays the rise in his glucose.'],
    cue: 'Unable to swallow: nothing by mouth; glucagon 1 mg for 20 kg or more, 0.5 mg under 20 kg.',
    refs: ['DM-5'], cc: "CC16", fk: 'FK6', cog: 2, diff: 2,
    concept: 'severe-hypoglycemia-glucagon', sec: 'medcx-diabetes',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0108', case: 'c-medcx-0002', phase: 'tx',
    stem: 'Ten minutes after the glucagon injection, he is awake, answers questions and can swallow again. EMS is still en route. What is the best next step?',
    choices: ['Give a second equal glucagon dose at the 15-minute mark',
      'Give him fast-acting carbohydrate by mouth',
      'Give nothing by mouth until EMS arrives',
      'Lay him flat on his back with his legs raised'], answer: 1,
    ex: 'Once a person treated with glucagon can swallow again, oral carbohydrate is given to keep the glucose up. A second glucagon dose is only for no response after 15 minutes, and he has responded. The tempting wrong answer is to keep nothing by mouth, which applies only while he cannot swallow.',
    why: ['A second equal dose is for no response after 15 minutes; he is awake and swallowing.',
      'Correct. Once he can swallow, oral carbohydrate follows the glucagon.',
      'Nothing by mouth applies while he cannot swallow safely; he now can.',
      'Lying flat on the back is not the advised position after severe hypoglycemia; a drowsy patient is turned on his side to prevent choking.'],
    cue: 'After glucagon: give oral carbohydrate once swallowing returns; repeat glucagon only for no response at 15 minutes.',
    refs: ['DM-3', 'DM-5'], cc: "CC16", fk: 'FK6', cog: 3, diff: 2,
    concept: 'hypoglycemia-emergency-escalation', sec: 'medcx-emergencies',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },
  { ...BASE, id: 'b-medcx-0109', case: 'c-medcx-0003', phase: 'plan',
    stem: 'Under the 2017 ACC/AHA adult categories, how is his repeated pressure of 172/98 mm Hg classified?',
    choices: ['Elevated blood pressure', 'Stage 1 hypertension', 'Stage 2 hypertension', 'Hypertensive crisis'], answer: 2,
    ex: 'The 2017 ACC/AHA categories use the more severe of the systolic and diastolic values; 172 systolic is in stage 2. The tempting wrong answer is stage 1, which fits a lower systolic or diastolic range.',
    why: ['Elevated pressure requires systolic 120–129 with diastolic below 80.',
      'Stage 1 is 130–139 systolic or 80–89 diastolic; his systolic value is higher.',
      'Correct. A systolic pressure of at least 140 or a diastolic pressure of at least 90 is stage 2.',
      'Crisis is above 180 systolic and/or above 120 diastolic.'],
    cue: 'Use the more severe component; 172 systolic is stage 2.',
    refs: ['BP-1'], cc: 'CC8', fk: 'FK6', cog: 1, diff: 1,
    concept: 'blood-pressure-categories', sec: 'medcx-vitals-bp',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-10-13',
    checked: { on: '2026-12-20', by: 'verify', round: 2 },
    id: 'b-medcx-0111',
    case: 'c-medcx-0003',
    phase: 'clear',
    stem: 'Given his transcatheter pulmonary valve, for which planned procedure does the AHA suggest antibiotic prophylaxis against infective endocarditis?',
    choices: [
      'Placing a removable partial denture',
      'Taking bitewing radiographs',
      'Scaling and root planing',
      'Injecting local anesthetic through noninfected tissue'
    ],
    answer: 2,
    ex: 'His transcatheter pulmonary valve places him in a high-risk group for adverse outcomes from endocarditis. Scaling and root planing involves gingival manipulation, so the AHA suggests prophylaxis. A routine anesthetic injection pierces the mucosa, but Table 4 of the 2021 AHA statement exempts injections through noninfected tissue, along with radiographs and placement of removable appliances.',
    why: [
      'The AHA exempts placement of a removable partial denture from prophylaxis.',
      'Bitewings are dental radiographs, which the AHA excludes from prophylaxis.',
      'Correct. The AHA suggests prophylaxis because scaling and root planing involves the gingiva and he has a prosthetic valve.',
      'Even though the needle penetrates the mucosa, the AHA exempts routine local anesthetic injections through noninfected tissue.'
    ],
    cue: 'In high-risk patients, look for gingival or periapical manipulation or oral mucosal perforation. Exceptions include radiographs, placement of removable appliances and routine anesthetic injections through noninfected tissue.',
    refs: [ 'IE-2', 'IE-4' ],
    cc: 'CC1',
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: 'ie-prophylaxis-procedure-indication',
    sec: 'medcx-cardio-ie'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-10-13',
    checked: { on: '2026-12-20', by: 'verify', round: 2 },
    id: 'b-medcx-0112',
    case: 'c-medcx-0003',
    phase: 'plan',
    stem: 'Apart from his cardiac history, what does the ADA recommend for his knee replacement when planning a routine dental cleaning?',
    choices: [
      'Give amoxicillin before each cleaning to protect the knee',
      'Require orthopedic clearance before each cleaning',
      'Delay cleaning until five years after knee replacement',
      'Omit antibiotic prophylaxis for the knee'
    ],
    answer: 3,
    ex: 'His knee replacement was four years ago, and he reports no complications. The ADA generally advises against routine antibiotics to protect a prosthetic joint during dental care. Amoxicillin may be appropriate for his heart valve, but the knee alone gives no reason to prescribe it. The ADA sets no five-year waiting period for cleaning.',
    why: [
      'The review supporting the ADA guideline found no link between dental care and prosthetic joint infection to justify routine amoxicillin.',
      'His history does not warrant mandatory clearance before each cleaning. If joint surgery caused complications and dental care involves gingival manipulation or a mucosal incision, consult the patient and orthopedic surgeon before considering prophylaxis.',
      'Four years since surgery is no indication for prophylaxis or a routine delay. The ADA favors shared decisions on timing over a fixed waiting period.',
      'Correct. His uncomplicated knee replacement alone does not warrant preventive antibiotics for dental cleaning.'
    ],
    cue: 'A prosthetic joint alone does not warrant routine prophylaxis. After joint surgery complications, discuss planned gingival manipulation or mucosal incision with the patient and orthopedic surgeon before considering antibiotics.',
    refs: [ 'PJ-1', 'PJ-2', 'PJ-3' ],
    cc: 'CC8',
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'prosthetic-joint-prophylaxis',
    sec: 'medcx-prosthetic-joints',
    hy: 'A joint prosthesis is easily confused with the cardiac-valve indication for IE prophylaxis.'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-10-13',
    checked: { on: '2026-12-20', by: 'verify', round: 2 },
    id: 'b-medcx-0114',
    case: 'c-medcx-0004',
    phase: 'plan',
    stem: 'Which plan best addresses clopidogrel use and bleeding control for her extraction?',
    choices: ["Continue clopidogrel; pack and suture the socket and apply pressure","Continue clopidogrel; apply gauze pressure and leave it unsutured","Continue clopidogrel; rely on apixaban dose timing to limit bleeding","Continue clopidogrel; irrigate and let the open socket clot naturally"],
    answer: 0,
    ex: 'Antiplatelet therapy is not stopped for a dental extraction, and stopping clopidogrel early after a stent risks thrombosis, so bleeding is managed at the socket. With apixaban on board too, combine local measures: packing, sutures and pressure. The most tempting wrong answer is gauze pressure with the socket left unsutured, which underuses those measures. Any change to clopidogrel would first go through her cardiologist.',
    why: ["Correct. Clopidogrel continues after her stent, and packing, sutures and pressure give local control with two antithrombotics on board.","Pressure helps, but leaving out packing and sutures underuses local measures in a patient on two antithrombotics.","Timing the visit around apixaban may lower risk but does not replace local hemostasis at the socket.","Leaving an open socket to clot on its own skips the local measures her bleeding risk calls for."],
    cue: 'Two antithrombotics and a stent: keep clopidogrel, then pack, suture and press.',
    refs: [ 'AC-4', 'AC-5', 'AC-3' ],
    cc: 'CC8',
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'antiplatelet-and-coronary-stent',
    sec: 'medcx-bleeding'
  },

  { ...BASE, id: 'b-medcx-0119', case: 'c-medcx-0005', phase: 'plan',
    stem: 'Which analgesic plan after the extraction best fits his kidney disease?',
    choices: ['Ibuprofen alone, at the lowest effective dose for 3 days',
      'Naproxen twice daily, since it is longer acting',
      'Acetaminophen alone, within his total daily limit',
      'Acetaminophen alternated with ibuprofen, both at low doses'], answer: 2,
    ex: "NSAIDs reduce kidney blood flow and can cause acute kidney injury, especially in a person with kidney disease, so they are not his routine dental analgesic, even at a low dose. His low platelet count is a second reason to avoid them, because NSAIDs also affect platelets. KDIGO lists acetaminophen as the potential non-nephrotoxic alternative, with its dose checked against his other medicines. It can hide a fever, so during chemotherapy he should check his temperature first and call oncology about any fever. The tempting wrong answer pairs it with ibuprofen, a common dental regimen that still exposes his kidneys to an NSAID.",
    why: ['Even at a low dose, ibuprofen is nephrotoxic and should not be his routine dental analgesic.',
      'Naproxen is also an NSAID and carries the same kidney risk; a longer action does not make it safer.',
      'Correct. Acetaminophen is the potential non-nephrotoxic alternative, given within his total daily limit from all sources.',
      'Adding ibuprofen brings back the NSAID kidney risk that acetaminophen alone avoids.'],
    cue: 'In CKD, avoid routine NSAIDs, even at low doses or paired with acetaminophen; acetaminophen alone is the alternative.',
    refs: ["CKD-2","CKD-3","CH-12","CH-15"], cc: 'CC8', fk: 'FK8', cog: 2, diff: 2,
    concept: 'ckd-medication-and-analgesic-choice', sec: 'medcx-kidney-liver-endocrine',
    checked: QB05D },

  { ...BASE, id: 'b-medcx-0120', case: 'c-medcx-0006', phase: 'plan',
    stem: 'She has asthma, and aspirin has caused her wheezing before. Which interpretation of today’s episode is best?',
    choices: ['An asthma attack, as she has asthma with a known trigger',
      'An aspirin-induced asthma attack, as aspirin has caused her wheezing before',
      'Poorly controlled asthma, as she needs both a controller and a rescue inhaler',
      'Anaphylaxis, as hives, airway swelling and low blood pressure accompany the wheezing'], answer: 3,
    ex: 'Wheezing alone could be asthma, but she also has hives, a hoarse voice, lip swelling and a blood pressure of 88/54 mm Hg. When bronchospasm comes with laryngeal swelling, the event is anaphylaxis, not asthma. The tempting wrong answer is an asthma attack, because she is known to have asthma.',
    why: ['An asthma attack does not explain her hoarseness, lip swelling, hives and pressure of 88/54 mm Hg.',
      'Nothing in the box says she took aspirin today, and an asthma attack does not explain the hives, airway swelling and low blood pressure.',
      'A controller plus a rescue inhaler is ordinary asthma treatment; control is judged by how often rescue is needed, and it would not explain this episode.',
      'Correct. Bronchospasm with laryngeal swelling is anaphylaxis, not asthma, and the hives and low blood pressure confirm a systemic reaction.'],
    cue: 'Wheezing plus airway swelling, hives or hypotension: anaphylaxis, not asthma.',
    refs: ['RES-1', 'RES-3', 'RES-9'], cc: "CC16", fk: 'FK5', cog: 3, diff: 2,
    concept: 'asthma-control-and-appointment', sec: 'medcx-asthma-copd',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0121', case: 'c-medcx-0006', phase: 'tx',
    stem: 'While the team prepares to treat her, she takes 2 puffs of her own albuterol inhaler. Which statement about albuterol in this episode is best?',
    choices: ['It relieves bronchospasm but does not treat the systemic reaction',
      'It is a slow-acting controller that takes hours to work',
      'It should be avoided because of her aspirin sensitivity',
      'It is enough by itself once the wheezing eases'], answer: 0,
    ex: 'Albuterol is the most effective medicine for relieving acute bronchospasm, so it may ease her wheezing. Her hoarseness, lip swelling, hives and low blood pressure are a systemic reaction that it does not treat. The tempting wrong answer is that albuterol is enough once the wheezing eases, which treats only the asthma-like part of the episode.',
    why: ['Correct. Albuterol relieves acute bronchospasm but does not treat airway swelling, hives or low blood pressure.',
      'Albuterol is a short-acting bronchodilator; the slow controller in her regimen is fluticasone.',
      'Aspirin sensitivity is a reason to avoid aspirin and other NSAIDs, not albuterol.',
      'Easing the wheezing leaves the airway swelling and low blood pressure untreated.'],
    cue: 'Albuterol relieves bronchospasm; it does not treat airway swelling or hypotension.',
    refs: ['RES-7', 'RES-8', 'RES-9'], cc: "CC16", fk: 'FK6', cog: 2, diff: 2,
    concept: 'acute-asthma-rescue', sec: 'medcx-asthma-copd',
    hy: 'Distinguishing a controller from albuterol rescue treatment can change an emergency response.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0122', case: 'c-medcx-0006', phase: 'tx',
    stem: 'Which medicine, dose and route should she receive first for this reaction?',
    choices: ['Diphenhydramine 50 mg by mouth',
      'Epinephrine 0.3 mg intramuscularly in the anterolateral thigh',
      'Methylprednisolone 125 mg intravenously',
      'Epinephrine 0.15 mg intramuscularly in the anterolateral thigh'], answer: 1,
    ex: 'Bronchospasm with laryngeal swelling is anaphylaxis, and epinephrine is the drug of choice. At 64 kg she is in the 30 kg-or-more band, so the dose is 0.3 mg, injected intramuscularly into the anterolateral thigh. The tempting wrong answer is the 0.15 mg dose, which is for a patient of 15 to 30 kg.',
    why: ['An antihistamine by mouth does not treat airway swelling or low blood pressure and is not the first medicine in anaphylaxis.',
      'Correct. At 64 kg she takes the 0.3 mg dose, injected intramuscularly into the anterolateral thigh.',
      'Corticosteroids take hours to act and are not the initial treatment of this reaction.',
      'The 0.15 mg dose is for a patient of 15 to 30 kg; at 64 kg she takes 0.3 mg.'],
    cue: 'Anaphylaxis: epinephrine IM in the thigh, 0.3 mg at 30 kg or more, 0.15 mg at 15 to 30 kg.',
    refs: ['EM-1', 'RES-9', 'RES-8'], cc: "CC16", fk: 'FK8', cog: 2, diff: 2,
    concept: 'anaphylaxis-epinephrine-and-escalation', sec: 'medcx-emergencies',
    hy: 'Early intramuscular epinephrine and EMS activation take priority over antihistamines.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0123', case: 'c-medcx-0006', phase: 'tx',
    stem: 'Fifteen minutes after the injection, her wheezing has eased, her blood pressure is 110/70 mm Hg and the hives persist. EMS is on the way. What role does injectable diphenhydramine have now?',
    choices: ['It should have been given before the epinephrine',
      'It replaces a second epinephrine dose if wheezing returns',
      'It is avoided, since antihistamines worsen bronchospasm',
      'It is an adjunct, now that the acute symptoms are controlled'], answer: 3,
    ex: 'Injectable diphenhydramine is an adjunct to epinephrine and the other standard measures, given after the acute symptoms are controlled, which they now are. It never replaces epinephrine. The tempting wrong answer is using it in place of a second epinephrine dose, which would leave returning airway symptoms untreated.',
    why: ['Diphenhydramine follows epinephrine; it is not given first.',
      'Returning wheezing calls for epinephrine; diphenhydramine is only an adjunct.',
      'Diphenhydramine is a recognized adjunct in anaphylaxis; it does not worsen her bronchospasm.',
      'Correct. Diphenhydramine is an adjunct given after the acute symptoms are controlled, as they are now.'],
    cue: 'Diphenhydramine is an adjunct after epinephrine, once the acute symptoms are controlled.',
    refs: ['EM-1', 'EM-9'], cc: "CC16", fk: 'FK8', cog: 3, diff: 2,
    concept: 'anaphylaxis-epinephrine-and-escalation', sec: 'medcx-emergencies',
    hy: 'Early intramuscular epinephrine and EMS activation take priority over antihistamines.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-10-13',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0124',
    case: 'c-medcx-0007',
    phase: 'plan',
    stem: 'She usually receives lidocaine with epinephrine and nitrous oxide sedation. Which change, if any, does the ADA advise because of pregnancy?',
    choices: [
      'Omit epinephrine from the local anesthetic',
      'Omit nitrous oxide sedation',
      'Omit both epinephrine and nitrous oxide',
      'Keep the usual anesthetic and sedation'
    ],
    answer: 1,
    ex: 'The ADA advises pregnant patients to avoid nitrous oxide exposure. She can receive lidocaine with epinephrine for the repair. Omitting epinephrine as well would add a restriction the ADA does not recommend.',
    why: [
      'Removing epinephrine leaves the nitrous oxide exposure that the ADA advises against.',
      'Correct. She can receive lidocaine with epinephrine, and the ADA advises avoiding nitrous oxide during pregnancy.',
      'Plain lidocaine is an option, but pregnancy alone does not require removing epinephrine.',
      'The usual plan includes nitrous oxide, which the ADA advises avoiding even in the second trimester.'
    ],
    cue: 'Lidocaine with epinephrine is acceptable in pregnancy. Skip nitrous oxide.',
    refs: [ 'PG-1', 'PG-4', 'PG-5' ],
    cc: 'CC8',
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'pregnancy-dental-care-and-medications',
    sec: 'medcx-pregnancy'
  },

  { ...BASE, id: 'b-medcx-0125', case: 'c-medcx-0007', phase: 'plan',
    stem: 'What infection-control approach is appropriate for her chronic hepatitis B?',
    choices: ['Double gloving and a dedicated operatory for her visits',
      'Postponing care until her viral load is undetectable',
      'Standard precautions, with no added isolation measures needed',
      'Contact precautions with a gown for the whole visit'], answer: 2,
    ex: 'Standard precautions apply to every patient, and they are what a patient with hepatitis B needs. The tempting wrong answer adds measures such as double gloving or a dedicated operatory, which are not part of routine dental infection control for hepatitis B.',
    why: ['Double gloving and a dedicated operatory are not required for hepatitis B.',
      'Hepatitis B alone does not require delaying routine dental care.',
      'Correct. Dentists and staff use standard precautions with every patient, including one with hepatitis B.',
      'Contact precautions are added isolation measures; hepatitis B needs only standard precautions.'],
    cue: 'Hepatitis B: standard precautions, as for every patient; no added isolation.',
    refs: ['HEP-1'], cc: "CC51", fk: "FK7", cog: 2, diff: 1,
    concept: 'infectious-disease-precautions-and-pep', sec: 'medcx-infectious',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },
  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-10-13',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0126',
    case: 'c-medcx-0008',
    phase: 'plan',
    stem: 'His hematologist confirms that his sickle cell disease is stable. Which plan best fits the restoration?',
    choices: [
      'A short morning visit, with lidocaine and epinephrine for the injection',
      'A short morning visit, with prilocaine for the injection',
      'One long visit that finishes his remaining dental work',
      'A short morning visit under general anesthesia, to avoid stress'
    ],
    answer: 0,
    ex: 'Stress can trigger a sickle cell crisis, so a short morning visit suits his single restoration. Older advice to avoid vasoconstrictors in sickle cell disease lacks support, and dental experts consider lidocaine with epinephrine appropriate when the disease is stable. Choosing prilocaine to avoid epinephrine overlooks the increased risk of methemoglobinemia, a relative contraindication to prilocaine.',
    why: [
      'Correct. Short, low-stress morning visits suit stable sickle cell disease, and lidocaine with epinephrine is a suitable anesthetic; prilocaine is the one to avoid.',
      'Prilocaine is relatively contraindicated in sickle cell disease because of the risk of methemoglobinemia.',
      'Long, complicated procedures are avoided, since stress is a common trigger of a sickle cell crisis.',
      'General anesthesia is for highly anxious patients who need extensive treatment, not a single restoration.'
    ],
    cue: 'Stable sickle cell disease: short, low-stress morning visits and hydration; avoid prilocaine.',
    refs: [ 'SCD-1', 'SCD-3', 'SCD-4', 'SCD-5' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 2,
    diff: 2,
    concept: 'sickle-cell-dental-planning',
    sec: 'medcx-sickle-transplant'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-10-13',
    checked: { on: '2026-12-20', by: 'verify', round: 2 },
    id: 'b-medcx-0127',
    case: 'c-medcx-0008',
    phase: 'tx',
    stem: 'During the injection, he turns pale, feels nauseated and briefly loses consciousness with a few arm jerks. In a debriefing, the team reviews the ADA’s office emergency mnemonic. Which component immediately follows positioning?',
    choices: [ 'Airway', 'Breathing', 'Circulation', 'Definitive care' ],
    answer: 2,
    ex: 'In the ADA’s P-C-A-B-D mnemonic, C for circulation immediately follows P for positioning. Airway (A) comes third. The letters do not specify the timing of assessments in an unresponsive adult. Follow basic life support guidance without delaying the breathing assessment.',
    why: [
      'Airway corresponds to A, the third letter of the mnemonic.',
      'Breathing is the fourth component. Its place in the mnemonic does not mean the breathing assessment should wait.',
      'Correct. Circulation is the C immediately after P in the ADA mnemonic.',
      'Definitive care is the final component, represented by D.'
    ],
    cue: 'P-C stands for positioning and circulation. Use adult basic life support guidance for the timing of assessments.',
    refs: [ 'EM-4' ],
    cc: "CC16",
    fk: 'FK6',
    cog: 2,
    diff: 2,
    concept: 'office-emergency-sequence-and-cpr',
    sec: 'medcx-emergency-prep'
  },

  { ...BASE, id: 'b-medcx-0128', case: 'c-medcx-0008', phase: 'dx',
    stem: 'The episode began during the injection with pallor and nausea. His arm jerks lasted only seconds, he was awake within 30 seconds, and he had no confusion or weakness afterward. Which event best explains it?',
    choices: ['Hypoglycemia',
      'A stroke',
      'A generalized seizure',
      'Vasovagal syncope'], answer: 3,
    ex: 'Pain and fear around an injection trigger vasovagal syncope, and his pallor and nausea are its warning phase. While a fainted patient is unconscious, brief twitching can occur from reduced blood flow to the brain, and his recovery was rapid and complete. The tempting wrong answer is a generalized seizure, because of the jerks; brief jerking during a faint does not by itself mean a seizure.',
    why: ['Hypoglycemia is considered when recovery from an apparent faint is delayed; he has no diabetes and woke within seconds.',
      'He had no weakness afterward, and his recovery was complete within seconds.',
      'Brief jerking while a fainted patient is unconscious does not by itself mean a seizure, and his recovery was quick and clear.',
      'Correct. A trigger, a warning phase of pallor and nausea, brief twitching while unconscious and a rapid, complete recovery fit vasovagal syncope.'],
    cue: 'Trigger, pallor and nausea, brief twitching and a quick, clear recovery: vasovagal syncope, not a seizure.',
    refs: ['SYN-1', 'SYN-3', 'SYN-6'], cc: "CC16", fk: 'FK6', cog: 3, diff: 3,
    concept: 'vasovagal-syncope-response', sec: 'medcx-emergencies',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-10-13',
    checked: { on: '2026-12-20', by: 'verify', round: 2 },
    id: 'b-medcx-0130',
    case: 'c-medcx-0008',
    phase: 'tx',
    stem: 'He briefly loses consciousness during the injection and recovers. Minutes later, his right arm suddenly weakens and his speech slurs. What should staff do?',
    choices: [
      'Raise his legs and wait for him to recover',
      'Call 911 now',
      'Observe him for 15 minutes, then reassess',
      'Check his glucose, then decide whether to call 911'
    ],
    answer: 1,
    ex: 'The sudden loss of strength in his right arm and his slurred speech are stroke warning signs. Staff should call 911 immediately, even if the symptoms clear. Raising his legs and waiting would delay emergency evaluation by assuming the earlier collapse explains these new symptoms.',
    why: [
      'Staff cannot safely attribute the new weakness and speech changes to a faint. Repositioning must not delay the 911 call.',
      'Correct. Sudden arm weakness on one side and difficulty speaking warrant an immediate 911 call for possible stroke.',
      'Observing him for 15 minutes delays emergency evaluation of two stroke warning signs.',
      'The stroke warning signs alone warrant a 911 call. Staff should not wait for a glucose result.'
    ],
    cue: 'Call 911 immediately for sudden one-sided weakness or trouble speaking, even if symptoms improve.',
    refs: [ 'EM-6' ],
    cc: "CC16",
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'stroke-recognition',
    sec: 'medcx-emergencies'
  },

  { ...BASE, id: 'b-medcx-0133', phase: 'clear',
    pbox: {"patient":"Male, 70 years old","cc":"\"I am here for a cleaning.\" (routine visit)","hx":["Coronary stent placed 2 years ago","Dual-chamber pacemaker for bradycardia","Takes aspirin and atorvastatin","Retired accountant"],"findings":["BP 126/74 mm Hg, pulse 70/min","No fever or oral infection","A routine dental cleaning is planned"]},
    stem: 'Which added finding would place him in an AHA risk group for dental antibiotic prophylaxis?',
    choices: ['A femoral artery bypass with a synthetic graft',
      'A bicuspid aortic valve with mild stenosis',
      'A prior episode of treated infective endocarditis',
      'Mitral valve prolapse with mild regurgitation'], answer: 2,
    ex: 'A prior episode of infective endocarditis is an AHA high-risk category. A peripheral vascular graft, a bicuspid aortic valve and mitral valve prolapse do not qualify, and neither do the coronary stent and pacemaker already in his history.',
    why: ['A peripheral vascular graft does not qualify for IE prophylaxis by itself.',
      'An unrepaired bicuspid aortic valve is not an AHA high-risk category.',
      'Correct. Prior infective endocarditis is a qualifying cardiac history.',
      'Mitral valve prolapse alone does not qualify for prophylaxis.'],
    cue: 'Prior infective endocarditis is one of the AHA high-risk categories.',
    refs: ['IE-1', 'IE-2', 'IE-3'], cc: 'CC8', fk: "FK6", cog: 2, diff: 2,
    concept: 'ie-prophylaxis-high-risk-cardiac-history', sec: 'medcx-cardio-ie',
    hy: 'Only four defined cardiac groups qualify, making familiar implants and valve diagnoses important distractors.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0134', phase: 'clear',
    stem: 'Each of the following statements matches the AHA dental prophylaxis recommendations for an adult with a prosthetic valve EXCEPT one. Which is the EXCEPTION?',
    choices: ['Amoxicillin is an oral option given as a single preprocedure dose',
      'Clindamycin is still recommended for penicillin allergy',
      'The oral regimen is given 30 to 60 minutes before treatment',
      'Cephalosporins are avoided after penicillin-associated hives'], answer: 1, fmt: 'except',
    ex: 'AHA recommendations use a single preprocedure dose, and cephalosporins are avoided after urticaria, angioedema, or anaphylaxis. The exception is the statement that clindamycin remains recommended; it is no longer an AHA dental prophylaxis option.',
    why: ['This matches the usual oral regimen when prophylaxis is indicated.',
      'Correct. Clindamycin was removed because it causes more frequent and severe reactions.',
      'The AHA timing is 30 to 60 minutes before the procedure.',
      'Urticaria is one of the reactions that rules out a cephalosporin.'],
    cue: 'Clindamycin is no longer an AHA dental prophylaxis option.',
    refs: ['IE-5', 'IE-6', 'IE-7'], cc: "CC26", fk: 'FK8', cog: 2, diff: 2,
    concept: 'ie-prophylaxis-regimen-and-allergy', sec: 'medcx-cardio-ie',
    hy: 'The timing, drug choice, allergy history, and removal of clindamycin are commonly tested together.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0135', phase: 'plan',
    pbox: { patient: 'Female, 66 years old', cc: '"I need a filling on my back tooth." (1 month)',
      hx: ['Stable coronary artery disease with prior myocardial infarction',
        'Takes metoprolol and atorvastatin',
        'No recent angina or heart-failure symptoms',
        'No medication allergies; works part-time at a garden center'],
      findings: ['BP 124/76 mm Hg, pulse 68/min',
        'Tooth 30 has a fractured restoration without swelling',
        'Two percent lidocaine with epinephrine is being considered'] },
    stem: 'For an adult with significant cardiovascular disease, what total epinephrine amount is commonly used as the cautionary limit?',
    choices: ['0.02 mg', '0.04 mg', '0.10 mg', '0.20 mg'], answer: 1, fixed: true,
    ex: 'The ADA and cardiovascular teaching sources commonly use 0.04 mg as the reduced epinephrine limit for significant cardiovascular disease. The tempting wrong answer is 0.20 mg, the commonly cited healthy-adult maximum.',
    why: ['This is below the commonly cited cardiovascular caution limit.',
      'Correct. A common recommendation for significant cardiovascular disease is to limit the total to 0.04 mg.',
      'This amount is above the cautionary limit.',
      'This is the commonly cited healthy-adult maximum, not the reduced cardiovascular limit.'],
    cue: 'Significant cardiovascular disease: keep total dental epinephrine near 0.04 mg.',
    refs: ['VC-1', 'VC-8', 'BP-6'], cc: 'CC8', fk: 'FK8', cog: 2, diff: 2,
    concept: 'cardiovascular-epinephrine-limit', sec: 'medcx-cardio-ie',
    hy: 'The 0.04 mg teaching limit is easy to confuse with cartridge counts and another review’s observation.',
    checked: { on: '2026-10-14', by: 'claude checker x2, stage 4a (verify/medcx-r1)', round: 1 } },

  { ...BASE, id: 'b-medcx-0136', phase: 'plan',
    pbox: { patient: 'Male, 64 years old', cc: '"The tooth is sensitive when I drink cold water." (2 weeks)',
      hx: ['Hypertension and stable coronary artery disease',
        'Takes lisinopril and low-dose aspirin',
        'No recent chest pain or activity limitation',
        'No known drug allergies; retired electrician'],
      findings: ['BP 128/78 mm Hg, pulse 72/min',
        'Tooth 14 needs restorative treatment',
        'The anesthetic plan uses epinephrine 1:100,000'] },
    stem: 'The dentist plans to follow the ADA’s common 0.04 mg cautionary limit. About how many cartridges of 1:100,000 epinephrine equal that amount?',
    choices: ['1 cartridge', '2 cartridges', '4 cartridges', '6 cartridges'], answer: 1, fixed: true,
    ex: 'The ADA conversion is about two cartridges of 1:100,000 for 0.04 mg. The tempting wrong answer is four cartridges, which corresponds to the more dilute 1:200,000 preparation.',
    why: ['One cartridge provides about half of 0.04 mg at this concentration.',
      'Correct. Two cartridges of 1:100,000 contain about 0.04 mg of epinephrine.',
      'Four cartridges is the approximate conversion for 1:200,000.',
      'Six cartridges exceed the common 0.04 mg cautionary amount.'],
    cue: 'At 1:100,000, two cartridges are about 0.04 mg.',
    refs: ['VC-1', 'VC-8', 'BP-6'], cc: 'CC8', fk: 'FK8', cog: 2, diff: 2,
    concept: 'cardiovascular-epinephrine-limit', sec: 'medcx-cardio-ie',
    hy: 'The 0.04 mg teaching limit is easy to confuse with cartridge counts and another review’s observation.',
    checked: { on: '2026-10-14', by: 'claude checker x2, stage 4a (verify/medcx-r1)', round: 1 } },

  { ...BASE, id: 'b-medcx-0137', phase: 'plan',
    pbox: { patient: 'Male, 73 years old', cc: '"My gums bleed when I brush." (3 months)',
      hx: ['Implanted cardioverter-defibrillator',
        'Takes carvedilol and lisinopril',
        'No recent device shocks or cardiac symptoms',
        'No medication allergies; retired postal worker'],
      findings: ['BP 122/70 mm Hg, pulse 66/min',
        'Generalized gingival inflammation',
        'Scaling and root planing is planned'] },
    stem: 'Which dental device has the greatest reported risk of interfering with his implanted cardiac device?',
    choices: ['Manual periodontal instruments', 'Piezoelectric scaler',
      'Electrosurgery unit', 'A standard curing light'], answer: 2,
    ex: 'Electrosurgery units carry the highest reported interference risk among the listed devices. The tempting wrong answer is a piezoelectric scaler, which may be safer than a magnetostrictive scaler.',
    why: ['Manual instruments do not produce the electronic interference described.',
      'Piezoelectric scalers may be safer than magnetostrictive devices.',
      'Correct. Electrosurgery units carry the highest reported risk of interference.',
      'A standard curing light is not identified as the highest-risk device.'],
    cue: 'Electrosurgery has the highest reported interference risk; piezo scalers may be safer.',
    refs: ['CD-1'], cc: 'CC8', fk: 'FK6', cog: 1, diff: 1,
    concept: 'cardiac-device-interference', sec: 'medcx-cardio-ie',
    checked: { on: '2026-10-14', by: 'claude checker x2, stage 4a (verify/medcx-r1)', round: 1 } },

  { ...BASE, id: 'b-medcx-0138', phase: 'plan',
    pbox: { patient: 'Female, 75 years old', cc: '"I am due for my regular cleaning." (routine visit)',
      hx: ['Hip replacement 5 years ago; no prior joint complications',
        'Levothyroxine for hypothyroidism',
        'No drug allergies; retired music teacher'],
      findings: ['BP 128/76 mm Hg, pulse 74/min',
        'No oral infection or acute symptoms',
        'Routine cleaning with gingival manipulation is planned'] },
    stem: 'Under ADA guidance, what is the best plan for today\'s cleaning?',
    choices: ["Give amoxicillin 2 g an hour before the cleaning","Postpone it until her orthopedic surgeon clears the hip","Give clindamycin 600 mg an hour before the cleaning","Clean today with no antibiotic prophylaxis"], answer: 3,
    ex: 'ADA guidance does not support routine antibiotics for a prosthetic joint alone, and she has had no joint complications, so the cleaning goes ahead today. If complications had followed the surgery, the dentist would first discuss it with the patient and her orthopedic surgeon, who recommends any regimen. The tempting wrong answer is amoxicillin, the old habit of premedicating every joint replacement.',
    why: ["Routine antibiotics for a prosthetic joint alone are not recommended, and she has had no joint complications.","The ADA favors shared decisions when complications have occurred, not routine delays in dental care.","She needs no prophylaxis, so choosing another antibiotic does not help.","Correct. For a prosthetic joint with no prior complications, the ADA does not recommend prophylaxis before dental procedures."],
    cue: 'A prosthetic joint alone does not require routine antibiotics or a fixed delay.',
    refs: ['PJ-1', 'PJ-2', 'PJ-3'], cc: 'CC8', fk: 'FK6', cog: 2, diff: 2,
    concept: 'prosthetic-joint-prophylaxis', sec: 'medcx-prosthetic-joints',
    hy: 'A joint prosthesis is easily confused with the cardiac-valve indication for IE prophylaxis.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0139', phase: 'plan',
    pbox: { patient: 'Male, 68 years old', cc: '"I am ready to have this broken tooth removed." (1 month)',
      hx: ['Atrial fibrillation treated with warfarin',
        'INR 2.6 measured this morning',
        'No history of unusual bleeding or liver disease',
        'No medication allergies; retired accountant'],
      findings: ['BP 126/78 mm Hg, pulse 76/min',
        'Tooth 30 has a fractured crown and is mobile',
        'One simple extraction is planned'] },
    stem: 'What is the most appropriate plan for warfarin?',
    choices: ["Continue warfarin, extract today and use local hemostatic measures","Continue warfarin, extract once INR is below 2.5 and use local measures","Continue warfarin, give vitamin K first and use local measures","Hold warfarin for 3 days, then extract and use local measures"], answer: 0,
    ex: 'An INR of 2.6 is under both common limits: the ADA cites a therapeutic range of 3.0 or less, and the American Academy of Oral Medicine found uncomplicated extraction safe at 3.5. For a simple extraction, continue warfarin and manage bleeding with local measures. The tempting wrong answer is a 3-day hold, which the evidence does not support: continuing warfarin did not raise bleeding risk compared with stopping it.',
    why: ["Correct. With an INR of 2.6, continue warfarin and control bleeding with local measures.","An INR of 2.6 is already in range to proceed, so waiting for a lower value only delays care.","Vitamin K would alter his anticoagulation, which is not needed for a simple extraction at this INR.","A multi-day interruption is not the routine plan for a simple extraction at this INR."],
    cue: 'Simple extraction with INR 3.5 or less: continue warfarin and control bleeding locally.',
    refs: ['AC-1'], cc: 'CC8', fk: 'FK8', cog: 2, diff: 2,
    concept: 'warfarin-simple-extraction', sec: 'medcx-bleeding',
    hy: 'The INR threshold tests whether students preserve anticoagulation while managing local bleeding.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0140', phase: 'plan',
    pbox: { patient: 'Female, 71 years old', cc: '"This back tooth catches when I chew." (2 weeks)',
      hx: ['Atrial fibrillation treated with warfarin',
        'No history of abnormal bleeding',
        'No aspirin or other antiplatelet medicine',
        'No medication allergies; retired nurse'],
      findings: ['Tooth 19 is nonrestorable; one simple extraction is planned',
        'INR 4.2 measured this morning',
        'BP 130/78 mm Hg'] },
    stem: 'What is the most appropriate next step for the planned extraction?',
    choices: ['Proceed, using local hemostatic measures',
      'Hold tonight’s warfarin dose and extract tomorrow',
      'Proceed, then stop warfarin for 3 days afterward',
      'Consult her prescriber before extracting'], answer: 3,
    ex: 'Patients whose INR is in range can keep taking warfarin for simple extractions; the teaching rule is to extract without stopping warfarin at an INR of 3.5 or less and to consult the physician above it. Her INR of 4.2 is above both 3.5 and the 4.0 some experts accept. The tempting wrong answer is to proceed with local measures, which suits an INR in range.',
    why: ['An INR of 4.2 is above the 3.5 used for simple extractions without stopping warfarin, so local measures alone are not the plan.',
      'Adjusting her warfarin is for her prescriber to decide; the dental team does not change the dose on its own.',
      'Stopping warfarin after the extraction does not lower today’s INR, and stopping it risks a stroke from her atrial fibrillation.',
      'Correct. Above an INR of 3.5, consult the prescriber before a simple extraction.'],
    cue: 'Warfarin: extract without stopping at INR 3.5 or less; above it, consult the prescriber first.',
    refs: ['AC-1', 'AC-5'], cc: 'CC8', fk: 'FK8', cog: 2, diff: 2,
    concept: 'warfarin-simple-extraction', sec: 'medcx-bleeding',
    hy: 'The INR threshold tests whether students preserve anticoagulation while managing local bleeding.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0142', phase: 'plan',
    pbox: { patient: 'Male, 32 years old', cc: '"I need a lower molar removed." (3 weeks)',
      hx: ['Hemophilia A followed by a hematologist',
        'No anticoagulant or antiplatelet medicine',
        'No medication allergies; works in information technology'],
      findings: ['An inferior alveolar nerve block and extraction are being considered',
        'No active bleeding or facial swelling',
        'BP 122/76 mm Hg'] },
    stem: 'Which plan is NOT appropriate before an inferior alveolar nerve block?',
    choices: ['Coordinate the invasive procedure with his hematologist',
      'Arrange systemic hemostatic measures before a deep block',
      'Treat a normal platelet count as sufficient preparation for the block',
      'Consider buccal infiltration or intraligamentary anesthesia as alternatives'], answer: 2, fmt: 'not',
    ex: 'An inferior alveolar block can create a deep hematoma, so systemic hemostasis should be planned with the hematologist. The tempting wrong answer treats a normal platelet count as a substitute for a hemophilia-specific plan.',
    why: ['The hematologist should help plan invasive dental care.',
      'Higher-risk blocks need systemic hemostatic measures arranged in advance.',
      'Correct. A normal platelet count does not establish adequate clotting-factor activity for a deep block.',
      'Buccal infiltration and intraligamentary anesthesia are lower-risk alternatives.'],
    cue: 'Hemophilia plus a deep block: coordinate hemostasis with hematology first.',
    refs: ['BLD-1', 'BLD-2', 'BLD-3'], cc: 'CC8', fk: 'FK6', cog: 2, diff: 2,
    concept: 'hemophilia-dental-procedure-planning', sec: 'medcx-bleeding',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0143', phase: 'plan',
    pbox: { patient: 'Female, 28 years old', cc: '"My dentist wants to check a small sore spot on my gum." (3 weeks)',
      hx: ['Type 1 von Willebrand disease with a mild bleeding history',
        'Baseline VWF activity 0.35 IU/mL',
        'No medication allergies; graduate student'],
      findings: ['A small gingival biopsy, a minor mucosal procedure, is planned',
        'No active oral bleeding',
        'BP 118/72 mm Hg'] },
    stem: 'Under the 2021 ASH/ISTH/NHF/WFH guideline on von Willebrand disease, which plan does the panel suggest for her procedure?',
    choices: ['Desmopressin alone',
      'Tranexamic acid alone',
      'Desmopressin plus tranexamic acid',
      'VWF concentrate plus tranexamic acid'], answer: 1,
    ex: 'For minor procedures, the 2021 panel generally suggests raising VWF activity to 0.50 IU/mL or more with desmopressin or factor concentrate plus tranexamic acid, rather than either alone. Her case fits its exception: type 1 VWD, baseline activity above 0.30 IU/mL, a mild bleeding history and a minor mucosal procedure, for which it suggests tranexamic acid alone. The tempting wrong answer is desmopressin plus tranexamic acid, the general plan that does not apply to her subgroup. These are conditional suggestions, planned with her hematologist.',
    why: ['When VWF is raised for a procedure, the panel suggests combining it with tranexamic acid rather than desmopressin alone.',
      'Correct. For type 1 VWD with baseline activity above 0.30 IU/mL, a mild bleeding history and a minor mucosal procedure, the panel suggests tranexamic acid alone.',
      'Desmopressin plus tranexamic acid is the panel’s general suggestion for minor procedures; her subgroup is suggested tranexamic acid alone.',
      'Factor concentrate plus tranexamic acid is the other general option for minor procedures; her subgroup is suggested tranexamic acid alone.'],
    cue: 'Type 1 VWD, baseline VWF above 0.30, mild bleeding, minor mucosal procedure: tranexamic acid alone.',
    refs: ['BLD-10', 'BLD-11'], cc: 'CC8', fk: 'FK6', cog: 3, diff: 3,
    concept: 'von-willebrand-minor-procedure-plan', sec: 'medcx-bleeding',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0144', phase: 'tx',
    pbox: { patient: 'Female, 53 years old', cc: '"I feel shaky and suddenly very hungry." (during a dental visit)',
      hx: ['Type 2 diabetes treated with insulin',
        'Chronic kidney disease, stage G3b',
        'No food allergies; works as an office manager'],
      findings: ['Pretreatment glucose 66 mg/dL',
        'Awake, oriented, and able to swallow',
        'BP 122/76 mm Hg'] },
    stem: 'She chews 4 glucose tablets. What should follow?',
    choices: ['Recheck in 5 minutes and repeat the dose if it is still low',
      'Recheck in 30 minutes and double the dose if it is still low',
      'Recheck in 15 minutes and repeat it only if her symptoms persist',
      'Recheck in 15 minutes and repeat the dose if it is still below 70 mg/dL'], answer: 3,
    ex: 'An awake patient who can swallow is given 15 to 20 g of fast carbohydrate, such as 4 glucose tablets, then rechecked after 15 minutes, with the dose repeated until glucose is above 70 mg/dL. With her kidney disease, glucose tablets or gel are better than orange juice. The tempting wrong answer repeats the dose only if symptoms persist, but the glucose reading decides.',
    why: ['Five minutes is too soon; the recheck comes after 15 minutes.',
      'The recheck comes after 15 minutes, and the same 15 to 20 g is repeated, not a doubled dose.',
      'The glucose reading decides: repeat while it stays below 70 mg/dL, even if symptoms ease.',
      'Correct. Wait 15 minutes, recheck, and repeat 15 to 20 g of fast carbohydrate until glucose is above 70 mg/dL.'],
    cue: 'Hypoglycemia, awake: 15 to 20 g fast carbohydrate, recheck in 15 minutes, repeat until above 70.',
    refs: ['DM-4'], cc: "CC16", fk: 'FK6', cog: 2, diff: 2,
    concept: 'conscious-hypoglycemia-15-15', sec: 'medcx-diabetes',
    hy: 'Recognizing glucose below 70 and choosing oral carbohydrate is a frequent chairside decision.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0145', phase: 'prev',
    pbox: { patient: 'Male, 58 years old', cc: '"My gums bleed when I brush." (6 months)',
      hx: ['Type 2 diabetes treated with metformin',
        'Most recent A1C 8.1%',
        'No medication allergies; bus driver'],
      findings: ['Generalized 5-6 mm periodontal pockets with bleeding on probing',
        'BP 132/80 mm Hg',
        'Nonsurgical periodontal therapy is planned'] },
    stem: 'He asks whether periodontal treatment can affect his diabetes. Which answer is best?',
    choices: ["It can improve his gum health but leaves his A1C unchanged","It can modestly lower his A1C at follow-up","It can raise his A1C for several months afterward","It can lower A1C in type 1 but not in type 2 diabetes"], answer: 1,
    ex: 'Diabetes and periodontitis are linked in both directions: periodontitis is linked to higher A1C in type 2 diabetes, and scaling and root planing modestly lowers A1C, with reductions seen at 3 and 6 months. The tempting wrong answer is healthier gums with an unchanged A1C, which leaves out the measured drop.',
    why: ["Reviews found a measurable A1C reduction after scaling and root planing, not only healthier gums.","Correct. Periodontitis is linked to higher A1C, and scaling and root planing lowers it at follow-up.","The cited evidence shows A1C falling after scaling and root planing, not rising.","The cited A1C reductions after scaling and root planing are in type 2 diabetes, which he has."],
    cue: 'Diabetes and periodontitis affect each other in both directions; periodontal therapy lowers A1C.',
    refs: ['DM-7'], cc: 'CC9', fk: 'FK5', cog: 1, diff: 1,
    concept: 'diabetes-periodontal-relationship', sec: 'medcx-diabetes',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0146', phase: 'tx',
    stem: 'Each of the following reflects an appropriate first step for acute asthma bronchospasm in the dental chair EXCEPT one. Which is the EXCEPTION?',
    choices: ['Keep the conscious patient upright as comfortable',
      'Give supplemental oxygen',
      'Use inhaled albuterol',
      'Use fluticasone for immediate relief'], answer: 3, fmt: 'except',
    ex: 'Acute bronchospasm is treated with inhaled albuterol, while fluticasone is a maintenance controller. The tempting wrong answer confuses long-term inflammation control with fast relief.',
    why: ['Upright positioning is part of the chairside approach for a conscious patient.',
      'Supplemental oxygen is included in dental-office acute asthma care.',
      'Albuterol is the short-acting medicine used for acute bronchospasm.',
      'Correct. Fluticasone is a controller and does not relieve acute bronchospasm.'],
    cue: 'Albuterol is the rescue medicine; fluticasone is a controller.',
    refs: ['RES-7', 'RES-8', 'EM-8'], cc: "CC16", fk: 'FK6', cog: 2, diff: 2,
    concept: 'acute-asthma-rescue', sec: 'medcx-asthma-copd',
    hy: 'Distinguishing a controller from albuterol rescue treatment can change an emergency response.',
    checked: { on: '2026-10-14', by: 'claude checker x2, stage 4a (verify/medcx-r1)', round: 1 } },

  { ...BASE, id: 'b-medcx-0149', phase: 'plan',
    pbox: { patient: 'Female, 48 years old', cc: '"I need a small filling." (2 weeks)',
      hx: ['Prednisone 7.5 mg daily for 6 weeks for autoimmune disease',
        'No adrenal testing or prior crisis documented',
        'No medication allergies; accountant'],
      findings: ['BP 118/72 mm Hg, pulse 76/min',
        'Small restoration planned with local anesthesia',
        'No acute illness'] },
    stem: 'Under the 2024 Endocrine Society guideline, does this oral glucocorticoid history place her at risk of adrenal insufficiency?',
    choices: ["Yes; above 4-6 mg of prednisone for at least 3-4 weeks","No; it takes 20 mg or more for at least 2 weeks","No; it takes above 4-6 mg for at least 3 months","Yes; any dose of prednisone for at least 1 week"], answer: 0,
    ex: 'The guideline identifies risk when oral glucocorticoid exposure exceeds both 3–4 weeks and the physiologic dose equivalent; prednisone 7.5 mg daily for 6 weeks meets both conditions. The tempting wrong answer sets the dose threshold far too high.',
    why: ["Correct. Her 7.5 mg for 6 weeks is above the guideline's 4-6 mg physiologic-equivalent range for longer than 3-4 weeks.","The dose threshold is far lower than 20 mg: a dose above the physiologic equivalent counts once the course lasts 3-4 weeks.","The duration threshold is 3-4 weeks, not 3 months.","A week at any dose is not the threshold; the course must last at least 3-4 weeks and exceed the physiologic equivalent."],
    cue: 'Endocrine Society risk: oral glucocorticoid above physiologic dose for at least 3–4 weeks.',
    refs: ['END-10'], cc: 'CC8', fk: 'FK6', cog: 2, diff: 2,
    concept: 'adrenal-stress-dose-local-anesthesia', sec: 'medcx-kidney-liver-endocrine',
    hy: 'The Endocrine Society classifies local-anesthetic dental care as minor stress and gives a specific coordinated plan.',
    checked: { on: '2026-10-14', by: 'claude checker x2, stage 4a (verify/medcx-r1)', round: 1 } },

  { ...BASE, id: 'b-medcx-0150', phase: 'plan',
    pbox: { patient: 'Male, 51 years old', cc: '"I need a filling before my work trip." (1 week)',
      hx: ['Glucocorticoid-induced adrenal insufficiency',
        'Takes prednisone 5 mg each morning',
        'No medication allergies; warehouse supervisor'],
      findings: ['BP 120/74 mm Hg, pulse 72/min',
        'One restoration with local anesthesia is planned',
        'No fever, vomiting, or hypotension'] },
    stem: 'According to the Endocrine Society guideline for minor procedures under local anesthesia, what prednisone dose should he take one hour before treatment?',
    choices: ['5 mg', '10 mg', '20 mg', '40 mg'], answer: 1, fixed: true,
    calc: "F['END-11'].prednisone_minor_mg",
    ex: 'For a patient already taking prednisone below 10 mg daily, the guideline raises the dose to 10 mg one hour before a minor procedure under local anesthesia. The tempting wrong answer is 20 mg, the preprocedure hydrocortisone amount in a different regimen.',
    why: ['This leaves him at his usual dose instead of the guideline’s minor-procedure dose.',
      'Correct. Raise prednisone to 10 mg one hour before the local-anesthetic procedure.',
      'The 20 mg figure is the preprocedure hydrocortisone dose in the divided hydrocortisone plan.',
      'This is not the recommended prednisone increase for a minor procedure.'],
    cue: 'On prednisone under 10 mg: raise to 10 mg one hour before local-anesthetic care.',
    refs: ['END-11'], cc: 'CC8', fk: 'FK8', cog: 2, diff: 2,
    concept: 'adrenal-stress-dose-local-anesthesia', sec: 'medcx-kidney-liver-endocrine',
    hy: 'The Endocrine Society classifies local-anesthetic dental care as minor stress and gives a specific coordinated plan.',
    checked: { on: '2026-10-14', by: 'claude checker x2, stage 4a (verify/medcx-r1)', round: 1 } },

  { ...BASE, id: 'b-medcx-0151', phase: 'dx',
    pbox: { patient: 'Female, 68 years old', cc: '"There is a rough spot on my lower gum." (10 weeks)',
      hx: ['Taking oral alendronate for osteoporosis for 6 years',
        'No history of jaw radiation or jaw metastasis',
        'No tobacco use; retired bookkeeper'],
      findings: ['Small area of exposed mandibular bone present for 10 weeks',
        'No pain, erythema, drainage, or surrounding infection',
        'BP 126/78 mm Hg'] },
    stem: 'Which MRONJ stage best fits these findings?',
    choices: ['At risk',
      'Stage 0',
      'Stage 1',
      'Stage 2'], answer: 2,
    ex: 'She has antiresorptive exposure, exposed bone for more than eight weeks, and no jaw radiation or metastasis, meeting the MRONJ case definition. With exposed bone but no symptoms or infection, this is stage 1; the tempting wrong answer is stage 2.',
    why: ['The “at risk” category has no apparent necrotic bone.',
      'Stage 0 is the nonexposed variant.',
      'Correct. Stage 1 is exposed bone or a fistula probing to bone without symptoms or infection.',
      'Stage 2 adds infection or inflammation and symptoms.'],
    cue: 'Exposed bone without infection or symptoms is stage 1.',
    refs: ['MR-1', 'MR-2', 'ORN-1'], cc: "CC23", fk: 'FK6', cog: 2, diff: 2,
    concept: 'mronj-definition-and-staging', sec: 'medcx-cancer-mronj',
    checked: { on: '2026-10-14', by: 'claude checker x2, stage 4a (verify/medcx-r1)', round: 1 } },

  { ...BASE, id: 'b-medcx-0153', phase: 'prev',
    pbox: { patient: 'Female, 52 years old', cc: '"My mouth is sore after treatment." (4 days)',
      hx: ['Receiving cyclic chemotherapy for breast cancer',
        'No medication allergies; project manager'],
      findings: ['Diffuse oral mucosal soreness without focal swelling',
        'Temperature 36.8°C',
        'Oral intake is reduced but she can swallow'] },
    stem: 'According to the AAPD summary of MASCC/ISOO mucositis-prevention guidance, which option is NOT recommended for prevention?',
    choices: ['Good daily oral hygiene', 'Saline or sodium bicarbonate rinses',
      'Oral cryotherapy with an appropriate bolus chemotherapy drug',
      'Chlorhexidine as a routine mucositis-prevention rinse'], answer: 3, fmt: 'not',
    ex: 'Good oral hygiene, bland rinses, and oral cryotherapy for selected bolus chemotherapy are among the preventive approaches. The tempting wrong answer is chlorhexidine, which the cited guidance does not recommend to prevent mucositis.',
    why: ['Good oral hygiene is part of prevention.',
      'Bland saline or sodium bicarbonate rinses are included among preventive care.',
      'Oral cryotherapy is used for selected short-half-life bolus chemotherapy.',
      'Correct. Chlorhexidine is not recommended to prevent oral mucositis.'],
    cue: 'Mucositis prevention: bland rinses and oral care; chlorhexidine is not a preventive rinse.',
    refs: ['CH-13', 'CH-14'], cc: "CC23", fk: "FK6", cog: 1, diff: 2,
    concept: 'cancer-oral-care-and-mucositis', sec: 'medcx-cancer-mronj',
    checked: { on: '2026-10-14', by: 'claude checker x2, stage 4a (verify/medcx-r1)', round: 1 } },

  { ...BASE, id: 'b-medcx-0154', phase: 'plan',
    pbox: { patient: 'Male, 65 years old', cc: '"A lower tooth broke and is catching my tongue." (1 week)',
      hx: ['Received 60 Gy of head and neck radiation 6 years ago',
        'No known jaw metastasis',
        'Former smoker; no medication allergies'],
      findings: ['Tooth 19 is nonrestorable in the irradiated field',
        'No exposed bone, fistula, or infection',
        'BP 132/80 mm Hg'] },
    stem: 'Tooth 19 cannot be saved. In line with the 2024 ISOO-MASCC-ASCO guideline, which part of his plan is NOT recommended as standard care?',
    choices: ['Checking the radiation dose to the site, referring if in doubt',
      'A conservative extraction in the irradiated bone',
      'Lifelong daily fluoride gel to protect his remaining teeth',
      'Prophylactic sessions of hyperbaric oxygen before the extraction'], answer: 3, fmt: 'not',
    ex: 'In irradiated bone, an unavoidable extraction is planned with the radiation dose to the site in mind, referred when in doubt and kept conservative, and daily fluoride protects the remaining teeth. Prophylactic hyperbaric oxygen is the NOT option: the HOPON randomized trial found no reduction in osteoradionecrosis with it, and the 2024 ISOO-MASCC-ASCO guideline does not recommend it routinely, though selective use may be considered. It is tempting because older guides still list it.',
    why: ['Checking the dose to the site, and referring to a hospital setting when in doubt, guides surgery in irradiated bone.',
      'When an extraction in irradiated bone cannot be avoided, it is kept conservative.',
      'Lifelong daily fluoride gel is part of care after head and neck radiation.',
      'Correct. Newer evidence does not support prophylactic hyperbaric oxygen as standard care before an extraction; selective use may be considered.'],
    cue: 'Irradiated bone: check the site dose, keep the extraction conservative, daily fluoride; HBO is not standard.',
    refs: ['ORN-2', 'ORN-3', 'ORN-5', 'ORN-9'], cc: 'CC8', fk: 'FK6', cog: 2, diff: 2,
    concept: 'radiation-and-orn-prevention', sec: 'medcx-cancer-mronj',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0156', phase: 'plan',
    pbox: { patient: 'Female, 35 years old', cc: '"The needle punctured my glove and finger." (6 hours ago)',
      hx: ['Dental assistant with current hepatitis B vaccination',
        'Source patient is known to have HIV',
        'No medication allergies; full-time employee'],
      findings: ['Small puncture wound; skin was broken',
        'No active bleeding or other symptoms',
        'Exposure occurred during instrument cleanup'] },
    stem: 'If HIV post-exposure prophylaxis is indicated, when should it be started?',
    choices: ['As soon as possible, and within 72 hours',
      'Within 7 days, once the source’s viral load is known',
      'After her baseline HIV test result returns in 1 to 2 weeks',
      'Within 30 days, if she develops symptoms'], answer: 0,
    ex: 'Antiretroviral PEP after an occupational exposure is started within the first 72 hours, and the sooner it starts the better it works, so she needs evaluation now, 6 hours after the injury. The tempting wrong answer is to wait for more information about the source, which can push the start past 72 hours.',
    why: ['Correct. PEP is started within the first 72 hours, and the sooner it starts the better it works.',
      'Seven days is far past the 72-hour window in which PEP is started.',
      'Waiting 1 to 2 weeks for a result would push PEP past the 72-hour window.',
      'Waiting for symptoms delays PEP far past the 72-hour window.'],
    cue: 'Occupational HIV exposure: start PEP as soon as possible, within 72 hours.',
    refs: ['HIV-3'], cc: "CC51", fk: "FK7", cog: 2, diff: 2,
    concept: 'infectious-disease-precautions-and-pep', sec: 'medcx-infectious',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0157', phase: 'plan',
    pbox: { patient: 'Male, 16 years old', cc: '"I am here for a cleaning and filling." (routine visit)',
      hx: ['Kidney transplant 4 months ago',
        'Taking tacrolimus and mycophenolate',
        'Transplant team reports stable recovery',
        'No medication allergies; high school student'],
      findings: ['BP 116/70 mm Hg, pulse 74/min',
        'Small carious lesion on tooth 19 without pain or swelling',
        'Elective restorative care is planned'] },
    stem: 'According to AAPD best practices for pediatric patients, what interval does the guidance name for elective dental care after a solid-organ transplant?',
    choices: ['2 weeks after transplantation',
      '6 weeks after transplantation',
      '3 months after transplantation',
      '12 months after transplantation'], answer: 2,
    ex: 'AAPD best practices name at least 3 months after solid-organ transplant as the best-tolerated time for dental care. Hematopoietic cell transplantation has a separate 100-day interval; that guidance should not be substituted for the solid-organ recommendation.',
    why: ['Two weeks is earlier than the AAPD interval.',
      'Six weeks is earlier than the AAPD interval.',
      'Correct. AAPD identifies at least 3 months after solid-organ transplant as best tolerated.',
      'A 12-month interval is not the AAPD timing for this solid-organ transplant.'],
    cue: 'AAPD pediatric guidance: elective care is best tolerated at least 3 months after solid-organ transplant.',
    refs: ['TX-1', 'TX-2'], cc: 'CC8', fk: 'FK6', cog: 2, diff: 2,
    concept: 'transplant-dental-timing-and-prophylaxis', sec: 'medcx-sickle-transplant',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0158', phase: 'plan',
    pbox: { patient: 'Female, 49 years old', cc: '"I need an antibiotic for this tooth infection." (2 days)',
      hx: ['Kidney transplant 2 years ago',
        'Takes tacrolimus to prevent rejection',
        'No medication allergies; works as a paralegal'],
      findings: ['Tooth 30 has localized swelling and tenderness',
        'BP 126/76 mm Hg, temperature 37.0°C',
        'An antimicrobial is being considered'] },
    stem: 'What effect can clarithromycin have when taken with tacrolimus?',
    choices: ['It can raise tacrolimus concentration by inhibiting CYP3A4',
      'It can lower tacrolimus concentration by inducing CYP3A4',
      'It can block renal excretion without changing blood concentration',
      'It has little effect when the medicines are taken several hours apart'], answer: 0,
    ex: 'Clarithromycin inhibits CYP3A4 and can increase tacrolimus concentrations, raising nephrotoxicity and other toxicity risks. The tempting wrong answer reverses the direction of the interaction.',
    why: ['Correct. Clarithromycin can raise tacrolimus levels by inhibiting CYP3A4.',
      'The interaction inhibits CYP3A4 and can increase levels rather than lowering them.',
      'The interaction can increase blood concentrations and toxicity, including nephrotoxicity.',
      'Separating the doses by a few hours does not remove the metabolic interaction.'],
    cue: 'Clarithromycin can raise tacrolimus; coordinate antimicrobial choices and monitoring.',
    refs: ['TX-5'], cc: "CC27", fk: 'FK6', cog: 2, diff: 2,
    concept: 'transplant-drug-interactions', sec: 'medcx-sickle-transplant',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0159', phase: 'tx',
    pbox: { patient: 'Female, 7 years old, 22 kg',
      cc: '"My throat feels tight and my skin is itchy." (during today’s visit)',
      hx: ['Known latex allergy with prior hives',
        'No other medication allergies; elementary school student'],
      findings: ['Wheezing, generalized hives, and hoarse voice',
        'BP 92/58 mm Hg',
        'Symptoms began after latex glove exposure'] },
    stem: 'Which epinephrine auto-injector dose and route fit her weight?',
    choices: ['0.15 mg intramuscularly in the anterolateral thigh',
      '0.3 mg intramuscularly in the anterolateral thigh',
      '0.15 mg intramuscularly in the deltoid',
      '0.3 mg subcutaneously in the abdomen'], answer: 0,
    ex: 'At 22 kg, she is in the 15–30 kg auto-injector band, which uses 0.15 mg in the anterolateral thigh. The tempting wrong answer is the 0.3 mg device used at 30 kg or more.',
    why: ['Correct. The 15–30 kg auto-injector dose is 0.15 mg in the anterolateral thigh.',
      'The site is right, but the 0.3 mg device is for patients weighing 30 kg or more; she weighs 22 kg.',
      'The dose fits her weight, but the recommended site is the anterolateral thigh, not the deltoid.',
      'The specified site is the anterolateral thigh, not the abdomen.'],
    cue: 'Auto-injector: 15–30 kg gets 0.15 mg IM in the thigh.',
    refs: ['EM-1', 'EM-9', 'RES-9'], cc: "CC16", fk: 'FK8', cog: 2, diff: 2,
    concept: 'anaphylaxis-epinephrine-and-escalation', sec: 'medcx-emergencies',
    hy: 'Early intramuscular epinephrine and EMS activation take priority over antihistamines.',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0160', phase: 'tx',
    pbox: { patient: 'Male, 60 years old', cc: '"I have pressure in my chest that is not easing." (15 minutes)',
      hx: ['Stable angina treated with sublingual nitroglycerin',
        'No recent change in usual symptoms',
        'No PDE-5 inhibitor use; retired bus driver'],
      findings: ['Chest pressure began during the dental visit',
        'Three nitroglycerin tablets were taken 5 minutes apart',
        'Pain persists; BP 138/82 mm Hg'] },
    stem: 'What should the team do now under the nitroglycerin guidance?',
    choices: ["Give a fourth tablet now and recheck him in 5 minutes","Call 911 and keep monitoring him until help arrives","Give oxygen and watch him for another 15 minutes","Have a relative drive him to the emergency department"], answer: 1,
    ex: 'Chest pain that persists after three nitroglycerin tablets in 15 minutes needs prompt medical attention, so the team calls 911. The call could have come sooner: current patient advice is to call 911 if pain is no better or is worse 5 minutes after the first tablet, unless the prescriber has said to take three first. Aspirin is also given for a suspected heart attack when nothing rules it out. The tempting wrong answer is a fourth tablet, which goes past the three-tablet limit.',
    why: ["The guidance limits dosing to three tablets in 15 minutes; pain that persists needs emergency care.","Correct. Pain that persists after three tablets in 15 minutes needs emergency evaluation, so EMS is called and he is monitored.","Oxygen and watching delay the emergency evaluation his persistent pain needs.","A private car delays care and leaves him without monitoring on the way; emergency services are the route."],
    cue: 'Unrelieved chest pain: call 911 early. Never more than three nitroglycerin tablets in 15 minutes.',
    refs: ['EM-2', 'EM-10', 'EM-12'], cc: "CC16", fk: 'FK8', cog: 2, diff: 2,
    concept: 'angina-nitroglycerin-and-ems', sec: 'medcx-emergencies',
    checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  // Benchmark items (docs/boards/bench/items.js, verified in 2026-10), moved here by T-20 with their ids and checked records.
  { ...BASE, id: 'b-medcx-0001', phase: 'dx',
    pbox: { patient: 'Male, 66 years old', cc: '"There is a rough spot of bone where my tooth was pulled." (10 weeks)',
      hx: ['Squamous cell carcinoma of the floor of the mouth, treated with surgery and radiation therapy to the jaws (2021)',
        'Osteoporosis',
        'Alendronate (Fosamax®) 70 mg weekly since 2022',
        'Hypertension',
        'Amlodipine 5 mg daily',
        'Former smoker; quit in 2021'],
      findings: ['BP 132/80, pulse 72',
        'Exposed yellow-white bone, 6 mm across, in the socket of tooth 30, extracted 10 weeks ago',
        'No pain, pus, swelling or fistula',
        'Biopsy of the site last week: necrotic bone; no tumor'] },
    stem: 'Which item in his record rules out medication-related osteonecrosis of the jaw (MRONJ) as the diagnosis?',
    choices: ['Radiation therapy to the jaws in 2021',
      'Alendronate taken by mouth rather than intravenously',
      'Bone exposed for 10 weeks rather than 6 months',
      'No pain, pus, swelling or fistula'], answer: 0,
    ex: 'The AAOMS case definition of MRONJ has three parts, all required: current or past antiresorptive therapy, bone exposed (or probing to bone through a fistula) for more than 8 weeks, and no history of radiation therapy to the jaws or metastatic disease to the jaws. Alendronate and 10 weeks of exposure both fit the definition, but the jaw radiation excludes it. The tempting wrong answer is the oral route, chosen by thinking only intravenous bisphosphonates count.',
    why: ['Correct. The MRONJ definition requires no history of radiation therapy to the jaws; his 2021 radiation rules MRONJ out.',
      'Oral antiresorptives count: the definition covers current or previous antiresorptive therapy by any route.',
      'More than 8 weeks of exposure is what the definition uses; 10 weeks meets it.',
      'An exposure with no symptoms or infection would be MRONJ stage 1 if the rest of the definition were met.'],
    cue: 'MRONJ needs three things: the drug, more than 8 weeks of exposed bone, and no jaw radiation.',
    refs: ['MR-1', 'ORN-1', 'MR-2'], cc: 'CC8', cc2: ['CC33'], fk: 'FK6', fk2: ['FK8'], cog: 2, diff: 2,
    concept: 'mronj-definition', sec: 'medcx-cancer-mronj',
    added: '2026-10-11', checked: { on: '2026-10-11', by: 'claude-sonnet subagent x2 (same family as writer)', round: 2 } },

  { ...BASE, id: 'b-medcx-0002', phase: 'plan',
    pbox: { patient: 'Female, 57 years old', cc: '"This tooth has been killing me since last night; I couldn\'t sleep." (1 day)',
      hx: ['Hypertension',
        'Hydrochlorothiazide 25 mg daily; missed this morning\'s dose',
        'Osteoarthritis of the knees',
        'Allergy: codeine (vomiting)',
        'Office manager; never smoked'],
      findings: ['BP 174/96 on arrival, 172/98 on a repeat reading 5 minutes later; pulse 92',
        'No headache, chest pain, shortness of breath or vision changes',
        'Tooth 14: deep caries; lingering pain to cold; tender to percussion'] },
    stem: 'She asks to have the tooth treated today. According to the ADA guide for adult outpatients with hypertension, which is the most appropriate plan?',
    choices: ['Proceed with emergency care and recheck her blood pressure at the end of the visit',
      'Start emergency care, checking her blood pressure every 10 to 15 minutes',
      'Defer all treatment and refer her to her physician, since her pressure is over 160/100',
      'Give a sublingual nitroglycerin tablet and start once her pressure is below 140/90'], answer: 1,
    ex: 'Her confirmed reading is in the ADA band of 160-180 systolic and/or 100-109 diastolic, and pain is likely driving it. In that band, emergency care may begin with blood pressure checks every 10 to 15 minutes and anxiety reduction; only above 180/109 should the dentist consult the physician first. The tempting wrong answer is to defer everything at 160/100, which is the rule for elective care.',
    why: ['Monitoring is needed during the procedure, every 10 to 15 minutes, not only at the end.',
      'Correct. For confirmed 160-180/100-109 readings when pain contributes, the ADA guide allows emergency care with blood pressure checks every 10 to 15 minutes and anxiety reduction.',
      'Over 160/100 rules out elective care; emergency care in this band can proceed with monitoring.',
      'Sublingual nitroglycerin is for an anginal attack; it is not used to bring blood pressure down before dental care.'],
    cue: '160-180 / 100-109 with pain: treat the emergency, cuff every 10-15 minutes.',
    refs: ['BP-3', 'EM-2'], cc: 'CC8', cc2: ['CC16'], fk: 'FK6', fk2: ['FK8'], cog: 3, diff: 3,
    concept: 'bp-emergency-care-threshold', sec: 'medcx-vitals-bp',
    added: '2026-10-11', checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { ...BASE, id: 'b-medcx-0003', phase: 'plan',
    pbox: { patient: 'Male, 69 years old', cc: '"These two broken teeth on the bottom need to come out." (3 months)',
      hx: ['Atrial fibrillation',
        'Rivaroxaban (Xarelto®) 20 mg once daily with the evening meal',
        'Type 2 diabetes',
        'Metformin 500 mg twice daily',
        'No known drug allergies',
        'Retired farmer; quit smoking 20 years ago'],
      findings: ['BP 128/76, pulse 74, irregular',
        'Teeth 28 and 29: fractured to the gingival margin; nonrestorable',
        'Platelet count 230,000/mm3 (last month)'] },
    stem: 'Simple extraction of teeth 28 and 29 is planned for tomorrow morning. Which is the most appropriate plan for his rivaroxaban?',
    choices: ['Stop it 5 days before and have his physician bridge him with heparin',
      'Skip tomorrow\'s dose and restart it 1 week after the extractions',
      'Continue it as prescribed and control bleeding with local measures',
      'Check his INR that morning and proceed only if it is 3.5 or less'], answer: 2,
    ex: 'Rivaroxaban is a direct oral anticoagulant (a factor Xa inhibitor) with a fixed dose, a short half-life and no INR monitoring. For most dental procedures, including extraction of 1 to 3 teeth, the regimen is not changed, and bleeding is controlled with pressure, hemostatic agents, sutures and tranexamic acid. The tempting wrong answer is the INR check, which applies to warfarin.',
    why: ['Days off a DOAC with bridging are not needed for two simple extractions, and the risks of stopping (stroke, thromboembolism) generally outweigh prolonged bleeding.',
      'A week off is not needed; when a pause is used for higher bleeding risk, it is 24 to 48 hours and decided with his physician.',
      'Correct. Extraction of 1-3 teeth does not necessarily require stopping a DOAC; local measures control the bleeding.',
      'The INR and its 3.5 cutoff apply to warfarin; rivaroxaban is not monitored with the INR.'],
    cue: 'DOAC + 1-3 extractions: keep taking it, pack the socket.',
    refs: ['AC-3', 'AC-5', 'AC-1'], cc: 'CC8', fk: 'FK8', fk2: ['FK6'], cog: 2, diff: 2,
    concept: 'doac-dental-mgmt', sec: 'medcx-bleeding',
    added: '2026-10-11', checked: { on: '2026-10-11', by: 'claude-sonnet subagent x2 (same family as writer)', round: 1 } },

  { ...BASE, id: 'b-medcx-0004', phase: 'plan',
    pbox: { patient: 'Female, 72 years old', cc: '"A back tooth on the right broke, and food keeps getting stuck there." (2 weeks)',
      hx: ['Osteoporosis',
        'Denosumab (Prolia®) 60 mg injection every 6 months; last dose 3 weeks ago',
        'Hypothyroidism',
        'Levothyroxine 50 mcg daily',
        'No known drug allergies',
        'Retired librarian; never smoked'],
      findings: ['BP 126/74, pulse 70',
        'Tooth 3: vertical fracture through the pulp chamber floor; nonrestorable; no pain to percussion',
        'No exposed bone anywhere in the mouth'] },
    stem: 'She and her physician decide to time the extraction of tooth 3 around her denosumab injections. Which schedule follows the AAOMS 2022 position paper?',
    choices: ['Extract 3-4 months after the last injection; resume 6-8 weeks after surgery',
      'Stop denosumab for 1 year before extracting, then restart it once the socket heals',
      'Extract only once her serum CTX level has risen above 150 pg/mL',
      'Extract now and hold her next two injections so that the socket can heal'], answer: 0,
    ex: 'Denosumab\'s effect on osteoclasts wanes toward the end of each dosing interval, so AAOMS 2022 suggests doing planned dentoalveolar surgery 3 to 4 months after the last dose and restarting the drug 6 to 8 weeks after surgery; a longer stop risks rebound bone loss and vertebral fractures. Bone turnover markers such as CTX are not validated for this decision. The tempting wrong answer is a long drug holiday, which for denosumab risks rebound bone loss and vertebral fractures.',
    why: ['Correct. AAOMS 2022: complete the surgery 3-4 months after the last denosumab dose, when osteoclast inhibition is waning, and restart it 6-8 weeks after surgery.',
      'A long pause in denosumab risks rebound bone loss and multiple vertebral fractures; AAOMS times surgery within the dosing cycle instead.',
      'Bone turnover markers such as CTX are not validated for timing dental surgery.',
      'Holding two injections (a year off denosumab) risks rebound bone loss and fractures and is not the AAOMS timing.'],
    cue: 'Denosumab: extract 3-4 months after the shot, restart 6-8 weeks later.',
    refs: ['MR-5', 'MR-6'], cc: 'CC8', cc2: ['CC33'], fk: 'FK8', cog: 3, diff: 3,
    concept: 'denosumab-surgery-timing', sec: 'medcx-cancer-mronj',
    added: '2026-10-11', checked: { on: '2026-10-11', by: 'claude-sonnet subagent x2 (same family as writer)', round: 1 } },

  { ...BASE, id: 'b-medcx-0005', phase: 'tx',
    pbox: { patient: 'Male, 44 years old', cc: '"I\'m here to get my broken filling fixed." (3 weeks)',
      hx: ['Type 1 diabetes',
        'Insulin glargine 20 units at bedtime; insulin lispro with meals',
        'Celiac disease',
        'Allergy: latex (hives)',
        'Software developer; never smoked'],
      findings: ['BP 122/78, pulse 70 at the start of the visit',
        'Took his lunchtime insulin at noon but skipped lunch to make the appointment',
        'Forty minutes into the visit: sweaty, shaky and irritable; awake and able to swallow',
        'Finger-stick glucose: 54 mg/dL'] },
    stem: 'Which is the most appropriate next step?',
    choices: ['Inject glucagon 1 mg intramuscularly and call emergency medical services',
      'Give nothing by mouth, call emergency medical services and start oxygen',
      'Give a granola bar, finish the filling and recheck his glucose at the end',
      'Give 15-20 g of fast carbohydrate by mouth; recheck glucose in 15 minutes'], answer: 3,
    ex: 'A glucose of 54 mg/dL with sweating and shakiness is hypoglycemia. Because he is awake and can swallow, the first step is 15 to 20 g of fast carbohydrate (4 glucose tablets, a tube of glucose gel or 1/2 cup of juice), then a recheck after 15 minutes, repeated until he is above 70 mg/dL. The tempting wrong answer is glucagon, which is for a patient who cannot eat or drink.',
    why: ['Glucagon (1 mg IM for adults) is for severe hypoglycemia when the patient cannot eat or drink; he can still swallow.',
      'Nothing by mouth is the rule for a patient who is unconscious or cannot swallow; oral sugar is the treatment while he can.',
      'Dental work should stop now. A granola bar is not one of the fast carbohydrates; give 15-20 g of one and recheck every 15 minutes until above 70 mg/dL.',
      'Correct. Conscious and able to swallow: 15-20 g of fast carbohydrate, recheck in 15 minutes, repeat as needed.'],
    cue: 'Awake and swallowing: 15 g sugar, 15 minutes, recheck. Cannot swallow: glucagon and EMS.',
    refs: ['DM-3', 'DM-4', 'DM-5'], cc: 'CC16', cc2: ['CC8'], fk: 'FK6', fk2: ['FK8'], cog: 2, diff: 2,
    concept: 'hypoglycemia-conscious', sec: 'medcx-emergencies',
    added: '2026-10-11', checked: { on: '2026-10-11', by: 'claude-sonnet subagent x2 (same family as writer)', round: 1 } },

  { ...BASE, id: 'b-medcx-0006', case: 'c-perio-0010', phase: 'plan',
    stem: 'He asks whether treating his gums could affect his diabetes. Which answer matches the ADA\'s summary of the evidence?',
    choices: ['Scaling and root planing briefly raises A1C, so his physician should adjust metformin first',
      'Scaling and root planing lowers A1C, with a measurable drop by 3 months',
      'Periodontal treatment improves the gums but has not been shown to change A1C',
      'Diabetes worsens periodontitis, but periodontitis does not affect glucose control'],
    answer: 1,
    ex: 'Diabetes and periodontitis affect each other in both directions: periodontitis is linked to a higher A1C in type 2 diabetes, and systematic reviews show that scaling and root planing lowers A1C, measurably by 3 months. The tempting wrong answer is the one-way link, which leaves out the effect of periodontitis on glucose control.',
    why: ['A1C falls, rather than rises, after scaling and root planing, so no change to metformin is called for.',
      'Correct. Systematic reviews found a lower HbA1c 3 months after scaling and root planing.',
      'Reviews found a measurable A1C reduction after scaling and root planing.',
      'The relationship is bidirectional: periodontitis is linked to a higher A1C in type 2 diabetes.'],
    cue: 'Perio and diabetes are a two-way street: SRP, then A1C down at 3 months.',
    refs: ['DM-7'], cc: 'CC9', cc2: ['CC22'], fk: 'FK5', fk2: ['FK6'], cog: 2, diff: 2,
    concept: 'diabetes-perio-bidirectional', sec: 'medcx-diabetes',
    added: '2026-10-11', checked: { on: '2026-10-11', by: 'claude-sonnet subagent x2 (same family as writer)', round: 2 } },

  { ...BASE, id: 'b-medcx-0007', case: 'c-perio-0010', phase: 'tx',
    stem: 'At his first scaling and root planing visit two weeks later, his blood pressure is 166/102, and 164/100 on a repeat reading 5 minutes later. He has no symptoms and no written guidance from his physician. According to the ADA guide for adult outpatients with hypertension, which is the most appropriate action?',
    choices: ['Treat him today, because the deferral threshold is 180/110',
      'Limit epinephrine to 0.04 mg and complete the visit',
      'Postpone the scaling and root planing; refer him to his physician',
      'Begin the visit, checking his blood pressure every 10 to 15 minutes'],
    answer: 2,
    ex: 'Scaling and root planing is elective care. By the ADA guide, a reading over 160/100 is repeated, and when it is confirmed, elective treatment is postponed and the patient is referred to his physician. The tempting wrong answer is the 180/110 cutoff, which the 2017 ACC/AHA guideline gives for deferring elective major surgery, not the ADA dental threshold.',
    why: ['180/110 is the ACC/AHA threshold for deferring elective major surgery; the ADA guide uses 160/100 for elective dental care.',
      'The 0.04-mg epinephrine limit applies when care goes ahead in a patient who needs caution; it does not make elective care appropriate at this pressure.',
      'Correct. Confirmed over 160/100 with no physician guidance: no elective dental treatment; refer to the physician.',
      'Checks every 10-15 minutes are the ADA approach for emergency care in the 160-180/100-109 band, not for elective care.'],
    cue: 'Elective care: confirmed over 160/100 = reschedule and refer.',
    refs: ['BP-3','BP-4','VC-8'], cc: 'CC8', cc2: ['CC9'], fk: 'FK6', cog: 2, diff: 2,
    concept: 'bp-elective-deferral', sec: 'medcx-vitals-bp',
    added: '2026-10-11', checked: { on: '2026-10-11', by: 'claude-sonnet subagent x2 (same family as writer)', round: 2 } },

  { ...BASE, id: 'b-medcx-0008', phase: 'plan',
    pbox: { patient: 'Male, 15 years old', cc: '"My back tooth really hurts and my cheek is swollen." (2 days)',
      hx: ['Acute lymphoblastic leukemia, receiving chemotherapy',
        'Indwelling central venous catheter',
        'Ondansetron 4 mg as needed for nausea',
        'No known drug allergies'],
      findings: ['Temperature 37.0 °C (98.6 °F); pulse 88',
        'Tooth 30: large carious lesion into the pulp, nonrestorable; tender to percussion',
        'Fluctuant buccal swelling next to tooth 30; periapical radiolucency at both roots',
        'Blood counts drawn this morning: platelets 55,000/mm3; absolute neutrophil count 1,600/mm3'] },
    stem: 'Following the AAPD best practices for patients receiving immunosuppressive therapy, which is the most appropriate plan for tooth 30?',
    choices: ['Confirm with his oncologist, then extract in the office with local hemostatic measures; his platelets are above 50,000/mm3',
      'Give a single dose of amoxicillin and extract today in the office; his neutrophils are below 2,000/mm3',
      'Defer all dental treatment until chemotherapy ends; elective care waits during immunosuppression',
      'Plan with his physician, then extract in a hospital with supportive measures; his platelets are below 60,000/mm3'], answer: 3,
    ex: 'Below 60,000 platelets/mm3, the AAPD best practices defer elective care and avoid invasive procedures when possible; when treatment is medically necessary, it belongs in a hospital setting after the dentist and physician agree on supportive measures such as platelet transfusion. An abscessed, nonrestorable tooth with swelling is a dental emergency, so it cannot wait for chemotherapy to end. His neutrophil count (1,600/mm3) falls in the AAPD band where the dentist uses clinical judgment (1,000-2,000/mm3). While the hospital visit is arranged, antibiotic coverage for the infection is decided with the medical team. The tempting wrong answer uses 50,000/mm3, a platelet floor many teaching sources give; the question names the AAPD guidance, which uses 60,000.',
    why: ['Talking to the oncologist is right, but 50,000/mm3 is a common teaching floor; the AAPD guidance named in the question treats counts under 60,000/mm3 as needing hospital-based care.',
      'A neutrophil count of 1,000-2,000/mm3 calls for clinical judgment under AAPD; the central line is a question for the oncologist, not a reason for a routine single dose; and an antibiotic does nothing about his low platelets.',
      'An abscessed, swollen, nonrestorable tooth is an emergency, not elective care; AAPD has the physician help plan its treatment rather than waiting out chemotherapy.',
      'Correct. Under 60,000/mm3, AAPD places medically necessary care in a hospital setting, after supportive measures such as platelet transfusion are planned with the physician.'],
    cue: 'AAPD chemo counts: platelets under 60,000 = hospital + physician; ANC 1,000-2,000 = judgment; ANC under 1,000 = defer elective care.',
    refs: ['CH-6', 'CH-5', 'CH-3', 'CH-4'], cc: 'CC8', cc2: ['CC9'], fk: 'FK6', fk2: ['FK5'], cog: 2, diff: 3,
    concept: 'chemo-dental-thresholds', sec: 'medcx-cancer-mronj',
    added: '2026-10-11', checked: { on: '2026-10-13', by: 'claude-sonnet subagent x2 (same family as writer)', round: 2 } },

  { ...BASE, id: 'b-medcx-0009', phase: 'plan',
    pbox: { patient: 'Female, 29 years old', cc: '"My tooth has been throbbing for three days and kept me up all night." (3 days)',
      hx: ['Pregnant, 10 weeks (first pregnancy)',
        'Prenatal vitamin daily',
        'No known drug allergies',
        'Elementary school teacher; never smoked'],
      findings: ['BP 112/70, pulse 84',
        'Tooth 19: deep distal caries; pain to cold that lingers about 40 seconds; tender to percussion',
        'Periapical radiograph: caries approaching the pulp; widened PDL space at the mesial root apex'] },
    stem: 'Root canal treatment of tooth 19 is indicated. When is the most appropriate time to do it?',
    choices: ['Now, during the first trimester',
      'In the second trimester, about 4 weeks from now',
      'Now, but without radiographs or local anesthesia',
      'Once her obstetrician has given written clearance'], answer: 0,
    ex: 'Symptomatic irreversible pulpitis with symptomatic apical periodontitis is a dental emergency. The ADA and ACOG agree that emergency care such as root canal treatment can be done safely during pregnancy, that radiographs and local anesthesia are safe at any point, and that delaying treatment can make problems worse. The tempting wrong answer is waiting for the second trimester, a convention for elective care that does not apply to an emergency.',
    why: ['Correct. Emergency treatment is safe in any trimester; radiographs and local anesthesia are safe at any point, and delay risks a more complex problem.',
      'Waiting is not needed for emergency care; "second trimester" is a convention for elective treatment.',
      'Radiographs and local anesthesia are safe at any point in pregnancy; root canal treatment needs both.',
      'Consulting the obstetrician is advised for medicines beyond the ones the ADA lists as safe, but emergency care does not wait for written clearance.'],
    cue: 'Pregnant with a toothache: treat now. The second-trimester habit is for elective care.',
    refs: ['PG-1', 'PG-4', 'EN-4'], cc: 'CC1', cc2: ['CC20'], fk: 'FK6', cog: 2, diff: 2,
    concept: 'pregnancy-emergency-timing', sec: 'medcx-pregnancy',
    added: '2026-10-11', checked: { on: '2026-10-13', by: 'claude-sonnet subagent x2 (same family as writer)', round: 2 } },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0161',
    case: 'c-medcx-0001',
    phase: 'plan',
    stem: 'At her next visit, BP is 168/96, then 154/92 mm Hg after rest. Which BP plan fits the ADA Practical Guide?',
    choices: [
      'Defer until BP falls below 140/90',
      'Proceed with BP checks every 10–15 minutes',
      'Defer for written physician guidance',
      'Proceed with routine monitoring'
    ],
    answer: 3,
    ex: 'The repeat reading of 154/92 is below both ADA dental thresholds, so she can proceed without extra BP measures. Waiting for a reading below 140/90 confuses the 2017 ACC/AHA boundary for stage 2 hypertension with the ADA decision about elective care. Checks every 10–15 minutes apply to certain dental emergencies involving pain.',
    why: [
      'The 2017 ACC/AHA stage 2 cutoffs classify BP. The ADA allows routine care at 154/92.',
      'Frequent checks apply when pain contributes to high BP during a dental emergency. Her extraction is elective.',
      'Written guidance can allow care despite persistent elevation. Her repeat BP is already below 160/100.',
      'Correct. On repeat measurement, both systolic and diastolic values fall within the ADA range for routine care.'
    ],
    cue: 'Use the repeat BP to plan care, even if the hypertension stage stays the same.',
    refs: [ 'BP-3', 'BP-1' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'ada-dental-bp-action',
    sec: 'medcx-vitals-bp',
    hy: 'The ADA dental guide and the surgical guideline use different thresholds, so the source must be recognized.'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0162',
    case: 'c-medcx-0001',
    phase: 'clear',
    stem: 'Which procedure in place of her valve replacement 18 months ago would leave the AHA endocarditis prophylaxis decision unchanged?',
    choices: [
      'Coronary stent placement',
      'Dual-chamber pacemaker implantation',
      'Mitral annuloplasty with a ring',
      'Complete device closure of a septal defect'
    ],
    answer: 2,
    ex: 'Her transcatheter aortic prosthesis qualifies her for prophylaxis before extraction. A mitral annuloplasty ring also qualifies because the AHA includes prosthetic material used in valve repair. Complete septal closure with a device is tempting, but the six-month period for that repair has passed.',
    why: [
      'A coronary stent is a vascular implant and does not qualify on its own.',
      'An implanted pacemaker is an electronic device outside the AHA high-risk groups.',
      'Correct. An annuloplasty ring qualifies as prosthetic material used to repair a heart valve.',
      'With complete closure and no residual defect, the indication for a septal repair device ends after six months.'
    ],
    cue: 'A valve repair ring counts alongside a replacement valve.',
    refs: [ 'IE-1', 'IE-2', 'IE-3', 'IE-4' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 3,
    diff: 3,
    concept: 'ie-prophylaxis-high-risk-cardiac-history',
    sec: 'medcx-cardio-ie',
    hy: 'Only four defined cardiac groups qualify, making familiar implants and valve diagnoses important distractors.'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0163',
    case: 'c-medcx-0003',
    phase: 'plan',
    stem: 'At a later cleaning, his first BP is 174/94 mm Hg. He feels well. What does the ADA Practical Guide recommend next?',
    choices: [
      'Recheck BP before deciding about treatment',
      'Defer cleaning and refer to his physician',
      'Start cleaning and check BP every 10–15 minutes',
      'Begin cleaning with routine monitoring'
    ],
    answer: 0,
    ex: 'The systolic reading exceeds 160 mm Hg even though the diastolic reading is below 100. The ADA calls for another measurement at this visit. Deferring the cleaning and referring him now would treat the first reading as confirmed. His earlier visit does not supply today’s repeat reading.',
    why: [
      'Correct. A systolic value of 174 mm Hg warrants a second reading before deciding on elective care.',
      'Deferral and referral follow persistent elevation without applicable physician guidance. Today’s value has yet to be repeated.',
      'Frequent BP checks during treatment apply to pain-related dental emergencies. He is here for routine care.',
      'The 2017 ACC/AHA threshold of 180/110 concerns elective major surgery. The ADA calls for a repeat at 174/94.'
    ],
    cue: 'One high component triggers a recheck at the current visit.',
    refs: [ 'BP-3', 'BP-4' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 2,
    diff: 2,
    concept: 'ada-dental-bp-action',
    sec: 'medcx-vitals-bp',
    hy: 'The ADA dental guide and the surgical guideline use different thresholds, so the source must be recognized.'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0164',
    case: 'c-medcx-0004',
    phase: 'tx',
    stem: 'How does topical tranexamic acid help control bleeding from the extraction socket?',
    choices: [
      'By increasing platelet aggregation',
      'By accelerating thrombin formation',
      'By limiting the breakdown of fibrin',
      'By promoting fibrin cross-linking'
    ],
    answer: 2,
    ex: 'Tranexamic acid is an antifibrinolytic that helps the socket clot persist. Cross-linking also strengthens a clot, but tranexamic acid protects fibrin that has already formed.',
    why: [
      'Platelet aggregation builds the initial plug. Tranexamic acid acts on the breakdown of fibrin.',
      'Thrombin helps form fibrin. Tranexamic acid slows the loss of fibrin once it forms.',
      'Correct. Slowing fibrinolysis helps preserve the clot at the extraction site.',
      'Cross-linking reinforces the fibrin network. Tranexamic acid limits its breakdown instead.'
    ],
    cue: 'An antifibrinolytic protects existing fibrin.',
    refs: [ 'AC-5' ],
    cc: 'CC8',
    fk: 'FK8',
    cog: 1,
    diff: 2,
    concept: 'local-hemostasis',
    sec: 'medcx-bleeding'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: QB05C,
    id: 'b-medcx-0165',
    case: 'c-medcx-0005',
    phase: 'plan',
    stem: "According to the ADA, what should guide the decision to extract tooth 30 during chemotherapy?",
    choices: ["His current platelet count, as bleeding is the main danger","His current platelet count and ANC, held to one published cutoff","His counts from before chemotherapy, reviewed with oncology","His current counts and overall health, reviewed with oncology"],
    answer: 3,
    ex: "Both his platelet count and his ANC matter because extraction carries bleeding and infection risks. The tempting wrong answer holds them to one cutoff, but published thresholds vary by source, so the ADA advises reviewing his overall health and current blood counts with the oncology team.",
    why: ["The platelet count helps assess bleeding risk but leaves out infection, which depends on his neutrophils.","Both counts matter, but no single evidence-based cutoff exists: published minimums vary by source.","Chemotherapy suppresses the marrow, so counts from before it do not show his risk now.","Correct. The oncology team can interpret his current counts in light of his overall health and the proposed extraction."],
    cue: 'For invasive care during chemotherapy, review present blood counts and health with oncology.',
    refs: [ 'CH-7', 'CH-3' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'cancer-treatment-blood-counts',
    sec: 'medcx-cancer-mronj',
    hy: 'Published platelet thresholds vary, so oncology input matters when planning invasive dental care.'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0166',
    case: 'c-medcx-0008',
    phase: 'tx',
    stem: 'In a separate staff drill about jerking during an injection, an adult with epilepsy has seizures from 9:00 to 9:02 and 9:03 to 9:07. Under CDC guidance, when does timing alone first warrant emergency help?',
    choices: [ '9:00', '9:03', '9:05', '9:06' ],
    answer: 1,
    fixed: true,
    ex: 'The second seizure starts at 9:03, just one minute after the first ends. That rapid recurrence warrants emergency help even though neither seizure lasts longer than five minutes. Waiting until 9:05 counts the gap as seizure time and misses the earlier reason to act.',
    why: [
      'The onset of a single seizure in someone with known epilepsy does not by itself meet a timing criterion.',
      'Correct. A second seizure begins only one minute after the first ends, meeting the CDC criterion for rapid recurrence.',
      'Five minutes have passed since onset, but the seizures were interrupted. Recurrence already warranted help at 9:03.',
      'Adding the two seizure durations gives five minutes at 9:06. The second seizure itself already met the recurrence criterion at 9:03.'
    ],
    cue: 'Time each seizure separately. A quick recurrence warrants emergency help on its own.',
    refs: [ 'EM-7' ],
    cc: "CC16",
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'seizure-first-aid',
    sec: 'medcx-emergencies'
  },

  {
    id: 'b-medcx-0167',
    lec: 'medcx',
    type: 'mcq',
    case: 'c-medcx-0009',
    phase: 'clear',
    stem: 'Her right forearm contains an arteriovenous graft. Which sites should the team use to measure blood pressure and then draw blood?',
    choices: [
      'Left upper arm cuff, left hand draw',
      'Left upper arm cuff, right hand draw',
      'Right upper arm cuff, left hand draw',
      'Right upper arm cuff, right hand draw'
    ],
    answer: 0,
    ex: 'Protect the entire right arm because it contains the dialysis graft. Moving the cuff to the left arm but drawing from the right hand still uses the access arm. A blood draw on that side requires approval from the dialysis team.',
    why: [
      'Correct. Both procedures use the arm opposite the graft.',
      'The cuff is on the appropriate side, but a vein below the graft is still in the access limb.',
      'The left hand is appropriate, but inflating the cuff above the graft still compresses the access arm.',
      'Sites on either side of the graft still expose the access arm to both cuff pressure and venipuncture.'
    ],
    cue: 'Protect the whole access arm, including the hand.',
    refs: [ 'CKD-8' ],
    ov: { inbde: 'DoD2018/CG2026' },
    cc: 'CC8',
    fk: 'FK6',
    cog: 2,
    diff: 2,
    concept: 'hemodialysis-access-arm-protection',
    sec: 'medcx-kidney-liver-endocrine',
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 }
  },

  {
    id: 'b-medcx-0168',
    lec: 'medcx',
    type: 'mcq',
    case: 'c-medcx-0009',
    phase: 'clear',
    stem: 'She reports prolonged oozing from cuts since before her first dialysis session or heparin exposure. Today her hemoglobin is 12.8 g/dL and her platelet count is 224,000/mm³. Which explanation best fits the entire history?',
    choices: [
      'Low clotting factor levels from kidney disease',
      'Platelet dysfunction from kidney disease',
      'Thrombocytopenia from kidney disease',
      'Residual anticoagulation from dialysis heparin'
    ],
    answer: 1,
    ex: 'Kidney failure can impair platelet function even when the platelet count is normal. Heparin can contribute to bleeding now, but the prolonged oozing began before her first exposure. Her bleeding history warrants review with the nephrologist before extraction.',
    why: [
      'The usual bleeding problem in kidney failure is poorly working platelets, not a shortage of clotting factors.',
      'Correct. Platelets can be present in normal numbers yet function poorly enough to prolong bleeding.',
      'Thrombocytopenia means too few platelets. Her count of 224,000/mm³ is normal.',
      'Heparin could aggravate the problem, but it cannot explain bleeding that predates its use.'
    ],
    cue: 'A platelet count measures quantity. Ask how well the platelets work.',
    refs: [ 'CKD-9', 'CKD-7' ],
    ov: { inbde: 'DoD2018/CG2026' },
    cc: 'CC8',
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'ckd-platelet-function-and-bleeding',
    sec: 'medcx-kidney-liver-endocrine',
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 }
  },

  {
    id: 'b-medcx-0169',
    lec: 'medcx',
    type: 'mcq',
    case: 'c-medcx-0009',
    phase: 'plan',
    stem: 'She receives dialysis from 9 a.m. to 1 p.m. on Mondays, Wednesdays and Fridays. Which appointment best fits the usual scheduling preference for elective extraction of tooth 19?',
    choices: [ 'Wednesday at 8 a.m.', 'Friday at 2 p.m.', 'Saturday at 2 p.m.', 'Sunday at 8 a.m.' ],
    answer: 2,
    fixed: true,
    ex: 'Dental reviews generally favor the day after dialysis for invasive care to reduce concern about residual heparin. Saturday follows Friday’s session by one day. Sunday also avoids dialysis but falls two days after treatment. Evidence for this preference is limited, so confirm the plan with her nephrologist.',
    why: [
      'Wednesday is a dialysis day: heparin given from 9 a.m., soon after the extraction, could restart bleeding from the socket.',
      'Friday afternoon falls just after dialysis, when heparin may still increase bleeding risk.',
      'Correct. Saturday is the day after Friday’s session, the timing commonly preferred for invasive dental work.',
      'Sunday is a nondialysis day, but it falls two days after Friday’s session, outside the preferred timing.'
    ],
    cue: 'For elective invasive care, look for the day after dialysis.',
    refs: [ 'CKD-7' ],
    ov: { inbde: 'DoD2018/CG2026' },
    cc: 'CC8',
    fk: 'FK6',
    cog: 2,
    diff: 2,
    concept: 'hemodialysis-invasive-care-timing',
    sec: 'medcx-kidney-liver-endocrine',
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 2 }
  },

  {
    id: 'b-medcx-0170',
    lec: 'medcx',
    type: 'mcq',
    case: 'c-medcx-0010',
    phase: 'plan',
    stem: 'While awaiting a hemostatic plan from his hematologist, which treatment can generally proceed?',
    choices: [
      'Extract tooth 19 using buccal infiltration',
      'Restore tooth 30 using an inferior alveolar nerve block',
      'Extract tooth 19 using an inferior alveolar nerve block',
      'Restore tooth 30 using buccal infiltration'
    ],
    answer: 3,
    fixed: false,
    ex: 'Both the procedure and the injection affect bleeding risk. A routine filling usually requires no factor replacement, and buccal infiltration can provide lower-risk anesthesia for a mandibular molar. An inferior alveolar nerve block for the same filling carries a risk of deep hematoma and calls for systemic hemostatic measures first. Extraction requires a plan with hematology regardless of the injection route.',
    why: [
      'Infiltration reduces injection risk, but even a simple extraction requires a plan with hematology.',
      'The filling is low risk, but a deep block requires systemic hemostatic measures beforehand.',
      'Both the extraction and the deep block require advance planning with hematology.',
      'Correct. A routine filling with buccal infiltration avoids both an invasive procedure and a deep injection.'
    ],
    cue: 'Assess bleeding risk twice, once for the dental work and once for the injection.',
    refs: [ 'BLD-2', 'BLD-3' ],
    ov: { inbde: 'DoD2018/CG2026' },
    cc: 'CC8',
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'hemophilia-dental-procedure-planning',
    sec: 'medcx-bleeding',
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 }
  },

  {
    id: 'b-medcx-0171',
    lec: 'medcx',
    type: 'mcq',
    case: 'c-medcx-0010',
    phase: 'plan',
    fmt: 'not',
    stem: 'Which adjunct would NOT help control bleeding from the extraction of tooth 19?',
    choices: [
      'Oral aminocaproic acid',
      'Intravenous desmopressin',
      'Topical tranexamic acid',
      'Fibrin sealant in the socket'
    ],
    answer: 1,
    fixed: false,
    ex: 'Hemophilia B results from factor IX deficiency. Desmopressin raises factor VIII and von Willebrand factor but has no effect on factor IX. Oral aminocaproic acid can help even though it does not replace factor IX, because it slows the breakdown of the clot.',
    why: [
      'Oral aminocaproic acid can help preserve the clot through systemic antifibrinolytic action.',
      'Correct. Desmopressin can help some people with hemophilia A, but it cannot raise the factor IX level in hemophilia B.',
      'Tranexamic acid can act directly at the socket to slow clot breakdown.',
      'Fibrin sealant provides local bleeding control even in the presence of a clotting factor deficiency.'
    ],
    cue: 'Desmopressin raises factor VIII. Hemophilia B involves a deficiency of factor IX.',
    refs: [ 'BLD-1', 'BLD-4', 'BLD-7' ],
    ov: { inbde: 'DoD2018/CG2026' },
    cc: 'CC8',
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'hemophilia-b-hemostatic-adjuncts',
    sec: 'medcx-bleeding',
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 }
  },

  {
    id: 'b-medcx-0172',
    lec: 'medcx',
    type: 'mcq',
    case: 'c-medcx-0010',
    phase: 'tx',
    stem: 'After the extraction, which over-the-counter analgesic is most appropriate for mild pain?',
    choices: [ 'Acetaminophen', 'Ibuprofen', 'Aspirin', 'Naproxen sodium' ],
    answer: 0,
    fixed: false,
    ex: 'Acetaminophen is appropriate for mild postoperative pain in hemophilia. Ibuprofen is a common choice for dental pain, but it belongs to the nonselective NSAIDs that the World Federation of Hemophilia advises avoiding.',
    why: [
      'Correct. Acetaminophen can relieve mild dental pain without the added bleeding risk of a nonselective NSAID.',
      'Ibuprofen has anti-inflammatory effects, but it is a nonselective NSAID and should be avoided in hemophilia.',
      'Aspirin is also an NSAID that should be avoided for pain relief in hemophilia.',
      'Naproxen sodium is a nonselective NSAID. The exception for selective COX-2 inhibitors does not apply.'
    ],
    cue: 'For mild pain in hemophilia, choose acetaminophen and avoid nonselective NSAIDs.',
    refs: [ 'BLD-9' ],
    ov: { inbde: 'DoD2018/CG2026' },
    cc: 'CC8',
    fk: 'FK8',
    cog: 2,
    diff: 1,
    concept: 'hemophilia-analgesic-selection',
    sec: 'medcx-bleeding',
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 }
  },

  {
    id: 'b-medcx-0173',
    lec: 'medcx',
    type: 'mcq',
    case: 'c-medcx-0011',
    phase: 'plan',
    stem: 'For a month he has used albuterol on two days each week to prevent symptoms before running and on three other days for wheezing. Which assessment of asthma control is best supported?',
    choices: [
      'Likely adequate given today’s clear lung exam',
      'Likely adequate given twice-daily controller use',
      'Possibly inadequate given 3 days of rescue use per week',
      'Possibly inadequate given 5 days of rescue use per week'
    ],
    answer: 2,
    fixed: false,
    ex: 'Only the three days when he needed relief from wheezing count toward the assessment. Counting five days would include preventive doses before exercise. Needing albuterol for symptoms on more than two days per week suggests inadequate control and warrants reassessment.',
    why: [
      'Clear lungs today do not rule out frequent symptoms over the past month.',
      'Twice-daily fluticasone is maintenance therapy. He still needed relief on three days each week.',
      'Correct. Using albuterol for wheezing three days a week exceeds the threshold of two days per week.',
      'The concern about control is justified, but the two days of preventive use before running do not count as rescue days.'
    ],
    cue: 'Count days of symptom relief. Exclude doses taken just to prevent exercise symptoms.',
    refs: [ 'RES-1', 'RES-7' ],
    ov: { inbde: 'DoD2018/CG2026' },
    cc: 'CC9',
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'asthma-control-and-appointment',
    sec: 'medcx-asthma-copd',
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 2 }
  },

  {
    id: 'b-medcx-0174',
    lec: 'medcx',
    type: 'mcq',
    case: 'c-medcx-0011',
    phase: 'plan',
    fmt: 'not',
    stem: 'When reviewing pain control options, which past reaction would NOT by itself contraindicate ibuprofen under its labeling?',
    choices: [
      'Nausea after aspirin',
      'Wheezing after naproxen',
      'Hives after aspirin',
      'Lip swelling after naproxen'
    ],
    answer: 0,
    fixed: false,
    ex: 'Isolated nausea after aspirin does not establish the type of NSAID sensitivity that rules out ibuprofen. Hives can seem less concerning than wheezing, but the label includes hives even when breathing was normal. His asthma still calls for caution.',
    why: [
      'Correct. Nausea alone falls outside the respiratory and allergic reactions listed as contraindications.',
      'Naproxen is another NSAID. Bronchospasm after it raises concern for a serious reaction to ibuprofen as well.',
      'The label specifically includes aspirin-induced hives, even without an asthma attack.',
      'Lip swelling suggests an allergic reaction to another NSAID, which also rules out ibuprofen.'
    ],
    cue: 'Ask what happened after the NSAID. Hives count even without wheezing.',
    refs: [ 'RES-3', 'RES-4' ],
    ov: { inbde: 'DoD2018/CG2026' },
    cc: "CC27",
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'asthma-nsaid-cross-reactivity',
    sec: 'medcx-asthma-copd',
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 }
  },

  {
    id: 'b-medcx-0175',
    lec: 'medcx',
    type: 'mcq',
    case: 'c-medcx-0011',
    phase: 'tx',
    stem: 'At a follow-up visit he has his first episode of mild oral candidiasis. Which initial plan is most appropriate?',
    choices: [
      'Add water rinses alone and continue fluticasone',
      'Start an antifungal and suspend fluticasone',
      'Use water rinses alone and suspend fluticasone',
      'Start an antifungal and continue fluticasone'
    ],
    answer: 3,
    fixed: false,
    ex: 'Inhaled fluticasone can promote oral candidiasis. Holding the steroid may seem logical because it contributed to the infection, but the usual approach is to treat the thrush with an antifungal while continuing the asthma controller.',
    why: [
      'Rinsing with water and spitting after each dose helps prevent thrush. Rinses alone leave the infection untreated.',
      'An antifungal is appropriate, but routinely stopping the controller for mild thrush is unnecessary.',
      'This interrupts maintenance therapy and relies on a preventive rinse to treat an established infection.',
      'Correct. An antifungal treats the candidiasis while continued fluticasone maintains asthma therapy.'
    ],
    cue: 'Rinse and spit for prevention. Treat established thrush with an antifungal.',
    refs: [ 'RES-6', 'RES-7' ],
    ov: { inbde: 'DoD2018/CG2026' },
    cc: 'CC9',
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'inhaled-steroid-oral-candidiasis',
    sec: 'medcx-asthma-copd',
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 }
  },

  {
    id: 'b-medcx-0176',
    lec: 'medcx',
    type: 'mcq',
    case: 'c-medcx-0011',
    phase: 'tx',
    stem: 'During a later visit, inhaled albuterol and oxygen ease an asthma attack. Two minutes later, wheezing returns and he can speak only a few words at a time. When should the team activate EMS?',
    choices: [
      'After another trial of albuterol fails',
      'Now, while continuing respiratory support',
      'When he loses the ability to use his inhaler',
      'When signs of upper airway swelling appear'
    ],
    answer: 1,
    fixed: false,
    ex: 'The relief lasted just two minutes, and he now struggles to speak. This deterioration warrants immediate emergency help even though he initially responded. Waiting for a second albuterol trial to fail would delay transfer during a severe attack.',
    why: [
      'The brief response already shows that relief was unsustained. Further treatment can proceed while help is on the way.',
      'Correct. Rapid recurrence with difficulty speaking warrants calling EMS now and continuing support.',
      'Inability to use an inhaler changes drug delivery. Severe or worsening symptoms warrant help before that point.',
      'Airway swelling would raise concern for anaphylaxis. A worsening asthma attack alone can require emergency transfer.'
    ],
    cue: 'Brief improvement followed by worsening is a reason to call EMS.',
    refs: [ 'RES-8', 'RES-9', 'RES-10' ],
    ov: { inbde: 'DoD2018/CG2026' },
    cc: "CC16",
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'asthma-emergency-transfer',
    sec: 'medcx-emergencies',
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 }
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0177',
    phase: 'plan',
    pbox: {
      patient: 'Male, 61 years old',
      cc: '"My filling chipped." (1 week)',
      hx: [
        'COPD stable for 2 years',
        'Well-controlled hypertension',
        'Tiotropium daily and lisinopril daily',
        'Smokes 5 cigarettes daily'
      ],
      findings: [
        'Stops for breath after walking one block on level ground',
        'Comfortable at rest',
        'BMI 34 kg/m²',
        'BP 128/76 mm Hg'
      ]
    },
    stem: 'Which finding most strongly supports ASA III instead of ASA II when planning restorative care?',
    choices: [
      'Current smoking pattern',
      'Limited walking tolerance',
      'Treated blood pressure',
      'Body mass index'
    ],
    answer: 1,
    ex: 'Breathlessness limits even a short walk on level ground, consistent with substantial functional impairment from COPD. That supports ASA III. Current smoking increases health risks, but the ASA lists smoking alone under class II.',
    why: [
      'Current smoking by itself is an ASA II example, even with daily use.',
      'Correct. Having to stop after one block shows how much his lung disease limits ordinary activity.',
      'His hypertension is well controlled, consistent with ASA II when considered alone.',
      'A BMI of 34 falls in the ASA II obesity range. The ASA III example starts at 40.'
    ],
    cue: 'Ask how far the patient can walk before symptoms interrupt the activity.',
    refs: [ 'ASA-2', 'ASA-3' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 2,
    diff: 2,
    concept: 'history-conditions-and-current-function',
    sec: 'medcx-history-asa'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0178',
    phase: 'plan',
    pbox: {
      patient: 'Female, 56 years old',
      cc: '"The pain kept me awake all night." (2 days)',
      hx: [ 'Hypertension', 'Amlodipine daily', 'No known allergies', 'Retired teacher' ],
      findings: [
        'BP 188/96 mm Hg, then 186/94 after rest',
        'Severe spontaneous pain from tooth 30',
        'No chest pain, dyspnea, headache or visual changes',
        'No facial swelling'
      ]
    },
    stem: 'Pain may be raising her BP. Under the ADA Practical Guide, how should the dentist manage emergency pulpal treatment?',
    choices: [
      'Begin with BP checks every 10–15 minutes',
      'Wait for a routine visit with her physician',
      'Consult her physician now before starting',
      'Perform pulpotomy first and refer afterward'
    ],
    answer: 2,
    ex: 'The repeat systolic pressure is 186 mm Hg, above the ADA consultation threshold even though the diastolic value is 94. Contact her physician promptly before dental intervention. Monitoring every 10–15 minutes during pain relief fits a lower systolic range of 160–180 mm Hg.',
    why: [
      'Pain can justify monitored emergency care in the intermediate range, but 186 mm Hg exceeds it.',
      'The confirmed systolic value calls for prompt referral. Waiting for routine follow-up delays assessment.',
      'Correct. Systolic pressure remains above 180 mm Hg, so medical consultation precedes emergency dental care.',
      'Treating the tooth before consultation reverses the recommended sequence at 186/94.'
    ],
    cue: 'Above 180 systolic on repeat, consult before emergency dental treatment.',
    refs: [ 'BP-3' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'ada-dental-bp-action',
    sec: 'medcx-vitals-bp',
    hy: 'The ADA dental guide and the surgical guideline use different thresholds, so the source must be recognized.'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0179',
    phase: 'plan',
    pbox: {
      patient: 'Male, 68 years old',
      cc: '"My bottom teeth are getting loose." (6 months)',
      hx: [ 'Atrial fibrillation', 'Edoxaban once daily', 'No previous surgical bleeding', 'Former smoker' ],
      findings: [
        'Six mandibular extractions with alveoloplasty planned',
        'BP 132/82 mm Hg',
        'Surgeon anticipates increased bleeding risk'
      ]
    },
    stem: 'Which adjustment is NOT among the ADA options to discuss with his prescriber for this surgery?',
    choices: [
      'Withhold edoxaban for five days beforehand',
      'Schedule surgery late in the dosing interval',
      'Delay a scheduled dose until after surgery',
      'Interrupt edoxaban for 24–48 hours'
    ],
    answer: 0,
    ex: 'Extensive surgery warrants discussion with the prescriber before changing edoxaban. The ADA describes a brief interruption of 24–48 hours as one option. Delaying a scheduled dose may also be considered, whereas a five-day interruption exceeds the interval described.',
    why: [
      'Correct. A five-day hold extends beyond the short interruption the ADA describes for higher bleeding risk.',
      'Timing surgery well after the prior dose is an option to review with the physician.',
      'The physician may advise delaying the dose due around the time of surgery.',
      'The physician can consider a one- to two-day interruption for a procedure with increased bleeding risk.'
    ],
    cue: 'Discuss timing first. The ADA describes a possible DOAC hold of 24–48 hours.',
    refs: [ 'AC-3' ],
    cc: 'CC8',
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'doac-dental-management',
    sec: 'medcx-bleeding',
    fmt: 'not',
    hy: 'Most dental procedures do not require a DOAC change; a higher-risk plan needs the physician.'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0180',
    phase: 'plan',
    pbox: {
      patient: 'Female, 62 years old',
      cc: '"My cracked tooth hurts when I bite." (4 days)',
      hx: [
        'Cirrhosis',
        'No anticoagulant therapy',
        'No prior bleeding after dental care',
        'No alcohol use'
      ],
      findings: [
        'Tooth 14 requires extraction',
        'Today’s INR 2.1 and platelet count 154,000/µL',
        'No spontaneous gingival bleeding'
      ]
    },
    stem: 'How should the dentist use these results when discussing extraction with her physician?',
    choices: [
      'Use the therapeutic warfarin range to assess safety',
      'Request correction of the INR to below 1.5',
      'Use the platelet count to exclude excess bleeding',
      'Assess liver impairment and plan local hemostasis'
    ],
    answer: 3,
    ex: 'Cirrhosis alters several parts of clotting, and the INR captures only part of that balance. The warfarin range may look reassuring at 2.1, but she takes no anticoagulant and her INR cannot reliably predict surgical bleeding. Review liver function with her physician and prepare measures such as pressure and sutures.',
    why: [
      'Warfarin thresholds apply to patients taking that drug. Cirrhosis requires a separate assessment.',
      'There is no established extraction target of 1.5 in cirrhosis to justify routine correction.',
      'A preserved platelet count cannot establish the overall bleeding risk in cirrhosis.',
      'Correct. The physician can assess hepatic impairment, and local measures help control bleeding at the socket.'
    ],
    cue: 'An INR of 2.1 has different implications on warfarin and in cirrhosis.',
    refs: [ 'LIV-1', 'LIV-2', 'AC-1', 'AC-5' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 3,
    diff: 3,
    concept: 'cirrhosis-hemostasis-and-labs',
    sec: 'medcx-kidney-liver-endocrine'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0181',
    phase: 'plan',
    pbox: {
      patient: 'Female, 70 years old',
      cc: '"A piece of my tooth broke off." (3 days)',
      hx: [
        'Osteoporosis with a prior vertebral fracture',
        'Denosumab every 6 months for 5 years',
        'No history of cancer',
        'Walks daily'
      ],
      findings: [ 'Nonrestorable tooth 29', 'Intact mucosa without exposed bone', 'BP 124/76 mm Hg' ]
    },
    stem: 'Her prescriber asks about interrupting therapy for extraction. Which advice fits the 2022 AAOMS position?',
    choices: [
      'Base the interruption on a serum CTX result',
      'Weigh rebound fracture risk before a pause',
      'Interrupt therapy after four years of use',
      'Apply the same risk estimate as in cancer care'
    ],
    answer: 1,
    ex: 'Interrupting denosumab can cause rebound bone loss and more vertebral fractures, a particular concern given her history. AAOMS reached no consensus on routine drug holidays. The familiar four-year trigger came from older advice on oral bisphosphonates and does not govern her denosumab treatment.',
    why: [
      'Serum CTX has no validated role in deciding when to interrupt treatment for dental surgery.',
      'Correct. The potential for vertebral fractures after stopping denosumab matters when weighing an interruption.',
      'The older four-year criterion concerned oral bisphosphonates and is absent from the 2022 recommendations.',
      'Jaw osteonecrosis risk is substantially higher with antiresorptive treatment for malignancy than for osteoporosis.'
    ],
    cue: 'Ask why the drug was prescribed and what stopping it could cost the patient.',
    refs: [ 'MR-3', 'MR-5' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'antiresorptive-risk-and-drug-holiday',
    sec: 'medcx-cancer-mronj'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 2 },
    id: 'b-medcx-0182',
    phase: 'plan',
    pbox: {
      patient: 'Female, 32 years old',
      cc: '"My jaw still aches where the tooth came out." (2 days)',
      hx: [
        'Pregnant at 24 weeks',
        'Prenatal vitamin',
        'Uncomplicated extraction 2 days ago',
        'No known allergies'
      ],
      findings: [
        'Socket healing normally',
        'BP 118/70 mm Hg',
        'Obstetrician is reviewing a proposed course of ibuprofen'
      ]
    },
    stem: 'Under the prescription ibuprofen label, continuing treatment beyond what duration at this gestational age warrants considering ultrasound monitoring for oligohydramnios?',
    choices: [ '12 hours', '24 hours', '48 hours', '72 hours' ],
    answer: 2,
    ex: 'At 24 weeks, ibuprofen can impair fetal kidney function and reduce amniotic fluid. If treatment is necessary, use the lowest effective dose for the shortest possible time. Consider ultrasound if use exceeds 48 hours, since waiting for 72 hours delays monitoring beyond the label’s threshold. From about 30 weeks onward, avoid ibuprofen because it can close the fetal ductus arteriosus prematurely.',
    why: [
      'Twelve hours is earlier than the monitoring interval described in the label.',
      'One day of therapy falls short of the label’s two-day interval.',
      'Correct. At this stage of pregnancy, consider checking amniotic fluid if treatment exceeds 48 hours.',
      'The recommendation applies once treatment continues past two days, before a third full day has elapsed.'
    ],
    cue: 'From about 20 weeks to before 30 weeks, consider ultrasound if necessary ibuprofen therapy exceeds 48 hours. Avoid ibuprofen from about 30 weeks onward.',
    refs: [ 'PG-6' ],
    cc: 'CC8',
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'pregnancy-dental-care-and-medications',
    sec: 'medcx-pregnancy',
    fixed: true
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0183',
    phase: 'plan',
    pbox: {
      patient: 'Male, 51 years old',
      cc: '"My loose tooth catches on my lip." (1 month)',
      hx: [
        'Previous infective endocarditis',
        'Takes a daily multivitamin',
        'Amoxicillin caused hives within an hour',
        'Nonsmoker'
      ],
      findings: [ 'Tooth 8 requires extraction', 'Able to take oral medication', 'BP 122/78 mm Hg' ]
    },
    stem: 'Which oral antibiotic is NOT an AHA option for endocarditis prophylaxis given his reaction history?',
    choices: [ 'Doxycycline', 'Azithromycin', 'Clarithromycin', 'Cephalexin' ],
    answer: 3,
    ex: 'His previous endocarditis qualifies him for prophylaxis before extraction. Cephalexin can be used for some penicillin allergies, but the AHA excludes cephalosporins after penicillin-associated hives. Doxycycline, a tetracycline rather than a macrolide, is also an AHA oral option.',
    why: [
      'The AHA includes doxycycline among oral alternatives after penicillin allergy.',
      'Azithromycin is a listed macrolide alternative for someone who developed hives with amoxicillin.',
      'Clarithromycin is another oral macrolide option in the AHA regimen.',
      'Correct. Hives indicate urticaria, a reaction that rules out cephalexin under AHA guidance.'
    ],
    cue: 'Ask what the allergy looked like. Hives exclude cephalosporins for AHA prophylaxis.',
    refs: [ 'IE-2', 'IE-4', 'IE-5', 'IE-7' ],
    cc: "CC26",
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'ie-prophylaxis-regimen-and-allergy',
    sec: 'medcx-cardio-ie',
    fmt: 'not',
    hy: 'The timing, drug choice, allergy history, and removal of clindamycin are commonly tested together.'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 2 },
    id: 'b-medcx-0184',
    phase: 'plan',
    pbox: {
      patient: 'Female, 15 years old',
      cc: '"I’ve been asking about sealants for my back teeth." (1 month)',
      hx: [
        'Allogeneic hematopoietic cell transplant 120 days ago',
        'Chronic graft-versus-host disease',
        'Prednisone and tacrolimus',
        'No medication allergies'
      ],
      findings: [ 'Fully erupted second molars with deep fissures', 'No caries or oral pain' ]
    },
    stem: 'According to the AAPD, which milestone should guide her dentist and transplant team in scheduling elective sealants?',
    choices: [
      'Documented recovery of immune function',
      'Completion of 100 days after transplant',
      'Completion of six months after transplant',
      'Return of the platelet count to normal'
    ],
    answer: 0,
    ex: 'The AAPD recommends waiting at least 100 days after hematopoietic cell transplantation before elective dental care. At day 120, she has passed that minimum, but chronic graft-versus-host disease can delay immune recovery. Defer sealants until the transplant team confirms that her immune function has recovered.',
    why: [
      'Correct. The transplant team should confirm immune recovery before elective dental care resumes.',
      'Day 100 marks the minimum waiting period. Immune suppression may persist beyond it.',
      'The AAPD bases scheduling on immune recovery after the minimum wait, so reaching six months alone is insufficient.',
      'A normal platelet count alone does not establish the immune recovery required for elective care.'
    ],
    cue: 'After hematopoietic cell transplantation, check both the day count and immune recovery.',
    refs: [ 'TX-1', 'TX-2' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 3,
    diff: 2,
    concept: 'transplant-dental-timing-and-prophylaxis',
    sec: 'medcx-sickle-transplant'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0185',
    phase: 'tx',
    pbox: {
      patient: 'Male, 63 years old',
      cc: '"My crown feels loose." (3 days)',
      hx: [ 'Coronary artery disease', 'Aspirin daily', 'Former smoker' ],
      findings: [
        'Collapses in the waiting room without a pulse or normal breathing',
        'EMS activated and AED requested',
        'CPR underway at 110 compressions/min, 1.5 inches deep with full recoil',
        'Two breaths after every 30 compressions'
      ]
    },
    stem: 'Which change would bring his CPR into line with American Red Cross recommendations?',
    choices: [
      'Increase the rate to 130 compressions/min',
      'Give two breaths after 15 compressions',
      'Increase the depth to at least 2 inches',
      'Allow partial recoil between compressions'
    ],
    answer: 2,
    ex: 'His compressions are too shallow for an adult. The team should reach at least 2 inches while maintaining full recoil. Speeding up to 130 per minute would exceed the target rate without correcting the depth.',
    why: [
      'The current rate of 110 falls within the recommended range of 100–120 per minute.',
      'The team is already using the adult ratio of 30 compressions to two breaths.',
      'Correct. A depth of 1.5 inches falls short of the adult minimum of 2 inches.',
      'Full chest recoil is appropriate. Limiting recoil would introduce another error.'
    ],
    cue: 'Check rate, depth and recoil separately during CPR.',
    refs: [ 'EM-5' ],
    cc: "CC16",
    fk: 'FK6',
    cog: 2,
    diff: 2,
    concept: 'office-emergency-sequence-and-cpr',
    sec: 'medcx-emergency-prep'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 2 },
    id: 'b-medcx-0186',
    phase: 'plan',
    pbox: {
      patient: 'Female, 66 years old',
      cc: '"My lower jaw has started aching." (3 weeks)',
      hx: [
        'Radiation for oropharyngeal carcinoma 4 years ago',
        'No antiresorptive exposure',
        'No extractions since radiation',
        'Former smoker'
      ],
      findings: [
        'Mucosa intact over the right mandible',
        'Imaging shows bone necrosis within the irradiated field'
      ]
    },
    stem: 'Under the 2025 international consensus definition, which additional finding is essential before diagnosing osteoradionecrosis?',
    choices: [
      'Bone exposure lasting at least three months',
      'Exclusion of active cancer at the affected site',
      'A pathologic fracture through the lesion',
      'Prior surgical trauma to the involved bone'
    ],
    answer: 1,
    ex: 'Imaging can establish bone death beneath intact mucosa in an irradiated area, but the team must exclude active malignancy there. The older three-month exposure criterion is tempting. The 2025 consensus sets no minimum exposure time and permits diagnosis without visible bone.',
    why: [
      'Three months of exposed bone belongs to the classic definition. The newer consensus allows radiographic evidence alone to document necrosis.',
      'Correct. Active cancer at the site of suspected radiation injury must be excluded.',
      'A fracture is one possible radiographic manifestation. Imaging here already shows necrosis.',
      'Surgery can trigger osteoradionecrosis, but spontaneous cases also occur.'
    ],
    cue: 'Intact mucosa can cover necrotic bone. Check imaging and exclude local cancer.',
    refs: [ 'ORN-4', 'ORN-5', 'ORN-6' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 3,
    diff: 3,
    concept: 'radiation-and-orn-prevention',
    sec: 'medcx-cancer-mronj'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 },
    id: 'b-medcx-0187',
    phase: 'tx',
    pbox: {
      patient: 'Male, 26 years old',
      cc: '"I feel sick to my stomach." (1 minute)',
      hx: [ 'Dental anxiety', 'No regular medications', 'Prior faint during a blood draw', 'Nonsmoker' ],
      findings: [
        'Became pale and sweaty as the syringe was prepared',
        'Lost consciousness while seated',
        'Pulse and breathing maintained',
        'Awoke after 3 minutes despite prompt supine positioning',
        'Now alert and oriented'
      ]
    },
    stem: 'Which detail most strongly warrants evaluating causes beyond an uncomplicated vasovagal faint?',
    choices: [
      'Time taken to regain consciousness',
      'Nausea before losing consciousness',
      'Sweating at the sight of the syringe',
      'Past loss of consciousness during venipuncture'
    ],
    answer: 0,
    ex: 'A needle trigger and nausea favor a vasovagal episode, but three minutes of unconsciousness despite reclining is atypically long. A previous faint with a blood draw fits the same trigger. Delayed awakening warrants evaluation for other causes even though he is now oriented.',
    why: [
      'Correct. Remaining unconscious for three minutes despite positioning is a warning sign of delayed recovery.',
      'Nausea is a common warning symptom before a vasovagal faint.',
      'Sweating during anticipation of an injection fits a typical vasovagal prodrome.',
      'The prior episode followed a recognizable trigger, which supports a reflex faint.'
    ],
    cue: 'Time the loss of consciousness separately from lingering nausea or fatigue.',
    refs: [ 'SYN-1', 'SYN-2', 'SYN-3', 'SYN-4', 'SYN-6' ],
    cc: "CC16",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: 'vasovagal-syncope-response',
    sec: 'medcx-emergencies'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: QB05D,
    id: 'b-medcx-0188',
    case: 'c-medcx-0005',
    phase: 'plan',
    stem: "Oncology repeats his counts 24 hours before the planned extraction, as the archived NIDCR guide advises. Platelets are 82,000/mm³ and the ANC is 900/mm³. Which result falls below that guide’s cutoffs for going ahead?",
    choices: ["The platelet count only","The ANC only","Both results","Neither result"],
    answer: 1,
    fixed: false,
    ex: "The archived NIDCR guide uses 75,000/mm³ for platelets and 1,000/mm³ for the ANC. On the earlier draw his platelets were the problem. Now they clear the cutoff and the ANC does not, which is why fresh counts matter. For an ANC this low, the guide advises postponing or considering prophylactic antibiotics. Other sources use different cutoffs.",
    why: ["The platelet count has recovered to 82,000/mm³, above the guide’s 75,000/mm³ cutoff.","Correct. The ANC is under the guide’s 1,000/mm³ cutoff, and the platelets are above 75,000/mm³.","The ANC is below its cutoff, but the platelets now clear theirs.","The platelets clear their cutoff, but the ANC has dropped below 1,000/mm³."],
    cue: "Archived NIDCR guide: platelets 75,000, ANC 1,000. Check both on fresh counts.",
    refs: [ 'CH-2' ],
    cc: 'CC8',
    fk: 'FK6',
    cog: 2,
    diff: 2,
    concept: 'cancer-treatment-blood-counts',
    sec: 'medcx-cancer-mronj',
    hy: 'The archived NIDCR guide specifies blood work 24 hours before invasive dental care during chemotherapy.'
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 4 },
    id: 'b-medcx-0189',
    case: 'c-medcx-0004',
    phase: 'plan',
    stem: 'Her physician identifies an elevated bleeding risk and advises taking both apixaban doses on schedule at 11 a.m. and 11 p.m. Which extraction appointment best applies the ADA scheduling strategy to reduce bleeding risk?',
    choices: [ '8:30 a.m.', '9:30 a.m.', '12:30 p.m.', '4:30 p.m.' ],
    answer: 1,
    ex: 'With her physician’s guidance, the team can schedule the extraction as far as possible from the preceding apixaban dose. At 9:30 a.m., 10½ hours have passed since the 11 p.m. dose. The latest slot, 4:30 p.m., comes only 5½ hours after she takes her morning dose.',
    why: [
      'At 8:30 a.m., 9½ hours have elapsed since the evening dose. A later morning slot adds another hour.',
      'Correct. The 9:30 a.m. appointment gives the longest interval since her last dose, 10½ hours.',
      'The 11 a.m. dose starts a new interval, leaving just 1½ hours before the 12:30 p.m. appointment.',
      'The last appointment of the day is only 5½ hours after the 11 a.m. dose.'
    ],
    cue: 'Count from the preceding dose, which changes at 11 a.m.',
    refs: [ 'AC-3' ],
    cc: 'CC8',
    fk: 'FK8',
    cog: 3,
    diff: 2,
    concept: 'doac-dental-management',
    sec: 'medcx-bleeding',
    hy: 'For elevated bleeding risk, the physician may advise scheduling the extraction late in the dosing interval.',
    fixed: true
  },

  {
    lec: 'medcx',
    type: 'mcq',
    ov: { inbde: 'DoD2018/CG2026' },
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 5 },
    id: 'b-medcx-0190',
    case: 'c-medcx-0004',
    phase: 'plan',
    stem: 'She asks about pausing clopidogrel while continuing apixaban. Which ischemic event is the most direct concern if she does so?',
    choices: [
      'Cardioembolic ischemic stroke',
      'Acute mesenteric ischemia',
      'Acute lower limb ischemia',
      'Acute myocardial infarction'
    ],
    answer: 3,
    ex: 'Clopidogrel helps prevent platelet aggregation inside the coronary stent placed 5 months ago. Stopping it prematurely could allow a clot to obstruct blood flow to the heart muscle and cause an acute myocardial infarction. Apixaban would still provide anticoagulation to reduce her risk of cardioembolic stroke from atrial fibrillation, but it cannot replace the antiplatelet effect of clopidogrel.',
    why: [
      'Atrial fibrillation raises her risk of cardioembolic stroke, but she would continue taking apixaban for that risk.',
      'Mesenteric ischemia would involve loss of blood flow to the bowel. Her recent vascular procedure involved a coronary artery.',
      'An embolus from the heart could obstruct a leg artery, but she would continue anticoagulation. The interrupted therapy protects a vessel supplying the heart.',
      'Correct. Premature interruption of clopidogrel can lead to thrombosis in the coronary stent and an acute myocardial infarction.'
    ],
    cue: 'Identify which vessel loses antiplatelet protection and which tissue it supplies.',
    refs: [ 'AC-4', 'AC-3', 'AC-5' ],
    cc: 'CC8',
    fk: 'FK8',
    cog: 2,
    diff: 2,
    concept: 'antiplatelet-and-coronary-stent',
    sec: 'medcx-bleeding'
  },
 {
   id: 'b-medcx-0191',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Male, 52 years old',
     cc: '"My back tooth chipped while eating." (3 days)',
     hx: [
       'Type 2 diabetes, well controlled with metformin',
       'Smokes half a pack of cigarettes daily',
       'Drinks alcohol socially on weekends',
       'Latex allergy; works as an accountant'
     ],
     findings: [
       'BMI 42 kg/m²; BP 128/76 mm Hg; pulse 74/min',
       'No chest pain or shortness of breath at rest',
       'Tooth 18 fractured; no fever or swelling'
     ]
   },
   stem: 'Under the ASA Physical Status Classification, which class best fits this routine extraction visit?',
   choices: [
     'ASA II',
     'ASA III',
     'ASA IIIE',
     'ASA IV'
   ],
   answer: 1,
   fixed: true,
   ex: 'Well-controlled diabetes, current smoking, and social alcohol use all fit ASA II, making ASA II the most tempting wrong answer. However, a BMI of 42 kg/m² meets the ASA III threshold for morbid obesity (BMI ≥40), which outweighs those milder findings. No life- or limb-threatening emergency is present, so the E modifier does not apply.',
   why: [
     'Smoking, social drinking, well-controlled diabetes, and obesity with BMI 30–40 are ASA II, but his BMI of 42 kg/m² crosses into ASA III.',
     'Correct. Morbid obesity (BMI ≥40) is an explicit ASA III example, placing him above ASA II even with otherwise mild conditions.',
     'The E modifier is added only when postponing care poses serious risk to survival or bodily integrity, which is absent here.',
     'ASA IV is reserved for severe systemic disease posing a constant threat to life, such as an MI or stroke within 3 months.'
   ],
   cue: 'BMI over 30 to under 40 is ASA II; BMI 40 or more bumps the class to ASA III.',
   refs: [
     'ASA-2',
     'ASA-3',
     'ASA-4',
     'ASA-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'asa-status-and-functional-limitation',
   sec: 'medcx-history-asa',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0192',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 54 years old',
     cc: '"My gums bleed when I brush." (2 months)',
     hx: [
       'Hypertension treated with losartan',
       'No prior diabetes diagnosis',
       'No excessive thirst or frequent urination',
       'No drug allergies; former smoker'
     ],
     findings: [
       'BP 132/82 mm Hg; pulse 76/min',
       'Generalized gingival inflammation',
       'Referred to her physician for diabetes screening'
     ]
   },
   stem: 'Which laboratory result from the physician meets a diagnostic criterion for diabetes?',
   choices: [
     'Hemoglobin A1C of 6.3%',
     'Fasting plasma glucose of 124 mg/dL',
     '2-hour OGTT glucose of 204 mg/dL',
     'Random plasma glucose of 190 mg/dL'
   ],
   answer: 2,
   fixed: false,
   ex: 'A 2-hour oral glucose tolerance test (OGTT) plasma glucose of 200 mg/dL or higher meets the diagnostic criterion for diabetes, so 204 mg/dL qualifies. The most tempting wrong answer is a fasting plasma glucose of 124 mg/dL, which sits just below the 126 mg/dL diabetes cutoff and falls in prediabetes.',
   why: [
     'An A1C of 5.7% to 6.4% indicates prediabetes; diabetes requires 6.5% or higher.',
     'A fasting plasma glucose of 100 to 125 mg/dL falls in the prediabetes range, just below the 126 mg/dL diabetes cutoff.',
     'Correct. A 2-hour OGTT plasma glucose of 200 mg/dL or above diagnoses diabetes.',
     'Random plasma glucose must be 200 mg/dL or higher with symptoms to diagnose diabetes; 190 mg/dL is below that threshold.'
   ],
   cue: 'Diabetes thresholds: A1C ≥6.5%, fasting ≥126, 2-hour OGTT ≥200, or random ≥200 with symptoms.',
   refs: [
     'DM-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC7",
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'diabetes-diagnostic-cutoffs',
   sec: 'medcx-diabetes',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0193',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 3 years old, weight 15 kg',
     cc: '"She got drowsy and cannot swallow." (2 minutes)',
     hx: [
       'Type 1 diabetes managed with insulin',
       'No known drug or food allergies',
       'Mother is present in the operatory'
     ],
     findings: [
       'Point-of-care blood glucose 44 mg/dL',
       'Unresponsive and unable to swallow safely',
       'Pulse present; breathing; EMS called'
     ]
   },
   stem: 'Using the labeled weight-based range for injectable glucagon, which dose falls within the recommended pediatric range?',
   choices: [
     '150 mcg intramuscularly',
     '375 mcg intramuscularly',
     '600 mcg intramuscularly',
     '1,000 mcg intramuscularly'
   ],
   answer: 1,
   fixed: true,
   ex: 'For a child weighing under 20 kg, the injectable glucagon label allows either a fixed 0.5 mg dose or 20 to 30 mcg/kg. At 15 kg, the weight-based range is 300 to 450 mcg, making 375 mcg (25 mcg/kg) the only option inside that range. The most tempting wrong answer is 1,000 mcg (1 mg), which is the standard dose for patients weighing 20 kg or more.',
   why: [
     '150 mcg equals 10 mcg/kg for a 15 kg child, falling below the 20 to 30 mcg/kg range (and resembling the 0.15 mg pediatric epinephrine auto-injector dose).',
     'Correct. 20 to 30 mcg/kg multiplied by 15 kg gives 300 to 450 mcg, and 375 mcg equals 25 mcg/kg.',
     '600 mcg equals 40 mcg/kg, exceeding both the 30 mcg/kg ceiling and the 0.5 mg fixed dose for children under 20 kg.',
     '1,000 mcg (1 mg) is the injectable glucagon dose for adults and children weighing 20 kg or more.'
   ],
   cue: 'Under 20 kg: glucagon 0.5 mg or 20–30 mcg/kg (15 kg → 300–450 mcg).',
   refs: [
     'DM-3',
     'DM-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC16",
   fk: 'FK6',
   cog: 3,
   diff: 3,
   concept: 'severe-hypoglycemia-glucagon',
   sec: 'medcx-diabetes',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0194',
   lec: 'medcx',
   type: 'mcq',
   pbox: {"patient":"Female, 38 years old","cc":"\"I feel dizzy and confused.\" (2 minutes)","hx":["Type 1 diabetes treated with insulin injections","Hypothyroidism treated with levothyroxine","No medication allergies; nonsmoker"],"findings":["Initial glucose 46 mg/dL; became unresponsive","EMS called; 3 mg intranasal glucagon given","At 15 minutes, still unresponsive on her side","EMS not yet arrived; breathing normally"]},
   stem: 'What is the best immediate step while waiting for EMS?',
   choices: [
     'Repeat 3 mg of intranasal glucagon',
     'Place oral glucose gel in the cheek',
     'Give 1 mg of intranasal glucagon',
     'Wait 15 more minutes to redose'
   ],
   answer: 0,
   fixed: false,
   ex: 'If an unresponsive hypoglycemic patient has no response 15 minutes after the initial intranasal glucagon dose, a second equal 3 mg dose may be given while awaiting EMS. The most tempting wrong answer is 1 mg intranasal glucagon, which confuses the 1 mg adult injection dose with the 3 mg intranasal dose. Nothing may be placed in the mouth while she cannot swallow safely.',
   why: [
     'Correct. With no response at 15 minutes, a repeat equal dose of 3 mg intranasal glucagon is appropriate while waiting for EMS.',
     'Placing gel inside the mouth violates the nothing-by-mouth rule for a patient who is unresponsive and cannot swallow safely.',
     '1 mg is the injectable glucagon dose for patients 20 kg or more, not the intranasal dose (3 mg).',
     'Redosing is indicated after 15 minutes without response; waiting an extra 15 minutes delays rescue treatment.'
   ],
   cue: 'No response 15 min after glucagon: repeat an equal dose (3 mg nasal; 1 mg IM/SC if ≥20 kg).',
   refs: [
     'DM-3',
     'DM-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC16",
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'hypoglycemia-emergency-escalation',
   sec: 'medcx-emergencies',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0195',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 46 years old',
     cc: '"Cold drinks hurt my back tooth." (3 weeks)',
     hx: [
       'No prior hypertension diagnosis',
       'Occasional ibuprofen for tension headaches',
       'No drug allergies; works as a nurse'
     ],
     findings: [
       'BP 126/84 mm Hg after 5 minutes seated rest',
       'Pulse 70/min, regular',
       'Small occlusal caries on tooth 14'
     ]
   },
   stem: 'Under the 2017 ACC/AHA adult blood pressure categories, how is the confirmed reading of 126/84 mm Hg classified?',
   choices: [
     'Normal blood pressure',
     'Elevated blood pressure',
     'Stage 1 hypertension',
     'Stage 2 hypertension'
   ],
   answer: 2,
   fixed: true,
   ex: 'Under 2017 ACC/AHA criteria, Stage 1 hypertension is 130–139 mm Hg systolic OR 80–89 mm Hg diastolic, so a diastolic pressure of 84 mm Hg places this reading in Stage 1. The most tempting wrong answer is elevated blood pressure, because 126 systolic fits 120–129; however, the elevated category requires diastolic pressure below 80 mm Hg.',
   why: [
     'Normal blood pressure requires systolic below 120 mm Hg AND diastolic below 80 mm Hg; both numbers exceed those limits.',
     'Elevated requires systolic 120–129 mm Hg AND diastolic below 80 mm Hg; a diastolic of 84 mm Hg exceeds that ceiling.',
     'Correct. A diastolic pressure of 80–89 mm Hg meets Stage 1 hypertension even when systolic pressure is below 130 mm Hg.',
     'Stage 2 hypertension begins at 140 mm Hg systolic or 90 mm Hg diastolic.'
   ],
   cue: 'Elevated needs systolic 120–129 AND diastolic <80; Stage 1 uses OR (130–139 OR 80–89).',
   refs: [
     'BP-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'blood-pressure-categories',
   sec: 'medcx-vitals-bp',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0196',
   lec: 'medcx',
   type: 'mcq',
   fmt: 'except',
   pbox: {
     patient: 'Female, 16 years old',
     cc: '"I need several dental treatments checked." (routine visit)',
     hx: [
       'Congenital heart defect repaired with a prosthetic patch 4 months ago',
       'Takes low-dose aspirin daily',
       'No penicillin allergy; plays varsity soccer'
     ],
     findings: [
       'BP 114/70 mm Hg; pulse 68/min',
       'Loose bracket on tooth 12; plaque present',
       'Tooth 30 nonrestorable; small buccal white patch'
     ]
   },
   stem: 'Under the 2021 AHA recommendations, antibiotic prophylaxis is suggested for each of the following procedures EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Extracting a nonrestorable molar',
     'Performing an oral mucosal biopsy',
     'Performing periapical curettage',
     'Placing orthodontic brackets'
   ],
   answer: 3,
   fixed: false,
   ex: 'A congenital heart defect completely repaired with prosthetic material remains a high-risk condition during the first 6 months after repair, so procedures that manipulate gingival tissue, manipulate the periapical region, or perforate oral mucosa call for prophylaxis. The AHA explicitly exempts placing orthodontic brackets. The most tempting wrong answer is an oral mucosal biopsy, which involves small soft-tissue sampling yet still perforates oral mucosa.',
   why: [
     'Tooth extraction manipulates gingival tissue and perforates oral mucosa, so prophylaxis is suggested for a high-risk patient.',
     'An oral mucosal biopsy perforates the oral mucosa, which meets the AHA criterion for prophylaxis.',
     'Periapical curettage manipulates the periapical region of the tooth and perforates mucosa, warranting prophylaxis.',
     'Correct. The AHA specifically states that antibiotic prophylaxis is not suggested when placing orthodontic brackets.'
   ],
   cue: 'CHD repaired with prosthetic material: high risk for 6 months; bracket placement is exempt.',
   refs: [
     'IE-2',
     'IE-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC1',
   fk: "FK6",
   cog: 2,
   diff: 2,
   concept: 'ie-prophylaxis-procedure-indication',
   sec: 'medcx-cardio-ie',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0197',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 64 years old',
     cc: '"My lower jaw is swollen and throbbing." (3 days)',
     hx: [
       'Chronic kidney disease, not on dialysis',
       'Hypertension treated with amlodipine',
       'No penicillin or other drug allergies'
     ],
     findings: [
       'Weight 68 kg; BP 138/84 mm Hg; temp 37.9°C',
       'Latest lab shows GFR 22 mL/min/1.73 m²',
       'Vestibular swelling at tooth 30; no trismus'
     ]
   },
   stem: 'After drainage of the infection, which therapeutic oral amoxicillin regimen follows the FDA label for this level of kidney function?',
   choices: [
     '875 mg every 12 hours',
     '500 mg every 8 hours',
     '500 mg every 12 hours',
     '500 mg every 24 hours'
   ],
   answer: 2,
   fixed: true,
   ex: 'A GFR of 22 mL/min/1.73 m² falls in KDIGO category G4 (15–29 mL/min/1.73 m²), which lies within the FDA amoxicillin label bracket of 10 to 30 mL/min. For adults over 40 kg in that bracket, the label advises 500 or 250 mg every 12 hours (based on severity) and forbids the 875 mg dose when GFR is below 30 mL/min. The most tempting wrong answer is 500 mg every 24 hours, which applies only below 10 mL/min or on hemodialysis.',
   why: [
     'The FDA label directs that patients with a GFR below 30 mL/min must not receive the 875 mg amoxicillin dose.',
     'Dosing every 8 hours is too frequent for a GFR of 10–30 mL/min, where reduced kidney clearance requires extending the interval to every 12 hours.',
     'Correct. For a GFR of 10 to 30 mL/min in adults weighing over 40 kg, the FDA label recommends 250 mg or 500 mg twice daily (every 12 hours).',
     'Every-24-hour dosing applies to patients with a GFR below 10 mL/min or those receiving hemodialysis (with supplemental dialysis doses).'
   ],
   cue: 'Amoxicillin renal label: GFR <30 = no 875 mg; 10–30 = q12h; <10 or HD = q24h.',
   refs: [
     'CKD-1',
     'CKD-2',
     'CKD-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK8',
   cog: 3,
   diff: 3,
   concept: 'ckd-medication-and-analgesic-choice',
   sec: 'medcx-kidney-liver-endocrine',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0198',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 24 years old',
     cc: '"My knees hurt from a crisis, and I want my crown done." (2 days)',
     hx: [
       'Sickle cell disease with an active pain crisis',
       'Takes hydroxyurea daily',
       'No medication allergies; college student'
     ],
     findings: [
       'Temp 37.0°C; BP 116/72 mm Hg; pulse 88/min',
       'No chest pain, cough, or shortness of breath',
       'Tooth 19 defective crown; no swelling or pain'
     ]
   },
   stem: 'What is the most appropriate dental management plan for the crown on tooth 19?',
   choices: ["Postpone the crown until this acute pain episode has fully resolved","Postpone the crown until her hydroxyurea has been stopped","Prepare the crown today in a short, low-stress morning visit","Prepare the crown today with nitrous oxide to lower stress"],
   answer: 0,
   fixed: false,
   ex: 'During a sickle cell crisis, dental treatment is limited to acute infection or trauma, so a painless defective crown waits until the crisis resolves. The most tempting wrong answer is a short, low-stress morning visit, which is the approach once her physician confirms that the disease is stable.',
   why: ["Correct. During a sickle cell crisis, elective procedures wait until it resolves, and tooth 19 has no acute infection or trauma.","The delay is tied to the active crisis, not to her daily hydroxyurea.","Short, low-stress morning visits suit stable disease confirmed by her physician, not an active crisis.","Nitrous oxide can ease anxiety in sickle cell disease after specialist advice, but it does not make elective care appropriate during a crisis."],
   cue: 'Sickle cell crisis: infection or trauma only; elective work waits.',
   refs: [
     'SCD-3',
     'SCD-4',
     'SCD-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'sickle-cell-dental-planning',
   sec: 'medcx-sickle-transplant',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0199',
   lec: 'medcx',
   type: 'mcq',
   fmt: 'not',
   stem: 'During a dental team review of CDC stroke guidance, which sudden symptom is NOT listed as a warning sign of stroke?',
   choices: [
     'Sudden shakiness and strong hunger',
     'Sudden trouble with clear vision',
     'Sudden loss of walking balance',
     'Sudden severe unexplained headache'
   ],
   answer: 0,
   fixed: false,
   ex: 'Shakiness and hunger are classic hypoglycemia symptoms rather than CDC stroke warning signs. The CDC list covers sudden trouble seeing, sudden dizziness or loss of balance, and sudden severe headache with no known cause, alongside unilateral numbness or weakness and confusion or speech difficulty. The most tempting wrong answer is a sudden severe unexplained headache, which people often overlook because it is less widely recalled than face droop or slurred speech.',
   why: [
     'Correct. Shakiness and hunger indicate hypoglycemia, not a CDC stroke warning sign.',
     'Sudden trouble seeing is one of the CDC warning signs of stroke.',
     'Sudden dizziness, impaired walking, or balance loss is a CDC warning sign of stroke.',
     'Sudden severe headache with no known cause is included among the CDC warning signs of stroke.'
   ],
   cue: 'CDC stroke signs: one-sided weakness, speech/confusion, vision, balance, or sudden unexplained severe headache.',
   refs: [
     'EM-6',
     'DM-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC16",
   fk: 'FK6',
   cog: 1,
   diff: 1,
   concept: 'stroke-recognition',
   sec: 'medcx-emergencies',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0200',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 69 years old',
     cc: '"I am here for my routine deep cleaning." (recall visit)',
     hx: [
       'Permanent cardiac pacemaker placed 2 years ago',
       'Hypertension treated with amlodipine',
       'No medication allergies; retired librarian'
     ],
     findings: [
       'BP 124/76 mm Hg; pulse 64/min, regular',
       'Moderate posterior subgingival calculus',
       'No pain, swelling, or acute infection'
     ]
   },
   stem: 'Which statement about ultrasonic scaling for her best reflects ADA guidance on cardiac implanted devices?',
   choices: ["Piezoelectric units may interfere less than magnetostrictive ones","Magnetostrictive units may interfere less than piezoelectric ones","Ultrasonic units of either type are contraindicated with a pacemaker","Newer pacemaker shielding makes keeping a distance unimportant"],
   answer: 0,
   fixed: false,
   ex: 'Some electronic dental devices can interfere with a pacemaker, and a piezoelectric scaler may be the safer choice over a magnetostrictive unit. Correct use and keeping a distance also lower the risk, even though modern devices are better shielded. The most tempting wrong answer swaps the two scaler types.',
   why: ["Correct. Around implanted cardiac devices, a piezoelectric scaler may carry less risk than a magnetostrictive one.","This reverses the comparison; the piezoelectric type is the one that may be safer.","Interference is possible, but device choice, correct use and distance lower the risk; the guidance is not a blanket ban.","Modern devices are better shielded, yet keeping a distance still reduces the risk of interference."],
   cue: 'Pacemaker: piezo may beat magnetostrictive; use it correctly and keep your distance.',
   refs: [
     'CD-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'cardiac-device-interference',
   sec: 'medcx-cardio-ie',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0201',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Male, 41 years old',
     cc: '"This back tooth hurts when I bite." (2 weeks)',
     hx: [
       'Type 2B von Willebrand disease; prior extraction bleeding',
       'Baseline VWF activity 0.20 IU/mL',
       'Seasonal rhinitis; no drug allergies; accountant'
     ],
     findings: [
       'Tooth 19: vertical root fracture; nonrestorable',
       'Simple extraction planned with hematologist',
       'BP 124/78; pulse 70'
     ]
   },
   stem: 'Per the 2021 ASH/ISTH/NHF/WFH guideline for minor procedures, which hemostasis plan is suggested for this extraction?',
   choices: [
     'Tranexamic acid alone, without raising VWF levels',
     'Desmopressin plus tranexamic acid, targeting ≥0.50 IU/mL',
     'Factor concentrate plus tranexamic acid (≥0.50 IU/mL)',
     'Factor concentrate alone, targeting ≥0.50 IU/mL'
   ],
   answer: 2,
   fixed: false,
   ex: 'In minor surgery or invasive dental care, the 2021 panel generally favors boosting VWF activity to at least 0.50 IU/mL using factor concentrate or desmopressin alongside tranexamic acid. Here, type 2B disease, baseline activity below 0.30 IU/mL, and prior bleeding rule out tranexamic acid alone, and desmopressin is contraindicated because it promotes platelet binding and thrombocytopenia. Desmopressin plus tranexamic acid is the tempting wrong choice because it misses the type 2B contraindication. These are conditional suggestions based on very low certainty evidence.',
   why: [
     'Tranexamic acid alone applies only to mild-phenotype type 1 disease whose baseline VWF exceeds 0.30 IU/mL undergoing minor mucosal care, not type 2B with baseline 0.20 IU/mL.',
     'Desmopressin is contraindicated in type 2B disease because enhanced platelet binding can cause thrombocytopenia.',
     'Correct. Combining factor concentrate (target ≥0.50 IU/mL) with tranexamic acid matches the guideline while avoiding contraindicated desmopressin.',
     'Using factor concentrate without tranexamic acid omits the suggested antifibrinolytic adjunct.'
   ],
   cue: 'Type 2B VWD extraction: skip desmopressin; give factor concentrate + tranexamic acid.',
   refs: [
     'BLD-10',
     'BLD-11',
     'BLD-8'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK6',
   fk2: [
     'FK8'
   ],
   cog: 3,
   diff: 3,
   concept: 'von-willebrand-minor-procedure-plan',
   sec: 'medcx-bleeding',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0202',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 62 years old',
     cc: '"When might my A1C drop after this cleaning?" (today)',
     hx: [
       'Type 2 diabetes on metformin',
       'Last A1C 7.8% (2 months ago)',
       'Never smoked; retired librarian'
     ],
     findings: [
       'Generalized 5 mm pockets; bleeding on probing',
       'BP 128/82; pulse 76',
       'Scaling and root planing done today'
     ]
   },
   stem: 'Which is the best answer to her question about what to expect on her A1C after scaling and root planing?',
   choices: ["A drop of about 2 points, seen by 3 to 4 months","A drop of about 0.4 points, seen within 2 weeks","A drop of about 0.4 points, seen by 3 to 4 months","A drop of about 2 points, seen within 2 weeks"],
   answer: 2,
   fixed: false,
   ex: 'Scaling and root planing modestly lowers A1C in type 2 diabetes: a 2022 Cochrane review pooled a drop of about 0.4 percentage points at 3 to 4 months, with a reduction still seen at 6 months. A1C reflects about 3 months of average glucose, so a test 2 weeks after treatment would mostly show her glucose from before it. The tempting wrong answer promises a 2-point drop, which overstates what periodontal treatment adds to her medical care.',
   why: ["The pooled drop is about 0.4 points, far smaller than 2.","A1C reflects about 3 months of average glucose, so 2 weeks is too soon to show the change.","Correct. A 2022 Cochrane review found about a 0.4-point drop at 3 to 4 months, with a reduction still seen at 6 months.","Both the size and the timing are wrong: the drop is modest and takes months to show in A1C."],
   cue: 'SRP in type 2 diabetes: A1C about 0.4 points lower by 3 to 4 months.',
   refs: [
     'DM-7',
     'DM-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC9',
   fk: 'FK5',
   cog: 1,
   diff: 1,
   concept: 'diabetes-periodontal-relationship',
   sec: 'medcx-diabetes',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0203',
   lec: 'medcx',
   type: 'mcq',
   pbox: {"patient":"Male, 66 years old","cc":"\"I suddenly feel short of breath.\" (10 minutes)","hx":["COPD; hypercapnic respiratory failure 2 years ago needing noninvasive ventilation","Admitted last month for breathlessness; blood gas PCO2 was normal","Hypertension on lisinopril 10 mg daily","No allergies; retired machinist"],"findings":["Sitting upright in the dental chair","SpO2 84% on room air","BP 134/82 mm Hg"]},
   stem: 'While EMS is on the way, to which BTS oxygen saturation target should the team titrate?',
   choices: ["85-88%","88-92%","92-96%","94-98%"],
   answer: 1,
   fixed: true,
   ex: 'He is at risk of hypercapnic respiratory failure, so BTS targets 88-92%, and his earlier need for noninvasive ventilation keeps him there even when a blood gas shows a normal PCO2. The most tempting wrong answer is 94-98%, chosen because last month\'s PCO2 was normal. Oxygen is titrated to the target, not withheld.',
   why: ["BTS uses 88-92% for patients at risk of hypercapnia unless a patient-specific range is set, and none is given for him.","Correct. Past hypercapnic failure needing ventilation keeps him at 88-92%, even though an earlier blood gas showed a normal PCO2.","This in-between range is not the BTS target for someone with his history.","BTS uses this for most acutely ill patients, or after a normal PCO2 in someone without past hypercapnic failure needing ventilation."],
   cue: 'Past ventilation for hypercapnia: hold 88-92%, even after a normal PCO2.',
   refs: [
     'RES-15',
     'RES-16'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC16",
   fk: 'FK6',
   cog: 3,
   diff: 3,
   concept: 'copd-oxygen-titration',
   sec: 'medcx-asthma-copd',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0204',
   lec: 'medcx',
   type: 'mcq',
   pbox: {"patient":"Female, 70 years old","cc":"\"My lower right jaw has a dull ache radiating to my ear.\" (6 weeks)","hx":["Osteoporosis; oral alendronate for 5 years","Tooth 29 extracted 6 months ago","No cancer, jaw metastasis, or jaw radiation","Hypothyroidism on levothyroxine; never smoked"],"findings":["No exposed bone; no fistula probing to bone","Tooth 30: no caries or periodontitis; BP 122/76","Radiograph: thickened lamina dura, osteosclerosis, persistent socket at site 29"]},
   stem: 'Which AAOMS 2022 MRONJ classification best matches these findings?',
   choices: [
     'At risk',
     'Stage 0',
     'Stage 1',
     'Stage 2'
   ],
   answer: 1,
   fixed: true,
   ex: 'Stage 0 represents the nonexposed variant of MRONJ: no necrotic bone is clinically exposed, yet unexplained jaw ache radiating toward the TMJ and radiographic findings such as osteosclerosis, thickened lamina dura, and absent socket remodeling are present. Up to half of stage 0 cases advance to stage 1. The tempting wrong answer is at risk, which applies only when patients lack symptoms and radiographic changes.',
   why: [
     'The at-risk category applies to antiresorptive users who are asymptomatic and show no apparent necrotic bone or suspicious findings.',
     'Correct. Stage 0 captures nonexposed cases with dull jaw pain plus radiographic sclerosis, thickened lamina dura, or persistent socket defects.',
     'Stage 1 requires visible necrotic bone or a probing sinus tract while remaining asymptomatic and free of infection.',
     'Stage 2 adds symptoms and signs of infection or inflammation alongside exposed bone or a probing fistula.'
   ],
   cue: 'Antiresorptive + unexplained jaw pain or sclerosis, no exposed bone = stage 0.',
   refs: [
     'MR-1',
     'MR-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC23",
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'mronj-definition-and-staging',
   sec: 'medcx-cancer-mronj',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0205',
   lec: 'medcx',
   type: 'mcq',
   fmt: 'except',
   pbox: {
     patient: 'Male, 59 years old',
     cc: '"How should I clean my mouth between infusions?" (today)',
     hx: [
       'Cyclic chemotherapy for colon cancer',
       'Hypertension on amlodipine 5 mg daily',
       'No drug allergies; high school teacher'
     ],
     findings: [
       'Recent CBC shows pancytopenia',
       'Oral mucosa dry, mildly tender; no ulcers',
       'Temperature 36.7°C; BP 122/74'
     ]
   },
   stem: 'Each of the following home oral-care recommendations is appropriate during cancer therapy EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Use a soft nylon-bristled toothbrush twice daily',
     'Rinse every 2 to 4 hours with saline or bicarbonate',
     'Apply 1.1% neutral sodium fluoride gel once daily',
     'Use a water irrigator for interdental cleaning'
   ],
   answer: 3,
   fixed: false,
   ex: 'Home oral care during cancer treatment includes brushing two times a day using a soft nylon toothbrush and mild-flavored fluoride toothpaste, bland saline or sodium bicarbonate rinses every 2 to 4 hours as needed, and daily fluoride gel (1.1% neutral sodium or 0.4% unflavored stannous) for 2 to 3 minutes. Water irrigators and toothpicks are avoided during pancytopenia to prevent mucosal injury. The tempting wrong answer is the 1.1% neutral sodium fluoride gel, which remains recommended daily.',
   why: [
     'Soft nylon brushing two times a day with mild-flavored fluoride toothpaste is recommended; foam swabs are not a routine replacement.',
     'Bland 0.9% saline, sodium bicarbonate, or mixed rinses every 2 to 4 hours help soothe oral discomfort.',
     'Daily application of 1.1% neutral sodium fluoride gel (or 0.4% unflavored stannous fluoride gel) for 2 to 3 minutes is recommended home care.',
     'Correct. Water irrigators and toothpicks should be avoided in pancytopenic patients to prevent tissue trauma.'
   ],
   cue: 'Pancytopenia home care: soft brush, bland rinse, fluoride gel; skip water irrigators and toothpicks.',
   refs: [
     'CH-13'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC52",
   fk: "FK6",
   cog: 2,
   diff: 2,
   concept: 'cancer-oral-care-and-mucositis',
   sec: 'medcx-cancer-mronj',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0206',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Male, 56 years old',
     cc: '"Can I take an anti-inflammatory after this extraction?" (1 day)',
     hx: [
       'Kidney transplant 4 years ago; takes cyclosporine',
       'Dyslipidemia on atorvastatin; no allergies',
       'Commercial pilot; quit smoking 15 years ago'
     ],
     findings: [
       'Tooth 3: fractured crown; simple extraction planned',
       'Mildly dehydrated from poor intake yesterday',
       'BP 138/84; temperature 36.9°C'
     ]
   },
   stem: 'Which reply to his question is most appropriate?',
   choices: ["Best avoided, as it can add to cyclosporine's harm to the transplanted kidney","Best avoided, as it can lower your cyclosporine level and risk rejection","Sulindac is a fair choice, as it spares the kidney on cyclosporine","Diclofenac is a fair choice, as cyclosporine lowers its blood level"],
   answer: 0,
   fixed: false,
   ex: "An NSAID taken with cyclosporine may worsen kidney function, especially during dehydration, so it is best avoided for a transplant recipient who has been drinking poorly, and another pain plan should be agreed with his physician. KDIGO names acetaminophen as a potential non-nephrotoxic alternative. The most tempting wrong answer is sulindac, which adds to kidney decline just as naproxen does.",
   why: ["Correct. An NSAID with cyclosporine may worsen kidney function, particularly with dehydration, which matters for his transplanted kidney.","The concern with this pairing is added kidney harm; lowered cyclosporine levels are not the reason to avoid it.","Sulindac does not spare the kidney here: like naproxen, it adds to the decline in function with cyclosporine.","Cyclosporine roughly doubles diclofenac blood levels rather than lowering them."],
   cue: 'Cyclosporine plus NSAID: added kidney harm (naproxen, sulindac); diclofenac levels double.',
   refs: ["TX-6","CKD-3"],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC27",
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'transplant-drug-interactions',
   sec: 'medcx-sickle-transplant',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0207',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Male, 64 years old',
     cc: '"My chest feels tight—not like my usual spells." (5 minutes)',
     hx: [
       'Stable angina; carries sublingual nitroglycerin',
       'Hypertension on amlodipine; took tadalafil earlier today',
       'Mild knee osteoarthritis; no drug allergies'
     ],
     findings: [
       'Discomfort started during crown preparation',
       'Diaphoretic; alert and speaking in short sentences',
       'BP 124/78; pulse 96'
     ]
   },
   stem: 'Which immediate office action is most appropriate under sublingual nitroglycerin guidance?',
   choices: ["Withhold nitroglycerin and call 911","Withhold nitroglycerin and reassess after rest","Give 0.3 mg nitroglycerin and call 911","Give 0.4 mg nitroglycerin and reassess"],
   answer: 0,
   fixed: false,
   ex: "Tadalafil is a PDE-5 inhibitor, so sublingual nitroglycerin is contraindicated at every strength. Discomfort that feels different from his usual angina also needs prompt medical attention, so the team calls 911. The most tempting wrong answer gives the 0.3 mg tablet while calling, treating the lowest strength as safe. These two decisions are only part of the emergency response, which continues until help arrives.",
   why: ["Correct. Tadalafil contraindicates nitroglycerin, and discomfort that differs from his usual angina needs prompt medical attention.","Holding nitroglycerin is right, but chest discomfort unlike his usual angina should not wait on rest.","Calling for help is right, but the tadalafil contraindication applies to every tablet strength, including 0.3 mg.","This follows the ordinary approach to angina, but tadalafil contraindicates nitroglycerin and unusual symptoms need prompt care."],
   cue: 'PDE-5 inhibitor: no nitroglycerin at any strength; unusual chest pain means 911, with care until help arrives.',
   refs: [
     'EM-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC16",
   fk: 'FK8',
   cog: 3,
   diff: 3,
   concept: 'angina-nitroglycerin-and-ems',
   sec: 'medcx-emergencies',
   added: '2026-12-27',
   checked: SECOND3
 },
 {
   id: 'b-medcx-0208',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 64 years old',
     cc: '"There is a small opening on my gum." (11 weeks)',
     hx: [
       'Osteoporosis; stopped denosumab 1 year ago',
       'Hyperlipidemia on simvastatin; no allergies',
       'No jaw radiation or jaw metastasis'
     ],
     findings: [
       'Fistula probes to bone at tooth 31 socket',
       'No visible bone; no pain, erythema, or pus',
       'BP 120/74; pulse 68'
     ]
   },
   stem: 'Under the AAOMS 2022 case definition, which conclusion best fits this presentation?',
   choices: [
     'Meets MRONJ criteria and fits stage 1 disease',
     'Meets MRONJ criteria only if bone is visible',
     'Fails MRONJ criteria; drug stopped 1 year ago',
     'Fails MRONJ criteria; 11 weeks is under 3 months'
   ],
   answer: 0,
   fixed: false,
   ex: "AAOMS defines MRONJ using three elements: current or previous antiresorptive therapy, exposed bone or a fistula probing to bone persisting past 8 weeks, and absence of jaw radiation or jaw metastasis. Prior denosumab plus an 11-week probing fistula with no symptoms or infection fulfills all three elements and represents stage 1 disease. The tempting wrong answer demands 3 months, confusing MRONJ's >8-week rule with the classic 3-month osteoradionecrosis definition.",
   why: [
     'Correct. Prior antiresorptive therapy, a probing fistula lasting 11 weeks (>8 weeks), and no jaw radiation or metastasis satisfy MRONJ criteria; absent symptoms and infection indicate stage 1.',
     'Bone probing through an intraoral or extraoral fistula fulfills the criterion without visibly exposed surface bone.',
     'Past as well as current antiresorptive treatment meets the medication criterion.',
     'Three months belongs to the classic osteoradionecrosis definition; MRONJ requires persistence beyond 8 weeks.'
   ],
   cue: 'MRONJ counts past drugs and probing fistulas at >8 weeks (classic ORN = 3 months).',
   refs: [
     'MR-1',
     'MR-2',
     'ORN-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   cc2: [
     'CC33'
   ],
   fk: 'FK6',
   fk2: [
     'FK8'
   ],
   cog: 3,
   diff: 3,
   concept: 'mronj-definition',
   sec: 'medcx-cancer-mronj',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0210',
   lec: 'medcx',
   type: 'mcq',
   fmt: 'least',
   pbox: {
     patient: 'Female, 72 years old',
     cc: '"My top front teeth are loose and breaking." (4 months)',
     hx: [
       'Nonvalvular atrial fibrillation; takes dabigatran',
       'Hypertension on hydrochlorothiazide; no allergies',
       'Retired teacher; former smoker'
     ],
     findings: [
       'Teeth 6 through 11: severe bone loss; nonrestorable',
       'Planned: 6 extractions with alveoloplasty',
       'BP 126/78; pulse 76, irregular'
     ]
   },
   stem: 'After consulting her physician about dabigatran for this higher-bleeding-risk surgery, which strategy is LEAST supported?',
   choices: ["Delaying the dose due before surgery until after the extractions","Pausing dabigatran for 24 to 48 hours around surgery","Packing and suturing each socket to control bleeding","Checking a same-day INR to predict her surgical bleeding"],
   answer: 3,
   fixed: false,
   ex: 'Dabigatran is a direct thrombin inhibitor with fixed dosing and no INR monitoring, so a same-day INR does not guide surgery. For higher-bleeding-risk care, physician-guided options include delaying the dose, scheduling late after the last dose, or pausing 24 to 48 hours, alongside local measures. The most tempting wrong answer is the 24 to 48 hour pause, which is in fact supported.',
   why: ["Delaying the dose due before the procedure until afterward is a physician-guided option when bleeding risk is higher.","Interrupting a DOAC for 24 to 48 hours, with the physician, is an accepted option for higher bleeding risk.","Local measures such as hemostatic packing, pressure and sutures are appropriate for controlling bleeding.","Correct. Dabigatran is a DOAC that is not monitored with the INR, so this result cannot guide the plan."],
   cue: 'DOAC: no INR; for higher-bleed surgery, adjust timing with the physician and use local measures.',
   refs: [
     'AC-3',
     'AC-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK8',
   fk2: [
     'FK6'
   ],
   cog: 2,
   diff: 2,
   concept: 'doac-dental-mgmt',
   sec: 'medcx-bleeding',
   added: '2026-12-27',
   checked: SECOND3
 },
 {
   id: 'b-medcx-0211',
   lec: 'medcx',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   added: '2026-12-27',
   checked: SECOND2,
   pbox: {
     patient: 'Female, 68 years old',
     cc: '"My lower right molar cracked." (2 days)',
     hx: [
       'Osteoporosis; denosumab (Prolia®) 60 mg every 6 months',
       'Last denosumab injection: March 1',
       'Hypertension; lisinopril 10 mg daily',
       'No known drug allergies; never smoked'
     ],
     findings: [
       'BP 124/76, pulse 72',
       'Tooth 30: nonrestorable root fracture, asymptomatic',
       'No exposed bone or swelling'
     ]
   },
   stem: 'Her physician and dentist choose to time the extraction around denosumab, as the AAOMS 2022 paper describes. Which extraction window applies?',
   choices: ["April 12 to April 26","June 1 to July 1","August 15 to August 31","December 1 to December 31"],
   answer: 1,
   fixed: true,
   ex: "When surgery is timed around denosumab for osteoporosis, it is done 3 to 4 months after the last dose, and therapy restarts 6 to 8 weeks after surgery. For a March 1 injection, that places the extraction between June 1 and July 1. The most tempting wrong answer waits until late August to get as far from the last dose as possible, leaving little healing time before the next one. Drug holidays remain controversial, with no consensus from the working group.",
   why: ["This is only 6 to 8 weeks after the injection, which borrows the interval used after surgery.","Correct. June 1 to July 1 falls 3 to 4 months after the March 1 injection.","This is about 5.5 to 6 months after the injection, past the window and just before the next dose is due.","This is 9 to 10 months after the last injection and means skipping a dose, which risks rebound bone loss and vertebral fractures."],
   cue: 'Denosumab timing: operate 3-4 months after the dose; restart 6-8 weeks after surgery.',
   refs: [
     'MR-5'
   ],
   cc: 'CC8',
   cc2: [
     'CC33'
   ],
   fk: 'FK8',
   cog: 3,
   diff: 3,
   concept: 'denosumab-surgery-timing',
   sec: 'medcx-cancer-mronj'
 },
 {
   id: 'b-medcx-0212',
   lec: 'medcx',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   added: '2026-12-27',
   checked: SECOND1,
   pbox: {
     patient: 'Female, 52 years old',
     cc: '"Here to cement my crown." (2 weeks)',
     hx: [
       'Type 2 diabetes; insulin glargine and mealtime aspart',
       'Hypothyroidism; levothyroxine 75 mcg daily',
       'No known drug allergies; bus driver'
     ],
     findings: [
       'BP 128/80, pulse 86; shaky, diaphoretic mid-visit',
       'Glucose 52 mg/dL; 15 g glucose gel given 15 min ago',
       'Awake, swallows safely; repeat glucose 66 mg/dL'
     ]
   },
   stem: 'Which is the most appropriate next step?',
   choices: [
     'Give glucagon 1 mg IM and summon emergency help',
     'Repeat 15–20 g oral sugar and recheck in 15 min',
     'Resume cementing since glucose climbed 14 mg/dL',
     'Wait 15 more min without sugar, then recheck'
   ],
   answer: 1,
   fixed: false,
   ex: 'A repeat reading of 66 mg/dL remains hypoglycemic (70 mg/dL or less). Since she is alert and swallows safely, the 15-15 rule calls for another 15 to 20 g of fast oral carbohydrate and a recheck in 15 minutes until levels exceed 70 mg/dL. Glucagon is the tempting wrong option, but it is saved for patients who cannot safely swallow.',
   why: [
     'Adult IM glucagon (1 mg) treats severe hypoglycemia when oral intake is unsafe; she remains alert and swallows easily.',
     'Correct. Repeat glucose of 66 mg/dL stays below 70 mg/dL, so repeat 15–20 g fast oral carbohydrate and recheck after 15 minutes.',
     'Although glucose climbed from 52 to 66 mg/dL, 66 mg/dL still defines hypoglycemia, so dental care should remain paused.',
     'Waiting without extra carbohydrate risks prolonged low blood glucose; another 15–20 g dose is required while repeat levels stay at or below 70 mg/dL.'
   ],
   cue: 'Still 70 or below and swallowing safely? Repeat 15 g sugar, wait 15 minutes.',
   refs: [
     'DM-3',
     'DM-4',
     'DM-5'
   ],
   cc: 'CC16',
   cc2: [
     'CC8'
   ],
   fk: 'FK6',
   fk2: [
     'FK8'
   ],
   cog: 2,
   diff: 2,
   concept: 'hypoglycemia-conscious',
   sec: 'medcx-emergencies'
 },
 {
   id: 'b-medcx-0213',
   lec: 'medcx',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   added: '2026-12-27',
   checked: SECOND3,
   pbox: {
     patient: 'Male, 57 years old',
     cc: '"My gums bleed when brushing." (6 months)',
     hx: [
       'Type 2 diabetes; metformin 1,000 mg twice daily',
       'Hyperlipidemia; atorvastatin 20 mg daily',
       'Smokes 0.5 pack/day; auto mechanic'
     ],
     findings: [
       'BP 126/78, pulse 74; 5–6 mm pockets',
       'Last A1C: 8.2% (4 months ago)',
       'Scaling and root planing completed 3 months ago'
     ]
   },
   stem: 'He asks, "Did my gum disease give me diabetes?" Which reply is most accurate?',
   choices: ["Your gum disease probably caused it, as treating gums can lower A1C","Diabetes likely harmed your gums, with little effect the other way","Smoking and diet probably account for the link between the two","Each affects the other; gum disease is not shown to cause diabetes"],
   answer: 3,
   fixed: false,
   ex: 'Diabetes and periodontitis are linked in both directions, and scaling and root planing lowers A1C. Smoking and poor diet are risk factors common to both, and gum disease has not been shown to cause diabetes. The most tempting wrong answer reads the drop in A1C with treatment as proof that his gums caused the diabetes.',
   why: ["Gum treatment does lower A1C, but that does not show that gum disease caused his diabetes.","The link runs both ways: periodontitis is tied to higher A1C, and scaling and root planing lowers it.","Smoking and diet are shared risk factors, but periodontitis is also tied to higher A1C, and treating it lowers A1C.","Correct. Diabetes and periodontitis are linked in both directions, but gum disease has not been shown to cause diabetes."],
   cue: 'Gums and diabetes: linked both ways, shared risks, gum disease not shown to cause diabetes.',
   refs: [
     'DM-7',
     'PSY-2'
   ],
   cc: 'CC9',
   cc2: [
     'CC22'
   ],
   fk: 'FK5',
   fk2: [
     'FK6'
   ],
   cog: 2,
   diff: 2,
   concept: 'diabetes-perio-bidirectional',
   sec: 'medcx-diabetes'
 },
 {
   id: 'b-medcx-0214',
   lec: "medcx",
   type: "mcq",
   ov: {"inbde":"DoD2018/CG2026"},
   added: "2026-12-27",
   checked: QB03R6,
   pbox: {"patient":"Female, 64 years old","cc":"\"Here for my crown prep.\" (scheduled visit)","hx":["Hypertension; amlodipine 5 mg, hydrochlorothiazide 25 mg daily","Physician's written guidance on file for dental care: BP limit 170/98","Osteoarthritis; no drug allergies"],"findings":["Asymptomatic; no headache or chest pain","Initial BP 168/94 mm Hg; pulse 76","Repeat BP (5 min): 164/92 mm Hg"]},
   stem: "According to the ADA's blood pressure guidance for dental care, what is the best action?",
   choices: ["Prepare the crown, as the repeat is within her physician's limit","Defer the crown, as over 160/100 overrides her physician's limit","Defer the crown until a repeat reading is below 140/90 mm Hg","Prepare the crown only if a third reading falls below 160/100"],
   answer: 0,
   fixed: false,
   ex: "Under the ADA guidance, a reading over 160/100 is repeated, and elective care goes ahead if it comes down below 160/100 or fits a physician's written guidance. Her repeat of 164/92 mm Hg is still over 160/100 but within the 170/98 mm Hg limit on file. The most tempting wrong answer defers on the 160/100 cutoff alone and misses the written-guidance route.",
   why: ["Correct. Elective care can proceed when a reading over 160/100 is within a physician's written guidance, and 164/92 is within 170/98.","Written guidance is a stated route to proceed despite a reading over 160/100, so the number alone does not override it.","A level of 140/90 marks stage 2 hypertension, not the ADA cutoff for deferring elective dental care.","A fall to under 160/100 is one route to proceed, but it is not needed when the reading is already within written guidance."],
   cue: "Over 160/100: repeat; proceed if it drops below 160/100 or sits within written physician guidance.",
   refs: ["BP-3","BP-1"],
   cc: "CC8",
   cc2: ["CC9"],
   fk: "FK6",
   cog: 3,
   diff: 2,
   concept: "bp-elective-deferral",
   sec: "medcx-vitals-bp"
 },
 {
   id: 'b-medcx-0215',
   lec: 'medcx',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   added: '2026-12-27',
   checked: SECOND2,
   pbox: {
     patient: 'Female, 12 years old',
     cc: '"Here for her routine cleaning." (6 months)',
     hx: [
       'Acute lymphoblastic leukemia; chemo cycle day 11',
       'No central venous catheter',
       'Ondansetron PRN; no drug allergies'
     ],
     findings: [
       'Temp 36.8 °C; pulse 86; no swelling',
       'No caries; elective cleaning and sealants planned',
       'Labs today: platelets 95,000/mm³; ANC 820/mm³'
     ]
   },
   stem: 'Following AAPD 2022 best practices, which plan is most appropriate today?',
   choices: ["Clean and seal today, since her platelets exceed 60,000/mm³","Defer the elective cleaning and sealants until her blood counts recover","Defer the elective cleaning and sealants until chemotherapy has ended","Clean and seal today after a single prophylactic amoxicillin dose"],
   answer: 1,
   fixed: false,
   ex: 'The AAPD defers elective dental care when the ANC is below 1,000/mm³, even if platelets exceed 60,000/mm³. Counts typically fall several days after a cycle begins and recover a few weeks later, so the visit can be rebooked then. The most tempting wrong answer clears her on the platelet count alone.',
   why: ["Platelets of 95,000/mm³ are above 60,000/mm³, but an ANC of 820/mm³ still calls for deferring elective care.","Correct. With an ANC under 1,000/mm³ and no emergency, elective care waits until counts recover.","Counts typically recover after each cycle's low period, so care waits for stable counts, not the end of all chemotherapy.","A single dose is something to discuss for a dental emergency at this ANC, not a way to proceed with elective care."],
   cue: 'AAPD: ANC under 1,000 defers elective care, even with adequate platelets.',
   refs: [
     'CH-5',
     'CH-6',
     'CH-9',
     'CH-4'
   ],
   cc: 'CC8',
   cc2: [
     'CC9'
   ],
   fk: 'FK6',
   fk2: [
     'FK5'
   ],
   cog: 3,
   diff: 3,
   concept: 'chemo-dental-thresholds',
   sec: 'medcx-cancer-mronj'
 },
 {
   id: 'b-medcx-0216',
   lec: 'medcx',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   added: '2026-12-27',
   checked: SECOND2,
   pbox: {
     patient: 'Female, 33 years old',
     cc: '"My upper left tooth broke and hurts." (4 days)',
     hx: [
       'Pregnant, 33 weeks; prenatal vitamin daily',
       'Gestational diabetes, diet-controlled',
       'No drug allergies; never smoked'
     ],
     findings: [
       'BP 118/74, pulse 82',
       'Tooth 14: vertical fracture, buccal swelling, percussion-tender',
       'Periapical radiograph needed prior to extraction'
     ]
   },
   stem: 'Which plan follows ADA guidance and drug labeling for tooth 14?',
   choices: ["Postpone the extraction until after delivery; ask her obstetrician about pain relief","Extract today under nitrous oxide sedation; ask her obstetrician about pain relief","Extract today with lidocaine and epinephrine; ask her obstetrician about pain relief","Extract today with plain mepivacaine; prescribe ibuprofen for pain relief"],
   answer: 2,
   fixed: false,
   ex: 'Emergency dental care is appropriate during pregnancy, and local anesthetics with or without epinephrine are safe choices; for pain relievers, the obstetrician is consulted. The ADA advises avoiding nitrous oxide, and ibuprofen is avoided from about 30 weeks because of early ductus arteriosus closure. The most tempting wrong answer drops epinephrine for plain mepivacaine and then prescribes ibuprofen.',
   why: ["Urgent extraction, radiographs and local anesthesia can be done during pregnancy, and delay can make the problem worse.","The ADA advises that pregnant patients avoid nitrous oxide exposure.","Correct. Urgent extraction with lidocaine and epinephrine is appropriate, and the ADA suggests consulting the obstetrician about pain relievers.","Plain mepivacaine is acceptable, but ibuprofen is avoided from about 30 weeks because it can close the fetal ductus arteriosus early."],
   cue: '33-week emergency: treat now; epinephrine is fine; skip nitrous oxide and ibuprofen.',
   refs: ["PG-1","PG-4","PG-5","PG-6"],
   cc: 'CC1',
   cc2: [
     'CC20'
   ],
   fk: 'FK6',
   fk2: [
     'FK8'
   ],
   cog: 2,
   diff: 2,
   concept: 'pregnancy-emergency-timing',
   sec: 'medcx-pregnancy'
 },
 {
   id: 'b-medcx-0217',
   lec: 'medcx',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   added: '2026-12-27',
   checked: SECOND2,
   pbox: {"patient":"Male, 69 years old","cc":"\"My lower right tooth cracked.\" (3 weeks)","hx":["Atrial fibrillation; warfarin 4 mg daily (INR 2.4 yesterday)","Hypertension; lisinopril 10 mg daily","No drug allergies; never smoked"],"findings":["BP 130/80, pulse 74; no abscess","Tooth 31: gross caries, nonrestorable","Uncomplicated extraction anticipated"]},
   stem: 'If his physician prescribes tranexamic acid rinse, which plan follows SDCEP and ADA guidance?',
   choices: ["Extract today on warfarin; add the rinse to pressure, packing, and suturing","Extract today on warfarin; use the rinse in place of sutures and packing","Hold warfarin for two days, then extract using the rinse and sutures","Delay until the INR is below 2.0, then extract using the rinse and sutures"],
   answer: 0,
   fixed: false,
   ex: 'At an INR of 2.4, warfarin continues, because the risks of stopping generally outweigh prolonged bleeding, which local measures can control. A tranexamic acid rinse prescribed by the physician is added to those measures, not substituted for sutures or packing. The most tempting wrong answer holds warfarin for two days, trading a manageable bleeding risk for a clot risk.',
   why: ["Correct. Warfarin can continue at an INR of 2.4, and a prescribed tranexamic acid rinse is added to the usual local measures.","The rinse is an adjunct; it does not replace sutures, packing or pressure.","Holding warfarin is not needed at this INR and raises the risk of thromboembolism, stroke and MI.","An uncomplicated extraction does not require an INR below 2.0; warfarin can continue in the therapeutic range."],
   cue: 'INR 2.4: keep warfarin; a tranexamic acid rinse joins local measures, never replaces them.',
   refs: [
     'AC-1',
     'AC-5',
     'PXB-6'
   ],
   cc: 'CC8',
   cc2: [
     'CC9'
   ],
   fk: 'FK8',
   fk2: [
     'FK6'
   ],
   cog: 2,
   diff: 2,
   concept: 'local-hemostasis',
   sec: 'medcx-bleeding'
 },
 {
   id: 'b-medcx-0218',
   lec: 'medcx',
   type: 'mcq',
   fmt: 'not',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   added: '2026-12-27',
   checked: SECOND1,
   pbox: {
     patient: 'Male, 34 years old',
     cc: '"He fell off his chair and started jerking." (1 minute)',
     hx: [
       'Epilepsy; levetiracetam 500 mg twice daily',
       'Mild asthma; albuterol inhaler as needed',
       'Allergy: sulfa drugs (rash); restaurant manager'
     ],
     findings: [
       'Generalized seizure on the carpeted waiting-room floor',
       'Nearby tables cleared; staff started timing the event',
       'No head trauma observed; collar loosened'
     ]
   },
   stem: 'Which action is NOT recommended by CDC bystander seizure first aid while he is actively seizing?',
   choices: [
     'Give mouth-to-mouth rescue breaths if breathing briefly pauses',
     'Turn him gently onto one side with his mouth downward',
     'Time the episode to check whether it exceeds 5 minutes',
     'Call emergency services if another seizure follows soon afterward'
   ],
   answer: 0,
   fixed: false,
   ex: 'During an active seizure, CDC bystander guidance advises against giving mouth-to-mouth breaths because breathing usually restarts spontaneously afterward. Rolling him gently onto his side with his mouth facing downward protects the airway, while timing tracks the 5-minute threshold and watches for rapid recurrence. The tempting wrong choice is questioning the side-lying position, which actually helps keep the airway clear.',
   why: [
     'Correct. CDC instructs bystanders not to perform mouth-to-mouth breaths during a seizure since breathing normally resumes on its own.',
     'Placing someone gently on their side, mouth facing the floor, is CDC guidance for protecting the airway.',
     'Timing the seizure is recommended by CDC so emergency help is called if it runs longer than 5 minutes.',
     'CDC advises calling 911 when a second seizure starts soon after the first.'
   ],
   cue: 'During a seizure: time it, side-lie, clear space—no rescue breaths.',
   refs: [
     'EM-11',
     'EM-7'
   ],
   cc: 'CC9',
   cc2: [
     'CC16'
   ],
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'seizure-first-aid',
   sec: 'medcx-emergencies'
 },
 {
   id: 'b-medcx-0219',
   lec: 'medcx',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   added: '2026-12-27',
   checked: SECOND2,
   pbox: {
     patient: 'Male, 61 years old',
     cc: '"I want to be asleep for these teeth." (3 weeks)',
     hx: [
       'Kidney failure; dialysis via chest catheter',
       'Left forearm AV fistula placed 3 weeks ago',
       'Hypertension; losartan 50 mg daily'
     ],
     findings: [
       'Pulse 78; no swelling or infection',
       'Right arm veins faint; prefers left arm',
       'Teeth 18 and 19: nonrestorable caries'
     ]
   },
   stem: 'Which IV access plan for his sedation is most appropriate?',
   choices: ["Find a right arm or hand vein and keep off the left arm","Use the left upper arm, above the healing fistula","Use a left hand vein, since dialysis runs via the catheter","Use his chest dialysis catheter and spare both arms"],
   answer: 0,
   fixed: false,
   ex: 'Arm protection applies to any dialysis access arm, including one with a new fistula that is healing while a chest catheter is used for dialysis. The IV goes elsewhere, here the right arm or hand, unless the dialysis team says the access arm is acceptable. The most tempting wrong answer uses the left arm because dialysis currently runs through the catheter.',
   why: ["Correct. The left arm holds his dialysis access, so the IV goes in the other arm unless the dialysis team clears the left.","Protection covers the access arm, not just the spot where the fistula was made.","A catheter doing the dialysis for now does not release the arm; the healing fistula there still needs protection.","The chest catheter is his temporary dialysis access, not a line for dental sedation."],
   cue: 'A healing fistula still counts: keep IVs and cuffs off the access arm unless dialysis says otherwise.',
   refs: [
     'CKD-8'
   ],
   cc: 'CC8',
   cc2: [
     'CC9'
   ],
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'hemodialysis-access-arm-protection',
   sec: 'medcx-kidney-liver-endocrine'
 },
 {
   id: 'b-medcx-0220',
   lec: 'medcx',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   added: '2026-12-27',
   checked: SECOND2,
   pbox: {
     patient: 'Male, 54 years old',
     cc: '"My back tooth hurts when I bite." (1 week)',
     hx: [
       'Kidney failure; hemodialysis Monday, Wednesday, Friday mornings',
       'Receives heparin during every dialysis session',
       'Hypertension; amlodipine 10 mg daily; penicillin allergy'
     ],
     findings: [
       'BP 134/82, pulse 76; no facial swelling',
       'Tooth 30: vertical fracture, nonrestorable',
       "Last month's labs: platelets 210,000/mm³; hemoglobin 10.6 g/dL"
     ]
   },
   stem: 'After his nephrologist is consulted, which extraction plan for tooth 30 is most appropriate?',
   choices: ["Monday afternoon, expecting routine bleeding with a normal count","Monday afternoon, expecting extra bleeding despite a normal count","Tuesday morning, expecting routine bleeding with a normal count","Tuesday morning, expecting extra bleeding despite a normal count"],
   answer: 3,
   fixed: false,
   ex: 'Invasive care for a person on hemodialysis is preferably done the day after a session to avoid residual heparin effect, although the evidence for this timing is limited. Kidney disease also causes platelet dysfunction that prolongs bleeding even when the count is normal. The most tempting wrong answer picks the right day but reads 210,000/mm³ as proof that bleeding will be routine.',
   why: ["Monday is a dialysis day with residual heparin effect, and a normal count does not show that platelets work normally.","Preparing for extra bleeding is right, but Monday is a dialysis day; the day after dialysis is preferred.","The day is right, but kidney disease impairs platelet function, so a normal count does not promise routine bleeding.","Correct. The day after dialysis avoids residual heparin, and platelet dysfunction from kidney disease can prolong bleeding despite a normal count."],
   cue: 'Hemodialysis: treat the day after; a normal platelet count does not mean normal platelets.',
   refs: [
     'CKD-7',
     'CKD-9'
   ],
   cc: 'CC8',
   cc2: [
     'CC9'
   ],
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'ckd-platelet-function-and-bleeding',
   sec: 'medcx-kidney-liver-endocrine'
 },
 {
   id: 'b-medcx-0221',
   lec: 'medcx',
   type: 'mcq',
   fmt: 'except',
   pbox: {
     patient: 'Male, 64 years old',
     cc: '"My lower right tooth broke." (2 weeks)',
     hx: [
       'Kidney failure on Tuesday, Thursday, and Saturday morning hemodialysis',
       'Arteriovenous fistula in left forearm',
       'Hypertension taking lisinopril daily',
       'Wears reading glasses'
     ],
     findings: [
       'Today is Wednesday morning',
       'BP 134/80 mm Hg (right arm)',
       'Nonrestorable tooth 30 without swelling'
     ]
   },
   stem: 'Each of the following is appropriate when planning elective extraction of tooth 30 EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Consult his nephrologist before performing surgery',
     'Avoid placing pressure cuffs on the left arm',
     'Prefer acetaminophen over routine ibuprofen',
     'Reschedule for Thursday after morning dialysis'
   ],
   answer: 3,
   fixed: false,
   ex: 'Thursday is a dialysis day, so extracting right after morning hemodialysis risks residual bleeding from heparin infused during treatment. Dental reviews favor a non-dialysis day, preferably the day after dialysis (Wednesday here), though high-quality evidence for this timing is limited. Consulting his nephrologist may feel unnecessary once scheduling looks right, yet coordinating the surgical plan beforehand remains advisable.',
   why: [
     'Reviews advise checking with the nephrologist prior to invasive procedures in hemodialysis patients.',
     'The left forearm houses his arteriovenous fistula, so cuffs, IVs, and blood draws should stay off that arm unless cleared by the dialysis team.',
     'NSAIDs lower kidney blood flow and risk kidney injury; KDIGO favors avoiding routine NSAIDs in CKD and lists acetaminophen as an alternative.',
     'Correct. Thursday afternoon follows a dialysis session, exposing him to residual heparin; the day after dialysis (Wednesday) is preferred.'
   ],
   cue: 'Avoid dialysis day; protect the fistula arm; ask the nephrologist.',
   refs: [
     'CKD-3',
     'CKD-7',
     'CKD-8'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'hemodialysis-invasive-care-timing',
   sec: 'medcx-kidney-liver-endocrine',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0222',
   lec: 'medcx',
   type: 'mcq',
   pbox: {"patient":"Male, 32 years old (70 kg)","cc":"\"My lower right molar split.\" (1 week)","hx":["Moderate hemophilia B (factor IX 3%)","Factor IX product unavailable; prothrombin complex concentrate ordered for surgery","Mild seasonal rhinitis","No drug allergies"],"findings":["BP 122/78 mm Hg","Nonrestorable tooth 30 without swelling","Healthy surrounding gingiva"]},
   stem: 'Under WFH guidance, which adjunct is most appropriate to add for bleeding control during extraction of tooth 30?',
   choices: ["Fibrin sealant and oxidized cellulose in the socket","Oral tranexamic acid tablets started before the extraction","Intravenous desmopressin infused before the extraction","An antibiotic course to prevent delayed bleeding from the socket"],
   answer: 0,
   fixed: false,
   ex: 'Tranexamic acid normally helps around extractions in hemophilia, but WFH contraindicates it when a person with hemophilia B is getting prothrombin complex concentrate, because of thromboembolism. Local measures such as fibrin sealant, oxidized cellulose and sutures remain appropriate. The most tempting wrong answer is oral tranexamic acid, the usual choice when no such concentrate is given.',
   why: ["Correct. Local agents support clot control at the socket without the clot risk of giving tranexamic acid with these concentrates.","Tranexamic acid usually helps after extractions in hemophilia, but it is contraindicated with prothrombin complex concentrates in hemophilia B.","Desmopressin raises factor VIII and von Willebrand factor, not factor IX, so it has no value in hemophilia B.","Antibiotics are given only when clinically indicated and are not a way to control bleeding."],
   cue: 'Hemophilia B on prothrombin complex concentrate: skip tranexamic acid; use local hemostatics.',
   refs: [
     'BLD-1',
     'BLD-4',
     'BLD-5',
     'BLD-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK8',
   cog: 3,
   diff: 3,
   concept: 'hemophilia-b-hemostatic-adjuncts',
   sec: 'medcx-bleeding',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0223',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Male, 54 years old',
     cc: '"The socket still throbs badly." (1 day)',
     hx: [
       'Mild hemophilia A',
       'Hypertension taking lisinopril daily',
       'Chronic kidney disease (eGFR 48 mL/min per 1.73 m²)',
       'No respiratory disease or drug allergies'
     ],
     findings: [
       'BP 146/88 mm Hg',
       'Intact clot at tooth 19 socket',
       'Acetaminophen alone gives minimal relief'
     ]
   },
   stem: 'Which analgesic change is most appropriate for his severe postoperative pain?',
   choices: ["Switch to scheduled oral ibuprofen, taken with meals","Switch to a short course of hydrocodone with acetaminophen","Add an intramuscular tramadol injection given in the office","Add a routine course of an oral selective COX-2 inhibitor"],
   answer: 1,
   fixed: false,
   ex: 'When pain in hemophilia exceeds what acetaminophen controls, a short course of an oral opioid such as hydrocodone is used, stepping back to acetaminophen as pain eases. A combination product takes the place of the plain tablets, and all acetaminophen taken in a day is counted. The most tempting wrong answer is a selective COX-2 inhibitor, which calls for caution with his hypertension and kidney disease.',
   why: ["Nonselective NSAIDs should not be used in hemophilia, and they can also lower kidney function in chronic kidney disease.","Correct. A short oral opioid course with acetaminophen suits severe pain in hemophilia; the combination replaces plain acetaminophen so the doses are not stacked.","Tramadol is an accepted oral opioid here, but analgesics are not given intramuscularly in hemophilia.","COX-2 inhibitors are the NSAID exception in hemophilia, but caution applies with hypertension and kidney dysfunction, and he has both."],
   cue: 'Hemophilia pain: no IM analgesics or nonselective NSAIDs; COX-2 caution with hypertension or CKD.',
   refs: [
     'BLD-9',
     'CKD-1',
     'CKD-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'hemophilia-analgesic-selection',
   sec: 'medcx-bleeding',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0224',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 44 years old',
     cc: '"My molar aches after a deep filling." (1 day)',
     hx: [
       'Severe persistent asthma',
       'Chronic rhinitis with nasal polyps',
       'Inhaled fluticasone propionate, albuterol as needed',
       'Wheezing after aspirin 5 years ago'
     ],
     findings: [
       'BP 120/76 mm Hg',
       'Lungs clear to auscultation',
       'Tooth 14 tender to biting, no swelling'
     ]
   },
   stem: 'She reports never taking ibuprofen before and asks for it today. Which plan is most appropriate?',
   choices: ["Offer acetaminophen, warning her of a small cross-reaction risk","Give a first ibuprofen dose here and observe her for 30 minutes","Offer naproxen, as it differs from the drug that caused wheezing","Prescribe an opioid, as acetaminophen is contraindicated too"],
   answer: 0,
   fixed: false,
   ex: 'Severe asthma, nasal polyps and wheezing after aspirin mean that ibuprofen and other NSAIDs are contraindicated because they cross-react, even though she has never taken ibuprofen. Acetaminophen usually does not provoke acute bronchoconstriction, but she should be told of the roughly 7% cross-sensitivity. The most tempting wrong answer tries ibuprofen under observation because she has never reacted to it.',
   why: ["Correct. Acetaminophen usually avoids setting off bronchospasm despite aspirin sensitivity, though about 7% cross-sensitivity is reported.","Ibuprofen is contraindicated after aspirin-induced asthma, so a supervised first dose is not appropriate.","A reaction to one of these drugs means that all of them, naproxen included, can trigger severe or fatal attacks.","Cross-sensitivity is reported in a minority, so acetaminophen is not contraindicated and remains the usual alternative."],
   cue: 'One NSAID reaction rules them all out; acetaminophen is the usual alternative (about 7% cross-react).',
   refs: [
     'RES-3',
     'RES-4',
     'RES-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC26",
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'asthma-nsaid-cross-reactivity',
   sec: 'medcx-asthma-copd',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0225',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 31 years old',
     cc: '"I am here for a routine cleaning." (6 months)',
     hx: [
       'Persistent asthma',
       'Non-breath-activated fluticasone propionate inhaler twice daily',
       'Albuterol inhaler as needed',
       'Oral contraceptive daily'
     ],
     findings: [
       'BP 116/72 mm Hg',
       'Lungs clear bilaterally',
       'Pink intact mucosa without white plaques'
     ]
   },
   stem: 'Which counseling point best helps prevent oral candidiasis linked to her daily controller inhaler?',
   choices: ["Use a spacer, then rinse with water and spit","Use a spacer, which makes rinsing afterward unneeded","Rinse before each puff, then avoid water for 30 minutes","Use a daily antifungal rinse, then inhale as usual"],
   answer: 0,
   fixed: false,
   ex: 'Inhaled corticosteroids commonly cause oral candidiasis. With a metered-dose inhaler that is not breath-activated, a spacer or valved holding chamber lowers the risk, and so does rinsing with water and spitting after each inhalation. The most tempting wrong answer trusts the spacer and drops the rinse.',
   why: ["Correct. A spacer used with the metered-dose inhaler and a rinse-and-spit after each inhalation both lower the risk of thrush.","A spacer lowers the risk but does not take the place of rinsing and spitting after each inhalation.","The rinse belongs after inhalation, when steroid is left in the mouth, and water need not be avoided afterward.","Antifungals treat thrush if it develops; routine prevention rests on a spacer and rinsing."],
   cue: 'Spacer plus rinse-and-spit keeps steroid thrush away.',
   refs: [
     'RES-6',
     'RES-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC9',
   fk: 'FK8',
   cog: 2,
   diff: 2,
   concept: 'inhaled-steroid-oral-candidiasis',
   sec: 'medcx-asthma-copd',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0226',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Female, 38 years old (64 kg)',
     cc: '"I suddenly cannot catch my breath." (5 minutes)',
     hx: [
       'Asthma using fluticasone and albuterol',
       'No drug or latex allergies',
       'Sudden wheezing during crown preparation'
     ],
     findings: [
       'Upright, oxygen started, EMS already activated',
       'Too distressed to inhale albuterol even with spacer',
       'Pulse 128/min; no hives or throat swelling'
     ]
   },
   stem: 'Which medication should the dental team administer now while awaiting emergency medical services?',
   choices: ["Intravenous aminophylline","Intramuscular diphenhydramine","Intramuscular epinephrine","Intramuscular hydrocortisone"],
   answer: 2,
   fixed: false,
   ex: 'Albuterol is usually preferred because it stimulates the heart less than epinephrine. When a distressed adult cannot use it even with a spacer, dental emergency reviews advise 0.3 mg of 1:1,000 epinephrine intramuscularly while awaiting EMS. The most tempting wrong answer is an injected corticosteroid, which takes hours to act.',
   why: ["Aminophylline is not used for initial acute treatment because of limited efficacy and toxicity.","Dental emergency reviews call for epinephrine, not an antihistamine, when the inhaler cannot be used, and she shows no hives or throat swelling.","Correct. An adult too distressed to use an inhaler is given 0.3 mg of 1:1,000 epinephrine intramuscularly while EMS is coming.","Corticosteroids take hours to act, so they are not used for initial rescue."],
   cue: 'Cannot use the inhaler: adult epinephrine 0.3 mg IM.',
   refs: [
     'RES-7',
     'RES-8',
     'RES-9',
     'RES-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: "CC16",
   fk: 'FK6',
   cog: 3,
   diff: 3,
   concept: 'asthma-emergency-transfer',
   sec: 'medcx-emergencies',
   added: '2026-12-27',
   checked: SECOND2
 },
 {
   id: 'b-medcx-0227',
   lec: 'medcx',
   type: 'mcq',
   pbox: {
     patient: 'Male, 68 years old',
     cc: '"I am here for my checkup." (1 year)',
     hx: [
       'End-stage renal disease not on scheduled dialysis',
       'Ischemic stroke 16 months ago',
       'Implanted cardiac pacemaker',
       'Hypertension taking amlodipine daily'
     ],
     findings: [
       'Alert and comfortable at rest',
       'BP 136/82 mm Hg',
       'No acute swelling or dental infection'
     ]
   },
   stem: 'Which ASA physical status classification best describes his status for elective dental care?',
   choices: [
     'ASA II',
     'ASA III',
     'ASA IV',
     'ASA IV-E'
   ],
   answer: 2,
   fixed: true,
   ex: 'Under ASA definitions, end-stage renal disease not undergoing regularly scheduled dialysis is severe systemic disease representing a constant threat to life, placing him in ASA IV. ASA III is the most tempting choice because his pacemaker, remote stroke (>3 months ago), and ESRD if he were on regular dialysis all belong there. The emergency modifier "E" does not apply to a routine elective checkup.',
   why: [
     'ASA II covers mild systemic disease without substantive limitation, such as well-controlled hypertension alone.',
     'ASA III includes an implanted pacemaker, stroke more than 3 months ago, and ESRD on regularly scheduled dialysis, not unscheduled ESRD.',
     'Correct. ESRD not undergoing regularly scheduled dialysis is explicitly listed as an ASA IV condition.',
     'The "E" suffix applies only to emergencies where delay would markedly raise danger to survival or limb, not elective visits.'
   ],
   cue: 'Regular dialysis is ASA III; ESRD without dialysis is ASA IV.',
   refs: [
     'ASA-2',
     'ASA-3',
     'ASA-4',
     'ASA-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC8',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'history-conditions-and-current-function',
   sec: 'medcx-history-asa',
   added: '2026-12-27',
   checked: SECOND1
 },
 {
   id: 'b-medcx-0228',
   lec: "medcx",
   type: "mcq",
   pbox: {"patient":"Male, 58 years old","cc":"\"My lower left tooth broke.\" (1 week)","hx":["Decompensated cirrhosis","Spironolactone daily","No anticoagulant therapy","No prior bleeding after dental work"],"findings":["Platelet count 42,000/µL; INR 1.8","BP 122/78 mm Hg","Nonrestorable tooth 19, no spontaneous oozing"]},
   stem: "While planning the extraction, how should the dentist interpret his INR of 1.8?",
   choices: ["It predicts his bleeding, as it would in a patient taking warfarin","It shows a clotting change but doesn't predict how much he will bleed","It predicts his bleeding, but only because his platelets are low too","It shows that vitamin K or plasma should be given before surgery"],
   answer: 1,
   fixed: false,
   ex: "In cirrhosis the liver makes less of both clotting and anticlotting proteins. The INR reflects only part of that change, so it doesn't predict bleeding, and correcting it routinely before a procedure isn't recommended. His risk is still real: blood products are weighed case by case with his physician, and atraumatic technique, local hemostatic measures and close follow-up are planned. The most tempting wrong answer reads the INR as if he took warfarin.",
   why: ["The INR was built to monitor warfarin. In cirrhosis it doesn't describe hemostasis well and should not be used to predict bleeding.","Correct. The INR is raised because the liver makes fewer clotting proteins, but it should not be used to predict bleeding in cirrhosis.","A low platelet count adds to concern, but it doesn't turn the INR into a predictor of bleeding in cirrhosis.","Routine correction of the INR before procedures isn't recommended in cirrhosis, because the number doesn't track the bleeding risk."],
   cue: "Cirrhosis: a raised INR doesn't predict bleeding. Decide case by case, and control bleeding locally.",
   refs: ["LIV-1","LIV-2","LIV-3"],
   ov: {"inbde":"DoD2018/CG2026"},
   cc: "CC8",
   fk: "FK6",
   cog: 3,
   diff: 3,
   concept: "cirrhosis-hemostasis-and-labs",
   sec: "medcx-kidney-liver-endocrine",
   added: "2026-12-27",
   checked: QB03R6
 },
 {
   lec: 'medcx',
   type: 'mcq',
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   added: '2026-12-27',
   checked: SECOND3,
   id: 'b-medcx-0229',
   pbox: {
     patient: 'Female, 66 years old',
     cc: '"My lower left molar cracked." (4 days)',
     hx: [
       'Osteoporosis without prior vertebral fracture',
       'Oral alendronate 70 mg weekly for 5 years',
       'No cancer history; takes amlodipine 5 mg daily'
     ],
     findings: [
       'BP 128/76 mm Hg; pulse 70/min',
       'Nonrestorable tooth 19',
       'Intact mucosa without exposed bone'
     ]
   },
   stem: 'Her dentist counsels her about medication-related osteonecrosis of the jaw (MRONJ) risk and drug holidays. Per the 2022 AAOMS paper, which statement is accurate?',
   choices: ["Overall MRONJ risk is under 0.05%; holidays lack consensus","Overall MRONJ risk is under 0.05%; holidays are due after 4 years","Overall MRONJ risk is about 5%; holidays lack consensus","Overall MRONJ risk is about 5%; holidays are due after 4 years"],
   answer: 0,
   ex: 'With antiresorptives for osteoporosis, overall MRONJ risk is under 0.05%, far below the under-5% figure for cancer, and the 2022 working group could not agree on drug holidays. The most tempting wrong answer keeps the right risk figure but adds the 4-year holiday trigger from the 2014 paper. Serum CTX is not validated for these decisions.',
   why: ["Correct. Overall risk with osteoporosis dosing is under 0.05%, and the 2022 working group reached no consensus on drug holidays.","The risk figure fits, but the 4-year oral bisphosphonate trigger is from the 2014 paper, not a 2022 recommendation.","The lack of consensus is right, but a figure near 5% belongs to cancer dosing, not osteoporosis.","A figure near 5% belongs to cancer dosing, and the 4-year trigger is from the 2014 paper, not a 2022 recommendation."],
   cue: 'Osteoporosis under 0.05% vs cancer under 5%; 2022: no holiday consensus, no 4-year trigger, no CTX.',
   refs: [
     'MR-3',
     'MR-5'
   ],
   cc: 'CC8',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'antiresorptive-risk-and-drug-holiday',
   sec: 'medcx-cancer-mronj'
 },

  // ---------- c-medcx-0012: QB-23, case B (her own list has warfarin, the pharmacy's has apixaban) ----------
  { ...BASE, added: '2026-12-30', checked: { on: '2026-12-30', by: 'verify', round: 3 }, id: 'b-medcx-0230', case: 'c-medcx-0012', phase: 'clear',
    stem: 'The dentist can check her INR at the chair before calling anyone. What could the result best show?',
    choices: ['Whether she has missed doses of apixaban',
      'Whether warfarin is still working in her body',
      'Whether the extraction is safe to do today',
      'Whether she has started taking the apixaban'],
    answer: 1,
    ex: 'The INR is the test used to follow warfarin. A clearly raised result would suggest that warfarin is still working, though liver disease and some other drugs can raise it too. Apixaban moves the INR only a little and unpredictably, so no result can show whether she takes it. That is why "safe to do today" is the tempting mistake: the INR limits for an extraction assume that warfarin is the only blood thinner. Her prescriber still has to settle which list is right.',
    why: ['The INR isn\'t used to follow apixaban, so it can\'t show missed doses.',
      'Correct. The INR follows warfarin. A clearly raised result would point to it, and a normal one would argue against it.',
      'The INR limits for an extraction are for a patient on warfarin alone. A very high result would be a reason to wait, but no result can show that it is safe while she may also take apixaban.',
      'Apixaban changes the INR only slightly and unpredictably. Neither a normal nor a raised result could show that she takes it.'],
    cue: 'An INR follows warfarin. It can\'t speak for apixaban.',
    refs: ['AC-7', 'AC-1', 'AC-8', 'MCR-2'],
    cc: 'CC11', fk: 'FK6', fk2: ['FK8'], cog: 2, diff: 2, concept: 'inr-and-two-lists', sec: 'medcx-bleeding' },

  { ...BASE, added: '2026-12-30', checked: { on: '2026-12-30', by: 'verify', round: 3 }, id: 'b-medcx-0231', case: 'c-medcx-0012', phase: 'dx',
    stem: 'She says the change in the image came on slowly. Which drug that is only on the pharmacy\'s list is its most likely cause?',
    choices: ['Amlodipine', 'Apixaban', 'Hydroxychloroquine', 'Lisinopril'],
    answer: 0,
    ex: 'The gums are thick and lobed in both arches and cover part of the crowns. Calcium channel blockers such as amlodipine can do this. So the gums suggest that she takes amlodipine, though her card leaves it out. Ask her about it. Once her blood thinners are settled, clean the teeth and gums, and ask the prescriber whether another blood pressure drug would suit her. She shouldn\'t stop it on her own. Lisinopril is tempting because it can swell the mouth too, but that swelling is sudden and affects the lips, tongue or face. The brown surface on one front tooth is a separate finding.',
    why: ['Correct. Amlodipine is a calcium channel blocker, a group known to make gums overgrow.',
      'Apixaban raises the risk of bleeding. It isn\'t known to make gums grow.',
      'Long use can leave a blue-gray stain, most often on the hard palate. It doesn\'t add gum tissue.',
      'ACE inhibitors can cause sudden swelling of the lips, tongue or face, and sometimes white or sore patches. They aren\'t known to make gums grow slowly.'],
    cue: 'Gums growing over the teeth: look for a calcium channel blocker.',
    refs: ['GE-1', 'GE-2', 'PGL-14', 'WRL-16', 'ACE-1', 'AC-8'],
    cc: 'CC27', fk: 'FK8', fk2: ['FK6'], cog: 2, diff: 2, concept: 'drug-left-off-list-gums', sec: 'medcx-history-asa' },

  { ...BASE, added: '2026-12-30', checked: { on: '2026-12-30', by: 'verify', round: 3 }, id: 'b-medcx-0232', case: 'c-medcx-0012', phase: 'plan',
    stem: 'The dentist sends the clot clinic both lists and writes: "Which blood thinner should she be taking? I plan one simple extraction. Does that drug need to change beforehand?" Which added line would best help the clinic answer the second question?',
    choices: ['"Her complete blood count last month was normal."',
      '"She has had two clots, the last one 3 years ago."',
      '"The local anesthetic will contain epinephrine."',
      '"I can pack and stitch the socket if it bleeds."'],
    answer: 3,
    ex: 'The clinic has to weigh bleeding from the extraction against the risk of another clot. It knows her clots better than the dentist does. It may not know that a dentist can control the bleeding from one simple extraction at the chair. Without that line, it may ask for a pause that a patient on one blood thinner at its usual dose usually doesn\'t need, and a pause raises the risk of a clot. The blood count is tempting because it is about bleeding too, but a normal one says nothing about what this extraction involves.',
    why: ['A normal count helps rule out a low platelet count. It doesn\'t tell the clinic how much this extraction bleeds or who can control it.',
      'This matters a great deal, but the clinic treats her for those clots and already knows it.',
      'Epinephrine narrows the vessels only while the anesthetic lasts. The clinic needs to know how bleeding will be controlled after that.',
      'Correct. Once it is clear that she takes a single blood thinner, this tells the clinic that a simple extraction usually doesn\'t call for a pause.'],
    cue: 'Tell the physician what only you know: how you will control the bleeding.',
    refs: ['MCR-1', 'AC-9', 'AC-5', 'AC-3', 'PXB-1'],
    cc: 'CC53', fk: 'FK10', fk2: ['FK9'], cog: 3, diff: 2, concept: 'consult-request-bleeding', sec: 'medcx-history-asa' },

  { ...BASE, added: '2026-12-30', checked: { on: '2026-12-30', by: 'verify', round: 3 }, id: 'b-medcx-0233', case: 'c-medcx-0012', phase: 'plan',
    stem: 'Her INR at the chair today is 2.4. The clinic replies, "Five weeks ago we told her to stop warfarin and start apixaban." What does this mean for the extraction today?',
    choices: ['Go ahead: an INR of 2.4 is low enough for one simple extraction.',
      'Go ahead: one simple extraction does not call for a change in apixaban.',
      'Wait: the INR points to warfarin, so she could be on two blood thinners.',
      'Wait: the INR points to too much apixaban, so the dose has to come down.'],
    answer: 2,
    ex: 'The effect of warfarin is gone about 5 days after the last dose. An INR of 2.4 five weeks later suggests that she still takes it, as her card says, and she picked up apixaban this month. Two blood thinners together raise the risk of serious bleeding. Call the clinic with the INR before she leaves, so it knows she may still be taking warfarin and can tell her what to do about both drugs. Don\'t tell her to stop either one yourself. Going ahead is tempting because an INR of 2.4 and one simple extraction are each fine on a single blood thinner. Neither rule covers two at once. She has no swelling or fever, so the tooth can wait for the answer. Until then, use acetaminophen for the pain, not an NSAID, which would add to the bleeding risk. Ask the clinic about the dose, because regular acetaminophen can raise the INR in a patient on warfarin.',
    why: ['That limit is for a patient whose only blood thinner is warfarin. She also picked up apixaban this month.',
      'That is true for a patient who takes apixaban alone. Her INR suggests that warfarin is still working too.',
      'Correct. The INR follows warfarin, which she was told to stop, and she picked up apixaban this month. The clinic needs to hear this today.',
      'Apixaban moves the INR only a little and unpredictably, so the INR can\'t show that the dose is too high. Changing the dose isn\'t the dentist\'s call either.'],
    cue: 'Each "safe to extract" rule is for one blood thinner. Check that it is only one.',
    refs: ['AC-10', 'AC-6', 'AC-7', 'AC-8', 'AC-1', 'AC-3', 'DI-4'],
    cc: 'CC8', cc2: ['CC11'], fk: 'FK6', fk2: ['FK8'], cog: 3, diff: 3, concept: 'two-anticoagulants-by-mistake', sec: 'medcx-bleeding' },
  // QB-12-01: emergencies not yet tested, then heart failure, sleep apnea, cancer care, HIV and jaw pain from elsewhere.
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0234', phase: 'tx',
    stem: 'A 58-year-old man has taken prednisone 10 mg a day for three years. The morning after an extraction he calls. He has vomited all night, twice brought up his prednisone, and nearly faints when he stands. What does he need?',
    choices: ['Double his usual prednisone by mouth for the next two days',
      'His usual prednisone by mouth, once a nausea drug has worked',
      'An emergency department visit now for a steroid injection',
      'An emergency department visit now for fluids, with prednisone paused'], answer: 2,
    ex: 'After three years of prednisone his adrenal glands probably can\'t make enough cortisol on their own, and he has kept no pills down. With vomiting and faintness on standing, this may be the start of adrenal crisis, which can kill within hours. A pill can\'t be relied on while he is vomiting, so he needs hydrocortisone by injection, then fluids. He shouldn\'t drive; have him call 911. Doubling the pills is tempting because that is the usual advice for a minor stress, but it works only if they stay down.',
    why: ['Extra prednisone by mouth covers a minor stress in someone who isn\'t vomiting. These pills would come up too.',
      'Waiting for the vomiting to stop leaves him with no steroid while his blood pressure falls.',
      'Correct. A long-term steroid user who is vomiting and faint is treated for adrenal crisis: hydrocortisone 100 mg by injection, before any test result.',
      'He does need fluids, but in adrenal crisis they often don\'t work until a steroid is given. Pausing it is the danger.'],
    cue: 'Long-term steroid user who can\'t keep pills down: the steroid goes in by injection, today.',
    refs: ['END-13', 'END-14', 'END-10'], unnamed: { 'END-10': 'three years at 10 mg a day is over every threshold' }, cc: 'CC16', fk: 'FK6', fk2: ['FK8'], cog: 3, diff: 2,
    concept: 'adrenal-crisis-vomiting-steroid-user', sec: 'medcx-emergencies' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0235', phase: 'dx',
    stem: 'At 8 PM a man calls about his 34-year-old wife, who had tooth 17 removed at noon. She is confused and vomiting, her temperature is 39.7 °C (103.5 °F) and her pulse is 150. An ambulance is on the way. Which detail from her record most likely explains this?',
    choices: ['Two cartridges of lidocaine with epinephrine at noon',
      'Methimazole ran out a month ago and was not refilled',
      'Lisinopril ran out last week and was not refilled',
      'First-ever dose of ibuprofen, 600 mg, before she left'], answer: 1,
    ex: 'Methimazole treats an overactive thyroid. Off the drug for a month, she met a trigger, surgery, and now has the high fever, very fast pulse, vomiting and confusion of thyroid storm. It is life-threatening, so the ambulance crew needs to hear about the missed drug. An elective extraction should have waited until her thyroid was controlled. Epinephrine is tempting because it speeds the heart, but its effect starts within minutes and passes quickly. It would not cause a high fever eight hours later.',
    why: ['Epinephrine can cause a pounding heart within minutes, and it passes quickly. It doesn\'t explain a high fever and confusion eight hours later.',
      'Correct. Stopping an antithyroid drug is the most often reported trigger of thyroid storm, and surgery can also set it off.',
      'Without lisinopril her blood pressure may climb, but that doesn\'t cause a high fever.',
      'A reaction to ibuprofen would look like hives, wheezing or stomach pain. Ibuprofen lowers a fever.'],
    cue: 'High fever, racing pulse and confusion after surgery: ask about a stopped thyroid drug.',
    refs: ['END-2', 'END-3', 'END-4', 'LA-101'], cc: 'CC16', fk: 'FK6', cog: 3, diff: 2,
    unnamed: { 'END-2': 'cited for the picture of thyroid storm; no JTA cutoff is keyed' },
    concept: 'thyroid-storm-trigger', sec: 'medcx-emergencies' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0236', phase: 'dx',
    stem: 'Four adults have these blood pressures (mm Hg), each confirmed with a second reading. None mentions any other symptom. Which one needs emergency medical care right now?',
    choices: ['188/124: blurred vision and a dull headache since breakfast',
      '226/128: ran out of his pills last week and has no complaints',
      '192/122: a throbbing molar kept her awake all night',
      '204/126: ankles swell by evening since starting amlodipine'], answer: 0,
    ex: 'All four readings are far too high for elective care, and each patient needs a physician soon. What makes high blood pressure an emergency is new harm to an organ, and blurred vision with a headache suggests the eyes and brain are affected. The tempting wrong answer is 226/128, the highest reading. Without symptoms it is severe hypertension, which can often be handled as an outpatient with prompt follow-up.',
    why: ['Correct. New vision changes and headache at this pressure point to organ damage, so call 911.',
      'This is the highest number, but he has no sign of organ damage, and missed pills explain it. He needs his physician promptly.',
      'Pain and a sleepless night can push blood pressure up. She has no sign of organ damage, so this can wait for a prompt call to her physician.',
      'Ankle swelling is a common side effect of amlodipine, not a sign that the pressure is damaging an organ.'],
    cue: 'In very high blood pressure, new symptoms make the emergency, not the biggest number.',
    refs: ['BP-7', 'BP-3'], cc: 'CC16', fk: 'FK1', fk2: ['FK6'], cog: 3, diff: 2,
    unnamed: { 'BP-3': 'cited only for calling the physician at these readings; the key rests on BP-7' },
    concept: 'hypertensive-emergency-symptoms', sec: 'medcx-vitals-bp' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0237', phase: 'clear',
    stem: 'Four patients with heart failure arrive for routine fillings. A year ago all four were short of breath on the second flight of stairs and slept on two pillows, and their physicians knew. Which remark today should put off the filling until the physician is called?',
    choices: ['"I get out of breath on the second flight of stairs."',
      '"I\'m up all night to urinate since I moved my water pill to supper."',
      '"I\'m up six pounds in the past week, but I feel fine."',
      '"I can\'t sleep unless I have two pillows."'], answer: 2,
    ex: 'Six pounds in a week is more likely fluid than fat, and in heart failure it can be the first sign that the heart is falling behind. Patients are told to report a gain of more than 5 pounds in a week, and the filling can wait for that call. Two pillows is the tempting wrong answer because trouble lying flat is a heart failure sign, but it was the same a year ago.',
    why: ['This is where the patient was a year ago, and the physician knows. It would matter if one flight now did it.',
      'A water pill taken at supper works through the night. Morning dosing is worth asking the physician about, but the filling can go ahead.',
      'Correct. More than 5 pounds in a week suggests that fluid is building up, which can happen before the patient feels worse.',
      'This is unchanged from a year ago. Needing a third pillow would be a warning. Seat this patient partly upright.'],
    cue: 'Heart failure: ask what changed. Over 5 pounds in a week is a warning, even with no symptoms.',
    refs: ['HF-1'], cc: 'CC8', fk: 'FK1', fk2: ['FK6'], cog: 3, diff: 2,
    concept: 'heart-failure-worsening-signs', sec: 'medcx-cardio-ie' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0238', phase: 'plan',
    stem: 'A 49-year-old man with moderate obstructive sleep apnea couldn\'t tolerate CPAP, so his sleep physician prescribed a custom oral appliance. Three months after delivery he feels rested, his wife hears no snoring, and his jaw and bite are unchanged. What should the dentist advise about another sleep test?',
    choices: ['Skip it, since rest and quiet nights show that the appliance works',
      'Put it off until he gains weight or his symptoms return',
      'Have it now, after a week without the appliance',
      'Have it now, with the appliance in place'], answer: 3,
    ex: 'Snoring can fade and a patient can feel rested while many breathing pauses go on, so feeling better doesn\'t show that the apnea is controlled. A sleep test with the appliance in place does, and the sleep medicine guideline suggests one. The dentist sends him back to the sleep physician for it and keeps checking his teeth and bite. Skipping the test is tempting because everything he can notice has improved.',
    why: ['Snoring and sleepiness don\'t track the breathing pauses closely enough to prove that they are gone.',
      'Weight gain or new symptoms would call for another test, but this first one confirms that the treatment works at all.',
      'This would show his untreated apnea, which has already been diagnosed.',
      'Correct. A follow-up sleep test with the appliance in place confirms its effect or shows that it needs adjusting.'],
    cue: 'Oral appliance fitted: repeat the sleep test with it in, even if the patient feels better.',
    refs: ['OSA-1'], cc: 'CC42', fk: 'FK2', cog: 2, diff: 2,
    concept: 'oral-appliance-followup-sleep-test', sec: 'medcx-asthma-copd' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0239', phase: 'dx',
    stem: 'A 52-year-old man with obstructive sleep apnea has slept well on CPAP for years. He starts hydrocodone after a third molar is removed. On the second night, with his mask on and sealed, his wife sees 20-second pauses in which his chest doesn\'t move at all. What is the most likely cause?',
    choices: ['The hydrocodone is weakening the brain\'s signal to breathe',
      'The CPAP pressure is now too low to hold the airway open',
      'Swelling from the surgery is closing off the throat',
      'Air is leaking from his mouth because his jaw is sore'], answer: 0,
    ex: 'When the airway closes, the chest keeps straining against it. A chest that doesn\'t move at all means the brain isn\'t sending the signal, which is central sleep apnea, and opioids can cause it. CPAP holds the airway open but can\'t make him breathe. His wife should wake him, stop the opioid and call his physician. If he is hard to wake, breathing slowly or blue around the lips, she should give naloxone if she has it and call 911. Low CPAP pressure is the tempting wrong answer, but it would let the airway collapse while the chest still worked.',
    why: ['Correct. Pauses with no effort to breathe, new since an opioid was started, are central apneas.',
      'Too little pressure lets the airway collapse, but the chest would still heave against it.',
      'A swollen throat blocks air while the chest works harder. He would also struggle to swallow and breathe while awake.',
      'A leak lowers the pressure in the airway. If the airway then closed, his chest would still be straining.'],
    cue: 'No chest movement: central, think opioid. Chest straining: obstructive.',
    refs: ['OSA-2', 'EM-3'], cc: 'CC26', fk: 'FK8', fk2: ['FK2'], cog: 3, diff: 2,
    concept: 'opioid-central-apnea-on-cpap', sec: 'medcx-asthma-copd' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0240', phase: 'plan',
    stem: 'Radiation to the left side of a 60-year-old man\'s jaws starts in 16 days. There is time for one procedure today; the rest will be done next week. Which should be done today?',
    choices: ['Fill tooth 12, which hurts with cold drinks',
      'Take impressions for fluoride trays',
      'Extract the painless, retained roots of tooth 19',
      'Scale the lower front teeth, which bleed when brushed'], answer: 2,
    ex: 'An extraction site needs about two to three weeks to heal before radiation reaches the bone. Today leaves 16 days; waiting a week would leave only 9. A filling, impressions and scaling don\'t wound the bone, so they can be done next week. Tooth 12 is tempting because it is the only one that hurts, but it will be just as treatable then.',
    why: ['It hurts, but a filling needs no bone healing, so it can be done next week.',
      'He will need the trays, but impressions leave nothing to heal. Taken early next week, they still leave time to make the trays.',
      'Correct. It is the only one that needs weeks to heal, so it is done at least 14 days before radiation starts.',
      'Scaling lowers the bacterial load and matters, but the gums recover within days.'],
    cue: 'Before jaw radiation, do first what needs time to heal: extractions, 14 days or more ahead.',
    refs: ['ORN-8', 'ORN-2'], cc: 'CC12', fk: 'FK6', cog: 3, diff: 2,
    concept: 'pre-radiation-sequencing', sec: 'medcx-cancer-mronj' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0241', phase: 'plan',
    stem: 'A 47-year-old woman starts high-dose chemotherapy in 10 days, too soon to finish all her dental care. The team follows the National Cancer Institute (NCI) partial protocol, meant for this situation. Which tooth meets its limits for treatment before chemotherapy?',
    choices: ['Tooth 14: 9 mm periapical radiolucency, never painful',
      'Tooth 30: 6 mm periapical radiolucency, aching since Friday',
      'Tooth 19: 6 mm pockets that bleed on probing, not mobile',
      'Tooth 8: 3 mm periapical radiolucency, tender to biting since Friday'], answer: 1,
    ex: 'With too little time to treat everything, the NCI protocol treats only teeth that meet set limits. Under this protocol, a periapical lesion is treated only when it is both symptomatic and at least 5 mm across. Tooth 30 is both. Root canal treatment in one visit, at least a week ahead as the AAPD advises, still fits. Tooth 14 is the tempting wrong answer because its lesion is larger, but it has never hurt, so it waits until her blood counts recover.',
    why: ['The size qualifies, but a lesion with no symptoms is left until her immune system recovers.',
      'Correct. It has symptoms and measures at least 5 mm, so it meets both parts of the rule.',
      'For gum disease the protocol removes teeth with pockets of 8 mm or more or severe mobility. This tooth has neither.',
      'It hurts, but at 3 mm it is under this protocol\'s 5 mm limit. Other guidance, such as the AAPD\'s, sets no size limit, so tell the oncology team about the pain.'],
    cue: 'NCI partial protocol: treat a periapical lesion if it hurts and is 5 mm or more.',
    refs: ['CH-10', 'CH-8'], cc: 'CC12', fk: 'FK6', cog: 3, diff: 3,
    unnamed: { 'CH-8': 'cited for symptom-free lesions waiting until recovery and for the one-week interval, named as the AAPD\'s in the explanation' },
    concept: 'pre-chemo-partial-protocol', sec: 'medcx-cancer-mronj' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0242', phase: 'tx',
    stem: 'A 61-year-old man in the waiting room has had crushing chest pressure for 10 minutes. He is alert, 911 has been called, and he has no allergies or bleeding problems. How should he take the aspirin in the office kit?',
    choices: ['Four 81 mg tablets, chewed and swallowed',
      'One 325 mg plain tablet, swallowed whole with water',
      'One 81 mg tablet, chewed and swallowed',
      'Two 325 mg coated tablets, swallowed whole with water'], answer: 0,
    ex: 'In a likely heart attack a clot is growing, so the aspirin has to reach the platelets fast and at a full dose of about 300 to 325 mg. Chewing four 81 mg tablets (324 mg) does both. In one study a chewed tablet reached half its effect in about 5 minutes, against 12 for one swallowed whole. The plain 325 mg tablet is tempting because its dose is right, but it should be chewed too.',
    why: ['Correct. Four times 81 mg is 324 mg, and chewing gets it into the blood fastest.',
      'The dose is right, but a tablet swallowed whole takes longer to act.',
      'Chewing is right, but 81 mg is the daily prevention dose, too little for a suspected heart attack.',
      'A bigger dose doesn\'t make up for the delay. The coating is made to dissolve late, and the tablets aren\'t chewed.'],
    cue: 'Suspected heart attack: chew 324 mg, four 81 mg tablets.',
    refs: ['EM-13', 'EM-10'], cc: 'CC16', fk: 'FK6', fk2: ['FK8'], cog: 2, diff: 2,
    concept: 'aspirin-suspected-mi', sec: 'medcx-emergencies' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0243', phase: 'plan',
    stem: 'Eleven days after high-dose chemotherapy, a 44-year-old woman has large, painful, merging ulcers on both cheeks and the sides of her tongue. Her neutrophil count is 200/mm³, and she has no fever. She used to get cold sores and takes no antiviral. What should be done about the ulcers?',
    choices: ['Treat them as mucositis, since herpes recurs on the hard palate and gums',
      'Treat them as mucositis, since they began when mucositis usually does',
      'Swab them for Candida, since her neutrophil count is so low',
      'Swab them for herpes, since she carries the virus'], answer: 3,
    ex: 'Chemotherapy ulcers and herpes can look the same, and herpes tends to return when the white cells are lowest. She has carried the virus since her cold sores and takes nothing to hold it back, so the ulcers are tested and her oncology team is called the same day. Location is the tempting wrong answer. In healthy patients herpes inside the mouth usually keeps to the hard palate and gums, but with so few white cells it can appear on the cheeks and tongue too.',
    why: ['That pattern holds in healthy patients. When immunity is this low, herpes can also involve the cheeks and tongue.',
      'The timing fits mucositis, but herpes returns at the same low point. Timing can\'t tell them apart.',
      'Candida is common now too, but it usually shows as white patches or red areas, not large merging ulcers.',
      'Correct. Only a test of the ulcers separates herpes from mucositis, and herpes has its own treatment.'],
    cue: 'Mouth ulcers at the white cell low point: swab for herpes, don\'t assume mucositis.',
    refs: ['CH-16'], cc: 'CC10', fk: 'FK5', fk2: ['FK6'], cog: 3, diff: 2,
    concept: 'herpes-vs-mucositis-neutropenia', sec: 'medcx-cancer-mronj' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0244', phase: 'plan',
    pbox: { patient: 'Male, 38 years old', cc: '"This tooth is killing me."',
      hx: ['HIV; restarted antiretroviral drugs last month', 'No other conditions or allergies'],
      findings: ['Tooth 30 can\'t be restored; no swelling or fever', 'CD4 count 140/mm³; virus still detectable', 'Platelets 190,000/mm³; neutrophils 2,600/mm³'] },
    stem: 'Tooth 30 needs a simple extraction. Which plan fits his laboratory results?',
    choices: ['Extract now, with amoxicillin an hour before',
      'Extract now, with no antibiotic',
      'Extract once his CD4 count is over 200/mm³',
      'Extract once the virus is undetectable'], answer: 1,
    ex: 'A low CD4 count alone hasn\'t been shown to raise the risk of trouble after an extraction, so it is no reason to wait or to give an antibiotic. The counts that change the plan are platelets under 60,000/mm³ (bleeding) and neutrophils under 500/mm³ (infection), and both of his are fine. Amoxicillin beforehand is the tempting wrong answer. It becomes a question when neutrophils are low, not CD4 cells.',
    why: ['His neutrophil count is well above 500/mm³, so his HIV gives no reason for preventive amoxicillin.',
      'Correct. His platelets and neutrophils are adequate, and a low CD4 count alone changes nothing about a simple extraction.',
      'In a study of 231 patients with HIV, complications weren\'t more common with CD4 counts under 200. He would only stay in pain.',
      'Viral load tells how well his HIV drugs work. It isn\'t one of the counts that change an extraction plan.'],
    cue: 'HIV and an extraction: platelets and neutrophils change the plan. A low CD4 count alone doesn\'t.',
    refs: ['HIV-6', 'HIV-2'], cc: 'CC8', fk: 'FK6', cog: 3, diff: 2,
    concept: 'hiv-low-cd4-extraction', sec: 'medcx-infectious' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0245', phase: 'dx',
    stem: 'Four adults in their 60s each describe pain in the lower left jaw. Whose pain needs an urgent medical workup before any dental treatment?',
    choices: ['"It throbs for a minute after I drink ice water."',
      '"It\'s stiff and sore when I wake up, and gone by lunch."',
      '"It aches when I mow the lawn and quits when I sit down."',
      '"It zaps me for a second when I shave that side."'], answer: 2,
    ex: 'An ache that comes with mowing the lawn and leaves with rest follows the heart\'s need for oxygen. Chewing doesn\'t usually bring it on. Angina can be felt only in the jaw, so this patient needs urgent medical care even if a tooth nearby looks bad. The electric jolt is the tempting wrong answer. It suggests trigeminal neuralgia, which also belongs with a physician but isn\'t a threat to life.',
    why: ['Pain that cold sets off and that lingers points to an inflamed pulp. That is a dental problem.',
      'Soreness on waking that wears off by midday fits clenching at night.',
      'Correct. Pain brought on by exertion and eased by rest is heart pain until it is ruled out.',
      'A one-second jolt from light touch suggests trigeminal neuralgia. It needs a referral, but not an urgent one.'],
    cue: 'Jaw ache with body effort, not chewing, that stops with rest: think heart, not tooth.',
    refs: ['JP-1', 'CNV-14'], cc: 'CC2', fk: 'FK1', fk2: ['FK6'], cog: 3, diff: 1,
    concept: 'cardiac-jaw-pain', sec: 'medcx-cardio-ie' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0246', phase: 'dx',
    stem: 'A 74-year-old woman asks for a night guard. For three weeks her jaw has ached more the longer she chews, then eased within minutes of stopping. She also has a new headache, and it hurts to brush her hair. If she gets only the night guard, which harm is she most at risk of in the coming weeks?',
    choices: ['Permanent loss of vision',
      'Permanent facial paralysis',
      'Jaw locked by muscle scarring',
      'Hearing loss on one side'], answer: 0,
    ex: 'Jaw pain that builds with chewing and fades with rest, a new headache and a tender scalp in someone over 50 suggest giant cell arteritis. The inflamed arteries can cut off the blood supply to an eye, sometimes suddenly. She needs a physician or emergency department today, since steroids are often started before a biopsy confirms it. A locked jaw is tempting because this looks like a jaw muscle problem, which can cause headache too. At 74, though, a new headache with a sore scalp and pain that fades within minutes of rest has to be treated as arteritis first.',
    why: ['Correct. Untreated giant cell arteritis can blind one or both eyes, and early steroids can prevent it.',
      'Facial paralysis comes from the facial nerve, as in Bell palsy. It isn\'t the usual harm here.',
      'The chewing muscles hurt because they are short of blood. Pain that clears within minutes of rest isn\'t scarring.',
      'Hearing loss isn\'t the harm that makes this urgent. Loss of sight and stroke are.'],
    cue: 'Over 50, jaw tires with chewing, new headache, sore scalp: same-day referral to save sight.',
    refs: ['GCA-1'], cc: 'CC2', fk: 'FK6', fk2: ['FK5'], cog: 3, diff: 2,
    concept: 'giant-cell-arteritis-jaw-claudication', sec: 'medcx-history-asa' },
  { ...BASE12, checked: QB12_1, id: 'b-medcx-0247', phase: 'plan',
    pbox: { patient: 'Male, 66 years old', cc: '"My tooth broke off. It doesn\'t hurt."',
      hx: ['Throat cancer 4 years ago; about 68 Gy reached the lower left jaw', 'No cancer now'],
      findings: ['Tooth 19 broken at the gumline by caries', 'Two roots, firm; small periapical radiolucency', 'No swelling or exposed bone'] },
    stem: 'Which plan for tooth 19 is safest for him?',
    choices: ['Extraction after a course of hyperbaric oxygen',
      'Crown lengthening surgery, then a post and crown',
      'Root canal treatment, then fillings to seal the roots',
      'Extraction under antibiotics, with the site sutured'], answer: 2,
    ex: 'Bone that took about 68 Gy heals poorly, and no waiting time has been shown to make surgery on it safe. An extraction or other bone surgery is the main local trigger for osteoradionecrosis. Cleaning and filling the canals treats the infection without wounding bone, and the sealed roots can stay, with regular rechecks. Hyperbaric oxygen is the tempting wrong answer because it was long taught, but a randomized trial found no benefit, and a 2024 guideline doesn\'t recommend it routinely.',
    why: ['The extraction still wounds irradiated bone, and a trial of preventive hyperbaric oxygen found no benefit.',
      'Crown lengthening removes bone, so it carries the same kind of risk as an extraction.',
      'Correct. It controls the infection with no wound in the irradiated bone.',
      'Antibiotics and sutures don\'t change the main problem: irradiated bone is still wounded.'],
    cue: 'Dead tooth in heavily irradiated bone: treat the canals and leave the roots.',
    refs: ['ORN-9', 'ORN-6', 'ORN-3'], cc: 'CC20', fk: 'FK6', cog: 3, diff: 2,
    concept: 'irradiated-unrestorable-root', sec: 'medcx-cancer-mronj' },
];

const cases = [
  { id: 'c-medcx-0001', units: ['medcx'],
    box: { patient: 'Female, 58 years old',
      cc: '"I am here for my scheduled extraction; the tooth has not been painful." (routine visit)',
      hx: ['Transcatheter prosthetic aortic valve placed 18 months ago',
        'Hypertension treated with metoprolol',
        'Reports no limitation in routine daily activities',
        'No medication allergies or recent chest pain',
        'Retired school librarian; never smoked'],
      findings: ['Blood pressure 166/96 mm Hg on repeat measurement',
        'Tooth 19 has extensive caries, is asymptomatic, and is planned for extraction',
        'No fever or facial swelling'] },
    stim: [], items: [ 'b-medcx-0101', 'b-medcx-0161', 'b-medcx-0162', 'b-medcx-0104' ],
    beats: {}, added: ADDED, checked: { on: '2026-12-20', by: 'verify', round: 2 } },

  { id: 'c-medcx-0002', units: ['medcx'],
    box: { patient: 'Male, 67 years old',
      cc: '"I feel shaky and sweaty." (during today’s appointment)',
      hx: ['Type 2 diabetes treated with insulin',
        'Last recorded A1C 7.4%',
        'Chronic kidney disease, stage G3b',
        'No known food allergies; no tobacco use'],
      findings: ['Glucose 58 mg/dL',
        'Initially awake, answers questions, and can swallow',
        'Pulse 104/min; breathing unlabored; weight 86 kg'] },
    stim: [], items: ['b-medcx-0105', 'b-medcx-0106', 'b-medcx-0107', 'b-medcx-0108'],
    beats: {}, added: ADDED, checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { id: 'c-medcx-0003', units: ['medcx'],
    box: { patient: 'Male, 72 years old',
      cc: '"I am here for a cleaning and checkup." (routine visit)',
      hx: ['Prosthetic knee replacement 4 years ago; no complications after replacement',
        'Transcatheter pulmonary valve',
        'Takes lisinopril and low-dose aspirin',
        'No known drug allergies; retired mechanic'],
      findings: ['Blood pressure 172/98 mm Hg, repeated after rest',
        'No oral pain or acute infection',
        'Patient reports comfortable walking and climbing one flight of stairs'] },
    stim: [], items: [ 'b-medcx-0109', 'b-medcx-0163', 'b-medcx-0111', 'b-medcx-0112' ],
    beats: {}, added: ADDED, checked: { on: '2026-12-20', by: 'verify', round: 2 } },

  { id: 'c-medcx-0004', units: ['medcx'],
    box: { patient: 'Female, 63 years old',
      cc: '"My lower molar keeps trapping food." (several months)',
      hx: ['Atrial fibrillation treated with apixaban',
        'Coronary stent placed 5 months ago; takes clopidogrel',
        'Cardiologist has not advised stopping either medicine',
        'No history of abnormal bleeding; never smoked'],
      findings: ['One simple extraction is planned',
        'Blood pressure 132/78 mm Hg',
        'No active oral bleeding or infection'] },
    stim: [], items: [ 'b-medcx-0189', 'b-medcx-0114', 'b-medcx-0190', 'b-medcx-0164' ],
    beats: {}, added: ADDED, checked: { on: '2026-12-20', by: 'verify', round: 5 } },

  { id: 'c-medcx-0005', units: ['medcx'],
    box: { patient: 'Male, 59 years old',
      cc: '"The tooth has started to hurt this week." (5 days)',
      hx: ['Receiving myelosuppressive chemotherapy for lymphoma',
        'Chronic kidney disease with eGFR 38 mL/min/1.73 m²',
        'No anticoagulant use; no known medication allergies'],
      findings: ['Platelets 68,000/mm³ and ANC 1,200/mm³ from a blood draw 3 days ago',
        'Tooth 30 has a nonrestorable crown and periapical radiolucency',
        'Temperature 37.1°C'] },
    stim: [], items: [ 'b-medcx-0165', 'b-medcx-0188', 'b-medcx-0119' ],
    beats: {}, added: ADDED, checked: QB05D },

  { id: 'c-medcx-0006', units: ['medcx'],
    box: { patient: 'Female, 34 years old',
      cc: '"My chest feels tight and I cannot catch my breath." (sudden onset during treatment)',
      hx: ['Asthma treated with inhaled fluticasone and albuterol',
        'Aspirin previously caused wheezing',
        'No known food or latex allergy',
        'No recent fever or respiratory infection; lives independently'],
      findings: ['Diffuse wheezing and hives',
        'Voice is hoarse with visible lip swelling',
        'Blood pressure 88/54 mm Hg; weight 64 kg'] },
    stim: [], items: ['b-medcx-0120', 'b-medcx-0121', 'b-medcx-0122', 'b-medcx-0123'],
    beats: {}, added: ADDED, checked: { on: '2026-12-06', by: 'claude checker x2, stage 4b (verify/medcx-r2)', round: 2 } },

  { id: 'c-medcx-0007', units: ['medcx'],
    box: { patient: 'Female, 29 years old, 24 weeks pregnant',
      cc: '"A filling broke and it is sharp against my tongue." (2 days)',
      hx: ['Chronic hepatitis B, followed by her physician',
        'No antiviral medicine currently listed',
        'No medication allergies',
        'Pregnancy otherwise uncomplicated; works as a teacher'],
      findings: ['Blood pressure 116/72 mm Hg',
        'Broken restoration on tooth 12; no swelling or fever'] },
    stim: [], items: [ 'b-medcx-0124', 'b-medcx-0125' ],
    beats: {}, added: ADDED, checked: { on: '2026-12-20', by: 'verify', round: 1 } },

  { id: 'c-medcx-0008', units: ['medcx'],
    box: { patient: 'Male, 27 years old',
      cc: '"This tooth has been sore when I bite." (4 days)',
      hx: ['Sickle cell disease; last crisis 2 years ago',
        'Takes hydroxyurea',
        'No diabetes, drug allergies or coronary artery disease',
        'Does not smoke; works as an electrician'],
      findings: ['Tooth 19 has a fractured restoration; no acute infection',
        'A local-anesthetic injection is planned for the restoration'] },
    stim: [], items: [ 'b-medcx-0126', 'b-medcx-0127', 'b-medcx-0128', 'b-medcx-0166', 'b-medcx-0130' ],
    beats: {}, added: ADDED, checked: { on: '2026-12-20', by: 'verify', round: 2 } },

  {
    id: 'c-medcx-0009',
    units: [ 'medcx' ],
    box: {
      patient: 'Female, 58 years old',
      cc: '"My back tooth broke two weeks ago."',
      hx: [
        'Kidney failure, hypertension',
        'Amlodipine, sevelamer, heparin during dialysis',
        'Maintenance hemodialysis three times a week',
        'Wears a maxillary partial denture'
      ],
      findings: [ 'Pulse 76/min', 'Tooth 19 is fractured and nonrestorable', 'No facial swelling' ]
    },
    stim: [],
    items: [ 'b-medcx-0167', 'b-medcx-0168', 'b-medcx-0169' ],
    beats: {},
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 2 }
  },

  {
    id: 'c-medcx-0010',
    units: [ 'medcx' ],
    box: {
      patient: 'Male, 24 years old',
      cc: '"A piece of my lower left molar broke off two weeks ago."',
      hx: [ 'Mild hemophilia B', 'No current medications', 'No drug allergies' ],
      findings: [
        'BP 118/72 mm Hg',
        'Tooth 19 is fractured and requires extraction',
        'Tooth 30 needs an occlusal filling'
      ]
    },
    stim: [],
    items: [ 'b-medcx-0170', 'b-medcx-0171', 'b-medcx-0172' ],
    beats: {},
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 1 }
  },

  {
    id: 'c-medcx-0011',
    units: [ 'medcx' ],
    box: {
      patient: 'Male, 37 years old',
      cc: '"A piece of my back tooth broke off two weeks ago."',
      hx: [
        'Asthma',
        'Inhaled fluticasone propionate twice daily, albuterol inhaler as needed',
        'Runs recreationally'
      ],
      findings: [ 'BP 118/74 mm Hg, lungs clear', 'Fractured cusp on tooth 19, no tenderness to percussion' ]
    },
    stim: [],
    items: [ 'b-medcx-0173', 'b-medcx-0174', 'b-medcx-0175', 'b-medcx-0176' ],
    beats: {},
    added: '2026-12-20',
    checked: { on: '2026-12-20', by: 'verify', round: 2 }
  },

  { id: 'c-medcx-0012', units: ['medcx'],
    box: { patient: 'Female, 54 years old',
      cc: '"My bottom back tooth broke, and it hurts to chew." (2 weeks)',
      hx: ['High blood pressure; rheumatoid arthritis for 12 years; two blood clots in her leg, the last one 3 years ago, followed by a clot clinic',
        'Her own list, on a card in her purse: metoprolol, warfarin',
        'Her pharmacy\'s list, all picked up this month: amlodipine, apixaban, hydroxychloroquine, lisinopril, metoprolol',
        'She says her card is right; no known drug allergies',
        'Drives a school bus; quit smoking 10 years ago'],
      findings: ['BP 134/82, pulse 68; no fever',
        'Tooth 19: cannot be restored, but enough crown is left to grip; no swelling',
        'Planned today: simple extraction of tooth 19',
        'Complete blood count last month: normal'] },
    stim: ['img-medcx-0001'], items: ['b-medcx-0230', 'b-medcx-0231', 'b-medcx-0232', 'b-medcx-0233'],
    beats: {}, added: '2026-12-30', checked: { on: '2026-12-30', by: 'verify', round: 3 } }
];

module.exports = { items, cases };
