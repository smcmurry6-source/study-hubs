// Head and neck anatomy, oral histology and embryology (U1): the items and cases of blueprint.json (T-21 part B,
// 2026-12-17), drafted by helper agents from the fact records and checked by fresh checker agents
// (docs/boards/verify/anat-r1 on). Every key traces to the fact ids in `refs`.
const ADDED = '2026-12-16';
const R1x1 = {"on":"2026-12-17","by":"checker x1, stage 4 (verify/anat-r1; not high-risk)","round":1};
const R1x2 = {"on":"2026-12-17","by":"checker x2, stage 4 (verify/anat-r1)","round":1};
const R2 = {"on":"2026-12-17","by":"checker x2, stage 4b (verify/anat-r2)","round":2};
const R3 = {"on":"2026-12-22","by":"claude checker x2, stage 4b (verify/anat-r3)","round":3};
const R4 = {"on":"2026-12-22","by":"claude checker x2, stage 4b (verify/anat-r4)","round":4};
const R5 = {"on":"2026-12-22","by":"claude checker x2, stage 4b (verify/anat-r5)","round":5};
const R6 = {"on":"2026-12-22","by":"claude checker x2, stage 4b (verify/anat-r6)","round":6};
const R7 = {"on":"2026-12-22","by":"claude checker x2, stage 4b (verify/anat-r7)","round":7};
const BASE = {
  lec: 'anat', type: 'mcq',
  ov: { inbde: 'DoD2018/CG2026' },
  added: ADDED, checked: null
};

const items = [
  { ...BASE,
    id: "b-anat-0101",
    case: "c-anat-0001",
    phase: "dx",
    stem: "Based on the clinical findings, which combination of ductal anatomy and salivary composition best explains why the affected salivary gland accounts for 80% to 90% of salivary stones?",
    choices: ["A long, upward-sloping duct draining alkaline, viscous, mucinous saliva high in calcium and phosphate","A narrow, downward-sloping duct draining acidic, viscous saliva linked to systemic calcium disorders","A network of short oral-floor ducts draining predominantly mucous, acidic saliva with low mineral content","A long, horizontally coursing duct draining purely serous, thin saliva that concentrates during meals"],
    answer: 0,
    fixed: false,
    ex: "Recurrent meal-time swelling below the posterior mandibular border, reduced clear output at the right sublingual caruncle, and a palpable anterior floor-of-mouth nodule identify obstructive submandibular sialolithiasis—even with a negative panoramic radiograph, since roughly 20% of submandibular calculi are radiolucent. The submandibular gland and Wharton's duct (~5 cm long) account for 80% to 90% of salivary stones because saliva must travel upward against gravity and is more alkaline, viscous, mucinous, and rich in calcium and phosphate. Blaming systemic calcium disorders and acidic saliva is a common trap, yet sialolith formation is unrelated to systemic calcium metabolism and is promoted by an alkaline pH rather than acidity.",
    why: ["Correct. Wharton's duct measures roughly 5 cm and courses upward against gravity to the sublingual caruncle, carrying more alkaline, viscous, mucinous, calcium- and phosphate-rich saliva that accounts for 80% to 90% of salivary calculi.","Wharton's duct empties upward against gravity rather than sloping downward, its saliva is alkaline rather than acidic, and salivary stone formation is unrelated to systemic calcium metabolism disorders.","Multiple short oral-floor ducts and predominantly mucous acini characterize the sublingual gland, which together with the minor salivary glands accounts for only about 2% of salivary stones, whereas submandibular stones form in a single long upward duct carrying alkaline, mineral-rich secretions.","The submandibular gland is a mixed seromucous gland rather than purely serous, and its main duct ascends against gravity; purely serous parotid secretions with a horizontal duct account for only about 6% of salivary stones."],
    cue: "Submandibular sialolithiasis (80%-90%): long upward antigravity Wharton's duct + alkaline, viscous, mucinous, calcium/phosphate-rich saliva (~20% radiolucent).",
    refs: ["SAL-7","SAL-3"],
    cc: "CC3",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "sialolithiasis-submandibular",
    sec: "anat-salivary",
    hy: "Most common major salivary obstruction: 80%-90% occur in Wharton's duct due to its upward course and alkaline mucinous calcium-rich saliva, with ~20% radiolucent on plain radiographs.",
    checked: R4
  },
  { ...BASE,
    id: "b-anat-0102",
    case: "c-anat-0001",
    phase: "plan",
    stem: "Before transoral mucosal dissection along the right floor of the mouth to retrieve the calculus, how does the lingual nerve typically course relative to the obstructed duct?",
    choices: ["Passes lateral to the duct, crosses superior to it, and turns medially onto the hyoglossus muscle","Passes lateral to the duct, loops beneath it, and ascends medially onto the hyoglossus muscle","Passes medial to the duct along the hyoglossus muscle before crossing superior to it anteriorly","Passes parallel and lateral to the duct beside the sublingual gland without crossing over or beneath it"],
    answer: 1,
    fixed: false,
    ex: "Over the superior surface of the mylohyoid muscle in the oral floor, the lingual nerve separates medially from the mandibular lingual cortical plate in the molar region, passes lateral to Wharton's duct, loops beneath the duct, and ascends medially onto the hyoglossus toward the tongue. Anticipating this three-dimensional loop protects the nerve during transoral submandibular duct exploration for stone retrieval, ranula surgery, or sublingual gland excision. Because variants occur (the nerve may cross superior to the duct, and in 7.7% to 11.8% of cadaveric specimens the duct runs deep without touching the nerve), careful identification prior to incising the duct remains essential. Assuming the nerve crosses superiorly over the duct is the closest surgical trap because that variant does occur occasionally, whereas the classic course loops underneath Wharton's duct.",
    why: ["Although crossing superior to Wharton's duct is a documented anatomical variant, the lingual nerve typically loops underneath the duct rather than passing over it before ascending onto the hyoglossus.","Correct. Over the superior surface of the mylohyoid muscle, the lingual nerve typically passes lateral to Wharton's duct, loops beneath it, and ascends medially onto the hyoglossus toward the tongue.","Reverses the nerve's entry and crossing plane: the lingual nerve enters the oral floor from the lateral molar lingual plate and loops beneath Wharton's duct onto the medial hyoglossus, rather than starting medially and crossing over it.","Although the submandibular duct runs deep without contacting the lingual nerve in 7.7% to 11.8% of cadaveric specimens, the nerve typically diverges medially from the lingual plate in the first and second molar region and loops beneath the duct rather than remaining parallel and lateral to it."],
    cue: "Oral-floor surgical loop: over the superior mylohyoid surface, the lingual nerve passes lateral to Wharton's duct, loops beneath it, and ascends medially onto the hyoglossus.",
    refs: ["CNV-11","SAL-3","CNV-10"],
    cc: "CC19",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "lingual-nerve-floor-course",
    sec: "anat-cn-v-vii",
    hy: "Highest-risk surgical nerve in dentistry: hugs the mandibular third-molar lingual plate and crest, then loops lateral, inferior, and medial around Wharton's duct in the oral floor.",
    checked: R4
  },
  { ...BASE,
    id: "b-anat-0103",
    case: "c-anat-0001",
    phase: "fu",
    stem: "Two weeks after the floor-of-mouth procedure, examination shows reduced light touch and loss of taste on the right anterior two-thirds of the tongue, with intact midline tongue protrusion. Which neural pathway best accounts for the loss of taste following injury to the lingual nerve in the oral floor?",
    choices: ["General sensory fibers of the lingual nerve (CN V3) that directly convey both light touch and taste from the anterior two-thirds of the tongue","Greater petrosal nerve fibers of CN VII that relay through the pterygopalatine ganglion before joining the lingual nerve (CN V3) in the oral floor","Chorda tympani fibers of CN VII that exit the petrotympanic fissure and join the lingual nerve (CN V3) deep to the lateral pterygoid muscle","Vagal gustatory fibers of CN X that descend from the inferior ganglion to join the lingual nerve (CN V3) in the posterior floor of the mouth"],
    answer: 2,
    fixed: false,
    ex: "Concurrent loss of light touch and taste on the right anterior two-thirds of the tongue with intact midline protrusion reflects injury to the lingual nerve (CN V3) after it has merged with gustatory fibers from the facial nerve (CN VII). The chorda tympani arises from CN VII within the facial canal, crosses the middle ear, exits the skull via the petrotympanic fissure, and unites with the lingual nerve (CN V3) deep to the lateral pterygoid muscle, adding anterior two-thirds taste afferents (cell bodies in the geniculate ganglion) and parasympathetic secretomotor fibers bound for the submandibular ganglion. Attributing both light touch and taste directly to lingual nerve general sensory fibers is the most tempting error, but CN V3 conveys only somatosensory sensation (touch, temperature, and pain) and carries no intrinsic taste fibers.",
    why: ["The lingual nerve (CN V3) supplies general somatosensory input (touch, temperature, and pain) for the front two-thirds of the tongue via mucosal endings and filiform papillae, but it does not intrinsically convey taste fibers.","Although the greater petrosal nerve arises from CN VII and the superior salivatory nucleus, it carries parasympathetic fibers through the pterygopalatine ganglion to the lacrimal gland rather than joining the lingual nerve to convey anterior-tongue taste.","Correct. Chorda tympani fibers of CN VII pass through the petrotympanic fissure to merge with the lingual nerve (CN V3) deep to the lateral pterygoid muscle, so a distal lingual nerve injury impairs both V3 light touch and CN VII anterior-tongue taste.","Vagal (CN X) taste afferents from the inferior (nodose) ganglion innervate the epiglottis and carry pharyngeal and laryngeal visceral sensation rather than hitchhiking along the lingual nerve to the anterior tongue."],
    cue: "Anterior two-thirds taste hitchhikes via CN VII chorda tympani (petrotympanic fissure -> merges with the lingual nerve [CN V3] deep to lateral pterygoid), so distal lingual nerve injury knocks out both touch and taste.",
    refs: ["FAC-4","CNV-11","CNX-10"],
    cc: "CC33",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "chorda-tympani-hitchhike",
    sec: "anat-cn-v-vii",
    checked: R3
  },
  { ...BASE,
    id: "b-anat-0104",
    case: "c-anat-0001",
    phase: "fu",
    stem: "At the 2-week postoperative follow-up, sensory testing over the posterior inverted-V row of large moat-rimmed papillae just anterior to the sulcus terminalis confirms intact bitter taste and tactile sensation. Which cranial nerve innervation pattern explains this preserved finding?",
    choices: ["General sensation via CN V3 (lingual nerve) and taste via CN VII (chorda tympani)","General sensation via CN V3 (lingual nerve) and taste via CN IX (glossopharyngeal nerve)","Both general sensation and taste via CN IX (glossopharyngeal nerve)","Both general sensation and taste via CN X (vagus nerve)"],
    answer: 2,
    fixed: false,
    ex: "The posterior inverted-V row of large moat-rimmed papillae, whose surrounding troughs are rinsed by the serous von Ebner's glands, consists of the circumvallate papillae, which house abundant taste buds with heightened posterior bitter sensitivity. Even though the circumvallate row sits immediately anterior to the sulcus terminalis, it shares the innervation of the posterior one-third of the tongue and foliate papillae: the glossopharyngeal nerve (CN IX) carries both general sensation and taste, explaining why these modalities remain preserved despite oral-floor lingual nerve injury. Assigning general sensation to CN V3 and taste to CN IX is the closest trap because of the papillae's pre-sulcal location, yet on the dorsal tongue CN V3 provides general sensation only to the anterior two-thirds (including filiform papillae) and supplies neither taste nor the circumvallate row.",
    why: ["General sensation via the lingual nerve (CN V3) and taste via the chorda tympani (CN VII) is the split innervation pattern of the anterior two-thirds of the tongue—the territory impaired by floor-of-mouth lingual nerve injury—rather than the circumvallate papillae.","Although circumvallate papillae sit immediately anterior to the sulcus terminalis, the lingual nerve (CN V3) excludes them; CN IX carries both general sensation and taste from the circumvallate row rather than taste alone.","Correct. The glossopharyngeal nerve (CN IX) supplies both general sensation and taste to the posterior one-third of the tongue, the lateral foliate papillae, and the circumvallate papillae, sparing them after lingual nerve injury.","The vagus nerve (CN X) conveys taste from the epiglottis and visceral sensation from the pharynx and larynx via the inferior (nodose) ganglion rather than innervating the dorsal lingual circumvallate papillae."],
    cue: "Circumvallate papillae (just anterior to the sulcus terminalis): CN IX carries BOTH general sensation and taste—spared after lingual nerve injury.",
    refs: ["CNX-10","CNX-9","CNX-11"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "tongue-sensory-taste-map",
    sec: "anat-cn-ix-xii-taste",
    hy: "Classic INBDE innervation grid: anterior two-thirds V3 touch vs CN VII taste, posterior third and circumvallate papillae both CN IX, epiglottis CN X, and filiform papillae lack taste buds.",
    checked: R4
  },
  { ...BASE,
    id: "b-anat-0105",
    case: "c-anat-0002",
    phase: "dx",
    stem: "Which route of spread from tooth 18 best explains the firm swelling on the left side of the neck?",
    choices: ["Through the buccal cortex beyond the buccinator attachment, into the buccal space","Through the lingual cortex below the mylohyoid attachment, into the submandibular space","Through the lingual cortex above the mylohyoid attachment, into the sublingual space","Posteriorly past the pterygomandibular raphe, into the parapharyngeal space"],
    answer: 1,
    fixed: false,
    ex: "The firm swelling under the left lower border of the mandible lies in the submandibular space, which pus from a mandibular molar enters when it perforates the lingual cortex below the mylohyoid attachment. Perforation above the attachment is the closest trap because the left floor of the mouth is mildly raised, but that route fills the sublingual space first, under the oral floor mucosa. The two spaces open into each other behind the posterior edge of the mylohyoid, so a submandibular infection can also raise the floor of the mouth.",
    why: ["Pus that leaves the buccal cortex beyond the buccinator collects in the cheek, not under the lower border of the mandible.","Correct. The submandibular space lies below the mylohyoid, so pus that exits the lingual cortex below the muscle's attachment collects under the lower border of the mandible.","The sublingual space lies above the mylohyoid, under the oral floor mucosa. Pus there raises the floor of the mouth first, and here that change is mild while the neck swelling is the main finding.","The parapharyngeal space lies deep, beside the pharynx and medial to the medial pterygoid. Infection there does not first appear as a swelling under the lower border of the mandible."],
    cue: "Lingual exit from a mandibular molar: above the mylohyoid = sublingual space; below it = submandibular space.",
    refs: ["ODI-5","FSP-6","ODI-6","FSP-3"],
    cc: "CC5",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "mylohyoid-space-spread",
    sec: "anat-fascial-spaces",
    hy: "Fundamental anatomical rule of odontogenic spread: mylohyoid and buccinator attachments direct cortical perforations into sublingual vs submandibular or vestibular vs buccal spaces and govern intraoral vs extraoral drainage.",
    checked: R4
  },
  { ...BASE,
    id: "b-anat-0106",
    case: "c-anat-0002",
    phase: "dx",
    stem: "Because severe trismus prevents a thorough intraoral examination, contrast-enhanced CT is obtained and shows fluid tracking along the medial pterygoid and masseter muscles enclosed within the investing deep cervical fascia. Which group of neurovascular structures lies within this same enclosed fascial compartment?",
    choices: ["Internal carotid artery, internal jugular vein, and cranial nerves IX through XII","Facial nerve (CN VII), auriculotemporal nerve, and superficial temporal artery","Mandibular nerve (CN V3), inferior alveolar nerve, and maxillary artery","Hypoglossal nerve, lingual artery, and submental artery"],
    answer: 2,
    fixed: false,
    ex: "Restricted opening (18 mm) combined with CT fluid around the medial pterygoid and masseter within a split of the investing deep cervical fascia localizes the infection to the masticator space. Alongside all four muscles of mastication and the posterior mandibular body and ramus, this suprahyoid compartment houses the mandibular nerve (CN V3, entering via the foramen ovale), the inferior alveolar nerve, and the maxillary artery. The poststyloid parapharyngeal neurovascular bundle (internal carotid artery, internal jugular vein, and cranial nerves IX through XII) is the closest trap because the parapharyngeal space borders the masticator space medially, but those structures sit behind the aponeurosis of Zuckerkandl and Testut outside the masticator fascia.",
    why: ["The internal carotid artery, internal jugular vein, and cranial nerves IX through XII occupy the poststyloid compartment of the adjacent parapharyngeal space rather than the masticator space.","The auriculotemporal nerve arises from CN V3 inside the masticator space, but the facial nerve and the superficial temporal artery belong to the parotid region behind and lateral to it, so this group does not fit.","Correct. Enclosed by the investing layer of deep cervical fascia, the masticator space houses the four masticatory muscles, the posterior mandibular body and ramus, and three key neurovascular structures: CN V3, the inferior alveolar nerve, and the maxillary artery.","The hypoglossal nerve, lingual artery, and submental artery run through the submandibular region and the floor of the mouth, outside the masticator space."],
    cue: "Masticator space: the investing cervical fascia splits around the ramus and four masticatory muscles to encase CN V3 (via foramen ovale), the inferior alveolar nerve, and the maxillary artery.",
    refs: ["MUS-7","FSP-2","FSP-3","SAL-1","CNV-8","VAS-1","VAS-5"],
    cc: "CC5",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "masticator-space-contents",
    sec: "anat-mastication-tmj",
    checked: R6
  },
  { ...BASE,
    id: "b-anat-0107",
    case: "c-anat-0002",
    phase: "dx",
    stem: "If this infection spreads medially through the parapharyngeal and retropharyngeal spaces and then breaches the alar fascia, how far down can it track within the space it enters?",
    choices: ["The greater cornu of the hyoid bone","The upper thoracic vertebrae, T1 to T6","The coccyx","The diaphragm"],
    answer: 3,
    fixed: false,
    ex: "Spread medially past the medial pterygoid enters the parapharyngeal space and can reach the retropharyngeal region; once exudate crosses the alar fascia into the potential space immediately anterior to the prevertebral fascia, it enters the danger space. Because the danger space forms a continuous plane extending from the cranial base down through the posterior mediastinum to the diaphragm, mandibular molar infections can descend rapidly into the chest and risk descending necrotizing mediastinitis (carrying a 25–40% mortality rate). Termination at fascial fusion between T1 and T6 is the most tempting wrong choice because that barrier closes only the true retropharyngeal space anterior to the alar fascia, leaving the danger space behind it open to the thorax.",
    why: ["The greater cornu of the hyoid bone forms the inferior limit of the inverted-pyramid parapharyngeal space, which lies lateral and anterior to the retropharyngeal and alar-fascia planes.","Fusion of the alar and visceral fasciae between T1 and T6 (commonly near T4) terminates the true retropharyngeal space anterior to the alar fascia, where suprahyoid nodes of Rouvière reside, rather than the danger space behind the alar fascia.","The prevertebral space extending from the skull base to the coccyx lies posterior to the prevertebral fascia, whereas the danger space sits immediately anterior to the prevertebral fascia.","Correct. Breaching the alar fascia enters the danger space (anterior to the prevertebral fascia), which continues through the posterior mediastinum to the diaphragm and risks descending necrotizing mediastinitis."],
    cue: "True retropharyngeal ends at T1–T6 (alar fusion); breaching the alar fascia enters the danger space—running unbroken through the posterior mediastinum to the diaphragm.",
    refs: ["FSP-3","FSP-4","FSP-5","ODI-13"],
    cc: "CC19",
    fk: "FK6",
    cog: 2,
    diff: 3,
    concept: "parapharyngeal-danger-spread",
    sec: "anat-fascial-spaces",
    checked: R7
  },
  { ...BASE,
    id: "b-anat-0108",
    case: "c-anat-0002",
    phase: "plan",
    stem: "Extraoral transcervical drainage is planned below the left inferior mandibular border adjacent to the major salivary gland in this region. Which artery pierces this gland's fascial capsule before crossing the lower mandibular border?",
    choices: ["Facial artery","Lingual artery","Submental artery","Ascending pharyngeal artery"],
    answer: 0,
    fixed: false,
    ex: "The facial artery arises from the external carotid artery, supplies the submandibular gland, and passes directly through the submandibular gland's investing fascial capsule prior to crossing the inferior mandibular border. Identifying this vessel protects against arterial hemorrhage during extraoral transcervical drainage below the lower jaw border. The lingual artery is the most tempting distractor because it arises adjacent to the facial artery in the carotid triangle (and shares a common linguofacial trunk in 7% to 20% of individuals), yet it courses deep to the hyoglossus muscle to supply the ipsilateral hemitongue instead of traversing the submandibular gland capsule.",
    why: ["Correct. The facial artery supplies the submandibular gland and passes directly through the submandibular gland capsule prior to crossing the inferior mandibular border.","Although the lingual artery arises near the facial artery in the carotid triangle, it runs deep to the hyoglossus muscle in Lesser's and Pirogov's triangles (and accompanies the hypoglossal nerve in Béclard's triangle) to supply the ipsilateral hemitongue rather than piercing the submandibular gland capsule.","The submental artery is the largest branch given off by the facial artery and travels anteromedially along the inferior mandibular border superficial to the mylohyoid muscle rather than piercing the submandibular gland capsule before crossing the lower border.","The ascending pharyngeal artery arises from the external carotid artery in the carotid triangle, contributes minor lingual supply, and poses a hemorrhage hazard after uvulopalatopharyngoplasty rather than traversing the submandibular gland capsule."],
    cue: "During extraoral neck drainage below the jaw border, protect the facial artery as it pierces the submandibular gland capsule before crossing the inferior mandibular border.",
    refs: ["VAS-5","SAL-3","VAS-1"],
    cc: "CC33",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "facial-lingual-artery-landmarks",
    sec: "anat-vessels-lymph",
    hy: "Key surgical vascular hazards of the lower jaw and tongue: unilateral lingual artery supply with airway-threatening lingual hematoma, and facial artery traversal through the submandibular gland capsule.",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0109",
    case: "c-anat-0003",
    phase: "dx",
    stem: "Which comparison of pulpal nerve fibers best explains the progression from earlier brief, sharp cold sensitivity to the lingering dull ache now elicited on tooth 3?",
    choices: ["Superficial myelinated A-delta fibers drive the lingering dull inflammatory ache, whereas deeper unmyelinated C fibers trigger the brief sharp cold pain","Superficial myelinated C fibers trigger the brief sharp cold pain, whereas deeper unmyelinated A-delta fibers drive the lingering dull inflammatory ache","Superficial myelinated A-delta fibers trigger the brief sharp cold pain, whereas deeper unmyelinated C fibers drive the lingering dull inflammatory ache","Superficial myelinated C fibers drive the lingering dull inflammatory ache, whereas deeper unmyelinated A-delta fibers trigger the brief sharp cold pain"],
    answer: 2,
    fixed: false,
    ex: "Tooth 3 shows a classic transition from brief sharp cold sensitivity to a biphasic cold response with a 45-second dull lingering ache. Superficial myelinated A-delta fibers at the pulp-dentin junction have low excitation thresholds and rapid conduction, firing promptly from cold-induced outward hydrodynamic fluid shifts to produce brief, sharp pain; in contrast, deeper unmyelinated C fibers in the central pulp conduct slowly at higher thresholds to generate dull, diffuse, lingering pain during deeper pulpal inflammation. Swapping either the myelination and depth of the two populations or their respective pain roles fails because A-delta axons are the superficial, fast, myelinated hydrodynamic fibers while C fibers are deep, slow, and unmyelinated.",
    why: ["Correctly places myelinated A-delta fibers superficially and unmyelinated C fibers deeper, but reverses their clinical pain profiles: A-delta fibers trigger brief sharp hydrodynamic pain, whereas C fibers mediate lingering dull inflammatory aching.","Correctly assigns brief sharp pain to superficial myelinated fibers and dull lingering pain to deep unmyelinated fibers, but swaps the fiber identities: A-delta fibers are superficial and myelinated, whereas C fibers are deeper and unmyelinated.","Correct. Superficial myelinated A-delta fibers at the pulp-dentin junction respond rapidly to outward hydrodynamic cold shifts with brief sharp pain, whereas deeper unmyelinated C fibers in the central pulp mediate slow, dull, lingering inflammatory aching.","Reverses the anatomical depth and myelination of both fiber types—A-delta fibers are superficial and myelinated while C fibers are deeper and unmyelinated—even though it matches brief sharp pain to A-delta fibers and dull lingering pain to C fibers."],
    cue: "A-delta = myelinated, fast, superficial, sharp outward-flow zing; C fibers = unmyelinated, slow, deep, lingering dull inflammatory ache.",
    refs: ["EDP-8","EDP-10"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "pulpal-nerve-fibers",
    sec: "anat-tooth-dev-hist",
    hy: "Explains clinical dental pain and pulp testing: superficial A-delta fibers mediate brief sharp outward-flow hydrodynamic pain, whereas deeper C fibers survive hypoxia longer and cause dull lingering pain.",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0110",
    case: "c-anat-0003",
    phase: "dx",
    stem: "Initially unable to tell which upper right tooth was throbbing at night, the woman now pinpoints tooth 3 immediately on biting and vertical percussion. Which anatomical difference best explains this shift from diffuse pain to precise localization?",
    choices: ["Inflamed pulpal C fibers sprout proprioceptive terminals into apical cementum, whereas the periodontal ligament supplies mainly unmyelinated thermal fibers","Oblique collagen bundles and Sharpey's fibers conduct pressure signals into alveolar bone, whereas dentin tubules block mechanical stress from reaching pulp","Epithelial rests of Malassez in the periodontal space act as specialized pressure sensors, whereas pulpal nociceptors respond mainly to thermal stimulation","Periodontal ligament innervation includes proprioceptive fibers and mechanoreceptors, whereas pulpal nerves transmit nociception without proprioception"],
    answer: 3,
    fixed: false,
    ex: "Pain confined to the pulp is poorly localized because pulpal innervation transmits nociception without proprioceptive fibers. Once inflammation extends beyond the apex into the periapical tissues—evidenced by biting pain, vertical percussion tenderness, and apical PDL space widening on tooth 3—mechanoreceptors and proprioceptive nerve fibers within the periodontal ligament allow immediate tooth-specific localization. Attributing pressure localization to oblique collagen bundles and Sharpey's fibers is a common error because those collagenous structures mechanically resist intrusive occlusal loads rather than conducting sensory impulses.",
    why: ["Misattributes proprioception to pulpal C fibers: the dental pulp lacks proprioceptive fibers, and tooth localization occurs when resident periodontal ligament proprioceptors and mechanoreceptors become inflamed rather than via thermal-only ligament fibers.","Confuses structural connective-tissue fibers with sensory nerves: oblique bundles and Sharpey's fibers anchor cementum to bone to resist vertical intrusive forces rather than conducting neural signals, and open tubules readily transmit hydrodynamic mechanical forces to pulpal A-delta endings.","Misidentifies epithelial rests of Malassez: these cells are epithelial remnants of Hertwig's epithelial root sheath rather than mechanoreceptors, and pulpal nociceptors respond to hydrodynamic, electrical, and inflammatory stimuli in addition to heat and cold.","Correct. The periodontal ligament contains mechanoreceptors and proprioceptive nerve fibers that allow precise localization of periapical inflammation on percussion and biting, whereas dental pulp houses pain fibers without proprioceptors."],
    cue: "Pulp senses pain without position; once inflammation reaches the PDL, proprioceptors and mechanoreceptors pinpoint the tooth on percussion.",
    refs: ["PDL-7","EDP-8","PDL-5","PDL-6","EDP-10"],
    cc: "CC5",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "pdl-fibers-and-mechanoreception",
    sec: "anat-perio-mucosa",
    hy: "Connects periodontal histology to clinical diagnosis and orthodontics: oblique fibers resist intrusive loads, mechanoreceptors localize percussion pain unlike pulp, and pressure-tension signaling remodels alveolar bone.",
    checked: R1x2
  },
  { ...BASE,
    id: "b-anat-0111",
    case: "c-anat-0003",
    phase: "plan",
    stem: "During endodontic access of tooth 3, three primary canal orifices are located in the mesiobuccal, distobuccal, and palatal roots. Based on CBCT anatomical studies of permanent maxillary first molars, which root-canal pattern is most likely to account for an overlooked additional canal?",
    choices: ["A second canal inside the mesiobuccal root, which frequently displays Vertucci Type II or Type IV configurations","A second canal inside the palatal root, which commonly bifurcates beneath the mesiopalatal cusp and Carabelli trait","A second canal inside the distobuccal root, which frequently divides into two independent apical canal systems","A separate fourth distolingual root, which commonly produces a trapezoidal four-orifice floor in maxillary first molars"],
    answer: 0,
    fixed: false,
    ex: "Tooth 3 is a permanent maxillary first molar, which typically has three roots—mesiobuccal, distobuccal, and palatal—with a high likelihood of a fourth canal located in the mesiobuccal root (MB2). Across CBCT systematic reviews, MB2 prevalence varies widely by population and imaging resolution (30% to 87% across studies), with Vertucci Types I, II, and IV predominating in the mesiobuccal root, whereas palatal (~97.8%) and distobuccal (~99.1%) roots overwhelmingly contain a single Type I canal. Searching for a fourth separate distolingual root is a tempting cross-arch confusion because four-rooted maxillary first molars are exceedingly rare (~0.047% worldwide), whereas a distolingual supernumerary root (radix entomolaris) belongs to mandibular first molars.",
    why: ["Correct. In permanent maxillary first molars, the mesiobuccal root frequently harbors a second mesiobuccal (MB2) canal—commonly arranged in Vertucci Type II or Type IV two-canal configurations—while the distobuccal and palatal roots are overwhelmingly single-canal.","Overstates palatal canal branching: although permanent maxillary first molars commonly express a cusp of Carabelli on the mesiopalatal surface, CBCT studies show the palatal root almost always contains a single Vertucci Type I canal (~97.8%).","Mischaracterizes the distobuccal root: CBCT systematic reviews demonstrate that the distobuccal root of permanent maxillary first molars overwhelmingly houses a single Vertucci Type I canal (~99.1%) rather than splitting into two apical canals.","Conflates rare maxillary four-rooted anomalies with mandibular molar variants: four-rooted maxillary first molars with a trapezoidal floor occur in only about 0.047% of teeth globally, and a separate distolingual root (radix entomolaris) is characteristic of mandibular first molars."],
    cue: "Maxillary first molar = 3 roots, often 4 canals: DB (~99%) and palatal (~98%) are single-canal, so search the mesiobuccal root for MB2.",
    refs: ["MRP-4","MRP-5","MRP-7"],
    cc: "CC33",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "molar-root-canal-variants",
    sec: "anat-eruption-morph",
    hy: "Highest-yield endodontic root morphology: MB2 in maxillary first molars, distolingual radix entomolaris in mandibular first molars, and C-shaped canals in mandibular second molars.",
    checked: R1x2
  },
  { ...BASE,
    id: "b-anat-0112",
    case: "c-anat-0003",
    phase: "tx",
    stem: "During excavation of the deep disto-occlusal caries approaching the pulp on tooth 4 without pulpal exposure, which histological feature best explains why deep dentin is markedly more permeable to fluid shifts and bacterial byproducts than superficial dentin near the dentinoenamel junction?",
    choices: ["Reparative tertiary dentin deposited beneath deep caries forms wide, open tubules made by newly recruited odontoblast-like cells","Dentinal tubules increase substantially in lumen diameter from peripheral dentin toward the pulpal wall","Coronal mantle dentin and Tomes' granular layer sit directly against the pulp chamber with porous interglobular channels","Collagen-rich peritubular dentin replaces intertubular dentin near the pulp to create a low-mineral, fluid-permeable zone"],
    answer: 1,
    fixed: false,
    ex: "Tooth 4 has deep disto-occlusal caries in a vital tooth, exposing deep circumpulpal dentin close to the pulp. Because dentinal tubules widen substantially from roughly 0.6–1.5 µm near the dentinoenamel junction to 2.5–3.5 µm along the pulpal surface, deep cavity floors expose a much larger open lumen area for dentinal fluid movement and diffusion of bacterial toxins. Attributing this permeability to reparative tertiary dentin is a tempting misconception because reparative dentin formed by newly differentiated odontoblast-like cells lacks odontoblast processes, making it atubular and less permeable.",
    why: ["Misstates tertiary dentin structure: reparative dentin laid down by newly differentiated odontoblast-like cells derived from pulpal stem cells lacks tubules and lowers permeability, whereas surviving original odontoblasts secrete tubular reactionary dentin.","Correct. Dentinal tubules widen substantially toward the pulp—from 0.6–1.5 µm near the dentinoenamel junction to 2.5–3.5 µm along the pulpal wall—greatly increasing dentinal permeability and sensitivity in deep preparations.","Misplaces peripheral dentin layers: coronal mantle dentin forms first peripherally without tubules, and Tomes' granular layer with interglobular spaces occurs in peripheral root dentin rather than deep coronal dentin lining the pulp chamber.","Inverts dentin matrix composition: peritubular (intratubular) dentin lining the tubules is hypermineralized and lacks collagen, whereas intertubular dentin is less mineralized than peritubular dentin, rich in type I collagen, and forms the bulk of circumpulpal primary dentin."],
    cue: "Tubules widen from periphery to pulp (0.6–1.5 µm near the DEJ vs. 2.5–3.5 µm along the pulpal wall), making deep dentin far more permeable.",
    refs: ["EDP-5","EDP-6"],
    cc: "CC19",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "dentin-tubule-permeability",
    sec: "anat-tooth-dev-hist",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0113",
    case: "c-anat-0004",
    phase: "dx",
    stem: "Which structural change inside the left temporomandibular joint best explains the sudden loss of clicking accompanied by restricted opening and midline deflection to the left?",
    choices: ["Posterior displacement of the articular disc behind the condyle, restricting hinge rotation within the lower joint compartment","Recapture of an anteriorly displaced disc onto the condylar head during opening, limiting mandibular opening without joint sounds","Shortening of the discal collateral ligaments with posterior-band thickening, tethering the disc firmly to the articular eminence","Progression to non-reducing anterior disc displacement, obstructing forward condylar translation in the upper joint compartment"],
    answer: 3,
    fixed: false,
    ex: "A two-year painless click reflects anterior disc displacement with reduction, in which stretched collateral and inferior retrodiscal ligaments alongside posterior-band thinning allow the disc to sit anteriorly at rest and recapture during opening without limiting motion. Sudden cessation of clicking with opening restricted to 24 mm and midline deflection to the left signals progression to non-reducing anterior disc displacement (closed lock), where the trapped disc obstructs forward condylar translation in the upper joint compartment while initial lower-compartment rotation remains intact. Recapture of an anteriorly displaced disc is the most tempting wrong answer, but disc reduction generates clicking and preserves opening rather than silently locking the jaw. Because left upper-compartment translation is blocked while the right condyle translates normally, the chin deflects toward the affected left side.",
    why: ["Incorrect direction and compartment. Elongated discal collateral and inferior retrodiscal attachments combined with a thinned posterior band predispose to anterior rather than posterior disc displacement, and 24 mm of opening preserves initial lower-compartment rotation while upper-compartment translation is blocked.","Confuses reducing with non-reducing displacement. When an anteriorly displaced disc recaptures between the condyle and articular tubercle on opening, it creates opening and closing clicks without restricting range of motion, rather than silent 24 mm closed locking.","Reverses the ligament and disc pathology. Anterior disc displacement arises when posterior-band thinning accompanies laxity of the discal collateral and inferior retrodiscal attachments, and normally the intermediate zone sits between the condyle and temporal bone at rest rather than being tethered to the eminence.","Correct. Loss of a long-standing click paired with abrupt 24 mm opening and ipsilateral deflection indicates progression from reducing to non-reducing anterior disc displacement, mechanically blocking forward condylar translation in the upper joint compartment while lower-compartment rotation still permits partial opening."],
    cue: "Click disappears + sudden lock = reducing disc became non-reducing, blocking upper-compartment translation.",
    refs: ["JNT-6","TMJ-4","TMJ-6"],
    cc: "CC5",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "tmj-disc-displacement",
    sec: "anat-mastication-tmj",
    hy: "Core TMJ pathomechanics: anterior disc displacement with reduction clicks without restricting opening, whereas progression to non-reducing displacement blocks upper-compartment translation and locks the jaw.",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0114",
    case: "c-anat-0004",
    phase: "dx",
    stem: "Which branch of the mandibular nerve (CN V3) primarily conveys sensory innervation from the posterior joint capsule and retrodiscal tissue responsible for the localized tenderness anterior to the left tragus?",
    choices: ["Auriculotemporal nerve","Masseteric nerve","Deep temporal nerve","Inferior alveolar nerve"],
    answer: 0,
    fixed: false,
    ex: "Palpation tenderness directly anterior to the left tragus localizes to the posterior temporomandibular joint capsule and retrodiscal tissue. Among the three mandibular nerve (CN V3) branches supplying the joint, the auriculotemporal nerve provides the primary posterior sensory innervation, while also supplying cutaneous sensation over the temple, anterior auricle, and outer ear canal. The masseteric nerve is the most tempting wrong answer because it also supplies TMJ sensation, but it innervates the anterior aspect of the joint rather than the posterior capsule and retrodiscal region.",
    why: ["Correct. The auriculotemporal nerve (CN V3) supplies primary sensory innervation to the posterior TMJ capsule and retrodiscal tissue as well as adjacent preauricular, temporal, and external auditory canal skin.","Wrong joint region. Although the masseteric nerve (CN V3) contributes sensory fibers to the TMJ, it innervates the anterior portion of the joint rather than the posterior capsule and retrodiscal tissue.","Wrong joint region. The deep temporal nerve (CN V3) supplies sensory fibers to the anteromedial portion of the TMJ rather than the posterior capsule and retrodiscal tissue palpated in front of the tragus.","Wrong CN V3 territory. The inferior alveolar nerve conveys general sensation from the mandibular teeth and associated gingiva rather than the posterior TMJ capsule and retrodiscal region."],
    cue: "TMJ V3 sensory triad: auriculotemporal = posterior capsule/retrodiscal, masseteric = anterior, deep temporal = anteromedial.",
    refs: ["JNT-3","CNV-8"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "tmj-sensory-innervation",
    sec: "anat-mastication-tmj",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0115",
    case: "c-anat-0004",
    phase: "dx",
    stem: "Unlike general somatic sensory cell bodies housed in the trigeminal ganglion, where do the primary sensory neuron cell bodies monitoring jaw and masticatory muscle proprioception uniquely reside?",
    choices: ["Principal sensory trigeminal nucleus","Mesencephalic trigeminal nucleus","Spinal trigeminal nucleus","Trigeminal motor nucleus"],
    answer: 1,
    fixed: false,
    ex: "Whereas general somatic sensory fibers of the trigeminal nerve keep their primary cell bodies in the peripheral trigeminal (Gasserian) ganglion within Meckel's cave, the primary sensory neurons conveying jaw and masticatory muscle proprioception lie uniquely within the brainstem's mesencephalic trigeminal nucleus (MeV). No other central nervous system structure houses primary afferent cell bodies inside the brain, integrating musculoskeletal positional input alongside capsule Ruffini/Pacinian endings and ligament Golgi tendon organs. The principal sensory trigeminal nucleus is the most tempting wrong choice because it also handles mechanical input, but it serves as the synaptic target for innocuous light touch whose primary cell bodies sit in the trigeminal ganglion.",
    why: ["Wrong modality and neuron order. The principal sensory trigeminal nucleus receives synapses for innocuous mechanical light touch, while those afferents retain their primary cell bodies in the trigeminal ganglion.","Correct. The mesencephalic trigeminal nucleus (MeV) is the unique brainstem site housing primary sensory neuron cell bodies inside the central nervous system for craniofacial muscle and jaw proprioception.","Wrong modality and neuron order. The spinal trigeminal nucleus receives pain, thermal, and chemical nociceptive input via A-delta and C fibers whose primary cell bodies reside in the trigeminal ganglion.","Wrong functional class. The trigeminal motor nucleus contains efferent motor neurons whose axons exit through foramen ovale in CN V3 to drive the muscles of mastication rather than primary sensory proprioceptors."],
    cue: "MeV = Mesencephalic = Muscle/jaw proprioception; the ONLY CNS site holding primary sensory cell bodies.",
    refs: ["CNV-1","JNT-3","JNT-4"],
    cc: "CC3",
    fk: "FK1",
    cog: 1,
    diff: 2,
    concept: "trigeminal-proprioception-nuclei",
    sec: "anat-cn-v-vii",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0116",
    case: "c-anat-0005",
    phase: "dx",
    stem: "Which developmental fusion failure during embryonic weeks 4 to 8 most directly explains the repaired unilateral left upper lip defect?",
    choices: ["Failed union of the maxillary prominence with the medial nasal prominence","Failed merging of the paired medial nasal prominences into the intermaxillary segment","Failed elevation and fusion of the maxillary secondary palatal shelves","Failed union of the maxillary prominence with the mandibular prominence"],
    answer: 0,
    fixed: false,
    ex: "The well-healed vertical scar on the left upper lip beside the philtrum with an intact hard and soft palate indicates an isolated unilateral cleft lip. During embryonic weeks 4 to 8, upper lip closure requires union of the maxillary prominence with the medial (and lateral) nasal prominences; failure of that fusion causes a unilateral cleft lip, which occurs most often on the left side in a 6:3:1 left-unilateral to right-unilateral to bilateral ratio. Failed elevation and fusion of the maxillary secondary palatal shelves is a classic distractor, but it takes place later during weeks 5 to 12 to produce an isolated cleft palate behind the incisive foramen, whereas both the hard and soft palate are intact here.",
    why: ["Correct. Unilateral cleft lip develops during embryonic weeks 4 to 8 when the maxillary prominence fails to unite with the nasal prominences (medial and lateral), creating an upper lip cleft lateral to the philtrum even when secondary palatogenesis succeeds.","Merging of the two medial nasal prominences constructs the intermaxillary segment—the central philtrum and primary palate extending back to the incisive foramen—rather than closing the lateral upper lip junction beside the philtrum.","Defective outgrowth, elevation, or fusion of the maxillary secondary palatal shelves occurs during weeks 5 to 12 (closing posteriorly from the incisive foramen) and causes an isolated cleft palate, which is ruled out by the intact hard and soft palate.","The maxillary and mandibular prominences border the lateral aspect of the primitive stomodeum rather than closing the upper lip next to the philtrum, which requires union of the maxillary and medial nasal prominences."],
    cue: "Cleft lip = maxillary + medial nasal union fails (embryonic weeks 4–8, 6:3:1 L:R:bilateral); isolated cleft palate = palatal shelves fail (weeks 5–12, closing posteriorly from incisive foramen).",
    refs: ["EMB-8","EMB-9"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "cleft-lip-vs-palate-embryo",
    sec: "anat-embryo-clefts",
    hy: "Distinct developmental timing and mechanism: cleft lip reflects failed maxillary-medial nasal fusion (weeks 4-8, male-predominant), whereas isolated cleft palate reflects failed palatal shelf elevation or fusion (weeks 5-12, female-predominant).",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0117",
    case: "c-anat-0005",
    phase: "dx",
    stem: "Which anatomical feature of tooth K best explains why deep caries produced an interradicular furcation radiolucency rather than a lesion confined to the root apices?",
    choices: ["Thinner coronal enamel and dentin with relatively superficial pulp horns over the roof","Direct anatomical continuity between the pulp cavity and the developing crown of tooth 20","Calcific narrowing of the apical canals redirecting exudate through the pulp chamber floor","A thin, permeable pulp chamber floor traversed by abundant accessory canals"],
    answer: 3,
    fixed: false,
    ex: "In primary molars, the floor of the pulp chamber is thin and permeable and contains abundant furcal accessory canals—reported in roughly 73% to 80% of primary molars, with diameters near 200 µm—allowing bacterial contamination and pulpal inflammation from deep caries in tooth K to spread directly into interradicular bone. Thinner coronal enamel and dentin with relatively superficial pulp horns is the most tempting distractor because it is a genuine primary-molar trait, yet it explains rapid caries entry into the pulp chamber rather than preferential inflammatory spread through the furcation.",
    why: ["Although primary molars indeed possess shallower pulp horns beneath thinner coronal enamel and dentin, that coronal morphology speeds carious exposure of the pulp rather than explaining drainage into interradicular bone.","The primary pulp cavity is not anatomically continuous with the developing crown of tooth 20; pulpal infection crosses the thin, permeable pulp chamber floor and its accessory canals into the bone overlying the succedaneous tooth germ.","Furcation radiolucencies in primary molars do not arise from calcific obliteration of the apical root canals; instead, bacterial toxins and inflammatory exudate exit readily through the thin, permeable pulp chamber floor and its wide accessory canals.","Correct. Primary molars have thin, permeable pulp chamber floors containing abundant furcal accessory canals (roughly 73% to 80% of primary molars, near 200 µm wide) that let pulpal infection reach interradicular bone directly."],
    cue: "Primary molar furcation radiolucency = thin, permeable pulp chamber floor + abundant furcal accessory canals (~73%–80%, ~200 µm) to interradicular bone.",
    refs: ["MRP-10"],
    cc: "CC3",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "primary-molar-furcation-pulp",
    sec: "anat-eruption-morph",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0118",
    case: "c-anat-0005",
    phase: "plan",
    stem: "Electric pulp testing of intact tooth 19 yields no response, and the mother asks whether the wide, flared root apices indicate root injury requiring treatment. Which explanation best accounts for both findings in an 8-year-old?",
    choices: ["Pulpal necrosis with hypoxic loss of myelinated A-delta fibers and inflammatory external root resorption flaring the apical walls","Adjacent infection from tooth K inducing hypoxic C-fiber degeneration ahead of A-delta fibers while arresting epithelial diaphragm closure","Normal post-eruptive root maturation before Hertwig's epithelial root sheath converges, with immature Raschkow's plexus and A-delta fibers","Developmental absence of stellate reticulum in Hertwig's epithelial root sheath preventing radicular dentin formation and pulpal innervation"],
    answer: 2,
    fixed: false,
    ex: "Permanent teeth generally emerge into the arch when roughly two-thirds of root formation is complete, while Hertwig's epithelial root sheath needs another 2 to 3 years post-eruption to converge apically—producing a normal open, flared ('blunderbuss') apex in an 8-year-old's intact tooth 19. Because Raschkow's subodontoblastic plexus and myelinated A-delta fibers continue maturing until apical root closure completes, electric pulp testing has an elevated threshold and frequently produces false-negative responses in healthy immature permanent teeth. Pulpal necrosis with inflammatory root resorption is the most tempting distractor, yet tooth 19 is intact and caries-free, and normal pre-closure flaring must be distinguished from pathologic resorption to prevent unnecessary endodontic therapy.",
    why: ["Tooth 19 is intact and caries-free, and in an 8-year-old its open, flared ('blunderbuss') apices and negative electric pulp test reflect normal pre-closure root development rather than pulpal necrosis or pathologic resorption.","Beyond tooth 19 being intact within its normal post-eruptive maturation window, unmyelinated C fibers actually tolerate hypoxia longer than high-oxygen-demand A-delta fibers rather than degenerating first.","Correct. Permanent teeth enter the mouth with about two-thirds of their root formed, and Hertwig's epithelial root sheath closes the apex roughly 2 to 3 years later; before closure completes, developing Raschkow's plexus and A-delta fibers raise electrical thresholds and often cause false-negative readings.","Hertwig's epithelial root sheath normally lacks stellate reticulum and stratum intermedium so no enamel develops along the root, yet its inner layer still induces outer dental papilla cells to form radicular odontoblasts and secrete root dentin."],
    cue: "Erupt at ~2/3 root length, HERS closes 2-3 years later; before closure, open 'blunderbuss' apex is normal and immature Raschkow's plexus/A-delta fibers cause false-negative EPT.",
    refs: ["ERP-6","TDV-8","EDP-9"],
    cc: "CC5",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "hers-root-open-apex",
    sec: "anat-tooth-dev-hist",
    checked: R1x2
  },
  { ...BASE,
    id: "b-anat-0119",
    phase: "plan",
    pbox: {"patient":"22-year-old female","cc":"\"My lower right wisdom tooth gum has been swollen and sore for 6 days.\"","hx":["Two prior episodes of mild pericoronitis on the lower right during the past year","Takes a combined oral contraceptive pill; no known drug allergies","Blood pressure 114/72 mmHg; pulse 68 bpm"],"findings":["Tooth 32 is partially erupted and mesioangularly impacted with mild opercular erythema","Panoramic radiograph shows tooth 32 roots well superior to the mandibular canal","Surgical removal of tooth 32 is planned using a buccal mucoperiosteal flap"]},
    stem: "When planning flap reflection and bone removal around tooth 32, which anatomical feature places the lingual nerve at greatest risk of iatrogenic injury in this region?",
    choices: ["Its bony canal runs inside the lingual cortical plate throughout the third molar socket","Its trunk pierces the mylohyoid muscle belly vertically medial to the third molar roots","Its course hugs the lingual cortical plate and can lie at or above the alveolar crest","Its trunk stays tightly bound to the lingual cortex anteriorly beside the first molar root"],
    answer: 2,
    fixed: false,
    ex: "Opposite the mandibular third molar roots, the lingual nerve travels on the periosteum beneath the gingival mucoperiosteum, directly abutting the lingual cortical plate in 20% to 62% of cases and sitting at or above the alveolar crest in 4.6% to 21.0%. Because the chorda tympani has already joined the trunk deep to the lateral pterygoid, injuring the nerve here impairs both V3 general sensation and CN VII anterior-tongue taste. The most tempting distractor places tight cortical adherence anteriorly at the first molar, but the nerve actually diverges medially away from the mandible toward the tongue starting at the third molar.",
    why: ["The lingual nerve is not enclosed in an intraosseous canal; it travels in soft tissue on the medial mandibular periosteum beneath the gingival mucoperiosteum.","Rather than piercing the mylohyoid vertically, the lingual nerve courses anteriorly along the superior surface of the mylohyoid muscle in the floor of the mouth.","Correct. Opposite the mandibular third molar roots, the lingual nerve frequently contacts the lingual cortical plate (20%–62%) and can sit at or above the alveolar crest (4.6%–21.0%), making lingual flap reflection or lingual split approaches hazardous.","Moving forward from the third molar toward the first and second molars, the lingual nerve curves medially away from the lingual plate toward the tongue rather than staying tightly bound to the cortex."],
    cue: "At tooth 32, the lingual nerve rides the lingual plate and may sit crest-high—protect it from lingual flaps and splits.",
    refs: ["CNV-10","CNV-11"],
    cc: "CC19",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "lingual-nerve-floor-course",
    sec: "anat-cn-v-vii",
    hy: "Highest-risk surgical nerve in dentistry: hugs the mandibular third-molar lingual plate and crest, then loops lateral, inferior, and medial around Wharton's duct in the oral floor.",
    checked: R1x2
  },
  { ...BASE,
    id: "b-anat-0120",
    phase: "dx",
    pbox: {"patient":"54-year-old male","cc":"\"My left cheek, upper lip, and roof of my mouth have felt numb for 3 weeks.\"","hx":["Hypertension controlled with lisinopril; no facial trauma or recent dental injections","Intermittent left nasal stuffiness without fever or facial swelling","Blood pressure 128/78 mmHg; pulse 74 bpm"],"findings":["Reduced light touch across the left lower eyelid, lateral nose, upper lip, maxillary gingiva, and hard palate","Intact left corneal blink reflex, forehead sensation, lower-lip sensation, and masticatory muscle strength","Contrast-enhanced skull-base MRI is ordered to localize the lesion"]},
    stem: "Through which skull-base opening does the affected trigeminal division exit the middle cranial fossa?",
    choices: ["Superior orbital fissure","Foramen ovale","Stylomastoid foramen","Foramen rotundum"],
    answer: 3,
    fixed: false,
    ex: "Sensory loss confined to the lower eyelid, lateral nose, upper lip, maxillary gingiva, and hard palate—with preserved forehead sensation, corneal reflex, and jaw-closing strength—localizes cleanly to the purely sensory maxillary division (V2). After traversing the lateral wall of the cavernous sinus, V2 exits the middle cranial fossa through foramen rotundum into the pterygopalatine fossa. Foramen ovale is a common distractor, but it transmits the mixed mandibular division (V3), whose disruption would affect lower-lip sensation and chewing muscles.",
    why: ["The superior orbital fissure transmits the ophthalmic division (V1), which supplies the cornea, forehead, and upper eyelid—all intact in the exam.","Foramen ovale transmits the mixed mandibular division (V3), which supplies lower teeth, lower lip, chin, and muscles of mastication rather than the palate and midface.","The stylomastoid foramen transmits the facial nerve (CN VII) motor trunk exiting the temporal bone, not a trigeminal sensory division.","Correct. The purely sensory maxillary division (V2) supplies the midface skin, upper teeth, gingiva, and palate, exiting the middle cranial fossa via foramen rotundum into the pterygopalatine fossa."],
    cue: "SRO mnemonic for CN V exits: V1 Superior orbital fissure, V2 foramen Rotundum, V3 foramen Ovale.",
    refs: ["CNV-2","CNV-3","CNV-4","FAC-1"],
    cc: "CC3",
    fk: "FK1",
    cog: 1,
    diff: 1,
    concept: "trigeminal-divisions-foramina",
    sec: "anat-cn-v-vii",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0121",
    phase: "dx",
    fmt: "except",
    pbox: {"patient":"47-year-old male","cc":"\"I have had weak chewing on my right side and fullness in my right ear for 4 weeks.\"","hx":["No history of tooth extraction, ear infection, or facial laceration","Takes atorvastatin daily for hyperlipidemia; no known drug allergies","Blood pressure 124/80 mmHg; pulse 70 bpm"],"findings":["Decreased bite force on the right with palpably weak right masseter and temporalis contraction","Diminished light touch over the right lower lip, chin, and anterior two-thirds of the tongue","MRI demonstrates a skull-base mass compressing the right mandibular nerve (CN V3) at foramen ovale"]},
    stem: "Each of the following muscles would be directly denervated by a complete lesion of the right mandibular nerve EXCEPT one. Which is the EXCEPTION?",
    choices: ["Buccinator","Mylohyoid","Medial pterygoid","Tensor veli palatini"],
    answer: 0,
    fixed: false,
    ex: "The mandibular nerve (V3) is the sole motor trigeminal division, supplying all first branchial arch muscles: the four muscles of mastication plus mylohyoid, anterior belly of digastric, tensor veli palatini, and tensor tympani. Although the V3 buccal nerve supplies sensation to the cheek mucosa and overlying skin, motor innervation to the buccinator muscle comes from the buccal branch of the facial nerve (CN VII), so it is spared by a V3 lesion. Tensor veli palatini is a tempting trap because most palatal muscles are vagal, yet it is the classic palatal muscle powered by V3 and explains the ear fullness from Eustachian tube dysfunction.",
    why: ["Correct. The buccinator is a muscle of facial expression powered by the motor buccal branch of CN VII; the V3 buccal nerve provides only sensory fibers to the cheek mucosa and skin.","The mylohyoid is a first branchial arch muscle innervated by the mylohyoid nerve, the sole motor branch of V3's posterior division.","The medial pterygoid is a jaw-closing muscle of mastication innervated directly by the nerve to medial pterygoid arising from the main V3 trunk.","Tensor veli palatini is a first branchial arch muscle innervated by CN V3; its paralysis produces Eustachian tube dysfunction and ear fullness."],
    cue: "V3 buccal nerve = sensory cheek; CN VII buccal branch = motor buccinator.",
    refs: ["CNV-6","CNV-7","CNV-8","FAC-3"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "v3-motor-and-branching",
    sec: "anat-cn-v-vii",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0122",
    phase: "plan",
    pbox: {"patient":"34-year-old female","cc":"\"My lower right back molar has throbbed with hot coffee for 3 days.\"","hx":["Healthy with no systemic conditions; takes a daily multivitamin","No known drug allergies; nonsmoker","Blood pressure 116/74 mmHg; pulse 72 bpm"],"findings":["Tooth 30 has deep distal caries with lingering thermal pain; endodontic access is planned","Ten minutes after a right inferior alveolar nerve block and buccal infiltration, the right lower lip and chin are profoundly numb","Sharp pulpal sensitivity persists specifically in the mesial root of tooth 30 during access preparation"]},
    stem: "When planning supplemental anesthesia for tooth 30, which nerve is the most likely anatomical source of accessory sensory innervation to its mesial root?",
    choices: ["Auriculotemporal nerve","Mylohyoid nerve","Chorda tympani nerve","Mental nerve"],
    answer: 1,
    fixed: false,
    ex: "Profound numbness of the right lower lip and chin confirms anesthesia of the main inferior alveolar nerve trunk, yet persistent sensitivity in the mesial root of tooth 30 points to accessory innervation bypassing deposition at the mandibular foramen. The mylohyoid nerve separates from the inferior alveolar nerve just proximal to the mandibular foramen and can carry extra sensory fibers to a mandibular first molar's mesial root. The mental nerve is a tempting distractor because it also branches from the inferior alveolar nerve, but it is a distal terminal branch for the lip and chin and is already anesthetized here.",
    why: ["The auriculotemporal nerve (V3 posterior division) supplies the temporal skin, anterior auricle, external ear canal, TMJ, and parotid parasympathetics rather than mandibular molar pulps.","Correct. The mylohyoid nerve branches off the inferior alveolar nerve proximal to the mandibular foramen and may carry accessory sensory fibers to a mandibular first molar's mesial root.","The chorda tympani (CN VII) conveys anterior-tongue taste and parasympathetic secretomotor fibers to the submandibular ganglion, not dental pulpal sensation.","The mental nerve is a distal terminal branch of the inferior alveolar nerve exiting the mental foramen to innervate chin and lower-lip soft tissues, which are already profoundly numb."],
    cue: "Mylohyoid branches BEFORE the mandibular foramen—prime suspect when tooth 30's mesial root hurts despite a numb lip.",
    refs: ["CNV-8","CNV-9","CNV-11","LA-67","LA-68"],
    cc: "CC33",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "maxillary-ian-block-anatomy",
    sec: "anat-cn-v-vii",
    checked: R1x2
  },
  { ...BASE,
    id: "b-anat-0123",
    phase: "dx",
    pbox: {"patient":"66-year-old male","cc":"\"My wife noticed the right corner of my mouth drooping and I dropped my mug 2 hours ago.\"","hx":["Hypertension and atrial fibrillation managed with metoprolol and apixaban","Scheduled for routine crown cementation on tooth 19; denies ear pain, vesicles, or recent dental injections"],"findings":["Blood pressure 158/92 mmHg; pulse 84 bpm, irregular","Right nasolabial fold is flattened and right oral commissure droops when smiling; forehead wrinkling and eyelid closure are full and symmetric bilaterally, with normal tearing and taste","Mild weakness is noted in right-hand grip compared with the left"]},
    stem: "Which lesion site best explains his acute neurologic presentation?",
    choices: ["Right central upper motor neuron lesion between the cortex and pontine facial nucleus","Right peripheral facial nerve lesion immediately distal to the stylomastoid foramen","Left central upper motor neuron lesion between the cortex and pontine facial nucleus","Left peripheral facial nerve lesion immediately distal to the stylomastoid foramen"],
    answer: 2,
    fixed: false,
    ex: "Preserved forehead wrinkling and eyelid closure alongside lower-face weakness distinguishes a central (upper motor neuron) palsy from a peripheral CN VII lesion, because upper-face motor neurons receive bilateral cortical innervation. Because corticobulbar fibers to the lower face and limb corticospinal fibers cross the midline, right lower-face droop paired with right-hand weakness localizes to a left central upper motor neuron lesion above the pontine facial nucleus, necessitating immediate suspension of dental treatment and emergency medical services activation for suspected stroke rather than management as Bell palsy. A right peripheral CN VII lesion distal to the stylomastoid foramen is the most tempting distractor because it spares tearing and taste, yet it is still a lower motor neuron lesion that weakens the right forehead and cannot cause hand weakness.",
    why: ["A right central upper motor neuron lesion above the pontine facial nucleus weakens the contralateral (left) lower face and left limbs rather than the right side.","A right peripheral facial nerve lesion distal to the stylomastoid foramen spares tearing and taste, but it still produces ipsilateral paralysis of both the forehead and lower face and does not impair hand grip.","Correct. Bilateral cortical input spares the forehead in central lesions, so a left upper motor neuron lesion above the pontine facial nucleus produces contralateral (right) lower-face droop along with right-sided limb weakness.","A left peripheral facial nerve lesion distal to the stylomastoid foramen is a lower motor neuron lesion causing left-sided upper- and lower-face paralysis without affecting right-hand strength."],
    cue: "Forehead spared + same-side hand weakness = contralateral central upper motor neuron lesion (activate EMS immediately).",
    refs: ["FAC-1","FAC-2","FAC-3","FAC-5","FAC-6"],
    cc: "CC3",
    fk: "FK6",
    cog: 3,
    diff: 3,
    concept: "umn-vs-lmn-facial-palsy",
    sec: "anat-cn-v-vii",
    checked: R3
  },
  { ...BASE,
    id: "b-anat-0124",
    phase: "dx",
    pbox: {"patient":"63-year-old female","cc":"\"I get sudden electric jolts in my right cheek and upper lip whenever I brush my teeth, for 5 months.\"","hx":["Episodes last a few seconds and are also provoked by washing her face or a cool breeze","Completely pain-free between attacks; prior restoration on tooth 4 provided no relief","Mild knee osteoarthritis managed with occasional acetaminophen"],"findings":["Blood pressure 122/76 mmHg; pulse 72 bpm","Maxillary right teeth respond normally to cold and percussion with no periapical pathology on radiographs","Light-touch and pinprick sensation are intact across V1, V2, and V3 bilaterally; corneal blink reflex is brisk and symmetric"]},
    stem: "Which diagnosis and underlying anatomical mechanism are most likely?",
    choices: ["Painful trigeminal neuropathy from peripheral maxillary nerve axonal injury","Trigeminal neuralgia from arterial compression at the nerve root entry zone","Glossopharyngeal neuralgia from styloid or vascular irritation near the tonsil","Malignant numb chin neuropathy from neoplastic invasion of the mental nerve"],
    answer: 1,
    fixed: false,
    ex: "Brief, recurring, unilateral electric-shock pain in a V2 distribution provoked by innocuous stimuli (toothbrushing, washing, cool breeze) after age 50—with normal sensation and pain-free intervals—is classic for trigeminal neuralgia. Classical trigeminal neuralgia most frequently stems from arterial neurovascular compression, particularly by the superior cerebellar artery, at the vulnerable central-to-peripheral myelin transition zone in the prepontine root entry region; brain MRI is indicated to confirm neurovascular compression and exclude secondary causes such as multiple sclerosis. Painful trigeminal neuropathy is the closest distractor, yet it causes persistent burning or squeezing pain paired with ongoing sensory deficits between flares.",
    why: ["Painful trigeminal neuropathy presents with persistent or near-continuous burning or squeezing pain accompanied by sensory abnormalities between exacerbations, whereas facial sensation here is intact with pain-free intervals.","Correct. Trigeminal neuralgia causes abrupt, touch-triggered electric-shock pain along a CN V division without interictal sensory loss, most commonly reflecting arterial compression at the cisternal root entry transition zone.","Glossopharyngeal neuralgia produces severe paroxysmal pain in the ear, tonsil, deep neck, or tongue base triggered by swallowing or speaking rather than midface V2 shock pain.","Malignant numb chin neuropathy manifests with persistent sensory loss across the V3 mental nerve territory—a red flag for local jaw or metastatic malignancy—rather than touch-triggered V2 shock pain with intact sensation."],
    cue: "TN = brief light-touch electric shocks with normal sensation (arterial compression at root entry); PTN = continuous burning + sensory loss.",
    refs: ["CNV-13","CNV-14","CNV-15","CNX-5"],
    cc: "CC3",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "trigeminal-anastomoses-tn-reflex",
    sec: "anat-cn-v-vii",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0125",
    phase: "dx",
    pbox: {"patient":"51-year-old female","cc":"\"The front left side of my tongue feels numb to hot and cold food for 3 weeks, even though I can still taste fine.\"","hx":["Underwent percutaneous radiofrequency lesioning near the left foramen ovale 3 weeks ago for trigeminal neuralgia","No history of middle-ear surgery or lower third molar removal; takes no daily medications"],"findings":["Blood pressure 118/74 mmHg; pulse 70 bpm","Light touch, pinprick, and thermal sensation are absent on the anterior two-thirds of the left tongue","Accurately identifies sweet, salty, sour, bitter, and umami tastants on the anterior left tongue","Protruded tongue is midline with intact posterior-third tongue sensation and symmetric gag reflex"]},
    stem: "Which anatomical innervation pairing best explains why general sensation is lost while taste remains intact on the anterior two-thirds of the left tongue?",
    choices: ["CN V3 carries general sensation and filiform input; CN VII carries fungiform taste","CN V3 carries general sensation and filiform input; CN IX carries fungiform taste","CN V3 carries general sensation and fungiform input; CN VII carries filiform taste","CN V3 carries general sensation and fungiform input; CN IX carries filiform taste"],
    answer: 0,
    fixed: false,
    ex: "On the anterior two-thirds of the tongue, CN V3 (via the lingual nerve) mediates general sensation—including touch, temperature, and pain from mechanical filiform papillae, which lack taste buds—whereas CN VII (via the chorda tympani) carries all five basic taste qualities from fungiform papillae. Because the chorda tympani merges with the lingual nerve distal to foramen ovale deep to the lateral pterygoid, a proximal V3 lesion near foramen ovale eliminates anterior-tongue touch while sparing CN VII taste. Assigning anterior fungiform taste to CN IX (which instead innervates the posterior third and circumvallate/foliate papillae) or attributing taste buds to filiform papillae are the classic traps.",
    why: ["Correct. On the anterior two-thirds of the tongue, CN V3 carries general sensation and mechanical filiform input, whereas CN VII (chorda tympani) joins distally to transmit taste from fungiform papillae.","CN IX carries both general sensation and taste for the posterior third of the tongue (including circumvallate and foliate papillae), whereas anterior two-thirds fungiform taste is supplied by CN VII.","Filiform papillae contain no taste buds and transmit mechanical, thermal, and nociceptive input via CN V3 rather than taste; fungiform papillae house the anterior two-thirds taste buds innervated by CN VII.","Filiform papillae lack taste buds and cannot transmit taste, and CN IX innervates the posterior third of the tongue rather than anterior two-thirds gustation."],
    cue: "Anterior 2/3 tongue: V3 = touch & bud-free filiform papillae; CN VII = fungiform taste (all 5 qualities).",
    refs: ["CNV-11","CNX-9","CNX-10","CNX-11"],
    cc: "CC5",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "tongue-sensory-taste-map",
    sec: "anat-cn-ix-xii-taste",
    hy: "Classic INBDE innervation grid: anterior two-thirds V3 touch vs CN VII taste, posterior third and circumvallate papillae both CN IX, epiglottis CN X, and filiform papillae lack taste buds.",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0126",
    phase: "dx",
    fmt: "except",
    pbox: {"patient":"59-year-old male","cc":"\"My voice has been hoarse and liquids sometimes come out of my nose when I swallow for 2 weeks.\"","hx":["Underwent surgical resection of a left carotid-space schwannoma 2 weeks ago","Type 2 diabetes managed with metformin; no known drug allergies"],"findings":["Blood pressure 132/82 mmHg; pulse 76 bpm","During phonation, the left soft palate fails to rise and the uvula deviates to the right","Touching the left posterior pharyngeal wall elicits intact tactile awareness with brisk right-sided palatal elevation but minimal left-sided palatal contraction","Protruded tongue stays midline and shoulder shrug strength is symmetric"]},
    stem: "Each of the following palatal or pharyngeal muscles is motor-innervated by the injured cranial nerve EXCEPT one. Which is the EXCEPTION?",
    choices: ["Musculus uvulae","Palatoglossus","Palatopharyngeus","Stylopharyngeus"],
    answer: 3,
    fixed: false,
    ex: "Hoarseness, nasal reflux, left palatal droop with rightward uvula deviation (away from the weak side), and impaired left efferent gag contraction despite intact left pharyngeal sensation (intact CN IX afferent with brisk consensual right elevation) localize the injury to the left vagus nerve (CN X), while midline tongue protrusion and symmetric shrug exclude CN XII and CN XI. Vagal motor fibers power all striated muscles of the soft palate, pharynx, and larynx except stylopharyngeus (CN IX) and tensor veli palatini (CN V3). Palatoglossus is a tempting distractor because students group it with CN XII tongue muscles, yet it is innervated by CN X.",
    why: ["Musculus uvulae is innervated by pharyngeal motor branches of the injured vagus nerve (CN X).","Palatoglossus is innervated by pharyngeal motor branches of CN X, making it the lone tongue muscle not powered by CN XII.","Palatopharyngeus is motor-innervated by pharyngeal branches of the vagus nerve (CN X).","Correct. The clinical deficits localize to the left vagus nerve (CN X), which spares stylopharyngeus because stylopharyngeus is motor-innervated by the glossopharyngeal nerve (CN IX)."],
    cue: "Vagus powers palate & pharynx EXCEPT stylopharyngeus (CN IX) and tensor veli palatini (V3); uvula pulls AWAY from a CN X lesion.",
    refs: ["CNX-1","CNX-3","CNX-4"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "vagus-motor-and-gag",
    sec: "anat-cn-ix-xii-taste",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0127",
    phase: "dx",
    pbox: {"patient":"68-year-old male","cc":"\"My speech has been slurred and food gets stuck in my mouth when I chew for 2 weeks.\"","hx":["Underwent unilateral carotid endarterectomy 2 weeks ago for high-grade internal carotid stenosis","Takes aspirin, clopidogrel, and rosuvastatin daily; no drug allergies"],"findings":["Blood pressure 134/80 mmHg; pulse 66 bpm","Protruded tongue deviates consistently to the left with impaired oral bolus control","Soft palate elevates symmetrically in the midline and the uvula stays centered during phonation","Light touch and taste are intact across both the anterior and posterior tongue"]},
    stem: "An infranuclear lower motor neuron injury to which hypoglossal nerve, weakening which extrinsic tongue muscle, best explains this tongue deviation?",
    choices: ["Right hypoglossal nerve; genioglossus","Left hypoglossal nerve; hyoglossus","Left hypoglossal nerve; genioglossus","Right hypoglossal nerve; hyoglossus"],
    answer: 2,
    fixed: false,
    ex: "Dysarthria, impaired oral bolus control, and protruded tongue deviation to the left following carotid endarterectomy indicate an infranuclear lower motor neuron injury to the left hypoglossal nerve (CN XII), which chronically leads to ipsilateral lingual atrophy and fasciculations. Because the genioglossus protrudes the tongue forward from its base, weakness of the left genioglossus allows the unopposed right genioglossus to push the tongue tip toward the injured left side. Choosing the right hypoglossal nerve is the main trap from confusing CN XII deviation (toward the lesion) with CN X uvula deviation (away from the lesion).",
    why: ["A unilateral infranuclear hypoglossal lesion causes the protruded tongue to deviate toward the injured side (left, not right) because the intact contralateral genioglossus pushes the tongue across the midline.","Although the left hypoglossal nerve is injured, the hyoglossus retracts and depresses the side of the tongue rather than protruding it forward.","Correct. An infranuclear lower motor neuron injury to the left hypoglossal nerve weakens the left genioglossus (primary protruder), letting the intact right genioglossus push the protruded tongue toward the lesioned left side.","Injury to the right hypoglossal nerve would deviate the protruded tongue to the right rather than the left, and the hyoglossus retracts and depresses the tongue rather than protruding it."],
    cue: "CN XII LMN 'licks the lesion'—weak ipsilateral genioglossus lets the intact side push the tongue toward the damaged side.",
    refs: ["CNX-4","CNX-7","CNX-8"],
    cc: "CC3",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "hypoglossal-lmn-lesion",
    sec: "anat-cn-ix-xii-taste",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0128",
    phase: "dx",
    pbox: {"patient":"61-year-old female","cc":"\"I have had hoarseness, trouble swallowing, and a droopy right eyelid for 6 weeks.\"","hx":["Progressive difficulty raising her right shoulder and turning her head","Unintentional 5 kg weight loss over 3 months; 30-pack-year smoking history; no prior neck surgery"],"findings":["Blood pressure 126/78 mmHg; pulse 74 bpm","Right pupil is smaller than the left with mild right ptosis and reduced sweating on the right face","Diminished taste and sensation on the right posterior tongue, absent right gag reflex, and uvula deviation to the left","Protruded tongue deviates to the right with right sternocleidomastoid and upper trapezius weakness"]},
    stem: "Based on these clinical findings, which syndrome and skull-base location are most likely?",
    choices: ["Vernet syndrome from a skull-base lesion inside the jugular foramen","Villaret syndrome from a skull-base lesion in the retroparotid space","Collet-Sicard syndrome from a jugular foramen and hypoglossal canal lesion","Eagle syndrome from irritation by an elongated styloid process at the skull base"],
    answer: 1,
    fixed: false,
    ex: "Examination demonstrates simultaneous right-sided deficits of CN IX (diminished posterior-tongue taste and sensation, absent gag), CN X (hoarseness, dysphagia, uvula pulled left away from the weak side), CN XI (right sternocleidomastoid and upper trapezius weakness), CN XII (protruded tongue deviating right), and the cervical sympathetic plexus (Horner's triad of ptosis, miosis, and anhidrosis). This five-structure cluster defines Villaret syndrome arising from compression in the retroparotid space at the skull base. Vernet syndrome (CN IX–XI at the jugular foramen) and Collet-Sicard syndrome (CN IX–XII) are the closest distractors, but neither accounts for the ipsilateral Horner's triad.",
    why: ["Vernet syndrome affects CN IX, X, and XI inside the jugular foramen, so it cannot account for right tongue deviation (CN XII) or the ipsilateral Horner's triad.","Correct. Villaret syndrome stems from retroparotid space compression involving CN IX, X, XI, and XII together with the cervical sympathetic plexus, producing lower cranial nerve palsies plus ipsilateral Horner's syndrome.","Collet-Sicard syndrome impairs CN IX, X, XI, and XII at the jugular foramen and hypoglossal canal, but it spares the cervical sympathetic plexus and does not cause ptosis, miosis, and anhidrosis.","Eagle syndrome causes paroxysmal glossopharyngeal neuralgia (ear, tonsil, or tongue-base pain triggered by swallowing) from an elongated styloid process rather than combined lower cranial nerve palsies with Horner's syndrome."],
    cue: "Vernet = IX–XI (jugular foramen); Collet-Sicard = IX–XII (no Horner's); Villaret = IX–XII + Horner's (retroparotid space).",
    refs: ["CNX-1","CNX-4","CNX-5","CNX-6","CNX-8"],
    cc: "CC3",
    fk: "FK6",
    cog: 3,
    diff: 3,
    concept: "jugular-foramen-syndromes",
    sec: "anat-cn-ix-xii-taste",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0129",
    phase: "dx",
    pbox: {"patient":"28-year-old woman","cc":"\"My right jaw clicks whenever I open wide to eat, and it has been happening for 5 months.\"","hx":["Seasonal allergic rhinitis managed with cetirizine as needed","No history of facial trauma, jaw locking, or masticatory pain","Routine dental recall 3 months ago showed healthy periodontium and no caries"],"findings":["Reproducible right TMJ click during jaw opening and a softer click near closing","Maximum unassisted interincisal opening is 46 mm without midline deflection","Bilateral masseter and temporalis palpation is non-tender"]},
    stem: "Which anatomical change most directly underlies the clinical findings in the right temporomandibular joint?",
    choices: ["Collateral ligament elongation and posterior-band thinning permitting anterior disc displacement with reduction","Complete obstruction of upper-compartment forward translation by a permanently anteriorly displaced articular disc","Hypertrophy of the posterior articular band wedging the biconcave fibrocartilage disc posteriorly during jaw closure","Fibrous fusion across the lower synovial compartment restricting initial rotational condylar hinge movement"],
    answer: 0,
    fixed: false,
    ex: "Reproducible opening and closing clicks with preserved 46 mm range of motion characterize anterior disc displacement with reduction (DDWR). Elongation of the discal collateral ligaments and inferior retrodiscal lamina together with thinning of the disc's posterior band allows the biconcave fibrocartilaginous disc to displace anteriorly at closure and reduce (recapture) its intermediate zone between the condyle and articular tubercle on opening. Complete obstruction of upper-compartment translation is the closest distractor, yet that describes non-reducing displacement (closed lock), which eliminates clicking and restricts jaw opening.",
    why: ["Correct. Elongation of the discal collateral ligaments and inferior retrodiscal lamina alongside posterior-band thinning allows anterior disc displacement at closure with recapture onto the condyle during opening, generating reciprocal clicks without limiting opening.","A permanently anteriorly displaced non-reducing disc obstructs forward translation in the upper joint compartment and causes loss of clicking with closed locking and limited opening, contradicting the 46 mm opening and reproducible clicks.","Thinning—not hypertrophy—of the posterior articular band permits the biconcave disc to displace anteriorly rather than posteriorly.","Fibrous fusion across the lower synovial compartment would impair initial rotational hinge motion and severely restrict opening rather than preserving full opening with reciprocal clicking."],
    cue: "DDWR = stretched collateral/retrodiscal ties + thinned posterior band -> anterior displacement that reduces on opening (clicks, full ROM); DDWoR = click gone + locked upper translation.",
    refs: ["JNT-6","TMJ-2","TMJ-4","TMJ-6"],
    cc: "CC5",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "tmj-disc-displacement",
    sec: "anat-mastication-tmj",
    hy: "Core TMJ pathomechanics: anterior disc displacement with reduction clicks without restricting opening, whereas progression to non-reducing displacement blocks upper-compartment translation and locks the jaw.",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0130",
    phase: "dx",
    fmt: "except",
    pbox: {"patient":"31-year-old man","cc":"\"My lower jaw feels crooked and my back teeth have not met right since I was hit yesterday.\"","hx":["Struck on the left mandibular body during a recreational basketball game 18 hours ago","No loss of consciousness, cervical tenderness, or anticoagulant use","Tetanus booster updated 2 years ago"],"findings":["CBCT demonstrates a left mandibular angle fracture with superior displacement of the proximal segment","Facial motor branches are symmetric bilaterally and left lower-lip sensation is intact","Mild ecchymosis overlies the left retromolar mucosa without active bleeding"]},
    stem: "Each of the following muscles of mastication contributes to upward elevation of the proximal mandibular segment EXCEPT one. Which is the EXCEPTION?",
    choices: ["Masseter muscle","Lateral pterygoid muscle","Medial pterygoid muscle","Temporalis muscle"],
    answer: 1,
    fixed: false,
    ex: "In an unfavorable mandibular angle fracture, the proximal segment is displaced superiorly by the vertical pull of the jaw-closing elevators—masseter, temporalis, and medial pterygoid—all innervated by CN V3. Unique among the four principal muscles of mastication, the lateral pterygoid depresses the mandible to achieve full opening (and drives protrusion and contralateral excursion) rather than elevating the jaw. Medial pterygoid is the most tempting distractor because both pterygoids protrude and shift the jaw contralaterally, yet medial pterygoid elevates the mandible and pulls the proximal segment both upward and medially.",
    why: ["The masseter powerfully closes and elevates the mandible, pulling the proximal angle fracture segment superiorly.","Correct. Among the four primary muscles of mastication, only the lateral pterygoid (inserting at the condylar pterygoid fovea and variably the capsule/disc) depresses and opens the mandible rather than elevating it.","Although it shares protrusive and contralateral excursive actions with the lateral pterygoid, the medial pterygoid is a mandibular elevator that pulls the proximal fracture segment upward and medially.","The temporalis elevates, retrudes, and ipsilaterally deviates the mandible, contributing to upward pull on the proximal segment."],
    cue: "3 elevators close and lift an angle fracture (masseter, temporalis, medial pterygoid); only Lateral pterygoid Lowers (depresses) the jaw.",
    refs: ["MUS-1","MUS-2","MUS-3","MUS-4","TMJ-5","MFX-7"],
    cc: "CC5",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "mastication-muscle-actions",
    sec: "anat-mastication-tmj",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0131",
    phase: "dx",
    pbox: {"patient":"44-year-old man","cc":"\"My jaw has felt loose whenever I yawn wide or jut my chin forward for about 1 year.\"","hx":["Gastroesophageal reflux controlled with daily omeprazole","No history of TMJ clicking, closed locking, or nocturnal bruxism","Scheduled for posterior crown preparations requiring sustained mouth opening"],"findings":["Maximum unassisted opening reaches 55 mm with smooth condylar travel toward the articular eminence","Left lateral excursion demonstrates symmetric right nonworking-side mediotrusion without pain","TMJ auscultation reveals no crepitus or reciprocal clicking bilaterally"]},
    stem: "During wide mouth opening and forward mandibular movement, which pairing correctly identifies the joint compartment responsible for anterior condylar translation and the accessory ligament that restrains excessive protrusion?",
    choices: ["Superior synovial compartment; sphenomandibular ligament","Inferior synovial compartment; stylomandibular ligament","Superior synovial compartment; stylomandibular ligament","Inferior synovial compartment; sphenomandibular ligament"],
    answer: 2,
    fixed: false,
    ex: "A biconcave fibrocartilaginous disc partitions the single TMJ capsule into an inferior compartment (condyle-to-disc), where initial opening rotation occurs, and a superior compartment (disc-to-glenoid fossa), where anterior translation occurs as the jaw opens farther. Among the accessory TMJ ligaments, the stylomandibular ligament checks excessive mandibular protrusion, whereas the sphenomandibular ligament checks excessive condylar translation. Pairing the superior compartment with the sphenomandibular ligament is the most tempting distractor because both involve forward movement, but specifically limiting excessive protrusion is the role of the stylomandibular ligament.",
    why: ["Although anterior translation occurs in the superior compartment, the sphenomandibular ligament protects against excessive condylar translation rather than specifically limiting excessive mandibular protrusion.","While the stylomandibular ligament limits excessive protrusion, the inferior synovial compartment performs initial condylar rotation rather than anterior translation.","Correct. Anterior translation takes place in the superior compartment between the glenoid fossa and articular disc, and the accessory stylomandibular ligament checks excessive mandibular protrusion.","Both halves are reversed: the inferior compartment mediates initial hinge rotation, and the sphenomandibular ligament checks excessive translation rather than excessive protrusion."],
    cue: "Lower = rotate, Upper = translate; Spheno checks excessive translation, Stylo stops excessive protrusion.",
    refs: ["TMJ-2","TMJ-3","TMJ-4","JNT-5"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "tmj-compartments-and-ligaments",
    sec: "anat-mastication-tmj",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0132",
    phase: "plan",
    pbox: {"patient":"67-year-old man","cc":"\"I bit deeply into my tongue during a fall, and my tongue has been swelling rapidly for 2 hours.\"","hx":["Atrial fibrillation managed with daily warfarin","Hypertension controlled with amlodipine; no drug allergies"],"findings":["Blood pressure 148/88 mmHg; pulse 92 bpm, irregular; emergency INR is 3.4","Tense, enlarging right hemitongue hematoma elevating the floor of the mouth","Muffled voice, pooling of oral secretions, and active arterial bleeding from a deep right posterior lateral tongue laceration"]},
    stem: "Because the tense, enlarging anticoagulated lingual hematoma, muffled voice, and pooling secretions already warrant immediate endotracheal intubation, the surgical team secures the airway and prepares for proximal lingual artery exposure in Lesser's triangle. Which pairing accurately describes the artery's surgical plane and collateral risk?",
    choices: ["Superficial to the hyoglossus; sparse cross-midline collateral flow means bilateral lingual artery ligation risks anterior and base-of-tongue necrosis","Deep to the hyoglossus; extensive cross-midline collateral flow means unilateral lingual artery ligation risks persistent hemorrhage from contralateral vessels","Superficial to the hyoglossus; extensive cross-midline collateral flow means unilateral lingual artery ligation risks persistent hemorrhage from contralateral vessels","Deep to the hyoglossus; sparse cross-midline collateral flow means bilateral lingual artery ligation risks anterior and base-of-tongue necrosis"],
    answer: 3,
    fixed: false,
    ex: "A traumatic lingual hematoma exacerbated by warfarin anticoagulation (INR 3.4) with floor-of-mouth elevation, muffled voice, and pooling secretions rapidly threatens upper airway patency and requires immediate endotracheal intubation. During cervical exposure for hemostasis in Lesser's triangle (and its posterior portion, Pirogov's triangle), the lingual artery courses deep to the hyoglossus muscle. Because each lingual artery supplies the bulk of its ipsilateral hemitongue with minimal anastomosis across the fibrofatty lingual septum (except at the tip), one lingual artery may be sacrificed when necessary, whereas bilateral lingual artery ligation carries a high risk of anterior tongue necrosis and loss of the tongue base. Placing the artery superficial to the hyoglossus is the closest surgical trap because students often confuse its depth with the hypoglossal nerve, which passes superficial to the muscle.",
    why: ["Although sparse cross-midline anastomosis across the fibrofatty lingual septum makes bilateral lingual artery ligation hazardous for the anterior tongue and tongue base, the lingual artery lies deep—not superficial—to the hyoglossus muscle in Lesser's triangle.","Although the lingual artery lies deep to the hyoglossus muscle in Lesser's triangle, the fibrofatty lingual septum restricts cross-midline arterial anastomosis (except at the apex), so unilateral lingual artery sacrifice is generally tolerated without extensive contralateral back-bleeding.","Both clauses are reversed: in Lesser's triangle the lingual artery lies deep to the hyoglossus muscle, and cross-midline arterial anastomosis across the fibrous lingual septum is minimal (except at the tip), making bilateral—rather than unilateral—ligation the critical ischemic hazard.","Correct. In Lesser's and Pirogov's triangles the lingual artery courses deep to the hyoglossus muscle, and minimal collateral flow across the fibrofatty lingual septum means bilateral lingual artery ligation risks anterior tongue necrosis and loss of the tongue base."],
    cue: "Traumatic anticoagulated lingual hematoma -> immediate intubation; lingual artery runs deep to hyoglossus (Lesser's/Pirogov's) with minimal cross-septal flow, so bilateral ligation risks anterior and tongue-base necrosis.",
    refs: ["VAS-1","VAS-5"],
    cc: "CC33",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "facial-lingual-artery-landmarks",
    sec: "anat-vessels-lymph",
    hy: "Key surgical vascular hazards of the lower jaw and tongue: unilateral lingual artery supply with airway-threatening lingual hematoma, and facial artery traversal through the submandibular gland capsule.",
    checked: R3
  },
  { ...BASE,
    id: "b-anat-0133",
    phase: "plan",
    pbox: {"patient":"34-year-old man","cc":"\"I have had repeated heavy nosebleeds from my right nostril for 5 days.\"","hx":["Underwent Le Fort I maxillary osteotomy 3 weeks ago for skeletal Class III malocclusion","No bleeding disorders, systemic illnesses, or daily medications"],"findings":["Blood pressure 126/78 mmHg; pulse 86 bpm","Nasal endoscopy reveals recurrent brisk posterior right-sided epistaxis refractory to anterior packing","Diagnostic CTA identifies a pseudoaneurysm on the third segment of the right maxillary artery; proximally, the second segment courses deep to the lateral pterygoid muscle"]},
    stem: "When interpreting the CTA for endovascular embolization, how does the observed pterygoid-segment course compare with typical anatomy, and how does the maxillary artery enter and run within the pterygopalatine fossa?",
    choices: ["This deep course is the predominant anatomical path, entering via the pterygomaxillary fissure inferior to the maxillary nerve","This deep course is the less common medial path, entering via the sphenopalatine foramen superior to the maxillary nerve","This deep course is the predominant anatomical path, entering via the sphenopalatine foramen superior to the maxillary nerve","This deep course is the less common medial path, entering via the pterygomaxillary fissure inferior to the maxillary nerve"],
    answer: 3,
    fixed: false,
    ex: "A second-segment maxillary artery running deep to the lateral pterygoid muscle represents the less common medial variant (29.6% on CTA; 19.9% in pooled meta-analysis), whereas a lateral (superficial) course is most prevalent (64.2% on CTA; 79.6% in pooled meta-analysis) and an intramuscular path is least frequent (6.2% on CTA; 0.01% in pooled meta-analysis). Moving into its third (pterygopalatine) segment, the artery crosses the pterygomaxillary fissure into the pterygopalatine fossa, travels inferior to the maxillary nerve and anterior to the pterygopalatine ganglion, and exits through the sphenopalatine foramen to terminate as the sphenopalatine artery. Calling the deep course predominant is the closest distractor because its pterygopalatine fossa entry and inferior relationship to V2 are accurate.",
    why: ["Although the third segment enters through the pterygomaxillary fissure and runs inferior to the maxillary nerve, coursing deep (medial) to the lateral pterygoid is less common (29.6% on CTA; 19.9% pooled meta-analysis) than the predominant lateral path.","The deep (medial) course is indeed less common, but the sphenopalatine foramen is the exit where the artery terminates as the sphenopalatine artery rather than the fossa's entry, and inside the fossa the artery runs inferior rather than superior to V2.","Coursing deep (medial) to the lateral pterygoid is less frequent than the lateral (superficial) course, the artery enters via the pterygomaxillary fissure rather than the sphenopalatine foramen, and it travels inferior to the maxillary nerve.","Correct. Passing deep to the lateral pterygoid muscle is the less common medial variant (29.6% on CTA; 19.9% pooled meta-analysis), after which the third segment enters the pterygopalatine fossa via the pterygomaxillary fissure and runs inferior to the maxillary nerve and anterior to the pterygopalatine ganglion."],
    cue: "Maxillary artery 2nd part = lateral to LPM most common (~80% meta / 64% CTA), medial/deep less common; 3rd part enters pterygomaxillary fissure, runs UNDER V2, exits sphenopalatine foramen.",
    refs: ["VAS-2","VAS-4"],
    cc: "CC33",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "maxillary-artery-course-ppf",
    sec: "anat-vessels-lymph",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0134",
    phase: "dx",
    pbox: {"patient":"48-year-old man","cc":"\"My left eye has been bulging and painful with a pounding headache since yesterday morning.\"","hx":["Untreated spontaneous pain and buccal swelling around tooth 15 for 6 days","Type 2 diabetes mellitus managed with metformin","No recent head injury or sinus surgery"],"findings":["Temperature 39.2 °C, heart rate 116/min, blood pressure 96/60 mm Hg","Left periorbital edema, conjunctival chemosis, proptosis, and restricted extraocular movement","Diminished light touch on the left forehead and cheek; symmetric jaw clenching and normal lower-lip sensation"]},
    stem: "Which venous pathway accounts for this intracranial complication, and which trigeminal anatomic relationship explains the preserved jaw clenching and lower-lip sensation?",
    choices: ["Valved superior petrosal and ophthalmic tributaries direct anterograde spread; CN V3 bypasses the cavernous sinus and exits via foramen ovale","Valveless ophthalmic and pterygoid plexus veins allow bidirectional spread; CN V2 traverses the lateral cavernous sinus wall to foramen rotundum","Valveless ophthalmic and pterygoid plexus veins allow bidirectional spread; CN V3 bypasses the cavernous sinus and exits via foramen ovale","Valved superior petrosal and ophthalmic tributaries direct anterograde spread; CN V2 traverses the lateral cavernous sinus wall to foramen rotundum"],
    answer: 2,
    fixed: false,
    ex: "Fever, tachycardia, hypotension, unilateral headache, proptosis, chemosis, ophthalmoplegia, and forehead and cheek sensory deficits after an untreated maxillary molar abscess indicate septic cavernous sinus thrombosis. Because the ophthalmic veins and pterygoid plexus emissary veins lack valves, septic thrombi can move bidirectionally into the cavernous sinus, affecting cranial nerves in its lateral wall (CN III, IV, V1, and V2) and center (CN VI). Jaw clenching and lower-lip sensation remain intact because mixed sensory-motor CN V3 bypasses the cavernous sinus and exits through foramen ovale; although CN V2 truly courses within the lateral cavernous sinus wall to foramen rotundum, that relationship explains cheek sensory loss rather than preserved masticatory and lower-lip function.",
    why: ["Although CN V3 bypasses the cavernous sinus and exits through foramen ovale, the ophthalmic and pterygoid plexus venous channels connected to the sinus are valveless rather than valved, and the petrosal sinuses drain away from the cavernous sinus posteriorly.","Although valveless ophthalmic and pterygoid plexus veins allow bidirectional spread, CN V2 traveling in the lateral cavernous sinus wall to foramen rotundum accounts for cheek numbness rather than the preserved masticatory motor and lower-lip sensory function mediated by CN V3.","Correct. Valveless ophthalmic veins and pterygoid plexus emissary veins permit bidirectional spread into the cavernous sinus, whereas CN V3 bypasses the sinus entirely and exits via foramen ovale, preserving masticatory motor and lower-lip sensation.","The venous channels linking the cavernous sinus to the orbit and pterygoid plexus are valveless rather than valved petrosal tributaries, and CN V2's course in the lateral cavernous sinus wall to foramen rotundum explains midface numbness rather than spared CN V3 function."],
    cue: "Cavernous sinus = valveless ophthalmic + pterygoid plexus veins; lateral wall holds III, IV, V1, V2 (VI central), while V3 bypasses via foramen ovale.",
    refs: ["ODI-14","CNV-2"],
    cc: "CC5",
    fk: "FK6",
    cog: 3,
    diff: 3,
    concept: "cavernous-sinus-venous-spread",
    sec: "anat-vessels-lymph",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0135",
    phase: "dx",
    pbox: {"patient":"58-year-old man","cc":"\"This sore on the right side of my tongue has not healed for 10 weeks.\"","hx":["35-pack-year smoking history and daily alcohol consumption","Hyperlipidemia treated with atorvastatin","Incisional biopsy confirmed invasive oral squamous cell carcinoma"],"findings":["2.2 cm indurated ulcer on the right lateral oral tongue extending 9 mm toward the midline","Tongue mobility is preserved; anterior tongue tip and posterior tongue base appear uninvolved","No palpable submental, submandibular, or jugular lymphadenopathy bilaterally"]},
    stem: "Which statement best predicts cervical lymphatic spread for this oral tongue lesion?",
    choices: ["The fibrous lingual septum confines lateral oral tongue drainage to ipsilateral nodes, with depth of invasion best predicting spread","Extension past 5 mm from the lateral border raises bilateral cervical nodal risk, with depth of invasion best predicting spread","Extension past 5 mm from the lateral border raises bilateral cervical nodal risk, with submental nodes as the primary first-echelon basin","The fibrous lingual septum confines lateral oral tongue drainage to ipsilateral nodes, with submental nodes as the primary first-echelon basin"],
    answer: 1,
    fixed: false,
    ex: "Unlike the largely unilateral lingual arterial supply, central lymphatic channels serving the medial two-thirds of the anterior tongue cross to cervical nodes on both sides of the neck, so tumors extending more than 5 mm from the lateral border carry heightened risk of bilateral nodal metastasis. Across oral tongue carcinomas, depth of tumor invasion is the strongest predictor of cervical nodal spread, and clinically node-negative necks still harbor substantial occult risk (including along in-transit lingual lymph nodes). Confining drainage to ipsilateral nodes across the lingual septum is the closest trap because it conflates the unilateral arterial supply with the bilateral central lymphatic network, whereas submental nodes drain the tongue tip rather than the lateral border.",
    why: ["Although depth of invasion is the strongest predictor of nodal metastasis, oral tongue lymphatics are not restricted by the lingual septum; central channels serving the inner two-thirds drain to both sides of the neck once a lesion extends more than 5 mm inward.","Correct. Oral tongue tumors extending beyond 5 mm from the lateral border enter central lymphatic channels with elevated bilateral cervical nodal risk, and depth of tumor invasion is the leading predictor of nodal metastasis.","Although extension past 5 mm increases bilateral nodal risk, submental nodes primarily drain the tongue tip and are rarely involved by lateral oral tongue tumors, whose first-echelon drainage goes to submandibular and jugulodigastric nodes.","Central oral tongue lymphatics cross to bilateral cervical nodes rather than stopping at the lingual septum, and submandibular and jugulodigastric nodes—rather than submental nodes—serve as the primary first-echelon basin for lateral oral tongue lesions."],
    cue: "Arteries stay unilateral, lymph crosses! Tip -> submental; outer 1/3 -> ipsilateral submandibular nodes and jugulodigastric nodes; >5 mm inward or base -> bilateral; invasion depth = top predictor.",
    refs: ["LYM-4","LYM-5","LYM-6"],
    cc: "CC5",
    fk: "FK6",
    cog: 2,
    diff: 2,
    concept: "tongue-lymphatic-drainage",
    sec: "anat-vessels-lymph",
    checked: R3
  },
  { ...BASE, added: "2026-12-22",
    id: "b-anat-0161",
    phase: "dx",
    pbox: {"patient":"36-year-old woman","cc":"\"It's sore and puffy under my tongue, and it started after my lower back tooth began hurting 3 days ago.\"","hx":["Deep untreated caries in tooth 30 since a filling broke 2 months ago","No medical conditions, medications, or drug allergies"],"findings":["Temperature 37.6 °C; breathing, voice, and swallowing are normal","Right floor of the mouth is raised, tender, and fluctuant","No swelling of the cheek or below the mandible","Contrast CT: a small drainable collection just under the right oral floor mucosa, lingual to tooth 30"]},
    stem: "Which path through the lingual cortex and which usual drainage approach best fit this abscess?",
    choices: ["Exit above the mylohyoid attachment; drained through the mouth","Exit above the mylohyoid attachment; drained through the skin of the neck","Exit below the mylohyoid attachment; drained through the mouth","Exit below the mylohyoid attachment; drained through the skin of the neck"],
    answer: 0,
    fixed: false,
    ex: "A collection just under the oral floor mucosa, with nothing below the mandible, is in the sublingual space. Pus from a mandibular molar reaches it by perforating the lingual cortex above the mylohyoid attachment, and an abscess there can often be drained through the mouth. Exit below the attachment with drainage through the neck is the matching pair for the submandibular space. The spaces connect behind the mylohyoid, so the airway and the neck are rechecked: spread to both sides can push the tongue up and back.",
    why: ["Correct. The sublingual space lies above the mylohyoid and just under the oral floor mucosa, so pus enters it above the muscle's attachment and can often be drained through the mouth.","The exit is right, but drainage through the skin of the neck is the usual approach for a submandibular abscess, which lies below the mylohyoid.","Exit below the attachment leads to the submandibular space. That would swell the area below the mandible, and it is usually drained through the skin of the neck.","This pair fits a submandibular abscess. Here the area below the mandible is not swollen, and the CT shows the collection just under the oral floor mucosa."],
    cue: "Above the mylohyoid = sublingual, drained through the mouth. Below it = submandibular, drained through the neck.",
    refs: ["ODI-5","FSP-6","ODI-9"],
    cc: "CC19",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "mylohyoid-space-spread",
    sec: "anat-fascial-spaces",
    hy: "Fundamental anatomical rule of odontogenic spread: mylohyoid and buccinator attachments direct cortical perforations into sublingual vs submandibular or vestibular vs buccal spaces and govern intraoral vs extraoral drainage.",
    checked: R4
  },
  { ...BASE,
    id: "b-anat-0137",
    phase: "clear",
    pbox: {"patient":"41-year-old man","cc":"\"My lower back molar has hurt for 4 days, and since last night my neck feels tight and swallowing hurts.\"","hx":["Presented requesting same-day outpatient extraction of carious tooth 31","Hypertension managed with lisinopril; no known medication allergies","Unable to recline supine comfortably in the dental chair"],"findings":["Temperature 38.9 °C, heart rate 112/min, respiratory rate 24/min","Firm, brawny induration spanning the anterior upper neck below the mandibular border with drooling and muffled dysphonia","Oral floor is firm and elevated, limiting visualization of the posterior oropharynx"]},
    stem: "Outpatient dental care is contraindicated, and emergent hospital transfer is initiated immediately. Which combination of involved fascial spaces and primary anatomic mechanism explains the airway compromise requiring this deferral?",
    choices: ["Submental, bilateral submandibular, and bilateral parapharyngeal spaces, causing direct medial compression of the lateral pharyngeal wall","Submental, bilateral submandibular, and bilateral parapharyngeal spaces, causing superior and posterior displacement of the tongue","Submental, bilateral submandibular, and bilateral sublingual spaces, causing direct medial compression of the lateral pharyngeal wall","Submental, bilateral submandibular, and bilateral sublingual spaces, causing superior and posterior displacement of the tongue"],
    answer: 3,
    fixed: false,
    ex: "Pain, drooling, muffled dysphonia, brawny anterior upper neck induration, inability to lie supine, and an elevated, firm oral floor arising from a mandibular molar characterize Ludwig's angina, a life-threatening airway emergency requiring immediate hospital transfer rather than outpatient extraction. Ludwig's angina simultaneously involves five compartments—the submental space plus bilateral submandibular and bilateral sublingual spaces—linked across the midline beneath the lingual frenulum and around the posterior border of the mylohyoid, pushing the tongue upward and backward to obstruct the airway. Substituting bilateral parapharyngeal spaces or lateral pharyngeal wall compression is tempting because parapharyngeal spread is a high-risk neck emergency, yet Ludwig's angina is defined by bilateral floor-of-mouth and submental involvement driving posterior tongue displacement.",
    why: ["Ludwig's angina is defined by submental, bilateral submandibular, and bilateral sublingual involvement rather than bilateral parapharyngeal spread, and its hallmark airway threat stems from upward and backward tongue displacement rather than medial pharyngeal wall compression.","Although upward and posterior tongue displacement causes the airway obstruction in Ludwig's angina, the defining five compartments include the bilateral sublingual spaces rather than bilateral parapharyngeal spaces.","Although Ludwig's angina involves the submental, bilateral submandibular, and bilateral sublingual spaces, airway obstruction occurs primarily because floor-of-mouth edema forces the tongue upward and backward rather than compressing the lateral pharyngeal wall.","Correct. Ludwig's angina involves the submental space along with both submandibular and both sublingual spaces, pushing the tongue upward and backward and threatening rapid airway obstruction."],
    cue: "Ludwig's angina = 5 spaces (submental + bilateral submandibular + bilateral sublingual) -> tongue pushed UP and BACK -> airway emergency first.",
    refs: ["ODI-9","FSP-6","FSP-7"],
    cc: "CC19",
    fk: "FK6",
    cog: 3,
    diff: 3,
    concept: "ludwig-angina-bilateral-spaces",
    sec: "anat-fascial-spaces",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0138",
    phase: "dx",
    fmt: "except",
    pbox: {"patient":"34-year-old woman","cc":"\"I have had worsening throat pain and trouble turning my neck since my lower wisdom tooth began aching 5 days ago.\"","hx":["Pericoronitis around partially impacted tooth 32 managed with ibuprofen alone","No chronic medical conditions or prior cervical operations","Referred to the emergency department for contrast-enhanced neck CT"],"findings":["Temperature 38.6 °C; moderate trismus with medial bulging of the right lateral pharyngeal wall","Contrast CT shows a rim-enhancing collection in the right parapharyngeal space posterior to the aponeurosis of Zuckerkandl and Testut","Prevertebral fascia remains intact posteriorly without posteromedial extension into the retropharyngeal space"]},
    stem: "Each of the following structures lies within the involved parapharyngeal compartment identified on CT and is directly endangered by this abscess EXCEPT one. Which is the EXCEPTION?",
    choices: ["Internal carotid artery","Maxillary artery","Internal jugular vein","Cervical sympathetic chain"],
    answer: 1,
    fixed: false,
    ex: "A mandibular third molar infection can track posteriorly via the pterygomandibular space into the high-risk parapharyngeal (lateral pharyngeal) space, which is bordered medially by the buccopharyngeal (middle deep cervical) fascia and pharyngeal constrictors, bounded behind by the prevertebral fascia over the cervical spine and paravertebral musculature, and communicates posteromedially with the retropharyngeal space. The aponeurosis of Zuckerkandl and Testut—extending from the styloid process to the tensor veli palatini—splits this inverted-pyramid space into an anterior prestyloid compartment (housing fat, muscles, lymph nodes, the deep parotid lobe, and the maxillary artery) and a posterior poststyloid compartment (containing the internal jugular vein, internal carotid artery, lymph nodes, cervical sympathetic chain, and cranial nerves IX–XII). Because the CT collection sits posterior to this fascial band, it occupies the poststyloid compartment, making the cervical sympathetic chain the closest distractor since it travels there alongside the carotid sheath contents.",
    why: ["The internal carotid artery lies inside the poststyloid compartment behind the aponeurosis of Zuckerkandl and Testut and is directly endangered by a poststyloid abscess.","Correct. The maxillary (internal maxillary) artery—together with fat, muscles, lymph nodes, and the deep parotid lobe—resides in the anterior prestyloid compartment rather than the poststyloid compartment identified on CT.","The internal jugular vein courses through the poststyloid compartment alongside the internal carotid artery and cranial nerves IX–XII.","The cervical sympathetic chain resides within the poststyloid compartment of the parapharyngeal space alongside the great vessels and lower cranial nerves."],
    cue: "Parapharyngeal split (Zuckerkandl-Testut): Prestyloid = Parotid deep lobe + Maxillary artery + fat; Poststyloid = ICA, IJV, Sympathetics, CN IX-XII.",
    refs: ["FSP-1","FSP-3","FSP-4","ODI-7"],
    cc: "CC19",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "parapharyngeal-fascia-compartments",
    sec: "anat-fascial-spaces",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0139",
    phase: "dx",
    pbox: {"patient":"46-year-old man","cc":"\"Painful swelling under my right jaw occurs every time I eat for the past 3 weeks.\"","hx":["Hypertension controlled with lisinopril; seasonal allergic rhinitis","No history of renal calculi or prior salivary gland swelling","Denies fever, dysphagia, or trismus"],"findings":["Tender, firm enlargement of the right submandibular gland on bimanual palpation","Diminished clear salivary flow from the right sublingual caruncle","Mandibular occlusal radiograph demonstrates no radiopaque calculus in the oral floor"]},
    stem: "Which statement best interprets the negative occlusal radiograph and guides the next diagnostic step?",
    choices: ["Roughly 40% of submandibular calculi are radiolucent on plain views; ultrasonography is indicated next to detect stones larger than 2 mm","Roughly 20% of submandibular calculi are radiolucent on plain views; transoral floor-of-mouth exploration is indicated before further imaging","Roughly 20% of submandibular calculi are radiolucent on plain views; ultrasonography is indicated next to detect stones larger than 2 mm","Roughly 40% of submandibular calculi are radiolucent on plain views; transoral floor-of-mouth exploration is indicated before further imaging"],
    answer: 2,
    fixed: false,
    ex: "Recurrent painful meal-time swelling of the submandibular gland with reduced flow at the sublingual caruncle strongly points to Wharton's duct sialolithiasis, which accounts for 80%–90% of salivary stones due to its long, antigravity upward course and alkaline, viscous, calcium- and phosphate-rich saliva. Because approximately 20% of submandibular calculi are radiolucent on plain radiographs, a negative occlusal view does not exclude a stone, and ultrasonography is indicated next because it detects over 90% of calculi larger than 2 mm (with sialography or sialendoscopy as alternatives). Selecting 40% radiolucency is the closest trap because ~40% is the radiolucency rate of parotid calculi rather than submandibular stones, whereas premature transoral exploration without localization risks injuring the lingual nerve closely underlying Wharton's duct.",
    why: ["Although ultrasonography detects more than 90% of salivary stones larger than 2 mm, approximately 40% is the plain-radiograph radiolucency rate for parotid calculi rather than submandibular calculi (~20%).","Although roughly 20% of submandibular calculi are radiolucent on plain radiographs, noninvasive localization with ultrasound (or sialography/sialendoscopy) precedes transoral floor-of-mouth exploration because the lingual nerve courses closely beneath Wharton's duct and is vulnerable to surgical injury.","Correct. Approximately 20% of submandibular calculi are radiolucent on plain radiographs, so a negative occlusal view does not exclude sialolithiasis and ultrasonography is indicated next (detecting over 90% of stones exceeding 2 mm).","Approximately 40% is the radiolucency proportion for parotid rather than submandibular stones (~20%), and immediate transoral exploration before imaging risks lingual nerve injury beneath Wharton's duct."],
    cue: "~20% of submandibular stones (~40% parotid) are radiolucent on plain radiographs; ultrasound detects >90% of stones >2 mm.",
    refs: ["SAL-7","SAL-3"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "sialolithiasis-submandibular",
    sec: "anat-salivary",
    hy: "Most common major salivary obstruction: 80%-90% occur in Wharton's duct due to its upward course and alkaline mucinous calcium-rich saliva, with ~20% radiolucent on plain radiographs.",
    checked: R3
  },
  { ...BASE,
    id: "b-anat-0140",
    phase: "fu",
    pbox: {"patient":"58-year-old woman","cc":"\"The skin over my left cheek flushes and sweats whenever I eat sour foods for the past 3 months.\"","hx":["Left superficial parotidectomy for pleomorphic adenoma 9 months ago","Intraoperative facial nerve EMG monitoring performed during tumor resection","Hypothyroidism managed with levothyroxine","No postoperative wound infection or trismus"],"findings":["Symmetric forehead elevation, eyelid closure, and smile bilaterally","Localized erythema and beaded perspiration over left preauricular skin after tasting lemon juice","Clear serous flow from the right parotid papilla opposite tooth 2","Well-healed left preauricular surgical scar without palpable mass"]},
    stem: "Aberrant regeneration of severed fibers from which autonomic pathway best explains these postoperative symptoms?",
    choices: ["CN IX lesser petrosal fibers synapsing in the otic ganglion, with postganglionic relay via the auriculotemporal nerve","CN VII chorda tympani fibers joining the lingual nerve to synapse in the submandibular ganglion for gland secretion","Postganglionic sympathetic fibers from the superior cervical ganglion traveling along the external carotid arterial plexus","CN VII greater petrosal fibers synapsing in the pterygopalatine ganglion, with postganglionic relay via CN V2 branches"],
    answer: 0,
    fixed: false,
    ex: "Gustatory flushing and sweating over the parotid bed months after superficial parotidectomy define Frey's syndrome, while symmetric facial expression confirms intact intraparotid CN VII branchiomotor function. Frey's syndrome results from misdirected regeneration of severed parotid parasympathetic secretomotor fibers into overlying subcutaneous vessels and sweat glands: preganglionic fibers from the inferior salivatory nucleus travel via CN IX (Jacobson's tympanic and lesser petrosal nerves) to synapse in the otic ganglion below foramen ovale, and postganglionic fibers then course via the auriculotemporal nerve (CN V3) into the parotid gland. Blaming superior cervical ganglion sympathetic fibers is the closest distractor because sweat glands normally receive sympathetic innervation, yet gustatory triggering reflects cross-wired otic parasympathetic pathways.",
    why: ["Correct. Preganglionic CN IX fibers course via the tympanic and lesser petrosal nerves to synapse in the otic ganglion, and postganglionic auriculotemporal (CN V3) parasympathetic fibers severed during parotidectomy can aberrantly reinnervate overlying sweat glands and cutaneous vessels.","Preganglionic CN VII fibers traveling via the chorda tympani and lingual nerve to the submandibular ganglion supply the submandibular and sublingual glands rather than the parotid gland.","Postganglionic sympathetic fibers from the superior cervical ganglion travel along the external carotid plexus to drive protein-rich salivary secretion, whereas Frey's syndrome stems from aberrantly regenerating parasympathetic fibers originating from the otic ganglion.","Preganglionic CN VII greater petrosal fibers synapsing in the pterygopalatine ganglion and distributing via CN V2 supply lacrimal, nasal, and palatal glands rather than the parotid gland."],
    cue: "Frey's gustatory sweating = CN IX -> Jacobson's -> lesser petrosal -> otic ganglion -> postganglionic auriculotemporal (CN V3) miswired to cheek skin.",
    refs: ["CNX-2","SAL-1","FAC-8","SAL-5"],
    cc: "CC5",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "parotid-anatomy-and-otic-frey",
    sec: "anat-salivary",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0141",
    phase: "dx",
    pbox: {"patient":"62-year-old female","cc":"\"My mouth has felt dry and sticky every afternoon for the past two months.\"","hx":["Started oxybutynin for overactive bladder 3 months ago","Hyperlipidemia managed with atorvastatin","No history of head and neck irradiation","Drinks two cups of black coffee each morning"],"findings":["Dry buccal mucosa with thick, ropey saliva pooling in the anterior floor of the mouth","No palpable enlargement or tenderness of the major salivary glands","Reduced unstimulated whole salivary flow rate on sialometry","Intact oral floor mucosa superior to the mylohyoid muscle"]},
    stem: "During normal mastication, which autonomic signal primarily stimulates large volumes of watery saliva from major salivary glands?",
    choices: ["Parasympathetic acetylcholine activating muscarinic M3 receptors","Sympathetic norepinephrine activating beta-1 adrenergic receptors","Sympathetic fibers traveling via the chorda tympani to sublingual acini","Parasympathetic fibers from the superior cervical ganglion to striated ducts"],
    answer: 0,
    fixed: false,
    ex: "Major salivary glands produce over 90% of daily saliva, with watery high-volume secretion driven by parasympathetic acetylcholine binding muscarinic M3 receptors (plus M1 in the submandibular gland) to activate calcium signaling and myoepithelial contraction. Antimuscarinic therapy such as oxybutynin blunts this watery flow, leaving thick mucinous secretions from mucous acini (as in the predominantly mucous sublingual gland). Sympathetic norepinephrine acting on beta-1 adrenergic receptors is the most tempting distractor because both autonomic divisions stimulate secretion, but sympathetic signaling produces smaller volumes of protein-rich saliva rather than copious watery flow.",
    why: ["Correct. Postganglionic parasympathetic acetylcholine activates muscarinic M3 receptors (and M1 in the submandibular gland), driving IP3/calcium signaling for copious watery saliva and myoepithelial cell contraction.","Sympathetic norepinephrine acting on beta-1 adrenergic receptors activates cyclic AMP signaling to produce smaller volumes of protein-rich saliva rather than high-volume watery secretion.","The chorda tympani (CN VII) conveys preganglionic parasympathetic fibers—not sympathetic fibers—via the lingual nerve to the submandibular ganglion serving the submandibular and sublingual glands.","The superior cervical ganglion supplies postganglionic sympathetic fibers along the external carotid plexus rather than parasympathetic secretomotor fibers, and striated ducts modify rather than initiate fluid volume."],
    cue: "Parasympathetic ACh on M3 (and M1 in SMG) = copious watery saliva; sympathetic norepinephrine on beta-1 = protein-rich saliva.",
    refs: ["SAL-5","SAL-6","SAL-4"],
    cc: "CC3",
    fk: "FK1",
    cog: 1,
    diff: 1,
    concept: "salivary-glands-autonomic-histology",
    sec: "anat-salivary",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0142",
    phase: "dx",
    pbox: {"patient":"4-week-old female","cc":"\"Formula leaks through her nose during every feeding since birth four weeks ago.\"","hx":["Full-term vaginal delivery after an uncomplicated pregnancy","Maternal aunt underwent isolated cleft palate repair in infancy","No maternal smoking or alcohol exposure during pregnancy","Normal birth weight and newborn cardiac screening"],"findings":["Intact upper lip, philtrum, and anterior maxillary alveolar ridge","Midline cleft extending posteriorly from behind the incisive foramen through the soft palate","Symmetric bilateral paramedian pits on the lower lip vermilion","Normal mandibular size and tongue position"]},
    stem: "Which developmental failure and genetic condition best account for these oral findings?",
    choices: ["Failed maxillary-medial nasal union during weeks 4–8 in 22q11.2 deletion syndrome","Failed palatal shelf elevation or fusion during weeks 5–12 in Van der Woude syndrome","Failed medial nasal prominence merging during weeks 4–8 in Van der Woude syndrome","Failed posterior-to-anterior palatal shelf fusion during weeks 5–12 in 22q11.2 deletion"],
    answer: 1,
    fixed: false,
    ex: "An intact upper lip and primary palate with a midline cleft extending posteriorly from behind the incisive foramen represents isolated secondary cleft palate, which is more common in females and results from failed outgrowth, elevation, or midline fusion of the maxillary palatal shelves during gestational weeks 5–12 (critical weeks 6–9). Bilateral lower lip pits strongly identify Van der Woude syndrome, the most common monogenic cleft syndrome (usually autosomal dominant IRF6 loss-of-function). Selecting failed medial nasal prominence merging in Van der Woude syndrome is the most tempting distractor because it names the right syndrome, but medial nasal merging builds the philtrum and primary palate anterior to the incisive foramen, which are intact here.",
    why: ["Failed maxillary-medial nasal union during weeks 4–8 causes cleft lip rather than isolated secondary cleft palate, and normal cardiac screening with lower lip pits points away from 22q11.2 deletion.","Correct. Isolated cleft palate stems from failed elevation or fusion of maxillary palatal shelves during weeks 5–12 (zipping posteriorly from the incisive foramen), and lower lip pits are the hallmark of autosomal dominant Van der Woude syndrome (IRF6).","Although Van der Woude syndrome matches the lower lip pits, merging of the medial nasal prominences forms the intermaxillary segment (philtrum and primary palate anterior to the incisive foramen), which developed normally.","Secondary palatal fusion progresses posteriorly from behind the incisive foramen—not posterior-to-anterior—and lower lip pits signify Van der Woude syndrome rather than 22q11.2 deletion."],
    cue: "Isolated CP = female-predominant, weeks 5–12 (critical 6–9), zips posteriorly from incisive foramen; lower lip pits = Van der Woude (IRF6).",
    refs: ["EMB-9","EMB-10","EMB-8"],
    cc: "CC5",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "cleft-lip-vs-palate-embryo",
    sec: "anat-embryo-clefts",
    hy: "Distinct developmental timing and mechanism: cleft lip reflects failed maxillary-medial nasal fusion (weeks 4-8, male-predominant), whereas isolated cleft palate reflects failed palatal shelf elevation or fusion (weeks 5-12, female-predominant).",
    checked: R1x2
  },
  { ...BASE,
    id: "b-anat-0143",
    phase: "dx",
    fmt: "except",
    pbox: {"patient":"7-year-old male","cc":"\"His lower jaw looks small and several permanent teeth are missing on his radiograph over the past year.\"","hx":["Diagnosed in infancy with a craniofacial anomaly involving impaired cranial neural crest cell survival","History of bilateral hearing impairment managed by otolaryngology","Normal limb length and axial skeletal development","No systemic medications or drug allergies"],"findings":["Bilateral zygomatic and mandibular hypoplasia with an anterior open bite","Panoramic radiograph shows congenitally missing mandibular second premolars","Erupted permanent first molars exhibit normal root contours and periodontal bone height","Normal oral mucosa without gingival inflammation"]},
    stem: "Each of the following craniofacial structures arises directly from cranial neural crest ectomesenchyme EXCEPT one. Which is the EXCEPTION?",
    choices: ["Coronal and radicular dentin","Intramembranous mandibular body bone","Mature coronal tooth enamel","Periodontal ligament and cementum"],
    answer: 2,
    fixed: false,
    ex: "Cranial neural crest cells migrate into the frontonasal prominence and pharyngeal arches to form almost all craniofacial cartilage, bone, and dental mesenchymal tissues—including dentin, most of the pulp, cementum, periodontal ligament, and the intramembranous mandibular body. Tooth enamel is the key exception because ameloblasts arise from oral ectoderm via the epithelial enamel organ rather than neural crest ectomesenchyme. Intramembranous mandibular body bone is the most tempting wrong answer because skeletal bone elsewhere in the body is mesodermal, yet craniofacial bones derive from cranial neural crest cells.",
    why: ["Odontoblasts and the coronal and radicular dentin they secrete develop directly from cranial neural crest-derived ectomesenchyme of the dental papilla.","Unlike mesoderm-derived appendicular bones, the mandibular body (dentary bone) arises directly from first-arch cranial neural crest cells via intramembranous ossification.","Correct. Tooth enamel develops from oral ectoderm via the epithelial enamel organ rather than from cranial neural crest ectomesenchyme.","Both cementum and the periodontal ligament differentiate from cranial neural crest-derived ectomesenchyme of the dental follicle."],
    cue: "Cranial neural crest = craniofacial bone, cartilage, dentin, pulp, cementum, PDL; non-crest = enamel (oral ectoderm), facial muscles & pulpal vessels (mesoderm).",
    refs: ["EMB-1","EMB-3","TDV-3"],
    cc: "CC5",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "neural-crest-vs-non-crest-origins",
    sec: "anat-embryo-clefts",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0144",
    phase: "dx",
    pbox: {"patient":"34-year-old female","cc":"\"I feel a dull prickling sensation deep on the right side of my throat when turning my head for the past five months.\"","hx":["No history of tonsillectomy or neck trauma","Intermittent migraines treated with sumatriptan","No fever, weight loss, or dysphagia to solids","Non-smoker with routine dental care"],"findings":["Firm, tender bony projection palpable in the right tonsillar fossa","Panoramic radiograph shows bilateral elongated styloid processes and calcified stylohyoid ligaments","Normal mandibular range of motion without temporomandibular joint sounds","No cervical lymphadenopathy or intraoral mucosal lesions"]},
    stem: "Which structure and cranial nerve share the same pharyngeal arch embryologic origin as the styloid process and stylohyoid ligament?",
    choices: ["Stylopharyngeus muscle and glossopharyngeal nerve (CN IX)","Sphenomandibular ligament and mandibular nerve (CN V3)","Posterior tongue mucosa and superior laryngeal nerve (CN X)","Middle ear stapedius muscle and facial nerve (CN VII)"],
    answer: 3,
    fixed: false,
    ex: "The styloid process of the temporal bone and the stylohyoid ligament develop from Reichert's cartilage of the second pharyngeal (hyoid) arch, which is innervated by the facial nerve (CN VII) and also gives rise to most of the stapes, the lesser horn and upper hyoid body, facial expression muscles, stylohyoid, and stapedius. Stylopharyngeus with CN IX is the most tempting distractor because it shares the \"stylo-\" prefix, but stylopharyngeus and the greater horn/lower hyoid derive from the third pharyngeal arch rather than the second.",
    why: ["Despite its similar name, the stylopharyngeus muscle (along with the greater horn and lower hyoid) originates from the third pharyngeal arch and is innervated by CN IX.","The sphenomandibular ligament develops from Meckel's cartilage of the first pharyngeal arch, which is innervated by CN V3 rather than CN VII.","Posterior tongue root mucosa innervated by the superior laryngeal nerve (CN X) derives from the fourth pharyngeal arch rather than the second arch.","Correct. Both the stapedius muscle (innervated by CN VII) and the styloid process/stylohyoid ligament (from Reichert's cartilage) originate from the second pharyngeal arch."],
    cue: "2nd arch (Reichert's, CN VII) = stapes, stapedius, styloid process/ligament, stylohyoid, facial muscles, upper hyoid; stylopharyngeus = 3rd arch (CN IX).",
    refs: ["EMB-4","EMB-2","EMB-5","EMB-7"],
    cc: "CC5",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "pharyngeal-arches-derivatives",
    sec: "anat-embryo-clefts",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0145",
    phase: "dx",
    pbox: {"patient":"6-year-old boy","cc":"\"His teacher noticed his speech sounds nasal since starting school 6 months ago, and milk sometimes comes out his nose.\"","hx":["Surgical repair of a congenital cardiac defect at 4 months of age","Neonatal history of hypocalcemia and congenital thymic hypoplasia","Mild developmental delay receiving weekly speech therapy","No history of hearing impairment"],"findings":["Bifid uvula with a translucent midline zone in the soft palate indicating submucous cleft palate","Hypernasal resonance consistent with velopharyngeal insufficiency","Symmetric maxillary, zygomatic, and mandibular development with no lower lip pits","Normal external ears and full age-appropriate dentition"]},
    stem: "Which genetic alteration explains this syndrome, and developmental disruption of which pharyngeal pouches accounts for the congenital thymic hypoplasia and neonatal hypocalcemia?",
    choices: ["IRF6 loss-of-function variant; third and fourth pharyngeal pouches","IRF6 loss-of-function variant; first and second pharyngeal pouches","22q11.2 microdeletion; first and second pharyngeal pouches","22q11.2 microdeletion; third and fourth pharyngeal pouches"],
    answer: 3,
    fixed: false,
    ex: "Submucous cleft palate, velopharyngeal insufficiency, congenital cardiac anomalies, and developmental delay characterize the 22q11.2 microdeletion (velocardiofacial/DiGeorge) spectrum, while symmetric malar/mandibular growth and normal ears argue against first- and second-arch disorders such as Treacher Collins syndrome (TCOF1). Within this syndrome, congenital thymic hypoplasia and parathyroid-related neonatal hypocalcemia map specifically to impaired development of the third pharyngeal pouch (thymus and two parathyroid glands) and fourth pharyngeal pouch (remaining two parathyroid glands and ultimobranchial body). An IRF6 loss-of-function variant is the closest genetic trap because Van der Woude syndrome is the most common monogenic cleft syndrome, yet it presents with lower lip pits rather than cardiac, thymic, and parathyroid defects.",
    why: ["Although the third and fourth pharyngeal pouches give rise to the thymus and parathyroid glands, IRF6 loss-of-function variants cause autosomal dominant Van der Woude syndrome (typically featuring lower lip pits) rather than cardiac, thymic, and parathyroid anomalies.","IRF6 loss-of-function variants cause Van der Woude syndrome rather than 22q11.2 deletion syndrome, and the first and second pharyngeal pouches form the Eustachian tube/middle ear cavity and palatine tonsils rather than the thymus and parathyroids.","Although a 22q11.2 microdeletion accounts for the submucous cleft palate, velopharyngeal insufficiency, and cardiac defect, the first and second pharyngeal pouches give rise to the Eustachian tube/middle ear cavity and palatine tonsils rather than the thymus and parathyroid glands.","Correct. A 22q11.2 microdeletion causes velocardiofacial/DiGeorge syndrome (submucous cleft palate, velopharyngeal insufficiency, and cardiac anomalies), while maldevelopment of the third and fourth pharyngeal pouches specifically accounts for congenital thymic hypoplasia and parathyroid-related neonatal hypocalcemia."],
    cue: "22q11.2 deletion (VCFS/DiGeorge) = submucous/cleft palate + VPI + cardiac defects + 3rd/4th pouch thymus and parathyroid hypoplasia.",
    refs: ["EMB-6","EMB-10","EMB-11"],
    cc: "CC5",
    fk: "FK4",
    cog: 3,
    diff: 3,
    concept: "pharyngeal-pouches-and-syndromes",
    sec: "anat-embryo-clefts",
    checked: R4
  },
  { ...BASE,
    id: "b-anat-0146",
    phase: "dx",
    pbox: {"patient":"8-year-old boy","cc":"\"He has had a painless lump in the front of his neck for 4 months, and it swelled slightly during a recent cold.\"","hx":["Mild viral upper respiratory infection 2 weeks ago","No dysphagia, stridor, or voice change","Normal physical growth and routine newborn metabolic screening","No hearing loss, preauricular pits, or renal anomalies"],"findings":["2 cm smooth, round, nontender midline mass in the upper anterior neck","Mass elevates upward during swallowing and tongue protrusion","Overlying skin is intact without sinus opening, erythema, or cervical lymphadenopathy","Floor of the mouth and oropharynx appear normal on intraoral inspection"]},
    stem: "Persistence of which embryonic structure explains this congenital mass, and what surgical step minimizes recurrence?",
    choices: ["Thyroglossal duct remnant; excising the cyst and adjacent tract while sparing the hyoid bone","Thyroglossal duct remnant; excising the cyst, entire tract, and central hyoid body","Second branchial cleft remnant; excising the cyst, entire tract, and central hyoid body","Second branchial cleft remnant; excising the cyst and adjacent tract while sparing the hyoid bone"],
    answer: 1,
    fixed: false,
    ex: "A painless pediatric anterior midline neck mass that elevates on swallowing and tongue protrusion is classic for a thyroglossal duct cyst, the leading congenital neck mass. It develops from incomplete involution (normally completed by gestational week 10) of the midline thyroglossal tract descending from the foramen cecum of the tongue base past the hyoid bone; after preoperative ultrasound confirms an orthotopic cervical thyroid gland, the Sistrunk procedure removes the cyst, entire remnant tract, and central hyoid body to hold recurrence near 3%. Sparing the hyoid bone during thyroglossal cyst removal is the closest trap because leaving the central hyoid body behind leaves microscopic tract remnants prone to recurrence, whereas second branchial cleft anomalies present laterally along the anterior sternocleidomastoid border.",
    why: ["Although this midline mass arises from a persistent thyroglossal duct remnant, leaving the hyoid bone intact leaves behind tract tissue tethered to the hyoid and leads to higher recurrence than the Sistrunk procedure.","Correct. Persistent thyroglossal duct remnants produce midline neck cysts that elevate during swallowing and tongue protrusion, and the Sistrunk procedure—resecting the cyst, entire tract, and central hyoid body—limits recurrence to ~3%.","Second branchial cleft anomalies (67%–93% of branchial lesions) present as fluctuant lateral neck masses along the anterior sternocleidomastoid border rather than midline lesions tethered to the tongue base, and their excision does not require central hyoid resection.","Second branchial cleft cysts rank second among congenital neck masses and do not require hyoid resection, yet they present laterally along the anterior sternocleidomastoid border rather than in the anterior midline moving with tongue protrusion."],
    cue: "Midline upper-neck mass rising on swallow/tongue protrusion = thyroglossal duct cyst -> Sistrunk (resect central hyoid body, ~3% recurrence).",
    refs: ["EMB-12","EMB-13"],
    cc: "CC5",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "congenital-neck-cysts",
    sec: "anat-embryo-clefts",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0147",
    phase: "dx",
    pbox: {"patient":"41-year-old man","cc":"\"My lower right back tooth throbbed with hot coffee two weeks ago, and now it feels slightly sore when I bite down.\"","hx":["Deep disto-occlusal composite restoration placed on tooth 30 four years ago","Prior lingering thermal pain with hot beverages subsided several days ago","No analgesics taken today; no systemic medical conditions or drug allergies"],"findings":["Before anesthesia, tooth 30 has no response to cold refrigerant, CO2 snow, or electric pulp testing (EPT), whereas teeth 29 and 31 respond promptly","Tooth 30 shows mild percussion tenderness and normal 2 to 3 mm probing depths","Periapical radiograph reveals deep recurrent caries approaching the distal pulp horn of tooth 30","After standard inferior alveolar nerve block with confirmed lip numbness, initial file insertion into the distal canal provokes severe pain requiring supplemental intrapulpal anesthesia"]},
    stem: "Which pulpal mechanism best explains both the negative sensibility tests and the severe pain when the file entered the canal of tooth 30?",
    choices: ["Superficial A-delta fibers survived hypoxia but lost their Piezo2 channels; deep C fibers still responded to the file","Superficial C fibers failed first in pulpal hypoxia; deep A-delta fibers tolerated it and responded to the file","Superficial A-delta fibers failed first in pulpal hypoxia; deep C fibers tolerated it and responded to the file","A-delta endings pulled back from the DEJ, out of reach of the tests; deep C fibers still responded to the file"],
    answer: 2,
    fixed: false,
    ex: "Myelinated A-delta fibers lie superficially at the pulp-dentin junction and carry the response to cold and electric pulp testing. They use more oxygen than unmyelinated C fibers, so they fail first when the pulp's circulation is impaired, and the tests can be falsely negative. C fibers lie deeper, tolerate hypoxia longer and can still cause severe pain when a file enters the canal. Negative tests therefore don't prove that all the pulp is necrotic. Loss of Piezo2 channels is the closest trap because Piezo2 takes part in pulpal mechanotransduction, but electric testing stimulates the A-delta axons directly, so living fibers would still respond.",
    why: ["Electric pulp testing stimulates A-delta axons directly, so surviving fibers would respond even without Piezo2 channels. In hypoxia, A-delta fibers fail before C fibers.","This reverses the two fiber types. A-delta fibers are superficial and need more oxygen; C fibers are deep and tolerate hypoxia longer.","Correct. A-delta fibers, which respond to cold and electric testing, fail first when the pulp is hypoxic. Deeper C fibers outlast them and cause severe pain when the file enters.","Nerve endings extend only about 0.1 to 0.2 mm into healthy dentin and never reach the DEJ, so pulling back from it can't explain the negative tests."],
    cue: "High-O2 A-delta fibers fail first in pulpal hypoxia (false-negative cold/EPT); hypoxia-tolerant deep C fibers survive longer and hurt on instrumentation.",
    refs: ["EDP-9","EDP-8","EDP-10","EDP-11","EDP-12"],
    cc: "CC19",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "pulpal-nerve-fibers",
    sec: "anat-tooth-dev-hist",
    hy: "Explains clinical dental pain and pulp testing: superficial A-delta fibers mediate brief sharp outward-flow hydrodynamic pain, whereas deeper C fibers survive hypoxia longer and cause dull lingering pain.",
    checked: R5
  },
  { ...BASE,
    id: "b-anat-0148",
    phase: "dx",
    pbox: {"patient":"9-year-old female","cc":"\"Her new front teeth look crowded and we wanted an orthodontic checkup for the past six months.\"","hx":["Uneventful medical history with no systemic medications","Normal exfoliation sequence of primary incisors","No history of dental trauma or developmental anomalies","Routine preventive visits every 6 months"],"findings":["Mixed dentition with mild mandibular anterior crowding","Panoramic radiograph demonstrates developing succedaneous premolars and permanent second molars","Well-defined radiolucent pericoronal sacs surround the unerupted permanent crowns","Normal multi-cusped molar crown contours and early root development"]},
    stem: "Which embryonic component of the cap-stage tooth germ gives rise to cementum, the periodontal ligament, and alveolar bone?",
    choices: ["Dental papilla","Enamel organ","Primary enamel knot","Dental follicle"],
    answer: 3,
    fixed: false,
    ex: "During the cap stage (gestational weeks 8–10), reciprocal ectoderm–ectomesenchyme signaling (involving BMP, FGF, SHH, WNT, PAX9, and MSX1) organizes each tooth germ into three primordia: the epithelial enamel organ (enamel), the condensed ectomesenchymal dental papilla (dentin and pulp), and the surrounding vascularized ectomesenchymal dental follicle (cementum, periodontal ligament, and alveolar bone). The dental papilla is the most tempting wrong answer because both the papilla and follicle are ectomesenchymal structures, yet the papilla forms only dentin and pulp inside the enamel organ concavity.",
    why: ["The condensed ectomesenchymal dental papilla inside the cap concavity gives rise to odontoblasts (dentin) and dental pulp, not the supporting periodontium.","The epithelial enamel organ differentiates into four layers (OEE, stellate reticulum, alkaline phosphatase-rich stratum intermedium, and IEE) to form tooth enamel rather than periodontal tissues.","The primary enamel knot is a transient, non-proliferative epithelial signaling center that directs crown cusp patterning before disappearing via apoptosis in the late cap stage.","Correct. The vascularized ectomesenchymal dental follicle (dental sac) surrounds the developing tooth germ from the cap stage onward and generates cementum, the periodontal ligament, and alveolar bone."],
    cue: "Cap-stage trio: enamel organ -> enamel; dental papilla -> dentin + pulp; dental follicle (sac) -> cementum + PDL + alveolar bone.",
    refs: ["TDV-3","TDV-1","TDV-2","TDV-4","TDV-5"],
    cc: "CC5",
    fk: "FK1",
    cog: 1,
    diff: 1,
    concept: "odontogenesis-stages-and-primordia",
    sec: "anat-tooth-dev-hist",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0149",
    phase: "dx",
    pbox: {"patient":"38-year-old woman","cc":"\"I am here for suture removal and biopsy results after root-end surgery on my lower left back tooth.\"","hx":["Root canal therapy and subsequent nonsurgical retreatment performed on tooth 19 for a persistent periapical lesion","Apical microsurgery with periapical curettage completed 10 days ago","Hypothyroidism managed with levothyroxine; penicillin allergy (urticaria)"],"findings":["Buccal surgical site near tooth 19 is healing well without swelling or sinus tract drainage","Preoperative periapical radiograph showed adequate canal obturation with a well-defined 7 mm mesial periapical radiolucency","Histopathologic report identifies an inflammatory periapical cyst lined by non-keratinized epithelium"]},
    stem: "Which embryologic event directly produces the dormant periodontal epithelial rests that proliferated to line the cyst at tooth 19?",
    choices: ["Fragmentation of Hertwig's epithelial root sheath after initial root dentin forms","Fusion of reduced enamel epithelium with oral epithelium during tooth emergence","Perpendicular final division of peripheral dental papilla cells near the basement membrane","Apical proliferation of stratum intermedium cells through the cervical loop into bone"],
    answer: 0,
    fixed: false,
    ex: "During root development, Hertwig's epithelial root sheath (HERS) signals radicular odontoblasts to form root dentin and then breaks apart so dental follicle ectomesenchyme can differentiate into cementoblasts, periodontal ligament fibroblasts, and alveolar bone osteoblasts. Residual HERS islands persist in the periodontal ligament near cementum as epithelial cell rests of Malassez, which can reactivate under chronic periapical inflammation to line an odontogenic cyst. Reduced enamel epithelium fusion is the most tempting distractor because it also involves odontogenic epithelium, yet it happens coronally during emergence to form a non-hemorrhagic pathway and help establish the junctional epithelium rather than leaving apical periodontal rests.",
    why: ["Correct. Once initial root dentin is laid down, HERS breaks apart and leaves epithelial cell rests of Malassez in the periodontal ligament near cementum that can proliferate during chronic inflammation to line odontogenic cysts.","Reduced enamel epithelium fuses with oral epithelium over the erupting crown to create a bloodless emergence pathway and help form the coronal junctional epithelium terminating at the CEJ, not apical periodontal rests.","Perpendicular final mitotic division of peripheral dental papilla cells yields odontoblasts and mesenchymal subodontoblastic Höhl reserve cells inside the pulp, not epithelial rests in the periodontal ligament.","HERS extends apically from the cervical loop solely as a bilayer of inner and outer enamel epithelium and lacks both stratum intermedium and stellate reticulum."],
    cue: "HERS (OEE + IEE only) induces root dentin, fragments for follicle cementum/PDL/bone, and leaves ERM rests that proliferate in chronic inflammation.",
    refs: ["TDV-7","TDV-8","TDV-9","TDV-10"],
    cc: "CC5",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "reciprocal-induction-and-hers-erm",
    sec: "anat-tooth-dev-hist",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0150",
    phase: "dx",
    fmt: "except",
    pbox: {"patient":"19-year-old man","cc":"\"My upper front teeth have had chalky white bands since they came in 12 years ago.\"","hx":["Childhood history of excessive fluoride ingestion","Seasonal allergic rhinitis managed with cetirizine","No tobacco use and normal salivary flow"],"findings":["Symmetrical diffuse opaque white striations across the facial surfaces of teeth 6 through 11","Intact surface contour with normal 2 mm probing depths and no interproximal caries on bitewing radiographs","Acid conditioning is planned prior to resin infiltration in the anterior esthetic zone"]},
    stem: "When evaluating the diffuse white striations and planning acid conditioning on teeth 6 through 11, each of the following characterizes mature human enamel EXCEPT one. Which is the EXCEPTION?",
    choices: ["Keyhole-shaped hydroxyapatite rods whose inner orientation shifts form Hunter-Schreger bands","Residual ameloblasts that support cellular remodeling of enamel defects after eruption","Incremental striae of Retzius that reach the crown surface as wavy perikymata ridges","An outer aprismatic surface layer that develops less roughness when acid etched"],
    answer: 1,
    fixed: false,
    ex: "Mature human enamel is roughly 96% inorganic hydroxyapatite, non-collagenous, avascular, and completely acellular because ameloblasts are lost once amelogenesis concludes and the tooth erupts. Consequently, mature enamel lacks residual ameloblasts and cannot undergo cellular remodeling or regeneration, explaining why childhood fluorosis bands remain lifelong in the crown. The outer aprismatic surface layer is the most tempting distractor because clinicians often assume enamel is prismatic throughout; in fact, intact outer enamel frequently bears a rodless layer that etches with less roughness than underlying radial prisms.",
    why: ["Human enamel consists of keyhole-shaped hydroxyapatite prisms whose decussating courses in deep inner enamel produce horizontal Hunter-Schreger bands.","Correct. Once amelogenesis ends and the tooth erupts, ameloblasts are lost, leaving mature enamel acellular and unable to remodel developmental defects such as fluorosis.","Rhythmic enamel secretion produces longer-period growth lines—the striae of Retzius—that terminate externally on the crown as wavy perikymata ridges.","Sound outer surface enamel frequently includes a prism-free aprismatic layer that develops less surface roughness upon acid etching than underlying radial prismatic enamel."],
    cue: "Mature enamel (~96% HA) loses ameloblasts at eruption and cannot remodel—so developmental fluorosis stays for life under an etch-resistant aprismatic coat.",
    refs: ["EDP-1","EDP-3"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "enamel-amelogenesis-structure",
    sec: "anat-tooth-dev-hist",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0151",
    phase: "dx",
    pbox: {"patient":"29-year-old woman","cc":"\"My upper right molar has been sensitive to cold drinks and sweets for 6 weeks.\"","hx":["Mild intermittent asthma managed with as-needed albuterol","No prior restorations on tooth 3 and no known drug allergies","Daily sparkling water intake"],"findings":["Tooth 3 has a deep, unrestored occlusal carious lesion approaching the mesiobuccal pulp horn","Brief, non-lingering cold response and no percussion tenderness on tooth 3","Periapical radiograph shows deep occlusal radiolucency near the mesiobuccal pulp horn with intact lamina dura"]},
    stem: "Given the vital pulp status beneath deep caries in tooth 3, which histological feature specifically distinguishes reparative dentin from other forms of endogenous dentin?",
    choices: ["Continuous dentinal tubules produced by surviving original odontoblasts beneath an injury","Slow physiological dentin secreted after occlusal contact that narrows the pulp chamber","Unmineralized type I collagenous predentin bordering the odontoblasts prior to mineralization","Atubular matrix lacking odontoblast processes formed by odontoblast-like pulpal cells"],
    answer: 3,
    fixed: false,
    ex: "When severe caries or trauma kills original odontoblasts in a vital tooth, pulpal stem cells differentiate into odontoblast-like replacement cells to secrete reparative tertiary dentin. Because those replacement cells lack odontoblast processes around which tubules form, reparative dentin is structurally atubular and less permeable than physiological dentin. Continuous tubular dentin from surviving original odontoblasts is the most tempting distractor because it also represents localized tertiary dentin, specifically reactionary dentin formed under milder insults that spare the original odontoblasts.",
    why: ["Continuous tubular tertiary dentin secreted by surviving original odontoblasts beneath a milder insult is reactionary dentin rather than reparative dentin.","Slow physiological dentin deposited after eruption and occlusal contact that progressively narrows the pulp chamber and canal is secondary dentin, not reparative tertiary dentin.","Unmineralized type I collagenous predentin (15–20 µm thick) is the physiological precursor zone secreted continuously by odontoblasts before progressive mineralization.","Correct. When original odontoblasts die, pulpal stem cells give rise to replacement odontoblast-like cells that deposit reparative tertiary dentin lacking odontoblast processes, making it structurally atubular."],
    cue: "Reactionary = surviving original odontoblasts (tubular); Reparative = newly differentiated pulpal odontoblast-like cells (atubular); Secondary = slow lifelong chamber narrowing.",
    refs: ["EDP-4","EDP-6"],
    cc: "CC5",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "dentin-types-and-hybrid-layer",
    sec: "anat-tooth-dev-hist",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0152",
    phase: "dx",
    pbox: {"patient":"42-year-old man","cc":"\"My lower right back tooth has felt bruised when biting straight down for 2 weeks.\"","hx":["Essential hypertension controlled with lisinopril","History of nocturnal clenching","Occlusal composite restoration placed on tooth 30 three weeks ago"],"findings":["Heavy centric occlusal mark on the recent restoration of tooth 30","Normal 2 to 3 mm probing depths, physiologic mobility, and normal brief response to cold","Periapical radiograph shows intact lamina dura without periapical radiolucency"]},
    stem: "Which periodontal ligament fiber group constitutes the largest proportion of the ligament and primarily resists the vertical intrusive forces acting on tooth 30?",
    choices: ["Apical fibers radiating from the root apex into surrounding bone","Interradicular fibers extending from the furcation to septal bone","Transseptal fibers crossing the alveolar crest to link adjacent teeth","Oblique fibers inclined roughly 45 degrees toward the root surface"],
    answer: 3,
    fixed: false,
    ex: "The oblique fiber group accounts for approximately 70% of the periodontal ligament and runs at roughly a 45-degree angle toward the root, transferring vertical intrusive chewing loads into tension along mineralized Sharpey's fibers inserted in cementum and alveolar bone. Sustained abnormal compression alters periodontal blood flow to trigger osteoclastic resorption on the pressure side and osteoblastic deposition on the tension side. Interradicular fibers are a tempting distractor on a multirooted mandibular molar, yet they are confined to the furcation region rather than forming the bulk of the vertical load-bearing sling.",
    why: ["Apical fibers radiate around the root apex into surrounding socket bone and represent a minor localized group rather than the main ~70% vertical load-bearing bundle.","Interradicular fibers occur only in multirooted furcations connecting root furcation cementum to septal bone and do not make up the predominant ~70% intrusive-force group.","Transseptal fibers span across the alveolar crest to connect adjacent teeth mesiodistally rather than suspending the root against vertical intrusive forces.","Correct. Oblique alveolodental fibers make up roughly 70% of the periodontal ligament, incline approximately 45 degrees toward the root, and chiefly resist vertical intrusive masticatory forces."],
    cue: "Oblique PDL fibers = ~70% of the ligament at ~45°, suspending the tooth against vertical intrusive bite loads via Sharpey's fibers.",
    refs: ["PDL-5","PDL-6","PDL-7"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "pdl-fibers-and-mechanoreception",
    sec: "anat-perio-mucosa",
    hy: "Connects periodontal histology to clinical diagnosis and orthodontics: oblique fibers resist intrusive loads, mechanoreceptors localize percussion pain unlike pulp, and pressure-tension signaling remodels alveolar bone.",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0153",
    phase: "dx",
    pbox: {"patient":"54-year-old woman","cc":"\"My gums around my lower right implant have bled slightly when brushing for 3 weeks.\"","hx":["Hyperlipidemia managed with atorvastatin","Dental implant placed at site 30 four years ago","Non-smoker on 6-month hygiene recall"],"findings":["Mild marginal erythema and isolated bleeding on gentle probing (4 mm) around the site 30 implant","Adjacent natural tooth 29 displays firm pink gingiva, 2 mm probing depths, and no bleeding","Periapical radiograph shows stable crestal bone levels around both tooth 29 and the implant"]},
    stem: "Compared with the peri-implant mucosa at site 30, which attachment architecture specifically mediates healthy junctional epithelial adhesion to enamel on tooth 29?",
    choices: ["Internal basal lamina rich in laminin-332 and lacking type IV collagen, paired with Type I hemidesmosomes spanning apically to coronally","Internal basal lamina rich in laminin-332 and lacking type IV collagen, paired with Type I hemidesmosomes concentrated chiefly in the apical region","Internal basal lamina rich in type IV collagen, perlecan, and nidogen, paired with Type I hemidesmosomes spanning apically to coronally","Internal basal lamina rich in type IV collagen, perlecan, and nidogen, paired with Type I hemidesmosomes concentrated chiefly in the apical region"],
    answer: 0,
    fixed: false,
    ex: "Healthy natural junctional epithelium is a non-keratinized epithelium bordered by two distinct basal laminae: the enamel-facing internal basal lamina lacks type IV collagen, perlecan, and nidogen and consists almost entirely of laminin-332. Keratinocytes adhere to this internal basal lamina via Type I hemidesmosomes (integrin alpha6-beta4, collagen XVII, BP230, plectin, and CD151) distributed apically to coronally along the tooth surface—unlike peri-implant junctional epithelium, where hemidesmosomes are sparser and concentrated chiefly in the apical region. Pairing apical-to-coronal Type I hemidesmosomes with a type IV collagen-, perlecan-, and nidogen-rich internal basal lamina is the closest trap because those classic components define the external basal lamina facing gingival connective tissue rather than the enamel-facing internal basal lamina.",
    why: ["Correct. On a natural tooth, the enamel-facing internal basal lamina lacks type IV collagen, perlecan, and nidogen, consists almost entirely of laminin-332, and anchors junctional epithelium via Type I hemidesmosomes spanning apically to coronally.","Although the tooth-facing internal basal lamina is enriched in laminin-332 and lacks type IV collagen, hemidesmosomes concentrated chiefly in the apical region characterize peri-implant mucosa rather than the full apical-to-coronal attachment on natural teeth.","Although Type I hemidesmosomes span apically to coronally on natural teeth, type IV collagen, perlecan, and nidogen compose the external basal lamina bordering gingival connective tissue rather than the enamel-facing internal basal lamina.","Type IV collagen, perlecan, and nidogen define the connective-tissue-facing external basal lamina rather than the enamel-facing internal basal lamina, and chiefly apical hemidesmosomes describe peri-implant junctional epithelium rather than a natural tooth."],
    cue: "Natural tooth JE: Laminin-332 internal BL (no collagen IV/perlecan/nidogen) + apical-to-coronal Type I hemidesmosomes; implant JE = sparser, chiefly apical HDs.",
    refs: ["PDL-2","PDL-3","PDL-4"],
    cc: "CC5",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "junctional-epithelium-attachment",
    sec: "anat-perio-mucosa",
    checked: R4
  },
  { ...BASE,
    id: "b-anat-0154",
    phase: "dx",
    pbox: {"patient":"47-year-old woman","cc":"\"My lower left gumline has looked slightly receded with cold sensitivity for 5 months.\"","hx":["Migraine headaches managed with sumatriptan as needed","Vigorous horizontal toothbrushing with a medium-bristle brush","No history of periodontitis or smoking"],"findings":["2 mm facial gingival recession exposing the cervical root surface of tooth 21","Probing depths are 2 mm with no bleeding on probing","Periapical radiograph shows an intact radiopaque lamina dura and poorly demarcated root cementum against dentin"]},
    stem: "Which cementum subtype normally covers the cervical and middle two-thirds of the root of tooth 21 to provide primary periodontal ligament attachment?",
    choices: ["Cellular mixed stratified cementum","Acellular extrinsic fiber cementum","Acellular afibrillar cementum","Cellular intrinsic fiber cementum"],
    answer: 1,
    fixed: false,
    ex: "Acellular extrinsic fiber cementum covers the coronal and middle two-thirds of the root surface (50 to 200 micrometers thick) with a cell-free mineralized matrix densely packed with radially oriented Sharpey's fibers that anchor the periodontal ligament to the alveolar bone proper (lamina dura). Because cementum is avascular and slightly less mineralized than dentin, the two root tissues are difficult to distinguish on radiographs. Cellular mixed stratified cementum is the most tempting distractor, yet it lines the apical root third and furcations rather than the cervical two-thirds.",
    why: ["Cellular mixed stratified cementum typically covers the apical root third and furcation areas, combining extrinsic PDL fibers with intrinsic fibers around entrapped cementocytes.","Correct. Acellular extrinsic fiber cementum lines the cervical and middle two-thirds of the root and provides primary tooth anchorage through dense Sharpey's fiber insertions.","Acellular afibrillar cementum forms a thin (~15 micrometer) band along the cementoenamel junction lacking both cementoblasts and collagen fibers, so it does not anchor PDL bundles.","Cellular intrinsic fiber cementum contains entrapped cementocytes in lacunae in apical and repair zones for occlusal positional adaptation rather than primary cervical attachment."],
    cue: "Coronal/mid 2/3 = Acellular extrinsic (Sharpey's anchor); Apical 1/3 + furcations = Cellular (cementocytes, repair); CEJ = Acellular afibrillar (no collagen).",
    refs: ["PDL-9","PDL-10","PDL-11"],
    cc: "CC3",
    fk: "FK1",
    cog: 1,
    diff: 1,
    concept: "cementum-and-alveolar-bone",
    sec: "anat-perio-mucosa",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0155",
    phase: "dx",
    fmt: "except",
    pbox: {"patient":"68-year-old man","cc":"\"My lower denture has been rubbing a tender spot on my left cheek fold for 3 weeks.\"","hx":["Type 2 diabetes mellitus controlled with metformin","Hypertension controlled with amlodipine","Complete maxillary and mandibular dentures worn for 6 years"],"findings":["Localized erythema along the left mandibular buccal vestibule corresponding to an overextended denture flange","Hard palate, soft palate, ventral tongue, floor of mouth, and retromolar pad appear intact without ulceration","No palpable cervical lymphadenopathy"]},
    stem: "Each of the following intraoral sites is covered by non-keratinized lining mucosa EXCEPT one. Which is the EXCEPTION?",
    choices: ["Ventral tongue","Retromolar pad","Hard palate","Soft palate"],
    answer: 2,
    fixed: false,
    ex: "The hard palate—together with the free and attached gingiva—is covered by keratinized, immobile masticatory mucosa anchored directly or via a fibrous submucosa to underlying periosteum to resist chewing abrasion, which also gives it the lowest transmucosal permeability compared with buccal and thin sublingual mucosa. The retromolar pad is the most tempting distractor because clinicians often confuse it with the keratinized pear-shaped pad; however, the retromolar pad itself consists of freely movable, non-keratinized mucosa overlying loose glandular connective tissue. Both the ventral tongue and soft palate are classic flexible non-keratinized lining mucosa sites.",
    why: ["The ventral surface of the tongue is covered by thin, movable, non-keratinized lining mucosa over a loose connective-tissue submucosa.","The retromolar pad is freely movable, non-keratinized mucosa over loose glandular tissue posterior to the retromolar papilla, distinct from the keratinized pear-shaped pad.","Correct. The hard palate is covered by keratinized, immobile masticatory mucosa with a dense collagenous lamina propria adapted to high masticatory load.","The soft palate is covered by flexible, movable, non-keratinized lining mucosa lacking a keratinized horny surface layer."],
    cue: "Masticatory (keratinized, immobile, low permeability) = Hard palate + Gingiva; Retromolar pad = non-keratinized (pear-shaped pad = keratinized scar).",
    refs: ["MUC-2","MUC-3","MUC-5","CDN-6"],
    cc: "CC3",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "oral-mucosa-types-and-permeability",
    sec: "anat-perio-mucosa",
    checked: R1x1
  },
  { ...BASE,
    id: "b-anat-0156",
    phase: "plan",
    pbox: {"patient":"33-year-old man","cc":"\"My lower right back tooth has been throbbing after hot coffee for 10 days.\"","hx":["No systemic medical conditions or daily medications","East Asian ancestry","Occasional ibuprofen for dental discomfort"],"findings":["Tooth 30 has deep recurrent distal caries with lingering pain to thermal testing and mild tenderness to percussion","Pre-operative limited-field CBCT demonstrates a supernumerary radix entomolaris alongside the usual mesial and distal roots","Periodontal probing depths are within normal limits"]},
    stem: "To prevent persistent canal infection during access preparation and instrumentation of tooth 30, where should the clinician search for the additional root canal orifice?",
    choices: ["Mesiobuccal to the primary mesial orifice","Between the mesiobuccal and mesiolingual canals","Along a 180-degree buccally convex fused root","Distolingual to the primary distal root canal"],
    answer: 3,
    fixed: false,
    ex: "A radix entomolaris is a supernumerary third root on a mandibular molar—most frequently a mandibular first molar, with prevalence varying strongly by ancestry—positioned distolingually, so failing to locate and disinfect a distolingual canal leads to endodontic failure. Searching mesiobuccally is the most tempting distractor because a supernumerary mesiobuccal root is termed a radix paramolaris rather than entomolaris. A canal between the mesiobuccal and mesiolingual orifices represents a middle mesial canal within the mesial root, whereas a 180-degree buccally convex fused root characterizes a C-shaped mandibular second molar.",
    why: ["A supernumerary root located mesiobuccally on a mandibular molar is a radix paramolaris, not a radix entomolaris.","An extra orifice positioned between the mesiobuccal and mesiolingual canals represents a middle mesial canal inside the mesial root, not a separate distolingual root.","A single fused root forming a 180-degree buccally convex arc from partial Hertwig's epithelial root sheath fusion characterizes a C-shaped canal, most common in mandibular second molars.","Correct. Radix entomolaris is an accessory distolingual root whose canal orifice lies distolingual to the primary distal canal and must be located to avoid persistent infection."],
    cue: "Entomolaris = distoLingual ('ento' = inside/lingual); Paramolaris = mesioBuccal ('para' = beside/buccal); C-shaped = mandibular 2nd molar.",
    refs: ["MRP-6","MRP-7","MRP-8"],
    cc: "CC33",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "molar-root-canal-variants",
    sec: "anat-eruption-morph",
    hy: "Highest-yield endodontic root morphology: MB2 in maxillary first molars, distolingual radix entomolaris in mandibular first molars, and C-shaped canals in mandibular second molars.",
    checked: R1x2
  },
  { ...BASE,
    id: "b-anat-0157",
    phase: "dx",
    pbox: {"patient":"12-month-old girl","cc":"\"Her front baby teeth have all come in, and we want to know which teeth to expect next.\"","hx":["Full-term uncomplicated delivery with normal weight and height percentiles","No chronic medical conditions or regular medications","Parents brush her teeth twice daily with a smear of fluoridated toothpaste"],"findings":["All eight maxillary and mandibular primary central and lateral incisors are fully erupted","Posterior alveolar ridges are smooth and healthy with no other emerged teeth","Oral mucosa and labial frenum appear normal"]},
    stem: "Which sequence represents the typical emergence order of the remaining primary teeth from earliest to latest?",
    choices: ["Primary canine, primary first molar, primary second molar","Primary first molar, primary second molar, primary canine","Primary first molar, primary canine, primary second molar","Primary canine, primary second molar, primary first molar"],
    answer: 2,
    fixed: false,
    ex: "Primary tooth eruption commonly starts around 6 months and spans broadly from 4 to 36 months of age across populations, usually proceeding in A-B-D-C-E order. After the central and lateral incisors emerge, the primary first molars typically appear next, followed by the primary canines and finally the primary second molars. Listing the primary canine ahead of the primary first molar (A-B-C-D-E) is the most tempting distractor because parents and students intuitively expect strict anterior-to-posterior emergence.",
    why: ["Primary first molars normally emerge ahead of primary canines rather than following a strict anterior-to-posterior A-B-C-D-E sequence.","Primary canines normally emerge between the primary first molars and the primary second molars rather than after the second molars.","Correct. Primary teeth typically emerge in A-B-D-C-E order, so after central and lateral incisors, the remaining teeth appear as primary first molar, primary canine, and primary second molar.","Primary first molars typically precede both primary canines and primary second molars, while primary second molars emerge last."],
    cue: "Primary teeth erupt A-B-D-C-E across ~4 to 36 months: after incisors, primary first molars ('D') precede canines ('C') and second molars ('E').",
    refs: ["ERP-3","DEV-1"],
    cc: "CC19",
    fk: "FK1",
    cog: 1,
    diff: 1,
    concept: "eruption-follicle-and-sequence",
    sec: "anat-eruption-morph",
    checked: R2
  },
  { ...BASE,
    id: "b-anat-0158",
    phase: "dx",
    pbox: {"patient":"12-day-old newborn girl","cc":"\"Our baby was born with a lower front tooth, and we want to know whether it should be removed.\"","hx":["Full-term uncomplicated delivery with normal weight gain","Breastfeeding well without maternal discomfort","No family history of craniofacial or dental syndromes"],"findings":["One minimally mobile incisor is erupted in the anterior mandibular ridge","No other erupted teeth are present in either arch","Ventral tongue and surrounding alveolar mucosa are intact without ulceration"]},
    stem: "Which clinical statement most accurately guides parent counseling regarding this erupted tooth?",
    choices: ["It is a neonatal tooth and typically represents a normal primary tooth","It is a natal tooth and typically represents a normal primary tooth","It is a natal tooth and typically represents a supernumerary tooth","It is a neonatal tooth and typically represents a supernumerary tooth"],
    answer: 1,
    fixed: false,
    ex: "A tooth already present at birth is termed a natal tooth, whereas one emerging after delivery during the opening 30 postnatal days is a neonatal tooth. Because at least 90% of natal and neonatal teeth represent normal primary teeth—most commonly mandibular incisors—rather than supernumerary teeth, recognizing this identity guides conservative parent counseling when the tooth is stable, asymptomatic, and free of ulceration. Classifying the tooth as a neonatal tooth is the closest trap because the infant is being examined at 12 days of age, yet terminology depends on when the tooth erupted (at birth) rather than the age at clinical evaluation.",
    why: ["Although at least 90% of early-erupting infant teeth represent normal primary teeth (most frequently mandibular incisors), a tooth already visible at birth is classified as a natal tooth rather than a neonatal tooth, which erupts after delivery during the opening 30 postnatal days.","Correct. A tooth already erupted at birth is a natal tooth, and at least 90% of natal and neonatal teeth represent normal primary teeth (most commonly mandibular incisors) rather than supernumerary teeth.","Although a tooth present at delivery is correctly classified as a natal tooth, at most 10% of natal and neonatal teeth are supernumerary, whereas at least 90% represent normal primary teeth.","A tooth already visible at birth is a natal tooth rather than a neonatal tooth (which emerges after delivery during the opening 30 postnatal days), and at most 10% of natal and neonatal teeth are supernumerary rather than normal primary teeth."],
    cue: "Natal = present AT birth; Neonatal = first 30 days; >=90% are normal primary teeth (most commonly mandibular incisors), NOT supernumerary teeth.",
    refs: ["ERP-7","TDV-11"],
    cc: "CC19",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "eruption-anomalies-natal-ectopic",
    sec: "anat-eruption-morph",
    checked: R3
  },
  { ...BASE,
    id: "b-anat-0159",
    phase: "plan",
    fmt: "least",
    pbox: {"patient":"44-year-old woman","cc":"\"Several of my back crowns are leaking and tender when I chew, and I want to save these teeth.\"","hx":["Controlled hypertension managed with lisinopril; no drug allergies","Full-coverage crowns placed on maxillary right and mandibular left premolars 12 years ago","No prior root canal therapy on any premolar"],"findings":["Teeth 4, 5, 20, and 21 each have deep recurrent caries beneath defective crown margins and require root canal therapy","All four premolars test negative to cold refrigerant and exhibit mild percussion tenderness","Periapical radiographs show deep coronal radiolucencies beneath crown margins on teeth 4, 5, 20, and 21 without clearly distinguishable multiple root canals"]},
    stem: "When planning endodontic access across teeth 4, 5, 20, and 21, which tooth is LEAST likely to contain more than one root canal?",
    choices: ["Maxillary right first premolar","Maxillary right second premolar","Mandibular left first premolar","Mandibular left second premolar"],
    answer: 3,
    fixed: false,
    ex: "Pooled CBCT meta-analysis across permanent premolars shows that mandibular second premolars have the highest single-canal prevalence (~90.3%, predominantly Vertucci Type I) and therefore the lowest probability (~9.7%) of containing more than one root canal. The mandibular first premolar is the most tempting distractor because both mandibular premolars are predominantly single-rooted (>80%), yet mandibular first premolars show a lower single-canal rate (~78.3%) and a meaningfully higher rate of additional canals, occasional C-shaped canals, or Tomes' roots. Both maxillary premolars harbor two canals far more often (~87.2% in maxillary first premolars and ~48.3% in maxillary second premolars).",
    why: ["Maxillary first premolars have two root canals in roughly 87.2% of teeth (most commonly Vertucci Type IV), making tooth 5 the most likely of the four premolars to harbor multiple canals.","Although usually single-rooted (>80%), maxillary second premolars show nearly equal rates of one canal (~51.4%) and two canals (~48.3%), far more multi-canal anatomy than mandibular second premolars.","Mandibular first premolars have a lower single-canal prevalence (~78.3%) than mandibular second premolars and carry a greater likelihood of extra canals, C-shaped anatomy, or Tomes' roots.","Correct. Mandibular second premolars have the highest single-canal prevalence (~90.3%, mostly Vertucci Type I) and therefore the lowest likelihood of containing more than one root canal among the four premolars."],
    cue: "Multi-canal (>=2 canals) prevalence across premolars: Max PM1 (~87%) > Max PM2 (~48%) > Mand PM1 (~22%) > Mand PM2 (~10%, ~90% single canal).",
    refs: ["MRP-2","MRP-3"],
    cc: "CC33",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "premolar-canal-morphology",
    sec: "anat-eruption-morph",
    checked: R3
  },
  { ...BASE,
    id: "b-anat-0160",
    phase: "dx",
    pbox: {"patient":"16-year-old girl","cc":"\"My upper right front tooth has looked twice as wide as my left one for the past 8 years.\"","hx":["No chronic medical conditions or regular medications","No history of anterior dental trauma or permanent tooth extractions","No family history of congenitally missing teeth"],"findings":["Maxillary left quadrant contains seven erupted permanent teeth from central incisor through second molar","Maxillary right anterior segment shows a wide bifid incisor crown with a shallow labial groove","Counting this double crown as one tooth yields six permanent teeth in the right quadrant through the second molar, with no separate right lateral incisor on panoramic radiography"]},
    stem: "Which developmental anomaly best accounts for this clinical and radiographic presentation?",
    choices: ["Fusion","Gemination","Hypodontia","Mesiodens"],
    answer: 0,
    fixed: false,
    ex: "A complete permanent quadrant excluding third molars contains seven teeth from central incisor through second molar. When a wide bifid double tooth is counted as one unit and the quadrant total falls one tooth short (six instead of seven, with no separate lateral incisor), the findings identify fusion—the partial merging of two adjacent developing tooth germs. Gemination is the most tempting distractor because it also creates a wide bifid crown, yet gemination arises from partial twinning of a single germ and preserves the normal tooth count (seven through the second molar) when the double tooth is counted as one.",
    why: ["Correct. Fusion is the partial merging of two developing tooth germs, leaving the quadrant one tooth short of the normal seven-tooth complement (through the second molar) when the double tooth is counted as one.","Gemination reflects partial twinning of a single developing tooth germ, which leaves the quadrant tooth count normal (seven through the second molar) when the double tooth is counted as one.","Hypodontia reflects congenital tooth absence from failed initiation (commonly affecting maxillary lateral incisors), which reduces tooth count but does not produce a wide bifid double crown.","A mesiodens is the most common supernumerary tooth, located between the maxillary central incisors, and increases total tooth count rather than leaving a quadrant one tooth short."],
    cue: "Count the double tooth as 1: Fusion = 1 short (2 germs merged); Gemination = normal count (1 germ partially twinned).",
    refs: ["MRP-1","MRP-12","TDV-11"],
    cc: "CC19",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "developmental-tooth-anomalies",
    sec: "anat-eruption-morph",
    checked: R2
  },
 {
   id: 'b-anat-0162',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 34 years old',
     cc: '"Food tastes flat on my front right tongue." (3 weeks)',
     hx: [
       'Right middle-ear surgery 4 weeks ago',
       'Seasonal rhinitis; no drug allergies',
       'Composite on tooth 19'
     ],
     findings: [
       'BP 118/76 mmHg, pulse 68/min',
       'Symmetric smile and eye closure',
       'Normal posterior tongue taste'
     ]
   },
   stem: 'Given selective injury to the nerve traversing the middle ear, which additional ipsilateral finding is expected?',
   choices: [
     'Absent anterior touch; reduced submandibular saliva',
     'Intact anterior touch; reduced submandibular saliva',
     'Intact anterior touch; reduced lacrimal tearing',
     'Absent posterior touch; reduced parotid saliva'
   ],
   answer: 1,
   fixed: false,
   ex: 'Isolated flat taste on the front right tongue after right middle-ear surgery with preserved facial movement points to injury of the chorda tympani (CN VII) before it unites beneath the lateral pterygoid muscle with the mandibular lingual nerve. Because chorda tympani carries anterior two-thirds taste and preganglionic parasympathetic fibers to the submandibular ganglion—without general tactile fibers—tactile sensation stays intact while submandibular and sublingual watery salivation falls. Absent anterior touch with reduced submandibular saliva is the most tempting trap, yet that pattern requires a distal lingual nerve lesion occurring after the two nerves have already merged.',
   why: [
     'Reflects a lingual nerve injury distal to its junction with chorda tympani, where both CN V3 general tactile fibers and hitchhiking CN VII fibers are disrupted together rather than chorda tympani alone in the middle ear.',
     'Correct. Within the middle ear, chorda tympani has not yet joined the lingual nerve, so selective injury spares anterior-tongue tactile sensation (CN V3) while disrupting parasympathetic drive via the submandibular ganglion to the submandibular and sublingual glands.',
     'Confuses chorda tympani with the greater petrosal nerve, which exits CN VII earlier at the geniculate ganglion to synapse in the pterygopalatine ganglion and stimulate lacrimal gland tearing.',
     'Confuses chorda tympani with the glossopharyngeal nerve (CN IX), which supplies both taste and general sensation to the posterior third of the tongue and relays parotid parasympathetic fibers through the otic ganglion.'
   ],
   cue: 'Middle-ear chorda tympani lesion = lost front 2/3 taste + dry submandibular/sublingual glands, with CN V3 touch spared.',
   refs: [
     'FAC-4',
     'FAC-5',
     'FAC-3',
     'CNV-11',
     'CNV-8',
     'CNX-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC33',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'chorda-tympani-hitchhike',
   sec: 'anat-cn-v-vii',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0163',
   lec: 'anat',
   type: 'mcq',
   fmt: 'not',
   pbox: {
     patient: 'Female, 29 years old',
     cc: '"My left jaw hurts and I can barely open wide." (4 days)',
     hx: [
       'Mild iron-deficiency anemia; oral iron',
       'Unrestored caries on tooth 18',
       'No drug allergies'
     ],
     findings: [
       'Temp 38.5 °C, BP 124/76 mmHg, pulse 96/min',
       'Maximal opening 16 mm; left ramus swelling',
       'CT: fluid inside the left masticator space'
     ]
   },
   stem: 'Which masticatory muscle lies inside this enclosed compartment yet does NOT contribute to its investing fascial boundary?',
   choices: [
     'Masseter',
     'Temporalis',
     'Lateral pterygoid',
     'Medial pterygoid'
   ],
   answer: 2,
   fixed: false,
   ex: 'When trismus blocks intraoral examination, CT maps odontogenic spread inside the masticator space, which accounts for 82% of deep neck infections in published CT series. The investing cervical fascia splits around the mandibular ramus: its medial leaflet runs inward behind the medial pterygoid muscle to reach the skull base near foramen ovale, whereas its lateral leaflet wraps across the masseter, zygomatic arch, and temporalis. Only the lateral pterygoid sits completely within this compartment without forming part of that encasing fascia; the medial pterygoid is a tempting distractor because it lies deeply inside the jaw, yet its deep aspect directly anchors the inner fascial leaf.',
   why: [
     'The masseter is directly covered by the outer leaf of the superficial layer of deep cervical fascia before that layer attaches to the zygomatic arch.',
     'The temporalis is encased superiorly by the continuation of the outer investing fascial leaf ascending above the zygomatic arch toward the parietal skull.',
     'Correct. Among the four muscles of mastication housed in the masticator space, the lateral pterygoid lies wholly inside the compartment without contributing to its investing fascial walls.',
     'The medial pterygoid directly borders the inner leaf of the split investing fascia, which courses along its deep surface to reach the skull base medial to foramen ovale.'
   ],
   cue: 'Masticator SLDCF walls: medial leaf = medial pterygoid; lateral leaf = masseter + temporalis; lateral pterygoid floats free inside.',
   refs: [
     'MUS-7',
     'FSP-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'masticator-space-contents',
   sec: 'anat-mastication-tmj',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0164',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 58 years old',
     cc: '"My jaw swelled, and now my chest hurts to breathe." (6 days)',
     hx: [
       'Type 2 diabetes; metformin',
       'Severe caries on tooth 31; no drug allergies',
       'Former smoker'
     ],
     findings: [
       'Temp 39.1 °C, BP 96/62 mmHg, pulse 124/min',
       'Right neck fullness and muffled voice',
       'CT: fluid behind retropharyngeal plane into posterior mediastinum'
     ]
   },
   stem: 'What definitive treatment is most commonly required for this life-threatening complication?',
   choices: [
     'Cervicotomy, thoracotomy, and systemic aerobic and anaerobic antibiotics',
     'Cervicotomy alone with systemic aerobic and anaerobic antibiotics',
     'Systemic aerobic and anaerobic antibiotic therapy with close observation',
     'Intraoral extraction, drainage, and oral broad-spectrum antibiotic therapy'
   ],
   answer: 0,
   fixed: false,
   ex: 'Mandibular molar infection tracking posterior to the retropharyngeal plane into the posterior mediastinum indicates breach of the alar fascia into the danger space, producing descending necrotizing mediastinitis. Because this lethal complication carries a 25–40% mortality rate, most cases require combined surgical drainage through both cervicotomy and thoracotomy paired with systemic antibiotics covering both aerobic and anaerobic bacteria. Cervicotomy alone with systemic antibiotics is the most tempting wrong option, yet neck drainage cannot adequately access infection that has descended through the danger space into the posterior mediastinum.',
   why: [
     'Correct. Descending necrotizing mediastinitis tracking via the danger space usually originates from mandibular molars and requires both cervicotomy and thoracotomy plus systemic aerobic and anaerobic antibiotics in most cases.',
     'Draining only the neck fails to evacuate infected fluid that has already tracked down the danger space past the T1–T6 limit of the true retropharyngeal space into the thorax.',
     'Medical therapy without operative evacuation is inadequate for descending necrotizing mediastinitis, which carries 25–40% mortality and requires surgical drainage in most cases.',
     'Local intraoral care and oral antibiotics cannot control deep cervical spread or posterior mediastinal invasion across the alar fascia into the danger space.'
   ],
   cue: 'Danger space descending necrotizing mediastinitis (25–40% mortality) = cervicotomy + thoracotomy + systemic aerobic/anaerobic antibiotics.',
   refs: [
     'FSP-4',
     'FSP-5',
     'ODI-13'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK6',
   cog: 3,
   diff: 3,
   concept: 'parapharyngeal-danger-spread',
   sec: 'anat-fascial-spaces',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0165',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 42 years old',
     cc: '"My lower left side tooth zings in cold air." (6 weeks)',
     hx: [
       'Gum recession from brushing',
       'Hypothyroidism; levothyroxine',
       'No allergies'
     ],
     findings: [
       'BP 116/72 mmHg, pulse 70/min',
       'Tooth 21: exposed dentin, no caries',
       'Air blast: sharp pain; heat: mild ache'
     ]
   },
   stem: 'Which mechanism best explains why air evaporation or cold triggers stronger pain than heat in this tooth?',
   choices: [
     'Inward dentinal fluid flow excites A-delta endings more strongly than outward flow',
     'Rapid temperature change reaches the pulp directly to stimulate myelinated A-delta fibers',
     'Outward dentinal fluid flow excites A-delta endings more strongly than inward flow',
     'Hypermineralized peritubular dentin conducts heat directly to deeper unmyelinated C fibers'
   ],
   answer: 2,
   fixed: false,
   ex: 'Under the hydrodynamic theory of dentin sensitivity, evaporative air blasts, cooling, and osmotic sweets draw fluid outward through open dentinal tubules, producing mechanical forces that excite superficial A-delta fibers before temperature shifts reach the pulp. Across both human and animal experiments, outward fluid displacement stimulates A-delta afferents far more strongly and at lower threshold than heat-driven inward flow, explaining why blocking open tubules halts fluid movement and eases hypersensitivity. Inward fluid flow exciting A-delta endings more strongly is the most tempting error because it invokes the correct hydrodynamic framework and fiber type while reversing the directional sensitivity.',
   why: [
     'Reverses the hydrodynamic polarity: heat drives inward fluid displacement toward the pulp, which elicits a weaker response and requires a higher threshold than outward flow from cooling or evaporation.',
     'Contradicts hydrodynamic timing: rapid fluid shifts and hard-tissue deformation stimulate intradental A-delta endings mechanically before measurable thermal change penetrates to the pulp or dentinoenamel junction.',
     'Correct. Cooling and evaporative air blasts displace dentinal fluid outward toward the dentinoenamel junction, triggering superficial A-delta afferents more forcefully than inward flow from heating.',
     'Peritubular dentin is hypermineralized and lacks collagen, but dentin sensitivity relies on tubular fluid shifts firing superficial A-delta fibers rather than solid heat conduction to deep central C fibers.'
   ],
   cue: 'Hydrodynamic rule: cold/air pulls dentinal fluid outward—exciting A-delta fibers harder than heat pushing fluid inward.',
   refs: [
     'EDP-10',
     'EDP-8',
     'EDP-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'dentin-tubule-permeability',
   sec: 'anat-tooth-dev-hist',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0166',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 28 years old',
     cc: '"My left jaw hurts when I chew." (3 weeks)',
     hx: [
       'Nighttime clenching; occasional ibuprofen',
       'No ear infection or trauma',
       'No drug allergies'
     ],
     findings: [
       'BP 114/72 mmHg, pulse 68/min',
       'Left TMJ click and tenderness',
       'Normal otoscopy bilaterally'
     ]
   },
   stem: 'Which distribution of sensory receptors accurately reflects the innervated tissues of this joint?',
   choices: [
     'Ruffini endings occupy the disc and send pain to the mesencephalic nucleus',
     'Ruffini and Pacinian endings line the capsule; Golgi tendon organs occupy ligaments',
     'Pacinian corpuscles line the ligaments; free endings innervate the central articular disc',
     'Golgi tendon organs line the capsule and send pain to the principal nucleus'
   ],
   answer: 1,
   fixed: false,
   ex: 'Pain from TMJ disc displacement originates in surrounding innervated tissues rather than the central articular disc itself, because human cadaver evaluations found no nerve fibers inside the disc. Within the TMJ apparatus, Ruffini endings and Pacinian corpuscles reside in the joint capsule, Golgi tendon organs populate the associated ligaments, and A-delta and C-fiber free endings relay nociception to the spinal trigeminal nucleus. Placing Pacinian corpuscles in ligaments or free endings in the central disc is a tempting mix-up, yet it swaps capsule and ligament receptors and misattributes pain fibers to the uninnervated human disc.',
   why: [
     'Human cadaver studies identified no innervation within the articular disc itself, and the mesencephalic nucleus receives musculoskeletal proprioception rather than nociceptive pain signals.',
     'Correct. Joint capsule tissues contain Ruffini endings and Pacinian corpuscles, while joint ligaments contain Golgi tendon organs; A-delta and C fibers carry nociception to the spinal trigeminal nucleus.',
     'Reverses the receptor sites and misplaces pain fibers: Pacinian corpuscles inhabit the capsule rather than ligaments, and human cadaver evaluation detected no innervation inside the articular disc.',
     'Places Golgi tendon organs in the capsule instead of ligaments and assigns pain to the principal sensory nucleus, which processes innocuous mechanical touch rather than nociception.'
   ],
   cue: 'TMJ receptors: capsule = Ruffini + Pacinian; ligaments = Golgi tendon organs; human disc = no innervation; pain -> spinal V.',
   refs: [
     'JNT-3',
     'JNT-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'tmj-sensory-innervation',
   sec: 'anat-mastication-tmj',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0167',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 63 years old',
     cc: '"My left face suddenly feels odd." (2 days)',
     hx: [
       'Hypertension; lisinopril 10 mg daily',
       'Type 2 diabetes',
       'No drug allergies'
     ],
     findings: [
       'BP 158/90 mmHg, pulse 78/min',
       'Alert; normal speech and limb strength',
       'MRI: focal lesion confined to left spinal trigeminal nucleus'
     ]
   },
   stem: 'Which left-sided cranial nerve examination profile is most consistent with this lesion?',
   choices: [
     'Impaired light touch and corneal blink; preserved pain, heat, and proprioception',
     'Impaired jaw proprioception and corneal blink; preserved pain, heat, and touch',
     'Impaired pain, heat, and corneal blink; preserved light touch and proprioception',
     'Impaired jaw closing and pain; preserved light touch, heat, and proprioception'
   ],
   answer: 2,
   fixed: false,
   ex: 'The four trigeminal brainstem nuclei segregate sensory and motor duties cleanly: the spinal trigeminal nucleus processes pain, temperature, and chemical nociception as well as the V1 corneal afferent arc projecting through the reticular formation toward the facial motor neurons controlling orbicularis oculi. An isolated lesion there abolishes pain, thermal sensation, and the afferent blink reflex while leaving innocuous light touch (principal sensory nucleus), jaw proprioception (mesencephalic nucleus), and mastication (motor nucleus) intact. Impaired light touch with corneal blink loss is the most tempting trap because clinicians test the cornea with a cotton wisp, yet that afferent arc enters the spinal trigeminal nucleus rather than the principal sensory nucleus.',
   why: [
     'Confuses the principal sensory nucleus with the spinal trigeminal nucleus: innocuous light touch synapses in the principal nucleus, whereas corneal blink afferents and pain/temperature project to the spinal nucleus.',
     'Confuses the mesencephalic trigeminal nucleus (MeV), the sole central site housing primary proprioceptive cell bodies for jaw muscles, with the spinal trigeminal nucleus handling pain, temperature, and the blink arc.',
     'Correct. The spinal trigeminal nucleus mediates facial pain, thermal sensation, and the V1 afferent limb of the corneal blink reflex, sparing principal-nucleus light touch and MeV proprioception.',
     'Incorrectly bundles efferent jaw closing from the trigeminal motor nucleus with pain loss while preserving temperature sensation, even though both pain and thermal input share the spinal trigeminal nucleus.'
   ],
   cue: 'Spinal V = pain + temp + corneal blink arc; principal V = light touch; MeV = primary jaw proprioception; motor V = chewing.',
   refs: [
     'CNV-1',
     'JNT-4',
     'CNV-13'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'trigeminal-proprioception-nuclei',
   sec: 'anat-cn-v-vii',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0168',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 6 years old',
     cc: 'Mother reports, "His lower right baby tooth aches with cold drinks." (3 weeks)',
     hx: [
       'No medications or allergies',
       'Fluoridated water; plays soccer'
     ],
     findings: [
       'BP 98/60 mmHg, pulse 88/min',
       'Tooth S: occlusal caries, no parulis',
       'Radiograph: no furcation radiolucency'
     ]
   },
   stem: 'Why does tooth S face faster pulp involvement and thermal injury from occlusal caries than tooth 30?',
   choices: [
     'Shallower pulp horns sitting beneath thinner crown enamel and dentin',
     'Wider interradicular furcation floor lined by hypermineralized peritubular dentin',
     'Direct open continuity between occlusal pits and the underlying tooth bud',
     "Immature Raschkow's plexus lowering the thermal threshold of pulpal C fibers"
   ],
   answer: 0,
   fixed: false,
   ex: 'Compared with permanent teeth such as tooth 30, primary teeth like tooth S feature less enamel and dentin shielding their pulpal tissue along with shallower pulp horns. Because the pulp lies closer to the exterior crown surface, carious bacteria traverse the hard tissues more quickly and cavity preparations carry greater risk of thermal injury. A wider furcation floor lined by peritubular dentin fails on two counts: primary molar furcation floors are thin rather than wide, and peritubular dentin lines individual dentinal tubules rather than forming a furcal barrier.',
   why: [
     'Correct. Reduced coronal enamel and dentin thickness plus relatively superficial pulp horns place the primary pulp closer to the outer tooth surface, accelerating caries progression and thermal risk.',
     'Contradicts primary molar anatomy and dentin histology: primary molar furcation floors are thin (not wide), and hypermineralized peritubular dentin forms collars lining tubules rather than coating a chamber floor.',
     'Primary pulp chambers do not connect directly from occlusal pits to the permanent tooth bud; pathology reaches interradicular bone later via thin chamber floors and accessory canals after pulpal necrosis.',
     "Reverses pulpal innervation physiology: an immature Raschkow's plexus raises electrical thresholds in immature permanent teeth, and C fibers have higher excitation thresholds than A-delta fibers rather than lower ones."
   ],
   cue: 'Primary vs permanent crown: thinner enamel/dentin + superficial pulp horns = faster caries entry and thermal injury.',
   refs: [
     'MRP-10',
     'ERP-6',
     'EDP-8',
     'EDP-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 1,
   diff: 1,
   concept: 'primary-molar-furcation-pulp',
   sec: 'anat-eruption-morph',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0169',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 13 years old',
     cc: '"My upper front tooth looks different on my radiograph." (routine visit)',
     hx: [
       'Hit tooth 8 bicycling 5 years ago',
       'Tooth 8 erupted 6 years ago',
       'No medications or allergies'
     ],
     findings: [
       'BP 112/70 mmHg, pulse 72/min',
       'Tooth 8: intact; negative EPT',
       'Serial radiographs: tooth 8 stayed wide; tooth 9 closed'
     ]
   },
   stem: 'Which interpretation best explains the findings on tooth 8?',
   choices: [
     'Normal maturation; HERS needs 6 to 8 years after eruption to close',
     'Normal variant; absent stellate reticulum keeps the apical diaphragm wide open',
     'Hypoxic C-fiber loss; intact A-delta fibers sustain normal future apex closure',
     'Pulpal necrosis; arrested dentin formation stopped narrowing past closure'
   ],
   answer: 3,
   fixed: false,
   ex: "Permanent teeth typically emerge at roughly two-thirds root length, and Hertwig's epithelial root sheath (HERS) completes apical convergence about 2 to 3 years post-eruption. Because tooth 8 erupted 6 years ago (and was traumatized 1 year after emergence), failure to narrow its pulp chamber and close its apex while contralateral tooth 9 matured normally signals pulpal necrosis—since cessation of ongoing dentin deposition is a radiographic marker of necrosis. Waiting for 6 to 8 years post-eruption is the most tempting mistake, as it drastically overestimates the normal 2 to 3 year HERS closure interval.",
   why: [
     'Overestimates the normal post-eruption closure window: HERS normally converges at the apex roughly 2 to 3 years after eruption, well before the 6 years elapsed for tooth 8.',
     'Misinterprets normal root embryology: HERS always lacks stellate reticulum and stratum intermedium (preventing root enamel), yet it still induces radicular odontoblasts to form dentin and close the apex.',
     'Reverses pulpal hypoxia tolerance and misstates nerve function: unmyelinated C fibers survive hypoxia longer than thick myelinated A-delta fibers, and nerves do not maintain normal apex closure after pulp death.',
     'Correct. With 6 years elapsed post-eruption and trauma 1 year after eruption, halted secondary dentin deposition and absent narrowing relative to tooth 9 are radiographic signs of pulpal necrosis.'
   ],
   cue: 'HERS closes 2–3 years post-eruption; past that window, halted dentin narrowing vs the contralateral tooth = pulpal necrosis.',
   refs: [
     'ERP-6',
     'EDP-6',
     'TDV-8',
     'EDP-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'hers-root-open-apex',
   sec: 'anat-tooth-dev-hist',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0170',
   lec: 'anat',
   type: 'mcq',
   fmt: 'except',
   pbox: {
     patient: 'Female, 48 years old',
     cc: '"My right forehead is numb and my eye aches." (2 weeks)',
     hx: [
       'Controlled hypertension; amlodipine',
       'No recent trauma or dental surgery',
       'No drug allergies'
     ],
     findings: [
       'BP 130/80 mmHg, pulse 74/min',
       'Numb right forehead and upper eyelid; absent bilateral blink on right corneal touch',
       'Intact cheek, upper lip, palate, chin, and bite force'
     ]
   },
   stem: 'Each of the following structures also traverses the skull-base opening carrying the affected trigeminal division EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Abducens nerve (CN VI)',
     'Maxillary nerve (CN V2)',
     'Trochlear nerve (CN IV)',
     'Superior ophthalmic vein'
   ],
   answer: 1,
   fixed: false,
   ex: 'Numbness of the forehead and upper eyelid with an absent bilateral blink upon right corneal touch—while sparing the cheek, upper lip, palate, chin, and mastication—isolates a lesion of the purely sensory ophthalmic division (CN V1). That division traverses the superior orbital fissure together with cranial nerves III, IV, and VI plus the superior ophthalmic vein. The maxillary nerve (CN V2) is a tempting trap because it runs alongside V1 in the lateral wall of the cavernous sinus, yet it exits the skull separately through foramen rotundum into the pterygopalatine fossa.',
   why: [
     'Although CN VI travels through the center of the cavernous sinus rather than along its dural lateral wall, it exits anteriorly through the superior orbital fissure with CN V1.',
     'Correct. Despite sharing the lateral cavernous sinus wall with CN V1, the purely sensory maxillary division (CN V2) exits through foramen rotundum into the pterygopalatine fossa rather than the superior orbital fissure.',
     'The trochlear nerve (CN IV) exits the middle cranial fossa through the superior orbital fissure together with CN V1, CN III, CN VI, and the superior ophthalmic vein.',
     'The superior ophthalmic vein traverses the superior orbital fissure alongside CN V1 and cranial nerves III, IV, and VI.'
   ],
   cue: 'V1 + CN III, IV, VI + superior ophthalmic vein share the superior orbital fissure; V2 peels off through foramen rotundum.',
   refs: [
     'CNV-2',
     'CNV-3',
     'CNV-13'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'trigeminal-divisions-foramina',
   sec: 'anat-cn-v-vii',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0171',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 61 years old',
     cc: '"Sharp pain shoots along my right lower jaw." (2 years)',
     hx: [
       'Refractory right mandibular neuralgia',
       'Controlled hypertension; losartan',
       'No drug allergies'
     ],
     findings: [
       'BP 126/78 mmHg, pulse 72/min',
       'Planned percutaneous radiofrequency procedure at right foramen ovale',
       'Electrode placed posterolaterally to spare masticatory motor fibers'
     ]
   },
   stem: 'Which motor branch remains within the larger targeted division of CN V3?',
   choices: [
     'Buccal nerve',
     'Masseteric nerve',
     'Medial pterygoid nerve',
     'Mylohyoid nerve'
   ],
   answer: 3,
   fixed: false,
   ex: 'Near foramen ovale, cross-sectional area measures 10.25 mm² for the sensory-predominant posterior V3 division versus 8.11 mm² for the anterior division, so radiofrequency needles are directed posterolaterally to preserve chewing strength. Even so, the posterior division carries one motor branch—the mylohyoid nerve—alongside its sensory lingual, inferior alveolar, and auriculotemporal nerves. The medial pterygoid nerve is a tempting distractor, yet it arises off the undivided main V3 trunk just beneath foramen ovale, proximal to where V3 divides roughly 1 cm lower.',
   why: [
     'The buccal nerve is the sole sensory branch of the anterior division (supplying cheek mucosa and skin), not a motor nerve; buccinator movement is supplied by CN VII.',
     'The masseteric nerve arises from the smaller anterior motor-predominant division rather than the larger posterior division, reaching masseter through the mandibular notch.',
     'The medial pterygoid nerve splits off the main CN V3 trunk just inferior to foramen ovale, proximal to the bifurcation into anterior and posterior divisions.',
     'Correct. The posterior division carries the auriculotemporal, lingual, and inferior alveolar sensory nerves plus one motor branch, the mylohyoid nerve.'
   ],
   cue: 'V3 split ~1 cm below FO: trunk = medial pterygoid; anterior = motor except buccal (sensory); posterior = sensory except mylohyoid (motor).',
   refs: [
     'CNV-7',
     'CNV-6',
     'FAC-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'v3-motor-and-branching',
   sec: 'anat-cn-v-vii',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0172',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 38 years old',
     cc: '"I cut the right side of my upper lip and nose on a tree branch." (3 hours)',
     hx: [
       'No systemic conditions or drug allergies',
       'Last tetanus booster 4 years ago'
     ],
     findings: [
       'BP 122/76 mmHg; pulse 70 bpm',
       '2 cm laceration lateral to right nasal ala',
       'Right infraorbital block at the main foramen leaves upper-lip pain; forehead and mandible remain normal'
     ]
   },
   stem: 'Which variation causes the incomplete block, and through which opening did the parent trigeminal division leave the cranium?',
   choices: [
     'Accessory infraorbital foramen; foramen rotundum',
     'Accessory infraorbital foramen; superior orbital fissure',
     'Infraorbital plexus intertwining; foramen rotundum',
     'Infraorbital plexus intertwining; inferior orbital fissure'
   ],
   answer: 0,
   fixed: false,
   ex: 'The infraorbital nerve (V2) innervates the lower eyelid, nasal side, and upper lip after exiting the skull base via foramen rotundum, crossing the pterygopalatine fossa and inferior orbital fissure, and emerging at the infraorbital foramen. Separate accessory infraorbital foramina located several millimeters away can transmit nerve branches missed by anesthetic deposited solely at the main opening, leaving patchy upper-lip sensation. Pairing an accessory infraorbital foramen with the superior orbital fissure is the most tempting distractor, yet that fissure transmits ophthalmic division (V1) fibers serving the unaffected forehead rather than V2.',
   why: [
     'Correct. Accessory infraorbital foramina let sensory twigs bypass a block placed at the main foramen, and V2 leaves the skull base via foramen rotundum.',
     'Although an accessory infraorbital foramen explains persistent upper-lip sensation, the superior orbital fissure transmits V1 (forehead, cornea, upper eyelid) rather than V2.',
     'Although V2 exits via foramen rotundum, the infraorbital plexus—located roughly 22 mm below the foramen where V2 merges with buccal CN VII fibers—creates a surgical and filler risk rather than a separate bone exit causing block failure.',
     'Both parts fail: the infraorbital plexus reflects V2–CN VII intertwining rather than an accessory bony exit, and the inferior orbital fissure routes the infraorbital branch into the orbit instead of out of the cranium.'
   ],
   cue: 'Missed upper-lip patch after infraorbital block = accessory foramen; V2 exits the skull through foramen rotundum.',
   refs: [
     'CNV-2',
     'CNV-3',
     'CNV-4',
     'CNV-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC33',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'maxillary-ian-block-anatomy',
   sec: 'anat-cn-v-vii',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0173',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 32 years old',
     cc: '"The left side of my face suddenly stopped moving yesterday morning." (24 hours)',
     hx: [
       'Occasional migraines; takes combined oral contraceptives',
       'No trauma, ear drainage, or recent dental injections'
     ],
     findings: [
       'Blood pressure 118/72 mmHg; pulse 76 bpm; afebrile',
       'Left brow immobility, incomplete lid closure, and flattened nasolabial fold',
       'Left dry eye, hyperacusis, altered taste, and ear ache; no vesicles',
       'Limb strength and sensation are symmetric'
     ]
   },
   stem: 'Under CMAJ guidance, which management step is most appropriate?',
   choices: [
     'Activate emergency stroke protocol for central palsy',
     'Start oral corticosteroids with routine eye protection',
     'Order Lyme, sarcoidosis, and Guillain-Barré testing',
     'Defer corticosteroids until routine brain MRI clears'
   ],
   answer: 1,
   fixed: false,
   ex: 'Sudden unilateral upper- and lower-face weakness (immobile brow, incomplete lid closure, flattened nasolabial fold) paired with dry eye (greater petrosal nerve), hyperacusis (stapedius), altered anterior-tongue taste (chorda tympani), and periauricular pain without ear-canal vesicles—and normal limb strength—fits idiopathic Bell palsy rather than Ramsay Hunt syndrome or stroke. Diagnosis is clinical with no routine tests needed unless atypical, progressive, or unresolving; CMAJ recommends oral corticosteroids within 48 hours of onset (broader adult guidelines advise within 72 hours) plus routine eye protection (drops, ointment, patch, sunglasses) to prevent corneal abrasion, keratitis, or ulceration. Deferring steroids for a routine brain MRI is the closest distractor, yet unnecessary imaging delays early treatment during the recommended window.',
   why: [
     'A central upper motor neuron stroke spares forehead movement via bilateral cortical input and typically causes limb weakness, whereas complete left brow immobility with normal limbs indicates peripheral CN VII palsy.',
     "Correct. With presentation at 24 hours—well inside CMAJ's 48-hour threshold—idiopathic Bell palsy warrants prompt oral corticosteroids plus routine eye protection to safeguard the cornea.",
     'Testing for systemic causes such as sarcoidosis, Lyme disease, or Guillain-Barré syndrome applies to bilateral facial palsy rather than a typical unilateral presentation.',
     'Bell palsy is diagnosed clinically without routine neuroimaging unless presentation is atypical, progressive, accompanied by new symptoms, or fails to recover; waiting for MRI unnecessarily delays early corticosteroid therapy.'
   ],
   cue: 'Unilateral brow-included palsy without vesicles (24 h) = clinical Bell palsy; CMAJ steroids <=48 h + corneal protection.',
   refs: [
     'FAC-2',
     'FAC-6',
     'FAC-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK6',
   cog: 3,
   diff: 2,
   concept: 'umn-vs-lmn-facial-palsy',
   sec: 'anat-cn-v-vii',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0174',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 41 years old',
     cc: '"My left eye feels gritty after I was struck last week." (7 days)',
     hx: [
       'Blunt left periorbital injury from a tennis ball',
       'Mild seasonal allergies; no medications'
     ],
     findings: [
       'Blood pressure 120/76 mmHg; pulse 70 bpm',
       'Normal visual acuity, full eye motility, and intact occlusion',
       'Cotton wisp on left cornea produces no blink in either eye; right corneal touch produces brisk blinking bilaterally'
     ]
   },
   stem: 'Disruption of which limb and trigeminal brainstem nucleus best explains this asymmetric reflex?',
   choices: [
     'Left facial nerve (efferent); trigeminal spinal nucleus',
     'Left facial nerve (efferent); mesencephalic trigeminal nucleus',
     'Left ophthalmic nerve (afferent); trigeminal spinal nucleus',
     'Left ophthalmic nerve (afferent); mesencephalic trigeminal nucleus'
   ],
   answer: 2,
   fixed: false,
   ex: 'In the corneal blink reflex, gentle corneal touch stimulates ophthalmic (V1) nasociliary sensory afferents that synapse in the trigeminal spinal nucleus, communicate across the reticular formation with the facial motor nucleus, and exit through CN VII motor efferents to contract orbicularis oculi bilaterally. Brisk bilateral blinking when touching the right cornea confirms that both left and right CN VII efferent limbs remain functional, whereas absent blinking on both sides after left corneal touch localizes the defect to the left V1 afferent limb. Choosing the left facial nerve with the trigeminal spinal nucleus is the most tempting error, but an isolated left CN VII efferent injury would still allow the right eye to blink when the left cornea is stimulated.',
   why: [
     'Although the blink arc relays through the trigeminal spinal nucleus, a left CN VII efferent defect would spare right-sided blinking during left corneal touch and fail to blink the left eye during right corneal touch.',
     'Both elements are wrong: left CN VII successfully blinked the left eye upon right corneal touch, and the mesencephalic nucleus handles jaw proprioception rather than the corneal blink reflex.',
     'Correct. Absent bilateral blinking from left corneal stimulation with intact blinking from right corneal touch localizes the break to the left V1 afferent limb, which normally synapses in the trigeminal spinal nucleus.',
     'Although the left ophthalmic (V1) afferent limb is indeed impaired, the mesencephalic trigeminal nucleus processes musculoskeletal proprioceptive input rather than relaying the corneal blink reflex.'
   ],
   cue: 'Touch left, zero blink anywhere = left V1 afferent broken; arc runs V1 -> spinal V -> reticular formation -> VII.',
   refs: [
     'CNV-3',
     'CNV-13',
     'JNT-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK6',
   cog: 3,
   diff: 3,
   concept: 'trigeminal-anastomoses-tn-reflex',
   sec: 'anat-cn-v-vii',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0175',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 54 years old',
     cc: '"Food feels odd at the back right side of my throat." (3 weeks)',
     hx: [
       'Right pars nervosa resection 1 month ago',
       'Hyperlipidemia; atorvastatin 20 mg daily'
     ],
     findings: [
       'BP 128/80 mmHg; pulse 74 bpm',
       'Right pharyngeal touch: no sensation or gag bilaterally',
       'Left touch: intact sensation, bilateral palatal rise',
       'Clear voice; midline tongue; symmetric shrug'
     ]
   },
   stem: 'Which gag-reflex limb is disrupted, and what additional deficit most likely accompanies it?',
   choices: [
     'Right glossopharyngeal afferent; absent right posterior-tongue taste',
     'Right vagal efferent; absent right posterior-tongue taste',
     'Right glossopharyngeal afferent; weak right cricothyroid muscle',
     'Right vagal efferent; weak right cricothyroid muscle'
   ],
   answer: 0,
   fixed: false,
   ex: 'In the gag reflex, CN IX carries sensory afferent input from the posterior tongue and pharynx, while CN X executes the motor efferent contraction symmetrically. Here, absent sensation and zero bilateral gag from right pharyngeal touch—contrasted with normal bilateral palatal elevation from left pharyngeal touch, clear voice, and no nasal reflux—confirm intact vagal efferents and localize the injury to the right glossopharyngeal afferent limb near the pars nervosa, which also transmits taste from the right posterior third of the tongue. Selecting right glossopharyngeal afferent with weak cricothyroid contraction is a tempting distractor, yet cricothyroid motor supply travels via the external superior laryngeal branch of CN X rather than CN IX.',
   why: [
     'Correct. Absent bilateral gag and sensation on right stimulation despite normal bilateral elevation on left stimulation pinpoint a right CN IX afferent deficit, accompanied by lost taste on the right posterior third of the tongue.',
     'Although posterior-tongue taste belongs to CN IX, bilateral palatal elevation during left pharyngeal stimulation plus clear voice and absent nasal reflux show that the right vagal efferent limb is intact.',
     'Although the right glossopharyngeal afferent limb is impaired, the cricothyroid muscle is innervated by the external superior laryngeal nerve of CN X rather than CN IX.',
     'Both halves fail: preserved bilateral elevation from left-sided testing rules out a right CN X efferent deficit, and cricothyroid weakness would indicate vagal rather than glossopharyngeal injury.'
   ],
   cue: 'Right touch -> no feel, no gag anywhere = CN IX afferent out (loses posterior-1/3 taste); left touch lifts both sides = CN X intact.',
   refs: [
     'CNX-1',
     'CNX-3',
     'CNX-4',
     'CNX-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'vagus-motor-and-gag',
   sec: 'anat-cn-ix-xii-taste',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0176',
   lec: 'anat',
   type: 'mcq',
   fmt: 'least',
   pbox: {
     patient: 'Male, 62 years old',
     cc: '"My tongue feels clumsy and my speech has grown slurred." (3 months)',
     hx: [
       'Hypertension treated with lisinopril 10 mg daily',
       'Nonsmoker; no prior neck surgery or dental trauma'
     ],
     findings: [
       'Blood pressure 130/80 mmHg; pulse 68 bpm',
       'Brain MRI reveals a small schwannoma confined strictly to the right hypoglossal canal',
       'Soft palate rises symmetrically; shoulder shrug is symmetric'
     ]
   },
   stem: 'Which clinical finding is LEAST likely to result from this isolated right hypoglossal canal lesion?',
   choices: [
     'Right-sided tongue atrophy with fasciculations',
     'Postswallow residue from weak propulsion',
     'Dysarthria with rightward tongue deviation',
     'Impaired right posterior-tongue taste'
   ],
   answer: 3,
   fixed: false,
   ex: 'The hypoglossal nerve (CN XII) exits the skull alone through the hypoglossal canal as a purely somatic motor nerve to intrinsic and extrinsic tongue muscles (except palatoglossus). An isolated infranuclear mass such as a schwannoma inside the right hypoglossal canal produces rightward tongue deviation, ipsilateral atrophy and fasciculations, dysarthria, and impaired bolus propulsion causing postswallow oral residue. Postswallow residue is the most tempting wrong choice because students link swallowing purely to CN IX and X, yet poor lingual driving force from CN XII palsy leaves oral residue while posterior-tongue taste travels solely via CN IX through the jugular foramen.',
   why: [
     'Chronic unilateral infranuclear CN XII denervation characteristically produces ipsilateral muscle atrophy and lingual fasciculations.',
     'Weak lingual pressure and poor bolus propulsion from hypoglossal palsy lead to premature posterior spill and postswallow oral residue.',
     'Infranuclear right CN XII palsy causes dysarthria and protruded tongue deviation toward the lesioned right side.',
     'Correct. Posterior-third tongue taste is conveyed by the glossopharyngeal nerve (CN IX) exiting via the jugular foramen, not by the purely motor CN XII inside the hypoglossal canal.'
   ],
   cue: 'Hypoglossal canal holds purely motor CN XII only—atrophy, fasciculations, deviation, and oral residue fit; taste belongs to VII/IX/X.',
   refs: [
     'CNX-1',
     'CNX-7',
     'CNX-8',
     'CNX-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'hypoglossal-lmn-lesion',
   sec: 'anat-cn-ix-xii-taste',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0177',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 52 years old',
     cc: '"Stabbing pain shoots into my left ear when I swallow, with near-fainting." (4 months)',
     hx: [
       'Hypothyroidism; levothyroxine 50 mcg daily',
       'No recent dental care or ear vesicles'
     ],
     findings: [
       'BP 124/76 mmHg; pulse 72 bpm',
       'Normal teeth, mucosa, sensation, and smile',
       'Elongated left styloid process on panoramic radiograph'
     ]
   },
   stem: 'Irritation of which cranial nerve pathway explains both the throat-and-ear pain and the near-syncopal episodes?',
   choices: [
     'Vagus nerve supplying the external ear, palate, and larynx',
     'Mandibular nerve supplying lower teeth, chin, and anterior tongue',
     'Glossopharyngeal nerve supplying tonsil, middle ear, and carotid sinus',
     'Facial nerve supplying posterior concha, anterior tongue, and lacrimal gland'
   ],
   answer: 2,
   fixed: false,
   ex: 'Swallowing-provoked paroxysmal pain radiating to the ear, tonsil, or tongue base alongside an elongated styloid process and near-syncope typifies glossopharyngeal neuralgia secondary to Eagle syndrome. Irritation of CN IX activates both general sensory fibers (tonsil, pharynx, middle ear, eardrum) and visceral baroreceptor afferents from the carotid sinus, which can precipitate cough or syncope. The vagus nerve is the most tempting distractor because it also innervates part of the ear canal and larynx, yet swallowing-triggered ear-and-tonsil paroxysms coupled with carotid baroreceptor syncope specifically implicate CN IX.',
   why: [
     "Although CN X supplies external ear canal sensation (Arnold's nerve) and laryngeal motor fibers, swallowing-triggered tonsil/ear pain with baroreceptor-mediated syncope and an elongated styloid process characterizes CN IX irritation.",
     'Mandibular V3 conveys lower dental, chin, and anterior-tongue general sensation and does not mediate tonsillar pain or carotid sinus syncope.',
     'Correct. CN IX carries general sensation from the tonsil, pharynx, and middle ear plus visceral baroreceptor input from the carotid sinus; irritation by an elongated styloid process (Eagle syndrome) produces glossopharyngeal neuralgia and potential syncope.',
     'Facial nerve fibers serve posterior concha sensation, anterior-tongue taste, and lacrimal secretomotor function rather than swallowing-triggered tonsillar pain or carotid sinus baroreceptor reflexes.'
   ],
   cue: 'Elongated styloid + swallow-triggered ear/throat shock + fainting = Eagle syndrome (CN IX + carotid sinus baroreceptors).',
   refs: [
     'CNV-8',
     'CNX-1',
     'CNX-3',
     'CNX-5',
     'FAC-1',
     'FAC-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'jugular-foramen-syndromes',
   sec: 'anat-cn-ix-xii-taste',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0178',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 29 years old',
     cc: '"My jaw muscles feel tired after chewing crusty bread." (6 months)',
     hx: [
       'Nocturnal clenching reported by partner; no trauma',
       'Takes occasional ibuprofen; no drug allergies'
     ],
     findings: [
       'Blood pressure 114/72 mmHg; pulse 68 bpm',
       'Maximum opening 46 mm without TMJ clicking or crepitus',
       'Active left lateral excursion moves smoothly without occlusal interference'
     ]
   },
   stem: 'Which combination of primary masticatory muscles contracts to produce active leftward mandibular excursion?',
   choices: [
     'Right temporalis, left medial pterygoid, and left lateral pterygoid',
     'Left temporalis, left medial pterygoid, and right lateral pterygoid',
     'Right temporalis, right medial pterygoid, and left lateral pterygoid',
     'Left temporalis, right medial pterygoid, and right lateral pterygoid'
   ],
   answer: 3,
   fixed: false,
   ex: 'During active lateral mandibular excursion, the temporalis pulls the mandible toward the same (ipsilateral) side, whereas both the medial pterygoid and lateral pterygoid deflect the mandible toward the opposite (contralateral) side. Consequently, gliding the chin smoothly to the left requires coordinated contraction of the left temporalis together with the right medial pterygoid and right lateral pterygoid. Combining left temporalis, left medial pterygoid, and right lateral pterygoid is the most tempting distractor because students misclassify the medial pterygoid as acting ipsilaterally alongside another jaw elevator.',
   why: [
     'This exact mirror combination produces rightward rather than leftward mandibular excursion because each muscle drives the jaw opposite the intended direction.',
     'Although the left temporalis and right lateral pterygoid shift the chin left, the medial pterygoid acts contralaterally, so the left medial pterygoid would push the mandible right.',
     'The right temporalis and left lateral pterygoid both push the jaw right rather than left; only the right medial pterygoid pulls toward the left.',
     'Correct. Ipsilateral left temporalis contraction pairs with contralateral right medial pterygoid and right lateral pterygoid contraction to move the mandible to the left.'
   ],
   cue: 'Go LEFT = LEFT temporalis (same side) + RIGHT pterygoids (both medial and lateral pull opposite).',
   refs: [
     'MUS-1',
     'MUS-2',
     'MUS-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC33',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'mastication-muscle-actions',
   sec: 'anat-mastication-tmj',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0179',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 26 years old',
     cc: '"My right jaw clicks when I open wide, with no pain." (3 years)',
     hx: [
       'Presenting for routine dental prophylaxis',
       'No history of jaw locking, trauma, or bruxism'
     ],
     findings: [
       'Blood pressure 112/70 mmHg; pulse 66 bpm',
       'Maximum unassisted opening 47 mm with straight midline path',
       'Reproducible right TMJ opening and closing clicks; no crepitus or tenderness'
     ]
   },
   stem: 'Which stretched structures underlie this disc position, and what is the typical long-term risk of permanent closed locking?',
   choices: [
     'Discal collateral ligaments and inferior retrodiscal lamina; low risk',
     'Discal collateral ligaments and inferior retrodiscal lamina; high risk',
     'Sphenomandibular and stylomandibular accessory ligaments; low risk',
     'Sphenomandibular and stylomandibular accessory ligaments; high risk'
   ],
   answer: 0,
   fixed: false,
   ex: 'Painless reciprocal opening and closing clicking with full 47 mm range of motion describes TMJ disc displacement with reduction (DDWR), seen in roughly 33% of asymptomatic adults and 41% of TMD clinical diagnoses. Elongation of the discal collateral ligaments (which anchor the disc directly onto the condyle) and the inferior retrodiscal lamina, accompanied by posterior-band thinning, permits anterior disc displacement that recaptures during opening. Expecting a high risk of permanent locking is the most tempting distractor, yet most DDWR cases stay stable without progressing to non-reducing displacement (only about 6.5% progressed in one cited longitudinal cohort).',
   why: [
     'Correct. Anterior disc displacement reflects elongated discal collateral ligaments, a lengthened inferior retrodiscal lamina, and posterior-band thinning, while most reducing clicks remain stable without locking.',
     'Although discal collateral and inferior retrodiscal lamina elongation cause DDWR, progression to permanent non-reducing closed locking is uncommon rather than high risk (~6.5% in one cited cohort).',
     'Although permanent locking risk is low, the sphenomandibular and stylomandibular accessory ligaments restrain excessive condylar translation and mandibular protrusion rather than securing the disc onto the condyle.',
     'Both halves fail: those extracapsular accessory ligaments do not hold the articular disc onto the condyle, and most asymptomatic DDWR cases do not progress to closed locking.'
   ],
   cue: 'DDWR = stretched discal collaterals + inferior retrodiscal lamina; painless click usually stays stable (~6.5% lock).',
   refs: [
     'JNT-5',
     'JNT-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'tmj-compartments-and-ligaments',
   sec: 'anat-mastication-tmj',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0180',
   lec: 'anat',
   type: 'mcq',
   fmt: 'except',
   pbox: {
     patient: 'Male, 42 years old',
     cc: '"Heavy bleeding restarted from my right palate and nose." (6 hours)',
     hx: [
       'Le Fort I maxillary osteotomy 10 days ago',
       'No bleeding disorder or anticoagulant therapy'
     ],
     findings: [
       'Blood pressure 110/68 mmHg; pulse 98 bpm',
       'Endoscopy reveals brisk right posterior nasal oozing',
       'Angiography localizes hemorrhage to third-segment maxillary artery branches in the pterygopalatine fossa'
     ]
   },
   stem: 'Each of the following arteries branches from the third segment of the maxillary artery inside the pterygopalatine fossa EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Posterior superior alveolar artery',
     'Ascending pharyngeal artery',
     'Greater palatine artery',
     'Sphenopalatine artery'
   ],
   answer: 1,
   fixed: false,
   ex: "A Le Fort I fracture or osteotomy crosses the lower pterygoid plates, endangering the maxillary artery's third segment within the pterygopalatine fossa and risking severe bleeding or pseudoaneurysm requiring embolization. That segment divides into the posterior superior alveolar, infraorbital, Vidian canal, descending pharyngeal, palatine (greater and lesser), and terminal sphenopalatine arteries. The ascending pharyngeal artery is a classic distractor because its name mimics the fossa's descending pharyngeal branch, yet it arises directly from the external carotid artery (and is notably implicated in post-UPPP bleeding).",
   why: [
     'The posterior superior alveolar artery arises from the third segment of the maxillary artery within the pterygopalatine fossa.',
     'Correct. The ascending pharyngeal artery is a direct branch of the external carotid artery, unlike the descending pharyngeal artery that arises inside the pterygopalatine fossa.',
     "The greater (and lesser) palatine arteries arise from the maxillary artery's third segment inside the pterygopalatine fossa.",
     "The sphenopalatine artery is the terminal branch of the maxillary artery's third segment exiting through the sphenopalatine foramen."
   ],
   cue: 'PPF holds DESCENDING pharyngeal; ASCENDING pharyngeal branches straight off the external carotid.',
   refs: [
     'MFX-12',
     'VAS-1',
     'VAS-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC33',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'maxillary-artery-course-ppf',
   sec: 'anat-vessels-lymph',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0181',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 51 years old',
     cc: '"My right eye bulges and aches with a throbbing headache." (2 days)',
     hx: [
       'Recent nasal congestion and right maxillary sinus pressure',
       'Untreated periapical abscess at tooth 2',
       'Hypertension treated with amlodipine 5 mg daily'
     ],
     findings: [
       'Temperature 39.1 °C; blood pressure 94/58 mmHg; pulse 116 bpm',
       'Right proptosis, chemosis, periorbital edema, ophthalmoplegia',
       'Reduced right forehead sensation'
     ]
   },
   stem: 'What share of septic cavernous sinus thrombosis cases is odontogenic, and which skull opening transmits CN III, IV, VI, and V1 to the orbit?',
   choices: [
     'About 25%–40%; superior orbital fissure',
     'About 25%–40%; inferior orbital fissure',
     'Fewer than 10%; inferior orbital fissure',
     'Fewer than 10%; superior orbital fissure'
   ],
   answer: 3,
   fixed: false,
   ex: 'Fever, hypotension, tachycardia, proptosis, chemosis, ophthalmoplegia, and forehead sensory loss indicate septic cavernous sinus thrombosis (CST). Severe odontogenic infections account for fewer than 10% of septic CST cases, whereas 25%–40% is the mortality rate quoted for descending necrotizing mediastinitis—the most tempting numerical distractor. Cranial nerves III, IV, VI, and V1 exit the cranium through the superior orbital fissure alongside the superior ophthalmic vein, unlike the infraorbital branch of V2 that reaches the orbit via the inferior orbital fissure.',
   why: [
     'Although CN III, IV, VI, and V1 traverse the superior orbital fissure, 25%–40% refers to mortality from descending necrotizing mediastinitis rather than the odontogenic share of septic CST.',
     'Both halves fail: odontogenic sources cause fewer than 10% of septic CST cases, and the inferior orbital fissure transmits the infraorbital branch of V2 rather than CN III, IV, VI, and V1.',
     'Although fewer than 10% of septic CST cases are odontogenic, the inferior orbital fissure conveys the infraorbital branch of V2 into the orbit rather than CN III, IV, VI, and V1.',
     'Correct. Severe odontogenic infections represent under 10% of septic CST cases, and CN III, IV, VI, and V1 pass through the superior orbital fissure together with the superior ophthalmic vein.'
   ],
   cue: 'Odontogenic septic CST <10% (25–40% is mediastinitis mortality); III, IV, VI, V1 + ophthalmic vein use SUPERIOR orbital fissure.',
   refs: [
     'CNV-2',
     'CNV-5',
     'ODI-13',
     'ODI-14'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK6',
   cog: 2,
   diff: 2,
   concept: 'cavernous-sinus-venous-spread',
   sec: 'anat-vessels-lymph',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0182',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 61 years old',
     cc: '"A deep lump formed under my jaw." (6 weeks)',
     hx: [
       'Right oral tongue carcinoma resected 14 months ago',
       'Standard neck dissection of levels I through III',
       'Hypertension managed with amlodipine'
     ],
     findings: [
       'Healed tongue scar without mucosal ulceration',
       '1.1 cm deep nodule near the hyoid greater horn and hyoglossus muscle',
       'No contralateral cervical lymphadenopathy'
     ]
   },
   stem: 'Which nodal group and lymphatic route best explain this recurrence?',
   choices: [
     'Anterolateral lingual node passing through the mylohyoid to level I',
     'Submental lymph node draining the lateral oral tongue margin',
     'Parahyoid lingual node running above the mylohyoid to level II',
     'Retropharyngeal node receiving direct drainage from the oral tongue'
   ],
   answer: 2,
   fixed: false,
   ex: 'Lingual lymph nodes are inconstant, in-transit nodes positioned along collecting vessels connecting oral tongue tissue to cervical levels I and II, so standard neck dissections frequently omit them and risk locoregional recurrence. A deep nodule near the hyoid greater horn and hyoglossus corresponds to a parahyoid lingual node along the posterior lateral pathway, which travels superior to the mylohyoid without piercing it straight toward level II (jugulodigastric node). Anterolateral (paraglandular) lingual nodes are the closest trap because they are also in-transit lingual nodes, yet they sit anteriorly beside the sublingual gland along the route piercing the mylohyoid to level I.',
   why: [
     'Choosing anterolateral lingual nodes recognizes in-transit recurrence risk, but these paraglandular nodes lie anteriorly near the sublingual gland along the pathway crossing through the mylohyoid to level I rather than posteriorly by the hyoglossus.',
     'Submental nodes mainly collect lymph from the anterior tip, whereas lateral oral tongue lesions drain first to submandibular and jugulodigastric basins.',
     'Correct. Parahyoid lingual lymph nodes lie near the hyoid greater horn on the posterior lateral pathway traveling above the mylohyoid toward the hyoglossus and level II, making them susceptible to being left behind in routine neck dissections.',
     'Retropharyngeal lymph nodes lie suprahyoid ventral to the longus colli muscles and show only occasional involvement from posterior tongue base carcinoma rather than primary lateral oral tongue drainage.'
   ],
   cue: 'Lingual nodes (in-transit, often missed): anterolateral = sublingual gland, pierces mylohyoid to I; parahyoid = greater horn, above mylohyoid to II.',
   refs: [
     'LYM-6',
     'LYM-4',
     'LYM-5',
     'FSP-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK6',
   cog: 3,
   diff: 3,
   concept: 'tongue-lymphatic-drainage',
   sec: 'anat-vessels-lymph',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0183',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 48 years old',
     cc: '"My lower jaw and neck swelled fast." (3 days)',
     hx: [
       'Carious tooth 31',
       'Type 2 diabetes on metformin',
       'No medication allergies'
     ],
     findings: [
       'Temperature 38.8 °C; firm bilateral submandibular swelling, raised floor',
       'MRI: non-enhancing bilateral collections, low ADC'
     ]
   },
   stem: 'After airway protection, which plan addresses the submandibular collections and interspace route?',
   choices: [
     'Extraoral transcervical drainage; spaces connect behind the mylohyoid',
     'Intraoral mucosal drainage; spaces connect behind the mylohyoid',
     'Extraoral transcervical drainage; spaces connect beneath the frenulum',
     'Antibiotics without incision; low ADC reflects reversible cellulitis'
   ],
   answer: 0,
   fixed: false,
   ex: "Bilateral submandibular and sublingual involvement from a mandibular molar with an elevated oral floor reflects Ludwig's angina, and non-enhancing MRI collections with low ADC signal drainable purulent abscesses rather than cellulitis. The mylohyoid separates the superior sublingual spaces from the inferior submandibular space, yet these compartments communicate freely behind the mylohyoid's posterior free edge (and through muscular defects); once pus occupies the submandibular compartment, drainage requires an extraoral transcervical incision through neck skin. Naming the frenulum is the closest trap because the two sublingual spaces do link beneath the lingual frenulum, whereas sublingual-to-submandibular communication occurs posteriorly around the mylohyoid.",
   why: [
     "Correct. Low ADC in non-enhancing collections points to drainable abscesses; submandibular collections require extraoral transcervical drainage, and they communicate freely with the sublingual spaces past the mylohyoid's free posterior margin.",
     'Intraoral mucosal access is typically suited to sublingual collections situated above the mylohyoid, whereas inferior submandibular abscesses require extraoral transcervical drainage despite free communication behind the mylohyoid.',
     'Although submandibular abscesses require extraoral transcervical drainage, the midline passage beneath the lingual frenulum links the left and right sublingual spaces to each other rather than joining sublingual to submandibular compartments.',
     'Deferring incision misreads the diffusion MRI criterion, because restricted diffusion (low ADC) inside a non-enhancing fluid collection indicates a drainable purulent abscess rather than reversible cellulitis.'
   ],
   cue: 'Sublingual-sublingual = under frenulum (intraoral); sublingual-submandibular = behind mylohyoid (extraoral neck); low ADC = abscess!',
   refs: [
     'FSP-6',
     'FSP-7',
     'ODI-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK6',
   cog: 3,
   diff: 3,
   concept: 'ludwig-angina-bilateral-spaces',
   sec: 'anat-fascial-spaces',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0184',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 36 years old',
     cc: '"Swallowing hurts and my neck feels stiff." (5 days)',
     hx: [
       'Untreated tooth 17 pericoronitis',
       'Asthma on albuterol',
       'No prior neck surgery'
     ],
     findings: [
       'Temperature 38.5 °C; trismus, medial pharyngeal wall bulge',
       'CT: parapharyngeal fluid extending behind buccopharyngeal fascia, halting at T4'
     ]
   },
   stem: 'Which borders bound the parapharyngeal space anteriorly and laterally, and which midline space terminates at T4?',
   choices: [
     'Anterior: cervical vertebrae; lateral: parotid gland; midline: danger space',
     'Anterior: pterygomandibular raphe; lateral: pharyngeal constrictors; midline: prevertebral space',
     'Anterior: parotid gland; lateral: medial pterygoid; midline: true retropharyngeal space',
     'Anterior: pterygomandibular raphe; lateral: parotid gland; midline: true retropharyngeal space'
   ],
   answer: 3,
   fixed: false,
   ex: 'Mandibular third molar infections can pass via the pterygomandibular space into the parapharyngeal (lateral pharyngeal) space and posteromedially into the retropharyngeal region. The parapharyngeal space faces the medial pterygoid and pterygomandibular raphe in front, the parotid gland laterally, and the vertebral column with paravertebral muscles behind. Fluid resting behind the buccopharyngeal fascia and halting near T4 occupies the true retropharyngeal space, where fusion of the visceral and alar fasciae obliterates the compartment (T1–T6, usually around T4), making the swapped parotid/medial pterygoid choice the closest trap because it identifies the right midline space while reversing anterior and lateral walls.',
   why: [
     'Cervical vertebrae and paravertebral muscles form the posterior—not anterior—wall of the parapharyngeal space, and the danger space continues past T4 through the posterior mediastinum to the diaphragm.',
     'Pharyngeal constrictors invested by middle cervical fascia sit medial rather than lateral to the parapharyngeal space, and the prevertebral space extends uninterrupted from skull base to coccyx rather than halting at T4.',
     'Although T4 termination identifies the true retropharyngeal space, this option reverses two parapharyngeal boundaries: the parotid gland lies laterally and the medial pterygoid (with pterygomandibular raphe) lies anteriorly.',
     'Correct. The parapharyngeal space meets the pterygomandibular raphe and medial pterygoid anteriorly and the parotid gland laterally, while the true retropharyngeal space terminates where the alar and visceral fasciae fuse near T4.'
   ],
   cue: 'Parapharyngeal walls: anterior = raphe/medial pterygoid, posterior = spine, lateral = parotid; true RPS stops ~T4, danger hits diaphragm.',
   refs: [
     'FSP-3',
     'FSP-4',
     'FSP-5',
     'FSP-1',
     'ODI-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'parapharyngeal-fascia-compartments',
   sec: 'anat-fascial-spaces',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0185',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 44 years old',
     cc: '"My right cheek feels dry inside when eating." (2 months)',
     hx: [
       'Right skull-base schwannoma evaluated by neurosurgery',
       'Chronic migraine treated with sumatriptan',
       'No facial surgery or trauma'
     ],
     findings: [
       'Symmetric forehead raising, eye closure, and smile',
       'MRI: 9 mm mass below foramen ovale, medial to V3, anterior to medial pterygoid',
       'Normal eye lubrication bilaterally'
     ]
   },
   stem: 'Compression of the autonomic ganglion at this site most directly reduces which secretion?',
   choices: [
     'Predominantly mucous saliva entering via sublingual floor ducts',
     'Serous saliva exiting opposite the maxillary second molar',
     'Seromucous saliva exiting beside the lingual frenulum',
     'Lacrimal tears and secretions from palatal mucosa'
   ],
   answer: 1,
   fixed: false,
   ex: "A mass inferior to foramen ovale, just medial to V3, anterior to medial pterygoid, and lateral to the cartilaginous auditory tube compresses the otic ganglion. That ganglion relays preganglionic CN IX parasympathetic fibers (via Jacobson's tympanic and lesser petrosal nerves) onto postganglionic auriculotemporal fibers serving the parotid gland, which consists purely of serous acini draining across the masseter and buccinator through Stensen's duct opposite the maxillary second molar. Seromucous saliva at the lingual frenulum is the closest trap because it represents a major salivary gland, yet submandibular secretion depends on the submandibular ganglion via chorda tympani (CN VII) rather than the otic ganglion.",
   why: [
     "Predominantly mucous saliva entering through ducts of Rivinus and Bartholin's duct derives from the sublingual gland, whose parasympathetic relay runs via the chorda tympani (CN VII) and submandibular ganglion.",
     "Correct. A lesion at these landmarks compresses the otic ganglion, impairing parasympathetic drive to the purely serous parotid gland and reducing watery flow from Stensen's duct opposite the maxillary second molar.",
     "Mixed seromucous saliva draining through Wharton's duct opens beside the lingual frenulum via the sublingual caruncle and originates from the submandibular gland, supplied by the submandibular ganglion medial to that gland.",
     'Lacrimal and palatal gland secretomotor fibers synapse in the pterygopalatine ganglion inside the pterygopalatine fossa (not below foramen ovale), consistent with preserved bilateral eye lubrication.'
   ],
   cue: 'Otic ganglion (below foramen ovale, medial to V3) -> parotid -> purely serous saliva opposite maxillary 2nd molar.',
   refs: [
     'CNX-2',
     'SAL-1',
     'SAL-3',
     'SAL-4',
     'SAL-5',
     'FAC-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'parotid-anatomy-and-otic-frey',
   sec: 'anat-salivary',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0186',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 38 years old',
     cc: '"My mouth suddenly feels thick and sticky." (15 minutes)',
     hx: [
       'Awaiting surgical removal of impacted tooth 17',
       'Severe dental anxiety with no daily medications',
       'No history of radiation therapy'
     ],
     findings: [
       'Heart rate 108/min; blood pressure 138/86 mmHg',
       'Small amount of thick, viscous saliva pooling orally',
       'No salivary gland swelling or tenderness'
     ]
   },
   stem: 'Which autonomic ganglion, receptor, and intracellular messenger primarily drive this protein-rich salivary secretion?',
   choices: [
     'Submandibular ganglion; M3 receptor; cyclic AMP',
     'Superior cervical ganglion; M1 receptor; IP3 and calcium',
     'Otic ganglion; beta-1 receptor; IP3 and calcium',
     'Superior cervical ganglion; beta-1 receptor; cyclic AMP'
   ],
   answer: 3,
   fixed: false,
   ex: 'Acute anxiety triggers sympathetic output from cell bodies in the superior cervical ganglion, whose postganglionic axons travel along blood vessels branching from the external carotid plexus to release norepinephrine onto beta-1 adrenergic receptors. Beta-1 activation raises intracellular cyclic AMP to yield smaller volumes of protein-rich saliva, while contractile myoepithelial cells assist expulsion through intercalated, striated, and main excretory ducts. Pairing the superior cervical ganglion with M1 receptors and IP3/calcium is the closest trap because it names the correct sympathetic ganglion, yet M1 (alongside M3) receptors and IP3/calcium mediate parasympathetic watery secretion rather than sympathetic protein-rich output.',
   why: [
     'The submandibular ganglion relays CN VII parasympathetic fibers to M3 (and M1) muscarinic receptors coupled to IP3/calcium signaling for watery high-volume flow rather than cyclic AMP.',
     'Although postganglionic sympathetic fibers originate in the superior cervical ganglion, M1 muscarinic receptors and IP3/calcium signaling belong to parasympathetic control of the submandibular gland rather than sympathetic secretion.',
     'The otic ganglion relays CN IX parasympathetic fibers to parotid M3 receptors via IP3/calcium rather than sympathetic beta-1 adrenergic stimulation.',
     'Correct. Sympathetic neurons in the superior cervical ganglion course via the external carotid plexus to release norepinephrine onto beta-1 receptors, activating cyclic AMP signaling for protein-rich saliva.'
   ],
   cue: 'Sympathetic = SCG -> external carotid plexus -> NE -> beta-1 -> cAMP -> thick protein-rich saliva.',
   refs: [
     'SAL-5',
     'SAL-6',
     'CNX-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'salivary-glands-autonomic-histology',
   sec: 'anat-salivary',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0187',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 9 years old',
     cc: '"Her chin shifts left when she opens wide." (1 year)',
     hx: [
       'Left jaw trauma at age 3',
       'No systemic arthritis or medications',
       'Normal deciduous tooth exfoliation'
     ],
     findings: [
       'Leftward mandibular deviation on maximum opening',
       'Panoramic radiograph: shortened left condylar neck and ramus',
       'Normal mandibular body height bilaterally'
     ]
   },
   stem: 'Which embryonic ossification pattern contrasts the mandibular body with the condylar, coronoid, and angular processes?',
   choices: [
     "Body replaces Meckel's cartilage endochondrally; all three processes ossify intramembranously",
     'Body ossifies intramembranously; all three processes ossify endochondrally',
     "Body and all three processes ossify endochondrally from Meckel's cartilage",
     'Body and all three processes ossify intramembranously without any cartilage'
   ],
   answer: 1,
   fixed: false,
   ex: "Although cranial neural crest cells form nearly all craniofacial bones, the mandible uses two different ossification mechanisms. Its body (dentary bone) differentiates directly into osteoblasts by intramembranous ossification while the intermediate segment of Meckel's cartilage serves only as a temporary template and degenerates; by contrast, the mandibular symphysis and secondary cartilage sites at the condylar, coronoid, and angular processes ossify endochondrally. Assuming Meckel's cartilage converts endochondrally into the mandibular body is the closest trap because it confuses a transient cartilaginous scaffold with a long-bone growth model.",
   why: [
     "Meckel's cartilage degenerates in its middle segment rather than converting into the mandibular body, and the condylar, coronoid, and angular processes form via endochondral rather than intramembranous ossification.",
     'Correct. First-arch cranial neural crest cells produce the mandibular body by intramembranous ossification without a cartilage intermediate, whereas secondary cartilages at the condylar, coronoid, and angular processes undergo endochondral ossification.',
     "Neither the mandibular body nor the condylar, coronoid, and angular processes arise by direct endochondral replacement of Meckel's cartilage; the body ossifies intramembranously and those processes develop from secondary cartilages.",
     'Only the mandibular body (along with the maxilla, zygomatic, and squamous temporal bones) ossifies intramembranously, whereas the symphysis and condylar, coronoid, and angular processes undergo endochondral ossification.'
   ],
   cue: "Mandible = body intramembranous (Meckel's resorbs as scaffold); symphysis + condylar, coronoid, angular = endochondral!",
   refs: [
     'EMB-3',
     'EMB-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'neural-crest-vs-non-crest-origins',
   sec: 'anat-embryo-clefts',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0188',
   lec: 'anat',
   type: 'mcq',
   fmt: 'not',
   pbox: {
     patient: 'Boy, 5 years old',
     cc: '"His left jaw is smaller and chewing is weak." (since birth)',
     hx: [
       'Evaluated in craniofacial clinic for congenital asymmetry',
       'Uncomplicated full-term delivery',
       'No daily medications or drug allergies'
     ],
     findings: [
       'Left mandibular hypoplasia with mild weakness during clenching',
       'CBCT shows unilateral malleus malformation',
       'Symmetric forehead movement and smile bilaterally'
     ]
   },
   stem: 'These clinical findings localize to the first pharyngeal arch. Which muscle does NOT derive from this arch?',
   choices: [
     'Mylohyoid muscle',
     'Tensor tympani muscle',
     'Stylopharyngeus muscle',
     'Tensor veli palatini muscle'
   ],
   answer: 2,
   fixed: false,
   ex: 'The first pharyngeal (mandibular) arch, innervated by CN V3, gives rise to both tensor muscles (tympani and veli palatini), the anterior digastric belly, mylohyoid, and the four masticatory muscles, alongside skeletal elements such as the malleus and incus (symmetric facial movement confirms the second-arch CN VII muscles are spared). Stylopharyngeus is the exception because it arises from the third pharyngeal (carotid) arch and receives CN IX rather than CN V3. Tensor veli palatini is the closest trap because students often assign all palatal muscles to CN X, yet tensor veli palatini derives from the first arch and is supplied by CN V3.',
   why: [
     "The mylohyoid muscle arises from the first pharyngeal arch and is innervated by CN V3, matching the arch involved in this boy's clinical findings.",
     'Tensor tympani originates from the first pharyngeal arch (CN V3), accompanying the first-arch malleus rather than the second-arch stapedius (CN VII).',
     'Correct. Stylopharyngeus develops from the third pharyngeal arch (innervated by CN IX) alongside the greater horn and lower portion of the hyoid bone, not from the first arch.',
     'Tensor veli palatini is a first-pharyngeal-arch derivative innervated by CN V3, unlike the third-arch stylopharyngeus.'
   ],
   cue: '1st arch (CN V3) = mastication, mylohyoid, ant. digastric, both tensors (tympani, veli palatini); stylopharyngeus = 3rd (CN IX).',
   refs: [
     'EMB-2',
     'EMB-5',
     'EMB-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK1',
   cog: 1,
   diff: 2,
   concept: 'pharyngeal-arches-derivatives',
   sec: 'anat-embryo-clefts',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0189',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male infant, 2 weeks old',
     cc: '"His breathing gets noisy when lying flat." (2 weeks)',
     hx: [
       'Full-term birth with normal newborn screening',
       'Normal serum calcium and no cardiac murmur',
       'Difficulty sealing around bottle nipple'
     ],
     findings: [
       'Severe micrognathia with glossoptosis',
       'Isolated cleft palate',
       'Symmetric zygomas and external ears; no lower lip pits'
     ]
   },
   stem: "Which condition and underlying mechanism best account for this infant's cleft palate?",
   choices: [
     'Pierre Robin sequence; high tongue blocks palatal shelf closure',
     'Treacher Collins syndrome; TCOF1 defect impairs neural crest survival',
     'Van der Woude syndrome; dominant IRF6 loss-of-function variant',
     'Hemifacial microsomia; disturbed first- and second-arch blood flow'
   ],
   answer: 0,
   fixed: false,
   ex: 'The triad of micrognathia, glossoptosis, and airway obstruction accompanied by an isolated cleft palate defines Pierre Robin sequence, a pathogenetic cascade in which the hypoplastic mandible prevents normal tongue descent and keeps it superiorly between the palatal shelves to mechanically disrupt palatal closure. Normal serum calcium and absence of a cardiac murmur argue against 22q11.2 deletion involving third- and fourth-pouch thymus/parathyroid anomalies. Treacher Collins syndrome is the closest trap because it also produces mandibular hypoplasia and severe clefting, yet symmetric zygomas and normal external ears exclude its characteristic bilateral malar hypoplasia and ear malformations.',
   why: [
     'Correct. Pierre Robin sequence comprises micrognathia, glossoptosis, and breathing difficulty; the small mandible prevents the tongue from descending, mechanically blocking palatal shelf closure and producing an isolated cleft palate.',
     'Treacher Collins syndrome (TCOF1 mutation impairing cranial neural crest initiation, proliferation, and survival) features zygomatic hypoplasia and external/middle ear anomalies with hearing impairment, which are absent here.',
     'Van der Woude syndrome (the most common monogenic cleft syndrome) arises from dominant IRF6 loss-of-function changes and is classically distinguished by lower lip pits or fistulae rather than micrognathia and glossoptosis.',
     'Hemifacial microsomia (with Goldenhar as its extended spectrum) produces unilateral or asymmetric hypoplasia of the jaws, ears, and CN V/VII—often linked to disturbed craniofacial blood flow—rather than symmetric facial structures.'
   ],
   cue: 'Pierre Robin = micrognathia -> glossoptosis/airway issues -> tongue trapped high -> mechanical cleft palate!',
   refs: [
     'EMB-11',
     'EMB-10',
     'EMB-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK4',
   cog: 3,
   diff: 2,
   concept: 'pharyngeal-pouches-and-syndromes',
   sec: 'anat-embryo-clefts',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0190',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Girl, 11 years old',
     cc: '"Fluid leaks from my neck." (1 year)',
     hx: [
       'Worse during viral colds',
       'No hearing loss or preauricular pits',
       'Normal childhood growth'
     ],
     findings: [
       '2.5 cm nontender mass along right anterior sternocleidomastoid',
       'Pinpoint skin opening; fixed on swallowing',
       'No midline mass'
     ]
   },
   stem: 'Which corridor carries a complete fistula from this lesion internally?',
   choices: [
     'Lateral to parotid and CN VII to external auditory canal',
     'Between internal and external carotids, deep to CN VII, to oropharynx',
     'Between internal and external carotids, superficial to CN VII, to piriform sinus',
     'Through anterior midline past hyoid bone to tongue foramen cecum'
   ],
   answer: 1,
   fixed: false,
   ex: 'A lateral neck mass along the anterior sternocleidomastoid border with a draining skin tract that stays fixed during swallowing typifies a second branchial cleft anomaly (67%–93% of branchial lesions), while normal hearing and absent preauricular pits argue against branchio-oto-renal syndrome (EYA1 mutation). Its complete fistula ascends between the internal and external carotid arteries, passes deep to CN VII and superficial to CN IX and CN XII, and opens internally into the oropharynx. Naming the piriform sinus is the closest trap because it confuses the carotid corridor with rare third/fourth branchial sinus tracts, which typically present in the lower left neck.',
   why: [
     'First branchial cleft anomalies (<10% of cases) span the external auditory canal, parotid gland, and submandibular triangle—with type I tracts running lateral (superior) and type II medial (inferior) to CN VII—rather than the anterior sternocleidomastoid border.',
     'Correct. A second branchial cleft fistula travels between the internal and external carotid arteries, deep to CN VII and superficial to CN IX and CN XII, terminating internally at the oropharynx.',
     'Although this choice names the intercarotid path, second branchial cleft fistulas pass deep (not superficial) to CN VII to reach the oropharynx; piriform sinus openings characterize rare, predominantly left-sided lower-neck third/fourth branchial anomalies.',
     'A midline tract extending past the hyoid bone to the foramen cecum describes a persistent thyroglossal duct cyst, which elevates during swallowing and tongue protrusion rather than presenting laterally along the sternocleidomastoid.'
   ],
   cue: '2nd branchial = anterior SCM -> between ICA/ECA, deep to VII, superficial to IX & XII -> oropharynx (3rd/4th -> piriform sinus).',
   refs: [
     'EMB-13',
     'EMB-12'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'congenital-neck-cysts',
   sec: 'anat-embryo-clefts',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0191',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Boy, 8 years old',
     cc: '"Two adult teeth look missing on his radiograph." (3 months)',
     hx: [
       'Normal primary dentition history',
       'No extractions or jaw trauma',
       'Balanced diet; no daily medications'
     ],
     findings: [
       'Primary mandibular second molars present without mobility',
       'Panoramic radiograph: absent teeth 20 and 31',
       'Normal root development on teeth 19 and 30'
     ]
   },
   stem: 'Which embryonic outgrowths give rise to teeth 20 and 31, respectively?',
   choices: [
     'Posterior primary dental lamina; secondary successional lamina',
     'Apoptotic primary enamel knot; posterior primary dental lamina',
     'Proliferative cervical loop; secondary successional lamina',
     'Secondary successional lamina; posterior primary dental lamina'
   ],
   answer: 3,
   fixed: false,
   ex: 'Tooth 20 (mandibular left second premolar) is a succedaneous permanent tooth replacing a primary predecessor, whereas tooth 31 (mandibular right second molar) is a non-succedaneous permanent molar lacking any deciduous precursor. Permanent successors (incisors, canines, and premolars) bud from secondary successional laminae branching off the primary germs, while permanent molars bud backward off the primary dental lamina itself, yielding 32 permanent germs altogether. Reversing those two lamina outgrowths is the closest trap because it recognizes both sources of the permanent dentition yet swaps succedaneous premolars with non-succedaneous molars.',
   why: [
     'This choice reverses the two permanent-tooth origins: posterior extensions of the primary dental lamina form non-succedaneous permanent molars (like tooth 31), not succedaneous premolars (like tooth 20).',
     'The primary enamel knot acts temporarily as a growth-arrested (p21-positive) signaling center for cusp morphology and undergoes late-cap programmed cell death rather than initiating tooth germs.',
     'The cervical loop marks the proliferative junction of inner and outer enamel epithelia driving future root formation, and permanent molars do not sprout from secondary successional laminae.',
     'Correct. Succedaneous tooth 20 arises from a secondary successional lamina off its primary molar germ, while non-succedaneous permanent molar 31 develops directly along a posterior extension of the primary dental lamina.'
   ],
   cue: 'Successional lamina = succedaneous (incisors, canines, premolars); posterior primary dental lamina = permanent molars (no baby precursor)!',
   refs: [
     'TDV-2',
     'TDV-4',
     'TDV-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'odontogenesis-stages-and-primordia',
   sec: 'anat-tooth-dev-hist',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0192',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 14 years old',
     cc: '"My dentist said my wisdom teeth are still forming." (1 week)',
     hx: [
       'Mild asthma; albuterol as needed',
       'No prior extractions or trauma'
     ],
     findings: [
       'Panoramic radiograph: teeth 17 and 32 in early crown apposition, incomplete roots',
       'Teeth through second molars erupted in Class I occlusion'
     ]
   },
   stem: 'At the future cusp tips of teeth 17 and 32, which reciprocal step directly triggers inner enamel epithelium to become secretory ameloblasts?',
   choices: [
     'Primary enamel knot apoptosis at cap stage',
     'Cervical loop elongation into root diaphragm',
     'Initial mineralized dentin secretion by odontoblasts',
     'Enamel organ collapse into reduced enamel epithelium'
   ],
   answer: 2,
   fixed: false,
   ex: "During the late bell and apposition stages, dentinogenesis always precedes amelogenesis in both time and space: polarized inner enamel epithelial preameloblasts cease dividing and induce peripheral dental papilla cells to differentiate into odontoblasts, which deposit predentin and initial mineralized coronal dentin. That newly mineralized dentin provides the prerequisite inductive signal prompting preameloblasts to elongate into secretory ameloblasts bearing Tomes' processes and deposit enamel directly at the dentinoenamel junction. The closest trap is primary enamel knot apoptosis, which likewise involves enamel organ signaling yet concludes earlier crown cusp patterning by the late cap stage rather than triggering ameloblast secretion.",
   why: [
     'Primary enamel knot apoptosis occurs by the late cap stage to end cusp patterning after morphogen secretion, well before reciprocal dentin-to-ameloblast induction during late bell apposition.',
     "Apical elongation of the cervical loop forms Hertwig's epithelial root sheath and the epithelial diaphragm only after crown morphogenesis completes, guiding root development rather than crown amelogenesis.",
     'Correct. Odontoblasts induced by preameloblasts must first deposit predentin and initial mineralized dentin; that dentin layer then triggers preameloblasts to become polarized secretory ameloblasts.',
     'Enamel organ collapse into reduced enamel epithelium occurs only after crown enamel deposition finishes, not prior to secretory ameloblast differentiation.'
   ],
   cue: "Reciprocal induction: polarized IEE induces odontoblasts -> dentin forms FIRST -> dentin triggers secretory ameloblasts (Tomes' processes).",
   refs: [
     'TDV-4',
     'TDV-5',
     'TDV-6',
     'TDV-8',
     'TDV-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'reciprocal-induction-and-hers-erm',
   sec: 'anat-tooth-dev-hist',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0193',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 10 years old',
     cc: '"My new adult teeth came in yellow-brown and feel rough." (6 months)',
     hx: [
       'Loss-of-function variants in SLC24A4 (NCKX4) on genetic testing',
       'Mild seasonal allergies; no excessive childhood fluoride exposure'
     ],
     findings: [
       'Erupted permanent incisors and first molars have normal initial crown thickness with severely hypomineralized, protein-retentive enamel',
       'Bitewing radiographs show no caries; mild marginal gingival erythema'
     ]
   },
   stem: 'Which ameloblast process is directly impaired to produce the hypomineralized enamel seen on these teeth?',
   choices: [
     'Active calcium export during ruffle-ended acidic cycles',
     'Degraded peptide clearance during smooth-ended neutral cycles',
     "Amelogenin nanosphere secretion via apical Tomes' processes",
     'Early matrix proteolysis by MMP20 during ribbon elongation'
   ],
   answer: 0,
   fixed: false,
   ex: "During enamel maturation, shortened ameloblasts retract their Tomes' processes and cycle between ruffle-ended phases (acidic pH ~6.0–6.2) and smooth-ended phases (near-neutral pH ~7.0–7.2). Ruffle-ended ameloblasts actively export calcium ions via the NCKX4 transporter encoded by SLC24A4 to drive mineral accretion; loss-of-function variants disrupt this transport and yield normal-thickness yet protein-retentive, severely hypomineralized enamel. The closest trap is degraded peptide clearance during smooth-ended neutral cycles, which likewise occurs during maturation yet reflects KLK4-dependent matrix removal and neutralization rather than calcium export via NCKX4.",
   why: [
     'Correct. Ruffle-ended maturation ameloblasts drive active apical calcium export via NCKX4 (SLC24A4) during mildly acidic cycles (~pH 6.0–6.2); impairing it causes protein-retentive, severely hypomineralized enamel.',
     'Smooth-ended ameloblasts operate near neutral pH (~7.0–7.2) to neutralize acid, remove water, and clear KLK4-degraded peptides, rather than performing NCKX4-mediated calcium export.',
     "Amelogenin (~90% of organic matrix) is secreted from tall (~70 µm) secretory-stage ameloblasts with Tomes' processes to establish enamel thickness, which appears initially normal here.",
     'MMP20 carries out early regulated proteolysis during the secretory stage to permit crystallite elongation, whereas SLC24A4 (NCKX4) acts during maturation-stage calcium transport.'
   ],
   cue: 'Ruffle-ended (acidic ~6.0-6.2) = NCKX4/SLC24A4 Ca2+ export; Smooth-ended (neutral ~7.0-7.2) = KLK4 peptide clearance.',
   refs: [
     'EDP-2',
     'TDV-11'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'enamel-amelogenesis-structure',
   sec: 'anat-tooth-dev-hist',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0194',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 36 years old',
     cc: '"Part of my upper back filling chipped off." (2 weeks)',
     hx: [
       'Hypertension on lisinopril; no drug allergies',
       'Brief cold sensitivity; no spontaneous pain'
     ],
     findings: [
       'Fractured mesio-occlusal composite on tooth 14 exposes deep vital dentin',
       'Normal cold response, no percussion tenderness, intact lamina dura',
       'Etch-and-rinse adhesive replacement planned'
     ]
   },
   stem: "Which demineralized substrate forms the hybrid layer, and how do tubule diameters change near tooth 14's deep pulpal floor versus the DEJ?",
   choices: [
     'Peritubular dentin; tubules narrow toward the pulp',
     'Peritubular dentin; tubules widen toward the pulp',
     'Intertubular collagen; tubules narrow toward the pulp',
     'Intertubular collagen; tubules widen toward the pulp'
   ],
   answer: 3,
   fixed: true,
   ex: 'The adhesive hybrid layer forms when resin monomer infiltrates and polymerizes around exposed type I collagen fibrils of demineralized dentin, providing micromechanical retention; poorly resin-infiltrated collagen remains vulnerable to matrix metalloproteinase degradation. Intertubular dentin supplies that scaffold (up to 90% of circumpulpal dentin, ~30% mineral, mainly type I collagen), whereas hypermineralized peritubular dentin (~95% mineral) contains no collagen. Across dentin thickness, tubules widen markedly from 0.6–1.5 µm at the DEJ to 2.5–3.5 µm at the pulpal surface, explaining greater permeability near the pulp. Pairing peritubular dentin with wider pulpal tubules is the most tempting distractor because peritubular dentin borders the tubules directly, yet it lacks collagen.',
   why: [
     'Hypermineralized peritubular dentin (~95% mineral) lacks collagen for hybrid-layer resin infiltration, and dentinal tubules widen rather than narrow toward the pulp (2.5–3.5 µm pulpally vs 0.6–1.5 µm at the DEJ).',
     'Although dentinal tubules widen markedly toward the pulp, peritubular (intratubular) dentin contains no collagen and cannot supply the demineralized collagen scaffold of the hybrid layer.',
     'Although intertubular type I collagen forms the demineralized scaffold infiltrated by resin monomer, tubules are wider at the pulpal face (2.5–3.5 µm) than peripherally at the DEJ (0.6–1.5 µm).',
     'Correct. Acid etching exposes type I collagen in intertubular dentin for resin monomer infiltration into the hybrid layer, and tubules widen from 0.6–1.5 µm at the DEJ to 2.5–3.5 µm near the pulp.'
   ],
   cue: 'Hybrid layer = intertubular type I collagen (peritubular = ~95% mineral, zero collagen); tubules widen pulpward (0.6-1.5 -> 2.5-3.5 µm).',
   refs: [
     'ADH-4',
     'EDP-4',
     'EDP-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'dentin-types-and-hybrid-layer',
   sec: 'anat-tooth-dev-hist',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0195',
   lec: 'anat',
   type: 'mcq',
   fmt: 'except',
   pbox: {
     patient: 'Male, 51 years old',
     cc: '"My gums bleed slightly when I floss my lower left back teeth." (1 month)',
     hx: [
       'Hypothyroidism managed with levothyroxine',
       'Non-smoker on routine 6-month recall'
     ],
     findings: [
       'Localized mild plaque and interdental bleeding around teeth 19 and 20',
       'Probing depths 2–3 mm; intact crestal bone on bitewing radiographs',
       'Oral gingival epithelium appears firm and stippled'
     ]
   },
   stem: 'Each of the following accurately describes the healthy junctional epithelium sealing teeth 19 and 20 EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Rapid turnover offsets wide intercellular spaces',
     'Layers thicken from coronal to apical margins',
     'Non-keratinized cells run parallel to enamel',
     'Formation includes reduced enamel and oral cells'
   ],
   answer: 1,
   fixed: false,
   ex: 'The healthy junctional epithelium is a non-keratinized, incompletely differentiated stratified squamous epithelium whose flattened keratinocytes lie parallel to enamel and taper downward from 15–30 cell layers coronally to just 1–3 layers apically. Its wide intercellular spaces permit bacterial entry, so innate defenses—rapid cellular turnover, emigrating neutrophils, and outward gingival crevicular fluid flow—protect the seal. Saying layers thicken from coronal to apical margins reverses the true anatomy. Reduced enamel and oral cell contribution is the most tempting distractor because clinicians sometimes assume purely oral origin, yet apically migrating oral basal cells join reduced enamel epithelium cells to establish the junctional epithelium.',
   why: [
     'Wide intercellular spaces inside the junctional epithelium facilitate bacterial entry and are offset by rapid cellular turnover, migrating neutrophils, and outward gingival crevicular fluid flow.',
     'Correct. The junctional epithelium tapers apically, narrowing from 15–30 cell layers coronally down to 1–3 layers apically, rather than thickening toward the apical margin.',
     'Unlike keratinized oral gingival epithelium, the junctional epithelium consists of flattened, non-keratinized keratinocytes oriented parallel to the tooth surface (enamel in health).',
     'Following tooth emergence, reduced enamel epithelium cells together with apically migrating oral basal epithelial cells establish the junctional epithelium, normally ending at the cementoenamel junction.'
   ],
   cue: 'JE tapers 15-30 (coronal) -> 1-3 (apical); non-keratinized, parallel to enamel, REE + oral basal cells, PMNs/GCF/turnover offset wide gaps.',
   refs: [
     'PDL-2',
     'PDL-3',
     'TDV-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC5',
   fk: 'FK1',
   cog: 2,
   diff: 1,
   concept: 'junctional-epithelium-attachment',
   sec: 'anat-perio-mucosa',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0196',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 67 years old',
     cc: '"My lower denture feels loose whenever I talk or eat." (1 year)',
     hx: [
       'Completely edentulous for 14 years',
       'Hyperlipidemia managed with pravastatin; no tobacco use'
     ],
     findings: [
       'Severely resorbed lower ridge height with reduced denture-bearing area; upper ridge shows milder height loss',
       'Panoramic radiograph shows intact inferior border and mandibular canal',
       'Implant-assisted overdenture options are under discussion'
     ]
   },
   stem: 'Which jawbone component is primarily lost after tooth extractions, and which arch typically undergoes greater ongoing residual ridge resorption?',
   choices: [
     'Alveolar process; mandibular arch',
     'Alveolar process; maxillary arch',
     'Basal jawbone; mandibular arch',
     'Basal jawbone; maxillary arch'
   ],
   answer: 0,
   fixed: true,
   ex: "The alveolar process is tooth-dependent bone—comprising outer cortical plates, intervening marrow-filled trabecular bone, and socket-lining bundle bone (the cribriform plate, seen radiographically as lamina dura), pierced by Volkmann's canals supplying vessels and containing mineralized Sharpey's fiber insertions—so it resorbs once teeth are extracted. By contrast, underlying basal jawbone persists to preserve skeletal contour and house muscle attachments and neurovascular canals; dental implants greatly reduce ongoing bone loss. Classic 25-year data (Tallgren, cited as a rule of thumb though rates vary widely) show ongoing post-extraction bone loss affecting the mandible roughly four times more than the maxilla. The sharpest trap is pairing alveolar process with the maxillary arch, mistakenly assuming softer maxillary bone loses more vertical ridge height.",
   why: [
     'Correct. Tooth-dependent alveolar bone resorbs following extractions while basal bone remains around the mandibular canal, and ongoing residual ridge resorption typically affects the mandible more than the maxilla (rule of thumb ~4×).',
     'Although tooth-dependent alveolar bone is the component lost after extraction, ongoing residual ridge resorption typically affects the mandibular arch roughly four times more than the maxillary arch.',
     'Although ongoing residual ridge resorption typically affects the mandible more severely, basal jawbone persists after alveolar bone resorbs to retain jaw structure and house the mandibular canal.',
     'Basal jawbone forms prior to tooth development and persists despite tooth loss, and ongoing residual ridge resorption typically exceeds maxillary loss in the mandible.'
   ],
   cue: 'Alveolar bone is tooth-dependent (resorbs post-extraction) vs basal bone (persists with canal); mandible loses ~4x maxilla (implants slow loss).',
   refs: [
     'PDL-11',
     'CDN-25'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 1,
   diff: 1,
   concept: 'cementum-and-alveolar-bone',
   sec: 'anat-perio-mucosa',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0197',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 58 years old',
     cc: '"My new dissolving tablet seems to act slowly." (2 weeks)',
     hx: [
       'Prescribed a vasodilator formulated for oral transmucosal delivery',
       'Asks about switching to a 1,200 Da peptide spray',
       'Hypothyroidism on levothyroxine; no drug allergies'
     ],
     findings: [
       'Moist, intact sublingual, buccal, and palatal mucosa without ulceration',
       'Currently places the tablet inside her buccal cheek pouch',
       '2 mm probing depths around teeth 6 and 7'
     ]
   },
   stem: 'Which placement site and molecular-weight range maximize passive transmucosal drug uptake while bypassing hepatic first-pass metabolism?',
   choices: [
     'Buccal mucosa; below 800 Da',
     'Buccal mucosa; above 800 Da',
     'Sublingual mucosa; below 800 Da',
     'Sublingual mucosa; above 800 Da'
   ],
   answer: 2,
   fixed: true,
   ex: 'Oral mucosa (~500–800 µm thick) is 4- to 4,000-fold more permeable than skin and enables systemic drug absorption via passive diffusion while bypassing hepatic first-pass metabolism. Across oral sites, thin non-keratinized sublingual mucosa is the most permeable, followed by buccal mucosa, with keratinized palatal mucosa lowest. Because permeability relates inversely to molecular weight—compounds exceeding 800 Da penetrate poorly—a 1,200 Da peptide faces restricted uptake. Choosing buccal mucosa below 800 Da is the most tempting distractor because buccal mucosa is non-keratinized and commonly used, yet it ranks second behind thinner sublingual mucosa.',
   why: [
     'Although compounds below 800 Da cross oral epithelium readily via passive diffusion, buccal mucosa ranks second in permeability behind the thinner, non-keratinized sublingual mucosa.',
     'Buccal mucosa is less permeable than sublingual mucosa, and compounds above 800 Da (such as a 1,200 Da peptide) show limited transmucosal penetration.',
     'Correct. Thin, non-keratinized sublingual mucosa provides the highest oral mucosal permeability (ahead of buccal and palatal mucosa), and passive diffusion is favored below 800 Da.',
     'Although sublingual mucosa is the most permeable intraoral site, transmucosal penetration falls sharply for molecules exceeding 800 Da, limiting uptake of a 1,200 Da peptide.'
   ],
   cue: 'Transmucosal permeability: Sublingual > Buccal > Palatal (bypasses first-pass liver); passive diffusion drops above 800 Da.',
   refs: [
     'MUC-2',
     'MUC-3',
     'MUC-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC3',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'oral-mucosa-types-and-permeability',
   sec: 'anat-perio-mucosa',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0198',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Female, 9 years old',
     cc: '"Her back baby teeth are loose—which adult teeth come in next?" (2 months)',
     hx: [
       'Full-term birth; no chronic conditions or medications',
       'Mild eczema managed with topical emollient cream'
     ],
     findings: [
       'All permanent first molars and all eight permanent incisors are erupted',
       'Primary canines and primary molars remain in all four quadrants',
       'Panoramic radiograph shows normal succedaneous tooth buds without crowding'
     ]
   },
   stem: 'In this stage of mixed dentition, which permanent tooth most typically emerges next in the mandibular arch versus the maxillary arch?',
   choices: [
     'Mandible: canine; maxilla: first premolar',
     'Mandible: canine; maxilla: canine',
     'Mandible: first premolar; maxilla: first premolar',
     'Mandible: first premolar; maxilla: canine'
   ],
   answer: 0,
   fixed: true,
   ex: 'Typical permanent eruption order diverges between arches inside the canine–premolar segment: in the mandible, the canine normally emerges ahead of both premolars (central/first molar, lateral, canine, first premolar, second premolar, second molar), whereas in the maxilla, the first premolar usually precedes the canine (first molar, central, lateral, first premolar, canine, second premolar, second molar), with upper canine and second premolar windows often overlapping. Girls also erupt most permanent teeth earlier than boys, though exact canine–premolar order varies across sexes and populations. Selecting canine in both arches is the closest trap, since students often generalize the mandibular sequence upward.',
   why: [
     'Correct. Typically, the mandibular permanent canine emerges before both mandibular premolars, whereas the maxillary first premolar emerges ahead of the maxillary canine.',
     'Although the mandibular canine typically emerges before the mandibular premolars, the maxillary first premolar usually precedes the maxillary canine rather than following it.',
     'Although the maxillary first premolar typically precedes the maxillary canine, the mandibular canine generally emerges ahead of both mandibular premolars.',
     "This reverses both arches' typical sequences; sex and population variants exist (e.g., boys in some cohorts), yet the usual pattern is mandibular canine and maxillary first premolar first."
   ],
   cue: 'Permanent C/PM segment: Mandible = 3-4-5 (canine first); Maxilla = 4-3-5 (first premolar first; 3 & 5 often overlap).',
   refs: [
     'ERP-4',
     'ERP-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'eruption-follicle-and-sequence',
   sec: 'anat-eruption-morph',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0199',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 10 years old',
     cc: '"My lower left back adult tooth stopped coming up with the rest." (8 months)',
     hx: [
       'Parents recall tooth 19 broke through the gums at age 6',
       'Healthy child; no dental trauma, medications, or extractions'
     ],
     findings: [
       'Tooth 19 sits 2 mm below the occlusal plane without adjacent crowding',
       'Tooth 30 is in normal functional occlusion',
       'Periapical radiograph shows no obvious loss of interradicular periodontal ligament space'
     ]
   },
   stem: 'Which retention classification and underlying process most accurately account for tooth 19 despite the unremarkable radiograph?',
   choices: [
     'Primary retention; occult interradicular ankylosis',
     'Primary retention; impaired follicular bone resorption',
     'Secondary retention; impaired follicular bone resorption',
     'Secondary retention; occult interradicular ankylosis'
   ],
   answer: 3,
   fixed: true,
   ex: "Permanent molar eruption arrest occurring after gingival emergence is classified as secondary retention, distinguishing it from primary retention, which halts eruption before gingival emergence due to space issues or failure of the dental follicle to initiate overlying bone resorption (mediated experimentally by CSF-1 downregulating OPG). Secondarily retained permanent molars commonly involve histologically confirmed interradicular ankylosis—reported in Raghoebar et al.'s 26-molar histologic study, though not a universal clinical rate—whose small ankylotic bridges may go undetected on standard radiographs. Secondary retention with impaired follicular bone resorption is the most tempting distractor because both involve arrested eruption, yet follicular resorption failure explains pre-emergent primary retention.",
   why: [
     'Interradicular ankylosis characterizes secondary retention after emergence; primary retention denotes eruption arrest before gingival emergence, unlike tooth 19 which emerged at age 6.',
     'Primary retention arrests molars before gingival emergence from crowding or failure of the dental follicle to initiate overlying bone resorption, neither of which matches tooth 19.',
     'Although tooth 19 exhibits secondary retention (arrest after emergence), failure of the dental follicle to initiate overlying bone resorption causes pre-emergent primary retention.',
     'Correct. Arrest after gingival emergence defines secondary retention, which commonly involves interradicular ankylosis that may not be radiographically visible.'
   ],
   cue: 'Primary retention = BEFORE emergence (space / follicle bone resorption); Secondary = AFTER emergence (interradicular ankylosis, may hide on radiograph).',
   refs: [
     'ERP-1',
     'ERP-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'eruption-anomalies-natal-ectopic',
   sec: 'anat-eruption-morph',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0200',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 52 years old',
     cc: '"My upper left tooth aches after cold drinks." (1 week)',
     hx: [
       'Prior root canal on tooth 5 found two canals',
       'Hypertension on losartan; no allergies'
     ],
     findings: [
       'Deep distal caries, tooth 12; lingering cold pain, mild percussion tenderness',
       'Radiograph suggests single root outline; root canal planned'
     ]
   },
   stem: 'Which canal expectation most accurately guides endodontic access and negotiation on tooth 12?',
   choices: [
     'Expect one Vertucci Type I canal inside one root',
     'Expect two Vertucci Type IV canals inside one root',
     "Expect a Tomes' root dividing toward two apices",
     'Expect a C-shaped canal matching the opposite side'
   ],
   answer: 1,
   fixed: false,
   ex: 'Pooled CBCT meta-analysis of maxillary first premolars shows that while 46.7% are single-rooted (versus 51.9% two-rooted and 1.4% three-rooted), 87.2% contain two distinct root canals—predominantly Vertucci Type IV—and bilateral canal-number symmetry is roughly 80%. Thus, a single-root radiographic silhouette on tooth 12 does not exclude two canals, especially after tooth 5 had two canals. Expecting one Vertucci Type I canal is the most tempting distractor because clinicians equate one root outline with one canal, overlooking that males even show more double-rooted premolars and that Type I predominates in other premolars, not maxillary first premolars.',
   why: [
     'Vertucci Type I predominates in maxillary second and mandibular premolars, whereas 87.2% of maxillary first premolars harbor two canals (mostly Vertucci Type IV) despite 46.7% appearing single-rooted.',
     'Correct. Maxillary first premolars have two distinct canals in ~87.2% of cases (mostly Vertucci Type IV) with ~80% bilateral canal-number symmetry, even when only one root outline is visible.',
     "A Tomes' root—a single root appearing to split toward two roots—occurs uniquely in mandibular premolars, not in maxillary first premolars such as tooth 12.",
     'Occasional C-shaped canals are documented in mandibular premolars (~0.7% in first, ~0.2% in second), whereas bilateral symmetry with two-canal tooth 5 predicts two distinct canals.'
   ],
   cue: "Max PM1: 46.7% 1 root, yet 87.2% 2 canals (Vertucci IV) + ~80% bilateral symmetry. Tomes' root = mandibular premolars only.",
   refs: [
     'MRP-2',
     'MRP-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC33',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'premolar-canal-morphology',
   sec: 'anat-eruption-morph',
   added: '2026-12-27',
   checked: null
 },
 {
   id: 'b-anat-0201',
   lec: 'anat',
   type: 'mcq',
   pbox: {
     patient: 'Male, 24 years old',
     cc: '"My upper right front tooth hurts when I bite." (1 week)',
     hx: [
       'Severe anterior crowding before orthodontics at age 13',
       'No family history of enamel or dentin disorders'
     ],
     findings: [
       'Tooth 6 tender to percussion; negative cold test',
       'CBCT: sharp apical root curvature (dilaceration) and periapical radiolucency',
       'Normal crown size and enamel thickness throughout'
     ]
   },
   stem: 'In developmental anomaly classification, which morphogenetic mechanism best accounts for the dilacerated root of tooth 6?',
   choices: [
     'Malformation from an intrinsic developmental defect',
     'Disruption altering a previously normal process',
     'Deformation from abnormal mechanical forces',
     'Hypodontia from failed tooth-germ initiation'
   ],
   answer: 2,
   fixed: false,
   ex: 'Developmental tooth anomalies are categorized by underlying mechanism into malformations, disruptions, and deformations. A deformation alters normal morphogenesis through abnormal mechanical forces acting on a normal developmental process—classically exemplified by space constriction around a developing root producing root dilaceration, as seen on crowded tooth 6. Disruption altering a previously normal process is the most tempting distractor because clinicians intuitively think local crowding disrupts root growth, yet disruption describes an alteration of a previously normal developmental process itself rather than mechanical force molding curvature.',
   why: [
     'A malformation arises from an intrinsically abnormal developmental process itself, whereas space-related dilaceration stems from external mechanical force acting on normal tooth development.',
     'A disruption alters a previously normal developmental process directly, rather than reshaping normal morphogenesis via sustained mechanical force such as space constriction.',
     'Correct. A deformation is a morphogenetic abnormality caused by abnormal mechanical forces acting on normal development, exemplified by space constriction producing root dilaceration.',
     'Hypodontia reflects congenital absence of a tooth from failure of timely tooth-germ initiation during the early prenatal window; tooth 6 is fully present here.'
   ],
   cue: 'Malformation = intrinsic defect; Disruption = altered normal process; Deformation = abnormal mechanical force (space constriction -> dilaceration).',
   refs: [
     'MRP-12',
     'TDV-11'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC19',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'developmental-tooth-anomalies',
   sec: 'anat-eruption-morph',
   added: '2026-12-27',
   checked: null
 },
];

const cases = [
  { id: "c-anat-0001", units: ["anat"],
    box: {"patient":"Male, 46 years old","cc":"\"The area under my right jaw swells up and aches every time I eat.\" (4 months)","hx":["Mild intermittent asthma","Albuterol inhaler as needed, last used 3 months ago","No prior head or neck surgery","Routine dental cleanings every 6 months; occlusal composite on tooth 30 placed 5 years ago","No known drug allergies","Accountant; never smoked; drinks 1 to 2 cups of coffee daily"],"findings":["BP 124/78 mmHg, pulse 72/min, temperature 36.7 °C","Firm, mildly tender fullness below the right posterior mandibular border that is readily localized on bimanual palpation","Diminished clear salivary flow from the right sublingual caruncle; firm nodule palpated anteriorly along the right floor of the mouth","Symmetric facial expression and midline tongue protrusion; intact dentition without percussion tenderness","Panoramic radiograph: no periapical radiolucency and no distinct radiopaque mass along the mandibular body"]},
    stim: [], items: ["b-anat-0101","b-anat-0102","b-anat-0103","b-anat-0104"], beats: {}, added: ADDED, checked: R3 },
  { id: "c-anat-0002", units: ["anat"],
    box: {"patient":"Male, 52 years old","cc":"\"My lower left back tooth hurt all week, and now my jaw feels tight and the left side of my neck is swollen.\" (5 days)","hx":["Type 2 diabetes mellitus; hypertension","Metformin 1,000 mg twice daily; lisinopril 10 mg daily","No recent hospital admissions","Last dental visit 6 years ago; multiple unrestored carious lesions","No known drug allergies","Delivery driver; smokes 10 cigarettes daily for 25 years"],"findings":["Temperature 38.4 °C, BP 146/88 mmHg, pulse 102/min, respirations 18/min, oxygen saturation 98% on room air","Speaking in full sentences without stridor or drooling","Maximal interincisal opening 18 mm; tenderness over the left lateral ramus","Firm, warm, tender swelling below the left inferior mandibular border extending toward the midline; mild elevation of the left floor of the mouth","Tooth 18: gross occlusal-lingual caries with severe tenderness to percussion"]},
    stim: [], items: ["b-anat-0105","b-anat-0106","b-anat-0107","b-anat-0108"], beats: {}, added: ADDED, checked: R7 },
  { id: "c-anat-0003", units: ["anat"],
    box: {"patient":"Female, 39 years old","cc":"\"My upper right back area has been throbbing at night for three days, and now a specific tooth hurts whenever I bite down.\" (3 days; brief sharp cold sensitivity for 2 months)","hx":["Hypothyroidism","Levothyroxine (Synthroid®) 50 mcg daily","Annual primary care visits; thyroid levels stable 4 months ago","Last dental exam 3 years ago; class I amalgam on tooth 14","No known drug allergies","High school teacher; does not smoke; drinks tea daily"],"findings":["BP 118/74 mmHg, pulse 68/min, temperature 36.6 °C","Tooth 3: deep mesio-occlusal caries; cold test triggers an immediate brief sharp jolt followed by a dull ache lasting 45 seconds","Tooth 3: distinctly tender to vertical percussion and biting; pinpoints tooth 3 immediately; no mobility or sinus tract","Teeth 2, 4, and 5: normal brief cold response, non-tender to percussion; tooth 4 has deep disto-occlusal caries","Periapical radiograph: caries on tooth 3 approaching the pulp chamber with widened apical PDL space around the roots of tooth 3"]},
    stim: [], items: ["b-anat-0109","b-anat-0110","b-anat-0111","b-anat-0112"], beats: {}, added: ADDED, checked: R2 },
  { id: "c-anat-0004", units: ["anat"],
    box: {"patient":"Female, 31 years old","cc":"\"My left jaw used to click when I opened wide, and two days ago it suddenly stopped clicking and won't open all the way.\" (clicking 2 years; limited opening 2 days)","hx":["Generalized anxiety disorder","Sertraline (Zoloft®) 50 mg daily","Reports nighttime jaw clenching during work deadlines; no prior jaw trauma","Routine dental cleanings every 6 months; mild incisal wear","No known drug allergies","Office administrator; never smoked; exercises 4 days a week"],"findings":["BP 116/72 mmHg, pulse 74/min, temperature 36.7 °C","Maximal unassisted interincisal opening 24 mm with deflection of the mandibular midline to the left","Localized tenderness immediately anterior to the left tragus on palpation; no joint click heard or palpated bilaterally","Intact bilateral facial expression, corneal blink reflex, and facial light touch","Complete permanent dentition excluding third molars; no caries or percussion tenderness"]},
    stim: [], items: ["b-anat-0113","b-anat-0114","b-anat-0115"], beats: {}, added: ADDED, checked: R1x1 },
  { id: "c-anat-0005", units: ["anat"],
    box: {"patient":"Female, 8 years old","cc":"Mother reports, \"Her upper front adult teeth came in months ago, but her lower left baby back tooth hurts when she chews and there is a bump on her gums.\" (2 weeks)","hx":["Congenital unilateral left cleft lip repaired surgically at 4 months of age; palate intact","No current medications","Routine pediatric well-child care; normal growth and speech","Last dental exam 18 months ago; lives in a community with fluoridated drinking water","No known drug allergies","Third-grade student; accompanied by her mother"],"findings":["BP 102/64 mmHg, pulse 86/min, temperature 36.8 °C","Well-healed vertical scar on the left upper lip adjacent to the philtrum; hard and soft palate intact","Mixed dentition: permanent first molars and maxillary/mandibular incisors erupted; primary canines and primary molars present","Tooth K: deep occlusal caries with a localized buccal parulis; tooth 19 is intact and caries-free","Periapical radiograph, lower left posterior: radiolucency in the interradicular furcation region of tooth K over the developing crown of tooth 20; tooth 19 exhibits wide, flared apical root walls"]},
    stim: [], items: ["b-anat-0116","b-anat-0117","b-anat-0118"], beats: {}, added: ADDED, checked: R2 }
];

module.exports = { items, cases };
