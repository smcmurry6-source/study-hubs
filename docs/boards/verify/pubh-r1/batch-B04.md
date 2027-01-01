# Batch B04

### R01

**Stem:** In a cohort study, the risk ratio for periodontitis with smoking is 1.5 among adults without diabetes and 4.0 among adults with diabetes. Smoking is equally common in both diabetes groups, and diabetes does not develop as a result of smoking in this cohort. How should the investigators report diabetes's role?

A. Combine the strata into one diabetes-adjusted risk ratio
B. Report the crude risk ratio, since diabetes is unrelated to smoking
C. Report a separate smoking risk ratio for each diabetes stratum
D. Treat diabetes as a mediator between smoking and periodontitis

**Keyed answer:** C

**Explanation:** The smoking effect truly differs between strata of diabetes (1.5 versus 4.0), which is effect modification, a finding reported stratum by stratum rather than averaged away. Diabetes is not tied to smoking, so it is not a confounder, and it does not arise from smoking, so it is not a mediator. The tempting wrong answer is the crude risk ratio: it is right that diabetes does not confound, but a single number would hide the larger effect in people with diabetes.

**Why each option:**
- A: Pooling into one adjusted estimate is how a confounder is handled; here the stratum estimates truly differ, so one number would average away a real difference.
- B: Diabetes is indeed not a confounder, but one crude risk ratio would hide that the smoking effect is much larger in adults with diabetes.
- C: Correct. The smoking effect differs across levels of a third variable (1.5 versus 4.0), so it is reported for each stratum.
- D: A mediator is a step in the pathway between exposure and outcome; diabetes does not result from smoking here, so it is not on the pathway.

**Memory cue:** Effect differs by stratum = effect modification: report each stratum. Estimates move after adjustment = confounding: adjust.

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 3; phase prof

**Cited facts:**
- BIA-10 [partial]: Effect modification is not a bias: it means the exposure's effect truly differs across levels (strata) of a third variable, a finding to report by stratum rather than adjust away. Confounding, by contrast, is a distortion to remove (crude and adjusted estimates differ). A mediator (intermediate) lies on the pathway between exposure and outcome and carries part or all of the effect; adjusting for it removes real effect, which is why a confounder is taught as a variable that is not on the causal pathway. (Conditions: Partial: the sources define effect modification by strata and define a mediator as a step in the pathway, but none states in so many words that effect modification is not a bias or that a confounder must not be on the causal pathway; those links are the standard teaching inference. Key items on the definitions (effect differs by stratum; mediator lies in the pathway), not on the wording 'not a bias'.)
  - Effect modification, interaction and mediation: an overview of theoretical insights for clinical investigators (Effect modification): "The clinical motivation behind the assessment of effect modification is to identify whether the effect of a treatment (or exposure) is different in groups of patients with different characteristics."
  - Effect modification, interaction and mediation: an overview of theoretical insights for clinical investigators (Interaction): "effect modification, where the effect of an exposure on an outcome is assessed in different strata of a third variable"
  - Effect modification, interaction and mediation: an overview of theoretical insights for clinical investigators (Mediation): "To be a mediator, or an intermediate, 20 a variable may be a step in the chain of events, or pathways, between the exposure and the outcome"
  - How to control confounding effects by statistical analysis (Stratification): "If there is difference between Crude result and adjusted result (produced from strata) confounding is likely."
- BIA-8 [verified]: Confounding is distortion of an exposure-outcome association by a third variable that is associated with both the exposure and the outcome. Classic examples: coffee and heart attack confounded by smoking; income and health confounded by access to care. Confounding threatens internal validity (the cause-and-effect inference). Unlike selection or information bias, it can be adjusted for after data collection, if the confounder was measured. (Conditions: The further textbook condition that a confounder must not lie on the causal pathway (a mediator) is in BIA-10, which is partial.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: confounding): "the distortion of the association between an exposure and a health outcome by a third variable that is related to both"
  - Identifying and avoiding bias in research (Confounding): "Examples of confounders include observed associations between coffee drinking and heart attack (confounded by smoking) and the association between income and health status (confounded by access to care)."
  - How to control confounding effects by statistical analysis (Introduction): "Thus, confounding is a major threat to the validity of inferences made about cause and effect (internal validity)."
  - How to control confounding effects by statistical analysis (Statistical Analysis to eliminate confounding effects): "Unlike selection or information bias, confounding is one type of bias that can be, adjusted after data gathering, using statistical models."

### R02

**Stem:** A randomized trial compares two nonsurgical periodontal treatments. The mean difference in probing depth reduction is 0.4 mm in favor of treatment A (95% CI -0.1 to 0.9 mm). At the 0.05 level, how should this difference be read?

A. Significant, because the interval excludes 1
B. Significant, because the mean difference is above 0
C. Undecided, because no P value is reported
D. Not significant, because the interval includes 0

**Keyed answer:** D

**Explanation:** For a difference between two means, the no-effect value is 0, and this interval runs from -0.1 to 0.9 mm, so it includes 0 and the result is not statistically significant at the 0.05 level. The most tempting wrong answer uses 1 as the no-effect value: that applies to ratios such as a relative risk, not to a difference.

**Why each option:**
- A: One is the no-effect value for a ratio; for a difference between means it is 0, and this interval includes 0.
- B: A point estimate above 0 does not decide significance; the interval still reaches below 0, so no difference remains consistent with the data.
- C: Whether a confidence interval contains the no-effect value tells significance on its own, so no P value is needed to read it.
- D: Correct. The no-effect value for a difference is 0, and a 95% interval that includes it is not significant at alpha 0.05.

**Memory cue:** Null value: 0 for a difference, 1 for a ratio. Interval crosses it = not significant.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
- STA-8 [verified]: A confidence interval shows statistical significance by whether it contains the 'no effect' value: for a difference (between means or proportions) that value is 0; for a ratio (relative risk, odds ratio) it is 1. A 95% CI that includes 0 (difference) or 1 (ratio) means the result is not statistically significant at alpha 0.05; one that excludes it is significant. (Conditions: Ranganathan says 'difference between proportions (odds ratio, the relative risk)' for ratios, which is loose: the null value of 1 applies to ratios, 0 to differences, as the claim states.)
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "When comparing two groups, if the CI of the difference between the groups does not include the value of “no effect,” then this automatically implies statistical significance."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "While comparing two group means, the value of “no effect” is zero"
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "While comparing two proportions (or ratios), the value of “no effect” is one."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "These CIs also include the value “zero” which means a possibility that there is no difference between the two treatments."
- STA-7 [verified]: A confidence interval is a range of values for an estimate (a mean, rate, odds ratio...) built so that, over many repeated samples, the stated proportion (usually 95%) of such intervals would include the true value; in practice it is read as the range of values consistent with the study's data. A 95% CI for a mean = mean +/- 1.96 x SEM. A narrow CI means a precise estimate (larger samples give narrower intervals). Unlike a P value, a CI shows the size and direction of an effect as well as its significance. (Conditions: Saying 'there is a 95% probability the true value lies in this one interval' is a common shortcut (Ranganathan writes '95% sure'); CDC's statistical definition refers to repeated samples. Don't key an item that turns on that subtlety unless it names CDC.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: confidence interval): "a range of values for a measure (e.g., rate or odds ratio) constructed so that the range has a specified probability (often, but not necessarily, 95%) of including the true value of the measure"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 7: Measures of Spread (Confidence limits): "More commonly, epidemiologists interpret a 95% confidence interval as the range of values consistent with the data from their study."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 7: Measures of Spread (Calculating a 95% CI): "Lower limit of the 95% confidence interval = mean minus 1.96 x standard error."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 7: Measures of Spread (Calculating a 95% CI): "Rounding to one decimal, the 95% confidence interval is 200.1 to 211.9."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 7: Measures of Spread (Confidence limits): "A narrow confidence interval indicates high precision; a wide confidence interval indicates low precision."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "P values on the other hand, quantify the probability of the study findings being due to chance (the strength of the evidence), but provide no direct measure of the magnitude or direction of the effect"
- MEA-10 [verified]: The risk ratio (relative risk, RR) is the risk (incidence proportion) in the exposed group divided by the risk in the unexposed group: [a/(a+b)]/[c/(c+d)] with exposure in rows and disease in columns. RR = 1 means identical risk (no association); RR > 1 means increased risk in the exposed; RR < 1 means decreased risk, suggesting the exposure is protective. CDC examples: tuberculosis 28/157 vs 4/137 gives RR 6.1; varicella in vaccinated 18/152 vs unvaccinated 3/7 gives RR 0.28. It is calculated from cohort studies and trials, not from case-control studies. (Conditions: A confidence interval for RR that excludes 1 suggests a significant difference (Bewick).)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "It does so by dividing the risk (incidence proportion, attack rate) in group 1 by the risk (incidence proportion, attack rate) in group 2."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Risk ratio): "A risk ratio of 1.0 indicates identical risk among the two groups. A risk ratio greater than 1.0 indicates an increased risk for the group in the numerator, usually the exposed group. A risk ratio less than 1.0 indicates a decreased risk for the exposed group, indicating that perhaps exposure actually protects against disease occurrence."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Examples): "Thus, inmates who resided in the East wing of the dormitory were 6.1 times as likely to develop tuberculosis as those who resided in the West wing."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Examples): "The risk ratio is less than 1.0, indicating a decreased risk or protective effect for the exposed (vaccinated) children."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "As a result, risks, rates, risk ratios or rate ratios cannot be calculated from the typical case-control study."
  - Statistics review 11: Assessing risk (Relative risk): "Therefore, a confidence interval not containing 1 within its range suggests that there is a significant difference between the exposed and the unexposed groups."

### R03

**Stem:** In a region that offers oral cancer screening, screen-detected cancers are diagnosed at an average age of 60 and unscreened cancers at 63, yet both groups die of the cancer at an average age of 66. The tumors have the same grade and growth rate in both groups, and every screen-detected cancer progressed. Which best explains the screened group's longer survival from diagnosis?

A. Length bias
B. A true reduction in deaths from oral cancer
C. Overdiagnosis
D. Lead-time bias

**Keyed answer:** D

**Explanation:** Survival from diagnosis is 6 years with screening and 3 without, but death comes at the same age, so screening only moved the diagnosis earlier without changing the disease's course: lead-time bias. The tempting wrong answer is length bias, which also lengthens survival, but it needs screening to pick up slower-growing tumors, and here grade and growth rate match. Fewer cancer deaths in a randomized trial, not survival, would show real benefit.

**Why each option:**
- A: Length bias arises because screening finds slower-growing, less aggressive tumors; the tumors here have the same grade and growth rate in both groups.
- B: A real benefit would show fewer or later deaths from the cancer; both groups die at the same average age.
- C: Overdiagnosis finds cancers that would never have caused harm; every screen-detected cancer here progressed and caused death.
- D: Correct. Earlier diagnosis with the same age at death lengthens survival measured from diagnosis without changing the disease's course.

**Memory cue:** Same age at death, earlier diagnosis = longer 'survival' from lead time only. Judge screening by deaths, not survival.

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 2; phase prof

**Cited facts:**
- BIA-12 [verified]: Screening biases make survival look better without saving lives. Lead-time bias: screening finds a disease earlier than symptoms would have, but earlier diagnosis doesn't change its course, so survival measured from diagnosis lengthens while the time of death is unchanged. Length (length-time) bias: screening preferentially detects slow-growing, less aggressive disease that is present longer before symptoms. Overdiagnosis, its extreme, finds disease that would never have caused harm. Because of these, survival and stage shift can't show benefit; a randomized trial showing fewer disease-specific deaths in the screened group is the reliable test. (Conditions: NCI (cancer.gov) on cancer screening; the same logic applies to any screening (e.g. oral cancer screening). The overdiagnosis percentages on the page are not keyed here.)
  - Cancer Screening Research: What Screening Statistics Mean (Lead-Time Bias in Cancer Screening): "Lead-time bias occurs when screening finds a cancer earlier than that cancer would have been diagnosed because of symptoms but the earlier diagnosis does nothing to change the course of the disease."
  - Cancer Screening Research: What Screening Statistics Mean (Length Bias and Overdiagnosis): "Length bias refers to the fact that screening is more likely to pick up slower-growing, less aggressive cancers, which can exist in the body longer than fast-growing cancers before symptoms develop."
  - Cancer Screening Research: What Screening Statistics Mean (Length Bias and Overdiagnosis): "The extreme example of length bias is overdiagnosis , in which a slow-growing cancer found by screening never would have caused harm or required treatment during a patient's lifetime."
  - Cancer Screening Research: What Screening Statistics Mean (How to Measure Lives Saved): "the only reliable way to know if a cancer screening test reduces deaths from cancer is through a randomized trial that shows a reduction in cancer deaths in people assigned to screening compared with people assigned to a control (usual care) group"

### R04

**Stem:** In a survey, adults who drink four or more cups of coffee a day have more periodontal attachment loss than adults who drink none. The investigators also recorded four other variables: brushing frequency (linked to attachment loss but similar in both coffee groups), cigarette smoking (far more common among heavy coffee drinkers and linked to attachment loss), dairy intake (higher among coffee drinkers but unrelated to attachment loss) and exam season (linked to neither). Which variable most likely confounds the coffee association?

A. Exam season
B. Brushing frequency
C. Dairy intake
D. Cigarette smoking

**Keyed answer:** D

**Explanation:** A confounder is a third variable related to both the exposure and the outcome, and only smoking is tied to coffee drinking and to attachment loss, as smoking confounds the classic coffee and heart attack association. The tempting wrong answer is brushing frequency, which does affect attachment loss, but it does not differ between coffee groups, so it cannot distort the coffee comparison. Smoking can be controlled in analysis because it was measured.

**Why each option:**
- A: Exam season is linked to neither coffee intake nor attachment loss, so it cannot confound the association.
- B: Brushing frequency is linked to the outcome but is similar in both coffee groups, so it is not related to the exposure and cannot distort the comparison.
- C: Dairy intake travels with coffee drinking but is unrelated to attachment loss, so it cannot account for the coffee association.
- D: Correct. Smoking is more common among heavy coffee drinkers and is linked to attachment loss, so it is related to both exposure and outcome.

**Memory cue:** Confounder = tied to BOTH exposure and outcome. Only one link isn't enough.

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 2; phase prof

**Cited facts:**
- BIA-8 [verified]: Confounding is distortion of an exposure-outcome association by a third variable that is associated with both the exposure and the outcome. Classic examples: coffee and heart attack confounded by smoking; income and health confounded by access to care. Confounding threatens internal validity (the cause-and-effect inference). Unlike selection or information bias, it can be adjusted for after data collection, if the confounder was measured. (Conditions: The further textbook condition that a confounder must not lie on the causal pathway (a mediator) is in BIA-10, which is partial.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: confounding): "the distortion of the association between an exposure and a health outcome by a third variable that is related to both"
  - Identifying and avoiding bias in research (Confounding): "Examples of confounders include observed associations between coffee drinking and heart attack (confounded by smoking) and the association between income and health status (confounded by access to care)."
  - How to control confounding effects by statistical analysis (Introduction): "Thus, confounding is a major threat to the validity of inferences made about cause and effect (internal validity)."
  - How to control confounding effects by statistical analysis (Statistical Analysis to eliminate confounding effects): "Unlike selection or information bias, confounding is one type of bias that can be, adjusted after data gathering, using statistical models."
- BIA-9 [verified]: Confounding is controlled at the design stage by randomization, restriction (enrolling only one level of the confounder, e.g. one age group or sex) and matching (common in case-control studies), and at the analysis stage by stratification (e.g. Mantel-Haenszel adjusted estimates) or multivariable regression. Only randomization, in a large enough study, balances unknown or unmeasured confounders; statistical analysis can't control confounders that were never identified. A clear difference between the crude and the adjusted estimate suggests confounding. (Conditions: Stratification works poorly with many confounders or a small sample; then multivariable models are used.)
  - How to control confounding effects by statistical analysis (Introduction): "There are various ways to modify a study design to actively exclude or control confounding variables ( 3 ) including Randomization, Restriction and Matching."
  - How to control confounding effects by statistical analysis (Introduction): "This reduces potential for confounding by generating groups that are fairly comparable with respect to known and unknown confounding variables."
  - How to control confounding effects by statistical analysis (Introduction): "Restriction eliminates variation in the confounder"
  - How to control confounding effects by statistical analysis (Statistical analysis): "There are mostly two options to dealing with confounders in analysis stage; Stratification and Multivariate methods."
  - How to control confounding effects by statistical analysis (Stratification): "If there is difference between Crude result and adjusted result (produced from strata) confounding is likely."
  - Identifying and avoiding bias in research (Table: Confounding): "Unknown confounders can only be controlled with randomization."
  - Identifying and avoiding bias in research (Confounding): "The role of unidentified confounders cannot be controlled using statistical analysis."

### R05

**Stem:** Each of the following variables is paired with its correct measurement scale EXCEPT one. Which is the EXCEPTION?

A. Cancer stage I to IV: ordinal scale
B. Height in centimeters: ratio scale
C. Gender: ordinal scale
D. Country of birth: nominal scale

**Keyed answer:** C

**Explanation:** Gender is a set of categories with no inherent order, so it is nominal, not ordinal. Ordinal is kept for ordered categories without equal distances between them, such as cancer stage I to IV, which makes that pairing the most tempting one to flag, but it is correct. Country of birth is nominal and height, with a true zero, is ratio.

**Why each option:**
- A: Cancer stage I to IV is ordered but has no numerical distance between stages, which is exactly an ordinal scale.
- B: Height has equally spaced units and a true zero point, so it is a ratio scale.
- C: Correct. Gender has no inherent order among its categories, so it is nominal; ordinal needs ordered categories.
- D: Country of birth is a set of unordered qualitative categories, which is the definition of a nominal scale.

**Memory cue:** No order = nominal; order without equal gaps = ordinal; equal gaps, no true zero = interval; true zero = ratio.

**Tags:** cc CC41; fk FK10; cognitive level 1; difficulty 1; phase prof

**Cited facts:**
- STA-1 [verified]: Measurement scales: nominal = unordered categories (e.g. race, country of birth, gender); ordinal = ordered categories without equal numerical distance between them (e.g. cancer stage I-IV, a severity rating); interval = equally spaced quantitative values without a true zero (e.g. date of birth; temperature in Celsius is the usual textbook example); ratio = equal intervals with a true zero (e.g. height, duration of illness). Nominal and ordinal are qualitative (categorical); interval and ratio are quantitative. Quantitative variables are discrete (counts, e.g. number of lesions) or continuous (any value in between, e.g. height, weight). (Conditions: The Celsius example is ours, not the sources'. A dental example would be: number of decayed teeth = discrete ratio count; a plaque or gingival index score = ordinal (our examples).)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: scale, nominal): "a measurement scale consisting of qualitative categories whose values have no inherent statistical order or rank"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: scale, ordinal): "a measurement scale consisting of qualitative categories whose values have a distinct order but no numerical distance between their possible values (e.g., stage of cancer, I, II, III, or IV)"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: scale, interval): "a measurement scale consisting of quantitative categories whose values are measured on a scale of equally spaced units, but without a true zero point (e.g., date of birth)"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: scale, ratio): "a measurement scale consisting of quantitative categories whose values are intervals with a true zero point (e.g., height in centimeters or duration of illness)"
  - Types of variables, descriptive statistics, and sample size (Types of variables): "Quantitative variables can be either discrete or continuous Discrete variables are variables in which no values may be assumed between the two given values"
  - Types of variables, descriptive statistics, and sample size (Types of variables): "Under the umbrella of qualitative variables, you can have nominal/categorical variables and ordinal variables"

### R06

**Stem:** A study traces 3,000 dental laboratory technicians exposed to silica dust through a national death registry and compares their mortality with that of the general population of the same age and sex. No technician is lost to follow-up, and the technicians' overall death rate is lower than the population's. Which bias most likely makes silica exposure look safer than it is?

A. Healthy worker effect
B. Recall bias
C. Interviewer bias
D. Unequal loss to follow-up

**Keyed answer:** A

**Explanation:** An employed cohort is being compared with the general population, which includes people too ill or disabled to work, so the workers start with lower death rates and the exposure's risk is understated. That is the healthy worker effect, usually classed as selection bias. The tempting wrong answer is unequal loss to follow-up, but the registry traces every technician, so no group lost participants.

**Why each option:**
- A: Correct. People with severe, disabling disease tend to leave or never join the workforce, so a working cohort has lower mortality than the general population.
- B: Recall bias needs participants to remember past exposures; deaths here come from a registry, not from anyone's memory.
- C: Interviewer bias needs an interviewer or examiner who knows exposure or disease status; registry death records involve no interviews.
- D: Unequal losses bias a comparison only when the groups lose participants unevenly; the stem says no technician was lost.

**Memory cue:** Workers vs the general public: the sick aren't at work, so the job looks safe (healthy worker effect, selection bias).

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
- BIA-3 [verified]: The healthy worker effect: employed people usually have lower overall death rates than the general population because the severely ill and disabled tend to be excluded from (or leave) the workforce, so comparing an occupational cohort with the general population understates the risk of an exposure. It is usually classed as a form of selection bias, though some authors treat it as confounding. (Conditions: Shah notes the classification is debated (selection bias vs confounding vs both); key it as selection bias unless the item allows both.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: healthy worker effect): "the observation that employed persons generally have lower mortality rates than the general population, because persons with severe, disabling disease (who have higher mortality rates) tend to be excluded from the workforce"
  - Healthy worker effect phenomenon (Definitions): "Some scientists consider HWE a source of selection bias; others consider it confounding."
- BIA-2 [verified]: Selection bias is a systematic difference in who is enrolled in (or stays in) a study that leads to a wrong estimate, so the sample does not represent the target population. Examples: volunteer bias (volunteers tend to be healthier or more motivated, e.g. recruiting only blood donors), admission bias (cross-sectional or case-control studies done only in hospitals), and channeling of sicker patients into one treatment arm. Random sampling, so each subject has an equal chance of inclusion, protects a sample's representativeness; prospective randomized trials where the outcome is unknown at enrollment are less prone to it. (Conditions: Admission bias here is Simundic's term (often called Berkson bias elsewhere; don't key that name on this record). Simundic files misclassification under sampling bias; CDC and Pannucci treat misclassification as information bias (BIA-5): key misclassification as information bias.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: bias, selection): "systematic difference in the enrollment of participants in a study that leads to an incorrect result (e.g., risk ratio or odds ratio) or inference"
  - Bias in research (Bias in data collection): "To ensure that a sample is representative of a population, sampling should be random, i.e. every subject needs to have equal probability to be included in the study."
  - Bias in research (Bias in data collection): "By recruiting only healthy blood donors we might conclude that hsCRP is much lower that it really is."
  - Bias in research (Bias in data collection): "Generally speaking, whenever cross-sectional or case control studies are done exclusively in hospital settings, there is a good chance that such study will be biased."
  - Identifying and avoiding bias in research (Selection bias): "Prospective studies (particularly randomized, controlled trials) where the outcome is unknown at time of enrollment are less prone to selection bias."
  - Identifying and avoiding bias in research (Channeling bias): "Channeling bias occurs when patient prognostic factors or degree of illness dictates the study cohort into which patients are placed."
- BIA-4 [verified]: Loss to follow-up biases a cohort study or trial when the groups lose participants unequally (Pannucci calls this transfer bias); the remaining participants may no longer be comparable. It is prevented by planning in advance for lost participants and making follow-up easy. (Conditions: Pannucci lists loss to follow-up among information-bias subtypes; many texts treat differential loss to follow-up as selection bias. An item should describe the mechanism (unequal losses) rather than force one category.)
  - Identifying and avoiding bias in research (Transfer bias): "Transfer bias can occur when study cohorts have unequal losses to follow-up."
  - Identifying and avoiding bias in research (Table: Transfer bias): "Carefully design plan for lost-to-followup patients prior to the study."
- BIA-6 [verified]: Recall bias: participants' outcomes (for example having the disease) color how they remember past exposures, so cases and controls report exposures differently. It is most likely when exposure and disease are both already known when the data are collected, as in case-control studies that rely on interviews or questionnaires; using objective records (charts, registries) instead of memory reduces it. (Conditions: 'Case-control' is our application of Pannucci's condition (exposure and disease both known at study time).)
  - Identifying and avoiding bias in research (Recall bias): "Recall bias refers to the phenomenon in which the outcomes of treatment (good or bad) may color subjects' recollections of events prior to or during the treatment process."
  - Identifying and avoiding bias in research (Recall bias): "Recall bias is most likely when exposure and disease status are both known at time of study"
  - Identifying and avoiding bias in research (Table: Recall bias): "Use objective data sources whenever possible."
- BIA-7 [verified]: Interviewer (observer) bias is a systematic difference in how information is asked for, recorded or interpreted, most likely when the interviewer or examiner knows the subject's disease or exposure status. It is reduced by blinding the interviewer or examiner, standardizing how they interact with subjects, or having different examiners assess outcome and exposure.
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias refers to a systematic difference between how information is solicited, recorded, or interpreted"
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias is more likely when disease status is known to interviewer."
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias can be minimized or eliminated if the interviewer is blinded to the outcome of interest"
  - Identifying and avoiding bias in research (Study design): "having different examiners measure the outcome than those who evaluated the exposure, can also decrease bias"

### R07

**Stem:** Each of the following is one of Bradford Hill's nine viewpoints for judging whether an observed association is causal EXCEPT one. Which is the EXCEPTION?

A. Blinding
B. Consistency
C. Biological gradient
D. Plausibility

**Keyed answer:** A

**Explanation:** Bradford Hill's nine viewpoints are strength, consistency, specificity, temporality, biological gradient, plausibility, coherence, experiment and analogy. Blinding is a step in running a study to limit bias, not one of his viewpoints for judging causation. The option most often doubted is biological gradient, but a dose-response relationship is one of the nine and supports a causal reading.

**Why each option:**
- A: Correct. Blinding is a design step that limits bias; it is not on Bradford Hill's list of nine viewpoints.
- B: Consistency is one of Bradford Hill's nine viewpoints.
- C: Biological gradient (dose-response) is one of Bradford Hill's nine viewpoints; its presence supports a causal association.
- D: Plausibility is one of Bradford Hill's nine viewpoints.

**Memory cue:** Hill's nine: strength, consistency, specificity, temporality, gradient, plausibility, coherence, experiment, analogy.

**Tags:** cc CC41; fk FK10; cognitive level 1; difficulty 1; phase prof

**Cited facts:**
- BIA-19 [verified]: Bradford Hill (1965) proposed nine viewpoints for judging whether an association is causal: strength of association, consistency, specificity, temporality, biological gradient (dose-response), plausibility, coherence, experiment, and analogy. Temporality (the cause precedes the effect) is the only one widely agreed to be essential. Specificity is now considered weak, and a dose-response, while supportive, need not be linear or monotonic. (Conditions: Cited through Fedak 2015's review; Hill's own paper (PMC1898525) is a scanned PDF the checker can't read. Hill presented them as viewpoints, not a checklist; don't key that any one besides temporality is required. Fedak's remark that significance is now the benchmark for strength is the authors' view: don't key it.)
  - Applying the Bradford Hill criteria in the 21st century: how data integration has changed causal inference in molecular epidemiology (Abstract): "In 1965, Sir Austin Bradford Hill published nine “viewpoints” to help determine if observed epidemiologic associations are causal."
  - Applying the Bradford Hill criteria in the 21st century: how data integration has changed causal inference in molecular epidemiology (Introduction): "(strength of association, consistency, specificity, temporality, biological gradient, plausibility, coherence, experiment, and analogy)"
  - Applying the Bradford Hill criteria in the 21st century: how data integration has changed causal inference in molecular epidemiology (Criteria 4: temporality): "Temporality is perhaps the only criterion which epidemiologists universally agree is essential to causal inference."
  - Applying the Bradford Hill criteria in the 21st century: how data integration has changed causal inference in molecular epidemiology (Criteria 3: specificity): "The original criterion of specificity is widely considered weak or irrelevant from an epidemiologic standpoint."
  - Applying the Bradford Hill criteria in the 21st century: how data integration has changed causal inference in molecular epidemiology (Criteria 5: biological gradient): "According to the traditional interpretation of biological gradient , the presence of a dose–response relationship supports the causal association between an exposure and an effect"
- BIA-20 [verified]: An association (correlation) is a statistical relation between variables and does not by itself show causation: it may come from chance, bias, confounding or reverse timing. Drawing causal conclusions from a study not designed as an experiment is an interpretation bias; causal judgment draws on study design and criteria such as Bradford Hill's. (Conditions: 'Chance, bias, confounding or reverse timing' is our standard summary list, supported in part by BIA-1/BIA-8 and BIA-19 (temporality).)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: association): "association the statistical relation between two or more events, characteristics, or other variables"
  - User's guide to correlation coefficients (Introduction): "The most important fact is that correlation does not imply causation."
  - Bias in research (Bias in data interpretation): "drawing conclusions about the causality, even if the study was not designed as an experiment"

### R08

**Stem:** In a 3-month study of a new powered toothbrush, the control group keeps its usual manual toothbrush but is told its plaque will be scored at every monthly visit. Examiners are blinded to group and use a standardized index. The control group's plaque scores fall clearly from baseline. Which explains the control group's improvement?

A. Healthy worker effect
B. Examiner bias
C. Hawthorne effect
D. Recall bias

**Keyed answer:** C

**Explanation:** The control group changed nothing but knew its plaque was being watched and scored, and people who know they are being studied can change the very behavior being measured, here their brushing. That is the Hawthorne effect, a research-participation effect whose size is uncertain. The tempting wrong answer is examiner bias, but blinded examiners using a standardized index have no knowledge of group to sway their scores.

**Why each option:**
- A: The healthy worker effect concerns an employed cohort compared with the general population, not a change within a trial group.
- B: Examiner bias needs an examiner who knows a subject's group; these examiners are blinded and use a standardized index.
- C: Correct. Awareness of being studied and observed can change behavior, so the control group may brush better simply because its plaque is being scored.
- D: Recall bias needs participants to report remembered exposures; plaque here is measured by examiners at each visit.

**Memory cue:** Knowing you're watched changes what you do: Hawthorne effect (even the control group improves).

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 1; phase prof

**Cited facts:**
- BIA-11 [verified]: The Hawthorne effect: people change their behavior because they know they are being studied or observed (a research-participation effect), which can make an intervention or a measured behavior look better than it would be otherwise. A 2014 systematic review found such effects exist, but their size and conditions are uncertain. (Conditions: Examples of a dental plaque outcome appear among the reviewed studies; the size of the effect should not be keyed.)
  - Systematic review of the Hawthorne effect: new concepts are needed to study research participation effects (Introduction): "The Hawthorne effect concerns research participation, the consequent awareness of being studied, and possible impact on behavior"
  - Systematic review of the Hawthorne effect: new concepts are needed to study research participation effects (Abstract, Conclusion): "Consequences of research participation for behaviors being investigated do exist, although little can be securely known about the conditions under which they operate, their mechanisms of effects, or their magnitudes."
- BIA-6 [verified]: Recall bias: participants' outcomes (for example having the disease) color how they remember past exposures, so cases and controls report exposures differently. It is most likely when exposure and disease are both already known when the data are collected, as in case-control studies that rely on interviews or questionnaires; using objective records (charts, registries) instead of memory reduces it. (Conditions: 'Case-control' is our application of Pannucci's condition (exposure and disease both known at study time).)
  - Identifying and avoiding bias in research (Recall bias): "Recall bias refers to the phenomenon in which the outcomes of treatment (good or bad) may color subjects' recollections of events prior to or during the treatment process."
  - Identifying and avoiding bias in research (Recall bias): "Recall bias is most likely when exposure and disease status are both known at time of study"
  - Identifying and avoiding bias in research (Table: Recall bias): "Use objective data sources whenever possible."
- BIA-7 [verified]: Interviewer (observer) bias is a systematic difference in how information is asked for, recorded or interpreted, most likely when the interviewer or examiner knows the subject's disease or exposure status. It is reduced by blinding the interviewer or examiner, standardizing how they interact with subjects, or having different examiners assess outcome and exposure.
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias refers to a systematic difference between how information is solicited, recorded, or interpreted"
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias is more likely when disease status is known to interviewer."
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias can be minimized or eliminated if the interviewer is blinded to the outcome of interest"
  - Identifying and avoiding bias in research (Study design): "having different examiners measure the outcome than those who evaluated the exposure, can also decrease bias"
- BIA-3 [verified]: The healthy worker effect: employed people usually have lower overall death rates than the general population because the severely ill and disabled tend to be excluded from (or leave) the workforce, so comparing an occupational cohort with the general population understates the risk of an exposure. It is usually classed as a form of selection bias, though some authors treat it as confounding. (Conditions: Shah notes the classification is debated (selection bias vs confounding vs both); key it as selection bias unless the item allows both.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: healthy worker effect): "the observation that employed persons generally have lower mortality rates than the general population, because persons with severe, disabling disease (who have higher mortality rates) tend to be excluded from the workforce"
  - Healthy worker effect phenomenon (Definitions): "Some scientists consider HWE a source of selection bias; others consider it confounding."

### R09

**Stem:** In a survey of 250 adults, the number of dental visits in the past year has a mean of 3.6 and a median of 1. Which best describes the distribution, and which measure best represents a typical respondent?

A. Skewed to the right; the median
B. Skewed to the left; the median
C. Symmetrical; the arithmetic mean
D. Skewed to the right; the mean

**Keyed answer:** A

**Explanation:** The mean (3.6) is well above the median (1), so a few respondents with many visits pull the mean toward a long right tail: the data are skewed to the right. For skewed data the median represents a typical value better than the mean. The tempting wrong answer keeps the right skew but picks the mean, which is the measure the extreme values distort.

**Why each option:**
- A: Correct. A mean above the median means a right skew, and for skewed data the median is the more representative measure.
- B: A left skew would put the mean below the median; here the mean is above it.
- C: In a symmetrical distribution the mean and median are equal; a mean of 3.6 against a median of 1 rules that out.
- D: The skew is to the right, but the mean is pulled toward the extreme values, so the median represents skewed data better.

**Memory cue:** The mean chases the tail: mean > median = right skew, and report the median.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 1; phase prof

**Cited facts:**
- STA-2 [verified]: Measures of central location: the mean is the sum of the values divided by their number; the median is the middle value of ranked data (the 50th percentile); the mode is the most frequent value. Because the mean uses every observation, it is pulled by extreme values (outliers), while the median is not. Choice: normally distributed data, the arithmetic mean (with the standard deviation); skewed data, the median (with the range or interquartile range); log-scale data such as titers, the geometric mean. The mode is the least useful, mainly descriptive ('most common'). (Conditions: CDC notes epidemiologists routinely report the median for incubation periods, duration of illness and age.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: mean, arithmetic): "calculated by adding all the values in a group of measurements and dividing by the number of values in the group"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: mode): "the most frequently occurring value in a set of observations"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 6: Measures of Central Location (Median): "The median is also the 50th percentile of the distribution."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 6: Measures of Central Location (Arithmetic mean): "Because the arithmetic mean uses all of the observations in the distribution, it is affected by any extreme value."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 8: Choosing the Right Measure of Central Location and Spread (Choosing): "The advantage of the median is that it is not affected by a few extremely high or low observations."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 8: Choosing the Right Measure of Central Location and Spread (Table 2.11): "Normal Arithmetic mean Standard deviation Asymmetrical or skewed Median Range or interquartile range Exponential or logarithmic Geometric mean"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 8: Choosing the Right Measure of Central Location and Spread (Choosing): "The mode is the least useful measure of central location."
- STA-3 [verified]: Skewness: in a symmetrical (normal) distribution the mean, median and mode are equal; in a skewed distribution they differ, and the mean is pulled farther toward the long tail than the median. Mean greater than median = skewed to the right (positive skew, long right tail); mean less than median = skewed to the left. For skewed data the median represents the data better than the mean. (Conditions: For a right-skewed distribution the usual order is mode < median < mean; the sources state the mean-median relation, not the mode's position, so key items on mean vs median.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 8: Choosing the Right Measure of Central Location and Spread (Choosing): "because the normal distribution (or bell-shaped curve) is perfectly symmetrical, the mean, median, and mode all have the same value"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 8: Choosing the Right Measure of Central Location and Spread (Choosing): "the mean is pulled away from the median in the direction of the extreme values"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 8: Choosing the Right Measure of Central Location and Spread (Choosing): "If the mean is higher than the median, the distribution of data is skewed to the right."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 8: Choosing the Right Measure of Central Location and Spread (Choosing): "Therefore, when a set of data is skewed, the median is more representative of the data than is the mean."
  - Types of variables, descriptive statistics, and sample size (Summary statistics): "a right skewed distribution is seen (direction of skew is based on the tail); data values' distribution is longer on the right-hand (positive) side than on the left-hand side"

### R10

**Stem:** Investigators planning a trial of two nonsurgical periodontal therapies worry less about smoking and age, which they can measure, than about prognostic factors no one has yet identified. Which design step best balances such unidentified factors between the two groups?

A. Matching participants on age, sex and smoking status
B. Restricting enrollment to nonsmokers aged 40 to 60
C. Random allocation using a concealed sequence
D. Adjusting for measured covariates in a regression model

**Keyed answer:** C

**Explanation:** The concern is confounders nobody has identified, and only randomization, in a large enough trial with an unpredictable, concealed sequence, balances unknown as well as known prognostic factors between groups. The tempting wrong answer is regression adjustment, but statistical analysis can control only confounders that were identified and measured. Restriction and matching likewise handle only the variables chosen for them.

**Why each option:**
- A: Matching balances only the variables matched on; unidentified prognostic factors stay free to differ between groups.
- B: Restriction removes variation in the confounders it names (smoking, age), but it does nothing for factors nobody has identified.
- C: Correct. Properly done random allocation, with the sequence concealed from those enrolling, balances both known and unknown prognostic factors.
- D: Regression adjusts only for variables that were measured; no analysis can control for confounders nobody identified.

**Memory cue:** Unknown confounders: only randomization. Known ones: restrict, match, stratify, adjust.

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 2; phase prof

**Cited facts:**
- BIA-9 [verified]: Confounding is controlled at the design stage by randomization, restriction (enrolling only one level of the confounder, e.g. one age group or sex) and matching (common in case-control studies), and at the analysis stage by stratification (e.g. Mantel-Haenszel adjusted estimates) or multivariable regression. Only randomization, in a large enough study, balances unknown or unmeasured confounders; statistical analysis can't control confounders that were never identified. A clear difference between the crude and the adjusted estimate suggests confounding. (Conditions: Stratification works poorly with many confounders or a small sample; then multivariable models are used.)
  - How to control confounding effects by statistical analysis (Introduction): "There are various ways to modify a study design to actively exclude or control confounding variables ( 3 ) including Randomization, Restriction and Matching."
  - How to control confounding effects by statistical analysis (Introduction): "This reduces potential for confounding by generating groups that are fairly comparable with respect to known and unknown confounding variables."
  - How to control confounding effects by statistical analysis (Introduction): "Restriction eliminates variation in the confounder"
  - How to control confounding effects by statistical analysis (Statistical analysis): "There are mostly two options to dealing with confounders in analysis stage; Stratification and Multivariate methods."
  - How to control confounding effects by statistical analysis (Stratification): "If there is difference between Crude result and adjusted result (produced from strata) confounding is likely."
  - Identifying and avoiding bias in research (Table: Confounding): "Unknown confounders can only be controlled with randomization."
  - Identifying and avoiding bias in research (Confounding): "The role of unidentified confounders cannot be controlled using statistical analysis."
- DSN-10 [verified]: Randomization (random allocation) is the crucial component of a high-quality RCT. Properly done, it eliminates selection bias and balances both known and unknown prognostic factors between groups, lets probability theory express how likely a difference is due to chance, and can make blinding (e.g. with a placebo) possible. Its main benefit is reducing selection bias at entry. It needs an unpredictable sequence plus concealment of that sequence from those enrolling. (Conditions: Only randomization balances unknown confounders; matching or restriction handle only known ones (our inference; don't key 'matching' from this record).)
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Box 1): "First, when properly implemented, it eliminates selection bias, balancing both known and unknown prognostic factors, in the assignment of treatments."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Box 1): "Second, random assignment permits the use of probability theory to express the likelihood that any difference in outcome between intervention groups merely reflects chance."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Box 1): "Of these three advantages, reducing selection bias at trial entry is usually the most important."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Introduction): "Successful randomisation hinges on two steps: generation of an unpredictable allocation sequence and concealment of this sequence from the investigators enrolling participants"

