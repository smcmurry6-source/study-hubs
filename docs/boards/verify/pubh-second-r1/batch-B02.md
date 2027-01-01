# Batch B02

### R01

**Stem:** In a cohort study of coffee drinking and periodontitis, the crude risk ratio is 2.0. When stratified by smoking status, the risk ratio for coffee drinking is 1.1 among nonsmokers and 1.1 among smokers. Smoking is linked to both coffee use and periodontitis, and does not result from coffee use. What best explains these findings?

A. Confounding, because the estimate shifts while strata stay alike
B. Effect modification, because smoking changes coffee's apparent effect size
C. Mediation, because smoking sits directly along coffee's causal pathway
D. Recall bias, because cases overreport their prior coffee intake

**Keyed answer:** A

**Explanation:** Both smoking strata yield the same risk ratio (1.1), far below the crude estimate of 2.0; when crude and stratum-adjusted estimates differ markedly while strata agree, confounding is likely. Smoking is associated with both coffee use and periodontitis and distorts the apparent link. The tempting wrong answer is effect modification, which would require coffee's risk ratio to differ between nonsmokers and smokers rather than stay equal at 1.1 in both groups.

**Why each option:**
- A: Correct. The crude risk ratio (2.0) shifts markedly after stratifying by smoking, yet both strata show an identical 1.1 estimate, indicating confounding.
- B: Effect modification requires the exposure's impact to vary between smoking subgroups; here both strata share an identical risk ratio (1.1).
- C: A mediator is a step in the chain between exposure and outcome; smoking does not develop as a result of drinking coffee here.
- D: Recall bias happens when disease status colors memory of past exposures; in a cohort study, exposure is grouped before periodontitis develops.

**Memory cue:** Strata equal each other but differ from crude = confounding. Strata differ from each other = effect modification.

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 3; phase -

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
- BIA-9 [verified]: Confounding is controlled at the design stage by randomization, restriction (enrolling only one level of the confounder, e.g. one age group or sex) and matching (common in case-control studies), and at the analysis stage by stratification (e.g. Mantel-Haenszel adjusted estimates) or multivariable regression. Only randomization, in a large enough study, balances unknown or unmeasured confounders; statistical analysis can't control confounders that were never identified. A clear difference between the crude and the adjusted estimate suggests confounding. (Conditions: Stratification works poorly with many confounders or a small sample; then multivariable models are used.)
  - How to control confounding effects by statistical analysis (Introduction): "There are various ways to modify a study design to actively exclude or control confounding variables ( 3 ) including Randomization, Restriction and Matching."
  - How to control confounding effects by statistical analysis (Introduction): "This reduces potential for confounding by generating groups that are fairly comparable with respect to known and unknown confounding variables."
  - How to control confounding effects by statistical analysis (Introduction): "Restriction eliminates variation in the confounder"
  - How to control confounding effects by statistical analysis (Statistical analysis): "There are mostly two options to dealing with confounders in analysis stage; Stratification and Multivariate methods."
  - How to control confounding effects by statistical analysis (Stratification): "If there is difference between Crude result and adjusted result (produced from strata) confounding is likely."
  - Identifying and avoiding bias in research (Table: Confounding): "Unknown confounders can only be controlled with randomization."
  - Identifying and avoiding bias in research (Confounding): "The role of unidentified confounders cannot be controlled using statistical analysis."
- BIA-6 [verified]: Recall bias: participants' outcomes (for example having the disease) color how they remember past exposures, so cases and controls report exposures differently. It is most likely when exposure and disease are both already known when the data are collected, as in case-control studies that rely on interviews or questionnaires; using objective records (charts, registries) instead of memory reduces it. (Conditions: 'Case-control' is our application of Pannucci's condition (exposure and disease both known at study time).)
  - Identifying and avoiding bias in research (Recall bias): "Recall bias refers to the phenomenon in which the outcomes of treatment (good or bad) may color subjects' recollections of events prior to or during the treatment process."
  - Identifying and avoiding bias in research (Recall bias): "Recall bias is most likely when exposure and disease status are both known at time of study"
  - Identifying and avoiding bias in research (Table: Recall bias): "Use objective data sources whenever possible."

### R02

**Stem:** A pilot trial of 24 patients compares crown debonding rates for a new resin cement versus a standard cement and finds a difference of 8 percentage points (95% CI -5 to 21; P = 0.24; alpha = 0.05). The authors conclude that both cements perform identically. Which critique is best?

A. Authors committed a type I error by failing to reject H0
B. Contrasting P = 0.24 with larger trials' P values proves equivalence
C. The small sample risks a type II error, missing real differences
D. The trial shows a 76% chance that the new cement works

**Keyed answer:** C

**Explanation:** A nonsignificant P value (0.24 > 0.05) and a wide 95% CI crossing 0 (-5 to 21 percentage points) do not show that two cements perform identically; they show the observed data could arise by chance and remain compatible with a meaningful difference. With only 24 patients, low statistical power creates a serious risk of type II error—failing to reject a false null. The tempting wrong answer labels this a type I error, which instead occurs when a true null is rejected.

**Why each option:**
- A: A type I error (alpha, false positive) means rejecting a null hypothesis that is actually true; failing to reject a false null is a type II error.
- B: Comparing P values across trials of different sample sizes is inappropriate, and nonsignificant results never establish equivalence.
- C: Correct. With only 24 participants and a wide CI crossing 0, nonsignificance cannot prove no effect and risks a false-negative type II error.
- D: Because P values presuppose a true null hypothesis, 1 minus P never represents the chance that the new cement outperforms standard care.

**Memory cue:** P > 0.05 is not proof of equal effect; small trials risk missing real differences (type II error).

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 3; phase -

**Cited facts:**
- STA-10 [verified]: The P value is the probability of observing an association or difference at least as large as the one found if the null hypothesis were true. H0 is rejected when P is below the preset alpha (conventionally 0.05). Misreadings: a non-significant P does not show there is no association (only that the observed one could be due to chance; absence of evidence is not evidence of absence); a smaller P does not mean a bigger or more important effect, and P values from trials of different sizes shouldn't be compared; P gives neither the size nor the direction of an effect. (Conditions: The P value is not the probability that H0 is true or that the result is due to chance; some sources (including Ranganathan, Banerjee) use that shorthand, but CDC's definition (conditional on H0) is the one to key. 'Absence of evidence...' is the Altman-Bland phrase, not quoted here.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: P value): "the probability of observing an association between two variables or a difference between two or more groups as large or larger than that observed, if the null hypothesis were true"
  - Hypothesis testing, type I and type II errors (P value): "The null hypothesis is rejected in favor of the alternative hypothesis if the P value is less than alpha, the predetermined level of statistical significance"
  - Hypothesis testing, type I and type II errors (P value): "“Nonsignificant” results — those with P value greater than alpha — do not imply that there is no association in the population"
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (P values): "A common misconception is that smaller P values imply that the treatment is more effective than if the P value were higher."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (P values): "Hence, it is inappropriate to compare the P values of trials of different sizes."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (P values): "From the above, it is clear that P values, by themselves, do not indicate either the magnitude or the direction of the difference."
- STA-11 [verified]: Type I error (alpha, false positive): rejecting a null hypothesis that is actually true, i.e. concluding there is an effect when there is none; alpha is the significance level, usually 0.05 (a 5% maximum chance). Type II error (beta, false negative): failing to reject a null hypothesis that is actually false, i.e. missing a real effect. Errors caused by bias are not called type I or II errors.
  - Hypothesis testing, type I and type II errors (Type I and type II errors): "A type I error (false-positive) occurs if an investigator rejects a null hypothesis that is actually true in the population; a type II error (false-negative) occurs if the investigator fails to reject a null hypothesis that is actually false in the population."
  - Hypothesis testing, type I and type II errors (Alpha, beta and power): "The probability of committing a type I error (rejecting the null hypothesis when it is actually true) is called α (alpha) the other name for this is the level of statistical significance."
  - Hypothesis testing, type I and type II errors (Alpha, beta and power): "The probability of making a type II error (failing to reject the null hypothesis when it is actually false) is called β (beta)."
  - Hypothesis testing, type I and type II errors (Type I and type II errors): "(Errors due to bias, however, are not referred to as type I and type II errors.)"
- STA-12 [verified]: Power = 1 - beta: the probability of detecting an effect of a specified size if it truly exists. Many studies set alpha 0.05 and beta 0.20 (power 0.80). Increasing the sample size is the main way to lower both alpha and beta (raise power); an underpowered study may miss a real effect (type II error). Sample size planning also needs the effect size to detect (smaller effects need more subjects). (Conditions: 'Smaller effects need more subjects' is implied by Banerjee's effect-size discussion, not quoted verbatim.)
  - Hypothesis testing, type I and type II errors (Alpha, beta and power): "The quantity (1 - β) is called power, the probability of observing an effect in the sample (if one), of a specified effect size or greater exists in the population."
  - Hypothesis testing, type I and type II errors (Alpha, beta and power): "Many studies s et al pha at 0.05 and beta at 0.20 (a power of 0.80)."
  - Hypothesis testing, type I and type II errors (Alpha, beta and power): "Reducing them, however, usually requires increasing the sample size."
  - Hypothesis testing, type I and type II errors (Type I and type II errors): "the investigator can reduce their likelihood by increasing the sample size"
- STA-7 [verified]: A confidence interval is a range of values for an estimate (a mean, rate, odds ratio...) built so that, over many repeated samples, the stated proportion (usually 95%) of such intervals would include the true value; in practice it is read as the range of values consistent with the study's data. A 95% CI for a mean = mean +/- 1.96 x SEM. A narrow CI means a precise estimate (larger samples give narrower intervals). Unlike a P value, a CI shows the size and direction of an effect as well as its significance. (Conditions: Saying 'there is a 95% probability the true value lies in this one interval' is a common shortcut (Ranganathan writes '95% sure'); CDC's statistical definition refers to repeated samples. Don't key an item that turns on that subtlety unless it names CDC.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: confidence interval): "a range of values for a measure (e.g., rate or odds ratio) constructed so that the range has a specified probability (often, but not necessarily, 95%) of including the true value of the measure"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 7: Measures of Spread (Confidence limits): "More commonly, epidemiologists interpret a 95% confidence interval as the range of values consistent with the data from their study."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 7: Measures of Spread (Calculating a 95% CI): "Lower limit of the 95% confidence interval = mean minus 1.96 x standard error."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 7: Measures of Spread (Calculating a 95% CI): "Rounding to one decimal, the 95% confidence interval is 200.1 to 211.9."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 7: Measures of Spread (Confidence limits): "A narrow confidence interval indicates high precision; a wide confidence interval indicates low precision."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "P values on the other hand, quantify the probability of the study findings being due to chance (the strength of the evidence), but provide no direct measure of the magnitude or direction of the effect"
- STA-8 [verified]: A confidence interval shows statistical significance by whether it contains the 'no effect' value: for a difference (between means or proportions) that value is 0; for a ratio (relative risk, odds ratio) it is 1. A 95% CI that includes 0 (difference) or 1 (ratio) means the result is not statistically significant at alpha 0.05; one that excludes it is significant. (Conditions: Ranganathan says 'difference between proportions (odds ratio, the relative risk)' for ratios, which is loose: the null value of 1 applies to ratios, 0 to differences, as the claim states.)
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "When comparing two groups, if the CI of the difference between the groups does not include the value of “no effect,” then this automatically implies statistical significance."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "While comparing two group means, the value of “no effect” is zero"
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "While comparing two proportions (or ratios), the value of “no effect” is one."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "These CIs also include the value “zero” which means a possibility that there is no difference between the two treatments."

### R03

**Stem:** A county reviews data from a community oral cancer screening program. Each of the following represents a screening bias or limitation rather than reliable proof of saving lives EXCEPT one. Which is the EXCEPTION?

A. Longer survival from diagnosis without any change in death age
B. Fewer oral cancer deaths in a screened randomized-trial arm
C. More slow-growing tumors found before any clinical symptoms appear
D. Detection of silent cancers never causing harm during life

**Keyed answer:** B

**Explanation:** Lead-time bias, length bias, and overdiagnosis all make screening metrics look better without proving lives are saved. The only reliable evidence that cancer screening reduces mortality is a randomized trial showing fewer cancer deaths in the screened group compared with usual care. The tempting option to misclassify is longer survival from diagnosis, which sounds like benefit but reflects lead-time bias when age at death stays the same.

**Why each option:**
- A: Earlier diagnosis without shifting the time of death lengthens measured survival via lead-time bias rather than changing the disease course.
- B: Correct. This is the exception: a randomized trial showing fewer disease-specific deaths in the screened arm is the reliable test of screening benefit.
- C: Preferentially catching slower-growing, less aggressive cancers that remain asymptomatic longer produces length bias, inflating apparent survival.
- D: Identifying slow-growing cancers that would never cause harm or require treatment during life is overdiagnosis, the extreme form of length bias.

**Memory cue:** Survival time lies (lead time, length, overdiagnosis); randomized-trial deaths tell the truth.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- BIA-12 [verified]: Screening biases make survival look better without saving lives. Lead-time bias: screening finds a disease earlier than symptoms would have, but earlier diagnosis doesn't change its course, so survival measured from diagnosis lengthens while the time of death is unchanged. Length (length-time) bias: screening preferentially detects slow-growing, less aggressive disease that is present longer before symptoms. Overdiagnosis, its extreme, finds disease that would never have caused harm. Because of these, survival and stage shift can't show benefit; a randomized trial showing fewer disease-specific deaths in the screened group is the reliable test. (Conditions: NCI (cancer.gov) on cancer screening; the same logic applies to any screening (e.g. oral cancer screening). The overdiagnosis percentages on the page are not keyed here.)
  - Cancer Screening Research: What Screening Statistics Mean (Lead-Time Bias in Cancer Screening): "Lead-time bias occurs when screening finds a cancer earlier than that cancer would have been diagnosed because of symptoms but the earlier diagnosis does nothing to change the course of the disease."
  - Cancer Screening Research: What Screening Statistics Mean (Length Bias and Overdiagnosis): "Length bias refers to the fact that screening is more likely to pick up slower-growing, less aggressive cancers, which can exist in the body longer than fast-growing cancers before symptoms develop."
  - Cancer Screening Research: What Screening Statistics Mean (Length Bias and Overdiagnosis): "The extreme example of length bias is overdiagnosis , in which a slow-growing cancer found by screening never would have caused harm or required treatment during a patient's lifetime."
  - Cancer Screening Research: What Screening Statistics Mean (How to Measure Lives Saved): "the only reliable way to know if a cancer screening test reduces deaths from cancer is through a randomized trial that shows a reduction in cancer deaths in people assigned to screening compared with people assigned to a control (usual care) group"

### R04

**Patient:** Male, 68 years old
**Chief Complaint:** "Is that new prescription rinse worth the cost for my receding gums?" (6 months)
**Background and/or Patient History:**
- Hypertension, controlled on lisinopril
- Brushes twice daily with fluoride toothpaste
- Retired high school teacher
**Current Findings:**
- Buccal recession on teeth 21 and 22
- No active root caries

**Stem:** A 2-year trial reports the rinse cut root caries by 25% in relative terms (P = 0.02): 4.0% of 1,000 controls and 3.0% of 1,000 treated adults developed root caries. Over 2 years, how many patients must use the rinse to prevent one case?

A. 4
B. 25
C. 100
D. 400

**Keyed answer:** C

**Explanation:** Although P = 0.02 and a 25% relative risk reduction sound impressive, clinical value depends on absolute risk reduction (ARR). Here ARR = 4.0% minus 3.0% = 1.0 percentage point (0.01), so the number needed to treat (NNT) = 1 / 0.01 = 100 patients over 2 years. The tempting wrong answer is 4, which takes the reciprocal of the relative risk reduction (1 / 0.25) instead of the ARR.

**Why each option:**
- A: This wrongly divides 1 by the relative risk reduction (0.25) rather than the absolute risk reduction (0.01), vastly overstating clinical impact.
- B: This takes the reciprocal of the control group risk (1 / 0.04) instead of the difference between control and treated risks.
- C: Correct. ARR is 0.04 minus 0.03 = 0.01, so NNT = 1 / 0.01 = 100 patients treated for 2 years to prevent one additional case.
- D: This misplaces a decimal when converting percent to proportion, treating 0.01 as 0.0025 or misreading the 25% relative change.

**Memory cue:** Relative cuts flatter small wins: compute ARR (control minus treated), then NNT = 1 / ARR.

**Tags:** cc CC43; fk FK10; cognitive level 3; difficulty 3; phase -

**Cited facts:**
- STA-13 [verified]: Statistical significance is not clinical significance. Statistical significance concerns the probability that a result arose by chance; clinical significance is the size of the treatment effect and whether it would change practice. With large samples, even tiny, clinically trivial effects become statistically significant (e.g. a 10-day median survival gain with P = 0.038); judge the effect size and its confidence interval, not just P.
  - Common pitfalls in statistical analysis: Clinical versus statistical significance (Abstract): "While statistical significance indicates the reliability of the study results, clinical significance reflects its impact on clinical practice."
  - Common pitfalls in statistical analysis: Clinical versus statistical significance (Text): "Statistical significance is heavily dependent on the study's sample size; with large sample sizes, even small treatment effects (which are clinically inconsequential) can appear statistically significant"
  - Common pitfalls in statistical analysis: Clinical versus statistical significance (Text): "Clinical significance, on the other hand, refers to the magnitude of the actual treatment effect"
  - Bias in research (Bias in data interpretation): "discussing differences which are statistically significant but are not clinically meaningful"
- MEA-14 [verified]: The risk difference (excess risk, attributable risk in the absolute sense) is the risk in one group minus the risk in the other. In a trial it is the absolute risk reduction (ARR): risk in the control group minus risk in the treated group. The relative risk reduction (RRR) is 1 - RR (x 100%), i.e., (risk control - risk treated)/risk control; vaccine efficacy is the same calculation. Relative measures can make a small absolute benefit look large: risks of 0.05 vs 0.04 and 0.25 vs 0.20 both give a 20% RRR, but ARRs of 1 vs 5 percentage points, so studies should report absolute measures too. (Conditions: "Attributable risk" is used inconsistently (risk difference, attributable proportion among the exposed, or population attributable fraction): a stem should define it (MEA-15, MEA-16).)
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Absolute measures): "Absolute measures include the risk difference (the cumulative incidence in one group minus the cumulative incidence in the other group)"
  - Statistics review 11: Assessing risk (Risk difference): "Another useful measurement of success in a clinical trial is the difference between the proportion of adverse events in the control group and the intervention group. This difference is referred to as the absolute risk reduction (ARR)."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Relative risk): "the percent relative effect, or relative risk reduction , is equal to ((1 − relative risk) × 100)"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 6: Measures of Public Health Impact (Vaccine efficacy): "In the first formula, the numerator (risk among unvaccinated - risk among vaccinated) is sometimes called the risk difference or excess risk."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 6: Measures of Public Health Impact (Vaccine efficacy): "Alternatively, VE = 1 - RR = 1 - 0.28 = 72%"
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Relative versus absolute measures): "Importantly, a relative risk reduction of 20%, in and of itself, may just as well have been derived from a risk ratio of 0.64/0.80 ((1 − 0.64/0.80) × 100 = 20%) or, alternatively, a risk ratio of 0.04/0.05 ((1 − 0.04/0.05) × 100 = 20%)."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Relative versus absolute measures): "relative measures of association have the potential to cause readers to overestimate the efficacy of an intervention"
- MEA-17 [verified]: Number needed to treat (NNT) = 1/ARR: the number of patients who must be treated to obtain one more good outcome (or prevent one more bad outcome) than with the control treatment, over the trial's time frame. Smaller is better; no effect makes it infinitely large; preventive treatments can be worthwhile with large NNTs (aspirin after myocardial infarction, NNT about 40). When the treatment increases the bad outcome, 1/risk difference is the number needed to harm (NNH); a lower NNH means a more harmful exposure. Bewick's example: ARR 0.171 gives NNT 1/0.171 = 5.8, about one extra success per six treated. (Conditions: NNT is tied to the follow-up period of the study (Monaghan: 20 treated to prevent one case within 4 years). Rounding NNT up to a whole patient is a common convention, not stated by these sources; don't key a rounding rule.)
  - Statistics review 11: Assessing risk (Number needed to treat): "It estimates the number of patients who would need to be treated in order to obtain one more success than that obtained with a control treatment."
  - Statistics review 11: Assessing risk (Number needed to treat): "This definition indicates its relationship with the ARR, of which it is the reciprocal."
  - Statistics review 11: Assessing risk (Number needed to treat): "In an intervention the NNT would be expected to be small; the smaller the NNT, the more successful the intervention."
  - Statistics review 11: Assessing risk (Number needed to treat): "For example, the NNT for use of aspirin to prevent death 5 weeks after myocardial infarction is quoted as 40, but it is still regarded a successful preventive measure."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Number needed to treat and number needed to harm): "The inverse of the rate difference or risk difference is known either as the number needed to treat or number needed to harm , depending on whether the exposure/intervention decreases or increases the risk of the outcome, respectively"
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Number needed to treat and number needed to harm): "In other words, 20 subjects need to be treated with dutasteride to prevent one additional case of prostate cancer within 4 years (study duration)."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Number needed to treat and number needed to harm): "a higher number needed to treat indicates that a treatment is less effective while a lower number needed to harm would be expected for more deleterious interventions and exposures"
  - Statistics review 11: Assessing risk (Number needed to treat): "For the data given in Table 3 the NNT value is 1/0.171 = 5.8"

### R05

**Stem:** A clinical trial compares a four-level gingivitis severity score (0 = normal, 1 = mild, 2 = moderate, 3 = severe inflammation) between two independent groups of adults receiving different rinses. Which measurement scale and hypothesis test are most appropriate?

A. Ratio scale; Wilcoxon signed-rank test
B. Interval scale; independent t-test
C. Nominal scale; Pearson chi-square test
D. Ordinal scale; Mann-Whitney U test

**Keyed answer:** D

**Explanation:** A gingivitis severity rating has a clear order from normal to severe but no equal numerical distance between adjacent grades, making it an ordinal scale. Because ordinal data do not meet parametric assumptions of continuous normal distributions, comparing two independent groups calls for the Mann-Whitney U test rather than an independent t-test. The tempting wrong answer treats the 0-to-3 numerals as an interval scale and applies a parametric t-test.

**Why each option:**
- A: A severity score lacks equal units and a true numerical zero (not ratio), and Wilcoxon signed-rank is for paired rather than independent groups.
- B: Severity grades do not have equally spaced numerical intervals, so the scale is not interval, and t-tests require continuous, roughly normal data.
- C: Nominal scales have no inherent order; treating ordered severity grades purely as unordered categories discards their ranking.
- D: Correct. Ordered categories lacking equal numerical gaps define an ordinal scale, and Mann-Whitney U is the nonparametric test for two independent groups.

**Memory cue:** Severity ratings = ordinal (ordered, unequal gaps). Two independent ordinal groups = Mann-Whitney U.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- STA-1 [verified]: Measurement scales: nominal = unordered categories (e.g. race, country of birth, gender); ordinal = ordered categories without equal numerical distance between them (e.g. cancer stage I-IV, a severity rating); interval = equally spaced quantitative values without a true zero (e.g. date of birth; temperature in Celsius is the usual textbook example); ratio = equal intervals with a true zero (e.g. height, duration of illness). Nominal and ordinal are qualitative (categorical); interval and ratio are quantitative. Quantitative variables are discrete (counts, e.g. number of lesions) or continuous (any value in between, e.g. height, weight). (Conditions: The Celsius example is ours, not the sources'. A dental example would be: number of decayed teeth = discrete ratio count; a plaque or gingival index score = ordinal (our examples).)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: scale, nominal): "a measurement scale consisting of qualitative categories whose values have no inherent statistical order or rank"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: scale, ordinal): "a measurement scale consisting of qualitative categories whose values have a distinct order but no numerical distance between their possible values (e.g., stage of cancer, I, II, III, or IV)"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: scale, interval): "a measurement scale consisting of quantitative categories whose values are measured on a scale of equally spaced units, but without a true zero point (e.g., date of birth)"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: scale, ratio): "a measurement scale consisting of quantitative categories whose values are intervals with a true zero point (e.g., height in centimeters or duration of illness)"
  - Types of variables, descriptive statistics, and sample size (Types of variables): "Quantitative variables can be either discrete or continuous Discrete variables are variables in which no values may be assumed between the two given values"
  - Types of variables, descriptive statistics, and sample size (Types of variables): "Under the umbrella of qualitative variables, you can have nominal/categorical variables and ordinal variables"
- STA-14 [verified]: Choosing a test depends on the aim, the type and distribution of the data, and whether observations are paired. Comparing means of two independent groups: independent (unpaired) t-test; the same subjects measured twice or by two methods: paired t-test; three or more groups: one-way ANOVA (F test). Comparing proportions or testing association between categorical variables in independent groups: chi-square test (Fisher's exact test for small samples); paired proportions: McNemar test. (Conditions: 'Fisher's exact for small samples' is our standard gloss; Mishra lists Fisher with chi-square without the condition. Using an unpaired t-test on paired data is a named error.)
  - Selection of appropriate statistical methods for data analysis (Introduction): "Selection of appropriate statistical method depends on the following three things: Aim and objective of the study, Type and distribution of the data used, and Nature of the observations (paired/unpaired)."
  - Selection of appropriate statistical methods for data analysis (Paired or unpaired): "For example, to compare the means between two groups, when data is paired, paired samples t-test while for unpaired (independent) data, independent samples t-test is used."
  - Selection of appropriate statistical methods for data analysis (Parametric methods): "Student's t -test (one sample t -test, independent samples t -test, paired samples t -test) is used to compare the means between two groups while F test (one-way ANOVA, repeated measures ANOVA, etc.) which is the extension of the student's t -test are used to compare the means among three or more groups."
  - Selection of appropriate statistical methods for data analysis (Comparing proportions): "Pearson Chi-square test and Fisher exact test is used to compare the proportions between two or more independent groups."
  - Selection of appropriate statistical methods for data analysis (Comparing proportions): "To test the change in proportions between two paired groups, McNemar test is used"
- STA-15 [verified]: Parametric tests (t-tests, ANOVA, Pearson correlation, linear regression) assume a continuous, approximately normally distributed variable. When that fails (skewed continuous data) or the data are ordinal or nominal, nonparametric tests are used; they compare medians, ranks or proportions. Counterparts: independent t-test -> Mann-Whitney U (Wilcoxon rank-sum); paired t-test -> Wilcoxon signed-rank; one-way ANOVA -> Kruskal-Wallis; Pearson r -> Spearman rank correlation. Descriptively, mean and SD go with parametric data, median and IQR with nonparametric. (Conditions: Mishra calls any method comparing means 'parametric' and others 'nonparametric', a simplification; key the assumption (continuous, roughly normal) rather than that definition.)
  - Selection of appropriate statistical methods for data analysis (Parametric and nonparametric): "Parametric tests rely on the assumption that the variable is continuous and follow approximate normally distributed."
  - Selection of appropriate statistical methods for data analysis (Parametric and nonparametric): "When data is continuous with non-normal distribution or any other types of data other than continuous variable, nonparametric methods are used."
  - Selection of appropriate statistical methods for data analysis (Parametric and nonparametric): "For example, Mann--Whitney U test and Wilcoxon test are used for student's t -test while Kruskal--Wallis H test, median test, and Friedman test are alternative methods of the F test (ANOVA)."
  - Selection of appropriate statistical methods for data analysis (Table 1): "Two paired groups Paired samples t -test Related samples Wilcoxon signed-rank test"
  - Selection of appropriate statistical methods for data analysis (Parametric and nonparametric): "Similarly, Spearman rank correlation coefficient and log linear regression are used as nonparametric method of the Pearson correlation and linear regression, respectively."
  - Selection of appropriate statistical methods for data analysis (Table 1): "Descriptive statistics Mean, Standard deviation Median, Interquartile range"

### R06

**Stem:** A clinical center designs a randomized trial comparing periodontal flap surgery with nonsurgical scaling and root planing for 6-mm pockets. Because patients and surgeons will know which procedure was performed, an investigator proposes skipping both allocation concealment and blinding. Which design choice best limits bias?

A. Use central randomization with separate unaware examiners scoring pockets
B. Skip concealment and restrict enrollment to patients of one age and sex
C. Assign treatments by clinic arrival day to keep both groups equal
D. Let patients select their treatment arm and adjust statistically for measured traits

**Keyed answer:** A

**Explanation:** Allocation concealment protects the sequence before enrollment and can always be done, even when surgical and nonsurgical care cannot be masked afterward; central randomization stops enrolling staff from steering assignments. Separate examiners unaware of treatment assignment still prevent observer bias when measuring probing depths. The tempting wrong answer replaces randomization with patient choice and statistical adjustment, which drops the balance of unknown confounders and invites selection bias.

**Why each option:**
- A: Correct. Central randomization conceals upcoming assignments to prevent selection bias, and masked outcome examiners limit observer and ascertainment bias after allocation.
- B: Skipping concealment leaves even a random list vulnerable to subversion, and restriction controls only the specified known confounders rather than selection bias or unknown factors.
- C: Alternating or arrival-day assignment is predictable, violating the need for an unpredictable sequence and letting selection bias enter at enrollment.
- D: Letting patients choose removes randomization, allowing selection bias, and statistical analysis can adjust only for known, measured confounders, never unknown ones.

**Memory cue:** Surgery can't blind patients or surgeons, but it can still conceal allocation and mask outcome examiners.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- DSN-11 [verified]: Allocation concealment and blinding are different. Allocation concealment hides the upcoming assignment from those enrolling participants until the moment of allocation, prevents selection bias, and can always be done (e.g. central randomization, sequentially numbered identical containers). Blinding hides the assigned treatment after allocation, prevents performance and ascertainment (detection) bias, and is not always possible (e.g. surgery vs no surgery). (Conditions: Without concealment even a properly random sequence can be subverted.)
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Item 9 explanation): "Allocation concealment seeks to prevent selection bias, protects the assignment sequence until allocation, and can always be successfully implemented."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Item 9 explanation): "blinding seeks to prevent performance and ascertainment bias, protects the sequence after allocation, and cannot always be implemented."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Item 9 explanation): "Without adequate allocation concealment, however, even random, unpredictable assignment sequences can be subverted."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Item 9 explanation): "an excellent method of allocation concealment is the use of numbered containers."
- DSN-10 [verified]: Randomization (random allocation) is the crucial component of a high-quality RCT. Properly done, it eliminates selection bias and balances both known and unknown prognostic factors between groups, lets probability theory express how likely a difference is due to chance, and can make blinding (e.g. with a placebo) possible. Its main benefit is reducing selection bias at entry. It needs an unpredictable sequence plus concealment of that sequence from those enrolling. (Conditions: Only randomization balances unknown confounders; matching or restriction handle only known ones (our inference; don't key 'matching' from this record).)
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Box 1): "First, when properly implemented, it eliminates selection bias, balancing both known and unknown prognostic factors, in the assignment of treatments."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Box 1): "Second, random assignment permits the use of probability theory to express the likelihood that any difference in outcome between intervention groups merely reflects chance."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Box 1): "Of these three advantages, reducing selection bias at trial entry is usually the most important."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Introduction): "Successful randomisation hinges on two steps: generation of an unpredictable allocation sequence and concealment of this sequence from the investigators enrolling participants"
- BIA-7 [verified]: Interviewer (observer) bias is a systematic difference in how information is asked for, recorded or interpreted, most likely when the interviewer or examiner knows the subject's disease or exposure status. It is reduced by blinding the interviewer or examiner, standardizing how they interact with subjects, or having different examiners assess outcome and exposure.
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias refers to a systematic difference between how information is solicited, recorded, or interpreted"
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias is more likely when disease status is known to interviewer."
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias can be minimized or eliminated if the interviewer is blinded to the outcome of interest"
  - Identifying and avoiding bias in research (Study design): "having different examiners measure the outcome than those who evaluated the exposure, can also decrease bias"
- BIA-9 [verified]: Confounding is controlled at the design stage by randomization, restriction (enrolling only one level of the confounder, e.g. one age group or sex) and matching (common in case-control studies), and at the analysis stage by stratification (e.g. Mantel-Haenszel adjusted estimates) or multivariable regression. Only randomization, in a large enough study, balances unknown or unmeasured confounders; statistical analysis can't control confounders that were never identified. A clear difference between the crude and the adjusted estimate suggests confounding. (Conditions: Stratification works poorly with many confounders or a small sample; then multivariable models are used.)
  - How to control confounding effects by statistical analysis (Introduction): "There are various ways to modify a study design to actively exclude or control confounding variables ( 3 ) including Randomization, Restriction and Matching."
  - How to control confounding effects by statistical analysis (Introduction): "This reduces potential for confounding by generating groups that are fairly comparable with respect to known and unknown confounding variables."
  - How to control confounding effects by statistical analysis (Introduction): "Restriction eliminates variation in the confounder"
  - How to control confounding effects by statistical analysis (Statistical analysis): "There are mostly two options to dealing with confounders in analysis stage; Stratification and Multivariate methods."
  - How to control confounding effects by statistical analysis (Stratification): "If there is difference between Crude result and adjusted result (produced from strata) confounding is likely."
  - Identifying and avoiding bias in research (Table: Confounding): "Unknown confounders can only be controlled with randomization."
  - Identifying and avoiding bias in research (Confounding): "The role of unidentified confounders cannot be controlled using statistical analysis."

### R07

**Stem:** Observational studies link daily use of an antiplaque mouthrinse with lower periodontitis rates. When applying Bradford Hill's nine viewpoints to judge whether this association is causal, which observation provides the LEAST compelling support?

A. Higher daily rinse frequency matches greater reductions in periodontitis
B. Lower periodontitis appears only after regular mouthrinse use begins
C. The association involves only periodontitis, not other oral diseases
D. Independent cohorts in varied populations report similar periodontitis reductions

**Keyed answer:** C

**Explanation:** Bradford Hill proposed nine viewpoints rather than a rigid checklist, and specificity—claiming one exposure relates only to one outcome—is widely regarded as weak or irrelevant in epidemiology, making it the least compelling observation here. Temporality is the only viewpoint universally agreed to be essential, and both dose-response and consistency strengthen causal judgment. The tempting wrong answer is biological gradient, which students sometimes distrust when nonlinear, yet it still supports causation.

**Why each option:**
- A: This reflects biological gradient (dose-response); while it need not be strictly linear, its presence supports a causal interpretation.
- B: Temporality (exposure precedes outcome) is the sole Bradford Hill viewpoint universally agreed to be essential for causal inference.
- C: Correct. This describes specificity, which is widely considered weak or irrelevant epidemiologically when judging whether an association is causal.
- D: This illustrates consistency across independent studies and populations, a classic Bradford Hill viewpoint supporting causation.

**Memory cue:** Hill's strongest anchor = temporality (must come first). Weakest viewpoint = specificity.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase -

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

**Stem:** A 6-month trial of a behavioral brushing program uses monthly plaque checks and finds plaque drops 28% in the control arm and 32% in the program arm. A reviewer suggests subtracting a flat 20% from both arms to remove the Hawthorne effect. Which response best reflects systematic review evidence?

A. Use blinded examiners so participants stop noticing ongoing observation
B. Apply the deduction only to controls using their usual brushing
C. Apply the deduction because plaque-trial reviews verify its typical size
D. Omit any deduction because its true magnitude remains uncertain

**Keyed answer:** D

**Explanation:** A 2014 systematic review confirmed that awareness of being studied can change investigated behaviors, including oral plaque outcomes, yet reviewers found weak certainty regarding its triggers, pathways, or typical size. Subtracting an arbitrary 20% assumes a precision that the evidence does not support. The tempting wrong answer relies on blinded examiners, which prevent observer bias rather than changing participants' own awareness of being monitored.

**Why each option:**
- A: Blinding examiners limits observer bias during scoring, but participants still know they are enrolled and monitored, so behavior change can persist.
- B: Research participation can affect anyone who knows they are being studied, not solely the control group, so singling out controls lacks support.
- C: The 2014 systematic review found no dependable standard magnitude for the Hawthorne effect across studies, so a preset 20% deduction is unsupported.
- D: Correct. Although Hawthorne effects do occur, review evidence shows their conditions, mechanisms, and magnitudes are uncertain, ruling out any fixed subtraction.

**Memory cue:** Hawthorne effect is real, but its size is unpredictable; never plug in a fixed percent.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- BIA-11 [verified]: The Hawthorne effect: people change their behavior because they know they are being studied or observed (a research-participation effect), which can make an intervention or a measured behavior look better than it would be otherwise. A 2014 systematic review found such effects exist, but their size and conditions are uncertain. (Conditions: Examples of a dental plaque outcome appear among the reviewed studies; the size of the effect should not be keyed.)
  - Systematic review of the Hawthorne effect: new concepts are needed to study research participation effects (Introduction): "The Hawthorne effect concerns research participation, the consequent awareness of being studied, and possible impact on behavior"
  - Systematic review of the Hawthorne effect: new concepts are needed to study research participation effects (Abstract, Conclusion): "Consequences of research participation for behaviors being investigated do exist, although little can be securely known about the conditions under which they operate, their mechanisms of effects, or their magnitudes."
- BIA-7 [verified]: Interviewer (observer) bias is a systematic difference in how information is asked for, recorded or interpreted, most likely when the interviewer or examiner knows the subject's disease or exposure status. It is reduced by blinding the interviewer or examiner, standardizing how they interact with subjects, or having different examiners assess outcome and exposure.
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias refers to a systematic difference between how information is solicited, recorded, or interpreted"
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias is more likely when disease status is known to interviewer."
  - Identifying and avoiding bias in research (Interviewer bias): "Interviewer bias can be minimized or eliminated if the interviewer is blinded to the outcome of interest"
  - Identifying and avoiding bias in research (Study design): "having different examiners measure the outcome than those who evaluated the exposure, can also decrease bias"

### R09

**Stem:** In a clinic survey of 300 adults aged 45 to 60, the number of remaining natural teeth has a mean of 19.4 and a median of 26. Which distribution shape and summary pair best describe these data?

A. Skewed to the left; median and interquartile range
B. Skewed to the left; mean and standard deviation
C. Skewed to the right; median and interquartile range
D. Skewed to the right; mean and standard deviation

**Keyed answer:** A

**Explanation:** The mean (19.4) sits well below the median (26), showing that a smaller group with very few remaining teeth pulls the arithmetic mean downward into a long left tail—a left-skewed distribution. For skewed data, the median describes central location and the interquartile range describes spread better than the mean and standard deviation. The tempting wrong answer gets the left skew right but pairs it with mean and standard deviation, which outliers distort.

**Why each option:**
- A: Correct. A mean lower than the median indicates left skew, and skewed distributions are summarized with median and interquartile range.
- B: The direction of skew is correct here, yet extreme low values pull both the mean and standard deviation, making them poor summaries of skewed data.
- C: A right skew would place the mean above the median, whereas 19.4 is well below 26.
- D: This gets both parts wrong: mean below median signals left skew, and skewed data call for median and interquartile range rather than mean and SD.

**Memory cue:** Mean chases the tail: mean < median = left skew. Pair skewed data with median and IQR.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase -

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
- STA-4 [verified]: Measures of spread (dispersion): the range is maximum minus minimum (epidemiologists often report it as 'from min to max'); the interquartile range is the middle 50% of observations, third quartile (75th percentile) minus first quartile (25th percentile), used with the median; the variance is the sum of squared deviations from the mean divided by n - 1; the standard deviation is the square root of the variance, in the data's original units, used with the mean for roughly normal data.
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 7: Measures of Spread (Range): "the range is reported as a single number and is the result of subtracting the maximum from the minimum value"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: interquartile range): "a measure of spread representing the middle 50% of the observations, calculated as the difference between the third quartile (75th percentile) and the first quartile (25th percentile)"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: variance): "calculated as the sum of the squares of deviations from the mean, divided by the number of observations minus 1"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: standard deviation): "a statistical summary of how dispersed the values of a variable are around its mean, calculated as the square root of the variance"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Lesson 2, Section 7: Measures of Spread (Standard deviation): "For normally distributed data, the arithmetic mean is the recommended measure of central location, and the standard deviation is the recommended measure of spread."

### R10

**Stem:** A Cochrane forest plot pools four trials comparing plaque scores between two toothbrushes as a mean difference (new minus control). Study B has the largest square (-0.20; 95% CI -0.45 to 0.05). The diamond sits at -0.30 (95% CI -0.70 to 0.10), with I² = 82%. Which interpretation is best?

A. Pooled result is not significant, and heterogeneity is high
B. Study B holds least weight because its estimate is near zero
C. Pooled effect is significant because the diamond's interval excludes 1
D. Trials agree closely because I² = 82% reflects mostly random chance

**Keyed answer:** A

**Explanation:** For a mean difference, the line of no effect is 0 rather than 1, and the diamond's 95% CI (-0.70 to 0.10) includes 0, so the pooled result is not statistically significant at P < 0.05. Meanwhile, I² = 82% means most variability in effect estimates reflects heterogeneity beyond chance, falling in Cochrane's substantial-to-considerable range. The tempting wrong answer treats 1 as the null value, which applies to ratios such as risk ratios or odds ratios rather than differences.

**Why each option:**
- A: Correct. The pooled 95% CI crosses 0 (not significant for a difference), and I² = 82% indicates substantial-to-considerable heterogeneity beyond chance.
- B: A square's area represents study weight (precision); because Study B has the largest square, it carries the most weight regardless of its effect size.
- C: The null value of 1 applies to ratio measures (risk ratio or odds ratio); for a mean difference, no effect is 0, which this CI includes.
- D: I² measures variability due to heterogeneity rather than chance; under Cochrane's guide, 82% sits in the substantial-to-considerable bands, not low variation.

**Memory cue:** Difference null = 0; ratio null = 1. High I² means real between-study variation, not chance.

**Tags:** cc CC43; fk FK10; cognitive level 3; difficulty 3; phase -

**Cited facts:**
- LOE-6 [verified]: Reading a forest plot: each study is a square (block) at its point estimate with a horizontal line for its confidence interval (usually 95%); the square's area shows the study's weight (larger, more precise studies weigh more). The pooled (summary) result is the diamond at the bottom. The vertical line of no effect is at the null value (1 for a risk ratio or odds ratio, 0 for a difference); a 95% CI that crosses it is not statistically significant at P<0.05, and one that excludes it is. (Conditions: Poorly overlapping study CIs suggest heterogeneity (LOE-7). Burns et al.'s example: a pooled SIR of 0.89 (95% CI 0.67-1.18) includes 1, so no increased incidence.)
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 10: Analysing data and undertaking meta-analyses (10.2): "Each study is represented by a block at the point estimate of intervention effect with a horizontal line extending either side of the block. The area of the block indicates the weight assigned to that study in the meta-analysis while the horizontal line depicts the confidence interval"
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 10: Analysing data and undertaking meta-analyses (10.2): "which dominate the calculation of the summary result, presented as a diamond at the bottom."
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.3.2): "The 95% confidence interval for an effect will exclude the null value (such as an odds ratio of 1.0 or a risk difference of 0) if and only if the test of significance yields a P value of less than 0.05."
  - The levels of evidence and their role in evidence-based medicine (Clinical examples): "Because the confidence intervals include 1, the results indicate there is no increased incidence."
- LOE-7 [verified]: Heterogeneity is variation in effects between studies beyond chance. The chi-squared test for it has low power when studies are few or small (so a non-significant result does not show homogeneity; P<0.10 is sometimes used). I² is the percentage of the variability in effect estimates due to heterogeneity rather than chance; Cochrane's rough guide: 0-40% might not be important, 30-60% moderate, 50-90% substantial, 75-100% considerable heterogeneity. (Conditions: Cochrane stresses the bands overlap and depend on the size/direction of effects and the strength of evidence for heterogeneity; don't key a single cutoff as definitive.)
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 10: Analysing data and undertaking meta-analyses (10.10.2): "Care must be taken in the interpretation of the Chi 2 test, since it has low power in the (common) situation of a meta-analysis when studies have small sample size or are few in number."
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 10: Analysing data and undertaking meta-analyses (10.10.2): "This describes the percentage of the variability in effect estimates that is due to heterogeneity rather than sampling error (chance)."
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 10: Analysing data and undertaking meta-analyses (10.10.2): "0% to 40%: might not be important;"
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 10: Analysing data and undertaking meta-analyses (10.10.2): "30% to 60%: may represent moderate heterogeneity*;"
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 10: Analysing data and undertaking meta-analyses (10.10.2): "50% to 90%: may represent substantial heterogeneity*;"
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 10: Analysing data and undertaking meta-analyses (10.10.2): "75% to 100%: considerable heterogeneity*."
- STA-8 [verified]: A confidence interval shows statistical significance by whether it contains the 'no effect' value: for a difference (between means or proportions) that value is 0; for a ratio (relative risk, odds ratio) it is 1. A 95% CI that includes 0 (difference) or 1 (ratio) means the result is not statistically significant at alpha 0.05; one that excludes it is significant. (Conditions: Ranganathan says 'difference between proportions (odds ratio, the relative risk)' for ratios, which is loose: the null value of 1 applies to ratios, 0 to differences, as the claim states.)
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "When comparing two groups, if the CI of the difference between the groups does not include the value of “no effect,” then this automatically implies statistical significance."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "While comparing two group means, the value of “no effect” is zero"
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "While comparing two proportions (or ratios), the value of “no effect” is one."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (Confidence intervals): "These CIs also include the value “zero” which means a possibility that there is no difference between the two treatments."

