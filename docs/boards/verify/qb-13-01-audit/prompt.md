# QB-13-01 independent audit

Read only this file. Write only findings.md beside it. Check each standalone against its cited records. Give a verdict by ID and describe each issue and a specific fix. First ask whether someone could guess without knowing the material. Look for the only responsible option, implausible distractors, stem or length clues, word matching, logic alone, and alternatives that fail to address the question. Then check the single best answer, other defensible answers, factual support, scope of national guidance versus local requirements, explanation, each reason, cue, tags and level. Flag risks separately from style. No images or cases.

## b-prof-0204

{
  "id": "b-prof-0204",
  "lec": "prof",
  "type": "mcq",
  "stem": "A HIPAA-covered practice created and issued a privacy notice on March 1, 2019. The last day it was in effect was March 1, 2022. When does the federal HIPAA retention period for that notice end?",
  "choices": [
    "March 1, 2024",
    "March 1, 2025",
    "March 1, 2027",
    "March 1, 2028"
  ],
  "answer": 3,
  "fixed": true,
  "ex": "HIPAA requires the practice to keep the notice for six years. Start the clock on the later of two dates, creation or the last day the notice was in effect. Counting from creation gives 2025, but the notice remained in effect until 2022, pushing the deadline to 2028.",
  "why": [
    "Five years from creation uses both the wrong interval and the earlier date.",
    "Six years from creation would work if the notice had ceased to apply the day it was issued.",
    "Starting in 2022 is right, but five years leaves the practice a year short.",
    "Correct. The notice was last in effect in 2022. Adding six years gives 2028."
  ],
  "cue": "Keep the notice six years from the later date.",
  "refs": [
    "HPA-20"
  ],
  "cc": "CC46",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "fk": "FK9",
  "cog": 3,
  "diff": 2,
  "concept": "record-retention",
  "sec": "prof-privacy",
  "added": "2026-12-27",
  "checked": null
}

{
  "id": "HPA-20",
  "status": "partial",
  "risk": "high",
  "claim": "HIPAA requires a covered entity to keep its required documentation (policies and procedures, Notices of Privacy Practices and acknowledgments, and other records of required actions) for 6 years from creation or the date last in effect, whichever is later. This is not a retention period for the clinical dental record, which HIPAA does not set; clinical record retention comes from state law.",
  "conditions": "PARTIAL: the 6-year documentation rule is quoted; the second sentence is an inference. Federal law: 45 CFR 164.530(j)(2) (October 1, 2024 edition). The second sentence is an inference: 164.530(j) covers the Privacy Rule's documentation, not treatment records; HHS's FAQ saying HIPAA sets no medical-record retention period (hhs.gov) could not be read by the checker. Key '6 years' only for HIPAA documentation; never as the national retention period for patient charts (REC-4).",
  "cites": [
    {
      "src": "cfr-45-164-530",
      "loc": "45 CFR 164.530(j)(2)",
      "quote": "A covered entity must retain the documentation required by paragraph (j)(1) of this section for six years from the date of its creation or the date when it last was in effect, whichever is later."
    },
    {
      "src": "cfr-45-164-520",
      "loc": "45 CFR 164.520(e)",
      "quote": "by retaining copies of the notices issued by the covered entity and, if applicable, any written acknowledgments of receipt of the notice"
    }
  ],
  "see": [
    "REC-4",
    "HPA-8"
  ],
  "units": [
    "prof"
  ],
  "topic": "hipaa-compliance-program",
  "recorded": "2026-12-11"
}

## b-prof-0218

{
  "lec": "prof",
  "type": "mcq",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "added": "2026-12-30",
  "checked": null,
  "id": "b-prof-0218",
  "stem": "A test prescription for amoxicillin generates no warning even though the allergy screen displays “amoxicillin – hives.” Other test patients with the same allergy trigger warnings. In a system that matches drug codes, which change is most likely to restore the missing match?",
  "choices": [
    "Select hives from the reaction menu",
    "Select amoxicillin from the allergen list",
    "Enter amoxicillin in the allergy comments",
    "Enter hives in the active problem list"
  ],
  "answer": 1,
  "ex": "An allergy can appear on the screen as text without a drug code behind it. Coding hives identifies the reaction, but the prescribing check needs the identity of the offending drug.",
  "why": [
    "The reaction code tells what happened, leaving the drug unidentified for matching.",
    "Correct. Selecting the allergen supplies the drug code that the order check uses.",
    "A comment preserves the name for readers without supplying the matching code.",
    "Listing the symptom as a problem does not link the order to an allergen."
  ],
  "cue": "Match the drug to the allergen, then describe the reaction.",
  "refs": [
    "EHR-1"
  ],
  "cc": "CC46",
  "fk": "FK10",
  "cog": 2,
  "diff": 2,
  "concept": "allergy-coding",
  "sec": "prof-records"
}

{
  "id": "EHR-1",
  "status": "verified",
  "risk": "medium",
  "topic": "electronic-health-records",
  "claim": "When an electronic health record checks prescriptions against coded allergies, select the drug as a structured entry in the allergy module. An allergy recorded only in free text can be visible to a clinician while failing to trigger the prescribing warning.",
  "conditions": "Applies to systems that match drug orders to coded allergens. The study describes a commercial EHR in one health system. A coded entry enables matching but cannot guarantee an alert for every related drug. The absence of a warning cannot exclude an allergy.",
  "cites": [
    {
      "src": "li-ehr-allergy-2022",
      "loc": "Introduction, first paragraph",
      "quote": "occurs in the EHR allergy module to inform future prescribing and prevent adverse events by triggering allergy alerts"
    },
    {
      "src": "li-ehr-allergy-2022",
      "loc": "Introduction, allergy module entries",
      "quote": "While coded allergens trigger alerts intended to protect patients, allergens entered as free-text will not trigger CDS"
    }
  ],
  "units": [
    "prof"
  ],
  "recorded": "2026-12-30"
}

## b-prof-0219

{
  "lec": "prof",
  "type": "mcq",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "added": "2026-12-30",
  "checked": null,
  "id": "b-prof-0219",
  "stem": "A new assistant twice alerts the operating dentist to a possible tooth mix-up. The dentist continues without responding. The assistant calls a pause. Under the clinic’s TeamSTEPPS two-challenge rule, whom should the assistant involve next while the concern remains unresolved?",
  "choices": [
    "The same dentist for a third challenge",
    "A second assistant for an independent challenge",
    "The next supervisor in the chain of command",
    "The senior assistant to repeat both challenges"
  ],
  "answer": 2,
  "ex": "Any team member may pause care over a safety concern. After two unanswered challenges, escalate to the next supervisor. Repeating the same sequence through a more experienced assistant would restart a process that has already failed.",
  "why": [
    "The two unanswered warnings already meet the threshold for escalation.",
    "A second person need not raise the same concern before escalation.",
    "Correct. The operating dentist has twice failed to address the concern, so the next supervisor should intervene.",
    "Seniority does not determine whose safety warning counts."
  ],
  "cue": "Two unanswered challenges warrant escalation.",
  "refs": [
    "SAFE-1"
  ],
  "cc": "CC49",
  "fk": "FK9",
  "cog": 2,
  "diff": 2,
  "concept": "two-challenge-rule",
  "sec": "prof-practice"
}

{
  "id": "SAFE-1",
  "status": "verified",
  "risk": "high",
  "topic": "openrn-challenge",
  "claim": "Under the two-challenge rule, anyone on the team may pause for safety. Acknowledge and address the concern. If two challenges go unanswered, escalate through the chain of command.",
  "conditions": "TeamSTEPPS communication strategy where adopted. Local policy identifies the next supervisor.",
  "cites": [
    {
      "src": "openrn-challenge",
      "loc": "Two-Challenge Rule and CUS",
      "quote": "When this rule is adopted as a policy by a health care organization, it empowers all team members to pause care if they sense or discover an essential safety breach."
    },
    {
      "src": "openrn-challenge",
      "loc": "Two-Challenge Rule and CUS",
      "quote": "The decision-maker being challenged is expected to acknowledge the concern has been heard."
    },
    {
      "src": "openrn-challenge",
      "loc": "Two-Challenge Rule and CUS",
      "quote": "if the safety issue still isn’t addressed after the second statement or the use of “CUS” assertive statements, the team member should take a stronger course of action and utilize the agency’s chain of command."
    }
  ],
  "units": [
    "prof"
  ],
  "recorded": "2026-12-30"
}

## b-prof-0220

{
  "lec": "prof",
  "type": "mcq",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "added": "2026-12-30",
  "checked": null,
  "id": "b-prof-0220",
  "stem": "While preparing tooth 2 with the patient partly upright, a dentist leans forward and twists to see the distal margin. The patient tolerates all chair positions. Which adjustment best supports a neutral working posture?",
  "choices": [
    "Recline fully and tip the chin up",
    "Recline fully and tuck the chin down",
    "Raise the backrest and tip the chin up",
    "Raise the backrest and tuck the chin down"
  ],
  "answer": 0,
  "ex": "Tooth 2 is a maxillary second molar. With the patient supine, tipping the head back moves the upper biting plane beyond vertical for access. Tucking the chin reverses that tilt and can leave the dentist bending for a view.",
  "why": [
    "Correct. Full recline and head extension bring the upper second molar into view with less need to twist.",
    "Full recline helps, but flexing the head moves the upper plane in the opposite direction.",
    "Head extension helps, but raising the backrest takes the patient farther from supine.",
    "Both adjustments work against the position favored for this upper molar."
  ],
  "cue": "Upper second molar access starts with the patient flat and chin up.",
  "refs": [
    "ERGO-1"
  ],
  "cc": "CC43",
  "fk": "FK2",
  "cog": 2,
  "diff": 2,
  "concept": "maxillary-positioning",
  "sec": "prof-practice"
}

{
  "id": "ERGO-1",
  "status": "verified",
  "risk": "low",
  "topic": "ergonomics",
  "claim": "For access to the maxillary second or third molar, recline the patient to supine and tip the patient's head back to bring the maxillary plane past vertical. This helps the operator stay neutral and avoid bending forward while twisting the trunk.",
  "conditions": "Assumes the patient tolerates supine positioning and head extension. Use the direction of adjustment for these teeth. The exact angle is guidance from a review and should not be tested as a universal value.",
  "cites": [
    {
      "src": "gupta-ergonomics-2014",
      "loc": "Patient Positioning",
      "quote": "Supine positioning of the patient in the chair is usually the most effective way to help to maintain neutral posture."
    },
    {
      "src": "gupta-ergonomics-2014",
      "loc": "Patient Positioning",
      "quote": "For treating the maxillary second and third molars, the maxillary plane should be 25° beyond the vertical."
    },
    {
      "src": "gupta-ergonomics-2014",
      "loc": "Back Problems",
      "quote": "combined motions of lumbar flexion with rotation increase risk to the lumbar disk."
    }
  ],
  "units": [
    "prof"
  ],
  "recorded": "2026-12-30"
}

## b-prof-0221

{
  "lec": "prof",
  "type": "mcq",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "added": "2026-12-30",
  "checked": null,
  "id": "b-prof-0221",
  "stem": "At the dentist’s measured working distance, new loupes give a sharply focused image of the preparation only when the dentist bends the neck forward to bring the tooth into the field. Which fitting change most directly addresses the problem?",
  "choices": [
    "Shorten the working distance at the same power",
    "Increase the power at the same working distance",
    "Decrease the downward angle of the lenses",
    "Increase the downward angle of the lenses"
  ],
  "answer": 3,
  "ex": "The tooth is in focus at the intended distance, but the line of sight points too high with the head upright. A steeper declination directs the view farther down. Higher power enlarges the image without correcting that alignment.",
  "why": [
    "The measured distance already gives a sharp image once the tooth enters the field.",
    "Increasing image size alone does not redirect the viewing axis.",
    "A shallower angle requires even more forward head tilt to look down.",
    "Correct. A steeper angle lets the dentist look down with less neck flexion."
  ],
  "cue": "Fit the viewing angle as well as the focal distance.",
  "refs": [
    "ERGO-2"
  ],
  "cc": "CC43",
  "fk": "FK2",
  "cog": 2,
  "diff": 2,
  "concept": "loupe-declination",
  "sec": "prof-practice"
}

{
  "id": "ERGO-2",
  "status": "verified",
  "risk": "low",
  "topic": "ergonomics",
  "claim": "Fit the loupe working distance and downward viewing angle (declination) to the operator. A steeper declination can allow a more upright head position when a shallow angle forces the operator to lean forward. Increasing magnification alone does not ensure neutral neck posture.",
  "conditions": "Adjust for the operator's posture and visual comfort. No single angle, working distance or loupe design is ideal for everyone. The comparison of magnifications concerns simulated restorations with Galilean loupes.",
  "cites": [
    {
      "src": "colak-loupes-2025",
      "loc": "Materials and methods, Study design",
      "quote": "This type of loupe allows for flexible declination angles and individualized adjustments for interpupillary distance and working distance, enabling ergonomic optimization for each user."
    },
    {
      "src": "colak-loupes-2025",
      "loc": "Discussion",
      "quote": "flip-up loupes offer a steeper declination angle and enable a more neutral working posture when compared to TTL loupes"
    },
    {
      "src": "pazos-galilean-2022",
      "loc": "Discussion",
      "quote": "the declination angle of the magnification loupes’ lenses must be finely adjusted for the operator to achieve a balance between eye stress and neck angulation."
    },
    {
      "src": "pazos-galilean-2022",
      "loc": "Results, Table 2",
      "quote": "During the restoration procedures, there were no statistically significant differences in operators’ neck angulation between the three different loupe magnifications evaluated."
    }
  ],
  "units": [
    "prof"
  ],
  "recorded": "2026-12-30"
}

## b-prof-0222

{
  "lec": "prof",
  "type": "mcq",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "added": "2026-12-30",
  "checked": null,
  "id": "b-prof-0222",
  "stem": "A hygienist comparing manual scalers with identical working ends wants to reduce thumb and finger pinch force during scaling. Which combination of handle diameter and total instrument weight is most favorable?",
  "choices": [
    "6 mm and 15 g",
    "6 mm and 30 g",
    "10 mm and 15 g",
    "10 mm and 30 g"
  ],
  "answer": 2,
  "ex": "In simulated scaling, a wide handle on a light instrument required the least pinch effort. The heavier wide model offers the same diameter but loses the advantage of lower weight.",
  "why": [
    "The lighter weight helps, but the narrow grip gives up the diameter advantage.",
    "This combines the narrow grip with the greater weight.",
    "Correct. The 10 mm grip and 15 g weight combine both favorable features.",
    "The wider grip helps, but the extra weight works against reducing effort."
  ],
  "cue": "For a lighter pinch, pair a wide grip with a light scaler.",
  "refs": [
    "ERGO-3"
  ],
  "cc": "CC43",
  "fk": "FK2",
  "cog": 2,
  "diff": 2,
  "concept": "scaler-pinch",
  "sec": "prof-practice"
}

{
  "id": "ERGO-3",
  "status": "verified",
  "risk": "low",
  "topic": "ergonomics",
  "claim": "For manual scaling, a light instrument with a wide handle can reduce the pinch force and muscle effort needed. Among the instruments tested, a 10 mm handle on a 15 g instrument required the least pinch force and muscle effort.",
  "conditions": "The study tested simulated scaling. It found no further benefit from diameters above 10 mm and did not establish a minimum effective weight. Avoid ranking combinations that trade weight for diameter without supporting data or inferring long-term injury prevention.",
  "cites": [
    {
      "src": "dong-scaling-2006",
      "loc": "Abstract, Methods",
      "quote": "24 dentists and dental hygienists used 10 custom-designed dental scaling instruments with different handle diameters and weights to perform a simulated scaling task."
    },
    {
      "src": "dong-scaling-2006",
      "loc": "Abstract, Results",
      "quote": "The instrument with a large diameter (10 millimeters) and a light weight (15 grams) required the least amount of muscle load and pinch force."
    },
    {
      "src": "dong-scaling-2006",
      "loc": "Abstract, Results",
      "quote": "diameters larger than 10 mm having no additional benefit"
    },
    {
      "src": "dong-scaling-2006",
      "loc": "Abstract, Results",
      "quote": "the study did not identify a limit to the effect of reducing the weight of the instrument"
    }
  ],
  "units": [
    "prof"
  ],
  "recorded": "2026-12-30"
}

## b-prof-0223

{
  "lec": "prof",
  "type": "mcq",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "added": "2026-12-30",
  "checked": null,
  "id": "b-prof-0223",
  "stem": "A clinic reviews two groups of prescribing alerts after a serious interaction is missed. Dentists override 95% of severe warnings and 70% of minor ones. Review confirms that most interruptions concern minor interactions. Which rule best targets alert fatigue?",
  "choices": [
    "Interrupt for alerts with lower override rates",
    "Interrupt for interactions with severe consequences",
    "Interrupt the first time each warning appears per visit",
    "Interrupt again if the first warning is dismissed"
  ],
  "answer": 1,
  "ex": "Frequent minor warnings can train prescribers to dismiss serious ones too. Reserve interruptions for high clinical risk and show minor alerts passively. A high override rate can reflect fatigue itself and cannot establish clinical importance.",
  "why": [
    "This would suppress the severe warnings that are already being missed.",
    "Correct. Clinical severity determines which risks warrant interrupting the order.",
    "Even the first appearance of each minor alert adds to the burden, and repeated severe alerts could be missed.",
    "Repeating dismissed minor alerts increases exposure to low-value interruptions."
  ],
  "cue": "Prioritize interruptions by harm, not dismissal frequency.",
  "refs": [
    "EHR-2"
  ],
  "cc": "CC43",
  "fk": "FK10",
  "cog": 3,
  "diff": 2,
  "concept": "alert-fatigue",
  "sec": "prof-practice"
}

{
  "id": "EHR-2",
  "status": "verified",
  "risk": "medium",
  "topic": "electronic-health-records",
  "claim": "Frequent alerts with little clinical value can desensitize clinicians until they also dismiss serious warnings. To reduce alert fatigue, remove clinically irrelevant warnings or display minor ones without interrupting work, reserving interruptions for high-severity risks.",
  "conditions": "AHRQ describes several strategies. No single approach has been established as best in every setting. Base changes on clinical importance. A high override rate alone does not establish that an alert is safe to remove.",
  "cites": [
    {
      "src": "ahrq-psnet-alert-fatigue",
      "loc": "Effect of alert fatigue on patient safety",
      "quote": "Alert fatigue increases with growing exposure to alerts and heavier use of CPOE systems."
    },
    {
      "src": "ahrq-psnet-alert-fatigue",
      "loc": "Background",
      "quote": "clinicians then ignore both the bothersome, clinically meaningless alarms and the critical alerts that warn of impending serious patient harm."
    },
    {
      "src": "ahrq-psnet-alert-fatigue",
      "loc": "Current context, minimizing alert fatigue in CPOE systems",
      "quote": "Increase alert specificity by reducing or eliminating clinically inconsequential alerts."
    },
    {
      "src": "ahrq-psnet-alert-fatigue",
      "loc": "Current context, minimizing alert fatigue in CPOE systems",
      "quote": "Make only high-level (severe) alerts interruptive."
    }
  ],
  "units": [
    "prof"
  ],
  "recorded": "2026-12-30"
}

## b-prof-0224

{
  "lec": "prof",
  "type": "mcq",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "added": "2026-12-30",
  "checked": null,
  "id": "b-prof-0224",
  "stem": "A hospital uses the WHO Surgical Safety Checklist for surgical extractions. Before anesthesia, the patient confirmed identity, consent and the plan to remove tooth 13. A referral discrepancy has been resolved. With the essential radiograph displayed, what should the team reconfirm together just before incision?",
  "choices": [
    "Patient name, extraction and tooth number",
    "Patient name, consent and allergy status",
    "Extraction, tooth number and consent",
    "Patient name, tooth number and allergy status"
  ],
  "answer": 0,
  "ex": "The pre-incision check brings the team together to match the person, operation and site. Confirming consent again cannot replace naming the patient, even after the referral has been clarified.",
  "why": [
    "Correct. These identify who is undergoing which operation and exactly where.",
    "This omits both the planned procedure and the surgical site.",
    "The team would identify what and where without confirming whose procedure it is.",
    "This identifies the patient and site but leaves the operation unspecified."
  ],
  "cue": "Before incision, agree on who, what and where.",
  "refs": [
    "SAFE-2"
  ],
  "cc": "CC55",
  "fk": "FK9",
  "cog": 2,
  "diff": 2,
  "concept": "surgical-time-out",
  "sec": "prof-practice"
}

{
  "id": "SAFE-2",
  "status": "verified",
  "risk": "medium",
  "topic": "who-surgery-checklist",
  "claim": "At the pre-incision pause the surgical team confirms patient name, planned procedure and site and checks for display of essential imaging. A tooth number can identify the dental site.",
  "conditions": "WHO checklist applied to dental surgery in a facility using it. No claim about mandatory office procedures or local law.",
  "cites": [
    {
      "src": "who-surgery-checklist",
      "loc": "Before skin incision",
      "quote": "Confirm the patient’s name, procedure, and where the incision will be made."
    },
    {
      "src": "who-surgery-checklist",
      "loc": "Before skin incision",
      "quote": "Is essential imaging displayed?"
    }
  ],
  "units": [
    "prof"
  ],
  "recorded": "2026-12-30"
}

## b-prof-0225

{
  "lec": "prof",
  "type": "mcq",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "added": "2026-12-30",
  "checked": null,
  "id": "b-prof-0225",
  "stem": "A dentist imports a signed note into today’s draft. The software flags a new medication. The blood pressure matches five earlier entries, and the tooth number comes from a colleague’s note. Which approach should the dentist use before signing?",
  "choices": [
    "Compare each entry with the most recent signed note",
    "Check each entry against today’s history and findings",
    "Compare each entry with the software’s change report",
    "Confirm each entry with the author of the original note"
  ],
  "answer": 1,
  "ex": "The signing dentist must establish that copied details are accurate and still apply. A comparison with the last signed note can confirm faithful copying while missing a new medication or a different tooth. Even a repeated pressure could be real or stale.",
  "why": [
    "An accurate copy of an old assessment may be out of date.",
    "Correct. Today’s history and findings establish whether each detail still applies.",
    "A change report can miss errors that persist across visits.",
    "The original author can confirm earlier observations but cannot establish their currency from that visit alone."
  ],
  "cue": "Verify what you carry forward, whoever wrote it.",
  "refs": [
    "EHR-3"
  ],
  "cc": "CC46",
  "fk": "FK10",
  "cog": 3,
  "diff": 2,
  "concept": "verify-copied-content",
  "sec": "prof-records"
}

{
  "id": "EHR-3",
  "status": "verified",
  "risk": "medium",
  "topic": "electronic-health-records",
  "claim": "Before signing a note, the author should verify every detail carried forward from earlier records, including whether each detail still applies today. Check copied findings and medications against current information and correct discrepancies. Copying can spread a mistake across visits.",
  "conditions": "Applies even when the author wrote the original note. An unchanged value can be accurate. Repetition alone proves neither accuracy nor error. This is guidance for safe documentation and does not impose a blanket ban on copying.",
  "cites": [
    {
      "src": "tsou-ehr-copy-2017",
      "loc": "Section 4.1.4, responsibilities for authors",
      "quote": "Authors are responsible for verifying the accuracy of all copied content regardless of the source"
    },
    {
      "src": "tsou-ehr-copy-2017",
      "loc": "Table 6, recommendation B",
      "quote": "Identify the original source (date, time, record, and author) of the information to verify accuracy, applicability, reliability, and timeliness."
    },
    {
      "src": "tsou-ehr-copy-2017",
      "loc": "Section 4.1.3, Rapid Propagation of Errors",
      "quote": "Copy and paste also enables rapid propagation of errors, once they exist in the medical record."
    }
  ],
  "see": [
    "REC-1"
  ],
  "units": [
    "prof"
  ],
  "recorded": "2026-12-30"
}

## b-prof-0226

{
  "lec": "prof",
  "type": "mcq",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "added": "2026-12-30",
  "checked": null,
  "id": "b-prof-0226",
  "stem": "In private, a 32-year-old woman with decision-making capacity discloses that her partner struck her. She declines a police report but requests help. No reporting mandate applies. Which plan fits both ADA ethics and USPSTF guidance on follow-up after a positive partner violence screen?",
  "choices": [
    "Report the injury and arrange ongoing support",
    "Honor her refusal and schedule repeat screening",
    "Report the injury and schedule repeat screening",
    "Honor her refusal and arrange ongoing support"
  ],
  "answer": 3,
  "ex": "The ADA Code calls for respecting an adult’s wishes when reporting is optional. The USPSTF recommends evaluation and appropriate referral for continuing, multicomponent help. Another screen alone would leave her request unanswered.",
  "why": [
    "Ongoing help is appropriate, but a voluntary report would disregard her stated wishes.",
    "Honoring her refusal still leaves room for evaluation and referral now.",
    "Reporting conflicts with her wishes, and screening again alone misses the need for support.",
    "Correct. She can decline a report and still accept evaluation and referral for continuing services."
  ],
  "cue": "Decide reporting and supportive care separately.",
  "refs": [
    "ABU-10"
  ],
  "cc": "CC24",
  "fk": "FK9",
  "cog": 3,
  "diff": 2,
  "concept": "adult-abuse-reporting",
  "sec": "prof-abuse"
}

{
  "id": "ABU-10",
  "status": "partial",
  "risk": "high",
  "claim": "Intimate partner violence (IPV) is abuse or aggression in a romantic relationship, current or former, and includes physical violence, sexual violence, stalking and psychological aggression. For a competent adult victim, whether a report is required is set by state law; the ADA Code asks the dentist to respect the patient's wish not to report where no law mandates one. USPSTF recommends that clinicians screen women of reproductive age for IPV (grade B), with those who screen positive evaluated and provided or referred for evidence-based interventions; evidence is insufficient (I) for screening older or vulnerable adults for caregiver abuse and neglect.",
  "conditions": "PARTIAL: the definition, USPSTF grade B screening with referral of those who screen positive, the I statement and the ADA respect-the-adult's-wishes rule are quoted. Not quoted: that the dentist should 'document' (recordkeeping guidance, REC-2) and 'offer resources'; don't key them from this record. CDC, About Intimate Partner Violence (page dated August 19, 2026); USPSTF final recommendation (June 24, 2025, consistent with 2018), a clinical guideline addressed to primary care clinicians, so its grades and referral language are USPSTF's, not a dental duty; ADA Code Advisory Opinion 3.E.1 (2023), ethics. Whether IPV injuries must be reported is state law (some states require reporting of certain injuries such as weapon wounds): never key a national IPV reporting duty, and don't key that reporting laws 'often do not require' a report.",
  "cites": [
    {
      "src": "cdc-ipv",
      "loc": "Overview",
      "quote": "Intimate partner violence (IPV) is abuse or aggression that occurs in a romantic relationship. Intimate partner refers to both current and former spouses and dating partners."
    },
    {
      "src": "cdc-ipv",
      "loc": "Key points",
      "quote": "Intimate partner violence can include physical violence, sexual violence, stalking, or psychological aggression."
    },
    {
      "src": "ada-code-2023",
      "loc": "Advisory Opinion 3.E.1, Reporting Abuse and Neglect",
      "quote": "Care should be exercised to respect the wishes of an adult patient who asks that a suspected case of abuse and/or neglect not be reported, where such a report is not mandated by law."
    },
    {
      "src": "uspstf-ipv-2025",
      "loc": "Recommendation Summary",
      "quote": "The USPSTF recommends that clinicians screen for intimate partner violence (IPV) in women of reproductive age, including those who are pregnant and postpartum."
    },
    {
      "src": "uspstf-ipv-2025",
      "loc": "Recommendation Summary",
      "quote": "The USPSTF concludes that the current evidence is insufficient to assess the balance of benefits and harms of screening for caregiver abuse and neglect in older or vulnerable adults."
    },
    {
      "src": "uspstf-ipv-2025",
      "loc": "Importance",
      "quote": "those who screen positive are evaluated and, if appropriate, are provided or referred for evidence-based interventions that include multiple components and ongoing support."
    }
  ],
  "see": [
    "HPA-11",
    "ABU-9",
    "REC-2"
  ],
  "units": [
    "prof",
    "pubh"
  ],
  "topic": "intimate-partner-violence",
  "recorded": "2026-12-11",
  "stem_names": [
    "USPSTF",
    "ADA"
  ],
  "errata": [
    "2026-12-11: dropped 'reporting laws ... often do not require a report' and 'the dentist's steady duty is to recognize, document, and offer resources', which no quote carried; added the USPSTF I statement and referral quotes (the conditions had wrongly called the I statement unquoted); added stem_names USPSTF and ADA (checker verdict)."
  ]
}

## b-prof-0227

{
  "lec": "prof",
  "type": "mcq",
  "ov": {
    "inbde": "DoD2018/CG2026"
  },
  "added": "2026-12-30",
  "checked": null,
  "id": "b-prof-0227",
  "stem": "At a HIPAA-covered dental office, an audit log shows that “Reception” opened a neighbor’s chart. Three employees shared two computers during overlapping shifts. Which sign-in arrangement meets the federal Security Rule’s identification requirement?",
  "choices": [
    "A separate account for each authorized user",
    "A separate account for each workstation",
    "A separate account for each job function",
    "A separate account for each scheduled shift"
  ],
  "answer": 0,
  "ex": "HIPAA requires a unique identifier for each user of electronic protected health information. A workstation identifier can show where the chart was opened, but several people could have used that computer.",
  "why": [
    "Correct. An individual account lets the log attribute activity to a specific user identity.",
    "A shared computer identifies a location, leaving the user uncertain.",
    "Several employees can perform the same job.",
    "Overlapping schedules and shared shifts leave multiple possible users."
  ],
  "cue": "An audit trail needs an identity for each user.",
  "refs": [
    "SAFE-3",
    "HPA-21"
  ],
  "cc": "CC47",
  "fk": "FK10",
  "cog": 2,
  "diff": 2,
  "concept": "unique-user-id",
  "sec": "prof-privacy"
}

{
  "id": "SAFE-3",
  "status": "verified",
  "risk": "medium",
  "topic": "cfr-164-312",
  "claim": "The federal HIPAA Security Rule requires unique user identification and audit controls for systems with electronic protected health information. An identifier shared by several workers cannot by itself identify the individual user.",
  "conditions": "Covered practices. No particular password technology is specified here.",
  "cites": [
    {
      "src": "cfr-164-312",
      "loc": "(a)(2)(i) and (b)",
      "quote": "Unique user identification (Required). Assign a unique name and/or number for identifying and tracking user identity."
    },
    {
      "src": "cfr-164-312",
      "loc": "(a)(2)(i) and (b)",
      "quote": "Implement hardware, software, and/or procedural mechanisms that record and examine activity in information systems that contain or use electronic protected health information."
    }
  ],
  "units": [
    "prof"
  ],
  "recorded": "2026-12-30"
}

{
  "id": "HPA-21",
  "status": "verified",
  "risk": "medium",
  "claim": "The HIPAA Security Rule protects electronic PHI (its confidentiality, integrity and availability) through three kinds of safeguards: administrative (policies, risk analysis, workforce management and training, a security official), physical (protecting the systems, buildings and equipment from hazards and intrusion) and technical (technology controlling access to ePHI, such as access controls and audit controls). A risk analysis of threats to ePHI is a required specification, as are a data backup and disaster recovery plan.",
  "conditions": "Federal law: 45 CFR 164.304, 164.306(a) and 164.308 (October 1, 2024 edition). Some specifications are 'required' and others 'addressable' (implement if reasonable, or document an alternative): addressable does not mean optional. An HHS proposal (2024-25) to make all specifications required was not in this edition: don't key it.",
  "cites": [
    {
      "src": "cfr-45-164-306",
      "loc": "45 CFR 164.306(a)(1)",
      "quote": "Ensure the confidentiality, integrity, and availability of all electronic protected health information the covered entity or business associate creates, receives, maintains, or transmits."
    },
    {
      "src": "cfr-45-164-304",
      "loc": "45 CFR 164.304, definitions",
      "quote": "Physical safeguards are physical measures, policies, and procedures to protect a covered entity's or business associate's electronic information systems and related buildings and equipment, from natural and environmental hazards, and unauthorized intrusion."
    },
    {
      "src": "cfr-45-164-304",
      "loc": "45 CFR 164.304, definitions",
      "quote": "Technical safeguards means the technology and the policy and procedures for its use that protect electronic protected health information and control access to it."
    },
    {
      "src": "cfr-45-164-308",
      "loc": "45 CFR 164.308(a)(1)(ii)(A)",
      "quote": "Risk analysis (Required). Conduct an accurate and thorough assessment of the potential risks and vulnerabilities to the confidentiality, integrity, and availability of electronic protected health information"
    }
  ],
  "see": [
    "HPA-19"
  ],
  "units": [
    "prof"
  ],
  "topic": "hipaa-security-rule",
  "recorded": "2026-12-11"
}

