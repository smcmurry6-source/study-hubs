# Batch B02

### R01

**Stem:** A public health team compares average annual fluoride concentration with mean DMFT scores across 40 U.S. counties, with no individual-level data collected. Which of the following is NOT an accurate statement about this ecological study?

A. It can show whether county mean DMFT varies with county fluoride level
B. Its county-level association may not hold for individual residents
C. A county's mean fluoride value may misstate a resident's own dose
D. Its use of county means tends to even out unknown confounders

**Keyed answer:** D

**Explanation:** An ecological study analyzes population-level data, so a county pattern cannot be assumed to describe any one resident, and each person's own exposure stays unknown. Using county means does nothing to balance unknown confounders; only randomization in a large enough study does that. The most tempting wrong pick is that the association may not hold for individuals, which is accurate and reflects the risk of the ecological fallacy.

**Why each option:**
- A: Accurate: an ecological study compares group data, so it can describe how county mean DMFT varies with county fluoride level.
- B: Accurate: carrying a group-level result over to individuals risks the ecological fallacy, so the county pattern may not hold for residents.
- C: Accurate: each resident is represented by a grouped exposure value, a recognized limitation because personal intake is not measured.
- D: Correct. This is not accurate: averaging does not even out confounders, and only randomization in a large enough study balances unknown ones.

**Memory cue:** Ecological = grouped data: group links may not fit individuals, and averaging balances no confounders.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- DSN-9 [verified]: An ecological study analyzes grouped (population-level) data, such as rates by region or country, rather than data on individuals; it ranks low in evidence hierarchies (CEBM therapy level 2C with 'outcomes' research). The ecological fallacy is inferring an individual-level association from group-level results; Idrovo's criteria require ecological data, an inference to individuals, and individual-level evidence that contradicts it before calling it a fallacy. (Conditions: A classic dental example is comparing caries rates across communities with different water fluoride levels (our example, not in these sources). The second sentence's 'grouped doses and poor control of confounding' are Idrovo's named limitations of one ecological study.)
  - Three criteria for ecological fallacy (Criteria): "Results must be obtained with ecological (population) data."
  - Three criteria for ecological fallacy (Criteria): "When the focus of the study was contextual or based on population effects and there is no inference to individuals, ecological fallacy is not possible."
  - Three criteria for ecological fallacy (Introduction): "use of grouped doses and poor control of confounding"
  - The levels of evidence and their role in evidence-based medicine (Table 4 (CEBM, therapeutic)): "“Outcomes” research; Ecological studies"
- BIA-9 [verified]: Confounding is controlled at the design stage by randomization, restriction (enrolling only one level of the confounder, e.g. one age group or sex) and matching (common in case-control studies), and at the analysis stage by stratification (e.g. Mantel-Haenszel adjusted estimates) or multivariable regression. Only randomization, in a large enough study, balances unknown or unmeasured confounders; statistical analysis can't control confounders that were never identified. A clear difference between the crude and the adjusted estimate suggests confounding. (Conditions: Stratification works poorly with many confounders or a small sample; then multivariable models are used.)
  - How to control confounding effects by statistical analysis (Introduction): "There are various ways to modify a study design to actively exclude or control confounding variables ( 3 ) including Randomization, Restriction and Matching."
  - How to control confounding effects by statistical analysis (Introduction): "This reduces potential for confounding by generating groups that are fairly comparable with respect to known and unknown confounding variables."
  - How to control confounding effects by statistical analysis (Introduction): "Restriction eliminates variation in the confounder"
  - How to control confounding effects by statistical analysis (Statistical analysis): "There are mostly two options to dealing with confounders in analysis stage; Stratification and Multivariate methods."
  - How to control confounding effects by statistical analysis (Stratification): "If there is difference between Crude result and adjusted result (produced from strata) confounding is likely."
  - Identifying and avoiding bias in research (Table: Confounding): "Unknown confounders can only be controlled with randomization."
  - Identifying and avoiding bias in research (Confounding): "The role of unidentified confounders cannot be controlled using statistical analysis."

### R02

**Stem:** A pilot trial of 24 patients compares crown debonding rates for a new resin cement versus a standard cement and finds a difference of 8 percentage points (95% CI -5 to 21; P = 0.24; alpha = 0.05). The authors conclude that both cements perform identically. Which critique is best?

A. The cements likely differ, since the observed gap was 8 percentage points
B. A P value of 0.24 suggests a 24% chance the cements are identical
C. A trial this small may well have missed a real difference between them
D. A P value above 0.05 suggests that the authors made a type I error

**Keyed answer:** C

**Explanation:** A nonsignificant P of 0.24 and an interval from -5 to 21 percentage points do not show that the cements perform identically; the data fit both no difference and a meaningful one. A trial this small has limited power, so a real difference could easily be missed (type II error). The most tempting wrong answer reads 0.24 as the chance the cements are identical, which a P value does not measure.

**Why each option:**
- A: An observed gap is only an estimate; the interval of -5 to 21 includes 0, so the data do not establish that the cements differ.
- B: The P value assumes the null is true and gives the chance of data at least this extreme; it is not the chance the cements are identical.
- C: Correct. With 24 patients the interval is wide, and failing to reject the null may be a type II error, not proof of identical performance.
- D: A type I error means rejecting a true null hypothesis; the authors did not reject it, so the concern here is a type II error.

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

**Patient:** Male, 68 years old
**Chief Complaint:** "Is that new prescription rinse worth the cost for my receding gums?" (6 months)
**Background and/or Patient History:**
- Hypertension, controlled on lisinopril
- Brushes twice daily with fluoride toothpaste
- Retired high school teacher
**Current Findings:**
- Buccal recession on teeth 21 and 22
- No active root caries

**Stem:** A 2-year trial reports the rinse cut root caries by 25% in relative terms (P = 0.02): 4.0% of 3,700 controls and 3.0% of 3,700 treated adults developed root caries. Over 2 years, how many patients must use the rinse to prevent one case?

A. 4
B. 25
C. 100
D. 1,000

**Keyed answer:** C

**Explanation:** Although P = 0.02 and a 25% relative risk reduction sound impressive, clinical value depends on absolute risk reduction (ARR). Here ARR = 4.0% minus 3.0% = 1.0 percentage point (0.01), so the number needed to treat (NNT) = 1 / 0.01 = 100 patients over 2 years. The tempting wrong answer is 4, which takes the reciprocal of the relative risk reduction (1 / 0.25) instead of the ARR.

**Why each option:**
- A: This divides 1 by the relative risk reduction (0.25) instead of the absolute risk reduction, greatly overstating the benefit.
- B: This takes the reciprocal of the control group's risk (1 / 0.04) rather than of the difference between the groups.
- C: Correct. ARR is 0.04 minus 0.03 = 0.01, so NNT = 1 / 0.01 = 100 people using the rinse for 2 years to prevent one case.
- D: This is a decimal slip: an absolute risk reduction of 1 percentage point is 0.01, not 0.001.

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

### R04

**Stem:** Occupational records identify a defined group of dental laboratory technicians exposed 25 years ago to an uncommon chemical binder, plus unexposed coworkers from the same era. Complete health records already exist to examine links between the binder and mucosal lesions, salivary gland tumors, and kidney disease. Which design best fits this study?

A. Prospective cohort study
B. Case-control study
C. Retrospective cohort study
D. Cross-sectional study

**Keyed answer:** C

**Explanation:** A cohort design groups people by exposure, which suits an uncommon exposure and lets several outcomes be studied together. Because both the exposure and the outcomes have already occurred and records exist, this is a retrospective (historical) cohort. The most tempting wrong answer is a prospective cohort, which would enroll now and wait for outcomes.

**Why each option:**
- A: A prospective cohort enrolls at the start and follows people forward, which is slow for late disease; here the exposure and records are already in the past.
- B: Case-control studies select people by disease status and suit rare outcomes; here workers are grouped by an uncommon exposure and several outcomes matter.
- C: Correct. Workers are grouped by a past, uncommon exposure, and existing records allow disease rates to be compared between exposed and unexposed for several outcomes.
- D: A cross-sectional study measures exposure and disease at the same time and estimates prevalence, not disease rates in the years after exposure.

**Memory cue:** Rare exposure + past records + multiple outcomes = retrospective (historical) cohort.

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 2; phase -

**Cited facts:**
- DSN-7 [verified]: Case-control studies suit rare outcomes and diseases with long latency, because subjects are chosen by outcome; they are quick, relatively cheap, need fewer subjects and can examine several exposures for one outcome. Cohort studies suit rare exposures, because subjects are chosen by exposure, and can examine several outcomes of one exposure, but are costly and slow for long-latency outcomes. (Conditions: The classic pairing to key: rare disease -> case-control; rare exposure -> cohort.)
  - Observational studies: cohort and case-control studies (Case-control study): "Case-control studies are well suited to investigate rare outcomes or outcomes with a long latency period because subjects are selected from the outset by their outcome status."
  - Observational studies: cohort and case-control studies (Case-control study): "case-control studies are quick, relatively inexpensive to implement, require comparatively fewer subjects, and allow for multiple exposures or risk factors to be assessed for one outcome"
  - Observational studies: cohort and case-control studies (Cohort study): "Cohort studies are particularly advantageous for examining rare exposures because subjects are selected by their exposure status. Additionally, the investigator can examine multiple outcomes simultaneously."
  - Observational studies: cohort and case-control studies (Cohort study): "this study design is inefficient for investigating diseases with long latency periods and is vulnerable to a high loss to follow-up rate."
- DSN-3 [verified]: A cohort study groups participants by exposure status and follows them to see who develops disease, then compares the disease rate (incidence) in the exposed with that in the unexposed, giving a relative risk. In a prospective cohort, participants are enrolled at the start and followed forward; in a retrospective (historical) cohort, both exposure and outcome have already occurred when the study begins, but the comparison is still of disease rates in exposed vs unexposed. (Conditions: Because exposure is identified before the outcome, a cohort has the temporal sequence needed to assess causality. Prospective cohorts are slow for long-latency diseases and vulnerable to loss to follow-up (Song & Chung's rule of thumb: not over 20%).)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 1, Section 7: Analytic Epidemiology (Cohort study): "In a cohort study the epidemiologist records whether each study participant is exposed or not, and then tracks the participants to see if they develop the disease of interest."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 1, Section 7: Analytic Epidemiology (Cohort study): "participants are enrolled as the study begins and are then followed prospectively over time to identify occurrence of the outcomes of interest."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 1, Section 7: Analytic Epidemiology (Cohort study): "In this type of study both the exposure and the outcomes have already occurred."
  - Observational studies: cohort and case-control studies (Cohort study): "Because exposure is identified before the outcome, cohort studies have a temporal framework to assess causality and thus have the potential to provide the strongest scientific evidence."
  - Observational studies: cohort and case-control studies (Table 2): "Can calculate rates of disease in exposed and unexposed individuals over time (e.g. incidence, relative risk)"
  - Observational studies: cohort and case-control studies (Attrition bias): "A general rule of thumb requires that the loss to follow-up rate not exceed 20% of the sample."
- DSN-4 [verified]: A case-control study enrolls people by disease status (cases with the disease, controls without) and looks back at their prior exposures; it is retrospective by design. Because the investigator sets the number of controls, risks, rates and risk ratios cannot be calculated; the odds ratio is the measure of choice. Its key design problem is choosing comparable controls, and exposure history gathered by recall is open to recall bias (cases remember exposures better). (Conditions: CDC: 'case-patients' at CDC. Recall bias is the classic weakness to key; selection of controls is the other.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 1, Section 7: Analytic Epidemiology (Case-control study): "Investigators then compare previous exposures between the two groups."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 1, Section 7: Analytic Epidemiology (Case-control study): "The key in a case-control study is to identify an appropriate control group, comparable to the case group in most respects"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "The odds ratio is the measure of choice in a case-control study"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3, Section 5: Measures of Association (Odds ratio): "As a result, risks, rates, risk ratios or rate ratios cannot be calculated from the typical case-control study."
  - Observational studies: cohort and case-control studies (Figure 2 legend): "Case-control study designs are also retrospective and assess the history of the subject for the presence or absence of an exposure."
  - Observational studies: cohort and case-control studies (Case-control: exposure): "The common scenario is when a subject with disease (case) will unconsciously recall and report an exposure with better clarity due to the disease experience."

### R05

**Stem:** A 6-month trial of a behavioral brushing program checks plaque monthly in both arms and finds plaque drops 28% in the control arm and 32% in the program arm. A reviewer suggests subtracting a flat 20% from both arms to remove the Hawthorne effect. Which response best reflects systematic review evidence?

A. Deduct no set amount, and judge the program by the gap between arms
B. Deduct 20% from the program arm, since that arm drew more attention
C. Deduct nothing, since an objective plaque score resists this effect
D. Deduct 20% from both arms, since reviews have established that size

**Keyed answer:** A

**Explanation:** The Hawthorne effect, a change in behavior because people know they are observed, is real, but a 2014 systematic review found its size and conditions uncertain, so a flat 20% cannot be justified. Both arms are checked alike, and removing the same amount from each would leave their 4-point difference unchanged. The most tempting wrong answer deducts the figure from both arms as if reviews had established it.

**Why each option:**
- A: Correct. The effect's size is uncertain, and removing one amount from both arms would leave their 4-point gap unchanged anyway.
- B: Awareness of being studied can affect anyone observed, and both arms are checked monthly, so deducting from one arm is unsupported.
- C: Plaque outcomes are among those studied for this effect, and awareness can change brushing behavior, so it cannot be assumed absent.
- D: The 2014 systematic review found that such effects exist but left their size uncertain, so there is no established figure to deduct.

**Memory cue:** Hawthorne effect is real but of uncertain size; compare the arms and plug in no fixed percent.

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

### R06

**Stem:** During a journal club reviewing a systematic review on dental sealants, a dentist works through the Appraise step of evidence-based practice. Each of the following belongs to that step EXCEPT one. Which is the EXCEPTION?

A. Judging how large an effect on caries the review reports
B. Judging how precise the review's estimate of effect is
C. Judging how well the clinic's own results match the review
D. Judging whether the trials in the review were at risk of bias

**Keyed answer:** C

**Explanation:** Appraise examines the evidence itself for validity (risk of bias), size of effect and precision. Comparing the clinic's own results with the evidence belongs to the final step, Assess. The most tempting wrong pick is judging precision, which sits squarely within Appraise.

**Why each option:**
- A: This is appraisal: the size of the effect is judged in the Appraise step.
- B: This is appraisal: precision of the estimate is judged along with validity and effect size.
- C: Correct. Re-evaluating your own practice against the evidence is the Assess step, which follows Apply and is not part of Appraise.
- D: This is appraisal: validity, including risk of bias, is judged in the Appraise step.

**Memory cue:** Appraise checks the paper (validity, effect size, precision); Assess checks YOUR practice against the evidence.

**Tags:** cc CC43; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- EBD-2 [verified]: The five steps of evidence-based practice: Ask a focused clinical question (PICO/PICOT); Acquire the best evidence (search); Appraise it for validity (risk of bias), size of effect and precision; Apply it to the patient together with clinical judgment and the patient's preferences and values; Assess (re-evaluate) your practice against the evidence. (Conditions: Some authors list six steps (adding 'determine the level of evidence that best answers the question'); the five-A sequence is the usual one.)
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Introduction): "the five steps of Evidence-based practice: Ask, Acquire, Appraise, Apply and Assess"
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "APPRAISE evidence for its validity, magnitude of effect and precision"
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "ASSESS actual practice against best evidence-based practice"
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "Use X factor: best available evidence, clinical condition, patient’s preference and values and experience and clinical judgment of the health professional."

### R07

**Stem:** A Cochrane forest plot pools four trials comparing plaque scores between two toothbrushes as a mean difference (new minus control). Study B has the largest square (-0.20; 95% CI -0.45 to 0.05). The diamond sits at -0.30 (95% CI -0.70 to 0.10), with I² = 82%. Which interpretation is best?

A. The pooled result is not significant, and heterogeneity is minimal
B. The pooled result is significant, and heterogeneity is minimal
C. The pooled result is significant, and heterogeneity is marked
D. The pooled result is not significant, and heterogeneity is marked

**Keyed answer:** D

**Explanation:** For a mean difference the line of no effect is 0, and the diamond's 95% CI (-0.70 to 0.10) includes it, so the pooled result is not significant at P < 0.05. I² = 82% is the share of variability due to heterogeneity rather than chance, in Cochrane's substantial-to-considerable range. The tempting wrong answer calls the result significant because the interval excludes 1, the null for ratios rather than differences.

**Why each option:**
- A: The significance call is right, but I² = 82% means most of the variability reflects heterogeneity rather than chance.
- B: Neither part holds: the interval crosses 0, the null for a mean difference, and an I² of 82% signals far more than minimal heterogeneity.
- C: The heterogeneity call is right, but significance fails: the null for a mean difference is 0, not 1, and -0.70 to 0.10 includes it.
- D: Correct. The pooled 95% CI includes 0, and I² = 82% sits in Cochrane's substantial-to-considerable range.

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

### R08

**Stem:** A clinical center designs a randomized trial comparing periodontal flap surgery with nonsurgical scaling and root planing for 6-mm pockets. Because patients and surgeons will know which procedure was performed, an investigator proposes skipping both allocation concealment and blinding. Which design choice best limits bias?

A. Post the random list at reception and have masked examiners score pockets
B. Randomize centrally and have masked examiners score the pockets
C. Randomize centrally and have the operating surgeons score the pockets
D. Alternate the assignments and have the operating surgeons score the pockets

**Keyed answer:** B

**Explanation:** Allocation concealment hides the next assignment until enrollment and can always be done, even when surgical and nonsurgical care cannot be masked; central randomization is one method. Examiners who do not know the assignment can still limit observer bias in pocket scores. The most tempting wrong answer randomizes centrally but lets the operating surgeons score, leaving outcome measurement open to bias.

**Why each option:**
- A: Masked examiners help, but a posted list lets enrolling staff see the next assignment and steer who enrolls, inviting selection bias.
- B: Correct. Central randomization conceals upcoming assignments to prevent selection bias, and unaware examiners limit observer bias even though surgery cannot be masked.
- C: Central randomization conceals the assignment, but surgeons who know the procedure could bias the pocket scores; unaware examiners are needed.
- D: Alternation is predictable, so it is neither random nor concealed, and surgeons scoring their own cases invite observer bias.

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

### R09

**Stem:** A county reviews results from a randomized trial comparing community oral cancer screening with usual care. Each of the following findings in the screened group would be unreliable evidence that screening saves lives EXCEPT one. Which is the EXCEPTION?

A. A larger share of cancers diagnosed at an early stage
B. A greater number of slow-growing tumors being detected
C. Fewer deaths from oral cancer over the follow-up period
D. Longer average survival measured from the date of diagnosis

**Keyed answer:** C

**Explanation:** Lead-time bias, length bias and overdiagnosis can improve survival, stage and case counts without saving anyone. The reliable evidence is fewer deaths from the disease in the screened group of a randomized trial. The most tempting wrong pick is longer survival from diagnosis, which sounds like benefit but can arise from the earlier starting point alone.

**Why each option:**
- A: A shift to earlier stage cannot show benefit by itself, because finding disease earlier need not change when a person dies.
- B: Screening preferentially catches slow-growing disease (length bias), and some of it would never have caused harm (overdiagnosis).
- C: Correct. Fewer disease-specific deaths in the screened group of a randomized trial is the reliable test that screening saves lives.
- D: Earlier detection starts the survival clock sooner, so survival can lengthen even if death comes at the same time (lead-time bias).

**Memory cue:** Survival time lies (lead time, length, overdiagnosis); randomized-trial deaths tell the truth.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- BIA-12 [verified]: Screening biases make survival look better without saving lives. Lead-time bias: screening finds a disease earlier than symptoms would have, but earlier diagnosis doesn't change its course, so survival measured from diagnosis lengthens while the time of death is unchanged. Length (length-time) bias: screening preferentially detects slow-growing, less aggressive disease that is present longer before symptoms. Overdiagnosis, its extreme, finds disease that would never have caused harm. Because of these, survival and stage shift can't show benefit; a randomized trial showing fewer disease-specific deaths in the screened group is the reliable test. (Conditions: NCI (cancer.gov) on cancer screening; the same logic applies to any screening (e.g. oral cancer screening). The overdiagnosis percentages on the page are not keyed here.)
  - Cancer Screening Research: What Screening Statistics Mean (Lead-Time Bias in Cancer Screening): "Lead-time bias occurs when screening finds a cancer earlier than that cancer would have been diagnosed because of symptoms but the earlier diagnosis does nothing to change the course of the disease."
  - Cancer Screening Research: What Screening Statistics Mean (Length Bias and Overdiagnosis): "Length bias refers to the fact that screening is more likely to pick up slower-growing, less aggressive cancers, which can exist in the body longer than fast-growing cancers before symptoms develop."
  - Cancer Screening Research: What Screening Statistics Mean (Length Bias and Overdiagnosis): "The extreme example of length bias is overdiagnosis , in which a slow-growing cancer found by screening never would have caused harm or required treatment during a patient's lifetime."
  - Cancer Screening Research: What Screening Statistics Mean (How to Measure Lives Saved): "the only reliable way to know if a cancer screening test reduces deaths from cancer is through a randomized trial that shows a reduction in cancer deaths in people assigned to screening compared with people assigned to a control (usual care) group"

### R10

**Stem:** A one-time national oral health survey records current oral squamous cell carcinoma status and current dietary supplement use at the same visit. Higher supplement use appears more common among adults who have the cancer than among those who do not. Even aside from uncertain time order, which limitation of a cross-sectional study prevents concluding that the supplement increases cancer risk?

A. It cannot count adults who were first diagnosed with the cancer years ago
B. It cannot measure how common the cancer is in the surveyed population
C. It cannot separate effects on getting the cancer from effects on survival
D. It cannot compare how often users and nonusers currently have the cancer

**Keyed answer:** C

**Explanation:** A cross-sectional survey counts existing cases at one visit. Besides leaving time order unknown, it cannot separate risk factors for getting a disease from risk factors for surviving with it, so a link could reflect longer survival. The most tempting wrong answer is that it cannot compare users with nonusers, yet it can compare prevalence between them.

**Why each option:**
- A: Prevalence counts all cases present at the time, new and pre-existing, so adults diagnosed years ago who still have it are counted.
- B: A cross-sectional study estimates prevalence, so it can measure how common the cancer is at the time of the survey.
- C: Correct. Existing cases mix developing the disease with surviving with it, and the study cannot separate the risk factors for each.
- D: Exposure and disease are measured in the same sample, so prevalence can be compared between users and nonusers, though incidence cannot.

**Memory cue:** Snapshot surveys count survivors too—can't separate getting the disease from living longer with it.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 3; phase -

**Cited facts:**
- DSN-5 [verified]: A cross-sectional (prevalence) study measures exposure and outcome in a sample at the same time, so it estimates prevalence, not incidence. Because it cannot establish which came first, it cannot establish cause and effect and cannot separate risk factors for getting a disease from risk factors for surviving with it; it is well suited to describing prevalence (e.g. of a behavior or chronic condition) in a community. (Conditions: Surveys such as national oral health surveys are cross-sectional. Do not key a cross-sectional study as able to give incidence or relative risk.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 1, Section 7: Analytic Epidemiology (Cross-sectional study): "a sample of persons from a population is enrolled and their exposures and health outcomes are measured simultaneously."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 1, Section 7: Analytic Epidemiology (Cross-sectional study): "a cross-sectional study usually cannot disentangle risk factors for occurrence of disease (incidence) from risk factors for survival with the disease."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 1, Section 7: Analytic Epidemiology (Cross-sectional study): "On the other hand, a cross-sectional study is a perfectly fine tool for descriptive epidemiology purposes."
  - Observational studies: cohort and case-control studies (Introduction): "Because the temporal relationship between disease occurrence and exposure cannot be established, cross-sectional studies cannot assess the cause and effect relationship."
- MEA-6 [verified]: Prevalence is the proportion of a population that has a disease or attribute at a specified time: all cases, new and pre-existing, divided by the population at that time. Point prevalence is measured on a particular date; period prevalence counts anyone who had the condition at any time during an interval (denominator: average or mid-interval population). Incidence counts only new cases; prevalence counts all cases, so the key difference is in the numerator. (Conditions: The incidence denominator also differs: it includes only people at risk, so people who already have the disease are excluded (Monaghan).)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Prevalence): "Prevalence, sometimes referred to as prevalence rate , is the proportion of persons in a population who have a particular disease or attribute at a specified point in time or over a specified period of time."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Prevalence): "Point prevalence refers to the prevalence measured at a particular point in time."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Prevalence): "It is the proportion of persons with a particular disease or attribute at any time during the interval."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 2: Morbidity Frequency Measures (Properties and uses of prevalence): "So prevalence and incidence are similar, but prevalence includes new and pre-existing cases whereas incidence includes new cases only. The key difference is in their numerators."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Prevalence and incidence): "the denominator for incidence includes only at-risk subjects, such that subjects who already have the disease would be counted in the denominator for prevalence but not for incidence"

