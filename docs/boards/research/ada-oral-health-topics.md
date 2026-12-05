# The ADA's Oral Health Topics: a coverage map for the boards hub

Sam, 2026-12-05: "here are the ada oral health topics. use all of these for context and potential content" (the audit,
`vault/tasks/2026-12-05-boards-audit.md` on `main`; `DECISIONS.md`). The index,
https://www.ada.org/resources/ada-library/oral-health-topics, lists 59 topics (read 2026-12-05). This file maps each one to
a unit and its INBDE clinical content area, says how much it is worth to the INBDE, and names the primary source to
read before writing a fact from it.

## How to use a topic page

- **It is a map and an ADA source, not the last word.** The JCNDE is an agency of the ADA, so the ADA's own summaries are
  close to what the exam's keys expect. But many pages are dated 2021-2023, and the INBDE keys follow the guideline versions
  on JCNDE's "Recent and Forthcoming Updates" list (`research/inbde.md` 1.8). A fact record cites the topic page **and**
  the guideline, label or position paper it summarizes (open it, quote it), with `conditions` noting where the page and
  the newer source differ.
- Quotes stay short, as in every fact record (`src/boards/facts/README.md`); notes and items are written in new words.
- A topic marked **low** gets a few prevention or patient-counseling items (CC52, CC13) at most; **high** ones carry a
  unit's concepts.
- Already a source (`src/boards/facts/sources.json`, the `ada-*` ids): the 19 marked "in use". Check its date against the
  live page when the unit that uses it is next written.

## The map

| Topic (slug) | Unit | CC | Worth | Primary source to read (beyond the page) | Status |
| --- | --- | --- | --- | --- | --- |
| Aging and Dental Health (aging-and-dental-health) | U16 medcx | CC14, CC8 | medium | the sources the page cites | to write |
| Amalgam (amalgam) | U9 oper | CC30 | high | FDA's 2020 recommendation on dental amalgam for high-risk groups | to write |
| Amalgam Separators and Waste Best Management (amalgam-separators) | U17 infect | CC44 | medium | EPA's dental effluent rule, 40 CFR Part 441 (2017) | to write |
| Anesthesia and Sedation (anesthesia-and-sedation) | U14 anes | CC19, CC16 | high | ADA Guidelines for the Use of Sedation and General Anesthesia by Dentists (2016); ASA continuum of depth of sedation | to write (anes facts in #106 cover local anesthesia) |
| Antibiotic Prophylaxis Prior to Dental Procedures (antibiotic-prophylaxis) | U16 medcx | CC8, CC26 | high | AHA 2021 scientific statement (the version JCNDE names) | in use (`ada-abx-prophylaxis`) |
| Antibiotic Stewardship (antibiotic-stewardship) | U15 pharm | CC26, CC27 | high | ADA 2019 guideline on antibiotics for dental pain and swelling | in use (`ada-stewardship`) |
| Athletic Mouth Protectors (athletic-mouth-protectors-mouthguards) | U12 peds | CC52, CC17 | low | the sources the page cites | to write |
| Bisphenol A (bisphenol-a) | U9 oper | CC52 | low | FDA's BPA statement | to write |
| Cancer (Head and Neck) (cancer-head-and-neck) | U5 opath | CC3, CC23 | high | the sources the page cites (HPV and oropharyngeal cancer; screening) | to write |
| Cancer Therapies and Dental Considerations (cancer-therapies-and-dental-considerations) | U16 medcx | CC8, CC27 | high | AAPD and NIDCR guides already used (CH-*) | in use (`ada-cancer-therapies`) |
| Cannabis: Oral Health Effects (cannabis-oral-health-effects) | U15 pharm | CC25 | medium | the sources the page cites | in use (`ada-cannabis`) |
| Cardiac Implantable Devices and Electronic Dental Instruments (cardiac-implanted-devices-and-electronic-dental-instruments) | U16 medcx | CC8 | medium | the device-interference studies the page cites | in use (`ada-cardiac-devices`) |
| Caries Risk Assessment and Management (caries-risk-assessment-and-management) | U9 oper | CC21, CC52 | high | ADA caries risk assessment forms; ADA guideline on nonrestorative treatments for caries lesions (2018) | to write |
| Celiac Disease (celiac-disease) | U5 opath | CC8, CC23 | low | the sources the page cites (enamel defects, aphthae) | to write |
| Chewing Gum (chewing-gum) | U9 oper | CC52 | low | ADA Seal acceptance criteria | to write |
| Dental Curing Lights (dental-curing-lights) | U9 oper | CC30 | medium | the sources the page cites (irradiance, eye protection) | to write |
| Dental Erosion (dental-erosion) | U9 oper | CC21 | medium | the sources the page cites | to write |
| Dental Floss/Interdental Cleaners (floss) | U7 perio | CC52 | low | ADA Seal acceptance criteria | to write |
| Dental Sealants (dental-sealants) | U9 oper, U12 peds | CC21, CC52 | high | ADA/AAPD evidence-based guideline for pit-and-fissure sealants (2016) | to write |
| Dental Unit Waterlines (dental-unit-waterlines) | U17 infect | CC51 | high | CDC 2003 guidelines for infection control in dental settings (the 500 CFU/mL standard); CDC 2016 summary | to write |
| Denture Care and Maintenance (dentures) | U10 pros | CC29, CC52 | medium | ACP's 2011 guidelines for the care and maintenance of complete dentures | to write |
| Diabetes (diabetes) | U16 medcx | CC8, CC9 | high | ADA (American Diabetes Association) Standards of Care, the edition the facts cite | in use (`ada-diabetes`) |
| Fluoride: Topical and Systemic Supplements (fluoride-topical-and-systemic-supplements) | U9 oper, U12 peds, U19 pubh | CC21, CC52, CC54 | high | ADA guideline on topical fluoride (2013); ADA fluoride supplement schedule (2010); CDC community water fluoridation | to write |
| Forensic Dentistry and Anthropology (forensic-dentistry-and-anthropology) | U18 prof | CC46 | low | ABFO guidelines | to write |
| Genetics and Oral Health (genetics-and-oral-health) | U5 opath, U2 physio | CC4 | medium (FK4 is 10.6%) | the sources the page cites | to write |
| Hepatitis Viruses (hepatitis-viruses) | U16 medcx, U17 infect | CC8, CC51 | high | CDC | in use (`ada-hepatitis`) |
| Home Oral Care (home-care) | U7 perio | CC52 | low | the sources the page cites | to write |
| Human Immunodeficiency Virus (hiv) | U16 medcx | CC8 | high | CDC; the HIV facts already used | in use (`ada-hiv`) |
| Hypertension (hypertension) | U16 medcx | CC1, CC8 | high | 2017 ACC/AHA guideline (the version JCNDE names); the 2025 guideline in `conditions` | in use (`ada-hypertension`) |
| Hypophosphatasia and X-Linked Hypophosphatemia (hypophosphatasia) | U5 opath | CC4 | low | the sources the page cites (early loss of primary teeth) | to write |
| Infection Control and Sterilization (infection-control-and-sterilization) | U17 infect | CC51 | high | CDC 2003 guidelines; CDC 2016 summary of infection prevention practices in dental settings | to write |
| Latex Allergy (latex-allergy) | U17 infect, U16 medcx | CC16, CC51 | medium | the sources the page cites | to write |
| Materials for Direct Restorations (materials-for-direct-restorations) | U9 oper | CC30 | high | the ADA's comparison of direct materials the page holds; ADA guideline on restorative treatments for caries lesions (2023) | to write |
| Materials for Indirect Restorations (materials-for-indirect-restorations) | U10 pros, U9 oper | CC31, CC30 | high | the ADA's comparison of indirect materials the page holds | to write |
| Medical Emergencies in the Dental Office (medical-emergencies-in-the-dental-office) | U16 medcx | CC16 | high | AHA BLS; the drug labels (EM-*) | in use (`ada-emergencies`) |
| Methamphetamine (methamphetamine) | U15 pharm | CC25 | medium | the sources the page cites | in use (`ada-meth`) |
| Mouthrinse (Mouthwash) (mouthrinse-mouthwash) | U7 perio | CC22, CC52 | low (chlorhexidine is medium) | the chlorhexidine label (DailyMed) | to write |
| Nitrous Oxide (nitrous-oxide) | U14 anes | CC19, CC16 | high | the ADA sedation guidelines; OSHA/NIOSH exposure guidance | some facts (PG-5, anes) |
| Nutrition and Oral Health (nutrition-and-oral-health) | U2 physio, U9 oper | CC21, CC52 | medium | WHO guideline on sugars intake (2015) | to write |
| Occupational Safety and Health Administration (occupational-safety-and-health-administration) | U17 infect, U18 prof | CC44, CC51 | high | OSHA Bloodborne Pathogens Standard, 29 CFR 1910.1030; Hazard Communication, 29 CFR 1910.1200 | to write |
| Oncology Agents and MRONJ (oncology-agents-and-medication-related-osteonecrosis-of-the-jaw) | U16 medcx, U13 oms | CC8, CC27, CC32 | high | AAOMS position paper on MRONJ (2022) | MRONJ facts exist (medcx) |
| Oral Analgesics for Acute Dental Pain (oral-analgesics-for-acute-dental-pain) | U15 pharm | CC26 | high | ADA guideline on acute dental pain management (2024) | in use (`ada-oral-analgesics`) |
| Oral Anticoagulant and Antiplatelet Medications and Dental Procedures (oral-anticoagulant-and-antiplatelet-medications-and-dental-procedures) | U16 medcx | CC8, CC27 | high | the drug labels and the guidance the facts cite | in use (`ada-anticoag`) |
| Oral Piercing/Jewelry (oral-piercing-jewelry) | U5 opath | CC52 | low | the sources the page cites | to write |
| Oral-Systemic Health (oral-systemic-health) | U7 perio | CC9 | medium | 2017 World Workshop | in use (`ada-oral-systemic`) |
| Osteoporosis Medications and MRONJ (osteoporosis-medications) | U15 pharm, U16 medcx | CC8, CC27 | high | AAOMS position paper on MRONJ (2022) | MRONJ facts exist (medcx) |
| Periodontitis (periodontitis) | U7 perio | CC22 | high | 2017 AAP/EFP classification (the version JCNDE names) | in use (`ada-periodontitis`) |
| Pregnancy (pregnancy) | U16 medcx | CC8, CC14 | high | ACOG Committee Opinion 569 | in use (`ada-pregnancy`) |
| Salivary Diagnostics (salivary-diagnostics) | U5 opath | CC10 | low | the sources the page cites | to write |
| Silver Diamine Fluoride (silver-diamine-fluoride) | U9 oper, U12 peds | CC21 | high | ADA guideline on nonrestorative treatments for caries lesions (2018); FDA's clearance of SDF | to write |
| Sjögren Disease (sjogren-disease) | U5 opath, U16 medcx | CC8, CC23 | medium | the sources the page cites | to write |
| Sleep Apnea (Obstructive) (sleep-apnea-obstructive) | U16 medcx, U11 ortho | CC8, CC34 | medium | ADA policy on dentistry's role in sleep-related breathing disorders (2017); AASM/AADSM oral appliance guideline (2015) | to write |
| Tobacco Use and Cessation (tobacco-use-and-cessation) | U15 pharm, U19 pubh | CC25, CC52 | high | USPSTF; cigarettes per day (JCNDE's 2025 change) | in use (`ada-tobacco`) |
| Toothbrushes (toothbrushes) | U7 perio | CC52 | low | ADA Seal acceptance criteria | to write |
| Toothpastes (toothpastes) | U9 oper | CC52 | low | ADA Seal acceptance criteria | to write |
| Tuberculosis (tuberculosis-overview-and-dental-treatment-conside) | U16 medcx, U17 infect | CC8, CC51 | high | CDC TB infection control guidance | in use (`ada-tb`) |
| Whitening (whitening) | U9 oper | CC38 | medium | the sources the page cites; FDA on peroxide products | to write |
| Xerostomia (Dry Mouth) (xerostomia) | U15 pharm, U16 medcx | CC8, CC23 | high | the drug labels the facts cite (pilocarpine, cevimeline) | in use (`ada-xerostomia`) |
| X-Rays/Radiographs (x-rays-radiographs) | U6 rad | CC6, CC10 | high | ADA/FDA selection criteria (2012; already a source); NCRP Report 177 (2019) | partly (RAD-* facts) |

## By release

- **R1 (the launch: medcx, pharm, perio):** the 19 in use. Before the medcx and pharm items are checked, read the in-use
  pages' dates against the live pages; MRONJ (two pages) against the AAOMS 2022 paper.
- **R2 (infect, prof, pubh):** Infection Control and Sterilization, Dental Unit Waterlines, OSHA, Amalgam Separators,
  Latex Allergy, Hepatitis and Tuberculosis (infection-control side), Fluoride (community water fluoridation), Forensic
  Dentistry, Tobacco (public health side).
- **R3 (endo, anes, opath):** Anesthesia and Sedation, Nitrous Oxide; Cancer (Head and Neck), Sjögren, Celiac,
  Hypophosphatasia, Genetics, Salivary Diagnostics, Oral Piercing.
- **R4 (rad, oper):** X-Rays/Radiographs; Caries Risk, Fluoride, Sealants, SDF, Amalgam, Direct and Indirect Materials,
  Erosion, Curing Lights, Whitening, Bisphenol A, Nutrition, Toothpastes, Chewing Gum.
- **R5 (pros, oms, peds, ortho):** Denture Care, Indirect Materials; Athletic Mouth Protectors, Sealants and Fluoride (the
  pediatric side); Sleep Apnea (oral appliances).
- **With perio (R1) or its top-up (R4):** Floss, Toothbrushes, Home Oral Care, Mouthrinse.
