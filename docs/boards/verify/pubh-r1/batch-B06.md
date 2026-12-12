# Batch B06

### R01

**Stem:** A case-control study compares 120 patients with oral squamous cell carcinoma with 240 controls and asks about at least 10 years of heavy alcohol use. Exposed: 60 cases, 40 controls. Unexposed: 60 cases, 200 controls. What is the odds ratio for heavy alcohol use?

A. 0.20
B. 2.6
C. 3.0
D. 5.0

**Keyed answer:** D

**Explanation:** The odds ratio is the cross-product ad/bc: (60 x 200)/(40 x 60) = 12,000/2,400 = 5.0. The most tempting wrong answer is 2.6, a risk ratio built from the rows (60/100 against 60/260); because the investigators chose how many cases and controls to enroll, those row proportions are not risks, and the odds ratio is the measure a case-control study reports.

**Why each option:**
- A: This is the inverted cross-product, bc/ad = 2,400/12,000; the exposed cases and unexposed controls (a and d) go in the numerator.
- B: Treating each row as a risk (60/100 divided by 60/260) gives a risk ratio, which a case-control study cannot estimate because the investigators set the number of cases and controls.
- C: Dividing the share of cases exposed (60/120) by the share of controls exposed (40/240) compares proportions, not odds.
- D: Correct. The odds ratio is ad/bc = (60 x 200)/(40 x 60) = 5.0.

**Memory cue:** Case-control: odds ratio = ad/bc (cross-product); never a risk ratio from its rows.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
- MEA-12 [verified]: Odds are the probability an event occurs divided by the probability it does not; the odds ratio (OR) is the odds of disease in the exposed divided by the odds in the unexposed, which in a 2x2 table is the cross-product ad/bc. The OR is the measure of choice in a case-control study, where risks and risk ratios cannot be calculated because the investigator sets the number of cases and controls. When the disease is uncommon, the OR approximates the risk ratio (CDC: OR 5.2 vs RR 5.0 in a population where 180 of 10,000 had the disease). The OR is symmetric: the odds ratio of disease given exposure equals that of exposure given disease. (Conditions: Using the OR from a case-control study as an RR estimate relies on the rare-disease assumption, which Monaghan calls controversial.)
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Risk and odds): "Odds, in contrast, denotes the probability that an event occurs divided by the probability that the event does not occur."
  - Statistics review 11: Assessing risk (Odds ratio): "The odds ratio (OR) is the ratio of the odds of the disease in the group exposed to the factor, to the odds of the disease in the unexposed group."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "The odds ratio is sometimes called the cross-product ratio"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "when the health outcome is uncommon, the odds ratio provides a reasonable approximation of the risk ratio."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "The odds ratio is the measure of choice in a case-control study"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "Notice that the odds ratio of 5.2 is close to the risk ratio of 5.0."
  - Statistics review 11: Assessing risk (Odds ratio): "The OR is a symmetric ratio in that the OR for the disease given the risk factor is the same as the OR for the risk factor given the disease."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Odds ratio and case-control studies): "the ‘rare disease assumption’ posits that, when a disease outcome of interest is exceedingly uncommon, the odds ratio of exposure in case-control studies can be used to estimate the relative risk"
- DSN-6 [verified]: Risk ratio (relative risk) = risk (incidence) in the exposed / risk in the unexposed; 1.0 means no difference, above 1.0 increased risk, below 1.0 decreased risk (a protective exposure). Odds ratio = ad/bc from a 2x2 table (a exposed cases, b exposed non-cases, c unexposed cases, d unexposed non-cases). When the outcome is uncommon the OR approximates the RR; the more common the disease, the further the OR is from the RR. (Conditions: CDC worked example: OR 5.2 vs RR 5.0 for an uncommon outcome. Items computing RR should use incidence (attack rate) in each group.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "It does so by dividing the risk (incidence proportion, attack rate) in group 1 by the risk (incidence proportion, attack rate) in group 2."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "A risk ratio of 1.0 indicates identical risk among the two groups. A risk ratio greater than 1.0 indicates an increased risk for the group in the numerator, usually the exposed group."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "indicating that perhaps exposure actually protects against disease occurrence."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "a = number of persons exposed and with disease"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "when the health outcome is uncommon, the odds ratio provides a reasonable approximation of the risk ratio."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Exercise 3.8): "The more common the disease, the further the odds ratio is from the risk ratio."
- MEA-10 [verified]: The risk ratio (relative risk, RR) is the risk (incidence proportion) in the exposed group divided by the risk in the unexposed group: [a/(a+b)]/[c/(c+d)] with exposure in rows and disease in columns. RR = 1 means identical risk (no association); RR > 1 means increased risk in the exposed; RR < 1 means decreased risk, suggesting the exposure is protective. CDC examples: tuberculosis 28/157 vs 4/137 gives RR 6.1; varicella in vaccinated 18/152 vs unvaccinated 3/7 gives RR 0.28. It is calculated from cohort studies and trials, not from case-control studies. (Conditions: A confidence interval for RR that excludes 1 suggests a significant difference (Bewick).)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "It does so by dividing the risk (incidence proportion, attack rate) in group 1 by the risk (incidence proportion, attack rate) in group 2."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "A risk ratio of 1.0 indicates identical risk among the two groups. A risk ratio greater than 1.0 indicates an increased risk for the group in the numerator, usually the exposed group. A risk ratio less than 1.0 indicates a decreased risk for the exposed group, indicating that perhaps exposure actually protects against disease occurrence."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Examples): "Thus, inmates who resided in the East wing of the dormitory were 6.1 times as likely to develop tuberculosis as those who resided in the West wing."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Examples): "The risk ratio is less than 1.0, indicating a decreased risk or protective effect for the exposed (vaccinated) children."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "As a result, risks, rates, risk ratios or rate ratios cannot be calculated from the typical case-control study."
  - Statistics review 11: Assessing risk (Relative risk): "Therefore, a confidence interval not containing 1 within its range suggests that there is a significant difference between the exposed and the unexposed groups."

### R02

**Stem:** In the CDC's 2024 Oral Health Surveillance Report (NHANES 2017-March 2020), untreated decay in permanent teeth among adults aged 20-64 years was higher in which group than in its comparison group?

A. Women
B. Adults in the low-poverty group
C. Current smokers
D. Adults with more than a high school education

**Keyed answer:** C

**Explanation:** Among adults 20-64 in NHANES 2017-March 2020, about 21% had at least one untreated cavity, and current smokers stood out at 41.4%, higher than their reference group. The tempting wrong answer is the low-poverty group, but in that report low poverty (income at or above 200% of the poverty level) is the reference group; it was the high- and middle-poverty groups that had more untreated decay. CDC notes the same groups (smokers, lower income, less education) carry the most untreated decay.

**Why each option:**
- A: Men (22.8%), not women, had the higher prevalence of untreated decay among adults 20-64 in this report.
- B: Low poverty (200% or more of the poverty level) is the reference group; the high-poverty (39.6%) and middle-poverty (30.9%) groups had more untreated decay.
- C: Correct. Current smokers aged 20-64 had untreated decay at 41.4%, higher than their reference group, in NHANES 2017-March 2020.
- D: More education is the reference group; adults whose schooling stopped at high school (30.2%) or earlier (39.1%) had the higher prevalence.

**Memory cue:** Untreated decay tracks disadvantage: smokers, lower income, less education, men. The better-off group is the reference.

**Tags:** cc CC40; fk FK10; cognitive level 2; difficulty 2; phase prev

**Cited facts:**
- OEP-4 [verified]: In NHANES 2017-March 2020, nearly 21% of adults aged 20-64 years had at least one permanent tooth with untreated decay. It was higher among men (22.8%), non-Hispanic Black adults (30.3%), the high-poverty (39.6%) and middle-poverty (30.9%) groups, those with a high school education (30.2%) or less (39.1%), and current smokers (41.4%) than in each reference group. Adults 20-64 with DMFT above 0 averaged 0.7 decayed, 6.0 filled and 2.0 missing (due to disease) teeth. (Conditions: CDC Oral Health Surveillance Report 2024, Tables 11-12; age-adjusted. HP2030's OH-03 reports a different figure (19.2%, adults 20-74, 2017-20): name the source and age band.)
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Selected Findings: permanent teeth): "One in 5 adults aged 20–64 years had at least one untreated cavity."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Selected Findings: permanent teeth): "Nearly 21% of adults aged 20–64 years had one or more permanent teeth with untreated decay (Table 11)."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Selected Findings: permanent teeth): "It was higher among those who were male (22.8%), were non-Hispanic Black (30.3%), were in the high poverty (39.6%) or middle poverty (30.9%) group, had a high school education (30.2%) or less (39.1%), and were current smokers (41.4%) than among their respective reference groups."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Selected Findings: permanent teeth): "had, on average, 0.7 decayed teeth (DT), 6.0 ﬁlled teeth (FT), and 2.0 missing teeth due to disease (MT)"
- OEP-6 [verified]: Across ages in NHANES 2017-March 2020, untreated decay in primary teeth was higher at 6-8 years (18%) than 2-5 years (11%); in permanent teeth it rose from 3% at 6-11 years to about 22% at 20-34 years, then fell to 13% at 65 years or older. CDC: racial and ethnic minority groups, people from low-income families, those with less education and smokers have the highest levels of untreated decay and tooth loss, a pattern unchanged since the 2000 Surgeon General's report. (Conditions: CDC 2024 report's Editorial Comment. CDC did not compare these estimates with earlier reports: NCHS advises caution comparing the 2017-March 2020 prepandemic files with earlier cycles, so don't key a trend (rise or fall) from them.)
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Editorial Comment): "the prevalence of untreated tooth decay in primary teeth was higher among children aged 6–8 years (18%) than among those aged 2–5 years (11%)"
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Editorial Comment): "The prevalence of untreated decay in permanent teeth increased from 3% among children aged 6–11 years to about 22% among adults aged 20–34 years, then decreased to 13% among adults 65 years or older."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Editorial Comment): "Members of racial and ethnic minority groups, people from families with low incomes, those with less education, and smokers have the highest levels of untreated tooth decay and tooth loss or the lowest levels of treated tooth decay and tooth retention."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Editorial Comment): "In this report, we did not compare estimates from the NHANES 2017–March 2020 prepandemic data"
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Editorial Comment): "These patterns have remained the same since they were ﬁrst reported in the 2000 Oral Health in America: A Report of the Surgeon General."
- OEP-10 [verified]: NHANES oral surveillance (CDC 2024 report): dentists record caries at the cavitated level; permanent-tooth measures use 28 teeth, excluding third molars; untreated caries prevalence is the proportion of dentate participants with one or more decayed teeth; estimates are age-adjusted to the US 2000 standard population. Poverty groups: high = below 100% of the federal poverty level, middle = 100% to below 200%, low = 200% or higher. (Conditions: Contrast: WHO Basic Methods bases DMFT on 32 teeth including third molars (IDX-2). NHANES has no non-cavitated (white-spot) caries in these estimates.)
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Data Definitions): "All dental measures of permanent teeth are based on 28 teeth, excluding third molars."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Data Definitions): "As in previous surveillance reports, caries lesions were detected at the cavitated level."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Data Definitions): "We deﬁned the prevalence of untreated dental caries, or tooth decay, as the proportion of dentate survey participants who had one or more decayed teeth."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Study Population): "All estimates were age-adjusted to the U.S. 2000 standard population to control for diﬀerences in age distribution."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Study Population): "Poverty status was classiﬁed as high if family income was below 100% of the FPL, middle if 100% or higher but below 200% of the FPL, or low if 200% or higher of the FPL."

### R03

**Stem:** On January 1, 1,000 older adults are examined and 200 have root caries experience (a decayed or filled root surface). On December 31, 80 of the other 800 have developed it; no one died or moved. What are the incidence proportion for the year and the prevalence on December 31?

A. Incidence 8%, prevalence 28%
B. Incidence 10%, prevalence 20%
C. Incidence 10%, prevalence 28%
D. Incidence 10%, prevalence 35%

**Keyed answer:** C

**Explanation:** Incidence proportion counts new cases over the population at risk at the start: 80/800 = 10%, because the 200 who already had root caries could not become new cases. Prevalence on December 31 counts every existing case, old and new, over the whole population: (200 + 80)/1,000 = 28%. The most tempting wrong answer divides the 80 new cases by all 1,000 adults (8%), which puts people already affected in the incidence denominator.

**Why each option:**
- A: 80/1,000 = 8% puts the 200 already affected in the incidence denominator; only the 800 at risk belong there.
- B: 20% is the prevalence on January 1 (200/1,000); by December 31 the 80 new cases are counted too.
- C: Correct. Incidence is 80 new cases/800 at risk = 10%; prevalence is 280 existing cases/1,000 = 28%.
- D: 280/800 = 35% uses the at-risk group as the prevalence denominator; prevalence divides by the whole population examined.

**Memory cue:** Incidence: new cases / those at risk at the start. Prevalence: all cases / everyone.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
- MEA-3 [verified]: Incidence proportion (also called risk, cumulative incidence or attack rate) is the number of new cases during a specified period divided by the size of the initially disease-free population at risk at the start of the period. Only new cases count, and the denominator is limited to people who could get the disease. Example (CDC): 30 of 99 picnic guests who ate potato salad became ill, a food-specific attack rate of 30.3%.
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Incidence proportion or risk): "Incidence proportion is the proportion of an initially disease-free population that develops disease, becomes injured, or dies during a specified (usually limited) period of time. Synonyms include attack rate, risk, probability of getting disease, and cumulative incidence."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Table 3.3): "Number of new cases of disease during specified time interval Population at start of time interval"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (More about denominators): "The denominator should be limited to the "population at risk" for developing disease, i.e., persons who have the potential to get the disease and be included in the numerator."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Examples): "Denominator = 99 persons who ate potato salad"
- MEA-6 [verified]: Prevalence is the proportion of a population that has a disease or attribute at a specified time: all cases, new and pre-existing, divided by the population at that time. Point prevalence is measured on a particular date; period prevalence counts anyone who had the condition at any time during an interval (denominator: average or mid-interval population). Incidence counts only new cases; prevalence counts all cases, so the key difference is in the numerator. (Conditions: The incidence denominator also differs: it includes only people at risk, so people who already have the disease are excluded (Monaghan).)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Prevalence): "Prevalence, sometimes referred to as prevalence rate , is the proportion of persons in a population who have a particular disease or attribute at a specified point in time or over a specified period of time."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Prevalence): "Point prevalence refers to the prevalence measured at a particular point in time."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Prevalence): "It is the proportion of persons with a particular disease or attribute at any time during the interval."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Properties and uses of prevalence): "So prevalence and incidence are similar, but prevalence includes new and pre-existing cases whereas incidence includes new cases only. The key difference is in their numerators."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Prevalence and incidence): "the denominator for incidence includes only at-risk subjects, such that subjects who already have the disease would be counted in the denominator for prevalence but not for incidence"

### R04

**Stem:** Each of the following is one of Wilson and Jungner's principles for screening (WHO, 1968) EXCEPT one. Which is the EXCEPTION?

A. An accepted treatment exists for people found to have the condition
B. The screening result alone is enough to make the diagnosis
C. Case-finding is a continuing process rather than a one-time project
D. The condition has a detectable latent or early symptomatic stage

**Keyed answer:** B

**Explanation:** Wilson and Jungner's ten principles include an accepted treatment, a latent or early symptomatic stage that can be recognized, and continuing case-finding. A screening test is not meant to be diagnostic: the same WHO report defines screening as presumptive identification, with anyone positive or suspicious referred for diagnosis. The tempting wrong pick is continuing case-finding, which can sound like an add-on but is the tenth principle.

**Why each option:**
- A: One of the ten (principle 2): there should be accepted treatment for those found to have the disease.
- B: Correct. Screening is presumptive and not intended to be diagnostic; people with positive or suspicious findings are referred for diagnosis and any needed treatment.
- C: One of the ten (principle 10): case-finding should go on continuously, not as a once-and-for-all effort.
- D: One of the ten (principle 4): screening needs a latent or early symptomatic stage that can be recognized before disease is declared.

**Memory cue:** Screening sorts; diagnosis confirms. Positives get referred.

**Tags:** cc CC41; fk FK10; cognitive level 1; difficulty 1; phase dx

**Cited facts:**
- SCR-14 [verified]: Wilson and Jungner's ten principles for screening (WHO, 1968): (1) the condition is an important health problem; (2) there is an accepted treatment for recognized disease; (3) facilities for diagnosis and treatment are available; (4) there is a recognizable latent or early symptomatic stage; (5) there is a suitable test or examination; (6) the test is acceptable to the population; (7) the natural history, including progression from latent to declared disease, is adequately understood; (8) there is an agreed policy on whom to treat as patients; (9) the cost of case-finding, including diagnosis and treatment, is economically balanced against medical care spending as a whole; (10) case-finding is a continuing process, not a once-and-for-all project. (Conditions: The 1968 WHO principles; later consolidated versions exist, so a stem quoting a different list should name its source. The order above is WHO's own numbering.)
  - Principles and Practice of Screening for Disease (Public Health Papers No. 34) (Chapter 2, Principles): "(1) The condition sought should be an important health problem. (2) There should be an accepted treatment for patients with recognized disease. (3) Facilities for diagnosis and treatment should be available. (4) There should be a recognizable latent or early symptomatic stage."
  - Principles and Practice of Screening for Disease (Public Health Papers No. 34) (Chapter 2, Principles): "(5) There should be a suitable test or examination. (6) The test should be acceptable to the population. (7) The natural history of the condition, including development from latent to declared disease, should be adequately understood. (8) There should be an agreed policy on whom to treat as patients."
  - Principles and Practice of Screening for Disease (Public Health Papers No. 34) (Chapter 2, Principles): "(9) The cost of case-finding (including diagnosis and treatment of patients diagnosed) should be economically balanced in relation to possible expenditure on medical care as a whole. (10) Case-finding should be a continuing process and not a "once and for all" project."
- SCR-13 [verified]: Screening is the presumptive identification of unrecognized disease or defect in apparently well people, using tests, examinations or procedures that can be applied rapidly. It sorts those who probably have the disease from those who probably do not; it is not diagnostic, and anyone with a positive or suspicious finding is referred for diagnosis and any needed treatment. Selective screening targets high-risk groups; multiple (multiphasic) screening combines several screening tests at one attendance. (Conditions: Definition from the 1951 Commission on Chronic Illness conference, as quoted by WHO (Wilson & Jungner, 1968).)
  - Principles and Practice of Screening for Disease (Public Health Papers No. 34) (Chapter 1, Definitions: Screening): "defined screening as "the presumptive identification of unrecognized disease or defect by the application of tests, examinations, or other procedures which can be applied rapidly."
  - Principles and Practice of Screening for Disease (Public Health Papers No. 34) (Chapter 1, Definitions: Screening): "Screening tests sort out apparently well persons who probably have a disease from those who probably do not. A screening test is not intended to be diagnostic."
  - Principles and Practice of Screening for Disease (Public Health Papers No. 34) (Chapter 1, Definitions: Screening): "Persons with positive or suspicious findings must be referred to their physicians for diagnosis and necessary"
  - Principles and Practice of Screening for Disease (Public Health Papers No. 34) (Chapter 1, Selective screening): "We use this term for the screening of selected high-risk groups in the population."
  - Principles and Practice of Screening for Disease (Public Health Papers No. 34) (Chapter 1, Multiple (or multiphasic) screening): "This procedure has evolved by combining single screening tests"

### R05

**Stem:** In a 3-year trial in adults at high caries risk, new root caries developed in 20% of the control group and 12% of the group using a high-fluoride toothpaste. What is the relative risk reduction with the toothpaste?

A. 8%
B. 40%
C. 60%
D. 67%

**Keyed answer:** B

**Explanation:** Relative risk reduction is the absolute risk reduction divided by the control risk, or 1 minus the risk ratio: (0.20 - 0.12)/0.20 = 0.40, and 1 - 0.12/0.20 = 1 - 0.60 = 0.40. The most tempting wrong answer is 8%, which is the absolute risk reduction (8 percentage points), not the relative one.

**Why each option:**
- A: 8 percentage points is the absolute risk reduction (0.20 - 0.12); the relative reduction divides it by the control risk.
- B: Correct. RRR = 1 - RR = 1 - (0.12/0.20) = 0.40, the same as 0.08/0.20.
- C: 60% is the risk ratio itself (0.12/0.20); the reduction is 1 minus that ratio.
- D: 0.08/0.12 divides by the treated group's risk; the relative risk reduction uses the control group's risk as the denominator.

**Memory cue:** RRR = (control - treated) / control = 1 - RR. ARR is just control - treated.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
- EBD-6 [verified]: Absolute risk reduction (ARR, the risk difference) = control event rate - experimental event rate; relative risk reduction (RRR) = 1 - RR (a RR of 0.75 is a 25% RRR). The same benefit can look large as an RRR and small as an ARR: a fall in risk from 4% to 3% is a 25% RRR but a 1 percentage point ARR. Number needed to treat (NNT) = 1/|ARR|, rounded up to the next whole number: the expected number of people who must receive the experimental rather than the comparator treatment over a given time for one more person to have (or avoid) the event. ARR 0.12 -> NNT 9; ARR 0.22 -> NNT 5. (Conditions: NNT is comparative (vs a specific comparator), time-bound, and depends on baseline risk: the same RRR gives a larger NNT in lower-risk patients. Cochrane prefers NNTB/NNTH over 'number needed to harm'.)
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.4.1): "Clinicians may be more inclined to prescribe an intervention that reduces the relative risk of death by 25% than one that reduces the risk of death by 1 percentage point, although both presentations of the evidence may relate to the same benefit (i.e. a reduction in risk from 4% to 3%)."
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.4.1): "For example, a risk ratio of 0.75 translates to a relative risk reduction of 25%"
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.4.1): "The risk difference is often referred to as the absolute risk reduction (ARR) or absolute risk increase (ARI)"
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.4.2): "The NNT is defined as the expected number of people who need to receive the experimental rather than the comparator intervention for one additional person to either incur or avoid an event (depending on the direction of the result) in a given time frame."
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.4.4.1): "It is convention to round the NNT up to the nearest whole number. For example, if the risk difference is –0.12 the NNT is 9; if the risk difference is –0.22 the NNT is 5."
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 10: Analysing data and undertaking meta-analyses (10.4.3): "reduces a 50% stroke rate by 10 percentage points to 40% (number needed to treat = 10), but a 20% stroke rate by 4 percentage points to 16% (number needed to treat = 25)."
- MEA-14 [verified]: The risk difference (excess risk, attributable risk in the absolute sense) is the risk in one group minus the risk in the other. In a trial it is the absolute risk reduction (ARR): risk in the control group minus risk in the treated group. The relative risk reduction (RRR) is 1 - RR (x 100%), i.e., (risk control - risk treated)/risk control; vaccine efficacy is the same calculation. Relative measures can make a small absolute benefit look large: risks of 0.05 vs 0.04 and 0.25 vs 0.20 both give a 20% RRR, but ARRs of 1 vs 5 percentage points, so studies should report absolute measures too. (Conditions: "Attributable risk" is used inconsistently (risk difference, attributable proportion among the exposed, or population attributable fraction): a stem should define it (MEA-15, MEA-16).)
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Absolute measures): "Absolute measures include the risk difference (the cumulative incidence in one group minus the cumulative incidence in the other group)"
  - Statistics review 11: Assessing risk (Risk difference): "Another useful measurement of success in a clinical trial is the difference between the proportion of adverse events in the control group and the intervention group. This difference is referred to as the absolute risk reduction (ARR)."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Relative risk): "the percent relative effect, or relative risk reduction , is equal to ((1 − relative risk) × 100)"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 6: Measures of Public Health Impact (Vaccine efficacy): "In the first formula, the numerator (risk among unvaccinated - risk among vaccinated) is sometimes called the risk difference or excess risk."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 6: Measures of Public Health Impact (Vaccine efficacy): "Alternatively, VE = 1 - RR = 1 - 0.28 = 72%"
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Relative versus absolute measures): "Importantly, a relative risk reduction of 20%, in and of itself, may just as well have been derived from a risk ratio of 0.64/0.80 ((1 − 0.64/0.80) × 100 = 20%) or, alternatively, a risk ratio of 0.04/0.05 ((1 − 0.04/0.05) × 100 = 20%)."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Relative versus absolute measures): "relative measures of association have the potential to cause readers to overestimate the efficacy of an intervention"

### R06

**Stem:** A salivary enzyme level runs higher in people with periodontitis than in people without it. A study team lowers the cutoff for calling the test positive from 40 to 25 units/mL. How do the test's sensitivity and specificity change?

A. Specificity rises and sensitivity falls
B. Sensitivity rises and specificity falls
C. Sensitivity and specificity both rise
D. Neither changes; only predictive values shift

**Keyed answer:** B

**Explanation:** Because the enzyme runs higher in periodontitis, lowering the cutoff loosens the criterion for a positive result: more people with periodontitis now test positive, and so do more people without it. Sensitivity rises and specificity falls. The tempting reversal, specificity rising, is what happens when the cutoff for this marker is raised, a stricter criterion.

**Why each option:**
- A: This is the effect of raising the cutoff for a marker that is higher in disease, a stricter criterion; lowering it does the reverse.
- B: Correct. For a marker that is higher in disease, a lower cutoff calls more people positive: fewer cases are missed (sensitivity up) at the cost of more false positives (specificity down).
- C: Moving the cutoff trades one measure against the other; shifting the threshold cannot raise both at once.
- D: Sensitivity and specificity depend on where the cutoff sits: moving it changes how many diseased and disease-free people are called positive.

**Memory cue:** Loosen the cutoff: catch more cases (sensitivity up), raise more false alarms (specificity down).

**Tags:** cc CC43; fk FK10; cognitive level 2; difficulty 2; phase dx

**Cited facts:**
- SCR-8 [verified]: For a test read on a continuous scale, moving the cutoff trades sensitivity against specificity: a looser criterion for calling a result positive (e.g., lowering the cutoff for a marker that is high in disease) raises sensitivity and lowers specificity (fewer missed cases, more false positives); a stricter criterion does the reverse. Sensitivity is favored when the disease is serious or contagious and missing it is costly; specificity is favored when the confirmatory test or treatment after a positive result is expensive or risky. (Conditions: Which direction of the cutoff raises sensitivity depends on whether disease raises or lowers the marker; a stem should say which. The optimal cutoff is a judgment (Youden's index is one method), not simply the maximum of both.)
  - Receiver operating characteristic curve: overview and practical use for clinicians (Sensitivity, specificity and the cut-off): "If the reference value is increased, the specificity increases while the sensitivity decreases."
  - Receiver operating characteristic curve: overview and practical use for clinicians (Cut-off value): "applying less stringent criteria to increase sensitivity results in a trade-off in which specificity decreases"
  - Receiver operating characteristic curve: overview and practical use for clinicians (Cut-off value): "Sensitivity is more important than specificity when a disease is highly contagious or associated with serious complications, such as COVID-19. In contrast, specificity is more important than sensitivity when a test to confirm the diagnosis is expensive or highly risky."
  - Principles and Practice of Screening for Disease (Public Health Papers No. 34) (Chapter 2, suitable test): "Sensitivity and specificity can be varied reciprocally according to the "setting" of the test."
  - Principles and Practice of Screening for Disease (Public Health Papers No. 34) (Chapter 2, Fig. 2): "would be highly sensitive, missing few cases, but yielding many false positives"

### R07

**Stem:** Two counties of similar size have recorded the same number of new oral cancer diagnoses each year for a decade, yet a one-day survey finds about twice as many residents living with oral cancer in County B as in County A. Which explanation fits these figures best?

A. County B's survey counted only the cases diagnosed during the past year
B. People with the cancer in County B survive longer without being cured
C. People with the cancer in County B are cured sooner after diagnosis
D. People with the cancer in County B die of it sooner after diagnosis

**Keyed answer:** B

**Explanation:** With the same incidence in both counties, a higher prevalence in County B points to the other thing prevalence depends on: how long a case lasts. Longer survival without cure keeps more people counted as living with the disease on any given day. The most tempting wrong answers reverse the logic: dying sooner or being cured sooner shortens duration and would lower County B's prevalence, not raise it.

**Why each option:**
- A: Counting only that year's diagnoses would measure new cases, which are equal in the two counties; prevalence counts new and existing cases alike.
- B: Correct. Prevalence reflects both incidence and duration; with equal incidence, longer survival without cure raises it.
- C: Rapid recovery also shortens duration, which lowers prevalence rather than raising it.
- D: A rapidly fatal course shortens how long each case is counted, which lowers prevalence.

**Memory cue:** Prevalence rides on incidence AND duration: same new cases, longer illness, more prevalence.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
- MEA-7 [partial]: Prevalence depends on both incidence and the duration of the disease: a high prevalence can reflect high incidence, long survival without cure, or both, and a low prevalence can reflect low incidence, rapid death or rapid recovery. That is why prevalence rather than incidence is usually measured for long-lasting chronic diseases with hard-to-date onsets (e.g., diabetes, osteoarthritis). A treatment that prolongs life without curing raises prevalence even if incidence is unchanged. (Conditions: The relationship is sourced in words only. The steady-state approximation prevalence ≈ incidence rate x average duration (for a rare disease in a stable population) is standard but not quoted by these sources: don't key a calculation on it until a source is added. The last sentence (life-prolonging, non-curative treatment) is our inference from CDC's "prolonged survival without cure".)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Properties and uses of prevalence): "Prevalence is based on both incidence and duration of illness. High prevalence of a disease within a population might reflect high incidence or prolonged survival without cure or both."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Properties and uses of prevalence): "Conversely, low prevalence might indicate low incidence, a rapidly fatal process, or rapid recovery."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Properties and uses of prevalence): "Prevalence rather than incidence is often measured for chronic diseases such as diabetes or osteoarthritis which have long duration and dates of onset that are difficult to pinpoint."
- MEA-6 [verified]: Prevalence is the proportion of a population that has a disease or attribute at a specified time: all cases, new and pre-existing, divided by the population at that time. Point prevalence is measured on a particular date; period prevalence counts anyone who had the condition at any time during an interval (denominator: average or mid-interval population). Incidence counts only new cases; prevalence counts all cases, so the key difference is in the numerator. (Conditions: The incidence denominator also differs: it includes only people at risk, so people who already have the disease are excluded (Monaghan).)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Prevalence): "Prevalence, sometimes referred to as prevalence rate , is the proportion of persons in a population who have a particular disease or attribute at a specified point in time or over a specified period of time."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Prevalence): "Point prevalence refers to the prevalence measured at a particular point in time."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Prevalence): "It is the proportion of persons with a particular disease or attribute at any time during the interval."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Properties and uses of prevalence): "So prevalence and incidence are similar, but prevalence includes new and pre-existing cases whereas incidence includes new cases only. The key difference is in their numerators."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Prevalence and incidence): "the denominator for incidence includes only at-risk subjects, such that subjects who already have the disease would be counted in the denominator for prevalence but not for incidence"

### R08

**Stem:** A randomized trial of a new gel reports that gingival bleeding resolved in 72 of 120 patients (60%) using the gel and 48 of 120 (40%) using placebo. The authors report an odds ratio of 2.25 and state that the gel makes resolution 2.25 times as likely. Which critique of that statement is best?

A. An odds ratio is required here because the investigators fixed the size of each arm
B. The odds ratio matches the risk ratio here because randomization balanced the arms
C. The odds ratio overstates the effect because resolution was common in both arms
D. An odds ratio cannot be calculated from a trial, only from a case-control study

**Keyed answer:** C

**Explanation:** Resolution occurred in 40-60% of patients, so it is a common outcome, and for a common outcome the odds ratio lies further from 1 than the risk ratio: here the risk ratio is 0.60/0.40 = 1.5, not 2.25. The most tempting wrong answer is that randomization makes the two measures agree; randomization balances the arms, but how close the odds ratio is to the risk ratio depends on how common the outcome is.

**Why each option:**
- A: Fixing the number of cases and controls is what rules out risks in a case-control study; trial arms are defined by treatment, so each arm's risk can be measured directly.
- B: Randomization balances the arms but does not bring the two measures together; they agree only when the outcome is uncommon, and here it occurred in 40-60%.
- C: Correct. With a common outcome the odds ratio exaggerates the association; the risk ratio, 0.60/0.40 = 1.5, is the figure that means 'times as likely'.
- D: An odds ratio can be computed from any 2x2 table, trials included; what a case-control study lacks is the ability to compute risks, not the other way around.

**Memory cue:** Common outcome: OR drifts further from 1 than RR. 'Times as likely' is a risk ratio.

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 3; phase prof

**Cited facts:**
- MEA-13 [verified]: The more common the outcome, the further the odds ratio is from the risk ratio, and the OR then exaggerates the size of the association (it is further from 1 than the RR). When the outcome is common, as in many clinical trials, the OR should not be interpreted as a risk ratio: in Bewick's sepsis-trial example the RR for survival was 1.34 but the OR was about 2. (Conditions: "Further from 1" summarizes the quotes (odds overestimating risk, OR double vs RR 1.34); the general direction holds for any OR not equal to 1.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Exercise 3.8): "The more common the disease, the further the odds ratio is from the risk ratio."
  - Statistics review 11: Assessing risk (Risk measurements in clinical trials): "Because this is not a rare outcome, the RR and the OR are not particularly close, and in this case the OR should not be interpreted as a risk ratio."
  - Statistics review 11: Assessing risk (Risk measurements in clinical trials): "This indicates that the chance for those who undergo early goal-directed therapy having a successful outcome is 1.34 times as high as for those who undergo the standard therapy."
  - Statistics review 11: Assessing risk (Risk measurements in clinical trials): "This indicates that the odds of survival for the recipients of early goal-directed therapy are twice those of the recipients of the standard therapy."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Odds ratio): "the odds would further appear to ‘overestimate’ the risk of prostate cancer"
- DSN-6 [verified]: Risk ratio (relative risk) = risk (incidence) in the exposed / risk in the unexposed; 1.0 means no difference, above 1.0 increased risk, below 1.0 decreased risk (a protective exposure). Odds ratio = ad/bc from a 2x2 table (a exposed cases, b exposed non-cases, c unexposed cases, d unexposed non-cases). When the outcome is uncommon the OR approximates the RR; the more common the disease, the further the OR is from the RR. (Conditions: CDC worked example: OR 5.2 vs RR 5.0 for an uncommon outcome. Items computing RR should use incidence (attack rate) in each group.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "It does so by dividing the risk (incidence proportion, attack rate) in group 1 by the risk (incidence proportion, attack rate) in group 2."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "A risk ratio of 1.0 indicates identical risk among the two groups. A risk ratio greater than 1.0 indicates an increased risk for the group in the numerator, usually the exposed group."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "indicating that perhaps exposure actually protects against disease occurrence."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "a = number of persons exposed and with disease"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "when the health outcome is uncommon, the odds ratio provides a reasonable approximation of the risk ratio."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Exercise 3.8): "The more common the disease, the further the odds ratio is from the risk ratio."
- MEA-12 [verified]: Odds are the probability an event occurs divided by the probability it does not; the odds ratio (OR) is the odds of disease in the exposed divided by the odds in the unexposed, which in a 2x2 table is the cross-product ad/bc. The OR is the measure of choice in a case-control study, where risks and risk ratios cannot be calculated because the investigator sets the number of cases and controls. When the disease is uncommon, the OR approximates the risk ratio (CDC: OR 5.2 vs RR 5.0 in a population where 180 of 10,000 had the disease). The OR is symmetric: the odds ratio of disease given exposure equals that of exposure given disease. (Conditions: Using the OR from a case-control study as an RR estimate relies on the rare-disease assumption, which Monaghan calls controversial.)
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Risk and odds): "Odds, in contrast, denotes the probability that an event occurs divided by the probability that the event does not occur."
  - Statistics review 11: Assessing risk (Odds ratio): "The odds ratio (OR) is the ratio of the odds of the disease in the group exposed to the factor, to the odds of the disease in the unexposed group."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "The odds ratio is sometimes called the cross-product ratio"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "when the health outcome is uncommon, the odds ratio provides a reasonable approximation of the risk ratio."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "The odds ratio is the measure of choice in a case-control study"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "Notice that the odds ratio of 5.2 is close to the risk ratio of 5.0."
  - Statistics review 11: Assessing risk (Odds ratio): "The OR is a symmetric ratio in that the OR for the disease given the risk factor is the same as the OR for the risk factor given the disease."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Odds ratio and case-control studies): "the ‘rare disease assumption’ posits that, when a disease outcome of interest is exceedingly uncommon, the odds ratio of exposure in case-control studies can be used to estimate the relative risk"
- DSN-4 [verified]: A case-control study enrolls people by disease status (cases with the disease, controls without) and looks back at their prior exposures; it is retrospective by design. Because the investigator sets the number of controls, risks, rates and risk ratios cannot be calculated; the odds ratio is the measure of choice. Its key design problem is choosing comparable controls, and exposure history gathered by recall is open to recall bias (cases remember exposures better). (Conditions: CDC: 'case-patients' at CDC. Recall bias is the classic weakness to key; selection of controls is the other.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 1, Section 7: Analytic Epidemiology (Case-control study): "Investigators then compare previous exposures between the two groups."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 1, Section 7: Analytic Epidemiology (Case-control study): "The key in a case-control study is to identify an appropriate control group, comparable to the case group in most respects"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "The odds ratio is the measure of choice in a case-control study"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "As a result, risks, rates, risk ratios or rate ratios cannot be calculated from the typical case-control study."
  - Observational studies: cohort and case-control studies (Figure 2 legend): "Case-control study designs are also retrospective and assess the history of the subject for the presence or absence of an exposure."
  - Observational studies: cohort and case-control studies (Case-control: exposure): "The common scenario is when a subject with disease (case) will unconsciously recall and report an exposure with better clarity due to the disease experience."

### R09

**Stem:** A retirement town has a crude oral cancer mortality rate of 9 per 100,000 a year, and a college town has 4 per 100,000. In every 10-year age band, the college town's rate is equal to or higher than the retirement town's. Which conclusion is best supported?

A. The retirement town's older population, not higher risk by age, explains the gap
B. Retirement town residents have the higher risk of oral cancer death at any given age
C. The retirement town's higher crude rate shows that its oral cancer care is worse
D. The crude rates compare the towns fairly because both are expressed per 100,000

**Keyed answer:** A

**Explanation:** Mortality rises with age, so a town with an older population can have the higher crude rate even when its age-specific rates are no higher, which is what the bands show here. Age adjustment takes a weighted average of the age-specific rates on a common age distribution, and it would not favor the retirement town. The most tempting wrong answer reads the crude rate as risk at every age, which the age-band rates directly contradict.

**Why each option:**
- A: Correct. Mortality rises with age, so the older town's crude rate is higher without higher age-specific risk; age-adjusted rates would compare the towns fairly.
- B: The age-specific rates show the opposite: at each age the college town's rate is equal or higher, so the crude gap reflects age structure, not risk by age.
- C: A crude rate mixes age structure into the comparison; the age-band rates give no sign of worse outcomes by age in the retirement town, so care is not what the data show.
- D: A common denominator unit does not remove differences in age distribution; only age adjustment (standardization) does.

**Memory cue:** Crude rates mislead when ages differ: compare age-specific or age-adjusted rates (Alaska vs Florida).

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 3; phase prof

**Cited facts:**
- MEA-9 [verified]: Crude rates can mislead when populations differ in age structure, because mortality rises with age: an older population can have a higher crude rate without higher age-specific risk. Age adjustment (standardization) takes a weighted average of the age-specific rates to remove the effect of different age distributions, so adjusted rates can be compared fairly. CDC example: Alaska's crude rate was far lower than Florida's because Alaska is younger, but its 2002 age-adjusted rate (794.1 per 100,000) was higher than Florida's (787.8).
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 3: Mortality Frequency Measures (Age-adjusted mortality rates): "However, because mortality rates obviously increase with age, a higher mortality rate among one population than among another might simply reflect the fact that the first population is older than the second."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 3: Mortality Frequency Measures (Age-adjusted mortality rates): "These techniques take a weighted average of the age-specific mortality rates, and eliminate the effect of different age distributions among the different populations."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 3: Mortality Frequency Measures (Age-adjusted mortality rates): "Alaska's 2002 age-adjusted mortality rate (794.1 per 100,000) was higher than Florida's (787.8 per 100,000)"
- MEA-8 [verified]: Mortality measures: the crude mortality rate is deaths from all causes divided by the (mid-year) population; a cause-specific mortality rate is deaths from one cause over the population; an age-specific rate is limited to one age group. The infant mortality rate is infant deaths per 1,000 live births in the same year (a ratio, not truly a rate). The case-fatality rate is the proportion of people with the disease who die of it (a measure of severity; numerator within denominator); the death-to-case ratio divides deaths from a disease in a period by new cases in that period and is not necessarily a proportion. (Conditions: Morbidity and mortality measures are often mathematically the same; only the event counted differs.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 3: Mortality Frequency Measures (Crude mortality rate): "The crude mortality rate is the mortality rate from all causes of death for a population."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 3: Mortality Frequency Measures (Cause-specific mortality rate): "The cause-specific mortality rate is the mortality rate from a specified cause for a population."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 3: Mortality Frequency Measures (Age-specific mortality rate): "An age-specific mortality rate is a mortality rate limited to a particular age group."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 3: Mortality Frequency Measures (Infant mortality rate): "Is the infant mortality rate truly a rate? No, because the denominator is not the size of the mid-year population of children < 1 year of age in 2003."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 3: Mortality Frequency Measures (Case-fatality rate): "The case-fatality rate is the proportion of persons with a particular condition (cases) who die from that condition."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 3: Mortality Frequency Measures (Death-to-case ratio): "The death-to-case ratio is a ratio but not necessarily a proportion, because some of the deaths that are counted in the numerator might have occurred among persons who developed disease in an earlier period"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 3: Mortality Frequency Measures (Mortality frequency measures): "Morbidity and mortality measures are often the same mathematically; it's just a matter of what you choose to measure, illness or death."

### R10

**Stem:** A cohort study enrolls 400 adults who take a medication that reduces salivary flow and 200 who do not, all free of root caries at baseline, and follows them for 3 years. Medication users: 80 develop root caries, 320 do not. Nonusers: 10 develop root caries, 190 do not. What is the relative risk of root caries for medication users?

A. 0.25
B. 4.0
C. 4.75
D. 8.0

**Keyed answer:** B

**Explanation:** Relative risk divides the incidence in the exposed group by the incidence in the unexposed group: 80/400 = 0.20 against 10/200 = 0.05, so RR = 0.20/0.05 = 4.0. The most tempting wrong answer is 4.75, the cross-product odds ratio (80 x 190)/(320 x 10); a cohort study gives risks directly, so the risk ratio is the measure to compute.

**Why each option:**
- A: Dividing the unexposed risk by the exposed risk (0.05/0.20) inverts the ratio; the exposed group belongs in the numerator.
- B: Correct. Risk in users 80/400 = 0.20 divided by risk in nonusers 10/200 = 0.05 gives a relative risk of 4.0.
- C: This is the odds ratio, ad/bc = (80 x 190)/(320 x 10); a cohort study measures incidence in each group, so the risk ratio uses the group totals as denominators.
- D: Dividing the case counts (80/10) ignores that the groups differ in size; relative risk compares incidence proportions, not raw counts.

**Memory cue:** RR = [a/(a+b)] / [c/(c+d)]: each group's new cases over that group's total.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
- MEA-10 [verified]: The risk ratio (relative risk, RR) is the risk (incidence proportion) in the exposed group divided by the risk in the unexposed group: [a/(a+b)]/[c/(c+d)] with exposure in rows and disease in columns. RR = 1 means identical risk (no association); RR > 1 means increased risk in the exposed; RR < 1 means decreased risk, suggesting the exposure is protective. CDC examples: tuberculosis 28/157 vs 4/137 gives RR 6.1; varicella in vaccinated 18/152 vs unvaccinated 3/7 gives RR 0.28. It is calculated from cohort studies and trials, not from case-control studies. (Conditions: A confidence interval for RR that excludes 1 suggests a significant difference (Bewick).)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "It does so by dividing the risk (incidence proportion, attack rate) in group 1 by the risk (incidence proportion, attack rate) in group 2."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "A risk ratio of 1.0 indicates identical risk among the two groups. A risk ratio greater than 1.0 indicates an increased risk for the group in the numerator, usually the exposed group. A risk ratio less than 1.0 indicates a decreased risk for the exposed group, indicating that perhaps exposure actually protects against disease occurrence."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Examples): "Thus, inmates who resided in the East wing of the dormitory were 6.1 times as likely to develop tuberculosis as those who resided in the West wing."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Examples): "The risk ratio is less than 1.0, indicating a decreased risk or protective effect for the exposed (vaccinated) children."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "As a result, risks, rates, risk ratios or rate ratios cannot be calculated from the typical case-control study."
  - Statistics review 11: Assessing risk (Relative risk): "Therefore, a confidence interval not containing 1 within its range suggests that there is a significant difference between the exposed and the unexposed groups."
- DSN-6 [verified]: Risk ratio (relative risk) = risk (incidence) in the exposed / risk in the unexposed; 1.0 means no difference, above 1.0 increased risk, below 1.0 decreased risk (a protective exposure). Odds ratio = ad/bc from a 2x2 table (a exposed cases, b exposed non-cases, c unexposed cases, d unexposed non-cases). When the outcome is uncommon the OR approximates the RR; the more common the disease, the further the OR is from the RR. (Conditions: CDC worked example: OR 5.2 vs RR 5.0 for an uncommon outcome. Items computing RR should use incidence (attack rate) in each group.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "It does so by dividing the risk (incidence proportion, attack rate) in group 1 by the risk (incidence proportion, attack rate) in group 2."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "A risk ratio of 1.0 indicates identical risk among the two groups. A risk ratio greater than 1.0 indicates an increased risk for the group in the numerator, usually the exposed group."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "indicating that perhaps exposure actually protects against disease occurrence."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "a = number of persons exposed and with disease"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "when the health outcome is uncommon, the odds ratio provides a reasonable approximation of the risk ratio."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Exercise 3.8): "The more common the disease, the further the odds ratio is from the risk ratio."
- MEA-12 [verified]: Odds are the probability an event occurs divided by the probability it does not; the odds ratio (OR) is the odds of disease in the exposed divided by the odds in the unexposed, which in a 2x2 table is the cross-product ad/bc. The OR is the measure of choice in a case-control study, where risks and risk ratios cannot be calculated because the investigator sets the number of cases and controls. When the disease is uncommon, the OR approximates the risk ratio (CDC: OR 5.2 vs RR 5.0 in a population where 180 of 10,000 had the disease). The OR is symmetric: the odds ratio of disease given exposure equals that of exposure given disease. (Conditions: Using the OR from a case-control study as an RR estimate relies on the rare-disease assumption, which Monaghan calls controversial.)
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Risk and odds): "Odds, in contrast, denotes the probability that an event occurs divided by the probability that the event does not occur."
  - Statistics review 11: Assessing risk (Odds ratio): "The odds ratio (OR) is the ratio of the odds of the disease in the group exposed to the factor, to the odds of the disease in the unexposed group."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "The odds ratio is sometimes called the cross-product ratio"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "when the health outcome is uncommon, the odds ratio provides a reasonable approximation of the risk ratio."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "The odds ratio is the measure of choice in a case-control study"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "Notice that the odds ratio of 5.2 is close to the risk ratio of 5.0."
  - Statistics review 11: Assessing risk (Odds ratio): "The OR is a symmetric ratio in that the OR for the disease given the risk factor is the same as the OR for the risk factor given the disease."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Odds ratio and case-control studies): "the ‘rare disease assumption’ posits that, when a disease outcome of interest is exceedingly uncommon, the odds ratio of exposure in case-control studies can be used to estimate the relative risk"

