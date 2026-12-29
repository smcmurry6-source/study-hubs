// Orthodontics, occlusion and TMD (U11). See blueprint.json and docs/boards/verify/ortho-r1.
const ADDED = '2026-12-15';
const BASE = { lec: 'ortho', type: 'mcq', ov: { inbde: 'DoD2018/CG2026' }, added: ADDED };
const R1x1 = {"on": "2026-12-15", "by": "Codex checker x1, stage 4 (verify/ortho-r1)", "round": 1};
const R2x2 = {"on": "2026-12-15", "by": "Codex checker x2, stage 4b (verify/ortho-r2)", "round": 2};
const R3x2 = {"on": "2026-12-15", "by": "Codex checker x2, stage 4b (verify/ortho-r3)", "round": 3};
const R5x2 = {"on": "2026-12-15", "by": "Codex checker x2, stage 4b (verify/ortho-r5)", "round": 5};

const items = [
  { ...BASE,
    id: "b-ortho-0101",
    case: "c-ortho-0001",
    phase: "plan",
    stem: "Which record best shows arch asymmetry and allows direct measurement of available space?",
    choices: ["Panoramic radiograph", "Frontal cephalogram", "Paired dental casts", "Lateral cephalogram"],
    answer: 2,
    ex: "Dental casts let the dentist trace each arch, compare its two sides and measure the room for teeth. A frontal cephalogram helps distinguish skeletal from dental contributions to a width discrepancy but gives a less direct view of the space along each arch.",
    why: ["A panoramic view helps assess tooth development and eruption. The task calls for direct measurements along the arches.", "A frontal cephalogram helps evaluate jaw width relative to tooth position. The dentist also needs to measure space along the dental arch.", "Correct. Casts show the contours of both arches and allow direct assessment of symmetry and available space.", "A lateral cephalogram helps assess jaw relationships in profile. It does not show the two sides of each arch separately for measurement."],
    cue: "For space around the arch, measure a model of it, not a radiograph.",
    refs: ["FGR-2", "FGR-3"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "growth-record-selection",
    sec: "ortho-growth",
    hy: "Match the clinical question to casts, eruption imaging or cephalometric comparison.",
    checked: R5x2 },

  { ...BASE,
    id: "b-ortho-0149",
    case: "c-ortho-0001",
    phase: "prev",
    stem: "At a follow-up several years later, she is in late mixed dentition. Besides premolars, which permanent teeth does the AAPD prioritize for ectopic eruption screening?",
    choices: ["Canines and second molars", "Canines and first molars", "Lateral incisors and second molars", "Lateral incisors and first molars"],
    answer: 0,
    ex: "In late mixed dentition, the AAPD highlights three groups for ectopic eruption screening. In addition to the premolars, the dentist should check the paths of permanent canines and second molars. Pairing canines with first molars misses the specific emphasis on second molars at this stage.",
    why: ["Correct. The AAPD highlights permanent canines, premolars and second molars in late mixed dentition.", "Canines belong on the list, but the AAPD singles out second molars for this exam. Substituting first molars omits that group.", "Second molars are a priority, but choosing lateral incisors leaves out the permanent canines the AAPD highlights.", "Pairing lateral incisors with first molars omits both priorities beyond premolars. The AAPD highlights canines and second molars."],
    cue: "In late mixed dentition, check the paths of canines, premolars and second molars.",
    refs: ["DEV-2"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "mixed-dentition-screen",
    sec: "ortho-development",
    checked: R5x2 },

  { ...BASE,
    id: "b-ortho-0103",
    case: "c-ortho-0001",
    phase: "plan",
    stem: "Based on how she closes at the initial visit, which referral plan is best?",
    choices: ["Wait until the crossbite appears on both sides", "Refer now for a fixed unilateral discrepancy", "Wait until the midlines differ at first contact", "Refer now to correct a functional mandibular shift"],
    answer: 3,
    ex: "The midlines start together and separate as the jaw slides into crossbite. The final bite looks unilateral, but the initial cusp contacts on both sides argue against assuming a fixed one-sided problem. The AAPD favors early correction of the functional shift to improve function and limit mandibular asymmetry.",
    why: ["A slide can hide bilateral involvement in the final bite. The shift itself warrants prompt attention.", "The timing fits, but a fixed unilateral diagnosis overlooks the bilateral cusp contacts and change in midline during closure.", "The initial alignment helps identify the slide. Waiting for a discrepancy at first contact would delay correction of the existing shift.", "Correct. The lower midline changes as she closes into crossbite, supporting prompt referral to address a functional shift."],
    cue: "A midline change during closure can explain a one-sided crossbite.",
    refs: ["OSC-9", "OSC-10"],
    cc: "CC34",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "functional-shift",
    sec: "ortho-screen",
    hy: "A unilateral appearance can mask bilateral involvement. Follow closure to decide timing.",
    checked: R5x2 },

  { ...BASE,
    id: "b-ortho-0104",
    case: "c-ortho-0001",
    phase: "tx",
    stem: "If the orthodontist selects palatal expansion, which site of bone formation reflects skeletal widening?",
    choices: ["Along socket walls under tension", "Along the midpalatal suture", "Along socket walls under compression", "Along the transverse palatine suture"],
    answer: 1,
    ex: "In a growing child, an expander can separate the palatal halves along the midline. Bone forms in the resulting gap. Tension at a tooth socket can also favor bone formation, but that remodeling accompanies tooth movement and does not fill the gap between the palatal halves.",
    why: ["Tension favors bone deposition around a moving tooth. The site in question lies between the two halves of the palate.", "Correct. The midpalatal suture opens as the maxilla widens, and bone forms in that space.", "Compression at a socket generally favors bone removal. The skeletal widening occurs at a suture.", "The name suggests a change in width, but the palatal halves separate along the midline suture."],
    cue: "Distinguish widening the jaw from moving a tooth in its socket.",
    refs: ["OAP-4", "OTM-4"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "palatal-expansion",
    sec: "ortho-movement",
    checked: R5x2 },

  { ...BASE,
    id: "b-ortho-0105",
    case: "c-ortho-0002",
    phase: "dx",
    stem: "How can two periapical views establish the labial or palatal position of the extra tooth?",
    choices: ["Compare crown widths after a tube shift", "Compare relative positions after a tube shift", "Compare long axes after tilting the receptor", "Compare areas of overlap at the same beam angle"],
    answer: 1,
    ex: "The uneven eruption and retained tooth F raise concern that the extra tooth may be blocking tooth 9. Parallax uses a change in beam direction to show how the extra tooth shifts relative to tooth 9. Comparing overlap at the same angle can reproduce the original finding without resolving depth.",
    why: ["Comparing crown widths after a tube shift misses the relative image movement that reveals depth.", "Correct. A change in projection reveals the apparent shift of one tooth relative to the other.", "Comparing long axes describes projected inclinations and misses the relative displacement needed for parallax.", "Repeating the same projection shows the overlap again without a second viewing angle for localization."],
    cue: "Shift the tube, then track one tooth against the other.",
    refs: ["OSC-3", "OSC-4"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "incisor-obstruction",
    sec: "ortho-screen",
    hy: "Investigate a delayed central incisor and localize a possible obstruction.",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0106",
    case: "c-ortho-0002",
    phase: "fu",
    stem: "After the extra tooth is removed, how should the dentist assess eruption of tooth 9 according to the AAPD?",
    choices: ["Clinical examination and radiograph at three months", "Clinical examination alone at six months", "Clinical examination alone at three months", "Clinical examination and radiograph at six months"],
    answer: 3,
    ex: "The AAPD recommends examining the child and obtaining a radiograph six months after removal. A clinical examination alone at that visit could miss movement of tooth 9 beneath the gingiva.",
    why: ["Three months allows an earlier look but precedes the recommended six-month assessment of eruption.", "The timing fits, but the examination omits the recommended radiographic check for movement.", "A clinical check alone at three months comes too early for the recommended assessment and omits the radiograph.", "Correct. At six months, the dentist should assess eruption both in the mouth and on a radiograph."],
    cue: "At six months, check above and below the gingiva.",
    refs: ["OSC-5"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "eruption-follow-up",
    sec: "ortho-screen",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0107",
    case: "c-ortho-0002",
    phase: "fu",
    stem: "Suppose tooth 9 remains in its original position a year after the extra tooth was removed. Tooth F has exfoliated and space remains adequate. Which option does the AAPD suggest considering?",
    choices: ["Surgical exposure with orthodontic traction", "Space regaining before surgical exposure", "Space maintenance and another year of observation", "Surgical exposure alone for spontaneous eruption"],
    answer: 0,
    ex: "A year has passed without movement even though the obstruction is gone and tooth 9 has room to erupt. The AAPD indicates that surgical exposure with orthodontic traction may be needed at this stage. Opening more space first would address a shortage that the measurements do not show.",
    why: ["Correct. Persistent failure to erupt despite adequate room a year after removal warrants considering assisted eruption.", "Space regaining targets a deficit. The space available still matches the width of tooth 9.", "Observation allows time for spontaneous eruption, but a year without progress already supports discussing active treatment.", "Exposure alone still relies on spontaneous movement. The AAPD identifies traction together with exposure as an option when eruption has stalled."],
    cue: "Check the time since removal, the room available and the incisor’s movement.",
    refs: ["OSC-5", "OSP-8"],
    cc: "CC34",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "post-removal-eruption",
    sec: "ortho-screen",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0108",
    case: "c-ortho-0003",
    phase: "plan",
    stem: "Which additional radiographic features of tooth 20 does the AAPD recommend assessing for space management?",
    choices: ["Root development and pulp chamber size", "Crown angulation and root curvature", "Root development and overlying bone thickness", "Crown angulation and overlying bone thickness"],
    answer: 2,
    ex: "The radiograph confirms that the successor is present. The AAPD also recommends assessing how far its roots have formed and how much bone covers it. Pairing bone thickness with crown angulation leaves the stage of root formation unknown.",
    why: ["Pulp chamber size does not tell the dentist how much bone covers the tooth.", "Angulation and curvature describe orientation and shape but omit both developmental stage and bone coverage.", "Correct. The AAPD identifies root maturity and the amount of bone over the successor as factors in planning.", "Measuring bone coverage is appropriate, but crown angulation does not establish root maturity."],
    cue: "Once you find the successor, check its roots and the bone above its crown.",
    refs: ["OSP-3"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "maintenance-assessment",
    sec: "ortho-space",
    hy: "Use the successor, time since loss and practical risks to individualize the plan.",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0109",
    case: "c-ortho-0003",
    phase: "plan",
    stem: "Tooth 20 has a predicted width of 8 mm. The site measures 6 mm, with no shortage elsewhere. Which plan best addresses the discrepancy?",
    choices: ["Hold the 6 mm site with a passive space maintainer","Observe the site and wait for tooth 20 to erupt","Regain 2 mm, then remove the appliance without retention","Regain 2 mm, then retain the recovered space"],
    answer: 3,
    ex: "Mesial drift has left 2 mm less room than tooth 20 is expected to need. A passive maintainer could preserve the 6 mm opening, but it would not move tooth 19 back. Recovering the 2 mm and then holding the gain fits the shortage, after the orthodontic records are reviewed.",
    why: ["Adequate space elsewhere does not make a 6 mm opening wide enough for an estimated 8 mm crown.","Waiting leaves the drifted molar where it is and the site 2 mm short when tooth 20 arrives.","The target width is right, but leaving the recovered space unprotected lets it be lost again.","Correct. The estimated 2 mm shortage calls for active space recovery, then holding the gain until the teeth erupt."],
    cue: "Compare the opening with the expected crown width before deciding what to preserve.",
    refs: ["DEV-5", "OSP-2", "OSP-8", "OSP-9"],
    cc: "CC34",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "space-recovery",
    sec: "ortho-space",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0110",
    case: "c-ortho-0003",
    phase: "tx",
    stem: "Which appliance is classified as a fixed, bilateral space maintainer?",
    choices: ["Band and loop","Hawley-type appliance","Lingual holding arch","Crown and loop"],
    answer: 2,
    ex: "A lower lingual holding arch is fixed and spans both sides of the mandibular arch. A band-and-loop maintainer is also fixed, but it serves one side.",
    why: ["A band and loop is fixed but unilateral.", "A Hawley-type maintainer belongs to the removable group.", "Correct. A lower lingual holding arch is a fixed bilateral design.", "A crown and loop is a fixed design confined to one side."],
    cue: "Classify the appliance by how it attaches and how many sides it spans.",
    refs: ["OSP-4"],
    cc: "CC34",
    fk: "FK1",
    cog: 1,
    diff: 1,
    concept: "maintainer-design",
    sec: "ortho-space",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0111",
    case: "c-ortho-0003",
    phase: "fu",
    stem: "At recall, the parent asks whether anything could go wrong with the cemented maintainer. Which pair of checks matters most?",
    choices: ["Look for caries and ask about food trapping", "Check the band seal and track tooth eruption", "Check for tissue injury and track eruption", "Inspect the wire and assess plaque buildup"],
    answer: 1,
    ex: "Inspect the cement at the band margin for loss of seal and assess whether tooth 20 is erupting freely. Caries, plaque and the soft tissue matter too, but the main risks while a tooth erupts under the appliance are a failing cement seal and an obstructed path.",
    why: ["Caries and food trapping are worth noting, but neither shows whether the cement holds or tooth 20 is erupting freely.", "Correct. Seal inspection helps detect cement failure, and following tooth 20 can reveal interference with eruption.", "Following the eruption is right, but healthy soft tissue cannot confirm that the band is still securely cemented.", "An intact wire and little plaque can coexist with a faulty cement seal or an obstructed eruption path."],
    cue: "Check what holds the band and what lies in the tooth’s path.",
    refs: ["OSP-5", "OSP-6"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "appliance-recall",
    sec: "ortho-space",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0112",
    case: "c-ortho-0004",
    phase: "dx",
    stem: "How should the dentist chart the first molars under Angle’s classification?",
    choices: ["Right Class II, left Class II", "Right Class I, left Class I", "Right Class III, left Class III", "Right Class II, left Class I"],
    answer: 0,
    ex: "With the lower groove distal to the upper cusp, the upper cusp is mesial to the groove. That makes both sides Class II. Choosing Class III reverses the landmarks by treating the upper cusp as the more distal one.",
    why: ["Correct. Each upper mesiobuccal cusp sits mesial to the corresponding lower groove.", "Class I requires the cusp to line up with the groove. Both lower grooves sit farther back.", "Class III places the upper cusp distal to the lower groove. Here the lower groove is distal.", "This would require alignment on the left. The left lower groove is distal just like the right."],
    cue: "Locate the upper cusp first. Mesial means II, distal means III.",
    refs: ["MAL-1", "MAL-2", "MAL-3"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "angle-molar-landmarks",
    sec: "ortho-class",
    hy: "Use the upper cusp relative to the lower groove on each side.",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0113",
    case: "c-ortho-0004",
    phase: "dx",
    stem: "Which pairing of division and upper incisor crown direction fits the findings?",
    choices: ["Division 1 with crowns tipped toward the palate", "Division 2 with crowns tipped toward the lip", "Division 1 with crowns tipped toward the lip", "Division 2 with crowns tipped toward the palate"],
    answer: 2,
    ex: "The dental and skeletal findings agree, so the inclination of the upper incisors distinguishes the divisions. All four crowns tip toward the lip, which fits division 1. Choosing division 2 for that same tilt reverses the rule. In a uniform division 2 pattern the crowns tip toward the palate.",
    why: ["Tipping toward the palate describes retroclination. His upper incisors are proclined.", "The crown direction fits, but division 2 goes with an inward tilt in this pattern.", "Correct. Uniform proclination means the crowns tip toward the lip, consistent with division 1.", "This pairing describes retroclined upper incisors. His crowns tip in the opposite direction."],
    cue: "For a uniform upper incisor tilt, think outward for division 1 and inward for division 2.",
    refs: ["MAL-2", "MAL-4", "MAL-5"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "class-two-division",
    sec: "ortho-class",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0114",
    case: "c-ortho-0004",
    phase: "dx",
    stem: "The upper incisors extend 7 mm ahead of the lower incisors parallel to the occlusal plane and overlap them vertically by 2 mm. What is his overbite?",
    choices: ["2 mm", "5 mm", "7 mm", "9 mm"],
    answer: 0,
    fixed: true,
    ex: "Overbite is the vertical overlap, which measures 2 mm. The 7 mm distance runs parallel to the occlusal plane and measures overjet.",
    why: ["Correct. The incisors overlap by 2 mm in the vertical direction.", "Subtracting the two measurements mixes directions. The vertical overlap is measured directly.", "The 7 mm measurement describes front-to-back separation, which is overjet.", "Adding the two distances includes the horizontal separation in a purely vertical measurement."],
    cue: "Overbite measures overlap from top to bottom.",
    refs: ["MAL-7"],
    cc: "CC34",
    fk: "FK1",
    cog: 1,
    diff: 1,
    concept: "incisor-measurements",
    sec: "ortho-class",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0115",
    case: "c-ortho-0004",
    phase: "plan",
    stem: "His parents ask what the tracing means for growth modification. Which explanation is most accurate?",
    choices: ["His lower jaw sits back, which predicts a good response.", "His upper jaw sits forward, which predicts a good response.", "His upper jaw sits forward, and his response is uncertain.", "His lower jaw sits back, and his response is uncertain."],
    answer: 3,
    ex: "The tracing identifies a retruded lower jaw and a normally positioned upper jaw. It is tempting to take the lower jaw position as a sign that growth modification will work well. Responses vary considerably among children with this pattern, and no finding reliably predicts a favorable result.",
    why: ["This identifies the jaw involved but overstates the prognosis. Mandibular retrusion does not reliably predict success.", "The tracing places the upper jaw in a normal position and gives no reliable basis for predicting a good response.", "The uncertainty is appropriate, but the tracing rules out a forward upper jaw as the explanation.", "Correct. The lower jaw is retruded, and the degree of response to growth modification remains unpredictable."],
    cue: "A tracing shows where the jaws are now. The response to treatment can vary.",
    refs: ["FGR-8", "MAL-5"],
    cc: "CC34",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "growth-prognosis",
    sec: "ortho-growth",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0116",
    case: "c-ortho-0005",
    phase: "dx",
    stem: "Which question best clarifies the distribution of her pain during a typical episode?",
    choices: ["“Where else do you hurt between episodes?”", "“Does the ache spread beyond your cheek?”", "“When does the ache feel most intense?”", "“What helps ease the ache after chewing?”"],
    answer: 1,
    ex: "She has identified the left cheek as a painful site. Asking about spread clarifies whether the same ache extends to another area during an episode. Pain elsewhere between episodes could be a separate complaint.",
    why: ["Asking about pain between episodes can uncover other complaints but leaves the extent of the cheek ache unclear.", "Correct. Asking about spread establishes whether the ache stays in the cheek or radiates elsewhere during the episode.", "The time of peak intensity describes when the ache is worst but leaves its location unclear.", "Relieving factors explain what changes the pain but leave its distribution unknown."],
    cue: "Follow the same ache through one episode.",
    refs: ["OFP-7"],
    cc: "CC35",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "pain-history",
    sec: "ortho-pain",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0117",
    case: "c-ortho-0005",
    phase: "dx",
    stem: "Under adult DC/TMD criteria, which left-sided structures are best supported as sources of her complaint?",
    choices: ["Jaw joint alone", "Masseter alone", "Masseter and temporalis", "Masseter and jaw joint"],
    answer: 1,
    ex: "Chewing worsens the ache, and only masseter palpation reproduces the pain she recognizes. Including the temporalis would count incidental soreness as part of her complaint. Other causes still need to be considered before making a definitive diagnosis.",
    why: ["Chewing can aggravate joint pain, but joint palpation produces only unfamiliar pressure and loading is painless.", "Correct. Her pain changes with jaw use, and she recognizes the ache elicited in the masseter.", "Both muscles respond to palpation, but the soreness in the temporalis feels different from her usual ache.", "Masseter palpation reproduced her ache. Joint palpation produced unfamiliar pressure, and loading was painless."],
    cue: "Ask which test brought back the pain that prompted the visit.",
    refs: ["TMD-4", "TMD-5", "TMD-6"],
    cc: "CC35",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "familiar-pain-location",
    sec: "ortho-tmd",
    hy: "Use familiar pain and its location to distinguish joint and muscle pain.",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0118",
    case: "c-ortho-0005",
    phase: "tx",
    stem: "Which change to her gum habit is recommended as an initial self-care measure?",
    choices: ["Chew only on the right side", "Choose a softer chewing gum", "Switch to a sugar-free gum", "Spend less time each day chewing gum"],
    answer: 3,
    ex: "She spends hours each day chewing gum. Cutting back is a reversible way to address that habit. A softer gum may seem appealing, but switching textures can leave the hours of chewing unchanged.",
    why: ["Moving the gum away from the sore side still allows hours of daily chewing.", "Choosing a softer gum changes its texture but still permits prolonged chewing.", "Changing the sweetener leaves the prolonged chewing habit in place.", "Correct. Shortening the time she chews gum directly reduces the habit she reports."],
    cue: "For a prolonged habit, focus on time spent doing it.",
    refs: ["TMD-11", "TMD-12"],
    cc: "CC35",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "reversible-care",
    sec: "ortho-tmd",
    hy: "Choose a reversible first step and reassess painful appliances.",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0119",
    case: "c-ortho-0005",
    phase: "dx",
    stem: "Which new finding at follow-up most strongly suggests a cause other than a temporomandibular disorder?",
    choices: ["Reduced sensitivity to touch on the cheek", "Painful clicking near the ear on opening", "Intermittent jaw locking during meals", "Stiffness in the cheek muscles on awakening"],
    answer: 0,
    ex: "Loss of facial sensation is unusual for a temporomandibular disorder and warrants investigation for another cause. Intermittent locking also deserves assessment, but it can occur with a temporomandibular disorder.",
    why: ["Correct. A sensory deficit is unusual for a temporomandibular disorder. It warrants investigation but does not identify the cause.", "A painful click merits attention, but it fits the range of symptoms seen in jaw joint disorders.", "Locking changes jaw function, yet it is a recognized symptom of temporomandibular disorders.", "Stiffness can accompany a temporomandibular disorder even if the jaw previously opened fully."],
    cue: "Distinguish changes in jaw motion from loss of sensation.",
    refs: ["OFP-3", "TMD-1"],
    cc: "CC35",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "atypical-findings",
    sec: "ortho-pain",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0120",
    phase: "plan",
    pbox: {"patient": "Female, 13 years old", "cc": "“My top front teeth have stuck out for two years.”", "hx": ["Sealants placed last year", "Plays volleyball"], "findings": ["Upper incisors project well ahead of the lower incisors", "Mild lower incisor crowding"]},
    stem: "Which existing record best distinguishes the contributions of incisor position and jaw position to the discrepancy in profile?",
    choices: ["A panoramic radiograph", "Mounted dental casts", "A lateral cephalogram", "Periapical radiographs"],
    answer: 2,
    ex: "A lateral cephalogram shows the incisors in relation to the underlying jaws in profile. Mounted casts can show how far apart the incisors are in occlusion, but they do not show the jaw bases needed for that comparison.",
    why: ["A panoramic view can help assess eruption, but the question concerns jaw and incisor positions in profile.", "Casts show the bite and help assess crowding, but they lack the skeletal landmarks needed here.", "Correct. A lateral cephalogram allows comparison of dental and skeletal positions in the front-to-back dimension.", "Periapical views can clarify local eruption problems but lack a profile view of both jaws."],
    cue: "For a profile discrepancy, look for a record that shows both teeth and jaw bases.",
    refs: ["FGR-2", "FGR-3"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "growth-record-selection",
    sec: "ortho-growth",
    hy: "Match the clinical question to casts, eruption imaging or cephalometric comparison.",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0121",
    phase: "dx",
    stem: "In untreated children studied by Yi et al., the anterior mandibular dentoalveolar concavity moved forward and down on average when tracings were aligned on the cranial base. Sagittal movement varied when tracings were aligned on the mandible. What does the first measurement capture that the second excludes?",
    choices: ["The effect of maxillary displacement on point A", "Local change in point A within the maxilla", "Local change in point B within the mandible", "The effect of mandibular displacement on point B"],
    answer: 3,
    ex: "The concavity on the lower jaw is point B. Aligning the cranial bases captures both displacement of the mandible and local change at point B. Aligning the mandibles retains the local change at B, so that change is part of both measurements.",
    why: ["Maxillary displacement affects point A, but the landmark tracked here lies on the mandible.", "Point A lies on the upper jaw, and aligning a jaw on itself retains local changes within it.", "Both measurements include local change at point B. The mandibular alignment isolates that change.", "Correct. Holding the mandible fixed removes the contribution of its displacement relative to the cranial base from the movement measured at point B."],
    cue: "Ask what moves along with the structure held fixed.",
    refs: ["FGR-4", "FGR-5"],
    cc: "CC34",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "growth-reference-frame",
    sec: "ortho-growth",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0122",
    phase: "dx",
    pbox: {"patient": "Male, 5 years old", "cc": "Father reports, “His bite has looked uneven for a month.”", "hx": ["First dental visit at age 2", "Attends preschool"], "findings": ["Complete primary dentition with interdental spacing", "In occlusion, the distal surfaces of the opposing second molars line up on the right. On the left, the lower distal surface lies ahead of the upper one."]},
    stem: "How should the terminal planes be recorded?",
    choices: ["Right flush, left distal step", "Right mesial step, left flush", "Right flush, left mesial step", "Right distal step, left flush"],
    answer: 2,
    ex: "The even surfaces on the right form a flush plane. The left side shows a mesial step because the lower molar ends farther forward. A left distal step would put the lower surface farther back.",
    why: ["The right side is flush, but the left lower molar ends ahead of its upper partner, not behind it.", "This reverses the sides. The lower molar ends farther forward on the left.", "Correct. The right surfaces are even and the left lower surface is mesial to the upper one.", "The right surfaces line up and the left surfaces differ, so neither side matches this entry."],
    cue: "Name the step from the position of the lower primary molar.",
    refs: ["DEV-3"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "terminal-plane",
    sec: "ortho-development",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0123",
    phase: "plan",
    pbox: {"patient": "Female, 8 years old", "cc": "Mother asks, “Would taking out her baby canines help? Her bottom teeth have overlapped for six months.”", "hx": ["No previous orthodontic treatment", "Swims weekly"], "findings": ["Lower permanent incisors occupy a segment with 21 mm available and require 23 mm for alignment", "Both mandibular primary canines present"]},
    stem: "Which pair describes the current space discrepancy and a reported change in arch length after removal of the lower primary canines?",
    choices: ["A 2 mm shortage and increased arch length", "A 2 mm shortage and reduced arch length", "A 2 mm surplus and reduced arch length", "A 2 mm surplus and increased arch length"],
    answer: 1,
    ex: "The incisors need 2 mm more than the segment provides. Removing the primary canines may let the incisors straighten even as the arch loses length. Attributing better alignment to a gain in arch length overlooks that tradeoff.",
    why: ["The shortage is real, but the reported tradeoff with canine removal is loss of arch length.", "Correct. The segment is 2 mm short, and better incisor alignment can accompany a shorter arch.", "A loss of arch length is possible, but 21 mm available for 23 mm of teeth indicates crowding.", "This reverses the space comparison and mistakes room for the incisors for a gain in total arch length."],
    cue: "Straighter incisors can coexist with a shorter arch.",
    refs: ["DEV-5", "DEV-6"],
    cc: "CC34",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "incisor-crowding-tradeoff",
    sec: "ortho-development",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0124",
    phase: "prev",
    fmt: "least",
    pbox: {"patient": "Male, 6 years old", "cc": "Mother reports, “His front teeth have had a gap when he bites for a year.”", "hx": ["Regular dental visits", "Started first grade this fall"], "findings": ["Anterior open bite", "No active caries"]},
    stem: "Which finding would be LEAST concerning for an effect on tooth position?",
    choices: ["Brief tongue thrust on swallowing with normal posture at rest", "Sustained tongue pressure against the front teeth during rest", "Thumb sucking for several hours every night since infancy", "Regular pacifier use throughout naps and overnight for years"],
    answer: 0,
    ex: "With a normal resting posture, brief tongue contact during a swallow has little influence on tooth position. Forward pressure at rest may look less dramatic, but its duration makes incisor displacement more likely.",
    why: ["Correct. The tongue rests normally between brief swallowing movements, limiting the duration of pressure.", "Focusing on swallowing misses the sustained pressure a forward resting tongue can exert on incisors.", "A habit confined to nighttime can still be prolonged. Persistent thumb sucking is associated with open bite.", "Using a pacifier only during sleep can still involve prolonged sucking, which is linked to anterior open bite."],
    cue: "Ask where the tongue spends the time between swallows.",
    refs: ["DEV-7", "DEV-8"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "sustained-habit",
    sec: "ortho-development",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0125",
    phase: "dx",
    pbox: {"patient": "Female, 14 years old", "cc": "“My bottom teeth have looked crowded for three years.”", "hx": ["No prior extractions", "Plays clarinet"], "findings": ["Mild incisor crowding", "First permanent molars in occlusion show the upper mesiobuccal cusp centered in the lower mesiobuccal groove on the right and distal to it on the left."]},
    stem: "Which entry accurately describes the Angle molar relationships?",
    choices: ["Class I on the right and Class II on the left", "Class III on the right and Class I on the left", "Class I on the right and Class III on the left", "Class II on the right and Class I on the left"],
    answer: 2,
    ex: "The right cusp fits into the groove, giving Class I despite the incisor crowding. The left cusp sits behind the groove, giving Class III. Calling the left side Class II would reverse the direction of the discrepancy.",
    why: ["The right side matches, but Class II would place the upper cusp mesial to the groove on the left.", "This assigns the distal cusp position to the right when it occurs on the left.", "Correct. The cusp and groove align on the right, while the upper cusp lies farther back on the left.", "Class II requires a mesial upper cusp on the right, and the left cusp would need to line up with the groove."],
    cue: "Track the upper cusp separately on each side.",
    refs: ["MAL-1", "MAL-2", "MAL-3"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "angle-molar-landmarks",
    sec: "ortho-class",
    hy: "Use the upper cusp relative to the lower groove on each side.",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0126",
    phase: "dx",
    pbox: {"patient": "Male, 10 years old", "cc": "Father says, “His chin has looked too far out for six months.”", "hx": ["Sealants placed on permanent molars", "Runs track"], "findings": ["Symmetric jaw bases with normal sagittal positions", "Incisors meet edge to edge at first contact", "As the teeth settle into habitual occlusion, the lower incisors move ahead of the uppers and the molars assume a bilateral Class III relationship."]},
    stem: "Which factor best explains the change in occlusion?",
    choices: ["A functional forward shift", "Maxillary skeletal retrusion", "Mandibular prognathism", "Asymmetric mandibular growth"],
    answer: 0,
    ex: "The Class III relationship appears as the mandible advances after initial tooth contact. A prominent chin in habitual occlusion might suggest mandibular prognathism, but the normal jaw positions and change during closure favor a functional shift.",
    why: ["Correct. The incisors change from edge to edge to a reversed relationship as the mandible moves forward.", "Maxillary retrusion can contribute to Class III, but the maxillary base is normally positioned.", "Chin prominence alone can be misleading. The mandibular base is normal and the discrepancy appears during closure.", "Skeletal asymmetry can contribute to Class III, but the examination shows symmetric bases and a forward movement."],
    cue: "Compare first contact with the habitual bite before attributing Class III to the bones.",
    refs: ["MAL-6"],
    cc: "CC34",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "class-three-origin",
    sec: "ortho-class",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0127",
    phase: "dx",
    pbox: {"patient": "Female, 9 years old", "cc": "“One top tooth has been behind my bottom teeth for two months.”", "hx": ["Seasonal allergies", "No history of dental trauma"], "findings": ["One permanent maxillary central incisor in crossbite", "Dental midlines remain aligned during closure"]},
    stem: "Which additional findings best fit the AAPD description of a simple anterior crossbite of dental origin?",
    choices: ["Class III molars with normal incisor inclination", "Class III molars with abnormal incisor inclination", "Class I molars with normal incisor inclination", "Class I molars with abnormal incisor inclination"],
    answer: 3,
    ex: "For a single incisor in crossbite, look for a tilt that explains the reversed contact and a Class I molar relationship. A tipped incisor with Class III molars fits the first criterion alone.",
    why: ["Neither finding fits the simple dental pattern. The expected combination is Class I molars and an incisor tipped into crossbite.", "The incisor tilt could explain the contact, but Class III molars fall outside the Class I pattern described by the AAPD.", "Class I molars fit, but normally inclined incisors give no evidence that tipping caused the crossbite.", "Correct. With Class I molars, abnormal inclination of the affected incisor can account for the crossbite."],
    cue: "Check the molar relationship behind the tipped incisor.",
    refs: ["MAL-8"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "anterior-crossbite-origin",
    sec: "ortho-class",
    hy: "Tooth inclination and jaw-base position call for different workups.",
    checked: R3x2 },

  { ...BASE,
    id: "b-ortho-0128",
    phase: "dx",
    pbox: {"patient": "Male, 12 years old", "cc": "“My bottom front teeth have been in front of my top ones for a year.”", "hx": ["Routine preventive care", "Wears glasses"], "findings": ["All four upper incisors in crossbite", "Adequate space for alignment", "Mandibular base in a normal sagittal position"]},
    stem: "Which additional finding on a lateral cephalogram would most strongly support a skeletal cause for the crossbite?",
    choices: ["Lingual inclination of the upper incisors", "Posterior position of the maxillary base", "Labial inclination of the lower incisors", "Anterior position of the maxillary base"],
    answer: 1,
    ex: "With the mandible normally positioned, a retruded maxilla can produce a skeletal Class III relationship. Lingual tipping of the upper incisors could also put them behind the lower teeth, but it describes a dental contribution.",
    why: ["Upper incisor tipping can cause a dental crossbite even when the jaw bases are normally related.", "Correct. Maxillary retrusion relative to a normally positioned mandible can account for a skeletal Class III crossbite.", "Lower incisor tipping can alter the bite without establishing any discrepancy between the jaw bases.", "A forward maxillary base places the upper jaw farther ahead of the mandible. Maxillary retrusion is the direction that supports a Class III explanation."],
    cue: "With a normally positioned mandible, check how far forward the maxilla sits.",
    refs: ["MAL-6", "MAL-8", "FGR-3"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "anterior-crossbite-origin",
    sec: "ortho-class",
    hy: "Tooth inclination and jaw-base position call for different workups.",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0129",
    phase: "prev",
    pbox: {"patient": "Female, 6 years old", "cc": "\"For a month I've been wondering when she should first see an orthodontist.\" (Mother)", "hx": ["Sealants placed at the last visit", "No previous orthodontic evaluation"], "findings": ["Permanent mandibular central incisors present", "No apparent crowding or crossbite"]},
    stem: "Which advice follows the American Association of Orthodontists (AAO) recommendation?",
    choices: ["Wait for visible crowding to schedule a visit", "Schedule an evaluation by age seven", "Arrange to start active treatment by age seven", "Wait until the last primary tooth is lost"],
    answer: 1,
    ex: "The AAO recommends a first orthodontic assessment by seven even when the bite appears normal. Planning to start treatment by that birthday confuses the purpose of the visit with its outcome. The orthodontist may recommend observation.",
    why: ["Waiting for crowding makes screening depend on a visible problem that the AAO does not require.", "Correct. An evaluation by seven gives the orthodontist a chance to assess development.", "The age target applies to the first assessment. Active care may be unnecessary at that visit.", "Waiting for the entire primary dentition to shed could delay evaluation beyond the recommended age."],
    cue: "By seven, check development. Treatment depends on the findings.",
    refs: ["OSC-1"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "evaluation-timing",
    sec: "ortho-screen",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0130",
    phase: "dx",
    pbox: {"patient": "Male, 9 years old", "cc": "\"He has been losing baby teeth for two years. Are his new teeth coming in normally?\" (Father)", "hx": ["No history of dental trauma", "Plays soccer"], "findings": ["Mixed dentition", "Healthy gingiva"]},
    stem: "Which additional maxillary finding would most strongly suggest a mesiodens?",
    choices: ["One first permanent molar is caught beneath the primary second molar", "One premolar erupts out of line after early primary molar loss", "One canine projects over a lateral incisor root radiographically", "One central incisor is late and its primary predecessor remains"],
    answer: 3,
    ex: "A mesiodens is an extra tooth near the midline that can block or redirect a permanent central incisor. A delay on one side with the primary incisor still present raises suspicion for this obstruction. A canine overlapping a lateral incisor root also warrants investigation, but the concern there is canine impaction.",
    why: ["The obstruction is in the molar region, where a mesially directed first molar can catch under the primary second molar.", "Early molar loss can shorten the arch and contribute to ectopic premolar eruption away from the midline.", "Overlap near the lateral incisor raises concern about the eruption path of the canine.", "Correct. A retained primary incisor and asymmetric central incisor eruption are clues to a possible midline obstruction."],
    cue: "One central incisor lags behind its partner. Look for an extra tooth.",
    refs: ["OSC-3", "OSC-6", "OSP-1", "OSC-8"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "incisor-obstruction",
    sec: "ortho-screen",
    hy: "Investigate a delayed central incisor and localize a possible obstruction.",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0131",
    phase: "plan",
    pbox: {"patient": "Female, 7 years old", "cc": "\"Her back teeth have looked stuck for three months.\" (Mother)", "hx": ["Uses fluoride toothpaste", "No dental pain"], "findings": ["Bitewings show both upper first permanent molars angled mesially under the distal contours of the primary second molars", "Engagement is deep on the right with extensive primary root resorption and shallow on the left with minimal resorption."]},
    stem: "Which plan best reflects the likelihood of persistent impaction?",
    choices: ["Consider early intervention, prioritizing the right side", "Consider early intervention, prioritizing the left side", "Observe both sides because bilateral cases tend to resolve", "Give both sides equal priority because the paths are similar"],
    answer: 0,
    ex: "Bilateral involvement raises concern for persistence, and the deeper engagement and greater primary root damage make the right side especially concerning. Giving both sides equal priority based on their mesial paths misses those differences. Some ectopic molars do free themselves, so the findings guide an assessment of risk.",
    why: ["Correct. The right side has both greater impaction and more resorption, which favor persistence.", "The left side has the shallower engagement and less damage to the primary tooth.", "Spontaneous release is possible, but bilateral involvement increases concern that the molars will remain trapped.", "The eruption paths explain the entrapment. The unequal depth and root damage distinguish the risks."],
    cue: "Compare the depth of the lock and the damage to the primary root.",
    refs: ["OSC-6", "OSC-7"],
    cc: "CC34",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "ectopic-first-molar",
    sec: "ortho-screen",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0132",
    phase: "dx",
    fmt: "least",
    pbox: {"patient": "Male, 11 years old", "cc": "\"For two months I've wondered if his upper eye teeth have room to come in.\" (Father)", "hx": ["Restoration placed on tooth 30 last year"], "findings": ["Late mixed dentition", "Both permanent maxillary canines are unerupted."]},
    stem: "Which additional finding would be LEAST suggestive of canine impaction?",
    choices: ["Canine crown overlapping the lateral incisor root on a panoramic view", "Abnormal canine inclination on a panoramic view", "Symmetric, palpable canine bulges", "A peg-shaped maxillary lateral incisor"],
    answer: 2,
    ex: "At this stage, failure to feel an expected canine bulge raises concern. Matching palpable bulges are comparatively reassuring. A peg-shaped lateral incisor may look like an unrelated variation in crown shape, but it warrants closer attention to canine eruption.",
    why: ["Radiographic overlap is a clue to possible impaction, although it does not establish damage to the lateral root.", "An unusual angle on the panoramic image can signal an abnormal eruption path.", "Correct. Both bulges can be felt in corresponding positions, so the concerning palpation finding is absent.", "A peg lateral is associated with possible canine impaction and warrants investigation."],
    cue: "Compare canine bulges and check the nearby lateral incisors.",
    refs: ["OSC-8"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "canine-surveillance",
    sec: "ortho-screen",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0133",
    phase: "plan",
    pbox: {"patient": "Female, 8 years old", "cc": "\"Her teeth have looked off on the right for six months.\" (Father)", "hx": ["No previous orthodontic treatment", "Plays the violin"], "findings": ["At first contact the midlines coincide and the posterior teeth meet cusp to cusp bilaterally", "In full occlusion the upper midline is 3 mm left of the lower midline, with a right posterior crossbite."]},
    stem: "Which interpretation of the transverse problem should guide treatment planning?",
    choices: ["Right-sided involvement with a rightward mandibular shift", "Right-sided involvement with a leftward mandibular shift", "Bilateral involvement with a leftward mandibular shift", "Bilateral involvement with a rightward mandibular shift"],
    answer: 3,
    ex: "The lower midline ends up to the right of the upper one after the two initially coincide. This indicates a rightward functional shift. The final crossbite looks right-sided, but the cusp-to-cusp contacts on both sides before the slide suggest bilateral involvement.",
    why: ["The direction is correct, but focusing on the final crossbite overlooks the left cusp-to-cusp contact before the slide.", "The upper midline lies to the left because the mandible moved right. Both sides showed abnormal initial contacts.", "The first contacts suggest bilateral involvement, but the lower midline finishes to the right of the upper one.", "Correct. The initial contacts implicate both sides, and the lower midline shifts right as the teeth come together."],
    cue: "Trace both sides from first contact to the final bite.",
    refs: ["OSC-9"],
    cc: "CC34",
    fk: "FK1",
    cog: 3,
    diff: 2,
    concept: "functional-shift",
    sec: "ortho-screen",
    hy: "A unilateral appearance can mask bilateral involvement. Follow closure to decide timing.",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0134",
    phase: "plan",
    fmt: "not",
    pbox: {"patient": "Male, 8 years old", "cc": "\"I've worried about that gap since his baby tooth came out six weeks ago.\" (Mother)", "hx": ["Primary mandibular second molar extracted for caries", "Cooperates well during dental visits"], "findings": ["Mild lower incisor crowding", "Intact restorations on both mandibular first permanent molars"]},
    stem: "Which statement is NOT supported when counseling the family about the extraction and space maintenance?",
    choices: ["Loss of arch length increases the risk of worsening crowding", "Space maintenance helps preserve the existing arch perimeter", "Evidence shows space maintenance prevents later malocclusion", "Loss of arch length increases the risk of ectopic eruption"],
    answer: 2,
    ex: "The lower incisors are already crowded, so further loss of arch length could worsen the crowding. A space maintainer helps conserve arch perimeter by holding the remaining teeth in place. That immediate goal is reasonable, but AAPD notes that evidence for space maintainers preventing or reducing malocclusion is lacking.",
    why: ["The existing crowding makes further loss of space a concern because the teeth would have even less room.", "Keeping the remaining teeth in their relative positions helps conserve arch dimensions after early molar loss.", "Correct. AAPD says evidence that space maintainers prevent or reduce the severity of malocclusion is lacking, even though the appliance is designed to hold space.", "Premature molar loss can shorten the arch, leaving too little room for a tooth to erupt in its usual position."],
    cue: "Holding space is the goal; a better long-term bite is not proven.",
    refs: ["OSP-1", "OSP-2", "OSP-11"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "maintenance-assessment",
    sec: "ortho-space",
    hy: "Use the successor, time since loss and practical risks to individualize the plan.",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0135",
    phase: "tx",
    fmt: "not",
    stem: "During sustained orthodontic loading, which response is NOT expected in a compressed region of viable periodontal ligament under the pressure-tension model?",
    choices: ["Release of local prostaglandins", "A rise in tissue oxygen tension", "Stabilization of hypoxia-inducible factor 1", "Increased expression of RANKL by fibroblasts"],
    answer: 1,
    ex: "Compression reduces local blood flow and lowers oxygen availability. The low oxygen level stabilizes hypoxia-inducible factor 1, which promotes RANKL expression in ligament fibroblasts. Increased RANKL may seem unlikely in a poorly perfused area, but it is part of the response to low oxygen.",
    why: ["Sustained loading promotes release of chemical mediators, including prostaglandins.", "Correct. Reduced perfusion in the compressed ligament favors a fall in oxygen tension.", "Low oxygen stabilizes this transcription factor in the compressed region.", "The response to low oxygen promotes fibroblast expression of RANKL and favors osteoclast differentiation."],
    cue: "Compression reduces flow. Low oxygen activates local signaling.",
    refs: ["OTM-3", "OTM-9"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 3,
    concept: "ligament-response",
    sec: "ortho-movement",
    hy: "Connect force and local blood flow to the net change in bone.",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0136",
    phase: "tx",
    stem: "An orthodontic force stretches a region of periodontal ligament where blood flow remains intact. Which cellular activity directly produces the expected net change in adjacent bone?",
    choices: ["Osteoblasts depositing bone", "Osteoclasts resorbing bone", "Osteocytes sensing fluid displacement", "Fibroblasts detecting ligament strain"],
    answer: 0,
    ex: "The stretched region is under tension, where osteoblasts add bone along the socket. Osteocytes sense mechanical changes, but sensing the strain is a different step from depositing bone.",
    why: ["Correct. Tension favors net bone formation by osteoblasts.", "Osteoclasts remove bone, the predominant response where the ligament is compressed.", "Osteocytes detect strain transmitted by moving fluid. Osteoblasts carry out the net deposition.", "Ligament fibroblasts can sense strain, but the cells depositing bone here are osteoblasts."],
    cue: "On the tension side, osteoblasts build bone.",
    refs: ["OTM-3", "OTM-4", "OTM-10"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "ligament-response",
    sec: "ortho-movement",
    hy: "Connect force and local blood flow to the net change in bone.",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0137",
    phase: "tx",
    stem: "Two compressed regions of the same periodontal ligament respond differently to an orthodontic force. Blood flow stops at site A but continues at a reduced level at site B. Compared with site B, when and from which side should bone removal begin at site A?",
    choices: ["Earlier, from the ligament side", "Earlier, from the marrow side", "Later, from the marrow side", "Later, from the ligament side"],
    answer: 2,
    ex: "Loss of circulation at A can cause ligament cell death and delay osteoclast recruitment from neighboring marrow. This favors undermining resorption. Choosing a delayed start on the ligament side recognizes the lag but assigns the route of frontal resorption, which is favored at the still-perfused site B.",
    why: ["Earlier resorption at the ligament surface fits site B, where blood still circulates.", "The marrow route fits A, but recruitment from adjacent marrow takes longer.", "Correct. After local flow stops, osteoclasts can reach the socket wall from the marrow side after a delay.", "The delay fits vascular occlusion, but direct frontal resorption is favored where perfusion persists."],
    cue: "With flow cut off, bone removal starts later from behind the socket wall.",
    refs: ["OTM-5", "OTM-6", "OTM-7", "OTM-8"],
    cc: "CC34",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "resorption-route",
    sec: "ortho-movement",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0138",
    phase: "tx",
    stem: "In conventional fixed braces with individual elastic ties, which component connects the brackets and supplies the force used to align the teeth?",
    choices: ["Archwire", "Bracket", "Elastic ligature", "Bonding adhesive"],
    answer: 0,
    ex: "The archwire spans the brackets and applies the aligning force. The elastic ligature may look like the active part because it stretches, but its job here is to hold the wire in the bracket.",
    why: ["Correct. The archwire connects the brackets and applies force to move the teeth.", "Each bracket provides an attachment on an individual tooth for the wire.", "An individual elastic tie secures the wire at a bracket.", "The adhesive bonds the bracket to enamel rather than connecting adjacent brackets."],
    cue: "The wire moves the teeth. Each tie holds the wire.",
    refs: ["OAP-1"],
    cc: "CC34",
    fk: "FK1",
    cog: 1,
    diff: 1,
    concept: "fixed-appliance-parts",
    sec: "ortho-movement",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0139",
    phase: "prev",
    pbox: {"patient": "Female, 16 years old", "cc": "\"My teeth have looked straight for two months. Can I stop wearing this now?\"", "hx": ["Braces removed two months ago", "Orthodontist prescribed a removable retainer during sleep each night", "Runs track"], "findings": ["Incisors remain aligned", "Retainer seats fully and comfortably"]},
    stem: "What is the main purpose of continuing to wear her retainer?",
    choices: ["Reduce the risk of root resorption", "Refine the inclination of the incisors", "Increase the width of the dental arch", "Reduce the risk of orthodontic relapse"],
    answer: 3,
    ex: "Her straight incisors and comfortable retainer fit show that the correction has held so far. The teeth can still drift back, so she should continue wearing the retainer as prescribed. Refining incisor inclination would require further active movement, whereas her goal now is to maintain the result.",
    why: ["Root resorption is a possible complication of active tooth movement. Her retainer is prescribed to control tooth position after treatment.", "Changing the angle of the incisors would move them away from the positions the retainer is meant to preserve.", "Increasing arch width is an active treatment goal. Her retainer holds her teeth in their corrected positions.", "Correct. Continued wear helps keep the teeth from shifting toward their original positions even while they look straight."],
    cue: "Retention protects the correction even when the teeth look straight.",
    refs: ["OAP-2", "OTM-11"],
    cc: "CC34",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "active-care-and-retention",
    sec: "ortho-movement",
    checked: R3x2 },

  { ...BASE,
    id: "b-ortho-0140",
    phase: "dx",
    stem: "As the incisors first separate during normal mouth opening, which combination of movement and joint compartment describes the hinge action of the mandibular condyle?",
    choices: ["Rotation above the disc", "Rotation below the disc", "Translation above the disc", "Translation below the disc"],
    answer: 1,
    ex: "The condyle turns against the underside of the disc as opening begins. Translation above the disc also contributes to opening, but it accounts for forward travel as the mouth opens wider.",
    why: ["This places rotation on the temporal side of the disc. The condyle rotates on the lower side.", "Correct. The lower compartment lies between the disc and condyle, where the hinge movement occurs.", "Forward sliding in the upper compartment describes translation during wider opening.", "The compartment is right, but the hinge action is rotation."],
    cue: "The condyle turns under the disc.",
    refs: ["TMJ-3", "TMJ-4"],
    cc: "CC35",
    fk: "FK1",
    cog: 1,
    diff: 1,
    concept: "joint-compartments",
    sec: "ortho-joint",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0141",
    phase: "dx",
    pbox: {"patient": "Male, 32 years old", "cc": "\"My jaw has felt tired at dinner for two weeks.\"", "hx": ["Seasonal allergies", "Plays the trumpet"], "findings": ["Full, painless jaw motion", "The examiner asks him to separate his teeth against gentle upward pressure on his chin."]},
    stem: "Which muscle assists the movement he is asked to make?",
    choices: ["Medial pterygoid", "Lateral pterygoid", "Masseter", "Temporalis"],
    answer: 1,
    ex: "He must depress the mandible to open against the examiner’s hand. The lateral pterygoid assists opening, whereas the medial pterygoid helps raise the mandible.",
    why: ["The medial pterygoid assists closure, which would bring the teeth together.", "Correct. The lateral pterygoid contributes to the opening effort against resistance.", "The masseter helps close the jaw, moving the chin in the direction of the applied pressure.", "The temporalis contributes to elevation, the opposite of the requested movement."],
    cue: "Of the two pterygoids, the lateral one helps open the jaw.",
    refs: ["TMJ-5"],
    cc: "CC35",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "opening-muscles",
    sec: "ortho-joint",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0142",
    phase: "dx",
    pbox: {"patient": "Female, 28 years old", "cc": "\"For three months my jaw has caught when I yawn.\"", "hx": ["Third molars removed at age 20"], "findings": ["Closed-mouth MRI shows both discs anterior to their respective condyles", "On opening, the right disc stays anterior. The left disc lies between the advancing condyle and the articular eminence."]},
    stem: "Which interpretation best describes disc recapture on these images?",
    choices: ["Bilateral recapture", "Right recapture only", "Neither disc recaptured", "Left recapture only"],
    answer: 3,
    ex: "Only the left disc resumes its normal relationship to the condyle during opening. The closed view establishes bilateral displacement, but it cannot establish that both discs remain displaced.",
    why: ["Bilateral recapture would require the right disc to return to position as well.", "This reverses the sides. The right disc remains ahead of its condyle on opening.", "Both discs start out displaced, but the left disc returns to its usual position.", "Correct. The left disc comes back between the eminence and condyle while the right disc stays anterior."],
    cue: "Compare each disc with its own condyle in both views.",
    refs: ["TMJ-6", "TMJ-7", "TMD-9"],
    cc: "CC35",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "disc-recapture",
    sec: "ortho-joint",
    checked: R1x1 },

  { ...BASE,
    id: "b-ortho-0143",
    phase: "plan",
    fmt: "least",
    pbox: {"patient": "Male, 24 years old", "cc": "\"My jaw has clicked for five years. Should I worry?\"", "hx": ["Completed orthodontic treatment at age 18", "Swims regularly"], "findings": ["Stable, painless click on opening", "Full motion without stiffness or locking", "Bite unchanged"]},
    stem: "Which recommendation is LEAST appropriate?",
    choices: ["Restart orthodontic treatment to correct the click", "Leave the sound untreated while function is normal", "Report any pain that develops with clicking", "Return for evaluation if the jaw starts locking"],
    answer: 0,
    ex: "An isolated, painless click with normal function needs no treatment. Prior braces do not establish a cause or justify another course of orthodontics. New locking would warrant reassessment because it changes the clinical picture.",
    why: ["Correct. The sound alone needs no correction, and research does not support blaming braces for it.", "Observation fits a stable, painless sound with unrestricted opening.", "Pain accompanying the sound could indicate a joint disorder and is worth reporting.", "Locking would change an isolated sound into a concern about function."],
    cue: "A stable click alone needs no correction.",
    refs: ["TMD-1", "TMD-2"],
    cc: "CC35",
    fk: "FK1",
    cog: 2,
    diff: 1,
    concept: "painless-click",
    sec: "ortho-tmd",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0144",
    phase: "dx",
    pbox: {"patient": "Female, 41 years old", "cc": "\"Chewing has made my left cheek ache for a month.\"", "hx": ["Migraine", "Wears a removable retainer"], "findings": ["Left masseter myalgia confirmed after evaluation", "Sustained masseter palpation reproduces her ache. It spreads from the examiner’s fingertip toward the angle of the jaw but stays within the masseter", "Left joint palpation elicits a different soreness. Jaw movements produce no familiar joint pain."]},
    stem: "Which adult DC/TMD description best fits the pain she recognizes?",
    choices: ["Local myalgia", "Myofascial pain with referral", "Myofascial pain without referral", "Temporomandibular joint arthralgia"],
    answer: 2,
    ex: "The familiar ache spreads past the palpation site but stays inside the affected muscle. Referral requires pain beyond the muscle’s edge. The separate soreness during joint palpation does not reproduce her complaint.",
    why: ["Local myalgia would keep the pain directly under the examiner’s finger.", "Spread alone is not referral, and her ache never crosses the masseter boundary.", "Correct. Her familiar pain extends beyond the point of pressure while remaining in the same muscle.", "Joint tenderness can be incidental. Neither joint palpation nor movement reproduces familiar joint pain."],
    cue: "For referral, trace the ache past the muscle’s edge.",
    refs: ["TMD-4", "TMD-5", "TMD-6", "OFP-2"],
    cc: "CC35",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "familiar-pain-location",
    sec: "ortho-tmd",
    hy: "Use familiar pain and its location to distinguish joint and muscle pain.",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0145",
    phase: "plan",
    fmt: "least",
    pbox: {"patient": "Male, 15 years old", "cc": "\"My jaw has been sore after meals for ten days.\"", "hx": ["No recent facial injury", "Plays clarinet"], "findings": ["Full active and passive opening", "No dental source of pain identified"]},
    stem: "Under AAPD guidance, which additional finding provides the LEAST support for TMJ imaging?",
    choices: ["Crepitation over the left joint", "A recent change in occlusion", "Pain localized to the right joint", "Isolated masseter tenderness"],
    answer: 3,
    ex: "Isolated masseter tenderness directs attention to a chewing muscle and gives little reason to image the joint. A recent bite change can seem less directly related, but the AAPD includes it among the indications for joint imaging.",
    why: ["Crepitation on examination supports joint imaging even with full opening.", "A change in how the teeth meet is an AAPD indication for imaging.", "Pain that appears to originate in the joint supports imaging that joint.", "Correct. Isolated muscle tenderness does not point to a joint source of pain."],
    cue: "Look for joint pain, crepitation or a changed bite.",
    refs: ["TMD-3", "TMD-7"],
    cc: "CC35",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "pediatric-joint-imaging",
    sec: "ortho-tmd",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0146",
    phase: "plan",
    pbox: {"patient": "Female, 11 years old", "cc": "\"Her teeth have been meeting differently for two months.\" (Parent)", "hx": ["Juvenile idiopathic arthritis", "Sealants placed last year"], "findings": ["No jaw pain", "Recent panoramic radiograph shows no gross condylar changes", "Her rheumatologist suspects TMJ involvement."]},
    stem: "According to the AAPD, which imaging study best assesses her TMJs for active inflammation?",
    choices: ["Repeat panoramic radiography", "Cone-beam CT of the TMJs", "TMJ MRI with contrast", "TMJ MRI without contrast"],
    answer: 2,
    ex: "Juvenile idiopathic arthritis can damage the TMJs without causing pain, and a panoramic radiograph can miss degeneration. MRI without contrast may seem sufficient because MRI can show the disc. For active inflammation in children with juvenile idiopathic arthritis, the AAPD identifies contrast-enhanced MRI as the reference study.",
    why: ["Repeating the panoramic study may show gross bone changes, but it still cannot show joint soft tissues or rule out degeneration.", "Cone-beam CT detects subtle bone abnormalities, but bone changes alone do not establish whether inflammation is active.", "Correct. Contrast-enhanced MRI can detect active inflammation even when the child reports no joint pain.", "Open and closed MRI views show disc position and shape. Evaluating active inflammation in juvenile idiopathic arthritis calls for a protocol with contrast."],
    cue: "Painless joints can still be inflamed in juvenile idiopathic arthritis.",
    refs: ["TMD-10", "TMD-8", "TMD-9"],
    cc: "CC35",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "jia-imaging",
    sec: "ortho-tmd",
    checked: R2x2 },

  { ...BASE,
    id: "b-ortho-0147",
    phase: "tx",
    pbox: {"patient": "Male, 38 years old", "cc": "\"My jaw has hurt more every time I put in my splint this week.\"", "hx": ["Splint prescribed for TMD pain", "Dental cleaning two months ago"], "findings": ["The added pain subsides when he removes the splint", "Jaw opening is unrestricted."]},
    stem: "What should he do now?",
    choices: ["Continue wearing the splint and call the prescribing dentist", "Stop wearing the splint and call the prescribing dentist", "Stop wearing the splint and try a soft diet at home", "Continue wearing the splint and try a soft diet at home"],
    answer: 1,
    ex: "His jaw hurts more each time he inserts the splint and improves when he removes it. He should stop wearing it and call the prescribing dentist. Continuing to wear it while awaiting advice would keep triggering the pain.",
    why: ["Calling the dentist is appropriate, but the repeated pain with insertion warrants stopping use now.", "Correct. The splint consistently increases his pain, so he should stop using it and consult the prescriber.", "Stopping wear removes the trigger. Soft foods may help with discomfort, but the dentist still needs to review the problem.", "A soft diet may ease jaw discomfort, but he would still be wearing a painful splint without seeking advice."],
    cue: "If a TMD splint hurts, pause wear and call the prescriber.",
    refs: ["TMD-12", "TMD-13"],
    cc: "CC35",
    fk: "FK1",
    cog: 2,
    diff: 2,
    concept: "reversible-care",
    sec: "ortho-tmd",
    hy: "Choose a reversible first step and reassess painful appliances.",
    checked: R3x2 },

  { ...BASE,
    id: "b-ortho-0148",
    phase: "plan",
    pbox: {"patient": "Female, 56 years old", "cc": "\"I’ve felt electric jolts in my right lower teeth every day for three weeks.\"", "hx": ["Acetaminophen provides no relief", "Plays tennis"], "findings": ["Attacks last 15 seconds and sometimes follow a breeze against her cheek", "Dental evaluation excludes a tooth source", "Jaw movements leave symptoms unchanged. Masseter palpation causes an unfamiliar dull ache."]},
    stem: "Which next step best addresses the recurring attacks?",
    choices: ["Arrange medical evaluation for possible trigeminal neuralgia", "Begin treatment for myalgia based on masseter tenderness", "Defer medical assessment until the pain becomes continuous", "Document confirmed trigeminal neuralgia based on the trigger"],
    answer: 0,
    ex: "Brief, one-sided shocks triggered by wind suggest trigeminal neuralgia. Frequent attacks despite analgesia and the exclusion of a dental cause support medical assessment. The unfamiliar ache with muscle pressure does not establish myalgia as the source of the shocks.",
    why: ["Correct. The attacks warrant medical evaluation, with trigeminal neuralgia among the possibilities.", "Muscle pressure produces a different pain, and jaw motion does not modify the complaint.", "Frequent attacks warrant assessment even when pain resolves between episodes.", "Wind can trigger trigeminal neuralgia, but that history alone cannot confirm the diagnosis."],
    cue: "Frequent shocks deserve assessment even if each lasts only seconds.",
    refs: ["OFP-4", "OFP-5", "OFP-6", "TMD-4"],
    cc: "CC35",
    fk: "FK1",
    cog: 3,
    diff: 3,
    concept: "shock-like-pain",
    sec: "ortho-pain",
    checked: R2x2 },
 {
   id: 'b-ortho-0150',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 7 years old',
     cc: '“His bottom front teeth look crowded.” (parent, 2 months)',
     hx: [
       'Healthy; no medications',
       'No prior orthodontics or jaw pain'
     ],
     findings: [
       'Permanent first molars and mandibular central incisors erupting',
       'All primary canines and primary molars remain present',
       'Mild lower incisor crowding; normal arch width; no midline shift'
     ]
   },
   stem: 'Which chairside approach is most appropriate at this visit?',
   choices: [
     'Defer arch-length checks until second molars erupt',
     'Palpate for unerupted teeth and assess arch length',
     'Extract primary canines to preserve total arch length',
     'Place a space maintainer to relieve the crowding'
   ],
   answer: 1,
   fixed: false,
   ex: 'The mix of erupting permanent first molars and incisors alongside retained primary canines and molars places him in early mixed dentition, where mild incisor crowding is common. Appropriate screening at this stage includes palpating for unerupted teeth and checking arch length during incisor eruption. Extracting mandibular primary canines is the most tempting shortcut, yet it sacrifices arch length rather than preserving it.',
   why: [
     'Waiting until second molars erupt skips incisor-stage space analysis and confuses early mixed-dentition checks with late mixed-dentition priorities.',
     'Correct. Early mixed-dentition exams include palpating for unerupted teeth and evaluating arch length as incisors erupt.',
     'Removing mandibular primary canines may give incisors more alignment room, but it causes arch-length loss rather than preserving it.',
     'A space maintainer holds existing tooth positions after premature loss and does not align crowded incisors.'
   ],
   cue: 'Early mixed dentition: palpate unerupted teeth and check arch length as incisors arrive.',
   refs: [
     'DEV-1',
     'DEV-2',
     'DEV-5',
     'DEV-6',
     'OSP-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'mixed-dentition-screen',
   sec: 'ortho-development',
   phase: 'prev',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0151',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 9 years old',
     cc: '“His back teeth shift sideways when he bites.” (parent, 5 months)',
     hx: [
       'Healthy; no medications',
       'No TMJ clicking or jaw pain'
     ],
     findings: [
       'Midlines match at first contact with cusps meeting tip to tip',
       'At full closure, lower midline shifts left into left posterior crossbite',
       'Orthodontic records confirm narrow maxilla with growth remaining'
     ]
   },
   stem: 'After recommending orthodontic assessment for possible palatal expansion, which counseling point is most accurate?',
   choices: [
     'Waiting until jaw growth finishes improves sutural widening',
     'Widening during growth can ease crowding in narrow arches',
     'Correcting a functional shift primarily serves to prevent TMD',
     'Unilateral crossbite with shift confirms one-sided narrowing'
   ],
   answer: 1,
   fixed: false,
   ex: 'Palatal expansion separates the two halves of the palate along the midline suture as bone fills in, so it is ideally performed while growth continues and can help reduce crowding in an abnormally narrow maxilla. The unilateral crossbite with a functional shift is the classic trap, because it typically reflects bilateral constriction rather than a single-sided defect. Early correction may improve function and reduce mandibular asymmetry, but it should not be promised to prevent temporomandibular disorders.',
   why: [
     'Palatal expanders are ideally used while the child is still growing, when the midline suture separates readily.',
     'Correct. Widening an abnormally narrow upper arch during growth separates the palatal halves and can reduce crowding.',
     'Research does not support blaming malocclusion for TMDs, and early shift correction is not promised to prevent TMD.',
     'A unilateral posterior crossbite with a compensatory midline slide usually masks bilateral maxillary constriction with a functional shift.'
   ],
   cue: 'Expand while growing; a shifting unilateral crossbite usually hides bilateral narrowing.',
   refs: [
     'OAP-4',
     'OSC-9',
     'OSC-10',
     'TMD-2'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'palatal-expansion',
   sec: 'ortho-movement',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0152',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Female, 8 years old',
     cc: '“Her top right front tooth still isn’t showing.” (parent, 6 months)',
     hx: [
       'Healthy; no medications',
       'Midline supernumerary tooth extracted 6 months ago'
     ],
     findings: [
       'Tooth 9 erupted; tooth E exfoliated; space equals width of tooth 9',
       'Tooth 8 not clinically visible',
       'Periapical radiograph shows tooth 8 progressing closer to the crest'
     ]
   },
   stem: 'Under AAPD guidance, which next step is most appropriate?',
   choices: [
     'Continue monitoring eruption without immediate surgery',
     'Proceed directly with surgical exposure and orthodontic traction',
     'Assure the parent emergence will finish within three months',
     'Begin space regaining to open extra room for tooth 8'
   ],
   answer: 0,
   fixed: false,
   ex: 'AAPD guidance calls for clinical and radiographic reevaluation six months after removing an obstructing supernumerary tooth to confirm whether the incisor is moving. Because the radiograph demonstrates eruptive progress and adequate arch space already exists, continued observation is appropriate without rushing to surgical exposure and traction. Promising full emergence within three months is tempting to reassure the family, but eruption timing cannot be guaranteed.',
   why: [
     'Correct. Radiographic progress toward the crest at six months supports ongoing observation rather than immediate surgery.',
     'Exposure with traction may be needed if eruption fails after 6 to 12 months, not automatically when the tooth is actively advancing.',
     'AAPD guidance provides no guaranteed eruption date, so promising emergence in three months overstates certainty.',
     'Active space regaining addresses an arch-length shortage, whereas space already matches the contralateral incisor width.'
   ],
   cue: 'Moving on the 6-month radiograph means keep watching—no rush to expose, no promised date.',
   refs: [
     'OSC-5',
     'OSP-8',
     'OSP-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'eruption-follow-up',
   sec: 'ortho-screen',
   phase: 'fu',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0153',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 10 years old',
     cc: '“Still no sign of his other front tooth.” (parent, 10 months)',
     hx: [
       'Healthy; no medications',
       'Midline supernumerary tooth removed 10 months ago'
     ],
     findings: [
       'Tooth 9 erupted and measures 9 mm wide; tooth E exfoliated',
       'Tooth 8 remains unchanged in position on periapical radiograph',
       'Space measured for tooth 8 is 6 mm'
     ]
   },
   stem: 'Under AAPD guidance, which next step is most appropriate?',
   choices: [
     'Place a passive maintainer to hold the 6 mm',
     'Begin surgical exposure with orthodontic traction now',
     'Continue observation alone for twelve more months',
     'Analyze diagnostic records to evaluate regaining 3 mm'
   ],
   answer: 3,
   fixed: false,
   ex: 'Comparing the 9 mm width of erupted tooth 9 with the 6 mm available space reveals a 3 mm deficit, so the prerequisite of sufficient space for spontaneous or assisted eruption is unmet. Before active space recovery or exposure decisions, diagnostic records must be analyzed for development, age at loss, space needs, and coexisting problems. Jumping directly to surgical exposure and traction is the main trap, because AAPD guidance pairs that step with sufficient space.',
   why: [
     'A passive maintainer would lock in the inadequate 6 mm opening instead of addressing the 3 mm crowding deficit.',
     'AAPD considers exposure and traction after 6 to 12 months without eruption when adequate space exists, which is absent here.',
     'Ten months without progress plus a 3 mm shortage warrants diagnostic assessment rather than another year of passive watching.',
     'Correct. A 3 mm discrepancy requires analyzing diagnostic records to evaluate space regaining before assisted eruption.'
   ],
   cue: 'Check space before traction: 9 mm needed minus 6 mm available equals 3 mm short.',
   refs: [
     'DEV-5',
     'OSC-5',
     'OSP-2',
     'OSP-8',
     'OSP-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'post-removal-eruption',
   sec: 'ortho-screen',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0154',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 9 years old',
     cc: '“Can we reopen room for his lower tooth?” (parent, 2 months)',
     hx: [
       'Healthy; good oral hygiene',
       'Tooth T extracted for caries 1 year ago; no maintainer placed'
     ],
     findings: [
       'Tooth 30 has tipped mesially into tooth T’s space',
       'Unerupted tooth 29 shows insufficient arch space',
       'Diagnostic records complete; active regaining planned; no comprehensive plan yet'
     ]
   },
   stem: 'Which fixed appliance and retention endpoint best fit this plan?',
   choices: [
     'Band and loop; hold gain until adjacent permanent teeth erupt',
     'Band and loop; remove once target width is reached',
     'Lip bumper; hold gain until adjacent permanent teeth erupt',
     'Lip bumper; remove once target width is reached'
   ],
   answer: 2,
   fixed: true,
   ex: 'A lip bumper is a fixed space-regaining appliance capable of recovering lost arch perimeter after mesial drift of tooth 30, and that gained space must be held until adjacent permanent teeth finish erupting or comprehensive treatment starts. Choosing a band and loop with the same retention endpoint is tempting because it is a familiar fixed appliance, but it is a passive maintainer designed to preserve space rather than recover lost width. Stopping retention as soon as target width appears risks losing the recovered space.',
   why: [
     'The retention timing fits, but a band and loop is a passive unilateral maintainer and cannot actively regain lost space.',
     'A band and loop only holds current positions, and removing support immediately leaves regained space unretained before adjacent teeth erupt.',
     'Correct. A lip bumper can actively regain mandibular space, which should be maintained until adjacent permanent teeth erupt completely.',
     'The lip bumper can recover the space, but stopping retention immediately omits holding the gain through adjacent tooth eruption.'
   ],
   cue: 'Lip bumper regains; hold the gain until adjacent permanent teeth fully erupt.',
   refs: [
     'OSP-2',
     'OSP-4',
     'OSP-9',
     'OSP-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'space-recovery',
   sec: 'ortho-space',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0155',
   lec: 'ortho',
   type: 'mcq',
   fmt: 'except',
   stem: 'Each of the following is classified as a fixed unilateral space maintainer EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Band and loop',
     'Crown and loop',
     'Distal shoe',
     'Transpalatal arch'
   ],
   answer: 3,
   fixed: false,
   ex: 'Band-and-loop, crown-and-loop, and distal-shoe designs are fixed unilateral space maintainers serving one side of an arch. A transpalatal arch is fixed but bilateral, spanning across the palate to connect both sides. Distal shoe is a frequent distractor for students who forget it belongs with the fixed unilateral designs.',
   why: [
     'Band and loop is classified as a fixed unilateral space maintainer.',
     'Crown and loop is classified as a fixed unilateral space maintainer.',
     'Distal shoe is classified as a fixed unilateral space maintainer.',
     'Correct. A transpalatal arch is a fixed bilateral space maintainer rather than a unilateral design.'
   ],
   cue: 'Unilateral fixed: band-loop, crown-loop, distal shoe; bilateral fixed: LLHA, Nance, TPA.',
   refs: [
     'OSP-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 1,
   diff: 1,
   concept: 'maintainer-design',
   sec: 'ortho-space',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0156',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 8 years old',
     cc: '“His spacer is pressing into his gums.” (parent, 2 weeks)',
     hx: [
       'Healthy; no medications',
       'Tooth S lost 14 months ago; band-and-loop placed on tooth T'
     ],
     findings: [
       'Band is secure with intact cement seal and no caries',
       'Wire loop indents alveolar mucosa with localized erythema',
       'Radiograph shows tooth 28 unerupted beneath alveolar bone'
     ]
   },
   stem: 'Which recall management plan is most appropriate?',
   choices: [
     'Remove the maintainer permanently without planning replacement',
     'Leave the appliance unchanged because the cement seal holds',
     'Adjust or replace the appliance and keep following tooth 28',
     'Recement the same appliance unchanged with fresh cement'
   ],
   answer: 2,
   fixed: false,
   ex: 'Soft tissue impingement is a recognized complication of space maintainers, and continued growth or dentition changes can require adjusting or remaking an appliance even when its cement seal remains intact. Because tooth 28 has not yet erupted into its correct position, space maintenance should still continue until eruption finishes. Recementing the identical appliance is the main distractor, as fresh cement addresses leakage rather than altered fit.',
   why: [
     'Tooth 28 remains unerupted beneath bone, so space maintenance should continue until it erupts into proper position.',
     'An intact band seal does not excuse soft tissue impingement, which requires corrective adjustment or replacement.',
     'Correct. Growth changes warrant adjusting or replacing an impinging appliance while continuing to monitor tooth 28.',
     'Fresh cement treats a failed band seal, whereas this band is secure and the wire fit is injuring mucosa.'
   ],
   cue: 'Impinged tissue plus unerupted successor: adjust or replace, do not quit early.',
   refs: [
     'OSP-5',
     'OSP-6',
     'OSP-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'appliance-recall',
   sec: 'ortho-space',
   phase: 'fu',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0157',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Female, 13 years old',
     cc: '“My orthodontist wrote Class II division 2—what does that mean?” (1 week)',
     hx: [
       'Healthy; no jaw pain',
       'Plays flute; no prior orthodontic appliances'
     ],
     findings: [
       'Completed records show clear bilateral skeletal and dental Class II division 2',
       'Cephalogram indicates maxillary protrusion with normally positioned mandible',
       'All four upper incisors share a uniform axial inclination'
     ]
   },
   stem: 'Which first-molar and upper-incisor findings match this confirmed diagnosis?',
   choices: [
     'Upper mesiobuccal cusp mesial to lower groove; incisors proclined',
     'Upper mesiobuccal cusp mesial to lower groove; incisors retroclined',
     'Upper mesiobuccal cusp distal to lower groove; incisors proclined',
     'Upper mesiobuccal cusp distal to lower groove; incisors retroclined'
   ],
   answer: 1,
   fixed: true,
   ex: 'In Angle Class II molar relationships, the upper first molar’s mesiobuccal cusp sits mesial to the lower first molar’s mesiobuccal groove. With clear skeletal and dental Class II findings and uniform upper incisor inclination, division 2 features retroclined upper incisors. Pairing the mesial molar landmark with proclined incisors describes division 1 instead.',
   why: [
     'The mesial molar relationship fits Class II, but uniformly proclined upper incisors characterize division 1 rather than division 2.',
     'Correct. Class II pairs a mesially positioned upper mesiobuccal cusp with retroclined upper incisors in division 2.',
     'A distal upper molar cusp position indicates Class III, and proclined upper incisors contradict division 2.',
     'Upper incisor retroclination matches division 2, but a distal upper molar cusp describes Class III instead of Class II.'
   ],
   cue: 'Class II: upper MB cusp mesial to lower groove; div 2 tilts upper incisors back.',
   refs: [
     'MAL-2',
     'MAL-3',
     'MAL-4',
     'MAL-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'class-two-division',
   sec: 'ortho-class',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0158',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Female, 11 years old',
     cc: '“My front teeth don’t touch when I bite.” (6 months)',
     hx: [
       'Healthy; no medications',
       'Thumb-sucking habit stopped 1 year ago'
     ],
     findings: [
       'Lower central incisors sit 3 mm anterior to upper central incisors',
       'Measured parallel to the occlusal plane',
       'Incisal edges show 2 mm of vertical separation with no overlap'
     ]
   },
   stem: 'Which classification matches these horizontal and vertical incisor measurements?',
   choices: [
     'Positive 3 mm overjet; 2 mm overbite',
     'Positive 3 mm overjet; 2 mm anterior open bite',
     'Negative 3 mm overjet; 2 mm overbite',
     'Negative 3 mm overjet; 2 mm anterior open bite'
   ],
   answer: 3,
   fixed: true,
   ex: 'Overjet records front-to-back separation parallel to the occlusal plane, with negative values denoting anterior crossbite when lower incisors sit ahead of upper incisors. Vertically, overbite describes overlap, whereas a 2 mm separation between incisal edges represents an anterior open bite. Labeling that 2 mm gap as overbite is the most tempting error because both terms describe the vertical dimension.',
   why: [
     'Positive overjet places upper incisors forward, and overbite describes vertical overlap rather than a 2 mm gap.',
     'The 2 mm vertical separation is correctly named an anterior open bite, but anterior crossbite requires negative overjet.',
     'Negative overjet correctly captures the anterior crossbite, yet vertical separation without overlap is open bite rather than overbite.',
     'Correct. Lower incisors 3 mm ahead produce −3 mm overjet, and 2 mm vertical separation defines an anterior open bite.'
   ],
   cue: 'Lower incisors ahead = negative overjet; vertical gap = anterior open bite.',
   refs: [
     'MAL-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'incisor-measurements',
   sec: 'ortho-class',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0159',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Female, 9 years old',
     cc: '“Her bottom teeth sit ahead of her top ones.” (parent, 1 year)',
     hx: [
       'Healthy; no jaw pain',
       'No prior orthodontics'
     ],
     findings: [
       'Upper first-molar mesiobuccal cusps distal to lower grooves bilaterally',
       'Negative overjet; no functional shift on closure',
       'Cephalogram shows mandibular prognathism and maxillary retrognathism'
     ]
   },
   stem: 'Her parents ask if early treatment prevents jaw surgery. Which counseling statement is most accurate?',
   choices: [
     'Early care can lessen severity, though surgery may still be needed',
     'Class III growth finishes early, halting future jaw change',
     'Baseline tracings reliably predict who avoids jaw surgery',
     'An incline plane corrects skeletal Class III without comprehensive care'
   ],
   answer: 0,
   fixed: false,
   ex: 'Bilateral distal upper molar cusps, negative overjet without a functional shift, and cephalometric mandibular prognathism with maxillary retrognathism confirm skeletal Class III. Interceptive care can reduce severity and might eliminate future orthognathic surgery, yet surgery cannot be ruled out because Class III jaw growth often lasts longer and behaves unpredictably. Relying on a baseline tracing is a tempting mistake because no reliable predictors of favorable growth response exist.',
   why: [
     'Correct. Interceptive care can minimize Class III malocclusion, but unpredictable ongoing growth prevents guaranteeing surgery avoidance.',
     'Class III jaw growth often continues longer and follows a less predictable course, so early care does not end future skeletal change.',
     'No reliable predictors of a favorable response to growth modification have been identified from baseline records.',
     'Incline planes address simple dental anterior crossbites with Class I molars, whereas skeletal Class III warrants comprehensive care.'
   ],
   cue: 'Class III grows longer and unpredictably—early care helps, but never promises no surgery.',
   refs: [
     'FGR-8',
     'MAL-3',
     'MAL-6',
     'MAL-8',
     'OSC-11'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'growth-prognosis',
   sec: 'ortho-growth',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0160',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 44 years old',
     cc: '“My right cheek aches every afternoon.” (6 weeks)',
     hx: [
       'Localized to cheek without spreading',
       'Worse after tough foods; easing with rest',
       'No trauma; takes atorvastatin 20 mg daily'
     ],
     findings: [
       'BP 122/76 mm Hg',
       'Full opening; no swelling',
       'Exam and radiographs exclude dental cause'
     ]
   },
   stem: 'Which pain-history domain remains unassessed before considering a temporomandibular disorder?',
   choices: [
     'Spread of pain beyond the cheek',
     'Timing of typical painful episodes',
     'Presence of headaches or back pain',
     'Factors that aggravate or relieve pain'
   ],
   answer: 2,
   fixed: false,
   ex: 'A pain history covers location, timing, modifying factors, spread, and other pain conditions before other causes are excluded and a TMD is diagnosed. This history already documents location, afternoon timing, lack of spread, and chewing triggers relieved by rest, leaving comorbid pain conditions unassessed. Spread of pain is the most tempting omission to pick if the note stating it stays localized is overlooked.',
   why: [
     'The history already states that the ache remains localized to the cheek without spreading.',
     'The chief complaint already documents daily afternoon episodes lasting six weeks.',
     'Correct. Screening for separate pain problems—headaches or back pain, for example—remains missing from the record.',
     'The history already identifies tough foods as an aggravating factor and rest as relieving.'
   ],
   cue: 'Check all five pain-history items: site, time, triggers, spread, and other pains.',
   refs: [
     'OFP-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC35',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'pain-history',
   sec: 'ortho-pain',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0161',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 48 years old',
     cc: '“My left side near the ear hurts and feels puffy.” (3 weeks)',
     hx: [
       'No recent dental procedures',
       'Takes hydrochlorothiazide 25 mg daily',
       'Mild discomfort when chewing'
     ],
     findings: [
       'BP 130/80 mm Hg',
       'Left preauricular skin shows swelling, warmth, and redness',
       'No caries, periodontal abscess, or periapical radiolucency'
     ]
   },
   stem: 'Which initial action is most appropriate?',
   choices: [
     'Prescribe a soft diet and gentle jaw exercises',
     'Refer for medical evaluation of other pathology',
     'Fabricate an occlusal splint for night wear',
     'Reassure and monitor for spontaneous improvement'
   ],
   answer: 1,
   fixed: false,
   ex: 'Swelling, warmth, and redness are atypical for TMD and raise suspicion for another pathologic process rather than uncomplicated jaw discomfort. With persistent pain and no dental cause found, medical evaluation is warranted to investigate other conditions without assuming a specific diagnosis. Starting soft foods and gentle exercises is tempting because it is standard initial TMD care, yet it leaves non-TMD signs uninvestigated.',
   why: [
     'Soft food and gentle jaw exercises are initial measures for uncomplicated TMD after evaluation, not when atypical inflammatory signs appear.',
     'Correct. Persistent facial pain without a dental cause alongside swelling, warmth, and redness warrants medical evaluation to investigate non-TMD pathology.',
     'Splints have limited evidence even for TMD pain and fail to address atypical findings suspicious for other disease.',
     'Waiting for spontaneous resolution applies to uncomplicated TMD rather than presentations showing swelling, warmth, and redness.'
   ],
   cue: 'Swelling, warmth, or redness points outside typical TMD and calls for medical workup.',
   refs: [
     'OFP-3',
     'OFP-6',
     'TMD-11',
     'TMD-12',
     'TMD-13'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC35',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'atypical-findings',
   sec: 'ortho-pain',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0162',
   lec: 'ortho',
   type: 'mcq',
   stem: 'In the Yi et al. cohort of untreated children, serial lateral cephalograms were superimposed on the maxilla itself rather than on the cranial base. Which finding describes the anterior maxillary dentoalveolar concavity under that alignment?',
   choices: [
     'Point A moved anteriorly and inferiorly reflecting maxillary displacement',
     'Point A showed variable sagittal change without maxillary displacement',
     'Point B moved anteriorly and inferiorly reflecting mandibular displacement',
     'Point B showed variable sagittal change without mandibular displacement'
   ],
   answer: 1,
   fixed: true,
   ex: 'The anterior maxillary dentoalveolar concavity is point A. In the Yi et al. cohort, superimposing on the cranial base showed point A moving down and forward on average because that view includes both maxillary displacement and local remodeling. Holding the maxilla fixed removes maxillary displacement, leaving local sagittal movement that varied across subjects. Point A moving forward and down is the tempting trap because it confuses the cranial-base frame with the maxillary frame.',
   why: [
     'Downward and forward movement occurred relative to the cranial base, which includes maxillary displacement rather than isolating local change within the maxilla.',
     'Correct. Point A lies on the anterior maxilla, and superimposing on the maxilla excludes maxillary displacement while revealing variable sagittal change in the Yi et al. cohort.',
     'Point B lies on the mandible, and downward-forward movement reflecting displacement occurred under cranial-base alignment rather than maxillary alignment.',
     'Variable sagittal change on a self-superimposed jaw applies to point B only when aligning on the mandible, not on the maxilla.'
   ],
   cue: 'Point A sits on the maxilla; aligning on the maxilla strips out displacement.',
   refs: [
     'FGR-4',
     'FGR-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'growth-reference-frame',
   sec: 'ortho-growth',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0163',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Female, 5 years old',
     cc: '“I wonder how her back teeth will fit.” (mother, 2 weeks)',
     hx: [
       'Uses fluoride toothpaste',
       'No dental pain'
     ],
     findings: [
       'Complete primary dentition',
       'In occlusion, opposing primary second molar distal surfaces align evenly bilaterally'
     ]
   },
   stem: 'Which counseling statement accurately describes this bilateral finding?',
   choices: [
     'It is a mesial step predicting Class I molars',
     'It is a flush plane establishing skeletal Class I',
     'It is a distal step predicting Class II molars',
     'It is a flush plane preceding Class I or Class II'
   ],
   answer: 3,
   fixed: false,
   ex: 'When the distal surfaces of opposing second primary molars meet evenly in occlusion, the relationship is a flush terminal plane. Longitudinal cohort observation showed that a flush plane preceded both Class I and Class II first permanent molar relationships, so neither outcome can be promised for an individual child. Calling it a flush plane that establishes skeletal Class I is tempting, yet molar alignment does not determine skeletal jaw position.',
   why: [
     'A mesial step places the mandibular molar distal surface anterior to its maxillary partner, whereas these surfaces sit even.',
     'The label is correct, but primary molar occlusion does not establish skeletal class; assessing skeletal versus dental components requires records such as cephalograms when indicated.',
     'A distal step places the mandibular molar distal surface posterior to its maxillary partner, rather than forming an even plane.',
     'Correct. Aligned distal surfaces define a flush terminal plane, which preceded both Class I and Class II permanent first molars longitudinally.'
   ],
   cue: 'Flush means even; it can precede either Class I or Class II molars.',
   refs: [
     'DEV-3',
     'DEV-4',
     'FGR-3'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'terminal-plane',
   sec: 'ortho-development',
   phase: 'prev',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0164',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 7 years old',
     cc: '“His new lower front teeth look squeezed.” (mother, 4 months)',
     hx: [
       'Regular preventive visits; plays soccer',
       'No dental pain or trauma'
     ],
     findings: [
       'Early mixed dentition with mild mandibular incisor crowding',
       'Both lower primary canines intact and nonmobile'
     ]
   },
   stem: 'Which counseling statement accurately reflects longitudinal evidence for lower incisor crowding?',
   choices: [
     'It often lessens over time, though some cases increase',
     'It steadily resolves over time without cases getting worse',
     'Primary canine removal lengthens the arch while aligning incisors',
     'It is uncommon during the early mixed dentition period'
   ],
   answer: 0,
   fixed: false,
   ex: 'Lower incisor crowding is common during the early mixed dentition. Longitudinal observations found that crowding tended to ease over time, although several children experienced greater crowding instead, so an individual outcome cannot be guaranteed. Believing that removing primary canines lengthens the arch is tempting because incisors may align better afterward, yet that alignment comes at the expense of arch length.',
   why: [
     'Correct. Longitudinal findings show mandibular incisor crowding frequently decreased over time, while some patients developed increased crowding.',
     'This overstates the trend by ignoring longitudinal observations in which crowding worsened in some patients.',
     'Removing mandibular primary canines may let incisors straighten, but it results in a loss of arch length rather than a gain.',
     'Incisor crowding occurs frequently in the early mixed dentition rather than being rare.'
   ],
   cue: 'Early lower crowding is common, often eases, can worsen, and canine removal shortens arch length.',
   refs: [
     'DEV-5',
     'DEV-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'incisor-crowding-tradeoff',
   sec: 'ortho-development',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0165',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Female, 7 years old',
     cc: '“Her front gap stayed after she quit her thumb.” (6 months)',
     hx: [
       'Stopped nighttime thumb sucking 6 months ago',
       'No trauma; uses fluoride toothpaste'
     ],
     findings: [
       'Anterior open bite and posterior crossbite',
       'No midline shift on closure',
       'Normal resting tongue posture with brief swallowing contact'
     ]
   },
   stem: 'Which statement best explains these findings?',
   choices: [
     'Posterior crossbite has no association with sucking habits',
     'Brief heavy swallowing pressure outweighed the resting posture',
     'Persistent changes prove the sucking habit still continues',
     'Bite changes linked to sucking can persist after stopping'
   ],
   answer: 3,
   fixed: false,
   ex: 'Prolonged thumb or pacifier sucking is associated with both anterior open bite and posterior crossbite, and those changes have been reported to persist after the habit stops. Normal resting tongue posture limits the duration of tongue force, so brief contact during swallowing is not clinically significant for tooth position. Assuming persistent bite changes prove ongoing thumb sucking is tempting, yet lasting occlusal changes occur even after cessation.',
   why: [
     'Long-term digit or pacifier sucking is associated with posterior crossbite as well as anterior open bite.',
     'Force duration outweighs magnitude for tooth position, and brief swallow contact lacks clinical significance when resting tongue posture is normal.',
     'Because habit-linked occlusal changes can remain after cessation, a persistent open bite or crossbite does not prove the habit continues.',
     'Correct. Both anterior open bite and posterior crossbite are linked to prolonged sucking, and such changes can persist beyond cessation.'
   ],
   cue: 'Open bite and posterior crossbite can outlast the habit; duration beats brief force.',
   refs: [
     'DEV-7',
     'DEV-8'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'sustained-habit',
   sec: 'ortho-development',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0166',
   lec: 'ortho',
   type: 'mcq',
   fmt: 'except',
   stem: 'Each of the following is a recognized contributor to Class III malocclusion EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'Maxillary protrusion',
     'Mandibular prognathism',
     'Dental malposition',
     'Anterior functional shift'
   ],
   answer: 0,
   fixed: false,
   ex: 'Class III malocclusion can arise from dental malposition, skeletal factors such as mandibular prognathism, maxillary retrognathism, or asymmetry, and an anterior functional shift on closure. Maxillary protrusion is a skeletal contributor to Class II malocclusion instead. Anterior functional shift is a tempting wrong choice because it involves no bony discrepancy, yet it still contributes to a Class III relationship.',
   why: [
     'Correct. Maxillary protrusion is a recognized skeletal contributor to Class II malocclusion rather than Class III.',
     'Mandibular prognathism is a recognized skeletal contributor to Class III malocclusion.',
     'Malposition of teeth within the arches is a recognized dental contributor to Class III malocclusion.',
     'An anterior functional shift of the mandible on closure can produce a Class III relationship.'
   ],
   cue: 'Class II takes maxillary protrusion; Class III takes maxillary retrusion or forward shift.',
   refs: [
     'MAL-5',
     'MAL-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 1,
   diff: 1,
   concept: 'class-three-origin',
   sec: 'ortho-class',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0167',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 5 years old',
     cc: '“His chin slides to the right when biting.” (mother, 2 months)',
     hx: [
       'Regular preventive visits; no trauma',
       'Father asks whether care must wait until age seven'
     ],
     findings: [
       'Primary dentition with no caries',
       'Right posterior crossbite',
       'Midline shifts rightward from initial contact into habitual occlusion'
     ]
   },
   stem: 'How should the dentist apply the American Association of Orthodontists (AAO) age-seven guidance?',
   choices: [
     'Wait until age seven before referring the child',
     'Delay evaluation until all permanent teeth erupt',
     'Manage or refer now rather than waiting',
     'Wait to begin active braces at age seven'
   ],
   answer: 2,
   fixed: false,
   ex: 'The AAO recommends a first orthodontic evaluation by age seven as a screening target, not a minimum age or a deadline to start braces. A compensatory midline shift into posterior crossbite indicates a functional shift, which the AAPD favors correcting promptly to improve function and reduce mandibular asymmetry. Waiting until age seven before referring is the most tempting error because it treats a screening ceiling as a mandatory waiting period.',
   why: [
     'The AAO target means by age seven, never that clinicians must wait until age seven when an abnormality is present.',
     'Waiting for full permanent eruption delays correction of a functional shift and misses the AAO screening target.',
     'Correct. Dentists should manage or refer abnormalities according to complexity and scope, and AAPD favors early correction of functional shifts.',
     'The AAO visit by age seven is an assessment rather than a required start date for active braces.'
   ],
   cue: 'AAO says by seven, not wait until seven; functional shifts call for prompt attention.',
   refs: [
     'OSC-1',
     'OSC-2',
     'OSC-9',
     'OSC-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'evaluation-timing',
   sec: 'ortho-screen',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0168',
   lec: 'ortho',
   type: 'mcq',
   fmt: 'not',
   pbox: {
     patient: 'Male, 6 years old',
     cc: '“His upper right back tooth seems slow coming in.” (4 months)',
     hx: [
       'No pain or gingival swelling',
       'Routine fluoride visits'
     ],
     findings: [
       'Tooth 14 erupted normally; tooth 3 unerupted',
       'Bitewing shows tooth 3 tipped mesially under distal contour of tooth A',
       'Minimal resorption on tooth A'
     ]
   },
   stem: 'Which statement is NOT accurate regarding this presentation?',
   choices: [
     'A bitewing or panoramic radiograph can confirm the diagnosis',
     'Unilateral locking favors persistence over bilateral cases',
     'The molar is caught along a mesioangular eruption path',
     'Spontaneous self-correction can occur in some affected molars'
   ],
   answer: 1,
   fixed: false,
   ex: 'Ectopic eruption of a permanent first molar occurs when a mesioangular path traps it under the distal crown contour of the primary second molar, and a bitewing or panoramic radiograph can confirm it. Some cases self-correct, whereas greater impaction, increased primary root resorption, and bilateral occurrence are positively associated with persistence. Claiming unilateral locking favors persistence reverses that risk factor, while spontaneous self-correction is tempting to reject when seeing a molar trapped beneath tooth A.',
   why: [
     'Bitewing or panoramic radiographs can establish ectopic eruption of permanent first molars in early mixed dentition.',
     'Correct. Bilateral involvement, not unilateral locking, is associated with persistent ectopic eruption along with deeper impaction and greater primary root resorption.',
     'The abnormal mesioangular eruption path drives entrapment beneath the distal prominence of tooth A.',
     'Some ectopic permanent first molars free themselves spontaneously without early intervention.'
   ],
   cue: 'Mesioangular lock under the primary second molar: bitewing or pano confirms; bilateral, deep, and resorbed resist release.',
   refs: [
     'OSC-6',
     'OSC-7'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'ectopic-first-molar',
   sec: 'ortho-screen',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0169',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Female, 11 years old',
     cc: '“Her upper left baby eye tooth is still solid.” (5 months)',
     hx: [
       'Tooth 6 erupted 6 months ago',
       'No pain or dental trauma'
     ],
     findings: [
       'Late mixed dentition; tooth H still present',
       'Left maxillary canine bulge not palpable',
       'Panoramic radiograph shows tooth 11 angled mesially and overlapping the root of tooth 10'
     ]
   },
   stem: 'Which conclusion is best supported by these clinical and panoramic findings?',
   choices: [
     'Root resorption of tooth 10 is already confirmed',
     'Tooth 11 is following a normal eruption pathway',
     'Possible canine impaction warrants investigation',
     'Root damage to tooth 10 is reliably ruled out'
   ],
   answer: 2,
   fixed: false,
   ex: 'Asymmetric canine eruption, a nonpalpable canine bulge in late mixed dentition, abnormal angulation, and panoramic overlap of the lateral incisor root all point toward possible impaction of tooth 11 and warrant investigation. Panoramic overlap alone cannot prove whether root damage has occurred, making confirmed root resorption the most tempting overstatement. Neither can this view rule out root injury or reassure that tooth 11 is erupting normally.',
   why: [
     'Panoramic overlap of tooth 10 raises concern for possible impaction, but overlap alone does not confirm root resorption or damage.',
     'Asymmetric eruption, missing canine bulge, abnormal inclination, and lateral root overlap contradict a typical eruption path.',
     'Correct. These clinical and panoramic signs justify investigating possible impaction of tooth 11 while recognizing developmental stage and panoramic limits.',
     'Because panoramic overlap cannot determine root status definitively, it cannot exclude damage to tooth 10 either.'
   ],
   cue: 'Missing bulge plus pano overlap means suspect impaction, never proven root damage.',
   refs: [
     'OSC-8'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'canine-surveillance',
   sec: 'ortho-screen',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0170',
   lec: 'ortho',
   type: 'mcq',
   stem: 'During a case discussion of fixed braces, a colleague sees direct lamina dura removal at a perfused, compressed periodontal ligament site and concludes that clinical forces produce purely frontal resorption. Which evaluation of that conclusion is most accurate?',
   choices: [
     'Accurate, because frontal resorption recruits osteoclasts rapidly from adjacent marrow',
     'Inaccurate, because focal vessel occlusion leads to combined resorption routes',
     'Accurate, because light loading prevents local vascular occlusion in practice',
     'Inaccurate, because direct socket-wall removal occurs after vascular occlusion'
   ],
   answer: 1,
   fixed: false,
   ex: 'Direct socket-wall resorption occurs where reduced perfusion persists, but clinically applied orthodontic loading rarely avoids vessel occlusion completely. Areas of local vascular interruption still undergo hyalinization and delayed marrow-side undermining resorption, so tooth movement combines both mechanisms. The most tempting wrong option claims light loading prevents occlusion in practice, overlooking that focal compression still interrupts flow somewhere along the socket.',
   why: [
     'Rapid frontal resorption relies on osteoclasts recruited locally or via blood flow, whereas adjacent marrow supplies delayed undermining resorption.',
     'Correct. Clinical tooth movement almost never avoids vessel occlusion entirely, so frontal and undermining resorption typically occur together.',
     'Lighter loading permits continued perfusion in many zones, yet focal vascular occlusion and some hyalinization still arise clinically.',
     'Socket-wall frontal resorption occurs while circulation continues; vascular occlusion causes cell death and delays removal from the marrow side.'
   ],
   cue: 'Real braces mix both routes because focal vessel cutoff is hard to avoid.',
   refs: [
     'OTM-5',
     'OTM-6',
     'OTM-7',
     'OTM-8'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'resorption-route',
   sec: 'ortho-movement',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0171',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 14 years old',
     cc: '"A tiny rubber piece came off my front brace." (1 day)',
     hx: [
       'Conventional ligated fixed braces',
       'Plays soccer with a mouthguard'
     ],
     findings: [
       'Bracket on tooth 11 remains bonded to enamel',
       'Archwire spans teeth 10 through 12',
       'Elastic module missing from tooth 11'
     ]
   },
   stem: 'Which function is directly lost at tooth 11 because of the missing piece?',
   choices: [
     'Gluing the metal bracket onto enamel',
     'Providing an attachment on the tooth',
     'Supplying aligning force across the arch',
     'Tying the archwire to the bracket'
   ],
   answer: 3,
   fixed: false,
   ex: 'In conventional ligated braces, small elastic modules hold the wire inside each bracket slot. Because the bracket remains bonded and the wire still runs across adjacent teeth, the lost function is securing the wire at tooth 11. Selecting aligning force confuses the passive elastic tie with the archwire that delivers pressure.',
   why: [
     'Bonding adhesive fastens the bracket to enamel; the finding confirms the bracket is still firmly attached.',
     'The metal bracket itself serves as the attachment on tooth 11 and remains intact on the enamel.',
     'The archwire connects the brackets and supplies the aligning pressure, not the individual elastic module.',
     'Correct. In conventional ligated appliances, each elastic module ties the archwire to its bracket.'
   ],
   cue: 'Adhesive bonds, bracket attaches, wire pushes, elastic tie secures.',
   refs: [
     'OAP-1'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 2,
   diff: 1,
   concept: 'fixed-appliance-parts',
   sec: 'ortho-movement',
   phase: 'tx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0172',
   lec: 'ortho',
   type: 'mcq',
   fmt: 'except',
   stem: 'Each of the following statements reflects accurate patient counseling for active fixed orthodontic care and post-treatment retention EXCEPT one. Which is the EXCEPTION?',
   choices: [
     'A retainer resists drift toward original tooth positions after debonding',
     'Daily interdental cleaning under fixed brackets helps limit tooth decay',
     'A single uniform retainer duration applies across completed cases',
     'Poorly controlled inflammation during movement can contribute to root resorption'
   ],
   answer: 2,
   fixed: false,
   ex: 'No universal retainer timeline applies to every orthodontic patient; the orthodontist provides individualized wear instructions to help resist relapse. Daily interdental cleaning under brackets with fluoride toothpaste helps limit decay, and poorly regulated inflammation during active movement can contribute to root resorption. Choosing root resorption wrongly treats a known complication of active movement as inaccurate counseling.',
   why: [
     'After braces are removed, a retainer helps stop aligned teeth from drifting back toward their starting positions.',
     'Cleaning between teeth and beneath braces daily, alongside fluoride toothpaste and reduced sugars, lowers decay risk.',
     "Correct. There is no universal retention schedule; patients must follow their orthodontist's specific duration instructions.",
     'Dysregulated inflammation during active orthodontic movement can cause tissue damage, including root resorption.'
   ],
   cue: 'Clean under wires, watch inflammation, and follow individualized retainer orders.',
   refs: [
     'OAP-2',
     'OAP-3',
     'OTM-11'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC34',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'active-care-and-retention',
   sec: 'ortho-movement',
   phase: 'prev',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0173',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Female, 30 years old',
     cc: '"My jaw feels sore when I yawn wide." (3 weeks)',
     hx: [
       'Seasonal allergies',
       'No history of trauma'
     ],
     findings: [
       'Normal biconcave disc contour',
       'Effusion confined between glenoid fossa and upper disc surface',
       'Space between disc and condyle free of fluid'
     ]
   },
   stem: 'Which statement characterizes the fluid-containing compartment during wider mouth opening?',
   choices: [
     'Shared capsule; permits condylar hinge rotation',
     'Shared capsule; permits anterior translation',
     'Separate capsule; permits condylar hinge rotation',
     'Separate capsule; permits anterior translation'
   ],
   answer: 1,
   fixed: true,
   ex: 'The articular disc divides the temporomandibular joint into two compartments within a single shared capsule. Because the effusion lies between the glenoid fossa and the superior disc surface, it occupies the superior compartment, where anterior translation occurs as opening widens. Selecting hinge rotation assigns the movement of the lower compartment between the disc and condyle.',
   why: [
     'Both spaces do share one capsule, but condylar hinge rotation occurs in the lower compartment below the disc.',
     'Correct. The superior compartment shares the capsule with the lower space and permits anterior translation during wider opening.',
     'The two compartments operate inside the same capsule, and hinge rotation belongs to the lower compartment.',
     'Anterior translation matches the superior compartment, but the two compartments are not enclosed in separate capsules.'
   ],
   cue: 'One capsule, two floors: hinge below, glide above.',
   refs: [
     'TMJ-2',
     'TMJ-3',
     'TMJ-4'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC35',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'joint-compartments',
   sec: 'ortho-joint',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0174',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 41 years old',
     cc: '"I notice mild jaw fatigue after long meetings." (2 months)',
     hx: [
       'Crown on tooth 19 placed last year',
       'No daily medications'
     ],
     findings: [
       'Full, painless jaw motion',
       'Protrudes straight forward',
       'Slides chin toward the left side without resistance'
     ]
   },
   stem: 'Which right-sided muscle of mastication assists protrusion, leftward excursion, and full opening?',
   choices: [
     'Right masseter',
     'Right temporalis',
     'Right medial pterygoid',
     'Right lateral pterygoid'
   ],
   answer: 3,
   fixed: false,
   ex: 'Bilateral contraction of the lateral pterygoid drives protrusion and, following suprahyoid activity, assists full mouth opening, while unilateral contraction deflects the mandible contralaterally to the opposite side. The right medial pterygoid is the most tempting distractor because it also contributes to protrusion and left lateral deviation, yet it elevates rather than depresses the mandible.',
   why: [
     'The masseter is a powerful jaw elevator and does not assist mandibular depression.',
     'The temporalis elevates, retrudes, and deviates the mandible ipsilaterally to the right rather than left.',
     'The right medial pterygoid assists protrusion and contralateral left excursion, but it closes rather than opens the jaw.',
     'Correct. Only the lateral pterygoid combines protrusion, contralateral left movement, and depression for full opening.'
   ],
   cue: 'Both pterygoids push forward and across; only the lateral opens.',
   refs: [
     'MUS-2',
     'MUS-4',
     'TMJ-5'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC35',
   fk: 'FK1',
   cog: 3,
   diff: 2,
   concept: 'opening-muscles',
   sec: 'ortho-joint',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0175',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Female, 36 years old',
     cc: '"My right jaw stopped clicking, and now I cannot open wide." (3 weeks)',
     hx: [
       'Prior right opening click',
       'Takes levothyroxine daily',
       'No recent facial trauma'
     ],
     findings: [
       'Restricted jaw opening with intermittent closed locking',
       'Open- and closed-mouth MRI ordered to assess disc'
     ]
   },
   stem: 'Which right-side MRI finding best aligns with the disappeared click and new closed locking?',
   choices: [
     'Disc displaced anteriorly in both closed and open views',
     'Disc displaced anteriorly closed, returning between eminence and condyle',
     'Disc centered closed, moving behind the condyle when open',
     'Disc centered closed, aligning beneath the eminence when open'
   ],
   answer: 0,
   fixed: false,
   ex: 'Although most cases of disc displacement with reduction remain stable and noise alone cannot stage a joint, loss of clicking combined with closed locking and restricted opening points to non-reducing displacement. Open- and closed-mouth MRI evaluates disc position directly and would show the disc remaining anterior on opening. Choosing recapture describes reducing displacement, which typically maintains range of motion.',
   why: [
     'Correct. An anteriorly displaced disc that fails to recapture on opening corresponds to non-reducing displacement with lost clicking and locking.',
     'Recapture between the eminence and condyle characterizes reducing displacement, which produces clicks without restricting opening.',
     'Normal anterior translation places the disc between the eminence and condyle, not behind the condyle.',
     'Centered closed alignment that tracks beneath the eminence on opening describes a normal disc relationship.'
   ],
   cue: 'Lost click plus locked jaw suggests displacement without recapture on MRI.',
   refs: [
     'JNT-6',
     'TMJ-6',
     'TMJ-7',
     'TMD-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC35',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'disc-recapture',
   sec: 'ortho-joint',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0176',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Female, 13 years old',
     cc: '"Her jaw clicks when yawning; did her bite cause it?" (2 years, parent)',
     hx: [
       'Sealants placed last year',
       'Plays flute',
       'No jaw trauma'
     ],
     findings: [
       'Stable, painless click during opening',
       'Full motion without stiffness or locking',
       'No bite change or crepitation'
     ]
   },
   stem: 'Which counseling statement best reflects AAPD guidance and current evidence?',
   choices: [
     'Malocclusion caused the click; use braces to eliminate it',
     'Occlusal adjustment prevents this click from becoming painful',
     'Research does not blame malocclusion; observe without treatment',
     'A permanent bite-changing splint will silence the joint'
   ],
   answer: 2,
   fixed: false,
   ex: 'An isolated, painless joint click with full function needs no treatment, and research does not support blaming malocclusion or braces for TMD. Under AAPD guidance, irreversible measures such as occlusal adjustment or orthodontics should be avoided for pediatric TMD complaints. Recommending occlusal adjustment is tempting to prevent future pain, yet conservative observation avoids unproven permanent bite changes.',
   why: [
     'Research does not support malocclusion as the cause, and AAPD advises against orthodontics to treat pediatric TMD signs.',
     'Occlusal adjustment is an irreversible therapy with limited effectiveness and is not indicated for an isolated painless click.',
     'Correct. Current evidence does not blame a bad bite, and a stable painless click requires no treatment.',
     'Guidelines advise avoiding appliances designed to permanently alter the bite, especially when no disorder requires therapy.'
   ],
   cue: 'Painless click needs observation, not blame on the bite or irreversible fixes.',
   refs: [
     'TMD-1',
     'TMD-2',
     'TMD-11',
     'TMD-14'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC35',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'painless-click',
   sec: 'ortho-tmd',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0177',
   lec: 'ortho',
   type: 'mcq',
   fmt: 'not',
   pbox: {
     patient: 'Female, 14 years old',
     cc: '"My left jaw grates and hurts when I chew." (3 weeks)',
     hx: [
       'Chipped tooth 8 in soccer two years ago',
       'No arthritis history'
     ],
     findings: [
       'Left TMJ crepitation and localized joint pain',
       'Normal dental exam',
       'No bite shift noted'
     ]
   },
   stem: 'Under AAPD guidance, which statement about TMJ imaging for her presentation is NOT accurate?',
   choices: [
     'Joint imaging is recommended because crepitation and joint pain are present',
     'A normal panoramic radiograph rules out degenerative changes in the condyle',
     'Cone-beam CT exposes her to more radiation than panoramic radiography',
     'Open- and closed-mouth MRI views evaluate disc position and contour'
   ],
   answer: 1,
   fixed: false,
   ex: 'AAPD recommends TMJ imaging when pain localizes to the joint or crepitation is detected clinically. Panoramic radiography shows only gross hard-tissue changes and lacks sensitivity to rule out degenerative disease or show soft tissues. Cone-beam CT detects bony abnormalities at higher radiation than panoramic imaging, making it a true comparison rather than the inaccurate statement.',
   why: [
     'Clinical crepitation and pain appearing to originate from the TMJ both meet AAPD indications for joint imaging.',
     'Correct. Panoramic imaging detects only gross osseous defects and cannot exclude degenerative TMJ changes or image soft tissues.',
     'Cone-beam CT detects subtle bony defects with high sensitivity while exposing the patient to more radiation than panoramic imaging.',
     'MRI protocols including both open and closed mouth views visualize soft tissues, specifically disc contour and position.'
   ],
   cue: 'Panoramic views show big bone defects but cannot clear the joint.',
   refs: [
     'TMD-3',
     'TMD-7',
     'TMD-8',
     'TMD-9'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC35',
   fk: 'FK1',
   cog: 2,
   diff: 2,
   concept: 'pediatric-joint-imaging',
   sec: 'ortho-tmd',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0178',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 9 years old',
     cc: '"He has no jaw pain, so does he really need joint checks?" (1 month, parent)',
     hx: [
       'Juvenile idiopathic arthritis diagnosed age 6',
       'No history of jaw injury'
     ],
     findings: [
       'Full painless mouth opening',
       'No joint sounds or bite change',
       'Prior panoramic radiograph unremarkable'
     ]
   },
   stem: 'Which recommendation best aligns with AAPD guidance for monitoring his TMJs?',
   choices: [
     'Do not rely on absent pain; consider contrast-enhanced MRI',
     'Defer further TMJ imaging until pain or locking first develops',
     'Order cone-beam CT alone to assess active joint inflammation',
     'Accept the clear panoramic radiograph as excluding condylar degeneration'
   ],
   answer: 0,
   fixed: false,
   ex: 'In juvenile idiopathic arthritis, the majority of affected children show TMJ degeneration regardless of pain, so symptom-free function does not reassure against involvement. Although AAPD sets no universal screening interval, it identifies contrast-enhanced MRI as the reference study for active inflammation and hard-tissue degeneration. Ordering cone-beam CT is tempting for bony detail, yet it cannot identify active inflammation.',
   why: [
     'Correct. Silent degeneration occurs frequently in juvenile idiopathic arthritis, and contrast-enhanced MRI is the AAPD reference study for active inflammation.',
     'Waiting for pain or locking misses silent TMJ involvement, which occurs in most children with juvenile idiopathic arthritis.',
     'Cone-beam CT shows bony abnormalities at higher radiation than panoramic radiography, not active joint inflammation.',
     'Panoramic views reveal only gross bony changes and cannot rule out early degenerative TMJ disease or soft-tissue inflammation.'
   ],
   cue: 'In JIA, quiet joints can still be inflamed; contrast MRI shows activity.',
   refs: [
     'TMD-3',
     'TMD-8',
     'TMD-10'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC35',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'jia-imaging',
   sec: 'ortho-tmd',
   phase: 'plan',
   added: '2026-12-26',
   checked: null
 },
 {
   id: 'b-ortho-0179',
   lec: 'ortho',
   type: 'mcq',
   pbox: {
     patient: 'Male, 63 years old',
     cc: '"Sharp electric jolts strike my left cheek several times daily." (3 weeks)',
     hx: [
       'Seasonal allergies',
       'Crown on tooth 14 placed five years ago',
       'No identifiable trigger'
     ],
     findings: [
       'Attacks last 30 seconds and do not change with chewing',
       'Reduced light-touch sensation over left chin',
       'Unfamiliar dull ache on temporalis palpation',
       'No dental cause found'
     ]
   },
   stem: 'Which interpretation best guides evaluation of these findings?',
   choices: [
     'Palpation tenderness alone establishes myalgia under adult DC/TMD',
     'Absence of a clear trigger excludes trigeminal neuralgia',
     'Unilateral shock-like attacks confirm a trigeminal neuralgia diagnosis',
     'Sensory loss is atypical for TMD; investigate further'
   ],
   answer: 3,
   fixed: false,
   ex: 'A sensory deficit is atypical for TMD and raises suspicion for other pathology requiring further medical evaluation, particularly with frequent facial pain after dental causes are excluded. The unfamiliar temporalis ache unchanged by chewing fails adult DC/TMD pain criteria. Claiming no trigger rules out trigeminal neuralgia fails because attacks can occur without any obvious trigger.',
   why: [
     "Adult DC/TMD myalgia requires pain altered by jaw activity plus reproduction of the patient's familiar pain complaint, not an unfamiliar ache.",
     'While touch, chewing, toothbrushing, or wind can trigger trigeminal neuralgia, some attacks happen without any identifiable trigger.',
     'Unilateral brief shocks place trigeminal neuralgia on the differential, but typical attack pattern alone cannot prove the diagnosis.',
     'Correct. Reduced sensation is not a typical TMD feature and warrants investigating other underlying pathology alongside frequent facial pain.'
   ],
   cue: 'Sensory loss flags non-TMD pathology; no trigger never rules out neuralgia.',
   refs: [
     'OFP-3',
     'OFP-4',
     'OFP-5',
     'OFP-6',
     'OFP-7',
     'TMD-4',
     'TMD-6'
   ],
   ov: {
     inbde: 'DoD2018/CG2026'
   },
   cc: 'CC35',
   fk: 'FK1',
   cog: 3,
   diff: 3,
   concept: 'shock-like-pain',
   sec: 'ortho-pain',
   phase: 'dx',
   added: '2026-12-26',
   checked: null
 },
];

const cases = [
  { id: "c-ortho-0001", units: ['ortho'],
    box: {"patient": "Female, 8 years old", "cc": "“My bite feels crooked.” (4 months)", "hx": ["Healthy. No jaw pain", "No medications", "No prior orthodontics."], "findings": ["Early mixed dentition with primary canines and molars still present", "At first contact, midlines coincide and posterior cusps meet tip to tip bilaterally", "At full closure, the lower midline lies to the right of the upper midline. Upper right posterior teeth lie lingual to their antagonists", "Narrow maxilla with growth remaining."]},
    stim: [], items: ["b-ortho-0101", "b-ortho-0149", "b-ortho-0103", "b-ortho-0104"], beats: {}, added: ADDED, checked: R5x2 },

  { id: "c-ortho-0002", units: ['ortho'],
    box: {"patient": "Male, 9 years old", "cc": "“Only one front tooth has come in.” (Parent, eight months)", "hx": ["Healthy", "No dental trauma or extractions", "Plays soccer."], "findings": ["Tooth 8 erupted, tooth F retained, tooth 9 unerupted", "Periapical view shows a small extra tooth near the midline overlapping the eruption path of tooth 9", "Space available equals the width of tooth 9."]},
    stim: [], items: ["b-ortho-0105", "b-ortho-0106", "b-ortho-0107"], beats: {}, added: ADDED, checked: R2x2 },

  { id: "c-ortho-0003", units: ['ortho'],
    box: {"patient": "Female, 10 years old", "cc": "“Can we save room for her new tooth?” (Parent, three months)", "hx": ["Healthy", "Tooth K extracted for caries eight months ago."], "findings": ["Cooperative. Good oral hygiene", "Tooth 19 has drifted mesially. Tooth 30 and the primary mandibular canines are present", "A radiograph shows unerupted tooth 20."]},
    stim: [], items: ["b-ortho-0108", "b-ortho-0109", "b-ortho-0110", "b-ortho-0111"], beats: {}, added: ADDED, checked: R1x1 },

  { id: "c-ortho-0004", units: ['ortho'],
    box: {"patient": "Male, 12 years old", "cc": "“My top teeth stick out.” (Two years)", "hx": ["Healthy", "No previous orthodontic treatment", "Plays the clarinet."], "findings": ["On both sides, the lower first permanent molar’s mesiobuccal groove lies distal to the opposing upper molar’s mesiobuccal cusp", "All four upper incisors are proclined", "Cephalometric analysis shows mandibular retrusion and a normally positioned maxilla."]},
    stim: [], items: ["b-ortho-0112", "b-ortho-0113", "b-ortho-0114", "b-ortho-0115"], beats: {}, added: ADDED, checked: R1x1 },

  { id: "c-ortho-0005", units: ['ortho'],
    box: {"patient": "Female, 31 years old", "cc": "“My left cheek aches more when I chew.” (3 weeks)", "hx": ["No trauma, fever, numbness, weakness, locking or bite change", "No analgesic use", "Chews gum for hours daily."], "findings": ["BP 116/72 mm Hg. No swelling. Full opening", "Dental examination and radiographs reveal no dental cause", "On the left, palpation elicits her usual ache within the masseter, unfamiliar soreness in the temporalis and unfamiliar pressure at the jaw joint", "Joint loading is painless."]},
    stim: [], items: ["b-ortho-0116", "b-ortho-0117", "b-ortho-0118", "b-ortho-0119"], beats: {}, added: ADDED, checked: R2x2 }
];

module.exports = { items, cases };
